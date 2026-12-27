export const id = 81;
export const ids = [81];
export const modules = {
  54708: (ZZ, fZ, QZ) => {
    var aZ = {
      "./bedwars/bedwarsClient": [66037, 190, 227, 143, 231, 10],
      "./bridgeBattle/bridgeBattleClient": [66173, 11],
      "./buildAFactory2/buildAFactory2Client": [66175, 103, 102, 104, 100, 228, 12],
      "./carDash/carDashClient": [66239, 104, 13],
      "./classic/classicClient": [66241, 14],
      "./classic/smp2/smp2Client": [66244, 15],
      "./clutch/clutchClient": [66259, 16],
      "./containmentBreach/containmentBreachClient": [66262, 17],
      "./cooking/cookingClient": [66417, 18],
      "./defusal/defusalClient": [66425, 19],
      "./frontline/frontlineClient": [66429, 103, 102, 104, 100, 20],
      "./goalRush/goalRushClient": [66459, 21],
      "./greenville/greenvilleClient": [66466, 179, 22],
      "./hideseek/hideseekClient": [66563, 23],
      "./luckyBedwars/luckyBedwarsClient": [66566, 190, 227, 143, 231, 24],
      "./murderMystery/murderMysteryClient": [66569, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [66575, 26],
      "./oneBlock/oneBlockClient": [66584, 27],
      "./plots/plotsClient": [66600, 228, 28],
      "./pvpCiv/pvpCivClient": [66680, 29],
      "./secretSanta/secretSantaClient": [66685, 30],
      "./shooting/shootingClient": [66705, 227, 143, 31],
      "./skyIslands/skyIslandsClient": [66710, 32],
      "./skyblock/skyblockClient": [66717, 103, 323, 132, 179, 33],
      "./snowballForts/snowballFortsClient": [66817, 227, 34],
      "./tsunami/tsunamiClient": [66820, 35]
    };

    function sZ(ZZ) {
      if (!QZ.o(aZ, ZZ)) return Promise.resolve().then((() => {
        var fZ = new Error("Cannot find module '" + ZZ + "'");
        throw fZ.code = "MODULE_NOT_FOUND", fZ
      }));
      var fZ = aZ[ZZ],
        sZ = fZ[0];
      return Promise.all(fZ.slice(1).map(QZ.e)).then((() => QZ(sZ)))
    }
    sZ.keys = () => Object.keys(aZ), sZ.id = 54708, ZZ.exports = sZ
  },
  54703: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ,
      i: () => rZ,
      m: () => uZ,
      p: () => zZ,
      t: () => vZ
    });
    var aZ = QZ(896),
      sZ = QZ(3959),
      GZ = QZ(3348),
      pZ = QZ(450);
    const yZ = Object.freeze({
      wearers: null,
      shownBand: aZ.j,
      nearBand: aZ.j
    });

    function rZ() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function NZ(ZZ) {
      for (const fZ of sZ.t) ZZ[fZ] = 0
    }
    const gZ = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let IZ = 0,
      CZ = 0;

    function KZ(ZZ, fZ) {
      var QZ, aZ;
      const sZ = ZZ[fZ];
      return void 0 !== sZ && "default" !== (null !== (QZ = null === (aZ = (0, GZ.i)(fZ, sZ)) || void 0 === aZ ? void 0 : aZ.cosmeticPack) && void 0 !== QZ ? QZ : "default")
    }

    function vZ(ZZ, fZ, QZ, aZ) {
      ZZ.players++, ZZ.aura += QZ ? 1 : 0, ZZ.pet += aZ ? 1 : 0, ZZ.cape += void 0 !== fZ.cape && fZ.cape !== pZ.f ? 1 : 0, ZZ.other += KZ(fZ, "walk") || KZ(fZ, "hands") ? 1 : 0
    }

    function uZ(ZZ, fZ) {
      for (const QZ of sZ.t) gZ[QZ] += ZZ[QZ];
      IZ += fZ, CZ++
    }

    function qZ(ZZ, fZ, QZ) {
      const aZ = Math.round(ZZ),
        sZ = fZ.findIndex((ZZ => aZ < ZZ));
      return QZ[sZ < 0 ? fZ.length : sZ]
    }

    function zZ() {
      if (0 === CZ) return yZ;
      const ZZ = {
        wearers: sZ.t.map((ZZ => gZ[ZZ] / CZ)),
        shownBand: qZ(IZ / CZ, [1, 4, 12], aZ.J),
        nearBand: qZ(gZ.players / CZ, [2, 6, 16], aZ.w)
      };
      return NZ(gZ), IZ = 0, CZ = 0, ZZ
    }
  },
  45864: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      f: () => pZ
    });
    var aZ = QZ(155),
      sZ = QZ(39872);

    function GZ(ZZ, fZ) {
      return "pet" === ZZ || "aura" === ZZ ? (0, sZ.d)(fZ, ZZ) : null
    }

    function pZ(ZZ, fZ) {
      var QZ, GZ, pZ;
      return null !== (QZ = null !== (GZ = (0, aZ.e)(ZZ, fZ)) && void 0 !== GZ ? GZ : null === (pZ = (0, sZ.f)(fZ)) || void 0 === pZ ? void 0 : pZ.ownInFirstPerson) && void 0 !== QZ && QZ
    }
  },
  10671: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      d: () => GZ
    });
    var aZ = QZ(10648);
    let sZ = {
      open: async () => {
        throw new Error(aZ.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function GZ(ZZ) {
      sZ = ZZ
    }

    function pZ() {
      return sZ
    }
  },
  54691: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      f: () => sZ
    });
    const aZ = new Map;

    function sZ(ZZ, fZ) {
      aZ.set(ZZ, fZ)
    }

    function GZ(ZZ) {
      return ZZ ? aZ.get(ZZ) : void 0
    }
  },
  10648: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      i: () => NZ,
      l: () => gZ,
      n: () => rZ
    });
    var aZ = QZ(23);
    const sZ = 1500,
      GZ = 1e3,
      pZ = {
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
      yZ = new Set(Object.values(pZ).filter((ZZ => "Error" === ZZ.type)).map((ZZ => ZZ.text)));

    function rZ(ZZ) {
      return ZZ instanceof Error && yZ.has(ZZ.message) ? ZZ.message : void 0
    }

    function NZ(ZZ) {
      aZ.l.jI("hideBottomMessage", ZZ.text)
    }

    function gZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
      aZ.l.jI("showBottomMessage", {
        message: ZZ.text,
        timeoutLength: QZ,
        type: ZZ.type
      })
    }
  },
  45861: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      switch (ZZ.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    QZ.d(fZ, {
      b: () => GZ,
      e: () => pZ,
      f: () => sZ,
      i: () => aZ
    });
    const sZ = 8,
      GZ = 4,
      pZ = 3
  },
  54694: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return fZ < 0 || ZZ < fZ ? ZZ : ZZ - fZ
    }
    QZ.d(fZ, {
      b: () => aZ
    })
  },
  13622: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ
    });
    var aZ = QZ(20),
      sZ = QZ(1158),
      GZ = QZ(116);

    function pZ() {
      const ZZ = aZ.e.get("clientEscMenuOptions");
      return aZ.e.get("isTouchScreen") || (0, GZ.isMobile)() ? (0, sZ.r)(ZZ) : ZZ.mouseSensitivity
    }
  },
  54685: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      e: () => sZ
    });
    const aZ = ["recording", "freecam", "keyframe"];

    function sZ() {
      const ZZ = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ZZ[1]) << 32n | BigInt(ZZ[0])
    }
  },
  44472: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ,
      i: () => rZ,
      l: () => yZ
    });
    var aZ = QZ(1573),
      sZ = QZ(44456);
    const GZ = new TextDecoder,
      pZ = new TextEncoder;

    function yZ(ZZ, fZ) {
      const QZ = ZZ.queries.entityName(fZ);
      if (QZ === sZ.Dc) return;
      const pZ = ZZ.memoryData(ZZ.scratch(), 4 + QZ, 4, "entity_name's answer");
      if (!pZ) return;
      const yZ = pZ.getUint32(0, !0),
        rZ = GZ.decode(new Uint8Array(pZ.buffer, pZ.byteOffset + 4, QZ));
      return (0, aZ.e)(rZ, !1, yZ === sZ.Qd ? null : yZ)
    }

    function rZ(ZZ, fZ, QZ) {
      const aZ = pZ.encode(QZ);
      if (aZ.length > sZ.Cb) return !1;
      const GZ = ZZ.memoryView(Uint8Array, ZZ.scratch(), aZ.length, "has_effect's name");
      return !!GZ && (GZ.set(aZ), 1 === ZZ.queries.hasEffect(fZ, aZ.length))
    }

    function NZ(ZZ, fZ, QZ, aZ) {
      const pZ = ZZ.queries.blockData(fZ, QZ, aZ);
      if (pZ === sZ.Dc) return;
      const yZ = ZZ.memoryView(Uint8Array, ZZ.scratch(), pZ, "block_data's answer");
      return yZ ? JSON.parse(GZ.decode(yZ)) : void 0
    }
  },
  39735: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      c: () => rZ
    });
    var aZ = QZ(20);
    const sZ = 24,
      GZ = "farNametags",
      pZ = 1e5;

    function yZ() {
      var ZZ;
      return null === (ZZ = aZ.e.get("showDistantNametags")) || void 0 === ZZ || ZZ
    }

    function rZ() {
      var ZZ;
      return null !== (ZZ = function() {
        const ZZ = new URLSearchParams(window.location.search).get(GZ),
          fZ = null === ZZ || "" === ZZ ? NaN : Number(ZZ);
        return Number.isFinite(fZ) && fZ >= 0 ? Math.min(fZ, pZ) : null
      }()) && void 0 !== ZZ ? ZZ : yZ() ? 0 : sZ
    }
  },
  45859: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      blockIdOf: () => Dv,
      clearWasmCameraScreen: () => My,
      creativeItemIds: () => np.creativeItemIds,
      decodeMapSettings: () => Ov,
      drainTextRerasters: () => SI.b,
      enchantmentPerksOf: () => np.enchantmentPerksOf,
      endGameHost: () => fu,
      followCursorAim: () => Yv,
      followMenuPrefs: () => dr,
      loadAudio: () => xv,
      loadClientGame: () => lv,
      loadTextIcons: () => SI.e,
      rasterText: () => WI.b,
      readBoardToEdit: () => Vv,
      readDrawCensus: () => Fv.g,
      reloadTextImages: () => SI.o,
      setTextHost: () => SI.p,
      setTextLocalPlayer: () => SI.t,
      showInCreativeInvenOf: () => np.showInCreativeInvenOf,
      startGameHost: () => Zu,
      startShellAnalytics: () => pv,
      startSkyFeed: () => rC,
      textChanged: () => SI.z,
      warmText: () => WI.i,
      wasmCameraScreen: () => ey,
      watchTouchWalkKeys: () => nv
    });
    var aZ = QZ(92),
      sZ = (QZ(42780), QZ(1364)),
      GZ = QZ(43002),
      pZ = QZ(167);
    const yZ = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var rZ = QZ(23),
      NZ = QZ(6823),
      gZ = QZ(42994),
      IZ = QZ(1608),
      CZ = QZ(461),
      KZ = QZ(169),
      vZ = QZ(467);
    const uZ = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...vZ.o.map((ZZ => `${ZZ} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...KZ.g, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var qZ = QZ(8383),
      zZ = QZ(42407),
      hZ = QZ(44456);
    const oZ = hZ.Hb / 4,
      nZ = hZ.o.PlaySound,
      JZ = hZ.o.SoundReset,
      cZ = qZ.xb.ReplayFailed,
      bZ = qZ.xb.RecorderEvent;
    class AZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ZZ, this.memory = fZ, this.audio = QZ, this.serverIds = new Int32Array(256).fill(hZ.Uc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(hZ.t.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new hZ.V(ZZ, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.y_(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ZZ, fZ) {
        const QZ = this.eventView();
        return new Uint8Array(QZ.buffer, QZ.byteOffset + ZZ, fZ)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return hZ.t.localId(this.apiView, 0)
      }
      localDeaths() {
        return hZ.t.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ZZ = this.apiView,
          fZ = hZ.t.entRenderPtr(ZZ, 0),
          QZ = hZ.t.entVisPtr(ZZ, 0),
          aZ = hZ.t.entCapacity(ZZ, 0);
        if (fZ !== this.renderPtr || QZ !== this.visPtr || aZ !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = fZ, this.visPtr = QZ, this.capacity = aZ, this.renderBuffer = this.buffer;
          const ZZ = this.memoryView(Float32Array, fZ, aZ * oZ, "the render array"),
            sZ = this.memoryView(Uint8Array, QZ, aZ, "the visibility array");
          this.renderCapacity = ZZ && sZ ? aZ : 0, this.render = ZZ && sZ ? ZZ : new Float32Array(0), this.vis = ZZ && sZ ? sZ : new Uint8Array(0)
        }
      }
      memoryView(ZZ, fZ, QZ, aZ) {
        try {
          return (0, zZ.s)(ZZ, this.memory().buffer, fZ, QZ, aZ)
        } catch (sZ) {
          return this.keepCorruption(sZ), null
        }
      }
      memoryData(ZZ, fZ, QZ, aZ) {
        try {
          return (0, zZ.f)(this.memory().buffer, ZZ, fZ, QZ, aZ)
        } catch (sZ) {
          return this.keepCorruption(sZ), null
        }
      }
      scratchData(ZZ, fZ) {
        const QZ = this.scratch(),
          aZ = this.scratchView;
        return (null === aZ || void 0 === aZ ? void 0 : aZ.buffer) === this.memory().buffer && aZ.byteOffset === QZ && aZ.byteLength >= ZZ ? aZ : (this.scratchView = this.memoryData(QZ, ZZ, 8, fZ), this.scratchView)
      }
      reportCorruption(ZZ) {
        this.keepCorruption(new zZ.e(ZZ))
      }
      keepCorruption(ZZ) {
        if (!(ZZ instanceof zZ.e)) throw ZZ;
        this.corruption ??= ZZ
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ZZ, fZ, QZ) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: aZ,
          len: sZ
        } = ZZ;
        this.eventsPtr = aZ, this.eventsLen = sZ, this.eventsBuffer = null;
        const GZ = this.eventView();
        for (let NZ = 0; NZ < sZ;) {
          const ZZ = GZ.getUint32(NZ, !0),
            QZ = 65535 & ZZ,
            aZ = ZZ >>> 16,
            sZ = NZ + qZ.tb;
          if (QZ === hZ.o.EntitySpawned) {
            var pZ;
            if (aZ !== hZ.Mb.BYTES) throw MZ(QZ, NZ, aZ);
            const ZZ = hZ.Mb.serverId(GZ, sZ);
            this.spawned(ZZ, hZ.Mb.index(GZ, sZ), hZ.Mb.kind(GZ, sZ)), null === (pZ = fZ.entityAdded) || void 0 === pZ || pZ.call(fZ, ZZ)
          } else if ((QZ === hZ.o.ChunkSlot || QZ === hZ.o.EntityInfoChanged) && !(0, hZ.le)(QZ, GZ, sZ, aZ, fZ)) throw MZ(QZ, NZ, aZ);
          NZ = sZ + (0, qZ.Le)(aZ)
        }
        try {
          var yZ;
          null === (yZ = fZ.afterPrescan) || void 0 === yZ || yZ.call(fZ), this.throwCorruption(), !QZ() && this.dispatch(ZZ, fZ, QZ) && (this.throwCorruption(), this.applyListener(), void 0 !== ZZ.afterWalkMs && (ZZ.afterWalkMs = performance.now()), fZ.afterWalk(ZZ.kind)), this.throwCorruption()
        } catch (rZ) {
          throw rZ instanceof zZ.e && (this.corruption ??= rZ), rZ
        } finally {
          QZ() || null !== this.corruption || this.applyDespawns(sZ, fZ)
        }
      }
      applyDespawns(ZZ, fZ) {
        const QZ = this.eventView();
        for (let sZ = 0; sZ < ZZ;) {
          const ZZ = QZ.getUint32(sZ, !0),
            GZ = sZ + qZ.tb;
          if ((65535 & ZZ) === hZ.o.EntityDespawned && ZZ >>> 16 === hZ.Mb.BYTES) {
            const ZZ = hZ.Mb.serverId(QZ, GZ);
            var aZ;
            if (this.despawned(ZZ, hZ.Mb.index(QZ, GZ))) null === (aZ = fZ.entityRemoved) || void 0 === aZ || aZ.call(fZ, ZZ)
          }
          sZ = GZ + (0, qZ.Le)(ZZ >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ZZ, fZ, QZ) {
        const {
          len: aZ,
          net: sZ,
          netOffsets: GZ
        } = ZZ;
        let pZ = this.eventView(),
          yZ = 0;
        const rZ = fZ.netBatch;
        for (let AZ = 0; AZ < aZ;) {
          const ZZ = pZ.getUint32(AZ, !0),
            WZ = 65535 & ZZ,
            SZ = ZZ >>> 16,
            LZ = AZ + qZ.tb,
            XZ = yZ < sZ.length && GZ[yZ] === AZ;
          if (XZ && null !== rZ && void 0 !== rZ && rZ.joins(sZ[yZ])) {
            const ZZ = yZ;
            let NZ = LZ + (0, qZ.Le)(SZ);
            for (yZ++; NZ < aZ && yZ < sZ.length && GZ[yZ] === NZ && rZ.joins(sZ[yZ]);) NZ += qZ.tb + (0, qZ.Le)(pZ.getUint32(NZ, !0) >>> 16), yZ++;
            const gZ = yZ;
            if (rZ.run((() => {
                for (let aZ = ZZ; aZ < gZ && !QZ(); aZ++) fZ.netEvent(sZ[aZ])
              })), QZ()) return !1;
            pZ = this.eventView(), AZ = NZ;
            continue
          }
          let dZ = !1;
          if (XZ) fZ.netEvent(sZ[yZ]), yZ++, dZ = !0;
          else if (WZ === qZ.xb.LocalPlayerBound) {
            var NZ;
            if (SZ !== qZ.ec) throw MZ(WZ, AZ, SZ);
            null === (NZ = fZ.localPlayerBound) || void 0 === NZ || NZ.call(fZ, pZ.getInt32(LZ, !0)), dZ = !0
          } else if (WZ === qZ.xb.LocalHurt) {
            var gZ;
            if (SZ !== qZ.dc) throw MZ(WZ, AZ, SZ);
            null === (gZ = fZ.localHurt) || void 0 === gZ || gZ.call(fZ, pZ.getInt32(LZ, !0), pZ.getFloat32(LZ + 4, !0), pZ.getUint32(LZ + 8, !0)), dZ = !0
          } else if (WZ === qZ.xb.AttackHit) {
            var IZ;
            if (SZ !== qZ.p) throw MZ(WZ, AZ, SZ);
            const ZZ = pZ.getFloat32(LZ, !0),
              QZ = pZ.getFloat32(LZ + 4, !0),
              aZ = pZ.getFloat32(LZ + 8, !0),
              sZ = pZ.getUint32(LZ + 12, !0);
            null === (IZ = fZ.attackHit) || void 0 === IZ || IZ.call(fZ, ZZ, QZ, aZ, 0 !== (sZ & qZ.D.Crit), 0 !== (sZ & qZ.D.HitSelf))
          } else if (WZ === qZ.xb.PhysicsType) {
            var CZ;
            if (SZ !== qZ.Kc) throw MZ(WZ, AZ, SZ);
            null === (CZ = fZ.physicsType) || void 0 === CZ || CZ.call(fZ, pZ.getUint32(LZ, !0), pZ.getInt32(LZ + 4, !0)), dZ = !0
          } else if (WZ === qZ.xb.VehicleEffect) {
            var KZ;
            const ZZ = eZ(pZ, LZ, SZ);
            if (null === ZZ) throw MZ(WZ, AZ, SZ);
            null === (KZ = fZ.vehicleEffect) || void 0 === KZ || KZ.call(fZ, ZZ.op, ZZ.name, ZZ.icon, ZZ.level, ZZ.durationMs), dZ = !0
          } else if (WZ === qZ.xb.ZoomChanged) {
            var vZ;
            if (SZ !== qZ.re) throw MZ(WZ, AZ, SZ);
            null === (vZ = fZ.zoomChanged) || void 0 === vZ || vZ.call(fZ, pZ.getFloat32(LZ, !0), pZ.getUint8(LZ + 4)), dZ = !0
          } else if (WZ === qZ.xb.ZoomDisabled) {
            var uZ;
            if (0 !== SZ) throw MZ(WZ, AZ, SZ);
            null === (uZ = fZ.zoomDisabled) || void 0 === uZ || uZ.call(fZ), dZ = !0
          } else if (WZ === qZ.xb.BhopDisabled) {
            var zZ;
            if (0 !== SZ) throw MZ(WZ, AZ, SZ);
            null === (zZ = fZ.bhopDisabled) || void 0 === zZ || zZ.call(fZ), dZ = !0
          } else if (WZ === qZ.xb.GameCamera) {
            var oZ;
            null === (oZ = fZ.gameCamera) || void 0 === oZ || oZ.call(fZ, new Uint8Array(pZ.buffer, pZ.byteOffset + LZ, SZ).slice()), dZ = !0
          } else if (WZ === hZ.o.ChunkSlot || WZ === hZ.o.EntityInfoChanged);
          else if (WZ >= nZ && WZ <= JZ) {
            if (this.audio && !this.audio.onAudioEvent(WZ, pZ, LZ, SZ)) throw MZ(WZ, AZ, SZ)
          } else if (WZ >= cZ && WZ <= bZ) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(WZ, pZ, LZ, SZ)) throw MZ(WZ, AZ, SZ);
              dZ = !0
            }
          } else if (WZ >= hZ.fd && WZ <= hZ.gd && WZ !== qZ.xb.EnvLighting) {
            if (!(0, hZ.le)(WZ, pZ, LZ, SZ, fZ)) throw MZ(WZ, AZ, SZ);
            dZ = !0
          }
          if (dZ) {
            if (QZ()) return !1;
            pZ = this.eventView()
          }
          AZ = LZ + (0, qZ.Le)(SZ)
        }
        return !QZ()
      }
      applyListener() {
        var ZZ;
        if (!this.audio) return;
        const fZ = hZ.t.audioViewPtr(this.apiView, 0),
          QZ = this.memory().buffer;
        let aZ = this.audioView;
        (null === (ZZ = aZ) || void 0 === ZZ ? void 0 : ZZ.buffer) === QZ && aZ.byteOffset === fZ || (aZ = (0, zZ.f)(QZ, fZ, hZ.x.BYTES, 8, "the audio view"), this.audioView = aZ), aZ && this.audio.applyListener(aZ)
      }
      indexOf(ZZ) {
        return this.indexById.get("number" === typeof ZZ ? ZZ : +ZZ)
      }
      isLocal(ZZ) {
        return ZZ !== hZ.Uc && ZZ === hZ.t.localId(this.apiView, 0)
      }
      eW(ZZ) {
        const fZ = [0, 0, 0];
        return this.readPosition("number" === typeof ZZ ? ZZ : +ZZ, fZ) ? fZ : null
      }
      readPosition(ZZ, fZ) {
        const QZ = this.apiView;
        if (void 0 !== this.indexById.get(ZZ) && this.isLocal(ZZ)) {
          for (let ZZ = 0; ZZ < 3; ZZ++) fZ[ZZ] = hZ.t.localPos(QZ, 0, ZZ);
          return !0
        }
        return this.readDrawnPosition(ZZ, fZ)
      }
      readDrawnPosition(ZZ, fZ) {
        const QZ = this.apiView,
          aZ = this.indexById.get(ZZ);
        if (void 0 === aZ || aZ >= this.renderCapacity) return fZ[0] = fZ[1] = fZ[2] = NaN, !1;
        const sZ = aZ * oZ;
        for (let GZ = 0; GZ < 3; GZ++) fZ[GZ] = this.render[sZ + GZ] + hZ.t.origin(QZ, 0, GZ);
        return !0
      }
      checkValid(ZZ) {
        return void 0 !== this.indexOf(ZZ)
      }
      isAlive(ZZ) {
        const fZ = this.indexOf(ZZ);
        if (void 0 === fZ) return null;
        if (this.ensureViews(), fZ >= this.renderCapacity) return null;
        const QZ = this.vis[fZ];
        return 0 === QZ ? null : 0 !== (QZ & hZ.ke.Alive)
      }
      getEntityType(ZZ) {
        const fZ = this.indexOf(ZZ);
        return void 0 === fZ ? this.isLocal("number" === typeof ZZ ? ZZ : +ZZ) ? "Player" : null : SZ(this.kinds[fZ])
      }
      spawned(ZZ, fZ, QZ) {
        if (fZ >= 1048576) throw new zZ.e(`entity ${ZZ} spawned at index ${fZ}`);
        this.ensureIndex(fZ), this.serverIds[fZ] === ZZ && null !== this.idStr[fZ] || (this.idStr[fZ] = String(ZZ)), this.serverIds[fZ] = ZZ, this.kinds[fZ] = QZ, this.indexById.set(ZZ, fZ)
      }
      despawned(ZZ, fZ) {
        let QZ = !1;
        return this.indexById.get(ZZ) === fZ && (this.indexById.delete(ZZ), QZ = !0), fZ < this.serverIds.length && this.serverIds[fZ] === ZZ && (this.serverIds[fZ] = hZ.Uc, this.kinds[fZ] = 0, this.idStr[fZ] = null), QZ
      }
      ensureIndex(ZZ) {
        const fZ = this.serverIds.length;
        if (ZZ < fZ) return;
        let QZ = 2 * fZ;
        for (; QZ <= ZZ;) QZ *= 2;
        const aZ = new Int32Array(QZ).fill(hZ.Uc);
        aZ.set(this.serverIds), this.serverIds = aZ;
        const sZ = new Uint16Array(QZ);
        sZ.set(this.kinds), this.kinds = sZ;
        for (let GZ = fZ; GZ < QZ; GZ++) this.idStr.push(null)
      }
      eventView() {
        const ZZ = this.memory().buffer;
        return ZZ !== this.eventsBuffer && (this.eventsBuffer = ZZ, this.events = new DataView(ZZ, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ZZ = this.memory().buffer;
        this.buffer = ZZ, this.viewPtr < 0 && (this.viewPtr = this.core.wR()), this.view = new DataView(ZZ, this.viewPtr, hZ.t.BYTES), this.rereadDirectory()
      }
    }

    function WZ(ZZ) {
      return ZZ >>> hZ.c === hZ.q.Item
    }

    function SZ(ZZ) {
      var fZ, QZ;
      const aZ = ZZ & hZ.e;
      switch (ZZ >>> hZ.c) {
        case hZ.q.Lifeform:
          return null !== (fZ = CZ.h[aZ]) && void 0 !== fZ ? fZ : null;
        case hZ.q.Throwable:
          return null !== (QZ = uZ[aZ]) && void 0 !== QZ ? QZ : null;
        case hZ.q.Mesh:
          return "Mesh";
        case hZ.q.Audio:
          return "AudioEntity";
        case hZ.q.Item:
          return "Item";
        default:
          return null
      }
    }
    const LZ = new TextDecoder;

    function eZ(ZZ, fZ, QZ) {
      if (QZ < qZ.Xd.HEAD_BYTES) return null;
      const aZ = ZZ.getUint32(fZ, !0),
        sZ = ZZ.getUint32(fZ + 20, !0),
        GZ = ZZ.getUint32(fZ + 24, !0),
        pZ = qZ.Xd.HEAD_BYTES + (0, qZ.Le)(sZ);
      if (aZ !== qZ.Xd.UPDATE && aZ !== qZ.Xd.REMOVE || sZ > QZ || pZ + GZ > QZ) return null;
      const yZ = (QZ, aZ) => LZ.decode(new Uint8Array(ZZ.buffer, ZZ.byteOffset + fZ + QZ, aZ)),
        rZ = ZZ.getFloat64(fZ + 12, !0);
      return {
        op: aZ,
        level: ZZ.getFloat64(fZ + 4, !0),
        durationMs: Number.isNaN(rZ) ? null : rZ,
        name: yZ(qZ.Xd.HEAD_BYTES, sZ),
        icon: yZ(pZ, GZ)
      }
    }

    function MZ(ZZ, fZ, QZ) {
      return new zZ.e(`event ${ZZ} at ${fZ} of ${QZ} bytes`)
    }
    var XZ = QZ(43174),
      dZ = QZ(746),
      EZ = QZ(44542);
    var tZ = QZ(39560),
      iZ = QZ(43028),
      HZ = QZ(2656),
      PZ = QZ(13345),
      UZ = QZ(44864),
      kZ = QZ(2586),
      VZ = QZ(42924);
    const DZ = ["linear", "easeIn", "easeOut", "easeInOut"],
      YZ = ["feet", "eye"],
      OZ = ["movement", "camera", "cursor"],
      FZ = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function TZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ZZ === fZ || Number.isNaN(ZZ) && Number.isNaN(fZ)) return !0;
      if ("object" !== typeof ZZ || "object" !== typeof fZ || null === ZZ || null === fZ || Array.isArray(ZZ) !== Array.isArray(fZ)) return !1;
      const aZ = ZZ,
        sZ = fZ;
      for (const GZ of new Set([...Object.keys(aZ), ...Object.keys(sZ)]))
        if (!QZ.includes(GZ) && !TZ(aZ[GZ], sZ[GZ])) return !1;
      return !0
    }
    const RZ = 1e4,
      mZ = 10,
      lZ = 120,
      xZ = 128,
      wZ = 5e3,
      jZ = 1e4,
      BZ = 5e3,
      Zf = 200,
      ff = 333,
      Qf = 180,
      af = 64,
      sf = 6e5,
      Gf = 64,
      pf = 128,
      yf = 360,
      rf = 90,
      Nf = 1e6,
      gf = 1e-6,
      If = -1,
      Cf = 2,
      Kf = "#000000";
    var vf = QZ(43224);

    function uf(ZZ, fZ, QZ, aZ) {
      if (!(aZ > 0)) return fZ;
      const sZ = fZ > ZZ ? Math.min(fZ, ZZ + QZ / aZ) : Math.max(fZ, ZZ - QZ / aZ);
      return Math.abs(fZ - sZ) < 1e-9 ? fZ : sZ
    }
    class qf {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.cW = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Kf,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ZZ) {
        !this.isGoingOut() && this.sinceTurnMs < ff ? this.waiting = {
          turn: "out",
          transition: ZZ
        } : (this.waiting = null, this.startOut(ZZ))
      }
      fadeIn(ZZ) {
        this.isGoingOut() ? this.sinceTurnMs < ff ? this.waiting = {
          turn: "in",
          minMs: ZZ
        } : (this.waiting = null, this.startIn(ZZ)) : this.waiting = null
      }
      advance(ZZ) {
        const fZ = this.waiting;
        if (null === fZ) return this.step(ZZ);
        const QZ = ff - this.sinceTurnMs;
        if (QZ > ZZ) return this.step(ZZ);
        const aZ = this.step(QZ);
        return this.waiting = null, "out" === fZ.turn ? this.startOut(fZ.transition) : this.startIn(fZ.minMs), this.step(ZZ - QZ) || aZ
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ZZ) {
        ("in" === this.phase || null === this.phase && this.clearMs < ff) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ZZ.colour), this.outMs = ZZ.outMs, this.holdMs = ZZ.holdMs, this.inMs = ZZ.inMs
      }
      startIn(ZZ) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ZZ, this.inMs)
      }
      step(ZZ) {
        const fZ = this.screen;
        this.sinceTurnMs += ZZ, null === this.phase && (this.clearMs += ZZ);
        let QZ = !1,
          aZ = ZZ;
        if ("out" === this.phase) {
          const sZ = (1 - fZ.alpha) * this.outMs;
          if (fZ.alpha = uf(fZ.alpha, 1, ZZ, this.outMs), fZ.alpha < 1) return !1;
          this.phase = "hold", this.cW = 0, aZ = Math.max(0, ZZ - sZ), QZ = !0
        }
        let sZ = ZZ;
        if ("hold" === this.phase) {
          this.cW += aZ;
          const ZZ = Math.min(this.cW - this.holdMs, this.sinceTurnMs - ff);
          if (ZZ < 0 || QZ) return QZ;
          this.phase = "in", this.sinceTurnMs = ZZ, sZ = ZZ
        }
        return "in" === this.phase && (fZ.alpha = uf(fZ.alpha, 0, sZ, this.inMs), fZ.alpha <= 0 && (this.phase = null, this.clearMs = 0)), QZ
      }
    }
    const zf = {
      Xk: 0,
      Vk: 0
    };

    function hf(ZZ, fZ) {
      return fZ[0] = ZZ[0], fZ[1] = ZZ[1], fZ[2] = ZZ[2], fZ
    }

    function of(ZZ, fZ) {
      return hf(ZZ.position, fZ.position), fZ.heading = ZZ.heading, fZ.pitch = ZZ.pitch, fZ.fov = ZZ.fov, fZ
    }

    function nf(ZZ, fZ) {
      return Array.isArray(ZZ) && ZZ.length === fZ && ZZ.every(Number.isFinite)
    }

    function Jf(ZZ) {
      return nf(ZZ.position, 3) && Number.isFinite(ZZ.heading) && Number.isFinite(ZZ.pitch) && Number.isFinite(ZZ.fov)
    }
    const bf = DZ,
      Af = OZ,
      Wf = YZ;

    function Sf(ZZ, fZ, QZ, aZ) {
      return Number.isFinite(ZZ) ? Math.min(QZ, Math.max(fZ, ZZ)) : aZ
    }

    function Lf(ZZ, fZ, QZ) {
      return void 0 !== ZZ && Number.isFinite(ZZ) ? Math.min(QZ, Math.max(fZ, ZZ)) : void 0
    }

    function ef(ZZ) {
      const fZ = Nf;
      return [Math.min(fZ, Math.max(-fZ, ZZ[0])), Math.min(fZ, Math.max(-fZ, ZZ[1])), Math.min(fZ, Math.max(-fZ, ZZ[2]))]
    }

    function Mf(ZZ) {
      return "string" === typeof ZZ ? ZZ : nf(ZZ, 3) ? ef(ZZ) : void 0
    }
    const Xf = new RegExp("^-[1-9][0-9]*$");

    function df(ZZ) {
      return "string" === typeof ZZ && Xf.test(ZZ)
    }

    function Ef(ZZ) {
      const fZ = [];
      if (!Array.isArray(ZZ)) return fZ;
      for (const QZ of ZZ.slice(0, Gf)) {
        const ZZ = Mf(QZ);
        void 0 === ZZ || "string" === typeof ZZ && !df(ZZ) || fZ.push(ZZ)
      }
      return fZ
    }

    function tf(ZZ) {
      if (!nf(ZZ, 3)) return;
      const fZ = Math.max(Math.abs(ZZ[0]), Math.abs(ZZ[1]), Math.abs(ZZ[2])),
        QZ = Math.hypot(ZZ[0] / fZ, ZZ[1] / fZ, ZZ[2] / fZ);
      return 0 === fZ || fZ * QZ < gf ? void 0 : [ZZ[0] / fZ / QZ, ZZ[1] / fZ / QZ, ZZ[2] / fZ / QZ]
    }

    function Hf(ZZ) {
      if (void 0 !== ZZ) return "string" === typeof ZZ ? bf.includes(ZZ) ? ZZ : void 0 : nf(ZZ, 4) ? [Sf(ZZ[0], 0, 1, 0), Sf(ZZ[1], If, Cf, 0), Sf(ZZ[2], 0, 1, 1), Sf(ZZ[3], If, Cf, 1)] : "linear"
    }

    function Pf(ZZ) {
      if (ZZ) return {
        maxYaw: Sf(ZZ.maxYaw, 0, Qf, 0),
        maxPitch: Sf(ZZ.maxPitch, 0, Qf, 0),
        returnMs: Lf(ZZ.returnMs, 0, jZ)
      }
    }
    const Uf = new RegExp("^#[0-9a-fA-F]{6}$");

    function kf(ZZ) {
      var fZ;
      if ("object" !== typeof ZZ || null === ZZ) return;
      const QZ = BZ,
        aZ = Zf;
      return {
        colour: "string" === typeof ZZ.colour && Uf.test(ZZ.colour) ? ZZ.colour : Kf,
        outMs: Sf(ZZ.outMs, aZ, QZ, aZ),
        holdMs: Sf(null !== (fZ = ZZ.holdMs) && void 0 !== fZ ? fZ : 0, 0, QZ, 0),
        inMs: Sf(ZZ.inMs, aZ, QZ, aZ)
      }
    }

    function Vf(ZZ) {
      return !0 === ZZ || void 0
    }

    function Df(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ) return !1;
      const fZ = ZZ.lookAt;
      return Number.isFinite(ZZ.timeMs) && nf(ZZ.position, 3) && (void 0 === fZ || "string" === typeof fZ || nf(fZ, 3))
    }

    function Yf(ZZ) {
      return {
        ...ZZ,
        timeMs: Sf(ZZ.timeMs, 0, sf, 0),
        position: ef(ZZ.position),
        lookAt: Mf(ZZ.lookAt),
        lookDirection: tf(ZZ.lookDirection),
        fov: Lf(ZZ.fov, mZ, lZ),
        easing: Hf(ZZ.easing)
      }
    }

    function Of(ZZ) {
      const fZ = [];
      if (!Array.isArray(ZZ)) return fZ;
      for (const QZ of ZZ.slice(0, af)) {
        if (!Df(QZ)) continue;
        const ZZ = Yf(QZ);
        (0 === fZ.length || ZZ.timeMs > fZ[fZ.length - 1].timeMs) && fZ.push(ZZ)
      }
      return fZ
    }
    var Ff = QZ(43230),
      Tf = QZ(42863);

    function Rf(ZZ, fZ) {
      for (let QZ = 0; QZ < fZ.length; QZ++) fZ[QZ] = ZZ[QZ]
    }

    function mf(ZZ, fZ) {
      var QZ;
      return null !== (QZ = ZZ.fov) && void 0 !== QZ ? QZ : fZ.getDefaultFov()
    }

    function lf(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = 2 / aZ,
        pZ = Math.exp(-GZ * sZ);
      for (let yZ = 0; yZ < ZZ.length; yZ++) {
        const aZ = ZZ[yZ] - QZ[yZ],
          rZ = (fZ[yZ] + GZ * aZ) * sZ;
        ZZ[yZ] = QZ[yZ] + (aZ + rZ) * pZ, fZ[yZ] = (fZ[yZ] - GZ * rZ) * pZ
      }
    }
    class xf {
      constructor(ZZ, fZ, QZ, aZ) {
        var sZ, GZ, pZ, yZ, rZ;
        this.settings = ZZ, this.JC = fZ, this.targets = QZ, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.DH = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, VZ.u)((0, kZ.k)(null !== (sZ = ZZ.viewHeading) && void 0 !== sZ ? sZ : 0)),
          pitch: (0, VZ.i)((0, kZ.k)(null !== (GZ = ZZ.viewElevation) && void 0 !== GZ ? GZ : 45))
        }, this.closestDistance = null !== (pZ = ZZ.closestDistance) && void 0 !== pZ ? pZ : Math.min(6, null !== (yZ = ZZ.furthestDistance) && void 0 !== yZ ? yZ : 1 / 0), this.furthestDistance = null !== (rZ = ZZ.furthestDistance) && void 0 !== rZ ? rZ : Math.max(64, this.closestDistance);
        const NZ = (0, VZ.g)(this.base.heading, this.base.pitch, this.forward),
          gZ = aZ.position,
          IZ = this.closestDistance;
        this.goal = [gZ[0] + NZ[0] * IZ, gZ[1] + NZ[1] * IZ, gZ[2] + NZ[2] * IZ, IZ, this.base.heading, this.base.pitch]
      }
      update(ZZ, fZ, QZ) {
        var aZ, sZ;
        this.placeGoal(null !== (aZ = this.settings.fov) && void 0 !== aZ ? aZ : this.JC.getBaseFov()), this.goal[4] = (0, VZ.A)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const GZ = null !== (sZ = this.settings.smoothMs) && void 0 !== sZ ? sZ : 400;
        !this.started || GZ < 1 ? (Rf(this.goal, this.smoothed), this.DH.fill(0), this.started = !0) : lf(this.smoothed, this.DH, this.goal, GZ, ZZ), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, VZ.i)(this.smoothed[5]), fZ.apply(this.angles, QZ);
        const pZ = (0, VZ.g)(QZ.heading, QZ.pitch, this.forward);
        for (let yZ = 0; yZ < 3; yZ++) QZ.position[yZ] = this.smoothed[yZ] - pZ[yZ] * this.smoothed[3];
        QZ.fov = mf(this.settings, this.JC)
      }
      continueFrom(ZZ) {
        ZZ instanceof xf && (Rf(ZZ.goal, this.goal), Rf(ZZ.smoothed, this.smoothed), Rf(ZZ.DH, this.DH), this.framedTargets = ZZ.framedTargets, this.started = ZZ.started)
      }
      reset() {
        this.DH.fill(0), this.started = !1
      }
      placeGoal(ZZ) {
        var fZ;
        let QZ = 0;
        for (const NZ of this.settings.targets) {
          const ZZ = this.targets.currentAimPoint(NZ);
          ZZ && hf(ZZ, this.pointAt(QZ++))
        }
        if (QZ > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ZZ = this.targets.aimPoint(this.JC.localPlayerId);
          ZZ && hf(ZZ, this.pointAt(QZ++))
        }
        const aZ = this.goal;
        if (0 === QZ) return void(aZ[3] = this.withinDistances(aZ[3]));
        for (let NZ = 0; NZ < 3; NZ++) {
          let ZZ = 1 / 0,
            fZ = -1 / 0;
          for (let aZ = 0; aZ < QZ; aZ++) ZZ = Math.min(ZZ, this.points[aZ][NZ]), fZ = Math.max(fZ, this.points[aZ][NZ]);
          aZ[NZ] = (ZZ + fZ) / 2
        }
        let sZ = 0;
        for (let NZ = 0; NZ < QZ; NZ++) {
          const ZZ = this.points[NZ];
          sZ = Math.max(sZ, Math.hypot(ZZ[0] - aZ[0], ZZ[1] - aZ[1], ZZ[2] - aZ[2]))
        }
        const GZ = Math.tan((0, kZ.k)(ZZ) / 2),
          pZ = Math.atan(GZ * (!0 === this.settings.letterbox ? Tf.h : 1)),
          yZ = Math.atan(GZ * this.JC.getAspectRatio()),
          rZ = (sZ + (null !== (fZ = this.settings.padding) && void 0 !== fZ ? fZ : 2)) / Math.sin(Math.min(pZ, yZ));
        aZ[3] = this.withinDistances(rZ)
      }
      withinDistances(ZZ) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ZZ))
      }
      pointAt(ZZ) {
        return ZZ === this.points.length && this.points.push([0, 0, 0]), this.points[ZZ]
      }
    }
    class wf {
      constructor(ZZ) {
        this.limits = ZZ, this.yawOffset = 0, this.pitchOffset = 0, this.jV = 0, this.pointedAt = null
      }
      continueFrom(ZZ) {
        this.limits && (this.yawOffset = ZZ.yawOffset, this.pitchOffset = ZZ.pitchOffset, this.jV = ZZ.jV)
      }
      update(ZZ, fZ) {
        const QZ = this.limits;
        if (!QZ) return;
        const aZ = Number.isFinite(fZ.Xk) ? fZ.Xk : 0,
          sZ = Number.isFinite(fZ.Vk) ? fZ.Vk : 0;
        if (fZ.pointedAt) this.jV = 0, this.pointedAt = {
          heading: fZ.pointedAt.heading,
          pitch: fZ.pointedAt.pitch
        };
        else if (0 !== aZ || 0 !== sZ) this.jV = 0, this.yawOffset += aZ, this.pitchOffset += sZ;
        else {
          const fZ = Math.max(0, this.jV + ZZ - 200) - Math.max(0, this.jV - 200);
          if (this.jV += ZZ, void 0 !== QZ.returnMs && fZ > 0) {
            const ZZ = QZ.returnMs > 0 ? Math.exp(-3 * fZ / QZ.returnMs) : 0;
            this.yawOffset *= ZZ, this.pitchOffset *= ZZ
          }
        }
        this.clampOffsets(QZ)
      }
      clampOffsets(ZZ) {
        if (ZZ.maxYaw >= 180) this.yawOffset = (0, VZ.x)(0, this.yawOffset);
        else {
          const fZ = (0, kZ.k)(ZZ.maxYaw);
          this.yawOffset = Math.max(-fZ, Math.min(fZ, this.yawOffset))
        }
        const fZ = (0, kZ.k)(ZZ.maxPitch);
        this.pitchOffset = Math.max(-fZ, Math.min(fZ, this.pitchOffset))
      }
      apply(ZZ, fZ) {
        this.pointedAt && this.limits && (this.yawOffset = (0, VZ.x)(ZZ.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ZZ.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const QZ = (0, VZ.i)(ZZ.pitch + this.pitchOffset);
        this.pitchOffset = QZ - ZZ.pitch, fZ.heading = (0, VZ.u)(ZZ.heading + this.yawOffset), fZ.pitch = QZ
      }
      unapply(ZZ, fZ) {
        fZ.heading = (0, VZ.u)(ZZ.heading - this.yawOffset), fZ.pitch = (0, VZ.i)(ZZ.pitch - this.pitchOffset)
      }
    }
    const jf = 1e-6;

    function Bf(ZZ) {
      return Math.sqrt(ZZ[0] * ZZ[0] + ZZ[1] * ZZ[1] + ZZ[2] * ZZ[2])
    }

    function ZQ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = sZ * sZ,
        pZ = GZ * sZ;
      return (2 * pZ - 3 * GZ + 1) * ZZ + (pZ - 2 * GZ + sZ) * fZ + (-2 * pZ + 3 * GZ) * QZ + (pZ - GZ) * aZ
    }

    function fQ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = sZ * sZ;
      return (6 * GZ - 6 * sZ) * ZZ + (3 * GZ - 4 * sZ + 1) * fZ + (-6 * GZ + 6 * sZ) * QZ + (3 * GZ - 2 * sZ) * aZ
    }

    function QQ(ZZ, fZ) {
      const QZ = fZ[0] - ZZ[0],
        aZ = fZ[1] - ZZ[1],
        sZ = fZ[2] - ZZ[2];
      return Math.sqrt(QZ * QZ + aZ * aZ + sZ * sZ)
    }

    function aQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      for (let pZ = 0; pZ < 3; pZ++) GZ[pZ] = sZ ? ZZ[pZ] * aZ : QZ[pZ] - fZ[pZ];
      return sZ && function(ZZ, fZ) {
        const QZ = Bf(ZZ);
        if (QZ > fZ) {
          const aZ = fZ / QZ;
          ZZ[0] *= aZ, ZZ[1] *= aZ, ZZ[2] *= aZ
        }
      }(GZ, 3 * QQ(fZ, QZ)), GZ
    }

    function sQ(ZZ, fZ, QZ, aZ) {
      for (let sZ = 0; sZ < 3; sZ++) aZ[sZ] = 6 * (fZ[sZ] - ZZ[sZ]) - 2 * QZ[sZ];
      if (Bf(aZ) < jf)
        for (let sZ = 0; sZ < 3; sZ++) aZ[sZ] = fZ[sZ] - ZZ[sZ];
      return aZ
    }

    function GQ(ZZ, fZ) {
      return [2 * fZ[0] - ZZ[0], 2 * fZ[1] - ZZ[1], 2 * fZ[2] - ZZ[2]]
    }

    function pQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      if (!GZ && !pZ) return 0;
      const yZ = GZ ? ZZ : 2 * fZ - QZ,
        rZ = pZ ? QZ : 2 * fZ - ZZ,
        NZ = GZ ? aZ : sZ,
        gZ = pZ ? sZ : aZ,
        IZ = (fZ - yZ) / NZ,
        CZ = (rZ - fZ) / gZ;
      if (IZ * CZ <= 0) return 0;
      const KZ = (rZ - yZ) / (NZ + gZ),
        vZ = 3 * Math.min(Math.abs(IZ), Math.abs(CZ));
      return Math.max(-vZ, Math.min(vZ, KZ))
    }

    function yQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      const {
        u: yZ,
        segmentMs: rZ
      } = ZZ;
      if (!ZZ.curved) return QZ + (aZ - QZ) * yZ;
      return ZQ(QZ, pQ(fZ, QZ, aZ, ZZ.beforeMs, rZ, GZ, !0) * rZ, aZ, pQ(QZ, aZ, sZ, rZ, ZZ.afterMs, !0, pZ) * rZ, yZ)
    }

    function rQ(ZZ) {
      return Math.abs(ZZ.pitch) >= VZ.c
    }
    class NQ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.nodes = ZZ, this.prevNodes = QZ, this.nextNodes = aZ, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ZZ.map(((ZZ, QZ) => this.nodeTangent(fZ, sZ, QZ)))
      }
      sample(ZZ, fZ, QZ) {
        const {
          index: aZ,
          toIndex: sZ,
          segmentMs: GZ,
          curved: pZ
        } = ZZ, yZ = this.fromAngles, rZ = this.toAngles, NZ = this.nodeAngles(aZ, QZ.position, fZ, yZ), gZ = this.nodeAngles(sZ, QZ.position, fZ, rZ);
        if (GZ > 0 && "aim" !== NZ && "aim" !== gZ && this.liveTangent(ZZ, yZ)) return QZ.heading = (0, VZ.u)(yZ.heading), void(QZ.pitch = yZ.pitch);
        if ("none" === NZ && "none" === gZ) return;
        !pZ && GZ > 0 && ("tangent" === NZ && this.liveTangent(ZZ, yZ), "tangent" === gZ && this.liveTangent(ZZ, rZ)), "none" === NZ ? (0, VZ.k)(rZ, yZ) : "none" === gZ && (0, VZ.k)(yZ, rZ);
        const IZ = pZ && ZZ.beforeIndex >= 0 && "none" !== this.nodeAngles(ZZ.beforeIndex, QZ.position, fZ, this.beforeAngles),
          CZ = pZ && ZZ.afterIndex >= 0 && "none" !== this.nodeAngles(ZZ.afterIndex, QZ.position, fZ, this.afterAngles),
          KZ = (0, VZ.A)(yZ.heading, rZ.heading),
          vZ = yQ(ZZ, IZ ? (0, VZ.A)(yZ.heading, this.beforeAngles.heading) : 0, yZ.heading, KZ, CZ ? (0, VZ.A)(KZ, this.afterAngles.heading) : 0, IZ, CZ);
        QZ.heading = (0, VZ.u)(vZ), QZ.pitch = (0, VZ.i)(yQ(ZZ, this.beforeAngles.pitch, yZ.pitch, rZ.pitch, this.afterAngles.pitch, IZ, CZ))
      }
      nodeAngles(ZZ, fZ, QZ, aZ) {
        const sZ = this.rawNodeAngles(ZZ, fZ, QZ, aZ);
        return "none" !== sZ && rQ(aZ) && !this.borrowHeading(this.prevNodes[ZZ], fZ, QZ, aZ) && this.borrowHeading(this.nextNodes[ZZ], fZ, QZ, aZ), sZ
      }
      borrowHeading(ZZ, fZ, QZ, aZ) {
        const sZ = this.borrowedAngles;
        return !(ZZ < 0 || "none" === this.rawNodeAngles(ZZ, fZ, QZ, sZ) || rQ(sZ)) && (aZ.heading = sZ.heading, !0)
      }
      rawNodeAngles(ZZ, fZ, QZ, aZ) {
        const sZ = this.nodes[ZZ].keyframe;
        if (sZ.lookDirection) return (0, VZ.o)(sZ.lookDirection, aZ), "aim";
        if (void 0 !== sZ.lookAt) {
          const ZZ = QZ(sZ.lookAt);
          if (ZZ) return (0, VZ.s)(fZ, ZZ, aZ), "aim"
        }
        const GZ = this.tangents[ZZ];
        return GZ ? ((0, VZ.k)(GZ, aZ), "tangent") : "none"
      }
      liveTangent(ZZ, fZ) {
        const QZ = this.nodes[ZZ.index].position,
          aZ = this.nodes[ZZ.toIndex].position,
          sZ = this.derivative;
        for (let GZ = 0; GZ < 3; GZ++) sZ[GZ] = fQ(QZ[GZ], ZZ.fromTangent[GZ], aZ[GZ], ZZ.toTangent[GZ], ZZ.u);
        return Bf(sZ) > 1e-9 ? ((0, VZ.o)(sZ, fZ), !0) : !(QQ(QZ, aZ) < jf) && ((0, VZ.o)(sQ(QZ, aZ, ZZ.u < .5 ? ZZ.toTangent : ZZ.fromTangent, sZ), fZ), !0)
      }
      nodeTangent(ZZ, fZ, QZ) {
        var aZ;
        const sZ = ZZ[QZ];
        if (Bf(sZ) > 1e-9) return (0, VZ.o)(sZ, {
          heading: 0,
          pitch: 0
        });
        const GZ = null !== (aZ = this.restDirectionTo(QZ, QZ + 1, ZZ, fZ)) && void 0 !== aZ ? aZ : this.restDirectionTo(QZ, QZ - 1, ZZ, fZ);
        return GZ ? (0, VZ.o)(GZ, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ZZ, fZ, QZ, aZ) {
        const sZ = this.nodes[ZZ],
          GZ = this.nodes[fZ];
        if (!GZ || QQ(sZ.position, GZ.position) < jf) return null;
        const [pZ, yZ] = fZ > ZZ ? [sZ, GZ] : [GZ, sZ], rZ = aQ(QZ[fZ], pZ.position, yZ.position, yZ.timeMs - pZ.timeMs, aZ, [0, 0, 0]);
        return sQ(pZ.position, yZ.position, rZ, [0, 0, 0])
      }
    }

    function gQ(ZZ, fZ) {
      const QZ = ZZ.lookDirection || fZ.lookDirection ? function(ZZ, fZ) {
        if (!ZZ || !fZ) return ZZ === fZ;
        const QZ = Bf(ZZ),
          aZ = Bf(fZ);
        return Math.hypot(ZZ[0] / QZ - fZ[0] / aZ, ZZ[1] / QZ - fZ[1] / aZ, ZZ[2] / QZ - fZ[2] / aZ) < jf
      }(ZZ.lookDirection, fZ.lookDirection) : (aZ = ZZ.lookAt, sZ = fZ.lookAt, "object" !== typeof aZ || "object" !== typeof sZ ? aZ === sZ : QQ(aZ, sZ) < jf);
      var aZ, sZ;
      return QQ(ZZ.position, fZ.position) < jf && ZZ.fov === fZ.fov && QZ
    }
    class IQ {
      constructor(ZZ, fZ, QZ) {
        if (this.smooth = fZ, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === ZZ.length) throw new Error("A camera path needs at least one keyframe");
        for (let pZ = 1; pZ < ZZ.length; pZ++)
          if (!(ZZ[pZ].timeMs > ZZ[pZ - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ZZ.map((ZZ => {
          var fZ;
          return {
            timeMs: ZZ.timeMs,
            position: [...ZZ.position],
            keyframe: ZZ,
            easing: (0, vf.s)(null !== (fZ = ZZ.easing) && void 0 !== fZ ? fZ : "linear")
          }
        }));
        const aZ = this.nodes[0],
          sZ = this.nodes[this.nodes.length - 1],
          GZ = QZ && this.nodes.length > 1;
        GZ && !gQ(aZ.keyframe, sZ.keyframe) && this.nodes.push({
          ...aZ,
          timeMs: sZ.timeMs + (sZ.timeMs - aZ.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = GZ ? this.nodes[this.nodes.length - 1].timeMs - aZ.timeMs : 0, this.prevNodes = this.nodes.map(((ZZ, fZ) => this.neighbour(fZ, -1))), this.nextNodes = this.nodes.map(((ZZ, fZ) => this.neighbour(fZ, 1))), this.prevGaps = this.prevNodes.map(((ZZ, fZ) => ZZ >= 0 ? this.gapMs(fZ, -1) : 0)), this.nextGaps = this.nextNodes.map(((ZZ, fZ) => ZZ >= 0 ? this.gapMs(fZ, 1) : 0)), this.velocities = this.nodes.map(((ZZ, fZ) => {
          const QZ = this.prevNodes[fZ],
            aZ = this.nextNodes[fZ];
          return function(ZZ, fZ, QZ, aZ, sZ, GZ) {
            if (GZ[0] = 0, GZ[1] = 0, GZ[2] = 0, !ZZ && !QZ) return GZ;
            const pZ = null !== ZZ && void 0 !== ZZ ? ZZ : GQ(null !== QZ && void 0 !== QZ ? QZ : fZ, fZ),
              yZ = null !== QZ && void 0 !== QZ ? QZ : GQ(null !== ZZ && void 0 !== ZZ ? ZZ : fZ, fZ),
              rZ = ZZ ? aZ : sZ,
              NZ = QZ ? sZ : aZ,
              gZ = QQ(pZ, fZ),
              IZ = QQ(fZ, yZ);
            if (gZ < jf || IZ < jf) return GZ;
            const CZ = Math.sqrt(gZ),
              KZ = Math.sqrt(IZ),
              vZ = (CZ + KZ) / (rZ + NZ);
            for (let uZ = 0; uZ < 3; uZ++) {
              const ZZ = (fZ[uZ] - pZ[uZ]) / CZ - (yZ[uZ] - pZ[uZ]) / (CZ + KZ) + (yZ[uZ] - fZ[uZ]) / KZ;
              GZ[uZ] = ZZ * vZ
            }
            return GZ
          }(QZ >= 0 ? this.nodes[QZ].position : null, ZZ.position, aZ >= 0 ? this.nodes[aZ].position : null, this.prevGaps[fZ], this.nextGaps[fZ], [0, 0, 0])
        })), this.aim = new NQ(this.nodes, this.velocities, this.prevNodes, this.nextNodes, fZ)
      }
      sample(ZZ, fZ, QZ, aZ) {
        const sZ = this.findSegment(this.pathTime(ZZ));
        this.samplePosition(sZ, aZ.position), this.aim.sample(sZ, fZ, aZ);
        const {
          beforeIndex: GZ,
          afterIndex: pZ
        } = sZ;
        aZ.fov = yQ(sZ, GZ >= 0 ? this.fovAt(GZ, QZ) : 0, this.fovAt(sZ.index, QZ), this.fovAt(sZ.toIndex, QZ), pZ >= 0 ? this.fovAt(pZ, QZ) : 0, GZ >= 0, pZ >= 0)
      }
      pathTime(ZZ) {
        const fZ = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ZZ <= fZ) return ZZ;
        const QZ = ZZ - fZ;
        return fZ + QZ - this.loopMs * Math.floor(QZ / this.loopMs)
      }
      findSegment(ZZ) {
        const fZ = this.nodes,
          QZ = this.segment;
        let aZ = QZ.index;
        for (ZZ < fZ[aZ].timeMs && (aZ = 0); aZ < fZ.length - 2 && fZ[aZ + 1].timeMs <= ZZ;) aZ++;
        const sZ = Math.min(aZ + 1, fZ.length - 1),
          GZ = fZ[sZ].timeMs - fZ[aZ].timeMs;
        return QZ.index = aZ, QZ.toIndex = sZ, QZ.segmentMs = GZ, QZ.u = GZ > 0 ? (0, vf.o)((ZZ - fZ[aZ].timeMs) / GZ, fZ[aZ].easing) : 1, QZ.curved = this.smooth && GZ > 0, QZ.beforeIndex = this.prevNodes[aZ], QZ.afterIndex = this.nextNodes[sZ], QZ.beforeMs = this.prevGaps[aZ], QZ.afterMs = this.nextGaps[sZ], QZ
      }
      samplePosition(ZZ, fZ) {
        const {
          fromTangent: QZ,
          toTangent: aZ,
          curved: sZ
        } = ZZ, GZ = this.nodes[ZZ.index].position, pZ = this.nodes[ZZ.toIndex].position;
        aQ(this.velocities[ZZ.index], GZ, pZ, ZZ.segmentMs, sZ, QZ), aQ(this.velocities[ZZ.toIndex], GZ, pZ, ZZ.segmentMs, sZ, aZ);
        const yZ = ZZ.u;
        for (let rZ = 0; rZ < 3; rZ++) fZ[rZ] = sZ ? ZQ(GZ[rZ], QZ[rZ], pZ[rZ], aZ[rZ], yZ) : GZ[rZ] + (pZ[rZ] - GZ[rZ]) * yZ
      }
      fovAt(ZZ, fZ) {
        var QZ;
        return null !== (QZ = this.nodes[ZZ].keyframe.fov) && void 0 !== QZ ? QZ : fZ
      }
      neighbour(ZZ, fZ) {
        const QZ = this.nodes.length - 1,
          aZ = ZZ + fZ;
        return aZ >= 0 && aZ <= QZ ? aZ : this.loopMs <= 0 || QZ < 2 ? -1 : aZ < 0 ? QZ - 1 : 1
      }
      gapMs(ZZ, fZ) {
        const QZ = this.nodes.length - 1;
        if (1 === fZ) {
          const fZ = ZZ === QZ ? 0 : ZZ;
          return this.nodes[fZ + 1].timeMs - this.nodes[fZ].timeMs
        }
        const aZ = 0 === ZZ ? QZ : ZZ;
        return this.nodes[aZ].timeMs - this.nodes[aZ - 1].timeMs
      }
    }

    function CQ(ZZ, fZ, QZ) {
      return null !== QZ && Number.isFinite(QZ) ? (ZZ.set(fZ, QZ), QZ) : ZZ.get(fZ)
    }
    class KQ {
      constructor(ZZ) {
        this.JC = ZZ, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = fZ => ZZ.getEntityPosition(fZ), this.readAimPoint = fZ => ZZ.getEntityAimPoint(fZ)
      }
      aimPoint(ZZ) {
        return "string" !== typeof ZZ ? nf(ZZ, 3) ? ZZ : null : this.resolve(ZZ, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ZZ) {
        const fZ = "string" === typeof ZZ ? this.JC.getEntityAimPoint(ZZ) : ZZ;
        return fZ && nf(fZ, 3) ? fZ : null
      }
      feetPosition(ZZ) {
        return this.resolve(ZZ, this.readFeet, this.lastFeet)
      }
      heading(ZZ) {
        const fZ = CQ(this.lastHeadings, ZZ, this.JC.getEntityHeading(ZZ));
        return void 0 !== fZ ? fZ : ZZ === this.JC.localPlayerId ? 0 : this.heading(this.JC.localPlayerId)
      }
      pitch(ZZ) {
        var fZ;
        return null !== (fZ = CQ(this.lastPitches, ZZ, this.JC.getEntityPitch(ZZ))) && void 0 !== fZ ? fZ : 0
      }
      lookHeading(ZZ) {
        var fZ;
        return null !== (fZ = CQ(this.lastLookHeadings, ZZ, this.JC.getEntityLookHeading(ZZ))) && void 0 !== fZ ? fZ : this.heading(ZZ)
      }
      resolve(ZZ, fZ, QZ) {
        const aZ = fZ(ZZ);
        let sZ = QZ.get(ZZ);
        return aZ && nf(aZ, 3) ? (sZ || (sZ = [0, 0, 0], QZ.set(ZZ, sZ)), sZ[0] = aZ[0], sZ[1] = aZ[1], sZ[2] = aZ[2], sZ) : sZ || (ZZ === this.JC.localPlayerId ? null : this.resolve(this.JC.localPlayerId, fZ, QZ))
      }
    }
    const vQ = 20 * Math.PI / 180,
      uQ = Math.cos(vQ);
    class qQ {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ZZ, fZ, QZ, aZ) {
        this.advance(aZ);
        const sZ = this.slice;
        ZZ < fZ && (ZZ < this.nearest[sZ] || !this.holdsAlong(sZ, QZ)) && (this.nearest[sZ] = ZZ, this.nearestDir.set(QZ, 3 * sZ));
        let GZ = Math.min(ZZ, fZ);
        for (let rZ = 0; rZ < 8; rZ++) this.nearest[rZ] < GZ && this.holdsAlong(rZ, QZ) && (GZ = this.nearest[rZ]);
        const pZ = this.distance,
          yZ = pZ < 0 || GZ <= pZ ? GZ : GZ + (pZ - GZ) * Math.exp(-aZ / 150);
        return fZ - yZ < .001 ? (this.reset(), fZ) : (this.distance = yZ, yZ)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      MZZ(ZZ) {
        this.distance = ZZ.distance, this.nearest.set(ZZ.nearest), this.nearestDir.set(ZZ.nearestDir), this.slice = ZZ.slice, this.sliceLeftMs = ZZ.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ZZ, fZ) {
        const QZ = 3 * ZZ;
        return fZ[0] * this.nearestDir[QZ] + fZ[1] * this.nearestDir[QZ + 1] + fZ[2] * this.nearestDir[QZ + 2] >= uQ
      }
      advance(ZZ) {
        if (ZZ >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ZZ; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function zQ(ZZ) {
      return {
        heading: ZZ.heading,
        pitch: ZZ.pitch
      }
    }

    function hQ(ZZ, fZ) {
      Number.isFinite(ZZ.heading) && Number.isFinite(ZZ.pitch) || (0, VZ.k)(fZ, ZZ)
    }

    function oQ(ZZ, fZ, QZ, aZ, sZ) {
      if (fZ) return void(0, VZ.o)(fZ, sZ);
      const GZ = aZ.aimPoint(QZ);
      GZ && (0, VZ.s)(ZZ, GZ, sZ)
    }
    class nQ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.settings = ZZ, this.JC = fZ, this.targets = QZ, this.base = void 0, this.base = zQ(aZ)
      }
      update(ZZ, fZ, QZ) {
        var aZ;
        const sZ = this.settings;
        hf(sZ.position, QZ.position), oQ(sZ.position, sZ.lookDirection, null !== (aZ = sZ.lookAt) && void 0 !== aZ ? aZ : this.JC.localPlayerId, this.targets, this.base), fZ.apply(this.base, QZ), QZ.fov = mf(sZ, this.JC)
      }
      continueFrom(ZZ) {
        ZZ instanceof nQ && (0, VZ.k)(ZZ.base, this.base)
      }
      reset(ZZ) {
        hQ(this.base, ZZ)
      }
    }
    class JQ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.settings = ZZ, this.JC = fZ, this.targets = QZ, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.DH = [0, 0, 0], this.started = !1, this.pull = new qQ, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new Ff.c, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = zQ(aZ), this.goal = [...aZ.position]
      }
      update(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        const pZ = this.settings,
          yZ = null !== (sZ = pZ.target) && void 0 !== sZ ? sZ : this.JC.localPlayerId,
          rZ = this.targets.feetPosition(yZ),
          NZ = "eye" === pZ.anchor,
          gZ = NZ && !pZ.lookDirection && void 0 === pZ.lookAt;
        this.drag.update(aZ);
        let IZ = !1;
        var CZ, KZ;
        rZ && (IZ = this.foundFeet && QQ(this.lastFeet, rZ) > 32 + .1 * ZZ, hf(rZ, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (CZ = NZ ? this.targets.aimPoint(yZ) : null) && void 0 !== CZ ? CZ : rZ, yZ), gZ || this.drag.orbit(this.goal, null !== (KZ = this.targets.aimPoint(yZ)) && void 0 !== KZ ? KZ : rZ));
        const vZ = null !== (GZ = pZ.smoothMs) && void 0 !== GZ ? GZ : 0;
        !this.started || vZ < 1 || IZ ? (hf(this.goal, this.smoothed), this.DH.fill(0), this.started = !0) : lf(this.smoothed, this.DH, this.goal, vZ, ZZ), IZ && this.pull.reset(), hf(this.smoothed, QZ.position);
        const uZ = !0 === pZ.avoidTerrain ? this.pullIn(yZ, ZZ, QZ) : 1;
        let qZ = this.goal;
        if ("target" === pZ.offsetSpace) qZ = QZ.position;
        else if (uZ < 1) {
          qZ = this.aimOrigin;
          for (let ZZ = 0; ZZ < 3; ZZ++) qZ[ZZ] = QZ.position[ZZ] + (this.goal[ZZ] - this.smoothed[ZZ]) * uZ
        }
        if (gZ) {
          const fZ = this.targets.lookHeading(yZ),
            QZ = this.targets.pitch(yZ),
            aZ = 1 - Math.exp(-ZZ / 50),
            sZ = (0, VZ.u)(this.eyeHeading + (0, VZ.x)(this.eyeHeading, fZ) * aZ),
            GZ = this.eyePitch + (QZ - this.eyePitch) * aZ,
            pZ = yZ !== this.JC.localPlayerId && Number.isFinite(sZ) && Number.isFinite(GZ) && !IZ;
          this.eyeHeading = pZ ? sZ : (0, VZ.u)(fZ), this.eyePitch = pZ ? GZ : QZ, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var zZ;
          this.eyeHeading = NaN, this.eyePitch = NaN, oQ(qZ, pZ.lookDirection, null !== (zZ = pZ.lookAt) && void 0 !== zZ ? zZ : yZ, this.targets, this.base)
        }
        fZ.apply(gZ && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, QZ), QZ.fov = mf(pZ, this.JC)
      }
      continueFrom(ZZ) {
        ZZ instanceof JQ && TZ(ZZ.settings.target, this.settings.target) && ((0, VZ.k)(ZZ.base, this.base), hf(ZZ.goal, this.goal), hf(ZZ.lastFeet, this.lastFeet), this.foundFeet = ZZ.foundFeet, hf(ZZ.smoothed, this.smoothed), hf(ZZ.DH, this.DH), this.started = ZZ.started, this.eyeHeading = ZZ.eyeHeading, this.eyePitch = ZZ.eyePitch, ZZ.settings.anchor === this.settings.anchor && this.drag.MZZ(ZZ.drag), !0 === ZZ.settings.avoidTerrain && this.pull.MZZ(ZZ.pull))
      }
      reset(ZZ) {
        hQ(this.base, ZZ), this.DH.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ZZ, fZ, QZ) {
        const aZ = this.targets.aimPoint(ZZ),
          sZ = QZ.position,
          GZ = aZ ? QQ(aZ, sZ) : NaN;
        if (!aZ || !(GZ > 0)) return this.pull.reset(), 1;
        const pZ = this.toCamera;
        for (let rZ = 0; rZ < 3; rZ++) pZ[rZ] = (sZ[rZ] - aZ[rZ]) / GZ;
        const yZ = this.pull.update(function(ZZ, fZ, QZ, aZ) {
          const sZ = ZZ.raycastTerrain(fZ, QZ, aZ);
          return null !== sZ && Number.isFinite(sZ) ? Math.min(aZ, Math.max(0, sZ - .2)) : aZ
        }(this.JC, aZ, pZ, GZ), GZ, pZ, fZ);
        if (yZ >= GZ) return 1;
        for (let rZ = 0; rZ < 3; rZ++) sZ[rZ] = aZ[rZ] + pZ[rZ] * yZ;
        return yZ / GZ
      }
      placeGoal(ZZ, fZ) {
        const QZ = this.settings.offset;
        let aZ = QZ[0],
          sZ = QZ[2];
        if ("target" === this.settings.offsetSpace) {
          const ZZ = this.targets.heading(fZ),
            GZ = Math.cos(ZZ),
            pZ = Math.sin(ZZ);
          aZ = QZ[0] * GZ + QZ[2] * pZ, sZ = -QZ[0] * pZ + QZ[2] * GZ
        }
        this.goal[0] = ZZ[0] + aZ, this.goal[1] = ZZ[1] + QZ[1], this.goal[2] = ZZ[2] + sZ
      }
    }
    class cQ {
      constructor(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        this.settings = ZZ, this.JC = fZ, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ZZ.keyframes.length > 0 ? new IQ(ZZ.keyframes, null === (sZ = ZZ.smooth) || void 0 === sZ || sZ, null !== (GZ = ZZ.loop) && void 0 !== GZ && GZ) : null, this.base = of(aZ, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = ZZ => QZ.aimPoint(ZZ)
      }
      update(ZZ, fZ, QZ) {
        this.elapsedMs += ZZ;
        const aZ = mf(this.settings, this.JC);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, aZ, this.base) : this.base.fov = aZ, hf(this.base.position, QZ.position), QZ.fov = this.base.fov, fZ.apply(this.base, QZ)
      }
      continueFrom(ZZ) {
        ZZ instanceof cQ && TZ(ZZ.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ZZ.elapsedMs, of(ZZ.base, this.base))
      }
      reset(ZZ) {
        hQ(this.base, ZZ), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function bQ(ZZ, fZ) {
      return function(ZZ, fZ) {
        return TZ(ZZ, fZ, FZ)
      }(ZZ, fZ)
    }
    class AQ {
      constructor(ZZ, fZ, QZ) {
        var aZ;
        this.settings = ZZ, this.JC = fZ, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const sZ = null !== QZ && QZ.settings.mode === ZZ.mode,
          GZ = sZ ? QZ.pose : fZ.getDefaultPose();
        this.pose = of(GZ, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = of(sZ ? QZ.lastGoodPose : GZ, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new wf(ZZ.playerLook), this.targets = null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.targets) && void 0 !== aZ ? aZ : new KQ(fZ);
        const pZ = of(GZ, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        sZ && QZ.look.unapply(pZ, pZ), this.mode = function(ZZ, fZ, QZ, aZ) {
          switch (ZZ.mode) {
            case "fixed":
              return new nQ(ZZ, fZ, QZ, aZ);
            case "follow":
              return new JQ(ZZ, fZ, QZ, aZ);
            case "path":
              return new cQ(ZZ, fZ, QZ, aZ);
            case "frame":
              return new xf(ZZ, fZ, QZ, aZ)
          }
        }(ZZ, fZ, this.targets, pZ), sZ && (this.look.continueFrom(QZ.look), this.mode.continueFrom(QZ.mode))
      }
      update(ZZ, fZ) {
        return this.look.update(ZZ, fZ), this.mode.update(ZZ, this.look, this.pose, fZ), Jf(this.pose) ? of(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), of(this.lastGoodPose, this.pose), this.mode.reset(Jf(this.lastGoodPose) ? this.lastGoodPose : this.JC.getDefaultPose())), this.pose
      }
    }

    function WQ(ZZ) {
      return [0, 0, ZZ[2], ZZ[3]]
    }
    class SQ {
      constructor(ZZ) {
        this.JC = ZZ, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new qf, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(ZZ) {
        const fZ = function(ZZ) {
          if ("object" !== typeof ZZ || null === ZZ) return {
            mode: "default"
          };
          const fZ = {
              blendInMs: Lf(ZZ.blendInMs, 0, RZ),
              blendEasing: Hf(ZZ.blendEasing),
              transition: kf(ZZ.transition),
              letterbox: Vf(ZZ.letterbox),
              hideHud: Vf(ZZ.hideHud)
            },
            QZ = {
              mode: "default",
              ...fZ
            };
          if ("default" === ZZ.mode || "fixed" === ZZ.mode && !nf(ZZ.position, 3)) return QZ;
          const aZ = {
            ...fZ,
            fov: Lf(ZZ.fov, mZ, lZ),
            playerFacing: (sZ = ZZ.playerFacing, Af.includes(sZ) ? sZ : void 0),
            playerLook: Pf(ZZ.playerLook)
          };
          var sZ, GZ, pZ;
          switch (ZZ.mode) {
            case "fixed":
              return {
                ...ZZ, ...aZ, position: ef(ZZ.position), lookAt: Mf(ZZ.lookAt), lookDirection: tf(ZZ.lookDirection)
              };
            case "follow":
              return {
                ...ZZ, ...aZ, target: "string" === typeof ZZ.target ? ZZ.target : void 0, anchor: (pZ = ZZ.anchor, Wf.includes(pZ) ? pZ : void 0), lookAt: Mf(ZZ.lookAt), offset: (GZ = ZZ.offset, Array.isArray(GZ) ? [Sf(GZ[0], -xZ, xZ, 0), Sf(GZ[1], -xZ, xZ, 0), Sf(GZ[2], -xZ, xZ, 0)] : [0, 0, 0]), lookDirection: tf(ZZ.lookDirection), smoothMs: Lf(ZZ.smoothMs, 0, wZ)
              };
            case "path":
              return {
                ...ZZ, ...aZ, keyframes: Of(ZZ.keyframes)
              };
            case "frame":
              return {
                ...ZZ, ...aZ, targets: Ef(ZZ.targets), viewHeading: Lf(ZZ.viewHeading, -yf, yf), viewElevation: Lf(ZZ.viewElevation, 0, rf), padding: Lf(ZZ.padding, 0, pf), closestDistance: Lf(ZZ.closestDistance, 0, pf), furthestDistance: Lf(ZZ.furthestDistance, 0, pf), smoothMs: Lf(ZZ.smoothMs, 0, wZ)
              };
            default:
              return QZ
          }
        }(ZZ);
        if (TZ(fZ, this.pending ? this.pending.settings : this.settings)) return;
        const QZ = bQ(this.settings, fZ);
        if (void 0 !== fZ.transition && !QZ) return this.pending = {
          settings: fZ,
          shot: "default" === fZ.mode ? null : new AQ(fZ, this.JC, null)
        }, void this.fade.fadeOut(fZ.transition);
        const aZ = null !== this.pending;
        this.pending = null, !aZ && QZ || this.fade.fadeIn(Zf), this.show(fZ, !1)
      }
      show(ZZ, fZ) {
        var QZ, aZ;
        if (TZ(ZZ, this.settings)) return;
        const sZ = !fZ && bQ(this.settings, ZZ);
        this.settings = ZZ;
        const GZ = null !== this.blend && this.blend.elapsedMs > 0,
          pZ = of(this.hasOutput ? this.output : this.JC.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === ZZ.mode ? null : new AQ(ZZ, this.JC, fZ ? null : this.shot), sZ) return;
        const yZ = fZ || !this.shot && !this.hasOutput ? 0 : null !== (QZ = ZZ.blendInMs) && void 0 !== QZ ? QZ : 0;
        if (yZ <= 0) return void(this.blend = null);
        const rZ = (0, vf.s)(null !== (aZ = ZZ.blendEasing) && void 0 !== aZ ? aZ : "easeInOut");
        this.blend = {
          from: pZ,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: yZ,
          easing: GZ ? WQ(rZ) : rZ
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
      update(ZZ, fZ) {
        const QZ = Number.isFinite(ZZ) && ZZ > 0 ? ZZ : 0;
        if (this.fade.advance(QZ) && null !== this.pending) {
          const {
            settings: ZZ
          } = this.pending;
          this.pending = null, this.show(ZZ, !0)
        }
        this.loadingPositions.length = 0;
        const aZ = this.pending;
        if (null !== aZ && void 0 !== aZ && aZ.shot) {
          const ZZ = "path" === aZ.settings.mode ? 0 : QZ;
          this.noteLoadingPosition(aZ.shot.update(ZZ, zf).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const sZ = this.shot ? this.shot.update(QZ, fZ) : this.JC.getDefaultPose();
        this.shot && this.noteLoadingPosition(sZ.position);
        const GZ = this.blend;
        if (!GZ) return this.writeOutput(sZ);
        GZ.elapsedMs += QZ;
        const pZ = Math.min(1, GZ.elapsedMs / GZ.durationMs);
        if (GZ.headingDelta = Number.isFinite(GZ.headingDelta) ? (0, VZ.A)(GZ.headingDelta, sZ.heading - GZ.from.heading) : (0, VZ.x)(GZ.from.heading, sZ.heading), function(ZZ, fZ, QZ, aZ, sZ) {
            for (let GZ = 0; GZ < 3; GZ++) sZ.position[GZ] = ZZ.position[GZ] + (fZ.position[GZ] - ZZ.position[GZ]) * aZ;
            sZ.heading = (0, VZ.u)(ZZ.heading + QZ * aZ), sZ.pitch = ZZ.pitch + (fZ.pitch - ZZ.pitch) * aZ, sZ.fov = ZZ.fov + (fZ.fov - ZZ.fov) * aZ
          }(GZ.from, sZ, GZ.headingDelta, (0, vf.o)(pZ, GZ.easing), this.mixed), pZ >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else GZ.fromScripted && this.noteLoadingPosition(GZ.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ZZ) {
        if (ZZ.every(Number.isFinite)) {
          const fZ = this.loadingPositions;
          fZ.push(hf(ZZ, this.loadingSlots[fZ.length]))
        }
      }
      writeOutput(ZZ) {
        const fZ = this.output;
        Jf(ZZ) ? of(ZZ, fZ) : this.hasOutput || of(this.JC.getDefaultPose(), fZ), fZ.pitch = (0, VZ.i)(fZ.pitch);
        const QZ = this.JC.getDefaultFov(),
          aZ = Number.isFinite(QZ) && QZ > 0 && QZ < 180,
          sZ = aZ ? Math.min(mZ, QZ) : mZ,
          GZ = aZ ? Math.max(lZ, QZ) : lZ;
        return fZ.fov = Number.isFinite(fZ.fov) ? Math.min(GZ, Math.max(sZ, fZ.fov)) : GZ, this.hasOutput = !0, fZ
      }
    }
    var LQ = QZ(44488),
      eQ = QZ(4548),
      MQ = QZ(481);

    function XQ(ZZ, fZ) {
      switch (ZZ) {
        case MQ.w.next:
          return 1;
        case MQ.w.previous:
          return -1;
        case MQ.w.view:
          return fZ.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class dQ {
      constructor(ZZ, fZ) {
        this.now = ZZ, this.core = fZ, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.predicted) || void 0 === fZ ? void 0 : fZ.settings) && void 0 !== ZZ ? ZZ : null
      }
      serverCamera(ZZ) {
        const fZ = this.afterReset || null === ZZ || void 0 === ZZ ? void 0 : ZZ.switchSeq;
        this.afterReset = !1;
        const QZ = "number" === typeof fZ && Number.isInteger(fZ) && fZ >= 0 ? fZ : void 0,
          aZ = this.serverSeq;
        if (this.serverSeq = QZ, void 0 === QZ || void 0 !== aZ && QZ < aZ) return this.sent = null !== QZ && void 0 !== QZ ? QZ : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, QZ);
        const sZ = this.predicted;
        return null === sZ || ("follow" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.mode) ? (this.drop(), !0) : !(QZ < sZ.seq) && (this.predicted = null, !0))
      }
      click(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        if (!fZ || null === XQ(ZZ, fZ) || void 0 === this.serverSeq) return null;
        const pZ = this.now();
        pZ - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = pZ;
        const yZ = ++this.sent,
          rZ = function(ZZ, fZ, QZ, aZ) {
            const sZ = XQ(ZZ, fZ),
              {
                order: GZ
              } = fZ;
            if (null === sZ || 0 === sZ || "follow" !== QZ.mode || void 0 === QZ.target) return null;
            const pZ = (0, MQ.Fc)(GZ, QZ.target, sZ);
            if (null === pZ || pZ === QZ.target) return null;
            const yZ = aZ(pZ);
            if (null === yZ) return null;
            const [rZ, NZ, gZ] = yZ, IZ = GZ.includes(QZ.target) ? aZ(QZ.target) : null, CZ = null !== IZ && Math.hypot(IZ[0] - rZ, IZ[1] - NZ, IZ[2] - gZ) <= MQ.x;
            return {
              ...QZ,
              target: pZ,
              blendInMs: CZ ? MQ.y : 0
            }
          }(ZZ, fZ, null !== (sZ = null === (GZ = this.predicted) || void 0 === GZ ? void 0 : GZ.settings) && void 0 !== sZ ? sZ : QZ, aZ);
        if ("follow" !== (null === rZ || void 0 === rZ ? void 0 : rZ.mode) || void 0 === rZ.target) return null;
        this.predicted = {
          seq: yZ,
          settings: rZ
        };
        const NZ = Number(rZ.target);
        var gZ;
        Number.isInteger(NZ) && (null === (gZ = this.core) || void 0 === gZ || gZ.predict(NZ, yZ));
        return rZ
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var ZZ;
        null !== this.predicted && (this.predicted = null, null === (ZZ = this.core) || void 0 === ZZ || ZZ.clear())
      }
    }

    function EQ(ZZ) {
      if (!df(ZZ)) return null;
      const fZ = Number(ZZ);
      return (0 | fZ) === fZ ? fZ : null
    }
    class tQ {
      constructor(ZZ) {
        this.api = ZZ, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.pG = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = hZ.Uc, this.localName = String(hZ.Uc)
      }
      readView() {
        this.defaultPoseRead = !1, this.pG = null;
        const ZZ = this.api.queries.directorView() >= hZ.yb.BYTES ? this.api.scratchData(hZ.yb.BYTES, "the director's view") : null;
        null !== ZZ && (this.defaultFov = (0, kZ.u)(hZ.yb.fov(ZZ, 0)), this.baseFov = (0, kZ.u)(hZ.yb.baseFov(ZZ, 0)), this.aspect = hZ.yb.aspect(ZZ, 0), this.bodyHeading = hZ.yb.bodyHeading(ZZ, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ZZ) {
        this.viewHeading = ZZ
      }
      get localPlayerId() {
        const ZZ = hZ.t.localId(this.api.apiView, 0);
        return ZZ !== this.localId && (this.localId = ZZ, this.localName = String(ZZ)), this.localName
      }
      getEntityPosition(ZZ) {
        return this.readEntity(ZZ) ? this.entityFeet : null
      }
      getEntityAimPoint(ZZ) {
        return this.readEntity(ZZ) ? this.entityAim : null
      }
      getEntityHeading(ZZ) {
        const fZ = EQ(ZZ);
        if (null === fZ) return null;
        const QZ = hZ.t.localId(this.api.apiView, 0);
        return fZ === QZ && QZ !== hZ.Uc ? this.viewHeading : this.readEntity(ZZ) ? this.entityHeading : null
      }
      getEntityPitch(ZZ) {
        return this.readEntity(ZZ) ? this.entityPitch : null
      }
      getEntityLookHeading(ZZ) {
        return this.readEntity(ZZ) ? this.entityLookHeading : null
      }
      raycastTerrain(ZZ, fZ, QZ) {
        const aZ = this.api.queries.cameraSweep(ZZ[0], ZZ[1], ZZ[2], fZ[0], fZ[1], fZ[2], QZ);
        return aZ < QZ - 1e-6 ? aZ : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ZZ = this.defaultPose;
        ZZ.fov = this.defaultFov;
        const fZ = this.api.queries.directorDefaultPose() >= hZ.pb.BYTES ? this.api.scratchData(hZ.pb.BYTES, "the director's default pose") : null;
        if (null === fZ) return ZZ;
        for (let QZ = 0; QZ < 3; QZ++) ZZ.position[QZ] = hZ.pb.eye(fZ, 0, QZ);
        return ZZ.heading = hZ.pb.heading(fZ, 0), ZZ.pitch = hZ.pb.pitch(fZ, 0), ZZ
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
      readEntity(ZZ) {
        const fZ = EQ(ZZ);
        if (null === fZ) return !1;
        if (fZ === this.pG) return this.entityLive;
        this.pG = fZ;
        const QZ = this.api.queries.directorEntity(fZ) >= hZ.sb.BYTES ? this.api.scratchData(hZ.sb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== QZ, null === QZ) return !1;
        for (let GZ = 0; GZ < 3; GZ++) this.entityFeet[GZ] = hZ.sb.feet(QZ, 0, GZ), this.entityAim[GZ] = this.entityFeet[GZ];
        this.entityAim[1] += hZ.sb.eyeHeight(QZ, 0), this.entityHeading = hZ.sb.heading(QZ, 0);
        const aZ = hZ.sb.pitch(QZ, 0);
        this.entityPitch = Number.isNaN(aZ) ? null : aZ;
        const sZ = hZ.sb.lookHeading(QZ, 0);
        return this.entityLookHeading = Number.isNaN(sZ) ? null : sZ, !0
      }
    }
    const iQ = {
        mode: "default"
      },
      HQ = {
        show: () => {},
        clear: () => {}
      };

    function PQ() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class UQ {
      constructor(ZZ) {
        this.options = ZZ, this.JC = void 0, this.director = void 0, this.latest = iQ, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          Xk: 0,
          Vk: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = hZ.lb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.RP = new Int32Array(3 * hZ.Od), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * hZ.Od), this.switchPrediction = void 0, this.JC = new tQ(ZZ.api), this.director = new SQ(this.JC), this.switchPrediction = new dQ((() => this.now()), ZZ.watched)
      }
      settingsChanged(ZZ) {
        let fZ = iQ;
        if (ZZ.length > 0) try {
          fZ = (0, LQ.d)(ZZ)
        } catch {}
        this.latest = fZ, this.switchPrediction.serverCamera(fZ) && (this.pending = fZ)
      }
      predictSpectatorSwitch(ZZ, fZ) {
        const QZ = this.switchPrediction.click(ZZ, fZ, this.latest, (ZZ => this.JC.getEntityPosition(ZZ)));
        null !== QZ && (this.pending = QZ)
      }
      call(ZZ, fZ, QZ, aZ, sZ, GZ) {
        var pZ, yZ;
        this.holding = !1;
        const rZ = this.answeredPose && 0 === (aZ & hZ.vb.Held);
        let NZ;
        try {
          NZ = this.answer(ZZ, fZ, QZ, aZ, sZ, GZ), this.threw = !1
        } catch (gZ) {
          this.options.reportError(gZ);
          NZ = !this.threw && this.answeredPose && !rZ ? this.sendLastPose() : hZ.lb.None, this.threw = !0
        }
        return this.answeredPose = NZ !== hZ.lb.None, this.holding = this.answeredPose && !rZ, null === (pZ = (yZ = this.options).showFacing) || void 0 === pZ || pZ.call(yZ, this.holding ? this.facing : null), NZ
      }
      holdsView() {
        return this.holding
      }
      answer(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          JC: pZ
        } = this;
        pZ.readView();
        if (0 !== (aZ & hZ.vb.Held) || pZ.setViewHeading((0, VZ.u)(pZ.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const ZZ = this.pending;
          this.pending = void 0, this.director.setSettings(ZZ), this.syncShownSettings()
        }
        this.readLook((0, eQ.c)(fZ), (0, eQ.c)(QZ), aZ, (0, eQ.c)(sZ), (0, eQ.c)(GZ));
        const yZ = this.director.update(ZZ / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !yZ) return hZ.lb.None;
        const rZ = this.lastPose;
        return hf(yZ.position, rZ.position), rZ.heading = (0, VZ.u)(yZ.heading), rZ.pitch = (0, VZ.i)(yZ.pitch), rZ.fovRadians = (0, kZ.k)(yZ.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return hZ.lb.Pose;
        switch (this.facing) {
          case "camera":
            return hZ.lb.FaceCamera;
          case "cursor":
            return hZ.lb.FaceCursor;
          default:
            return hZ.lb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ZZ,
          heading: fZ,
          pitch: QZ,
          fovRadians: aZ
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ZZ[0], ZZ[1], ZZ[2], fZ, QZ, aZ) ? hZ.lb.None : this.lastAnswer
      }
      afterFrame(ZZ) {
        ZZ ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = iQ, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const ZZ = this.holding;
        this.idle(), this.holding = ZZ
      }
      idle() {
        var ZZ, fZ, QZ;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new SQ(this.JC), this.pending = null !== (ZZ = this.switchPrediction.shown()) && void 0 !== ZZ ? ZZ : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (fZ = (QZ = this.options).showFacing) || void 0 === fZ || fZ.call(QZ, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ZZ = this.director.getSettings();
        if (ZZ === this.shownSettings) return;
        this.shownSettings = ZZ;
        const fZ = function(ZZ) {
          var fZ;
          const QZ = "default" === ZZ.mode ? "movement" : null !== (fZ = ZZ.playerFacing) && void 0 !== fZ ? fZ : "movement";
          return "cursor" === QZ ? {
            facing: QZ,
            mouseTurns: null
          } : {
            facing: QZ,
            mouseTurns: "default" !== ZZ.mode && void 0 !== ZZ.playerLook ? "look" : "view"
          }
        }(ZZ);
        this.facing = fZ.facing, this.mouseTurns = fZ.mouseTurns
      }
      readLook(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = this.look;
        (0, Ff.k)(GZ);
        const pZ = 0 !== (QZ & hZ.vb.LookPointed);
        if (null === this.mouseTurns && !pZ) return GZ.Xk = 0, GZ.Vk = 0, void(GZ.pointedAt = void 0);
        let yZ;
        pZ && (this.pointedAt.heading = aZ, this.pointedAt.pitch = sZ, yZ = this.pointedAt);
        const {
          JC: rZ
        } = this;
        rZ.setViewHeading(function(ZZ, fZ, QZ, aZ, sZ, GZ) {
          return GZ.Xk = 0, GZ.Vk = 0, GZ.pointedAt = void 0, void 0 !== aZ ? sZ ? (GZ.pointedAt = aZ, ZZ) : (0, VZ.u)(aZ.heading) : sZ ? (GZ.Xk = fZ, GZ.Vk = QZ, ZZ) : (0, VZ.u)(ZZ + fZ)
        }(rZ.getViewHeading(), ZZ, fZ, yZ, "look" === this.mouseTurns, GZ))
      }
      writeCentres(ZZ) {
        const fZ = this.next,
          QZ = Math.min(ZZ.length, hZ.Od);
        for (let aZ = 0; aZ < QZ; aZ++)
          for (let QZ = 0; QZ < 3; QZ++) fZ[3 * aZ + QZ] = Math.floor(ZZ[aZ][QZ] / hZ.F);
        this.setCentres(QZ)
      }
      setCentres(ZZ) {
        const {
          RP: fZ,
          next: QZ
        } = this;
        let aZ = ZZ === this.centresLen;
        for (let sZ = 0; aZ && sZ < 3 * ZZ; sZ++) aZ = fZ[sZ] === QZ[sZ];
        aZ || (fZ.fill(0), fZ.set(QZ.subarray(0, 3 * ZZ)), this.centresLen = ZZ, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ZZ = this.options.cmd();
        null !== ZZ && (0, hZ.Nf)(ZZ, 0, this.RP, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ZZ, fZ, QZ;
        return null !== (ZZ = null === (fZ = (QZ = this.options).screen) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : HQ
      }
      hidden() {
        var ZZ;
        return (null !== (ZZ = this.options.isPageHidden) && void 0 !== ZZ ? ZZ : PQ)()
      }
      now() {
        var ZZ, fZ, QZ;
        return null !== (ZZ = null === (fZ = (QZ = this.options).now) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : performance.now()
      }
    }
    var kQ = QZ(913);
    var VQ = QZ(42416);
    const DQ = hZ.F * hZ.F * hZ.F,
      YQ = Math.log2(hZ.F),
      OQ = hZ.F - 1,
      FQ = 65535,
      TQ = hZ.M.BYTES / 4,
      RQ = new Uint16Array(DQ);

    function mQ(ZZ, fZ, QZ) {
      return ZZ * hZ.F * hZ.F + fZ * hZ.F + QZ
    }
    class lQ {
      constructor(ZZ) {
        this.chunk = ZZ
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ZZ, fZ, QZ) {
        return mQ(ZZ, fZ, QZ)
      }
    }
    class xQ {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class wQ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.table = ZZ, this.slot = fZ, this.generation = QZ, this.epoch = aZ, this.RK = new lQ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = RQ, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get EZZ() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get XZZ() {
        const ZZ = this.gameVoxels(),
          fZ = this.layers ??= new Uint16Array(hZ.F);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let QZ = 0; 0 !== this.staleLayers; QZ++) {
          const aZ = 1 << QZ;
          0 !== (this.staleLayers & aZ) && (this.staleLayers &= ~aZ, fZ[QZ] = jQ(ZZ, QZ))
        }
        return fZ
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ZZ = this.voxelData(),
          fZ = this.writes;
        if (null === fZ || 0 === fZ.ids.size) return ZZ;
        if (fZ.from !== ZZ) {
          const QZ = fZ.patched ??= new Uint16Array(DQ);
          QZ.set(ZZ);
          for (const [ZZ, aZ] of fZ.ids) QZ[ZZ] = aZ;
          fZ.from = ZZ
        }
        return fZ.patched
      }
      written(ZZ) {
        var fZ;
        return null === (fZ = this.writes) || void 0 === fZ ? void 0 : fZ.ids.get(ZZ)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ZZ, fZ, QZ) {
        const aZ = this.writes ??= new xQ;
        aZ.ids.set(ZZ, fZ), QZ && aZ.cleared.add(ZZ), null !== aZ.from && (aZ.patched[ZZ] = fZ);
        const sZ = 1 << (ZZ >> YQ & OQ);
        aZ.layers |= sZ, this.staleLayers |= sZ, this.writeCount++
      }
      clearWrites() {
        const ZZ = this.writes;
        null !== ZZ && (this.staleLayers |= ZZ.layers, ZZ.ids.clear(), ZZ.cleared.clear(), ZZ.layers = 0, ZZ.from = null)
      }
      dataCleared(ZZ) {
        var fZ;
        return !0 === (null === (fZ = this.writes) || void 0 === fZ ? void 0 : fZ.cleared.has(ZZ))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ZZ = this.table.slotWords(),
          fZ = this.slot * TQ;
        if (this.epoch !== this.table.epoch || fZ + TQ > ZZ.length || 0 === ZZ[fZ + 3] || ZZ[fZ + 2] !== this.generation) return this.data = RQ, this.dataPtr = 0, RQ;
        this.version = ZZ[fZ + 1];
        const QZ = ZZ[fZ + 0],
          aZ = ZZ.buffer;
        return QZ === this.dataPtr && aZ === this.dataBuffer || (this.dataPtr = QZ, this.dataBuffer = aZ, this.data = this.table.voxelsAt(aZ, QZ)), this.data
      }
    }

    function jQ(ZZ, fZ) {
      const QZ = ZZ[fZ * hZ.F];
      for (let aZ = 0; aZ < hZ.F; aZ++) {
        const sZ = mQ(aZ, fZ, 0);
        for (let fZ = 0; fZ < hZ.F; fZ++)
          if (ZZ[sZ + fZ] !== QZ) return FQ
      }
      return QZ
    }
    const BQ = new Uint32Array(0);

    function Za(ZZ, fZ, QZ) {
      return mQ(ZZ & OQ, fZ & OQ, QZ & OQ)
    }
    class fa {
      constructor(ZZ, fZ) {
        this.memory = ZZ, this.apiView = fZ, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = BQ, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = BQ, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ZZ, fZ, QZ, aZ, sZ, GZ) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, GZ === hZ.P.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (GZ !== hZ.P.Stored && GZ !== hZ.P.Unloaded) throw new zZ.e(`ChunkSlot flags ${GZ}`);
        const pZ = (0, VQ.e)(ZZ, fZ, QZ);
        if (pZ < 0) return null;
        if (GZ === hZ.P.Unloaded) return this.chunks.delete(pZ), null;
        const yZ = this.chunks.get(pZ);
        return (null === yZ || void 0 === yZ ? void 0 : yZ.slot) === aZ && yZ.generation === sZ || this.chunks.set(pZ, new wQ(this, aZ, sZ, this.epoch)), void 0 === yZ ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ZZ = this.apiView(),
          fZ = hZ.t.chunkSlotsPtr(ZZ, 0),
          QZ = hZ.t.chunkSlotsLen(ZZ, 0);
        fZ === this.slotsPtr && QZ === this.slotsLen || (this.slotsPtr = fZ, this.slotsLen = QZ, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ZZ = this.apiView(),
          fZ = hZ.t.walkThroughPtr(ZZ, 0),
          QZ = hZ.t.walkThroughLen(ZZ, 0);
        fZ === this.walkPtr && QZ === this.walkLen || (this.walkPtr = fZ, this.walkLen = QZ, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const ZZ of this.written) ZZ.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const ZZ = this.memory().buffer;
        var fZ;
        ZZ !== this.slotsBuffer && (this.slotsBuffer = ZZ, this.slots = null !== (fZ = (0, zZ.s)(Uint32Array, ZZ, this.slotsPtr, this.slotsLen * TQ, "the chunk directory")) && void 0 !== fZ ? fZ : BQ);
        return this.slots
      }
      voxelsAt(ZZ, fZ) {
        try {
          var QZ;
          return null !== (QZ = (0, zZ.s)(Uint16Array, ZZ, fZ, DQ, "a chunk's voxels")) && void 0 !== QZ ? QZ : RQ
        } catch (aZ) {
          if (!(aZ instanceof zZ.e)) throw aZ;
          return this.corruption ??= aZ, RQ
        }
      }
      chunk(ZZ, fZ, QZ) {
        var aZ;
        return null !== (aZ = this.chunks.get((0, VQ.e)(ZZ, fZ, QZ))) && void 0 !== aZ ? aZ : null
      }
      isLoaded(ZZ, fZ, QZ) {
        return void 0 !== this.chunkAt(Math.floor(ZZ), Math.floor(fZ), Math.floor(QZ))
      }
      ZI(ZZ, fZ, QZ) {
        var aZ;
        const sZ = Math.floor(ZZ),
          GZ = Math.floor(fZ),
          pZ = Math.floor(QZ),
          yZ = this.chunkAt(sZ, GZ, pZ);
        if (!yZ) return 0;
        const rZ = Za(sZ, GZ, pZ);
        return null !== (aZ = yZ.written(rZ)) && void 0 !== aZ ? aZ : yZ.voxelData()[rZ]
      }
      setOverlay(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const GZ = this.chunkAt(ZZ, fZ, QZ);
        return !!GZ && (GZ.hasWrites() || this.written.push(GZ), GZ.write(Za(ZZ, fZ, QZ), aZ, sZ), !0)
      }
      version(ZZ, fZ, QZ) {
        var aZ, sZ;
        return null !== (aZ = null === (sZ = this.chunks.get((0, VQ.e)(ZZ, fZ, QZ))) || void 0 === sZ ? void 0 : sZ.EZZ) && void 0 !== aZ ? aZ : null
      }
      scan(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
        const rZ = hZ.F;
        let NZ = 0;
        for (let gZ = Math.floor(fZ / rZ); gZ * rZ < sZ; gZ++) {
          const IZ = gZ * rZ,
            CZ = Math.min(sZ - IZ, rZ);
          for (let sZ = Math.floor(ZZ / rZ); sZ * rZ < aZ; sZ++) {
            const KZ = sZ * rZ,
              vZ = Math.min(aZ - KZ, rZ);
            for (let aZ = Math.floor(QZ / rZ); aZ * rZ < GZ; aZ++) {
              const uZ = this.chunks.get((0, VQ.e)(sZ, gZ, aZ));
              if (!uZ) continue;
              const qZ = aZ * rZ,
                zZ = Math.max(QZ - qZ, 0),
                hZ = Math.min(GZ - qZ, rZ),
                oZ = uZ.XZZ,
                nZ = uZ.gameVoxels();
              for (let QZ = Math.max(fZ - IZ, 0); QZ < CZ; QZ++) {
                const fZ = oZ[QZ];
                if (fZ === FQ || 0 !== pZ[fZ]) {
                  NZ++;
                  for (let fZ = Math.max(ZZ - KZ, 0); fZ < vZ; fZ++) {
                    const ZZ = mQ(fZ, QZ, 0);
                    for (let aZ = zZ; aZ < hZ; aZ++) {
                      const sZ = nZ[ZZ + aZ];
                      0 !== pZ[sZ] && yZ.push(KZ + fZ, IZ + QZ, qZ + aZ, sZ)
                    }
                  }
                }
              }
            }
          }
        }
        return NZ
      }
      columnTops(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        ! function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ) {
          const IZ = kQ.h.IC,
            CZ = sZ - QZ;
          let KZ = CZ * (GZ - aZ);
          NZ.fill(0, 0, KZ);
          for (let vZ = Math.floor((yZ - 1) / IZ);
            (vZ + 1) * IZ > pZ; vZ--) {
            const uZ = vZ * IZ;
            for (let qZ = Math.floor(QZ / IZ); qZ * IZ < sZ; qZ++) {
              const zZ = qZ * IZ,
                hZ = Math.max(QZ - zZ, 0),
                oZ = Math.min(sZ - zZ, IZ);
              for (let sZ = Math.floor(aZ / IZ); sZ * IZ < GZ; sZ++) {
                const nZ = ZZ(qZ, vZ, sZ);
                if (!nZ) continue;
                const JZ = sZ * IZ,
                  cZ = Math.max(aZ - JZ, 0),
                  bZ = Math.min(GZ - JZ, IZ),
                  AZ = nZ.XZZ,
                  WZ = nZ.RK,
                  SZ = WZ.data;
                for (let ZZ = Math.min(yZ - 1 - uZ, IZ - 1); ZZ >= Math.max(pZ - uZ, 0); ZZ--) {
                  const sZ = AZ[ZZ],
                    GZ = sZ === fZ;
                  if (GZ || 0 !== rZ[sZ]) {
                    for (let fZ = hZ; fZ < oZ; fZ++)
                      for (let pZ = cZ; pZ < bZ; pZ++) {
                        const yZ = (JZ + pZ - aZ) * CZ + zZ + fZ - QZ;
                        if (0 !== NZ[yZ]) continue;
                        const IZ = GZ ? SZ[WZ.index(fZ, ZZ, pZ)] : sZ;
                        0 !== rZ[IZ] && (NZ[yZ] = IZ, gZ[yZ] = uZ + ZZ, KZ--)
                      }
                    if (0 === KZ) return
                  }
                }
              }
            }
          }
        }(((ZZ, fZ, QZ) => {
          var aZ;
          return null !== (aZ = this.chunks.get((0, VQ.e)(ZZ, fZ, QZ))) && void 0 !== aZ ? aZ : null
        }), FQ, ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ)
      }
      dataCleared(ZZ, fZ, QZ) {
        var aZ;
        const sZ = Math.floor(ZZ),
          GZ = Math.floor(fZ),
          pZ = Math.floor(QZ);
        return !0 === (null === (aZ = this.chunkAt(sZ, GZ, pZ)) || void 0 === aZ ? void 0 : aZ.dataCleared(Za(sZ, GZ, pZ)))
      }
      isWalkThrough(ZZ) {
        if (!Number.isInteger(ZZ) || ZZ < 0 || ZZ > 65535) return !1;
        const fZ = this.walkWords(),
          QZ = ZZ >>> 5;
        return QZ < fZ.length && 1 === (fZ[QZ] >>> (31 & ZZ) & 1)
      }
      walkWords() {
        const ZZ = this.memory().buffer;
        var fZ;
        ZZ !== this.walkBuffer && (this.walkBuffer = ZZ, this.walk = null !== (fZ = (0, zZ.s)(Uint32Array, ZZ, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== fZ ? fZ : BQ);
        return this.walk
      }
      chunkAt(ZZ, fZ, QZ) {
        if ((0 | ZZ) !== ZZ || (0 | fZ) !== fZ || (0 | QZ) !== QZ) return;
        const aZ = (0, VQ.e)(ZZ >> YQ, fZ >> YQ, QZ >> YQ);
        return aZ !== this.lastKey && (this.lastKey = aZ, this.lastChunk = this.chunks.get(aZ)), this.lastChunk
      }
    }
    var Qa = QZ(45861),
      aa = QZ(54679),
      sa = QZ(10264),
      Ga = QZ(54682);
    const pa = {
        qI: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(pZ.kc.map((ZZ => [ZZ, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(pZ.kc.map((ZZ => [ZZ, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      ya = {
        [XZ.g.WOOD]: {},
        [XZ.g.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [XZ.g.SPEED]: {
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
      ra = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      Na = {
        qI: 2.5,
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
        steering: ra
      },
      ga = {
        ...ra,
        gripStrength: 5,
        turnRate: 2.2
      },
      Ia = {
        qI: 3,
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
        steering: ga,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Ca(ZZ, fZ) {
      return {
        ...Ia,
        speedMultiplier: fZ,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: ZZ
        },
        horizontalBounciness: 0,
        steering: {
          ...ga,
          turnRate: 1.65
        }
      }
    }
    const Ka = {
      [XZ.i.KART]: {},
      [XZ.i.OFF_ROADER]: Ia,
      [XZ.i.CAR]: {
        qI: 2.75,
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
          ...ra,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((ZZ => [ZZ, .6])))
      },
      [XZ.i.GOLD_MINING_DRILL]: Ca("Gold Mining Drill", 5),
      [XZ.i.IRON_MINING_DRILL]: Ca("Iron Mining Drill", 4),
      [XZ.i.DIAMOND_MINING_DRILL]: Ca("Diamond Mining Drill", 6),
      [XZ.i.MOONSTONE_MINING_DRILL]: Ca("Moonstone Mining Drill", 7),
      [XZ.i.ARMORED_CAR]: {
        qI: 4.5,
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
          ...ra,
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

    function va(ZZ) {
      return {
        model: "cameraDirection",
        maxSpeed: ZZ,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const ua = {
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
          activeMovementType: XZ.n.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: va(13)
      },
      qa = {
        [XZ.m.WOOD]: {},
        [XZ.m.IRON]: {
          airborneMovement: va(17)
        },
        [XZ.m.GOLD]: {
          airborneMovement: va(21)
        },
        [XZ.m.DIAMOND]: {
          airborneMovement: va(25)
        }
      },
      za = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...oa("Red"),
        airborneMode: {
          activeMovementType: XZ.n.FLOATING,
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
      ha = {
        [XZ.e.YELLOW]: oa("Yellow"),
        [XZ.e.WHITE]: oa("White"),
        [XZ.e.RED]: oa("Red"),
        [XZ.e.PURPLE]: oa("Purple"),
        [XZ.e.PINK]: oa("Pink"),
        [XZ.e.ORANGE]: oa("Orange"),
        [XZ.e.MAGENTA]: oa("Magenta"),
        [XZ.e.LIME]: oa("Lime"),
        [XZ.e.LIGHT_GRAY]: oa("Light Gray"),
        [XZ.e.LIGHT_BLUE]: oa("Light Blue"),
        [XZ.e.GREEN]: oa("Green"),
        [XZ.e.GRAY]: oa("Gray"),
        [XZ.e.CYAN]: oa("Cyan"),
        [XZ.e.BROWN]: oa("Brown"),
        [XZ.e.BLUE]: oa("Blue"),
        [XZ.e.BLACK]: oa("Black")
      };

    function oa(ZZ) {
      return {
        effect: {
          name: "Floating",
          icon: `${ZZ} Balloon`,
          duration: 16e3
        }
      }
    }
    const na = {
      [XZ.r.ROTATION_1]: {
        fixedHeading: 0
      },
      [XZ.r.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [XZ.r.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [XZ.r.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Ja = function(ZZ) {
      return ZZ[ZZ.Unset = 0] = "Unset", ZZ[ZZ.Off = 1] = "Off", ZZ[ZZ.On = 2] = "On", ZZ
    }(Ja || {});
    class ca {
      constructor(ZZ, fZ) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Ga.d,
          ...ZZ
        };
        const QZ = {};
        for (const rZ in fZ) {
          const ZZ = Number(rZ);
          QZ[ZZ] = {
            ...this.baseSettings,
            ...fZ[ZZ]
          }
        }
        this.tierSettings = {
          ...QZ
        };
        const aZ = {},
          sZ = {};
        for (const rZ in this.baseSettings) {
          const ZZ = this.baseSettings[rZ];
          if ("number" !== typeof ZZ) continue;
          let fZ = ZZ,
            QZ = ZZ;
          for (const aZ in this.tierSettings) {
            const ZZ = this.tierSettings[aZ][rZ];
            "number" === typeof ZZ && (ZZ > QZ && (QZ = ZZ), ZZ < fZ && (fZ = ZZ))
          }
          aZ[rZ] = fZ, sZ[rZ] = QZ
        }
        this.minSettings = {
          ...aZ
        }, this.maxSettings = {
          ...sZ
        };
        const GZ = this.buildTierLookups((ZZ => ZZ.speedMultiplierByBlock), ba),
          pZ = this.buildTierLookups((ZZ => ZZ.canAutoStepByBlock), Aa);
        this.baseBlockLookups = {
          speedMultiplier: GZ.base,
          canAutoStep: pZ.base
        };
        const yZ = {};
        for (const rZ in this.tierSettings) {
          const ZZ = Number(rZ);
          yZ[ZZ] = {
            speedMultiplier: GZ.tiers[ZZ],
            canAutoStep: pZ.tiers[ZZ]
          }
        }
        this.tierBlockLookups = yZ
      }
      getAllSettingsForTier(ZZ) {
        return null === ZZ ? this.baseSettings : this.tierSettings[ZZ]
      }
      getBlockLookupsForTier(ZZ) {
        return null === ZZ ? this.baseBlockLookups : this.tierBlockLookups[ZZ]
      }
      getMinSetting(ZZ) {
        return this.minSettings[ZZ]
      }
      getMaxSetting(ZZ) {
        return this.maxSettings[ZZ]
      }
      buildTierLookups(ZZ, fZ) {
        const QZ = ZZ(this.baseSettings),
          aZ = fZ(QZ),
          sZ = {};
        for (const GZ in this.tierSettings) {
          const pZ = Number(GZ),
            yZ = ZZ(this.tierSettings[pZ]);
          sZ[pZ] = yZ === QZ ? aZ : fZ(yZ)
        }
        return {
          base: aZ,
          tiers: sZ
        }
      }
    }

    function ba(ZZ) {
      return (0, pZ.oc)(ZZ) ? null : (0, pZ.R)(sa.l, (fZ => {
        var QZ;
        return null !== (QZ = ZZ[(0, sa.g)(fZ)]) && void 0 !== QZ ? QZ : 1
      }), Float64Array)
    }

    function Aa(ZZ) {
      return (0, pZ.oc)(ZZ) ? null : (0, pZ.R)(sa.l, (fZ => {
        const QZ = ZZ[(0, sa.g)(fZ)];
        return void 0 === QZ ? Ja.Unset : QZ ? Ja.On : Ja.Off
      }), Uint8Array)
    }
    const Wa = {
      [XZ.q.DEFAULT]: new ca(Ga.d, {}),
      [XZ.q.BOAT]: new ca(pa, ya),
      [XZ.q.GLIDER]: new ca(ua, qa),
      [XZ.q.BALLOON]: new ca(za, ha),
      [XZ.q.SLEEPING]: new ca({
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
      }, na),
      [XZ.q.RIDING_MOB]: new ca({
        qI: 1,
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
      [XZ.q.CAR]: new ca(Na, Ka),
      [XZ.q.HOVERCRAFT]: new ca({
        qI: .5,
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
    const Sa = (0, sa.k)("Water"),
      La = (0, sa.k)("Lava"),
      ea = ((0, sa.k)("Air"), (0, sa.k)("River Water"), {
        physicsState: {
          type: XZ.q.CAR,
          tier: XZ.i.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      Ma = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function Xa(ZZ, fZ, QZ) {
      return {
        meshItemName: `INTERNAL_MESH_${ZZ}`,
        physicsState: {
          type: XZ.q.CAR,
          tier: fZ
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
            icon: ZZ
          },
          ...QZ
        }
      }
    }
    const da = (Ea = XZ.q.CAR, ta = XZ.i.OFF_ROADER, Wa[Ea].getAllSettingsForTier(ta));
    var Ea, ta;
    const ia = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: XZ.q.BOAT,
          tier: XZ.g.WOOD
        },
        validBlockIds: [Sa, La],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: XZ.q.BOAT,
          tier: XZ.g.OBSIDIAN
        },
        validBlockIds: [Sa, La],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: XZ.q.BOAT,
          tier: XZ.g.SPEED
        },
        validBlockIds: [Sa],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: XZ.q.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...ea,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: XZ.q.CAR,
          tier: XZ.i.OFF_ROADER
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
        ...Ma,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: XZ.q.CAR,
          tier: XZ.i.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...Ma,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: XZ.q.CAR,
          tier: XZ.i.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...Ma,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: XZ.q.CAR,
          tier: XZ.i.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...Ma,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: XZ.q.CAR,
          tier: XZ.i.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: XZ.q.CAR,
          tier: XZ.i.ARMORED_CAR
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
          type: XZ.q.CAR,
          tier: XZ.i.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": Xa("City Mini", XZ.i.CAR),
      "Muscle Car": Xa("Muscle Car", XZ.i.CAR),
      "Police Car": Xa("Police Car", XZ.i.CAR),
      "F1 Racer": Xa("F1 Racer", XZ.i.KART),
      Truck: Xa("Truck", XZ.i.ARMORED_CAR),
      "Monster Truck": Xa("Monster Truck", XZ.i.OFF_ROADER),
      "Amphibious Buggy": {
        ...Xa("Amphibious Buggy", XZ.i.OFF_ROADER, {
          qI: .5,
          jumpMultiplier: .5 * da.jumpMultiplier / da.qI,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...da.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: Xa("Motorcycle", XZ.i.KART)
    };
    Object.values(ia).map((ZZ => ZZ.meshItemName));
    const Ha = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      Pa = {
        "Yellow Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.YELLOW
          }
        },
        "White Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.WHITE
          }
        },
        "Red Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.RED
          }
        },
        "Purple Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.PURPLE
          }
        },
        "Pink Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.PINK
          }
        },
        "Orange Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.ORANGE
          }
        },
        "Magenta Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.MAGENTA
          }
        },
        "Lime Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.LIME
          }
        },
        "Light Gray Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.GREEN
          }
        },
        "Gray Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.GRAY
          }
        },
        "Cyan Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.CYAN
          }
        },
        "Brown Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.BROWN
          }
        },
        "Blue Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.BLUE
          }
        },
        "Black Balloon": {
          ...Ha,
          physicsState: {
            type: XZ.q.BALLOON,
            tier: XZ.e.BLACK
          }
        }
      };
    const Ua = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      ka = {
        "Wood Hang Glider": {
          ...Ua,
          physicsState: {
            type: XZ.q.GLIDER,
            tier: XZ.m.WOOD
          }
        },
        "Iron Hang Glider": {
          ...Ua,
          physicsState: {
            type: XZ.q.GLIDER,
            tier: XZ.m.IRON
          }
        },
        "Gold Hang Glider": {
          ...Ua,
          physicsState: {
            type: XZ.q.GLIDER,
            tier: XZ.m.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...Ua,
          physicsState: {
            type: XZ.q.GLIDER,
            tier: XZ.m.DIAMOND
          }
        }
      };
    const Va = new Set(Object.values(Pa).map((ZZ => ZZ.physicsState.type))),
      Da = new Set(Object.values(ka).map((ZZ => ZZ.physicsState.type)));

    function Ya(ZZ) {
      return ZZ === XZ.q.DEFAULT || function(ZZ) {
        return Va.has(ZZ) || Da.has(ZZ)
      }(ZZ)
    }
    var Oa = QZ(20),
      Fa = QZ(45864),
      Ta = QZ(42913),
      Ra = QZ(39747),
      ma = QZ(45866);
    const la = {
        now: () => performance.now(),
        after: (ZZ, fZ) => {
          const QZ = setTimeout(fZ, ZZ);
          return () => {
            clearTimeout(QZ)
          }
        }
      },
      xa = ma.h / ma.m * 1e3 + 200;
    class wa {
      constructor(ZZ, fZ, QZ) {
        this.send = ZZ, this.isSuspended = fZ, this.clock = QZ, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(ZZ, fZ) {
        const QZ = (0, ma.o)(ZZ, fZ);
        null !== QZ && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ZZ)}: 100 are already waiting to be sent`) : (this.held.push({
          message: QZ,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(QZ))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < ma.h || this.clock.now() - this.sentAt[0] >= xa
      }
      sendNow(ZZ) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > ma.h && this.sentAt.shift(), this.send(ZZ)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= ma.k) return;
        const ZZ = this.held.map((ZZ => {
          let {
            message: fZ
          } = ZZ;
          return fZ.Py
        }));
        this.held.length = 0, console.warn(`Dropping ${ZZ.length} game messages, the oldest held over ${ma.k} ms: ${JSON.stringify(ZZ)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ZZ = this.isSuspended() ? 250 : this.sentAt[0] + xa - this.clock.now();
        this.cancelFlush = this.clock.after(ZZ, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const ZZ = this.held[0];
            this.held.shift(), this.sendNow(ZZ.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var ja = QZ(4656),
      Ba = QZ.n(ja);
    const Zs = [1, 1, 1];

    function fs(ZZ) {
      if (!ZZ) return [...Zs];
      try {
        const [fZ, QZ, aZ] = Ba()(ZZ).rgb().array();
        return [fZ / 255, QZ / 255, aZ / 255]
      } catch (fZ) {
        return console.warn(`Invalid groundArrowPath colour "${ZZ}":`, fZ), [...Zs]
      }
    }
    var Qs = QZ(8451),
      as = QZ(944);
    const ss = {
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
      Gs = new Map,
      ps = new WeakMap;

    function ys(ZZ, fZ) {
      let {
        howl: QZ,
        id: aZ,
        restore: sZ,
        input: GZ,
        masterGain: pZ
      } = fZ;
      QZ.off("stop", sZ, aZ), QZ.off("end", sZ, aZ), ps.delete(ZZ), ZZ.disconnect(GZ), ZZ.connect(pZ)
    }

    function rs(ZZ, fZ, QZ) {
      const aZ = Gs.get(QZ);
      if ((null === aZ || void 0 === aZ ? void 0 : aZ.context) === ZZ) return aZ;
      const {
        hz: sZ,
        dry: GZ,
        wet: pZ
      } = ss[QZ], yZ = ZZ.createBiquadFilter();
      yZ.type = "lowpass", yZ.frequency.value = sZ;
      const rZ = ZZ.createGain();
      if (rZ.gain.value = GZ, yZ.connect(rZ).connect(fZ), pZ > 0) {
        const QZ = ZZ.createConvolver();
        QZ.buffer = function(ZZ) {
          const fZ = Math.round(2.2 * ZZ.sampleRate),
            QZ = ZZ.createBuffer(2, fZ, ZZ.sampleRate);
          for (let aZ = 0; aZ < 2; aZ++) {
            const ZZ = QZ.getChannelData(aZ);
            for (let QZ = 0; QZ < fZ; QZ++) ZZ[QZ] = (2 * Math.random() - 1) * (1 - QZ / fZ) ** 3
          }
          return QZ
        }(ZZ);
        const aZ = ZZ.createGain();
        aZ.gain.value = pZ, yZ.connect(QZ).connect(aZ).connect(fZ)
      }
      return Gs.set(QZ, yZ), yZ
    }
    var Ns = QZ(39569);
    const gs = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Is = [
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
      Cs = Is.map((ZZ => {
        let [fZ] = ZZ;
        return fZ
      })),
      Ks = Uint8Array.from(Is, (ZZ => {
        let [, fZ] = ZZ;
        return fZ
      })),
      vs = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      us = 8,
      qs = [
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
    var zs = QZ(13962),
      hs = QZ(39538),
      os = QZ(2275),
      ns = QZ(42928);
    const cs = "waterEnter",
      bs = "waterDive",
      As = "waterSwim",
      Ws = "waterUnder",
      Ss = "waterMove",
      Ls = "waterBubble",
      es = [Ws, Ss],
      Ms = [cs, bs, As, Ls, ...es];

    function Xs(ZZ, fZ) {
      const QZ = ZZ.getDurationMs();
      return QZ > 0 ? ZZ.loudness * Math.max(0, 1 - (fZ - ZZ.startMs) / QZ) : 0
    }
    class ds {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ZZ, this.maxPerGroup = fZ, this.voices = []
      }
      admit(ZZ) {
        if (this.voices = this.voices.filter((ZZ => ZZ.isAlive())), null !== ZZ.group) {
          const fZ = this.voices.filter((fZ => fZ.group === ZZ.group));
          if (fZ.length >= this.maxPerGroup && !this.dropLeastWorth(fZ, ZZ)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ZZ)) && (this.voices.push(ZZ), !0)
      }
      dropLeastWorth(ZZ, fZ) {
        let QZ = null,
          aZ = 1 / 0;
        for (const sZ of ZZ) {
          if (!sZ.canStop()) continue;
          const ZZ = Xs(sZ, fZ.startMs);
          ZZ < aZ && (QZ = sZ, aZ = ZZ)
        }
        return !(!QZ || fZ.loudness < aZ) && (this.voices.splice(this.voices.indexOf(QZ), 1), QZ.stop(), !0)
      }
    }
    class Es {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : as.i;
        this.sound = ZZ, this.onError = fZ, this.idle = QZ, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ZZ => {
          this.cancelIdle = null;
          try {
            if (ZZ.timeRemaining() >= 1) {
              let ZZ = this.queue.shift();
              for (; void 0 !== ZZ && !this.load(ZZ);) ZZ = this.queue.shift()
            }
          } catch (fZ) {
            this.onError(fZ)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ZZ) {
        const fZ = [...ZZ].sort(((ZZ, fZ) => ZZ - fZ));
        for (const QZ of fZ) this.asked.has(QZ) || (this.asked.add(QZ), this.queue.push(QZ));
        this.schedule()
      }
      cancel() {
        var ZZ;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (ZZ = this.cancelIdle) || void 0 === ZZ || ZZ.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(ZZ) {
        const fZ = this.sound(ZZ, !1),
          QZ = this.sound(ZZ, !0),
          [aZ, sZ] = "unloaded" === fZ.state() && "unloaded" !== QZ.state() ? [QZ, fZ] : [fZ, QZ],
          GZ = this.gen,
          pZ = () => {
            try {
              GZ === this.gen && "unloaded" === sZ.state() && sZ.load()
            } catch (ZZ) {
              this.onError(ZZ)
            }
          },
          yZ = aZ.state();
        return "unloaded" === yZ ? (aZ.once("load", pZ), aZ.load(), !0) : "unloaded" === sZ.state() && ("loading" === yZ ? (aZ.once("load", pZ), !1) : (sZ.load(), !0))
      }
    }
    var ts = QZ(44672);

    function Hs(ZZ) {
      var fZ;
      const QZ = function(ZZ) {
        let fZ = 0,
          QZ = Cs.length;
        for (; fZ < QZ;) {
          const aZ = fZ + QZ >>> 1;
          Cs[aZ] < ZZ ? fZ = aZ + 1 : QZ = aZ
        }
        return fZ
      }(ZZ);
      if ("" === ZZ || null === (fZ = Cs[QZ]) || void 0 === fZ || !fZ.startsWith(ZZ)) return null;
      if (Cs[QZ] === ZZ) return [QZ, 1];
      let aZ = QZ + 1;
      for (; aZ < Cs.length && Cs[aZ].startsWith(ZZ);) aZ++;
      return [QZ, aZ - QZ]
    }

    function Ps(ZZ) {
      let [fZ, QZ] = ZZ, aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === QZ ? fZ : fZ + Math.floor(aZ() * QZ)
    }

    function Us(ZZ) {
      for (const fZ of qs)
        if (fZ[0] <= ZZ && ZZ < fZ[0] + fZ[1]) return fZ;
      return null
    }

    function ks(ZZ) {
      const fZ = [];
      for (const QZ of ZZ) {
        const ZZ = Hs(QZ);
        if (null !== ZZ)
          for (let QZ = ZZ[0]; QZ < ZZ[0] + ZZ[1]; QZ++) fZ.push(QZ)
      }
      return fZ
    }

    function Vs(ZZ) {
      const fZ = [];
      for (let QZ = 0; QZ < Ks.length; QZ++) Ks[QZ] === ZZ && fZ.push(QZ);
      return fZ
    }
    const Ds = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Ys = kQ.h.qv * kQ.h.playerEyeToHeightRatio,
      Os = [0, 0, -1, 0, 1, 0],
      Fs = gs.indexOf("note");

    function Ts(ZZ) {
      return ZZ >= 0 ? Math.min(1, ZZ) : 0
    }
    class Rs {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.group = ZZ, this.loudness = fZ, this.startMs = QZ, this.howl = aZ, this.host = sZ, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const ZZ = this.host.alive(this.id);
        return ZZ ? 1e3 * this.howl.duration(this.id) / ZZ.rate : 0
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
    class ms {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          aZ = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ZZ, this.listener = fZ, this.now = QZ, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new ds, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ZZ => this.aliveVoice(ZZ),
          started: ZZ => this.started.has(ZZ),
          drop: ZZ => {
            var fZ;
            null === (fZ = this.live.get(ZZ)) || void 0 === fZ || fZ.howl.stop(ZZ), this.forget(ZZ)
          }
        }, this.handlers = {
          playSound: (ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) => {
            if (aZ >= Cs.length) return;
            const NZ = 0 !== (sZ & hZ.$d.Loop);
            (0, os.l)("audio") && Cs[aZ].startsWith("water") && (0, os.i)("audio", `water: play ${Cs[aZ]} volume ${pZ.toFixed(2)}${NZ?" loop":""}${sZ&hZ.$d.TwoD?"":" spatial (not the local player's)"}`), sZ & hZ.$d.TwoD ? this.start(aZ, !1, pZ, GZ, yZ, NZ, Us(aZ)) : this.startSpatial(aZ, pZ, GZ, yZ, NZ, ZZ, fZ, QZ, rZ, this.earDistSq(ZZ, fZ, QZ), Us(aZ))
          },
          soundPos: (ZZ, fZ, QZ, aZ) => {
            const sZ = this.core.get(aZ);
            var GZ;
            void 0 !== sZ && (null === (GZ = this.live.get(sZ)) || void 0 === GZ || GZ.howl.pos(QZ, fZ, ZZ, sZ))
          },
          soundSet: (ZZ, fZ, QZ, aZ) => {
            const sZ = this.core.get(ZZ),
              GZ = void 0 === sZ ? void 0 : this.live.get(sZ);
            void 0 !== sZ && GZ && (this.setRel(sZ, fZ), GZ.rate = QZ, GZ.howl.rate(QZ, sZ), GZ.spatial && GZ.howl.pannerAttr({
              refDistance: aZ
            }, sZ))
          },
          soundFade: (ZZ, fZ, QZ, aZ) => {
            const sZ = this.core.get(ZZ);
            void 0 !== sZ && this.fade(sZ, fZ, QZ, 0 !== (aZ & hZ._d.StopAfter))
          },
          soundStop: ZZ => {
            const fZ = this.core.get(ZZ);
            var QZ;
            void 0 !== fZ && (null === (QZ = this.live.get(fZ)) || void 0 === QZ || QZ.howl.stop(fZ), this.forget(fZ))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Es(((ZZ, fZ) => this.howl(ZZ, fZ)), (ZZ => {
          this.errors++, console.error("Audio preload failed", ZZ)
        }), aZ)
      }
      preload(ZZ) {
        this.loader.preload(ZZ)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ZZ = 0; ZZ < Cs.length; ZZ++) {
          if (hs.d.has(gs[Ks[ZZ]])) continue;
          const fZ = [];
          for (const QZ of [!1, !0]) {
            const aZ = ls(ZZ, QZ),
              sZ = this.howls.get(aZ);
            void 0 !== sZ && "loading" !== sZ.state() && fZ.push({
              key: aZ,
              howl: sZ
            })
          }
          if (fZ.some((ZZ => {
              let {
                howl: fZ
              } = ZZ;
              return "loaded" === fZ.state()
            })))
            for (const {
                key: ZZ,
                howl: QZ
              }
              of fZ) this.howls.delete(ZZ), "loaded" === QZ.state() ? (0, zs.g)(QZ) : QZ.unload()
        }
      }
      onAudioEvent(ZZ, fZ, QZ, aZ) {
        if (ZZ < hZ.o.PlaySound || ZZ > hZ.o.SoundReset) return !1;
        try {
          return (0, hZ.le)(ZZ, fZ, QZ, aZ, this.handlers)
        } catch (sZ) {
          return this.errors++, console.error("Audio event failed", sZ), !0
        }
      }
      applyListener(ZZ) {
        const fZ = 0 !== hZ.x.underwater(ZZ, 0);
        fZ !== this.underwater && (this.underwater = fZ, this.listener.muffle(fZ));
        const QZ = 0 !== hZ.x.waterNear(ZZ, 0);
        if (QZ !== this.waterNear && (this.waterNear = QZ, QZ)) try {
          for (const ZZ of ks(es)) {
            const fZ = this.howl(ZZ, !1);
            "unloaded" === fZ.state() && fZ.load()
          }
        } catch (GZ) {
          this.errors++, console.error("Audio preload failed", GZ)
        }
        const aZ = this.nextPose;
        for (let pZ = 0; pZ < 3; pZ++) aZ[2 - pZ] = hZ.x.listener(ZZ, 0, pZ), aZ[5 - pZ] = hZ.x.forward(ZZ, 0, pZ), aZ[8 - pZ] = hZ.x.up(ZZ, 0, pZ);
        0 === aZ[3] && 0 === aZ[4] && 0 === aZ[5] && aZ.set(this.posed ? this.pose.subarray(3) : Os, 3);
        for (let pZ = 0; pZ < 9; pZ++)
          if (!Number.isFinite(aZ[pZ])) return;
        const sZ = this.pose;
        if (this.posed) {
          let ZZ = !0;
          for (let fZ = 0; fZ < 9 && ZZ; fZ++) ZZ = aZ[fZ] === sZ[fZ];
          if (ZZ) return
        }
        this.listener.apply(aZ) && (sZ.set(aZ), this.posed = !0)
      }
      playGame(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        const yZ = Hs(ZZ);
        if (null === yZ) return ts.c;
        const rZ = Ps(yZ),
          NZ = yZ[1] > 1 ? yZ : null;
        if (!QZ) {
          const {
            howl: ZZ,
            id: QZ
          } = this.start(rZ, !1, fZ, 0, 1, pZ, NZ);
          return this.gameSound(ZZ, QZ, !1)
        }
        const gZ = QZ[0],
          IZ = QZ[1] + Ys,
          CZ = QZ[2];
        if (!Number.isFinite(gZ) || !Number.isFinite(IZ) || !Number.isFinite(CZ)) return ts.c;
        let KZ;
        if (aZ) {
          const ZZ = gZ - aZ[0],
            fZ = IZ - aZ[1],
            QZ = CZ - aZ[2];
          if (KZ = ZZ * ZZ + fZ * fZ + QZ * QZ, KZ > sZ * sZ) return ts.c
        } else KZ = this.earDistSq(gZ, IZ, CZ);
        const vZ = this.startSpatial(rZ, fZ, 0, 1, pZ, gZ, IZ, CZ, GZ, KZ, NZ);
        return vZ ? this.gameSound(vZ.howl, vZ.id, !0) : ts.c
      }
      setMaster(ZZ, fZ) {
        this.level = Ts(ZZ);
        const QZ = fZ ? this.level : 0;
        if (QZ !== this.master) {
          this.master = QZ;
          for (const [ZZ, fZ] of this.live) fZ.fadeMs = 0, fZ.gain = fZ.rel * this.master, (0, zs.f)(fZ.howl, fZ.gain, ZZ)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const fZ of [...this.core.values()]) {
          var ZZ;
          null === (ZZ = this.live.get(fZ)) || void 0 === ZZ || ZZ.howl.stop(fZ)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ZZ, fZ] of [...this.live]) fZ.howl.stop(ZZ), this.forget(ZZ);
        this.core.clear()
      }
      gameSound(ZZ, fZ, QZ) {
        const aZ = {
          stop: () => (this.live.has(fZ) && ZZ.stop(fZ), aZ),
          fade: (ZZ, QZ, sZ) => {
            var GZ, pZ;
            const yZ = this.level > 0 ? QZ / this.level : QZ > 0 && null !== (GZ = null === (pZ = this.live.get(fZ)) || void 0 === pZ ? void 0 : pZ.rel) && void 0 !== GZ ? GZ : 0;
            return this.fade(fZ, yZ, sZ, !1), aZ
          },
          rate: QZ => {
            const sZ = this.live.get(fZ);
            return sZ && (sZ.rate = function(ZZ) {
              return ZZ > 0 && ZZ < 1 / 0 ? ZZ : 1
            }(QZ), ZZ.rate(sZ.rate, fZ)), aZ
          },
          getVolume: () => {
            var ZZ, QZ;
            return (null !== (ZZ = null === (QZ = this.live.get(fZ)) || void 0 === QZ ? void 0 : QZ.rel) && void 0 !== ZZ ? ZZ : 0) * this.level
          },
          getRelativeVolume: () => {
            var ZZ, QZ;
            return null !== (ZZ = null === (QZ = this.live.get(fZ)) || void 0 === QZ ? void 0 : QZ.rel) && void 0 !== ZZ ? ZZ : 0
          },
          setRelativeVolume: ZZ => (this.setRel(fZ, ZZ), aZ),
          setPannerAttr: sZ => {
            if (QZ && this.live.has(fZ)) {
              const QZ = {
                ...Ds,
                refDistance: 3
              };
              for (const [ZZ, fZ] of Object.entries(sZ)) "number" !== typeof fZ && "string" !== typeof fZ || (QZ[ZZ] = fZ);
              ZZ.pannerAttr({
                coneOuterAngle: QZ.coneOuterAngle
              }, fZ), ZZ.pannerAttr(QZ, fZ)
            }
            return aZ
          },
          setPosition: sZ => (QZ && this.live.has(fZ) && Number.isFinite(sZ[0] + sZ[1] + sZ[2]) && ZZ.pos(sZ[2], sZ[1], sZ[0], fZ), aZ),
          setMuffle: QZ => (this.live.has(fZ) && this.listener.muffleSound(ZZ, fZ, QZ), aZ)
        };
        return aZ
      }
      startSpatial(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ) {
        const IZ = this.howl(ZZ, !0);
        let CZ = null;
        if (!sZ) {
          if (this.failed.has(IZ)) return null;
          const QZ = Ks[ZZ] === Fs ? null : (KZ = Cs[ZZ]).replace(/[_\-\s]*\d+$/, "") || KZ,
            aZ = function(ZZ, fZ, QZ) {
              return QZ <= 0 ? 0 : ZZ * QZ / Math.max(fZ, QZ)
            }(Ts(fZ), Math.sqrt(NZ), rZ);
          if (CZ = new Rs(QZ, aZ, this.now(), IZ, this.voiceHost), !this.voices.admit(CZ)) return null
        }
        var KZ;
        this.loadOnFirstPlay(IZ, gZ, !0);
        const vZ = function(ZZ, fZ, QZ, aZ, sZ) {
          if ("loaded" !== ZZ.state() || 0 !== ZZ._queue.length || !Number.isFinite(fZ + QZ + aZ)) return sZ();
          ZZ._pos = [aZ, QZ, fZ];
          try {
            return sZ()
          } finally {
            ZZ._pos = null
          }
        }(IZ, GZ, pZ, yZ, (() => this.start(ZZ, !0, fZ, QZ, aZ, sZ, gZ)));
        return CZ && (CZ.id = vZ.id, CZ.direct = "loaded" === IZ.state() && !IZ._playLock), IZ.pannerAttr({
          coneOuterAngle: 360
        }, vZ.id), IZ.pannerAttr({
          ...Ds,
          refDistance: rZ
        }, vZ.id), IZ.pos(yZ, pZ, GZ, vZ.id), !sZ && this.posed && (0, ns.d)() && (0, ns.c)(gs[Ks[ZZ]], Cs[ZZ], GZ - this.pose[2], yZ - this.pose[0]), vZ
      }
      aliveVoice(ZZ) {
        const fZ = this.live.get(ZZ);
        if (!fZ) return;
        const QZ = fZ.howl._soundById(ZZ);
        if (QZ && !QZ._ended) return fZ;
        this.forget(ZZ)
      }
      earDistSq(ZZ, fZ, QZ) {
        if (!this.posed) return 0;
        const aZ = ZZ - this.pose[2],
          sZ = fZ - this.pose[1],
          GZ = QZ - this.pose[0];
        return aZ * aZ + sZ * sZ + GZ * GZ
      }
      start(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        const yZ = Ts(QZ),
          rZ = this.howl(ZZ, fZ);
        this.loadOnFirstPlay(rZ, pZ, fZ);
        const NZ = rZ.play(zs.b),
          gZ = yZ * this.master;
        return (0, zs.f)(rZ, gZ, NZ), this.live.set(NZ, {
          howl: rZ,
          rel: yZ,
          gain: gZ,
          fadeFrom: gZ,
          fadeAt: 0,
          fadeMs: 0,
          rate: sZ,
          handle: aZ,
          spatial: fZ,
          stopTimer: void 0
        }), 0 !== aZ && this.core.set(aZ, NZ), 1 !== sZ && rZ.rate(sZ, NZ), GZ && rZ.loop(!0, NZ), {
          howl: rZ,
          id: NZ
        }
      }
      loadOnFirstPlay(ZZ, fZ, QZ) {
        "unloaded" === ZZ.state() && (ZZ.load(), null !== fZ && this.loadPick(fZ, QZ))
      }
      loadPick(ZZ, fZ) {
        let [QZ, aZ] = ZZ;
        for (let GZ = QZ; GZ < QZ + aZ; GZ++) {
          var sZ;
          const ZZ = this.howl(GZ, fZ);
          "unloaded" === ZZ.state() && "loading" !== (null === (sZ = this.howls.get(ls(GZ, !fZ))) || void 0 === sZ ? void 0 : sZ.state()) && ZZ.load()
        }
      }
      howl(ZZ, fZ) {
        const QZ = ls(ZZ, fZ);
        let aZ = this.howls.get(QZ);
        if (!aZ) {
          const sZ = this.createHowl(Cs[ZZ], fZ);
          sZ.on("end", (ZZ => {
            sZ.loop(ZZ) || this.forget(ZZ)
          })), sZ.on("stop", (ZZ => {
            this.forget(ZZ)
          })), sZ.on("play", (ZZ => {
            this.live.has(ZZ) && this.started.add(ZZ)
          })), sZ.on("loaderror", (ZZ => {
            if ("loaded" !== sZ.state()) {
              this.failed.add(sZ);
              for (const [ZZ, fZ] of this.live) fZ.howl === sZ && this.forget(ZZ)
            } else "number" === typeof ZZ && this.forget(ZZ)
          })), this.howls.set(QZ, sZ), aZ = sZ
        }
        return aZ
      }
      setRel(ZZ, fZ) {
        const QZ = this.live.get(ZZ);
        QZ && (xs(QZ), QZ.fadeMs = 0, QZ.rel = Ts(fZ), QZ.gain = QZ.rel * this.master, (0, zs.f)(QZ.howl, QZ.gain, ZZ))
      }
      fade(ZZ, fZ, QZ, aZ) {
        const sZ = this.live.get(ZZ);
        if (!sZ) return;
        xs(sZ);
        const {
          howl: GZ
        } = sZ, pZ = this.gainNow(sZ);
        sZ.rel = Ts(fZ), sZ.gain = sZ.rel * this.master;
        const yZ = QZ > 0 ? Math.min(QZ, 65535) : 0,
          rZ = "loaded" !== GZ.state() || GZ._playLock,
          NZ = 0 === yZ || pZ === sZ.gain || rZ && GZ._queue.some((ZZ => "fade" === ZZ.event));
        sZ.fadeMs = NZ ? 0 : yZ, NZ ? (0, zs.f)(GZ, sZ.gain, ZZ) : (sZ.fadeFrom = pZ, sZ.fadeAt = this.now(), GZ.fade(pZ, sZ.gain, yZ, ZZ)), aZ && (NZ ? GZ.stop(ZZ) : sZ.stopTimer = setTimeout((() => {
          sZ.stopTimer = void 0, GZ.stop(ZZ)
        }), yZ))
      }
      gainNow(ZZ) {
        if (ZZ.fadeMs > 0) {
          const fZ = (this.now() - ZZ.fadeAt) / ZZ.fadeMs;
          if (fZ < 1) return ZZ.fadeFrom + (ZZ.gain - ZZ.fadeFrom) * Math.max(0, fZ);
          ZZ.fadeMs = 0
        }
        return ZZ.gain
      }
      forget(ZZ) {
        this.started.delete(ZZ);
        const fZ = this.live.get(ZZ);
        fZ && (xs(fZ), this.live.delete(ZZ), 0 !== fZ.handle && this.core.get(fZ.handle) === ZZ && this.core.delete(fZ.handle))
      }
    }

    function ls(ZZ, fZ) {
      return 2 * ZZ + (fZ ? 1 : 0)
    }

    function xs(ZZ) {
      void 0 !== ZZ.stopTimer && (clearTimeout(ZZ.stopTimer), ZZ.stopTimer = void 0)
    }
    var ws = QZ(44472);

    function Bs(ZZ, fZ) {
      return fZ.set(ZZ), fZ
    }
    class ZG {
      constructor(ZZ, fZ, QZ, aZ) {
        this.key = ZZ, this.model = fZ, this.host = aZ, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.yV = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Jv = !1, this.capacity = Math.max(1, Math.ceil(QZ)), this.records = new Float32Array(this.capacity * Qa.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * hZ.lc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(aZ.cmd())
      }
      setOrigin(ZZ, fZ, QZ) {
        this.origin[0] = ZZ, this.origin[1] = fZ, this.origin[2] = QZ
      }
      markDirty(ZZ) {
        !this.Jv && ZZ >= 0 && ZZ < this.capacity && ZZ < hZ.lc.Max && this.WU(ZZ, ZZ + 1)
      }
      commit(ZZ) {
        if (this.Jv) return;
        (ZZ = Math.min(Math.max(Math.floor(ZZ), 0), this.capacity, hZ.lc.Max)) > this.count && this.WU(this.count, ZZ), this.count = ZZ;
        const {
          origin: fZ,
          sentOrigin: QZ,
          dirtyList: aZ
        } = this, sZ = this.yV !== ZZ, GZ = QZ[0] !== fZ[0] || QZ[1] !== fZ[1] || QZ[2] !== fZ[2];
        if (0 === aZ.length && !sZ && !GZ) return;
        const pZ = this.host.cmd();
        if (!pZ || !this.make(pZ)) return;
        const yZ = aZ.length,
          {
            records: rZ,
            tailView: NZ
          } = this;
        for (let gZ = 0; gZ < yZ; gZ++) {
          const ZZ = aZ[gZ],
            fZ = ZZ * Qa.b,
            QZ = gZ * hZ.lc.Bytes,
            sZ = 0 !== rZ[fZ + Qa.e] ? hZ.lc.Hidden : 0;
          NZ.setUint32(QZ, (ZZ | sZ) >>> 0, !0), NZ.setFloat32(QZ + 4, rZ[fZ], !0), NZ.setFloat32(QZ + 8, rZ[fZ + 1], !0), NZ.setFloat32(QZ + 12, rZ[fZ + 2], !0)
        }
        if ((0, hZ.Re)(pZ, 0, this.key, ZZ, fZ, yZ, this.tailOf(yZ))) {
          for (let ZZ = 0; ZZ < yZ; ZZ++) this.isDirty[aZ[ZZ]] = 0;
          aZ.length = 0, this.yV = ZZ, QZ[0] = fZ[0], QZ[1] = fZ[1], QZ[2] = fZ[2]
        }
      }
      grow(ZZ) {
        (ZZ = Math.ceil(ZZ)) <= this.capacity || this.Jv || (this.records = Bs(this.records, new Float32Array(ZZ * Qa.b)), this.isDirty = Bs(this.isDirty, new Uint8Array(ZZ)), this.tail = new Uint8Array(ZZ * hZ.lc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ZZ)
      }
      dispose() {
        this.Jv || (this.Jv = !0, this.host.Jv(this, this.made ? this.key : null))
      }
      make(ZZ) {
        if (!this.made && ZZ) {
          const {
            item: fZ,
            scale: QZ,
            yaw: aZ
          } = this.model;
          this.made = (0, hZ.Ve)(ZZ, 0, this.key, fZ, QZ, aZ)
        }
        return this.made
      }
      tailOf(ZZ) {
        const fZ = ZZ * hZ.lc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === fZ || (this.tailCut = this.tail.subarray(0, fZ)), this.tailCut
      }
      WU(ZZ, fZ) {
        const {
          dirtyList: QZ,
          isDirty: aZ
        } = this;
        for (let sZ = ZZ; sZ < fZ; sZ++) 0 === aZ[sZ] && (aZ[sZ] = 1, QZ.push(sZ))
      }
    }
    var fG = QZ(45871);
    const QG = new TextEncoder,
      aG = new Uint8Array(0),
      sG = [0, 0, 0];
    class GG {
      constructor(ZZ, fZ) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ZZ,
          serverId: fZ,
          owes: ZZ => {
            this.owing.add(ZZ)
          },
          settled: (ZZ, fZ) => {
            this.owing.delete(ZZ), fZ && this.live.delete(ZZ)
          }
        }
      }
      create(ZZ, fZ) {
        return function(ZZ) {
          return vZ.i.includes(ZZ)
        }(ZZ) ? this.add({
          lifeform: CZ.h.indexOf(ZZ)
        }, fZ) : null
      }
      createCosmetic(ZZ, fZ) {
        const QZ = fG.COSMETIC_MODEL_KEYS.get(ZZ);
        return void 0 === QZ ? null : this.add({
          attachment: QZ
        }, fZ)
      }
      add(ZZ, fZ) {
        const QZ = new pG(++this.keys, ZZ, fZ, this.host);
        return this.live.add(QZ), QZ
      }
      disposeAll() {
        for (const ZZ of [...this.live]) ZZ.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ZZ = this.host.cmd();
        for (const fZ of this.owing)
          if (!fZ.sync(ZZ)) return
      }
    }
    class pG {
      constructor(ZZ, fZ, QZ, aZ) {
        this.key = ZZ, this.source = fZ, this.scale = QZ, this.host = aZ, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = aG, this.perch = null, this.opacity = 1, this.owed = 1, this.Jv = !1, this.sync()
      }
      setPose(ZZ, fZ) {
        this.Jv || (this.feet[0] = ZZ[0], this.feet[1] = ZZ[1], this.feet[2] = ZZ[2], this.yaw = fZ, this.owed |= 2, this.sync())
      }
      setVisible(ZZ) {
        this.Jv || ZZ === this.visible || (this.visible = ZZ, this.owed |= 4, this.sync())
      }
      setClip(ZZ) {
        this.Jv || ZZ === this.clip || (this.clip = ZZ, this.clipBytes = null === ZZ ? aG : QG.encode(ZZ), this.owed |= 16, this.sync())
      }
      setPerch(ZZ) {
        this.Jv || (this.perch = ZZ, this.owed |= 32, this.sync())
      }
      setOpacity(ZZ) {
        !this.Jv && ZZ !== this.opacity && Number.isFinite(ZZ) && (this.opacity = ZZ, this.owed |= 64, this.sync())
      }
      dispose() {
        this.Jv || (this.Jv = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ZZ) ? (this.host.settled(this, this.Jv), !0) : (this.host.owes(this), !1)
      }
      write(ZZ) {
        if (!ZZ) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, hZ.bf)(ZZ, 0, this.key, this.source.lifeform, this.scale) : (0, hZ.we)(ZZ, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: fZ,
          perch: QZ
        } = this, aZ = (2 & fZ ? hZ.Oc.Pose : 0) | (4 & fZ ? hZ.Oc.Visible : 0) | (16 & fZ ? hZ.Oc.Clip : 0) | (32 & fZ ? hZ.Oc.Perch : 0) | (64 & fZ ? hZ.Oc.Opacity : 0);
        if (0 !== aZ) {
          var sZ, GZ;
          if (!(0, hZ._e)(ZZ, 0, this.key, aZ, this.visible ? 1 : 0, QZ ? 1 : 0, this.feet, this.yaw, QZ ? this.host.serverId(QZ.pG) : 0, null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.offset) && void 0 !== sZ ? sZ : sG, null !== (GZ = null === QZ || void 0 === QZ ? void 0 : QZ.yaw) && void 0 !== GZ ? GZ : 0, this.opacity, 16 & fZ ? this.clipBytes : aG)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, hZ.Ye)(ZZ, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var yG = QZ(44843);

    function rG(ZZ, fZ, QZ, aZ) {
      return (0, yG.e)(), (0, hZ.Of)(ZZ, fZ, QZ, aZ)
    }
    var NG = QZ(44466),
      gG = QZ(44857);
    const IG = [0, 0, 0],
      CG = [0, 0, 0],
      KG = [0, 0, 0],
      vG = [0, 0, 0],
      uG = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      qG = [0, 0, 0],
      zG = [0, 0],
      hG = [1, 1, 1],
      oG = 1 / 3;
    const nG = aa.f;

    function JG(ZZ) {
      const fZ = aa.c[ZZ],
        QZ = fZ && aa.f[fZ.mainMultiblock];
      return QZ && {
        main: QZ,
        x: fZ.compX,
        y: fZ.compY,
        z: fZ.compZ
      }
    }

    function cG(ZZ) {
      if (null === ZZ || void 0 === ZZ) return hZ.Uc;
      const fZ = +ZZ;
      return Number.isInteger(fZ) && fZ >= -2147483648 && fZ <= 2147483647 && String(fZ) === String(ZZ) ? fZ : hZ.Uc
    }

    function bG(ZZ, fZ, QZ) {
      return (0, hZ.Yf)(ZZ, 0, fZ, null !== QZ && void 0 !== QZ ? QZ : Number.NaN)
    }
    class AG {
      constructor(ZZ) {
        this.deps = ZZ, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new GG((() => this.deps.cmd()), cG), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * Qa.f), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new wa((ZZ => {
          const fZ = this.deps.sendCmd();
          null !== fZ && rG(fZ, 0, NG.b.GameCodeMessage, (0, LQ.h)((0, NG.z)(ZZ)))
        }), (() => this.deps.connectionSuspended()), la), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Jv: (ZZ, fZ) => {
            this.livePools.delete(ZZ), null !== fZ && (this.owedFrees.push(fZ), this.flushOwed())
          }
        }, this.api = ZZ.api, this.live = ZZ.live, this.chunks = ZZ.chunks, this.items = ZZ.items, this.tables = ZZ.tables
      }
      isLocal(ZZ) {
        return null !== ZZ && void 0 !== ZZ && +ZZ === this.api.localId
      }
      assertLocal(ZZ, fZ) {
        if (!this.isLocal(ZZ)) throw new Error(`Attempted to ${fZ} for a player that is not the local player`)
      }
      eW(ZZ) {
        const fZ = this.api.eW(ZZ);
        if (!fZ) throw new Error(`Entity ${ZZ} has no replicated position`);
        return fZ
      }
      checkValid(ZZ) {
        return !!this.deps.isSessionLive() && (null === ZZ || void 0 === ZZ || this.api.checkValid(ZZ))
      }
      isAlive(ZZ) {
        return !1 !== this.api.isAlive(ZZ)
      }
      getItemStat(ZZ, fZ, QZ) {
        return this.isLocal(ZZ) || null !== ZZ && "Player" === this.api.getEntityType(ZZ) ? this.tables.getItemStat(fZ, QZ) : this.tables.getDefaultItemStat(fZ, QZ)
      }
      getClientOption(ZZ, fZ) {
        return this.assertLocal(ZZ, "get a client option"), this.tables.getClientOption(fZ)
      }
      openShop(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          QZ = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ZZ, "open shop"), rZ.l.jI("showShopFromServer", {
          toggle: fZ,
          rf: QZ
        }, !0)
      }
      sendMessage(ZZ, fZ, QZ) {
        this.assertLocal(ZZ, "send a message");
        const aZ = "string" === typeof fZ ? [{
          str: fZ,
          style: QZ
        }] : fZ;
        rZ.l.jI("chat", {
          content: aZ
        }, !0)
      }
      getEntityType(ZZ) {
        return this.api.getEntityType(ZZ)
      }
      getEntityName(ZZ) {
        const fZ = cG(ZZ);
        return fZ === hZ.Uc ? void 0 : (0, ws.l)(this.api, fZ)
      }
      hasEffect(ZZ, fZ) {
        const QZ = cG(ZZ);
        return QZ !== hZ.Uc && (0, ws.i)(this.api, QZ, fZ)
      }
      getMetaInfo(ZZ) {
        return this.tables.getMetaInfo(ZZ)
      }
      getPlayerDbId(ZZ) {
        return this.assertLocal(ZZ, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ZZ, fZ, QZ) {
        if (!this.chunks.dataCleared(ZZ, fZ, QZ)) return (0, ws.e)(this.api, ZZ, fZ, QZ)
      }
      DC(ZZ, fZ, QZ, aZ) {
        this.setBlockId(ZZ, fZ, QZ, this.tables.getItemId(aZ))
      }
      setOtherEntitySetting(ZZ, fZ, QZ, aZ) {
        if (!this.isLocal(ZZ)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(hZ.dd, QZ)) throw new Error(`Unknown other-entity setting ${QZ}`);
        const sZ = hZ.dd[QZ],
          GZ = cG(fZ);
        if (GZ === hZ.Uc || !this.deps.beforeWrite()) return;
        const pZ = (0, LQ.h)(aZ);
        if (pZ.length > 16384) throw new Error(`The other-entity setting ${QZ}'s value is over 16384 bytes`);
        const yZ = this.api.memoryView(Uint8Array, this.api.scratch(), pZ.length, "set_other_entity_setting's value");
        yZ && (yZ.set(pZ), this.api.queries.setOtherEntitySetting(GZ, sZ, pZ.length))
      }
      getPositionView(ZZ) {
        return this.live.position(+ZZ)
      }
      readDrawnPosition(ZZ, fZ) {
        return this.api.readDrawnPosition(cG(ZZ), fZ)
      }
      getDrawnHeading(ZZ) {
        const fZ = this.drawnEntity(ZZ);
        if (!fZ) return null;
        if (1 === hZ.sb.headingIsDrawn(fZ, 0)) return hZ.sb.heading(fZ, 0);
        const QZ = this.api.apiView;
        return this.isLocal(ZZ) && 0 === (hZ.t.playerFlags(QZ, 0) & hZ.Bd.FreeCam) ? hZ.t.heading(QZ, 0) : null
      }
      getDrawnEyeHeight(ZZ) {
        const fZ = this.drawnEntity(ZZ),
          QZ = fZ ? hZ.sb.eyeHeight(fZ, 0) : 0;
        return QZ > 0 ? QZ : null
      }
      getServerOpacity(ZZ) {
        const fZ = this.drawnEntity(ZZ);
        return fZ ? hZ.sb.opacity(fZ, 0) : 1
      }
      isArmourPartWorn(ZZ, fZ) {
        const QZ = this.drawnEntity(ZZ);
        return null !== QZ && 0 !== (hZ.sb.armourWorn(QZ, 0) & 1 << CZ.b.indexOf(fZ))
      }
      drawnEntity(ZZ) {
        const fZ = cG(ZZ);
        return fZ === hZ.Uc || this.api.queries.directorEntity(fZ) < hZ.sb.BYTES ? null : this.api.scratchData(hZ.sb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ZZ) {
        const fZ = cG(ZZ);
        return fZ !== hZ.Uc && 1 === this.api.queries.entityDrawn(fZ)
      }
      getPlayerIds() {
        return gG.f.ids()
      }
      getPlayerCosmetics(ZZ) {
        var fZ;
        return null !== (fZ = (0, gG.g)(ZZ)) && void 0 !== fZ ? fZ : null
      }
      getLocalPlayerMovement() {
        const ZZ = hZ.t.playerFlags(this.api.apiView, 0);
        return 0 === (ZZ & hZ.Bd.Replay) && this.api.readDrawnPosition(this.api.localId, KG) ? {
          onGround: 0 !== (ZZ & hZ.Bd.OnGround),
          jumpHeld: 0 !== (ZZ & hZ.Bd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !Ya(ZZ = this.deps.localPhysicsType()) && ZZ !== XZ.q.SLEEPING;
        var ZZ
      }
      dD(ZZ) {
        return this.isLocal(ZZ) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ZZ, fZ;
        return "Gun" === (null === (ZZ = this.aliveHeld()) || void 0 === ZZ || null === (fZ = ZZ.typeObj) || void 0 === fZ ? void 0 : fZ.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var ZZ, fZ;
        const QZ = (0, Ta.c)(Oa.e.get("crosshairGameView"), Oa.e.get("crosshairShownOverride"));
        if (null !== QZ) return QZ;
        const aZ = null === (ZZ = this.aliveHeld()) || void 0 === ZZ ? void 0 : ZZ.typeObj,
          sZ = "Gun" === (null === aZ || void 0 === aZ ? void 0 : aZ.type),
          GZ = sZ || !0 === (null === aZ || void 0 === aZ ? void 0 : aZ.showsAimingUi),
          pZ = 0 === (hZ.t.playerFlags(this.api.apiView, 0) & hZ.Bd.ZoomFirstPerson),
          yZ = null !== (fZ = this.tables.getClientOption("gunshotOrigin")) && void 0 !== fZ ? fZ : null;
        return (0, Ta.h)({
          gun: sZ,
          aimable: GZ
        }, pZ, (0, Ra.c)(), yZ)
      }
      setCrosshairShown(ZZ) {
        Oa.e.set({
          crosshairShownOverride: ZZ
        })
      }
      getInventoryFreeSlotCount(ZZ) {
        return this.isLocal(ZZ) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ZZ) {
        return this.isLocal(ZZ) ? this.items.selectedSlot : null
      }
      getItemSlot(ZZ, fZ) {
        return this.isLocal(ZZ) ? this.items.slot(fZ) : null
      }
      swapInventorySlots(ZZ, fZ) {
        return this.items.swap(ZZ, fZ)
      }
      isPlayerCrouching(ZZ) {
        if (this.isLocal(ZZ)) return 0 !== (hZ.t.playerFlags(this.api.apiView, 0) & hZ.Bd.Crouching);
        const fZ = cG(ZZ);
        return fZ !== hZ.Uc && 1 === this.api.queries.entityCrouching(fZ)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (hZ.t.playerFlags(this.api.apiView, 0) & hZ.Bd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.RD()
      }
      getActionRay() {
        const ZZ = this.api.apiView;
        for (let fZ = 0; fZ < 3; fZ++) uG.origin[fZ] = hZ.t.tZZ(ZZ, 0, fZ), uG.direction[fZ] = hZ.t.actionDir(ZZ, 0, fZ);
        return uG
      }
      canModifyBlockAt(ZZ, fZ, QZ) {
        return 1 === this.api.queries.canModify(ZZ, fZ, QZ)
      }
      isSolidToPlayerBlockId(ZZ) {
        return this.tables.isSolidBlockId(ZZ) && !this.chunks.isWalkThrough(ZZ)
      }
      blockNameToBlockId(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ZZ, fZ)
      }
      blockIdToBlockName(ZZ) {
        return this.tables.nameOfId(ZZ)
      }
      iZZ(ZZ, fZ, QZ, aZ, sZ) {
        return 1 === this.api.queries.terrainBlocked(aZ, ZZ, fZ, QZ, cG(null !== sZ && void 0 !== sZ ? sZ : null))
      }
      getChunkVersion(ZZ, fZ, QZ) {
        return this.chunks.version(ZZ, fZ, QZ)
      }
      scanBlocks(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
        return this.chunks.scan(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ)
      }
      readColumnTops(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        this.chunks.columnTops(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ZZ, fZ, QZ) {
        return this.chunks.isLoaded(ZZ, fZ, QZ)
      }
      getBlockId(ZZ, fZ, QZ) {
        return this.chunks.ZI(ZZ, fZ, QZ)
      }
      playSound(ZZ, fZ, QZ, aZ, sZ) {
        let GZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ZZ)) return null;
        const pZ = this.playSoundFrom(fZ, QZ, sZ, GZ);
        return 1 === aZ ? pZ : pZ.rate(aZ)
      }
      preloadSounds(ZZ) {
        var fZ, QZ;
        null === (fZ = (QZ = this.deps).preloadSounds) || void 0 === fZ || fZ.call(QZ, ZZ)
      }
      prepareSoundMuffle(ZZ) {
        ! function(ZZ) {
          (0, Qs.whenAudioOutput)((() => {
            (0, as.i)((() => {
              const {
                ctx: fZ,
                masterGain: QZ
              } = Qs.howlerOutput;
              fZ && QZ && rs(fZ, QZ, ZZ)
            }))
          }))
        }(ZZ)
      }
      setLavaMuffle(ZZ) {
        (0, Ns.g)(ZZ)
      }
      playSoundFrom(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        const pZ = this.deps.playSound;
        if (!pZ) return ts.c;
        const yZ = null === QZ || void 0 === QZ ? void 0 : QZ.Hf,
          rZ = null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.maxHearDist) && void 0 !== sZ ? sZ : 15,
          NZ = null !== (GZ = null === QZ || void 0 === QZ ? void 0 : QZ.refDistance) && void 0 !== GZ ? GZ : 3;
        let gZ = null;
        if (Array.isArray(yZ)) IG[0] = yZ[0], IG[1] = yZ[1], IG[2] = yZ[2], gZ = IG;
        else if (void 0 !== yZ && null !== yZ) {
          const ZZ = cG(yZ);
          if (!this.api.isLocal(ZZ)) {
            if (!this.api.readPosition(ZZ, IG)) return ts.c;
            gZ = IG
          }
        }
        return pZ(ZZ, fZ, gZ, gZ && this.ear(), rZ, NZ, aZ)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, CG)) CG[1] += Ys;
        else {
          const ZZ = this.api.apiView;
          if (0 === hZ.t.viewProj(ZZ, 0, 3) && 0 === hZ.t.viewProj(ZZ, 0, 7) && 0 === hZ.t.viewProj(ZZ, 0, 11)) return null;
          for (let fZ = 0; fZ < 3; fZ++) CG[fZ] = hZ.t.eye(ZZ, 0, fZ)
        }
        return Number.isFinite(CG[0] + CG[1] + CG[2]) ? CG : null
      }
      setBlockId(ZZ, fZ, QZ, aZ) {
        if (!Number.isInteger(aZ) || aZ < 0 || aZ > 65535) throw new Error(`Invalid block id ${aZ}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ZZ, fZ, QZ)) return;
        const sZ = Math.floor(ZZ),
          GZ = Math.floor(fZ),
          pZ = Math.floor(QZ),
          yZ = this.predictedCells(sZ, GZ, pZ, aZ);
        if (1 === this.api.queries.DC(sZ, GZ, pZ, aZ)) {
          for (let ZZ = 0; ZZ < yZ.length; ZZ += 5) this.chunks.setOverlay(yZ[ZZ], yZ[ZZ + 1], yZ[ZZ + 2], yZ[ZZ + 3], 1 === yZ[ZZ + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(ZZ) {
        return (0, Fa.f)(Oa.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, ZZ)
      }
      createParticles(ZZ, fZ) {
        return this.deps.particles.create(ZZ, fZ)
      }
      playParticleEffect(ZZ) {
        this.deps.particles.playEffect(ZZ)
      }
      burstParticlePreset(ZZ, fZ, QZ) {
        this.deps.particles.burstPreset(ZZ, fZ, QZ)
      }
      createGameMesh(ZZ, fZ, QZ) {
        const aZ = ++this.meshKeys,
          sZ = this.deps.cmd();
        if (!sZ) return aZ;
        const {
          look: GZ,
          colour: pZ
        } = function(ZZ) {
          switch (ZZ.kind) {
            case void 0:
            case "flatEmissive":
              return ZZ.onTop ? {
                look: hZ.Sb.FlatOnTop,
                colour: [...ZZ.rgb, ZZ.alpha]
              } : ZZ.opaque ? {
                look: hZ.Sb.FlatOpaque,
                colour: [...ZZ.rgb, 1]
              } : {
                look: hZ.Sb.Flat,
                colour: [...ZZ.rgb, ZZ.alpha]
              };
            case "chevronPath":
              return {
                look: hZ.Sb.Chevrons, colour: [...fs(ZZ.colour), ZZ.alpha]
              };
            case "furnaceFire":
              return {
                look: hZ.Sb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(fZ), yZ = Math.floor(ZZ.positions.length / 3), rZ = function(ZZ, fZ) {
          const QZ = Math.floor(ZZ.positions.length / 3),
            aZ = ZZ.indices.length,
            sZ = QZ * (fZ ? 5 : 3),
            GZ = new Uint8Array(4 * (sZ + aZ)),
            pZ = new DataView(GZ.buffer);
          for (let NZ = 0; NZ < 3 * QZ; NZ++) pZ.setFloat32(4 * NZ, ZZ.positions[NZ], !0);
          if (fZ) {
            var yZ;
            const fZ = null !== (yZ = ZZ.uvs) && void 0 !== yZ ? yZ : [];
            for (let ZZ = 0; ZZ < 2 * QZ; ZZ++) {
              var rZ;
              pZ.setFloat32(4 * (3 * QZ + ZZ), null !== (rZ = fZ[ZZ]) && void 0 !== rZ ? rZ : 0, !0)
            }
          }
          for (let NZ = 0; NZ < aZ; NZ++) pZ.setUint32(4 * (sZ + NZ), ZZ.indices[NZ], !0);
          return GZ
        }(ZZ, (0, Qa.i)(fZ));
        return (0, hZ.Ie)(sZ, 0, aZ, GZ, pZ, QZ, yZ, ZZ.indices.length, rZ) && this.liveMeshes.add(aZ), aZ
      }
      setGameMesh(ZZ, fZ) {
        var QZ;
        const aZ = this.deps.cmd();
        if (!aZ) return;
        let sZ = 0;
        fZ.anchor && (sZ |= hZ.Tb.Anchor, qG[0] = fZ.anchor[0], qG[1] = fZ.anchor[1], qG[2] = fZ.anchor[2]), void 0 !== fZ.visible && (sZ |= hZ.Tb.Visible), fZ.uvOffset && (sZ |= hZ.Tb.UvOffset, zG[0] = fZ.uvOffset[0], zG[1] = fZ.uvOffset[1]);
        const GZ = null !== (QZ = fZ.visibility) && void 0 !== QZ ? QZ : 1;
        void 0 !== fZ.visibility && (sZ |= hZ.Tb.Visibility), fZ.scale && (sZ |= hZ.Tb.Scale, hG[0] = fZ.scale[0], hG[1] = fZ.scale[1], hG[2] = fZ.scale[2]), 0 !== sZ && (0, hZ.Ne)(aZ, 0, ZZ, sZ, fZ.visible ? 1 : 0, qG, zG, GZ, hG)
      }
      disposeGameMesh(ZZ) {
        const fZ = this.deps.cmd();
        fZ && !(0, hZ.Le)(fZ, 0, ZZ) || this.liveMeshes.delete(ZZ)
      }
      hasPackModel(ZZ) {
        var fZ, QZ, aZ;
        return null !== (fZ = null === (QZ = (aZ = this.deps).hasPackModel) || void 0 === QZ ? void 0 : QZ.call(aZ, ZZ)) && void 0 !== fZ && fZ
      }
      disposeGameOutput() {
        const ZZ = ZZ => {
          try {
            ZZ()
          } catch (fZ) {
            console.error("Error freeing client game output", fZ)
          }
        };
        for (const fZ of [...this.liveMeshes]) ZZ((() => {
          this.disposeGameMesh(fZ)
        }));
        for (const fZ of [...this.livePools]) ZZ((() => {
          fZ.dispose()
        }));
        ZZ((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), ZZ((() => {
          this.setGroundArrowStyle(null)
        })), ZZ((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), ZZ((() => {
          this.setCrosshairShown(null)
        })), ZZ((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), ZZ((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(ZZ, fZ) {
        const QZ = this.tables.idOf(ZZ.item);
        if (void 0 === QZ) return null;
        const aZ = new ZG(++this.poolKeys, {
          item: QZ,
          scale: ZZ.scale,
          yaw: ZZ.yaw
        }, fZ, this.poolHost);
        return this.livePools.add(aZ), aZ
      }
      createMobModel(ZZ, fZ) {
        return this.mobModels.create(ZZ, fZ)
      }
      createCosmeticModel(ZZ, fZ) {
        return this.mobModels.createCosmetic(ZZ, fZ)
      }
      setRouteChevrons(ZZ) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ZZ || 0 === ZZ.cells.length) return;
        const fZ = `${ZZ.colour} ${ZZ.alpha}`;
        fZ !== this.routeLook && (this.routeLook = fZ, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ZZ) {
          const [fZ, QZ, aZ] = ZZ[0].pos, sZ = [], GZ = [], pZ = [];
          return ZZ.forEach(((ZZ, yZ) => {
            let {
              pos: rZ,
              way: [NZ, gZ]
            } = ZZ;
            const IZ = rZ[0] - fZ + .5,
              CZ = rZ[1] - QZ + .04,
              KZ = rZ[2] - aZ + .5,
              [vZ, uZ] = [.35 * -gZ, .35 * NZ],
              [qZ, zZ] = [yZ * oG, (yZ + 1) * oG],
              hZ = sZ.length / 3;
            sZ.push(IZ - .5 * NZ + vZ, CZ, KZ - .5 * gZ + uZ), sZ.push(IZ - .5 * NZ - vZ, CZ, KZ - .5 * gZ - uZ), sZ.push(IZ + .5 * NZ + vZ, CZ, KZ + .5 * gZ + uZ), sZ.push(IZ + .5 * NZ - vZ, CZ, KZ + .5 * gZ - uZ), GZ.push(0, qZ, 1, qZ, 0, zZ, 1, zZ), pZ.push(hZ, hZ + 1, hZ + 2, hZ + 1, hZ + 3, hZ + 2)
          })), {
            positions: sZ,
            uvs: GZ,
            indices: pZ
          }
        }(ZZ.cells), {
          kind: "chevronPath",
          colour: ZZ.colour,
          alpha: ZZ.alpha
        }, ZZ.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ZZ) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ZZ, 250) / 1e3 * 1.2 * oG) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(ZZ) {
        this.pendingStyle = ZZ, this.flushOwed()
      }
      setLavaLights(ZZ, fZ) {
        const QZ = 4 * Math.max(0, Math.min(fZ, Qa.f));
        for (let aZ = 0; aZ < this.pendingLava.length; aZ++) this.pendingLava[aZ] = aZ < QZ ? ZZ[aZ] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const ZZ = this.owedFrees;
        if (0 === ZZ.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const fZ = this.deps.cmd();
        if (!fZ) return ZZ.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let QZ = 0;
        for (; QZ < ZZ.length && (0, hZ.Se)(fZ, 0, ZZ[QZ]);) QZ++;
        ZZ.splice(0, QZ);
        const aZ = this.pendingStyle;
        if (void 0 !== aZ) {
          (aZ ? (0, hZ.$f)(fZ, 0, aZ.width, aZ.alpha, 1, aZ.endAtSolidFace ? 1 : 0) : (0, hZ.$f)(fZ, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const sZ = this.pendingFar;
        void 0 !== sZ && (0, hZ.Wf)(fZ, 0, null !== sZ && void 0 !== sZ ? sZ : 0, null === sZ ? 1 : 0) && (this.pendingFar = void 0);
        const GZ = this.pendingTurn;
        void 0 !== GZ && (0, hZ.qe)(fZ, 0, GZ.direction, GZ.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, hZ.fg)(fZ, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(ZZ, fZ) {
        const QZ = this.deps.cmd(),
          aZ = cG(ZZ);
        QZ && aZ !== hZ.Uc && (0, hZ.kg)(QZ, 0, aZ, fZ)
      }
      setFacingTolerance(ZZ, fZ) {
        const QZ = this.deps.cmd(),
          aZ = cG(ZZ);
        QZ && aZ !== hZ.Uc && bG(QZ, aZ, fZ)
      }
      forEachEntity(ZZ) {
        const {
          api: fZ
        } = this;
        for (let QZ = 0; QZ < fZ.idStr.length; QZ++) {
          const aZ = fZ.idStr[QZ];
          null === aZ || WZ(fZ.kinds[QZ]) || ZZ(aZ)
        }
      }
      getEntityInfo(ZZ) {
        return this.deps.entityInfo.get(ZZ)
      }
      isEntityInteractable(ZZ) {
        const fZ = cG(ZZ);
        return fZ !== hZ.Uc && 1 === this.api.queries.entityInteractable(fZ)
      }
      isLocalPlayer(ZZ) {
        return this.isLocal(ZZ)
      }
      getLineOwner(ZZ) {
        var fZ;
        const QZ = null === (fZ = this.deps.entityInfo.get(ZZ)) || void 0 === fZ ? void 0 : fZ.meshOpts;
        if (!QZ) return null;
        try {
          const {
            lineToEId: ZZ
          } = JSON.parse(QZ);
          return null !== ZZ && void 0 !== ZZ ? ZZ : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ZZ = this.api.apiView;
        return vG[0] = hZ.t.eye(ZZ, 0, 0), vG[1] = hZ.t.eye(ZZ, 0, 1), vG[2] = hZ.t.eye(ZZ, 0, 2), vG
      }
      getCameraFar() {
        return hZ.t.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ZZ) {
        null !== ZZ && (this.farSet = !0), this.pendingFar = ZZ, this.flushOwed()
      }
      turnCamera(ZZ, fZ) {
        this.writeTurn({
          direction: [ZZ[0], ZZ[1], ZZ[2]],
          ms: fZ
        })
      }
      writeTurn(ZZ) {
        const fZ = this.deps.cmd();
        this.pendingTurn = fZ && !(0, hZ.qe)(fZ, 0, ZZ.direction, ZZ.ms) ? ZZ : void 0
      }
      clearPickupDelay(ZZ) {
        const fZ = this.deps.cmd(),
          QZ = cG(ZZ);
        fZ && QZ !== hZ.Uc && (0, hZ.te)(fZ, 0, QZ)
      }
      sendChat(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const QZ = this.deps.sendCmd();
        return null !== QZ && rG(QZ, 0, NG.b.Chat, (0, LQ.h)((0, NG.m)({
          hg: ZZ,
          og: fZ
        })))
      }
      sendMessageToServer(ZZ, fZ) {
        this.gameMessages.push(ZZ, fZ)
      }
      predictedCells(ZZ, fZ, QZ, aZ) {
        const sZ = this.chunks,
          GZ = [],
          pZ = (ZZ, fZ, QZ, aZ, sZ) => {
            GZ.push(ZZ, fZ, QZ, aZ, this.tables.blockRootId(sZ) === this.tables.blockRootId(aZ) ? 0 : 1)
          },
          yZ = sZ.ZI(ZZ, fZ, QZ),
          rZ = JG(yZ);
        if (rZ) {
          const [aZ, GZ, NZ] = [ZZ - rZ.x, fZ - rZ.y, QZ - rZ.z], gZ = nG[sZ.ZI(aZ, GZ, NZ)], IZ = null === gZ || void 0 === gZ ? void 0 : gZ.positions.some((ZZ => ZZ.id === yZ && ZZ.x === rZ.x && ZZ.y === rZ.y && ZZ.z === rZ.z));
          for (const ZZ of (IZ && gZ ? gZ : rZ.main).positions) sZ.ZI(aZ + ZZ.x, GZ + ZZ.y, NZ + ZZ.z) === ZZ.id && pZ(aZ + ZZ.x, GZ + ZZ.y, NZ + ZZ.z, 0, ZZ.id)
        }
        const NZ = JG(aZ);
        if (NZ)
          for (const IZ of NZ.main.positions) {
            const [aZ, GZ, yZ] = [ZZ + IZ.x - NZ.x, fZ + IZ.y - NZ.y, QZ + IZ.z - NZ.z];
            pZ(aZ, GZ, yZ, IZ.id, sZ.ZI(aZ, GZ, yZ))
          } else pZ(ZZ, fZ, QZ, aZ, yZ);
        const gZ = this.tables;
        if ((0 !== gZ.attachedTopOf(yZ) || 0 !== gZ.attachedTopOf(aZ)) && sZ.isLoaded(ZZ, fZ + 1, QZ)) {
          let rZ = sZ.ZI(ZZ, fZ + 1, QZ);
          for (let aZ = 0; aZ < GZ.length; aZ += 5) GZ[aZ] === ZZ && GZ[aZ + 1] === fZ + 1 && GZ[aZ + 2] === QZ && (rZ = GZ[aZ + 3]);
          const NZ = this.attachedTopWrite(yZ, aZ, rZ);
          void 0 !== NZ && pZ(ZZ, fZ + 1, QZ, NZ, rZ)
        }
        return GZ
      }
      attachedTopWrite(ZZ, fZ, QZ) {
        const aZ = this.tables,
          sZ = aZ.attachedTopOf(ZZ),
          GZ = aZ.attachedTopOf(fZ),
          pZ = 0 !== sZ && 0 !== QZ && aZ.blockRootId(QZ) === aZ.blockRootId(sZ);
        return 0 !== sZ && 0 !== GZ && aZ.blockRootId(ZZ) === aZ.blockRootId(fZ) ? pZ && QZ !== GZ ? GZ : void 0 : 0 === GZ || !pZ && 0 !== QZ ? pZ ? 0 : void 0 : GZ
      }
    }
    const WG = hZ.ec + hZ.hc * hZ.oc.BYTES,
      SG = 2147483647,
      LG = new TextDecoder,
      eG = new TextEncoder,
      MG = Object.freeze({
        pI: 0,
        jN: null,
        amountAddedToSlot: 0
      }),
      XG = new Proxy({}, {
        get: () => () => hZ.ad
      });

    function dG(ZZ) {
      return Number.isInteger(ZZ) && ZZ >= 0 && ZZ <= 65535
    }

    function EG(ZZ) {
      return Number.isInteger(ZZ) && ZZ >= 0 && ZZ <= 4294967295
    }
    class tG {
      constructor(ZZ) {
        this.deps = ZZ, this.Ds = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(hZ.hc), this.ids = new Uint16Array(hZ.hc), this.amounts = new Uint16Array(hZ.hc), this.attrRead = new Float64Array(hZ.hc).fill(-1), this.stale = new Uint16Array(hZ.hc), this.staleVersion = new Uint32Array(hZ.hc), this.instances = new Uint32Array(hZ.hc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(ZZ) {
        var fZ;
        return Number.isInteger(ZZ) && ZZ >= 0 && ZZ < this.len && 0 !== this.ids[ZZ] && null !== (fZ = this.facades[ZZ]) && void 0 !== fZ ? fZ : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ZZ = [];
        for (let fZ = 0; fZ < Math.min(hZ.kd, this.len); fZ++) ZZ.push(this.slot(fZ));
        return ZZ
      }
      freeSlots() {
        let ZZ = 0;
        for (let fZ = 0; fZ < Math.min(hZ.kd - hZ.g, this.len); fZ++) 0 === this.ids[fZ] && ZZ++;
        return ZZ
      }
      amountOf(ZZ) {
        let fZ = 0;
        for (let aZ = 0; aZ < Math.min(hZ.kd, this.len); aZ++) {
          const sZ = this.slot(aZ);
          var QZ;
          if ((null === sZ || void 0 === sZ ? void 0 : sZ.name) === ZZ) fZ += null !== (QZ = sZ.amount) && void 0 !== QZ ? QZ : 1
        }
        return fZ
      }
      instance(ZZ) {
        var fZ;
        return null !== (fZ = this.instances[ZZ]) && void 0 !== fZ ? fZ : 0
      }
      watch(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      touch() {
        this.version++
      }
      flush(ZZ) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const QZ of [...this.listeners]) try {
            QZ()
          } catch (fZ) {
            ZZ(fZ)
          }
        }
      }
      chestOpened(ZZ, fZ, QZ) {
        this.Ds[0] = ZZ, this.Ds[1] = fZ, this.Ds[2] = QZ, this.version++
      }
      refresh() {
        const ZZ = this.deps.api.apiView,
          fZ = hZ.t.inventoryViewPtr(ZZ, 0),
          QZ = hZ.t.inventoryVersion(ZZ, 0),
          aZ = hZ.t.selectedSlot(ZZ, 0);
        aZ !== this.selected && (this.selected = aZ, this.version++);
        const sZ = hZ.t.slotIcon(ZZ, 0);
        if (sZ !== this.slotIconId && (this.slotIconId = sZ, this.iconChanged = !0), fZ === this.viewPtr && QZ === this.viewVersion) return;
        this.viewPtr = fZ, this.viewVersion = QZ;
        const GZ = this.deps.api.memoryData(fZ, WG, 4, "the inventory view"),
          pZ = GZ ? Math.min(GZ.getUint32(0, !0), hZ.hc) : 0;
        pZ !== this.len && (this.len = pZ, this.version++);
        let yZ = 0;
        for (let rZ = 0; rZ < hZ.hc; rZ++) {
          const ZZ = hZ.ec + rZ * hZ.oc.BYTES,
            fZ = null !== GZ && rZ < pZ ? hZ.oc.item(GZ, ZZ) : 0;
          if (0 === fZ || null === GZ) {
            0 !== this.ids[rZ] && (this.ids[rZ] = 0, this.attrRead[rZ] = -1, this.instances[rZ]++, this.version++);
            continue
          }
          const QZ = hZ.oc.amount(GZ, ZZ),
            aZ = hZ.oc.attrVersion(GZ, ZZ);
          fZ === this.ids[rZ] && QZ === this.amounts[rZ] || this.fill(rZ, fZ, QZ), aZ !== this.attrRead[rZ] && (this.stale[yZ] = rZ, this.staleVersion[yZ] = aZ, yZ++)
        }
        yZ > 0 && this.fetchAttributes(yZ)
      }
      fill(ZZ, fZ, QZ) {
        const {
          tables: aZ
        } = this.deps, sZ = fZ !== this.ids[ZZ];
        let GZ = this.facades[ZZ];
        GZ || (GZ = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ZZ] = GZ), sZ && (GZ.name = aZ.nameOfId(fZ), GZ.typeObj = aZ.itemType(fZ), GZ.attributes = {
          customAttributes: {}
        }, this.attrRead[ZZ] = -1, this.instances[ZZ]++), GZ.amount = 0 === QZ ? null : QZ, this.ids[ZZ] = fZ, this.amounts[ZZ] = QZ, this.version++
      }
      fetchAttributes(ZZ) {
        const {
          api: fZ,
          onError: QZ
        } = this.deps, aZ = fZ.memoryView(Uint16Array, fZ.scratch(), ZZ, "item_attributes_batch's slots");
        if (!aZ) return void this.markRead(ZZ);
        aZ.set(this.stale.subarray(0, ZZ));
        const sZ = fZ.queries.itemAttributesBatch(ZZ),
          GZ = 4294967295 === sZ ? null : fZ.memoryData(fZ.scratch(), sZ, 4, "item_attributes_batch's answer");
        if (!GZ) return void this.markRead(ZZ);
        const pZ = new Uint8Array(GZ.buffer, GZ.byteOffset, sZ);
        for (let rZ = 0; rZ + 8 <= sZ;) {
          const ZZ = GZ.getUint16(rZ, !0),
            fZ = GZ.getUint32(rZ + 4, !0),
            aZ = pZ.subarray(rZ + 8, rZ + 8 + fZ);
          rZ += 8 + (0, qZ.Le)(fZ);
          const sZ = this.facades[ZZ];
          if (sZ && 0 !== this.ids[ZZ] && 0 !== fZ) {
            try {
              sZ.attributes = JSON.parse(LG.decode(aZ))
            } catch (yZ) {
              QZ(yZ)
            }
            this.version++
          }
        }
        this.markRead(ZZ)
      }
      markRead(ZZ) {
        for (let fZ = 0; fZ < ZZ; fZ++) this.attrRead[this.stale[fZ]] = this.staleVersion[fZ]
      }
      swap(ZZ, fZ) {
        return dG(ZZ) && dG(fZ) && this.settle(this.queries().invSwap(ZZ, fZ))
      }
      move(ZZ, fZ, QZ) {
        return dG(ZZ) && dG(fZ) && EG(QZ) && this.settle(this.queries().invMove(ZZ, fZ, QZ))
      }
      quickMove(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        if (!dG(ZZ) || !dG(fZ) || !dG(QZ) || null !== aZ && !EG(aZ)) return null;
        const pZ = this.queries().invQuickMove(ZZ, fZ, QZ, null === aZ ? -1 : Math.min(aZ, SG)),
          yZ = pZ === hZ.ad ? hZ.Lb : null !== (sZ = null === (GZ = this.extras()) || void 0 === GZ ? void 0 : GZ[1]) && void 0 !== sZ ? sZ : hZ.Lb;
        return this.settle(pZ), yZ === hZ.Lb ? null : yZ
      }
      remove(ZZ, fZ, QZ) {
        return dG(ZZ) && EG(fZ) && this.settle(this.queries().invRemove(ZZ, fZ, QZ ? 1 : 0))
      }
      selectSlot(ZZ) {
        return dG(ZZ) && this.settle(this.queries().selectSlot(ZZ))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ZZ, fZ, QZ) {
        if (!dG(ZZ) || !Number.isInteger(fZ)) return !1;
        const [aZ, sZ, GZ] = QZ;
        return this.settle(this.queries().invEnchant(ZZ, fZ, Math.floor(aZ), Math.floor(sZ), Math.floor(GZ)))
      }
      craft(ZZ, fZ, QZ) {
        let aZ;
        try {
          aZ = this.deps.tables.getItemId(ZZ)
        } catch {
          return MG
        }
        if (!dG(fZ) || null !== QZ && (Number.isNaN(QZ) || QZ < 0)) return MG;
        const sZ = null === QZ || QZ > SG ? -1 : Math.floor(QZ),
          GZ = this.queries().craft(aZ, fZ, sZ);
        let pZ = MG;
        const yZ = GZ === hZ.ad ? null : this.extras();
        if (yZ) {
          const [ZZ, fZ, QZ] = yZ;
          pZ = {
            pI: ZZ,
            jN: fZ === hZ.Lb ? null : fZ,
            amountAddedToSlot: QZ
          }
        }
        return this.settle(GZ), pZ
      }
      salvage(ZZ, fZ, QZ) {
        let aZ;
        try {
          aZ = this.deps.tables.getItemId(fZ)
        } catch {
          return !1
        }
        return dG(ZZ) && Number.isInteger(QZ) && this.settle(this.queries().salvage(ZZ, aZ, Math.max(Math.min(QZ, SG), -SG)))
      }
      craftingView(ZZ, fZ, QZ) {
        var aZ;
        if (this.stopped) return null;
        const {
          api: sZ,
          onError: GZ
        } = this.deps, pZ = ZZ ? eG.encode(ZZ) : null;
        if (null !== pZ) {
          if (pZ.length > 1024) return GZ(new Error(`The crafting station ${ZZ}'s name is over 1024 bytes`)), null;
          const fZ = sZ.memoryView(Uint8Array, sZ.scratch(), pZ.length, "crafting_view's station");
          if (!fZ) return null;
          fZ.set(pZ)
        }
        const yZ = dG(fZ) && dG(QZ),
          rZ = sZ.queries.craftingView(null !== (aZ = null === pZ || void 0 === pZ ? void 0 : pZ.length) && void 0 !== aZ ? aZ : 0, yZ ? fZ : 0, yZ ? QZ : 0);
        return rZ < hZ.ib.BYTES ? (sZ.reportCorruption(`crafting_view's answer of ${rZ} bytes`), null) : sZ.memoryData(sZ.scratch(), rZ, 1, "crafting_view's answer")
      }
      queries() {
        var ZZ, fZ;
        return !1 === (null === (ZZ = (fZ = this.deps).beforeOp) || void 0 === ZZ ? void 0 : ZZ.call(fZ)) ? (this.stopped = !0, XG) : this.deps.api.queries
      }
      extras() {
        const {
          api: ZZ
        } = this.deps;
        return ZZ.memoryView(Uint32Array, ZZ.scratch(), 3, "a sync query's extra words")
      }
      settle(ZZ) {
        if (ZZ === hZ._c)(0, yG.e)();
        else if (ZZ !== hZ.ad) {
          const fZ = this.deps.cmd();
          fZ && function(ZZ, fZ, QZ) {
            return (0, yG.e)(), (0, hZ.vg)(ZZ, fZ, QZ)
          }(fZ, 0, ZZ) || this.deps.onError(new Error(`Sync op ${ZZ}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ZZ !== hZ.ad
      }
    }
    const iG = 1 / .6,
      HG = [0, 1, 0],
      PG = [0, 0, 0],
      UG = new Uint8Array(0),
      kG = 1.2 * kQ.h.uv,
      VG = new TextEncoder,
      DG = [0, 0, 0],
      YG = [0, 0, 0],
      OG = new Map;

    function FG(ZZ) {
      let fZ = OG.get(ZZ);
      return fZ || (OG.size >= 64 && OG.clear(), fZ = VG.encode(`{"emitRate":${ZZ}}`), OG.set(ZZ, fZ)), fZ
    }

    function TG(ZZ) {
      return Number.isFinite(ZZ) && ZZ > 0 ? ZZ : 0
    }

    function RG(ZZ, fZ) {
      for (let QZ = 0; QZ < 3; QZ++) {
        const aZ = Math.abs(fZ[QZ]);
        DG[QZ] = ZZ[QZ] - aZ, YG[QZ] = 2 * aZ
      }
      return Number.isFinite(DG[0] + DG[1] + DG[2] + YG[0] + YG[1] + YG[2])
    }

    function mG(ZZ, fZ) {
      return "pos1" === ZZ || "pos2" === ZZ ? void 0 : fZ
    }

    function lG(ZZ, fZ, QZ) {
      return ZZ.length > hZ.yd.MaxOpts ? (QZ(new Error(`${fZ}'s particle opts are over ${hZ.yd.MaxOpts} bytes of JSON`)), null) : ZZ
    }
    const xG = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class wG {
      constructor(ZZ) {
        this.deps = ZZ, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ZZ, fZ) {
        var QZ;
        const aZ = this.sink(),
          sZ = null !== (QZ = fZ.half) && void 0 !== QZ ? QZ : PG;
        if (!aZ || this.live >= hZ.yd.MaxLiveKeys || this.nextKey > hZ.yd.MaxKey || !RG(fZ.pos, sZ)) return xG;
        const GZ = this.nextKey,
          pZ = lG(function(ZZ) {
            var fZ, QZ, aZ;
            const sZ = JSON.stringify({
              texture: "string" === typeof ZZ.texture ? ZZ.texture : "smokePuff",
              capacity: ZZ.capacity,
              minLifeTime: ZZ.minLifeTime,
              maxLifeTime: ZZ.maxLifeTime,
              minSize: ZZ.minSize,
              maxSize: ZZ.maxSize,
              minEmitPower: ZZ.minEmitPower,
              maxEmitPower: ZZ.maxEmitPower,
              emitRate: TG(ZZ.emitRate),
              gravity: null !== (fZ = ZZ.gravity) && void 0 !== fZ ? fZ : PG,
              dir1: null !== (QZ = ZZ.dir1) && void 0 !== QZ ? QZ : HG,
              dir2: null !== (aZ = ZZ.dir2) && void 0 !== aZ ? aZ : HG,
              colorGradients: ZZ.colorGradients,
              blendMode: ZZ.blendMode,
              shrinkFrom: ZZ.shrinkFrom
            });
            return VG.encode(sZ)
          }(ZZ), "createParticles", this.deps.onError),
          yZ = ZZ.isLocal ? hZ.yd.Local : 0;
        return pZ && (0, hZ.mf)(aZ, 0, GZ, 0, hZ.yd.PresetNone, yZ, DG, YG, pZ) ? (this.nextKey++, this.live++, this.started = !0, new jG(this, this.session, GZ, ZZ, sZ)) : xG
      }
      playEffect(ZZ) {
        const fZ = this.sink(),
          {
            pos1: QZ,
            pos2: aZ
          } = ZZ;
        if (!fZ || !QZ || !aZ) return;
        for (let GZ = 0; GZ < 3; GZ++) DG[GZ] = Math.min(QZ[GZ], aZ[GZ]), YG[GZ] = Math.abs(aZ[GZ] - QZ[GZ]);
        if (!Number.isFinite(DG[0] + DG[1] + DG[2] + YG[0] + YG[1] + YG[2])) return;
        const sZ = lG(VG.encode(JSON.stringify(ZZ, mG)), "playParticleEffect", this.deps.onError);
        sZ && (0, hZ.if)(fZ, 0, 0, hZ.yd.PresetNone, hZ.yd.HasBox, 0, DG, YG, sZ)
      }
      burstPreset(ZZ, fZ, QZ) {
        const aZ = this.sink(),
          sZ = Math.min(Math.floor(QZ), hZ.yd.MaxBurst);
        if (!aZ || !Object.hasOwn(hZ.Xb, ZZ) || !(sZ > 0)) return;
        const GZ = kG;
        for (let pZ = 0; pZ < 3; pZ++) DG[pZ] = fZ[pZ] - GZ / 2, YG[pZ] = GZ;
        Number.isFinite(DG[0] + DG[1] + DG[2]) && (0, hZ.if)(aZ, 0, 0, hZ.Xb[ZZ], hZ.yd.HasBox, sZ, DG, YG, UG)
      }
      sessionEnded() {
        this.session++;
        const ZZ = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ZZ || (0, hZ.qf)(ZZ, 0)
      }
      isSession(ZZ) {
        return ZZ === this.session
      }
      sinkFor(ZZ) {
        return this.isSession(ZZ) ? this.deps.cmd() : null
      }
      stop(ZZ, fZ) {
        const QZ = this.sinkFor(ZZ);
        QZ && (0, hZ.rf)(QZ, 0, fZ) && this.live--
      }
    }
    class jG {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.owner = ZZ, this.session = fZ, this.key = QZ, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(sZ[0]), Math.abs(sZ[1]), Math.abs(sZ[2])], this.rate = TG(aZ.emitRate), this.emitted = this.rate > 0;
        const GZ = aZ.maxLifeTime * iG * 1e3 + 250;
        this.stopDelayMs = GZ >= 0 ? Math.min(GZ, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ZZ, fZ) {
        const QZ = this.sink();
        if (QZ) {
          if (fZ)
            for (let ZZ = 0; ZZ < 3; ZZ++) this.half[ZZ] = Math.abs(fZ[ZZ]);
          RG(ZZ, this.half) && (0, hZ.sf)(QZ, 0, this.key, hZ.yd.HasBox, DG, YG, UG)
        }
      }
      setEmitRate(ZZ) {
        const fZ = this.sink(),
          QZ = TG(ZZ);
        fZ && QZ !== this.rate && (0, hZ.sf)(fZ, 0, this.key, 0, PG, PG, FG(QZ)) && (this.rate = QZ, this.emitted ||= QZ > 0)
      }
      emit(ZZ) {
        const fZ = this.sink(),
          QZ = Math.min(Math.floor(ZZ), hZ.yd.MaxBurst);
        fZ && QZ > 0 && (0, hZ.if)(fZ, 0, this.key, hZ.yd.PresetNone, 0, QZ, PG, PG, UG) && (this.emitted = !0)
      }
      emitPoints(ZZ, fZ, QZ) {
        const aZ = this.sink(),
          sZ = Math.min(Math.floor(QZ), hZ.yd.MaxPoints, Math.floor(fZ.length / 4));
        if (!aZ || !(sZ > 0) || !Number.isFinite(ZZ[0] + ZZ[1] + ZZ[2])) return;
        const GZ = new Uint8Array(fZ.buffer, fZ.byteOffset, sZ * hZ.yd.PointBytes);
        (0, hZ.kf)(aZ, 0, this.key, sZ, ZZ, GZ) && (this.emitted = !0)
      }
      setDirections(ZZ, fZ) {
        const QZ = this.sink();
        if (!QZ || !Number.isFinite(ZZ[0] + ZZ[1] + ZZ[2] + fZ[0] + fZ[1] + fZ[2])) return;
        const aZ = VG.encode(JSON.stringify({
          dir1: [ZZ[0], ZZ[1], ZZ[2]],
          dir2: [fZ[0], fZ[1], fZ[2]]
        }));
        (0, hZ.sf)(QZ, 0, this.key, 0, PG, PG, aZ)
      }
      stop() {
        const ZZ = this.sink();
        this.stopped = !0, ZZ && (this.emitted ? (this.rate > 0 && (0, hZ.sf)(ZZ, 0, this.key, 0, PG, PG, FG(0)), setTimeout((() => {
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
    const BG = vZ.m,
      Zp = new TextDecoder;

    function fp(ZZ, fZ) {
      const {
        serverIds: QZ,
        kinds: aZ
      } = ZZ;
      let sZ = 0;
      for (let GZ = 0; GZ < QZ.length; GZ++) {
        const ZZ = QZ[GZ];
        if (ZZ !== hZ.Uc && !WZ(aZ[GZ])) {
          if (sZ === fZ.length) {
            const ZZ = new Int32Array(Math.max(64, 2 * sZ));
            ZZ.set(fZ), fZ = ZZ
          }
          fZ[sZ++] = ZZ
        }
      }
      return {
        ids: fZ,
        count: sZ
      }
    }

    function Qp(ZZ, fZ) {
      return ZZ.length >= fZ ? ZZ : new Int32Array(Math.max(fZ, 2 * ZZ.length))
    }

    function ap(ZZ, fZ, QZ, aZ) {
      for (let sZ = 0; sZ < QZ; sZ += 4096) {
        const GZ = Math.min(4096, QZ - sZ),
          pZ = ZZ.memoryView(Int32Array, ZZ.scratch(), GZ, "entity_info_batch's ids");
        if (!pZ) return !1;
        pZ.set(fZ.subarray(sZ, sZ + GZ));
        const yZ = ZZ.queries.entityInfoBatch(GZ),
          rZ = 4294967295 === yZ ? null : ZZ.memoryData(ZZ.scratch(), yZ, 4, "entity_info_batch's records");
        if (!rZ) return !1;
        for (let ZZ = 0; ZZ + hZ.Ob.BYTES <= yZ;) {
          const fZ = hZ.Ob.len(rZ, ZZ);
          aZ(hZ.Ob.serverId(rZ, ZZ), sp(rZ, ZZ, fZ)), ZZ += hZ.Ob.BYTES + (0, qZ.Le)(fZ)
        }
      }
      return !0
    }

    function sp(ZZ, fZ, QZ) {
      var aZ, sZ, GZ;
      const pZ = hZ.Ob.kind(ZZ, fZ),
        yZ = 0 === pZ ? null : SZ(pZ);
      if (null === yZ) return null;
      const rZ = hZ.Ob.variation(ZZ, fZ),
        NZ = hZ.Ob.pose(ZZ, fZ),
        gZ = hZ.Ob.meta(ZZ, fZ),
        IZ = hZ.Ob.mesh(ZZ, fZ),
        CZ = 0 !== (hZ.Ob.flags(ZZ, fZ) & hZ.Nb.HasOpts),
        KZ = BG[yZ];
      return Object.freeze({
        type: yZ,
        variation: rZ === hZ.Yc ? void 0 : null !== (aZ = null !== (sZ = null === KZ || void 0 === KZ ? void 0 : KZ[rZ]) && void 0 !== sZ ? sZ : null === KZ || void 0 === KZ ? void 0 : KZ[0]) && void 0 !== aZ ? aZ : "default",
        pose: NZ === hZ.bc ? void 0 : null !== (GZ = hZ.Eb[NZ]) && void 0 !== GZ ? GZ : hZ.Eb[0],
        metaInfo: gZ === hZ.bc ? void 0 : hZ.Lc[gZ],
        meshKind: IZ === hZ.bc ? void 0 : hZ.Ic[IZ],
        meshOpts: CZ ? Zp.decode(new Uint8Array(ZZ.buffer, ZZ.byteOffset + fZ + hZ.Ob.BYTES, QZ)) : void 0
      })
    }
    const Gp = 1,
      pp = 2;
    class yp {
      constructor(ZZ) {
        this.deps = ZZ, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(ZZ, fZ) {
        this.wanted = fZ ? this.wanted | ZZ : this.wanted & ~ZZ;
        const QZ = 0 !== this.wanted;
        if (QZ === this.held) return;
        const aZ = this.deps.cmd();
        null !== aZ ? (0, hZ.Bg)(aZ, 0, QZ ? 1 : 0) ? (this.held = QZ, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class rp {
      constructor(ZZ) {
        this.deps = ZZ, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ZZ) {
        var fZ;
        return this.complete || this.fill(), null !== (fZ = this.entries.get("string" === typeof ZZ ? ZZ : String(ZZ))) && void 0 !== fZ ? fZ : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(ZZ) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const ZZ = new Int32Array(2 * this.pending.length);
            ZZ.set(this.pending), this.pending = ZZ
          }
          this.pending[this.pendingCount++] = ZZ
        }
      }
      removed(ZZ) {
        this.entries.size > 0 && this.entries.delete(String(ZZ))
      }
      refresh() {
        const ZZ = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (ZZ > 0 && this.complete) {
          const {
            api: fZ
          } = this.deps;
          let QZ = 0;
          const aZ = this.ids = Qp(this.ids, ZZ);
          for (let sZ = 0; sZ < ZZ; sZ++) {
            const ZZ = this.pending[sZ],
              GZ = fZ.indexById.get(ZZ);
            void 0 === GZ || WZ(fZ.kinds[GZ]) ? this.entries.delete(String(ZZ)) : aZ[QZ++] = ZZ
          }
          QZ > 0 && !this.batch(aZ, QZ) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Gp, !1)
      }
      fill() {
        const {
          api: ZZ
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ZZ
          } = this.deps, fZ = ZZ.on;
          ZZ.want(Gp, !0), !fZ && ZZ.on && (this.refill = this.midFrame)
        }
        const {
          ids: fZ,
          count: QZ
        } = fp(ZZ, this.ids);
        this.ids = fZ, QZ > 0 && !this.batch(fZ, QZ) && (this.refill = !0)
      }
      batch(ZZ, fZ) {
        return ap(this.deps.api, ZZ, fZ, ((ZZ, fZ) => {
          null === fZ ? this.entries.delete(String(ZZ)) : this.entries.set(String(ZZ), fZ)
        }))
      }
    }
    var Np = QZ(8385);

    function gp(ZZ) {
      if ("message" !== ZZ.type || ZZ.hg !== Np.Nc.NewClientOptions || ZZ.payloadKind !== qZ.Rc.Msgpack) return null;
      const fZ = (0, LQ.d)(ZZ.payload);
      if (null === fZ || "object" !== typeof fZ || Array.isArray(fZ)) throw new Error("NewClientOptions whose body isn't an object of options");
      return fZ
    }
    var Ip = QZ(764),
      Cp = QZ(1762),
      Kp = QZ(42922);

    function vp(ZZ, fZ, QZ, aZ, GZ, pZ, yZ) {
      var NZ, gZ, IZ;
      switch (ZZ) {
        case hZ.de.ToggleMenu: {
          const ZZ = hZ.I[fZ];
          sZ.f.toggleDialog("inventory", null !== ZZ && void 0 !== ZZ ? ZZ : null);
          break
        }
        case hZ.de.EditBoard:
          rZ.l.jI("EditBoard", {
            pos: 0 === fZ ? null : QZ
          });
          break;
        case hZ.de.EditCodeBlock:
        case hZ.de.ViewCodeBlock:
          rZ.l.jI("EditCodeBlock", {
            pos: QZ,
            canChangePos: ZZ === hZ.de.EditCodeBlock,
            source: "code_block"
          });
          break;
        case hZ.de.EditCustomLobbyBlock:
          rZ.l.jI("EditCustomLobbyBlock", {
            pos: QZ
          });
          break;
        case hZ.de.OpenIronChest:
          rZ.l.jI("OpenIronChest", {
            pos: QZ
          });
          break;
        case hZ.de.EditNameTag:
          rZ.l.jI("EditNameTag", null !== (NZ = null === (gZ = GZ.held()) || void 0 === gZ || null === (IZ = gZ.attributes.customAttributes) || void 0 === IZ ? void 0 : IZ.text) && void 0 !== NZ ? NZ : "");
          break;
        case hZ.de.EditBook: {
          var CZ, KZ, vZ;
          const ZZ = null === (CZ = GZ.held()) || void 0 === CZ ? void 0 : CZ.attributes;
          rZ.l.jI("EditBook", {
            pages: (0, Ip.T)(null === ZZ || void 0 === ZZ || null === (KZ = ZZ.customAttributes) || void 0 === KZ ? void 0 : KZ.pages),
            title: null !== (vZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.customDisplayName) && void 0 !== vZ ? vZ : "Title",
            isPublished: !(null === ZZ || void 0 === ZZ || !ZZ.customDescription)
          });
          break
        }
        case hZ.de.CantChangeBlock:
          0 === fZ && (0, Cp.f)(),
            function(ZZ, fZ) {
              const QZ = fZ.getClientOption("cantChangeError"),
                aZ = fZ.getClientOption(ZZ ? "cantBuildError" : "cantBreakError"),
                sZ = ZZ ? QZ : aZ;
              (fZ.getClientOption("canChange") || sZ || "You cannot modify this block" !== QZ) && rZ.l.jI("showBottomMessage", {
                message: aZ || QZ,
                type: "Error"
              })
            }(1 === fZ, pZ);
          break;
        case hZ.de.MiddleBarStart:
          rZ.l.jI("middleScreenBarInitiate", {
            duration: aZ,
            aa: 1 === QZ[0],
            horizBarRemOffset: fZ
          });
          break;
        case hZ.de.MiddleBarStop:
          rZ.l.jI("middleScreenBarRemove");
          break;
        case hZ.de.Hitmarker:
          rZ.l.jI("localGunHitmarker", {
            qa: 1 === fZ
          });
          break;
        case hZ.de.ShotsLeft:
          rZ.l.jI("localPlayerNewShotsLeft", aZ);
          break;
        case hZ.de.AimingOverlay:
          rZ.l.jI("aimingOverlay", 3 === (3 & fZ) ? "sniper" : "none");
          break;
        case hZ.de.BottomMessage:
          rZ.l.jI("showBottomMessage", JSON.parse(yZ()));
          break;
        case hZ.de.Crosshair:
          GZ.inaccuracy = (0, eQ.c)(aZ), (0, Kp.d)().crosshairAccuracy(GZ.inaccuracy);
          break;
        case hZ.de.ChargeStage:
          break;
        case hZ.de.EmoteWheelClose:
          rZ.l.jI("requestEmoteWheelClose");
          break;
        case hZ.de.BlockMined:
          rZ.l.jI("localBlockMined");
          break;
        default:
          throw new zZ.e(`UiEvent of no kind: what ${ZZ}`)
      }
    }

    function qp(ZZ, fZ) {
      var QZ;
      fZ || (fZ = {});
      const aZ = null !== (QZ = fZ.customAttributes) && void 0 !== QZ ? QZ : {};
      var sZ, GZ, pZ;
      "Gun" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.type) && (aZ.shotsLeft = null !== (sZ = null !== (GZ = aZ.shotsLeft) && void 0 !== GZ ? GZ : null === (pZ = aZ.gunStats) || void 0 === pZ ? void 0 : pZ.clipSize) && void 0 !== sZ ? sZ : ZZ.clipSize);
      if (aZ.enchantmentTier && (aZ.enchantmentTier = aZ.enchantmentTier.toString()), aZ.enchantments)
        for (const IZ in aZ.enchantments) {
          const ZZ = aZ.enchantments[IZ];
          if ("number" !== typeof ZZ) {
            const fZ = parseInt(ZZ);
            isNaN(fZ) || fZ < 0 ? aZ.enchantments[IZ] = void 0 : aZ.enchantments[IZ] = fZ > 1e9 ? 1e9 : fZ
          }
        }
      if (aZ.enchantmentData)
        for (const IZ in aZ.enchantmentData) {
          const ZZ = aZ.enchantmentData[IZ];
          if (!ZZ) continue;
          if ("object" !== typeof ZZ) {
            aZ.enchantmentData[IZ] = void 0;
            continue
          }
          const fZ = ZZ.icon,
            QZ = ZZ.description;
          var yZ, rZ, NZ, gZ;
          if ("string" !== typeof fZ) aZ.enchantmentData[IZ].icon = null !== (yZ = null === fZ || void 0 === fZ || null === (rZ = fZ.toString) || void 0 === rZ ? void 0 : rZ.call(fZ)) && void 0 !== yZ ? yZ : void 0;
          if ("string" !== typeof QZ) aZ.enchantmentData[IZ].description = null !== (NZ = null === QZ || void 0 === QZ || null === (gZ = QZ.toString) || void 0 === gZ ? void 0 : gZ.call(QZ)) && void 0 !== NZ ? NZ : void 0
        }
      return fZ.customAttributes = aZ, fZ
    }
    var zp = QZ(39803),
      hp = QZ(2683),
      op = QZ(42990),
      np = QZ(39836),
      Jp = QZ(8367);
    const cp = 10,
      bp = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Ap = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Wp = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function Sp(ZZ, fZ) {
      let QZ, aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const GZ = () => (QZ = (0, hp.o)(QZ, fZ()), QZ);
      return {
        current: GZ,
        watch(fZ) {
          const QZ = () => {
              fZ(GZ())
            },
            pZ = [ZZ.watch(QZ)];
          return null !== aZ && pZ.push((0, hp.p)((ZZ => {
            ZZ.some(aZ) && QZ()
          }))), null !== sZ && pZ.push(sZ(QZ)), () => {
            for (const ZZ of pZ) ZZ()
          }
        }
      }
    }

    function Lp(ZZ) {
      return ZZ && {
        name: ZZ.name,
        amount: ZZ.amount,
        attributes: ZZ.attributes
      }
    }
    const ep = new WeakMap;

    function Mp(ZZ) {
      let fZ = ep.get(ZZ);
      return void 0 === fZ && (fZ = (0, np.creativeItemIds)().map((fZ => ({
        name: ZZ.nameOfId(fZ),
        amount: ZZ.isStackableId(fZ) ? 1 : null,
        attributes: qp("Gun" === (0, np.itemTypeOf)(fZ) ? {
          type: "Gun",
          clipSize: (0, np.clipSizeOf)(fZ)
        } : void 0)
      }))), ep.set(ZZ, fZ)), fZ
    }

    function Xp(ZZ, fZ, QZ, aZ) {
      const sZ = fZ => (ZZ.flush(aZ), fZ),
        GZ = QZ => {
          var aZ, sZ, GZ, pZ, yZ, rZ, NZ;
          const gZ = ZZ.slot(QZ);
          if (!gZ) return null;
          const {
            rootName: IZ,
            metaStr: CZ
          } = fZ.getMetaInfo(gZ.name);
          return {
            name: gZ.name,
            amount: gZ.amount,
            attributes: gZ.attributes,
            instance: ZZ.instance(QZ),
            displayName: null !== (aZ = gZ.attributes.customDisplayName) && void 0 !== aZ ? aZ : fZ.getDisplayName(IZ),
            requiresAmmo: "RequiresAmmo" === CZ,
            clipSize: null !== (sZ = null !== (GZ = null === (pZ = gZ.attributes.customAttributes) || void 0 === pZ || null === (yZ = pZ.gunStats) || void 0 === yZ ? void 0 : yZ.clipSize) && void 0 !== GZ ? GZ : null === (rZ = fZ.getGunStats(IZ)) || void 0 === rZ ? void 0 : rZ.clipSize) && void 0 !== sZ ? sZ : null === (NZ = gZ.typeObj) || void 0 === NZ ? void 0 : NZ.clipSize
          }
        },
        pZ = function(ZZ, fZ) {
          let QZ = null,
            aZ = {
              focus: null,
              recipes: [],
              detail: null
            },
            sZ = -1,
            GZ = !1;
          const pZ = new Set;
          return {
            read() {
              var pZ, yZ, rZ;
              if (null === QZ) return null !== aZ.focus && (aZ = {
                ...aZ,
                focus: null
              }), aZ;
              const NZ = sZ === ZZ.changes;
              if (aZ.focus === QZ && NZ) return aZ;
              const gZ = NZ && GZ && (null === (pZ = aZ.focus) || void 0 === pZ ? void 0 : pZ.station) === QZ.station ? aZ.recipes : null;
              if (sZ = ZZ.changes, 0 === ZZ.length) return aZ = {
                focus: QZ,
                recipes: [],
                detail: null
              }, aZ;
              let IZ = 0;
              if (null !== QZ.recipe) try {
                IZ = fZ.getItemId(QZ.recipe.name)
              } catch {}
              const CZ = ZZ.craftingView(QZ.station, IZ, null !== (yZ = null === (rZ = QZ.recipe) || void 0 === rZ ? void 0 : rZ.GI) && void 0 !== yZ ? yZ : 0);
              return GZ = null !== CZ, aZ = null === CZ ? {
                focus: QZ,
                recipes: [],
                detail: null
              } : function(ZZ, fZ, QZ, aZ) {
                const sZ = null === aZ ? function(ZZ, fZ) {
                    let QZ = hZ.ib.BYTES;
                    const aZ = [];
                    for (let sZ = hZ.ib.recipes(ZZ, 0); sZ > 0; sZ--) {
                      const sZ = hZ.ab.flags(ZZ, QZ),
                        GZ = {
                          name: fZ.nameOfId(hZ.ab.item(ZZ, QZ)),
                          GI: hZ.ab.recipe(ZZ, QZ),
                          requires: [],
                          produces: hZ.ab.produces(ZZ, QZ),
                          haveIngredients: 0 !== (sZ & hZ.Z.HaveIngredients),
                          listed: 0 !== (sZ & hZ.Z.Listed)
                        };
                      QZ = Hp(ZZ, QZ, ((QZ, aZ, sZ) => {
                        GZ.requires.push({
                          items: tp(ZZ, aZ, QZ, fZ),
                          amt: sZ
                        })
                      })), aZ.push(GZ)
                    }
                    return {
                      recipes: aZ,
                      at: QZ
                    }
                  }(ZZ, fZ) : {
                    recipes: aZ,
                    at: ip(ZZ)
                  },
                  {
                    recipes: GZ
                  } = sZ;
                let {
                  at: pZ
                } = sZ;
                const yZ = hZ.ib.flags(ZZ, 0);
                if (null === QZ.recipe || 0 === (yZ & hZ.fb.Detail)) return {
                  focus: QZ,
                  recipes: GZ,
                  detail: null
                };
                const rZ = {},
                  NZ = {};
                for (let CZ = hZ.ib.ingredients(ZZ, 0); CZ > 0; CZ--) {
                  const QZ = hZ.Y.item(ZZ, pZ),
                    aZ = hZ.Y.from(ZZ, pZ),
                    sZ = hZ.Y.amount(ZZ, pZ);
                  pZ += hZ.Y.BYTES;
                  const GZ = aZ === hZ.G ? null : tp(ZZ, pZ, aZ, fZ);
                  if (null !== GZ && (pZ += 2 * aZ), 0 === QZ) continue;
                  const yZ = fZ.nameOfId(QZ);
                  rZ[yZ] = sZ, null !== GZ && (NZ[yZ] = GZ)
                }
                const {
                  name: gZ,
                  GI: IZ
                } = QZ.recipe;
                return {
                  focus: QZ,
                  recipes: GZ,
                  detail: {
                    name: gZ,
                    GI: IZ,
                    craftAllTimes: hZ.ib.craftAllTimes(ZZ, 0),
                    roomForOne: 0 !== (yZ & hZ.fb.RoomForOne),
                    resultStackable: Boolean(fZ.getItemStat(gZ, "stackable")),
                    amounts: rZ,
                    ingredientsCraftedFrom: NZ
                  }
                }
              }(CZ, fZ, QZ, gZ), aZ
            },
            setFocus(ZZ) {
              QZ = ZZ;
              for (const fZ of [...pZ]) fZ()
            },
            watchFocus: ZZ => (pZ.add(ZZ), () => {
              pZ.delete(ZZ)
            })
          }
        }(ZZ, fZ);
      return {
        states: {
          inventory: Sp(ZZ, (() => {
            const QZ = ZZ.length;
            if (0 === QZ) return bp;
            const aZ = [];
            for (let fZ = 0; fZ < hZ.kd; fZ++) aZ.push(Lp(ZZ.slot(fZ)));
            const sZ = ZZ.slotIcon,
              GZ = aZ[ZZ.selectedSlot];
            0 !== sZ && GZ && (aZ[ZZ.selectedSlot] = {
              ...GZ,
              icon: fZ.nameOfId(sZ)
            });
            const pZ = (0, EZ.f)((ZZ => fZ.getClientOption(ZZ)));
            let yZ = [],
              rZ = null;
            if (QZ > hZ.kd) {
              for (let fZ = hZ.kd; fZ < QZ; fZ++) yZ.push(Lp(ZZ.slot(fZ)));
              rZ = {
                type: null,
                pos: [...ZZ.Ds],
                numSlots: QZ - hZ.kd,
                ironChest: null
              }
            } else pZ && (yZ = Mp(fZ));
            return {
              player: aZ,
              chestOrCreative: yZ,
              chest: rZ,
              creative: pZ,
              selectedSlot: ZZ.selectedSlot,
              freeSlots: ZZ.freeSlots()
            }
          }), (0, hp.i)(...EZ.e)),
          hotbar: Sp(ZZ, (() => {
            if (0 === ZZ.length) return Ap;
            const fZ = [];
            for (let ZZ = 0; ZZ < cp; ZZ++) fZ.push(GZ(ZZ));
            return {
              items: fZ,
              ammo: ZZ.amountOf("Ammo"),
              selectedSlot: ZZ.selectedSlot
            }
          }), (0, hp.f)("DisplayName", "GunStats")),
          crafting: Sp(ZZ, pZ.read, null, pZ.watchFocus),
          heldItemAim: Sp(ZZ, (() => {
            var aZ;
            if (!QZ()) return Wp;
            const sZ = null === (aZ = ZZ.held()) || void 0 === aZ ? void 0 : aZ.typeObj,
              GZ = "Gun" === (null === sZ || void 0 === sZ ? void 0 : sZ.type),
              pZ = void 0 !== sZ && void 0 !== fZ.getItemStat(sZ.name, "dashImpulse");
            return {
              gun: GZ,
              aimable: GZ || !0 === (null === sZ || void 0 === sZ ? void 0 : sZ.showsAimingUi),
              chargeName: "Chargeable" === (null === sZ || void 0 === sZ ? void 0 : sZ.type) ? sZ.name : null,
              dashName: pZ ? sZ.name : null
            }
          }), null, (ZZ => function(ZZ, fZ) {
            let QZ = ZZ();
            return (0, Jp.x)((() => {
              const aZ = ZZ();
              aZ !== QZ && (QZ = aZ, fZ(aZ))
            }))
          }(QZ, ZZ)))
        },
        events: {
          hotbarSlotRequested: (0, hp.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, hp.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, hp.c)("numkeyPressed"),
          inventoryDropRequested: (0, hp.c)("DropInvenItem"),
          chestToggled: (0, hp.c)("chestToggleFromServer"),
          chestRefreshed: (0, hp.c)("chestRefreshedFromServer", Ep),
          inventorySynced: (0, hp.c)("syncedInvenFromServer", Ep),
          enchantingTableOpened: (0, hp.c)("enchantingTable", (ZZ => {
            let {
              position: QZ,
              ZI: aZ
            } = ZZ;
            return {
              position: [...QZ],
              blockName: fZ.getMetaInfo(aZ).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(fZ) {
            ZZ.selectSlot(fZ), ZZ.flush(aZ)
          },
          removeInventoryItem(fZ) {
            let {
              slot: QZ,
              amount: aZ,
              drop: GZ
            } = fZ;
            return sZ(ZZ.remove(QZ, aZ, GZ))
          },
          swapInventorySlots(fZ) {
            let {
              a: QZ,
              b: aZ
            } = fZ;
            return sZ(ZZ.swap(QZ, aZ))
          },
          moveInventoryItem(fZ) {
            let {
              from: QZ,
              to: aZ,
              amount: GZ
            } = fZ;
            return sZ(ZZ.move(QZ, aZ, GZ))
          },
          quickMoveInventoryItem(fZ) {
            let {
              slot: QZ,
              start: aZ,
              end: GZ,
              amount: pZ
            } = fZ;
            return sZ(ZZ.quickMove(QZ, aZ, GZ, pZ))
          },
          closeChest() {
            ZZ.closeChest(), ZZ.flush(aZ), rZ.l.jI("chestClosedByPlayer")
          },
          focusCrafting(ZZ) {
            pZ.setFocus(ZZ)
          },
          craftRecipe(fZ) {
            let {
              name: QZ,
              GI: aZ,
              times: GZ
            } = fZ;
            return sZ(ZZ.craft(QZ, aZ, GZ))
          },
          salvageItem(fZ) {
            let {
              slot: QZ,
              name: aZ,
              amount: GZ
            } = fZ;
            return sZ(ZZ.salvage(QZ, aZ, GZ))
          },
          enchantItem(fZ) {
            let {
              slot: QZ,
              level: aZ,
              tablePos: sZ
            } = fZ;
            ZZ.enchant(QZ, aZ, sZ)
          }
        },
        queries: {
          enchantingOffer(QZ) {
            let {
              slot: aZ,
              blockName: sZ
            } = QZ;
            return function(ZZ, fZ, QZ, aZ) {
              const sZ = ZZ.slot(QZ);
              if (!sZ || !fZ.getClientOption("canCraft") || !(0, zp.l)(aZ) || (0, zp.h)(sZ.attributes)) return dp;
              const GZ = (0, np.enchantmentPerksOf)(fZ.getItemId(sZ.name));
              if (0 === GZ.length) return dp;
              const pZ = [];
              for (let yZ = 0; yZ < op.f; yZ++) {
                const {
                  commonProb: ZZ,
                  uncommonProb: fZ,
                  rareProb: QZ,
                  epicProb: sZ,
                  legendaryProb: GZ,
                  level: rZ
                } = (0, zp.e)(aZ, yZ);
                pZ.push({
                  level: rZ,
                  odds: [ZZ, fZ, QZ, sZ, GZ].map((ZZ => 100 * ZZ))
                })
              }
              return {
                perks: [...GZ],
                options: pZ
              }
            }(ZZ, fZ, aZ, sZ)
          }
        }
      }
    }
    const dp = Object.freeze({
      perks: [],
      options: []
    });

    function Ep() {
      return null
    }

    function tp(ZZ, fZ, QZ, aZ) {
      const sZ = [];
      for (let GZ = 0; GZ < QZ; GZ++) {
        const QZ = ZZ.getUint16(fZ + 2 * GZ, !0);
        0 !== QZ && sZ.push(aZ.nameOfId(QZ))
      }
      return sZ
    }

    function ip(ZZ) {
      let fZ = hZ.ib.BYTES;
      for (let QZ = hZ.ib.recipes(ZZ, 0); QZ > 0; QZ--) fZ = Hp(ZZ, fZ);
      return fZ
    }

    function Hp(ZZ, fZ, QZ) {
      let aZ = hZ.ab.requires(ZZ, fZ);
      for (fZ += hZ.ab.BYTES; aZ > 0; aZ--) {
        const aZ = hZ.cb.items(ZZ, fZ);
        null === QZ || void 0 === QZ || QZ(aZ, fZ + hZ.cb.BYTES, hZ.cb.amount(ZZ, fZ)), fZ += hZ.cb.BYTES + 2 * aZ
      }
      return fZ
    }
    class Pp {
      constructor(ZZ) {
        this.api = ZZ, this.positions = new Map, this.targeted = {
          fY: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          jH: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ZZ) {
        let fZ = this.positions.get(ZZ);
        return fZ || (this.api.checkValid(ZZ) || this.api.isLocal(ZZ) ? (fZ = [NaN, NaN, NaN], this.api.readPosition(ZZ, fZ), this.positions.set(ZZ, fZ), fZ) : null)
      }
      RD() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [fZ, QZ] of this.positions) this.api.readPosition(fZ, QZ) || this.api.checkValid(fZ) || this.api.isLocal(fZ) || this.positions.delete(fZ);
        const ZZ = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (hZ.t.playerFlags(ZZ, 0) & hZ.Bd.Breaking) && hZ.t.breakingProgress(ZZ, 0) >= 0, this.isBreaking)
          for (let fZ = 0; fZ < 3; fZ++) this.breaking[fZ] = hZ.t.breakingPos(ZZ, 0, fZ)
      }
      refreshTarget() {
        const ZZ = this.api.apiView,
          fZ = hZ.t.targetBlockId(ZZ, 0);
        if (this.hasTarget = fZ !== hZ.Xc, this.hasTarget) {
          const QZ = this.targeted;
          QZ.fY = fZ;
          for (let fZ = 0; fZ < 3; fZ++) QZ.position[fZ] = hZ.t.targetBlock(ZZ, 0, fZ), QZ.normal[fZ] = hZ.t.targetNormal(ZZ, 0, fZ), QZ.jH[fZ] = hZ.t.targetAdjacent(ZZ, 0, fZ)
        }
      }
      despawned(ZZ) {
        const fZ = this.positions.get(ZZ);
        fZ && !this.api.isLocal(ZZ) && (fZ.fill(NaN), this.positions.delete(ZZ))
      }
    }
    var Up = QZ(44497),
      kp = QZ(44476),
      Vp = QZ(42628),
      Dp = QZ(39577);
    const Yp = 1,
      Op = 2;
    class Fp {
      constructor() {
        this.game = new Dp.d, this.client = new Dp.d, this.held = 0, this.movesFly = null
      }
      setGame(ZZ) {
        if (null === ZZ || "object" !== typeof ZZ) return !1;
        const {
          key: fZ,
          value: QZ
        } = ZZ;
        return "string" === typeof fZ && (this.game.setBooleanType(fZ, Boolean(QZ)), !0)
      }
      setClient(ZZ, fZ) {
        this.client.setBooleanType(ZZ, fZ)
      }
      clearGame() {
        this.game = new Dp.d, this.movesFly = null
      }
      setMovesFly(ZZ) {
        this.movesFly = ZZ
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Yp : 0) | (this.client._getTotalBooleanVal() ? Op : 0)
      }
      write(ZZ) {
        const fZ = this.perms(),
          {
            movesFly: QZ
          } = this;
        if (fZ === this.held && null === QZ) return !0;
        let aZ = hZ.Pb.Keep;
        return null !== QZ && (aZ = QZ ? hZ.Pb.On : hZ.Pb.Off), !(!ZZ || !(0, hZ.Ee)(ZZ, 0, aZ, fZ, QZ ? 1 : 0)) && (this.held = fZ, this.movesFly = null, !0)
      }
    }
    var Tp = QZ(44716);
    class Rp {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ZZ, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: NZ.d,
          get y() {
            return fZ()
          }
        }
      }
      get hasView() {
        const ZZ = this.api.apiView,
          fZ = hZ.t.viewProj;
        return 0 !== fZ(ZZ, 0, 3) || 0 !== fZ(ZZ, 0, 7) || 0 !== fZ(ZZ, 0, 11) || 0 !== fZ(ZZ, 0, 15)
      }
      get cameraPosition() {
        const ZZ = this.api.apiView,
          {
            eye: fZ
          } = this;
        for (let QZ = 0; QZ < 3; QZ++) fZ[QZ] = hZ.t.eye(ZZ, 0, QZ);
        return fZ
      }
      get cameraDirection() {
        const ZZ = this.api.apiView,
          fZ = hZ.t.viewProj,
          QZ = fZ(ZZ, 0, 3),
          aZ = fZ(ZZ, 0, 7),
          sZ = fZ(ZZ, 0, 11),
          GZ = Math.hypot(QZ, aZ, sZ),
          {
            forward: pZ
          } = this;
        return GZ > 0 && (pZ[0] = QZ / GZ, pZ[1] = aZ / GZ, pZ[2] = sZ / GZ), pZ
      }
      get cameraHeading() {
        return hZ.t.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return hZ.t.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return hZ.t.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return hZ.t.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ZZ) {
        return this.screenPos(ZZ, !0)
      }
      screenPos(ZZ, fZ) {
        this.clip(ZZ, fZ);
        const {
          clipX: QZ,
          clipY: aZ,
          clipW: sZ
        } = this;
        if (sZ > 0) {
          const ZZ = QZ / sZ * 50,
            fZ = -aZ / sZ * 50;
          return Math.abs(ZZ) <= this.screenBandPct.x && Math.abs(fZ) <= this.screenBandPct.y ? {
            x: 50 + ZZ,
            y: 50 + fZ
          } : this.clampToBand(ZZ, fZ)
        }
        const GZ = this.cameraPosition,
          pZ = Math.hypot(ZZ[0] - GZ[0], ZZ[1] - GZ[1], ZZ[2] - GZ[2]),
          yZ = this.api.apiView,
          rZ = hZ.t.viewProj,
          NZ = pZ > 0 ? QZ / pZ : 0,
          gZ = pZ > 0 ? -aZ / pZ : 0,
          IZ = Math.hypot(rZ(yZ, 0, 1), rZ(yZ, 0, 5), rZ(yZ, 0, 9)),
          CZ = NZ / Math.hypot(rZ(yZ, 0, 0), rZ(yZ, 0, 4), rZ(yZ, 0, 8)),
          KZ = gZ / IZ,
          vZ = !(Math.abs(CZ) >= .001 || Math.abs(KZ) >= .001);
        return this.clampToBand(NZ, vZ ? -(IZ || 1) : gZ)
      }
      projectDirectionToScreenPos(ZZ) {
        if (!this.hasView) return;
        const fZ = this.cameraPosition,
          QZ = this.along;
        for (let aZ = 0; aZ < 3; aZ++) QZ[aZ] = fZ[aZ] + 10 * ZZ[aZ];
        return this.screenPos(QZ, !1)
      }
      projectWorldPosToViewport(ZZ) {
        this.clip(ZZ, !0);
        const {
          clipX: fZ,
          clipY: QZ,
          clipW: aZ
        } = this;
        return aZ > 0 ? {
          x: 50 + fZ / aZ * 50,
          y: 50 - QZ / aZ * 50
        } : null
      }
      clip(ZZ, fZ) {
        fZ && (0, Tp.d)();
        const QZ = this.api.apiView,
          aZ = ZZ[0] - hZ.t.origin(QZ, 0, 0),
          sZ = ZZ[1] - hZ.t.origin(QZ, 0, 1),
          GZ = ZZ[2] - hZ.t.origin(QZ, 0, 2),
          pZ = hZ.t.viewProj;
        this.clipX = pZ(QZ, 0, 0) * aZ + pZ(QZ, 0, 4) * sZ + pZ(QZ, 0, 8) * GZ + pZ(QZ, 0, 12), this.clipY = pZ(QZ, 0, 1) * aZ + pZ(QZ, 0, 5) * sZ + pZ(QZ, 0, 9) * GZ + pZ(QZ, 0, 13), this.clipW = pZ(QZ, 0, 3) * aZ + pZ(QZ, 0, 7) * sZ + pZ(QZ, 0, 11) * GZ + pZ(QZ, 0, 15)
      }
      clampToBand(ZZ, fZ) {
        return (0, NZ.h)(ZZ, fZ, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var mp = QZ(8393);
    const lp = new TextEncoder,
      xp = new Uint8Array(hZ.L * hZ.J);
    class wp {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(ZZ) {
        this.buttons = ZZ, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(ZZ) {
        if (this.held) return;
        const fZ = new Uint8Array(hZ.L),
          QZ = new Uint8Array(hZ.L);
        let aZ = 0,
          sZ = 0;
        for (const {
            id: GZ,
            keycode: pZ
          }
          of this.buttons) {
          if (aZ === hZ.L) break;
          const {
            read: ZZ,
            written: yZ
          } = lp.encodeInto(GZ, xp.subarray(sZ, sZ + hZ.J));
          if (ZZ < GZ.length) continue;
          const rZ = mp.l[pZ];
          fZ[aZ] = "number" === typeof rZ ? rZ : 0, QZ[aZ] = yZ, aZ++, sZ += yZ
        }
        this.held = (0, hZ.ne)(ZZ, 0, aZ, fZ, QZ, xp.subarray(0, sZ))
      }
    }

    function jp(ZZ, fZ, QZ) {
      const aZ = lp.encode(fZ);
      return aZ.length <= hZ.J && function(ZZ, fZ, QZ, aZ) {
        return (0, yG.e)(), (0, hZ.xf)(ZZ, fZ, QZ, aZ)
      }(ZZ, 0, QZ ? 1 : 0, aZ)
    }
    const Bp = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      Zy = new TextDecoder,
      fy = new TextEncoder,
      Qy = new Uint8Array(0),
      ay = [0, 0, 0],
      sy = {
        off: hZ.Cd.Off,
        key: hZ.Cd.Key,
        touch: hZ.Cd.Touch
      };
    class Gy {
      constructor(ZZ) {
        var fZ;
        this.options = ZZ, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new wp, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = XZ.q.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Fp, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = ZZ => {
          if ((0, zZ.i)(ZZ)) throw ZZ;
          this.onError(ZZ)
        }, this.api = ZZ.api, this.tables = ZZ.tables, this.onError = null !== (fZ = ZZ.onError) && void 0 !== fZ ? fZ : ZZ => {
          console.error("Error in client game callback", ZZ)
        };
        const QZ = ZZ.batchUpdates;
        this.netBatch = QZ ? function(ZZ, fZ) {
          return {
            joins: ZZ => "message" === ZZ.type && ZZ.hg === Np.Nc.NewClientOptions,
            run: QZ => {
              const aZ = {};
              try {
                ZZ((() => {
                  try {
                    QZ()
                  } catch (ZZ) {
                    aZ.threw = !0, aZ.error = ZZ
                  }
                }))
              } catch (sZ) {
                fZ(sZ)
              }
              if (aZ.threw) throw aZ.error
            }
          }
        }(QZ, this.onError) : void 0, this.renderFrame = new Rp(this.api, ZZ.screenBandY), this.live = new Pp(this.api), this.chunks = new fa(this.api.memory, (() => this.api.apiView)), this.items = new tG({
          api: this.api,
          tables: ZZ.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ZZ.beforeOp
        });
        const aZ = () => this.stopped() ? null : this.cmd,
          sZ = () => this.sessionLive;
        this.entityInfoWatch = new yp({
          cmd: aZ,
          onError: this.onError
        }), this.entityInfo = new rp({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: sZ
        }), this.particles = new wG({
          cmd: aZ,
          isSessionLive: sZ,
          onError: this.onError
        }), this.clientApi = new AG({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ZZ.tables,
          cmd: aZ,
          sendCmd: () => this.sendCmd(),
          isSessionLive: sZ,
          beforeWrite: () => {
            var fZ;
            if (this.stopped()) return !1;
            const QZ = this.generation;
            return !1 !== (null === (fZ = ZZ.beforeWrite) || void 0 === fZ ? void 0 : fZ.call(ZZ)) && QZ === this.generation
          },
          playerDbId: () => {
            const ZZ = this.session;
            if (null === ZZ) throw new Error("No game session has started, so the local player has no DB id");
            return ZZ.playerDbId
          },
          playSound: ZZ.playSound,
          preloadSounds: ZZ.preloadSounds,
          hasPackModel: ZZ.hasPackModel,
          connectionSuspended: ZZ.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new UQ({
          api: this.api,
          reportError: fZ => {
            var QZ;
            this.report(fZ), null === (QZ = ZZ.reportCameraFault) || void 0 === QZ || QZ.call(ZZ, fZ)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ZZ.cameraScreen,
          showFacing: ZZ.showCameraFacing,
          watched: {
            predict: (ZZ, fZ) => {
              this.predictFollowTarget(ZZ, fZ)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Xp(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(ZZ) {
        const fZ = this.sessionLive ? this.sendCmd() : null;
        return null !== fZ && (QZ = fZ, aZ = 0, sZ = ZZ[0], GZ = ZZ[1], pZ = ZZ[2], (0, yG.e)(), (0, hZ.ue)(QZ, aZ, sZ, GZ, pZ));
        var QZ, aZ, sZ, GZ, pZ
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ZZ) {
        const fZ = this.liveCmd();
        return null === fZ ? (this.pendingZoom = ZZ, !1) : (this.pendingZoom = null, (0, hZ.sg)(fZ, 0, ZZ, 1))
      }
      kU(ZZ) {
        const fZ = this.stopped() ? null : this.cmd;
        return null !== fZ && (0, hZ.ng)(fZ, 0, ZZ ? 1 : 0)
      }
      respawn() {
        const ZZ = this.sessionLive ? this.sendCmd() : null;
        return null !== ZZ && (fZ = ZZ, QZ = 0, (0, yG.e)(), (0, hZ.Lf)(fZ, QZ));
        var fZ, QZ
      }
      bindCustomButtonKeys(ZZ) {
        this.customButtons.set(ZZ)
      }
      pressCustomButton(ZZ, fZ) {
        const QZ = this.sessionLive ? this.sendCmd() : null;
        return null !== QZ && jp(QZ, ZZ, fZ)
      }
      predictSpectatorSwitch(ZZ, fZ) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(ZZ, fZ)
      }
      padMove(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const pZ = this.liveCmd();
        return null !== pZ && (0, hZ.ef)(pZ, 0, ZZ, fZ, QZ, aZ, sZ, GZ)
      }
      thirdPersonFor(ZZ) {
        const fZ = this.liveCmd();
        return null !== fZ && (0, hZ.zg)(fZ, 0, null !== ZZ && void 0 !== ZZ ? ZZ : 1 / 0)
      }
      predictFollowTarget(ZZ, fZ) {
        const QZ = this.liveCmd();
        return null !== QZ && (0, hZ.tf)(QZ, 0, ZZ, fZ, 0)
      }
      clearFollowPrediction() {
        const ZZ = this.liveCmd();
        return null !== ZZ && (0, hZ.tf)(ZZ, 0, 0, 0, 1)
      }
      send(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const aZ = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== aZ && rG(aZ, QZ ? qZ.Ld : 0, ZZ, (0, LQ.h)(fZ))
      }
      socketAttached(ZZ) {
        this.openSocket = ZZ, this.socketLeftSinceAttach = !1
      }
      socketDetached(ZZ) {
        this.openSocket === ZZ && (this.openSocket = 0)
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
      attach(ZZ) {
        const fZ = () => ZZ.isStopped;
        this.stopped = fZ, this.cmd = ZZ.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const QZ = this.api.apiView;
        this.overflowGen = hZ.t.eventOverflowGen(QZ, 0), this.resyncOwed = 0 !== hZ.t.eventOverflowMask(QZ, 0), ZZ.setGameHost(this), ZZ.setEventWalker((ZZ => {
          this.api.walk(ZZ, this, fZ)
        }))
      }
      watchPromptPick(ZZ) {
        this.promptWatch = ZZ, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : py(hZ.t.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? hZ.nc.None : hZ.t.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : hZ.t.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ZZ || ZZ >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ZZ, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ZZ) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ZZ)
      }
      netEvent(ZZ) {
        "connection" === ZZ.type ? ZZ.phase === qZ.X.Activated && ZZ.conn !== this.activeConn && ZZ.conn > this.closedThrough ? (this.endSession(), this.activeConn = ZZ.conn, this.endGameGrants(), this.dropGameCamera()) : ZZ.phase !== qZ.X.Left && ZZ.phase !== qZ.X.Closed || ZZ.conn !== this.activeConn ? ZZ.phase === qZ.X.Resumed && 0 !== this.activeConn && ZZ.conn > this.closedThrough && (this.activeConn = ZZ.conn) : this.closeGame() : ZZ.conn === this.activeConn && 0 !== ZZ.conn && (ZZ.hg === kp.r ? this.gunHit(ZZ.payload) : ZZ.hg === Np.Nc.EditItemCraftingRecipes || ZZ.hg === kp.S ? this.items.touch() : (this.serverOptions(ZZ), this.gameMessage(ZZ)));
        const fZ = this.options.onNetEvent;
        fZ && this.guard((() => {
          fZ(ZZ)
        }))
      }
      serverOptions(ZZ) {
        const fZ = this.options.serverOptions,
          QZ = fZ ? this.decoded(gp, ZZ) : null;
        if (fZ && QZ) {
          this.guard((() => {
            fZ.applyNewClientOptions(QZ)
          }));
          const ZZ = QZ.holdThirdPerson;
          void 0 !== ZZ && (this.thirdPersonWanted = ZZ, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ZZ) {
        let fZ = null;
        try {
          fZ = function(ZZ) {
            if ("message" !== ZZ.type || ZZ.hg !== Np.Nc.GameCodeMessage || ZZ.payloadKind !== qZ.Rc.Msgpack) return null;
            const fZ = (0, LQ.d)(ZZ.payload);
            if (null === fZ || "object" !== typeof fZ || "string" !== typeof fZ.messageType) throw new Error("GameCodeMessage without a messageType");
            return fZ
          }(ZZ)
        } catch (QZ) {
          this.sessionLive && this.onError(QZ)
        }
        if (fZ) {
          const {
            messageType: ZZ,
            data: QZ
          } = fZ;
          if ((0, iZ.g)(ZZ)) return void this.guard((() => {
            (0, iZ.c)(ZZ, QZ)
          }));
          "freeCamPerms" === ZZ && this.freeCam.setGame(QZ) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (fZ => {
            fZ.onReceivedMessageFromServer(ZZ, QZ)
          }))
        }
      }
      decoded(ZZ, fZ) {
        try {
          return ZZ(fZ)
        } catch (QZ) {
          return this.onError(QZ), null
        }
      }
      setClientFreeCameraGrant(ZZ, fZ) {
        this.freeCam.setClient(ZZ, fZ), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(ZZ) {
        this.freeCam.setMovesFly(ZZ), this.writeFreeCam()
      }
      setBlockHighlight(ZZ) {
        this.highlight = ZZ, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const ZZ = this.thirdPersonWanted;
        ZZ !== this.thirdPersonHeld && this.thirdPersonFor(ZZ ? void 0 : 0) && (this.thirdPersonHeld = ZZ)
      }
      writeOwedHighlight() {
        const ZZ = this.liveCmd();
        if (null === ZZ || !this.highlightOwed) return;
        const fZ = this.highlight;
        this.highlightOwed = null === fZ ? !(0, hZ.Pe)(ZZ, 0, ay, ay, 0) : !(0, hZ.Pe)(ZZ, 0, fZ.pos, fZ.normal, 1)
      }
      localPlayerBound(ZZ) {
        var fZ, QZ;
        if (0 === this.activeConn || this.sessionLive && ZZ === this.boundId) return;
        const aZ = this.sessionLive;
        let sZ, GZ, yZ, rZ;
        this.endSession(), aZ && this.restartGameCamera();
        try {
          var NZ;
          this.session = null;
          const ZZ = this.options.sessionInfo(this.activeConn);
          if (this.session = ZZ, !ZZ) return;
          sZ = ZZ.gameNameWithVariation, GZ = null !== (NZ = (0, pZ.Fb)(sZ)) && void 0 !== NZ ? NZ : void 0, yZ = (0, dZ.r)(ZZ.lobbyName), rZ = (0, dZ.F)(ZZ.lobbyName)
        } catch (oZ) {
          return void this.onError(oZ)
        }
        const gZ = {
          localPlayerId: String(ZZ)
        };
        let IZ = {},
          CZ = [];
        try {
          var KZ, vZ;
          IZ = null !== (KZ = null === (vZ = this.options.gameFactory((0, pZ.Lb)(sZ))) || void 0 === vZ ? void 0 : vZ(rZ, yZ, GZ, gZ)) && void 0 !== KZ ? KZ : {}
        } catch (oZ) {
          this.report(oZ)
        }
        try {
          var uZ, qZ;
          CZ = function(ZZ, fZ) {
            return Object.values({
              ...ZZ,
              ...fZ
            }).filter((ZZ => null !== ZZ))
          }(null === (uZ = (qZ = this.options).defaultPlugins) || void 0 === uZ ? void 0 : uZ.call(qZ, rZ, yZ, GZ, gZ), IZ.plugins)
        } catch (oZ) {
          this.report(oZ)
        }
        const zZ = [IZ, ...CZ];
        this.owners = zZ, this.tickers = zZ.filter((ZZ => void 0 !== ZZ.oC)), this.renderers = zZ.filter((ZZ => void 0 !== ZZ.onAfterRender)), this.receivers = zZ.filter((ZZ => void 0 !== ZZ.onReceivedMessageFromServer)), this.writeAltVeto(zZ), this.writeHooks(zZ), this.writePublicLobby(rZ), this.writeLocalDbId(null !== (fZ = null === (QZ = this.session) || void 0 === QZ ? void 0 : QZ.playerDbId) && void 0 !== fZ ? fZ : null), this.boundId = ZZ, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(zZ, (ZZ => {
          var fZ;
          null === (fZ = ZZ.onCreate) || void 0 === fZ || fZ.call(ZZ, this.clientApi)
        }));
        const hZ = this.generation;
        setTimeout((() => {
          if (hZ !== this.generation) return;
          (0, EZ.f)((ZZ => this.tables.getClientOption(ZZ))) && Mp(this.tables)
        }), 0)
      }
      chunkSlot(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const pZ = this.chunks.apply(ZZ, fZ, QZ, aZ, sZ, GZ);
        "arrived" === pZ ? (0, tZ.d)() : "reset" === pZ && (0, tZ.b)()
      }
      entityAdded(ZZ) {
        var fZ;
        this.entityInfo.stale(ZZ), null === (fZ = this.options.replayEntities) || void 0 === fZ || fZ.entityAdded(ZZ)
      }
      entityInfoChanged(ZZ) {
        var fZ;
        this.entityInfo.stale(ZZ), null === (fZ = this.options.replayEntities) || void 0 === fZ || fZ.entityInfoChanged(ZZ)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ZZ = performance.now();
          this.round(this.tickers, yy), (0, Jp.c)(performance.now() - ZZ)
        }
      }
      afterWalk(ZZ) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const fZ = this.options.replayEntities;
        fZ && this.guard((() => {
          this.entityInfoWatch.want(pp, fZ.wantsWatch), fZ.flush(this.entityInfoWatch.on)
        }));
        const QZ = this.api.apiView,
          aZ = hZ.t.frameMs(QZ, 0);
        Vp.j.frame(aZ, hZ.t.heading(QZ, 0), hZ.t.pitch(QZ, 0), Vp.h[ZZ]);
        const sZ = (0, Jp.j)(ZZ, aZ);
        if (null !== sZ) {
          const ZZ = this.renderFrame;
          this.guard((() => {
            (0, Kp.d)().turnDamageIndicators(ZZ.cameraHeading), (0, Kp.d)().turnSoundCues(ZZ.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(sZ)
          })), this.round(this.renderers, (fZ => {
            fZ.onAfterRender(sZ, ZZ)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== sZ)
        } catch (pZ) {
          this.report(pZ)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const GZ = this.ticks;
        this.ticks = 0, (0, Jp.f)(GZ, ZZ, sZ, this.report)
      }
      entityRemoved(ZZ) {
        this.live.despawned(ZZ), this.entityInfo.removed(ZZ)
      }
      ackEventOverflow() {
        const ZZ = this.api.apiView,
          fZ = hZ.t.eventOverflowGen(ZZ, 0),
          QZ = fZ - this.overflowGen >>> 0;
        if (0 === QZ && !this.resyncOwed) return;
        this.overflowGen = fZ;
        const aZ = hZ.t.eventOverflowMask(ZZ, 0),
          sZ = this.cmd;
        0 === aZ || null === sZ || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, hZ.Ae)(sZ, 0, aZ);
        const GZ = this.options.onEventOverflow;
        0 !== QZ && GZ && this.guard((() => {
          GZ(aZ, QZ)
        }))
      }
      gameCall(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        if (ZZ === hZ.ac.Director) try {
          return this.scriptedCamera.call(fZ, QZ, aZ, sZ, GZ, pZ)
        } catch (NZ) {
          return this.report(NZ), hZ.lb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ZZ === hZ.ac.AltVeto ? hZ.k.Allow : 0;
        try {
          return this.callGames(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ)
        } catch (NZ) {
          throw (0, zZ.i)(NZ) && (this.fault = NZ), NZ
        }
      }
      takeFault() {
        const ZZ = this.fault;
        return this.fault = void 0, ZZ
      }
      callGames(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: rZ
        } = this.options, NZ = String(this.boundId);
        switch (ZZ) {
          case hZ.ac.AltVeto:
          case hZ.ac.AltAction: {
            const yZ = 0 !== pZ,
              [gZ, IZ, CZ] = yZ ? [fZ, QZ, aZ] : [void 0, void 0, void 0],
              KZ = yZ ? rZ.nameOfId(sZ) : "Air",
              vZ = py(GZ);
            if (ZZ === hZ.ac.AltAction) return this.first((ZZ => {
              var fZ;
              return null === (fZ = ZZ.onPlayerAltAction) || void 0 === fZ ? void 0 : fZ.call(ZZ, NZ, gZ, IZ, CZ, KZ, vZ)
            })), 0;
            const uZ = this.first((ZZ => {
              var fZ;
              return null === (fZ = ZZ.onPlayerAttemptAltAction) || void 0 === fZ ? void 0 : fZ.call(ZZ, NZ, gZ, IZ, CZ, KZ, vZ)
            }));
            return "preventAction" === uZ ? hZ.k.Prevent : "preventPlacement" === uZ ? hZ.k.PreventPlacement : hZ.k.Allow
          }
          case hZ.ac.Click: {
            const ZZ = yZ,
              gZ = 0 !== (ZZ & hZ.R.Alt),
              IZ = 0 !== (ZZ & hZ.R.HasPos),
              CZ = IZ ? rZ.nameOfId(sZ) : "Air",
              [KZ, vZ, uZ] = IZ ? [fZ, QZ, aZ] : [null, null, null],
              qZ = py(GZ),
              zZ = 0 !== (ZZ & hZ.R.Up),
              oZ = py(pZ);
            if (0 === (ZZ & hZ.R.AttackOnly) && this.first((ZZ => {
                var fZ, QZ;
                return zZ ? null === (fZ = ZZ.onPlayerClickUp) || void 0 === fZ ? void 0 : fZ.call(ZZ, NZ, gZ, KZ, vZ, uZ, CZ, qZ) : null === (QZ = ZZ.onPlayerClick) || void 0 === QZ ? void 0 : QZ.call(ZZ, NZ, gZ, KZ, vZ, uZ, CZ, qZ)
              })), !zZ && !gZ && null !== oZ) {
              const ZZ = this.clientApi.getPositionView(oZ),
                fZ = ZZ ? [ZZ[0], ZZ[1], ZZ[2]] : [0, 0, 0];
              this.first((ZZ => {
                var QZ;
                return null === (QZ = ZZ.onPlayerAttackEntity) || void 0 === QZ ? void 0 : QZ.call(ZZ, NZ, oZ, fZ)
              }))
            }
            return 0
          }
          case hZ.ac.ChangeBlock: {
            const ZZ = rZ.nameOfId(sZ),
              pZ = rZ.nameOfId(GZ);
            return this.first((sZ => {
              var GZ;
              return null === (GZ = sZ.onPlayerChangeBlock) || void 0 === GZ ? void 0 : GZ.call(sZ, NZ, fZ, QZ, aZ, ZZ, pZ)
            })), 0
          }
          case hZ.ac.DropItem: {
            const ZZ = rZ.nameOfId(fZ);
            return this.first((fZ => {
              var sZ;
              return null === (sZ = fZ.onPlayerDropItem) || void 0 === sZ ? void 0 : sZ.call(fZ, NZ, ZZ, QZ, aZ)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ZZ}`)), 0
        }
      }
      changeBlockFail(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        const yZ = sZ === hZ.Qc ? null : Zy.decode(this.api.eventBytes(GZ, Math.min(sZ, pZ)));
        this.failures.push({
          Ga: [ZZ, fZ, QZ],
          pa: aZ,
          ya: yZ
        })
      }
      changeBlockFailEnd() {
        const ZZ = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (fZ => {
          var QZ;
          null === (QZ = fZ.onChangeBlockFail) || void 0 === QZ || QZ.call(fZ, ZZ)
        })), this.jI("blockChangeRefused", null), this.jI("EditBoard", {
          pos: null
        }), this.jI("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ZZ, fZ, QZ, aZ, sZ, GZ) {
        ZZ === hZ.rc.ChestOpened ? this.items.chestOpened(QZ, aZ, sZ) : ZZ !== hZ.rc.Synced && ZZ !== hZ.rc.ChestClosed && ZZ !== hZ.rc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ZZ, fZ, QZ, aZ) {
            switch (ZZ) {
              case hZ.rc.Synced:
                rZ.l.jI("syncedInvenFromServer");
                break;
              case hZ.rc.ChestOpened:
              case hZ.rc.ChestClosed:
                rZ.l.jI("chestToggleFromServer", ZZ === hZ.rc.ChestOpened, !0);
                break;
              case hZ.rc.ChestRefreshed:
                rZ.l.jI("chestRefreshedFromServer");
                break;
              case hZ.rc.EnchantingTable:
                rZ.l.jI("enchantingTable", {
                  ZI: aZ,
                  position: QZ
                });
                break;
              case hZ.rc.HotbarRequest:
                rZ.l.jI("setSelectedInventorySlotI", fZ, !0);
                break;
              case hZ.rc.Scrolled:
                rZ.l.jI("ScrollInventorySlot", fZ);
                break;
              case hZ.rc.NumberKey:
                rZ.l.jI("numkeyPressed", fZ + 1);
                break;
              case hZ.rc.DropRequested:
                rZ.l.jI("DropInvenItem", 0 !== fZ);
                break;
              default:
                throw new zZ.e(`InventoryEvent of no kind: what ${ZZ}`)
            }
          }(ZZ, fZ, [QZ, aZ, sZ], GZ)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ZZ, fZ, QZ, aZ) {
        this.jI("shotPlayer", {
          playerId: String(ZZ),
          damage: fZ,
          wasCrit: 0 !== aZ,
          distance: QZ
        })
      }
      localHurt(ZZ, fZ, QZ) {
        if (0 === (QZ & qZ.gc.Watched)) this.jI("closeShopOnDamaged", null);
        else if (!(0, PZ.m)()) return;
        this.guard((() => {
          rZ.l.jI("damagedByOtherPlayer", {
            yQ: null,
            direction: Number.isNaN(fZ) ? null : fZ,
            TG: ZZ
          })
        }))
      }
      attackHit(ZZ, fZ, QZ, aZ, sZ) {
        this.guard((() => {
          rZ.l.jI("yourAttackHit", {
            qa: aZ,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ZZ, fZ, QZ]),
            hitSelf: sZ
          })
        }))
      }
      physicsType(ZZ) {
        this.localPhysicsType = ZZ, this.jI("PlayerPhysicsTypeUpdate", ZZ)
      }
      vehicleEffect(ZZ, fZ, QZ, aZ, sZ) {
        this.guard((() => {
          ZZ === qZ.Xd.UPDATE ? (0, UZ.g)(fZ, {
            icon: QZ,
            level: aZ,
            displayName: null,
            durationMs: sZ
          }) : HZ.d.remove(fZ)
        }))
      }
      zoomChanged(ZZ) {
        this.zoom = ZZ, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.jI("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.jI("showBottomMessage", Bp)
      }
      showZoom() {
        const ZZ = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ZZ && this.zoomHeld || (this.zoomUnshown = !1, this.jI("cameraZoomSet", this.zoom)), this.zoomHeld = ZZ
      }
      gunHit(ZZ) {
        this.guard((() => {
          const {
            yQ: fZ,
            rQ: QZ
          } = (0, Up.b)(kp.r, ZZ);
          rZ.l.jI("damagedByOtherPlayer", {
            yQ: fZ,
            direction: QZ
          })
        }))
      }
      uiEvent(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
        this.guard((() => {
          vp(ZZ, fZ, [QZ, aZ, sZ], GZ, this.items, this.options.tables, (() => Zy.decode(this.api.eventBytes(pZ, yZ))))
        }))
      }
      writeAltVeto(ZZ) {
        const fZ = this.cmd;
        if (!fZ) return;
        let QZ;
        try {
          QZ = function(ZZ, fZ) {
            const QZ = new Set;
            let aZ = !1;
            for (const sZ of ZZ)
              if (sZ.onPlayerAttemptAltAction) {
                if (aZ = !0, !sZ.altVetoBlocks) return {
                  mode: hZ.ge.All,
                  roots: []
                };
                for (const ZZ of sZ.altVetoBlocks) QZ.add(fZ.getMetaInfo(ZZ).rootId)
              } return aZ ? QZ.size > hZ.Fc ? {
              mode: hZ.ge.All,
              roots: []
            } : {
              mode: hZ.ge.Filter,
              roots: [...QZ]
            } : {
              mode: hZ.ge.Off,
              roots: []
            }
          }(ZZ, this.options.tables)
        } catch (sZ) {
          this.onError(sZ), QZ = {
            mode: hZ.ge.All,
            roots: []
          }
        }
        if (QZ.mode === hZ.ge.Off && !this.vetoSet) return;
        const aZ = new Uint8Array(new Uint32Array(QZ.roots).buffer);
        (0, hZ.Sf)(fZ, 0, QZ.mode, QZ.roots.length, aZ) ? this.vetoSet = QZ.mode !== hZ.ge.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ZZ) {
        const fZ = this.cmd;
        if (!fZ) return;
        const QZ = function(ZZ) {
          let fZ = 0;
          for (const QZ of ZZ) QZ.onPlayerAltAction && (fZ |= 1 << hZ.ac.AltAction), (QZ.onPlayerClick || QZ.onPlayerClickUp || QZ.onPlayerAttackEntity) && (fZ |= 1 << hZ.ac.Click), QZ.onPlayerChangeBlock && (fZ |= 1 << hZ.ac.ChangeBlock), QZ.onPlayerDropItem && (fZ |= 1 << hZ.ac.DropItem);
          return fZ
        }(ZZ);
        (0 !== QZ || this.hooksSet) && ((0, hZ.dg)(fZ, 0, QZ) ? this.hooksSet = 0 !== QZ : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ZZ = this.cmd;
        ZZ && !this.stopped() && this.customButtons.write(ZZ)
      }
      writePromptWatch() {
        const ZZ = this.cmd,
          fZ = this.promptWatch;
        fZ !== this.promptWatchSent && ZZ && !this.stopped() && (0, hZ.Cg)(ZZ, 0, sy[fZ]) && (this.promptWatchSent = fZ)
      }
      writePublicLobby(ZZ) {
        const fZ = this.cmd;
        fZ && ZZ !== this.writtenPublicLobby && ((0, hZ.rg)(fZ, 0, ZZ ? 1 : 0) ? this.writtenPublicLobby = ZZ : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ZZ) {
        const fZ = this.cmd;
        fZ && ((0, hZ.ig)(fZ, 0, null === ZZ ? 0 : 1, null === ZZ ? Qy : fy.encode(ZZ)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ZZ) {
        const fZ = this.generation;
        for (const aZ of this.owners) {
          if (fZ !== this.generation) break;
          try {
            const fZ = ZZ(aZ);
            if (void 0 !== fZ) return fZ
          } catch (QZ) {
            this.report(QZ)
          }
        }
      }
      jI(ZZ, fZ) {
        this.guard((() => {
          rZ.l.jI(ZZ, fZ)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ZZ) {
          this.report(ZZ)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ZZ) {
          this.report(ZZ)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = XZ.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ZZ = this.owners;
        let fZ;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (aZ) {
          fZ = aZ
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (aZ) {
          fZ ??= aZ
        }
        this.round(ZZ, ry, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (aZ) {
          fZ ??= aZ
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (aZ) {
          fZ ??= aZ
        }
        const QZ = this.options.onSessionEnd;
        if (QZ) try {
          QZ()
        } catch (aZ) {
          this.onError(aZ)
        }
        void 0 !== fZ && this.report(fZ)
      }
      round(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const aZ = this.generation;
        for (const GZ of ZZ) {
          if (aZ !== this.generation) break;
          try {
            fZ(GZ)
          } catch (sZ) {
            QZ ? this.onError(sZ) : this.report(sZ)
          }
        }
      }
      guard(ZZ) {
        try {
          ZZ()
        } catch (fZ) {
          this.report(fZ)
        }
      }
    }

    function py(ZZ) {
      return ZZ === hZ.Tc ? null : String(ZZ)
    }

    function yy(ZZ) {
      ZZ.oC(qZ.Td)
    }

    function ry(ZZ) {
      var fZ;
      null === (fZ = ZZ.onClose) || void 0 === fZ || fZ.call(ZZ)
    }

    function Ny(ZZ, fZ) {
      ZZ.watch((() => {
        const QZ = function(ZZ) {
          const fZ = [],
            QZ = Math.min(cp, ZZ.length);
          for (let sZ = 0; sZ < QZ; sZ++) {
            var aZ;
            const QZ = null === (aZ = ZZ.slot(sZ)) || void 0 === aZ ? void 0 : aZ.typeObj,
              GZ = QZ ? (0, np.gunTypeOf)(QZ.id) : void 0;
            void 0 !== GZ && fZ.push(vs[GZ])
          }
          return fZ
        }(ZZ);
        QZ.length > 0 && (fZ.preload(QZ.flatMap((ZZ => Vs(ZZ)))), fZ.preload(Vs(us)))
      }))
    }
    const gy = "lavaEnter",
      Iy = "lavaExit",
      Cy = "lavaPop",
      Ky = [gy, Iy, Cy];
    const vy = [...Ky, ...Ms];
    var uy = QZ(39554),
      qy = QZ(39533),
      zy = QZ(13968),
      hy = QZ(39564);

    function oy(ZZ) {
      const fZ = (0, qy.countDecodesAs)(new Qs.Howl({
          src: [...(0, zy.q)(ZZ).src],
          pool: 15,
          preload: !1
        }), "sound"),
        QZ = fZ.load.bind(fZ);
      return fZ.load = () => (fZ._preload = !0, (0, hy.c)(ZZ), QZ()), fZ
    }

    function ny(ZZ, fZ, QZ) {
      const aZ = ZZ.listener;
      if (aZ.positionX) Jy(aZ.positionX, fZ, QZ, 0), Jy(aZ.positionY, fZ, QZ, 1), Jy(aZ.positionZ, fZ, QZ, 2), Jy(aZ.forwardX, fZ, QZ, 3), Jy(aZ.forwardY, fZ, QZ, 4), Jy(aZ.forwardZ, fZ, QZ, 5), Jy(aZ.upX, fZ, QZ, 6), Jy(aZ.upY, fZ, QZ, 7), Jy(aZ.upZ, fZ, QZ, 8);
      else {
        let ZZ = !1;
        for (let aZ = 0; aZ < 9; aZ++) ZZ ||= fZ[aZ] !== QZ[aZ];
        ZZ && (aZ.setPosition(fZ[0], fZ[1], fZ[2]), aZ.setOrientation(fZ[3], fZ[4], fZ[5], fZ[6], fZ[7], fZ[8]), QZ.set(fZ))
      }
    }

    function Jy(ZZ, fZ, QZ, aZ) {
      fZ[aZ] !== QZ[aZ] && (ZZ.value = fZ[aZ], QZ[aZ] = fZ[aZ])
    }
    class cy {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ZZ) {
        this.pose.set(ZZ);
        const fZ = Qs.Howler.ctx;
        return !!fZ && (fZ !== this.watchedCtx && (this.watchedCtx = fZ, this.written.fill(Number.NaN), fZ.addEventListener("statechange", (() => {
          "running" === fZ.state && ny(fZ, this.pose, this.written)
        }))), "running" === fZ.state && ny(fZ, ZZ, this.written), !0)
      }
      muffle(ZZ) {
        (0, Ns.k)(ZZ)
      }
      muffleSound(ZZ, fZ, QZ) {
        ! function(ZZ, fZ, QZ) {
          var aZ;
          const sZ = ZZ,
            GZ = sZ._webAudio ? null === (aZ = sZ._soundById(fZ)) || void 0 === aZ ? void 0 : aZ._node : void 0,
            {
              ctx: pZ,
              masterGain: yZ
            } = Qs.howlerOutput;
          if (!GZ || !pZ || !yZ) return;
          const rZ = ps.get(GZ);
          if ((null === rZ || void 0 === rZ ? void 0 : rZ.id) === fZ && rZ.muffle === QZ) return;
          if (rZ && ys(GZ, rZ), null === QZ) return;
          const NZ = rs(pZ, yZ, QZ);
          GZ.disconnect(yZ), GZ.connect(NZ);
          const gZ = () => {
            const ZZ = ps.get(GZ);
            (null === ZZ || void 0 === ZZ ? void 0 : ZZ.id) === fZ && ys(GZ, ZZ)
          };
          ps.set(GZ, {
            howl: sZ,
            id: fZ,
            muffle: QZ,
            restore: gZ,
            input: NZ,
            masterGain: yZ
          }), sZ.once("stop", gZ, fZ), sZ.loop(fZ) || sZ.once("end", gZ, fZ)
        }(ZZ, fZ, QZ)
      }
    }
    var by = QZ(42858);
    class Ay {
      constructor(ZZ) {
        this.screen = ZZ, this.hidesHud = !1
      }
      show(ZZ, fZ) {
        this.screen.setFade(ZZ.colour, ZZ.alpha), this.screen.setLetterbox(!0 === fZ.letterbox, ZZ.alpha < 1), this.setHudHidden(!0 === fZ.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ZZ) {
        this.hidesHud !== ZZ && (this.hidesHud = ZZ, Oa.e.set({
          isUiHiddenByCamera: ZZ
        }))
      }
    }
    let Wy = null,
      Sy = null;

    function Ly() {
      return null === Wy && (Wy = document.createElement("div"), Wy.className = "WasmCameraLayer", Wy.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Wy)), Wy
    }

    function ey() {
      return Sy ??= new Ay(new by.f(Ly)), Sy
    }

    function My() {
      var ZZ;
      null === (ZZ = Sy) || void 0 === ZZ || ZZ.clear(), Xy(null)
    }

    function Xy(ZZ) {
      Oa.e.get("scriptedCameraFacing") !== ZZ && Oa.e.set({
        scriptedCameraFacing: ZZ
      })
    }
    var dy = QZ(10380),
      Ey = QZ(10310),
      ty = QZ(44527),
      iy = QZ(44896),
      Hy = QZ(6709);
    const Py = Object.entries(hZ.Zb).reduce(((ZZ, fZ) => {
      let [QZ, aZ] = fZ;
      return ZZ[aZ] = QZ, ZZ
    }), []);

    function Uy(ZZ, fZ) {
      var QZ;
      return 0 !== ((null !== (QZ = ZZ.itemFlags[fZ]) && void 0 !== QZ ? QZ : 0) & hZ.uc.Stackable)
    }
    const ky = /^(0|[1-9][0-9]*)$/,
      Vy = {
        displayName: (ZZ, fZ) => (0, np.displayNameOf)(fZ),
        description: (ZZ, fZ) => (0, np.descriptionOf)(fZ),
        type: (ZZ, fZ) => (0, np.itemTypeOf)(fZ),
        clipSize: (ZZ, fZ) => (0, np.clipSizeOf)(fZ),
        armourReduction: (ZZ, fZ) => (0, np.armourReductionOf)(fZ),
        dashImpulse: (ZZ, fZ) => (0, np.dashImpulseOf)(fZ),
        scopeType: (ZZ, fZ) => (0, np.scopeTypeOf)(fZ),
        stackable: Uy,
        harvestType: (ZZ, fZ) => Py[ZZ.blockHarvestTypes[fZ]],
        harvestLevel: (ZZ, fZ) => {
          const QZ = ZZ.blockHarvestLevels[fZ];
          return QZ === hZ.zc ? void 0 : QZ
        },
        harvests: (ZZ, fZ) => {
          var QZ;
          const aZ = null !== (QZ = ZZ.itemHarvests[fZ]) && void 0 !== QZ ? QZ : 0;
          return 0 !== aZ ? Py[aZ] : void 0 === (0, np.harvestsNullLevelOf)(fZ) ? void 0 : null
        },
        level: (ZZ, fZ) => {
          var QZ, aZ;
          const sZ = null !== (QZ = ZZ.itemLevels[fZ]) && void 0 !== QZ ? QZ : hZ.zc;
          return sZ !== hZ.zc ? sZ : null !== (aZ = (0, np.harvestsNullLevelOf)(fZ)) && void 0 !== aZ ? aZ : void 0
        }
      };

    function Dy(ZZ, fZ, QZ) {
      return Oy(new Uint8Array(Math.floor(ZZ.length / fZ)), ZZ, fZ, QZ)
    }

    function Yy(ZZ, fZ, QZ) {
      return Oy(new Uint16Array(Math.floor(ZZ.length / fZ)), ZZ, fZ, QZ)
    }

    function Oy(ZZ, fZ, QZ, aZ) {
      const sZ = new DataView(fZ.buffer, fZ.byteOffset, fZ.byteLength);
      for (let GZ = 0; GZ < ZZ.length; GZ++) ZZ[GZ] = aZ(sZ, GZ * QZ);
      return ZZ
    }
    class Fy {
      constructor(ZZ, fZ) {
        this.options = fZ, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ZZ => {
          const fZ = this.idOf(ZZ);
          if (void 0 === fZ) throw new Error(`No item is named ${ZZ}, an item's root`);
          return fZ
        };
        const QZ = fZ => {
            const QZ = fZ();
            return new Uint8Array(ZZ.memory().buffer, ZZ.scratch(), QZ).slice()
          },
          aZ = (new TextDecoder).decode(QZ((() => ZZ.queries.itemNames()))).split("\n"),
          sZ = QZ((() => ZZ.queries.blockProps())),
          GZ = QZ((() => ZZ.queries.itemProps()));
        this.props = {
          blockFlags: Dy(sZ, hZ.B.BYTES, hZ.B.flags),
          blockHarvestTypes: Dy(sZ, hZ.B.BYTES, hZ.B.harvestType),
          blockHarvestLevels: Dy(sZ, hZ.B.BYTES, hZ.B.harvestLevel),
          blockAttachedTops: Yy(sZ, hZ.B.BYTES, hZ.B.attachedTop),
          itemFlags: Dy(GZ, hZ.xc.BYTES, hZ.xc.flags),
          itemHarvests: Dy(GZ, hZ.xc.BYTES, hZ.xc.harvests),
          itemLevels: Dy(GZ, hZ.xc.BYTES, hZ.xc.level)
        }, (0, Hy.k)(Object.freeze(aZ)), (0, iy.e)()
      }
      idOf(ZZ) {
        if ("number" === typeof ZZ) return void 0 === (0, Hy.g)(ZZ) ? void 0 : ZZ;
        const fZ = (0, Hy.d)(ZZ);
        return void 0 === fZ && ky.test(ZZ) ? void 0 === (0, Hy.g)(+ZZ) ? void 0 : +ZZ : fZ
      }
      getMetaInfo(ZZ) {
        if (!ZZ || ZZ === dy.d) return dy.g;
        const fZ = this.idOf(ZZ);
        if (void 0 === fZ) throw new Error(`Item ${ZZ} not found in registry`);
        return this.metaOf(fZ)
      }
      blockRootId(ZZ) {
        return 0 !== ZZ && void 0 !== (0, Hy.g)(ZZ) ? this.metaOf(ZZ).rootId : ZZ
      }
      metaOf(ZZ) {
        return this.metas[ZZ] ??= (0, Ey.k)((0, Hy.g)(ZZ), ZZ, this.rootIdOf, (0, np.rootMetaDescOf)(ZZ))
      }
      getItemId(ZZ) {
        if (!ZZ || ZZ === dy.d) return 0;
        const fZ = this.idOf(ZZ);
        if (void 0 === fZ) throw new Error(`Invalid block name. You sent ${ZZ}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return fZ
      }
      getItemName(ZZ) {
        if (!ZZ || ZZ === dy.d) return dy.d;
        const fZ = this.idOf(ZZ);
        if (void 0 === fZ) throw new Error(`Item ${ZZ} not found in registry`);
        return (0, Hy.g)(fZ)
      }
      blockNameToBlockId(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ZZ === dy.d) return 0;
        let QZ = this.idOf(ZZ);
        if (void 0 === QZ || !this.isBlockId(QZ)) {
          const fZ = ZZ.indexOf("|"),
            aZ = fZ > 0 ? (0, Hy.d)(ZZ.slice(0, fZ)) : void 0;
          QZ = void 0 !== aZ && this.isBlockId(aZ) && (0, np.rootMetaDescOf)(aZ) === ZZ ? aZ : void 0
        }
        if (void 0 !== QZ) return QZ;
        if (!fZ) throw new Error(`Invalid block name. You sent ${ZZ}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ZZ) {
        return ZZ > 0 && ZZ < this.props.blockFlags.length
      }
      nameOfId(ZZ) {
        return 0 !== ZZ && (0, Hy.g)(ZZ) || dy.d
      }
      itemType(ZZ) {
        const fZ = ZZ ? this.idOf(ZZ) : void 0;
        if (!fZ) return null;
        let QZ = this.types.get(fZ);
        return void 0 === QZ && (QZ = Object.freeze({
          id: fZ,
          name: (0, Hy.g)(fZ),
          meta: this.getMetaInfo(fZ),
          stackable: Uy(this.props, fZ),
          type: (0, np.itemTypeNameOf)(fZ),
          clipSize: (0, np.clipSizeOf)(fZ),
          scopeType: (0, np.scopeTypeOf)(fZ),
          showsAimingUi: (0, np.showsAimingUi)(fZ)
        }), this.types.set(fZ, QZ)), QZ
      }
      getItemStat(ZZ, fZ) {
        if (ty.b.has(fZ)) {
          const QZ = "minChargeStateToUse" === fZ ? this.getMetaInfo(ZZ).rootName : this.getItemName(ZZ),
            aZ = this.options.get((0, ty.c)(QZ, fZ));
          if (null !== aZ && void 0 !== aZ) return aZ
        }
        return this.defaultStat(ZZ, fZ, this.statOf(fZ))
      }
      getDisplayName(ZZ) {
        return this.getItemStat(ZZ, "displayName")
      }
      getDefaultItemStat(ZZ, fZ) {
        return this.defaultStat(ZZ, fZ, this.statOf(fZ))
      }
      statOf(ZZ) {
        const fZ = Vy[ZZ];
        return void 0 === fZ && function(ZZ, fZ) {
          throw new Error(`ClientApi.${ZZ} is not available yet in the wasm client (${fZ})`)
        }(`getItemStat("${ZZ}")`, `a table of the stat: the wasm client answers ${Object.keys(Vy).join(", ")}`), fZ
      }
      defaultStat(ZZ, fZ, QZ) {
        const aZ = this.idOf(ZZ),
          sZ = void 0 === aZ ? void 0 : QZ(this.props, aZ);
        return null !== sZ && void 0 !== sZ || "displayName" !== fZ ? sZ : this.getItemName(ZZ)
      }
      getClientOption(ZZ) {
        return this.options.get(ZZ)
      }
      getGunStats(ZZ) {
        return this.getClientOption(`${ZZ}GunStats`)
      }
      watchClientOption(ZZ, fZ) {
        return this.options.subscribe(ZZ, fZ)
      }
      isSolidBlockId(ZZ) {
        var fZ;
        return 0 !== ((null !== (fZ = this.props.blockFlags[ZZ]) && void 0 !== fZ ? fZ : 0) & hZ.y.Solid)
      }
      isStackableId(ZZ) {
        return Uy(this.props, ZZ)
      }
      isFluidBlockId(ZZ) {
        var fZ;
        return 0 !== ((null !== (fZ = this.props.blockFlags[ZZ]) && void 0 !== fZ ? fZ : 0) & hZ.y.Fluid)
      }
      canPlaceOverBlockId(ZZ) {
        var fZ;
        return 0 !== ((null !== (fZ = this.props.blockFlags[ZZ]) && void 0 !== fZ ? fZ : 0) & hZ.y.PlaceOver)
      }
      attachedTopOf(ZZ) {
        var fZ;
        return null !== (fZ = this.props.blockAttachedTops[ZZ]) && void 0 !== fZ ? fZ : 0
      }
      isDroplessBlockId(ZZ) {
        return (0, np.dropsNothing)(ZZ)
      }
    }

    function Ty(ZZ, fZ) {
      const QZ = new Map;
      return (aZ, sZ) => {
        const GZ = fZ.idOf(aZ),
          pZ = void 0 === GZ ? null : (aZ => {
            let sZ = QZ.get(aZ);
            if (void 0 === sZ) {
              const GZ = ZZ.queries.salvageRecipe(aZ),
                pZ = new DataView(ZZ.memory().buffer, ZZ.scratch(), GZ),
                yZ = [];
              for (let ZZ = 0; ZZ + hZ.Sd.BYTES <= GZ; ZZ += hZ.Sd.BYTES) yZ.push(Object.freeze({
                item: fZ.nameOfId(hZ.Sd.item(pZ, ZZ)),
                amt: hZ.Sd.amount(pZ, ZZ)
              }));
              sZ = 0 === yZ.length ? null : Object.freeze(yZ), QZ.set(aZ, sZ)
            }
            return sZ
          })(GZ);
        if (null === pZ || void 0 === sZ) return pZ;
        const yZ = sZ <= 0 ? 1 : sZ;
        return pZ.map((ZZ => {
          let {
            item: fZ,
            amt: QZ
          } = ZZ;
          return {
            item: fZ,
            amt: QZ * yZ
          }
        }))
      }
    }
    var Ry = QZ(42398),
      my = QZ(1614),
      ly = QZ(39784),
      xy = QZ(10671),
      wy = QZ(10648),
      jy = QZ(42760),
      By = QZ(1224),
      Zr = QZ(6401),
      fr = QZ(43382),
      Qr = QZ(54685);
    const ar = -1,
      sr = new Uint8Array(0),
      Gr = new TextEncoder;

    function pr(ZZ) {
      if (null === ZZ) return null;
      const fZ = Gr.encode(ZZ);
      return fZ.byteLength < qZ.ed ? fZ : fZ.subarray(0, qZ.ed - 1)
    }
    class yr {
      constructor(ZZ) {
        this.deps = ZZ, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = ar, this.keyframesSettled = !1, this.reloadFrom = ar
      }
      reloadKeyframes() {
        var ZZ, fZ;
        this.keyframesVersion = ar, this.reloadFrom = null !== (ZZ = null === (fZ = this.view()) || void 0 === fZ ? void 0 : fZ.version) && void 0 !== ZZ ? ZZ : ar
      }
      setPlayback(ZZ) {
        const fZ = 1 === this.deps.core.e_(ZZ);
        return fZ && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = ar, this.reloadFrom = ar), fZ
      }
      async open(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const aZ = await this.deps.replay.open(ZZ, fZ, QZ);
        return "opening" === aZ && (this.reloadKeyframes(), this.deps.recorder.prefetch()), aZ
      }
      follow(ZZ) {
        this.deps.replay.follow(ZZ)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ZZ)), fZ)
      }
      setSpeed(ZZ) {
        this.deps.replay.setSpeed(ZZ)
      }
      setCameraMode(ZZ) {
        this.deps.replay.setCameraMode(Qr.d.indexOf(ZZ))
      }
      view() {
        var ZZ;
        const fZ = hZ.t.replayViewPtr(this.deps.apiView(), 0);
        if (0 === fZ) return this.lastView = null, null;
        const QZ = new DataView(this.deps.buffer(), fZ, hZ.Kd.BYTES),
          aZ = hZ.Kd.version(QZ, 0),
          sZ = this.lastView;
        if (null !== sZ && sZ.version === aZ) return sZ;
        const GZ = hZ.Kd.markIn(QZ, 0),
          pZ = {
            version: aZ,
            state: hZ.Kd.state(QZ, 0),
            cameraMode: null !== (ZZ = Qr.d[hZ.Kd.cameraMode(QZ, 0)]) && void 0 !== ZZ ? ZZ : "recording",
            oC: hZ.Kd.oC(QZ, 0),
            totalTicks: hZ.Kd.totalTicks(QZ, 0),
            speed: hZ.Kd.speed(QZ, 0),
            mark: GZ === hZ.Gd ? null : {
              inTick: GZ,
              outTick: hZ.Kd.markOut(QZ, 0)
            },
            editVersion: hZ.Kd.editVersion(QZ, 0)
          };
        return this.lastView = pZ, pZ
      }
      keyframes() {
        const ZZ = this.view();
        if (null === ZZ) return [];
        ZZ.version !== this.reloadFrom && (this.reloadFrom = ar);
        const fZ = this.reloadFrom === ar && ZZ.state !== qZ.Hd.Cropping && ZZ.state !== qZ.Hd.None,
          QZ = fZ ? ZZ.editVersion : ZZ.version;
        if (QZ === this.keyframesVersion && fZ === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: aZ
        } = this.deps, sZ = aZ.W4(), GZ = aZ.rv(), pZ = [];
        if (0 !== GZ && sZ > 0) {
          const ZZ = new DataView(this.deps.buffer(), GZ, sZ * qZ.Yc);
          for (let fZ = 0; fZ < sZ; fZ++) {
            const QZ = fZ * qZ.Yc,
              aZ = fZ => ZZ.getFloat64(QZ + fZ, !0);
            pZ.push({
              oC: ZZ.getUint32(QZ + qZ.dd, !0),
              position: [aZ(qZ.cd), aZ(qZ.cd + 8), aZ(qZ.cd + 16)],
              direction: [aZ(qZ.$c), aZ(qZ.$c + 8), aZ(qZ.$c + 16)],
              easing: [aZ(qZ.bd), aZ(qZ.bd + 8), aZ(qZ.bd + 16), aZ(qZ.bd + 24)]
            })
          }
        }
        return this.keyframesVersion = QZ, this.keyframesSettled = fZ, this.lastKeyframes = pZ, pZ
      }
      addKeyframe() {
        const ZZ = this.deps.apiView(),
          fZ = [hZ.t.eye(ZZ, 0, 0), hZ.t.eye(ZZ, 0, 1), hZ.t.eye(ZZ, 0, 2)];
        return this.deps.replay.addKeyframe(fZ, function(ZZ, fZ) {
          const QZ = Math.cos(fZ);
          return [QZ * Math.sin(ZZ), -Math.sin(fZ), QZ * Math.cos(ZZ)]
        }(hZ.t.heading(ZZ, 0), hZ.t.pitch(ZZ, 0)))
      }
      setKeyframe(ZZ) {
        return this.deps.replay.setKeyframe(ZZ.oC, Float64Array.from([...ZZ.position, ...ZZ.direction, ...ZZ.easing]))
      }
      moveKeyframe(ZZ, fZ) {
        return this.deps.replay.moveKeyframe(ZZ, fZ)
      }
      deleteKeyframes(ZZ, fZ) {
        return this.deps.replay.deleteKeyframes(ZZ, fZ)
      }
      setMark(ZZ) {
        var fZ, QZ;
        return this.deps.replay.setMark(null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.inTick) && void 0 !== fZ ? fZ : -1, null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.outTick) && void 0 !== QZ ? QZ : -1)
      }
      crop(ZZ, fZ) {
        const QZ = this.deps.replay.crop(ZZ, fZ);
        return QZ && this.reloadKeyframes(), QZ
      }
      save(ZZ) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ZZ)
      }
      recorderControl(ZZ) {
        this.deps.recorder.control(ZZ)
      }
      recorderPrefs(ZZ, fZ) {
        this.deps.recorder.prefs(ZZ, fZ)
      }
      recorderOption(ZZ, fZ) {
        const QZ = this.deps.cmd();
        return null !== QZ && (0, hZ.Gf)(QZ, 0, ZZ, null === fZ ? sr : Gr.encode(fZ))
      }
      recordFlyingText(ZZ, fZ, QZ, aZ) {
        const sZ = this.deps.cmd(),
          GZ = Math.max(0, Math.min(4294967295, Math.round(aZ)));
        return null !== sZ && (0, hZ.Af)(sZ, 0, fZ, QZ, GZ, Gr.encode(ZZ))
      }
      recordPlayerKilled(ZZ, fZ, QZ, aZ) {
        const sZ = this.deps.cmd();
        return null !== sZ && (0, hZ.Hf)(sZ, 0, ZZ, fZ, Math.max(0, QZ), Gr.encode(aZ))
      }
      recordKillfeed(ZZ, fZ, QZ) {
        var aZ, sZ;
        const GZ = this.deps.cmd(),
          pZ = function(ZZ) {
            const fZ = ZZ.reduce(((ZZ, fZ) => {
                var QZ;
                return ZZ + Np.Sb + (null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.byteLength) && void 0 !== QZ ? QZ : 0)
              }), 0),
              QZ = new Uint8Array(fZ),
              aZ = new DataView(QZ.buffer);
            let sZ = 0;
            for (const pZ of ZZ) {
              var GZ;
              aZ.setUint16(sZ, null !== (GZ = null === pZ || void 0 === pZ ? void 0 : pZ.byteLength) && void 0 !== GZ ? GZ : qZ.ed, !0), sZ += Np.Sb, null !== pZ && (QZ.set(pZ, sZ), sZ += pZ.byteLength)
            }
            return QZ
          }([pr(ZZ.name), pr(ZZ.colour), pr(fZ.name), pr(fZ.colour), pr(QZ)]);
        return null !== GZ && (0, hZ.Df)(GZ, 0, null !== (aZ = ZZ.id) && void 0 !== aZ ? aZ : hZ.Uc, null !== (sZ = fZ.id) && void 0 !== sZ ? sZ : hZ.Uc, pZ)
      }
      recorderSession(ZZ, fZ) {
        this.deps.recorder.session({
          session: fZ,
          lobbyType: ZZ.lobbyType,
          game: ZZ.gameNameWithVariation,
          lobby: ZZ.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.f4()
      }
      filePartDone(ZZ, fZ) {
        this.deps.recorder.filePartDone(ZZ, fZ)
      }
      fileDone(ZZ) {
        this.deps.recorder.fileDone(ZZ)
      }
    }
    const rr = -2147483648;
    class Nr {
      constructor(ZZ) {
        var fZ;
        this.deps = ZZ, this.state = op.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (fZ = ZZ.now) && void 0 !== fZ ? fZ : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ZZ, fZ, QZ;
        return null === (ZZ = null === (fZ = (QZ = this.deps).live) || void 0 === fZ ? void 0 : fZ.call(QZ)) || void 0 === ZZ || ZZ
      }
      activated(ZZ) {
        var fZ, QZ;
        this.live && (this.viewerShown(!0 === (null === (fZ = (QZ = this.deps).viewerOpen) || void 0 === fZ ? void 0 : fZ.call(QZ))), this.deps.client.recorderSession(ZZ, (0, Qr.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ZZ, fZ;
        this.live && (this.state.recording || !0 !== (null === (ZZ = (fZ = this.deps).viewerOpen) || void 0 === ZZ ? void 0 : ZZ.call(fZ))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(qZ.pd.ToggleRecording)) : this.deps.notify(wy.e.appCantSave) : this.deps.notify(wy.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(qZ.pd.SaveClip) : this.deps.notify(wy.e.appCantSave) : this.deps.notify(wy.e.clippingNotOn)
      }
      viewerShown(ZZ) {
        this.live && this.deps.client.recorderControl(ZZ ? qZ.pd.ViewerOpened : qZ.pd.ViewerClosed)
      }
      setPrefs(ZZ, fZ) {
        if (this.live) {
          const QZ = ZZ && this.deps.canDownload();
          QZ && this.releaseOptions(), this.deps.client.recorderPrefs(QZ, fZ)
        }
      }
      setAllOptions(ZZ) {
        var fZ;
        this.live && (null === (fZ = this.heldOptions) || void 0 === fZ || fZ.clear(), ZZ.forEach(((ZZ, fZ) => {
          this.sendOption(fZ, ZZ)
        })))
      }
      setOption(ZZ, fZ) {
        this.live && (this.heldOptions ? this.heldOptions.set(ZZ, fZ) : this.sendOption(ZZ, fZ))
      }
      releaseOptions() {
        const ZZ = this.heldOptions;
        if (ZZ) {
          this.heldOptions = null;
          for (const [fZ, QZ] of ZZ) this.sendOption(fZ, QZ)
        }
      }
      sendOption(ZZ, fZ) {
        var QZ;
        this.deps.client.recorderOption(ZZ, void 0 === fZ || null === fZ ? null : null !== (QZ = JSON.stringify(fZ)) && void 0 !== QZ ? QZ : null)
      }
      recordFlyingText(ZZ, fZ, QZ, aZ) {
        this.live && this.deps.client.recordFlyingText(ZZ, fZ, QZ, aZ)
      }
      recordPlayerKilled(ZZ, fZ, QZ, aZ) {
        this.live && this.deps.client.recordPlayerKilled(ZZ, fZ, QZ, aZ)
      }
      recordKillfeed(ZZ, fZ, QZ) {
        this.live && this.deps.client.recordKillfeed(ZZ, fZ, QZ)
      }
      oC() {
        let ZZ = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ZZ = {
            ...ZZ,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const fZ = Math.floor((this.now() - this.recordingSince) / 1e3);
          fZ !== ZZ.seconds && (ZZ = {
            ...ZZ,
            seconds: fZ
          })
        }
        this.set(ZZ)
      }
      onEvent(ZZ) {
        var fZ, QZ;
        const {
          notify: aZ
        } = this.deps, sZ = wy.e;
        switch (ZZ.what) {
          case qZ.ld.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), aZ(sZ.recordingStarted);
            break;
          case qZ.ld.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && aZ(sZ.recordingStopped), this.saveState(qZ.Ad.Recording, "saving");
            break;
          case qZ.ld.RecordingDiscarded:
            this.stopRecording(), aZ(sZ.recordingDiscarded);
            break;
          case qZ.ld.RecordingTurnedOff:
            this.stopRecording(), aZ(sZ.recordingTurnedOff);
            break;
          case qZ.ld.LimitReached:
            this.deps.canDownload() && aZ(sZ.limitReached);
            break;
          case qZ.ld.ClipSaved:
            this.saveState(qZ.Ad.Clip, "saving");
            break;
          case qZ.ld.ClipEmpty:
            aZ(sZ.clipEmpty);
            break;
          case qZ.ld.ClippingNotOn:
            aZ(sZ.clippingNotOn);
            break;
          case qZ.ld.Disallowed:
            aZ(sZ.disallowed);
            break;
          case qZ.ld.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case qZ.ld.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case qZ.ld.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case qZ.ld.SaveBusy:
            null === (fZ = (QZ = this.deps).onSaveState) || void 0 === fZ || fZ.call(QZ, ZZ.kind, "busy"), aZ(sZ.saveBusy);
            break;
          case qZ.ld.CloseViewerFirst:
            aZ(sZ.closeViewerFirst)
        }
      }
      fileReady(ZZ, fZ) {
        if (!this.deps.canDownload()) return this.saveState(ZZ, "failed"), void this.deps.notify(wy.e.appCantSave);
        this.deps.download(fZ), this.saveState(ZZ, "done"), this.deps.notify(ZZ === qZ.Ad.Clip ? wy.e.clipSaved : wy.e.recordingSaved)
      }
      failed(ZZ) {
        this.saveState(ZZ, "failed"), this.deps.notify(ZZ === qZ.Ad.Clip ? wy.e.clipFailed : wy.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(op.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ZZ, fZ) {
        var QZ, aZ;
        null === (QZ = (aZ = this.deps).onSaveState) || void 0 === QZ || QZ.call(aZ, ZZ, fZ)
      }
      set(ZZ) {
        ZZ !== this.state && (this.state = ZZ, this.deps.onState(ZZ))
      }
    }
    const gr = new TextDecoder;

    function Ir(ZZ, fZ, QZ, aZ) {
      const sZ = [];
      for (let GZ = 0; GZ < aZ; GZ++) {
        if (fZ + Np.Sb > QZ) return null;
        const aZ = ZZ.getUint16(fZ, !0);
        if (fZ += Np.Sb, aZ !== qZ.ed) {
          if (fZ + aZ > QZ) return null;
          sZ.push(gr.decode(new Uint8Array(ZZ.buffer, ZZ.byteOffset + fZ, aZ))), fZ += aZ
        } else sZ.push(null)
      }
      return fZ === QZ ? sZ : null
    }

    function Cr(ZZ, fZ) {
      let QZ = new DataView(new ArrayBuffer(0)),
        aZ = !0;
      const sZ = {
        replayFailed: (fZ, QZ, aZ) => {
          ZZ.replayFailed({
            reason: fZ,
            code: QZ,
            version: aZ
          })
        },
        replayOption: (fZ, sZ, GZ, pZ) => {
          const yZ = function(ZZ, fZ, QZ, aZ) {
            switch (fZ) {
              case qZ.Cd.Cleared:
                return 0 === aZ ? null : void 0;
              case qZ.Cd.Text:
                return gr.decode(new Uint8Array(ZZ.buffer, ZZ.byteOffset + QZ, aZ));
              case qZ.Cd.Int:
                return aZ === Int32Array.BYTES_PER_ELEMENT ? ZZ.getInt32(QZ, !0) : void 0;
              case qZ.Cd.Double:
                return aZ === Float64Array.BYTES_PER_ELEMENT ? ZZ.getFloat64(QZ, !0) : void 0;
              default:
                return
            }
          }(QZ, sZ, GZ, pZ);
          void 0 !== yZ ? ZZ.replayOption({
            key: fZ,
            value: yZ
          }) : aZ = !1
        },
        replayUiEvent: (fZ, sZ, GZ, pZ, yZ, rZ) => {
          const NZ = function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
            const yZ = GZ + pZ;
            switch (fZ) {
              case qZ.Dd.FlyingText: {
                const pZ = Ir(ZZ, GZ, yZ, 1);
                return null !== pZ && null !== pZ[0] ? {
                  what: fZ,
                  xQ: QZ,
                  lQ: aZ,
                  angle: sZ,
                  contentJson: pZ[0]
                } : null
              }
              case qZ.Dd.PlayerKilled: {
                const aZ = Ir(ZZ, GZ, yZ, 3);
                return aZ ? {
                  what: fZ,
                  killstreak: QZ,
                  dead: aZ[0],
                  killer: aZ[1],
                  withItem: aZ[2]
                } : null
              }
              case qZ.Dd.Killfeed: {
                const QZ = Ir(ZZ, GZ, yZ, 7);
                return QZ ? {
                  what: fZ,
                  killerId: QZ[0],
                  killerName: QZ[1],
                  killerColour: QZ[2],
                  victimId: QZ[3],
                  victimName: QZ[4],
                  victimColour: QZ[5],
                  withItem: QZ[6]
                } : null
              }
              default:
                return null
            }
          }(QZ, fZ, sZ, GZ, pZ, yZ, rZ);
          null !== NZ ? ZZ.replayUiEvent(NZ) : aZ = !1
        },
        replayFilePart: (QZ, sZ, GZ, pZ) => {
          const yZ = fZ();
          GZ + pZ > yZ.byteLength ? aZ = !1 : ZZ.filePart(QZ, sZ, new Uint8Array(yZ, GZ, pZ).slice())
        },
        replayFileReady: (fZ, QZ, aZ, sZ) => {
          ZZ.fileReady({
            save: fZ,
            kind: QZ,
            parts: aZ,
            bytes: sZ
          })
        },
        recorderEvent: (fZ, QZ, aZ) => {
          ZZ.recorderEvent({
            what: fZ,
            kind: QZ,
            save: aZ
          })
        },
        replayOpened: (fZ, aZ, sZ) => {
          ZZ.replayOpened(gr.decode(new Uint8Array(QZ.buffer, QZ.byteOffset + aZ, sZ)))
        }
      };
      return (ZZ, fZ, GZ, pZ) => !(ZZ < qZ.xb.ReplayFailed || ZZ > qZ.xb.RecorderEvent) && (QZ = fZ, aZ = !0, (0, hZ.le)(ZZ, fZ, GZ, pZ, sZ) && aZ)
    }

    function Kr(ZZ) {
      let fZ = null;
      const QZ = Cr(ZZ, (() => {
        if (null === fZ) throw new Error("a recorder event read outside recorderEventReader's call");
        return fZ.buffer
      }));
      return (ZZ, aZ) => {
        fZ = aZ;
        try {
          ! function(ZZ, fZ) {
            const QZ = ZZ.slice(),
              aZ = new DataView(QZ.buffer);
            for (let sZ = 0; sZ < QZ.byteLength;) {
              if (sZ + qZ.tb > QZ.byteLength) throw new Error(`the recorder module's events end mid-head at ${sZ}`);
              const ZZ = aZ.getUint32(sZ, !0),
                GZ = 65535 & ZZ,
                pZ = ZZ >>> 16,
                yZ = sZ + qZ.tb;
              if (yZ + pZ > QZ.byteLength || !fZ(GZ, aZ, yZ, pZ)) throw new Error(`the recorder module wrote a malformed event ${GZ} (${pZ} bytes) at ${sZ}`);
              sZ = yZ + (0, qZ.Le)(pZ)
            }
          }(ZZ, QZ)
        } finally {
          fZ = null
        }
      }
    }
    class vr {
      constructor(ZZ, fZ) {
        this.acks = ZZ, this.handlers = fZ, this.parts = new Map
      }
      onPart(ZZ, fZ, QZ) {
        let aZ = this.parts.get(ZZ);
        aZ || (aZ = [], this.parts.set(ZZ, aZ)), aZ[fZ] = QZ, this.acks.filePartDone(ZZ, fZ)
      }
      onReady(ZZ) {
        var fZ;
        const QZ = null !== (fZ = this.parts.get(ZZ.save)) && void 0 !== fZ ? fZ : [];
        this.parts.delete(ZZ.save);
        const aZ = function(ZZ, fZ, QZ) {
          if (ZZ.length !== fZ) return null;
          let aZ = 0;
          for (let pZ = 0; pZ < fZ; pZ++) {
            if (void 0 === ZZ[pZ]) return null;
            aZ += ZZ[pZ].byteLength
          }
          if (aZ !== QZ) return null;
          if (1 === fZ) return ZZ[0];
          const sZ = new Uint8Array(QZ);
          let GZ = 0;
          for (const pZ of ZZ) sZ.set(pZ, GZ), GZ += pZ.byteLength;
          return sZ
        }(QZ, ZZ.parts, ZZ.bytes);
        this.acks.fileDone(ZZ.save), null === aZ ? this.handlers.fileIncomplete(ZZ.save, ZZ.kind) : this.handlers.fileReady(ZZ.save, ZZ.kind, aZ)
      }
      onDiscarded(ZZ) {
        this.parts.delete(ZZ)
      }
    }

    function ur() {
      return QZ.e(85).then((() => QZ(65941)))
    }
    class qr {
      constructor(ZZ) {
        var fZ;
        this.deps = ZZ, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: QZ
        } = ZZ;
        this.recorder = new Nr({
          client: QZ,
          live: () => {
            var ZZ;
            return !0 !== (null === (ZZ = this.viewer) || void 0 === ZZ ? void 0 : ZZ.inPlayback)
          },
          viewerOpen: ZZ.viewerOpen,
          notify: ZZ.notify,
          download: fZ => {
            var QZ;
            null === (QZ = ZZ.download) || void 0 === QZ || QZ.call(ZZ, fZ)
          },
          canDownload: null !== (fZ = ZZ.canDownload) && void 0 !== fZ ? fZ : () => !0,
          onState: ZZ.onRecorderState,
          onSaveState: ZZ.onSaveState
        }), this.parts = new vr(QZ, {
          fileReady: (ZZ, fZ, QZ) => {
            var aZ;
            fZ === qZ.Ad.Edited ? null === (aZ = this.viewer) || void 0 === aZ || aZ.saveDone(QZ) : this.recorder.fileReady(fZ, QZ)
          },
          fileIncomplete: (ZZ, fZ) => {
            this.saveFailed(fZ)
          }
        });
        const aZ = {
          replayFailed: ZZ => {
            var fZ;
            null === (fZ = this.viewer) || void 0 === fZ || fZ.onFailed(ZZ)
          },
          replayOption: fZ => {
            var QZ;
            null === (QZ = ZZ.onReplayOption) || void 0 === QZ || QZ.call(ZZ, fZ)
          },
          replayUiEvent: fZ => {
            var QZ;
            null === (QZ = ZZ.onReplayUiEvent) || void 0 === QZ || QZ.call(ZZ, fZ)
          },
          filePart: (ZZ, fZ, QZ) => {
            this.parts.onPart(ZZ, fZ, QZ)
          },
          fileReady: ZZ => {
            this.parts.onReady(ZZ)
          },
          replayOpened: fZ => {
            var QZ;
            null === (QZ = ZZ.onReplayOpened) || void 0 === QZ || QZ.call(ZZ, fZ)
          },
          recorderEvent: ZZ => {
            var fZ;
            switch (ZZ.what) {
              case qZ.ld.FileDiscarded:
                this.parts.onDiscarded(ZZ.save);
                break;
              case qZ.ld.SaveFailed:
                this.saveFailed(ZZ.kind);
                break;
              case qZ.ld.SaveBusy:
                if (null !== (fZ = this.viewer) && void 0 !== fZ && fZ.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(ZZ);
                break;
              default:
                this.recorder.onEvent(ZZ)
            }
          }
        };
        this.sink = function(ZZ, fZ) {
          return {
            onReplayEvent: Cr(ZZ, fZ)
          }
        }(aZ, ZZ.buffer), this.recorderEvents = Kr(aZ)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ZZ;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ZZ = this.deps.loadViewer) && void 0 !== ZZ ? ZZ : ur)().catch((ZZ => {
          throw this.viewerChunk = null, ZZ
        })), this.viewerChunk.then((ZZ => (this.viewer ??= new ZZ.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ZZ, fZ;
            null === (ZZ = (fZ = this.deps).onViewerChange) || void 0 === ZZ || ZZ.call(fZ)
          }
        }), this.viewer))))
      }
      activated(ZZ) {
        this.recorder.activated(ZZ)
      }
      afterFrame(ZZ) {
        try {
          ZZ > 0 && this.recorder.oC()
        } finally {
          var fZ;
          null === (fZ = this.viewer) || void 0 === fZ || fZ.afterFrame()
        }
      }
      end() {
        var ZZ;
        null === (ZZ = this.viewer) || void 0 === ZZ || ZZ.end()
      }
      saveFailed(ZZ) {
        var fZ;
        ZZ === qZ.Ad.Edited ? null === (fZ = this.viewer) || void 0 === fZ || fZ.saveFailed(!1) : this.recorder.failed(ZZ)
      }
    }
    var zr = QZ(44481),
      hr = QZ(44501),
      or = QZ(8389),
      nr = QZ(44718);
    class Jr {
      constructor(ZZ) {
        this.deps = ZZ, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ZZ, fZ) {
        if (!this.deps.live() || 0 === ZZ && 0 === fZ) return;
        const QZ = (0, eQ.o)(0, performance.now()),
          aZ = this.deps.dragScale();
        (0, nr.h)((() => {
          (0, eQ.s)(qZ.Ub.MouseDown, 0, 0, 0, QZ), (0, eQ.s)(qZ.Ub.MouseMove, 0, ZZ * aZ, fZ * aZ, 0), (0, eQ.s)(qZ.Ub.MouseUp, 0, 0, 0, QZ)
        }))
      }
      move(ZZ) {
        var fZ, QZ;
        this.analogue[0] = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.x) && void 0 !== fZ ? fZ : 0, this.analogue[1] = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.y) && void 0 !== QZ ? QZ : 0, this.send()
      }
      holdVertical(ZZ, fZ) {
        const QZ = "freeCamUp" === ZZ ? hZ.Qb.Up : hZ.Qb.Down;
        this.keys = fZ ? this.keys | QZ : this.keys & ~QZ, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ZZ = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ZZ && !(0, hZ.Fe)(ZZ, 0, this.analogue, this.keys)
      }
    }
    var cr = QZ(6982),
      br = QZ(1158),
      Ar = QZ(116),
      Wr = QZ(13622),
      Sr = QZ(39735),
      Lr = QZ(13539),
      er = QZ(6303);

    function Mr() {
      const ZZ = Oa.e.get("clientEscMenuOptions"),
        fZ = (0, br.r)(ZZ);
      return {
        mouse: (0, Ar.isMobile)() ? fZ : ZZ.mouseSensitivity,
        touch: fZ,
        fovPercent: (0, br.j)(ZZ)
      }
    }

    function Xr() {
      const ZZ = (0, Wr.b)(),
        fZ = Mr().mouse;
      return fZ > 0 ? ZZ / fZ : 1
    }

    function dr(ZZ) {
      const fZ = () => {
        ZZ.setSoundPrefs(Oa.e.get("soundVolume"), Oa.e.get("soundOnFromAd"))
      };
      let QZ = null;
      const aZ = () => {
        const {
          showFog: fZ,
          enableLighting: aZ,
          fogChunkDistance: sZ,
          chunkFadeIn: GZ
        } = Oa.e.get("clientEscMenuOptions"), pZ = {
          showFog: fZ,
          lighting: aZ,
          fogChunks: sZ,
          chunkFade: GZ,
          cellLight: (0, cr.k)("cellLight") ? (0, cr.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        QZ && (0, qZ.we)(QZ) === (0, qZ.we)(pZ) && QZ.fogChunks === sZ || (QZ = pZ, ZZ.setEnvPrefs(QZ))
      };
      let sZ = null;
      const GZ = () => {
        const fZ = function() {
          const ZZ = Oa.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: Oa.e.get("areNametagsHidden"),
            crouchToggle: ZZ.crouchIsToggle,
            bhopDisabled: ZZ.disableBunnyHopping,
            disableBobbing: ZZ.disableBobbing,
            ezTowering: ZZ.ezTowering,
            ezBridging: ZZ.ezBridging,
            showChunkBorders: ZZ.showChunkBorders,
            touchWalk: !(0, Lr.g)(),
            edgeGuard: ZZ.touchEdgeGuard,
            nametagCutDistance: (0, Sr.c)(),
            plainOthers: (0, er.k)()
          }
        }();
        (0, pZ.fd)(sZ, fZ) || (sZ = fZ, ZZ.setUiPrefs(fZ))
      };
      let yZ = null;
      const NZ = () => {
        const fZ = Mr();
        (0, pZ.fd)(yZ, fZ) || (yZ = fZ, ZZ.setLookPrefs(fZ))
      };
      fZ(), aZ(), GZ(), NZ();
      const gZ = [(0, rZ.p)("appManagerUpdated|soundVolume", fZ), (0, rZ.p)("appManagerUpdated|soundOnFromAd", fZ), (0, rZ.p)("appManagerUpdated|clientEscMenuOptions", (() => {
        aZ(), GZ(), NZ()
      })), (0, rZ.p)(Lr.d, GZ), (0, rZ.p)("appManagerUpdated|enabledDebugFeatures", aZ), (0, rZ.p)("appManagerUpdated|areNametagsHidden", GZ), (0, rZ.p)("appManagerUpdated|showDistantNametags", GZ), (0, br.u)(NZ)];
      return () => {
        for (const ZZ of gZ) ZZ()
      }
    }
    var Er = QZ(44684),
      tr = QZ(44693);
    var ir = (0, tr.c)("lend"),
      Hr = (0, tr.c)("starting"),
      Pr = (0, tr.c)("generation"),
      Ur = (0, tr.c)("end");
    class kr {
      constructor(ZZ) {
        this.deps = ZZ, Object.defineProperty(this, Ur, {
          value: Vr
        }), Object.defineProperty(this, ir, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hr, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Pr, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Er.b)(this, ir)[ir] || (0, Er.b)(this, Hr)[Hr]
      }
      async start(ZZ) {
        if (this.active) return "busy";
        const fZ = (0, Er.b)(this, Pr)[Pr];
        (0, Er.b)(this, Hr)[Hr] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Er.b)(this, Hr)[Hr] = !1
        }
        if (fZ !== (0, Er.b)(this, Pr)[Pr]) return "refused";
        const QZ = this.deps.beginSave();
        if (!QZ) return "refused";
        const aZ = Number(BigInt.asUintN(32, ZZ)),
          sZ = Number(BigInt.asUintN(32, ZZ >> 32n));
        let GZ = "refused";
        return this.deps.recorderCall(((ZZ, fZ) => {
          const pZ = QZ.editState,
            yZ = ZZ.stage(pZ.length);
          0 !== yZ ? (new Uint8Array(fZ.buffer, yZ, pZ.length).set(pZ), ZZ.UZZ(QZ.headLen, aZ, sZ) && (GZ = "sealing")) : GZ = "tooLarge"
        }), !0), "sealing" !== GZ ? (QZ.end(), GZ) : ((0, Er.b)(this, ir)[ir] = QZ, "sealing")
      }
      beforeRecorderStep() {
        const ZZ = (0, Er.b)(this, ir)[ir];
        if (!ZZ) return null;
        let fZ = -1,
          QZ = 0;
        if (!this.deps.recorderCall((ZZ => {
            fZ = ZZ.kZZ(), fZ > 0 && (QZ = ZZ.VZZ())
          }))) return (0, Er.b)(this, Ur)[Ur](ZZ, "stopped");
        if (fZ < 0) return (0, Er.b)(this, Ur)[Ur](ZZ, "read");
        if (0 === fZ) return null;
        const aZ = ZZ.head(QZ, fZ);
        let sZ = !1;
        if (aZ && this.deps.recorderCall(((ZZ, QZ) => {
            const GZ = ZZ.stage(fZ);
            0 !== GZ && (new Uint8Array(QZ.buffer, GZ, fZ).set(aZ), sZ = !0)
          }), !0), sZ) return null;
        const GZ = ZZ.givenUp();
        this.deps.recorderCall((ZZ => {
          ZZ.DZZ()
        }));
        const pZ = (0, Er.b)(this, Ur)[Ur](ZZ, GZ ? "givenUp" : "stopped");
        return GZ && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), pZ
      }
      stop() {
        (0, Er.b)(this, Pr)[Pr]++;
        const ZZ = (0, Er.b)(this, ir)[ir];
        ZZ && (this.deps.recorderCall((ZZ => {
          ZZ.DZZ()
        })), (0, Er.b)(this, Ur)[Ur](ZZ, "stopped"))
      }
    }

    function Vr(ZZ, fZ) {
      return (0, Er.b)(this, ir)[ir] = null, ZZ.end(), fZ
    }

    function Dr(ZZ, fZ) {
      const QZ = new Uint8Array(4),
        aZ = new DataView(QZ.buffer);
      return aZ.setUint8(0, ZZ ? 1 : 0), aZ.setUint16(2, Math.max(0, Math.min(65535, Math.round(fZ))), !0), QZ
    }

    function Yr(ZZ, fZ) {
      return ZZ > function(ZZ) {
        return 16777216 + 314572.8 * Math.max(0, ZZ)
      }(fZ) + 33554432
    }
    let Or = null;

    function Fr(ZZ) {
      return Or ??= async function(ZZ) {
        const fZ = ZZ.loadInFlight();
        fZ && await fZ.catch((() => {}));
        if (ZZ.trapped()) return "trapped";
        if (ZZ.busy() || !Yr(ZZ.memoryBytes(), ZZ.clipSeconds())) return "ZC";
        ZZ.unload();
        let QZ = !1;
        try {
          QZ = await ZZ.load()
        } catch {
          QZ = !1
        }
        if (!QZ) return ZZ.trapped() ? "trapped" : ZZ.Jv() ? "Jv" : "failed";
        return "recycled"
      }(ZZ).finally((() => {
        Or = null
      })), Or
    }
    const Tr = "Replay recording couldn't load, so try again.",
      Rr = "Replay recording stopped working, so reload the page to record replays again.",
      mr = new Set([qZ.pd.ToggleRecording, qZ.pd.SaveClip]);
    let lr = 0;
    const xr = new WeakSet;
    var wr = (0, tr.c)("bindings"),
      jr = (0, tr.c)("module"),
      Br = (0, tr.c)("memory"),
      ZN = (0, tr.c)("trapped"),
      fN = (0, tr.c)("busyAtStep"),
      QN = (0, tr.c)("Jv"),
      aN = (0, tr.c)("recycleDue"),
      sN = (0, tr.c)("loading"),
      GN = (0, tr.c)("generation"),
      pN = (0, tr.c)("viewDrawn"),
      yN = (0, tr.c)("refusedByGame"),
      rN = (0, tr.c)("loadedAhead"),
      NN = (0, tr.c)("clip"),
      gN = (0, tr.c)("session"),
      IN = (0, tr.c)("control"),
      CN = (0, tr.c)("deferred"),
      KN = (0, tr.c)("coreU8"),
      vN = (0, tr.c)("coreU32"),
      uN = (0, tr.c)("moduleU8"),
      qN = (0, tr.c)("edited"),
      zN = (0, tr.c)("sendSession"),
      hN = (0, tr.c)("checkNotInEvents"),
      oN = (0, tr.c)("clipping"),
      nN = (0, tr.c)("busy"),
      JN = (0, tr.c)("useHeldClipping"),
      cN = (0, tr.c)("loadAhead"),
      bN = (0, tr.c)("reportLoad"),
      AN = (0, tr.c)("unloadOvertaken"),
      WN = (0, tr.c)("dropLoadAhead"),
      SN = (0, tr.c)("use"),
      LN = (0, tr.c)("ensureLoaded"),
      eN = (0, tr.c)("loadOnce"),
      MN = (0, tr.c)("recycleAfterStep"),
      XN = (0, tr.c)("settleRecycle"),
      dN = (0, tr.c)("load"),
      EN = (0, tr.c)("attach"),
      tN = (0, tr.c)("resendHeld"),
      iN = (0, tr.c)("recycle"),
      HN = (0, tr.c)("send"),
      PN = (0, tr.c)("unload"),
      UN = (0, tr.c)("moduleGone"),
      kN = (0, tr.c)("dropModule"),
      VN = (0, tr.c)("coreBytes"),
      DN = (0, tr.c)("coreWords"),
      YN = (0, tr.c)("moduleBytes"),
      ON = (0, tr.c)("loadFailed"),
      FN = (0, tr.c)("call"),
      TN = (0, tr.c)("guard"),
      RN = (0, tr.c)("trapOn");
    class mN {
      constructor(ZZ) {
        this.deps = ZZ, Object.defineProperty(this, RN, {
          value: bg
        }), Object.defineProperty(this, TN, {
          value: cg
        }), Object.defineProperty(this, FN, {
          value: Jg
        }), Object.defineProperty(this, ON, {
          value: ng
        }), Object.defineProperty(this, YN, {
          value: og
        }), Object.defineProperty(this, DN, {
          value: hg
        }), Object.defineProperty(this, VN, {
          value: zg
        }), Object.defineProperty(this, kN, {
          value: qg
        }), Object.defineProperty(this, UN, {
          value: ug
        }), Object.defineProperty(this, PN, {
          value: vg
        }), Object.defineProperty(this, HN, {
          value: Kg
        }), Object.defineProperty(this, iN, {
          value: Cg
        }), Object.defineProperty(this, tN, {
          value: Ig
        }), Object.defineProperty(this, EN, {
          value: gg
        }), Object.defineProperty(this, dN, {
          value: Ng
        }), Object.defineProperty(this, XN, {
          value: rg
        }), Object.defineProperty(this, MN, {
          value: yg
        }), Object.defineProperty(this, eN, {
          value: pg
        }), Object.defineProperty(this, LN, {
          value: Gg
        }), Object.defineProperty(this, SN, {
          value: sg
        }), Object.defineProperty(this, WN, {
          value: ag
        }), Object.defineProperty(this, AN, {
          value: Qg
        }), Object.defineProperty(this, bN, {
          value: fg
        }), Object.defineProperty(this, cN, {
          value: Zg
        }), Object.defineProperty(this, JN, {
          value: BN
        }), Object.defineProperty(this, nN, {
          value: jN
        }), Object.defineProperty(this, oN, {
          value: wN
        }), Object.defineProperty(this, hN, {
          value: xN
        }), Object.defineProperty(this, zN, {
          value: lN
        }), Object.defineProperty(this, wr, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jr, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Br, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZN, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, fN, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, QN, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, aN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GN, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, pN, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, yN, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, rN, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, NN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, CN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qN, {
          writable: !0,
          value: void 0
        }), (0, Er.b)(this, qN)[qN] = new kr({
          ensureLoaded: () => (0, Er.b)(this, LN)[LN]("edited"),
          recorderCall: (ZZ, fZ) => {
            fZ && (0, Er.b)(this, hN)[hN]("an edited save's stage");
            const QZ = (0, Er.b)(this, FN)[FN](((fZ, QZ) => (ZZ(fZ, QZ), !0)));
            return null !== QZ && void 0 !== QZ && QZ
          },
          beginSave: ZZ.beginSave,
          givenUp: ZZ.givenUp
        })
      }
      get active() {
        return null !== (0, Er.b)(this, jr)[jr]
      }
      get trapped() {
        return (0, Er.b)(this, ZN)[ZN]
      }
      get busy() {
        return (0, Er.b)(this, fN)[fN]
      }
      get loading() {
        return null !== (0, Er.b)(this, sN)[sN]
      }
      prefetch() {
        (0, Er.b)(this, QN)[QN] || (0, Er.b)(this, ZN)[ZN] || (0, Er.b)(this, jr)[jr] || (0, Er.b)(this, sN)[sN] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Er.b)(this, pN)[pN] = !0, (0, Er.b)(this, JN)[JN]("clip")
      }
      gateOpened() {
        (0, Er.b)(this, yN)[yN] && (0, Er.b)(this, JN)[JN]("gate")
      }
      gateClosed() {
        (0, Er.b)(this, WN)[WN]()
      }
      prefs(ZZ, fZ) {
        (0, Er.b)(this, NN)[NN] = {
          on: ZZ,
          seconds: fZ
        }, (0, Er.b)(this, HN)[HN](qZ.kd.Prefs, Dr(ZZ, fZ)), ZZ || (0, Er.b)(this, WN)[WN](), (0, Er.b)(this, JN)[JN]("clip")
      }
      control(ZZ) {
        const fZ = function(ZZ) {
          return new Uint8Array([ZZ, 0, 0, 0])
        }(ZZ);
        if (mr.has(ZZ)) {
          if (!(0, Er.b)(this, ZN)[ZN]) return (0, Er.b)(this, jr)[jr] ? void(0, Er.b)(this, HN)[HN](qZ.kd.Control, fZ) : ((0, Er.b)(this, IN)[IN] = fZ, void(0, Er.b)(this, SN)[SN]("press"));
          this.deps.failed(Rr)
        } else(0, Er.b)(this, QN)[QN] || this.deps.coreCommand(qZ.kd.Control, fZ)
      }
      session(ZZ) {
        (0, Er.b)(this, gN)[gN] = ZZ, (0, Er.b)(this, zN)[zN](ZZ)
      }
      filePartDone(ZZ, fZ) {
        (0, Er.b)(this, HN)[HN](qZ.kd.FilePartDone, function(ZZ, fZ) {
          const QZ = new Uint8Array(8),
            aZ = new DataView(QZ.buffer);
          return aZ.setUint32(0, ZZ, !0), aZ.setUint32(4, fZ, !0), QZ
        }(ZZ, fZ))
      }
      fileDone(ZZ) {
        return (0, Er.b)(this, HN)[HN](qZ.kd.FileDone, function(ZZ) {
          const fZ = new Uint8Array(4);
          return new DataView(fZ.buffer).setUint32(0, ZZ, !0), fZ
        }(ZZ)), (0, Er.b)(this, MN)[MN]()
      }
      saveEdited(ZZ) {
        return (0, Er.b)(this, hN)[hN]("saveEdited"), (0, Er.b)(this, qN)[qN].start(ZZ)
      }
      afterFrame() {
        if (!(0, Er.b)(this, jr)[jr]) return;
        "read" === (0, Er.b)(this, qN)[qN].beforeRecorderStep() && (0, Er.b)(this, MN)[MN]();
        const ZZ = (0, Er.b)(this, aN)[aN];
        (0, Er.b)(this, aN)[aN] = null;
        const fZ = (0, Er.b)(this, jr)[jr],
          QZ = (0, Er.b)(this, Br)[Br];
        if (!fZ || !QZ) return void(null === ZZ || void 0 === ZZ || ZZ.resolve((0, Er.b)(this, ZN)[ZN] ? "trapped" : "ZC"));
        const {
          core: aZ
        } = this.deps, sZ = aZ.J9(2);
        let GZ, pZ, yZ, rZ, NZ = 0,
          gZ = 0;
        if (0 !== sZ) {
          var IZ, CZ;
          const ZZ = (0, Er.b)(this, DN)[DN]();
          NZ = null !== (IZ = ZZ[sZ >>> 2]) && void 0 !== IZ ? IZ : 0, gZ = null !== (CZ = ZZ[1 + (sZ >>> 2)]) && void 0 !== CZ ? CZ : 0
        }
        try {
          if (gZ > 0) {
            const ZZ = fZ.feed(gZ);
            0 !== ZZ && (0, Er.b)(this, YN)[YN](QZ).set((0, Er.b)(this, VN)[VN]().subarray(NZ, NZ + gZ), ZZ)
          }
          GZ = fZ.step(), pZ = fZ.TZZ(), yZ = fZ.RZZ(), rZ = fZ.mZZ()
        } catch (vZ) {
          if (!(0, Er.b)(this, RN)[RN](vZ)) throw null === ZZ || void 0 === ZZ || ZZ.resolve("ZC"), vZ;
          return void(null === ZZ || void 0 === ZZ || ZZ.resolve("trapped"))
        }
        if (GZ > 0) {
          const ZZ = aZ.R7(2, GZ);
          0 !== ZZ && (0, Er.b)(this, VN)[VN]().set((0, Er.b)(this, YN)[YN](QZ).subarray(pZ, pZ + GZ), ZZ)
        }
        if (yZ > 0) {
          (0, Er.b)(this, CN)[CN] = [];
          try {
            this.deps.events(new Uint8Array(QZ.buffer, rZ, yZ), QZ)
          } catch (vZ) {
            throw null === ZZ || void 0 === ZZ || ZZ.resolve("ZC"), vZ
          } finally {
            const ZZ = (0, Er.b)(this, CN)[CN];
            (0, Er.b)(this, CN)[CN] = null;
            for (const [fZ, QZ] of ZZ)(0, Er.b)(this, HN)[HN](fZ, QZ)
          }
        }
        const KZ = (0, Er.b)(this, nN)[nN]();
        if (!(0, Er.b)(this, oN)[oN]() && !KZ) return (0, Er.b)(this, PN)[PN](), void(null === ZZ || void 0 === ZZ || ZZ.resolve("ZC"));
        KZ !== (0, Er.b)(this, fN)[fN] && null !== (0, Er.b)(this, jr)[jr] && ((0, Er.b)(this, fN)[fN] = KZ, this.deps.busyOrModuleChanged()), null === ZZ || void 0 === ZZ || ZZ.resolve((0, Er.b)(this, iN)[iN]())
      }
      dispose() {
        (0, Er.b)(this, QN)[QN] = !0, (0, Er.b)(this, PN)[PN]()
      }
    }

    function lN(ZZ) {
      (0, Er.b)(this, HN)[HN](qZ.kd.Session, function(ZZ) {
        const fZ = new TextEncoder,
          QZ = fZ.encode(ZZ.game).subarray(0, 65535),
          aZ = fZ.encode(ZZ.lobby).subarray(0, 65535),
          sZ = new Uint8Array(22 + QZ.length + 2 + aZ.length),
          GZ = new DataView(sZ.buffer);
        GZ.setFloat64(0, ZZ.unixMs, !0), GZ.setBigUint64(8, BigInt.asUintN(64, ZZ.session), !0), GZ.setUint8(16, ZZ.lobbyType);
        let pZ = 20;
        for (const yZ of [QZ, aZ]) GZ.setUint16(pZ, yZ.length, !0), sZ.set(yZ, pZ + 2), pZ += 2 + yZ.length;
        return sZ
      }({
        ...ZZ,
        unixMs: this.deps.unixNow()
      }))
    }

    function xN(ZZ) {
      false
    }

    function wN() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = (0, Er.b)(this, NN)[NN]) || void 0 === fZ ? void 0 : fZ.on) && void 0 !== ZZ && ZZ
    }

    function jN() {
      const ZZ = (0, Er.b)(this, jr)[jr];
      let fZ = !0;
      if (ZZ) try {
        fZ = ZZ.busy()
      } catch (QZ) {
        if (!(0, Er.b)(this, RN)[RN](QZ)) throw QZ
      }
      return fZ || (0, Er.b)(this, qN)[qN].active
    }

    function BN(ZZ) {
      (0, Er.b)(this, oN)[oN]() && ((0, Er.b)(this, pN)[pN] ? (0, Er.b)(this, SN)[SN](ZZ) : (0, Er.b)(this, cN)[cN]())
    }

    function Zg() {
      if ((0, Er.b)(this, rN)[rN] || (0, Er.b)(this, QN)[QN] || (0, Er.b)(this, ZN)[ZN] || (0, Er.b)(this, jr)[jr] || (0, Er.b)(this, sN)[sN] || !this.deps.loadsAhead()) return;
      (0, Er.b)(this, rN)[rN] = !0;
      const ZZ = (0, Er.b)(this, GN)[GN],
        fZ = ++lr,
        QZ = performance.now();
      this.deps.load().then((aZ => {
        (0, Er.b)(this, bN)[bN](aZ, "clip", "loading", QZ), ZZ !== (0, Er.b)(this, GN)[GN] && (0, Er.b)(this, AN)[AN](fZ)
      }), (ZZ => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", ZZ)
      }))
    }

    function fg(ZZ, fZ, QZ, aZ) {
      try {
        const sZ = ZZ.YZZ();
        if ("object" !== typeof sZ || null === sZ || xr.has(sZ)) return;
        xr.add(sZ), this.deps.loaded(fZ, QZ, performance.now() - aZ)
      } catch (sZ) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", sZ)
      }
    }

    function Qg(ZZ) {
      ZZ === lr && this.deps.unload()
    }

    function ag() {
      !(0, Er.b)(this, rN)[rN] || (0, Er.b)(this, jr)[jr] || (0, Er.b)(this, sN)[sN] || (0, Er.b)(this, PN)[PN]()
    }
    async function sg(ZZ) {
      if (!(0, Er.b)(this, QN)[QN]) return this.deps.allowed() ? void await (0, Er.b)(this, LN)[LN](ZZ) : ((0, Er.b)(this, IN)[IN] = null, void((0, Er.b)(this, yN)[yN] = !0));
      (0, Er.b)(this, IN)[IN] = null
    }

    function Gg(ZZ) {
      return (0, Er.b)(this, ZN)[ZN] || (0, Er.b)(this, QN)[QN] ? Promise.resolve(!1) : (0, Er.b)(this, jr)[jr] ? Promise.resolve(!0) : ((0, Er.b)(this, yN)[yN] = !1, (0, Er.b)(this, sN)[sN] ??= (0, Er.b)(this, eN)[eN](ZZ), (0, Er.b)(this, sN)[sN])
    }
    async function pg(ZZ) {
      let fZ = !1;
      try {
        return fZ = await (0, Er.b)(this, dN)[dN](ZZ), fZ
      } finally {
        fZ || ((0, Er.b)(this, IN)[IN] = null), (0, Er.b)(this, sN)[sN] = null
      }
    }

    function yg() {
      if (!(0, Er.b)(this, jr)[jr]) return Promise.resolve((0, Er.b)(this, ZN)[ZN] ? "trapped" : "ZC");
      if (!(0, Er.b)(this, aN)[aN]) {
        let ZZ = () => {};
        const fZ = new Promise((fZ => {
          ZZ = fZ
        }));
        (0, Er.b)(this, aN)[aN] = {
          promise: fZ,
          resolve: ZZ
        }
      }
      return (0, Er.b)(this, aN)[aN].promise
    }

    function rg(ZZ) {
      const fZ = (0, Er.b)(this, aN)[aN];
      (0, Er.b)(this, aN)[aN] = null, null === fZ || void 0 === fZ || fZ.resolve(ZZ)
    }
    async function Ng(ZZ) {
      let fZ = (0, Er.b)(this, wr)[wr];
      if (!fZ) {
        const QZ = (0, Er.b)(this, GN)[GN],
          sZ = ++lr,
          GZ = (0, Er.b)(this, pN)[pN] ? "in_game" : "loading",
          pZ = performance.now();
        try {
          fZ = await this.deps.load()
        } catch (aZ) {
          return QZ === (0, Er.b)(this, GN)[GN] && await (0, Er.b)(this, ON)[ON](aZ), !1
        }
        if ((0, Er.b)(this, bN)[bN](fZ, ZZ, GZ, pZ), QZ !== (0, Er.b)(this, GN)[GN]) return (0, Er.b)(this, AN)[AN](sZ), !1;
        const yZ = fZ,
          rZ = (0, Er.b)(this, TN)[TN]((() => yZ.O4()));
        if (void 0 === rZ) return !1;
        const NZ = this.deps.core.Z2();
        if (rZ !== NZ) return await (0, Er.b)(this, ON)[ON](new Error(`recorder port version ${rZ}, the core's ${NZ}`)), !1;
        (0, Er.b)(this, wr)[wr] = fZ
      }
      const QZ = fZ;
      try {
        if (!(0, Er.b)(this, TN)[TN]((() => ((0, Er.b)(this, jr)[jr] = new QZ.FZZ, (0, Er.b)(this, Br)[Br] = QZ.YZZ(), !0)))) return !1;
        (0, Er.b)(this, tN)[tN]();
        const ZZ = (0, Er.b)(this, IN)[IN];
        return (0, Er.b)(this, IN)[IN] = null, ZZ && (0, Er.b)(this, HN)[HN](qZ.kd.Control, ZZ), (0, Er.b)(this, EN)[EN]()
      } catch (aZ) {
        return (0, Er.b)(this, PN)[PN](), await (0, Er.b)(this, ON)[ON](aZ), !1
      }
    }

    function gg() {
      return this.deps.core.G9(0), 1 === this.deps.core.G9(1) || ((0, Er.b)(this, PN)[PN](), this.deps.failed(Tr), !1)
    }

    function Ig() {
      (0, Er.b)(this, NN)[NN] && (0, Er.b)(this, HN)[HN](qZ.kd.Prefs, Dr((0, Er.b)(this, NN)[NN].on, (0, Er.b)(this, NN)[NN].seconds)), (0, Er.b)(this, gN)[gN] && (0, Er.b)(this, zN)[zN]((0, Er.b)(this, gN)[gN])
    }

    function Cg() {
      return Fr({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = (0, Er.b)(this, NN)[NN]) || void 0 === fZ ? void 0 : fZ.seconds) && void 0 !== ZZ ? ZZ : 0
        },
        trapped: () => (0, Er.b)(this, ZN)[ZN],
        busy: () => (0, Er.b)(this, nN)[nN](),
        loadInFlight: () => (0, Er.b)(this, sN)[sN],
        Jv: () => (0, Er.b)(this, QN)[QN],
        unload: () => {
          (0, Er.b)(this, PN)[PN]()
        },
        load: () => (0, Er.b)(this, LN)[LN]("recycle")
      })
    }

    function Kg(ZZ, fZ) {
      (0, Er.b)(this, CN)[CN] ? (0, Er.b)(this, CN)[CN].push([ZZ, fZ]): (0, Er.b)(this, FN)[FN](((QZ, aZ) => {
        const sZ = QZ.OZZ(fZ.length);
        0 !== sZ && (new Uint8Array(aZ.buffer, sZ, fZ.length).set(fZ), QZ.command(ZZ, fZ.length))
      }))
    }

    function vg() {
      (0, Er.b)(this, GN)[GN]++, (0, Er.b)(this, rN)[rN] = !1, (0, Er.b)(this, XN)[XN]("ZC"), (0, Er.b)(this, qN)[qN].stop(), this.deps.core.G9(0), (0, Er.b)(this, kN)[kN](), (0, Er.b)(this, ZN)[ZN] || ((0, Er.b)(this, wr)[wr] = null, this.deps.unload()), (0, Er.b)(this, UN)[UN]()
    }

    function ug() {
      (0, Er.b)(this, fN)[fN] = !1, this.deps.busyOrModuleChanged()
    }

    function qg() {
      (0, Er.b)(this, FN)[FN]((ZZ => {
        ZZ.free()
      })), (0, Er.b)(this, jr)[jr] = null, (0, Er.b)(this, Br)[Br] = null, (0, Er.b)(this, uN)[uN] = null
    }

    function zg() {
      var ZZ;
      const fZ = this.deps.coreBuffer();
      return (null === (ZZ = (0, Er.b)(this, KN)[KN]) || void 0 === ZZ ? void 0 : ZZ.buffer) !== fZ && ((0, Er.b)(this, KN)[KN] = new Uint8Array(fZ)), (0, Er.b)(this, KN)[KN]
    }

    function hg() {
      var ZZ;
      const fZ = this.deps.coreBuffer();
      return (null === (ZZ = (0, Er.b)(this, vN)[vN]) || void 0 === ZZ ? void 0 : ZZ.buffer) !== fZ && ((0, Er.b)(this, vN)[vN] = new Uint32Array(fZ, 0, fZ.byteLength >>> 2)), (0, Er.b)(this, vN)[vN]
    }

    function og(ZZ) {
      var fZ;
      const QZ = ZZ.buffer;
      return (null === (fZ = (0, Er.b)(this, uN)[uN]) || void 0 === fZ ? void 0 : fZ.buffer) !== QZ && ((0, Er.b)(this, uN)[uN] = new Uint8Array(QZ)), (0, Er.b)(this, uN)[uN]
    }
    async function ng(ZZ) {
      await this.deps.staleOr(ZZ, (() => {
        this.deps.failed(Tr)
      }))
    }

    function Jg(ZZ) {
      const fZ = (0, Er.b)(this, jr)[jr],
        QZ = (0, Er.b)(this, Br)[Br];
      if (fZ && QZ) return (0, Er.b)(this, TN)[TN]((() => ZZ(fZ, QZ)))
    }

    function cg(ZZ) {
      if (!(0, Er.b)(this, ZN)[ZN]) try {
        return ZZ()
      } catch (fZ) {
        if (!(0, Er.b)(this, RN)[RN](fZ)) throw fZ;
        return
      }
    }

    function bg(ZZ) {
      return ZZ instanceof WebAssembly.RuntimeError && ((0, Er.b)(this, ZN)[ZN] = !0, (0, Er.b)(this, jr)[jr] = null, (0, Er.b)(this, Br)[Br] = null, (0, Er.b)(this, uN)[uN] = null, (0, Er.b)(this, wr)[wr] = null, (0, Er.b)(this, IN)[IN] = null, (0, Er.b)(this, UN)[UN](), (0, Er.b)(this, XN)[XN]("trapped"), this.deps.core.G9(0), (0, Er.b)(this, qN)[qN].stop(), this.deps.crash(this.deps.markTrapped(ZZ)), this.deps.failed(Rr), !0)
    }
    var Ag = QZ(54691);
    const Wg = new Map([
      ["skyblock", () => QZ.e(69).then((() => QZ(66022)))]
    ]);

    function Sg(ZZ) {
      const fZ = Wg.get(ZZ);
      return fZ ? fZ().then((() => {
        const fZ = (0, Ag.e)(ZZ);
        if (!fZ) throw new Error(`${ZZ}'s replay hook module registered no hook`);
        return fZ
      })) : null
    }
    class Lg {
      constructor(ZZ) {
        this.deps = ZZ, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ZZ) {
        if (this.pending.clear(), ZZ === this.game && null !== this.hook) return void(this.all = !0);
        const fZ = ++this.generation;
        this.game = ZZ, this.hook = null, this.all = !1;
        const QZ = this.deps.loadHook(ZZ);
        null === QZ || void 0 === QZ || QZ.then((ZZ => {
          fZ === this.generation && (this.hook = ZZ, this.all = !0)
        }), (ZZ => {
          fZ === this.generation && this.deps.onError(ZZ)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(ZZ) {
        null === this.hook || this.all || this.pending.set(ZZ, !0)
      }
      entityInfoChanged(ZZ) {
        null === this.hook || this.all || this.pending.has(ZZ) || this.pending.set(ZZ, !1)
      }
      flush(ZZ) {
        const {
          hook: fZ
        } = this;
        if (null === fZ || !ZZ || !this.all && 0 === this.pending.size) return;
        const QZ = this.deps.cmd();
        if (null === QZ) return;
        const {
          api: aZ
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ZZ,
            count: fZ
          } = fp(aZ, this.ids);
          this.ids = ZZ;
          for (let QZ = 0; QZ < fZ; QZ++) this.pending.set(ZZ[QZ], !0)
        }
        const sZ = this.ids = Qp(this.ids, this.pending.size);
        let GZ = 0;
        for (const NZ of this.pending.keys()) sZ[GZ++] = NZ;
        const pZ = [],
          yZ = ap(aZ, sZ, GZ, ((ZZ, fZ) => {
            null !== fZ && pZ.push({
              serverId: ZZ,
              info: fZ,
              spawned: !0 === this.pending.get(ZZ)
            })
          }));
        if (yZ) {
          this.pending.clear();
          for (const {
              serverId: ZZ,
              info: aZ,
              spawned: sZ
            }
            of pZ) try {
            fZ(aZ, {
              setFacingTolerance: fZ => {
                null === fZ && sZ || bG(QZ, ZZ, fZ) || this.pending.set(ZZ, sZ)
              }
            })
          } catch (rZ) {
            this.deps.onError(rZ)
          }
        }
      }
    }
    var eg = (0, tr.c)("bindings"),
      Mg = (0, tr.c)("module"),
      Xg = (0, tr.c)("memory"),
      dg = (0, tr.c)("trapped"),
      Eg = (0, tr.c)("generation"),
      tg = (0, tr.c)("loading"),
      ig = (0, tr.c)("lend"),
      Hg = (0, tr.c)("givenUp"),
      Pg = (0, tr.c)("afterSave"),
      Ug = (0, tr.c)("opens"),
      kg = (0, tr.c)("saveAskedAt"),
      Vg = (0, tr.c)("unload"),
      Dg = (0, tr.c)("dropModule"),
      Yg = (0, tr.c)("loadFailed"),
      Og = (0, tr.c)("saveReadsBody"),
      Fg = (0, tr.c)("command"),
      Tg = (0, tr.c)("call"),
      Rg = (0, tr.c)("guard"),
      mg = (0, tr.c)("trapOn");
    class lg {
      constructor(ZZ) {
        this.deps = ZZ, Object.defineProperty(this, mg, {
          value: aI
        }), Object.defineProperty(this, Rg, {
          value: QI
        }), Object.defineProperty(this, Tg, {
          value: fI
        }), Object.defineProperty(this, Fg, {
          value: ZI
        }), Object.defineProperty(this, Og, {
          get: Bg,
          set: void 0
        }), Object.defineProperty(this, Yg, {
          value: jg
        }), Object.defineProperty(this, Dg, {
          value: wg
        }), Object.defineProperty(this, Vg, {
          value: xg
        }), Object.defineProperty(this, eg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Mg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Eg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, tg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ig, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Pg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ug, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, kg, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Er.b)(this, Mg)[Mg] && null === (0, Er.b)(this, Pg)[Pg]
      }
      async open(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, Er.b)(this, dg)[dg]) return qZ.xd.ModuleTrap;
        let aZ = (0, Er.b)(this, eg)[eg];
        if (!aZ) {
          const ZZ = (0, Er.b)(this, Eg)[Eg];
          (0, Er.b)(this, tg)[tg]++;
          try {
            aZ = await this.deps.load()
          } catch (GZ) {
            return (0, Er.b)(this, tg)[tg]--, ZZ !== (0, Er.b)(this, Eg)[Eg] ? "stopped" : (0, Er.b)(this, Yg)[Yg](GZ, fZ)
          }
          if ((0, Er.b)(this, tg)[tg]--, ZZ !== (0, Er.b)(this, Eg)[Eg]) return (0, Er.b)(this, eg)[eg] || 0 !== (0, Er.b)(this, tg)[tg] || (0, Er.b)(this, dg)[dg] || this.deps.unload(), "stopped";
          if ((0, Er.b)(this, dg)[dg]) return qZ.xd.ModuleTrap;
          const QZ = aZ.O4(),
            sZ = this.deps.core.Z2();
          if (QZ !== sZ) return (0, Er.b)(this, Yg)[Yg](new Error(`replay port version ${QZ}, the core's ${sZ}`), fZ);
          (0, Er.b)(this, eg)[eg] = aZ
        }
        if (!(0, Er.b)(this, Mg)[Mg]) {
          const ZZ = aZ;
          if (!(0, Er.b)(this, Rg)[Rg]((() => {
              (0, Er.b)(this, Mg)[Mg] = new ZZ.lZZ, (0, Er.b)(this, Xg)[Xg] = ZZ.xZZ()
            }))) return qZ.xd.ModuleTrap
        }
        let sZ = !1;
        return (0, Er.b)(this, Tg)[Tg](((fZ, aZ) => {
          null !== (0, Er.b)(this, Pg)[Pg] && fZ.step(0, 0);
          const GZ = fZ.stage(ZZ.length);
          0 !== GZ && (new Uint8Array(aZ.buffer, GZ, ZZ.length).set(ZZ), fZ.open(), null !== QZ && fZ.wZZ(QZ), (0, Er.b)(this, Hg)[Hg] = (0, Er.b)(this, ig)[ig], (0, Er.b)(this, Pg)[Pg] = null, (0, Er.b)(this, Ug)[Ug]++, sZ = !0)
        })) ? sZ ? "opening" : qZ.xd.TooLarge : qZ.xd.ModuleTrap
      }
      beforeFrame(ZZ) {
        const fZ = (0, Er.b)(this, Mg)[Mg],
          QZ = (0, Er.b)(this, Xg)[Xg];
        if (!fZ || !QZ || null !== (0, Er.b)(this, Pg)[Pg]) return;
        const {
          core: aZ
        } = this.deps, sZ = aZ.o4(ZZ);
        if (sZ < 0) return;
        const GZ = Math.floor(sZ);
        let pZ, yZ;
        try {
          pZ = fZ.step(GZ, sZ - GZ), yZ = fZ.TZZ()
        } catch (NZ) {
          return void(0, Er.b)(this, mg)[mg](NZ)
        }
        const rZ = aZ.R7(1, pZ);
        if (0 === rZ) {
          const ZZ = (0, Er.b)(this, Tg)[Tg]((ZZ => {
            ZZ.close()
          }));
          if (!ZZ) return;
          return (0, Er.b)(this, Og)[Og] ? (0, Er.b)(this, Pg)[Pg] = "drop" : (0, Er.b)(this, Dg)[Dg](), void aZ.q4(qZ.xd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), rZ, pZ).set(new Uint8Array(QZ.buffer, yZ, pZ))
      }
      follow(ZZ) {
        (0, Er.b)(this, Fg)[Fg]((fZ => {
          fZ.wZZ(ZZ)
        }))
      }
      play() {
        (0, Er.b)(this, Fg)[Fg]((ZZ => {
          ZZ.play()
        }))
      }
      pause() {
        (0, Er.b)(this, Fg)[Fg]((ZZ => {
          ZZ.pause()
        }))
      }
      seek(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Er.b)(this, Fg)[Fg]((QZ => {
          QZ.seek(ZZ, fZ)
        }))
      }
      setMark(ZZ, fZ) {
        return (0, Er.b)(this, Fg)[Fg]((QZ => {
          QZ.jZZ(ZZ, fZ)
        }))
      }
      addKeyframe(ZZ, fZ) {
        return (0, Er.b)(this, Fg)[Fg]((QZ => {
          QZ.BZZ(ZZ[0], ZZ[1], ZZ[2], fZ[0], fZ[1], fZ[2])
        }))
      }
      setKeyframe(ZZ, fZ) {
        return (0, Er.b)(this, Fg)[Fg]((QZ => {
          QZ.ZfZ(ZZ, fZ)
        }))
      }
      moveKeyframe(ZZ, fZ) {
        return (0, Er.b)(this, Fg)[Fg]((QZ => {
          QZ.ffZ(ZZ, fZ)
        }))
      }
      deleteKeyframes(ZZ, fZ) {
        return (0, Er.b)(this, Fg)[Fg]((QZ => {
          QZ.QfZ(ZZ, fZ)
        }))
      }
      crop(ZZ, fZ) {
        return null === (0, Er.b)(this, ig)[ig] && (0, Er.b)(this, Fg)[Fg]((QZ => {
          QZ.crop(ZZ, fZ)
        }))
      }
      beginSave() {
        const ZZ = (0, Er.b)(this, kg)[kg];
        if ((0, Er.b)(this, kg)[kg] = null, null !== ZZ && ZZ !== (0, Er.b)(this, Ug)[Ug]) return null;
        let fZ = 0,
          QZ = null;
        if ((0, Er.b)(this, Tg)[Tg](((ZZ, aZ) => {
            fZ = ZZ.save(), 0 !== fZ && (QZ = new Uint8Array(aZ.buffer, ZZ.afZ(), ZZ.sfZ()).slice())
          })), 0 === fZ || !QZ) return null;
        const aZ = {
          headLen: fZ,
          editState: QZ,
          givenUp: () => (0, Er.b)(this, Hg)[Hg] === aZ,
          head: (ZZ, fZ) => {
            if ((0, Er.b)(this, ig)[ig] !== aZ || !(0, Er.b)(this, Og)[Og]) return null;
            let QZ = null;
            return (0, Er.b)(this, Tg)[Tg](((aZ, sZ) => {
              const GZ = aZ.GfZ();
              0 !== GZ && ZZ >= 0 && fZ >= 0 && ZZ + fZ <= GZ && (QZ = new Uint8Array(sZ.buffer, aZ.pfZ() + ZZ, fZ))
            })), QZ
          },
          end: () => {
            if ((0, Er.b)(this, ig)[ig] !== aZ) return;
            (0, Er.b)(this, ig)[ig] = null, (0, Er.b)(this, Hg)[Hg] = null, (0, Er.b)(this, Tg)[Tg]((ZZ => {
              ZZ.yfZ()
            }));
            const ZZ = (0, Er.b)(this, Pg)[Pg];
            (0, Er.b)(this, Pg)[Pg] = null, "unload" === ZZ ? (0, Er.b)(this, Vg)[Vg]() : "drop" === ZZ && (0, Er.b)(this, Dg)[Dg]()
          }
        };
        return (0, Er.b)(this, ig)[ig] = aZ, aZ
      }
      askSave() {
        (0, Er.b)(this, kg)[kg] = (0, Er.b)(this, Ug)[Ug]
      }
      setSpeed(ZZ) {
        (0, Er.b)(this, Fg)[Fg]((fZ => {
          fZ.rfZ(ZZ)
        }))
      }
      setCameraMode(ZZ) {
        (0, Er.b)(this, Fg)[Fg]((fZ => {
          fZ.NfZ(ZZ)
        }))
      }
      close() {
        (0, Er.b)(this, Fg)[Fg]((ZZ => {
          ZZ.close()
        }))
      }
      stop() {
        (0, Er.b)(this, Eg)[Eg]++, (0, Er.b)(this, Og)[Og] && ((0, Er.b)(this, Tg)[Tg]((ZZ => {
          ZZ.close()
        })), (0, Er.b)(this, Mg)[Mg]) ? (0, Er.b)(this, Pg)[Pg] = "unload" : (0, Er.b)(this, Vg)[Vg]()
      }
    }

    function xg() {
      (0, Er.b)(this, Dg)[Dg](), (0, Er.b)(this, dg)[dg] || ((0, Er.b)(this, eg)[eg] = null, this.deps.unload())
    }

    function wg() {
      (0, Er.b)(this, Tg)[Tg]((ZZ => {
        ZZ.free()
      })), (0, Er.b)(this, Mg)[Mg] = null, (0, Er.b)(this, Xg)[Xg] = null
    }
    async function jg(ZZ, fZ) {
      return await this.deps.staleOr(ZZ, (() => {}), {
        beforeReload: fZ
      }) ? "reloading" : qZ.xd.ModuleLoad
    }

    function Bg() {
      return null !== (0, Er.b)(this, ig)[ig] && (0, Er.b)(this, Hg)[Hg] !== (0, Er.b)(this, ig)[ig]
    }

    function ZI(ZZ) {
      return null === (0, Er.b)(this, Pg)[Pg] && (0, Er.b)(this, Tg)[Tg](ZZ)
    }

    function fI(ZZ) {
      const fZ = (0, Er.b)(this, Mg)[Mg],
        QZ = (0, Er.b)(this, Xg)[Xg];
      return !(!fZ || !QZ) && (0, Er.b)(this, Rg)[Rg]((() => {
        ZZ(fZ, QZ)
      }))
    }

    function QI(ZZ) {
      if ((0, Er.b)(this, dg)[dg]) return !1;
      try {
        return ZZ(), !0
      } catch (fZ) {
        return (0, Er.b)(this, mg)[mg](fZ), !1
      }
    }

    function aI(ZZ) {
      if (!(ZZ instanceof WebAssembly.RuntimeError)) throw ZZ;
      (0, Er.b)(this, dg)[dg] = !0, (0, Er.b)(this, Mg)[Mg] = null, (0, Er.b)(this, Xg)[Xg] = null, (0, Er.b)(this, eg)[eg] = null, this.deps.crash(this.deps.markTrapped(ZZ)), this.deps.core.q4(qZ.xd.ModuleTrap)
    }
    var sI = QZ(10057),
      GI = QZ(44886);
    const pI = "[bloxd-wasm-client]";
    const yI = String(rr);

    function rI(ZZ) {
      return null === ZZ || ZZ === yI ? void 0 : ZZ
    }

    function NI(ZZ) {
      var fZ, QZ, aZ, sZ, GZ, pZ, yZ;
      switch (ZZ.what) {
        case qZ.Dd.FlyingText: {
          let fZ;
          try {
            fZ = JSON.parse(ZZ.contentJson)
          } catch (NZ) {
            return void console.warn(`${pI} a replay's flying text isn't JSON`, NZ)
          }
          rZ.l.jI("forceFlyingMiddleMessage", {
            content: fZ,
            lQ: ZZ.lQ,
            angle: ZZ.angle,
            xQ: ZZ.xQ
          });
          break
        }
        case qZ.Dd.PlayerKilled:
          (0, GI.f)({
            kind: "killed",
            body: {
              deadEId: null !== (fZ = rI(ZZ.dead)) && void 0 !== fZ ? fZ : "",
              killerEId: rI(ZZ.killer),
              withItem: null !== (QZ = ZZ.withItem) && void 0 !== QZ ? QZ : "",
              killstreak: ZZ.killstreak
            }
          });
          break;
        case qZ.Dd.Killfeed:
          (0, GI.f)({
            kind: "custom",
            body: {
              killer: {
                eId: rI(ZZ.killerId),
                name: null !== (aZ = ZZ.killerName) && void 0 !== aZ ? aZ : void 0,
                colour: null !== (sZ = ZZ.killerColour) && void 0 !== sZ ? sZ : void 0
              },
              victim: {
                eId: rI(ZZ.victimId),
                name: null !== (GZ = ZZ.victimName) && void 0 !== GZ ? GZ : void 0,
                colour: null !== (pZ = ZZ.victimColour) && void 0 !== pZ ? pZ : void 0
              },
              withItem: null !== (yZ = ZZ.withItem) && void 0 !== yZ ? yZ : ""
            }
          })
      }
    }
    const gI = "[bloxd-wasm-client]";

    function II(ZZ) {
      if (void 0 === ZZ || null === ZZ || "" === ZZ) return null;
      const fZ = Number(ZZ);
      return Number.isInteger(fZ) && fZ > rr && fZ <= 2147483647 ? fZ : null
    }

    function CI(ZZ) {
      return {
        id: II(ZZ.eId),
        name: "string" === typeof ZZ.name ? ZZ.name : null,
        colour: "string" === typeof ZZ.colour ? ZZ.colour : null
      }
    }

    function KI(ZZ) {
      const fZ = (0, hr.n)(Np.Nc.PlayerKilled, (fZ => {
          var QZ, aZ;
          const sZ = (0, zr.i)(fZ);
          if (!(0, zr.d)(sZ)) return;
          const {
            deadEId: GZ,
            killerEId: pZ,
            withItem: yZ,
            killstreak: rZ
          } = sZ;
          ZZ.recordPlayerKilled(null !== (QZ = II(GZ)) && void 0 !== QZ ? QZ : rr, null !== (aZ = II(pZ)) && void 0 !== aZ ? aZ : rr, "number" === typeof rZ ? rZ : 0, "string" === typeof yZ ? yZ : "")
        })),
        QZ = (0, hr.n)(Np.Nc.CustomKillfeed, (fZ => {
          const QZ = (0, zr.i)(fZ);
          if (!(0, zr.d)(QZ) || !(0, zr.d)(QZ.killer) || !(0, zr.d)(QZ.victim)) return;
          const {
            killer: aZ,
            victim: sZ,
            withItem: GZ
          } = QZ;
          ZZ.recordKillfeed(CI(aZ), CI(sZ), "string" === typeof GZ ? GZ : null)
        }));
      return () => {
        fZ(), QZ()
      }
    }

    function vI(ZZ) {
      let fZ = null;
      const QZ = () => {
        const {
          enableClipping: QZ,
          clipDurationSeconds: aZ
        } = Oa.e.get("clientEscMenuOptions"), sZ = `${QZ}:${aZ}`;
        sZ !== fZ && (fZ = sZ, ZZ.recorder.setPrefs(QZ, aZ))
      };
      return QZ(), (0, rZ.p)("appManagerUpdated|clientEscMenuOptions", QZ)
    }

    function uI(ZZ) {
      return !0 === ZZ.get("canRecordReplays")
    }

    function qI(ZZ) {
      return !1 === ZZ.get("canRecordReplays")
    }
    const zI = "replayModule",
      hI = "recorderModule",
      oI = 64 << 20;

    function nI(ZZ, fZ, QZ) {
      return function() {
        return ZZ.isStopped ? QZ : fZ(...arguments)
      }
    }
    const JI = {
      open: () => Promise.reject(new Error(wy.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function cI() {
      return QZ.e(91).then((() => QZ(66003)))
    }

    function bI(ZZ) {
      (0, wy.l)({
        text: ZZ,
        type: "Error"
      })
    }
    class AI {
      constructor(ZZ) {
        this.deps = ZZ, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: fZ,
          api: aZ,
          core: sZ
        } = ZZ, GZ = () => ZZ.memory().buffer, yZ = () => fZ.isStopped ? null : fZ.rings.cmd, rZ = nI(fZ, ((ZZ, fZ) => sZ.R7(ZZ, fZ)), 0), NZ = () => sZ.Z2();
        let gZ = null;
        this.replay = new lg({
          core: {
            o4: nI(fZ, (ZZ => sZ.o4(ZZ)), -1),
            R7: rZ,
            Z2: NZ,
            q4: nI(fZ, (ZZ => {
              sZ.q4(ZZ)
            }), void 0)
          },
          coreBuffer: GZ,
          load: async () => (gZ = await QZ.e(92).then((() => QZ(66012))), gZ.loadReplayModule()),
          unload: () => {
            var ZZ;
            null === (ZZ = gZ) || void 0 === ZZ || ZZ.unloadReplayModule()
          },
          markTrapped: ZZ => gZ ? gZ.markReplayTrapped(ZZ) : new Error(String(ZZ)),
          staleOr: (fZ, QZ, aZ) => ZZ.staleOr(zI, fZ, QZ, aZ),
          crash: fZ => {
            ZZ.reportFault(zI, fZ)
          }
        });
        let IZ = null;
        const CZ = () => {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = IZ) || void 0 === fZ ? void 0 : fZ.recorderMemoryBytes()) && void 0 !== ZZ ? ZZ : 0
        };
        this.recorder = new mN({
          core: {
            G9: nI(fZ, (ZZ => sZ.G9(ZZ)), 0),
            J9: nI(fZ, (ZZ => sZ.J9(ZZ)), 0),
            R7: rZ,
            Z2: NZ
          },
          coreCommand: (ZZ, fZ) => {
            var QZ, aZ;
            return null !== (QZ = null === (aZ = yZ()) || void 0 === aZ ? void 0 : aZ.writeCmd(ZZ, 0, fZ)) && void 0 !== QZ && QZ
          },
          coreBuffer: GZ,
          load: async () => (IZ = await cI(), IZ.loadRecorderModule()),
          prefetch: () => {
            cI().then((ZZ => ZZ.prefetchRecorderModule())).catch((ZZ => {
              console.warn(`${gI} the recorder module didn't prefetch, so a save loads it:`, ZZ)
            }))
          },
          unload: () => {
            var ZZ;
            null === (ZZ = IZ) || void 0 === ZZ || ZZ.unloadRecorderModule()
          },
          markTrapped: ZZ => IZ ? IZ.markRecorderTrapped(ZZ) : new Error(String(ZZ)),
          memoryBytes: CZ,
          staleOr: (fZ, QZ) => ZZ.staleOr(hI, fZ, QZ),
          crash: fZ => {
            ZZ.reportFault(hI, fZ)
          },
          allowed: () => uI(ZZ.options),
          loadsAhead: () => !qI(ZZ.options) && (0, Zr.e)(),
          loaded: (ZZ, fZ, QZ) => {
            (0, my.M)({
              cause: ZZ,
              phase: fZ,
              ms: QZ
            })
          },
          failed: ZZ => {
            this.runtime.recorder.stopped(), bI(ZZ)
          },
          events: (ZZ, fZ) => {
            this.runtime.recorderEvents(ZZ, fZ)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: bI,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            uZ()
          }
        });
        const KZ = new yr({
          core: {
            e_: nI(fZ, (ZZ => sZ.e_(ZZ)), 0),
            f4: nI(fZ, (() => {
              sZ.f4()
            }), void 0),
            rv: nI(fZ, (() => sZ.rv()), 0),
            W4: nI(fZ, (() => sZ.W4()), 0)
          },
          buffer: GZ,
          apiView: () => aZ.apiView,
          cmd: yZ,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Lg({
          api: aZ,
          cmd: yZ,
          loadHook: Sg,
          onError: ZZ => {
            console.warn(`${gI} the recorded game's replay hooks:`, ZZ)
          }
        });
        let vZ = null;
        const uZ = () => {
            var ZZ;
            const fZ = (0, fr.f)(qZ.recorder.current, this.recorder.busy, CZ()),
              QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.recState) && void 0 !== ZZ ? ZZ : null;
            QZ !== vZ && (vZ = QZ, (0, By.$)())
          },
          qZ = new qr({
            client: KZ,
            buffer: GZ,
            setHoldDraws: ZZ => {
              fZ.setHoldDraws(ZZ)
            },
            notify: wy.l,
            onRecorderState: () => {
              var ZZ;
              null === (ZZ = (0, fr.j)()) || void 0 === ZZ || ZZ.recorderChanged(), uZ()
            },
            onViewerChange: () => {
              var ZZ;
              null === (ZZ = (0, fr.j)()) || void 0 === ZZ || ZZ.viewerChanged()
            },
            onReplayOption: fZ => {
              ! function(ZZ, fZ) {
                var QZ, aZ;
                const sZ = Np.Qb[fZ.key];
                if (void 0 === sZ) return;
                let GZ = null !== (QZ = fZ.value) && void 0 !== QZ ? QZ : JSON.parse(JSON.stringify(null !== (aZ = sI.c[sZ]) && void 0 !== aZ ? aZ : null));
                if (null !== fZ.value && fZ.key < Np.sc.Environment && "string" === typeof GZ) try {
                  GZ = JSON.parse(GZ)
                } catch (pZ) {
                  return void console.warn(`${pI} a replay's ${sZ} isn't JSON`, pZ)
                }
                ZZ.applyNewClientOptions({
                  [sZ]: GZ
                })
              }(ZZ.options, fZ)
            },
            onReplayUiEvent: NI,
            onReplayOpened: fZ => {
              this.entityHooks.opened((0, pZ.Lb)(fZ)), ZZ.replayShaderPack(fZ)
            },
            meshPending: () => {
              var ZZ, QZ;
              return null !== (ZZ = null === (QZ = fZ.lastHeader) || void 0 === QZ ? void 0 : QZ.renderPending) && void 0 !== ZZ ? ZZ : 0
            },
            viewerOpen: jy.d,
            download: ZZ => {
              (0, ly.g)(ZZ)
            },
            canDownload: ly.f
          });
        this.runtime = qZ, aZ.replay = qZ.sink, (0, fr.z)(qZ, {
          memoryBytes: CZ,
          busy: () => this.recorder.busy
        });
        const zZ = new Jr({
          live: () => {
            var ZZ;
            return !fZ.isStopped && !0 === (null === (ZZ = qZ.currentViewer) || void 0 === ZZ ? void 0 : ZZ.inPlayback)
          },
          cmd: yZ,
          dragScale: Xr
        });
        var hZ, oZ, nZ;
        this.freecam = zZ, (0, fr.w)(zZ), this.recordedOptions = function(ZZ, fZ) {
          const QZ = Np.Qb,
            aZ = QZ.map(((QZ, aZ) => fZ.subscribe(QZ, (fZ => {
              ZZ.setOption(aZ, fZ)
            }))));
          return {
            sendAll() {
              ZZ.setAllOptions(QZ.map((ZZ => fZ.get(ZZ))))
            },
            stop() {
              for (const ZZ of aZ) ZZ()
            }
          }
        }(qZ.recorder, ZZ.options), this.stops = [(0, Jp.l)((ZZ => {
          zZ.flush();
          try {
            this.replay.beforeFrame(ZZ)
          } catch (fZ) {
            this.deps.reportFault("replayFrame", fZ)
          }
        })), (0, Jp.B)(((ZZ, fZ) => {
          try {
            this.recorder.afterFrame(), fZ && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (QZ) {
            this.deps.reportFault("recorderFrame", QZ)
          }
          try {
            qZ.afterFrame(ZZ)
          } catch (QZ) {
            this.deps.reportFault("replayRuntime", QZ)
          }
        })), vI(qZ), (hZ = ZZ.options, oZ = () => {
          this.recorder.gateOpened()
        }, nZ = () => {
          this.recorder.gateClosed()
        }, hZ.subscribe("canRecordReplays", (() => {
          uI(hZ) ? oZ() : qI(hZ) && nZ()
        }))), () => {
          this.recordedOptions.stop()
        }, KI(qZ.recorder), (0, or.h)((ZZ => {
          let {
            action: fZ,
            down: QZ
          } = ZZ;
          var aZ;
          QZ && (null === (aZ = (0, fr.j)()) || void 0 === aZ || aZ.keyDown(fZ))
        }))];
        const JZ = () => {
          const ZZ = qZ.currentViewer;
          return !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isOpen) ? ZZ : null
        };
        (0, xy.d)({
          open: (ZZ, fZ) => this.open(ZZ, fZ),
          replayKey: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = JZ()) || void 0 === fZ ? void 0 : fZ.id) && void 0 !== ZZ ? ZZ : null
          },
          maxBytes: oI,
          saveRefusal: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = JZ()) || void 0 === fZ ? void 0 : fZ.saveRefusal) && void 0 !== ZZ ? ZZ : null
          },
          encode: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = JZ()) || void 0 === fZ ? void 0 : fZ.save()) && void 0 !== ZZ ? ZZ : Promise.resolve(null)
          },
          fileHandle: () => {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = qZ.currentViewer) || void 0 === fZ ? void 0 : fZ.fileHandle) && void 0 !== ZZ ? ZZ : null
          },
          markSaved: (ZZ, fZ) => {
            var QZ;
            null === (QZ = qZ.currentViewer) || void 0 === QZ || QZ.markSaved(ZZ, fZ)
          }
        })
      }
      netEvent(ZZ) {
        if ("connection" === ZZ.type)
          if (ZZ.phase === qZ.X.Activated) {
            this.activeConn = ZZ.conn;
            const fZ = this.deps.sessionInfo(ZZ.conn);
            null !== fZ && (this.runtime.activated({
              lobbyType: (0, dZ.r)(fZ.lobbyName),
              gameNameWithVariation: fZ.gameNameWithVariation,
              lobbyName: fZ.lobbyName
            }), this.recordedOptions.sendAll())
          } else ZZ.phase !== qZ.X.Left && ZZ.phase !== qZ.X.Closed || ZZ.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ZZ of this.stops) ZZ();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, fr.r)() === this.runtime && (0, fr.z)(null), (0, fr.n)() === this.freecam && (0, fr.w)(null), (0, xy.d)(JI), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ZZ, fZ) {
        const {
          running: QZ
        } = this.deps;
        if (QZ.isStopped) throw new Error(wy.e.coreStopped.text);
        if (ZZ.byteLength > oI) throw new Error(wy.e.cantOpen.text);
        const aZ = performance.now();
        let sZ;
        try {
          sZ = await async function(ZZ) {
            const fZ = await ZZ.loadViewer();
            return fZ.inPlayback || (0, Jp.N)().leaveGame(null), fZ
          }(this.runtime)
        } catch (GZ) {
          throw console.warn(`${gI} the replay viewer didn't load`, GZ), new Error(wy.e.viewerLoadFailed.text)
        }
        if (QZ.isStopped) throw new Error(wy.e.coreStopped.text);
        await sZ.open(ZZ, fZ), (0, my.O)(performance.now() - aZ)
      }
    }
    var WI = QZ(42129),
      SI = QZ(42205),
      LI = QZ(44739),
      eI = QZ(44838),
      MI = QZ(3420),
      XI = QZ(44760);
    class dI extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class EI extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${LI.b} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function tI(ZZ) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const fZ = URL.createObjectURL(new Blob([ZZ], {
        type: "text/javascript"
      }));
      let QZ;
      try {
        QZ = new Worker(fZ)
      } catch (aZ) {
        throw URL.revokeObjectURL(fZ), aZ
      }
      return {
        worker: QZ,
        stop: () => {
          QZ.terminate(), URL.revokeObjectURL(fZ)
        }
      }
    }
    const iI = new class {
        constructor() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tI;
          this.start = ZZ, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(ZZ, fZ) {
          return new Promise(((QZ, aZ) => {
            let sZ;
            try {
              var GZ;
              sZ = null !== (GZ = this.running) && void 0 !== GZ ? GZ : this.started()
            } catch (rZ) {
              return void aZ(rZ)
            }
            const pZ = this.nextJob++;
            this.jobs.set(pZ, {
              resolve: QZ,
              reject: aZ
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const yZ = ZZ.slice();
            sZ.worker.postMessage({
              job: pZ,
              png: yZ.buffer,
              maxSide: fZ
            }, [yZ.buffer])
          }))
        }
        started() {
          const ZZ = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return ZZ.worker.onmessage = ZZ => {
            this.answered(ZZ.data)
          }, ZZ.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, ZZ.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = ZZ, ZZ
        }
        answered(ZZ) {
          const fZ = null !== ZZ && void 0 !== ZZ ? ZZ : {},
            QZ = "number" === typeof fZ.job ? this.jobs.get(fZ.job) : void 0;
          if (void 0 === QZ) return;
          this.jobs.delete(fZ.job);
          const {
            width: aZ,
            height: sZ,
            texels: GZ
          } = fZ;
          "number" === typeof aZ && "number" === typeof sZ && GZ instanceof Uint8Array && GZ.length === aZ * sZ && aZ > 0 ? QZ.resolve({
            texels: GZ,
            width: aZ,
            height: sZ
          }) : QZ.reject(new Error("string" === typeof fZ.error ? fZ.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(ZZ) {
          const fZ = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const QZ = [...this.jobs.values()];
          this.jobs.clear();
          for (const aZ of QZ) aZ.reject(null !== ZZ && void 0 !== ZZ ? ZZ : new Error("the R8 texels worker stopped"));
          null === fZ || void 0 === fZ || fZ.stop()
        }
      },
      HI = {
        takes: LI.K,
        decode: (ZZ, fZ) => iI.decode(ZZ, fZ),
        register: ZZ => {
          let {
            texels: fZ,
            width: QZ,
            height: aZ
          } = ZZ;
          return (0, LI.A)(fZ, QZ, aZ)
        }
      },
      PI = new Set;

    function UI(ZZ, fZ) {
      const QZ = fZ instanceof Error ? fZ.message : String(fZ);
      !PI.has(QZ) && PI.size < 4 && (PI.add(QZ), console.warn(`skyTexels: ${ZZ} didn't decode to R8 texels; the stars load as bitmaps`, fZ))
    }
    const kI = [1e3, 3e3, 9e3];
    class VI {
      constructor(ZZ) {
        this.host = ZZ, this.sets = new Map, this.table = [], this.generation = 0, this.Jv = !1
      }
      onEvent(ZZ) {
        const fZ = function(ZZ) {
          if (ZZ.byteLength !== qZ.Nd) return null;
          const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
          return {
            want: fZ.getUint16(0, !0),
            release: fZ.getUint16(2, !0)
          }
        }(ZZ);
        fZ && !this.Jv && (fZ.release !== qZ.Pd && this.release(fZ.release), fZ.want !== qZ.Pd && this.want(fZ.want))
      }
      reset(ZZ) {
        if (!this.Jv) {
          for (const [ZZ, fZ] of this.sets) "ready" === fZ.state && this.releaseAll(fZ.distinct), this.sets.delete(ZZ);
          this.table = ZZ, this.generation++
        }
      }
      dispose() {
        if (this.Jv) return;
        this.Jv = !0, this.generation++, this.table = [];
        const ZZ = [...this.sets.values()];
        this.sets.clear();
        let fZ = null;
        for (const aZ of ZZ)
          for (const ZZ of "ready" === aZ.state ? aZ.distinct : []) try {
            this.host.jT(ZZ)
          } catch (QZ) {
            fZ ??= {
              error: QZ
            }
          }
        if (fZ) throw fZ.error
      }
      isReady(ZZ) {
        var fZ;
        return "ready" === (null === (fZ = this.sets.get(ZZ)) || void 0 === fZ ? void 0 : fZ.state)
      }
      want(ZZ) {
        const fZ = this.sets.get(ZZ);
        if ("loading" === (null === fZ || void 0 === fZ ? void 0 : fZ.state)) return fZ.wanted = !0, void this.capAnswer(ZZ, fZ);
        if ("ready" === (null === fZ || void 0 === fZ ? void 0 : fZ.state)) return void this.host.sendReady(YI(ZZ, fZ.images, fZ.size));
        const QZ = this.table[ZZ];
        if (!QZ || 1 !== QZ.urls.length && QZ.urls.length !== Np.Hc.CubeFaces) return this.host.sendReady(OI(ZZ)), void this.host.onLoadFailed(ZZ, "", new Error(`no image set ${ZZ}`));
        const aZ = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ZZ, aZ), this.load(ZZ, QZ, aZ, this.generation, 0), this.capAnswer(ZZ, aZ)
      }
      capAnswer(ZZ, fZ) {
        this.host.wait(4e3, (() => {
          this.sets.get(ZZ) === fZ && fZ.wanted && this.host.sendReady(OI(ZZ))
        }))
      }
      load(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = [...new Set(fZ.urls)];
        Promise.allSettled(GZ.map((ZZ => this.host.loadImage(ZZ, fZ)))).then((pZ => {
          const yZ = pZ.flatMap((ZZ => "fulfilled" === ZZ.status ? [ZZ.value] : [])),
            rZ = aZ === this.generation && this.sets.get(ZZ) === QZ,
            NZ = pZ.findIndex((ZZ => "rejected" === ZZ.status));
          if (!rZ || !QZ.wanted) return this.Jv ? void this.releaseAfterDispose(yZ.map(DI)) : (this.releaseAll(yZ.map(DI)), void(rZ && this.sets.delete(ZZ)));
          NZ < 0 ? this.loaded(ZZ, fZ, GZ, yZ) : (this.releaseAll(yZ.map(DI)), this.host.sendReady(OI(ZZ)), sZ < kI.length ? this.host.wait(kI[sZ], (() => {
            aZ === this.generation && this.sets.get(ZZ) === QZ && (QZ.wanted ? this.load(ZZ, fZ, QZ, aZ, sZ + 1) : this.sets.delete(ZZ))
          })) : (this.sets.delete(ZZ), this.host.onLoadFailed(ZZ, GZ[NZ], pZ[NZ].reason)))
        }))
      }
      loaded(ZZ, fZ, QZ, aZ) {
        const [sZ] = aZ, GZ = [sZ.width, sZ.height], pZ = aZ.every((ZZ => ZZ.width === GZ[0] && ZZ.height === GZ[1])), yZ = fZ.urls.length === Np.Hc.CubeFaces;
        if (!pZ || GZ[0] <= 0 || GZ[1] <= 0 || GZ[0] > 65535 || GZ[1] > 65535 || yZ && GZ[0] !== GZ[1]) {
          this.releaseAll(aZ.map(DI)), this.sets.delete(ZZ), this.host.sendReady(OI(ZZ));
          const QZ = aZ.map((ZZ => `${ZZ.width}x${ZZ.height}`));
          return void this.host.onLoadFailed(ZZ, fZ.urls[0], new Error(`set ${ZZ}'s images can't make its texture: ${QZ.join(", ")}`))
        }
        const rZ = fZ.urls.map((ZZ => aZ[QZ.indexOf(ZZ)].id)),
          NZ = aZ.map(DI);
        this.sets.set(ZZ, {
          state: "ready",
          images: rZ,
          distinct: NZ,
          size: GZ
        }), this.host.sendReady(YI(ZZ, rZ, GZ))
      }
      release(ZZ) {
        const fZ = this.sets.get(ZZ);
        "loading" === (null === fZ || void 0 === fZ ? void 0 : fZ.state) ? fZ.wanted = !1: "ready" === (null === fZ || void 0 === fZ ? void 0 : fZ.state) && (this.releaseAll(fZ.distinct), this.sets.delete(ZZ))
      }
      releaseAll(ZZ) {
        for (const fZ of ZZ) this.host.jT(fZ)
      }
      releaseAfterDispose(ZZ) {
        for (const fZ of ZZ) try {
          this.host.jT(fZ)
        } catch {}
      }
    }

    function DI(ZZ) {
      return ZZ.id
    }

    function YI(ZZ, fZ, QZ) {
      const aZ = new Uint8Array(Np.Hc.SkyImagesReadyBytes),
        sZ = new DataView(aZ.buffer);
      return sZ.setUint16(0, ZZ, !0), sZ.setUint16(2, fZ.length, !0), sZ.setUint16(4, QZ[0], !0), sZ.setUint16(6, QZ[1], !0), fZ.slice(0, Np.Hc.CubeFaces).forEach(((ZZ, fZ) => {
        sZ.setUint32(8 + 4 * fZ, ZZ, !0)
      })), aZ
    }

    function OI(ZZ) {
      const fZ = new Uint8Array(Np.Hc.SkyImagesReadyBytes),
        QZ = new DataView(fZ.buffer);
      return QZ.setUint16(0, ZZ, !0), QZ.setUint16(2, Np.Hc.Failed, !0), fZ
    }
    const FI = new class {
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
      request(ZZ, fZ) {
        let {
          downloads: QZ = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((aZ, sZ) => {
          const GZ = {
              resolve: aZ,
              reject: sZ
            },
            pZ = this.byKey.get(ZZ);
          if (void 0 !== pZ) {
            var yZ;
            const fZ = pZ.request,
              aZ = QZ && (null !== (yZ = this.olderByKey.get(ZZ)) && void 0 !== yZ ? yZ : 0) >= 1;
            if ("waiting" === pZ.state || "running" === pZ.state || aZ) return pZ.request = GZ, void(null === fZ || void 0 === fZ || fZ.reject(new dI));
            pZ.request = null, pZ.older = !0, this.countOlder(ZZ, 1), null === fZ || void 0 === fZ || fZ.reject(new dI)
          }
          const rZ = {
            key: ZZ,
            state: "waiting",
            make: fZ,
            request: GZ,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(ZZ, rZ), this.waiting.push(rZ), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(ZZ) {
        let fZ;
        ZZ.state = "running", this.inSlots.add(ZZ), ZZ.slotTimer = setTimeout((() => {
          ZZ.slotTimer = null, ZZ.state = "overdue", this.freeOverdueSlots()
        }), XI.d), ZZ.abandonTimer = setTimeout((() => {
          ZZ.abandonTimer = null, this.leave(ZZ), ZZ.state = "abandoned";
          const fZ = ZZ.request;
          ZZ.request = null, null === fZ || void 0 === fZ || fZ.reject(new EI), this.freeOverdueSlots()
        }), LI.b);
        try {
          fZ = ZZ.make()
        } catch (QZ) {
          fZ = Promise.reject(QZ)
        }
        fZ.then((fZ => {
          this.settle(ZZ, fZ, null)
        }), (fZ => {
          this.settle(ZZ, null, fZ)
        }))
      }
      leave(ZZ) {
        this.inSlots.delete(ZZ), "hung" === ZZ.state && this.hung--
      }
      countOlder(ZZ, fZ) {
        var QZ;
        const aZ = (null !== (QZ = this.olderByKey.get(ZZ)) && void 0 !== QZ ? QZ : 0) + fZ;
        aZ > 0 ? this.olderByKey.set(ZZ, aZ) : this.olderByKey.delete(ZZ)
      }
      freeOverdueSlots() {
        for (const ZZ of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === ZZ.state && (this.inSlots.delete(ZZ), ZZ.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(ZZ, fZ, QZ) {
        for (const GZ of [ZZ.slotTimer, ZZ.abandonTimer]) null !== GZ && clearTimeout(GZ);
        ZZ.slotTimer = null, ZZ.abandonTimer = null, this.leave(ZZ), ZZ.older && this.countOlder(ZZ.key, -1);
        const aZ = this.byKey.get(ZZ.key);
        aZ === ZZ && this.byKey.delete(ZZ.key);
        const sZ = ZZ.request;
        if (ZZ.request = null, null === fZ) null === sZ || void 0 === sZ || sZ.reject(QZ);
        else if (null !== sZ) sZ.resolve(fZ);
        else if (void 0 !== aZ && aZ !== ZZ && null !== aZ.request) {
          const QZ = aZ.request;
          aZ.request = null, "waiting" === aZ.state && (this.waiting.splice(this.waiting.indexOf(aZ), 1), this.byKey.delete(ZZ.key)), QZ.resolve(fZ)
        } else fZ.close();
        this.freeOverdueSlots()
      }
    };
    async function TI(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HI;
      const {
        orientation: aZ
      } = fZ;
      let sZ, GZ;
      try {
        sZ = await (0, MI.v)(ZZ)
      } catch (yZ) {
        throw new LI.c("fetch", ZZ, {
          cause: yZ
        })
      }
      if (!0 === fZ.r8 && "none" === aZ && QZ.takes()) {
        const fZ = await async function(ZZ, fZ, QZ, aZ) {
          let sZ;
          try {
            sZ = await aZ.decode(ZZ, QZ)
          } catch (pZ) {
            return UI(fZ, pZ), null
          }
          const GZ = aZ.register(sZ);
          return null === GZ ? (UI(fZ, new Error("the renderer no longer takes R8 texels")), null) : {
            id: GZ,
            width: sZ.width,
            height: sZ.height
          }
        }(sZ, ZZ, 1024, QZ);
        if (null !== fZ) return fZ
      }
      try {
        GZ = await FI.request({}, (() => mI(sZ, aZ)))
      } catch (yZ) {
        throw new LI.c("decode", ZZ, {
          cause: yZ
        })
      }
      const pZ = sZ.byteLength <= GZ.width * GZ.height * 4 ? sZ : null;
      return {
        id: (0, LI.x)(GZ, null !== pZ && void 0 !== pZ ? pZ : new Uint8Array(0), RI(pZ, ZZ, aZ), ZZ),
        width: GZ.width,
        height: GZ.height
      }
    }

    function RI(ZZ, fZ, QZ) {
      const aZ = {};
      return () => FI.request(aZ, (async () => mI(null !== ZZ && void 0 !== ZZ ? ZZ : await (0, MI.v)(fZ), QZ)), {
        downloads: null === ZZ
      })
    }
    async function mI(ZZ, fZ) {
      const QZ = new Blob([ZZ.slice()]);
      let aZ = await createImageBitmap(QZ, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: fZ
      });
      const sZ = 1024 / Math.max(aZ.width, aZ.height);
      if (sZ < 1) {
        const ZZ = aZ;
        try {
          aZ = await createImageBitmap(ZZ, {
            resizeWidth: Math.max(1, Math.round(ZZ.width * sZ)),
            resizeHeight: Math.max(1, Math.round(ZZ.height * sZ)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          ZZ.close()
        }
      }
      return aZ
    }
    var lI = QZ(3085),
      xI = QZ(39445),
      wI = (QZ(979), QZ(6416));
    const jI = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function BI(ZZ) {
      return ZZ.map((ZZ => ZZ.replace(jI, "/textures/skyBoxes/$1/1024/$2")))
    }
    const ZC = lI.i.length,
      fC = new Set([...lI.i, "earth"]);

    function QC(ZZ) {
      const fZ = [],
        QZ = [],
        aZ = (ZZ, aZ) => {
          if ("custom" === aZ.type) {
            QZ.push({
              id: ZZ,
              kind: Np.Hc.KindCustom,
              set: fZ.length,
              earth: null
            });
            const sZ = [aZ.px, aZ.py, aZ.pz, aZ.nx, aZ.ny, aZ.nz];
            fZ.push({
              urls: BI(sZ),
              orientation: "none"
            })
          } else QZ.push({
            id: ZZ,
            kind: Np.Hc.KindEarth,
            set: 0,
            earth: aZ
          })
        };
      lI.i.forEach(((fZ, QZ) => {
        var sZ;
        aZ(QZ, null !== (sZ = aC(ZZ[fZ])) && void 0 !== sZ ? sZ : xI.i[fZ])
      }));
      const sZ = aC(ZZ.earth);
      "earth" === (null === sZ || void 0 === sZ ? void 0 : sZ.type) && aZ(ZC, sZ);
      const GZ = new TextEncoder,
        pZ = [],
        yZ = [];
      for (const [KZ, vZ] of Object.entries(ZZ)) {
        const ZZ = fC.has(KZ) ? null : aC(vZ);
        if (null === ZZ) continue;
        const fZ = GZ.encode(KZ);
        fZ.length > 255 ? yZ.push(`Ignoring texture pack skybox ${KZ}, whose name is over 255 bytes`) : pZ.length === Np.Hc.MaxAdded ? yZ.push(`Ignoring texture pack skybox ${KZ}, past the ${Np.Hc.MaxAdded} skies a pack can add`) : (pZ.push(fZ), aZ(Np.Hc.AddedId, ZZ))
      }
      const rZ = fZ.length;
      fZ.push({
        urls: xI.c.map((ZZ => xI.f + ZZ)),
        orientation: "none",
        r8: !0
      }), fZ.push({
        urls: [xI.h],
        orientation: "flipY"
      }), fZ.push({
        urls: [xI.b],
        orientation: "flipY"
      });
      const NZ = Np.Hc.SkyTableHeaderBytes + QZ.length * Np.Hc.SkyTableEntryBytes,
        gZ = new Uint8Array(NZ + pZ.reduce(((ZZ, fZ) => ZZ + 1 + fZ.length), 0)),
        IZ = new DataView(gZ.buffer);
      IZ.setUint16(0, rZ, !0), IZ.setUint16(2, rZ + 1, !0), IZ.setUint16(4, rZ + 2, !0), IZ.setUint16(6, QZ.length, !0), QZ.forEach(((ZZ, fZ) => {
        const QZ = Np.Hc.SkyTableHeaderBytes + fZ * Np.Hc.SkyTableEntryBytes;
        IZ.setUint16(QZ, ZZ.id, !0), IZ.setUint8(QZ + 2, ZZ.kind);
        const aZ = QZ + 4;
        ZZ.earth ? function(ZZ, fZ, QZ) {
          const aZ = ZZ;
          let sZ = 0,
            GZ = 0;
          for (const [pZ, yZ] of sC) {
            const ZZ = aZ[pZ];
            "number" === typeof ZZ && Number.isFinite(ZZ) && (fZ.setFloat32(QZ + 4 * yZ, ZZ, !0), sZ |= 1 << yZ)
          }
          for (const [pZ, yZ, rZ] of GC) {
            const ZZ = aZ[pZ];
            Array.isArray(ZZ) && 3 === ZZ.length && ZZ.every((ZZ => "number" === typeof ZZ && Number.isFinite(ZZ))) && (ZZ.forEach(((ZZ, aZ) => {
              fZ.setFloat32(QZ + rZ + 4 * aZ, ZZ, !0)
            })), sZ |= yZ)
          }
          pC.forEach(((ZZ, GZ) => {
            let [pZ, yZ] = ZZ;
            const rZ = aZ[pZ];
            "number" === typeof rZ && Number.isFinite(rZ) && (fZ.setFloat32(QZ + Np.R.CameraOffsetAt + 4 * GZ, rZ, !0), sZ |= yZ)
          }));
          for (const [pZ, yZ] of yC) {
            const ZZ = aZ[pZ];
            null !== ZZ && void 0 !== ZZ && (sZ |= yZ, ZZ && (GZ |= yZ >>> 14))
          }
          fZ.setUint32(QZ + Np.R.PresentAt, sZ, !0), fZ.setUint8(QZ + Np.R.FlagsAt, GZ)
        }(ZZ.earth, IZ, aZ) : IZ.setUint16(aZ, ZZ.set, !0)
      }));
      let CZ = NZ;
      for (const KZ of pZ) gZ[CZ] = KZ.length, gZ.set(KZ, CZ + 1), CZ += 1 + KZ.length;
      return {
        payload: gZ,
        sets: fZ,
        leftOut: yZ
      }
    }

    function aC(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ) return null;
      const fZ = ZZ;
      if ("earth" === fZ.type) return ZZ;
      return "custom" === fZ.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ZZ => {
        const QZ = fZ[ZZ];
        return "string" === typeof QZ && QZ.length > 0
      })) ? ZZ : null
    }
    const sC = [
        ["inclination", Np.R.Inclination],
        ["turbidity", Np.R.Turbidity],
        ["luminance", Np.R.Luminance],
        ["rayleigh", Np.R.Rayleigh],
        ["mieCoefficient", Np.R.MieCoefficient],
        ["mieDirectionalG", Np.R.MieDirectionalG],
        ["distance", Np.R.Distance],
        ["azimuth", Np.R.Azimuth]
      ],
      GC = [
        ["sunPosition", Np.R.SunPosition, Np.R.SunPositionAt],
        ["up", Np.R.Up, Np.R.UpAt],
        ["vertexTint", Np.R.VertexTint, Np.R.VertexTintAt]
      ],
      pC = [
        ["xCameraOffset", Np.R.CameraOffsetX],
        ["yCameraOffset", Np.R.CameraOffsetY],
        ["zCameraOffset", Np.R.CameraOffsetZ]
      ],
      yC = [
        ["useSunPosition", Np.R.UseSunPosition],
        ["dithering", Np.R.Dithering],
        ["infiniteDistance", Np.R.InfiniteDistance]
      ];

    function rC(ZZ, fZ, QZ) {
      const aZ = new gC({
        writeCmd: ZZ,
        warn: fZ,
        followPack: NC(QZ, fZ)
      });
      return aZ.start(), aZ
    }

    function NC(ZZ, fZ) {
      return QZ => {
        let aZ = () => {};
        const sZ = ZZ((ZZ => {
          aZ(), aZ = () => {}, null !== ZZ ? aZ = ZZ.subscribe((ZZ => {
            QZ(function(ZZ, fZ, QZ) {
              if ("object" !== typeof ZZ || null === ZZ) return null;
              const aZ = ZZ.skyBoxes;
              if ("object" !== typeof aZ || null === aZ) return null;
              if ("player" === fZ) return aZ;
              return Object.fromEntries(Object.entries(aZ).filter((ZZ => {
                let [fZ, aZ] = ZZ;
                return !! function(ZZ) {
                  if ("object" !== typeof ZZ || null === ZZ) return !1;
                  return "earth" === ZZ.type || Object.entries(ZZ).every((ZZ => {
                    let [fZ, QZ] = ZZ;
                    return "type" === fZ || ("" === (aZ = QZ) || null !== function(ZZ) {
                      var fZ, QZ, aZ;
                      return "string" !== typeof ZZ ? null : null !== (fZ = null === (QZ = IC.exec(ZZ)) || void 0 === QZ || null === (aZ = QZ.groups) || void 0 === aZ ? void 0 : aZ.base64) && void 0 !== fZ ? fZ : null
                    }(aZ));
                    var aZ
                  }))
                }(aZ) || (QZ(`Ignoring texture pack skybox ${fZ}, whose faces are not all data URLs`, null), !1)
              })))
            }(ZZ.pack, null === ZZ.gameSource ? "player" : "customGame", fZ))
          })) : QZ(null)
        }));
        return () => {
          sZ(), aZ()
        }
      }
    }
    class gC {
      constructor(ZZ) {
        var fZ, QZ, aZ;
        this.host = ZZ, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Jv = !1, this.wait = null !== (fZ = ZZ.wait) && void 0 !== fZ ? fZ : (ZZ, fZ) => {
          setTimeout(fZ, ZZ)
        }, this.loader = new VI({
          loadImage: null !== (QZ = ZZ.loadImage) && void 0 !== QZ ? QZ : TI,
          jT: null !== (aZ = ZZ.jT) && void 0 !== aZ ? aZ : LI.G,
          sendReady: ZZ => {
            this.queue.push({
              kind: Np.Hc.SkyImagesReady,
              payload: ZZ
            })
          },
          onLoadFailed: (fZ, QZ, aZ) => {
            ZZ.warn(`sky image set ${fZ} (${QZ}) didn't load: the last sky stays`, aZ)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(eI.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((ZZ => {
          this.write(null !== ZZ && void 0 !== ZZ ? ZZ : {})
        }))
      }
      onEvent(ZZ) {
        this.loader.onEvent(ZZ)
      }
      drain() {
        if (0 === this.queue.length) return;
        let ZZ = 0;
        for (; ZZ < this.queue.length && this.host.writeCmd(this.queue[ZZ].kind, 0, this.queue[ZZ].payload);) ZZ++;
        ZZ > 0 && this.queue.splice(0, ZZ)
      }
      dispose() {
        this.Jv = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ZZ) {
        if (this.Jv) return;
        const fZ = QC(ZZ);
        if (!(this.written && (QZ = this.written, aZ = fZ, QZ.payload.length === aZ.payload.length && QZ.payload.every(((ZZ, fZ) => ZZ === aZ.payload[fZ])) && QZ.sets.length === aZ.sets.length && QZ.sets.every(((ZZ, fZ) => {
            const QZ = aZ.sets[fZ];
            return ZZ.orientation === QZ.orientation && ZZ.urls.length === QZ.urls.length && ZZ.urls.every(((ZZ, fZ) => ZZ === QZ.urls[fZ]))
          }))))) {
          var QZ, aZ;
          for (const ZZ of fZ.leftOut) this.host.warn(ZZ, null);
          this.written = fZ, this.loader.reset(fZ.sets), this.queue = this.queue.filter((ZZ => ZZ.kind !== Np.Hc.SkyImagesReady)), this.queue.push({
            kind: Np.Hc.SkyTable,
            payload: fZ.payload
          })
        }
      }
    }
    const IC = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var CC = QZ(3959);

    function KC(ZZ, fZ) {
      return 1e3 / ZZ >= .85 * fZ
    }

    function vC(ZZ) {
      return null !== ZZ && ZZ >= 48
    }

    function uC(ZZ) {
      return 1e3 / (vC(ZZ) ? ZZ : 60)
    }
    const qC = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function zC(ZZ, fZ) {
      let {
        busyMs: QZ,
        frameMs: aZ
      } = ZZ;
      if (QZ / fZ < .9) return null;
      const sZ = aZ - QZ;
      return QZ / aZ >= .85 || sZ < 3 ? "main_saturated" : sZ < fZ + 2 ? "main_partial" : null
    }

    function hC(ZZ, fZ) {
      let {
        busyMs: QZ,
        frameMs: aZ
      } = ZZ;
      return QZ / fZ <= .6 || aZ - QZ >= fZ + 6 ? "downstream" : "unclear"
    }

    function oC(ZZ) {
      let {
        frameMs: fZ,
        refreshHz: QZ,
        windowRefreshHz: aZ,
        slowFrames: sZ
      } = ZZ;
      if (null === fZ) return "unknown";
      const GZ = vC(QZ);
      if (GZ && KC(fZ, QZ)) return "cap";
      if (!GZ && KC(fZ, 48)) return "unknown";
      const pZ = uC(QZ);
      var yZ;
      if (GZ && QZ > 60 && KC(fZ, 60)) return null === sZ ? qC.unclear : qC[null !== (yZ = zC(sZ, pZ)) && void 0 !== yZ ? yZ : hC(sZ, pZ)];
      if (null === sZ) return "unknown";
      const rZ = zC(sZ, pZ);
      if (null !== rZ) return rZ;
      const NZ = GZ ? null : null !== QZ && void 0 !== QZ ? QZ : aZ;
      return null !== NZ && !vC(aZ) && KC(fZ, NZ) ? "throttled" : hC(sZ, pZ)
    }
    var nC = QZ(1621),
      JC = QZ(1678);
    const cC = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class bC {
      constructor() {
        var ZZ, fZ;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (ZZ = null === (fZ = PerformanceObserver.supportedEntryTypes) || void 0 === fZ ? void 0 : fZ.includes("long-animation-frame")) && void 0 !== ZZ && ZZ, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(ZZ) {
        this.supported && (this.worst = nC.thisPageLoadSampled ? new JC.e(ZZ, (ZZ => {
          let {
            values: fZ,
            context: QZ
          } = ZZ;
          (0, nC.logClientMeasurement)(JC.d, fZ, QZ)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((ZZ => {
          this.onEntries(ZZ.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const ZZ = performance.now();
          var fZ;
          document.hidden ? (this.closeVisibleSpan(ZZ), this.closeWorstFrameWindow(), null === (fZ = this.worst) || void 0 === fZ || fZ.flush()) : this.visibleSinceMs = ZZ
        }), {
          capture: !0
        }))
      }
      markFrame(ZZ) {
        this.blockingFromMs = ZZ, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const ZZ = performance.now();
        this.closeVisibleSpan(ZZ), this.closeWorstFrameWindow();
        const fZ = this.supported ? function(ZZ) {
          const {
            count: fZ,
            durationMs: QZ,
            scriptMs: aZ,
            foregroundMs: sZ
          } = ZZ;
          return sZ < 5e3 ? cC : {
            perMin: 6e4 * fZ / sZ,
            timeShare: Math.min(1, QZ / sZ),
            scriptShare: Math.min(1, aZ / sZ)
          }
        }(this.totals) : cC;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : ZZ, fZ
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const ZZ = "inGame" === Oa.e.get("gameState");
        this.worst.closeWindow(ZZ && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = ZZ
      }
      onEntries(ZZ) {
        if (!document.hidden)
          for (const QZ of ZZ) {
            var fZ;
            this.totals.count++, this.totals.durationMs += QZ.duration, this.totals.scriptMs += (0, JC.m)(QZ), null === (fZ = this.worst) || void 0 === fZ || fZ.onEntry(QZ), QZ.startTime + QZ.duration > this.blockingFromMs && (this.blockingMs += QZ.blockingDuration)
          }
      }
      closeVisibleSpan(ZZ) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += ZZ - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var AC = QZ(2437);
    const WC = 5e3;
    class SC {
      constructor(ZZ) {
        this.onProbe = ZZ, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(ZZ) {
        if (this.probedVisit = null !== ZZ && function(ZZ) {
            return AC.b.indexOf(ZZ[ZZ.length - 1]) % 4 === 0
          }(ZZ) && !(0, er.g)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var fZ;
          null === (fZ = this.stopWorker) || void 0 === fZ || fZ.call(this)
        }
      }
      startWorker() {
        let ZZ;
        const fZ = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          ZZ = new Worker(fZ)
        } catch (sZ) {
          return URL.revokeObjectURL(fZ), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", sZ)
        }
        const QZ = () => {
            ZZ.postMessage(!document.hidden)
          },
          aZ = () => {
            document.removeEventListener("visibilitychange", QZ), ZZ.terminate(), URL.revokeObjectURL(fZ), this.stopWorker === aZ && (this.stopWorker = null)
          };
        this.stopWorker = aZ, ZZ.onerror = ZZ => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", ZZ.message), aZ()
        }, ZZ.onmessage = QZ => {
          if ("number" === typeof QZ.data) return URL.revokeObjectURL(fZ), void(this.workerClockOffsetMs = QZ.data - performance.timeOrigin);
          const [aZ, sZ] = QZ.data;
          ZZ.postMessage(aZ);
          for (let ZZ = 0; ZZ < sZ.length; ZZ += 2) {
            const fZ = sZ[ZZ + 1];
            this.onProbe(sZ[ZZ] + this.workerClockOffsetMs, fZ - this.baselineRoundTripMs(fZ))
          }
        }, document.addEventListener("visibilitychange", QZ), QZ()
      }
      baselineRoundTripMs(ZZ) {
        const fZ = performance.now();
        if (fZ >= this.bucketEndsAtMs) {
          const ZZ = 6,
            QZ = Math.min(ZZ, Math.floor((fZ - this.bucketEndsAtMs) / WC) + 1);
          for (let fZ = 0; fZ < QZ; fZ++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - ZZ), this.bucketEndsAtMs = fZ + WC
        }
        const QZ = this.recentFastestMs.length - 1;
        return this.recentFastestMs[QZ] = Math.min(this.recentFastestMs[QZ], ZZ), Math.min(...this.recentFastestMs)
      }
    }
    const LC = 4096;
    class eC {
      constructor() {
        this.spanEndMs = new Float64Array(LC), this.spanCounted = new Uint8Array(LC), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(ZZ, fZ) {
        this.spanCount === LC && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const QZ = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[QZ] = ZZ, this.spanCounted[QZ] = fZ ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < ZZ - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const aZ = this.pending;
        this.pending = this.spare, this.spare = aZ;
        for (let sZ = 0; sZ < aZ.length; sZ += 2) this.onProbe(aZ[sZ], aZ[sZ + 1]);
        aZ.length = 0
      }
      onProbe(ZZ, fZ) {
        const QZ = this.spanCount;
        if (0 === QZ || ZZ > this.spanEnd(QZ - 1)) return this.pending.push(ZZ, fZ), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let aZ = QZ - 1;
        for (; aZ > 0 && this.spanEnd(aZ - 1) >= ZZ;) aZ--;
        0 !== aZ && 0 !== this.spanCounted[this.spanHead + aZ & 4095] && (this.probes.push([this.spanEnd(aZ) - this.spanEnd(aZ - 1), fZ > 1]), this.delaySumMs += fZ)
      }
      spanEnd(ZZ) {
        return this.spanEndMs[this.spanHead + ZZ & 4095]
      }
      snapshotAndReset(ZZ, fZ) {
        const {
          probes: QZ
        } = this, aZ = ZZ && QZ.length >= 50, sZ = {
          busyShare: aZ ? MC(QZ) : null,
          meanDelayMs: aZ ? this.delaySumMs / QZ.length : null,
          slowFrames: aZ ? XC(QZ, fZ) : null
        };
        return QZ.length = 0, this.delaySumMs = 0, sZ
      }
    }

    function MC(ZZ) {
      return ZZ.filter((ZZ => {
        let [, fZ] = ZZ;
        return fZ
      })).length / ZZ.length
    }

    function XC(ZZ, fZ) {
      const QZ = ZZ.filter((ZZ => {
          let [QZ] = ZZ;
          return QZ >= 1.5 * fZ
        })),
        aZ = QZ.length >= 20 ? QZ : ZZ;
      let sZ = 0;
      for (const [pZ] of aZ) sZ += 1 / pZ;
      const GZ = aZ.length / sZ;
      return {
        busyMs: MC(aZ) * GZ,
        frameMs: GZ
      }
    }
    class dC {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(ZZ) {
        var fZ;
        ZZ !== (null !== this.channel) && (null === (fZ = this.channel) || void 0 === fZ || fZ.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, ZZ && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(ZZ) {
        this.onRendered = ZZ
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(ZZ) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = ZZ), this.channel.port2.postMessage(null))
      }
      onTask(ZZ) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(ZZ), this.busySinceMs < 0 && (this.busySinceMs = ZZ, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(ZZ) {
        this.taskUnended = !1, this.inTask && this.closeSpan(ZZ)
      }
      rendered(ZZ) {
        var fZ;
        this.closeSpan(ZZ), null === (fZ = this.onRendered) || void 0 === fZ || fZ.call(this, ZZ)
      }
      onUndrawnFrame(ZZ, fZ) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, ZZ), this.addBusy(ZZ, fZ)
      }
      onFrameStart(ZZ, fZ) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, ZZ), this.lastVerdict = this.verdictOf(ZZ), this.prevStartMs = ZZ, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = ZZ, !fZ || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(ZZ, fZ) {
        const {
          missed: QZ,
          missedMainIdle: aZ,
          periodMs: sZ
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === ZZ) return null;
        const GZ = ZZ < 48 || null !== fZ && fZ > 1.26 * ZZ;
        return this.periodMs = GZ ? 0 : 1e3 / ZZ, null === this.channel || 0 === sZ || 0 === this.periodMs ? null : Math.max(sZ / this.periodMs, this.periodMs / sZ) <= 1.26 ? {
          missed: QZ,
          missedMainIdle: aZ
        } : null
      }
      closeSpan(ZZ) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, ZZ), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(ZZ, fZ) {
        const QZ = Math.max(ZZ, this.busyUntilMs);
        fZ > QZ && (this.busyMs += fZ - QZ, this.busyUntilMs = fZ)
      }
      verdictOf(ZZ) {
        const {
          periodMs: fZ,
          prevStartMs: QZ
        } = this;
        if (null === this.channel || 0 === fZ || QZ < 0 || !this.animated) return "frame_unknown";
        const aZ = ZZ - QZ;
        return aZ < 1.5 * fZ ? "frame_on_time" : aZ - this.busyMs >= fZ ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var EC = QZ(1230);
    const tC = {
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
      missedFramesPerMin: null,
      missedFramesMainIdlePerMin: null,
      gpuPassMs: null,
      gpuSubmitToDoneMs: null
    };
    class iC {
      constructor(ZZ) {
        this.minFrameIntervals = ZZ, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new dC, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new bC, this.busyShare = new eC, this.busyProbe = new SC(((ZZ, fZ) => {
          this.busyShare.onProbe(ZZ, fZ)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(ZZ, fZ) {
        this.gpuSource = ZZ, this.longAnimationFrameTracker.start(fZ), this.followVisit((0, EC.peekVisitSessionId)()), this.stopFollowingVisits = (0, EC.onVisitStarted)((ZZ => {
          this.followVisit(ZZ)
        }))
      }
      followVisit(ZZ) {
        this.busyProbe.followVisit(ZZ), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(ZZ) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(ZZ), this.missedFrames.measure(!0)
      }
      stop() {
        var ZZ;
        null === (ZZ = this.stopFollowingVisits) || void 0 === ZZ || ZZ.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      zW(ZZ) {
        this.tickMsSum += ZZ
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(ZZ, fZ, QZ) {
        const aZ = null !== fZ && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(ZZ, aZ), this.missedFrames.onFrameStart(ZZ, aZ), aZ && (this.frameTimeSumMs += fZ, this.frameTimeCount++, fZ > 50 && (this.framesOver50ms++, fZ > 100 && this.framesOver100ms++)), QZ && this.foregroundFrames++
      }
      reset() {
        var ZZ;
        null === (ZZ = this.gpuSource) || void 0 === ZZ || ZZ.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(ZZ, fZ) {
        var QZ, aZ, sZ;
        const GZ = this.frameTimeCount >= this.minFrameIntervals,
          pZ = GZ ? this.frameTimeSumMs / this.frameTimeCount : null,
          yZ = ZZ => GZ && this.frameTimeSumMs >= 5e3 ? 6e4 * ZZ / this.frameTimeSumMs : null,
          rZ = this.longAnimationFrameTracker.snapshotAndReset(),
          NZ = this.busyShare.snapshotAndReset(this.busyProbe.running, uC(ZZ)),
          gZ = null === (QZ = this.gpuSource) || void 0 === QZ ? void 0 : QZ.snapshotAndReset(),
          IZ = this.missedFrames.snapshotAndReset(fZ, ZZ),
          CZ = {
            frameMs: pZ,
            tickMs: GZ ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? oC({
              frameMs: pZ,
              refreshHz: ZZ,
              windowRefreshHz: fZ,
              slowFrames: NZ.slowFrames
            }) : null,
            mainBusyShare: NZ.busyShare,
            mainProbeDelayMs: NZ.meanDelayMs,
            longAnimationFramesPerMin: rZ.perMin,
            longAnimationFrameTimeShare: rZ.timeShare,
            longAnimationFrameScriptShare: rZ.scriptShare,
            framesOver50msPerMin: yZ(this.framesOver50ms),
            framesOver100msPerMin: yZ(this.framesOver100ms),
            missedFramesPerMin: null === IZ ? null : yZ(IZ.missed),
            missedFramesMainIdlePerMin: null === IZ ? null : yZ(IZ.missedMainIdle),
            gpuPassMs: null !== (aZ = null === gZ || void 0 === gZ ? void 0 : gZ.passMs) && void 0 !== aZ ? aZ : null,
            gpuSubmitToDoneMs: null !== (sZ = null === gZ || void 0 === gZ ? void 0 : gZ.submitToDoneMs) && void 0 !== sZ ? sZ : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, CZ
      }
    }
    class HC {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PC;
        this.onChange = ZZ, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(ZZ, fZ) {
        -1 === this.firstFrameMs && (this.firstFrameMs = ZZ - fZ), this.framesMs += fZ
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(ZZ, fZ, QZ, aZ) {
        const {
          firstFrameMs: sZ,
          framesMs: GZ
        } = this, pZ = null === QZ ? null : QZ + .5 * (null !== aZ && void 0 !== aZ ? aZ : 0);
        this.discardWindow(), null === ZZ || GZ < 5e3 || !this.countsTowardChange(ZZ, fZ, pZ) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = sZ), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(ZZ, fZ, QZ) {
        return this.dropped ? ZZ >= 48 : 30 === ZZ && null !== fZ && fZ >= 48 && null !== QZ && QZ < 12.5
      }
    }

    function PC(ZZ) {
      rZ.l.jI("refreshRateChange", ZZ)
    }
    class UC {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new iC(30), this.refreshDrops = new HC
      }
      get started() {
        return null !== this.paused
      }
      start(ZZ, fZ, QZ) {
        this.paused = ZZ, this.limiterTelemetry.start(fZ, QZ)
      }
      onAnimationFrame(ZZ) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(ZZ), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const fZ = ZZ - this.prevAnimationFrameMs;
            if (fZ < 1.5 || fZ > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(fZ, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(ZZ, fZ), this.prevAnimationFrameIntervalMs = fZ
          }
          this.prevAnimationFrameMs = ZZ
        } else this.discardRefreshWindow()
      }
      onFrameStart(ZZ) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(ZZ, null, !1), void this.resetRenderTickChain();
        const fZ = ZZ - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(ZZ, -1 !== this.prevRenderTickBeginMs && fZ <= 400 ? fZ : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const fZ = ZZ - this.prevRenderTickBeginMs;
          fZ >= 1.5 && fZ <= 400 && (this.frameIntervalSumMs += fZ, this.frameIntervalSumSqMs += fZ * fZ, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = ZZ, this.renderTickStartMs = ZZ
      }
      onFrameEnd(ZZ) {
        this.onFrameCpu(ZZ - this.renderTickStartMs)
      }
      onFrameCpu(ZZ) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, ZZ >= 0 && ZZ < 100 ? (this.cpuFrameMsSum += ZZ, this.cpuFrameMsCount++) : ZZ >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      zW(ZZ) {
        this.isSampling() && this.limiterTelemetry.zW(ZZ)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var ZZ;
        const fZ = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let QZ = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (QZ = function(ZZ) {
          const fZ = Math.max(3, Math.floor(.1 * (ZZ.length - 1))),
            QZ = kC(1e3 / ZZ[fZ]),
            aZ = function(ZZ) {
              const fZ = 3,
                QZ = 1.1 * ZZ[fZ];
              let aZ = fZ + 1;
              for (; aZ < ZZ.length && ZZ[aZ] <= QZ;) aZ++;
              return ZZ[fZ + Math.floor((aZ - 1 - fZ) / 2)]
            }(ZZ),
            sZ = kC(1e3 / aZ);
          if (sZ <= QZ) return QZ;
          const GZ = ZZ.every((ZZ => Number.isInteger(ZZ)));
          return function(ZZ, fZ) {
            const QZ = Math.max(.1 * fZ, 1);
            let aZ = 0;
            for (const sZ of ZZ) {
              const ZZ = Math.max(1, Math.round(sZ / fZ));
              Math.abs(sZ - ZZ * fZ) <= QZ && aZ++
            }
            return aZ / ZZ.length
          }(ZZ, GZ ? 1e3 / sZ : aZ) >= .9 ? sZ : QZ
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let aZ = null,
          sZ = null;
        if (this.frameIntervalCount >= 30 && (aZ = this.frameIntervalSumMs / this.frameIntervalCount, aZ > 0)) {
          const ZZ = aZ * aZ,
            fZ = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - ZZ);
          sZ = Math.sqrt(fZ) / aZ
        }
        var GZ;
        null !== QZ && this.refreshRateVoteCounts.set(QZ, (null !== (GZ = this.refreshRateVoteCounts.get(QZ)) && void 0 !== GZ ? GZ : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const pZ = null === QZ ? null : this.latchedRefreshHz;
        let yZ = null;
        if (null !== pZ && null !== aZ && null !== fZ) {
          1e3 / aZ < .85 * pZ && (yZ = Math.min(1, Math.max(0, fZ / aZ)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const rZ = this.limiterTelemetry.snapshotAndReset(null !== (ZZ = this.latchedRefreshHz) && void 0 !== ZZ ? ZZ : this.provisionalRefreshHz(), QZ);
        return this.refreshDrops.onWindow(QZ, this.latchedRefreshHz, fZ, rZ.tickMs), {
          cpuFrameMs: fZ,
          refreshHz: pZ,
          cpuBottleneck: yZ,
          frameIntervalCv: sZ,
          ...rZ
        }
      }
      provisionalRefreshHz() {
        let ZZ = null,
          fZ = 2;
        for (const [QZ, aZ] of this.refreshRateVoteCounts) aZ > fZ && (ZZ = QZ, fZ = aZ);
        return ZZ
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
        let ZZ = 0;
        for (const QZ of this.refreshRateVoteCounts.values()) ZZ += QZ;
        if (ZZ < 20) return this.latchedRefreshHz;
        let fZ = this.latchedRefreshHz;
        for (const [QZ, aZ] of this.refreshRateVoteCounts) {
          aZ >= 5 && aZ >= .05 * ZZ && (null === fZ || QZ > fZ) && (fZ = QZ)
        }
        return fZ
      }
    }

    function kC(ZZ) {
      let fZ = CC.e[0],
        QZ = Math.abs(ZZ - fZ);
      for (const aZ of CC.e) {
        const sZ = Math.abs(ZZ - aZ);
        sZ < QZ && (fZ = aZ, QZ = sZ)
      }
      return fZ
    }
    var VC = QZ(6195),
      DC = QZ(6211);
    class YC {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, hr.n)(kp.J, (ZZ => {
          this.onReply((0, zr.g)(kp.J, ZZ), performance.now())
        }))
      }
      onFrame(ZZ, fZ) {
        null === this.id ? this.id = ZZ : ZZ !== this.id && (this.id = ZZ, this.sentMs = document.hidden ? null : fZ, document.hidden || (this.inFlight.push({
          id: ZZ,
          sentMs: fZ
        }), this.inFlight.length > 8 && this.inFlight.shift()))
      }
      onVisibilityChange() {
        this.sentMs = null, this.inFlight.length = 0
      }
      onReply(ZZ, fZ) {
        var QZ, aZ;
        if ("number" === typeof ZZ && ZZ > (null !== (QZ = null === (aZ = this.answered) || void 0 === aZ ? void 0 : aZ.id) && void 0 !== QZ ? QZ : 0)) {
          const QZ = this.inFlight.find((fZ => {
            let {
              id: QZ
            } = fZ;
            return QZ === ZZ
          }));
          this.answered = {
            id: ZZ,
            roundTripMs: void 0 === QZ ? null : Math.round(fZ - QZ.sentMs)
          }, this.inFlight = this.inFlight.filter((fZ => {
            let {
              id: QZ
            } = fZ;
            return QZ > ZZ
          }))
        }
        ZZ === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(fZ - this.sentMs), (0, Cp.l)(this.roundTripMs, fZ), this.sentMs = null)
      }
      take() {
        const ZZ = this.roundTripMs;
        return this.roundTripMs = null, ZZ
      }
      lastAnswered() {
        return this.answered
      }
      stop() {
        this.stopReplies()
      }
    }
    var OC = QZ(39722);
    class FC {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ZZ, fZ, QZ, aZ) {
        const sZ = ZZ - this.sampled >>> 0,
          GZ = fZ - this.timed >>> 0,
          pZ = QZ - this.frameUs >>> 0,
          yZ = this.primed;
        return this.sampled = ZZ, this.timed = fZ, this.frameUs = QZ, this.primed = !0, !(!yZ || sZ > OC.g || GZ > OC.g) && (aZ && pZ <= GZ * OC.e && (this.windowTimed += GZ, this.windowUs += pZ), aZ && sZ > 0)
      }
      reset() {}
      snapshotAndReset() {
        const ZZ = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: ZZ,
          submitToDoneMs: null
        }
      }
    }
    const TC = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class RC {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ZZ, fZ) {
        const QZ = Math.min(4096, this.count + fZ);
        this.samples.fill(ZZ, this.count, QZ), this.count = QZ
      }
      clear() {
        this.count = 0
      }
      take() {
        const ZZ = this.count;
        if (this.count = 0, ZZ < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const fZ = this.samples.subarray(0, ZZ).sort(),
          QZ = QZ => fZ[Math.min(ZZ - 1, Math.floor(QZ * ZZ))];
        return {
          lagP50Ms: QZ(.5),
          lagP90Ms: QZ(.9)
        }
      }
    }
    class mC {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(ZZ) {
        "held" === ZZ ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const ZZ = this.held + this.drawn,
          fZ = ZZ >= 60 ? this.held / ZZ : null;
        return this.clear(), fZ
      }
    }
    class lC {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new RC, this.frames = new mC
      }
      onFrame(ZZ, fZ, QZ) {
        const aZ = ZZ.headerWord(Np.fb.Pacing),
          sZ = ZZ.headerWord(Np.fb.PacingLagUs),
          GZ = (aZ >>> Np.wb.LagsShift) - (this.word >>> Np.wb.LagsShift) & Np.wb.CountMask,
          pZ = GZ > 0 ? (sZ - this.lagUs >>> 0) / GZ / 1e3 : 0,
          yZ = this.primed && GZ <= 64 && pZ <= 6e4;
        this.word = aZ, this.lagUs = sZ, this.primed = !0, fZ && this.atDefault() && (yZ && GZ > 0 && this.lags.add(pZ, GZ), "paced" === QZ ? this.frames.add("held") : "drawn" === QZ && this.frames.add("drawn"))
      }
      onPeekHeld(ZZ) {
        ZZ && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & Np.wb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(ZZ) {
        return ZZ ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), TC)
      }
    }
    var xC = QZ(54694);
    const wC = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class jC {
      constructor(ZZ) {
        this.source = ZZ, this.now = {
          results: 0,
          workerMs: 0,
          ZC: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          ZC: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(ZZ, fZ) {
        if (!this.source(this.now)) return this.beforeMs = -1, wC;
        const {
          now: QZ,
          before: aZ
        } = this, sZ = ZZ - this.beforeMs, GZ = this.beforeMs < 0;
        if (this.before = QZ, this.now = aZ, this.beforeMs = ZZ, this.generated ||= QZ.results > 0, GZ || sZ <= 0 || !fZ || !this.generated) return wC;
        const pZ = ZZ => 6e4 * ZZ / sZ,
          yZ = (0, xC.b)(QZ.ZC, aZ.ZC),
          rZ = (0, xC.b)(QZ.replaced, aZ.replaced),
          NZ = yZ + rZ > 0;
        return {
          busyness: Math.min(1, (0, xC.b)(QZ.workerMs, aZ.workerMs) / sZ),
          tasksPerMin: pZ((0, xC.b)(QZ.results, aZ.results)),
          keptPerMin: NZ ? pZ(yZ) : null,
          replacedPerMin: NZ ? pZ(rZ) : null
        }
      }
    }
    var BC = QZ(44679);
    class ZK {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = ZZ, this.stalled = fZ, this.lastBlockingLinkRead = QZ, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new BC.d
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
      drawn(ZZ) {
        this.endGap(ZZ, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(ZZ) {
        this.lastDrawnMs >= 0 && this.endGap(ZZ, !0, !1), this.reset()
      }
      endGap(ZZ, fZ) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const QZ = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          aZ = this.lastDrawnMs < 0 ? 0 : ZZ - this.lastDrawnMs;
        this.lastDrawnMs = ZZ, fZ && this.firstDrawnMs < 0 && (this.firstDrawnMs = ZZ);
        const sZ = !this.stallPending && aZ > 5e3,
          GZ = this.firstDrawnMs >= 0 && ZZ - this.firstDrawnMs <= 3e4,
          pZ = sZ ? this.gap.words(fZ, ZZ, this.lastBlockingLinkRead(ZZ), GZ) : "",
          yZ = sZ ? this.gap.seenTimers(ZZ) : null;
        this.gap.restart(ZZ), this.stallPending || (null !== yZ ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(aZ, QZ.blockingSinceMark(), pZ, yZ)
        }), 0)) : QZ.markFrame(ZZ))
      }
      stop() {
        this.gap.stop()
      }
    }
    var fK = QZ(54703),
      QK = QZ(904),
      aK = QZ(1940),
      sK = QZ(44873),
      GK = QZ(44621);
    const pK = 5e3;
    class yK {
      constructor() {
        this.ms = 0, this.long = 0, this.stalls = 0
      }
      add(ZZ) {
        this.ms += ZZ, ZZ > QK.eb && this.long++, ZZ >= QK.gb && this.stalls++
      }
      get isLongEnough() {
        return this.ms >= 1e3
      }
      send(ZZ, fZ) {
        this.isLongEnough && fZ((0, QK.Fc)(ZZ, this.long, this.stalls), this.ms)
      }
      take(ZZ) {
        this.ms += ZZ.ms, this.long += ZZ.long, this.stalls += ZZ.stalls, ZZ.reset()
      }
      reset() {
        this.ms = 0, this.long = 0, this.stalls = 0
      }
    }
    class rK {
      constructor() {
        this.newer = new yK, this.older = new yK, this.newerEndedMs = -1
      }
      get ms() {
        return this.newer.ms + this.older.ms
      }
      add(ZZ, fZ) {
        this.newer.add(ZZ), this.newerEndedMs = fZ
      }
      release(ZZ, fZ) {
        if (this.newer.ms < 1e3 && fZ < this.newerEndedMs + 1e3) return;
        ZZ.take(this.older);
        const QZ = this.older;
        this.older = this.newer, this.newer = QZ
      }
      releaseAll(ZZ) {
        ZZ.take(this.older), ZZ.take(this.newer)
      }
      drop() {
        this.newer.reset(), this.older.reset()
      }
    }
    class NK {
      constructor() {
        this.after = new yK, this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
      came(ZZ) {
        this.lastMs = ZZ, this.firstSinceDrawnMs = Math.min(this.firstSinceDrawnMs, ZZ)
      }
      get justCame() {
        return this.firstSinceDrawnMs !== 1 / 0
      }
      drawn() {
        this.lastBeforeDrawnMs = this.lastMs, this.firstSinceDrawnMs = 1 / 0
      }
      msBefore(ZZ, fZ) {
        const QZ = (ZZ + fZ) / 2;
        return ZZ - (this.firstSinceDrawnMs <= QZ ? this.firstSinceDrawnMs : this.lastBeforeDrawnMs)
      }
      reset() {
        this.after.reset(), this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
    }
    class gK {
      constructor() {
        this.hits = new NK, this.kills = new NK, this.clear = new yK, this.before = new yK, this.held = new rK, this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0, this.lastStartMs = -1
      }
      hit(ZZ) {
        this.hits.came(ZZ), this.foughtNow()
      }
      killed(ZZ) {
        this.kills.came(ZZ), this.foughtNow()
      }
      died(ZZ) {
        this.killed(ZZ), this.clearFromMs = 1 / 0
      }
      respawned(ZZ) {
        this.clearFromMs = ZZ + 2e3
      }
      drawn(ZZ, fZ) {
        fZ && this.firstStartMs < 0 && (this.firstStartMs = ZZ), fZ && this.lastStartMs >= 0 && this.count(this.lastStartMs, ZZ), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = fZ ? ZZ : -1
      }
      cut() {
        this.lastStartMs = -1
      }
      get hasFight() {
        return this.hits.after.isLongEnough || this.kills.after.isLongEnough
      }
      take(ZZ) {
        const {
          hasFight: fZ
        } = this;
        return fZ && (this.hits.after.send("fight_after_hit", ZZ), this.kills.after.send("fight_after_kill", ZZ), this.held.releaseAll(this.clear), this.clear.send("fight_clear", ZZ), this.before.send("fight_before", ZZ), this.before.reset()), this.startOver(), fZ
      }
      newGame() {
        this.startOver(), this.before.reset(), this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0
      }
      startOver() {
        this.hits.reset(), this.kills.reset(), this.clear.reset(), this.held.drop(), this.lastStartMs = -1
      }
      foughtNow() {
        this.held.drop(), this.fought = !0
      }
      count(ZZ, fZ) {
        const QZ = fZ - ZZ;
        if (QZ > pK) return;
        const aZ = this.hits.msBefore(ZZ, fZ),
          sZ = this.kills.msBefore(ZZ, fZ);
        aZ < 1e3 && this.hits.after.add(QZ), sZ < 1e3 && this.kills.after.add(QZ);
        this.hits.justCame || this.kills.justCame || Math.min(aZ, sZ) < 2e3 || ZZ < this.clearFromMs || (this.held.release(this.fought ? this.clear : this.before, fZ), (this.fought ? this.wantsClear() : this.wantsBefore(ZZ)) && this.held.add(QZ, fZ))
      }
      wantsClear() {
        return this.clear.ms + this.held.ms < Math.max(this.hits.after.ms, this.kills.after.ms)
      }
      wantsBefore(ZZ) {
        return ZZ >= this.firstStartMs + 1e4 && this.before.ms + this.held.ms < 6e4
      }
    }
    const IK = Math.random() < .02,
      CK = {
        begun: 0
      };

    function KK(ZZ) {
      return IK ? function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CK;
        const QZ = new gK;
        let aZ = null,
          sZ = null;
        const GZ = fZ => {
            aZ ??= (0, aK.b)(), QZ[fZ](ZZ.frameNowMs())
          },
          pZ = (0, PZ.u)((() => {
            GZ("hit")
          })),
          yZ = (0, hr.n)(Np.Nc.PlayerKilled, (ZZ => {
            const fZ = (0, zr.i)(ZZ);
            (0, zr.d)(fZ) && (0, sK.c)(fZ.killerEId) && GZ("killed")
          })),
          rZ = (0, hr.n)(Np.Nc.CustomKillfeed, (ZZ => {
            const fZ = (0, zr.i)(ZZ);
            if ((0, zr.d)(fZ) && (0, zr.d)(fZ.victim) && (0, zr.d)(fZ.killer)) {
              const {
                killer: ZZ,
                victim: QZ
              } = fZ;
              void 0 !== QZ.eId && null !== QZ.eId && (0, sK.c)(ZZ.eId) && GZ("killed")
            }
          })),
          NZ = GK.d.events.localPlayerAliveSet.watch((fZ => {
            fZ ? QZ.respawned(ZZ.frameNowMs()) : GZ("died")
          })),
          gZ = () => {
            QZ.take(((ZZ, fZ) => {
              null !== sZ && (0, my.R)({
                milestone: "fight_ms",
                ms: fZ,
                value: ZZ,
                location: sZ
              })
            })) && (aZ = null, sZ = null)
          },
          IZ = () => {
            gZ(), aZ = null
          };
        return {
          drawn: GZ => {
            QZ.drawn(GZ, ZZ.inGame() && !(0, PZ.e)()), QZ.hasFight && null !== aZ && null === sZ && fZ.begun < 8 && (sZ = aZ, fZ.begun++, (0, my.R)({
              milestone: "fight_ms",
              ms: 0,
              value: QK.bb,
              location: aZ
            }))
          },
          cut: () => {
            QZ.cut()
          },
          newGame: () => {
            QZ.newGame()
          },
          take: gZ,
          gameLeft: IZ,
          stop: () => {
            IZ(), pZ(), yZ(), rZ(), NZ()
          }
        }
      }(ZZ) : null
    }
    class vK {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = ZZ => {
          this.cancel = null;
          const fZ = !0 === ZZ.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let QZ = !1;
          for (; this.steps.length > 0 && (ZZ.timeRemaining() >= 4 || !QZ && fZ) && (this.runStep(), QZ = !0, (0, as.e)()););
          QZ && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(ZZ) {
        this.drain(), this.steps = ZZ, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (ZZ) {
          queueMicrotask((() => {
            throw ZZ
          }))
        }
      }
      runStep() {
        const ZZ = this.steps,
          fZ = ZZ.shift();
        if (void 0 !== fZ) try {
          fZ() || this.steps !== ZZ || ZZ.unshift(fZ)
        } catch (QZ) {
          throw this.steps = [], QZ
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let ZZ = !1;
          const fZ = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            QZ = (0, as.i)((fZ => {
              ZZ = !0, this.onIdle(fZ)
            }), {
              timeoutMs: fZ
            });
          ZZ || (this.cancel = QZ)
        }
      }
      unschedule() {
        var ZZ;
        null === (ZZ = this.cancel) || void 0 === ZZ || ZZ.call(this), this.cancel = null
      }
    }
    var uK = QZ(61),
      qK = QZ(2237),
      zK = QZ(42852),
      hK = QZ(1381),
      oK = QZ(44646);

    function nK(ZZ) {
      let fZ = (0, oK.A)(),
        QZ = null;
      const aZ = (0, oK.L)(((aZ, sZ) => {
        fZ = aZ, fZ ? ZZ.opened("open_lock") : ((0, oK.l)() && document.hasFocus() && ZZ.pressed(sZ), null !== QZ && (ZZ.opened(QZ), QZ = null))
      }));
      let sZ = Oa.e.get("menuStack");
      const GZ = rZ.l.subscribe("appManagerUpdated|menuStack", (aZ => {
        const GZ = function(ZZ, fZ) {
          const QZ = (0, hK.L)(fZ);
          return null === QZ || ZZ.includes(QZ) ? null : "dialog" === QZ.kind ? "open_dialog" : "page" === QZ.kind && QZ.page === MQ.s.SHOP ? "open_shop" : "open_menu"
        }(sZ, aZ);
        sZ = aZ, null !== GZ && (!fZ || (0, oK.A)() ? ZZ.opened(GZ) : QZ = GZ)
      }));
      return () => {
        aZ(), rZ.l.unsubscribe(GZ)
      }
    }
    var JK = QZ(13464),
      cK = QZ(1241);
    const bK = new Set(["open_emote_wheel_undrawn", "open_emote_wheel_recent", "open_emote_wheel_idle", "open_third_person"]);
    const AK = Math.random() < .02,
      WK = 1e3,
      SK = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((ZZ => uK.l[ZZ]))),
      LK = new Map;
    class eK {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LK;
        this.deps = ZZ, this.page = fZ, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = ZZ => {
          if ((0, qK.n)(ZZ)) return;
          if (this.deps.taskBegan(), ZZ.target instanceof Element && null !== ZZ.target.closest(".JoystickZone")) return;
          const fZ = ZZ.target instanceof HTMLCanvasElement;
          "pointerdown" !== ZZ.type && fZ || (this.press = {
            atMs: ZZ.timeStamp,
            forLockOnly: fZ
          })
        }, this.onKeyDown = ZZ => {
          this.deps.taskBegan(), ZZ.repeat || (this.press = {
            atMs: ZZ.timeStamp,
            forLockOnly: SK.has(ZZ.code)
          })
        }, this.onKeyUp = ZZ => {
          this.deps.taskBegan(), "Escape" === ZZ.key && (this.press = {
            atMs: ZZ.timeStamp,
            forLockOnly: !0
          })
        }
      }
      listen() {
        const ZZ = new AbortController,
          {
            signal: fZ
          } = ZZ,
          QZ = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [pZ, yZ] of QZ) window.addEventListener(pZ, yZ, {
          capture: !0,
          passive: !0,
          signal: fZ
        });
        const aZ = ["pointerlockchange", "fullscreenchange"];
        for (const pZ of aZ) window.addEventListener(pZ, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: fZ
        });
        for (const pZ of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...aZ]) window.addEventListener(pZ, this.deps.taskEnded, {
          passive: !0,
          signal: fZ
        });
        const sZ = nK({
            pressed: ZZ => {
              this.press = {
                atMs: ZZ,
                forLockOnly: !1
              }
            },
            opened: ZZ => {
              this.opened(ZZ, performance.now())
            }
          }),
          GZ = (0, zK.i)((() => {
            (0, zK.c)() && this.opened("open_chat", performance.now())
          }));
        this.emoteWheelAndZoom = function(ZZ) {
          let fZ = -1 / 0,
            QZ = -1 / 0,
            aZ = !1,
            sZ = 0;
          const GZ = QZ => {
              (aZ || 0 !== (4 & QZ.buttons) || QZ.altKey) && QZ.deltaY > 0 && QZ.target instanceof HTMLCanvasElement && QZ.timeStamp - fZ > ZZ.maxNotchAgeMs && (fZ = QZ.timeStamp)
            },
            pZ = ZZ => {
              aZ = 0 !== (4 & ZZ.buttons), "mouseup" !== ZZ.type && aZ && 1 === ZZ.button && ZZ.target instanceof HTMLCanvasElement && (QZ = ZZ.timeStamp)
            },
            yZ = (0, cK.c)("pointermove", (ZZ => {
              1 === ZZ.button && pZ(ZZ)
            }));
          window.addEventListener("wheel", GZ, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mousedown", pZ, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mouseup", pZ, {
            capture: !0,
            passive: !0
          });
          const NZ = rZ.l.subscribe("cameraZoomSet", (QZ => {
            const aZ = sZ,
              GZ = fZ;
            sZ = QZ, fZ = -1 / 0, aZ > 0 || QZ <= 0 || ZZ.leftFirstPerson(GZ)
          }));
          return (0, JK.z)((fZ => {
            ZZ.emoteWheelOpened(function(ZZ) {
              return null === ZZ ? "open_emote_wheel_undrawn" : ZZ < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
            }(fZ), QZ)
          })), {
            forgetInput: () => {
              fZ = -1 / 0, QZ = -1 / 0, aZ = !1
            },
            stop: () => {
              yZ(), window.removeEventListener("wheel", GZ, {
                capture: !0
              }), window.removeEventListener("mousedown", pZ, {
                capture: !0
              }), window.removeEventListener("mouseup", pZ, {
                capture: !0
              }), rZ.l.unsubscribe(NZ), (0, JK.z)(null)
            }
          }
        }({
          maxNotchAgeMs: WK,
          emoteWheelOpened: (ZZ, fZ) => {
            this.emoteWheelOpened(ZZ, fZ, performance.now())
          },
          leftFirstPerson: ZZ => {
            this.leftFirstPerson(ZZ, performance.now())
          }
        }), this.unlisten = () => {
          var fZ;
          ZZ.abort(), null === (fZ = this.emoteWheelAndZoom) || void 0 === fZ || fZ.stop(), sZ(), GZ()
        }
      }
      stop() {
        var ZZ;
        null === (ZZ = this.unlisten) || void 0 === ZZ || ZZ.call(this), this.unlisten = null, this.hidden()
      }
      drawn(ZZ, fZ) {
        const QZ = ZZ - this.lastDrawnMs;
        this.lastDrawnMs = ZZ, this.drewLast = !0;
        const {
          open: aZ,
          ending: sZ
        } = this;
        if (null !== sZ && (this.ending = null, QZ <= pK && this.deps.inGame() && (this.addFrame(sZ, QZ, fZ), this.reportWorst(sZ))), null !== aZ) {
          if (aZ.firstFrameMs < 0) {
            if (aZ.firstFrameMs = ZZ, QZ > pK || "open_third_person" === aZ.moment) return
          } else if (QZ > pK || !this.deps.inGame()) return void(this.open = null);
          this.addFrame(aZ, QZ, fZ), ZZ - aZ.firstFrameMs > 500 && (this.reportWorst(aZ), this.open = null)
        }
      }
      addFrame(ZZ, fZ, QZ) {
        fZ > ZZ.worstMs && (ZZ.worstMs = fZ, ZZ.worstVerdict = QZ)
      }
      reportWorst(ZZ) {
        this.deps.report({
          milestone: "open_worst_frame",
          ms: ZZ.worstMs,
          value: `${ZZ.value}:${ZZ.worstVerdict}`
        })
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(ZZ) {
        this.drewLast = !1;
        const {
          open: fZ
        } = this;
        if (null === fZ || fZ.shown || fZ.firstFrameMs < 0) return;
        fZ.shown = !0;
        const QZ = ZZ - fZ.pressMs;
        QZ > 5e3 ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: QZ,
          value: fZ.value
        })
      }
      hidden() {
        var ZZ;
        this.open = null, this.ending = null, this.press = null, null === (ZZ = this.emoteWheelAndZoom) || void 0 === ZZ || ZZ.forgetInput(), this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(ZZ, fZ) {
        if (!this.deps.inGame()) return;
        const QZ = this.countOpen(ZZ),
          {
            press: aZ
          } = this;
        this.open = null, null === aZ || fZ - aZ.atMs > WK || aZ.forLockOnly && "open_lock" !== ZZ || this.watch(ZZ, QZ, aZ.atMs) && (this.press = null)
      }
      emoteWheelOpened(ZZ, fZ, QZ) {
        var aZ, sZ;
        if (!this.deps.inGame()) return;
        const {
          open: GZ
        } = this, pZ = Math.max(null !== (aZ = null === (sZ = this.press) || void 0 === sZ ? void 0 : sZ.atMs) && void 0 !== aZ ? aZ : -1 / 0, fZ);
        if (null !== GZ && bK.has(GZ.moment) && GZ.pressMs === pZ) return;
        const yZ = this.countOpen(ZZ);
        (null === GZ || bK.has(GZ.moment)) && (this.open = null, QZ - pZ <= WK && this.watch(ZZ, yZ, pZ))
      }
      leftFirstPerson(ZZ, fZ) {
        if (!this.deps.inGame()) return;
        const {
          open: QZ
        } = this;
        if (null !== QZ && bK.has(QZ.moment) && (this.ending = QZ, this.open = null), fZ - ZZ > WK) return;
        const aZ = this.countOpen("open_third_person");
        null === this.open && this.watch("open_third_person", aZ, ZZ)
      }
      countOpen(ZZ) {
        var fZ;
        const QZ = null !== (fZ = this.page.get(ZZ)) && void 0 !== fZ ? fZ : {
          seen: 0,
          timed: 0
        };
        return this.page.set(ZZ, QZ), {
          counts: QZ,
          turn: 0 === QZ.seen++ ? "turn_first" : "turn_later"
        }
      }
      watch(ZZ, fZ, QZ) {
        let {
          counts: aZ,
          turn: sZ
        } = fZ;
        if (aZ.timed >= 3) return !1;
        aZ.timed++;
        const GZ = this.drewLast && this.deps.inFrame() && "open_third_person" !== ZZ;
        return this.open = {
          moment: ZZ,
          value: `${ZZ}:${sZ}`,
          pressMs: QZ,
          firstFrameMs: GZ ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }, !0
      }
    }
    var MK = QZ(2126),
      XK = QZ(1018),
      dK = QZ(8376),
      EK = QZ(44882);
    const tK = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class iK {
      constructor(ZZ) {
        this.deps = ZZ, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = ZZ.startedHiddenAtMs, this.hiddenFromStart = ZZ.startedHiddenAtMs >= 0
      }
      visibilityChanged(ZZ, fZ) {
        if (ZZ) return this.end(fZ, !0), this.hiddenAtMs = fZ, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const QZ = fZ - this.hiddenAtMs,
          aZ = this.hiddenFromStart,
          sZ = aZ ? EK.e : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(fZ);
        const GZ = this.deps.menuOpen(),
          pZ = GZ && !this.menuSeen;
        this.menuSeen ||= GZ, !this.deps.sampled || QZ < 1e3 || this.sent >= 5 || (this.show = {
          showMs: fZ,
          hiddenMs: QZ,
          showIndex: this.shows,
          hideCause: sZ,
          startedHidden: aZ,
          menuOpen: GZ,
          firstMenuShow: pZ,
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
      animationFrame(ZZ) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const fZ = this.show;
        if (null !== fZ) {
          if (fZ.firstRafMs < 0) fZ.firstRafMs = ZZ;
          else {
            const QZ = ZZ - fZ.lastRafMs;
            fZ.firstGapMs < 0 && (fZ.firstGapMs = QZ), fZ.longestGapMs = Math.max(fZ.longestGapMs, QZ)
          }
          fZ.lastRafMs = ZZ, ZZ - fZ.showMs >= 2e3 && this.end(ZZ, !1)
        }
      }
      frameRan(ZZ, fZ) {
        const QZ = this.show;
        null !== QZ && ("skipped" === fZ ? QZ.frameSkipped = !0 : (0, dK.b)(fZ) && QZ.coreRenderUs < 0 && (QZ.coreRenderUs = ZZ.headerWord(Np.fb.RenderUs)))
      }
      stop() {
        var ZZ, fZ;
        null === (ZZ = this.show) || void 0 === ZZ || null === (fZ = ZZ.longFrames) || void 0 === fZ || fZ.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(ZZ, fZ) {
        const QZ = this.show;
        if (null === QZ) return;
        this.show = null, this.sent++;
        const aZ = {
          hidden_ms: Math.round(QZ.hiddenMs),
          window_ms: Math.round(ZZ - QZ.showMs),
          show_index: QZ.showIndex
        };
        Number.isNaN(QZ.hideCause.blurToHideMs) || (aZ.blur_to_hide_ms = Math.round(QZ.hideCause.blurToHideMs)), Number.isNaN(QZ.hideCause.lockLossToHideMs) || (aZ.lock_loss_to_hide_ms = Math.round(QZ.hideCause.lockLossToHideMs)), QZ.firstRafMs >= 0 && (aZ.show_to_first_raf_ms = Math.round(Math.max(0, QZ.firstRafMs - QZ.showMs))), QZ.firstGapMs >= 0 && (aZ.first_gap_ms = Math.round(QZ.firstGapMs), aZ.longest_gap_2s_ms = Math.round(QZ.longestGapMs)), null !== QZ.longFrames && (aZ.loaf_blocking_2s_ms = Math.round(QZ.longFrames.blockingBetween(QZ.showMs, Math.min(ZZ, QZ.showMs + 2e3))), QZ.longFrames.stop()), QZ.coreRenderUs >= 0 && (aZ.core_render_us = QZ.coreRenderUs), this.deps.send({
          values: aZ,
          context: {
            client: "wasm",
            renderer: tK[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== QZ.lossesAtShow),
            frame_skipped: String(QZ.frameSkipped),
            menu_open_at_show: String(QZ.menuOpen),
            first_menu_show_this_page: String(QZ.firstMenuShow),
            in_game: String(QZ.inGame),
            rehid: String(fZ),
            started_hidden: String(QZ.startedHidden),
            hide_reason: QZ.hideCause.reason
          }
        })
      }
    }

    function HK() {
      var ZZ, fZ;
      if ("undefined" === typeof PerformanceObserver || null === (ZZ = null === (fZ = PerformanceObserver.supportedEntryTypes) || void 0 === fZ ? void 0 : fZ.includes("long-animation-frame")) || void 0 === ZZ || !ZZ) return null;
      const QZ = [],
        aZ = ZZ => {
          QZ.push(...ZZ)
        },
        sZ = new PerformanceObserver((ZZ => {
          aZ(ZZ.getEntries())
        }));
      return sZ.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(ZZ, fZ) {
          aZ(sZ.takeRecords());
          let GZ = 0;
          for (const aZ of QZ) aZ.startTime + aZ.duration > ZZ && aZ.startTime < fZ && (GZ += aZ.blockingDuration);
          return GZ
        },
        stop() {
          sZ.disconnect()
        }
      }
    }
    var PK = QZ(39726),
      UK = QZ(44667);
    var kK = QZ(6424),
      VK = QZ(3957),
      DK = QZ(817),
      YK = QZ(896),
      OK = QZ(957),
      FK = QZ(965),
      TK = QZ(7288),
      RK = QZ(7266),
      mK = QZ(774),
      lK = QZ(6276),
      xK = QZ(7751),
      wK = QZ(42725),
      jK = QZ(6205),
      BK = QZ(42544),
      Zv = QZ(42489),
      fv = QZ(39718);
    const Qv = {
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
    class av {
      constructor(ZZ) {
        this.update = ZZ, this.data = {}, this.fields = (sv ??= (0, VK.g)(), sv), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, TK.c)({
          refreshHz: ZZ.frame.refreshHz,
          msaa: ZZ.shell.msaa(),
          autoMsaaOff: (0, fv.d)()
        })
      }
      step(ZZ) {
        const fZ = Math.min(this.fields.length, this.next + ZZ);
        for (; this.next < fZ; this.next++) {
          const ZZ = this.fields[this.next].name;
          this.data[ZZ] = Gv(ZZ, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let sv = null;

    function Gv(ZZ, fZ, QZ) {
      var aZ, sZ, GZ, pZ, yZ;
      const {
        shell: rZ,
        frame: NZ,
        pacing: gZ,
        fps: IZ,
        initialFps: CZ,
        lightFailures: KZ,
        colyseusPing: vZ,
        page: uZ,
        spotDrawn: qZ,
        worn: zZ,
        worldgen: hZ
      } = fZ, {
        canvas: oZ
      } = rZ;
      let nZ;
      if ((0, DK.Ob)(ZZ)) nZ = (0, VC.d)(ZZ);
      else if ((0, VC.h)(ZZ)) nZ = uZ[ZZ];
      else if ((0, TK.d)(ZZ)) nZ = QZ[ZZ];
      else switch (ZZ) {
        case "fps":
          nZ = IZ;
          break;
        case "ky":
          nZ = CZ;
          break;
        case "Fy":
          nZ = (0, wI.z)((0, UK.f)().n);
          break;
        case "Ty":
          nZ = Math.max(oZ.width, oZ.height);
          break;
        case "Ry":
          nZ = Math.min(oZ.width, oZ.height);
          break;
        case "my":
          nZ = navigator.hardwareConcurrency || null;
          break;
        case "ly":
          nZ = (0, Ar.getWebGpuSupported)();
          break;
        case "xy":
          nZ = null === rZ.fallbackReason ? null : Qv[rZ.fallbackReason];
          break;
        case "wy":
          nZ = NZ.cpuFrameMs;
          break;
        case "jy":
          nZ = NZ.refreshHz;
          break;
        case "By":
          nZ = NZ.cpuBottleneck;
          break;
        case "Zr":
          nZ = NZ.frameIntervalCv;
          break;
        case "Qr":
          nZ = NZ.frameMs;
          break;
        case "ar":
          nZ = NZ.tickMs;
          break;
        case "Ir":
          nZ = NZ.mainBusyShare;
          break;
        case "Cr":
          nZ = NZ.mainProbeDelayMs;
          break;
        case "sr":
          nZ = NZ.longAnimationFramesPerMin;
          break;
        case "Gr":
          nZ = NZ.longAnimationFrameTimeShare;
          break;
        case "pr":
          nZ = NZ.longAnimationFrameScriptShare;
          break;
        case "yr":
          nZ = NZ.framesOver50msPerMin;
          break;
        case "rr":
          nZ = NZ.framesOver100msPerMin;
          break;
        case "Nr":
          nZ = NZ.missedFramesPerMin;
          break;
        case "gr":
          nZ = NZ.missedFramesMainIdlePerMin;
          break;
        case "Kr":
          nZ = NZ.gpuPassMs;
          break;
        case "vr":
          nZ = NZ.gpuSubmitToDoneMs;
          break;
        case "ur":
          nZ = gZ.lagP50Ms;
          break;
        case "qr":
          nZ = gZ.lagP90Ms;
          break;
        case "zr":
          nZ = gZ.heldShare;
          break;
        case "Xr":
          nZ = (0, CC.k)(KZ);
          break;
        case "Oy":
          nZ = vZ;
          break;
        case "hr":
        case "nr":
        case "Jr":
        case "cr":
        case "br":
        case "Ar":
        case "Wr":
        case "Sr":
        case "Lr":
        case "er":
        case "Mr":
        case "Hr":
        case "Pr":
          nZ = null;
          break;
        case "dr":
          nZ = hZ.busyness;
          break;
        case "Er":
          nZ = hZ.tasksPerMin;
          break;
        case "tr":
          nZ = hZ.keptPerMin;
          break;
        case "ir":
          nZ = hZ.replacedPerMin;
          break;
        case "Ur":
          nZ = zZ.wearers;
          break;
        case "GN":
          nZ = (0, Ar.getPlatformType)();
          break;
        case "pN":
          nZ = (0, Ar.getGpuVendor)();
          break;
        case "yN":
          nZ = BK.d[rZ.backend];
          break;
        case "rN":
          nZ = (0, mK.c)();
          break;
        case "NN":
          nZ = (0, Ar.getOperatingSystem)();
          break;
        case "gN":
          nZ = (0, Ar.getTrafficSource)();
          break;
        case "CN":
          nZ = null !== (aZ = Oa.e.get("gameEntrySource")) && void 0 !== aZ ? aZ : YK.j;
          break;
        case "KN":
          nZ = null !== (sZ = NZ.frameLimiter) && void 0 !== sZ ? sZ : YK.j;
          break;
        case "vN":
          nZ = (0, OK.e)();
          break;
        case "uN":
          nZ = null !== (GZ = (0, FK.g)()) && void 0 !== GZ ? GZ : YK.j;
          break;
        case "qN":
          nZ = (0, OK.b)(oZ.width, oZ.height);
          break;
        case "zN":
          nZ = (0, VK.i)(-(new Date).getTimezoneOffset());
          break;
        case "SN":
          nZ = null !== (pZ = rZ.fallbackReason) && void 0 !== pZ ? pZ : YK.j;
          break;
        case "MN":
          nZ = "ready";
          break;
        case "XN":
          nZ = (0, Ar.getSoftwareRenderer)();
          break;
        case "oN":
          nZ = (0, lK.d)();
          break;
        case "nN":
          nZ = (0, xK.c)().replayState;
          break;
        case "JN":
          nZ = (0, xK.c)().replaySelection;
          break;
        case "cN":
          nZ = null !== rZ.shaderPackReach() ? "true" : "false";
          break;
        case "bN":
          nZ = wK.shaderPackPage.presetLabel(null !== rZ.shaderPackReach());
          break;
        case "WN": {
          const ZZ = rZ.shaderPackImpl();
          nZ = null === ZZ ? "none" : (0, Zv.e)(ZZ, qZ);
          break
        }
        case "dN":
          nZ = null !== (yZ = rZ.shaderPackReach()) && void 0 !== yZ && yZ.sceneDepth ? "true" : "false";
          break;
        case "EN":
          nZ = (0, Zv.h)(rZ.shaderPackReach());
          break;
        case "tN":
          nZ = (0, jK.b)();
          break;
        case "iN":
          nZ = XK.G;
          break;
        case "YN":
          nZ = (0, VC.j)();
          break;
        case "ON":
          nZ = RK.e;
          break;
        case "FN":
          nZ = zZ.shownBand;
          break;
        case "TN":
          nZ = zZ.nearBand;
          break;
        case "hN": {
          const ZZ = rZ.dF();
          nZ = null === ZZ ? YK.j : String(ZZ);
          break
        }
        case "LN":
        case "eN":
          nZ = YK.j;
          break;
        default:
          throw new Error(`Unhandled field name: ${ZZ}`)
      }
      if (void 0 === nZ) throw new Error(`Metric ${ZZ} has no value`);
      return nZ
    }

    function pv(ZZ) {
      return new yv(ZZ)
    }
    class yv {
      constructor(ZZ) {
        var fZ, aZ, sZ;
        this.shell = ZZ, this.tracker = new UC, this.gpu = new FC, this.pacing = new lC, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new vK, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new YC, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new ZK(this.tracker, ((ZZ, fZ, QZ, aZ) => {
          this.shell.mainStalled(ZZ, fZ, QZ, aZ)
        }), (ZZ => this.shell.kF(ZZ))), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || this.flush(), this.stopFirstFlushPoll())
        }, this.onVisibility = ZZ => {
          var fZ, QZ;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, ZZ.timeStamp), document.hidden) && (null === (fZ = this.opens) || void 0 === fZ || fZ.hidden(), null === (QZ = this.fights) || void 0 === QZ || QZ.take(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          var ZZ;
          this.mainStall.unloading(), null === (ZZ = this.fights) || void 0 === ZZ || ZZ.cut()
        }, this.onPageHide = () => {
          var ZZ;
          null === (ZZ = this.fights) || void 0 === ZZ || ZZ.take(), this.sending.drain()
        }, this.showFrames = function(ZZ) {
          const fZ = nC.thisPageLoadSampled;
          let QZ = 0;
          fZ && "webgpu" !== ZZ.backend && ZZ.canvas.addEventListener("webglcontextlost", (() => {
            QZ++
          }));
          const aZ = new EK.b,
            sZ = new iK({
              sampled: fZ,
              backend: ZZ.backend,
              menuOpen: MK.o,
              inGame: () => ZZ.inGame(),
              renderLosses: () => QZ + XK.J.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: HK,
              hideCauses: aZ,
              send: ZZ => {
                let {
                  values: fZ,
                  context: QZ
                } = ZZ;
                (0, nC.logClientMeasurement)("tab_show_frames", fZ, QZ)
              }
            });
          return fZ && aZ.listen(), sZ
        }(ZZ), this.opens = function(ZZ, fZ) {
          if (!AK) return null;
          const QZ = new eK({
            inGame: () => ZZ.inGame(),
            inFrame: () => ZZ.inFrame(),
            taskBegan: () => {
              fZ.missedFrames.onTask(performance.now())
            },
            taskEnded: () => {
              fZ.missedFrames.onTaskEnd(performance.now())
            },
            report: my.R
          });
          return QZ.listen(), fZ.judgeFrames((ZZ => {
            QZ.rendered(ZZ)
          })), QZ
        }(ZZ, this.tracker.limiterTelemetry), this.fights = KK(ZZ), this.worldgen = new jC(ZZ.readWorldgenCounts), (0, PK.f)(ZZ.backend, ZZ.canvas, ZZ.adapterVendor), this.tracker.start((() => !ZZ.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), fZ = "wasm", aZ = () => {
          const {
            n: fZ,
            sampleCount: QZ
          } = (0, UK.f)();
          return `${ZZ.backend}, quality steps aim at up to ${kK.c.target.maxFps} fps, pixel n ${fZ}, msaa ${QZ}`
        }, sZ = fZ => {
          fZ.setLoadCounts(ZZ.readLoadCounts), this.frameDebug = fZ
        }, (0, os.l)("frame") && QZ.e(44).then((() => QZ(66031))).then((ZZ => {
          let {
            startFrameDebug: QZ
          } = ZZ;
          sZ(QZ(fZ, aZ()))
        }), (ZZ => {
          console.error("[debug:frame] the frame topic didn't load", ZZ)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(ZZ) {
        var fZ;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(ZZ), this.tracker.onAnimationFrame(ZZ), null === (fZ = this.frameDebug) || void 0 === fZ || fZ.animationFrame()
      }
      lastAnsweredPing() {
        return this.ping.lastAnswered()
      }
      sendsWent(ZZ, fZ, QZ) {
        this.ping.onFrame(ZZ.headerWord(Np.fb.PingSent), fZ), this.sendsStartMs = fZ, this.sendsEndMs = QZ
      }
      frameRan(ZZ, fZ, QZ, aZ) {
        var sZ, GZ, pZ;
        this.ping.onFrame(ZZ.headerWord(Np.fb.PingSent), QZ);
        const yZ = this.tracker;
        this.pacing.onFrame(ZZ, yZ.isSampling(), aZ);
        const rZ = ZZ.headerWord(Np.fb.TickUs) / 1e3 + (0, Jp.P)();
        var NZ;
        (yZ.zW(rZ), this.showFrames.frameRan(ZZ, aZ), null === (sZ = this.frameDebug) || void 0 === sZ || sZ.wasmFrame(ZZ, fZ, QZ, aZ, yZ.isSampling(), rZ), null !== this.game) && (null === (NZ = this.frameDebug) || void 0 === NZ || NZ.inGame());
        const gZ = this.sendsStartMs >= fZ ? this.sendsEndMs - this.sendsStartMs : 0,
          IZ = Math.max(0, QZ - fZ - rZ - gZ);
        if ("drawn" !== aZ) {
          var CZ;
          if (yZ.limiterTelemetry.missedFrames.onUndrawnFrame(fZ, QZ), null === (CZ = this.opens) || void 0 === CZ || CZ.undrawn(), "paced" === aZ) this.pacedCpuMs += IZ, this.mainStall.paced();
          else if ("skipped" === aZ) {
            var KZ;
            this.mainStall.reset(), null === (KZ = this.fights) || void 0 === KZ || KZ.cut()
          }
          return
        }
        this.followGame(), this.mainStall.drawn(fZ), yZ.onFrameStart(fZ), null === (GZ = this.opens) || void 0 === GZ || GZ.drawn(fZ, yZ.limiterTelemetry.missedFrames.verdict), null === (pZ = this.fights) || void 0 === pZ || pZ.drawn(fZ);
        this.gpu.onFrame(ZZ.headerWord(Np.fb.GpuSampled), ZZ.headerWord(Np.fb.GpuTimed), ZZ.headerWord(Np.fb.GpuFrameUs), yZ.isSampling()) && yZ.onGpuSampleStarted(), yZ.onFrameCpu(IZ + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(fZ)
      }
      framePaced() {
        var ZZ;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (ZZ = this.frameDebug) || void 0 === ZZ || ZZ.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var ZZ, fZ;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (ZZ = this.opens) || void 0 === ZZ || ZZ.stop(), null === (fZ = this.fights) || void 0 === fZ || fZ.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ZZ = this.shell.joinedGame();
        if (ZZ !== this.game) {
          var fZ;
          const sZ = null === this.game;
          var QZ, aZ;
          if (this.game = ZZ, null !== ZZ) null === (QZ = this.frameDebug) || void 0 === QZ || QZ.joined();
          if (this.tracker.snapshotAndReset(), null === (fZ = this.fights) || void 0 === fZ || fZ.gameLeft(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, sZ) this.mainStall.newGame(), null === (aZ = this.fights) || void 0 === aZ || aZ.newGame();
          else this.mainStall.reset()
        }
        return null !== ZZ
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(ZZ) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ZZ
        }
        this.fpsFrames++;
        const fZ = ZZ - this.fpsSpanStartMs;
        if (!(fZ < DC.b)) {
          if (!document.hidden) {
            const QZ = 1e3 * this.fpsFrames / fZ;
            this.firstSpanFps ??= QZ, this.initialFps = this.firstSpanFps, this.fpsOverTime = QZ, (0, Cp.i)({
              fps: QZ,
              startMs: this.fpsSpanStartMs,
              endMs: ZZ
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ZZ
        }
      }
      flush() {
        this.sending.drain();
        const ZZ = this.followGame(),
          {
            cpuFrameMs: fZ,
            refreshHz: QZ,
            cpuBottleneck: aZ,
            frameIntervalCv: sZ,
            ...GZ
          } = this.tracker.snapshotAndReset(),
          pZ = this.shell.inGame(),
          yZ = pZ && this.inGameAtLastFlush,
          rZ = yZ ? GZ : function(ZZ) {
            let {
              frameLimiter: fZ
            } = ZZ;
            return {
              ...tC,
              frameLimiter: null === fZ ? null : "unknown"
            }
          }(GZ),
          NZ = this.pacing.snapshotAndReset(yZ),
          gZ = (0, fK.p)();
        this.inGameAtLastFlush = pZ;
        const IZ = this.shell.canSend(),
          CZ = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && IZ);
        this.ranSinceFlush = !document.hidden && IZ, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const KZ = this.shell.shaderPackSpotFrames(),
          vZ = this.spotFramesAtLastFlush,
          uZ = null !== KZ && null !== vZ && KZ !== vZ && KZ > 0;
        if (this.spotFramesAtLastFlush = KZ, !ZZ || !IZ) return;
        const qZ = !this.hasFlushedSinceConnect;
        this.hasFlushedSinceConnect = !0;
        const zZ = performance.now(),
          oZ = (0, VC.r)((0, VC.p)(zZ), this.unsentPage),
          nZ = new av({
            shell: this.shell,
            frame: {
              cpuFrameMs: fZ,
              refreshHz: QZ,
              cpuBottleneck: aZ,
              frameIntervalCv: sZ,
              ...rZ
            },
            pacing: NZ,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: oZ,
            spotDrawn: uZ,
            worn: gZ,
            worldgen: CZ
          }),
          JZ = this.game;
        let cZ = null,
          bZ = !1;
        this.sending.start([() => nZ.step(40), () => (cZ = function(ZZ) {
          const fZ = (0, LQ.h)((0, NG.g)(ZZ)),
            QZ = new Uint8Array(hZ.Wd.BYTES + fZ.length);
          return new DataView(QZ.buffer).setUint16(0, NG.b.AnalyticsUpdate, !0), QZ.set(fZ, hZ.Wd.BYTES), QZ
        }(nZ.data), !0), () => (bZ = null !== cZ && this.send(JZ, oZ, cZ), !0), () => (bZ && (0, VC.m)(nZ.data, "wasm", zZ), !0)]), (document.hidden || qZ) && this.sending.drain()
      }
      send(ZZ, fZ, QZ) {
        return this.shell.joinedGame() === ZZ && this.shell.canSend() ? function(ZZ, fZ, QZ) {
          return (0, yG.e)(), ZZ(hZ.n.Send, fZ, QZ)
        }(this.shell.writeCmd, qZ.Ld, QZ) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, CC.g), !0) : (this.unsentPage = fZ, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = fZ, !1)
      }
    }
    var rv = QZ(1845),
      Nv = QZ(1866),
      gv = QZ(1247),
      Iv = QZ(826),
      Cv = QZ(42878),
      Kv = QZ(8169);
    const vv = new Set(["forward", "backward", "left", "right"].flatMap((ZZ => uK.l[ZZ]))),
      uv = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class qv {
      constructor(ZZ) {
        this.deps = ZZ, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(ZZ, fZ, QZ) {
        const aZ = zv(ZZ, fZ);
        !this.reported && null !== aZ && this.deps.inTouchLayout() && (this.held.add(aZ), this.keys.add(`${ZZ||"none"}/${fZ}`), this.since ??= QZ)
      }
      keyUp(ZZ, fZ) {
        const QZ = zv(ZZ, fZ);
        null !== QZ && this.held.delete(QZ), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(ZZ) {
        if (this.reported || null === this.since) return;
        const fZ = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === fZ) return void this.releaseAll();
        if (ZZ - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, fZ)), this.padInHold ||= this.deps.padActive(), ZZ - this.since < 1500) return;
        const QZ = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, QZ || this.stillHolds++, (QZ || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: QZ,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (QZ ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function zv(ZZ, fZ) {
      if ("" !== ZZ) return vv.has(ZZ) ? ZZ : null;
      const QZ = fZ.toLowerCase();
      return uv.has(QZ) ? QZ : null
    }

    function hv() {
      const ZZ = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((ZZ => ZZ ? [ZZ.id.slice(0, 60)] : []));
      return ZZ.length > 0 ? ZZ.join(" | ") : "none"
    }

    function ov(ZZ) {
      const fZ = ZZ.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, nC.logClientLineFromEveryPage)(fZ, {
        ...(0, gv.d)(),
        client: "wasm",
        keys: ZZ.keys.slice(0, 120),
        holds: String(ZZ.holds),
        max_speed: ZZ.maxSpeed.toFixed(2),
        active_device: Oa.e.get("activeInputDevice"),
        pads: hv().slice(0, 160),
        pad_holds: String(ZZ.padHolds),
        focused: String(document.hasFocus()),
        site: Iv.siteUsed,
        mobile: String((0, Ar.isMobile)()),
        rN: (0, mK.c)(),
        android: String((0, Nv.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, Nv.h)(navigator.userAgent))
      })
    }

    function nv(ZZ) {
      const fZ = new qv({
        speed: () => function(ZZ) {
          if (null === ZZ || void 0 === ZZ || !ZZ.isCoreRunning || !ZZ.localPlayerAlive()) return null;
          const fZ = ZZ.api.apiView;
          return Math.hypot(hZ.t.localVel(fZ, 0, 0), hZ.t.localVel(fZ, 0, 2))
        }(ZZ()),
        inTouchLayout: () => Oa.e.get("isTouchScreen") && "inGame" === Oa.e.get("gameState") && !(0, MK.o)(),
        joystickPushed: Cv.i,
        padActive: rv.k,
        report: ov
      });
      let QZ = 0;
      const aZ = () => {
          window.clearInterval(QZ), QZ = 0
        },
        sZ = ZZ => {
          ZZ.repeat || (0, Kv.d)(ZZ.target) || (fZ.keyDown(ZZ.code, ZZ.key, performance.now()), fZ.timing && 0 === QZ && (QZ = window.setInterval((() => {
            fZ.sample(performance.now()), fZ.done ? yZ() : fZ.timing || aZ()
          }), 100)))
        },
        GZ = ZZ => {
          fZ.keyUp(ZZ.code, ZZ.key)
        },
        pZ = () => {
          fZ.releaseAll()
        };
      window.addEventListener("keydown", sZ, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", GZ, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", pZ);
      const yZ = () => {
        aZ(), window.removeEventListener("keydown", sZ, {
          capture: !0
        }), window.removeEventListener("keyup", GZ, {
          capture: !0
        }), window.removeEventListener("blur", pZ)
      };
      return yZ
    }
    var Jv = QZ(10297);
    const cv = (0, sa.k)("Noticeboard"),
      bv = (0, sa.k)("Standing Noticeboard|meta|rot4|lrud");

    function Av(ZZ) {
      return cv <= ZZ && ZZ <= bv
    }
    const Wv = new Uint8Array(bv - cv + 1);
    for (let au = cv; au <= bv; au++) Wv[au - cv] = (0, Jv.p)(sa.j[au].meta.metaStr);
    const Sv = 64,
      Lv = Sv * Sv,
      [ev, Mv, Xv, dv] = [0, 1, 2, 3];

    function Ev(ZZ) {
      var fZ, QZ;
      return "string" === typeof(null === ZZ || void 0 === ZZ || null === (fZ = ZZ.persisted) || void 0 === fZ || null === (QZ = fZ.shared) || void 0 === QZ ? void 0 : QZ.text)
    }

    function tv(ZZ, fZ) {
      let [QZ, , aZ] = fZ;
      const [sZ, , GZ] = Jv.t[ZZ][Mv];
      return QZ * sZ + aZ * GZ
    }

    function iv(ZZ, fZ, QZ) {
      return QZ[1] - fZ[1] || tv(ZZ, fZ) - tv(ZZ, QZ)
    }

    function Hv(ZZ, fZ, QZ, aZ, sZ) {
      var GZ;
      let pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ZZ(fZ[0], fZ[1], fZ[2]);
      if (!(Wv[pZ - cv] & 1 << QZ)) return null;
      const [yZ, rZ, NZ] = Jv.t[sZ][QZ], gZ = [fZ[0] + yZ, fZ[1] + rZ, fZ[2] + NZ], IZ = ZZ(gZ[0], gZ[1], gZ[2]), CZ = null === (GZ = sa.j[IZ]) || void 0 === GZ ? void 0 : GZ.meta;
      return (null === CZ || void 0 === CZ ? void 0 : CZ.rootId) === aZ && CZ.rot === sZ && Wv[IZ - cv] & 1 << (1 ^ QZ) ? gZ : null
    }

    function Pv(ZZ, fZ, QZ, aZ) {
      const sZ = ZZ(fZ, QZ, aZ);
      if (!Av(sZ)) return null;
      const {
        rootId: GZ,
        rot: pZ
      } = sa.j[sZ].meta, yZ = (fZ, QZ) => {
        let aZ = fZ,
          sZ = 1;
        for (let yZ = Hv(ZZ, aZ, QZ, GZ, pZ); yZ && sZ < Sv; yZ = Hv(ZZ, aZ, QZ, GZ, pZ)) aZ = yZ, sZ++;
        return {
          end: aZ,
          cells: sZ
        }
      }, rZ = yZ(yZ([fZ, QZ, aZ], ev).end, Xv).end, NZ = yZ(rZ, Mv).cells, [gZ, , IZ] = Jv.t[pZ][Mv];
      let CZ = 1;
      ZZ: for (; CZ < Sv; CZ++)
        for (let fZ = 0; fZ < NZ; fZ++)
          if (!Hv(ZZ, [rZ[0] + gZ * fZ, rZ[1] - CZ + 1, rZ[2] + IZ * fZ], dv, GZ, pZ)) break ZZ;
      return {
        anchor: rZ,
        rootId: GZ,
        rot: pZ,
        width: NZ,
        height: CZ
      }
    }

    function Uv(ZZ, fZ) {
      for (const QZ of function(ZZ) {
          let {
            anchor: fZ,
            rot: QZ,
            width: aZ,
            height: sZ
          } = ZZ;
          const [GZ, , pZ] = Jv.t[QZ][Mv], yZ = [];
          for (let rZ = 0; rZ < sZ; rZ++)
            for (let ZZ = 0; ZZ < aZ; ZZ++) yZ.push([fZ[0] + GZ * ZZ, fZ[1] - rZ, fZ[2] + pZ * ZZ]);
          return yZ
        }(ZZ))
        if (Ev(fZ(QZ[0], QZ[1], QZ[2]))) return QZ;
      return null
    }

    function kv(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = ZZ(QZ, aZ, sZ);
      if (!Av(GZ)) return null;
      const {
        rootId: pZ,
        rot: yZ
      } = sa.j[GZ].meta, rZ = [
        [QZ, aZ, sZ]
      ], NZ = new Set([rZ[0].join()]);
      let gZ = rZ[0],
        IZ = null;
      for (let CZ = 0; CZ < rZ.length; CZ++) {
        const QZ = rZ[CZ];
        if (iv(yZ, QZ, gZ) < 0 && (gZ = QZ), Ev(fZ(QZ[0], QZ[1], QZ[2]))) {
          const fZ = Pv(ZZ, QZ[0], QZ[1], QZ[2]);
          (!IZ || iv(yZ, fZ.anchor, IZ.anchor) < 0) && (IZ = fZ)
        }
        for (let fZ = 0; fZ < 4 && rZ.length < Lv; fZ++) {
          const aZ = Hv(ZZ, QZ, fZ, pZ, yZ);
          aZ && !NZ.has(aZ.join()) && (NZ.add(aZ.join()), rZ.push(aZ))
        }
      }
      return IZ ??= Pv(ZZ, gZ[0], gZ[1], gZ[2]), {
        cells: rZ,
        topLeft: gZ,
        rect: IZ,
        textCell: Uv(IZ, fZ)
      }
    }

    function Vv(ZZ, fZ, QZ) {
      const aZ = new Map;
      return function(ZZ, fZ, QZ) {
        var aZ, sZ, GZ, pZ, yZ, rZ, NZ;
        const gZ = kv(ZZ, fZ, QZ[0], QZ[1], QZ[2]),
          IZ = gZ ? null !== (aZ = gZ.textCell) && void 0 !== aZ ? aZ : gZ.rect.anchor : QZ,
          CZ = fZ(IZ[0], IZ[1], IZ[2]);
        return {
          pos: [QZ[0], QZ[1], QZ[2]],
          noticeboardSpan: gZ && {
            width: gZ.rect.width,
            height: gZ.rect.height
          },
          text: null !== (sZ = null === CZ || void 0 === CZ || null === (GZ = CZ.persisted) || void 0 === GZ || null === (pZ = GZ.shared) || void 0 === pZ ? void 0 : pZ.text) && void 0 !== sZ ? sZ : "",
          textSize: null !== (yZ = null === CZ || void 0 === CZ || null === (rZ = CZ.persisted) || void 0 === rZ || null === (NZ = rZ.shared) || void 0 === NZ ? void 0 : NZ.textSize) && void 0 !== yZ ? yZ : null
        }
      }(((ZZ, QZ, aZ) => fZ.ZI(ZZ, QZ, aZ)), ((fZ, QZ, sZ) => {
        const GZ = `${fZ},${QZ},${sZ}`;
        return aZ.has(GZ) || aZ.set(GZ, (0, ws.e)(ZZ, fZ, QZ, sZ)), aZ.get(GZ)
      }), QZ)
    }

    function Dv(ZZ) {
      if (ZZ === dy.d) return 0;
      const fZ = (0, Hy.d)(ZZ);
      if (void 0 !== fZ && fZ <= np.MAX_BLOCK_ID) return fZ;
      const QZ = (0, Hy.d)(ZZ.split("|")[0]);
      if (void 0 !== QZ && QZ <= np.MAX_BLOCK_ID && (0, np.rootMetaDescOf)(QZ) === ZZ) return QZ;
      throw new Error(`Invalid block name. You sent ${ZZ}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function Yv(ZZ) {
      const fZ = null !== ZZ && 0 !== (hZ.t.playerFlags(ZZ.api.apiView, 0) & hZ.Bd.CursorAim);
      fZ !== (0, oK.y)() && (0, oK.S)(fZ, null !== ZZ)
    }

    function Ov(ZZ) {
      return (0, Up.b)(kp.A, ZZ)
    }
    var Fv = QZ(44893);
    const Tv = new class {
      constructor(ZZ) {
        this.importGame = ZZ, this.loads = new Map, this.loaded = new Map
      }
      load(ZZ) {
        const fZ = (0, pZ.Lb)(ZZ);
        if (!yZ.has(fZ)) return Promise.resolve(void 0);
        let QZ = this.loads.get(fZ);
        return QZ || (QZ = this.importGame(fZ).then((ZZ => {
          const QZ = ZZ.default;
          if ("function" !== typeof QZ) throw new Error(`${fZ}'s client code has no default-exported factory`);
          return this.loaded.set(fZ, QZ), QZ
        })).catch((ZZ => {
          throw this.loads.delete(fZ), ZZ
        })), this.loads.set(fZ, QZ)), QZ
      }
      loadedFactory(ZZ) {
        const fZ = (0, pZ.Lb)(ZZ);
        if (!yZ.has(fZ)) return;
        const QZ = this.loaded.get(fZ);
        if (!QZ) throw new Error(`${fZ}'s client code started before it loaded`);
        return QZ
      }
    }((ZZ => QZ(54708)(`./${ZZ}/${ZZ}Client`)));
    let Rv = null,
      mv = null;
    async function lv(ZZ) {
      Rv ??= Promise.all([QZ.e(132), QZ.e(36)]).then((() => QZ(65971))).then((ZZ => {
        mv = ZZ.createDefaultClientPlugins
      }), (ZZ => {
        throw Rv = null, ZZ
      })), await Promise.all([Tv.load(ZZ), Rv])
    }

    function xv(ZZ) {
      ZZ.load(new ms(oy, new cy, void 0, uy.g))
    }
    let wv = !1;
    const jv = new WeakMap;

    function Bv(ZZ) {
      try {
        ZZ()
      } catch (fZ) {
        console.error("[bloxd-wasm-client] a session-end step failed", fZ)
      }
    }

    function Zu(ZZ, fZ) {
      ! function() {
        var ZZ, fZ;
        Qs.Howler.volume();
        const QZ = Qs.Howler;
        null === (ZZ = QZ._autoResume) || void 0 === ZZ || ZZ.call(QZ), null === (fZ = QZ._autoSuspend) || void 0 === fZ || fZ.call(QZ)
      }();
      const QZ = new AZ(fZ.core, fZ.memory, fZ.audio);
      let pZ;
      try {
        pZ = new Fy(QZ, fZ.options)
      } catch (KZ) {
        return ZZ.crash(Ry.x, KZ), null
      }(0, gZ.f)(Ty(QZ, pZ));
      const yZ = new AI({
        running: ZZ,
        api: QZ,
        core: fZ.core,
        memory: fZ.memory,
        staleOr: fZ.staleOr,
        reportFault: fZ.reportReplayFault,
        options: fZ.options,
        sessionInfo: fZ.sessionInfo,
        replayShaderPack: fZ.replayShaderPack
      });
      (0, Jp.F)();
      const CZ = new Gy({
        api: QZ,
        tables: pZ,
        sessionInfo: fZ.sessionInfo,
        gameFactory: ZZ => Tv.loadedFactory(ZZ),
        defaultPlugins: (ZZ, fZ, QZ, aZ) => {
          if (null === mv) throw new Error("The default plugins started before they loaded");
          return mv(ZZ, fZ, QZ, aZ)
        },
        serverOptions: fZ.options,
        onNetEvent: ZZ => {
          yZ.netEvent(ZZ), fZ.onNetEvent(ZZ)
        },
        playSound: (ZZ, QZ, aZ, sZ, GZ, pZ, yZ) => fZ.audio.playGame(ZZ, QZ, aZ, sZ, GZ, pZ, yZ),
        preloadSounds: ZZ => {
          fZ.audio.preload(ks(ZZ))
        },
        onSessionEnd: () => {
          Bv(GZ.o), Bv(My), Bv((() => {
            sZ.f.closeDialog()
          })), Bv((() => {
            fZ.audio.endSession()
          }))
        },
        beforeWrite: fZ.beforeWrite,
        beforeOp: fZ.beforeOp,
        cameraScreen: ey,
        showCameraFacing: Xy,
        reportCameraFault: fZ.reportCameraFault,
        onEventOverflow: fZ.onEventOverflow,
        screenBandY: NZ.l,
        replayEntities: yZ.entityHooks,
        hasPackModel: fZ.hasPackModel,
        connectionSuspended: fZ.connectionSuspended,
        batchUpdates: ZZ => {
          (0, aZ.unstable_batchedUpdates)(ZZ)
        }
      });
      return CZ.attach(ZZ), jv.set(CZ, yZ), Ny(CZ.items, fZ.audio), fZ.audio.preload(ks(vy)),
        function(ZZ) {
          ZZ.setClientFreeCameraGrant("isDev", !1);
          const fZ = fZ => {
            ZZ.setClientFreeCameraGrant("hasDeveloperRank", fZ.playerHasRank("developer"))
          };
          Qu.set(ZZ, (0, rZ.p)("userContextUpdated", fZ))
        }(CZ), wv || (wv = !0, (0, rZ.p)("appManagerUpdated|menuStack", (ZZ => {
          0 === ZZ.length && (0, IZ.p)().includes(IZ.e) && (0, IZ.r)(IZ.e)
        }))), CZ
    }

    function fu(ZZ) {
      try {
        ZZ.closeGame()
      } finally {
        var fZ, QZ;
        null === (fZ = jv.get(ZZ)) || void 0 === fZ || fZ.stop(), jv.delete(ZZ), null === (QZ = Qu.get(ZZ)) || void 0 === QZ || QZ(), Qu.delete(ZZ)
      }
    }
    const Qu = new WeakMap
  },
  39726: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      c: () => NZ,
      f: () => GZ
    });
    var aZ = QZ(116),
      sZ = QZ(796);

    function GZ(ZZ, fZ, QZ) {
      if ("webgpu" === ZZ) return QZ ? ((0, aZ.seedGpuVendor)(QZ), {
        vendor: QZ,
        renderer: ""
      }) : null;
      try {
        const QZ = gZ(ZZ, fZ);
        "webgl" === ZZ && QZ && (0, sZ.H)(QZ);
        const GZ = null === QZ || void 0 === QZ ? void 0 : QZ.getExtension("WEBGL_debug_renderer_info");
        if (QZ && GZ) {
          const ZZ = String(QZ.getParameter(GZ.UNMASKED_VENDOR_WEBGL)),
            fZ = String(QZ.getParameter(GZ.UNMASKED_RENDERER_WEBGL));
          return (0, aZ.seedGpuVendor)(ZZ), (0, sZ.N)(ZZ, fZ), {
            vendor: ZZ,
            renderer: fZ
          }
        }
        QZ && (0, sZ.N)(String(QZ.getParameter(QZ.VENDOR)), String(QZ.getParameter(QZ.RENDERER)))
      } catch {}
      return null
    }
    const pZ = !0;
    let yZ = !1;

    function rZ(ZZ) {
      const fZ = [];
      try {
        const QZ = gZ("webgl", ZZ);
        if (QZ) {
          const ZZ = QZ.getExtension("WEBGL_debug_renderer_info"),
            aZ = [QZ.VENDOR, QZ.RENDERER, ...ZZ ? [ZZ.UNMASKED_VENDOR_WEBGL, ZZ.UNMASKED_RENDERER_WEBGL] : []];
          fZ.push(...aZ.map((ZZ => String(QZ.getParameter(ZZ)))))
        }
      } catch {}
      const QZ = fZ.join(" ");
      yZ = pZ && /PowerVR|Imagination/.test(QZ) && QZ.includes("ANGLE"), yZ && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function NZ() {
      return yZ
    }

    function gZ(ZZ, fZ) {
      return "transferControlToOffscreen" in fZ ? "webgl" === ZZ ? fZ.getContext("webgl2") : fZ.getContext("webgl") : fZ.getContext("webgl2")
    }
  },
  54679: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ,
      f: () => yZ
    });
    var aZ = QZ(10285),
      sZ = QZ(10264),
      GZ = QZ(167),
      pZ = QZ(6640);
    const yZ = {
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
      ...rZ("White"),
      ...rZ("Orange"),
      ...rZ("Magenta"),
      ...rZ("Light Blue"),
      ...rZ("Yellow"),
      ...rZ("Lime"),
      ...rZ("Pink"),
      ...rZ("Gray"),
      ...rZ("Light Gray"),
      ...rZ("Cyan"),
      ...rZ("Purple"),
      ...rZ("Blue"),
      ...rZ("Brown"),
      ...rZ("Green"),
      ...rZ("Red"),
      ...rZ("Black"),
      ...rZ("Draugr"),
      ...rZ("Skull"),
      ...rZ("Rainbow"),
      ...NZ("Sheep"),
      ...NZ("Cow"),
      ...NZ("Pig"),
      ...NZ("Horse"),
      ...NZ("Camel"),
      ...NZ("Wolf"),
      ...NZ("Deer"),
      ...NZ("Wildcat"),
      ...gZ("Radar"),
      ...gZ("Inactive Radar"),
      ...gZ("Active Radar"),
      ...IZ("Magenta"),
      ...IZ("Light Gray"),
      ...IZ("Red"),
      ...IZ("White"),
      ...IZ("Orange"),
      ...IZ("Light Blue"),
      ...IZ("Yellow"),
      ...IZ("Lime"),
      ...IZ("Pink"),
      ...IZ("Gray"),
      ...IZ("Cyan"),
      ...IZ("Purple"),
      ...IZ("Blue"),
      ...IZ("Brown"),
      ...IZ("Green"),
      ...IZ("Black"),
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
        const ZZ = "Lunite Auto Miner";
        return {
          [ZZ]: {
            positions: [{
              block: ZZ,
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
          [`${ZZ}|meta|rot2`]: {
            positions: [{
              block: `${ZZ}|meta|rot2`,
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
          [`${ZZ}|meta|rot3`]: {
            positions: [{
              block: `${ZZ}|meta|rot3`,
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
          [`${ZZ}|meta|rot4`]: {
            positions: [{
              block: `${ZZ}|meta|rot4`,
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
        const ZZ = {
            1: ZZ => ({
              x: 0,
              z: ZZ
            }),
            2: ZZ => ({
              x: ZZ,
              z: 0
            }),
            3: ZZ => ({
              x: 0,
              z: -ZZ
            }),
            4: ZZ => ({
              x: -ZZ,
              z: 0
            })
          },
          fZ = {};
        for (let QZ = 1; QZ <= 4; QZ++) {
          const sZ = 1 === QZ ? "" : `|meta|rot${QZ}`;
          fZ[`${aZ.c[0].block}${sZ}`] = {
            positions: aZ.c.map((fZ => {
              let {
                block: aZ,
                y: GZ,
                z: pZ
              } = fZ;
              return {
                block: `${aZ}${sZ}`,
                y: GZ,
                ...ZZ[QZ](pZ)
              }
            }))
          }
        }
        return fZ
      }(),
      ... function() {
        const ZZ = {};
        for (let fZ = 1; fZ <= aZ.p; fZ++) {
          const QZ = (0, aZ.sc)(fZ),
            sZ = aZ.t[fZ - 1],
            GZ = [{
              block: QZ,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const ZZ of aZ.j)
            for (let fZ = 1; fZ <= sZ; fZ++) {
              if ("southwest" === ZZ && 1 === fZ) continue;
              const {
                x: QZ,
                z: sZ
              } = aZ.l[ZZ];
              GZ.push({
                block: (0, aZ.pc)(ZZ, fZ),
                x: QZ,
                y: fZ - 1,
                z: sZ
              })
            }
          ZZ[QZ] = {
            positions: GZ
          }
        }
        return ZZ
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
        const ZZ = {};
        for (const fZ in sZ.j) {
          const {
            model: QZ,
            meta: aZ
          } = sZ.j[fZ];
          if ("door" === QZ && !fZ.includes("|") && !fZ.startsWith("_") && fZ === aZ.rootName)
            for (let sZ = 1; sZ <= 4; sZ++)
              for (const QZ of [!1, !0]) {
                const aZ = (0, pZ.m)(fZ, sZ, QZ);
                ZZ[aZ] = {
                  positions: [{
                    block: aZ,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, pZ.m)(`_${fZ} Top`, sZ, QZ),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return ZZ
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

    function rZ(ZZ) {
      return {
        [`${ZZ} Banner`]: {
          positions: [{
            block: `${ZZ} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ZZ} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${ZZ} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ZZ} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function NZ(ZZ) {
      const fZ = (0, GZ.Qb)(ZZ);
      return {
        [fZ]: {
          positions: [{
            block: fZ,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${fZ} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${fZ} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${fZ} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${fZ}|meta|rot2`]: {
          positions: [{
            block: `${fZ}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${fZ} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${fZ} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${fZ} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${fZ}|meta|rot3`]: {
          positions: [{
            block: `${fZ}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${fZ} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${fZ} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${fZ} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${fZ}|meta|rot4`]: {
          positions: [{
            block: `${fZ}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${fZ} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${fZ} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${fZ} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function gZ(ZZ) {
      const fZ = `_${ZZ} Back`,
        QZ = `_${ZZ} Dish`;
      return {
        [ZZ]: {
          positions: [{
            block: ZZ,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: fZ,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: QZ,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${ZZ}|meta|rot2`]: {
          positions: [{
            block: `${ZZ}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${fZ}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${QZ}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${ZZ}|meta|rot3`]: {
          positions: [{
            block: `${ZZ}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${fZ}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${QZ}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${ZZ}|meta|rot4`]: {
          positions: [{
            block: `${ZZ}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${fZ}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${QZ}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function IZ(ZZ) {
      const fZ = `Small ${ZZ} Pod`;
      return {
        [fZ]: {
          positions: [{
            block: fZ,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${ZZ} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${ZZ} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const KZ in yZ) {
      for (const ZZ of yZ[KZ].positions)
        if (ZZ.id = sZ.j[ZZ.block].id, KZ === ZZ.block && (0 !== ZZ.x || 0 !== ZZ.y || 0 !== ZZ.z)) throw new Error(`Multiblock "${KZ}" has main block "${ZZ.block}" at non-origin position (${ZZ.x}, ${ZZ.y}, ${ZZ.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      yZ[sZ.j[KZ].id] = yZ[KZ]
    }
    const CZ = {};
    for (const KZ in yZ)
      for (const {
          block: ZZ,
          x: fZ,
          y: QZ,
          z: aZ
        }
        of yZ[KZ].positions) {
        const GZ = {
          mainMultiblock: KZ,
          compX: fZ,
          compY: QZ,
          compZ: aZ
        };
        CZ[ZZ] = GZ, CZ[sZ.j[ZZ].id] = GZ
      }
  },
  44542: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      f: () => sZ
    });
    const aZ = ["creative", "useCreativeInventory"];

    function sZ(ZZ) {
      return Boolean(ZZ("creative")) || Boolean(ZZ("useCreativeInventory"))
    }
  },
  39445: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      c: () => yZ,
      f: () => pZ,
      h: () => sZ,
      i: () => aZ
    });
    const aZ = {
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
      sZ = "/textures/dayNight/sun.png",
      GZ = "/textures/dayNight/moon.png",
      pZ = "/textures/dayNight/stars",
      yZ = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45866: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      h: () => GZ,
      k: () => yZ,
      m: () => pZ,
      o: () => NZ
    });
    const aZ = 64,
      sZ = 8e3,
      GZ = 20,
      pZ = 10,
      yZ = 5e3,
      rZ = yZ + 3e3;

    function NZ(ZZ, fZ) {
      const QZ = JSON.stringify(fZ);
      return 0 === ZZ.length || ZZ.length > aZ || QZ.length > sZ ? (console.error(`Not sending game message ${JSON.stringify(ZZ.slice(0,aZ))}: its type must be 1-${aZ} characters and its data's JSON at most ${sZ} (${QZ.length})`), null) : {
        Py: ZZ,
        Uy: QZ
      }
    }
  },
  44527: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      c: () => yZ
    });
    var aZ = QZ(167),
      sZ = QZ(10337);
    const GZ = new Set(sZ.i),
      pZ = new Map;

    function yZ(ZZ, fZ) {
      let QZ = pZ.get(fZ);
      void 0 === QZ && (QZ = new Map, pZ.set(fZ, QZ));
      let sZ = QZ.get(ZZ);
      return void 0 === sZ && (sZ = `${ZZ}${(0,aZ.o)(fZ)}`, QZ.set(ZZ, sZ)), sZ
    }
  },
  54682: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ
    });
    const aZ = {
      qI: 1,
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
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);