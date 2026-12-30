export const id = 82;
export const ids = [82];
export const modules = {
  54857: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK,
      g: () => rK,
      i: () => tK,
      j: () => cK,
      m: () => jK
    });
    var pK = iK(850),
      aK = iK(4706),
      AK = iK(3748),
      XK = iK(407);
    const VK = Object.freeze({
      wearers: null,
      shownBand: pK.g,
      nearBand: pK.g
    });

    function rK() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function QK(KK) {
      for (const wK of aK.t) KK[wK] = 0
    }
    const WK = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let UK = 0,
      vK = 0;

    function sK(KK, wK) {
      var iK, pK;
      const aK = KK[wK];
      return void 0 !== aK && "default" !== (null !== (iK = null === (pK = (0, AK.i)(wK, aK)) || void 0 === pK ? void 0 : pK.cosmeticPack) && void 0 !== iK ? iK : "default")
    }

    function jK(KK, wK, iK, pK) {
      KK.players++, KK.aura += iK ? 1 : 0, KK.pet += pK ? 1 : 0, KK.cape += void 0 !== wK.cape && wK.cape !== XK.f ? 1 : 0, KK.other += sK(wK, "walk") || sK(wK, "hands") ? 1 : 0
    }

    function tK(KK, wK) {
      for (const iK of aK.t) WK[iK] += KK[iK];
      UK += wK, vK++
    }

    function RK(KK, wK, iK) {
      const pK = Math.round(KK),
        aK = wK.findIndex((KK => pK < KK));
      return iK[aK < 0 ? wK.length : aK]
    }

    function cK() {
      if (0 === vK) return VK;
      const KK = {
        wearers: aK.t.map((KK => WK[KK] / vK)),
        shownBand: RK(UK / vK, [1, 4, 12], pK.L),
        nearBand: RK(WK.players / vK, [2, 6, 16], pK.y)
      };
      return QK(WK), UK = 0, vK = 0, KK
    }
  },
  45799: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => XK
    });
    var pK = iK(137),
      aK = iK(39863);

    function AK(KK, wK) {
      return "pet" === KK || "aura" === KK ? (0, aK.c)(wK, KK) : null
    }

    function XK(KK, wK) {
      var iK, AK, XK;
      return null !== (iK = null !== (AK = (0, pK.b)(KK, wK)) && void 0 !== AK ? AK : null === (XK = (0, aK.e)(wK)) || void 0 === XK ? void 0 : XK.ownInFirstPerson) && void 0 !== iK && iK
    }
  },
  11011: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      d: () => AK
    });
    var pK = iK(11001);
    let aK = {
      open: async () => {
        throw new Error(pK.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function AK(KK) {
      aK = KK
    }

    function XK() {
      return aK
    }
  },
  54842: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      f: () => aK
    });
    const pK = new Map;

    function aK(KK, wK) {
      pK.set(KK, wK)
    }

    function AK(KK) {
      return KK ? pK.get(KK) : void 0
    }
  },
  11001: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => QK,
      f: () => WK,
      j: () => rK
    });
    var pK = iK(29);
    const aK = 1500,
      AK = 1e3,
      XK = {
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
      VK = new Set(Object.values(XK).filter((KK => "Error" === KK.type)).map((KK => KK.text)));

    function rK(KK) {
      return KK instanceof Error && VK.has(KK.message) ? KK.message : void 0
    }

    function QK(KK) {
      pK.m.OU("hideBottomMessage", KK.text)
    }

    function WK(KK) {
      var wK;
      const iK = null !== (wK = KK.timeoutMs) && void 0 !== wK ? wK : "Error" === KK.type ? aK : AK;
      pK.m.OU("showBottomMessage", {
        message: KK.text,
        timeoutLength: iK,
        type: KK.type
      })
    }
  },
  45790: (KK, wK, iK) => {
    function pK(KK) {
      switch (KK.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    iK.d(wK, {
      b: () => AK,
      e: () => XK,
      f: () => aK,
      h: () => pK
    });
    const aK = 8,
      AK = 4,
      XK = 3
  },
  54849: (KK, wK, iK) => {
    function pK(KK, wK) {
      return wK < 0 || KK < wK ? KK : KK - wK
    }
    iK.d(wK, {
      e: () => pK
    })
  },
  14003: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(26),
      aK = iK(1130),
      AK = iK(96);

    function XK() {
      const KK = pK.e.get("clientEscMenuOptions");
      return pK.e.get("isTouchScreen") || (0, AK.isMobile)() ? (0, aK.t)(KK) : KK.mouseSensitivity
    }
  },
  54835: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK,
      d: () => aK
    });
    const pK = ["recording", "freecam", "keyframe"];

    function aK() {
      const KK = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(KK[1]) << 32n | BigInt(KK[0])
    }
  },
  44427: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK,
      f: () => rK,
      h: () => VK
    });
    var pK = iK(1561),
      aK = iK(44404);
    const AK = new TextDecoder,
      XK = new TextEncoder;

    function VK(KK, wK) {
      const iK = KK.queries.entityName(wK);
      if (iK === aK.zc) return;
      const XK = KK.memoryData(KK.scratch(), 4 + iK, 4, "entity_name's answer");
      if (!XK) return;
      const VK = XK.getUint32(0, !0),
        rK = AK.decode(new Uint8Array(XK.buffer, XK.byteOffset + 4, iK));
      return (0, pK.c)(rK, !1, VK === aK.Ed ? null : VK)
    }

    function rK(KK, wK, iK) {
      const pK = XK.encode(iK);
      if (pK.length > aK.zb) return !1;
      const AK = KK.memoryView(Uint8Array, KK.scratch(), pK.length, "has_effect's name");
      return !!AK && (AK.set(pK), 1 === KK.queries.hasEffect(wK, pK.length))
    }

    function QK(KK, wK, iK, pK) {
      const XK = KK.queries.blockData(wK, iK, pK);
      if (XK === aK.zc) return;
      const VK = KK.memoryView(Uint8Array, KK.scratch(), XK, "block_data's answer");
      return VK ? JSON.parse(AK.decode(VK)) : void 0
    }
  },
  39704: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      h: () => rK
    });
    var pK = iK(26);
    const aK = 24,
      AK = "farNametags",
      XK = 1e5;

    function VK() {
      var KK;
      return null === (KK = pK.e.get("showDistantNametags")) || void 0 === KK || KK
    }

    function rK() {
      var KK;
      return null !== (KK = function() {
        const KK = new URLSearchParams(window.location.search).get(AK),
          wK = null === KK || "" === KK ? NaN : Number(KK);
        return Number.isFinite(wK) && wK >= 0 ? Math.min(wK, XK) : null
      }()) && void 0 !== KK ? KK : VK() ? 0 : aK
    }
  },
  45786: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      blockIdOf: () => Tj,
      clearWasmCameraScreen: () => JV,
      creativeItemIds: () => gX.creativeItemIds,
      decodeMapSettings: () => Ej,
      drainTextRerasters: () => bU.e,
      enchantmentPerksOf: () => gX.enchantmentPerksOf,
      endGameHost: () => Vt,
      followCursorAim: () => Gj,
      followMenuPrefs: () => Or,
      loadAudio: () => wt,
      loadClientGame: () => Kt,
      loadTextIcons: () => bU.f,
      rasterText: () => NU.d,
      readBoardToEdit: () => mj,
      readDrawCensus: () => kj.i,
      reloadTextImages: () => bU.q,
      setTextHost: () => bU.u,
      setTextLocalPlayer: () => bU.y,
      showInCreativeInvenOf: () => gX.showInCreativeInvenOf,
      startGameHost: () => Xt,
      startShellAnalytics: () => Uj,
      startSkyFeed: () => Wv,
      textChanged: () => bU.G,
      warmText: () => NU.i,
      wasmCameraScreen: () => DV,
      watchTouchWalkKeys: () => Hj
    });
    var pK = iK(78),
      aK = (iK(42714), iK(1342)),
      AK = iK(42914),
      XK = iK(146);
    const VK = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var rK = iK(29),
      QK = iK(7056),
      WK = iK(42912),
      UK = iK(1610),
      vK = iK(420),
      sK = iK(154),
      jK = iK(425);
    const tK = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...jK.l.map((KK => `${KK} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...sK.i, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var RK = iK(8638),
      cK = iK(42339),
      PK = iK(44404);
    const uK = PK.Db / 4,
      YK = PK.m.PlaySound,
      qK = PK.m.SoundReset,
      gK = RK.gb.ReplayFailed,
      IK = RK.gb.RecorderEvent;
    class LK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = KK, this.memory = wK, this.audio = iK, this.serverIds = new Int32Array(256).fill(PK.Nc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(PK.r.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new PK.W(KK, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.iKK(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(KK, wK) {
        const iK = this.eventView();
        return new Uint8Array(iK.buffer, iK.byteOffset + KK, wK)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return PK.r.localId(this.apiView, 0)
      }
      localDeaths() {
        return PK.r.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const KK = this.apiView,
          wK = PK.r.entRenderPtr(KK, 0),
          iK = PK.r.entVisPtr(KK, 0),
          pK = PK.r.entCapacity(KK, 0);
        if (wK !== this.renderPtr || iK !== this.visPtr || pK !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = wK, this.visPtr = iK, this.capacity = pK, this.renderBuffer = this.buffer;
          const KK = this.memoryView(Float32Array, wK, pK * uK, "the render array"),
            aK = this.memoryView(Uint8Array, iK, pK, "the visibility array");
          this.renderCapacity = KK && aK ? pK : 0, this.render = KK && aK ? KK : new Float32Array(0), this.vis = KK && aK ? aK : new Uint8Array(0)
        }
      }
      memoryView(KK, wK, iK, pK) {
        try {
          return (0, cK.q)(KK, this.memory().buffer, wK, iK, pK)
        } catch (aK) {
          return this.keepCorruption(aK), null
        }
      }
      memoryData(KK, wK, iK, pK) {
        try {
          return (0, cK.d)(this.memory().buffer, KK, wK, iK, pK)
        } catch (aK) {
          return this.keepCorruption(aK), null
        }
      }
      scratchData(KK, wK) {
        const iK = this.scratch(),
          pK = this.scratchView;
        return (null === pK || void 0 === pK ? void 0 : pK.buffer) === this.memory().buffer && pK.byteOffset === iK && pK.byteLength >= KK ? pK : (this.scratchView = this.memoryData(iK, KK, 8, wK), this.scratchView)
      }
      reportCorruption(KK) {
        this.keepCorruption(new cK.c(KK))
      }
      keepCorruption(KK) {
        if (!(KK instanceof cK.c)) throw KK;
        this.corruption ??= KK
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(KK, wK, iK) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: pK,
          len: aK
        } = KK;
        this.eventsPtr = pK, this.eventsLen = aK, this.eventsBuffer = null;
        const AK = this.eventView();
        for (let QK = 0; QK < aK;) {
          const KK = AK.getUint32(QK, !0),
            iK = 65535 & KK,
            pK = KK >>> 16,
            aK = QK + RK.eb;
          if (iK === PK.m.EntitySpawned) {
            var XK;
            if (pK !== PK.Gb.BYTES) throw CK(iK, QK, pK);
            const KK = PK.Gb.serverId(AK, aK);
            this.spawned(KK, PK.Gb.index(AK, aK), PK.Gb.kind(AK, aK)), null === (XK = wK.entityAdded) || void 0 === XK || XK.call(wK, KK)
          } else if ((iK === PK.m.ChunkSlot || iK === PK.m.EntityInfoChanged) && !(0, PK.Td)(iK, AK, aK, pK, wK)) throw CK(iK, QK, pK);
          QK = aK + (0, RK.Qe)(pK)
        }
        try {
          var VK;
          null === (VK = wK.afterPrescan) || void 0 === VK || VK.call(wK), this.throwCorruption(), !iK() && this.dispatch(KK, wK, iK) && (this.throwCorruption(), this.applyListener(), void 0 !== KK.afterWalkMs && (KK.afterWalkMs = performance.now()), wK.afterWalk(KK.kind)), this.throwCorruption()
        } catch (rK) {
          throw rK instanceof cK.c && (this.corruption ??= rK), rK
        } finally {
          iK() || null !== this.corruption || this.applyDespawns(aK, wK)
        }
      }
      applyDespawns(KK, wK) {
        const iK = this.eventView();
        for (let aK = 0; aK < KK;) {
          const KK = iK.getUint32(aK, !0),
            AK = aK + RK.eb;
          if ((65535 & KK) === PK.m.EntityDespawned && KK >>> 16 === PK.Gb.BYTES) {
            const KK = PK.Gb.serverId(iK, AK);
            var pK;
            if (this.despawned(KK, PK.Gb.index(iK, AK))) null === (pK = wK.entityRemoved) || void 0 === pK || pK.call(wK, KK)
          }
          aK = AK + (0, RK.Qe)(KK >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(KK, wK, iK) {
        const {
          len: pK,
          net: aK,
          netOffsets: AK
        } = KK;
        let XK = this.eventView(),
          VK = 0;
        const rK = wK.netBatch;
        for (let LK = 0; LK < pK;) {
          const KK = XK.getUint32(LK, !0),
            HK = 65535 & KK,
            hK = KK >>> 16,
            NK = LK + RK.eb,
            DK = VK < aK.length && AK[VK] === LK;
          if (DK && null !== rK && void 0 !== rK && rK.joins(aK[VK])) {
            const KK = VK;
            let QK = NK + (0, RK.Qe)(hK);
            for (VK++; QK < pK && VK < aK.length && AK[VK] === QK && rK.joins(aK[VK]);) QK += RK.eb + (0, RK.Qe)(XK.getUint32(QK, !0) >>> 16), VK++;
            const WK = VK;
            if (rK.run((() => {
                for (let pK = KK; pK < WK && !iK(); pK++) wK.netEvent(aK[pK])
              })), iK()) return !1;
            XK = this.eventView(), LK = QK;
            continue
          }
          let JK = !1;
          if (DK) wK.netEvent(aK[VK]), VK++, JK = !0;
          else if (HK === RK.gb.LocalPlayerBound) {
            var QK;
            if (hK !== RK.Wb) throw CK(HK, LK, hK);
            null === (QK = wK.localPlayerBound) || void 0 === QK || QK.call(wK, XK.getInt32(NK, !0)), JK = !0
          } else if (HK === RK.gb.LocalHurt) {
            var WK;
            if (hK !== RK.Ub) throw CK(HK, LK, hK);
            null === (WK = wK.localHurt) || void 0 === WK || WK.call(wK, XK.getInt32(NK, !0), XK.getFloat32(NK + 4, !0), XK.getUint32(NK + 8, !0)), JK = !0
          } else if (HK === RK.gb.AttackHit) {
            var UK;
            if (hK !== RK.i) throw CK(HK, LK, hK);
            const KK = XK.getFloat32(NK, !0),
              iK = XK.getFloat32(NK + 4, !0),
              pK = XK.getFloat32(NK + 8, !0),
              aK = XK.getUint32(NK + 12, !0);
            null === (UK = wK.attackHit) || void 0 === UK || UK.call(wK, KK, iK, pK, 0 !== (aK & RK.v.Crit), 0 !== (aK & RK.v.HitSelf))
          } else if (HK === RK.gb.PhysicsType) {
            var vK;
            if (hK !== RK.yc) throw CK(HK, LK, hK);
            null === (vK = wK.physicsType) || void 0 === vK || vK.call(wK, XK.getUint32(NK, !0), XK.getInt32(NK + 4, !0)), JK = !0
          } else if (HK === RK.gb.VehicleEffect) {
            var sK;
            const KK = bK(XK, NK, hK);
            if (null === KK) throw CK(HK, LK, hK);
            null === (sK = wK.vehicleEffect) || void 0 === sK || sK.call(wK, KK.op, KK.name, KK.icon, KK.level, KK.durationMs), JK = !0
          } else if (HK === RK.gb.ZoomChanged) {
            var jK;
            if (hK !== RK.xe) throw CK(HK, LK, hK);
            null === (jK = wK.zoomChanged) || void 0 === jK || jK.call(wK, XK.getFloat32(NK, !0), XK.getUint8(NK + 4)), JK = !0
          } else if (HK === RK.gb.ZoomDisabled) {
            var tK;
            if (0 !== hK) throw CK(HK, LK, hK);
            null === (tK = wK.zoomDisabled) || void 0 === tK || tK.call(wK), JK = !0
          } else if (HK === RK.gb.BhopDisabled) {
            var cK;
            if (0 !== hK) throw CK(HK, LK, hK);
            null === (cK = wK.bhopDisabled) || void 0 === cK || cK.call(wK), JK = !0
          } else if (HK === RK.gb.GameCamera) {
            var uK;
            null === (uK = wK.gameCamera) || void 0 === uK || uK.call(wK, new Uint8Array(XK.buffer, XK.byteOffset + NK, hK).slice()), JK = !0
          } else if (HK === PK.m.ChunkSlot || HK === PK.m.EntityInfoChanged);
          else if (HK >= YK && HK <= qK) {
            if (this.audio && !this.audio.onAudioEvent(HK, XK, NK, hK)) throw CK(HK, LK, hK)
          } else if (HK >= gK && HK <= IK) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(HK, XK, NK, hK)) throw CK(HK, LK, hK);
              JK = !0
            }
          } else if (HK >= PK.dd && HK <= PK.ed && HK !== RK.gb.EnvLighting) {
            if (!(0, PK.Td)(HK, XK, NK, hK, wK)) throw CK(HK, LK, hK);
            JK = !0
          }
          if (JK) {
            if (iK()) return !1;
            XK = this.eventView()
          }
          LK = NK + (0, RK.Qe)(hK)
        }
        return !iK()
      }
      applyListener() {
        var KK;
        if (!this.audio) return;
        const wK = PK.r.audioViewPtr(this.apiView, 0),
          iK = this.memory().buffer;
        let pK = this.audioView;
        (null === (KK = pK) || void 0 === KK ? void 0 : KK.buffer) === iK && pK.byteOffset === wK || (pK = (0, cK.d)(iK, wK, PK.u.BYTES, 8, "the audio view"), this.audioView = pK), pK && this.audio.applyListener(pK)
      }
      indexOf(KK) {
        return this.indexById.get("number" === typeof KK ? KK : +KK)
      }
      isLocal(KK) {
        return KK !== PK.Nc && KK === PK.r.localId(this.apiView, 0)
      }
      yI(KK) {
        const wK = [0, 0, 0];
        return this.readPosition("number" === typeof KK ? KK : +KK, wK) ? wK : null
      }
      readPosition(KK, wK) {
        const iK = this.apiView;
        if (void 0 !== this.indexById.get(KK) && this.isLocal(KK)) {
          for (let KK = 0; KK < 3; KK++) wK[KK] = PK.r.localPos(iK, 0, KK);
          return !0
        }
        return this.readDrawnPosition(KK, wK)
      }
      readDrawnPosition(KK, wK) {
        const iK = this.apiView,
          pK = this.indexById.get(KK);
        if (void 0 === pK || pK >= this.renderCapacity) return wK[0] = wK[1] = wK[2] = NaN, !1;
        const aK = pK * uK;
        for (let AK = 0; AK < 3; AK++) wK[AK] = this.render[aK + AK] + PK.r.origin(iK, 0, AK);
        return !0
      }
      checkValid(KK) {
        return void 0 !== this.indexOf(KK)
      }
      isAlive(KK) {
        const wK = this.indexOf(KK);
        if (void 0 === wK) return null;
        if (this.ensureViews(), wK >= this.renderCapacity) return null;
        const iK = this.vis[wK];
        return 0 === iK ? null : 0 !== (iK & PK.Rd.Alive)
      }
      getEntityType(KK) {
        const wK = this.indexOf(KK);
        return void 0 === wK ? this.isLocal("number" === typeof KK ? KK : +KK) ? "Player" : null : hK(this.kinds[wK])
      }
      spawned(KK, wK, iK) {
        if (wK >= 1048576) throw new cK.c(`entity ${KK} spawned at index ${wK}`);
        this.ensureIndex(wK), this.serverIds[wK] === KK && null !== this.idStr[wK] || (this.idStr[wK] = String(KK)), this.serverIds[wK] = KK, this.kinds[wK] = iK, this.indexById.set(KK, wK)
      }
      despawned(KK, wK) {
        let iK = !1;
        return this.indexById.get(KK) === wK && (this.indexById.delete(KK), iK = !0), wK < this.serverIds.length && this.serverIds[wK] === KK && (this.serverIds[wK] = PK.Nc, this.kinds[wK] = 0, this.idStr[wK] = null), iK
      }
      ensureIndex(KK) {
        const wK = this.serverIds.length;
        if (KK < wK) return;
        let iK = 2 * wK;
        for (; iK <= KK;) iK *= 2;
        const pK = new Int32Array(iK).fill(PK.Nc);
        pK.set(this.serverIds), this.serverIds = pK;
        const aK = new Uint16Array(iK);
        aK.set(this.kinds), this.kinds = aK;
        for (let AK = wK; AK < iK; AK++) this.idStr.push(null)
      }
      eventView() {
        const KK = this.memory().buffer;
        return KK !== this.eventsBuffer && (this.eventsBuffer = KK, this.events = new DataView(KK, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const KK = this.memory().buffer;
        this.buffer = KK, this.viewPtr < 0 && (this.viewPtr = this.core.Nk()), this.view = new DataView(KK, this.viewPtr, PK.r.BYTES), this.rereadDirectory()
      }
    }

    function HK(KK) {
      return KK >>> PK.c === PK.n.Item
    }

    function hK(KK) {
      var wK, iK;
      const pK = KK & PK.e;
      switch (KK >>> PK.c) {
        case PK.n.Lifeform:
          return null !== (wK = vK.j[pK]) && void 0 !== wK ? wK : null;
        case PK.n.Throwable:
          return null !== (iK = tK[pK]) && void 0 !== iK ? iK : null;
        case PK.n.Mesh:
          return "Mesh";
        case PK.n.Audio:
          return "AudioEntity";
        case PK.n.Item:
          return "Item";
        default:
          return null
      }
    }
    const NK = new TextDecoder;

    function bK(KK, wK, iK) {
      if (iK < RK.Xd.HEAD_BYTES) return null;
      const pK = KK.getUint32(wK, !0),
        aK = KK.getUint32(wK + 20, !0),
        AK = KK.getUint32(wK + 24, !0),
        XK = RK.Xd.HEAD_BYTES + (0, RK.Qe)(aK);
      if (pK !== RK.Xd.UPDATE && pK !== RK.Xd.REMOVE || aK > iK || XK + AK > iK) return null;
      const VK = (iK, pK) => NK.decode(new Uint8Array(KK.buffer, KK.byteOffset + wK + iK, pK)),
        rK = KK.getFloat64(wK + 12, !0);
      return {
        op: pK,
        level: KK.getFloat64(wK + 4, !0),
        durationMs: Number.isNaN(rK) ? null : rK,
        name: VK(RK.Xd.HEAD_BYTES, aK),
        icon: VK(XK, AK)
      }
    }

    function CK(KK, wK, iK) {
      return new cK.c(`event ${KK} at ${wK} of ${iK} bytes`)
    }
    var DK = iK(43084),
      JK = iK(710),
      MK = iK(44490);
    var OK = iK(14408),
      dK = iK(42936),
      fK = iK(2760),
      eK = iK(13733),
      oK = iK(44829),
      FK = iK(2708),
      ZK = iK(42848);
    const xK = ["linear", "easeIn", "easeOut", "easeInOut"],
      yK = ["feet", "eye"],
      zK = ["movement", "camera", "cursor"],
      SK = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function mK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (KK === wK || Number.isNaN(KK) && Number.isNaN(wK)) return !0;
      if ("object" !== typeof KK || "object" !== typeof wK || null === KK || null === wK || Array.isArray(KK) !== Array.isArray(wK)) return !1;
      const pK = KK,
        aK = wK;
      for (const AK of new Set([...Object.keys(pK), ...Object.keys(aK)]))
        if (!iK.includes(AK) && !mK(pK[AK], aK[AK])) return !1;
      return !0
    }
    const TK = 1e4,
      GK = 10,
      EK = 120,
      kK = 128,
      lK = 5e3,
      nK = 1e4,
      BK = 5e3,
      Kw = 200,
      ww = 333,
      iw = 180,
      pw = 64,
      aw = 6e5,
      Aw = 64,
      Xw = 128,
      Vw = 360,
      rw = 90,
      Qw = 1e6,
      Ww = 1e-6,
      Uw = -1,
      vw = 2,
      sw = "#000000";
    var jw = iK(43123);

    function tw(KK, wK, iK, pK) {
      if (!(pK > 0)) return wK;
      const aK = wK > KK ? Math.min(wK, KK + iK / pK) : Math.max(wK, KK - iK / pK);
      return Math.abs(wK - aK) < 1e-9 ? wK : aK
    }
    class Rw {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.gI = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: sw,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(KK) {
        !this.isGoingOut() && this.sinceTurnMs < ww ? this.waiting = {
          turn: "out",
          transition: KK
        } : (this.waiting = null, this.startOut(KK))
      }
      fadeIn(KK) {
        this.isGoingOut() ? this.sinceTurnMs < ww ? this.waiting = {
          turn: "in",
          minMs: KK
        } : (this.waiting = null, this.startIn(KK)) : this.waiting = null
      }
      advance(KK) {
        const wK = this.waiting;
        if (null === wK) return this.step(KK);
        const iK = ww - this.sinceTurnMs;
        if (iK > KK) return this.step(KK);
        const pK = this.step(iK);
        return this.waiting = null, "out" === wK.turn ? this.startOut(wK.transition) : this.startIn(wK.minMs), this.step(KK - iK) || pK
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(KK) {
        ("in" === this.phase || null === this.phase && this.clearMs < ww) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = KK.colour), this.outMs = KK.outMs, this.holdMs = KK.holdMs, this.inMs = KK.inMs
      }
      startIn(KK) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(KK, this.inMs)
      }
      step(KK) {
        const wK = this.screen;
        this.sinceTurnMs += KK, null === this.phase && (this.clearMs += KK);
        let iK = !1,
          pK = KK;
        if ("out" === this.phase) {
          const aK = (1 - wK.alpha) * this.outMs;
          if (wK.alpha = tw(wK.alpha, 1, KK, this.outMs), wK.alpha < 1) return !1;
          this.phase = "hold", this.gI = 0, pK = Math.max(0, KK - aK), iK = !0
        }
        let aK = KK;
        if ("hold" === this.phase) {
          this.gI += pK;
          const KK = Math.min(this.gI - this.holdMs, this.sinceTurnMs - ww);
          if (KK < 0 || iK) return iK;
          this.phase = "in", this.sinceTurnMs = KK, aK = KK
        }
        return "in" === this.phase && (wK.alpha = tw(wK.alpha, 0, aK, this.inMs), wK.alpha <= 0 && (this.phase = null, this.clearMs = 0)), iK
      }
    }
    const Pw = {
      HJ: 0,
      bJ: 0
    };

    function uw(KK, wK) {
      return wK[0] = KK[0], wK[1] = KK[1], wK[2] = KK[2], wK
    }

    function Yw(KK, wK) {
      return uw(KK.position, wK.position), wK.heading = KK.heading, wK.pitch = KK.pitch, wK.fov = KK.fov, wK
    }

    function qw(KK, wK) {
      return Array.isArray(KK) && KK.length === wK && KK.every(Number.isFinite)
    }

    function gw(KK) {
      return qw(KK.position, 3) && Number.isFinite(KK.heading) && Number.isFinite(KK.pitch) && Number.isFinite(KK.fov)
    }
    const Iw = xK,
      Lw = zK,
      Hw = yK;

    function hw(KK, wK, iK, pK) {
      return Number.isFinite(KK) ? Math.min(iK, Math.max(wK, KK)) : pK
    }

    function Nw(KK, wK, iK) {
      return void 0 !== KK && Number.isFinite(KK) ? Math.min(iK, Math.max(wK, KK)) : void 0
    }

    function bw(KK) {
      const wK = Qw;
      return [Math.min(wK, Math.max(-wK, KK[0])), Math.min(wK, Math.max(-wK, KK[1])), Math.min(wK, Math.max(-wK, KK[2]))]
    }

    function Cw(KK) {
      return "string" === typeof KK ? KK : qw(KK, 3) ? bw(KK) : void 0
    }
    const Dw = new RegExp("^-[1-9][0-9]*$");

    function Jw(KK) {
      return "string" === typeof KK && Dw.test(KK)
    }

    function Mw(KK) {
      const wK = [];
      if (!Array.isArray(KK)) return wK;
      for (const iK of KK.slice(0, Aw)) {
        const KK = Cw(iK);
        void 0 === KK || "string" === typeof KK && !Jw(KK) || wK.push(KK)
      }
      return wK
    }

    function Ow(KK) {
      if (!qw(KK, 3)) return;
      const wK = Math.max(Math.abs(KK[0]), Math.abs(KK[1]), Math.abs(KK[2])),
        iK = Math.hypot(KK[0] / wK, KK[1] / wK, KK[2] / wK);
      return 0 === wK || wK * iK < Ww ? void 0 : [KK[0] / wK / iK, KK[1] / wK / iK, KK[2] / wK / iK]
    }

    function dw(KK) {
      if (void 0 !== KK) return "string" === typeof KK ? Iw.includes(KK) ? KK : void 0 : qw(KK, 4) ? [hw(KK[0], 0, 1, 0), hw(KK[1], Uw, vw, 0), hw(KK[2], 0, 1, 1), hw(KK[3], Uw, vw, 1)] : "linear"
    }

    function fw(KK) {
      if (KK) return {
        maxYaw: hw(KK.maxYaw, 0, iw, 0),
        maxPitch: hw(KK.maxPitch, 0, iw, 0),
        returnMs: Nw(KK.returnMs, 0, nK)
      }
    }
    const ew = new RegExp("^#[0-9a-fA-F]{6}$");

    function ow(KK) {
      var wK;
      if ("object" !== typeof KK || null === KK) return;
      const iK = BK,
        pK = Kw;
      return {
        colour: "string" === typeof KK.colour && ew.test(KK.colour) ? KK.colour : sw,
        outMs: hw(KK.outMs, pK, iK, pK),
        holdMs: hw(null !== (wK = KK.holdMs) && void 0 !== wK ? wK : 0, 0, iK, 0),
        inMs: hw(KK.inMs, pK, iK, pK)
      }
    }

    function Fw(KK) {
      return !0 === KK || void 0
    }

    function Zw(KK) {
      if ("object" !== typeof KK || null === KK) return !1;
      const wK = KK.lookAt;
      return Number.isFinite(KK.timeMs) && qw(KK.position, 3) && (void 0 === wK || "string" === typeof wK || qw(wK, 3))
    }

    function xw(KK) {
      return {
        ...KK,
        timeMs: hw(KK.timeMs, 0, aw, 0),
        position: bw(KK.position),
        lookAt: Cw(KK.lookAt),
        lookDirection: Ow(KK.lookDirection),
        fov: Nw(KK.fov, GK, EK),
        easing: dw(KK.easing)
      }
    }

    function yw(KK) {
      const wK = [];
      if (!Array.isArray(KK)) return wK;
      for (const iK of KK.slice(0, pw)) {
        if (!Zw(iK)) continue;
        const KK = xw(iK);
        (0 === wK.length || KK.timeMs > wK[wK.length - 1].timeMs) && wK.push(KK)
      }
      return wK
    }
    var zw = iK(43128),
      Sw = iK(4777);

    function mw(KK, wK) {
      for (let iK = 0; iK < wK.length; iK++) wK[iK] = KK[iK]
    }

    function Tw(KK, wK) {
      var iK;
      return null !== (iK = KK.fov) && void 0 !== iK ? iK : wK.getDefaultFov()
    }

    function Gw(KK, wK, iK, pK, aK) {
      const AK = 2 / pK,
        XK = Math.exp(-AK * aK);
      for (let VK = 0; VK < KK.length; VK++) {
        const pK = KK[VK] - iK[VK],
          rK = (wK[VK] + AK * pK) * aK;
        KK[VK] = iK[VK] + (pK + rK) * XK, wK[VK] = (wK[VK] - AK * rK) * XK
      }
    }
    class Ew {
      constructor(KK, wK, iK, pK) {
        var aK, AK, XK, VK, rK;
        this.settings = KK, this.pv = wK, this.targets = iK, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.pD = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, ZK.z)((0, FK.g)(null !== (aK = KK.viewHeading) && void 0 !== aK ? aK : 0)),
          pitch: (0, ZK.m)((0, FK.g)(null !== (AK = KK.viewElevation) && void 0 !== AK ? AK : 45))
        }, this.closestDistance = null !== (XK = KK.closestDistance) && void 0 !== XK ? XK : Math.min(6, null !== (VK = KK.furthestDistance) && void 0 !== VK ? VK : 1 / 0), this.furthestDistance = null !== (rK = KK.furthestDistance) && void 0 !== rK ? rK : Math.max(64, this.closestDistance);
        const QK = (0, ZK.i)(this.base.heading, this.base.pitch, this.forward),
          WK = pK.position,
          UK = this.closestDistance;
        this.goal = [WK[0] + QK[0] * UK, WK[1] + QK[1] * UK, WK[2] + QK[2] * UK, UK, this.base.heading, this.base.pitch]
      }
      update(KK, wK, iK) {
        var pK, aK;
        this.placeGoal(null !== (pK = this.settings.fov) && void 0 !== pK ? pK : this.pv.getBaseFov()), this.goal[4] = (0, ZK.C)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const AK = null !== (aK = this.settings.smoothMs) && void 0 !== aK ? aK : 400;
        !this.started || AK < 1 ? (mw(this.goal, this.smoothed), this.pD.fill(0), this.started = !0) : Gw(this.smoothed, this.pD, this.goal, AK, KK), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ZK.m)(this.smoothed[5]), wK.apply(this.angles, iK);
        const XK = (0, ZK.i)(iK.heading, iK.pitch, this.forward);
        for (let VK = 0; VK < 3; VK++) iK.position[VK] = this.smoothed[VK] - XK[VK] * this.smoothed[3];
        iK.fov = Tw(this.settings, this.pv)
      }
      continueFrom(KK) {
        KK instanceof Ew && (mw(KK.goal, this.goal), mw(KK.smoothed, this.smoothed), mw(KK.pD, this.pD), this.framedTargets = KK.framedTargets, this.started = KK.started)
      }
      reset() {
        this.pD.fill(0), this.started = !1
      }
      placeGoal(KK) {
        var wK;
        let iK = 0;
        for (const QK of this.settings.targets) {
          const KK = this.targets.currentAimPoint(QK);
          KK && uw(KK, this.pointAt(iK++))
        }
        if (iK > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const KK = this.targets.aimPoint(this.pv.localPlayerId);
          KK && uw(KK, this.pointAt(iK++))
        }
        const pK = this.goal;
        if (0 === iK) return void(pK[3] = this.withinDistances(pK[3]));
        for (let QK = 0; QK < 3; QK++) {
          let KK = 1 / 0,
            wK = -1 / 0;
          for (let pK = 0; pK < iK; pK++) KK = Math.min(KK, this.points[pK][QK]), wK = Math.max(wK, this.points[pK][QK]);
          pK[QK] = (KK + wK) / 2
        }
        let aK = 0;
        for (let QK = 0; QK < iK; QK++) {
          const KK = this.points[QK];
          aK = Math.max(aK, Math.hypot(KK[0] - pK[0], KK[1] - pK[1], KK[2] - pK[2]))
        }
        const AK = Math.tan((0, FK.g)(KK) / 2),
          XK = Math.atan(AK * (!0 === this.settings.letterbox ? Sw.e : 1)),
          VK = Math.atan(AK * this.pv.getAspectRatio()),
          rK = (aK + (null !== (wK = this.settings.padding) && void 0 !== wK ? wK : 2)) / Math.sin(Math.min(XK, VK));
        pK[3] = this.withinDistances(rK)
      }
      withinDistances(KK) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, KK))
      }
      pointAt(KK) {
        return KK === this.points.length && this.points.push([0, 0, 0]), this.points[KK]
      }
    }
    class kw {
      constructor(KK) {
        this.limits = KK, this.yawOffset = 0, this.pitchOffset = 0, this.uZ = 0, this.pointedAt = null
      }
      continueFrom(KK) {
        this.limits && (this.yawOffset = KK.yawOffset, this.pitchOffset = KK.pitchOffset, this.uZ = KK.uZ)
      }
      update(KK, wK) {
        const iK = this.limits;
        if (!iK) return;
        const pK = Number.isFinite(wK.HJ) ? wK.HJ : 0,
          aK = Number.isFinite(wK.bJ) ? wK.bJ : 0;
        if (wK.pointedAt) this.uZ = 0, this.pointedAt = {
          heading: wK.pointedAt.heading,
          pitch: wK.pointedAt.pitch
        };
        else if (0 !== pK || 0 !== aK) this.uZ = 0, this.yawOffset += pK, this.pitchOffset += aK;
        else {
          const wK = Math.max(0, this.uZ + KK - 200) - Math.max(0, this.uZ - 200);
          if (this.uZ += KK, void 0 !== iK.returnMs && wK > 0) {
            const KK = iK.returnMs > 0 ? Math.exp(-3 * wK / iK.returnMs) : 0;
            this.yawOffset *= KK, this.pitchOffset *= KK
          }
        }
        this.clampOffsets(iK)
      }
      clampOffsets(KK) {
        if (KK.maxYaw >= 180) this.yawOffset = (0, ZK.B)(0, this.yawOffset);
        else {
          const wK = (0, FK.g)(KK.maxYaw);
          this.yawOffset = Math.max(-wK, Math.min(wK, this.yawOffset))
        }
        const wK = (0, FK.g)(KK.maxPitch);
        this.pitchOffset = Math.max(-wK, Math.min(wK, this.pitchOffset))
      }
      apply(KK, wK) {
        this.pointedAt && this.limits && (this.yawOffset = (0, ZK.B)(KK.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - KK.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const iK = (0, ZK.m)(KK.pitch + this.pitchOffset);
        this.pitchOffset = iK - KK.pitch, wK.heading = (0, ZK.z)(KK.heading + this.yawOffset), wK.pitch = iK
      }
      unapply(KK, wK) {
        wK.heading = (0, ZK.z)(KK.heading - this.yawOffset), wK.pitch = (0, ZK.m)(KK.pitch - this.pitchOffset)
      }
    }
    const lw = 1e-6;

    function nw(KK) {
      return Math.sqrt(KK[0] * KK[0] + KK[1] * KK[1] + KK[2] * KK[2])
    }

    function Bw(KK, wK, iK, pK, aK) {
      const AK = aK * aK,
        XK = AK * aK;
      return (2 * XK - 3 * AK + 1) * KK + (XK - 2 * AK + aK) * wK + (-2 * XK + 3 * AK) * iK + (XK - AK) * pK
    }

    function Ki(KK, wK, iK, pK, aK) {
      const AK = aK * aK;
      return (6 * AK - 6 * aK) * KK + (3 * AK - 4 * aK + 1) * wK + (-6 * AK + 6 * aK) * iK + (3 * AK - 2 * aK) * pK
    }

    function wi(KK, wK) {
      const iK = wK[0] - KK[0],
        pK = wK[1] - KK[1],
        aK = wK[2] - KK[2];
      return Math.sqrt(iK * iK + pK * pK + aK * aK)
    }

    function ii(KK, wK, iK, pK, aK, AK) {
      for (let XK = 0; XK < 3; XK++) AK[XK] = aK ? KK[XK] * pK : iK[XK] - wK[XK];
      return aK && function(KK, wK) {
        const iK = nw(KK);
        if (iK > wK) {
          const pK = wK / iK;
          KK[0] *= pK, KK[1] *= pK, KK[2] *= pK
        }
      }(AK, 3 * wi(wK, iK)), AK
    }

    function ai(KK, wK, iK, pK) {
      for (let aK = 0; aK < 3; aK++) pK[aK] = 6 * (wK[aK] - KK[aK]) - 2 * iK[aK];
      if (nw(pK) < lw)
        for (let aK = 0; aK < 3; aK++) pK[aK] = wK[aK] - KK[aK];
      return pK
    }

    function Ai(KK, wK) {
      return [2 * wK[0] - KK[0], 2 * wK[1] - KK[1], 2 * wK[2] - KK[2]]
    }

    function Xi(KK, wK, iK, pK, aK, AK, XK) {
      if (!AK && !XK) return 0;
      const VK = AK ? KK : 2 * wK - iK,
        rK = XK ? iK : 2 * wK - KK,
        QK = AK ? pK : aK,
        WK = XK ? aK : pK,
        UK = (wK - VK) / QK,
        vK = (rK - wK) / WK;
      if (UK * vK <= 0) return 0;
      const sK = (rK - VK) / (QK + WK),
        jK = 3 * Math.min(Math.abs(UK), Math.abs(vK));
      return Math.max(-jK, Math.min(jK, sK))
    }

    function Vi(KK, wK, iK, pK, aK, AK, XK) {
      const {
        u: VK,
        segmentMs: rK
      } = KK;
      if (!KK.curved) return iK + (pK - iK) * VK;
      return Bw(iK, Xi(wK, iK, pK, KK.beforeMs, rK, AK, !0) * rK, pK, Xi(iK, pK, aK, rK, KK.afterMs, !0, XK) * rK, VK)
    }

    function ri(KK) {
      return Math.abs(KK.pitch) >= ZK.b
    }
    class Qi {
      constructor(KK, wK, iK, pK, aK) {
        this.nodes = KK, this.prevNodes = iK, this.nextNodes = pK, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = KK.map(((KK, iK) => this.nodeTangent(wK, aK, iK)))
      }
      sample(KK, wK, iK) {
        const {
          index: pK,
          toIndex: aK,
          segmentMs: AK,
          curved: XK
        } = KK, VK = this.fromAngles, rK = this.toAngles, QK = this.nodeAngles(pK, iK.position, wK, VK), WK = this.nodeAngles(aK, iK.position, wK, rK);
        if (AK > 0 && "aim" !== QK && "aim" !== WK && this.liveTangent(KK, VK)) return iK.heading = (0, ZK.z)(VK.heading), void(iK.pitch = VK.pitch);
        if ("none" === QK && "none" === WK) return;
        !XK && AK > 0 && ("tangent" === QK && this.liveTangent(KK, VK), "tangent" === WK && this.liveTangent(KK, rK)), "none" === QK ? (0, ZK.n)(rK, VK) : "none" === WK && (0, ZK.n)(VK, rK);
        const UK = XK && KK.beforeIndex >= 0 && "none" !== this.nodeAngles(KK.beforeIndex, iK.position, wK, this.beforeAngles),
          vK = XK && KK.afterIndex >= 0 && "none" !== this.nodeAngles(KK.afterIndex, iK.position, wK, this.afterAngles),
          sK = (0, ZK.C)(VK.heading, rK.heading),
          jK = Vi(KK, UK ? (0, ZK.C)(VK.heading, this.beforeAngles.heading) : 0, VK.heading, sK, vK ? (0, ZK.C)(sK, this.afterAngles.heading) : 0, UK, vK);
        iK.heading = (0, ZK.z)(jK), iK.pitch = (0, ZK.m)(Vi(KK, this.beforeAngles.pitch, VK.pitch, rK.pitch, this.afterAngles.pitch, UK, vK))
      }
      nodeAngles(KK, wK, iK, pK) {
        const aK = this.rawNodeAngles(KK, wK, iK, pK);
        return "none" !== aK && ri(pK) && !this.borrowHeading(this.prevNodes[KK], wK, iK, pK) && this.borrowHeading(this.nextNodes[KK], wK, iK, pK), aK
      }
      borrowHeading(KK, wK, iK, pK) {
        const aK = this.borrowedAngles;
        return !(KK < 0 || "none" === this.rawNodeAngles(KK, wK, iK, aK) || ri(aK)) && (pK.heading = aK.heading, !0)
      }
      rawNodeAngles(KK, wK, iK, pK) {
        const aK = this.nodes[KK].keyframe;
        if (aK.lookDirection) return (0, ZK.r)(aK.lookDirection, pK), "aim";
        if (void 0 !== aK.lookAt) {
          const KK = iK(aK.lookAt);
          if (KK) return (0, ZK.v)(wK, KK, pK), "aim"
        }
        const AK = this.tangents[KK];
        return AK ? ((0, ZK.n)(AK, pK), "tangent") : "none"
      }
      liveTangent(KK, wK) {
        const iK = this.nodes[KK.index].position,
          pK = this.nodes[KK.toIndex].position,
          aK = this.derivative;
        for (let AK = 0; AK < 3; AK++) aK[AK] = Ki(iK[AK], KK.fromTangent[AK], pK[AK], KK.toTangent[AK], KK.u);
        return nw(aK) > 1e-9 ? ((0, ZK.r)(aK, wK), !0) : !(wi(iK, pK) < lw) && ((0, ZK.r)(ai(iK, pK, KK.u < .5 ? KK.toTangent : KK.fromTangent, aK), wK), !0)
      }
      nodeTangent(KK, wK, iK) {
        var pK;
        const aK = KK[iK];
        if (nw(aK) > 1e-9) return (0, ZK.r)(aK, {
          heading: 0,
          pitch: 0
        });
        const AK = null !== (pK = this.restDirectionTo(iK, iK + 1, KK, wK)) && void 0 !== pK ? pK : this.restDirectionTo(iK, iK - 1, KK, wK);
        return AK ? (0, ZK.r)(AK, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(KK, wK, iK, pK) {
        const aK = this.nodes[KK],
          AK = this.nodes[wK];
        if (!AK || wi(aK.position, AK.position) < lw) return null;
        const [XK, VK] = wK > KK ? [aK, AK] : [AK, aK], rK = ii(iK[wK], XK.position, VK.position, VK.timeMs - XK.timeMs, pK, [0, 0, 0]);
        return ai(XK.position, VK.position, rK, [0, 0, 0])
      }
    }

    function Wi(KK, wK) {
      const iK = KK.lookDirection || wK.lookDirection ? function(KK, wK) {
        if (!KK || !wK) return KK === wK;
        const iK = nw(KK),
          pK = nw(wK);
        return Math.hypot(KK[0] / iK - wK[0] / pK, KK[1] / iK - wK[1] / pK, KK[2] / iK - wK[2] / pK) < lw
      }(KK.lookDirection, wK.lookDirection) : (pK = KK.lookAt, aK = wK.lookAt, "object" !== typeof pK || "object" !== typeof aK ? pK === aK : wi(pK, aK) < lw);
      var pK, aK;
      return wi(KK.position, wK.position) < lw && KK.fov === wK.fov && iK
    }
    class Ui {
      constructor(KK, wK, iK) {
        if (this.smooth = wK, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === KK.length) throw new Error("A camera path needs at least one keyframe");
        for (let XK = 1; XK < KK.length; XK++)
          if (!(KK[XK].timeMs > KK[XK - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = KK.map((KK => {
          var wK;
          return {
            timeMs: KK.timeMs,
            position: [...KK.position],
            keyframe: KK,
            easing: (0, jw.n)(null !== (wK = KK.easing) && void 0 !== wK ? wK : "linear")
          }
        }));
        const pK = this.nodes[0],
          aK = this.nodes[this.nodes.length - 1],
          AK = iK && this.nodes.length > 1;
        AK && !Wi(pK.keyframe, aK.keyframe) && this.nodes.push({
          ...pK,
          timeMs: aK.timeMs + (aK.timeMs - pK.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = AK ? this.nodes[this.nodes.length - 1].timeMs - pK.timeMs : 0, this.prevNodes = this.nodes.map(((KK, wK) => this.neighbour(wK, -1))), this.nextNodes = this.nodes.map(((KK, wK) => this.neighbour(wK, 1))), this.prevGaps = this.prevNodes.map(((KK, wK) => KK >= 0 ? this.gapMs(wK, -1) : 0)), this.nextGaps = this.nextNodes.map(((KK, wK) => KK >= 0 ? this.gapMs(wK, 1) : 0)), this.velocities = this.nodes.map(((KK, wK) => {
          const iK = this.prevNodes[wK],
            pK = this.nextNodes[wK];
          return function(KK, wK, iK, pK, aK, AK) {
            if (AK[0] = 0, AK[1] = 0, AK[2] = 0, !KK && !iK) return AK;
            const XK = null !== KK && void 0 !== KK ? KK : Ai(null !== iK && void 0 !== iK ? iK : wK, wK),
              VK = null !== iK && void 0 !== iK ? iK : Ai(null !== KK && void 0 !== KK ? KK : wK, wK),
              rK = KK ? pK : aK,
              QK = iK ? aK : pK,
              WK = wi(XK, wK),
              UK = wi(wK, VK);
            if (WK < lw || UK < lw) return AK;
            const vK = Math.sqrt(WK),
              sK = Math.sqrt(UK),
              jK = (vK + sK) / (rK + QK);
            for (let tK = 0; tK < 3; tK++) {
              const KK = (wK[tK] - XK[tK]) / vK - (VK[tK] - XK[tK]) / (vK + sK) + (VK[tK] - wK[tK]) / sK;
              AK[tK] = KK * jK
            }
            return AK
          }(iK >= 0 ? this.nodes[iK].position : null, KK.position, pK >= 0 ? this.nodes[pK].position : null, this.prevGaps[wK], this.nextGaps[wK], [0, 0, 0])
        })), this.aim = new Qi(this.nodes, this.velocities, this.prevNodes, this.nextNodes, wK)
      }
      sample(KK, wK, iK, pK) {
        const aK = this.findSegment(this.pathTime(KK));
        this.samplePosition(aK, pK.position), this.aim.sample(aK, wK, pK);
        const {
          beforeIndex: AK,
          afterIndex: XK
        } = aK;
        pK.fov = Vi(aK, AK >= 0 ? this.fovAt(AK, iK) : 0, this.fovAt(aK.index, iK), this.fovAt(aK.toIndex, iK), XK >= 0 ? this.fovAt(XK, iK) : 0, AK >= 0, XK >= 0)
      }
      pathTime(KK) {
        const wK = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || KK <= wK) return KK;
        const iK = KK - wK;
        return wK + iK - this.loopMs * Math.floor(iK / this.loopMs)
      }
      findSegment(KK) {
        const wK = this.nodes,
          iK = this.segment;
        let pK = iK.index;
        for (KK < wK[pK].timeMs && (pK = 0); pK < wK.length - 2 && wK[pK + 1].timeMs <= KK;) pK++;
        const aK = Math.min(pK + 1, wK.length - 1),
          AK = wK[aK].timeMs - wK[pK].timeMs;
        return iK.index = pK, iK.toIndex = aK, iK.segmentMs = AK, iK.u = AK > 0 ? (0, jw.j)((KK - wK[pK].timeMs) / AK, wK[pK].easing) : 1, iK.curved = this.smooth && AK > 0, iK.beforeIndex = this.prevNodes[pK], iK.afterIndex = this.nextNodes[aK], iK.beforeMs = this.prevGaps[pK], iK.afterMs = this.nextGaps[aK], iK
      }
      samplePosition(KK, wK) {
        const {
          fromTangent: iK,
          toTangent: pK,
          curved: aK
        } = KK, AK = this.nodes[KK.index].position, XK = this.nodes[KK.toIndex].position;
        ii(this.velocities[KK.index], AK, XK, KK.segmentMs, aK, iK), ii(this.velocities[KK.toIndex], AK, XK, KK.segmentMs, aK, pK);
        const VK = KK.u;
        for (let rK = 0; rK < 3; rK++) wK[rK] = aK ? Bw(AK[rK], iK[rK], XK[rK], pK[rK], VK) : AK[rK] + (XK[rK] - AK[rK]) * VK
      }
      fovAt(KK, wK) {
        var iK;
        return null !== (iK = this.nodes[KK].keyframe.fov) && void 0 !== iK ? iK : wK
      }
      neighbour(KK, wK) {
        const iK = this.nodes.length - 1,
          pK = KK + wK;
        return pK >= 0 && pK <= iK ? pK : this.loopMs <= 0 || iK < 2 ? -1 : pK < 0 ? iK - 1 : 1
      }
      gapMs(KK, wK) {
        const iK = this.nodes.length - 1;
        if (1 === wK) {
          const wK = KK === iK ? 0 : KK;
          return this.nodes[wK + 1].timeMs - this.nodes[wK].timeMs
        }
        const pK = 0 === KK ? iK : KK;
        return this.nodes[pK].timeMs - this.nodes[pK - 1].timeMs
      }
    }

    function vi(KK, wK, iK) {
      return null !== iK && Number.isFinite(iK) ? (KK.set(wK, iK), iK) : KK.get(wK)
    }
    class si {
      constructor(KK) {
        this.pv = KK, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = wK => KK.getEntityPosition(wK), this.readAimPoint = wK => KK.getEntityAimPoint(wK)
      }
      aimPoint(KK) {
        return "string" !== typeof KK ? qw(KK, 3) ? KK : null : this.resolve(KK, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(KK) {
        const wK = "string" === typeof KK ? this.pv.getEntityAimPoint(KK) : KK;
        return wK && qw(wK, 3) ? wK : null
      }
      feetPosition(KK) {
        return this.resolve(KK, this.readFeet, this.lastFeet)
      }
      heading(KK) {
        const wK = vi(this.lastHeadings, KK, this.pv.getEntityHeading(KK));
        return void 0 !== wK ? wK : KK === this.pv.localPlayerId ? 0 : this.heading(this.pv.localPlayerId)
      }
      pitch(KK) {
        var wK;
        return null !== (wK = vi(this.lastPitches, KK, this.pv.getEntityPitch(KK))) && void 0 !== wK ? wK : 0
      }
      lookHeading(KK) {
        var wK;
        return null !== (wK = vi(this.lastLookHeadings, KK, this.pv.getEntityLookHeading(KK))) && void 0 !== wK ? wK : this.heading(KK)
      }
      resolve(KK, wK, iK) {
        const pK = wK(KK);
        let aK = iK.get(KK);
        return pK && qw(pK, 3) ? (aK || (aK = [0, 0, 0], iK.set(KK, aK)), aK[0] = pK[0], aK[1] = pK[1], aK[2] = pK[2], aK) : aK || (KK === this.pv.localPlayerId ? null : this.resolve(this.pv.localPlayerId, wK, iK))
      }
    }
    const ji = 20 * Math.PI / 180,
      ti = Math.cos(ji);
    class Ri {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(KK, wK, iK, pK) {
        this.advance(pK);
        const aK = this.slice;
        KK < wK && (KK < this.nearest[aK] || !this.holdsAlong(aK, iK)) && (this.nearest[aK] = KK, this.nearestDir.set(iK, 3 * aK));
        let AK = Math.min(KK, wK);
        for (let rK = 0; rK < 8; rK++) this.nearest[rK] < AK && this.holdsAlong(rK, iK) && (AK = this.nearest[rK]);
        const XK = this.distance,
          VK = XK < 0 || AK <= XK ? AK : AK + (XK - AK) * Math.exp(-pK / 150);
        return wK - VK < .001 ? (this.reset(), wK) : (this.distance = VK, VK)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      XwK(KK) {
        this.distance = KK.distance, this.nearest.set(KK.nearest), this.nearestDir.set(KK.nearestDir), this.slice = KK.slice, this.sliceLeftMs = KK.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(KK, wK) {
        const iK = 3 * KK;
        return wK[0] * this.nearestDir[iK] + wK[1] * this.nearestDir[iK + 1] + wK[2] * this.nearestDir[iK + 2] >= ti
      }
      advance(KK) {
        if (KK >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= KK; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function ci(KK) {
      return {
        heading: KK.heading,
        pitch: KK.pitch
      }
    }

    function Pi(KK, wK) {
      Number.isFinite(KK.heading) && Number.isFinite(KK.pitch) || (0, ZK.n)(wK, KK)
    }

    function ui(KK, wK, iK, pK, aK) {
      if (wK) return void(0, ZK.r)(wK, aK);
      const AK = pK.aimPoint(iK);
      AK && (0, ZK.v)(KK, AK, aK)
    }
    class Yi {
      constructor(KK, wK, iK, pK) {
        this.settings = KK, this.pv = wK, this.targets = iK, this.base = void 0, this.base = ci(pK)
      }
      update(KK, wK, iK) {
        var pK;
        const aK = this.settings;
        uw(aK.position, iK.position), ui(aK.position, aK.lookDirection, null !== (pK = aK.lookAt) && void 0 !== pK ? pK : this.pv.localPlayerId, this.targets, this.base), wK.apply(this.base, iK), iK.fov = Tw(aK, this.pv)
      }
      continueFrom(KK) {
        KK instanceof Yi && (0, ZK.n)(KK.base, this.base)
      }
      reset(KK) {
        Pi(this.base, KK)
      }
    }
    class qi {
      constructor(KK, wK, iK, pK) {
        this.settings = KK, this.pv = wK, this.targets = iK, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.pD = [0, 0, 0], this.started = !1, this.pull = new Ri, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new zw.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = ci(pK), this.goal = [...pK.position]
      }
      update(KK, wK, iK, pK) {
        var aK, AK;
        const XK = this.settings,
          VK = null !== (aK = XK.target) && void 0 !== aK ? aK : this.pv.localPlayerId,
          rK = this.targets.feetPosition(VK),
          QK = "eye" === XK.anchor,
          WK = QK && !XK.lookDirection && void 0 === XK.lookAt;
        this.drag.update(pK);
        let UK = !1;
        var vK, sK;
        rK && (UK = this.foundFeet && wi(this.lastFeet, rK) > 32 + .1 * KK, uw(rK, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (vK = QK ? this.targets.aimPoint(VK) : null) && void 0 !== vK ? vK : rK, VK), WK || this.drag.orbit(this.goal, null !== (sK = this.targets.aimPoint(VK)) && void 0 !== sK ? sK : rK));
        const jK = null !== (AK = XK.smoothMs) && void 0 !== AK ? AK : 0;
        !this.started || jK < 1 || UK ? (uw(this.goal, this.smoothed), this.pD.fill(0), this.started = !0) : Gw(this.smoothed, this.pD, this.goal, jK, KK), UK && this.pull.reset(), uw(this.smoothed, iK.position);
        const tK = !0 === XK.avoidTerrain ? this.pullIn(VK, KK, iK) : 1;
        let RK = this.goal;
        if ("target" === XK.offsetSpace) RK = iK.position;
        else if (tK < 1) {
          RK = this.aimOrigin;
          for (let KK = 0; KK < 3; KK++) RK[KK] = iK.position[KK] + (this.goal[KK] - this.smoothed[KK]) * tK
        }
        if (WK) {
          const wK = this.targets.lookHeading(VK),
            iK = this.targets.pitch(VK),
            pK = 1 - Math.exp(-KK / 50),
            aK = (0, ZK.z)(this.eyeHeading + (0, ZK.B)(this.eyeHeading, wK) * pK),
            AK = this.eyePitch + (iK - this.eyePitch) * pK,
            XK = VK !== this.pv.localPlayerId && Number.isFinite(aK) && Number.isFinite(AK) && !UK;
          this.eyeHeading = XK ? aK : (0, ZK.z)(wK), this.eyePitch = XK ? AK : iK, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var cK;
          this.eyeHeading = NaN, this.eyePitch = NaN, ui(RK, XK.lookDirection, null !== (cK = XK.lookAt) && void 0 !== cK ? cK : VK, this.targets, this.base)
        }
        wK.apply(WK && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, iK), iK.fov = Tw(XK, this.pv)
      }
      continueFrom(KK) {
        KK instanceof qi && mK(KK.settings.target, this.settings.target) && ((0, ZK.n)(KK.base, this.base), uw(KK.goal, this.goal), uw(KK.lastFeet, this.lastFeet), this.foundFeet = KK.foundFeet, uw(KK.smoothed, this.smoothed), uw(KK.pD, this.pD), this.started = KK.started, this.eyeHeading = KK.eyeHeading, this.eyePitch = KK.eyePitch, KK.settings.anchor === this.settings.anchor && this.drag.XwK(KK.drag), !0 === KK.settings.avoidTerrain && this.pull.XwK(KK.pull))
      }
      reset(KK) {
        Pi(this.base, KK), this.pD.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(KK, wK, iK) {
        const pK = this.targets.aimPoint(KK),
          aK = iK.position,
          AK = pK ? wi(pK, aK) : NaN;
        if (!pK || !(AK > 0)) return this.pull.reset(), 1;
        const XK = this.toCamera;
        for (let rK = 0; rK < 3; rK++) XK[rK] = (aK[rK] - pK[rK]) / AK;
        const VK = this.pull.update(function(KK, wK, iK, pK) {
          const aK = KK.raycastTerrain(wK, iK, pK);
          return null !== aK && Number.isFinite(aK) ? Math.min(pK, Math.max(0, aK - .2)) : pK
        }(this.pv, pK, XK, AK), AK, XK, wK);
        if (VK >= AK) return 1;
        for (let rK = 0; rK < 3; rK++) aK[rK] = pK[rK] + XK[rK] * VK;
        return VK / AK
      }
      placeGoal(KK, wK) {
        const iK = this.settings.offset;
        let pK = iK[0],
          aK = iK[2];
        if ("target" === this.settings.offsetSpace) {
          const KK = this.targets.heading(wK),
            AK = Math.cos(KK),
            XK = Math.sin(KK);
          pK = iK[0] * AK + iK[2] * XK, aK = -iK[0] * XK + iK[2] * AK
        }
        this.goal[0] = KK[0] + pK, this.goal[1] = KK[1] + iK[1], this.goal[2] = KK[2] + aK
      }
    }
    class gi {
      constructor(KK, wK, iK, pK) {
        var aK, AK;
        this.settings = KK, this.pv = wK, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = KK.keyframes.length > 0 ? new Ui(KK.keyframes, null === (aK = KK.smooth) || void 0 === aK || aK, null !== (AK = KK.loop) && void 0 !== AK && AK) : null, this.base = Yw(pK, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = KK => iK.aimPoint(KK)
      }
      update(KK, wK, iK) {
        this.elapsedMs += KK;
        const pK = Tw(this.settings, this.pv);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, pK, this.base) : this.base.fov = pK, uw(this.base.position, iK.position), iK.fov = this.base.fov, wK.apply(this.base, iK)
      }
      continueFrom(KK) {
        KK instanceof gi && mK(KK.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = KK.elapsedMs, Yw(KK.base, this.base))
      }
      reset(KK) {
        Pi(this.base, KK), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Ii(KK, wK) {
      return function(KK, wK) {
        return mK(KK, wK, SK)
      }(KK, wK)
    }
    class Li {
      constructor(KK, wK, iK) {
        var pK;
        this.settings = KK, this.pv = wK, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const aK = null !== iK && iK.settings.mode === KK.mode,
          AK = aK ? iK.pose : wK.getDefaultPose();
        this.pose = Yw(AK, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = Yw(aK ? iK.lastGoodPose : AK, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new kw(KK.playerLook), this.targets = null !== (pK = null === iK || void 0 === iK ? void 0 : iK.targets) && void 0 !== pK ? pK : new si(wK);
        const XK = Yw(AK, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        aK && iK.look.unapply(XK, XK), this.mode = function(KK, wK, iK, pK) {
          switch (KK.mode) {
            case "fixed":
              return new Yi(KK, wK, iK, pK);
            case "follow":
              return new qi(KK, wK, iK, pK);
            case "path":
              return new gi(KK, wK, iK, pK);
            case "frame":
              return new Ew(KK, wK, iK, pK)
          }
        }(KK, wK, this.targets, XK), aK && (this.look.continueFrom(iK.look), this.mode.continueFrom(iK.mode))
      }
      update(KK, wK) {
        return this.look.update(KK, wK), this.mode.update(KK, this.look, this.pose, wK), gw(this.pose) ? Yw(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), Yw(this.lastGoodPose, this.pose), this.mode.reset(gw(this.lastGoodPose) ? this.lastGoodPose : this.pv.getDefaultPose())), this.pose
      }
    }

    function Hi(KK) {
      return [0, 0, KK[2], KK[3]]
    }
    class Ni {
      constructor(KK) {
        this.pv = KK, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Rw, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(KK) {
        const wK = function(KK) {
          if ("object" !== typeof KK || null === KK) return {
            mode: "default"
          };
          const wK = {
              blendInMs: Nw(KK.blendInMs, 0, TK),
              blendEasing: dw(KK.blendEasing),
              transition: ow(KK.transition),
              letterbox: Fw(KK.letterbox),
              hideHud: Fw(KK.hideHud)
            },
            iK = {
              mode: "default",
              ...wK
            };
          if ("default" === KK.mode || "fixed" === KK.mode && !qw(KK.position, 3)) return iK;
          const pK = {
            ...wK,
            fov: Nw(KK.fov, GK, EK),
            playerFacing: (aK = KK.playerFacing, Lw.includes(aK) ? aK : void 0),
            playerLook: fw(KK.playerLook)
          };
          var aK, AK, XK;
          switch (KK.mode) {
            case "fixed":
              return {
                ...KK, ...pK, position: bw(KK.position), lookAt: Cw(KK.lookAt), lookDirection: Ow(KK.lookDirection)
              };
            case "follow":
              return {
                ...KK, ...pK, target: "string" === typeof KK.target ? KK.target : void 0, anchor: (XK = KK.anchor, Hw.includes(XK) ? XK : void 0), lookAt: Cw(KK.lookAt), offset: (AK = KK.offset, Array.isArray(AK) ? [hw(AK[0], -kK, kK, 0), hw(AK[1], -kK, kK, 0), hw(AK[2], -kK, kK, 0)] : [0, 0, 0]), lookDirection: Ow(KK.lookDirection), smoothMs: Nw(KK.smoothMs, 0, lK)
              };
            case "path":
              return {
                ...KK, ...pK, keyframes: yw(KK.keyframes)
              };
            case "frame":
              return {
                ...KK, ...pK, targets: Mw(KK.targets), viewHeading: Nw(KK.viewHeading, -Vw, Vw), viewElevation: Nw(KK.viewElevation, 0, rw), padding: Nw(KK.padding, 0, Xw), closestDistance: Nw(KK.closestDistance, 0, Xw), furthestDistance: Nw(KK.furthestDistance, 0, Xw), smoothMs: Nw(KK.smoothMs, 0, lK)
              };
            default:
              return iK
          }
        }(KK);
        if (mK(wK, this.pending ? this.pending.settings : this.settings)) return;
        const iK = Ii(this.settings, wK);
        if (void 0 !== wK.transition && !iK) return this.pending = {
          settings: wK,
          shot: "default" === wK.mode ? null : new Li(wK, this.pv, null)
        }, void this.fade.fadeOut(wK.transition);
        const pK = null !== this.pending;
        this.pending = null, !pK && iK || this.fade.fadeIn(Kw), this.show(wK, !1)
      }
      show(KK, wK) {
        var iK, pK;
        if (mK(KK, this.settings)) return;
        const aK = !wK && Ii(this.settings, KK);
        this.settings = KK;
        const AK = null !== this.blend && this.blend.elapsedMs > 0,
          XK = Yw(this.hasOutput ? this.output : this.pv.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === KK.mode ? null : new Li(KK, this.pv, wK ? null : this.shot), aK) return;
        const VK = wK || !this.shot && !this.hasOutput ? 0 : null !== (iK = KK.blendInMs) && void 0 !== iK ? iK : 0;
        if (VK <= 0) return void(this.blend = null);
        const rK = (0, jw.n)(null !== (pK = KK.blendEasing) && void 0 !== pK ? pK : "easeInOut");
        this.blend = {
          from: XK,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: VK,
          easing: AK ? Hi(rK) : rK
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
      update(KK, wK) {
        const iK = Number.isFinite(KK) && KK > 0 ? KK : 0;
        if (this.fade.advance(iK) && null !== this.pending) {
          const {
            settings: KK
          } = this.pending;
          this.pending = null, this.show(KK, !0)
        }
        this.loadingPositions.length = 0;
        const pK = this.pending;
        if (null !== pK && void 0 !== pK && pK.shot) {
          const KK = "path" === pK.settings.mode ? 0 : iK;
          this.noteLoadingPosition(pK.shot.update(KK, Pw).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const aK = this.shot ? this.shot.update(iK, wK) : this.pv.getDefaultPose();
        this.shot && this.noteLoadingPosition(aK.position);
        const AK = this.blend;
        if (!AK) return this.writeOutput(aK);
        AK.elapsedMs += iK;
        const XK = Math.min(1, AK.elapsedMs / AK.durationMs);
        if (AK.headingDelta = Number.isFinite(AK.headingDelta) ? (0, ZK.C)(AK.headingDelta, aK.heading - AK.from.heading) : (0, ZK.B)(AK.from.heading, aK.heading), function(KK, wK, iK, pK, aK) {
            for (let AK = 0; AK < 3; AK++) aK.position[AK] = KK.position[AK] + (wK.position[AK] - KK.position[AK]) * pK;
            aK.heading = (0, ZK.z)(KK.heading + iK * pK), aK.pitch = KK.pitch + (wK.pitch - KK.pitch) * pK, aK.fov = KK.fov + (wK.fov - KK.fov) * pK
          }(AK.from, aK, AK.headingDelta, (0, jw.j)(XK, AK.easing), this.mixed), XK >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else AK.fromScripted && this.noteLoadingPosition(AK.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(KK) {
        if (KK.every(Number.isFinite)) {
          const wK = this.loadingPositions;
          wK.push(uw(KK, this.loadingSlots[wK.length]))
        }
      }
      writeOutput(KK) {
        const wK = this.output;
        gw(KK) ? Yw(KK, wK) : this.hasOutput || Yw(this.pv.getDefaultPose(), wK), wK.pitch = (0, ZK.m)(wK.pitch);
        const iK = this.pv.getDefaultFov(),
          pK = Number.isFinite(iK) && iK > 0 && iK < 180,
          aK = pK ? Math.min(GK, iK) : GK,
          AK = pK ? Math.max(EK, iK) : EK;
        return wK.fov = Number.isFinite(wK.fov) ? Math.min(AK, Math.max(aK, wK.fov)) : AK, this.hasOutput = !0, wK
      }
    }
    var bi = iK(44443),
      Ci = iK(4969),
      Di = iK(438);

    function Ji(KK, wK) {
      switch (KK) {
        case Di.t.next:
          return 1;
        case Di.t.previous:
          return -1;
        case Di.t.view:
          return wK.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class Mi {
      constructor(KK, wK) {
        this.now = KK, this.core = wK, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var KK, wK;
        return null !== (KK = null === (wK = this.predicted) || void 0 === wK ? void 0 : wK.settings) && void 0 !== KK ? KK : null
      }
      serverCamera(KK) {
        const wK = this.afterReset || null === KK || void 0 === KK ? void 0 : KK.switchSeq;
        this.afterReset = !1;
        const iK = "number" === typeof wK && Number.isInteger(wK) && wK >= 0 ? wK : void 0,
          pK = this.serverSeq;
        if (this.serverSeq = iK, void 0 === iK || void 0 !== pK && iK < pK) return this.sent = null !== iK && void 0 !== iK ? iK : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, iK);
        const aK = this.predicted;
        return null === aK || ("follow" !== (null === KK || void 0 === KK ? void 0 : KK.mode) ? (this.drop(), !0) : !(iK < aK.seq) && (this.predicted = null, !0))
      }
      click(KK, wK, iK, pK) {
        var aK, AK;
        if (!wK || null === Ji(KK, wK) || void 0 === this.serverSeq) return null;
        const XK = this.now();
        XK - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = XK;
        const VK = ++this.sent,
          rK = function(KK, wK, iK, pK) {
            const aK = Ji(KK, wK),
              {
                order: AK
              } = wK;
            if (null === aK || 0 === aK || "follow" !== iK.mode || void 0 === iK.target) return null;
            const XK = (0, Di.Rc)(AK, iK.target, aK);
            if (null === XK || XK === iK.target) return null;
            const VK = pK(XK);
            if (null === VK) return null;
            const [rK, QK, WK] = VK, UK = AK.includes(iK.target) ? pK(iK.target) : null, vK = null !== UK && Math.hypot(UK[0] - rK, UK[1] - QK, UK[2] - WK) <= Di.v;
            return {
              ...iK,
              target: XK,
              blendInMs: vK ? Di.z : 0
            }
          }(KK, wK, null !== (aK = null === (AK = this.predicted) || void 0 === AK ? void 0 : AK.settings) && void 0 !== aK ? aK : iK, pK);
        if ("follow" !== (null === rK || void 0 === rK ? void 0 : rK.mode) || void 0 === rK.target) return null;
        this.predicted = {
          seq: VK,
          settings: rK
        };
        const QK = Number(rK.target);
        var WK;
        Number.isInteger(QK) && (null === (WK = this.core) || void 0 === WK || WK.predict(QK, VK));
        return rK
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var KK;
        null !== this.predicted && (this.predicted = null, null === (KK = this.core) || void 0 === KK || KK.clear())
      }
    }

    function Oi(KK) {
      if (!Jw(KK)) return null;
      const wK = Number(KK);
      return (0 | wK) === wK ? wK : null
    }
    class di {
      constructor(KK) {
        this.api = KK, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Lp = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = PK.Nc, this.localName = String(PK.Nc)
      }
      readView() {
        this.defaultPoseRead = !1, this.Lp = null;
        const KK = this.api.queries.directorView() >= PK.wb.BYTES ? this.api.scratchData(PK.wb.BYTES, "the director's view") : null;
        null !== KK && (this.defaultFov = (0, FK.p)(PK.wb.fov(KK, 0)), this.baseFov = (0, FK.p)(PK.wb.baseFov(KK, 0)), this.aspect = PK.wb.aspect(KK, 0), this.bodyHeading = PK.wb.bodyHeading(KK, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(KK) {
        this.viewHeading = KK
      }
      get localPlayerId() {
        const KK = PK.r.localId(this.api.apiView, 0);
        return KK !== this.localId && (this.localId = KK, this.localName = String(KK)), this.localName
      }
      getEntityPosition(KK) {
        return this.readEntity(KK) ? this.entityFeet : null
      }
      getEntityAimPoint(KK) {
        return this.readEntity(KK) ? this.entityAim : null
      }
      getEntityHeading(KK) {
        const wK = Oi(KK);
        if (null === wK) return null;
        const iK = PK.r.localId(this.api.apiView, 0);
        return wK === iK && iK !== PK.Nc ? this.viewHeading : this.readEntity(KK) ? this.entityHeading : null
      }
      getEntityPitch(KK) {
        return this.readEntity(KK) ? this.entityPitch : null
      }
      getEntityLookHeading(KK) {
        return this.readEntity(KK) ? this.entityLookHeading : null
      }
      raycastTerrain(KK, wK, iK) {
        const pK = this.api.queries.cameraSweep(KK[0], KK[1], KK[2], wK[0], wK[1], wK[2], iK);
        return pK < iK - 1e-6 ? pK : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const KK = this.defaultPose;
        KK.fov = this.defaultFov;
        const wK = this.api.queries.directorDefaultPose() >= PK.ob.BYTES ? this.api.scratchData(PK.ob.BYTES, "the director's default pose") : null;
        if (null === wK) return KK;
        for (let iK = 0; iK < 3; iK++) KK.position[iK] = PK.ob.eye(wK, 0, iK);
        return KK.heading = PK.ob.heading(wK, 0), KK.pitch = PK.ob.pitch(wK, 0), KK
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
      readEntity(KK) {
        const wK = Oi(KK);
        if (null === wK) return !1;
        if (wK === this.Lp) return this.entityLive;
        this.Lp = wK;
        const iK = this.api.queries.directorEntity(wK) >= PK.pb.BYTES ? this.api.scratchData(PK.pb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== iK, null === iK) return !1;
        for (let AK = 0; AK < 3; AK++) this.entityFeet[AK] = PK.pb.feet(iK, 0, AK), this.entityAim[AK] = this.entityFeet[AK];
        this.entityAim[1] += PK.pb.eyeHeight(iK, 0), this.entityHeading = PK.pb.heading(iK, 0);
        const pK = PK.pb.pitch(iK, 0);
        this.entityPitch = Number.isNaN(pK) ? null : pK;
        const aK = PK.pb.lookHeading(iK, 0);
        return this.entityLookHeading = Number.isNaN(aK) ? null : aK, !0
      }
    }
    const fi = {
        mode: "default"
      },
      ei = {
        show: () => {},
        clear: () => {}
      };

    function oi() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Fi {
      constructor(KK) {
        this.options = KK, this.pv = void 0, this.director = void 0, this.latest = fi, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          HJ: 0,
          bJ: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = PK.lb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.PD = new Int32Array(3 * PK.Bd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * PK.Bd), this.switchPrediction = void 0, this.pv = new di(KK.api), this.director = new Ni(this.pv), this.switchPrediction = new Mi((() => this.now()), KK.watched)
      }
      settingsChanged(KK) {
        let wK = fi;
        if (KK.length > 0) try {
          wK = (0, bi.e)(KK)
        } catch {}
        this.latest = wK, this.switchPrediction.serverCamera(wK) && (this.pending = wK)
      }
      predictSpectatorSwitch(KK, wK) {
        const iK = this.switchPrediction.click(KK, wK, this.latest, (KK => this.pv.getEntityPosition(KK)));
        null !== iK && (this.pending = iK)
      }
      call(KK, wK, iK, pK, aK, AK) {
        var XK, VK;
        this.holding = !1;
        const rK = this.answeredPose && 0 === (pK & PK.sb.Held);
        let QK;
        try {
          QK = this.answer(KK, wK, iK, pK, aK, AK), this.threw = !1
        } catch (WK) {
          this.options.reportError(WK);
          QK = !this.threw && this.answeredPose && !rK ? this.sendLastPose() : PK.lb.None, this.threw = !0
        }
        return this.answeredPose = QK !== PK.lb.None, this.holding = this.answeredPose && !rK, null === (XK = (VK = this.options).showFacing) || void 0 === XK || XK.call(VK, this.holding ? this.facing : null), QK
      }
      holdsView() {
        return this.holding
      }
      answer(KK, wK, iK, pK, aK, AK) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          pv: XK
        } = this;
        XK.readView();
        if (0 !== (pK & PK.sb.Held) || XK.setViewHeading((0, ZK.z)(XK.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const KK = this.pending;
          this.pending = void 0, this.director.setSettings(KK), this.syncShownSettings()
        }
        this.readLook((0, Ci.e)(wK), (0, Ci.e)(iK), pK, (0, Ci.e)(aK), (0, Ci.e)(AK));
        const VK = this.director.update(KK / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !VK) return PK.lb.None;
        const rK = this.lastPose;
        return uw(VK.position, rK.position), rK.heading = (0, ZK.z)(VK.heading), rK.pitch = (0, ZK.m)(VK.pitch), rK.fovRadians = (0, FK.g)(VK.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return PK.lb.Pose;
        switch (this.facing) {
          case "camera":
            return PK.lb.FaceCamera;
          case "cursor":
            return PK.lb.FaceCursor;
          default:
            return PK.lb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: KK,
          heading: wK,
          pitch: iK,
          fovRadians: pK
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(KK[0], KK[1], KK[2], wK, iK, pK) ? PK.lb.None : this.lastAnswer
      }
      afterFrame(KK) {
        KK ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = fi, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const KK = this.holding;
        this.idle(), this.holding = KK
      }
      idle() {
        var KK, wK, iK;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Ni(this.pv), this.pending = null !== (KK = this.switchPrediction.shown()) && void 0 !== KK ? KK : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (wK = (iK = this.options).showFacing) || void 0 === wK || wK.call(iK, null), this.setCentres(0)
      }
      syncShownSettings() {
        const KK = this.director.getSettings();
        if (KK === this.shownSettings) return;
        this.shownSettings = KK;
        const wK = function(KK) {
          var wK;
          const iK = "default" === KK.mode ? "movement" : null !== (wK = KK.playerFacing) && void 0 !== wK ? wK : "movement";
          return "cursor" === iK ? {
            facing: iK,
            mouseTurns: null
          } : {
            facing: iK,
            mouseTurns: "default" !== KK.mode && void 0 !== KK.playerLook ? "look" : "view"
          }
        }(KK);
        this.facing = wK.facing, this.mouseTurns = wK.mouseTurns
      }
      readLook(KK, wK, iK, pK, aK) {
        const AK = this.look;
        (0, zw.i)(AK);
        const XK = 0 !== (iK & PK.sb.LookPointed);
        if (null === this.mouseTurns && !XK) return AK.HJ = 0, AK.bJ = 0, void(AK.pointedAt = void 0);
        let VK;
        XK && (this.pointedAt.heading = pK, this.pointedAt.pitch = aK, VK = this.pointedAt);
        const {
          pv: rK
        } = this;
        rK.setViewHeading(function(KK, wK, iK, pK, aK, AK) {
          return AK.HJ = 0, AK.bJ = 0, AK.pointedAt = void 0, void 0 !== pK ? aK ? (AK.pointedAt = pK, KK) : (0, ZK.z)(pK.heading) : aK ? (AK.HJ = wK, AK.bJ = iK, KK) : (0, ZK.z)(KK + wK)
        }(rK.getViewHeading(), KK, wK, VK, "look" === this.mouseTurns, AK))
      }
      writeCentres(KK) {
        const wK = this.next,
          iK = Math.min(KK.length, PK.Bd);
        for (let pK = 0; pK < iK; pK++)
          for (let iK = 0; iK < 3; iK++) wK[3 * pK + iK] = Math.floor(KK[pK][iK] / PK.B);
        this.setCentres(iK)
      }
      setCentres(KK) {
        const {
          PD: wK,
          next: iK
        } = this;
        let pK = KK === this.centresLen;
        for (let aK = 0; pK && aK < 3 * KK; aK++) pK = wK[aK] === iK[aK];
        pK || (wK.fill(0), wK.set(iK.subarray(0, 3 * KK)), this.centresLen = KK, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const KK = this.options.cmd();
        null !== KK && (0, PK.Cf)(KK, 0, this.PD, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var KK, wK, iK;
        return null !== (KK = null === (wK = (iK = this.options).screen) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : ei
      }
      hidden() {
        var KK;
        return (null !== (KK = this.options.isPageHidden) && void 0 !== KK ? KK : oi)()
      }
      now() {
        var KK, wK, iK;
        return null !== (KK = null === (wK = (iK = this.options).now) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : performance.now()
      }
    }
    var Zi = iK(866);
    var xi = iK(42350);
    const yi = PK.B * PK.B * PK.B,
      zi = Math.log2(PK.B),
      Si = PK.B - 1,
      mi = 65535,
      Ti = PK.Q.BYTES / 4,
      Gi = new Uint16Array(yi);

    function Ei(KK, wK, iK) {
      return KK * PK.B * PK.B + wK * PK.B + iK
    }
    class ki {
      constructor(KK) {
        this.chunk = KK
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(KK, wK, iK) {
        return Ei(KK, wK, iK)
      }
    }
    class li {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class ni {
      constructor(KK, wK, iK, pK) {
        this.table = KK, this.slot = wK, this.generation = iK, this.epoch = pK, this.Gs = new ki(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Gi, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get QwK() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get VwK() {
        const KK = this.gameVoxels(),
          wK = this.layers ??= new Uint16Array(PK.B);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let iK = 0; 0 !== this.staleLayers; iK++) {
          const pK = 1 << iK;
          0 !== (this.staleLayers & pK) && (this.staleLayers &= ~pK, wK[iK] = Bi(KK, iK))
        }
        return wK
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const KK = this.voxelData(),
          wK = this.writes;
        if (null === wK || 0 === wK.ids.size) return KK;
        if (wK.from !== KK) {
          const iK = wK.patched ??= new Uint16Array(yi);
          iK.set(KK);
          for (const [KK, pK] of wK.ids) iK[KK] = pK;
          wK.from = KK
        }
        return wK.patched
      }
      written(KK) {
        var wK;
        return null === (wK = this.writes) || void 0 === wK ? void 0 : wK.ids.get(KK)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(KK, wK, iK) {
        const pK = this.writes ??= new li;
        pK.ids.set(KK, wK), iK && pK.cleared.add(KK), null !== pK.from && (pK.patched[KK] = wK);
        const aK = 1 << (KK >> zi & Si);
        pK.layers |= aK, this.staleLayers |= aK, this.writeCount++
      }
      clearWrites() {
        const KK = this.writes;
        null !== KK && (this.staleLayers |= KK.layers, KK.ids.clear(), KK.cleared.clear(), KK.layers = 0, KK.from = null)
      }
      dataCleared(KK) {
        var wK;
        return !0 === (null === (wK = this.writes) || void 0 === wK ? void 0 : wK.cleared.has(KK))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const KK = this.table.slotWords(),
          wK = this.slot * Ti;
        if (this.epoch !== this.table.epoch || wK + Ti > KK.length || 0 === KK[wK + 3] || KK[wK + 2] !== this.generation) return this.data = Gi, this.dataPtr = 0, Gi;
        this.version = KK[wK + 1];
        const iK = KK[wK + 0],
          pK = KK.buffer;
        return iK === this.dataPtr && pK === this.dataBuffer || (this.dataPtr = iK, this.dataBuffer = pK, this.data = this.table.voxelsAt(pK, iK)), this.data
      }
    }

    function Bi(KK, wK) {
      const iK = KK[wK * PK.B];
      for (let pK = 0; pK < PK.B; pK++) {
        const aK = Ei(pK, wK, 0);
        for (let wK = 0; wK < PK.B; wK++)
          if (KK[aK + wK] !== iK) return mi
      }
      return iK
    }
    const Kp = new Uint32Array(0);

    function wp(KK, wK, iK) {
      return Ei(KK & Si, wK & Si, iK & Si)
    }
    class ip {
      constructor(KK, wK) {
        this.memory = KK, this.apiView = wK, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Kp, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Kp, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(KK, wK, iK, pK, aK, AK) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, AK === PK.R.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (AK !== PK.R.Stored && AK !== PK.R.Unloaded) throw new cK.c(`ChunkSlot flags ${AK}`);
        const XK = (0, xi.e)(KK, wK, iK);
        if (XK < 0) return null;
        if (AK === PK.R.Unloaded) return this.chunks.delete(XK), null;
        const VK = this.chunks.get(XK);
        return (null === VK || void 0 === VK ? void 0 : VK.slot) === pK && VK.generation === aK || this.chunks.set(XK, new ni(this, pK, aK, this.epoch)), void 0 === VK ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const KK = this.apiView(),
          wK = PK.r.chunkSlotsPtr(KK, 0),
          iK = PK.r.chunkSlotsLen(KK, 0);
        wK === this.slotsPtr && iK === this.slotsLen || (this.slotsPtr = wK, this.slotsLen = iK, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const KK = this.apiView(),
          wK = PK.r.walkThroughPtr(KK, 0),
          iK = PK.r.walkThroughLen(KK, 0);
        wK === this.walkPtr && iK === this.walkLen || (this.walkPtr = wK, this.walkLen = iK, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const KK of this.written) KK.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const KK = this.memory().buffer;
        var wK;
        KK !== this.slotsBuffer && (this.slotsBuffer = KK, this.slots = null !== (wK = (0, cK.q)(Uint32Array, KK, this.slotsPtr, this.slotsLen * Ti, "the chunk directory")) && void 0 !== wK ? wK : Kp);
        return this.slots
      }
      voxelsAt(KK, wK) {
        try {
          var iK;
          return null !== (iK = (0, cK.q)(Uint16Array, KK, wK, yi, "a chunk's voxels")) && void 0 !== iK ? iK : Gi
        } catch (pK) {
          if (!(pK instanceof cK.c)) throw pK;
          return this.corruption ??= pK, Gi
        }
      }
      chunk(KK, wK, iK) {
        var pK;
        return null !== (pK = this.chunks.get((0, xi.e)(KK, wK, iK))) && void 0 !== pK ? pK : null
      }
      isLoaded(KK, wK, iK) {
        return void 0 !== this.chunkAt(Math.floor(KK), Math.floor(wK), Math.floor(iK))
      }
      jr(KK, wK, iK) {
        var pK;
        const aK = Math.floor(KK),
          AK = Math.floor(wK),
          XK = Math.floor(iK),
          VK = this.chunkAt(aK, AK, XK);
        if (!VK) return 0;
        const rK = wp(aK, AK, XK);
        return null !== (pK = VK.written(rK)) && void 0 !== pK ? pK : VK.voxelData()[rK]
      }
      setOverlay(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const AK = this.chunkAt(KK, wK, iK);
        return !!AK && (AK.hasWrites() || this.written.push(AK), AK.write(wp(KK, wK, iK), pK, aK), !0)
      }
      version(KK, wK, iK) {
        var pK, aK;
        return null !== (pK = null === (aK = this.chunks.get((0, xi.e)(KK, wK, iK))) || void 0 === aK ? void 0 : aK.QwK) && void 0 !== pK ? pK : null
      }
      scan(KK, wK, iK, pK, aK, AK, XK, VK) {
        const rK = PK.B;
        let QK = 0;
        for (let WK = Math.floor(wK / rK); WK * rK < aK; WK++) {
          const UK = WK * rK,
            vK = Math.min(aK - UK, rK);
          for (let aK = Math.floor(KK / rK); aK * rK < pK; aK++) {
            const sK = aK * rK,
              jK = Math.min(pK - sK, rK);
            for (let pK = Math.floor(iK / rK); pK * rK < AK; pK++) {
              const tK = this.chunks.get((0, xi.e)(aK, WK, pK));
              if (!tK) continue;
              const RK = pK * rK,
                cK = Math.max(iK - RK, 0),
                PK = Math.min(AK - RK, rK),
                uK = tK.VwK,
                YK = tK.gameVoxels();
              for (let iK = Math.max(wK - UK, 0); iK < vK; iK++) {
                const wK = uK[iK];
                if (wK === mi || 0 !== XK[wK]) {
                  QK++;
                  for (let wK = Math.max(KK - sK, 0); wK < jK; wK++) {
                    const KK = Ei(wK, iK, 0);
                    for (let pK = cK; pK < PK; pK++) {
                      const aK = YK[KK + pK];
                      0 !== XK[aK] && VK.push(sK + wK, UK + iK, RK + pK, aK)
                    }
                  }
                }
              }
            }
          }
        }
        return QK
      }
      columnTops(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        ! function(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK) {
          const UK = Zi.k.TU,
            vK = aK - iK;
          let sK = vK * (AK - pK);
          QK.fill(0, 0, sK);
          for (let jK = Math.floor((VK - 1) / UK);
            (jK + 1) * UK > XK; jK--) {
            const tK = jK * UK;
            for (let RK = Math.floor(iK / UK); RK * UK < aK; RK++) {
              const cK = RK * UK,
                PK = Math.max(iK - cK, 0),
                uK = Math.min(aK - cK, UK);
              for (let aK = Math.floor(pK / UK); aK * UK < AK; aK++) {
                const YK = KK(RK, jK, aK);
                if (!YK) continue;
                const qK = aK * UK,
                  gK = Math.max(pK - qK, 0),
                  IK = Math.min(AK - qK, UK),
                  LK = YK.VwK,
                  HK = YK.Gs,
                  hK = HK.data;
                for (let KK = Math.min(VK - 1 - tK, UK - 1); KK >= Math.max(XK - tK, 0); KK--) {
                  const aK = LK[KK],
                    AK = aK === wK;
                  if (AK || 0 !== rK[aK]) {
                    for (let wK = PK; wK < uK; wK++)
                      for (let XK = gK; XK < IK; XK++) {
                        const VK = (qK + XK - pK) * vK + cK + wK - iK;
                        if (0 !== QK[VK]) continue;
                        const UK = AK ? hK[HK.index(wK, KK, XK)] : aK;
                        0 !== rK[UK] && (QK[VK] = UK, WK[VK] = tK + KK, sK--)
                      }
                    if (0 === sK) return
                  }
                }
              }
            }
          }
        }(((KK, wK, iK) => {
          var pK;
          return null !== (pK = this.chunks.get((0, xi.e)(KK, wK, iK))) && void 0 !== pK ? pK : null
        }), mi, KK, wK, iK, pK, aK, AK, XK, VK, rK)
      }
      dataCleared(KK, wK, iK) {
        var pK;
        const aK = Math.floor(KK),
          AK = Math.floor(wK),
          XK = Math.floor(iK);
        return !0 === (null === (pK = this.chunkAt(aK, AK, XK)) || void 0 === pK ? void 0 : pK.dataCleared(wp(aK, AK, XK)))
      }
      isWalkThrough(KK) {
        if (!Number.isInteger(KK) || KK < 0 || KK > 65535) return !1;
        const wK = this.walkWords(),
          iK = KK >>> 5;
        return iK < wK.length && 1 === (wK[iK] >>> (31 & KK) & 1)
      }
      walkWords() {
        const KK = this.memory().buffer;
        var wK;
        KK !== this.walkBuffer && (this.walkBuffer = KK, this.walk = null !== (wK = (0, cK.q)(Uint32Array, KK, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== wK ? wK : Kp);
        return this.walk
      }
      chunkAt(KK, wK, iK) {
        if ((0 | KK) !== KK || (0 | wK) !== wK || (0 | iK) !== iK) return;
        const pK = (0, xi.e)(KK >> zi, wK >> zi, iK >> zi);
        return pK !== this.lastKey && (this.lastKey = pK, this.lastChunk = this.chunks.get(pK)), this.lastChunk
      }
    }
    var pp = iK(45790),
      ap = iK(54828),
      Ap = iK(10591),
      Xp = iK(10697);
    const Vp = (0, Xp.n)("Placed Water", 1),
      rp = (Ap.k.Water.id, Ap.k.Ice.id, Ap.k["River Water"].id, Ap.k[Vp].id, new Set(Xp.q.filter((KK => {
        let {
          family: wK
        } = KK;
        return "water" === wK
      })).flatMap((KK => {
        let {
          source: wK,
          reach: iK
        } = KK;
        return [wK, ...(0, Xp.j)(wK, iK), (0, Xp.g)(wK)]
      })).map((KK => Ap.k[KK].id))), [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
      ]);
    var Qp = iK(54832);
    const Wp = {
        RQ: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(XK.Yb.map((KK => [KK, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(XK.Yb.map((KK => [KK, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      Up = {
        [DK.f.WOOD]: {},
        [DK.f.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [DK.f.SPEED]: {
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
      vp = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      sp = {
        RQ: 2.5,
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
        steering: vp
      },
      jp = {
        ...vp,
        gripStrength: 5,
        turnRate: 2.2
      },
      tp = {
        RQ: 3,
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
        steering: jp,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Rp(KK, wK) {
      return {
        ...tp,
        speedMultiplier: wK,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: KK
        },
        horizontalBounciness: 0,
        steering: {
          ...jp,
          turnRate: 1.65
        }
      }
    }
    const cp = {
      [DK.j.KART]: {},
      [DK.j.OFF_ROADER]: tp,
      [DK.j.CAR]: {
        RQ: 2.75,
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
          ...vp,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((KK => [KK, .6])))
      },
      [DK.j.GOLD_MINING_DRILL]: Rp("Gold Mining Drill", 5),
      [DK.j.IRON_MINING_DRILL]: Rp("Iron Mining Drill", 4),
      [DK.j.DIAMOND_MINING_DRILL]: Rp("Diamond Mining Drill", 6),
      [DK.j.MOONSTONE_MINING_DRILL]: Rp("Moonstone Mining Drill", 7),
      [DK.j.ARMORED_CAR]: {
        RQ: 4.5,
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
          ...vp,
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

    function Pp(KK) {
      return {
        model: "cameraDirection",
        maxSpeed: KK,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const Yp = {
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
          activeMovementType: DK.m.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Pp(13)
      },
      qp = {
        [DK.k.WOOD]: {},
        [DK.k.IRON]: {
          airborneMovement: Pp(17)
        },
        [DK.k.GOLD]: {
          airborneMovement: Pp(21)
        },
        [DK.k.DIAMOND]: {
          airborneMovement: Pp(25)
        }
      },
      gp = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...Lp("Red"),
        airborneMode: {
          activeMovementType: DK.m.FLOATING,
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
      Ip = {
        [DK.d.YELLOW]: Lp("Yellow"),
        [DK.d.WHITE]: Lp("White"),
        [DK.d.RED]: Lp("Red"),
        [DK.d.PURPLE]: Lp("Purple"),
        [DK.d.PINK]: Lp("Pink"),
        [DK.d.ORANGE]: Lp("Orange"),
        [DK.d.MAGENTA]: Lp("Magenta"),
        [DK.d.LIME]: Lp("Lime"),
        [DK.d.LIGHT_GRAY]: Lp("Light Gray"),
        [DK.d.LIGHT_BLUE]: Lp("Light Blue"),
        [DK.d.GREEN]: Lp("Green"),
        [DK.d.GRAY]: Lp("Gray"),
        [DK.d.CYAN]: Lp("Cyan"),
        [DK.d.BROWN]: Lp("Brown"),
        [DK.d.BLUE]: Lp("Blue"),
        [DK.d.BLACK]: Lp("Black")
      };

    function Lp(KK) {
      return {
        effect: {
          name: "Floating",
          icon: `${KK} Balloon`,
          duration: 16e3
        }
      }
    }
    const Hp = {
      [DK.r.ROTATION_1]: {
        fixedHeading: 0
      },
      [DK.r.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [DK.r.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [DK.r.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var hp = function(KK) {
      return KK[KK.Unset = 0] = "Unset", KK[KK.Off = 1] = "Off", KK[KK.On = 2] = "On", KK
    }(hp || {});
    class Np {
      constructor(KK, wK) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Qp.b,
          ...KK
        };
        const iK = {};
        for (const rK in wK) {
          const KK = Number(rK);
          iK[KK] = {
            ...this.baseSettings,
            ...wK[KK]
          }
        }
        this.tierSettings = {
          ...iK
        };
        const pK = {},
          aK = {};
        for (const rK in this.baseSettings) {
          const KK = this.baseSettings[rK];
          if ("number" !== typeof KK) continue;
          let wK = KK,
            iK = KK;
          for (const pK in this.tierSettings) {
            const KK = this.tierSettings[pK][rK];
            "number" === typeof KK && (KK > iK && (iK = KK), KK < wK && (wK = KK))
          }
          pK[rK] = wK, aK[rK] = iK
        }
        this.minSettings = {
          ...pK
        }, this.maxSettings = {
          ...aK
        };
        const AK = this.buildTierLookups((KK => KK.speedMultiplierByBlock), bp),
          XK = this.buildTierLookups((KK => KK.canAutoStepByBlock), Cp);
        this.baseBlockLookups = {
          speedMultiplier: AK.base,
          canAutoStep: XK.base
        };
        const VK = {};
        for (const rK in this.tierSettings) {
          const KK = Number(rK);
          VK[KK] = {
            speedMultiplier: AK.tiers[KK],
            canAutoStep: XK.tiers[KK]
          }
        }
        this.tierBlockLookups = VK
      }
      getAllSettingsForTier(KK) {
        return null === KK ? this.baseSettings : this.tierSettings[KK]
      }
      getBlockLookupsForTier(KK) {
        return null === KK ? this.baseBlockLookups : this.tierBlockLookups[KK]
      }
      getMinSetting(KK) {
        return this.minSettings[KK]
      }
      getMaxSetting(KK) {
        return this.maxSettings[KK]
      }
      buildTierLookups(KK, wK) {
        const iK = KK(this.baseSettings),
          pK = wK(iK),
          aK = {};
        for (const AK in this.tierSettings) {
          const XK = Number(AK),
            VK = KK(this.tierSettings[XK]);
          aK[XK] = VK === iK ? pK : wK(VK)
        }
        return {
          base: pK,
          tiers: aK
        }
      }
    }

    function bp(KK) {
      return (0, XK.bc)(KK) ? null : (0, XK.Q)(Ap.o, (wK => {
        var iK;
        return null !== (iK = KK[(0, Ap.h)(wK)]) && void 0 !== iK ? iK : 1
      }), Float64Array)
    }

    function Cp(KK) {
      return (0, XK.bc)(KK) ? null : (0, XK.Q)(Ap.o, (wK => {
        const iK = KK[(0, Ap.h)(wK)];
        return void 0 === iK ? hp.Unset : iK ? hp.On : hp.Off
      }), Uint8Array)
    }
    const Dp = {
      [DK.n.DEFAULT]: new Np(Qp.b, {}),
      [DK.n.BOAT]: new Np(Wp, Up),
      [DK.n.GLIDER]: new Np(Yp, qp),
      [DK.n.BALLOON]: new Np(gp, Ip),
      [DK.n.SLEEPING]: new Np({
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
      }, Hp),
      [DK.n.RIDING_MOB]: new Np({
        RQ: 1,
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
      [DK.n.CAR]: new Np(sp, cp),
      [DK.n.HOVERCRAFT]: new Np({
        RQ: .5,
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
    const Jp = (0, Ap.n)("Water"),
      Mp = (0, Ap.n)("Lava"),
      Op = ((0, Ap.n)("Air"), (0, Ap.n)("River Water"), (0, Ap.n)(Vp), {
        physicsState: {
          type: DK.n.CAR,
          tier: DK.j.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      dp = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function fp(KK, wK, iK) {
      return {
        meshItemName: `INTERNAL_MESH_${KK}`,
        physicsState: {
          type: DK.n.CAR,
          tier: wK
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
            icon: KK
          },
          ...iK
        }
      }
    }
    const ep = (op = DK.n.CAR, Fp = DK.j.OFF_ROADER, Dp[op].getAllSettingsForTier(Fp));
    var op, Fp;
    const Zp = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: DK.n.BOAT,
          tier: DK.f.WOOD
        },
        validBlockIds: [Jp, Mp],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: DK.n.BOAT,
          tier: DK.f.OBSIDIAN
        },
        validBlockIds: [Jp, Mp],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: DK.n.BOAT,
          tier: DK.f.SPEED
        },
        validBlockIds: [Jp],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: DK.n.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...Op,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: DK.n.CAR,
          tier: DK.j.OFF_ROADER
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
        ...dp,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: DK.n.CAR,
          tier: DK.j.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...dp,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: DK.n.CAR,
          tier: DK.j.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...dp,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: DK.n.CAR,
          tier: DK.j.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...dp,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: DK.n.CAR,
          tier: DK.j.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: DK.n.CAR,
          tier: DK.j.ARMORED_CAR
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
          type: DK.n.CAR,
          tier: DK.j.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": fp("City Mini", DK.j.CAR),
      "Muscle Car": fp("Muscle Car", DK.j.CAR),
      "Police Car": fp("Police Car", DK.j.CAR),
      "F1 Racer": fp("F1 Racer", DK.j.KART),
      Truck: fp("Truck", DK.j.ARMORED_CAR),
      "Monster Truck": fp("Monster Truck", DK.j.OFF_ROADER),
      "Amphibious Buggy": {
        ...fp("Amphibious Buggy", DK.j.OFF_ROADER, {
          RQ: .5,
          jumpMultiplier: .5 * ep.jumpMultiplier / ep.RQ,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...ep.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: fp("Motorcycle", DK.j.KART)
    };
    Object.values(Zp).map((KK => KK.meshItemName));
    const xp = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      yp = {
        "Yellow Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.YELLOW
          }
        },
        "White Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.WHITE
          }
        },
        "Red Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.RED
          }
        },
        "Purple Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.PINK
          }
        },
        "Orange Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.GREEN
          }
        },
        "Gray Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.CYAN
          }
        },
        "Brown Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.BROWN
          }
        },
        "Blue Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.BLUE
          }
        },
        "Black Balloon": {
          ...xp,
          physicsState: {
            type: DK.n.BALLOON,
            tier: DK.d.BLACK
          }
        }
      };
    const zp = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      Sp = {
        "Wood Hang Glider": {
          ...zp,
          physicsState: {
            type: DK.n.GLIDER,
            tier: DK.k.WOOD
          }
        },
        "Iron Hang Glider": {
          ...zp,
          physicsState: {
            type: DK.n.GLIDER,
            tier: DK.k.IRON
          }
        },
        "Gold Hang Glider": {
          ...zp,
          physicsState: {
            type: DK.n.GLIDER,
            tier: DK.k.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...zp,
          physicsState: {
            type: DK.n.GLIDER,
            tier: DK.k.DIAMOND
          }
        }
      };
    const mp = new Set(Object.values(yp).map((KK => KK.physicsState.type))),
      Tp = new Set(Object.values(Sp).map((KK => KK.physicsState.type)));

    function Gp(KK) {
      return KK === DK.n.DEFAULT || function(KK) {
        return mp.has(KK) || Tp.has(KK)
      }(KK)
    }
    var Ep = iK(26),
      kp = iK(45799),
      lp = iK(42844),
      np = iK(39716),
      Bp = iK(45804);
    const Ka = {
        now: () => performance.now(),
        after: (KK, wK) => {
          const iK = setTimeout(wK, KK);
          return () => {
            clearTimeout(iK)
          }
        }
      },
      wa = Bp.f / Bp.n * 1e3 + 200;
    class ia {
      constructor(KK, wK, iK) {
        this.send = KK, this.isSuspended = wK, this.clock = iK, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(KK, wK) {
        const iK = (0, Bp.p)(KK, wK);
        null !== iK && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(KK)}: 100 are already waiting to be sent`) : (this.held.push({
          message: iK,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(iK))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Bp.f || this.clock.now() - this.sentAt[0] >= wa
      }
      sendNow(KK) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Bp.f && this.sentAt.shift(), this.send(KK)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Bp.j) return;
        const KK = this.held.map((KK => {
          let {
            message: wK
          } = KK;
          return wK.wV
        }));
        this.held.length = 0, console.warn(`Dropping ${KK.length} game messages, the oldest held over ${Bp.j} ms: ${JSON.stringify(KK)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const KK = this.isSuspended() ? 250 : this.sentAt[0] + wa - this.clock.now();
        this.cancelFlush = this.clock.after(KK, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const KK = this.held[0];
            this.held.shift(), this.sendNow(KK.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var pa = iK(5079),
      aa = iK.n(pa);
    const Aa = [1, 1, 1];

    function Xa(KK) {
      if (!KK) return [...Aa];
      try {
        const [wK, iK, pK] = aa()(KK).rgb().array();
        return [wK / 255, iK / 255, pK / 255]
      } catch (wK) {
        return console.warn(`Invalid groundArrowPath colour "${KK}":`, wK), [...Aa]
      }
    }
    var Va = iK(8708),
      ra = iK(896);
    const Qa = {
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
      Wa = new Map,
      Ua = new WeakMap;

    function va(KK, wK) {
      let {
        howl: iK,
        id: pK,
        restore: aK,
        input: AK,
        masterGain: XK
      } = wK;
      iK.off("stop", aK, pK), iK.off("end", aK, pK), Ua.delete(KK), KK.disconnect(AK), KK.connect(XK)
    }

    function sa(KK, wK, iK) {
      const pK = Wa.get(iK);
      if ((null === pK || void 0 === pK ? void 0 : pK.context) === KK) return pK;
      const {
        hz: aK,
        dry: AK,
        wet: XK
      } = Qa[iK], VK = KK.createBiquadFilter();
      VK.type = "lowpass", VK.frequency.value = aK;
      const rK = KK.createGain();
      if (rK.gain.value = AK, VK.connect(rK).connect(wK), XK > 0) {
        const iK = KK.createConvolver();
        iK.buffer = function(KK) {
          const wK = Math.round(2.2 * KK.sampleRate),
            iK = KK.createBuffer(2, wK, KK.sampleRate);
          for (let pK = 0; pK < 2; pK++) {
            const KK = iK.getChannelData(pK);
            for (let iK = 0; iK < wK; iK++) KK[iK] = (2 * Math.random() - 1) * (1 - iK / wK) ** 3
          }
          return iK
        }(KK);
        const pK = KK.createGain();
        pK.gain.value = XK, VK.connect(iK).connect(pK).connect(wK)
      }
      return Wa.set(iK, VK), VK
    }
    var ja = iK(39535);
    const ta = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Ra = [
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
      ca = Ra.map((KK => {
        let [wK] = KK;
        return wK
      })),
      Pa = Uint8Array.from(Ra, (KK => {
        let [, wK] = KK;
        return wK
      })),
      ua = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Ya = 8,
      qa = [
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
    var ga = iK(14377),
      Ia = iK(39526),
      La = iK(2373),
      Ha = iK(42850);
    const ha = "waterEnter",
      Na = "waterDive",
      ba = "waterSwim",
      Ca = "waterUnder",
      Da = "waterMove",
      Ja = "waterBubble",
      Ma = [Ca, Da],
      Oa = [ha, Na, ba, Ja, ...Ma];

    function da(KK, wK) {
      const iK = KK.getDurationMs();
      return iK > 0 ? KK.loudness * Math.max(0, 1 - (wK - KK.startMs) / iK) : 0
    }
    class fa {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = KK, this.maxPerGroup = wK, this.voices = []
      }
      admit(KK) {
        if (this.voices = this.voices.filter((KK => KK.isAlive())), null !== KK.group) {
          const wK = this.voices.filter((wK => wK.group === KK.group));
          if (wK.length >= this.maxPerGroup && !this.dropLeastWorth(wK, KK)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, KK)) && (this.voices.push(KK), !0)
      }
      dropLeastWorth(KK, wK) {
        let iK = null,
          pK = 1 / 0;
        for (const aK of KK) {
          if (!aK.canStop()) continue;
          const KK = da(aK, wK.startMs);
          KK < pK && (iK = aK, pK = KK)
        }
        return !(!iK || wK.loudness < pK) && (this.voices.splice(this.voices.indexOf(iK), 1), iK.stop(), !0)
      }
    }
    class ea {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ra.f;
        this.sound = KK, this.onError = wK, this.idle = iK, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = KK => {
          this.cancelIdle = null;
          try {
            if (KK.timeRemaining() >= 1) {
              let KK = this.queue.shift();
              for (; void 0 !== KK && !this.load(KK);) KK = this.queue.shift()
            }
          } catch (wK) {
            this.onError(wK)
          } finally {
            this.schedule()
          }
        }
      }
      preload(KK) {
        const wK = [...KK].sort(((KK, wK) => KK - wK));
        for (const iK of wK) this.asked.has(iK) || (this.asked.add(iK), this.queue.push(iK));
        this.schedule()
      }
      cancel() {
        var KK;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (KK = this.cancelIdle) || void 0 === KK || KK.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(KK) {
        const wK = this.sound(KK, !1),
          iK = this.sound(KK, !0),
          [pK, aK] = "unloaded" === wK.state() && "unloaded" !== iK.state() ? [iK, wK] : [wK, iK],
          AK = this.gen,
          XK = () => {
            try {
              AK === this.gen && "unloaded" === aK.state() && aK.load()
            } catch (KK) {
              this.onError(KK)
            }
          },
          VK = pK.state();
        return "unloaded" === VK ? (pK.once("load", XK), pK.load(), !0) : "unloaded" === aK.state() && ("loading" === VK ? (pK.once("load", XK), !1) : (aK.load(), !0))
      }
    }
    var oa = iK(44641);

    function Fa(KK) {
      var wK;
      const iK = function(KK) {
        let wK = 0,
          iK = ca.length;
        for (; wK < iK;) {
          const pK = wK + iK >>> 1;
          ca[pK] < KK ? wK = pK + 1 : iK = pK
        }
        return wK
      }(KK);
      if ("" === KK || null === (wK = ca[iK]) || void 0 === wK || !wK.startsWith(KK)) return null;
      if (ca[iK] === KK) return [iK, 1];
      let pK = iK + 1;
      for (; pK < ca.length && ca[pK].startsWith(KK);) pK++;
      return [iK, pK - iK]
    }

    function Za(KK) {
      let [wK, iK] = KK, pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === iK ? wK : wK + Math.floor(pK() * iK)
    }

    function xa(KK) {
      for (const wK of qa)
        if (wK[0] <= KK && KK < wK[0] + wK[1]) return wK;
      return null
    }

    function ya(KK) {
      const wK = [];
      for (const iK of KK) {
        const KK = Fa(iK);
        if (null !== KK)
          for (let iK = KK[0]; iK < KK[0] + KK[1]; iK++) wK.push(iK)
      }
      return wK
    }

    function za(KK) {
      const wK = [];
      for (let iK = 0; iK < Pa.length; iK++) Pa[iK] === KK && wK.push(iK);
      return wK
    }
    const Sa = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      ma = Zi.k.Pj * Zi.k.playerEyeToHeightRatio,
      Ta = [0, 0, -1, 0, 1, 0],
      Ga = ta.indexOf("note");

    function Ea(KK) {
      return KK >= 0 ? Math.min(1, KK) : 0
    }
    class ka {
      constructor(KK, wK, iK, pK, aK) {
        this.group = KK, this.loudness = wK, this.startMs = iK, this.howl = pK, this.host = aK, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const KK = this.host.alive(this.id);
        return KK ? 1e3 * this.howl.duration(this.id) / KK.rate : 0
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
    class la {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          pK = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = KK, this.listener = wK, this.now = iK, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new fa, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: KK => this.aliveVoice(KK),
          started: KK => this.started.has(KK),
          drop: KK => {
            var wK;
            null === (wK = this.live.get(KK)) || void 0 === wK || wK.howl.stop(KK), this.forget(KK)
          }
        }, this.handlers = {
          playSound: (KK, wK, iK, pK, aK, AK, XK, VK, rK) => {
            if (pK >= ca.length) return;
            const QK = 0 !== (aK & PK.Kd.Loop);
            (0, La.p)("audio") && ca[pK].startsWith("water") && (0, La.l)("audio", `water: play ${ca[pK]} volume ${XK.toFixed(2)}${QK?" loop":""}${aK&PK.Kd.TwoD?"":" spatial (not the local player's)"}`), aK & PK.Kd.TwoD ? this.start(pK, !1, XK, AK, VK, QK, xa(pK)) : this.startSpatial(pK, XK, AK, VK, QK, KK, wK, iK, rK, this.earDistSq(KK, wK, iK), xa(pK))
          },
          soundPos: (KK, wK, iK, pK) => {
            const aK = this.core.get(pK);
            var AK;
            void 0 !== aK && (null === (AK = this.live.get(aK)) || void 0 === AK || AK.howl.pos(iK, wK, KK, aK))
          },
          soundSet: (KK, wK, iK, pK) => {
            const aK = this.core.get(KK),
              AK = void 0 === aK ? void 0 : this.live.get(aK);
            void 0 !== aK && AK && (this.setRel(aK, wK), AK.rate = iK, AK.howl.rate(iK, aK), AK.spatial && AK.howl.pannerAttr({
              refDistance: pK
            }, aK))
          },
          soundFade: (KK, wK, iK, pK) => {
            const aK = this.core.get(KK);
            void 0 !== aK && this.fade(aK, wK, iK, 0 !== (pK & PK.Jd.StopAfter))
          },
          soundStop: KK => {
            const wK = this.core.get(KK);
            void 0 !== wK && (this.stopSound(wK), this.forget(wK))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new ea(((KK, wK) => this.howl(KK, wK)), (KK => {
          this.errors++, console.error("Audio preload failed", KK)
        }), pK)
      }
      preload(KK) {
        this.loader.preload(KK)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let KK = 0; KK < ca.length; KK++) {
          if (Ia.d.has(ta[Pa[KK]])) continue;
          const wK = [];
          for (const iK of [!1, !0]) {
            const pK = na(KK, iK),
              aK = this.howls.get(pK);
            void 0 !== aK && "loading" !== aK.state() && wK.push({
              key: pK,
              howl: aK
            })
          }
          if (wK.some((KK => {
              let {
                howl: wK
              } = KK;
              return "loaded" === wK.state()
            })))
            for (const {
                key: KK,
                howl: iK
              }
              of wK) this.howls.delete(KK), "loaded" === iK.state() ? (0, ga.e)(iK) : iK.unload()
        }
      }
      onAudioEvent(KK, wK, iK, pK) {
        if (KK < PK.m.PlaySound || KK > PK.m.SoundReset) return !1;
        try {
          return (0, PK.Td)(KK, wK, iK, pK, this.handlers)
        } catch (aK) {
          return this.errors++, console.error("Audio event failed", aK), !0
        }
      }
      applyListener(KK) {
        const wK = 0 !== PK.u.underwater(KK, 0);
        wK !== this.underwater && (this.underwater = wK, this.listener.muffle(wK));
        const iK = 0 !== PK.u.waterNear(KK, 0);
        if (iK !== this.waterNear && (this.waterNear = iK, iK)) try {
          for (const KK of ya(Ma)) {
            const wK = this.howl(KK, !1);
            "unloaded" === wK.state() && wK.load()
          }
        } catch (AK) {
          this.errors++, console.error("Audio preload failed", AK)
        }
        const pK = this.nextPose;
        for (let XK = 0; XK < 3; XK++) pK[2 - XK] = PK.u.listener(KK, 0, XK), pK[5 - XK] = PK.u.forward(KK, 0, XK), pK[8 - XK] = PK.u.up(KK, 0, XK);
        0 === pK[3] && 0 === pK[4] && 0 === pK[5] && pK.set(this.posed ? this.pose.subarray(3) : Ta, 3);
        for (let XK = 0; XK < 9; XK++)
          if (!Number.isFinite(pK[XK])) return;
        const aK = this.pose;
        if (this.posed) {
          let KK = !0;
          for (let wK = 0; wK < 9 && KK; wK++) KK = pK[wK] === aK[wK];
          if (KK) return
        }
        this.listener.apply(pK) && (aK.set(pK), this.posed = !0)
      }
      playGame(KK, wK, iK, pK, aK, AK, XK) {
        const VK = Fa(KK);
        if (null === VK) return oa.c;
        const rK = Za(VK),
          QK = VK[1] > 1 ? VK : null;
        if (!iK) {
          const {
            howl: KK,
            id: iK
          } = this.start(rK, !1, wK, 0, 1, XK, QK);
          return this.gameSound(KK, iK, !1)
        }
        const WK = iK[0],
          UK = iK[1] + ma,
          vK = iK[2];
        if (!Number.isFinite(WK) || !Number.isFinite(UK) || !Number.isFinite(vK)) return oa.c;
        let sK;
        if (pK) {
          const KK = WK - pK[0],
            wK = UK - pK[1],
            iK = vK - pK[2];
          if (sK = KK * KK + wK * wK + iK * iK, sK > aK * aK) return oa.c
        } else sK = this.earDistSq(WK, UK, vK);
        const jK = this.startSpatial(rK, wK, 0, 1, XK, WK, UK, vK, AK, sK, QK);
        return jK ? this.gameSound(jK.howl, jK.id, !0) : oa.c
      }
      setMaster(KK, wK) {
        this.level = Ea(KK);
        const iK = wK ? this.level : 0;
        if (iK !== this.master) {
          this.master = iK;
          for (const [KK, wK] of this.live) Ba(wK), wK.gain = wK.rel * this.master, (0, ga.d)(wK.howl, wK.gain, KK)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const KK of [...this.core.values()]) this.stopSound(KK);
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const KK of [...this.live.keys()]) this.stopSound(KK), this.forget(KK);
        this.core.clear()
      }
      gameSound(KK, wK, iK) {
        const pK = {
          stop: () => (this.stopSound(wK), pK),
          fade: (KK, iK, aK) => {
            var AK, XK;
            const VK = this.level > 0 ? iK / this.level : iK > 0 && null !== (AK = null === (XK = this.live.get(wK)) || void 0 === XK ? void 0 : XK.rel) && void 0 !== AK ? AK : 0;
            return this.fade(wK, VK, aK, !1), pK
          },
          rate: iK => {
            const aK = this.live.get(wK);
            return aK && (aK.rate = function(KK) {
              return KK > 0 && KK < 1 / 0 ? KK : 1
            }(iK), KK.rate(aK.rate, wK)), pK
          },
          getVolume: () => {
            var KK, iK;
            return (null !== (KK = null === (iK = this.live.get(wK)) || void 0 === iK ? void 0 : iK.rel) && void 0 !== KK ? KK : 0) * this.level
          },
          getRelativeVolume: () => {
            var KK, iK;
            return null !== (KK = null === (iK = this.live.get(wK)) || void 0 === iK ? void 0 : iK.rel) && void 0 !== KK ? KK : 0
          },
          setRelativeVolume: KK => (this.setRel(wK, KK), pK),
          fadeRelativeVolume: (KK, iK) => (this.fade(wK, KK, iK, !1), pK),
          setPannerAttr: aK => {
            if (iK && this.live.has(wK)) {
              const iK = {
                ...Sa,
                refDistance: 3
              };
              for (const [KK, wK] of Object.entries(aK)) "number" !== typeof wK && "string" !== typeof wK || (iK[KK] = wK);
              KK.pannerAttr({
                coneOuterAngle: iK.coneOuterAngle
              }, wK), KK.pannerAttr(iK, wK)
            }
            return pK
          },
          setPosition: aK => (iK && this.live.has(wK) && Number.isFinite(aK[0] + aK[1] + aK[2]) && KK.pos(aK[2], aK[1], aK[0], wK), pK),
          setMuffle: iK => (this.live.has(wK) && this.listener.muffleSound(KK, wK, iK), pK)
        };
        return pK
      }
      startSpatial(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK) {
        const UK = this.howl(KK, !0);
        let vK = null;
        if (!aK) {
          if (this.failed.has(UK)) return null;
          const iK = Pa[KK] === Ga ? null : (sK = ca[KK]).replace(/[_\-\s]*\d+$/, "") || sK,
            pK = function(KK, wK, iK) {
              return iK <= 0 ? 0 : KK * iK / Math.max(wK, iK)
            }(Ea(wK), Math.sqrt(QK), rK);
          if (vK = new ka(iK, pK, this.now(), UK, this.voiceHost), !this.voices.admit(vK)) return null
        }
        var sK;
        this.loadOnFirstPlay(UK, WK, !0);
        const jK = function(KK, wK, iK, pK, aK) {
          if ("loaded" !== KK.state() || 0 !== KK._queue.length || !Number.isFinite(wK + iK + pK)) return aK();
          KK._pos = [pK, iK, wK];
          try {
            return aK()
          } finally {
            KK._pos = null
          }
        }(UK, AK, XK, VK, (() => this.start(KK, !0, wK, iK, pK, aK, WK)));
        return vK && (vK.id = jK.id, vK.direct = "loaded" === UK.state() && !UK._playLock), UK.pannerAttr({
          coneOuterAngle: 360
        }, jK.id), UK.pannerAttr({
          ...Sa,
          refDistance: rK
        }, jK.id), UK.pos(VK, XK, AK, jK.id), !aK && this.posed && (0, Ha.j)() && (0, Ha.i)(ta[Pa[KK]], ca[KK], AK - this.pose[2], VK - this.pose[0]), jK
      }
      aliveVoice(KK) {
        const wK = this.live.get(KK);
        if (!wK) return;
        const iK = wK.howl._soundById(KK);
        if (iK && !iK._ended) return wK;
        this.forget(KK)
      }
      earDistSq(KK, wK, iK) {
        if (!this.posed) return 0;
        const pK = KK - this.pose[2],
          aK = wK - this.pose[1],
          AK = iK - this.pose[0];
        return pK * pK + aK * aK + AK * AK
      }
      start(KK, wK, iK, pK, aK, AK, XK) {
        const VK = Ea(iK),
          rK = this.howl(KK, wK);
        this.loadOnFirstPlay(rK, XK, wK);
        const QK = rK.play(ga.b),
          WK = VK * this.master;
        return (0, ga.d)(rK, WK, QK), this.live.set(QK, {
          howl: rK,
          rel: VK,
          gain: WK,
          fadeFrom: WK,
          fadeAt: 0,
          fadeMs: 0,
          waitingFadeMs: 0,
          rate: aK,
          handle: pK,
          spatial: wK,
          stopTimer: void 0
        }), 0 !== pK && this.core.set(pK, QK), 1 !== aK && rK.rate(aK, QK), AK && rK.loop(!0, QK), {
          howl: rK,
          id: QK
        }
      }
      loadOnFirstPlay(KK, wK, iK) {
        "unloaded" === KK.state() && (KK.load(), null !== wK && this.loadPick(wK, iK))
      }
      loadPick(KK, wK) {
        let [iK, pK] = KK;
        for (let AK = iK; AK < iK + pK; AK++) {
          var aK;
          const KK = this.howl(AK, wK);
          "unloaded" === KK.state() && "loading" !== (null === (aK = this.howls.get(na(AK, !wK))) || void 0 === aK ? void 0 : aK.state()) && KK.load()
        }
      }
      howl(KK, wK) {
        const iK = na(KK, wK);
        let pK = this.howls.get(iK);
        if (!pK) {
          const aK = this.createHowl(ca[KK], wK);
          aK.on("end", (KK => {
            aK.loop(KK) || this.forget(KK)
          })), aK.on("stop", (KK => {
            this.forget(KK)
          })), aK.on("play", (KK => {
            const wK = this.live.get(KK);
            wK && (this.started.add(KK), wK.waitingFadeMs > 0 && this.runFade(wK, KK, wK.fadeFrom, wK.waitingFadeMs))
          })), aK.on("loaderror", (KK => {
            if ("loaded" !== aK.state()) {
              this.failed.add(aK);
              for (const [KK, wK] of this.live) wK.howl === aK && this.forget(KK)
            } else "number" === typeof KK && this.forget(KK)
          })), this.howls.set(iK, aK), pK = aK
        }
        return pK
      }
      setRel(KK, wK) {
        const iK = this.live.get(KK);
        iK && (KA(iK), Ba(iK), iK.rel = Ea(wK), iK.gain = iK.rel * this.master, (0, ga.d)(iK.howl, iK.gain, KK))
      }
      fade(KK, wK, iK, pK) {
        const aK = this.live.get(KK);
        if (!aK) return;
        KA(aK);
        const {
          howl: AK
        } = aK, XK = aK.waitingFadeMs > 0 ? aK.fadeFrom : this.gainNow(aK);
        aK.rel = Ea(wK), aK.gain = aK.rel * this.master;
        const VK = iK > 0 ? Math.min(iK, 65535) : 0,
          rK = "loaded" !== AK.state() || AK._playLock,
          QK = !this.started.has(KK) && (rK || AK._queue.length > 0),
          WK = 0 === VK || XK === aK.gain || rK && !QK && AK._queue.some((KK => "fade" === KK.event));
        Ba(aK), WK ? (0, ga.d)(AK, aK.gain, KK) : QK ? (aK.fadeFrom = XK, aK.waitingFadeMs = VK) : this.runFade(aK, KK, XK, VK), pK && (WK ? this.stopSound(KK) : aK.stopTimer = setTimeout((() => {
          aK.stopTimer = void 0, this.stopSound(KK)
        }), VK))
      }
      stopSound(KK) {
        const wK = this.live.get(KK);
        wK && (wK.waitingFadeMs > 0 && (wK.waitingFadeMs = 0, (0, ga.d)(wK.howl, 0, KK)), wK.howl.stop(KK))
      }
      runFade(KK, wK, iK, pK) {
        KK.waitingFadeMs = 0, KK.fadeFrom = iK, KK.fadeAt = this.now(), KK.fadeMs = pK, KK.howl.fade(iK, KK.gain, pK, wK)
      }
      gainNow(KK) {
        if (KK.fadeMs > 0) {
          const wK = (this.now() - KK.fadeAt) / KK.fadeMs;
          if (wK < 1) return KK.fadeFrom + (KK.gain - KK.fadeFrom) * Math.max(0, wK);
          KK.fadeMs = 0
        }
        return KK.gain
      }
      forget(KK) {
        this.started.delete(KK);
        const wK = this.live.get(KK);
        wK && (KA(wK), this.live.delete(KK), 0 !== wK.handle && this.core.get(wK.handle) === KK && this.core.delete(wK.handle))
      }
    }

    function na(KK, wK) {
      return 2 * KK + (wK ? 1 : 0)
    }

    function Ba(KK) {
      KK.fadeMs = 0, KK.waitingFadeMs = 0
    }

    function KA(KK) {
      void 0 !== KK.stopTimer && (clearTimeout(KK.stopTimer), KK.stopTimer = void 0)
    }
    var wA = iK(44427);

    function iA(KK, wK) {
      return wK.set(KK), wK
    }
    class pA {
      constructor(KK, wK, iK, pK) {
        this.key = KK, this.model = wK, this.host = pK, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.jF = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Ij = !1, this.capacity = Math.max(1, Math.ceil(iK)), this.records = new Float32Array(this.capacity * pp.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * PK.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(pK.cmd())
      }
      setOrigin(KK, wK, iK) {
        this.origin[0] = KK, this.origin[1] = wK, this.origin[2] = iK
      }
      markDirty(KK) {
        !this.Ij && KK >= 0 && KK < this.capacity && KK < PK.kc.Max && this.mD(KK, KK + 1)
      }
      commit(KK) {
        if (this.Ij) return;
        (KK = Math.min(Math.max(Math.floor(KK), 0), this.capacity, PK.kc.Max)) > this.count && this.mD(this.count, KK), this.count = KK;
        const {
          origin: wK,
          sentOrigin: iK,
          dirtyList: pK
        } = this, aK = this.jF !== KK, AK = iK[0] !== wK[0] || iK[1] !== wK[1] || iK[2] !== wK[2];
        if (0 === pK.length && !aK && !AK) return;
        const XK = this.host.cmd();
        if (!XK || !this.make(XK)) return;
        const VK = pK.length,
          {
            records: rK,
            tailView: QK
          } = this;
        for (let WK = 0; WK < VK; WK++) {
          const KK = pK[WK],
            wK = KK * pp.b,
            iK = WK * PK.kc.Bytes,
            aK = 0 !== rK[wK + pp.e] ? PK.kc.Hidden : 0;
          QK.setUint32(iK, (KK | aK) >>> 0, !0), QK.setFloat32(iK + 4, rK[wK], !0), QK.setFloat32(iK + 8, rK[wK + 1], !0), QK.setFloat32(iK + 12, rK[wK + 2], !0)
        }
        if ((0, PK.De)(XK, 0, this.key, KK, wK, VK, this.tailOf(VK))) {
          for (let KK = 0; KK < VK; KK++) this.isDirty[pK[KK]] = 0;
          pK.length = 0, this.jF = KK, iK[0] = wK[0], iK[1] = wK[1], iK[2] = wK[2]
        }
      }
      grow(KK) {
        (KK = Math.ceil(KK)) <= this.capacity || this.Ij || (this.records = iA(this.records, new Float32Array(KK * pp.b)), this.isDirty = iA(this.isDirty, new Uint8Array(KK)), this.tail = new Uint8Array(KK * PK.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = KK)
      }
      dispose() {
        this.Ij || (this.Ij = !0, this.host.Ij(this, this.made ? this.key : null))
      }
      make(KK) {
        if (!this.made && KK) {
          const {
            item: wK,
            scale: iK,
            yaw: pK
          } = this.model;
          this.made = (0, PK.Ke)(KK, 0, this.key, wK, iK, pK)
        }
        return this.made
      }
      tailOf(KK) {
        const wK = KK * PK.kc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === wK || (this.tailCut = this.tail.subarray(0, wK)), this.tailCut
      }
      mD(KK, wK) {
        const {
          dirtyList: iK,
          isDirty: pK
        } = this;
        for (let aK = KK; aK < wK; aK++) 0 === pK[aK] && (pK[aK] = 1, iK.push(aK))
      }
    }
    var aA = iK(45808);
    const AA = new TextEncoder,
      XA = new Uint8Array(0),
      VA = [0, 0, 0];
    class rA {
      constructor(KK, wK) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: KK,
          serverId: wK,
          owes: KK => {
            this.owing.add(KK)
          },
          settled: (KK, wK) => {
            this.owing.delete(KK), wK && this.live.delete(KK)
          }
        }
      }
      create(KK, wK) {
        return function(KK) {
          return jK.i.includes(KK)
        }(KK) ? this.add({
          lifeform: vK.j.indexOf(KK)
        }, wK) : null
      }
      createCosmetic(KK, wK) {
        const iK = aA.COSMETIC_MODEL_KEYS.get(KK);
        return void 0 === iK ? null : this.add({
          attachment: iK
        }, wK)
      }
      add(KK, wK) {
        const iK = new QA(++this.keys, KK, wK, this.host);
        return this.live.add(iK), iK
      }
      disposeAll() {
        for (const KK of [...this.live]) KK.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const KK = this.host.cmd();
        for (const wK of this.owing)
          if (!wK.sync(KK)) return
      }
    }
    class QA {
      constructor(KK, wK, iK, pK) {
        this.key = KK, this.source = wK, this.scale = iK, this.host = pK, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = XA, this.perch = null, this.opacity = 1, this.owed = 1, this.Ij = !1, this.sync()
      }
      setPose(KK, wK) {
        this.Ij || (this.feet[0] = KK[0], this.feet[1] = KK[1], this.feet[2] = KK[2], this.yaw = wK, this.owed |= 2, this.sync())
      }
      setVisible(KK) {
        this.Ij || KK === this.visible || (this.visible = KK, this.owed |= 4, this.sync())
      }
      setClip(KK) {
        this.Ij || KK === this.clip || (this.clip = KK, this.clipBytes = null === KK ? XA : AA.encode(KK), this.owed |= 16, this.sync())
      }
      setPerch(KK) {
        this.Ij || (this.perch = KK, this.owed |= 32, this.sync())
      }
      setOpacity(KK) {
        !this.Ij && KK !== this.opacity && Number.isFinite(KK) && (this.opacity = KK, this.owed |= 64, this.sync())
      }
      dispose() {
        this.Ij || (this.Ij = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(KK) ? (this.host.settled(this, this.Ij), !0) : (this.host.owes(this), !1)
      }
      write(KK) {
        if (!KK) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, PK.We)(KK, 0, this.key, this.source.lifeform, this.scale) : (0, PK.be)(KK, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: wK,
          perch: iK
        } = this, pK = (2 & wK ? PK.Gc.Pose : 0) | (4 & wK ? PK.Gc.Visible : 0) | (16 & wK ? PK.Gc.Clip : 0) | (32 & wK ? PK.Gc.Perch : 0) | (64 & wK ? PK.Gc.Opacity : 0);
        if (0 !== pK) {
          var aK, AK;
          if (!(0, PK.Se)(KK, 0, this.key, pK, this.visible ? 1 : 0, iK ? 1 : 0, this.feet, this.yaw, iK ? this.host.serverId(iK.Lp) : 0, null !== (aK = null === iK || void 0 === iK ? void 0 : iK.offset) && void 0 !== aK ? aK : VA, null !== (AK = null === iK || void 0 === iK ? void 0 : iK.yaw) && void 0 !== AK ? AK : 0, this.opacity, 16 & wK ? this.clipBytes : XA)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, PK.Oe)(KK, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var WA = iK(44814);

    function UA(KK, wK, iK, pK) {
      return (0, WA.b)(), (0, PK.Ef)(KK, wK, iK, pK)
    }
    var vA = iK(44417),
      sA = iK(44826);
    const jA = [0, 0, 0],
      tA = [0, 0, 0],
      RA = [0, 0, 0],
      cA = [0, 0, 0],
      PA = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      uA = [0, 0, 0],
      YA = [0, 0],
      qA = [1, 1, 1],
      gA = 1 / 3;
    const IA = ap.g;

    function LA(KK) {
      const wK = ap.e[KK],
        iK = wK && ap.g[wK.mainMultiblock];
      return iK && {
        main: iK,
        x: wK.compX,
        y: wK.compY,
        z: wK.compZ
      }
    }

    function HA(KK) {
      if (null === KK || void 0 === KK) return PK.Nc;
      const wK = +KK;
      return Number.isInteger(wK) && wK >= -2147483648 && wK <= 2147483647 && String(wK) === String(KK) ? wK : PK.Nc
    }

    function hA(KK, wK, iK) {
      return (0, PK.Lf)(KK, 0, wK, null !== iK && void 0 !== iK ? iK : Number.NaN)
    }
    class NA {
      constructor(KK) {
        this.deps = KK, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new rA((() => this.deps.cmd()), HA), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * pp.f), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new ia((KK => {
          const wK = this.deps.sendCmd();
          null !== wK && UA(wK, 0, vA.c.GameCodeMessage, (0, bi.h)((0, vA.D)(KK)))
        }), (() => this.deps.connectionSuspended()), Ka), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Ij: (KK, wK) => {
            this.livePools.delete(KK), null !== wK && (this.owedFrees.push(wK), this.flushOwed())
          }
        }, this.api = KK.api, this.live = KK.live, this.chunks = KK.chunks, this.items = KK.items, this.tables = KK.tables
      }
      isLocal(KK) {
        return null !== KK && void 0 !== KK && +KK === this.api.localId
      }
      assertLocal(KK, wK) {
        if (!this.isLocal(KK)) throw new Error(`Attempted to ${wK} for a player that is not the local player`)
      }
      yI(KK) {
        const wK = this.api.yI(KK);
        if (!wK) throw new Error(`Entity ${KK} has no replicated position`);
        return wK
      }
      checkValid(KK) {
        return !!this.deps.isSessionLive() && (null === KK || void 0 === KK || this.api.checkValid(KK))
      }
      isAlive(KK) {
        return !1 !== this.api.isAlive(KK)
      }
      getItemStat(KK, wK, iK) {
        return this.isLocal(KK) || null !== KK && "Player" === this.api.getEntityType(KK) ? this.tables.getItemStat(wK, iK) : this.tables.getDefaultItemStat(wK, iK)
      }
      getClientOption(KK, wK) {
        return this.assertLocal(KK, "get a client option"), this.tables.getClientOption(wK)
      }
      openShop(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iK = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(KK, "open shop"), rK.m.OU("showShopFromServer", {
          toggle: wK,
          WK: iK
        }, !0)
      }
      sendMessage(KK, wK, iK) {
        this.assertLocal(KK, "send a message");
        const pK = "string" === typeof wK ? [{
          str: wK,
          style: iK
        }] : wK;
        rK.m.OU("chat", {
          content: pK
        }, !0)
      }
      getEntityType(KK) {
        return this.api.getEntityType(KK)
      }
      getEntityName(KK) {
        const wK = HA(KK);
        return wK === PK.Nc ? void 0 : (0, wA.h)(this.api, wK)
      }
      hasEffect(KK, wK) {
        const iK = HA(KK);
        return iK !== PK.Nc && (0, wA.f)(this.api, iK, wK)
      }
      getMetaInfo(KK) {
        return this.tables.getMetaInfo(KK)
      }
      getPlayerDbId(KK) {
        return this.assertLocal(KK, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(KK, wK, iK) {
        if (!this.chunks.dataCleared(KK, wK, iK)) return (0, wA.d)(this.api, KK, wK, iK)
      }
      Mv(KK, wK, iK, pK) {
        this.setBlockId(KK, wK, iK, this.tables.getItemId(pK))
      }
      setOtherEntitySetting(KK, wK, iK, pK) {
        if (!this.isLocal(KK)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(PK.$c, iK)) throw new Error(`Unknown other-entity setting ${iK}`);
        const aK = PK.$c[iK],
          AK = HA(wK);
        if (AK === PK.Nc || !this.deps.beforeWrite()) return;
        const XK = (0, bi.h)(pK);
        if (XK.length > 16384) throw new Error(`The other-entity setting ${iK}'s value is over 16384 bytes`);
        const VK = this.api.memoryView(Uint8Array, this.api.scratch(), XK.length, "set_other_entity_setting's value");
        VK && (VK.set(XK), this.api.queries.setOtherEntitySetting(AK, aK, XK.length))
      }
      getPositionView(KK) {
        return this.live.position(+KK)
      }
      readDrawnPosition(KK, wK) {
        return this.api.readDrawnPosition(HA(KK), wK)
      }
      getDrawnHeading(KK) {
        const wK = this.drawnEntity(KK);
        if (!wK) return null;
        if (1 === PK.pb.headingIsDrawn(wK, 0)) return PK.pb.heading(wK, 0);
        const iK = this.api.apiView;
        return this.isLocal(KK) && 0 === (PK.r.playerFlags(iK, 0) & PK.rd.FreeCam) ? PK.r.heading(iK, 0) : null
      }
      getDrawnEyeHeight(KK) {
        const wK = this.drawnEntity(KK),
          iK = wK ? PK.pb.eyeHeight(wK, 0) : 0;
        return iK > 0 ? iK : null
      }
      getServerOpacity(KK) {
        const wK = this.drawnEntity(KK);
        return wK ? PK.pb.opacity(wK, 0) : 1
      }
      isArmourPartWorn(KK, wK) {
        const iK = this.drawnEntity(KK);
        return null !== iK && 0 !== (PK.pb.armourWorn(iK, 0) & 1 << vK.e.indexOf(wK))
      }
      drawnEntity(KK) {
        const wK = HA(KK);
        return wK === PK.Nc || this.api.queries.directorEntity(wK) < PK.pb.BYTES ? null : this.api.scratchData(PK.pb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(KK) {
        const wK = HA(KK);
        return wK !== PK.Nc && 1 === this.api.queries.entityDrawn(wK)
      }
      getPlayerIds() {
        return sA.f.ids()
      }
      getPlayerCosmetics(KK) {
        var wK;
        return null !== (wK = (0, sA.j)(KK)) && void 0 !== wK ? wK : null
      }
      getLocalPlayerMovement() {
        const KK = PK.r.playerFlags(this.api.apiView, 0);
        return 0 === (KK & PK.rd.Replay) && this.api.readDrawnPosition(this.api.localId, RA) ? {
          onGround: 0 !== (KK & PK.rd.OnGround),
          jumpHeld: 0 !== (KK & PK.rd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !Gp(KK = this.deps.localPhysicsType()) && KK !== DK.n.SLEEPING;
        var KK
      }
      vy(KK) {
        return this.isLocal(KK) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var KK, wK;
        return "Gun" === (null === (KK = this.aliveHeld()) || void 0 === KK || null === (wK = KK.typeObj) || void 0 === wK ? void 0 : wK.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var KK, wK;
        const iK = (0, lp.e)(Ep.e.get("crosshairGameView"), Ep.e.get("crosshairShownOverride"));
        if (null !== iK) return iK;
        const pK = null === (KK = this.aliveHeld()) || void 0 === KK ? void 0 : KK.typeObj,
          aK = "Gun" === (null === pK || void 0 === pK ? void 0 : pK.type),
          AK = aK || !0 === (null === pK || void 0 === pK ? void 0 : pK.showsAimingUi),
          XK = 0 === (PK.r.playerFlags(this.api.apiView, 0) & PK.rd.ZoomFirstPerson),
          VK = null !== (wK = this.tables.getClientOption("gunshotOrigin")) && void 0 !== wK ? wK : null;
        return (0, lp.j)({
          gun: aK,
          aimable: AK
        }, XK, (0, np.d)(), VK)
      }
      setCrosshairShown(KK) {
        Ep.e.set({
          crosshairShownOverride: KK
        })
      }
      getInventoryFreeSlotCount(KK) {
        return this.isLocal(KK) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(KK) {
        return this.isLocal(KK) ? this.items.selectedSlot : null
      }
      getItemSlot(KK, wK) {
        return this.isLocal(KK) ? this.items.slot(wK) : null
      }
      swapInventorySlots(KK, wK) {
        return this.items.swap(KK, wK)
      }
      isPlayerCrouching(KK) {
        if (this.isLocal(KK)) return 0 !== (PK.r.playerFlags(this.api.apiView, 0) & PK.rd.Crouching);
        const wK = HA(KK);
        return wK !== PK.Nc && 1 === this.api.queries.entityCrouching(wK)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (PK.r.playerFlags(this.api.apiView, 0) & PK.rd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.Iy()
      }
      getActionRay() {
        const KK = this.api.apiView;
        for (let wK = 0; wK < 3; wK++) PA.origin[wK] = PK.r.WwK(KK, 0, wK), PA.direction[wK] = PK.r.actionDir(KK, 0, wK);
        return PA
      }
      canModifyBlockAt(KK, wK, iK) {
        return 1 === this.api.queries.canModify(KK, wK, iK)
      }
      isSolidToPlayerBlockId(KK) {
        return this.tables.isSolidBlockId(KK) && !this.chunks.isWalkThrough(KK)
      }
      blockNameToBlockId(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(KK, wK)
      }
      blockIdToBlockName(KK) {
        return this.tables.nameOfId(KK)
      }
      UwK(KK, wK, iK, pK, aK) {
        return 1 === this.api.queries.terrainBlocked(pK, KK, wK, iK, HA(null !== aK && void 0 !== aK ? aK : null))
      }
      getChunkVersion(KK, wK, iK) {
        return this.chunks.version(KK, wK, iK)
      }
      scanBlocks(KK, wK, iK, pK, aK, AK, XK, VK) {
        return this.chunks.scan(KK, wK, iK, pK, aK, AK, XK, VK)
      }
      readColumnTops(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        this.chunks.columnTops(KK, wK, iK, pK, aK, AK, XK, VK, rK)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(KK, wK, iK) {
        return this.chunks.isLoaded(KK, wK, iK)
      }
      getBlockId(KK, wK, iK) {
        return this.chunks.jr(KK, wK, iK)
      }
      playSound(KK, wK, iK, pK, aK) {
        let AK = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(KK)) return null;
        const XK = this.playSoundFrom(wK, iK, aK, AK);
        return 1 === pK ? XK : XK.rate(pK)
      }
      preloadSounds(KK) {
        var wK, iK;
        null === (wK = (iK = this.deps).preloadSounds) || void 0 === wK || wK.call(iK, KK)
      }
      prepareSoundMuffle(KK) {
        ! function(KK) {
          (0, Va.whenAudioOutput)((() => {
            (0, ra.f)((() => {
              const {
                ctx: wK,
                masterGain: iK
              } = Va.howlerOutput;
              wK && iK && sa(wK, iK, KK)
            }))
          }))
        }(KK)
      }
      setLavaMuffle(KK) {
        (0, ja.d)(KK)
      }
      playSoundFrom(KK, wK, iK, pK) {
        var aK, AK;
        const XK = this.deps.playSound;
        if (!XK) return oa.c;
        const VK = null === iK || void 0 === iK ? void 0 : iK.ki,
          rK = null !== (aK = null === iK || void 0 === iK ? void 0 : iK.maxHearDist) && void 0 !== aK ? aK : 15,
          QK = null !== (AK = null === iK || void 0 === iK ? void 0 : iK.refDistance) && void 0 !== AK ? AK : 3;
        let WK = null;
        if (Array.isArray(VK)) jA[0] = VK[0], jA[1] = VK[1], jA[2] = VK[2], WK = jA;
        else if (void 0 !== VK && null !== VK) {
          const KK = HA(VK);
          if (!this.api.isLocal(KK)) {
            if (!this.api.readPosition(KK, jA)) return oa.c;
            WK = jA
          }
        }
        return XK(KK, wK, WK, WK && this.ear(), rK, QK, pK)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, tA)) tA[1] += ma;
        else {
          const KK = this.api.apiView;
          if (0 === PK.r.viewProj(KK, 0, 3) && 0 === PK.r.viewProj(KK, 0, 7) && 0 === PK.r.viewProj(KK, 0, 11)) return null;
          for (let wK = 0; wK < 3; wK++) tA[wK] = PK.r.eye(KK, 0, wK)
        }
        return Number.isFinite(tA[0] + tA[1] + tA[2]) ? tA : null
      }
      setBlockId(KK, wK, iK, pK) {
        if (!Number.isInteger(pK) || pK < 0 || pK > 65535) throw new Error(`Invalid block id ${pK}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(KK, wK, iK)) return;
        const aK = Math.floor(KK),
          AK = Math.floor(wK),
          XK = Math.floor(iK),
          VK = this.predictedCells(aK, AK, XK, pK);
        if (1 === this.api.queries.Mv(aK, AK, XK, pK)) {
          for (let KK = 0; KK < VK.length; KK += 5) this.chunks.setOverlay(VK[KK], VK[KK + 1], VK[KK + 2], VK[KK + 3], 1 === VK[KK + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(KK) {
        return (0, kp.i)(Ep.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, KK)
      }
      createParticles(KK, wK) {
        return this.deps.particles.create(KK, wK)
      }
      playParticleEffect(KK) {
        this.deps.particles.playEffect(KK)
      }
      burstParticlePreset(KK, wK, iK) {
        this.deps.particles.burstPreset(KK, wK, iK)
      }
      createGameMesh(KK, wK, iK) {
        const pK = ++this.meshKeys,
          aK = this.deps.cmd();
        if (!aK) return pK;
        const {
          look: AK,
          colour: XK
        } = function(KK) {
          switch (KK.kind) {
            case void 0:
            case "flatEmissive":
              return KK.onTop ? {
                look: PK.Tb.FlatOnTop,
                colour: [...KK.rgb, KK.alpha]
              } : KK.opaque ? {
                look: PK.Tb.FlatOpaque,
                colour: [...KK.rgb, 1]
              } : {
                look: PK.Tb.Flat,
                colour: [...KK.rgb, KK.alpha]
              };
            case "chevronPath":
              return {
                look: PK.Tb.Chevrons, colour: [...Xa(KK.colour), KK.alpha]
              };
            case "furnaceFire":
              return {
                look: PK.Tb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(wK), VK = Math.floor(KK.positions.length / 3), rK = function(KK, wK) {
          const iK = Math.floor(KK.positions.length / 3),
            pK = KK.indices.length,
            aK = iK * (wK ? 5 : 3),
            AK = new Uint8Array(4 * (aK + pK)),
            XK = new DataView(AK.buffer);
          for (let QK = 0; QK < 3 * iK; QK++) XK.setFloat32(4 * QK, KK.positions[QK], !0);
          if (wK) {
            var VK;
            const wK = null !== (VK = KK.uvs) && void 0 !== VK ? VK : [];
            for (let KK = 0; KK < 2 * iK; KK++) {
              var rK;
              XK.setFloat32(4 * (3 * iK + KK), null !== (rK = wK[KK]) && void 0 !== rK ? rK : 0, !0)
            }
          }
          for (let QK = 0; QK < pK; QK++) XK.setUint32(4 * (aK + QK), KK.indices[QK], !0);
          return AK
        }(KK, (0, pp.h)(wK));
        return (0, PK.pe)(aK, 0, pK, AK, XK, iK, VK, KK.indices.length, rK) && this.liveMeshes.add(pK), pK
      }
      setGameMesh(KK, wK) {
        var iK;
        const pK = this.deps.cmd();
        if (!pK) return;
        let aK = 0;
        wK.anchor && (aK |= PK.Vb.Anchor, uA[0] = wK.anchor[0], uA[1] = wK.anchor[1], uA[2] = wK.anchor[2]), void 0 !== wK.visible && (aK |= PK.Vb.Visible), wK.uvOffset && (aK |= PK.Vb.UvOffset, YA[0] = wK.uvOffset[0], YA[1] = wK.uvOffset[1]);
        const AK = null !== (iK = wK.visibility) && void 0 !== iK ? iK : 1;
        void 0 !== wK.visibility && (aK |= PK.Vb.Visibility), wK.scale && (aK |= PK.Vb.Scale, qA[0] = wK.scale[0], qA[1] = wK.scale[1], qA[2] = wK.scale[2]), 0 !== aK && (0, PK.xe)(pK, 0, KK, aK, wK.visible ? 1 : 0, uA, YA, AK, qA)
      }
      disposeGameMesh(KK) {
        const wK = this.deps.cmd();
        wK && !(0, PK.te)(wK, 0, KK) || this.liveMeshes.delete(KK)
      }
      hasPackModel(KK) {
        var wK, iK, pK;
        return null !== (wK = null === (iK = (pK = this.deps).hasPackModel) || void 0 === iK ? void 0 : iK.call(pK, KK)) && void 0 !== wK && wK
      }
      disposeGameOutput() {
        const KK = KK => {
          try {
            KK()
          } catch (wK) {
            console.error("Error freeing client game output", wK)
          }
        };
        for (const wK of [...this.liveMeshes]) KK((() => {
          this.disposeGameMesh(wK)
        }));
        for (const wK of [...this.livePools]) KK((() => {
          wK.dispose()
        }));
        KK((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), KK((() => {
          this.setGroundArrowStyle(null)
        })), KK((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), KK((() => {
          this.setCrosshairShown(null)
        })), KK((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), KK((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(KK, wK) {
        const iK = this.tables.idOf(KK.item);
        if (void 0 === iK) return null;
        const pK = new pA(++this.poolKeys, {
          item: iK,
          scale: KK.scale,
          yaw: KK.yaw
        }, wK, this.poolHost);
        return this.livePools.add(pK), pK
      }
      createMobModel(KK, wK) {
        return this.mobModels.create(KK, wK)
      }
      createCosmeticModel(KK, wK) {
        return this.mobModels.createCosmetic(KK, wK)
      }
      setRouteChevrons(KK) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !KK || 0 === KK.cells.length) return;
        const wK = `${KK.colour} ${KK.alpha}`;
        wK !== this.routeLook && (this.routeLook = wK, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(KK) {
          const [wK, iK, pK] = KK[0].pos, aK = [], AK = [], XK = [];
          return KK.forEach(((KK, VK) => {
            let {
              pos: rK,
              way: [QK, WK]
            } = KK;
            const UK = rK[0] - wK + .5,
              vK = rK[1] - iK + .04,
              sK = rK[2] - pK + .5,
              [jK, tK] = [.35 * -WK, .35 * QK],
              [RK, cK] = [VK * gA, (VK + 1) * gA],
              PK = aK.length / 3;
            aK.push(UK - .5 * QK + jK, vK, sK - .5 * WK + tK), aK.push(UK - .5 * QK - jK, vK, sK - .5 * WK - tK), aK.push(UK + .5 * QK + jK, vK, sK + .5 * WK + tK), aK.push(UK + .5 * QK - jK, vK, sK + .5 * WK - tK), AK.push(0, RK, 1, RK, 0, cK, 1, cK), XK.push(PK, PK + 1, PK + 2, PK + 1, PK + 3, PK + 2)
          })), {
            positions: aK,
            uvs: AK,
            indices: XK
          }
        }(KK.cells), {
          kind: "chevronPath",
          colour: KK.colour,
          alpha: KK.alpha
        }, KK.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(KK) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(KK, 250) / 1e3 * 1.2 * gA) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(KK) {
        this.pendingStyle = KK, this.flushOwed()
      }
      setLavaLights(KK, wK) {
        const iK = 4 * Math.max(0, Math.min(wK, pp.f));
        for (let pK = 0; pK < this.pendingLava.length; pK++) this.pendingLava[pK] = pK < iK ? KK[pK] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const KK = this.owedFrees;
        if (0 === KK.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const wK = this.deps.cmd();
        if (!wK) return KK.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let iK = 0;
        for (; iK < KK.length && (0, PK.He)(wK, 0, KK[iK]);) iK++;
        KK.splice(0, iK);
        const pK = this.pendingStyle;
        if (void 0 !== pK) {
          (pK ? (0, PK.Of)(wK, 0, pK.width, pK.alpha, 1, pK.endAtSolidFace ? 1 : 0) : (0, PK.Of)(wK, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const aK = this.pendingFar;
        void 0 !== aK && (0, PK.Jf)(wK, 0, null !== aK && void 0 !== aK ? aK : 0, null === aK ? 1 : 0) && (this.pendingFar = void 0);
        const AK = this.pendingTurn;
        void 0 !== AK && (0, PK.Xd)(wK, 0, AK.direction, AK.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, PK.Rf)(wK, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(KK, wK) {
        const iK = this.deps.cmd(),
          pK = HA(KK);
        iK && pK !== PK.Nc && (0, PK.Xf)(iK, 0, pK, wK)
      }
      setFacingTolerance(KK, wK) {
        const iK = this.deps.cmd(),
          pK = HA(KK);
        iK && pK !== PK.Nc && hA(iK, pK, wK)
      }
      forEachEntity(KK) {
        const {
          api: wK
        } = this;
        for (let iK = 0; iK < wK.idStr.length; iK++) {
          const pK = wK.idStr[iK];
          null === pK || HK(wK.kinds[iK]) || KK(pK)
        }
      }
      getEntityInfo(KK) {
        return this.deps.entityInfo.get(KK)
      }
      isEntityInteractable(KK) {
        const wK = HA(KK);
        return wK !== PK.Nc && 1 === this.api.queries.entityInteractable(wK)
      }
      isLocalPlayer(KK) {
        return this.isLocal(KK)
      }
      getLineOwner(KK) {
        var wK;
        const iK = null === (wK = this.deps.entityInfo.get(KK)) || void 0 === wK ? void 0 : wK.meshOpts;
        if (!iK) return null;
        try {
          const {
            lineToEId: KK
          } = JSON.parse(iK);
          return null !== KK && void 0 !== KK ? KK : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const KK = this.api.apiView;
        return cA[0] = PK.r.eye(KK, 0, 0), cA[1] = PK.r.eye(KK, 0, 1), cA[2] = PK.r.eye(KK, 0, 2), cA
      }
      getCameraFar() {
        return PK.r.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(KK) {
        null !== KK && (this.farSet = !0), this.pendingFar = KK, this.flushOwed()
      }
      turnCamera(KK, wK) {
        this.writeTurn({
          direction: [KK[0], KK[1], KK[2]],
          ms: wK
        })
      }
      writeTurn(KK) {
        const wK = this.deps.cmd();
        this.pendingTurn = wK && !(0, PK.Xd)(wK, 0, KK.direction, KK.ms) ? KK : void 0
      }
      clearPickupDelay(KK) {
        const wK = this.deps.cmd(),
          iK = HA(KK);
        wK && iK !== PK.Nc && (0, PK.Yd)(wK, 0, iK)
      }
      sendChat(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const iK = this.deps.sendCmd();
        return null !== iK && UA(iK, 0, vA.c.Chat, (0, bi.h)((0, vA.o)({
          EX: KK,
          kX: wK
        })))
      }
      sendMessageToServer(KK, wK) {
        this.gameMessages.push(KK, wK)
      }
      predictedCells(KK, wK, iK, pK) {
        const aK = this.chunks,
          AK = [],
          XK = (KK, wK, iK, pK, aK) => {
            AK.push(KK, wK, iK, pK, this.tables.blockRootId(aK) === this.tables.blockRootId(pK) ? 0 : 1)
          },
          VK = aK.jr(KK, wK, iK),
          rK = LA(VK);
        if (rK) {
          const [pK, AK, QK] = [KK - rK.x, wK - rK.y, iK - rK.z], WK = IA[aK.jr(pK, AK, QK)], UK = null === WK || void 0 === WK ? void 0 : WK.positions.some((KK => KK.id === VK && KK.x === rK.x && KK.y === rK.y && KK.z === rK.z));
          for (const KK of (UK && WK ? WK : rK.main).positions) aK.jr(pK + KK.x, AK + KK.y, QK + KK.z) === KK.id && XK(pK + KK.x, AK + KK.y, QK + KK.z, 0, KK.id)
        }
        const QK = LA(pK);
        if (QK)
          for (const UK of QK.main.positions) {
            const [pK, AK, VK] = [KK + UK.x - QK.x, wK + UK.y - QK.y, iK + UK.z - QK.z];
            XK(pK, AK, VK, UK.id, aK.jr(pK, AK, VK))
          } else XK(KK, wK, iK, pK, VK);
        const WK = this.tables;
        if ((0 !== WK.attachedTopOf(VK) || 0 !== WK.attachedTopOf(pK)) && aK.isLoaded(KK, wK + 1, iK)) {
          let rK = aK.jr(KK, wK + 1, iK);
          for (let pK = 0; pK < AK.length; pK += 5) AK[pK] === KK && AK[pK + 1] === wK + 1 && AK[pK + 2] === iK && (rK = AK[pK + 3]);
          const QK = this.attachedTopWrite(VK, pK, rK);
          void 0 !== QK && XK(KK, wK + 1, iK, QK, rK)
        }
        return AK
      }
      attachedTopWrite(KK, wK, iK) {
        const pK = this.tables,
          aK = pK.attachedTopOf(KK),
          AK = pK.attachedTopOf(wK),
          XK = 0 !== aK && 0 !== iK && pK.blockRootId(iK) === pK.blockRootId(aK);
        return 0 !== aK && 0 !== AK && pK.blockRootId(KK) === pK.blockRootId(wK) ? XK && iK !== AK ? AK : void 0 : 0 === AK || !XK && 0 !== iK ? XK ? 0 : void 0 : AK
      }
    }
    const bA = PK.ic + PK.jc * PK.oc.BYTES,
      CA = 2147483647,
      DA = new TextDecoder,
      JA = new TextEncoder,
      MA = Object.freeze({
        br: 0,
        cr: null,
        amountAddedToSlot: 0
      }),
      OA = new Proxy({}, {
        get: () => () => PK.Zc
      });

    function dA(KK) {
      return Number.isInteger(KK) && KK >= 0 && KK <= 65535
    }

    function fA(KK) {
      return Number.isInteger(KK) && KK >= 0 && KK <= 4294967295
    }
    class eA {
      constructor(KK) {
        this.deps = KK, this.eA = [0, 0, 0], this.inaccuracy = 0, this.blockScreen = null, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(PK.jc), this.ids = new Uint16Array(PK.jc), this.amounts = new Uint16Array(PK.jc), this.attrRead = new Float64Array(PK.jc).fill(-1), this.stale = new Uint16Array(PK.jc), this.staleVersion = new Uint32Array(PK.jc), this.instances = new Uint32Array(PK.jc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(KK) {
        var wK;
        return Number.isInteger(KK) && KK >= 0 && KK < this.len && 0 !== this.ids[KK] && null !== (wK = this.facades[KK]) && void 0 !== wK ? wK : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const KK = [];
        for (let wK = 0; wK < Math.min(PK.fd, this.len); wK++) KK.push(this.slot(wK));
        return KK
      }
      freeSlots() {
        let KK = 0;
        for (let wK = 0; wK < Math.min(PK.fd - PK.h, this.len); wK++) 0 === this.ids[wK] && KK++;
        return KK
      }
      amountOf(KK) {
        let wK = 0;
        for (let pK = 0; pK < Math.min(PK.fd, this.len); pK++) {
          const aK = this.slot(pK);
          var iK;
          if ((null === aK || void 0 === aK ? void 0 : aK.name) === KK) wK += null !== (iK = aK.amount) && void 0 !== iK ? iK : 1
        }
        return wK
      }
      instance(KK) {
        var wK;
        return null !== (wK = this.instances[KK]) && void 0 !== wK ? wK : 0
      }
      watch(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      touch() {
        this.version++
      }
      flush(KK) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const iK of [...this.listeners]) try {
            iK()
          } catch (wK) {
            KK(wK)
          }
        }
      }
      chestOpened(KK, wK, iK) {
        this.eA[0] = KK, this.eA[1] = wK, this.eA[2] = iK, this.version++
      }
      refresh() {
        const KK = this.deps.api.apiView,
          wK = PK.r.inventoryViewPtr(KK, 0),
          iK = PK.r.inventoryVersion(KK, 0),
          pK = PK.r.selectedSlot(KK, 0);
        pK !== this.selected && (this.selected = pK, this.version++);
        const aK = PK.r.slotIcon(KK, 0);
        if (aK !== this.slotIconId && (this.slotIconId = aK, this.iconChanged = !0), wK === this.viewPtr && iK === this.viewVersion) return;
        this.viewPtr = wK, this.viewVersion = iK;
        const AK = this.deps.api.memoryData(wK, bA, 4, "the inventory view"),
          XK = AK ? Math.min(AK.getUint32(0, !0), PK.jc) : 0;
        XK !== this.len && (this.len = XK, this.version++);
        let VK = 0;
        for (let rK = 0; rK < PK.jc; rK++) {
          const KK = PK.ic + rK * PK.oc.BYTES,
            wK = null !== AK && rK < XK ? PK.oc.item(AK, KK) : 0;
          if (0 === wK || null === AK) {
            0 !== this.ids[rK] && (this.ids[rK] = 0, this.attrRead[rK] = -1, this.instances[rK]++, this.version++);
            continue
          }
          const iK = PK.oc.amount(AK, KK),
            pK = PK.oc.attrVersion(AK, KK);
          wK === this.ids[rK] && iK === this.amounts[rK] || this.fill(rK, wK, iK), pK !== this.attrRead[rK] && (this.stale[VK] = rK, this.staleVersion[VK] = pK, VK++)
        }
        VK > 0 && this.fetchAttributes(VK)
      }
      fill(KK, wK, iK) {
        const {
          tables: pK
        } = this.deps, aK = wK !== this.ids[KK];
        let AK = this.facades[KK];
        AK || (AK = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[KK] = AK), aK && (AK.name = pK.nameOfId(wK), AK.typeObj = pK.itemType(wK), AK.attributes = {
          customAttributes: {}
        }, this.attrRead[KK] = -1, this.instances[KK]++), AK.amount = 0 === iK ? null : iK, this.ids[KK] = wK, this.amounts[KK] = iK, this.version++
      }
      fetchAttributes(KK) {
        const {
          api: wK,
          onError: iK
        } = this.deps, pK = wK.memoryView(Uint16Array, wK.scratch(), KK, "item_attributes_batch's slots");
        if (!pK) return void this.markRead(KK);
        pK.set(this.stale.subarray(0, KK));
        const aK = wK.queries.itemAttributesBatch(KK),
          AK = 4294967295 === aK ? null : wK.memoryData(wK.scratch(), aK, 4, "item_attributes_batch's answer");
        if (!AK) return void this.markRead(KK);
        const XK = new Uint8Array(AK.buffer, AK.byteOffset, aK);
        for (let rK = 0; rK + 8 <= aK;) {
          const KK = AK.getUint16(rK, !0),
            wK = AK.getUint32(rK + 4, !0),
            pK = XK.subarray(rK + 8, rK + 8 + wK);
          rK += 8 + (0, RK.Qe)(wK);
          const aK = this.facades[KK];
          if (aK && 0 !== this.ids[KK] && 0 !== wK) {
            try {
              aK.attributes = JSON.parse(DA.decode(pK))
            } catch (VK) {
              iK(VK)
            }
            this.version++
          }
        }
        this.markRead(KK)
      }
      markRead(KK) {
        for (let wK = 0; wK < KK; wK++) this.attrRead[this.stale[wK]] = this.staleVersion[wK]
      }
      swap(KK, wK) {
        return dA(KK) && dA(wK) && this.settle(this.queries().invSwap(KK, wK))
      }
      move(KK, wK, iK) {
        return dA(KK) && dA(wK) && fA(iK) && this.settle(this.queries().invMove(KK, wK, iK))
      }
      quickMove(KK, wK, iK, pK) {
        var aK, AK;
        if (!dA(KK) || !dA(wK) || !dA(iK) || null !== pK && !fA(pK)) return null;
        const XK = this.queries().invQuickMove(KK, wK, iK, null === pK ? -1 : Math.min(pK, CA)),
          VK = XK === PK.Zc ? PK.Fb : null !== (aK = null === (AK = this.extras()) || void 0 === AK ? void 0 : AK[1]) && void 0 !== aK ? aK : PK.Fb;
        return this.settle(XK), VK === PK.Fb ? null : VK
      }
      remove(KK, wK, iK) {
        return dA(KK) && fA(wK) && this.settle(this.queries().invRemove(KK, wK, iK ? 1 : 0))
      }
      selectSlot(KK) {
        return dA(KK) && this.settle(this.queries().selectSlot(KK))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(KK, wK, iK) {
        if (!dA(KK) || !Number.isInteger(wK)) return !1;
        const [pK, aK, AK] = iK;
        return this.settle(this.queries().invEnchant(KK, wK, Math.floor(pK), Math.floor(aK), Math.floor(AK)))
      }
      craft(KK, wK, iK) {
        let pK;
        try {
          pK = this.deps.tables.getItemId(KK)
        } catch {
          return MA
        }
        if (!dA(wK) || null !== iK && (Number.isNaN(iK) || iK < 0)) return MA;
        const aK = null === iK || iK > CA ? -1 : Math.floor(iK),
          AK = this.queries().craft(pK, wK, aK);
        let XK = MA;
        const VK = AK === PK.Zc ? null : this.extras();
        if (VK) {
          const [KK, wK, iK] = VK;
          XK = {
            br: KK,
            cr: wK === PK.Fb ? null : wK,
            amountAddedToSlot: iK
          }
        }
        return this.settle(AK), XK
      }
      salvage(KK, wK, iK) {
        let pK;
        try {
          pK = this.deps.tables.getItemId(wK)
        } catch {
          return !1
        }
        return dA(KK) && Number.isInteger(iK) && this.settle(this.queries().salvage(KK, pK, Math.max(Math.min(iK, CA), -CA)))
      }
      craftingView(KK, wK, iK) {
        var pK;
        if (this.stopped) return null;
        const {
          api: aK,
          onError: AK
        } = this.deps, XK = KK ? JA.encode(KK) : null;
        if (null !== XK) {
          if (XK.length > 1024) return AK(new Error(`The crafting station ${KK}'s name is over 1024 bytes`)), null;
          const wK = aK.memoryView(Uint8Array, aK.scratch(), XK.length, "crafting_view's station");
          if (!wK) return null;
          wK.set(XK)
        }
        const VK = dA(wK) && dA(iK),
          rK = aK.queries.craftingView(null !== (pK = null === XK || void 0 === XK ? void 0 : XK.length) && void 0 !== pK ? pK : 0, VK ? wK : 0, VK ? iK : 0);
        return rK < PK.hb.BYTES ? (aK.reportCorruption(`crafting_view's answer of ${rK} bytes`), null) : aK.memoryData(aK.scratch(), rK, 1, "crafting_view's answer")
      }
      queries() {
        var KK, wK;
        return !1 === (null === (KK = (wK = this.deps).beforeOp) || void 0 === KK ? void 0 : KK.call(wK)) ? (this.stopped = !0, OA) : this.deps.api.queries
      }
      extras() {
        const {
          api: KK
        } = this.deps;
        return KK.memoryView(Uint32Array, KK.scratch(), 3, "a sync query's extra words")
      }
      settle(KK) {
        if (KK === PK.Vc)(0, WA.b)();
        else if (KK !== PK.Zc) {
          const wK = this.deps.cmd();
          wK && function(KK, wK, iK) {
            return (0, WA.b)(), (0, PK.fg)(KK, wK, iK)
          }(wK, 0, KK) || this.deps.onError(new Error(`Sync op ${KK}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), KK !== PK.Zc
      }
    }
    const oA = 1 / .6,
      FA = [0, 1, 0],
      ZA = [0, 0, 0],
      xA = new Uint8Array(0),
      yA = 1.2 * Zi.k.cj,
      zA = new TextEncoder,
      SA = [0, 0, 0],
      mA = [0, 0, 0],
      TA = new Map;

    function GA(KK) {
      let wK = TA.get(KK);
      return wK || (TA.size >= 64 && TA.clear(), wK = zA.encode(`{"emitRate":${KK}}`), TA.set(KK, wK)), wK
    }

    function EA(KK) {
      return Number.isFinite(KK) && KK > 0 ? KK : 0
    }

    function kA(KK, wK) {
      for (let iK = 0; iK < 3; iK++) {
        const pK = Math.abs(wK[iK]);
        SA[iK] = KK[iK] - pK, mA[iK] = 2 * pK
      }
      return Number.isFinite(SA[0] + SA[1] + SA[2] + mA[0] + mA[1] + mA[2])
    }

    function lA(KK, wK) {
      return "pos1" === KK || "pos2" === KK ? void 0 : wK
    }

    function nA(KK, wK, iK) {
      return KK.length > PK.pd.MaxOpts ? (iK(new Error(`${wK}'s particle opts are over ${PK.pd.MaxOpts} bytes of JSON`)), null) : KK
    }
    const BA = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class KX {
      constructor(KK) {
        this.deps = KK, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(KK, wK) {
        var iK;
        const pK = this.sink(),
          aK = null !== (iK = wK.half) && void 0 !== iK ? iK : ZA;
        if (!pK || this.live >= PK.pd.MaxLiveKeys || this.nextKey > PK.pd.MaxKey || !kA(wK.pos, aK)) return BA;
        const AK = this.nextKey,
          XK = nA(function(KK) {
            var wK, iK, pK;
            const aK = JSON.stringify({
              texture: "string" === typeof KK.texture ? KK.texture : "smokePuff",
              capacity: KK.capacity,
              minLifeTime: KK.minLifeTime,
              maxLifeTime: KK.maxLifeTime,
              minSize: KK.minSize,
              maxSize: KK.maxSize,
              minEmitPower: KK.minEmitPower,
              maxEmitPower: KK.maxEmitPower,
              emitRate: EA(KK.emitRate),
              gravity: null !== (wK = KK.gravity) && void 0 !== wK ? wK : ZA,
              dir1: null !== (iK = KK.dir1) && void 0 !== iK ? iK : FA,
              dir2: null !== (pK = KK.dir2) && void 0 !== pK ? pK : FA,
              colorGradients: KK.colorGradients,
              blendMode: KK.blendMode,
              shrinkFrom: KK.shrinkFrom
            });
            return zA.encode(aK)
          }(KK), "createParticles", this.deps.onError),
          VK = KK.isLocal ? PK.pd.Local : 0;
        return XK && (0, PK.cf)(pK, 0, AK, 0, PK.pd.PresetNone, VK, SA, mA, XK) ? (this.nextKey++, this.live++, this.started = !0, new wX(this, this.session, AK, KK, aK)) : BA
      }
      playEffect(KK) {
        const wK = this.sink(),
          {
            pos1: iK,
            pos2: pK
          } = KK;
        if (!wK || !iK || !pK) return;
        for (let AK = 0; AK < 3; AK++) SA[AK] = Math.min(iK[AK], pK[AK]), mA[AK] = Math.abs(pK[AK] - iK[AK]);
        if (!Number.isFinite(SA[0] + SA[1] + SA[2] + mA[0] + mA[1] + mA[2])) return;
        const aK = nA(zA.encode(JSON.stringify(KK, lA)), "playParticleEffect", this.deps.onError);
        aK && (0, PK.Ze)(wK, 0, 0, PK.pd.PresetNone, PK.pd.HasBox, 0, SA, mA, aK)
      }
      burstPreset(KK, wK, iK) {
        const pK = this.sink(),
          aK = Math.min(Math.floor(iK), PK.pd.MaxBurst);
        if (!pK || !Object.hasOwn(PK.Zb, KK) || !(aK > 0)) return;
        const AK = yA;
        for (let XK = 0; XK < 3; XK++) SA[XK] = wK[XK] - AK / 2, mA[XK] = AK;
        Number.isFinite(SA[0] + SA[1] + SA[2]) && (0, PK.Ze)(pK, 0, 0, PK.Zb[KK], PK.pd.HasBox, aK, SA, mA, xA)
      }
      sessionEnded() {
        this.session++;
        const KK = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !KK || (0, PK.gf)(KK, 0)
      }
      isSession(KK) {
        return KK === this.session
      }
      sinkFor(KK) {
        return this.isSession(KK) ? this.deps.cmd() : null
      }
      stop(KK, wK) {
        const iK = this.sinkFor(KK);
        iK && (0, PK.kf)(iK, 0, wK) && this.live--
      }
    }
    class wX {
      constructor(KK, wK, iK, pK, aK) {
        this.owner = KK, this.session = wK, this.key = iK, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(aK[0]), Math.abs(aK[1]), Math.abs(aK[2])], this.rate = EA(pK.emitRate), this.emitted = this.rate > 0;
        const AK = pK.maxLifeTime * oA * 1e3 + 250;
        this.stopDelayMs = AK >= 0 ? Math.min(AK, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(KK, wK) {
        const iK = this.sink();
        if (iK) {
          if (wK)
            for (let KK = 0; KK < 3; KK++) this.half[KK] = Math.abs(wK[KK]);
          kA(KK, this.half) && (0, PK.nf)(iK, 0, this.key, PK.pd.HasBox, SA, mA, xA)
        }
      }
      setEmitRate(KK) {
        const wK = this.sink(),
          iK = EA(KK);
        wK && iK !== this.rate && (0, PK.nf)(wK, 0, this.key, 0, ZA, ZA, GA(iK)) && (this.rate = iK, this.emitted ||= iK > 0)
      }
      emit(KK) {
        const wK = this.sink(),
          iK = Math.min(Math.floor(KK), PK.pd.MaxBurst);
        wK && iK > 0 && (0, PK.Ze)(wK, 0, this.key, PK.pd.PresetNone, 0, iK, ZA, ZA, xA) && (this.emitted = !0)
      }
      emitPoints(KK, wK, iK) {
        const pK = this.sink(),
          aK = Math.min(Math.floor(iK), PK.pd.MaxPoints, Math.floor(wK.length / 4));
        if (!pK || !(aK > 0) || !Number.isFinite(KK[0] + KK[1] + KK[2])) return;
        const AK = new Uint8Array(wK.buffer, wK.byteOffset, aK * PK.pd.PointBytes);
        (0, PK.bf)(pK, 0, this.key, aK, KK, AK) && (this.emitted = !0)
      }
      setDirections(KK, wK) {
        const iK = this.sink();
        if (!iK || !Number.isFinite(KK[0] + KK[1] + KK[2] + wK[0] + wK[1] + wK[2])) return;
        const pK = zA.encode(JSON.stringify({
          dir1: [KK[0], KK[1], KK[2]],
          dir2: [wK[0], wK[1], wK[2]]
        }));
        (0, PK.nf)(iK, 0, this.key, 0, ZA, ZA, pK)
      }
      stop() {
        const KK = this.sink();
        this.stopped = !0, KK && (this.emitted ? (this.rate > 0 && (0, PK.nf)(KK, 0, this.key, 0, ZA, ZA, GA(0)), setTimeout((() => {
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
    const iX = jK.j,
      pX = new TextDecoder;

    function aX(KK, wK) {
      const {
        serverIds: iK,
        kinds: pK
      } = KK;
      let aK = 0;
      for (let AK = 0; AK < iK.length; AK++) {
        const KK = iK[AK];
        if (KK !== PK.Nc && !HK(pK[AK])) {
          if (aK === wK.length) {
            const KK = new Int32Array(Math.max(64, 2 * aK));
            KK.set(wK), wK = KK
          }
          wK[aK++] = KK
        }
      }
      return {
        ids: wK,
        count: aK
      }
    }

    function AX(KK, wK) {
      return KK.length >= wK ? KK : new Int32Array(Math.max(wK, 2 * KK.length))
    }

    function XX(KK, wK, iK, pK) {
      for (let aK = 0; aK < iK; aK += 4096) {
        const AK = Math.min(4096, iK - aK),
          XK = KK.memoryView(Int32Array, KK.scratch(), AK, "entity_info_batch's ids");
        if (!XK) return !1;
        XK.set(wK.subarray(aK, aK + AK));
        const VK = KK.queries.entityInfoBatch(AK),
          rK = 4294967295 === VK ? null : KK.memoryData(KK.scratch(), VK, 4, "entity_info_batch's records");
        if (!rK) return !1;
        for (let KK = 0; KK + PK.Kb.BYTES <= VK;) {
          const wK = PK.Kb.len(rK, KK);
          pK(PK.Kb.serverId(rK, KK), VX(rK, KK, wK)), KK += PK.Kb.BYTES + (0, RK.Qe)(wK)
        }
      }
      return !0
    }

    function VX(KK, wK, iK) {
      var pK, aK, AK;
      const XK = PK.Kb.kind(KK, wK),
        VK = 0 === XK ? null : hK(XK);
      if (null === VK) return null;
      const rK = PK.Kb.variation(KK, wK),
        QK = PK.Kb.pose(KK, wK),
        WK = PK.Kb.meta(KK, wK),
        UK = PK.Kb.mesh(KK, wK),
        vK = 0 !== (PK.Kb.flags(KK, wK) & PK.Jb.HasOpts),
        sK = iX[VK];
      return Object.freeze({
        type: VK,
        variation: rK === PK.Rc ? void 0 : null !== (pK = null !== (aK = null === sK || void 0 === sK ? void 0 : sK[rK]) && void 0 !== aK ? aK : null === sK || void 0 === sK ? void 0 : sK[0]) && void 0 !== pK ? pK : "default",
        pose: QK === PK.ec ? void 0 : null !== (AK = PK.Ab[QK]) && void 0 !== AK ? AK : PK.Ab[0],
        metaInfo: WK === PK.ec ? void 0 : PK.Dc[WK],
        meshKind: UK === PK.ec ? void 0 : PK.Cc[UK],
        meshOpts: vK ? pX.decode(new Uint8Array(KK.buffer, KK.byteOffset + wK + PK.Kb.BYTES, iK)) : void 0
      })
    }
    const rX = 1,
      QX = 2;
    class WX {
      constructor(KK) {
        this.deps = KK, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(KK, wK) {
        this.wanted = wK ? this.wanted | KK : this.wanted & ~KK;
        const iK = 0 !== this.wanted;
        if (iK === this.held) return;
        const pK = this.deps.cmd();
        null !== pK ? (0, PK.kg)(pK, 0, iK ? 1 : 0) ? (this.held = iK, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class UX {
      constructor(KK) {
        this.deps = KK, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(KK) {
        var wK;
        return this.complete || this.fill(), null !== (wK = this.entries.get("string" === typeof KK ? KK : String(KK))) && void 0 !== wK ? wK : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(KK) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const KK = new Int32Array(2 * this.pending.length);
            KK.set(this.pending), this.pending = KK
          }
          this.pending[this.pendingCount++] = KK
        }
      }
      removed(KK) {
        this.entries.size > 0 && this.entries.delete(String(KK))
      }
      refresh() {
        const KK = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (KK > 0 && this.complete) {
          const {
            api: wK
          } = this.deps;
          let iK = 0;
          const pK = this.ids = AX(this.ids, KK);
          for (let aK = 0; aK < KK; aK++) {
            const KK = this.pending[aK],
              AK = wK.indexById.get(KK);
            void 0 === AK || HK(wK.kinds[AK]) ? this.entries.delete(String(KK)) : pK[iK++] = KK
          }
          iK > 0 && !this.batch(pK, iK) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(rX, !1)
      }
      fill() {
        const {
          api: KK
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: KK
          } = this.deps, wK = KK.on;
          KK.want(rX, !0), !wK && KK.on && (this.refill = this.midFrame)
        }
        const {
          ids: wK,
          count: iK
        } = aX(KK, this.ids);
        this.ids = wK, iK > 0 && !this.batch(wK, iK) && (this.refill = !0)
      }
      batch(KK, wK) {
        return XX(this.deps.api, KK, wK, ((KK, wK) => {
          null === wK ? this.entries.delete(String(KK)) : this.entries.set(String(KK), wK)
        }))
      }
    }
    var vX = iK(8645);

    function sX(KK) {
      if ("message" !== KK.type || KK.EX !== vX.Qc.NewClientOptions || KK.payloadKind !== RK.Gc.Msgpack) return null;
      const wK = (0, bi.e)(KK.payload);
      if (null === wK || "object" !== typeof wK || Array.isArray(wK)) throw new Error("NewClientOptions whose body isn't an object of options");
      return wK
    }
    var jX = iK(722),
      tX = iK(1794),
      RX = iK(42846);

    function cX(KK, wK, iK, pK, AK, XK, VK) {
      var QK, WK, UK;
      switch (KK) {
        case PK.Od.ToggleMenu: {
          var vK;
          const KK = null !== (vK = PK.I[wK]) && void 0 !== vK ? vK : null;
          AK.blockScreen = null === KK ? null : {
            pos: iK,
            menu: "inventory",
            opt: KK
          }, aK.h.toggleDialog("inventory", KK);
          break
        }
        case PK.Od.EditBoard:
          rK.m.OU("EditBoard", {
            pos: 0 === wK ? null : iK
          });
          break;
        case PK.Od.EditCodeBlock:
        case PK.Od.ViewCodeBlock:
          rK.m.OU("EditCodeBlock", {
            pos: iK,
            canChangePos: KK === PK.Od.EditCodeBlock,
            source: "code_block"
          });
          break;
        case PK.Od.EditCustomLobbyBlock:
          rK.m.OU("EditCustomLobbyBlock", {
            pos: iK
          });
          break;
        case PK.Od.OpenIronChest:
          AK.blockScreen = {
            pos: iK,
            menu: "ironChestPasskeyInput",
            opt: null
          }, rK.m.OU("OpenIronChest", {
            pos: iK
          });
          break;
        case PK.Od.EditNameTag:
          rK.m.OU("EditNameTag", null !== (QK = null === (WK = AK.held()) || void 0 === WK || null === (UK = WK.attributes.customAttributes) || void 0 === UK ? void 0 : UK.text) && void 0 !== QK ? QK : "");
          break;
        case PK.Od.EditBook: {
          var sK, jK, tK;
          const KK = null === (sK = AK.held()) || void 0 === sK ? void 0 : sK.attributes;
          rK.m.OU("EditBook", {
            pages: (0, jX.Z)(null === KK || void 0 === KK || null === (jK = KK.customAttributes) || void 0 === jK ? void 0 : jK.pages),
            title: null !== (tK = null === KK || void 0 === KK ? void 0 : KK.customDisplayName) && void 0 !== tK ? tK : "Title",
            isPublished: !(null === KK || void 0 === KK || !KK.customDescription)
          });
          break
        }
        case PK.Od.CantChangeBlock:
          0 === wK && (0, tX.m)(),
            function(KK, wK) {
              const iK = wK.getClientOption("cantChangeError"),
                pK = wK.getClientOption(KK ? "cantBuildError" : "cantBreakError"),
                aK = KK ? iK : pK;
              (wK.getClientOption("canChange") || aK || "You cannot modify this block" !== iK) && rK.m.OU("showBottomMessage", {
                message: pK || iK,
                type: "Error"
              })
            }(1 === wK, XK);
          break;
        case PK.Od.MiddleBarStart:
          rK.m.OU("middleScreenBarInitiate", {
            duration: pK,
            gX: 1 === iK[0],
            horizBarRemOffset: wK
          });
          break;
        case PK.Od.MiddleBarStop:
          rK.m.OU("middleScreenBarRemove");
          break;
        case PK.Od.Hitmarker:
          rK.m.OU("localGunHitmarker", {
            DA: 1 === wK
          });
          break;
        case PK.Od.ShotsLeft:
          rK.m.OU("localPlayerNewShotsLeft", pK);
          break;
        case PK.Od.AimingOverlay:
          rK.m.OU("aimingOverlay", 3 === (3 & wK) ? "sniper" : "none");
          break;
        case PK.Od.BottomMessage:
          rK.m.OU("showBottomMessage", JSON.parse(VK()));
          break;
        case PK.Od.Crosshair:
          AK.inaccuracy = (0, Ci.e)(pK), (0, RX.e)().crosshairAccuracy(AK.inaccuracy);
          break;
        case PK.Od.ChargeStage:
          break;
        case PK.Od.EmoteWheelClose:
          rK.m.OU("requestEmoteWheelClose");
          break;
        case PK.Od.BlockMined:
          rK.m.OU("localBlockMined");
          break;
        default:
          throw new cK.c(`UiEvent of no kind: what ${KK}`)
      }
    }

    function PX(KK, wK) {
      var iK;
      wK || (wK = {});
      const pK = null !== (iK = wK.customAttributes) && void 0 !== iK ? iK : {};
      var aK, AK, XK;
      "Gun" === (null === KK || void 0 === KK ? void 0 : KK.type) && (pK.shotsLeft = null !== (aK = null !== (AK = pK.shotsLeft) && void 0 !== AK ? AK : null === (XK = pK.gunStats) || void 0 === XK ? void 0 : XK.clipSize) && void 0 !== aK ? aK : KK.clipSize);
      if (pK.enchantmentTier && (pK.enchantmentTier = pK.enchantmentTier.toString()), pK.enchantments)
        for (const UK in pK.enchantments) {
          const KK = pK.enchantments[UK];
          if ("number" !== typeof KK) {
            const wK = parseInt(KK);
            isNaN(wK) || wK < 0 ? pK.enchantments[UK] = void 0 : pK.enchantments[UK] = wK > 1e9 ? 1e9 : wK
          }
        }
      if (pK.enchantmentData)
        for (const UK in pK.enchantmentData) {
          const KK = pK.enchantmentData[UK];
          if (!KK) continue;
          if ("object" !== typeof KK) {
            pK.enchantmentData[UK] = void 0;
            continue
          }
          const wK = KK.icon,
            iK = KK.description;
          var VK, rK, QK, WK;
          if ("string" !== typeof wK) pK.enchantmentData[UK].icon = null !== (VK = null === wK || void 0 === wK || null === (rK = wK.toString) || void 0 === rK ? void 0 : rK.call(wK)) && void 0 !== VK ? VK : void 0;
          if ("string" !== typeof iK) pK.enchantmentData[UK].description = null !== (QK = null === iK || void 0 === iK || null === (WK = iK.toString) || void 0 === WK ? void 0 : WK.call(iK)) && void 0 !== QK ? QK : void 0
        }
      return wK.customAttributes = pK, wK
    }
    var uX = iK(39802),
      YX = iK(2778),
      qX = iK(42909),
      gX = iK(39822),
      IX = iK(8627);
    const LX = 10,
      HX = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      hX = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      NX = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function bX(KK, wK) {
      let iK, pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const AK = () => (iK = (0, YX.o)(iK, wK()), iK);
      return {
        current: AK,
        watch(wK) {
          const iK = () => {
              wK(AK())
            },
            XK = [KK.watch(iK)];
          return null !== pK && XK.push((0, YX.q)((KK => {
            KK.some(pK) && iK()
          }))), null !== aK && XK.push(aK(iK)), () => {
            for (const KK of XK) KK()
          }
        }
      }
    }

    function CX(KK) {
      return KK && {
        name: KK.name,
        amount: KK.amount,
        attributes: KK.attributes
      }
    }
    const DX = new WeakMap;

    function JX(KK) {
      let wK = DX.get(KK);
      return void 0 === wK && (wK = (0, gX.creativeItemIds)().map((wK => ({
        name: KK.nameOfId(wK),
        amount: KK.isStackableId(wK) ? 1 : null,
        attributes: PX("Gun" === (0, gX.itemTypeOf)(wK) ? {
          type: "Gun",
          clipSize: (0, gX.clipSizeOf)(wK)
        } : void 0)
      }))), DX.set(KK, wK)), wK
    }

    function MX(KK, wK, iK, pK) {
      const aK = wK => (KK.flush(pK), wK),
        AK = iK => {
          var pK, aK, AK, XK, VK, rK, QK;
          const WK = KK.slot(iK);
          if (!WK) return null;
          const {
            rootName: UK,
            metaStr: vK
          } = wK.getMetaInfo(WK.name);
          return {
            name: WK.name,
            amount: WK.amount,
            attributes: WK.attributes,
            instance: KK.instance(iK),
            displayName: null !== (pK = WK.attributes.customDisplayName) && void 0 !== pK ? pK : wK.getDisplayName(UK),
            requiresAmmo: "RequiresAmmo" === vK,
            clipSize: null !== (aK = null !== (AK = null === (XK = WK.attributes.customAttributes) || void 0 === XK || null === (VK = XK.gunStats) || void 0 === VK ? void 0 : VK.clipSize) && void 0 !== AK ? AK : null === (rK = wK.getGunStats(UK)) || void 0 === rK ? void 0 : rK.clipSize) && void 0 !== aK ? aK : null === (QK = WK.typeObj) || void 0 === QK ? void 0 : QK.clipSize
          }
        },
        XK = function(KK, wK) {
          let iK = null,
            pK = {
              focus: null,
              recipes: [],
              detail: null
            },
            aK = -1,
            AK = !1;
          const XK = new Set;
          return {
            read() {
              var XK, VK, rK;
              if (null === iK) return null !== pK.focus && (pK = {
                ...pK,
                focus: null
              }), pK;
              const QK = aK === KK.changes;
              if (pK.focus === iK && QK) return pK;
              const WK = QK && AK && (null === (XK = pK.focus) || void 0 === XK ? void 0 : XK.station) === iK.station ? pK.recipes : null;
              if (aK = KK.changes, 0 === KK.length) return pK = {
                focus: iK,
                recipes: [],
                detail: null
              }, pK;
              let UK = 0;
              if (null !== iK.recipe) try {
                UK = wK.getItemId(iK.recipe.name)
              } catch {}
              const vK = KK.craftingView(iK.station, UK, null !== (VK = null === (rK = iK.recipe) || void 0 === rK ? void 0 : rK.Nr) && void 0 !== VK ? VK : 0);
              return AK = null !== vK, pK = null === vK ? {
                focus: iK,
                recipes: [],
                detail: null
              } : function(KK, wK, iK, pK) {
                const aK = null === pK ? function(KK, wK) {
                    let iK = PK.hb.BYTES;
                    const pK = [];
                    for (let aK = PK.hb.recipes(KK, 0); aK > 0; aK--) {
                      const aK = PK.bb.flags(KK, iK),
                        AK = {
                          name: wK.nameOfId(PK.bb.item(KK, iK)),
                          Nr: PK.bb.recipe(KK, iK),
                          requires: [],
                          produces: PK.bb.produces(KK, iK),
                          haveIngredients: 0 !== (aK & PK.ab.HaveIngredients),
                          listed: 0 !== (aK & PK.ab.Listed)
                        };
                      iK = oX(KK, iK, ((iK, pK, aK) => {
                        AK.requires.push({
                          items: fX(KK, pK, iK, wK),
                          amt: aK
                        })
                      })), pK.push(AK)
                    }
                    return {
                      recipes: pK,
                      at: iK
                    }
                  }(KK, wK) : {
                    recipes: pK,
                    at: eX(KK)
                  },
                  {
                    recipes: AK
                  } = aK;
                let {
                  at: XK
                } = aK;
                const VK = PK.hb.flags(KK, 0);
                if (null === iK.recipe || 0 === (VK & PK.gb.Detail)) return {
                  focus: iK,
                  recipes: AK,
                  detail: null
                };
                const rK = {},
                  QK = {};
                for (let vK = PK.hb.ingredients(KK, 0); vK > 0; vK--) {
                  const iK = PK.Z.item(KK, XK),
                    pK = PK.Z.from(KK, XK),
                    aK = PK.Z.amount(KK, XK);
                  XK += PK.Z.BYTES;
                  const AK = pK === PK.E ? null : fX(KK, XK, pK, wK);
                  if (null !== AK && (XK += 2 * pK), 0 === iK) continue;
                  const VK = wK.nameOfId(iK);
                  rK[VK] = aK, null !== AK && (QK[VK] = AK)
                }
                const {
                  name: WK,
                  Nr: UK
                } = iK.recipe;
                return {
                  focus: iK,
                  recipes: AK,
                  detail: {
                    name: WK,
                    Nr: UK,
                    craftAllTimes: PK.hb.craftAllTimes(KK, 0),
                    roomForOne: 0 !== (VK & PK.gb.RoomForOne),
                    resultStackable: Boolean(wK.getItemStat(WK, "stackable")),
                    amounts: rK,
                    ingredientsCraftedFrom: QK
                  }
                }
              }(vK, wK, iK, WK), pK
            },
            setFocus(KK) {
              iK = KK;
              for (const wK of [...XK]) wK()
            },
            watchFocus: KK => (XK.add(KK), () => {
              XK.delete(KK)
            })
          }
        }(KK, wK);
      return {
        states: {
          inventory: bX(KK, (() => {
            const iK = KK.length;
            if (0 === iK) return HX;
            const pK = [];
            for (let wK = 0; wK < PK.fd; wK++) pK.push(CX(KK.slot(wK)));
            const aK = KK.slotIcon,
              AK = pK[KK.selectedSlot];
            0 !== aK && AK && (pK[KK.selectedSlot] = {
              ...AK,
              icon: wK.nameOfId(aK)
            });
            const XK = (0, MK.h)((KK => wK.getClientOption(KK)));
            let VK = [],
              rK = null;
            if (iK > PK.fd) {
              for (let wK = PK.fd; wK < iK; wK++) VK.push(CX(KK.slot(wK)));
              rK = {
                type: null,
                pos: [...KK.eA],
                numSlots: iK - PK.fd,
                ironChest: null
              }
            } else XK && (VK = JX(wK));
            return {
              player: pK,
              chestOrCreative: VK,
              chest: rK,
              creative: XK,
              selectedSlot: KK.selectedSlot,
              freeSlots: KK.freeSlots()
            }
          }), (0, YX.i)(...MK.d)),
          hotbar: bX(KK, (() => {
            if (0 === KK.length) return hX;
            const wK = [];
            for (let KK = 0; KK < LX; KK++) wK.push(AK(KK));
            return {
              items: wK,
              ammo: KK.amountOf("Ammo"),
              selectedSlot: KK.selectedSlot
            }
          }), (0, YX.f)("DisplayName", "GunStats")),
          crafting: bX(KK, XK.read, null, XK.watchFocus),
          heldItemAim: bX(KK, (() => {
            var pK;
            if (!iK()) return NX;
            const aK = null === (pK = KK.held()) || void 0 === pK ? void 0 : pK.typeObj,
              AK = "Gun" === (null === aK || void 0 === aK ? void 0 : aK.type),
              XK = void 0 !== aK && void 0 !== wK.getItemStat(aK.name, "dashImpulse");
            return {
              gun: AK,
              aimable: AK || !0 === (null === aK || void 0 === aK ? void 0 : aK.showsAimingUi),
              chargeName: "Chargeable" === (null === aK || void 0 === aK ? void 0 : aK.type) ? aK.name : null,
              dashName: XK ? aK.name : null
            }
          }), null, (KK => function(KK, wK) {
            let iK = KK();
            return (0, IX.r)((() => {
              const pK = KK();
              pK !== iK && (iK = pK, wK(pK))
            }))
          }(iK, KK)))
        },
        events: {
          hotbarSlotRequested: (0, YX.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, YX.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, YX.b)("numkeyPressed"),
          inventoryDropRequested: (0, YX.b)("DropInvenItem"),
          chestToggled: (0, YX.b)("chestToggleFromServer"),
          chestRefreshed: (0, YX.b)("chestRefreshedFromServer", dX),
          inventorySynced: (0, YX.b)("syncedInvenFromServer", dX),
          enchantingTableOpened: (0, YX.b)("enchantingTable", (KK => {
            let {
              position: iK,
              jr: pK
            } = KK;
            return {
              position: [...iK],
              blockName: wK.getMetaInfo(pK).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(wK) {
            KK.selectSlot(wK), KK.flush(pK)
          },
          removeInventoryItem(wK) {
            let {
              slot: iK,
              amount: pK,
              drop: AK
            } = wK;
            return aK(KK.remove(iK, pK, AK))
          },
          swapInventorySlots(wK) {
            let {
              a: iK,
              b: pK
            } = wK;
            return aK(KK.swap(iK, pK))
          },
          moveInventoryItem(wK) {
            let {
              from: iK,
              to: pK,
              amount: AK
            } = wK;
            return aK(KK.move(iK, pK, AK))
          },
          quickMoveInventoryItem(wK) {
            let {
              slot: iK,
              start: pK,
              end: AK,
              amount: XK
            } = wK;
            return aK(KK.quickMove(iK, pK, AK, XK))
          },
          closeChest() {
            KK.closeChest(), KK.flush(pK), rK.m.OU("chestClosedByPlayer")
          },
          focusCrafting(KK) {
            XK.setFocus(KK)
          },
          craftRecipe(wK) {
            let {
              name: iK,
              Nr: pK,
              times: AK
            } = wK;
            return aK(KK.craft(iK, pK, AK))
          },
          salvageItem(wK) {
            let {
              slot: iK,
              name: pK,
              amount: AK
            } = wK;
            return aK(KK.salvage(iK, pK, AK))
          },
          enchantItem(wK) {
            let {
              slot: iK,
              level: pK,
              tablePos: aK
            } = wK;
            KK.enchant(iK, pK, aK)
          }
        },
        queries: {
          enchantingOffer(iK) {
            let {
              slot: pK,
              blockName: aK
            } = iK;
            return function(KK, wK, iK, pK) {
              const aK = KK.slot(iK);
              if (!aK || !wK.getClientOption("canCraft") || !(0, uX.l)(pK) || (0, uX.i)(aK.attributes)) return OX;
              const AK = (0, gX.enchantmentPerksOf)(wK.getItemId(aK.name));
              if (0 === AK.length) return OX;
              const XK = [];
              for (let VK = 0; VK < qX.f; VK++) {
                const {
                  commonProb: KK,
                  uncommonProb: wK,
                  rareProb: iK,
                  epicProb: aK,
                  legendaryProb: AK,
                  level: rK
                } = (0, uX.e)(pK, VK);
                XK.push({
                  level: rK,
                  odds: [KK, wK, iK, aK, AK].map((KK => 100 * KK))
                })
              }
              return {
                perks: [...AK],
                options: XK
              }
            }(KK, wK, pK, aK)
          }
        }
      }
    }
    const OX = Object.freeze({
      perks: [],
      options: []
    });

    function dX() {
      return null
    }

    function fX(KK, wK, iK, pK) {
      const aK = [];
      for (let AK = 0; AK < iK; AK++) {
        const iK = KK.getUint16(wK + 2 * AK, !0);
        0 !== iK && aK.push(pK.nameOfId(iK))
      }
      return aK
    }

    function eX(KK) {
      let wK = PK.hb.BYTES;
      for (let iK = PK.hb.recipes(KK, 0); iK > 0; iK--) wK = oX(KK, wK);
      return wK
    }

    function oX(KK, wK, iK) {
      let pK = PK.bb.requires(KK, wK);
      for (wK += PK.bb.BYTES; pK > 0; pK--) {
        const pK = PK.fb.items(KK, wK);
        null === iK || void 0 === iK || iK(pK, wK + PK.fb.BYTES, PK.fb.amount(KK, wK)), wK += PK.fb.BYTES + 2 * pK
      }
      return wK
    }
    class FX {
      constructor(KK) {
        this.api = KK, this.positions = new Map, this.targeted = {
          bS: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          RD: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(KK) {
        let wK = this.positions.get(KK);
        return wK || (this.api.checkValid(KK) || this.api.isLocal(KK) ? (wK = [NaN, NaN, NaN], this.api.readPosition(KK, wK), this.positions.set(KK, wK), wK) : null)
      }
      Iy() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [wK, iK] of this.positions) this.api.readPosition(wK, iK) || this.api.checkValid(wK) || this.api.isLocal(wK) || this.positions.delete(wK);
        const KK = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (PK.r.playerFlags(KK, 0) & PK.rd.Breaking) && PK.r.breakingProgress(KK, 0) >= 0, this.isBreaking)
          for (let wK = 0; wK < 3; wK++) this.breaking[wK] = PK.r.breakingPos(KK, 0, wK)
      }
      refreshTarget() {
        const KK = this.api.apiView,
          wK = PK.r.targetBlockId(KK, 0);
        if (this.hasTarget = wK !== PK.Qc, this.hasTarget) {
          const iK = this.targeted;
          iK.bS = wK;
          for (let wK = 0; wK < 3; wK++) iK.position[wK] = PK.r.targetBlock(KK, 0, wK), iK.normal[wK] = PK.r.targetNormal(KK, 0, wK), iK.RD[wK] = PK.r.targetAdjacent(KK, 0, wK)
        }
      }
      despawned(KK) {
        const wK = this.positions.get(KK);
        wK && !this.api.isLocal(KK) && (wK.fill(NaN), this.positions.delete(KK))
      }
    }
    var ZX = iK(44447),
      xX = iK(44434),
      yX = iK(42574),
      zX = iK(39542);
    const SX = 1,
      mX = 2;
    class TX {
      constructor() {
        this.game = new zX.d, this.client = new zX.d, this.held = 0, this.movesFly = null
      }
      setGame(KK) {
        if (null === KK || "object" !== typeof KK) return !1;
        const {
          key: wK,
          value: iK
        } = KK;
        return "string" === typeof wK && (this.game.setBooleanType(wK, Boolean(iK)), !0)
      }
      setClient(KK, wK) {
        this.client.setBooleanType(KK, wK)
      }
      clearGame() {
        this.game = new zX.d, this.movesFly = null
      }
      setMovesFly(KK) {
        this.movesFly = KK
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? SX : 0) | (this.client._getTotalBooleanVal() ? mX : 0)
      }
      write(KK) {
        const wK = this.perms(),
          {
            movesFly: iK
          } = this;
        if (wK === this.held && null === iK) return !0;
        let pK = PK.Nb.Keep;
        return null !== iK && (pK = iK ? PK.Nb.On : PK.Nb.Off), !(!KK || !(0, PK.he)(KK, 0, pK, wK, iK ? 1 : 0)) && (this.held = wK, this.movesFly = null, !0)
      }
    }
    var GX = iK(44675);
    class EX {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = KK, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: QK.c,
          get y() {
            return wK()
          }
        }
      }
      get hasView() {
        const KK = this.api.apiView,
          wK = PK.r.viewProj;
        return 0 !== wK(KK, 0, 3) || 0 !== wK(KK, 0, 7) || 0 !== wK(KK, 0, 11) || 0 !== wK(KK, 0, 15)
      }
      get cameraPosition() {
        const KK = this.api.apiView,
          {
            eye: wK
          } = this;
        for (let iK = 0; iK < 3; iK++) wK[iK] = PK.r.eye(KK, 0, iK);
        return wK
      }
      get cameraDirection() {
        const KK = this.api.apiView,
          wK = PK.r.viewProj,
          iK = wK(KK, 0, 3),
          pK = wK(KK, 0, 7),
          aK = wK(KK, 0, 11),
          AK = Math.hypot(iK, pK, aK),
          {
            forward: XK
          } = this;
        return AK > 0 && (XK[0] = iK / AK, XK[1] = pK / AK, XK[2] = aK / AK), XK
      }
      get cameraHeading() {
        return PK.r.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return PK.r.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return PK.r.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return PK.r.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(KK) {
        return this.screenPos(KK, !0)
      }
      screenPos(KK, wK) {
        this.clip(KK, wK);
        const {
          clipX: iK,
          clipY: pK,
          clipW: aK
        } = this;
        if (aK > 0) {
          const KK = iK / aK * 50,
            wK = -pK / aK * 50;
          return Math.abs(KK) <= this.screenBandPct.x && Math.abs(wK) <= this.screenBandPct.y ? {
            x: 50 + KK,
            y: 50 + wK
          } : this.clampToBand(KK, wK)
        }
        const AK = this.cameraPosition,
          XK = Math.hypot(KK[0] - AK[0], KK[1] - AK[1], KK[2] - AK[2]),
          VK = this.api.apiView,
          rK = PK.r.viewProj,
          QK = XK > 0 ? iK / XK : 0,
          WK = XK > 0 ? -pK / XK : 0,
          UK = Math.hypot(rK(VK, 0, 1), rK(VK, 0, 5), rK(VK, 0, 9)),
          vK = QK / Math.hypot(rK(VK, 0, 0), rK(VK, 0, 4), rK(VK, 0, 8)),
          sK = WK / UK,
          jK = !(Math.abs(vK) >= .001 || Math.abs(sK) >= .001);
        return this.clampToBand(QK, jK ? -(UK || 1) : WK)
      }
      projectDirectionToScreenPos(KK) {
        if (!this.hasView) return;
        const wK = this.cameraPosition,
          iK = this.along;
        for (let pK = 0; pK < 3; pK++) iK[pK] = wK[pK] + 10 * KK[pK];
        return this.screenPos(iK, !1)
      }
      projectWorldPosToViewport(KK) {
        this.clip(KK, !0);
        const {
          clipX: wK,
          clipY: iK,
          clipW: pK
        } = this;
        return pK > 0 ? {
          x: 50 + wK / pK * 50,
          y: 50 - iK / pK * 50
        } : null
      }
      clip(KK, wK) {
        wK && (0, GX.c)();
        const iK = this.api.apiView,
          pK = KK[0] - PK.r.origin(iK, 0, 0),
          aK = KK[1] - PK.r.origin(iK, 0, 1),
          AK = KK[2] - PK.r.origin(iK, 0, 2),
          XK = PK.r.viewProj;
        this.clipX = XK(iK, 0, 0) * pK + XK(iK, 0, 4) * aK + XK(iK, 0, 8) * AK + XK(iK, 0, 12), this.clipY = XK(iK, 0, 1) * pK + XK(iK, 0, 5) * aK + XK(iK, 0, 9) * AK + XK(iK, 0, 13), this.clipW = XK(iK, 0, 3) * pK + XK(iK, 0, 7) * aK + XK(iK, 0, 11) * AK + XK(iK, 0, 15)
      }
      clampToBand(KK, wK) {
        return (0, QK.e)(KK, wK, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var kX = iK(8660);
    const lX = new TextEncoder,
      nX = new Uint8Array(PK.O * PK.L);
    class BX {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(KK) {
        this.buttons = KK, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(KK) {
        if (this.held) return;
        const wK = new Uint8Array(PK.O),
          iK = new Uint8Array(PK.O);
        let pK = 0,
          aK = 0;
        for (const {
            id: AK,
            keycode: XK
          }
          of this.buttons) {
          if (pK === PK.O) break;
          const {
            read: KK,
            written: VK
          } = lX.encodeInto(AK, nX.subarray(aK, aK + PK.L));
          if (KK < AK.length) continue;
          const rK = kX.l[XK];
          wK[pK] = "number" === typeof rK ? rK : 0, iK[pK] = VK, pK++, aK += VK
        }
        this.held = (0, PK.Vd)(KK, 0, pK, wK, iK, nX.subarray(0, aK))
      }
    }

    function KV(KK, wK, iK) {
      const pK = lX.encode(wK);
      return pK.length <= PK.L && function(KK, wK, iK, pK) {
        return (0, WA.b)(), (0, PK.qf)(KK, wK, iK, pK)
      }(KK, 0, iK ? 1 : 0, pK)
    }
    const wV = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      iV = new TextDecoder,
      pV = new TextEncoder,
      aV = new Uint8Array(0),
      AV = [0, 0, 0],
      XV = {
        off: PK.vd.Off,
        key: PK.vd.Key,
        touch: PK.vd.Touch
      };
    class VV {
      constructor(KK) {
        var wK;
        this.options = KK, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new BX, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = DK.n.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new TX, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = KK => {
          if ((0, cK.h)(KK)) throw KK;
          this.onError(KK)
        }, this.api = KK.api, this.tables = KK.tables, this.onError = null !== (wK = KK.onError) && void 0 !== wK ? wK : KK => {
          console.error("Error in client game callback", KK)
        };
        const iK = KK.batchUpdates;
        this.netBatch = iK ? function(KK, wK) {
          return {
            joins: KK => "message" === KK.type && KK.EX === vX.Qc.NewClientOptions,
            run: iK => {
              const pK = {};
              try {
                KK((() => {
                  try {
                    iK()
                  } catch (KK) {
                    pK.threw = !0, pK.error = KK
                  }
                }))
              } catch (aK) {
                wK(aK)
              }
              if (pK.threw) throw pK.error
            }
          }
        }(iK, this.onError) : void 0, this.renderFrame = new EX(this.api, KK.screenBandY), this.live = new FX(this.api), this.chunks = new ip(this.api.memory, (() => this.api.apiView)), this.items = new eA({
          api: this.api,
          tables: KK.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: KK.beforeOp
        });
        const pK = () => this.stopped() ? null : this.cmd,
          aK = () => this.sessionLive;
        this.entityInfoWatch = new WX({
          cmd: pK,
          onError: this.onError
        }), this.entityInfo = new UX({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: aK
        }), this.particles = new KX({
          cmd: pK,
          isSessionLive: aK,
          onError: this.onError
        }), this.clientApi = new NA({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: KK.tables,
          cmd: pK,
          sendCmd: () => this.sendCmd(),
          isSessionLive: aK,
          beforeWrite: () => {
            var wK;
            if (this.stopped()) return !1;
            const iK = this.generation;
            return !1 !== (null === (wK = KK.beforeWrite) || void 0 === wK ? void 0 : wK.call(KK)) && iK === this.generation
          },
          playerDbId: () => {
            const KK = this.session;
            if (null === KK) throw new Error("No game session has started, so the local player has no DB id");
            return KK.playerDbId
          },
          playSound: KK.playSound,
          preloadSounds: KK.preloadSounds,
          hasPackModel: KK.hasPackModel,
          connectionSuspended: KK.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Fi({
          api: this.api,
          reportError: wK => {
            var iK;
            this.report(wK), null === (iK = KK.reportCameraFault) || void 0 === iK || iK.call(KK, wK)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: KK.cameraScreen,
          showFacing: KK.showCameraFacing,
          watched: {
            predict: (KK, wK) => {
              this.predictFollowTarget(KK, wK)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= MX(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(KK) {
        const wK = this.sessionLive ? this.sendCmd() : null;
        return null !== wK && (iK = wK, pK = 0, aK = KK[0], AK = KK[1], XK = KK[2], (0, WA.b)(), (0, PK.Zd)(iK, pK, aK, AK, XK));
        var iK, pK, aK, AK, XK
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(KK) {
        const wK = this.liveCmd();
        return null === wK ? (this.pendingZoom = KK, !1) : (this.pendingZoom = null, (0, PK.dg)(wK, 0, KK, 1))
      }
      iJ(KK) {
        const wK = this.stopped() ? null : this.cmd;
        return null !== wK && (0, PK.Zf)(wK, 0, KK ? 1 : 0)
      }
      respawn() {
        const KK = this.sessionLive ? this.sendCmd() : null;
        return null !== KK && (wK = KK, iK = 0, (0, WA.b)(), (0, PK.Af)(wK, iK));
        var wK, iK
      }
      bindCustomButtonKeys(KK) {
        this.customButtons.set(KK)
      }
      pressCustomButton(KK, wK) {
        const iK = this.sessionLive ? this.sendCmd() : null;
        return null !== iK && KV(iK, KK, wK)
      }
      predictSpectatorSwitch(KK, wK) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(KK, wK)
      }
      padMove(KK, wK, iK, pK, aK, AK) {
        const XK = this.liveCmd();
        return null !== XK && (0, PK.Ye)(XK, 0, KK, wK, iK, pK, aK, AK)
      }
      thirdPersonFor(KK) {
        const wK = this.liveCmd();
        return null !== wK && (0, PK.ig)(wK, 0, null !== KK && void 0 !== KK ? KK : 1 / 0)
      }
      predictFollowTarget(KK, wK) {
        const iK = this.liveCmd();
        return null !== iK && (0, PK.pf)(iK, 0, KK, wK, 0)
      }
      clearFollowPrediction() {
        const KK = this.liveCmd();
        return null !== KK && (0, PK.pf)(KK, 0, 0, 0, 1)
      }
      send(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pK = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== pK && UA(pK, iK ? RK.Kd : 0, KK, (0, bi.h)(wK))
      }
      socketAttached(KK) {
        this.openSocket = KK, this.socketLeftSinceAttach = !1
      }
      socketDetached(KK) {
        this.openSocket === KK && (this.openSocket = 0)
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
      attach(KK) {
        const wK = () => KK.isStopped;
        this.stopped = wK, this.cmd = KK.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const iK = this.api.apiView;
        this.overflowGen = PK.r.eventOverflowGen(iK, 0), this.resyncOwed = 0 !== PK.r.eventOverflowMask(iK, 0), KK.setGameHost(this), KK.setEventWalker((KK => {
          this.api.walk(KK, this, wK)
        }))
      }
      watchPromptPick(KK) {
        this.promptWatch = KK, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : rV(PK.r.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? PK.lc.None : PK.r.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : PK.r.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === KK || KK >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, KK, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(KK) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(KK)
      }
      netEvent(KK) {
        "connection" === KK.type ? KK.phase === RK.K.Activated && KK.conn !== this.activeConn && KK.conn > this.closedThrough ? (this.endSession(), this.activeConn = KK.conn, this.endGameGrants(), this.dropGameCamera()) : KK.phase !== RK.K.Left && KK.phase !== RK.K.Closed || KK.conn !== this.activeConn ? KK.phase === RK.K.Resumed && 0 !== this.activeConn && KK.conn > this.closedThrough && (this.activeConn = KK.conn) : this.closeGame() : KK.conn === this.activeConn && 0 !== KK.conn && (KK.EX === xX.t ? this.gunHit(KK.payload) : KK.EX === vX.Qc.EditItemCraftingRecipes || KK.EX === xX.X ? this.items.touch() : (this.serverOptions(KK), this.gameMessage(KK)));
        const wK = this.options.onNetEvent;
        wK && this.guard((() => {
          wK(KK)
        }))
      }
      serverOptions(KK) {
        const wK = this.options.serverOptions,
          iK = wK ? this.decoded(sX, KK) : null;
        if (wK && iK) {
          this.guard((() => {
            wK.applyNewClientOptions(iK)
          }));
          const KK = iK.holdThirdPerson;
          void 0 !== KK && (this.thirdPersonWanted = KK, this.writeOwedThirdPerson())
        }
      }
      gameMessage(KK) {
        let wK = null;
        try {
          wK = function(KK) {
            if ("message" !== KK.type || KK.EX !== vX.Qc.GameCodeMessage || KK.payloadKind !== RK.Gc.Msgpack) return null;
            const wK = (0, bi.e)(KK.payload);
            if (null === wK || "object" !== typeof wK || "string" !== typeof wK.messageType) throw new Error("GameCodeMessage without a messageType");
            return wK
          }(KK)
        } catch (iK) {
          this.sessionLive && this.onError(iK)
        }
        if (wK) {
          const {
            messageType: KK,
            data: iK
          } = wK;
          if ((0, dK.h)(KK)) return void this.guard((() => {
            (0, dK.e)(KK, iK)
          }));
          "freeCamPerms" === KK && this.freeCam.setGame(iK) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (wK => {
            wK.onReceivedMessageFromServer(KK, iK)
          }))
        }
      }
      decoded(KK, wK) {
        try {
          return KK(wK)
        } catch (iK) {
          return this.onError(iK), null
        }
      }
      setClientFreeCameraGrant(KK, wK) {
        this.freeCam.setClient(KK, wK), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(KK) {
        this.freeCam.setMovesFly(KK), this.writeFreeCam()
      }
      setBlockHighlight(KK) {
        this.highlight = KK, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const KK = this.thirdPersonWanted;
        KK !== this.thirdPersonHeld && this.thirdPersonFor(KK ? void 0 : 0) && (this.thirdPersonHeld = KK)
      }
      writeOwedHighlight() {
        const KK = this.liveCmd();
        if (null === KK || !this.highlightOwed) return;
        const wK = this.highlight;
        this.highlightOwed = null === wK ? !(0, PK.Be)(KK, 0, AV, AV, 0) : !(0, PK.Be)(KK, 0, wK.pos, wK.normal, 1)
      }
      localPlayerBound(KK) {
        var wK, iK;
        if (0 === this.activeConn || this.sessionLive && KK === this.boundId) return;
        const pK = this.sessionLive;
        let aK, AK, VK, rK;
        this.endSession(), pK && this.restartGameCamera();
        try {
          var QK;
          this.session = null;
          const KK = this.options.sessionInfo(this.activeConn);
          if (this.session = KK, !KK) return;
          aK = KK.gameNameWithVariation, AK = null !== (QK = (0, XK.tb)(aK)) && void 0 !== QK ? QK : void 0, VK = (0, JK.q)(KK.lobbyName), rK = (0, JK.B)(KK.lobbyName)
        } catch (uK) {
          return void this.onError(uK)
        }
        const WK = {
          localPlayerId: String(KK)
        };
        let UK = {},
          vK = [];
        try {
          var sK, jK;
          UK = null !== (sK = null === (jK = this.options.gameFactory((0, XK.yb)(aK))) || void 0 === jK ? void 0 : jK(rK, VK, AK, WK)) && void 0 !== sK ? sK : {}
        } catch (uK) {
          this.report(uK)
        }
        try {
          var tK, RK;
          vK = function(KK, wK) {
            return Object.values({
              ...KK,
              ...wK
            }).filter((KK => null !== KK))
          }(null === (tK = (RK = this.options).defaultPlugins) || void 0 === tK ? void 0 : tK.call(RK, rK, VK, AK, WK), UK.plugins)
        } catch (uK) {
          this.report(uK)
        }
        const cK = [UK, ...vK];
        this.owners = cK, this.tickers = cK.filter((KK => void 0 !== KK.wv)), this.renderers = cK.filter((KK => void 0 !== KK.onAfterRender)), this.receivers = cK.filter((KK => void 0 !== KK.onReceivedMessageFromServer)), this.writeAltVeto(cK), this.writeHooks(cK), this.writePublicLobby(rK), this.writeLocalDbId(null !== (wK = null === (iK = this.session) || void 0 === iK ? void 0 : iK.playerDbId) && void 0 !== wK ? wK : null), this.boundId = KK, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(cK, (KK => {
          var wK;
          null === (wK = KK.onCreate) || void 0 === wK || wK.call(KK, this.clientApi)
        }));
        const PK = this.generation;
        setTimeout((() => {
          if (PK !== this.generation) return;
          (0, MK.h)((KK => this.tables.getClientOption(KK))) && JX(this.tables)
        }), 0)
      }
      chunkSlot(KK, wK, iK, pK, aK, AK) {
        const XK = this.chunks.apply(KK, wK, iK, pK, aK, AK);
        "arrived" === XK ? (0, OK.h)() : "reset" === XK && (0, OK.e)()
      }
      entityAdded(KK) {
        var wK;
        this.entityInfo.stale(KK), null === (wK = this.options.replayEntities) || void 0 === wK || wK.entityAdded(KK)
      }
      entityInfoChanged(KK) {
        var wK;
        this.entityInfo.stale(KK), null === (wK = this.options.replayEntities) || void 0 === wK || wK.entityInfoChanged(KK)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const KK = performance.now();
          this.round(this.tickers, QV), (0, IX.d)(performance.now() - KK)
        }
      }
      afterWalk(KK) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const wK = this.options.replayEntities;
        wK && this.guard((() => {
          this.entityInfoWatch.want(QX, wK.wantsWatch), wK.flush(this.entityInfoWatch.on)
        }));
        const iK = this.api.apiView,
          pK = PK.r.frameMs(iK, 0);
        yX.i.frame(pK, PK.r.heading(iK, 0), PK.r.pitch(iK, 0), yX.e[KK]);
        const aK = (0, IX.h)(KK, pK);
        if (null !== aK) {
          const KK = this.renderFrame;
          this.guard((() => {
            (0, RX.e)().turnDamageIndicators(KK.cameraHeading), (0, RX.e)().turnSoundCues(KK.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(aK)
          })), this.round(this.renderers, (wK => {
            wK.onAfterRender(aK, KK)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== aK)
        } catch (XK) {
          this.report(XK)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const AK = this.ticks;
        this.ticks = 0, (0, IX.g)(AK, KK, aK, this.report)
      }
      entityRemoved(KK) {
        this.live.despawned(KK), this.entityInfo.removed(KK)
      }
      ackEventOverflow() {
        const KK = this.api.apiView,
          wK = PK.r.eventOverflowGen(KK, 0),
          iK = wK - this.overflowGen >>> 0;
        if (0 === iK && !this.resyncOwed) return;
        this.overflowGen = wK;
        const pK = PK.r.eventOverflowMask(KK, 0),
          aK = this.cmd;
        0 === pK || null === aK || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, PK.fe)(aK, 0, pK);
        const AK = this.options.onEventOverflow;
        0 !== iK && AK && this.guard((() => {
          AK(pK, iK)
        }))
      }
      gameCall(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        if (KK === PK.bc.Director) try {
          return this.scriptedCamera.call(wK, iK, pK, aK, AK, XK)
        } catch (QK) {
          return this.report(QK), PK.lb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return KK === PK.bc.AltVeto ? PK.i.Allow : 0;
        try {
          return this.callGames(KK, wK, iK, pK, aK, AK, XK, VK)
        } catch (QK) {
          throw (0, cK.h)(QK) && (this.fault = QK), QK
        }
      }
      takeFault() {
        const KK = this.fault;
        return this.fault = void 0, KK
      }
      callGames(KK, wK, iK, pK, aK, AK, XK, VK) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: rK
        } = this.options, QK = String(this.boundId);
        switch (KK) {
          case PK.bc.AltVeto:
          case PK.bc.AltAction: {
            const VK = 0 !== XK,
              [WK, UK, vK] = VK ? [wK, iK, pK] : [void 0, void 0, void 0],
              sK = VK ? rK.nameOfId(aK) : "Air",
              jK = rV(AK);
            if (KK === PK.bc.AltAction) return this.first((KK => {
              var wK;
              return null === (wK = KK.onPlayerAltAction) || void 0 === wK ? void 0 : wK.call(KK, QK, WK, UK, vK, sK, jK)
            })), 0;
            const tK = this.first((KK => {
              var wK;
              return null === (wK = KK.onPlayerAttemptAltAction) || void 0 === wK ? void 0 : wK.call(KK, QK, WK, UK, vK, sK, jK)
            }));
            return "preventAction" === tK ? PK.i.Prevent : "preventPlacement" === tK ? PK.i.PreventPlacement : PK.i.Allow
          }
          case PK.bc.Click: {
            const KK = VK,
              WK = 0 !== (KK & PK.S.Alt),
              UK = 0 !== (KK & PK.S.HasPos),
              vK = UK ? rK.nameOfId(aK) : "Air",
              [sK, jK, tK] = UK ? [wK, iK, pK] : [null, null, null],
              RK = rV(AK),
              cK = 0 !== (KK & PK.S.Up),
              uK = rV(XK);
            if (0 === (KK & PK.S.AttackOnly) && this.first((KK => {
                var wK, iK;
                return cK ? null === (wK = KK.onPlayerClickUp) || void 0 === wK ? void 0 : wK.call(KK, QK, WK, sK, jK, tK, vK, RK) : null === (iK = KK.onPlayerClick) || void 0 === iK ? void 0 : iK.call(KK, QK, WK, sK, jK, tK, vK, RK)
              })), !cK && !WK && null !== uK) {
              const KK = this.clientApi.getPositionView(uK),
                wK = KK ? [KK[0], KK[1], KK[2]] : [0, 0, 0];
              this.first((KK => {
                var iK;
                return null === (iK = KK.onPlayerAttackEntity) || void 0 === iK ? void 0 : iK.call(KK, QK, uK, wK)
              }))
            }
            return 0
          }
          case PK.bc.ChangeBlock: {
            const KK = rK.nameOfId(aK),
              XK = rK.nameOfId(AK);
            return this.first((aK => {
              var AK;
              return null === (AK = aK.onPlayerChangeBlock) || void 0 === AK ? void 0 : AK.call(aK, QK, wK, iK, pK, KK, XK)
            })), 0
          }
          case PK.bc.DropItem: {
            const KK = rK.nameOfId(wK);
            return this.first((wK => {
              var aK;
              return null === (aK = wK.onPlayerDropItem) || void 0 === aK ? void 0 : aK.call(wK, QK, KK, iK, pK)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${KK}`)), 0
        }
      }
      changeBlockFail(KK, wK, iK, pK, aK, AK, XK) {
        const VK = aK === PK.Kc ? null : iV.decode(this.api.eventBytes(AK, Math.min(aK, XK)));
        this.failures.push({
          FK: [KK, wK, iK],
          ZK: pK,
          xK: VK
        })
      }
      changeBlockFailEnd() {
        const KK = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (wK => {
          var iK;
          null === (iK = wK.onChangeBlockFail) || void 0 === iK || iK.call(wK, KK)
        })), this.OU("blockChangeRefused", null), this.OU("EditBoard", {
          pos: null
        }), this.OU("EditCodeBlock", {
          pos: null,
          canChangePos: null
        }), this.guard((() => {
          ! function(KK, wK) {
            const {
              blockScreen: iK
            } = wK;
            if (null === iK) return;
            const [pK, AK, XK] = iK.pos;
            if (!KK.some((KK => {
                let {
                  FK: wK
                } = KK;
                return wK[0] === pK && wK[1] === AK && wK[2] === XK
              }))) return;
            wK.blockScreen = null;
            const VK = aK.h.topDialog();
            (null === VK || void 0 === VK ? void 0 : VK.menu) === iK.menu && VK.opt === iK.opt && aK.h.closeDialog()
          }(KK, this.items)
        }))
      }
      inventoryEvent(KK, wK, iK, pK, aK, AK) {
        KK === PK.rc.ChestOpened ? this.items.chestOpened(iK, pK, aK) : KK !== PK.rc.Synced && KK !== PK.rc.ChestClosed && KK !== PK.rc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(KK, wK, iK, pK) {
            switch (KK) {
              case PK.rc.Synced:
                rK.m.OU("syncedInvenFromServer");
                break;
              case PK.rc.ChestOpened:
              case PK.rc.ChestClosed:
                rK.m.OU("chestToggleFromServer", KK === PK.rc.ChestOpened, !0);
                break;
              case PK.rc.ChestRefreshed:
                rK.m.OU("chestRefreshedFromServer");
                break;
              case PK.rc.EnchantingTable:
                rK.m.OU("enchantingTable", {
                  jr: pK,
                  position: iK
                });
                break;
              case PK.rc.HotbarRequest:
                rK.m.OU("setSelectedInventorySlotI", wK, !0);
                break;
              case PK.rc.Scrolled:
                rK.m.OU("ScrollInventorySlot", wK);
                break;
              case PK.rc.NumberKey:
                rK.m.OU("numkeyPressed", wK + 1);
                break;
              case PK.rc.DropRequested:
                rK.m.OU("DropInvenItem", 0 !== wK);
                break;
              default:
                throw new cK.c(`InventoryEvent of no kind: what ${KK}`)
            }
          }(KK, wK, [iK, pK, aK], AK)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(KK, wK, iK, pK) {
        this.OU("shotPlayer", {
          playerId: String(KK),
          damage: wK,
          wasCrit: 0 !== pK,
          distance: iK
        })
      }
      localHurt(KK, wK, iK) {
        if (0 === (iK & RK._b.Watched)) this.OU("closeShopOnDamaged", null);
        else if (!(0, eK.e)()) return;
        this.guard((() => {
          rK.m.OU("damagedByOtherPlayer", {
            nA: null,
            direction: Number.isNaN(wK) ? null : wK,
            tX: KK
          })
        }))
      }
      attackHit(KK, wK, iK, pK, aK) {
        this.guard((() => {
          rK.m.OU("yourAttackHit", {
            DA: pK,
            screenPos: this.renderFrame.projectDirectionToScreenPos([KK, wK, iK]),
            hitSelf: aK
          })
        }))
      }
      physicsType(KK) {
        this.localPhysicsType = KK, this.OU("PlayerPhysicsTypeUpdate", KK)
      }
      vehicleEffect(KK, wK, iK, pK, aK) {
        this.guard((() => {
          KK === RK.Xd.UPDATE ? (0, oK.g)(wK, {
            icon: iK,
            level: pK,
            displayName: null,
            durationMs: aK
          }) : fK.c.remove(wK)
        }))
      }
      zoomChanged(KK) {
        this.zoom = KK, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.OU("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.OU("showBottomMessage", wV)
      }
      showZoom() {
        const KK = this.scriptedCamera.holdsView();
        !this.zoomUnshown || KK && this.zoomHeld || (this.zoomUnshown = !1, this.OU("cameraZoomSet", this.zoom)), this.zoomHeld = KK
      }
      gunHit(KK) {
        this.guard((() => {
          const {
            nA: wK,
            BA: iK
          } = (0, ZX.c)(xX.t, KK);
          rK.m.OU("damagedByOtherPlayer", {
            nA: wK,
            direction: iK
          })
        }))
      }
      uiEvent(KK, wK, iK, pK, aK, AK, XK, VK) {
        this.guard((() => {
          cX(KK, wK, [iK, pK, aK], AK, this.items, this.options.tables, (() => iV.decode(this.api.eventBytes(XK, VK))))
        }))
      }
      writeAltVeto(KK) {
        const wK = this.cmd;
        if (!wK) return;
        let iK;
        try {
          iK = function(KK, wK) {
            const iK = new Set;
            let pK = !1;
            for (const aK of KK)
              if (aK.onPlayerAttemptAltAction) {
                if (pK = !0, !aK.altVetoBlocks) return {
                  mode: PK.Qd.All,
                  roots: []
                };
                for (const KK of aK.altVetoBlocks) iK.add(wK.getMetaInfo(KK).rootId)
              } return pK ? iK.size > PK.Ac ? {
              mode: PK.Qd.All,
              roots: []
            } : {
              mode: PK.Qd.Filter,
              roots: [...iK]
            } : {
              mode: PK.Qd.Off,
              roots: []
            }
          }(KK, this.options.tables)
        } catch (aK) {
          this.onError(aK), iK = {
            mode: PK.Qd.All,
            roots: []
          }
        }
        if (iK.mode === PK.Qd.Off && !this.vetoSet) return;
        const pK = new Uint8Array(new Uint32Array(iK.roots).buffer);
        (0, PK.Hf)(wK, 0, iK.mode, iK.roots.length, pK) ? this.vetoSet = iK.mode !== PK.Qd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(KK) {
        const wK = this.cmd;
        if (!wK) return;
        const iK = function(KK) {
          let wK = 0;
          for (const iK of KK) iK.onPlayerAltAction && (wK |= 1 << PK.bc.AltAction), (iK.onPlayerClick || iK.onPlayerClickUp || iK.onPlayerAttackEntity) && (wK |= 1 << PK.bc.Click), iK.onPlayerChangeBlock && (wK |= 1 << PK.bc.ChangeBlock), iK.onPlayerDropItem && (wK |= 1 << PK.bc.DropItem);
          return wK
        }(KK);
        (0 !== iK || this.hooksSet) && ((0, PK.Qf)(wK, 0, iK) ? this.hooksSet = 0 !== iK : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const KK = this.cmd;
        KK && !this.stopped() && this.customButtons.write(KK)
      }
      writePromptWatch() {
        const KK = this.cmd,
          wK = this.promptWatch;
        wK !== this.promptWatchSent && KK && !this.stopped() && (0, PK.mg)(KK, 0, XV[wK]) && (this.promptWatchSent = wK)
      }
      writePublicLobby(KK) {
        const wK = this.cmd;
        wK && KK !== this.writtenPublicLobby && ((0, PK.$f)(wK, 0, KK ? 1 : 0) ? this.writtenPublicLobby = KK : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(KK) {
        const wK = this.cmd;
        wK && ((0, PK.Vf)(wK, 0, null === KK ? 0 : 1, null === KK ? aV : pV.encode(KK)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(KK) {
        const wK = this.generation;
        for (const pK of this.owners) {
          if (wK !== this.generation) break;
          try {
            const wK = KK(pK);
            if (void 0 !== wK) return wK
          } catch (iK) {
            this.report(iK)
          }
        }
      }
      OU(KK, wK) {
        this.guard((() => {
          rK.m.OU(KK, wK)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (KK) {
          this.report(KK)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (KK) {
          this.report(KK)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = DK.n.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const KK = this.owners;
        let wK;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (pK) {
          wK = pK
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (pK) {
          wK ??= pK
        }
        this.round(KK, WV, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (pK) {
          wK ??= pK
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (pK) {
          wK ??= pK
        }
        const iK = this.options.onSessionEnd;
        if (iK) try {
          iK()
        } catch (pK) {
          this.onError(pK)
        }
        void 0 !== wK && this.report(wK)
      }
      round(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pK = this.generation;
        for (const AK of KK) {
          if (pK !== this.generation) break;
          try {
            wK(AK)
          } catch (aK) {
            iK ? this.onError(aK) : this.report(aK)
          }
        }
      }
      guard(KK) {
        try {
          KK()
        } catch (wK) {
          this.report(wK)
        }
      }
    }

    function rV(KK) {
      return KK === PK.Mc ? null : String(KK)
    }

    function QV(KK) {
      KK.wv(RK.Ud)
    }

    function WV(KK) {
      var wK;
      null === (wK = KK.onClose) || void 0 === wK || wK.call(KK)
    }

    function UV(KK, wK) {
      KK.watch((() => {
        const iK = function(KK) {
          const wK = [],
            iK = Math.min(LX, KK.length);
          for (let aK = 0; aK < iK; aK++) {
            var pK;
            const iK = null === (pK = KK.slot(aK)) || void 0 === pK ? void 0 : pK.typeObj,
              AK = iK ? (0, gX.gunTypeOf)(iK.id) : void 0;
            void 0 !== AK && wK.push(ua[AK])
          }
          return wK
        }(KK);
        iK.length > 0 && (wK.preload(iK.flatMap((KK => za(KK)))), wK.preload(za(Ya)))
      }))
    }
    const vV = "lavaEnter",
      sV = "lavaExit",
      jV = "lavaPop",
      tV = [vV, sV, jV];
    const RV = [...tV, ...Oa];
    var cV = iK(14400),
      PV = iK(39517),
      uV = iK(14391),
      YV = iK(14385);

    function qV(KK) {
      const wK = (0, PV.countDecodesAs)(new Va.Howl({
          src: [...(0, uV.w)(KK).src],
          pool: 15,
          preload: !1
        }), "sound"),
        iK = wK.load.bind(wK);
      return wK.load = () => (wK._preload = !0, (0, YV.f)(KK), iK()), wK
    }

    function gV(KK, wK, iK) {
      const pK = KK.listener;
      if (pK.positionX) IV(pK.positionX, wK, iK, 0), IV(pK.positionY, wK, iK, 1), IV(pK.positionZ, wK, iK, 2), IV(pK.forwardX, wK, iK, 3), IV(pK.forwardY, wK, iK, 4), IV(pK.forwardZ, wK, iK, 5), IV(pK.upX, wK, iK, 6), IV(pK.upY, wK, iK, 7), IV(pK.upZ, wK, iK, 8);
      else {
        let KK = !1;
        for (let pK = 0; pK < 9; pK++) KK ||= wK[pK] !== iK[pK];
        KK && (pK.setPosition(wK[0], wK[1], wK[2]), pK.setOrientation(wK[3], wK[4], wK[5], wK[6], wK[7], wK[8]), iK.set(wK))
      }
    }

    function IV(KK, wK, iK, pK) {
      wK[pK] !== iK[pK] && (KK.value = wK[pK], iK[pK] = wK[pK])
    }
    class LV {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(KK) {
        this.pose.set(KK);
        const wK = Va.Howler.ctx;
        return !!wK && (wK !== this.watchedCtx && (this.watchedCtx = wK, this.written.fill(Number.NaN), wK.addEventListener("statechange", (() => {
          "running" === wK.state && gV(wK, this.pose, this.written)
        }))), "running" === wK.state && gV(wK, KK, this.written), !0)
      }
      muffle(KK) {
        (0, ja.h)(KK)
      }
      muffleSound(KK, wK, iK) {
        ! function(KK, wK, iK) {
          var pK;
          const aK = KK,
            AK = aK._webAudio ? null === (pK = aK._soundById(wK)) || void 0 === pK ? void 0 : pK._node : void 0,
            {
              ctx: XK,
              masterGain: VK
            } = Va.howlerOutput;
          if (!AK || !XK || !VK) return;
          const rK = Ua.get(AK);
          if ((null === rK || void 0 === rK ? void 0 : rK.id) === wK && rK.muffle === iK) return;
          if (rK && va(AK, rK), null === iK) return;
          const QK = sa(XK, VK, iK);
          AK.disconnect(VK), AK.connect(QK);
          const WK = () => {
            const KK = Ua.get(AK);
            (null === KK || void 0 === KK ? void 0 : KK.id) === wK && va(AK, KK)
          };
          Ua.set(AK, {
            howl: aK,
            id: wK,
            muffle: iK,
            restore: WK,
            input: QK,
            masterGain: VK
          }), aK.once("stop", WK, wK), aK.loop(wK) || aK.once("end", WK, wK)
        }(KK, wK, iK)
      }
    }
    var HV = iK(4768);
    class hV {
      constructor(KK) {
        this.screen = KK, this.hidesHud = !1
      }
      show(KK, wK) {
        this.screen.setFade(KK.colour, KK.alpha), this.screen.setLetterbox(!0 === wK.letterbox, KK.alpha < 1), this.setHudHidden(!0 === wK.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(KK) {
        this.hidesHud !== KK && (this.hidesHud = KK, Ep.e.set({
          isUiHiddenByCamera: KK
        }))
      }
    }
    let NV = null,
      bV = null;

    function CV() {
      return null === NV && (NV = document.createElement("div"), NV.className = "WasmCameraLayer", NV.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(NV)), NV
    }

    function DV() {
      return bV ??= new hV(new HV.e(CV)), bV
    }

    function JV() {
      var KK;
      null === (KK = bV) || void 0 === KK || KK.clear(), MV(null)
    }

    function MV(KK) {
      Ep.e.get("scriptedCameraFacing") !== KK && Ep.e.set({
        scriptedCameraFacing: KK
      })
    }
    var OV = iK(10730),
      dV = iK(10646),
      fV = iK(44482),
      eV = iK(44862),
      oV = iK(6918);
    const FV = Object.entries(PK._b).reduce(((KK, wK) => {
      let [iK, pK] = wK;
      return KK[pK] = iK, KK
    }), []);

    function ZV(KK, wK) {
      var iK;
      return 0 !== ((null !== (iK = KK.itemFlags[wK]) && void 0 !== iK ? iK : 0) & PK.tc.Stackable)
    }
    const xV = /^(0|[1-9][0-9]*)$/,
      yV = {
        displayName: (KK, wK) => (0, gX.displayNameOf)(wK),
        description: (KK, wK) => (0, gX.descriptionOf)(wK),
        type: (KK, wK) => (0, gX.itemTypeOf)(wK),
        clipSize: (KK, wK) => (0, gX.clipSizeOf)(wK),
        armourReduction: (KK, wK) => (0, gX.armourReductionOf)(wK),
        dashImpulse: (KK, wK) => (0, gX.dashImpulseOf)(wK),
        scopeType: (KK, wK) => (0, gX.scopeTypeOf)(wK),
        stackable: ZV,
        harvestType: (KK, wK) => FV[KK.blockHarvestTypes[wK]],
        harvestLevel: (KK, wK) => {
          const iK = KK.blockHarvestLevels[wK];
          return iK === PK.xc ? void 0 : iK
        },
        harvests: (KK, wK) => {
          var iK;
          const pK = null !== (iK = KK.itemHarvests[wK]) && void 0 !== iK ? iK : 0;
          return 0 !== pK ? FV[pK] : void 0 === (0, gX.harvestsNullLevelOf)(wK) ? void 0 : null
        },
        level: (KK, wK) => {
          var iK, pK;
          const aK = null !== (iK = KK.itemLevels[wK]) && void 0 !== iK ? iK : PK.xc;
          return aK !== PK.xc ? aK : null !== (pK = (0, gX.harvestsNullLevelOf)(wK)) && void 0 !== pK ? pK : void 0
        }
      };

    function zV(KK, wK, iK) {
      return mV(new Uint8Array(Math.floor(KK.length / wK)), KK, wK, iK)
    }

    function SV(KK, wK, iK) {
      return mV(new Uint16Array(Math.floor(KK.length / wK)), KK, wK, iK)
    }

    function mV(KK, wK, iK, pK) {
      const aK = new DataView(wK.buffer, wK.byteOffset, wK.byteLength);
      for (let AK = 0; AK < KK.length; AK++) KK[AK] = pK(aK, AK * iK);
      return KK
    }
    class TV {
      constructor(KK, wK) {
        this.options = wK, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = KK => {
          const wK = this.idOf(KK);
          if (void 0 === wK) throw new Error(`No item is named ${KK}, an item's root`);
          return wK
        };
        const iK = wK => {
            const iK = wK();
            return new Uint8Array(KK.memory().buffer, KK.scratch(), iK).slice()
          },
          pK = (new TextDecoder).decode(iK((() => KK.queries.itemNames()))).split("\n"),
          aK = iK((() => KK.queries.blockProps())),
          AK = iK((() => KK.queries.itemProps()));
        this.props = {
          blockFlags: zV(aK, PK.y.BYTES, PK.y.flags),
          blockHarvestTypes: zV(aK, PK.y.BYTES, PK.y.harvestType),
          blockHarvestLevels: zV(aK, PK.y.BYTES, PK.y.harvestLevel),
          blockAttachedTops: SV(aK, PK.y.BYTES, PK.y.attachedTop),
          itemFlags: zV(AK, PK.wc.BYTES, PK.wc.flags),
          itemHarvests: zV(AK, PK.wc.BYTES, PK.wc.harvests),
          itemLevels: zV(AK, PK.wc.BYTES, PK.wc.level)
        }, (0, oV.m)(Object.freeze(pK)), (0, eV.e)()
      }
      idOf(KK) {
        if ("number" === typeof KK) return void 0 === (0, oV.f)(KK) ? void 0 : KK;
        const wK = (0, oV.b)(KK);
        return void 0 === wK && xV.test(KK) ? void 0 === (0, oV.f)(+KK) ? void 0 : +KK : wK
      }
      getMetaInfo(KK) {
        if (!KK || KK === OV.b) return OV.f;
        const wK = this.idOf(KK);
        if (void 0 === wK) throw new Error(`Item ${KK} not found in registry`);
        return this.metaOf(wK)
      }
      blockRootId(KK) {
        return 0 !== KK && void 0 !== (0, oV.f)(KK) ? this.metaOf(KK).rootId : KK
      }
      metaOf(KK) {
        return this.metas[KK] ??= (0, dV.i)((0, oV.f)(KK), KK, this.rootIdOf, (0, gX.rootMetaDescOf)(KK))
      }
      getItemId(KK) {
        if (!KK || KK === OV.b) return 0;
        const wK = this.idOf(KK);
        if (void 0 === wK) throw new Error(`Invalid block name. You sent ${KK}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return wK
      }
      getItemName(KK) {
        if (!KK || KK === OV.b) return OV.b;
        const wK = this.idOf(KK);
        if (void 0 === wK) throw new Error(`Item ${KK} not found in registry`);
        return (0, oV.f)(wK)
      }
      blockNameToBlockId(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (KK === OV.b) return 0;
        let iK = this.idOf(KK);
        if (void 0 === iK || !this.isBlockId(iK)) {
          const wK = KK.indexOf("|"),
            pK = wK > 0 ? (0, oV.b)(KK.slice(0, wK)) : void 0;
          iK = void 0 !== pK && this.isBlockId(pK) && (0, gX.rootMetaDescOf)(pK) === KK ? pK : void 0
        }
        if (void 0 !== iK) return iK;
        if (!wK) throw new Error(`Invalid block name. You sent ${KK}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(KK) {
        return KK > 0 && KK < this.props.blockFlags.length
      }
      nameOfId(KK) {
        return 0 !== KK && (0, oV.f)(KK) || OV.b
      }
      itemType(KK) {
        const wK = KK ? this.idOf(KK) : void 0;
        if (!wK) return null;
        let iK = this.types.get(wK);
        return void 0 === iK && (iK = Object.freeze({
          id: wK,
          name: (0, oV.f)(wK),
          meta: this.getMetaInfo(wK),
          stackable: ZV(this.props, wK),
          type: (0, gX.itemTypeNameOf)(wK),
          clipSize: (0, gX.clipSizeOf)(wK),
          scopeType: (0, gX.scopeTypeOf)(wK),
          showsAimingUi: (0, gX.showsAimingUi)(wK)
        }), this.types.set(wK, iK)), iK
      }
      getItemStat(KK, wK) {
        if (fV.c.has(wK)) {
          const iK = "minChargeStateToUse" === wK ? this.getMetaInfo(KK).rootName : this.getItemName(KK),
            pK = this.options.get((0, fV.e)(iK, wK));
          if (null !== pK && void 0 !== pK) return pK
        }
        return this.defaultStat(KK, wK, this.statOf(wK))
      }
      getDisplayName(KK) {
        return this.getItemStat(KK, "displayName")
      }
      getDefaultItemStat(KK, wK) {
        return this.defaultStat(KK, wK, this.statOf(wK))
      }
      statOf(KK) {
        const wK = yV[KK];
        return void 0 === wK && function(KK, wK) {
          throw new Error(`ClientApi.${KK} is not available yet in the wasm client (${wK})`)
        }(`getItemStat("${KK}")`, `a table of the stat: the wasm client answers ${Object.keys(yV).join(", ")}`), wK
      }
      defaultStat(KK, wK, iK) {
        const pK = this.idOf(KK),
          aK = void 0 === pK ? void 0 : iK(this.props, pK);
        return null !== aK && void 0 !== aK || "displayName" !== wK ? aK : this.getItemName(KK)
      }
      getClientOption(KK) {
        return this.options.get(KK)
      }
      getGunStats(KK) {
        return this.getClientOption(`${KK}GunStats`)
      }
      watchClientOption(KK, wK) {
        return this.options.subscribe(KK, wK)
      }
      isSolidBlockId(KK) {
        var wK;
        return 0 !== ((null !== (wK = this.props.blockFlags[KK]) && void 0 !== wK ? wK : 0) & PK.x.Solid)
      }
      isStackableId(KK) {
        return ZV(this.props, KK)
      }
      isFluidBlockId(KK) {
        var wK;
        return 0 !== ((null !== (wK = this.props.blockFlags[KK]) && void 0 !== wK ? wK : 0) & PK.x.Fluid)
      }
      canPlaceOverBlockId(KK) {
        var wK;
        return 0 !== ((null !== (wK = this.props.blockFlags[KK]) && void 0 !== wK ? wK : 0) & PK.x.PlaceOver)
      }
      attachedTopOf(KK) {
        var wK;
        return null !== (wK = this.props.blockAttachedTops[KK]) && void 0 !== wK ? wK : 0
      }
      isDroplessBlockId(KK) {
        return (0, gX.dropsNothing)(KK)
      }
    }

    function GV(KK, wK) {
      const iK = new Map;
      return (pK, aK) => {
        const AK = wK.idOf(pK),
          XK = void 0 === AK ? null : (pK => {
            let aK = iK.get(pK);
            if (void 0 === aK) {
              const AK = KK.queries.salvageRecipe(pK),
                XK = new DataView(KK.memory().buffer, KK.scratch(), AK),
                VK = [];
              for (let KK = 0; KK + PK.Gd.BYTES <= AK; KK += PK.Gd.BYTES) VK.push(Object.freeze({
                item: wK.nameOfId(PK.Gd.item(XK, KK)),
                amt: PK.Gd.amount(XK, KK)
              }));
              aK = 0 === VK.length ? null : Object.freeze(VK), iK.set(pK, aK)
            }
            return aK
          })(AK);
        if (null === XK || void 0 === aK) return XK;
        const VK = aK <= 0 ? 1 : aK;
        return XK.map((KK => {
          let {
            item: wK,
            amt: iK
          } = KK;
          return {
            item: wK,
            amt: iK * VK
          }
        }))
      }
    }
    var EV = iK(42334),
      kV = iK(1616),
      lV = iK(39760),
      nV = iK(11011),
      BV = iK(11001),
      Kr = iK(42693),
      wr = iK(1190),
      ir = iK(6623),
      pr = iK(43284),
      ar = iK(54835);
    const Ar = -1,
      Xr = new Uint8Array(0),
      Vr = new TextEncoder;

    function rr(KK) {
      if (null === KK) return null;
      const wK = Vr.encode(KK);
      return wK.byteLength < RK.bd ? wK : wK.subarray(0, RK.bd - 1)
    }
    class Qr {
      constructor(KK) {
        this.deps = KK, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Ar, this.keyframesSettled = !1, this.reloadFrom = Ar
      }
      reloadKeyframes() {
        var KK, wK;
        this.keyframesVersion = Ar, this.reloadFrom = null !== (KK = null === (wK = this.view()) || void 0 === wK ? void 0 : wK.version) && void 0 !== KK ? KK : Ar
      }
      setPlayback(KK) {
        const wK = 1 === this.deps.core.vKK(KK);
        return wK && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Ar, this.reloadFrom = Ar), wK
      }
      async open(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const pK = await this.deps.replay.open(KK, wK, iK);
        return "opening" === pK && (this.reloadKeyframes(), this.deps.recorder.prefetch()), pK
      }
      follow(KK) {
        this.deps.replay.follow(KK)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(KK)), wK)
      }
      setSpeed(KK) {
        this.deps.replay.setSpeed(KK)
      }
      setCameraMode(KK) {
        this.deps.replay.setCameraMode(ar.b.indexOf(KK))
      }
      view() {
        var KK;
        const wK = PK.r.replayViewPtr(this.deps.apiView(), 0);
        if (0 === wK) return this.lastView = null, null;
        const iK = new DataView(this.deps.buffer(), wK, PK.yd.BYTES),
          pK = PK.yd.version(iK, 0),
          aK = this.lastView;
        if (null !== aK && aK.version === pK) return aK;
        const AK = PK.yd.markIn(iK, 0),
          XK = {
            version: pK,
            state: PK.yd.state(iK, 0),
            cameraMode: null !== (KK = ar.b[PK.yd.cameraMode(iK, 0)]) && void 0 !== KK ? KK : "recording",
            wv: PK.yd.wv(iK, 0),
            totalTicks: PK.yd.totalTicks(iK, 0),
            speed: PK.yd.speed(iK, 0),
            mark: AK === PK.xd ? null : {
              inTick: AK,
              outTick: PK.yd.markOut(iK, 0)
            },
            editVersion: PK.yd.editVersion(iK, 0)
          };
        return this.lastView = XK, XK
      }
      keyframes() {
        const KK = this.view();
        if (null === KK) return [];
        KK.version !== this.reloadFrom && (this.reloadFrom = Ar);
        const wK = this.reloadFrom === Ar && KK.state !== RK.Fd.Cropping && KK.state !== RK.Fd.None,
          iK = wK ? KK.editVersion : KK.version;
        if (iK === this.keyframesVersion && wK === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: pK
        } = this.deps, aK = pK.W8(), AK = pK.Wj(), XK = [];
        if (0 !== AK && aK > 0) {
          const KK = new DataView(this.deps.buffer(), AK, aK * RK.Oc);
          for (let wK = 0; wK < aK; wK++) {
            const iK = wK * RK.Oc,
              pK = wK => KK.getFloat64(iK + wK, !0);
            XK.push({
              wv: KK.getUint32(iK + RK.Zc, !0),
              position: [pK(RK.Vc), pK(RK.Vc + 8), pK(RK.Vc + 16)],
              direction: [pK(RK.Pc), pK(RK.Pc + 8), pK(RK.Pc + 16)],
              easing: [pK(RK.Rc), pK(RK.Rc + 8), pK(RK.Rc + 16), pK(RK.Rc + 24)]
            })
          }
        }
        return this.keyframesVersion = iK, this.keyframesSettled = wK, this.lastKeyframes = XK, XK
      }
      addKeyframe() {
        const KK = this.deps.apiView(),
          wK = [PK.r.eye(KK, 0, 0), PK.r.eye(KK, 0, 1), PK.r.eye(KK, 0, 2)];
        return this.deps.replay.addKeyframe(wK, function(KK, wK) {
          const iK = Math.cos(wK);
          return [iK * Math.sin(KK), -Math.sin(wK), iK * Math.cos(KK)]
        }(PK.r.heading(KK, 0), PK.r.pitch(KK, 0)))
      }
      setKeyframe(KK) {
        return this.deps.replay.setKeyframe(KK.wv, Float64Array.from([...KK.position, ...KK.direction, ...KK.easing]))
      }
      moveKeyframe(KK, wK) {
        return this.deps.replay.moveKeyframe(KK, wK)
      }
      deleteKeyframes(KK, wK) {
        return this.deps.replay.deleteKeyframes(KK, wK)
      }
      setMark(KK) {
        var wK, iK;
        return this.deps.replay.setMark(null !== (wK = null === KK || void 0 === KK ? void 0 : KK.inTick) && void 0 !== wK ? wK : -1, null !== (iK = null === KK || void 0 === KK ? void 0 : KK.outTick) && void 0 !== iK ? iK : -1)
      }
      crop(KK, wK) {
        const iK = this.deps.replay.crop(KK, wK);
        return iK && this.reloadKeyframes(), iK
      }
      save(KK) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(KK)
      }
      recorderControl(KK) {
        this.deps.recorder.control(KK)
      }
      recorderPrefs(KK, wK) {
        this.deps.recorder.prefs(KK, wK)
      }
      recorderOption(KK, wK) {
        const iK = this.deps.cmd();
        return null !== iK && (0, PK.vf)(iK, 0, KK, null === wK ? Xr : Vr.encode(wK))
      }
      recordFlyingText(KK, wK, iK, pK) {
        const aK = this.deps.cmd(),
          AK = Math.max(0, Math.min(4294967295, Math.round(pK)));
        return null !== aK && (0, PK.sf)(aK, 0, wK, iK, AK, Vr.encode(KK))
      }
      recordPlayerKilled(KK, wK, iK, pK) {
        const aK = this.deps.cmd();
        return null !== aK && (0, PK.wf)(aK, 0, KK, wK, Math.max(0, iK), Vr.encode(pK))
      }
      recordKillfeed(KK, wK, iK) {
        var pK, aK;
        const AK = this.deps.cmd(),
          XK = function(KK) {
            const wK = KK.reduce(((KK, wK) => {
                var iK;
                return KK + vX.Yb + (null !== (iK = null === wK || void 0 === wK ? void 0 : wK.byteLength) && void 0 !== iK ? iK : 0)
              }), 0),
              iK = new Uint8Array(wK),
              pK = new DataView(iK.buffer);
            let aK = 0;
            for (const XK of KK) {
              var AK;
              pK.setUint16(aK, null !== (AK = null === XK || void 0 === XK ? void 0 : XK.byteLength) && void 0 !== AK ? AK : RK.bd, !0), aK += vX.Yb, null !== XK && (iK.set(XK, aK), aK += XK.byteLength)
            }
            return iK
          }([rr(KK.name), rr(KK.colour), rr(wK.name), rr(wK.colour), rr(iK)]);
        return null !== AK && (0, PK.tf)(AK, 0, null !== (pK = KK.id) && void 0 !== pK ? pK : PK.Nc, null !== (aK = wK.id) && void 0 !== aK ? aK : PK.Nc, XK)
      }
      recorderSession(KK, wK) {
        this.deps.recorder.session({
          session: wK,
          lobbyType: KK.lobbyType,
          game: KK.gameNameWithVariation,
          lobby: KK.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.I3()
      }
      filePartDone(KK, wK) {
        this.deps.recorder.filePartDone(KK, wK)
      }
      fileDone(KK) {
        this.deps.recorder.fileDone(KK)
      }
    }
    const Wr = -2147483648;
    class Ur {
      constructor(KK) {
        var wK;
        this.deps = KK, this.state = qX.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (wK = KK.now) && void 0 !== wK ? wK : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var KK, wK, iK;
        return null === (KK = null === (wK = (iK = this.deps).live) || void 0 === wK ? void 0 : wK.call(iK)) || void 0 === KK || KK
      }
      activated(KK) {
        var wK, iK;
        this.live && (this.viewerShown(!0 === (null === (wK = (iK = this.deps).viewerOpen) || void 0 === wK ? void 0 : wK.call(iK))), this.deps.client.recorderSession(KK, (0, ar.d)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var KK, wK;
        this.live && (this.state.recording || !0 !== (null === (KK = (wK = this.deps).viewerOpen) || void 0 === KK ? void 0 : KK.call(wK))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(RK.od.ToggleRecording)) : this.deps.notify(BV.d.appCantSave) : this.deps.notify(BV.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(RK.od.SaveClip) : this.deps.notify(BV.d.appCantSave) : this.deps.notify(BV.d.clippingNotOn)
      }
      viewerShown(KK) {
        this.live && this.deps.client.recorderControl(KK ? RK.od.ViewerOpened : RK.od.ViewerClosed)
      }
      setPrefs(KK, wK) {
        if (this.live) {
          const iK = KK && this.deps.canDownload();
          iK && this.releaseOptions(), this.deps.client.recorderPrefs(iK, wK)
        }
      }
      setAllOptions(KK) {
        var wK;
        this.live && (null === (wK = this.heldOptions) || void 0 === wK || wK.clear(), KK.forEach(((KK, wK) => {
          this.sendOption(wK, KK)
        })))
      }
      setOption(KK, wK) {
        this.live && (this.heldOptions ? this.heldOptions.set(KK, wK) : this.sendOption(KK, wK))
      }
      releaseOptions() {
        const KK = this.heldOptions;
        if (KK) {
          this.heldOptions = null;
          for (const [wK, iK] of KK) this.sendOption(wK, iK)
        }
      }
      sendOption(KK, wK) {
        var iK;
        this.deps.client.recorderOption(KK, void 0 === wK || null === wK ? null : null !== (iK = JSON.stringify(wK)) && void 0 !== iK ? iK : null)
      }
      recordFlyingText(KK, wK, iK, pK) {
        this.live && this.deps.client.recordFlyingText(KK, wK, iK, pK)
      }
      recordPlayerKilled(KK, wK, iK, pK) {
        this.live && this.deps.client.recordPlayerKilled(KK, wK, iK, pK)
      }
      recordKillfeed(KK, wK, iK) {
        this.live && this.deps.client.recordKillfeed(KK, wK, iK)
      }
      wv() {
        let KK = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, KK = {
            ...KK,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const wK = Math.floor((this.now() - this.recordingSince) / 1e3);
          wK !== KK.seconds && (KK = {
            ...KK,
            seconds: wK
          })
        }
        this.set(KK)
      }
      onEvent(KK) {
        var wK, iK;
        const {
          notify: pK
        } = this.deps, aK = BV.d;
        switch (KK.what) {
          case RK.md.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), pK(aK.recordingStarted);
            break;
          case RK.md.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && pK(aK.recordingStopped), this.saveState(RK.yd.Recording, "saving");
            break;
          case RK.md.RecordingDiscarded:
            this.stopRecording(), pK(aK.recordingDiscarded);
            break;
          case RK.md.RecordingTurnedOff:
            this.stopRecording(), pK(aK.recordingTurnedOff);
            break;
          case RK.md.LimitReached:
            this.deps.canDownload() && pK(aK.limitReached);
            break;
          case RK.md.ClipSaved:
            this.saveState(RK.yd.Clip, "saving");
            break;
          case RK.md.ClipEmpty:
            pK(aK.clipEmpty);
            break;
          case RK.md.ClippingNotOn:
            pK(aK.clippingNotOn);
            break;
          case RK.md.Disallowed:
            pK(aK.disallowed);
            break;
          case RK.md.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case RK.md.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case RK.md.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case RK.md.SaveBusy:
            null === (wK = (iK = this.deps).onSaveState) || void 0 === wK || wK.call(iK, KK.kind, "busy"), pK(aK.saveBusy);
            break;
          case RK.md.CloseViewerFirst:
            pK(aK.closeViewerFirst)
        }
      }
      fileReady(KK, wK) {
        if (!this.deps.canDownload()) return this.saveState(KK, "failed"), void this.deps.notify(BV.d.appCantSave);
        this.deps.download(wK), this.saveState(KK, "done"), this.deps.notify(KK === RK.yd.Clip ? BV.d.clipSaved : BV.d.recordingSaved)
      }
      failed(KK) {
        this.saveState(KK, "failed"), this.deps.notify(KK === RK.yd.Clip ? BV.d.clipFailed : BV.d.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(qX.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(KK, wK) {
        var iK, pK;
        null === (iK = (pK = this.deps).onSaveState) || void 0 === iK || iK.call(pK, KK, wK)
      }
      set(KK) {
        KK !== this.state && (this.state = KK, this.deps.onState(KK))
      }
    }
    const vr = new TextDecoder;

    function sr(KK, wK, iK, pK) {
      const aK = [];
      for (let AK = 0; AK < pK; AK++) {
        if (wK + vX.Yb > iK) return null;
        const pK = KK.getUint16(wK, !0);
        if (wK += vX.Yb, pK !== RK.bd) {
          if (wK + pK > iK) return null;
          aK.push(vr.decode(new Uint8Array(KK.buffer, KK.byteOffset + wK, pK))), wK += pK
        } else aK.push(null)
      }
      return wK === iK ? aK : null
    }

    function jr(KK, wK) {
      let iK = new DataView(new ArrayBuffer(0)),
        pK = !0;
      const aK = {
        replayFailed: (wK, iK, pK) => {
          KK.replayFailed({
            reason: wK,
            code: iK,
            version: pK
          })
        },
        replayOption: (wK, aK, AK, XK) => {
          const VK = function(KK, wK, iK, pK) {
            switch (wK) {
              case RK.Ad.Cleared:
                return 0 === pK ? null : void 0;
              case RK.Ad.Text:
                return vr.decode(new Uint8Array(KK.buffer, KK.byteOffset + iK, pK));
              case RK.Ad.Int:
                return pK === Int32Array.BYTES_PER_ELEMENT ? KK.getInt32(iK, !0) : void 0;
              case RK.Ad.Double:
                return pK === Float64Array.BYTES_PER_ELEMENT ? KK.getFloat64(iK, !0) : void 0;
              default:
                return
            }
          }(iK, aK, AK, XK);
          void 0 !== VK ? KK.replayOption({
            key: wK,
            value: VK
          }) : pK = !1
        },
        replayUiEvent: (wK, aK, AK, XK, VK, rK) => {
          const QK = function(KK, wK, iK, pK, aK, AK, XK) {
            const VK = AK + XK;
            switch (wK) {
              case RK.Ed.FlyingText: {
                const XK = sr(KK, AK, VK, 1);
                return null !== XK && null !== XK[0] ? {
                  what: wK,
                  ap: iK,
                  pp: pK,
                  angle: aK,
                  contentJson: XK[0]
                } : null
              }
              case RK.Ed.PlayerKilled: {
                const pK = sr(KK, AK, VK, 3);
                return pK ? {
                  what: wK,
                  killstreak: iK,
                  dead: pK[0],
                  killer: pK[1],
                  withItem: pK[2]
                } : null
              }
              case RK.Ed.Killfeed: {
                const iK = sr(KK, AK, VK, 7);
                return iK ? {
                  what: wK,
                  killerId: iK[0],
                  killerName: iK[1],
                  killerColour: iK[2],
                  victimId: iK[3],
                  victimName: iK[4],
                  victimColour: iK[5],
                  withItem: iK[6]
                } : null
              }
              default:
                return null
            }
          }(iK, wK, aK, AK, XK, VK, rK);
          null !== QK ? KK.replayUiEvent(QK) : pK = !1
        },
        replayFilePart: (iK, aK, AK, XK) => {
          const VK = wK();
          AK + XK > VK.byteLength ? pK = !1 : KK.filePart(iK, aK, new Uint8Array(VK, AK, XK).slice())
        },
        replayFileReady: (wK, iK, pK, aK) => {
          KK.fileReady({
            save: wK,
            kind: iK,
            parts: pK,
            bytes: aK
          })
        },
        recorderEvent: (wK, iK, pK) => {
          KK.recorderEvent({
            what: wK,
            kind: iK,
            save: pK
          })
        },
        replayOpened: (wK, pK, aK) => {
          KK.replayOpened(vr.decode(new Uint8Array(iK.buffer, iK.byteOffset + pK, aK)))
        }
      };
      return (KK, wK, AK, XK) => !(KK < RK.gb.ReplayFailed || KK > RK.gb.RecorderEvent) && (iK = wK, pK = !0, (0, PK.Td)(KK, wK, AK, XK, aK) && pK)
    }

    function tr(KK) {
      let wK = null;
      const iK = jr(KK, (() => {
        if (null === wK) throw new Error("a recorder event read outside recorderEventReader's call");
        return wK.buffer
      }));
      return (KK, pK) => {
        wK = pK;
        try {
          ! function(KK, wK) {
            const iK = KK.slice(),
              pK = new DataView(iK.buffer);
            for (let aK = 0; aK < iK.byteLength;) {
              if (aK + RK.eb > iK.byteLength) throw new Error(`the recorder module's events end mid-head at ${aK}`);
              const KK = pK.getUint32(aK, !0),
                AK = 65535 & KK,
                XK = KK >>> 16,
                VK = aK + RK.eb;
              if (VK + XK > iK.byteLength || !wK(AK, pK, VK, XK)) throw new Error(`the recorder module wrote a malformed event ${AK} (${XK} bytes) at ${aK}`);
              aK = VK + (0, RK.Qe)(XK)
            }
          }(KK, iK)
        } finally {
          wK = null
        }
      }
    }
    class Rr {
      constructor(KK, wK) {
        this.acks = KK, this.handlers = wK, this.parts = new Map
      }
      onPart(KK, wK, iK) {
        let pK = this.parts.get(KK);
        pK || (pK = [], this.parts.set(KK, pK)), pK[wK] = iK, this.acks.filePartDone(KK, wK)
      }
      onReady(KK) {
        var wK;
        const iK = null !== (wK = this.parts.get(KK.save)) && void 0 !== wK ? wK : [];
        this.parts.delete(KK.save);
        const pK = function(KK, wK, iK) {
          if (KK.length !== wK) return null;
          let pK = 0;
          for (let XK = 0; XK < wK; XK++) {
            if (void 0 === KK[XK]) return null;
            pK += KK[XK].byteLength
          }
          if (pK !== iK) return null;
          if (1 === wK) return KK[0];
          const aK = new Uint8Array(iK);
          let AK = 0;
          for (const XK of KK) aK.set(XK, AK), AK += XK.byteLength;
          return aK
        }(iK, KK.parts, KK.bytes);
        this.acks.fileDone(KK.save), null === pK ? this.handlers.fileIncomplete(KK.save, KK.kind) : this.handlers.fileReady(KK.save, KK.kind, pK)
      }
      onDiscarded(KK) {
        this.parts.delete(KK)
      }
    }

    function cr() {
      return iK.e(86).then((() => iK(65978)))
    }
    class Pr {
      constructor(KK) {
        var wK;
        this.deps = KK, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: iK
        } = KK;
        this.recorder = new Ur({
          client: iK,
          live: () => {
            var KK;
            return !0 !== (null === (KK = this.viewer) || void 0 === KK ? void 0 : KK.inPlayback)
          },
          viewerOpen: KK.viewerOpen,
          notify: KK.notify,
          download: wK => {
            var iK;
            null === (iK = KK.download) || void 0 === iK || iK.call(KK, wK)
          },
          canDownload: null !== (wK = KK.canDownload) && void 0 !== wK ? wK : () => !0,
          onState: KK.onRecorderState,
          onSaveState: KK.onSaveState
        }), this.parts = new Rr(iK, {
          fileReady: (KK, wK, iK) => {
            var pK;
            wK === RK.yd.Edited ? null === (pK = this.viewer) || void 0 === pK || pK.saveDone(iK) : this.recorder.fileReady(wK, iK)
          },
          fileIncomplete: (KK, wK) => {
            this.saveFailed(wK)
          }
        });
        const pK = {
          replayFailed: KK => {
            var wK;
            null === (wK = this.viewer) || void 0 === wK || wK.onFailed(KK)
          },
          replayOption: wK => {
            var iK;
            null === (iK = KK.onReplayOption) || void 0 === iK || iK.call(KK, wK)
          },
          replayUiEvent: wK => {
            var iK;
            null === (iK = KK.onReplayUiEvent) || void 0 === iK || iK.call(KK, wK)
          },
          filePart: (KK, wK, iK) => {
            this.parts.onPart(KK, wK, iK)
          },
          fileReady: KK => {
            this.parts.onReady(KK)
          },
          replayOpened: wK => {
            var iK;
            null === (iK = KK.onReplayOpened) || void 0 === iK || iK.call(KK, wK)
          },
          recorderEvent: KK => {
            var wK;
            switch (KK.what) {
              case RK.md.FileDiscarded:
                this.parts.onDiscarded(KK.save);
                break;
              case RK.md.SaveFailed:
                this.saveFailed(KK.kind);
                break;
              case RK.md.SaveBusy:
                if (null !== (wK = this.viewer) && void 0 !== wK && wK.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(KK);
                break;
              default:
                this.recorder.onEvent(KK)
            }
          }
        };
        this.sink = function(KK, wK) {
          return {
            onReplayEvent: jr(KK, wK)
          }
        }(pK, KK.buffer), this.recorderEvents = tr(pK)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var KK;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (KK = this.deps.loadViewer) && void 0 !== KK ? KK : cr)().catch((KK => {
          throw this.viewerChunk = null, KK
        })), this.viewerChunk.then((KK => (this.viewer ??= new KK.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var KK, wK;
            null === (KK = (wK = this.deps).onViewerChange) || void 0 === KK || KK.call(wK)
          }
        }), this.viewer))))
      }
      activated(KK) {
        this.recorder.activated(KK)
      }
      afterFrame(KK) {
        try {
          KK > 0 && this.recorder.wv()
        } finally {
          var wK;
          null === (wK = this.viewer) || void 0 === wK || wK.afterFrame()
        }
      }
      end() {
        var KK;
        null === (KK = this.viewer) || void 0 === KK || KK.end()
      }
      saveFailed(KK) {
        var wK;
        KK === RK.yd.Edited ? null === (wK = this.viewer) || void 0 === wK || wK.saveFailed(!1) : this.recorder.failed(KK)
      }
    }
    var ur = iK(44436),
      Yr = iK(44453),
      qr = iK(8654),
      gr = iK(44680);
    class Ir {
      constructor(KK) {
        this.deps = KK, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(KK, wK) {
        if (!this.deps.live() || 0 === KK && 0 === wK) return;
        const iK = (0, Ci.p)(0, performance.now()),
          pK = this.deps.dragScale();
        (0, gr.h)((() => {
          (0, Ci.u)(RK.Gb.MouseDown, 0, 0, 0, iK), (0, Ci.u)(RK.Gb.MouseMove, 0, KK * pK, wK * pK, 0), (0, Ci.u)(RK.Gb.MouseUp, 0, 0, 0, iK)
        }))
      }
      move(KK) {
        var wK, iK;
        this.analogue[0] = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.x) && void 0 !== wK ? wK : 0, this.analogue[1] = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.y) && void 0 !== iK ? iK : 0, this.send()
      }
      holdVertical(KK, wK) {
        const iK = "freeCamUp" === KK ? PK.Pb.Up : PK.Pb.Down;
        this.keys = wK ? this.keys | iK : this.keys & ~iK, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const KK = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== KK && !(0, PK.le)(KK, 0, this.analogue, this.keys)
      }
    }
    var Lr = iK(7210),
      Hr = iK(1130),
      hr = iK(96),
      Nr = iK(14003),
      br = iK(39704),
      Cr = iK(13912),
      Dr = iK(6520);

    function Jr() {
      const KK = Ep.e.get("clientEscMenuOptions"),
        wK = (0, Hr.t)(KK);
      return {
        mouse: (0, hr.isMobile)() ? wK : KK.mouseSensitivity,
        touch: wK,
        fovPercent: (0, Hr.n)(KK)
      }
    }

    function Mr() {
      const KK = (0, Nr.c)(),
        wK = Jr().mouse;
      return wK > 0 ? KK / wK : 1
    }

    function Or(KK) {
      const wK = () => {
        KK.setSoundPrefs(Ep.e.get("soundVolume"), Ep.e.get("soundOnFromAd"))
      };
      let iK = null;
      const pK = () => {
        const {
          showFog: wK,
          enableLighting: pK,
          fogChunkDistance: aK,
          chunkFadeIn: AK
        } = Ep.e.get("clientEscMenuOptions"), XK = {
          showFog: wK,
          lighting: pK,
          fogChunks: aK,
          chunkFade: AK,
          cellLight: (0, Lr.k)("cellLight") ? (0, Lr.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        iK && (0, RK.Be)(iK) === (0, RK.Be)(XK) && iK.fogChunks === aK || (iK = XK, KK.setEnvPrefs(iK))
      };
      let aK = null;
      const AK = () => {
        const wK = function() {
          const KK = Ep.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: Ep.e.get("areNametagsHidden"),
            crouchToggle: KK.crouchIsToggle,
            bhopDisabled: KK.disableBunnyHopping,
            disableBobbing: KK.disableBobbing,
            ezTowering: KK.ezTowering,
            ezBridging: KK.ezBridging,
            showChunkBorders: KK.showChunkBorders,
            touchWalk: !(0, Cr.f)(),
            edgeGuard: KK.touchEdgeGuard,
            nametagCutDistance: (0, br.h)(),
            plainOthers: (0, Dr.j)()
          }
        }();
        (0, XK.Vc)(aK, wK) || (aK = wK, KK.setUiPrefs(wK))
      };
      let VK = null;
      const QK = () => {
        const wK = Jr();
        (0, XK.Vc)(VK, wK) || (VK = wK, KK.setLookPrefs(wK))
      };
      wK(), pK(), AK(), QK();
      const WK = [(0, rK.o)("appManagerUpdated|soundVolume", wK), (0, rK.o)("appManagerUpdated|soundOnFromAd", wK), (0, rK.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        pK(), AK(), QK()
      })), (0, rK.o)(Cr.b, AK), (0, rK.o)("appManagerUpdated|enabledDebugFeatures", pK), (0, rK.o)("appManagerUpdated|areNametagsHidden", AK), (0, rK.o)("appManagerUpdated|showDistantNametags", AK), (0, Hr.u)(QK)];
      return () => {
        for (const KK of WK) KK()
      }
    }
    var dr = iK(44654),
      fr = iK(44656);
    var er = (0, fr.e)("lend"),
      or = (0, fr.e)("starting"),
      Fr = (0, fr.e)("generation"),
      Zr = (0, fr.e)("end");
    class xr {
      constructor(KK) {
        this.deps = KK, Object.defineProperty(this, Zr, {
          value: yr
        }), Object.defineProperty(this, er, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, or, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Fr, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, dr.b)(this, er)[er] || (0, dr.b)(this, or)[or]
      }
      async start(KK) {
        if (this.active) return "busy";
        const wK = (0, dr.b)(this, Fr)[Fr];
        (0, dr.b)(this, or)[or] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, dr.b)(this, or)[or] = !1
        }
        if (wK !== (0, dr.b)(this, Fr)[Fr]) return "refused";
        const iK = this.deps.beginSave();
        if (!iK) return "refused";
        const pK = Number(BigInt.asUintN(32, KK)),
          aK = Number(BigInt.asUintN(32, KK >> 32n));
        let AK = "refused";
        return this.deps.recorderCall(((KK, wK) => {
          const XK = iK.editState,
            VK = KK.stage(XK.length);
          0 !== VK ? (new Uint8Array(wK.buffer, VK, XK.length).set(XK), KK.twK(iK.headLen, pK, aK) && (AK = "sealing")) : AK = "tooLarge"
        }), !0), "sealing" !== AK ? (iK.end(), AK) : ((0, dr.b)(this, er)[er] = iK, "sealing")
      }
      beforeRecorderStep() {
        const KK = (0, dr.b)(this, er)[er];
        if (!KK) return null;
        let wK = -1,
          iK = 0;
        if (!this.deps.recorderCall((KK => {
            wK = KK.RwK(), wK > 0 && (iK = KK.cwK())
          }))) return (0, dr.b)(this, Zr)[Zr](KK, "stopped");
        if (wK < 0) return (0, dr.b)(this, Zr)[Zr](KK, "read");
        if (0 === wK) return null;
        const pK = KK.head(iK, wK);
        let aK = !1;
        if (pK && this.deps.recorderCall(((KK, iK) => {
            const AK = KK.stage(wK);
            0 !== AK && (new Uint8Array(iK.buffer, AK, wK).set(pK), aK = !0)
          }), !0), aK) return null;
        const AK = KK.givenUp();
        this.deps.recorderCall((KK => {
          KK.PwK()
        }));
        const XK = (0, dr.b)(this, Zr)[Zr](KK, AK ? "givenUp" : "stopped");
        return AK && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), XK
      }
      stop() {
        (0, dr.b)(this, Fr)[Fr]++;
        const KK = (0, dr.b)(this, er)[er];
        KK && (this.deps.recorderCall((KK => {
          KK.PwK()
        })), (0, dr.b)(this, Zr)[Zr](KK, "stopped"))
      }
    }

    function yr(KK, wK) {
      return (0, dr.b)(this, er)[er] = null, KK.end(), wK
    }

    function zr(KK, wK) {
      const iK = new Uint8Array(4),
        pK = new DataView(iK.buffer);
      return pK.setUint8(0, KK ? 1 : 0), pK.setUint16(2, Math.max(0, Math.min(65535, Math.round(wK))), !0), iK
    }

    function Sr(KK, wK) {
      return KK > function(KK) {
        return 16777216 + 314572.8 * Math.max(0, KK)
      }(wK) + 33554432
    }
    let mr = null;

    function Tr(KK) {
      return mr ??= async function(KK) {
        const wK = KK.loadInFlight();
        wK && await wK.catch((() => {}));
        if (KK.trapped()) return "trapped";
        if (KK.busy() || !Sr(KK.memoryBytes(), KK.clipSeconds())) return "fU";
        KK.unload();
        let iK = !1;
        try {
          iK = await KK.load()
        } catch {
          iK = !1
        }
        if (!iK) return KK.trapped() ? "trapped" : KK.Ij() ? "Ij" : "failed";
        return "recycled"
      }(KK).finally((() => {
        mr = null
      })), mr
    }
    const Gr = "Replay recording couldn't load, so try again.",
      Er = "Replay recording stopped working, so reload the page to record replays again.",
      kr = new Set([RK.od.ToggleRecording, RK.od.SaveClip]);
    let lr = 0;
    const nr = new WeakSet;
    var Br = (0, fr.e)("bindings"),
      KQ = (0, fr.e)("module"),
      wQ = (0, fr.e)("memory"),
      iQ = (0, fr.e)("trapped"),
      pQ = (0, fr.e)("busyAtStep"),
      aQ = (0, fr.e)("Ij"),
      AQ = (0, fr.e)("recycleDue"),
      XQ = (0, fr.e)("loading"),
      VQ = (0, fr.e)("generation"),
      rQ = (0, fr.e)("viewDrawn"),
      QQ = (0, fr.e)("refusedByGame"),
      WQ = (0, fr.e)("loadedAhead"),
      UQ = (0, fr.e)("clip"),
      vQ = (0, fr.e)("session"),
      sQ = (0, fr.e)("control"),
      jQ = (0, fr.e)("deferred"),
      tQ = (0, fr.e)("coreU8"),
      RQ = (0, fr.e)("coreU32"),
      cQ = (0, fr.e)("moduleU8"),
      PQ = (0, fr.e)("edited"),
      uQ = (0, fr.e)("sendSession"),
      YQ = (0, fr.e)("checkNotInEvents"),
      qQ = (0, fr.e)("clipping"),
      gQ = (0, fr.e)("busy"),
      IQ = (0, fr.e)("useHeldClipping"),
      LQ = (0, fr.e)("loadAhead"),
      HQ = (0, fr.e)("reportLoad"),
      hQ = (0, fr.e)("unloadOvertaken"),
      NQ = (0, fr.e)("dropLoadAhead"),
      bQ = (0, fr.e)("use"),
      CQ = (0, fr.e)("ensureLoaded"),
      DQ = (0, fr.e)("loadOnce"),
      JQ = (0, fr.e)("recycleAfterStep"),
      MQ = (0, fr.e)("settleRecycle"),
      OQ = (0, fr.e)("load"),
      dQ = (0, fr.e)("attach"),
      fQ = (0, fr.e)("resendHeld"),
      eQ = (0, fr.e)("recycle"),
      oQ = (0, fr.e)("send"),
      FQ = (0, fr.e)("unload"),
      ZQ = (0, fr.e)("moduleGone"),
      xQ = (0, fr.e)("dropModule"),
      yQ = (0, fr.e)("coreBytes"),
      zQ = (0, fr.e)("coreWords"),
      SQ = (0, fr.e)("moduleBytes"),
      mQ = (0, fr.e)("loadFailed"),
      TQ = (0, fr.e)("call"),
      GQ = (0, fr.e)("guard"),
      EQ = (0, fr.e)("trapOn");
    class kQ {
      constructor(KK) {
        this.deps = KK, Object.defineProperty(this, EQ, {
          value: HW
        }), Object.defineProperty(this, GQ, {
          value: LW
        }), Object.defineProperty(this, TQ, {
          value: IW
        }), Object.defineProperty(this, mQ, {
          value: gW
        }), Object.defineProperty(this, SQ, {
          value: qW
        }), Object.defineProperty(this, zQ, {
          value: YW
        }), Object.defineProperty(this, yQ, {
          value: uW
        }), Object.defineProperty(this, xQ, {
          value: PW
        }), Object.defineProperty(this, ZQ, {
          value: cW
        }), Object.defineProperty(this, FQ, {
          value: RW
        }), Object.defineProperty(this, oQ, {
          value: tW
        }), Object.defineProperty(this, eQ, {
          value: jW
        }), Object.defineProperty(this, fQ, {
          value: sW
        }), Object.defineProperty(this, dQ, {
          value: vW
        }), Object.defineProperty(this, OQ, {
          value: UW
        }), Object.defineProperty(this, MQ, {
          value: WW
        }), Object.defineProperty(this, JQ, {
          value: QW
        }), Object.defineProperty(this, DQ, {
          value: rW
        }), Object.defineProperty(this, CQ, {
          value: VW
        }), Object.defineProperty(this, bQ, {
          value: XW
        }), Object.defineProperty(this, NQ, {
          value: AW
        }), Object.defineProperty(this, hQ, {
          value: aW
        }), Object.defineProperty(this, HQ, {
          value: pW
        }), Object.defineProperty(this, LQ, {
          value: iW
        }), Object.defineProperty(this, IQ, {
          value: wW
        }), Object.defineProperty(this, gQ, {
          value: KW
        }), Object.defineProperty(this, qQ, {
          value: BQ
        }), Object.defineProperty(this, YQ, {
          value: nQ
        }), Object.defineProperty(this, uQ, {
          value: lQ
        }), Object.defineProperty(this, Br, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, iQ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, pQ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, aQ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, AQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VQ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, rQ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, QQ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, WQ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, UQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PQ, {
          writable: !0,
          value: void 0
        }), (0, dr.b)(this, PQ)[PQ] = new xr({
          ensureLoaded: () => (0, dr.b)(this, CQ)[CQ]("edited"),
          recorderCall: (KK, wK) => {
            wK && (0, dr.b)(this, YQ)[YQ]("an edited save's stage");
            const iK = (0, dr.b)(this, TQ)[TQ](((wK, iK) => (KK(wK, iK), !0)));
            return null !== iK && void 0 !== iK && iK
          },
          beginSave: KK.beginSave,
          givenUp: KK.givenUp
        })
      }
      get active() {
        return null !== (0, dr.b)(this, KQ)[KQ]
      }
      get trapped() {
        return (0, dr.b)(this, iQ)[iQ]
      }
      get busy() {
        return (0, dr.b)(this, pQ)[pQ]
      }
      get loading() {
        return null !== (0, dr.b)(this, XQ)[XQ]
      }
      prefetch() {
        (0, dr.b)(this, aQ)[aQ] || (0, dr.b)(this, iQ)[iQ] || (0, dr.b)(this, KQ)[KQ] || (0, dr.b)(this, XQ)[XQ] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, dr.b)(this, rQ)[rQ] = !0, (0, dr.b)(this, IQ)[IQ]("clip")
      }
      gateOpened() {
        (0, dr.b)(this, QQ)[QQ] && (0, dr.b)(this, IQ)[IQ]("gate")
      }
      gateClosed() {
        (0, dr.b)(this, NQ)[NQ]()
      }
      prefs(KK, wK) {
        (0, dr.b)(this, UQ)[UQ] = {
          on: KK,
          seconds: wK
        }, (0, dr.b)(this, oQ)[oQ](RK.ld.Prefs, zr(KK, wK)), KK || (0, dr.b)(this, NQ)[NQ](), (0, dr.b)(this, IQ)[IQ]("clip")
      }
      control(KK) {
        const wK = function(KK) {
          return new Uint8Array([KK, 0, 0, 0])
        }(KK);
        if (kr.has(KK)) {
          if (!(0, dr.b)(this, iQ)[iQ]) return (0, dr.b)(this, KQ)[KQ] ? void(0, dr.b)(this, oQ)[oQ](RK.ld.Control, wK) : ((0, dr.b)(this, sQ)[sQ] = wK, void(0, dr.b)(this, bQ)[bQ]("press"));
          this.deps.failed(Er)
        } else(0, dr.b)(this, aQ)[aQ] || this.deps.coreCommand(RK.ld.Control, wK)
      }
      session(KK) {
        (0, dr.b)(this, vQ)[vQ] = KK, (0, dr.b)(this, uQ)[uQ](KK)
      }
      filePartDone(KK, wK) {
        (0, dr.b)(this, oQ)[oQ](RK.ld.FilePartDone, function(KK, wK) {
          const iK = new Uint8Array(8),
            pK = new DataView(iK.buffer);
          return pK.setUint32(0, KK, !0), pK.setUint32(4, wK, !0), iK
        }(KK, wK))
      }
      fileDone(KK) {
        return (0, dr.b)(this, oQ)[oQ](RK.ld.FileDone, function(KK) {
          const wK = new Uint8Array(4);
          return new DataView(wK.buffer).setUint32(0, KK, !0), wK
        }(KK)), (0, dr.b)(this, JQ)[JQ]()
      }
      saveEdited(KK) {
        return (0, dr.b)(this, YQ)[YQ]("saveEdited"), (0, dr.b)(this, PQ)[PQ].start(KK)
      }
      afterFrame() {
        if (!(0, dr.b)(this, KQ)[KQ]) return;
        "read" === (0, dr.b)(this, PQ)[PQ].beforeRecorderStep() && (0, dr.b)(this, JQ)[JQ]();
        const KK = (0, dr.b)(this, AQ)[AQ];
        (0, dr.b)(this, AQ)[AQ] = null;
        const wK = (0, dr.b)(this, KQ)[KQ],
          iK = (0, dr.b)(this, wQ)[wQ];
        if (!wK || !iK) return void(null === KK || void 0 === KK || KK.resolve((0, dr.b)(this, iQ)[iQ] ? "trapped" : "fU"));
        const {
          core: pK
        } = this.deps, aK = pK.q4(2);
        let AK, XK, VK, rK, QK = 0,
          WK = 0;
        if (0 !== aK) {
          var UK, vK;
          const KK = (0, dr.b)(this, zQ)[zQ]();
          QK = null !== (UK = KK[aK >>> 2]) && void 0 !== UK ? UK : 0, WK = null !== (vK = KK[1 + (aK >>> 2)]) && void 0 !== vK ? vK : 0
        }
        try {
          if (WK > 0) {
            const KK = wK.feed(WK);
            0 !== KK && (0, dr.b)(this, SQ)[SQ](iK).set((0, dr.b)(this, yQ)[yQ]().subarray(QK, QK + WK), KK)
          }
          AK = wK.step(), XK = wK.gwK(), VK = wK.IwK(), rK = wK.LwK()
        } catch (jK) {
          if (!(0, dr.b)(this, EQ)[EQ](jK)) throw null === KK || void 0 === KK || KK.resolve("fU"), jK;
          return void(null === KK || void 0 === KK || KK.resolve("trapped"))
        }
        if (AK > 0) {
          const KK = pK.W4(2, AK);
          0 !== KK && (0, dr.b)(this, yQ)[yQ]().set((0, dr.b)(this, SQ)[SQ](iK).subarray(XK, XK + AK), KK)
        }
        if (VK > 0) {
          (0, dr.b)(this, jQ)[jQ] = [];
          try {
            this.deps.events(new Uint8Array(iK.buffer, rK, VK), iK)
          } catch (jK) {
            throw null === KK || void 0 === KK || KK.resolve("fU"), jK
          } finally {
            const KK = (0, dr.b)(this, jQ)[jQ];
            (0, dr.b)(this, jQ)[jQ] = null;
            for (const [wK, iK] of KK)(0, dr.b)(this, oQ)[oQ](wK, iK)
          }
        }
        const sK = (0, dr.b)(this, gQ)[gQ]();
        if (!(0, dr.b)(this, qQ)[qQ]() && !sK) return (0, dr.b)(this, FQ)[FQ](), void(null === KK || void 0 === KK || KK.resolve("fU"));
        sK !== (0, dr.b)(this, pQ)[pQ] && null !== (0, dr.b)(this, KQ)[KQ] && ((0, dr.b)(this, pQ)[pQ] = sK, this.deps.busyOrModuleChanged()), null === KK || void 0 === KK || KK.resolve((0, dr.b)(this, eQ)[eQ]())
      }
      dispose() {
        (0, dr.b)(this, aQ)[aQ] = !0, (0, dr.b)(this, FQ)[FQ]()
      }
    }

    function lQ(KK) {
      (0, dr.b)(this, oQ)[oQ](RK.ld.Session, function(KK) {
        const wK = new TextEncoder,
          iK = wK.encode(KK.game).subarray(0, 65535),
          pK = wK.encode(KK.lobby).subarray(0, 65535),
          aK = new Uint8Array(22 + iK.length + 2 + pK.length),
          AK = new DataView(aK.buffer);
        AK.setFloat64(0, KK.unixMs, !0), AK.setBigUint64(8, BigInt.asUintN(64, KK.session), !0), AK.setUint8(16, KK.lobbyType);
        let XK = 20;
        for (const VK of [iK, pK]) AK.setUint16(XK, VK.length, !0), aK.set(VK, XK + 2), XK += 2 + VK.length;
        return aK
      }({
        ...KK,
        unixMs: this.deps.unixNow()
      }))
    }

    function nQ(KK) {
      false
    }

    function BQ() {
      var KK, wK;
      return null !== (KK = null === (wK = (0, dr.b)(this, UQ)[UQ]) || void 0 === wK ? void 0 : wK.on) && void 0 !== KK && KK
    }

    function KW() {
      const KK = (0, dr.b)(this, KQ)[KQ];
      let wK = !0;
      if (KK) try {
        wK = KK.busy()
      } catch (iK) {
        if (!(0, dr.b)(this, EQ)[EQ](iK)) throw iK
      }
      return wK || (0, dr.b)(this, PQ)[PQ].active
    }

    function wW(KK) {
      (0, dr.b)(this, qQ)[qQ]() && ((0, dr.b)(this, rQ)[rQ] ? (0, dr.b)(this, bQ)[bQ](KK) : (0, dr.b)(this, LQ)[LQ]())
    }

    function iW() {
      if ((0, dr.b)(this, WQ)[WQ] || (0, dr.b)(this, aQ)[aQ] || (0, dr.b)(this, iQ)[iQ] || (0, dr.b)(this, KQ)[KQ] || (0, dr.b)(this, XQ)[XQ] || !this.deps.loadsAhead()) return;
      (0, dr.b)(this, WQ)[WQ] = !0;
      const KK = (0, dr.b)(this, VQ)[VQ],
        wK = ++lr,
        iK = performance.now();
      this.deps.load().then((pK => {
        (0, dr.b)(this, HQ)[HQ](pK, "clip", "loading", iK), KK !== (0, dr.b)(this, VQ)[VQ] && (0, dr.b)(this, hQ)[hQ](wK)
      }), (KK => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", KK)
      }))
    }

    function pW(KK, wK, iK, pK) {
      try {
        const aK = KK.uwK();
        if ("object" !== typeof aK || null === aK || nr.has(aK)) return;
        nr.add(aK), this.deps.loaded(wK, iK, performance.now() - pK)
      } catch (aK) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", aK)
      }
    }

    function aW(KK) {
      KK === lr && this.deps.unload()
    }

    function AW() {
      !(0, dr.b)(this, WQ)[WQ] || (0, dr.b)(this, KQ)[KQ] || (0, dr.b)(this, XQ)[XQ] || (0, dr.b)(this, FQ)[FQ]()
    }
    async function XW(KK) {
      if (!(0, dr.b)(this, aQ)[aQ]) return this.deps.allowed() ? void await (0, dr.b)(this, CQ)[CQ](KK) : ((0, dr.b)(this, sQ)[sQ] = null, void((0, dr.b)(this, QQ)[QQ] = !0));
      (0, dr.b)(this, sQ)[sQ] = null
    }

    function VW(KK) {
      return (0, dr.b)(this, iQ)[iQ] || (0, dr.b)(this, aQ)[aQ] ? Promise.resolve(!1) : (0, dr.b)(this, KQ)[KQ] ? Promise.resolve(!0) : ((0, dr.b)(this, QQ)[QQ] = !1, (0, dr.b)(this, XQ)[XQ] ??= (0, dr.b)(this, DQ)[DQ](KK), (0, dr.b)(this, XQ)[XQ])
    }
    async function rW(KK) {
      let wK = !1;
      try {
        return wK = await (0, dr.b)(this, OQ)[OQ](KK), wK
      } finally {
        wK || ((0, dr.b)(this, sQ)[sQ] = null), (0, dr.b)(this, XQ)[XQ] = null
      }
    }

    function QW() {
      if (!(0, dr.b)(this, KQ)[KQ]) return Promise.resolve((0, dr.b)(this, iQ)[iQ] ? "trapped" : "fU");
      if (!(0, dr.b)(this, AQ)[AQ]) {
        let KK = () => {};
        const wK = new Promise((wK => {
          KK = wK
        }));
        (0, dr.b)(this, AQ)[AQ] = {
          promise: wK,
          resolve: KK
        }
      }
      return (0, dr.b)(this, AQ)[AQ].promise
    }

    function WW(KK) {
      const wK = (0, dr.b)(this, AQ)[AQ];
      (0, dr.b)(this, AQ)[AQ] = null, null === wK || void 0 === wK || wK.resolve(KK)
    }
    async function UW(KK) {
      let wK = (0, dr.b)(this, Br)[Br];
      if (!wK) {
        const iK = (0, dr.b)(this, VQ)[VQ],
          aK = ++lr,
          AK = (0, dr.b)(this, rQ)[rQ] ? "in_game" : "loading",
          XK = performance.now();
        try {
          wK = await this.deps.load()
        } catch (pK) {
          return iK === (0, dr.b)(this, VQ)[VQ] && await (0, dr.b)(this, mQ)[mQ](pK), !1
        }
        if ((0, dr.b)(this, HQ)[HQ](wK, KK, AK, XK), iK !== (0, dr.b)(this, VQ)[VQ]) return (0, dr.b)(this, hQ)[hQ](aK), !1;
        const VK = wK,
          rK = (0, dr.b)(this, GQ)[GQ]((() => VK.Y5()));
        if (void 0 === rK) return !1;
        const QK = this.deps.core.o5();
        if (rK !== QK) return await (0, dr.b)(this, mQ)[mQ](new Error(`recorder port version ${rK}, the core's ${QK}`)), !1;
        (0, dr.b)(this, Br)[Br] = wK
      }
      const iK = wK;
      try {
        if (!(0, dr.b)(this, GQ)[GQ]((() => ((0, dr.b)(this, KQ)[KQ] = new iK.qwK, (0, dr.b)(this, wQ)[wQ] = iK.uwK(), !0)))) return !1;
        (0, dr.b)(this, fQ)[fQ]();
        const KK = (0, dr.b)(this, sQ)[sQ];
        return (0, dr.b)(this, sQ)[sQ] = null, KK && (0, dr.b)(this, oQ)[oQ](RK.ld.Control, KK), (0, dr.b)(this, dQ)[dQ]()
      } catch (pK) {
        return (0, dr.b)(this, FQ)[FQ](), await (0, dr.b)(this, mQ)[mQ](pK), !1
      }
    }

    function vW() {
      return this.deps.core.u4(0), 1 === this.deps.core.u4(1) || ((0, dr.b)(this, FQ)[FQ](), this.deps.failed(Gr), !1)
    }

    function sW() {
      (0, dr.b)(this, UQ)[UQ] && (0, dr.b)(this, oQ)[oQ](RK.ld.Prefs, zr((0, dr.b)(this, UQ)[UQ].on, (0, dr.b)(this, UQ)[UQ].seconds)), (0, dr.b)(this, vQ)[vQ] && (0, dr.b)(this, uQ)[uQ]((0, dr.b)(this, vQ)[vQ])
    }

    function jW() {
      return Tr({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var KK, wK;
          return null !== (KK = null === (wK = (0, dr.b)(this, UQ)[UQ]) || void 0 === wK ? void 0 : wK.seconds) && void 0 !== KK ? KK : 0
        },
        trapped: () => (0, dr.b)(this, iQ)[iQ],
        busy: () => (0, dr.b)(this, gQ)[gQ](),
        loadInFlight: () => (0, dr.b)(this, XQ)[XQ],
        Ij: () => (0, dr.b)(this, aQ)[aQ],
        unload: () => {
          (0, dr.b)(this, FQ)[FQ]()
        },
        load: () => (0, dr.b)(this, CQ)[CQ]("recycle")
      })
    }

    function tW(KK, wK) {
      (0, dr.b)(this, jQ)[jQ] ? (0, dr.b)(this, jQ)[jQ].push([KK, wK]): (0, dr.b)(this, TQ)[TQ](((iK, pK) => {
        const aK = iK.YwK(wK.length);
        0 !== aK && (new Uint8Array(pK.buffer, aK, wK.length).set(wK), iK.command(KK, wK.length))
      }))
    }

    function RW() {
      (0, dr.b)(this, VQ)[VQ]++, (0, dr.b)(this, WQ)[WQ] = !1, (0, dr.b)(this, MQ)[MQ]("fU"), (0, dr.b)(this, PQ)[PQ].stop(), this.deps.core.u4(0), (0, dr.b)(this, xQ)[xQ](), (0, dr.b)(this, iQ)[iQ] || ((0, dr.b)(this, Br)[Br] = null, this.deps.unload()), (0, dr.b)(this, ZQ)[ZQ]()
    }

    function cW() {
      (0, dr.b)(this, pQ)[pQ] = !1, this.deps.busyOrModuleChanged()
    }

    function PW() {
      (0, dr.b)(this, TQ)[TQ]((KK => {
        KK.free()
      })), (0, dr.b)(this, KQ)[KQ] = null, (0, dr.b)(this, wQ)[wQ] = null, (0, dr.b)(this, cQ)[cQ] = null
    }

    function uW() {
      var KK;
      const wK = this.deps.coreBuffer();
      return (null === (KK = (0, dr.b)(this, tQ)[tQ]) || void 0 === KK ? void 0 : KK.buffer) !== wK && ((0, dr.b)(this, tQ)[tQ] = new Uint8Array(wK)), (0, dr.b)(this, tQ)[tQ]
    }

    function YW() {
      var KK;
      const wK = this.deps.coreBuffer();
      return (null === (KK = (0, dr.b)(this, RQ)[RQ]) || void 0 === KK ? void 0 : KK.buffer) !== wK && ((0, dr.b)(this, RQ)[RQ] = new Uint32Array(wK, 0, wK.byteLength >>> 2)), (0, dr.b)(this, RQ)[RQ]
    }

    function qW(KK) {
      var wK;
      const iK = KK.buffer;
      return (null === (wK = (0, dr.b)(this, cQ)[cQ]) || void 0 === wK ? void 0 : wK.buffer) !== iK && ((0, dr.b)(this, cQ)[cQ] = new Uint8Array(iK)), (0, dr.b)(this, cQ)[cQ]
    }
    async function gW(KK) {
      await this.deps.staleOr(KK, (() => {
        this.deps.failed(Gr)
      }))
    }

    function IW(KK) {
      const wK = (0, dr.b)(this, KQ)[KQ],
        iK = (0, dr.b)(this, wQ)[wQ];
      if (wK && iK) return (0, dr.b)(this, GQ)[GQ]((() => KK(wK, iK)))
    }

    function LW(KK) {
      if (!(0, dr.b)(this, iQ)[iQ]) try {
        return KK()
      } catch (wK) {
        if (!(0, dr.b)(this, EQ)[EQ](wK)) throw wK;
        return
      }
    }

    function HW(KK) {
      return KK instanceof WebAssembly.RuntimeError && ((0, dr.b)(this, iQ)[iQ] = !0, (0, dr.b)(this, KQ)[KQ] = null, (0, dr.b)(this, wQ)[wQ] = null, (0, dr.b)(this, cQ)[cQ] = null, (0, dr.b)(this, Br)[Br] = null, (0, dr.b)(this, sQ)[sQ] = null, (0, dr.b)(this, ZQ)[ZQ](), (0, dr.b)(this, MQ)[MQ]("trapped"), this.deps.core.u4(0), (0, dr.b)(this, PQ)[PQ].stop(), this.deps.crash(this.deps.markTrapped(KK)), this.deps.failed(Er), !0)
    }
    var hW = iK(54842);
    const NW = new Map([
      ["skyblock", () => iK.e(70).then((() => iK(66059)))]
    ]);

    function bW(KK) {
      const wK = NW.get(KK);
      return wK ? wK().then((() => {
        const wK = (0, hW.e)(KK);
        if (!wK) throw new Error(`${KK}'s replay hook module registered no hook`);
        return wK
      })) : null
    }
    class CW {
      constructor(KK) {
        this.deps = KK, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(KK) {
        if (this.pending.clear(), KK === this.game && null !== this.hook) return void(this.all = !0);
        const wK = ++this.generation;
        this.game = KK, this.hook = null, this.all = !1;
        const iK = this.deps.loadHook(KK);
        null === iK || void 0 === iK || iK.then((KK => {
          wK === this.generation && (this.hook = KK, this.all = !0)
        }), (KK => {
          wK === this.generation && this.deps.onError(KK)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(KK) {
        null === this.hook || this.all || this.pending.set(KK, !0)
      }
      entityInfoChanged(KK) {
        null === this.hook || this.all || this.pending.has(KK) || this.pending.set(KK, !1)
      }
      flush(KK) {
        const {
          hook: wK
        } = this;
        if (null === wK || !KK || !this.all && 0 === this.pending.size) return;
        const iK = this.deps.cmd();
        if (null === iK) return;
        const {
          api: pK
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: KK,
            count: wK
          } = aX(pK, this.ids);
          this.ids = KK;
          for (let iK = 0; iK < wK; iK++) this.pending.set(KK[iK], !0)
        }
        const aK = this.ids = AX(this.ids, this.pending.size);
        let AK = 0;
        for (const QK of this.pending.keys()) aK[AK++] = QK;
        const XK = [],
          VK = XX(pK, aK, AK, ((KK, wK) => {
            null !== wK && XK.push({
              serverId: KK,
              info: wK,
              spawned: !0 === this.pending.get(KK)
            })
          }));
        if (VK) {
          this.pending.clear();
          for (const {
              serverId: KK,
              info: pK,
              spawned: aK
            }
            of XK) try {
            wK(pK, {
              setFacingTolerance: wK => {
                null === wK && aK || hA(iK, KK, wK) || this.pending.set(KK, aK)
              }
            })
          } catch (rK) {
            this.deps.onError(rK)
          }
        }
      }
    }
    var DW = (0, fr.e)("bindings"),
      JW = (0, fr.e)("module"),
      MW = (0, fr.e)("memory"),
      OW = (0, fr.e)("trapped"),
      dW = (0, fr.e)("generation"),
      fW = (0, fr.e)("loading"),
      eW = (0, fr.e)("lend"),
      oW = (0, fr.e)("givenUp"),
      FW = (0, fr.e)("afterSave"),
      ZW = (0, fr.e)("opens"),
      xW = (0, fr.e)("saveAskedAt"),
      yW = (0, fr.e)("unload"),
      zW = (0, fr.e)("dropModule"),
      SW = (0, fr.e)("loadFailed"),
      mW = (0, fr.e)("saveReadsBody"),
      TW = (0, fr.e)("command"),
      GW = (0, fr.e)("call"),
      EW = (0, fr.e)("guard"),
      kW = (0, fr.e)("trapOn");
    class lW {
      constructor(KK) {
        this.deps = KK, Object.defineProperty(this, kW, {
          value: AU
        }), Object.defineProperty(this, EW, {
          value: aU
        }), Object.defineProperty(this, GW, {
          value: pU
        }), Object.defineProperty(this, TW, {
          value: iU
        }), Object.defineProperty(this, mW, {
          get: wU,
          set: void 0
        }), Object.defineProperty(this, SW, {
          value: KU
        }), Object.defineProperty(this, zW, {
          value: BW
        }), Object.defineProperty(this, yW, {
          value: nW
        }), Object.defineProperty(this, DW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, JW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, OW, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, dW, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, fW, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, eW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, oW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, FW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZW, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, xW, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, dr.b)(this, JW)[JW] && null === (0, dr.b)(this, FW)[FW]
      }
      async open(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, dr.b)(this, OW)[OW]) return RK.ud.ModuleTrap;
        let pK = (0, dr.b)(this, DW)[DW];
        if (!pK) {
          const KK = (0, dr.b)(this, dW)[dW];
          (0, dr.b)(this, fW)[fW]++;
          try {
            pK = await this.deps.load()
          } catch (AK) {
            return (0, dr.b)(this, fW)[fW]--, KK !== (0, dr.b)(this, dW)[dW] ? "stopped" : (0, dr.b)(this, SW)[SW](AK, wK)
          }
          if ((0, dr.b)(this, fW)[fW]--, KK !== (0, dr.b)(this, dW)[dW]) return (0, dr.b)(this, DW)[DW] || 0 !== (0, dr.b)(this, fW)[fW] || (0, dr.b)(this, OW)[OW] || this.deps.unload(), "stopped";
          if ((0, dr.b)(this, OW)[OW]) return RK.ud.ModuleTrap;
          const iK = pK.Y5(),
            aK = this.deps.core.o5();
          if (iK !== aK) return (0, dr.b)(this, SW)[SW](new Error(`replay port version ${iK}, the core's ${aK}`), wK);
          (0, dr.b)(this, DW)[DW] = pK
        }
        if (!(0, dr.b)(this, JW)[JW]) {
          const KK = pK;
          if (!(0, dr.b)(this, EW)[EW]((() => {
              (0, dr.b)(this, JW)[JW] = new KK.HwK, (0, dr.b)(this, MW)[MW] = KK.hwK()
            }))) return RK.ud.ModuleTrap
        }
        let aK = !1;
        return (0, dr.b)(this, GW)[GW](((wK, pK) => {
          null !== (0, dr.b)(this, FW)[FW] && wK.step(0, 0);
          const AK = wK.stage(KK.length);
          0 !== AK && (new Uint8Array(pK.buffer, AK, KK.length).set(KK), wK.open(), null !== iK && wK.NwK(iK), (0, dr.b)(this, oW)[oW] = (0, dr.b)(this, eW)[eW], (0, dr.b)(this, FW)[FW] = null, (0, dr.b)(this, ZW)[ZW]++, aK = !0)
        })) ? aK ? "opening" : RK.ud.TooLarge : RK.ud.ModuleTrap
      }
      beforeFrame(KK) {
        const wK = (0, dr.b)(this, JW)[JW],
          iK = (0, dr.b)(this, MW)[MW];
        if (!wK || !iK || null !== (0, dr.b)(this, FW)[FW]) return;
        const {
          core: pK
        } = this.deps, aK = pK.G9(KK);
        if (aK < 0) return;
        const AK = Math.floor(aK);
        let XK, VK;
        try {
          XK = wK.step(AK, aK - AK), VK = wK.gwK()
        } catch (QK) {
          return void(0, dr.b)(this, kW)[kW](QK)
        }
        const rK = pK.W4(1, XK);
        if (0 === rK) {
          const KK = (0, dr.b)(this, GW)[GW]((KK => {
            KK.close()
          }));
          if (!KK) return;
          return (0, dr.b)(this, mW)[mW] ? (0, dr.b)(this, FW)[FW] = "drop" : (0, dr.b)(this, zW)[zW](), void pK.K9(RK.ud.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), rK, XK).set(new Uint8Array(iK.buffer, VK, XK))
      }
      follow(KK) {
        (0, dr.b)(this, TW)[TW]((wK => {
          wK.NwK(KK)
        }))
      }
      play() {
        (0, dr.b)(this, TW)[TW]((KK => {
          KK.play()
        }))
      }
      pause() {
        (0, dr.b)(this, TW)[TW]((KK => {
          KK.pause()
        }))
      }
      seek(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, dr.b)(this, TW)[TW]((iK => {
          iK.seek(KK, wK)
        }))
      }
      setMark(KK, wK) {
        return (0, dr.b)(this, TW)[TW]((iK => {
          iK.bwK(KK, wK)
        }))
      }
      addKeyframe(KK, wK) {
        return (0, dr.b)(this, TW)[TW]((iK => {
          iK.CwK(KK[0], KK[1], KK[2], wK[0], wK[1], wK[2])
        }))
      }
      setKeyframe(KK, wK) {
        return (0, dr.b)(this, TW)[TW]((iK => {
          iK.DwK(KK, wK)
        }))
      }
      moveKeyframe(KK, wK) {
        return (0, dr.b)(this, TW)[TW]((iK => {
          iK.JwK(KK, wK)
        }))
      }
      deleteKeyframes(KK, wK) {
        return (0, dr.b)(this, TW)[TW]((iK => {
          iK.MwK(KK, wK)
        }))
      }
      crop(KK, wK) {
        return null === (0, dr.b)(this, eW)[eW] && (0, dr.b)(this, TW)[TW]((iK => {
          iK.crop(KK, wK)
        }))
      }
      beginSave() {
        const KK = (0, dr.b)(this, xW)[xW];
        if ((0, dr.b)(this, xW)[xW] = null, null !== KK && KK !== (0, dr.b)(this, ZW)[ZW]) return null;
        let wK = 0,
          iK = null;
        if ((0, dr.b)(this, GW)[GW](((KK, pK) => {
            wK = KK.save(), 0 !== wK && (iK = new Uint8Array(pK.buffer, KK.OwK(), KK.dwK()).slice())
          })), 0 === wK || !iK) return null;
        const pK = {
          headLen: wK,
          editState: iK,
          givenUp: () => (0, dr.b)(this, oW)[oW] === pK,
          head: (KK, wK) => {
            if ((0, dr.b)(this, eW)[eW] !== pK || !(0, dr.b)(this, mW)[mW]) return null;
            let iK = null;
            return (0, dr.b)(this, GW)[GW](((pK, aK) => {
              const AK = pK.fwK();
              0 !== AK && KK >= 0 && wK >= 0 && KK + wK <= AK && (iK = new Uint8Array(aK.buffer, pK.ewK() + KK, wK))
            })), iK
          },
          end: () => {
            if ((0, dr.b)(this, eW)[eW] !== pK) return;
            (0, dr.b)(this, eW)[eW] = null, (0, dr.b)(this, oW)[oW] = null, (0, dr.b)(this, GW)[GW]((KK => {
              KK.owK()
            }));
            const KK = (0, dr.b)(this, FW)[FW];
            (0, dr.b)(this, FW)[FW] = null, "unload" === KK ? (0, dr.b)(this, yW)[yW]() : "drop" === KK && (0, dr.b)(this, zW)[zW]()
          }
        };
        return (0, dr.b)(this, eW)[eW] = pK, pK
      }
      askSave() {
        (0, dr.b)(this, xW)[xW] = (0, dr.b)(this, ZW)[ZW]
      }
      setSpeed(KK) {
        (0, dr.b)(this, TW)[TW]((wK => {
          wK.FwK(KK)
        }))
      }
      setCameraMode(KK) {
        (0, dr.b)(this, TW)[TW]((wK => {
          wK.ZwK(KK)
        }))
      }
      close() {
        (0, dr.b)(this, TW)[TW]((KK => {
          KK.close()
        }))
      }
      stop() {
        (0, dr.b)(this, dW)[dW]++, (0, dr.b)(this, mW)[mW] && ((0, dr.b)(this, GW)[GW]((KK => {
          KK.close()
        })), (0, dr.b)(this, JW)[JW]) ? (0, dr.b)(this, FW)[FW] = "unload" : (0, dr.b)(this, yW)[yW]()
      }
    }

    function nW() {
      (0, dr.b)(this, zW)[zW](), (0, dr.b)(this, OW)[OW] || ((0, dr.b)(this, DW)[DW] = null, this.deps.unload())
    }

    function BW() {
      (0, dr.b)(this, GW)[GW]((KK => {
        KK.free()
      })), (0, dr.b)(this, JW)[JW] = null, (0, dr.b)(this, MW)[MW] = null
    }
    async function KU(KK, wK) {
      return await this.deps.staleOr(KK, (() => {}), {
        beforeReload: wK
      }) ? "reloading" : RK.ud.ModuleLoad
    }

    function wU() {
      return null !== (0, dr.b)(this, eW)[eW] && (0, dr.b)(this, oW)[oW] !== (0, dr.b)(this, eW)[eW]
    }

    function iU(KK) {
      return null === (0, dr.b)(this, FW)[FW] && (0, dr.b)(this, GW)[GW](KK)
    }

    function pU(KK) {
      const wK = (0, dr.b)(this, JW)[JW],
        iK = (0, dr.b)(this, MW)[MW];
      return !(!wK || !iK) && (0, dr.b)(this, EW)[EW]((() => {
        KK(wK, iK)
      }))
    }

    function aU(KK) {
      if ((0, dr.b)(this, OW)[OW]) return !1;
      try {
        return KK(), !0
      } catch (wK) {
        return (0, dr.b)(this, kW)[kW](wK), !1
      }
    }

    function AU(KK) {
      if (!(KK instanceof WebAssembly.RuntimeError)) throw KK;
      (0, dr.b)(this, OW)[OW] = !0, (0, dr.b)(this, JW)[JW] = null, (0, dr.b)(this, MW)[MW] = null, (0, dr.b)(this, DW)[DW] = null, this.deps.crash(this.deps.markTrapped(KK)), this.deps.core.K9(RK.ud.ModuleTrap)
    }
    var XU = iK(10349),
      VU = iK(44853);
    const rU = "[bloxd-wasm-client]";
    const QU = String(Wr);

    function WU(KK) {
      return null === KK || KK === QU ? void 0 : KK
    }

    function UU(KK) {
      var wK, iK, pK, aK, AK, XK, VK;
      switch (KK.what) {
        case RK.Ed.FlyingText: {
          let wK;
          try {
            wK = JSON.parse(KK.contentJson)
          } catch (QK) {
            return void console.warn(`${rU} a replay's flying text isn't JSON`, QK)
          }
          rK.m.OU("forceFlyingMiddleMessage", {
            content: wK,
            pp: KK.pp,
            angle: KK.angle,
            ap: KK.ap
          });
          break
        }
        case RK.Ed.PlayerKilled:
          (0, VU.f)({
            kind: "killed",
            body: {
              deadEId: null !== (wK = WU(KK.dead)) && void 0 !== wK ? wK : "",
              killerEId: WU(KK.killer),
              withItem: null !== (iK = KK.withItem) && void 0 !== iK ? iK : "",
              killstreak: KK.killstreak
            }
          });
          break;
        case RK.Ed.Killfeed:
          (0, VU.f)({
            kind: "custom",
            body: {
              killer: {
                eId: WU(KK.killerId),
                name: null !== (pK = KK.killerName) && void 0 !== pK ? pK : void 0,
                colour: null !== (aK = KK.killerColour) && void 0 !== aK ? aK : void 0
              },
              victim: {
                eId: WU(KK.victimId),
                name: null !== (AK = KK.victimName) && void 0 !== AK ? AK : void 0,
                colour: null !== (XK = KK.victimColour) && void 0 !== XK ? XK : void 0
              },
              withItem: null !== (VK = KK.withItem) && void 0 !== VK ? VK : ""
            }
          })
      }
    }
    const vU = "[bloxd-wasm-client]";

    function sU(KK) {
      if (void 0 === KK || null === KK || "" === KK) return null;
      const wK = Number(KK);
      return Number.isInteger(wK) && wK > Wr && wK <= 2147483647 ? wK : null
    }

    function jU(KK) {
      return {
        id: sU(KK.eId),
        name: "string" === typeof KK.name ? KK.name : null,
        colour: "string" === typeof KK.colour ? KK.colour : null
      }
    }

    function tU(KK) {
      const wK = (0, Yr.g)(vX.Qc.PlayerKilled, (wK => {
          var iK, pK;
          const aK = (0, ur.i)(wK);
          if (!(0, ur.e)(aK)) return;
          const {
            deadEId: AK,
            killerEId: XK,
            withItem: VK,
            killstreak: rK
          } = aK;
          KK.recordPlayerKilled(null !== (iK = sU(AK)) && void 0 !== iK ? iK : Wr, null !== (pK = sU(XK)) && void 0 !== pK ? pK : Wr, "number" === typeof rK ? rK : 0, "string" === typeof VK ? VK : "")
        })),
        iK = (0, Yr.g)(vX.Qc.CustomKillfeed, (wK => {
          const iK = (0, ur.i)(wK);
          if (!(0, ur.e)(iK) || !(0, ur.e)(iK.killer) || !(0, ur.e)(iK.victim)) return;
          const {
            killer: pK,
            victim: aK,
            withItem: AK
          } = iK;
          KK.recordKillfeed(jU(pK), jU(aK), "string" === typeof AK ? AK : null)
        }));
      return () => {
        wK(), iK()
      }
    }

    function RU(KK) {
      let wK = null;
      const iK = () => {
        const {
          enableClipping: iK,
          clipDurationSeconds: pK
        } = Ep.e.get("clientEscMenuOptions"), aK = `${iK}:${pK}`;
        aK !== wK && (wK = aK, KK.recorder.setPrefs(iK, pK))
      };
      return iK(), (0, rK.o)("appManagerUpdated|clientEscMenuOptions", iK)
    }

    function cU(KK) {
      return !0 === KK.get("canRecordReplays")
    }

    function PU(KK) {
      return !1 === KK.get("canRecordReplays")
    }
    const uU = "replayModule",
      YU = "recorderModule",
      qU = 64 << 20;

    function gU(KK, wK, iK) {
      return function() {
        return KK.isStopped ? iK : wK(...arguments)
      }
    }
    const IU = {
      open: () => Promise.reject(new Error(BV.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function LU() {
      return iK.e(92).then((() => iK(66039)))
    }

    function HU(KK) {
      (0, BV.f)({
        text: KK,
        type: "Error"
      })
    }
    class hU {
      constructor(KK) {
        this.deps = KK, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: wK,
          api: pK,
          core: aK
        } = KK, AK = () => KK.memory().buffer, VK = () => wK.isStopped ? null : wK.rings.cmd, rK = gU(wK, ((KK, wK) => aK.W4(KK, wK)), 0), QK = () => aK.o5();
        let WK = null;
        this.replay = new lW({
          core: {
            G9: gU(wK, (KK => aK.G9(KK)), -1),
            W4: rK,
            o5: QK,
            K9: gU(wK, (KK => {
              aK.K9(KK)
            }), void 0)
          },
          coreBuffer: AK,
          load: async () => (WK = await iK.e(93).then((() => iK(66049))), WK.loadReplayModule()),
          unload: () => {
            var KK;
            null === (KK = WK) || void 0 === KK || KK.unloadReplayModule()
          },
          markTrapped: KK => WK ? WK.markReplayTrapped(KK) : new Error(String(KK)),
          staleOr: (wK, iK, pK) => KK.staleOr(uU, wK, iK, pK),
          crash: wK => {
            KK.reportFault(uU, wK)
          }
        });
        let UK = null;
        const vK = () => {
          var KK, wK;
          return null !== (KK = null === (wK = UK) || void 0 === wK ? void 0 : wK.recorderMemoryBytes()) && void 0 !== KK ? KK : 0
        };
        this.recorder = new kQ({
          core: {
            u4: gU(wK, (KK => aK.u4(KK)), 0),
            q4: gU(wK, (KK => aK.q4(KK)), 0),
            W4: rK,
            o5: QK
          },
          coreCommand: (KK, wK) => {
            var iK, pK;
            return null !== (iK = null === (pK = VK()) || void 0 === pK ? void 0 : pK.writeCmd(KK, 0, wK)) && void 0 !== iK && iK
          },
          coreBuffer: AK,
          load: async () => (UK = await LU(), UK.loadRecorderModule()),
          prefetch: () => {
            LU().then((KK => KK.prefetchRecorderModule())).catch((KK => {
              console.warn(`${vU} the recorder module didn't prefetch, so a save loads it:`, KK)
            }))
          },
          unload: () => {
            var KK;
            null === (KK = UK) || void 0 === KK || KK.unloadRecorderModule()
          },
          markTrapped: KK => UK ? UK.markRecorderTrapped(KK) : new Error(String(KK)),
          memoryBytes: vK,
          staleOr: (wK, iK) => KK.staleOr(YU, wK, iK),
          crash: wK => {
            KK.reportFault(YU, wK)
          },
          allowed: () => cU(KK.options),
          loadsAhead: () => !PU(KK.options) && (0, ir.e)(),
          loaded: (KK, wK, iK) => {
            (0, kV.M)({
              cause: KK,
              phase: wK,
              ms: iK
            })
          },
          failed: KK => {
            this.runtime.recorder.stopped(), HU(KK)
          },
          events: (KK, wK) => {
            this.runtime.recorderEvents(KK, wK)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: HU,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            tK()
          }
        });
        const sK = new Qr({
          core: {
            vKK: gU(wK, (KK => aK.vKK(KK)), 0),
            I3: gU(wK, (() => {
              aK.I3()
            }), void 0),
            Wj: gU(wK, (() => aK.Wj()), 0),
            W8: gU(wK, (() => aK.W8()), 0)
          },
          buffer: AK,
          apiView: () => pK.apiView,
          cmd: VK,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new CW({
          api: pK,
          cmd: VK,
          loadHook: bW,
          onError: KK => {
            console.warn(`${vU} the recorded game's replay hooks:`, KK)
          }
        });
        let jK = null;
        const tK = () => {
            var KK;
            const wK = (0, pr.g)(RK.recorder.current, this.recorder.busy, vK()),
              iK = null !== (KK = null === wK || void 0 === wK ? void 0 : wK.recState) && void 0 !== KK ? KK : null;
            iK !== jK && (jK = iK, (0, wr.Y)())
          },
          RK = new Pr({
            client: sK,
            buffer: AK,
            setHoldDraws: KK => {
              wK.setHoldDraws(KK)
            },
            notify: BV.f,
            onRecorderState: () => {
              var KK;
              null === (KK = (0, pr.n)()) || void 0 === KK || KK.recorderChanged(), tK()
            },
            onViewerChange: () => {
              var KK;
              null === (KK = (0, pr.n)()) || void 0 === KK || KK.viewerChanged()
            },
            onReplayOption: wK => {
              ! function(KK, wK) {
                var iK, pK;
                const aK = vX.Ub[wK.key];
                if (void 0 === aK) return;
                let AK = null !== (iK = wK.value) && void 0 !== iK ? iK : JSON.parse(JSON.stringify(null !== (pK = XU.d[aK]) && void 0 !== pK ? pK : null));
                if (null !== wK.value && wK.key < vX.xc.Environment && "string" === typeof AK) try {
                  AK = JSON.parse(AK)
                } catch (XK) {
                  return void console.warn(`${rU} a replay's ${aK} isn't JSON`, XK)
                }
                KK.applyNewClientOptions({
                  [aK]: AK
                })
              }(KK.options, wK)
            },
            onReplayUiEvent: UU,
            onReplayOpened: wK => {
              this.entityHooks.opened((0, XK.yb)(wK)), KK.replayShaderPack(wK)
            },
            meshPending: () => {
              var KK, iK;
              return null !== (KK = null === (iK = wK.lastHeader) || void 0 === iK ? void 0 : iK.renderPending) && void 0 !== KK ? KK : 0
            },
            viewerOpen: Kr.b,
            download: KK => {
              (0, lV.o)(KK)
            },
            canDownload: lV.l
          });
        this.runtime = RK, pK.replay = RK.sink, (0, pr.y)(RK, {
          memoryBytes: vK,
          busy: () => this.recorder.busy
        });
        const cK = new Ir({
          live: () => {
            var KK;
            return !wK.isStopped && !0 === (null === (KK = RK.currentViewer) || void 0 === KK ? void 0 : KK.inPlayback)
          },
          cmd: VK,
          dragScale: Mr
        });
        var PK, uK, YK;
        this.freecam = cK, (0, pr.v)(cK), this.recordedOptions = function(KK, wK) {
          const iK = vX.Ub,
            pK = iK.map(((iK, pK) => wK.subscribe(iK, (wK => {
              KK.setOption(pK, wK)
            }))));
          return {
            sendAll() {
              KK.setAllOptions(iK.map((KK => wK.get(KK))))
            },
            stop() {
              for (const KK of pK) KK()
            }
          }
        }(RK.recorder, KK.options), this.stops = [(0, IX.k)((KK => {
          cK.flush();
          try {
            this.replay.beforeFrame(KK)
          } catch (wK) {
            this.deps.reportFault("replayFrame", wK)
          }
        })), (0, IX.u)(((KK, wK) => {
          try {
            this.recorder.afterFrame(), wK && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (iK) {
            this.deps.reportFault("recorderFrame", iK)
          }
          try {
            RK.afterFrame(KK)
          } catch (iK) {
            this.deps.reportFault("replayRuntime", iK)
          }
        })), RU(RK), (PK = KK.options, uK = () => {
          this.recorder.gateOpened()
        }, YK = () => {
          this.recorder.gateClosed()
        }, PK.subscribe("canRecordReplays", (() => {
          cU(PK) ? uK() : PU(PK) && YK()
        }))), () => {
          this.recordedOptions.stop()
        }, tU(RK.recorder), (0, qr.i)((KK => {
          let {
            action: wK,
            down: iK
          } = KK;
          var pK;
          iK && (null === (pK = (0, pr.n)()) || void 0 === pK || pK.keyDown(wK))
        }))];
        const qK = () => {
          const KK = RK.currentViewer;
          return !0 === (null === KK || void 0 === KK ? void 0 : KK.isOpen) ? KK : null
        };
        (0, nV.d)({
          open: (KK, wK) => this.open(KK, wK),
          replayKey: () => {
            var KK, wK;
            return null !== (KK = null === (wK = qK()) || void 0 === wK ? void 0 : wK.id) && void 0 !== KK ? KK : null
          },
          maxBytes: qU,
          saveRefusal: () => {
            var KK, wK;
            return null !== (KK = null === (wK = qK()) || void 0 === wK ? void 0 : wK.saveRefusal) && void 0 !== KK ? KK : null
          },
          encode: () => {
            var KK, wK;
            return null !== (KK = null === (wK = qK()) || void 0 === wK ? void 0 : wK.save()) && void 0 !== KK ? KK : Promise.resolve(null)
          },
          fileHandle: () => {
            var KK, wK;
            return null !== (KK = null === (wK = RK.currentViewer) || void 0 === wK ? void 0 : wK.fileHandle) && void 0 !== KK ? KK : null
          },
          markSaved: (KK, wK) => {
            var iK;
            null === (iK = RK.currentViewer) || void 0 === iK || iK.markSaved(KK, wK)
          }
        })
      }
      netEvent(KK) {
        if ("connection" === KK.type)
          if (KK.phase === RK.K.Activated) {
            this.activeConn = KK.conn;
            const wK = this.deps.sessionInfo(KK.conn);
            null !== wK && (this.runtime.activated({
              lobbyType: (0, JK.q)(wK.lobbyName),
              gameNameWithVariation: wK.gameNameWithVariation,
              lobbyName: wK.lobbyName
            }), this.recordedOptions.sendAll())
          } else KK.phase !== RK.K.Left && KK.phase !== RK.K.Closed || KK.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const KK of this.stops) KK();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, pr.p)() === this.runtime && (0, pr.y)(null), (0, pr.o)() === this.freecam && (0, pr.v)(null), (0, nV.d)(IU), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(KK, wK) {
        const {
          running: iK
        } = this.deps;
        if (iK.isStopped) throw new Error(BV.d.coreStopped.text);
        if (KK.byteLength > qU) throw new Error(BV.d.cantOpen.text);
        const pK = performance.now();
        let aK;
        try {
          aK = await async function(KK) {
            const wK = await KK.loadViewer();
            return wK.inPlayback || (0, IX.E)().leaveGame(null), wK
          }(this.runtime)
        } catch (AK) {
          throw console.warn(`${vU} the replay viewer didn't load`, AK), new Error(BV.d.viewerLoadFailed.text)
        }
        if (iK.isStopped) throw new Error(BV.d.coreStopped.text);
        await aK.open(KK, wK), (0, kV.O)(performance.now() - pK)
      }
    }
    var NU = iK(42084),
      bU = iK(42159),
      CU = iK(44704),
      DU = iK(44808),
      JU = iK(4155),
      MU = iK(44737);
    class OU extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class dU extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${CU.e} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function fU(KK) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const wK = URL.createObjectURL(new Blob([KK], {
        type: "text/javascript"
      }));
      let iK;
      try {
        iK = new Worker(wK)
      } catch (pK) {
        throw URL.revokeObjectURL(wK), pK
      }
      return {
        worker: iK,
        stop: () => {
          iK.terminate(), URL.revokeObjectURL(wK)
        }
      }
    }
    const eU = new class {
        constructor() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fU;
          this.start = KK, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(KK, wK) {
          return new Promise(((iK, pK) => {
            let aK;
            try {
              var AK;
              aK = null !== (AK = this.running) && void 0 !== AK ? AK : this.started()
            } catch (rK) {
              return void pK(rK)
            }
            const XK = this.nextJob++;
            this.jobs.set(XK, {
              resolve: iK,
              reject: pK
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const VK = KK.slice();
            aK.worker.postMessage({
              job: XK,
              png: VK.buffer,
              maxSide: wK
            }, [VK.buffer])
          }))
        }
        started() {
          const KK = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return KK.worker.onmessage = KK => {
            this.answered(KK.data)
          }, KK.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, KK.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = KK, KK
        }
        answered(KK) {
          const wK = null !== KK && void 0 !== KK ? KK : {},
            iK = "number" === typeof wK.job ? this.jobs.get(wK.job) : void 0;
          if (void 0 === iK) return;
          this.jobs.delete(wK.job);
          const {
            width: pK,
            height: aK,
            texels: AK
          } = wK;
          "number" === typeof pK && "number" === typeof aK && AK instanceof Uint8Array && AK.length === pK * aK && pK > 0 ? iK.resolve({
            texels: AK,
            width: pK,
            height: aK
          }) : iK.reject(new Error("string" === typeof wK.error ? wK.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(KK) {
          const wK = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const iK = [...this.jobs.values()];
          this.jobs.clear();
          for (const pK of iK) pK.reject(null !== KK && void 0 !== KK ? KK : new Error("the R8 texels worker stopped"));
          null === wK || void 0 === wK || wK.stop()
        }
      },
      oU = {
        takes: CU.z,
        decode: (KK, wK) => eU.decode(KK, wK),
        register: KK => {
          let {
            texels: wK,
            width: iK,
            height: pK
          } = KK;
          return (0, CU.t)(wK, iK, pK)
        }
      },
      FU = new Set;

    function ZU(KK, wK) {
      const iK = wK instanceof Error ? wK.message : String(wK);
      !FU.has(iK) && FU.size < 4 && (FU.add(iK), console.warn(`skyTexels: ${KK} didn't decode to R8 texels; the stars load as bitmaps`, wK))
    }
    const xU = [1e3, 3e3, 9e3];
    class yU {
      constructor(KK) {
        this.host = KK, this.sets = new Map, this.table = [], this.generation = 0, this.Ij = !1
      }
      onEvent(KK) {
        const wK = function(KK) {
          if (KK.byteLength !== RK.Nd) return null;
          const wK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength);
          return {
            want: wK.getUint16(0, !0),
            release: wK.getUint16(2, !0)
          }
        }(KK);
        wK && !this.Ij && (wK.release !== RK.Od && this.release(wK.release), wK.want !== RK.Od && this.want(wK.want))
      }
      reset(KK) {
        if (!this.Ij) {
          for (const [KK, wK] of this.sets) "ready" === wK.state && this.releaseAll(wK.distinct), this.sets.delete(KK);
          this.table = KK, this.generation++
        }
      }
      dispose() {
        if (this.Ij) return;
        this.Ij = !0, this.generation++, this.table = [];
        const KK = [...this.sets.values()];
        this.sets.clear();
        let wK = null;
        for (const pK of KK)
          for (const KK of "ready" === pK.state ? pK.distinct : []) try {
            this.host.yE(KK)
          } catch (iK) {
            wK ??= {
              error: iK
            }
          }
        if (wK) throw wK.error
      }
      isReady(KK) {
        var wK;
        return "ready" === (null === (wK = this.sets.get(KK)) || void 0 === wK ? void 0 : wK.state)
      }
      want(KK) {
        const wK = this.sets.get(KK);
        if ("loading" === (null === wK || void 0 === wK ? void 0 : wK.state)) return wK.wanted = !0, void this.capAnswer(KK, wK);
        if ("ready" === (null === wK || void 0 === wK ? void 0 : wK.state)) return void this.host.sendReady(SU(KK, wK.images, wK.size));
        const iK = this.table[KK];
        if (!iK || 1 !== iK.urls.length && iK.urls.length !== vX.Lc.CubeFaces) return this.host.sendReady(mU(KK)), void this.host.onLoadFailed(KK, "", new Error(`no image set ${KK}`));
        const pK = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(KK, pK), this.load(KK, iK, pK, this.generation, 0), this.capAnswer(KK, pK)
      }
      capAnswer(KK, wK) {
        this.host.wait(4e3, (() => {
          this.sets.get(KK) === wK && wK.wanted && this.host.sendReady(mU(KK))
        }))
      }
      load(KK, wK, iK, pK, aK) {
        const AK = [...new Set(wK.urls)];
        Promise.allSettled(AK.map((KK => this.host.loadImage(KK, wK)))).then((XK => {
          const VK = XK.flatMap((KK => "fulfilled" === KK.status ? [KK.value] : [])),
            rK = pK === this.generation && this.sets.get(KK) === iK,
            QK = XK.findIndex((KK => "rejected" === KK.status));
          if (!rK || !iK.wanted) return this.Ij ? void this.releaseAfterDispose(VK.map(zU)) : (this.releaseAll(VK.map(zU)), void(rK && this.sets.delete(KK)));
          QK < 0 ? this.loaded(KK, wK, AK, VK) : (this.releaseAll(VK.map(zU)), this.host.sendReady(mU(KK)), aK < xU.length ? this.host.wait(xU[aK], (() => {
            pK === this.generation && this.sets.get(KK) === iK && (iK.wanted ? this.load(KK, wK, iK, pK, aK + 1) : this.sets.delete(KK))
          })) : (this.sets.delete(KK), this.host.onLoadFailed(KK, AK[QK], XK[QK].reason)))
        }))
      }
      loaded(KK, wK, iK, pK) {
        const [aK] = pK, AK = [aK.width, aK.height], XK = pK.every((KK => KK.width === AK[0] && KK.height === AK[1])), VK = wK.urls.length === vX.Lc.CubeFaces;
        if (!XK || AK[0] <= 0 || AK[1] <= 0 || AK[0] > 65535 || AK[1] > 65535 || VK && AK[0] !== AK[1]) {
          this.releaseAll(pK.map(zU)), this.sets.delete(KK), this.host.sendReady(mU(KK));
          const iK = pK.map((KK => `${KK.width}x${KK.height}`));
          return void this.host.onLoadFailed(KK, wK.urls[0], new Error(`set ${KK}'s images can't make its texture: ${iK.join(", ")}`))
        }
        const rK = wK.urls.map((KK => pK[iK.indexOf(KK)].id)),
          QK = pK.map(zU);
        this.sets.set(KK, {
          state: "ready",
          images: rK,
          distinct: QK,
          size: AK
        }), this.host.sendReady(SU(KK, rK, AK))
      }
      release(KK) {
        const wK = this.sets.get(KK);
        "loading" === (null === wK || void 0 === wK ? void 0 : wK.state) ? wK.wanted = !1: "ready" === (null === wK || void 0 === wK ? void 0 : wK.state) && (this.releaseAll(wK.distinct), this.sets.delete(KK))
      }
      releaseAll(KK) {
        for (const wK of KK) this.host.yE(wK)
      }
      releaseAfterDispose(KK) {
        for (const wK of KK) try {
          this.host.yE(wK)
        } catch {}
      }
    }

    function zU(KK) {
      return KK.id
    }

    function SU(KK, wK, iK) {
      const pK = new Uint8Array(vX.Lc.SkyImagesReadyBytes),
        aK = new DataView(pK.buffer);
      return aK.setUint16(0, KK, !0), aK.setUint16(2, wK.length, !0), aK.setUint16(4, iK[0], !0), aK.setUint16(6, iK[1], !0), wK.slice(0, vX.Lc.CubeFaces).forEach(((KK, wK) => {
        aK.setUint32(8 + 4 * wK, KK, !0)
      })), pK
    }

    function mU(KK) {
      const wK = new Uint8Array(vX.Lc.SkyImagesReadyBytes),
        iK = new DataView(wK.buffer);
      return iK.setUint16(0, KK, !0), iK.setUint16(2, vX.Lc.Failed, !0), wK
    }
    const TU = new class {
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
      request(KK, wK) {
        let {
          downloads: iK = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((pK, aK) => {
          const AK = {
              resolve: pK,
              reject: aK
            },
            XK = this.byKey.get(KK);
          if (void 0 !== XK) {
            var VK;
            const wK = XK.request,
              pK = iK && (null !== (VK = this.olderByKey.get(KK)) && void 0 !== VK ? VK : 0) >= 1;
            if ("waiting" === XK.state || "running" === XK.state || pK) return XK.request = AK, void(null === wK || void 0 === wK || wK.reject(new OU));
            XK.request = null, XK.older = !0, this.countOlder(KK, 1), null === wK || void 0 === wK || wK.reject(new OU)
          }
          const rK = {
            key: KK,
            state: "waiting",
            make: wK,
            request: AK,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(KK, rK), this.waiting.push(rK), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(KK) {
        let wK;
        KK.state = "running", this.inSlots.add(KK), KK.slotTimer = setTimeout((() => {
          KK.slotTimer = null, KK.state = "overdue", this.freeOverdueSlots()
        }), MU.e), KK.abandonTimer = setTimeout((() => {
          KK.abandonTimer = null, this.leave(KK), KK.state = "abandoned";
          const wK = KK.request;
          KK.request = null, null === wK || void 0 === wK || wK.reject(new dU), this.freeOverdueSlots()
        }), CU.e);
        try {
          wK = KK.make()
        } catch (iK) {
          wK = Promise.reject(iK)
        }
        wK.then((wK => {
          this.settle(KK, wK, null)
        }), (wK => {
          this.settle(KK, null, wK)
        }))
      }
      leave(KK) {
        this.inSlots.delete(KK), "hung" === KK.state && this.hung--
      }
      countOlder(KK, wK) {
        var iK;
        const pK = (null !== (iK = this.olderByKey.get(KK)) && void 0 !== iK ? iK : 0) + wK;
        pK > 0 ? this.olderByKey.set(KK, pK) : this.olderByKey.delete(KK)
      }
      freeOverdueSlots() {
        for (const KK of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === KK.state && (this.inSlots.delete(KK), KK.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(KK, wK, iK) {
        for (const AK of [KK.slotTimer, KK.abandonTimer]) null !== AK && clearTimeout(AK);
        KK.slotTimer = null, KK.abandonTimer = null, this.leave(KK), KK.older && this.countOlder(KK.key, -1);
        const pK = this.byKey.get(KK.key);
        pK === KK && this.byKey.delete(KK.key);
        const aK = KK.request;
        if (KK.request = null, null === wK) null === aK || void 0 === aK || aK.reject(iK);
        else if (null !== aK) aK.resolve(wK);
        else if (void 0 !== pK && pK !== KK && null !== pK.request) {
          const iK = pK.request;
          pK.request = null, "waiting" === pK.state && (this.waiting.splice(this.waiting.indexOf(pK), 1), this.byKey.delete(KK.key)), iK.resolve(wK)
        } else wK.close();
        this.freeOverdueSlots()
      }
    };
    async function GU(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oU;
      const {
        orientation: pK
      } = wK;
      let aK, AK;
      try {
        aK = await (0, JU.G)(KK)
      } catch (VK) {
        throw new CU.f("fetch", KK, {
          cause: VK
        })
      }
      if (!0 === wK.r8 && "none" === pK && iK.takes()) {
        const wK = await async function(KK, wK, iK, pK) {
          let aK;
          try {
            aK = await pK.decode(KK, iK)
          } catch (XK) {
            return ZU(wK, XK), null
          }
          const AK = pK.register(aK);
          return null === AK ? (ZU(wK, new Error("the renderer no longer takes R8 texels")), null) : {
            id: AK,
            width: aK.width,
            height: aK.height
          }
        }(aK, KK, 1024, iK);
        if (null !== wK) return wK
      }
      try {
        AK = await TU.request({}, (() => kU(aK, pK)))
      } catch (VK) {
        throw new CU.f("decode", KK, {
          cause: VK
        })
      }
      const XK = aK.byteLength <= AK.width * AK.height * 4 ? aK : null;
      return {
        id: (0, CU.r)(AK, null !== XK && void 0 !== XK ? XK : new Uint8Array(0), EU(XK, KK, pK), KK),
        width: AK.width,
        height: AK.height
      }
    }

    function EU(KK, wK, iK) {
      const pK = {};
      return () => TU.request(pK, (async () => kU(null !== KK && void 0 !== KK ? KK : await (0, JU.G)(wK), iK)), {
        downloads: null === KK
      })
    }
    async function kU(KK, wK) {
      const iK = new Blob([KK.slice()]);
      let pK = await createImageBitmap(iK, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: wK
      });
      const aK = 1024 / Math.max(pK.width, pK.height);
      if (aK < 1) {
        const KK = pK;
        try {
          pK = await createImageBitmap(KK, {
            resizeWidth: Math.max(1, Math.round(KK.width * aK)),
            resizeHeight: Math.max(1, Math.round(KK.height * aK)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          KK.close()
        }
      }
      return pK
    }
    var lU = iK(3196),
      nU = iK(39405),
      BU = (iK(929), iK(6633));
    const Kv = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function wv(KK) {
      return KK.map((KK => KK.replace(Kv, "/textures/skyBoxes/$1/1024/$2")))
    }
    const iv = lU.e.length,
      pv = new Set([...lU.e, "earth"]);

    function av(KK) {
      const wK = [],
        iK = [],
        pK = (KK, pK) => {
          if ("custom" === pK.type) {
            iK.push({
              id: KK,
              kind: vX.Lc.KindCustom,
              set: wK.length,
              earth: null
            });
            const aK = [pK.px, pK.py, pK.pz, pK.nx, pK.ny, pK.nz];
            wK.push({
              urls: wv(aK),
              orientation: "none"
            })
          } else iK.push({
            id: KK,
            kind: vX.Lc.KindEarth,
            set: 0,
            earth: pK
          })
        };
      lU.e.forEach(((wK, iK) => {
        var aK;
        pK(iK, null !== (aK = Av(KK[wK])) && void 0 !== aK ? aK : nU.q[wK])
      }));
      const aK = Av(KK.earth);
      "earth" === (null === aK || void 0 === aK ? void 0 : aK.type) && pK(iv, aK);
      const AK = new TextEncoder,
        XK = [],
        VK = [];
      for (const [sK, jK] of Object.entries(KK)) {
        const KK = pv.has(sK) ? null : Av(jK);
        if (null === KK) continue;
        const wK = AK.encode(sK);
        wK.length > 255 ? VK.push(`Ignoring texture pack skybox ${sK}, whose name is over 255 bytes`) : XK.length === vX.Lc.MaxAdded ? VK.push(`Ignoring texture pack skybox ${sK}, past the ${vX.Lc.MaxAdded} skies a pack can add`) : (XK.push(wK), pK(vX.Lc.AddedId, KK))
      }
      const rK = wK.length;
      wK.push({
        urls: nU.f.map((KK => nU.j + KK)),
        orientation: "none",
        r8: !0
      }), wK.push({
        urls: [nU.n],
        orientation: "flipY"
      }), wK.push({
        urls: [nU.b],
        orientation: "flipY"
      });
      const QK = vX.Lc.SkyTableHeaderBytes + iK.length * vX.Lc.SkyTableEntryBytes,
        WK = new Uint8Array(QK + XK.reduce(((KK, wK) => KK + 1 + wK.length), 0)),
        UK = new DataView(WK.buffer);
      UK.setUint16(0, rK, !0), UK.setUint16(2, rK + 1, !0), UK.setUint16(4, rK + 2, !0), UK.setUint16(6, iK.length, !0), iK.forEach(((KK, wK) => {
        const iK = vX.Lc.SkyTableHeaderBytes + wK * vX.Lc.SkyTableEntryBytes;
        UK.setUint16(iK, KK.id, !0), UK.setUint8(iK + 2, KK.kind);
        const pK = iK + 4;
        KK.earth ? function(KK, wK, iK) {
          const pK = KK;
          let aK = 0,
            AK = 0;
          for (const [XK, VK] of Xv) {
            const KK = pK[XK];
            "number" === typeof KK && Number.isFinite(KK) && (wK.setFloat32(iK + 4 * VK, KK, !0), aK |= 1 << VK)
          }
          for (const [XK, VK, rK] of Vv) {
            const KK = pK[XK];
            Array.isArray(KK) && 3 === KK.length && KK.every((KK => "number" === typeof KK && Number.isFinite(KK))) && (KK.forEach(((KK, pK) => {
              wK.setFloat32(iK + rK + 4 * pK, KK, !0)
            })), aK |= VK)
          }
          rv.forEach(((KK, AK) => {
            let [XK, VK] = KK;
            const rK = pK[XK];
            "number" === typeof rK && Number.isFinite(rK) && (wK.setFloat32(iK + vX.R.CameraOffsetAt + 4 * AK, rK, !0), aK |= VK)
          }));
          for (const [XK, VK] of Qv) {
            const KK = pK[XK];
            null !== KK && void 0 !== KK && (aK |= VK, KK && (AK |= VK >>> 14))
          }
          wK.setUint32(iK + vX.R.PresentAt, aK, !0), wK.setUint8(iK + vX.R.FlagsAt, AK)
        }(KK.earth, UK, pK) : UK.setUint16(pK, KK.set, !0)
      }));
      let vK = QK;
      for (const sK of XK) WK[vK] = sK.length, WK.set(sK, vK + 1), vK += 1 + sK.length;
      return {
        payload: WK,
        sets: wK,
        leftOut: VK
      }
    }

    function Av(KK) {
      if ("object" !== typeof KK || null === KK) return null;
      const wK = KK;
      if ("earth" === wK.type) return KK;
      return "custom" === wK.type && ["px", "py", "pz", "nx", "ny", "nz"].every((KK => {
        const iK = wK[KK];
        return "string" === typeof iK && iK.length > 0
      })) ? KK : null
    }
    const Xv = [
        ["inclination", vX.R.Inclination],
        ["turbidity", vX.R.Turbidity],
        ["luminance", vX.R.Luminance],
        ["rayleigh", vX.R.Rayleigh],
        ["mieCoefficient", vX.R.MieCoefficient],
        ["mieDirectionalG", vX.R.MieDirectionalG],
        ["distance", vX.R.Distance],
        ["azimuth", vX.R.Azimuth]
      ],
      Vv = [
        ["sunPosition", vX.R.SunPosition, vX.R.SunPositionAt],
        ["up", vX.R.Up, vX.R.UpAt],
        ["vertexTint", vX.R.VertexTint, vX.R.VertexTintAt]
      ],
      rv = [
        ["xCameraOffset", vX.R.CameraOffsetX],
        ["yCameraOffset", vX.R.CameraOffsetY],
        ["zCameraOffset", vX.R.CameraOffsetZ]
      ],
      Qv = [
        ["useSunPosition", vX.R.UseSunPosition],
        ["dithering", vX.R.Dithering],
        ["infiniteDistance", vX.R.InfiniteDistance]
      ];

    function Wv(KK, wK, iK) {
      const pK = new vv({
        writeCmd: KK,
        warn: wK,
        followPack: Uv(iK, wK)
      });
      return pK.start(), pK
    }

    function Uv(KK, wK) {
      return iK => {
        let pK = () => {};
        const aK = KK((KK => {
          pK(), pK = () => {}, null !== KK ? pK = KK.subscribe((KK => {
            iK(function(KK, wK, iK) {
              if ("object" !== typeof KK || null === KK) return null;
              const pK = KK.skyBoxes;
              if ("object" !== typeof pK || null === pK) return null;
              if ("player" === wK) return pK;
              return Object.fromEntries(Object.entries(pK).filter((KK => {
                let [wK, pK] = KK;
                return !! function(KK) {
                  if ("object" !== typeof KK || null === KK) return !1;
                  return "earth" === KK.type || Object.entries(KK).every((KK => {
                    let [wK, iK] = KK;
                    return "type" === wK || ("" === (pK = iK) || null !== function(KK) {
                      var wK, iK, pK;
                      return "string" !== typeof KK ? null : null !== (wK = null === (iK = sv.exec(KK)) || void 0 === iK || null === (pK = iK.groups) || void 0 === pK ? void 0 : pK.base64) && void 0 !== wK ? wK : null
                    }(pK));
                    var pK
                  }))
                }(pK) || (iK(`Ignoring texture pack skybox ${wK}, whose faces are not all data URLs`, null), !1)
              })))
            }(KK.pack, null === KK.gameSource ? "player" : "customGame", wK))
          })) : iK(null)
        }));
        return () => {
          aK(), pK()
        }
      }
    }
    class vv {
      constructor(KK) {
        var wK, iK, pK;
        this.host = KK, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Ij = !1, this.wait = null !== (wK = KK.wait) && void 0 !== wK ? wK : (KK, wK) => {
          setTimeout(wK, KK)
        }, this.loader = new yU({
          loadImage: null !== (iK = KK.loadImage) && void 0 !== iK ? iK : GU,
          yE: null !== (pK = KK.yE) && void 0 !== pK ? pK : CU.y,
          sendReady: KK => {
            this.queue.push({
              kind: vX.Lc.SkyImagesReady,
              payload: KK
            })
          },
          onLoadFailed: (wK, iK, pK) => {
            KK.warn(`sky image set ${wK} (${iK}) didn't load: the last sky stays`, pK)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(DU.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((KK => {
          this.write(null !== KK && void 0 !== KK ? KK : {})
        }))
      }
      onEvent(KK) {
        this.loader.onEvent(KK)
      }
      drain() {
        if (0 === this.queue.length) return;
        let KK = 0;
        for (; KK < this.queue.length && this.host.writeCmd(this.queue[KK].kind, 0, this.queue[KK].payload);) KK++;
        KK > 0 && this.queue.splice(0, KK)
      }
      dispose() {
        this.Ij = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(KK) {
        if (this.Ij) return;
        const wK = av(KK);
        if (!(this.written && (iK = this.written, pK = wK, iK.payload.length === pK.payload.length && iK.payload.every(((KK, wK) => KK === pK.payload[wK])) && iK.sets.length === pK.sets.length && iK.sets.every(((KK, wK) => {
            const iK = pK.sets[wK];
            return KK.orientation === iK.orientation && KK.urls.length === iK.urls.length && KK.urls.every(((KK, wK) => KK === iK.urls[wK]))
          }))))) {
          var iK, pK;
          for (const KK of wK.leftOut) this.host.warn(KK, null);
          this.written = wK, this.loader.reset(wK.sets), this.queue = this.queue.filter((KK => KK.kind !== vX.Lc.SkyImagesReady)), this.queue.push({
            kind: vX.Lc.SkyTable,
            payload: wK.payload
          })
        }
      }
    }
    const sv = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var jv = iK(4706);

    function tv(KK, wK) {
      return 1e3 / KK >= .85 * wK
    }

    function Rv(KK) {
      return null !== KK && KK >= 48
    }

    function cv(KK) {
      return 1e3 / (Rv(KK) ? KK : 60)
    }
    const Pv = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function uv(KK, wK) {
      let {
        busyMs: iK,
        frameMs: pK
      } = KK;
      if (iK / wK < .9) return null;
      const aK = pK - iK;
      return iK / pK >= .85 || aK < 3 ? "main_saturated" : aK < wK + 2 ? "main_partial" : null
    }

    function Yv(KK, wK) {
      let {
        busyMs: iK,
        frameMs: pK
      } = KK;
      return iK / wK <= .6 || pK - iK >= wK + 6 ? "downstream" : "unclear"
    }

    function qv(KK) {
      let {
        frameMs: wK,
        refreshHz: iK,
        windowRefreshHz: pK,
        slowFrames: aK
      } = KK;
      if (null === wK) return "unknown";
      const AK = Rv(iK);
      if (AK && tv(wK, iK)) return "cap";
      if (!AK && tv(wK, 48)) return "unknown";
      const XK = cv(iK);
      var VK;
      if (AK && iK > 60 && tv(wK, 60)) return null === aK ? Pv.unclear : Pv[null !== (VK = uv(aK, XK)) && void 0 !== VK ? VK : Yv(aK, XK)];
      if (null === aK) return "unknown";
      const rK = uv(aK, XK);
      if (null !== rK) return rK;
      const QK = AK ? null : null !== iK && void 0 !== iK ? iK : pK;
      return null !== QK && !Rv(pK) && tv(wK, QK) ? "throttled" : Yv(aK, XK)
    }
    var gv = iK(1625),
      Iv = iK(1698);
    const Lv = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class Hv {
      constructor() {
        var KK, wK;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (KK = null === (wK = PerformanceObserver.supportedEntryTypes) || void 0 === wK ? void 0 : wK.includes("long-animation-frame")) && void 0 !== KK && KK, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(KK) {
        this.supported && (this.worst = gv.thisPageLoadSampled ? new Iv.d(KK, (KK => {
          let {
            values: wK,
            context: iK
          } = KK;
          (0, gv.logClientMeasurement)(Iv.b, wK, iK)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((KK => {
          this.onEntries(KK.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const KK = performance.now();
          var wK;
          document.hidden ? (this.closeVisibleSpan(KK), this.closeWorstFrameWindow(), null === (wK = this.worst) || void 0 === wK || wK.flush()) : this.visibleSinceMs = KK
        }), {
          capture: !0
        }))
      }
      markFrame(KK) {
        this.blockingFromMs = KK, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const KK = performance.now();
        this.closeVisibleSpan(KK), this.closeWorstFrameWindow();
        const wK = this.supported ? function(KK) {
          const {
            count: wK,
            durationMs: iK,
            scriptMs: pK,
            foregroundMs: aK
          } = KK;
          return aK < 5e3 ? Lv : {
            perMin: 6e4 * wK / aK,
            timeShare: Math.min(1, iK / aK),
            scriptShare: Math.min(1, pK / aK)
          }
        }(this.totals) : Lv;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : KK, wK
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const KK = "inGame" === Ep.e.get("gameState");
        this.worst.closeWindow(KK && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = KK
      }
      onEntries(KK) {
        if (!document.hidden)
          for (const iK of KK) {
            var wK;
            this.totals.count++, this.totals.durationMs += iK.duration, this.totals.scriptMs += (0, Iv.r)(iK), null === (wK = this.worst) || void 0 === wK || wK.onEntry(iK), iK.startTime + iK.duration > this.blockingFromMs && (this.blockingMs += iK.blockingDuration)
          }
      }
      closeVisibleSpan(KK) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += KK - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var hv = iK(2563);
    const Nv = 5e3;
    class bv {
      constructor(KK) {
        this.onProbe = KK, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(KK) {
        if (this.probedVisit = null !== KK && function(KK) {
            return hv.d.indexOf(KK[KK.length - 1]) % 4 === 0
          }(KK) && !(0, Dr.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var wK;
          null === (wK = this.stopWorker) || void 0 === wK || wK.call(this)
        }
      }
      startWorker() {
        let KK;
        const wK = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          KK = new Worker(wK)
        } catch (aK) {
          return URL.revokeObjectURL(wK), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", aK)
        }
        const iK = () => {
            KK.postMessage(!document.hidden)
          },
          pK = () => {
            document.removeEventListener("visibilitychange", iK), KK.terminate(), URL.revokeObjectURL(wK), this.stopWorker === pK && (this.stopWorker = null)
          };
        this.stopWorker = pK, KK.onerror = KK => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", KK.message), pK()
        }, KK.onmessage = iK => {
          if ("number" === typeof iK.data) return URL.revokeObjectURL(wK), void(this.workerClockOffsetMs = iK.data - performance.timeOrigin);
          const [pK, aK] = iK.data;
          KK.postMessage(pK);
          for (let KK = 0; KK < aK.length; KK += 2) {
            const wK = aK[KK + 1];
            this.onProbe(aK[KK] + this.workerClockOffsetMs, wK - this.baselineRoundTripMs(wK))
          }
        }, document.addEventListener("visibilitychange", iK), iK()
      }
      baselineRoundTripMs(KK) {
        const wK = performance.now();
        if (wK >= this.bucketEndsAtMs) {
          const KK = 6,
            iK = Math.min(KK, Math.floor((wK - this.bucketEndsAtMs) / Nv) + 1);
          for (let wK = 0; wK < iK; wK++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - KK), this.bucketEndsAtMs = wK + Nv
        }
        const iK = this.recentFastestMs.length - 1;
        return this.recentFastestMs[iK] = Math.min(this.recentFastestMs[iK], KK), Math.min(...this.recentFastestMs)
      }
    }
    const Cv = 4096;
    class Dv {
      constructor() {
        this.spanEndMs = new Float64Array(Cv), this.spanCounted = new Uint8Array(Cv), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(KK, wK) {
        this.spanCount === Cv && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const iK = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[iK] = KK, this.spanCounted[iK] = wK ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < KK - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const pK = this.pending;
        this.pending = this.spare, this.spare = pK;
        for (let aK = 0; aK < pK.length; aK += 2) this.onProbe(pK[aK], pK[aK + 1]);
        pK.length = 0
      }
      onProbe(KK, wK) {
        const iK = this.spanCount;
        if (0 === iK || KK > this.spanEnd(iK - 1)) return this.pending.push(KK, wK), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let pK = iK - 1;
        for (; pK > 0 && this.spanEnd(pK - 1) >= KK;) pK--;
        0 !== pK && 0 !== this.spanCounted[this.spanHead + pK & 4095] && (this.probes.push([this.spanEnd(pK) - this.spanEnd(pK - 1), wK > 1]), this.delaySumMs += wK)
      }
      spanEnd(KK) {
        return this.spanEndMs[this.spanHead + KK & 4095]
      }
      snapshotAndReset(KK, wK) {
        const {
          probes: iK
        } = this, pK = KK && iK.length >= 50, aK = {
          busyShare: pK ? Jv(iK) : null,
          meanDelayMs: pK ? this.delaySumMs / iK.length : null,
          slowFrames: pK ? Mv(iK, wK) : null
        };
        return iK.length = 0, this.delaySumMs = 0, aK
      }
    }

    function Jv(KK) {
      return KK.filter((KK => {
        let [, wK] = KK;
        return wK
      })).length / KK.length
    }

    function Mv(KK, wK) {
      const iK = KK.filter((KK => {
          let [iK] = KK;
          return iK >= 1.5 * wK
        })),
        pK = iK.length >= 20 ? iK : KK;
      let aK = 0;
      for (const [XK] of pK) aK += 1 / XK;
      const AK = pK.length / aK;
      return {
        busyMs: Jv(pK) * AK,
        frameMs: AK
      }
    }
    class Ov {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(KK) {
        var wK;
        KK !== (null !== this.channel) && (null === (wK = this.channel) || void 0 === wK || wK.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, KK && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(KK) {
        this.onRendered = KK
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(KK) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = KK), this.channel.port2.postMessage(null))
      }
      onTask(KK) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(KK), this.busySinceMs < 0 && (this.busySinceMs = KK, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(KK) {
        this.taskUnended = !1, this.inTask && this.closeSpan(KK)
      }
      rendered(KK) {
        var wK;
        this.closeSpan(KK), null === (wK = this.onRendered) || void 0 === wK || wK.call(this, KK)
      }
      onUndrawnFrame(KK, wK) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, KK), this.addBusy(KK, wK)
      }
      onFrameStart(KK, wK) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, KK), this.lastVerdict = this.verdictOf(KK), this.prevStartMs = KK, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = KK, !wK || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(KK, wK) {
        const {
          missed: iK,
          missedMainIdle: pK,
          periodMs: aK
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === KK) return null;
        const AK = KK < 48 || null !== wK && wK > 1.26 * KK;
        return this.periodMs = AK ? 0 : 1e3 / KK, null === this.channel || 0 === aK || 0 === this.periodMs ? null : Math.max(aK / this.periodMs, this.periodMs / aK) <= 1.26 ? {
          missed: iK,
          missedMainIdle: pK
        } : null
      }
      closeSpan(KK) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, KK), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(KK, wK) {
        const iK = Math.max(KK, this.busyUntilMs);
        wK > iK && (this.busyMs += wK - iK, this.busyUntilMs = wK)
      }
      verdictOf(KK) {
        const {
          periodMs: wK,
          prevStartMs: iK
        } = this;
        if (null === this.channel || 0 === wK || iK < 0 || !this.animated) return "frame_unknown";
        const pK = KK - iK;
        return pK < 1.5 * wK ? "frame_on_time" : pK - this.busyMs >= wK ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var dv = iK(1193);
    const fv = {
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
    class ev {
      constructor(KK) {
        this.minFrameIntervals = KK, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new Ov, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new Hv, this.busyShare = new Dv, this.busyProbe = new bv(((KK, wK) => {
          this.busyShare.onProbe(KK, wK)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(KK, wK) {
        this.gpuSource = KK, this.longAnimationFrameTracker.start(wK), this.followVisit((0, dv.v)()), this.stopFollowingVisits = (0, dv.u)((KK => {
          this.followVisit(KK)
        }))
      }
      followVisit(KK) {
        this.busyProbe.followVisit(KK), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(KK) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(KK), this.missedFrames.measure(!0)
      }
      stop() {
        var KK;
        null === (KK = this.stopFollowingVisits) || void 0 === KK || KK.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      vI(KK) {
        this.tickMsSum += KK
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(KK, wK, iK) {
        const pK = null !== wK && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(KK, pK), this.missedFrames.onFrameStart(KK, pK), pK && (this.frameTimeSumMs += wK, this.frameTimeCount++, wK > 50 && (this.framesOver50ms++, wK > 100 && this.framesOver100ms++)), iK && this.foregroundFrames++
      }
      reset() {
        var KK;
        null === (KK = this.gpuSource) || void 0 === KK || KK.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(KK, wK) {
        var iK, pK, aK;
        const AK = this.frameTimeCount >= this.minFrameIntervals,
          XK = AK ? this.frameTimeSumMs / this.frameTimeCount : null,
          VK = KK => AK && this.frameTimeSumMs >= 5e3 ? 6e4 * KK / this.frameTimeSumMs : null,
          rK = this.longAnimationFrameTracker.snapshotAndReset(),
          QK = this.busyShare.snapshotAndReset(this.busyProbe.running, cv(KK)),
          WK = null === (iK = this.gpuSource) || void 0 === iK ? void 0 : iK.snapshotAndReset(),
          UK = this.missedFrames.snapshotAndReset(wK, KK),
          vK = {
            frameMs: XK,
            tickMs: AK ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? qv({
              frameMs: XK,
              refreshHz: KK,
              windowRefreshHz: wK,
              slowFrames: QK.slowFrames
            }) : null,
            mainBusyShare: QK.busyShare,
            mainProbeDelayMs: QK.meanDelayMs,
            longAnimationFramesPerMin: rK.perMin,
            longAnimationFrameTimeShare: rK.timeShare,
            longAnimationFrameScriptShare: rK.scriptShare,
            framesOver50msPerMin: VK(this.framesOver50ms),
            framesOver100msPerMin: VK(this.framesOver100ms),
            missedFramesPerMin: null === UK ? null : VK(UK.missed),
            missedFramesMainIdlePerMin: null === UK ? null : VK(UK.missedMainIdle),
            gpuPassMs: null !== (pK = null === WK || void 0 === WK ? void 0 : WK.passMs) && void 0 !== pK ? pK : null,
            gpuSubmitToDoneMs: null !== (aK = null === WK || void 0 === WK ? void 0 : WK.submitToDoneMs) && void 0 !== aK ? aK : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, vK
      }
    }
    class ov {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fv;
        this.onChange = KK, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(KK, wK) {
        -1 === this.firstFrameMs && (this.firstFrameMs = KK - wK), this.framesMs += wK
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(KK, wK, iK, pK) {
        const {
          firstFrameMs: aK,
          framesMs: AK
        } = this, XK = null === iK ? null : iK + .5 * (null !== pK && void 0 !== pK ? pK : 0);
        this.discardWindow(), null === KK || AK < 5e3 || !this.countsTowardChange(KK, wK, XK) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = aK), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(KK, wK, iK) {
        return this.dropped ? KK >= 48 : 30 === KK && null !== wK && wK >= 48 && null !== iK && iK < 12.5
      }
    }

    function Fv(KK) {
      rK.m.OU("refreshRateChange", KK)
    }
    class Zv {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new ev(30), this.refreshDrops = new ov
      }
      get started() {
        return null !== this.paused
      }
      start(KK, wK, iK) {
        this.paused = KK, this.limiterTelemetry.start(wK, iK)
      }
      onAnimationFrame(KK) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(KK), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const wK = KK - this.prevAnimationFrameMs;
            if (wK < 1.5 || wK > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(wK, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(KK, wK), this.prevAnimationFrameIntervalMs = wK
          }
          this.prevAnimationFrameMs = KK
        } else this.discardRefreshWindow()
      }
      onFrameStart(KK) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(KK, null, !1), void this.resetRenderTickChain();
        const wK = KK - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(KK, -1 !== this.prevRenderTickBeginMs && wK <= 400 ? wK : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const wK = KK - this.prevRenderTickBeginMs;
          wK >= 1.5 && wK <= 400 && (this.frameIntervalSumMs += wK, this.frameIntervalSumSqMs += wK * wK, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = KK, this.renderTickStartMs = KK
      }
      onFrameEnd(KK) {
        this.onFrameCpu(KK - this.renderTickStartMs)
      }
      onFrameCpu(KK) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, KK >= 0 && KK < 100 ? (this.cpuFrameMsSum += KK, this.cpuFrameMsCount++) : KK >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      vI(KK) {
        this.isSampling() && this.limiterTelemetry.vI(KK)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var KK;
        const wK = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let iK = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (iK = function(KK) {
          const wK = Math.max(3, Math.floor(.1 * (KK.length - 1))),
            iK = xv(1e3 / KK[wK]),
            pK = function(KK) {
              const wK = 3,
                iK = 1.1 * KK[wK];
              let pK = wK + 1;
              for (; pK < KK.length && KK[pK] <= iK;) pK++;
              return KK[wK + Math.floor((pK - 1 - wK) / 2)]
            }(KK),
            aK = xv(1e3 / pK);
          if (aK <= iK) return iK;
          const AK = KK.every((KK => Number.isInteger(KK)));
          return function(KK, wK) {
            const iK = Math.max(.1 * wK, 1);
            let pK = 0;
            for (const aK of KK) {
              const KK = Math.max(1, Math.round(aK / wK));
              Math.abs(aK - KK * wK) <= iK && pK++
            }
            return pK / KK.length
          }(KK, AK ? 1e3 / aK : pK) >= .9 ? aK : iK
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let pK = null,
          aK = null;
        if (this.frameIntervalCount >= 30 && (pK = this.frameIntervalSumMs / this.frameIntervalCount, pK > 0)) {
          const KK = pK * pK,
            wK = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - KK);
          aK = Math.sqrt(wK) / pK
        }
        var AK;
        null !== iK && this.refreshRateVoteCounts.set(iK, (null !== (AK = this.refreshRateVoteCounts.get(iK)) && void 0 !== AK ? AK : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const XK = null === iK ? null : this.latchedRefreshHz;
        let VK = null;
        if (null !== XK && null !== pK && null !== wK) {
          1e3 / pK < .85 * XK && (VK = Math.min(1, Math.max(0, wK / pK)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const rK = this.limiterTelemetry.snapshotAndReset(null !== (KK = this.latchedRefreshHz) && void 0 !== KK ? KK : this.provisionalRefreshHz(), iK);
        return this.refreshDrops.onWindow(iK, this.latchedRefreshHz, wK, rK.tickMs), {
          cpuFrameMs: wK,
          refreshHz: XK,
          cpuBottleneck: VK,
          frameIntervalCv: aK,
          ...rK
        }
      }
      provisionalRefreshHz() {
        let KK = null,
          wK = 2;
        for (const [iK, pK] of this.refreshRateVoteCounts) pK > wK && (KK = iK, wK = pK);
        return KK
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
        let KK = 0;
        for (const iK of this.refreshRateVoteCounts.values()) KK += iK;
        if (KK < 20) return this.latchedRefreshHz;
        let wK = this.latchedRefreshHz;
        for (const [iK, pK] of this.refreshRateVoteCounts) {
          pK >= 5 && pK >= .05 * KK && (null === wK || iK > wK) && (wK = iK)
        }
        return wK
      }
    }

    function xv(KK) {
      let wK = jv.e[0],
        iK = Math.abs(KK - wK);
      for (const pK of jv.e) {
        const aK = Math.abs(KK - pK);
        aK < iK && (wK = pK, iK = aK)
      }
      return wK
    }
    var yv = iK(6402),
      zv = iK(6423);
    class Sv {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, Yr.g)(xX.R, (KK => {
          this.onReply((0, ur.g)(xX.R, KK), performance.now())
        }))
      }
      onFrame(KK, wK) {
        null === this.id ? this.id = KK : KK !== this.id && (this.id = KK, this.sentMs = document.hidden ? null : wK, document.hidden || (this.inFlight.push({
          id: KK,
          sentMs: wK
        }), this.inFlight.length > 8 && this.inFlight.shift()))
      }
      onVisibilityChange() {
        this.sentMs = null, this.inFlight.length = 0
      }
      onReply(KK, wK) {
        var iK, pK;
        if ("number" === typeof KK && KK > (null !== (iK = null === (pK = this.answered) || void 0 === pK ? void 0 : pK.id) && void 0 !== iK ? iK : 0)) {
          const iK = this.inFlight.find((wK => {
            let {
              id: iK
            } = wK;
            return iK === KK
          }));
          this.answered = {
            id: KK,
            roundTripMs: void 0 === iK ? null : Math.round(wK - iK.sentMs)
          }, this.inFlight = this.inFlight.filter((wK => {
            let {
              id: iK
            } = wK;
            return iK > KK
          }))
        }
        KK === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(wK - this.sentMs), (0, tX.s)(this.roundTripMs, wK), this.sentMs = null)
      }
      take() {
        const KK = this.roundTripMs;
        return this.roundTripMs = null, KK
      }
      lastAnswered() {
        return this.answered
      }
      stop() {
        this.stopReplies()
      }
    }
    var mv = iK(39693);
    class Tv {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(KK, wK, iK, pK) {
        const aK = KK - this.sampled >>> 0,
          AK = wK - this.timed >>> 0,
          XK = iK - this.frameUs >>> 0,
          VK = this.primed;
        return this.sampled = KK, this.timed = wK, this.frameUs = iK, this.primed = !0, !(!VK || aK > mv.j || AK > mv.j) && (pK && XK <= AK * mv.g && (this.windowTimed += AK, this.windowUs += XK), pK && aK > 0)
      }
      reset() {}
      snapshotAndReset() {
        const KK = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: KK,
          submitToDoneMs: null
        }
      }
    }
    const Gv = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class Ev {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(KK, wK) {
        const iK = Math.min(4096, this.count + wK);
        this.samples.fill(KK, this.count, iK), this.count = iK
      }
      clear() {
        this.count = 0
      }
      take() {
        const KK = this.count;
        if (this.count = 0, KK < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const wK = this.samples.subarray(0, KK).sort(),
          iK = iK => wK[Math.min(KK - 1, Math.floor(iK * KK))];
        return {
          lagP50Ms: iK(.5),
          lagP90Ms: iK(.9)
        }
      }
    }
    class kv {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(KK) {
        "held" === KK ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const KK = this.held + this.drawn,
          wK = KK >= 60 ? this.held / KK : null;
        return this.clear(), wK
      }
    }
    class lv {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Ev, this.frames = new kv
      }
      onFrame(KK, wK, iK) {
        const pK = KK.headerWord(vX.mb.Pacing),
          aK = KK.headerWord(vX.mb.PacingLagUs),
          AK = (pK >>> vX.Db.LagsShift) - (this.word >>> vX.Db.LagsShift) & vX.Db.CountMask,
          XK = AK > 0 ? (aK - this.lagUs >>> 0) / AK / 1e3 : 0,
          VK = this.primed && AK <= 64 && XK <= 6e4;
        this.word = pK, this.lagUs = aK, this.primed = !0, wK && this.atDefault() && (VK && AK > 0 && this.lags.add(XK, AK), "paced" === iK ? this.frames.add("held") : "drawn" === iK && this.frames.add("drawn"))
      }
      onPeekHeld(KK) {
        KK && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & vX.Db.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(KK) {
        return KK ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), Gv)
      }
    }
    var nv = iK(54849);
    const Bv = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class Ks {
      constructor(KK) {
        this.source = KK, this.now = {
          results: 0,
          workerMs: 0,
          fU: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          fU: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(KK, wK) {
        if (!this.source(this.now)) return this.beforeMs = -1, Bv;
        const {
          now: iK,
          before: pK
        } = this, aK = KK - this.beforeMs, AK = this.beforeMs < 0;
        if (this.before = iK, this.now = pK, this.beforeMs = KK, this.generated ||= iK.results > 0, AK || aK <= 0 || !wK || !this.generated) return Bv;
        const XK = KK => 6e4 * KK / aK,
          VK = (0, nv.e)(iK.fU, pK.fU),
          rK = (0, nv.e)(iK.replaced, pK.replaced),
          QK = VK + rK > 0;
        return {
          busyness: Math.min(1, (0, nv.e)(iK.workerMs, pK.workerMs) / aK),
          tasksPerMin: XK((0, nv.e)(iK.results, pK.results)),
          keptPerMin: QK ? XK(VK) : null,
          replacedPerMin: QK ? XK(rK) : null
        }
      }
    }
    var ws = iK(44648);
    class ps {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = KK, this.stalled = wK, this.lastBlockingLinkRead = iK, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new ws.c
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
      drawn(KK) {
        this.endGap(KK, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(KK) {
        this.lastDrawnMs >= 0 && this.endGap(KK, !0, !1), this.reset()
      }
      endGap(KK, wK) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const iK = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          pK = this.lastDrawnMs < 0 ? 0 : KK - this.lastDrawnMs;
        this.lastDrawnMs = KK, wK && this.firstDrawnMs < 0 && (this.firstDrawnMs = KK);
        const aK = !this.stallPending && pK > 5e3,
          AK = this.firstDrawnMs >= 0 && KK - this.firstDrawnMs <= 3e4,
          XK = aK ? this.gap.words(wK, KK, this.lastBlockingLinkRead(KK), AK) : "",
          VK = aK ? this.gap.seenTimers(KK) : null;
        this.gap.restart(KK), this.stallPending || (null !== VK ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(pK, iK.blockingSinceMark(), XK, VK)
        }), 0)) : iK.markFrame(KK))
      }
      stop() {
        this.gap.stop()
      }
    }
    var as = iK(54857),
      As = iK(857),
      Xs = iK(2009),
      Vs = iK(44835),
      rs = iK(44587);
    const Qs = 5e3;
    class Ws {
      constructor() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
      add(KK) {
        this.ms += KK, this.frames++, KK > As.ib && this.long++, KK >= As.jb && this.stalls++
      }
      get isLongEnough() {
        return this.ms >= 1e3
      }
      send(KK, wK) {
        this.isLongEnough && wK((0, As.Oc)(KK, {
          ms: this.ms,
          frames: this.frames,
          longFrames: this.long,
          stalls: this.stalls
        }), this.ms)
      }
      take(KK) {
        this.ms += KK.ms, this.frames += KK.frames, this.long += KK.long, this.stalls += KK.stalls, KK.reset()
      }
      reset() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
    }
    class Us {
      constructor() {
        this.newer = new Ws, this.older = new Ws, this.newerEndedMs = -1
      }
      get ms() {
        return this.newer.ms + this.older.ms
      }
      add(KK, wK) {
        this.newer.add(KK), this.newerEndedMs = wK
      }
      release(KK, wK) {
        if (this.newer.ms < 1e3 && wK < this.newerEndedMs + 1e3) return;
        KK.take(this.older);
        const iK = this.older;
        this.older = this.newer, this.newer = iK
      }
      releaseAll(KK) {
        KK.take(this.older), KK.take(this.newer)
      }
      drop() {
        this.newer.reset(), this.older.reset()
      }
    }
    class vs {
      constructor() {
        this.after = new Ws, this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
      came(KK) {
        this.lastMs = KK, this.firstSinceDrawnMs = Math.min(this.firstSinceDrawnMs, KK)
      }
      get justCame() {
        return this.firstSinceDrawnMs !== 1 / 0
      }
      drawn() {
        this.lastBeforeDrawnMs = this.lastMs, this.firstSinceDrawnMs = 1 / 0
      }
      msBefore(KK, wK) {
        const iK = (KK + wK) / 2;
        return KK - (this.firstSinceDrawnMs <= iK ? this.firstSinceDrawnMs : this.lastBeforeDrawnMs)
      }
      reset() {
        this.after.reset(), this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
    }
    class ss {
      constructor() {
        this.hits = new vs, this.kills = new vs, this.clear = new Ws, this.before = new Ws, this.held = new Us, this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0, this.lastStartMs = -1
      }
      hit(KK) {
        this.hits.came(KK), this.foughtNow()
      }
      killed(KK) {
        this.kills.came(KK), this.foughtNow()
      }
      died(KK) {
        this.killed(KK), this.clearFromMs = 1 / 0
      }
      respawned(KK) {
        this.clearFromMs = KK + 2e3
      }
      drawn(KK, wK) {
        wK && this.firstStartMs < 0 && (this.firstStartMs = KK), wK && this.lastStartMs >= 0 && this.count(this.lastStartMs, KK), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = wK ? KK : -1
      }
      cut() {
        this.lastStartMs = -1
      }
      get hasFight() {
        return this.hits.after.isLongEnough || this.kills.after.isLongEnough
      }
      take(KK) {
        const {
          hasFight: wK
        } = this;
        return wK && (this.hits.after.send("fight_after_hit", KK), this.kills.after.send("fight_after_kill", KK), this.held.releaseAll(this.clear), this.clear.send("fight_clear", KK), this.before.send("fight_before", KK), this.before.reset()), this.startOver(), wK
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
      count(KK, wK) {
        const iK = wK - KK;
        if (iK > Qs) return;
        const pK = this.hits.msBefore(KK, wK),
          aK = this.kills.msBefore(KK, wK);
        pK < 1e3 && this.hits.after.add(iK), aK < 1e3 && this.kills.after.add(iK);
        this.hits.justCame || this.kills.justCame || Math.min(pK, aK) < 2e3 || KK < this.clearFromMs || (this.held.release(this.fought ? this.clear : this.before, wK), (this.fought ? this.wantsClear() : this.wantsBefore(KK)) && this.held.add(iK, wK))
      }
      wantsClear() {
        return this.clear.ms + this.held.ms < Math.max(this.hits.after.ms, this.kills.after.ms)
      }
      wantsBefore(KK) {
        return KK >= this.firstStartMs + 1e4 && this.before.ms + this.held.ms < 6e4
      }
    }
    const ts = Math.random() < .02,
      Rs = {
        begun: 0
      };

    function cs(KK) {
      return ts ? function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rs;
        const iK = new ss;
        let pK = null,
          aK = null;
        const AK = wK => {
            pK ??= (0, Xs.b)(), iK[wK](KK.frameNowMs())
          },
          XK = (0, eK.h)((() => {
            AK("hit")
          })),
          VK = (0, Yr.g)(vX.Qc.PlayerKilled, (KK => {
            const wK = (0, ur.i)(KK);
            (0, ur.e)(wK) && (0, Vs.d)(wK.killerEId) && AK("killed")
          })),
          rK = (0, Yr.g)(vX.Qc.CustomKillfeed, (KK => {
            const wK = (0, ur.i)(KK);
            if ((0, ur.e)(wK) && (0, ur.e)(wK.victim) && (0, ur.e)(wK.killer)) {
              const {
                killer: KK,
                victim: iK
              } = wK;
              void 0 !== iK.eId && null !== iK.eId && (0, Vs.d)(KK.eId) && AK("killed")
            }
          })),
          QK = rs.c.events.localPlayerAliveSet.watch((wK => {
            wK ? iK.respawned(KK.frameNowMs()) : AK("died")
          })),
          WK = () => {
            iK.take(((KK, wK) => {
              null !== aK && (0, kV.Q)({
                milestone: "fight_ms",
                ms: wK,
                value: KK,
                location: aK
              })
            })) && (pK = null, aK = null)
          },
          UK = () => {
            WK(), pK = null
          };
        return {
          drawn: AK => {
            iK.drawn(AK, KK.inGame() && !(0, eK.b)()), iK.hasFight && null !== pK && null === aK && wK.begun < 8 && (aK = pK, wK.begun++, (0, kV.Q)({
              milestone: "fight_ms",
              ms: 0,
              value: As.fb,
              location: pK
            }))
          },
          cut: () => {
            iK.cut()
          },
          newGame: () => {
            iK.newGame()
          },
          take: WK,
          gameLeft: UK,
          stop: () => {
            UK(), XK(), VK(), rK(), QK()
          }
        }
      }(KK) : null
    }
    class Ps {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = KK => {
          this.cancel = null;
          const wK = !0 === KK.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let iK = !1;
          for (; this.steps.length > 0 && (KK.timeRemaining() >= 4 || !iK && wK) && (this.runStep(), iK = !0, (0, ra.d)()););
          iK && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(KK) {
        this.drain(), this.steps = KK, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (KK) {
          queueMicrotask((() => {
            throw KK
          }))
        }
      }
      runStep() {
        const KK = this.steps,
          wK = KK.shift();
        if (void 0 !== wK) try {
          wK() || this.steps !== KK || KK.unshift(wK)
        } catch (iK) {
          throw this.steps = [], iK
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let KK = !1;
          const wK = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            iK = (0, ra.f)((wK => {
              KK = !0, this.onIdle(wK)
            }), {
              timeoutMs: wK
            });
          KK || (this.cancel = iK)
        }
      }
      unschedule() {
        var KK;
        null === (KK = this.cancel) || void 0 === KK || KK.call(this), this.cancel = null
      }
    }
    var us = iK(53),
      Ys = iK(2309),
      qs = iK(42792),
      gs = iK(1353),
      Is = iK(44618);

    function Ls(KK) {
      let wK = (0, Is.F)(),
        iK = null;
      const pK = (0, Is.K)(((pK, aK) => {
        wK = pK, wK ? KK.opened("open_lock") : ((0, Is.h)() && document.hasFocus() && KK.pressed(aK), null !== iK && (KK.opened(iK), iK = null))
      }));
      let aK = Ep.e.get("menuStack");
      const AK = rK.m.subscribe("appManagerUpdated|menuStack", (pK => {
        const AK = function(KK, wK) {
          const iK = (0, gs.P)(wK);
          return null === iK || KK.includes(iK) ? null : "dialog" === iK.kind ? "open_dialog" : "page" === iK.kind && iK.page === Di.q.SHOP ? "open_shop" : "open_menu"
        }(aK, pK);
        aK = pK, null !== AK && (!wK || (0, Is.F)() ? KK.opened(AK) : iK = AK)
      }));
      return () => {
        pK(), rK.m.unsubscribe(AK)
      }
    }
    var Hs = iK(13844),
      hs = iK(1200);
    const Ns = new Set(["open_emote_wheel_undrawn", "open_emote_wheel_recent", "open_emote_wheel_idle", "open_third_person"]);
    const bs = Math.random() < .02,
      Cs = 1e3,
      Ds = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((KK => us.m[KK]))),
      Ms = new Map;
    class Os {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ms;
        this.deps = KK, this.page = wK, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = KK => {
          if ((0, Ys.q)(KK)) return;
          if (this.deps.taskBegan(), KK.target instanceof Element && null !== KK.target.closest(".JoystickZone")) return;
          const wK = KK.target instanceof HTMLCanvasElement;
          "pointerdown" !== KK.type && wK || (this.press = {
            atMs: KK.timeStamp,
            forLockOnly: wK
          })
        }, this.onKeyDown = KK => {
          this.deps.taskBegan(), KK.repeat || (this.press = {
            atMs: KK.timeStamp,
            forLockOnly: Ds.has(KK.code)
          })
        }, this.onKeyUp = KK => {
          this.deps.taskBegan(), "Escape" === KK.key && (this.press = {
            atMs: KK.timeStamp,
            forLockOnly: !0
          })
        }
      }
      listen() {
        const KK = new AbortController,
          {
            signal: wK
          } = KK,
          iK = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [XK, VK] of iK) window.addEventListener(XK, VK, {
          capture: !0,
          passive: !0,
          signal: wK
        });
        const pK = ["pointerlockchange", "fullscreenchange"];
        for (const XK of pK) window.addEventListener(XK, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: wK
        });
        for (const XK of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...pK]) window.addEventListener(XK, this.deps.taskEnded, {
          passive: !0,
          signal: wK
        });
        const aK = Ls({
            pressed: KK => {
              this.press = {
                atMs: KK,
                forLockOnly: !1
              }
            },
            opened: KK => {
              this.opened(KK, performance.now())
            }
          }),
          AK = (0, qs.j)((() => {
            (0, qs.d)() && this.opened("open_chat", performance.now())
          }));
        this.emoteWheelAndZoom = function(KK) {
          let wK = -1 / 0,
            iK = -1 / 0,
            pK = !1,
            aK = 0;
          const AK = iK => {
              (pK || 0 !== (4 & iK.buttons) || iK.altKey) && iK.deltaY > 0 && iK.target instanceof HTMLCanvasElement && iK.timeStamp - wK > KK.maxNotchAgeMs && (wK = iK.timeStamp)
            },
            XK = KK => {
              pK = 0 !== (4 & KK.buttons), "mouseup" !== KK.type && pK && 1 === KK.button && KK.target instanceof HTMLCanvasElement && (iK = KK.timeStamp)
            },
            VK = (0, hs.b)("pointermove", (KK => {
              1 === KK.button && XK(KK)
            }));
          window.addEventListener("wheel", AK, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mousedown", XK, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mouseup", XK, {
            capture: !0,
            passive: !0
          });
          const QK = rK.m.subscribe("cameraZoomSet", (iK => {
            const pK = aK,
              AK = wK;
            aK = iK, wK = -1 / 0, pK > 0 || iK <= 0 || KK.leftFirstPerson(AK)
          }));
          return (0, Hs.F)((wK => {
            KK.emoteWheelOpened(function(KK) {
              return null === KK ? "open_emote_wheel_undrawn" : KK < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
            }(wK), iK)
          })), {
            forgetInput: () => {
              wK = -1 / 0, iK = -1 / 0, pK = !1
            },
            stop: () => {
              VK(), window.removeEventListener("wheel", AK, {
                capture: !0
              }), window.removeEventListener("mousedown", XK, {
                capture: !0
              }), window.removeEventListener("mouseup", XK, {
                capture: !0
              }), rK.m.unsubscribe(QK), (0, Hs.F)(null)
            }
          }
        }({
          maxNotchAgeMs: Cs,
          emoteWheelOpened: (KK, wK) => {
            this.emoteWheelOpened(KK, wK, performance.now())
          },
          leftFirstPerson: KK => {
            this.leftFirstPerson(KK, performance.now())
          }
        }), this.unlisten = () => {
          var wK;
          KK.abort(), null === (wK = this.emoteWheelAndZoom) || void 0 === wK || wK.stop(), aK(), AK()
        }
      }
      stop() {
        var KK;
        null === (KK = this.unlisten) || void 0 === KK || KK.call(this), this.unlisten = null, this.hidden()
      }
      drawn(KK, wK) {
        const iK = KK - this.lastDrawnMs;
        this.lastDrawnMs = KK, this.drewLast = !0;
        const {
          open: pK,
          ending: aK
        } = this;
        if (null !== aK && (this.ending = null, iK <= Qs && this.deps.inGame() && (this.addFrame(aK, iK, wK), this.reportWorst(aK))), null !== pK) {
          if (pK.firstFrameMs < 0) {
            if (pK.firstFrameMs = KK, iK > Qs || "open_third_person" === pK.moment) return
          } else if (iK > Qs || !this.deps.inGame()) return void(this.open = null);
          this.addFrame(pK, iK, wK), KK - pK.firstFrameMs > 500 && (this.reportWorst(pK), this.open = null)
        }
      }
      addFrame(KK, wK, iK) {
        wK > KK.worstMs && (KK.worstMs = wK, KK.worstVerdict = iK)
      }
      reportWorst(KK) {
        this.deps.report({
          milestone: "open_worst_frame",
          ms: KK.worstMs,
          value: `${KK.value}:${KK.worstVerdict}`
        })
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(KK) {
        this.drewLast = !1;
        const {
          open: wK
        } = this;
        if (null === wK || wK.shown || wK.firstFrameMs < 0) return;
        wK.shown = !0;
        const iK = KK - wK.pressMs;
        iK > 5e3 ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: iK,
          value: wK.value
        })
      }
      hidden() {
        var KK;
        this.open = null, this.ending = null, this.press = null, null === (KK = this.emoteWheelAndZoom) || void 0 === KK || KK.forgetInput(), this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(KK, wK) {
        if (!this.deps.inGame()) return;
        const iK = this.countOpen(KK),
          {
            press: pK
          } = this;
        this.open = null, null === pK || wK - pK.atMs > Cs || pK.forLockOnly && "open_lock" !== KK || this.watch(KK, iK, pK.atMs) && (this.press = null)
      }
      emoteWheelOpened(KK, wK, iK) {
        var pK, aK;
        if (!this.deps.inGame()) return;
        const {
          open: AK
        } = this, XK = Math.max(null !== (pK = null === (aK = this.press) || void 0 === aK ? void 0 : aK.atMs) && void 0 !== pK ? pK : -1 / 0, wK);
        if (null !== AK && Ns.has(AK.moment) && AK.pressMs === XK) return;
        const VK = this.countOpen(KK);
        (null === AK || Ns.has(AK.moment)) && (this.open = null, iK - XK <= Cs && this.watch(KK, VK, XK))
      }
      leftFirstPerson(KK, wK) {
        if (!this.deps.inGame()) return;
        const {
          open: iK
        } = this;
        if (null !== iK && Ns.has(iK.moment) && (this.ending = iK, this.open = null), wK - KK > Cs) return;
        const pK = this.countOpen("open_third_person");
        null === this.open && this.watch("open_third_person", pK, KK)
      }
      countOpen(KK) {
        var wK;
        const iK = null !== (wK = this.page.get(KK)) && void 0 !== wK ? wK : {
          seen: 0,
          timed: 0
        };
        return this.page.set(KK, iK), {
          counts: iK,
          turn: 0 === iK.seen++ ? "turn_first" : "turn_later"
        }
      }
      watch(KK, wK, iK) {
        let {
          counts: pK,
          turn: aK
        } = wK;
        if (pK.timed >= 3) return !1;
        pK.timed++;
        const AK = this.drewLast && this.deps.inFrame() && "open_third_person" !== KK;
        return this.open = {
          moment: KK,
          value: `${KK}:${aK}`,
          pressMs: iK,
          firstFrameMs: AK ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }, !0
      }
    }
    var ds = iK(2190),
      fs = iK(970),
      es = iK(8630),
      os = iK(44845);
    const Fs = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Zs {
      constructor(KK) {
        this.deps = KK, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = KK.startedHiddenAtMs, this.hiddenFromStart = KK.startedHiddenAtMs >= 0
      }
      visibilityChanged(KK, wK) {
        if (KK) return this.end(wK, !0), this.hiddenAtMs = wK, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const iK = wK - this.hiddenAtMs,
          pK = this.hiddenFromStart,
          aK = pK ? os.e : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(wK);
        const AK = this.deps.menuOpen(),
          XK = AK && !this.menuSeen;
        this.menuSeen ||= AK, !this.deps.sampled || iK < 1e3 || this.sent >= 5 || (this.show = {
          showMs: wK,
          hiddenMs: iK,
          showIndex: this.shows,
          hideCause: aK,
          startedHidden: pK,
          menuOpen: AK,
          firstMenuShow: XK,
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
      animationFrame(KK) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const wK = this.show;
        if (null !== wK) {
          if (wK.firstRafMs < 0) wK.firstRafMs = KK;
          else {
            const iK = KK - wK.lastRafMs;
            wK.firstGapMs < 0 && (wK.firstGapMs = iK), wK.longestGapMs = Math.max(wK.longestGapMs, iK)
          }
          wK.lastRafMs = KK, KK - wK.showMs >= 2e3 && this.end(KK, !1)
        }
      }
      frameRan(KK, wK) {
        const iK = this.show;
        null !== iK && ("skipped" === wK ? iK.frameSkipped = !0 : (0, es.c)(wK) && iK.coreRenderUs < 0 && (iK.coreRenderUs = KK.headerWord(vX.mb.RenderUs)))
      }
      stop() {
        var KK, wK;
        null === (KK = this.show) || void 0 === KK || null === (wK = KK.longFrames) || void 0 === wK || wK.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(KK, wK) {
        const iK = this.show;
        if (null === iK) return;
        this.show = null, this.sent++;
        const pK = {
          hidden_ms: Math.round(iK.hiddenMs),
          window_ms: Math.round(KK - iK.showMs),
          show_index: iK.showIndex
        };
        Number.isNaN(iK.hideCause.blurToHideMs) || (pK.blur_to_hide_ms = Math.round(iK.hideCause.blurToHideMs)), Number.isNaN(iK.hideCause.lockLossToHideMs) || (pK.lock_loss_to_hide_ms = Math.round(iK.hideCause.lockLossToHideMs)), iK.firstRafMs >= 0 && (pK.show_to_first_raf_ms = Math.round(Math.max(0, iK.firstRafMs - iK.showMs))), iK.firstGapMs >= 0 && (pK.first_gap_ms = Math.round(iK.firstGapMs), pK.longest_gap_2s_ms = Math.round(iK.longestGapMs)), null !== iK.longFrames && (pK.loaf_blocking_2s_ms = Math.round(iK.longFrames.blockingBetween(iK.showMs, Math.min(KK, iK.showMs + 2e3))), iK.longFrames.stop()), iK.coreRenderUs >= 0 && (pK.core_render_us = iK.coreRenderUs), this.deps.send({
          values: pK,
          context: {
            client: "wasm",
            renderer: Fs[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== iK.lossesAtShow),
            frame_skipped: String(iK.frameSkipped),
            menu_open_at_show: String(iK.menuOpen),
            first_menu_show_this_page: String(iK.firstMenuShow),
            in_game: String(iK.inGame),
            rehid: String(wK),
            started_hidden: String(iK.startedHidden),
            hide_reason: iK.hideCause.reason
          }
        })
      }
    }

    function xs() {
      var KK, wK;
      if ("undefined" === typeof PerformanceObserver || null === (KK = null === (wK = PerformanceObserver.supportedEntryTypes) || void 0 === wK ? void 0 : wK.includes("long-animation-frame")) || void 0 === KK || !KK) return null;
      const iK = [],
        pK = KK => {
          iK.push(...KK)
        },
        aK = new PerformanceObserver((KK => {
          pK(KK.getEntries())
        }));
      return aK.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(KK, wK) {
          pK(aK.takeRecords());
          let AK = 0;
          for (const pK of iK) pK.startTime + pK.duration > KK && pK.startTime < wK && (AK += pK.blockingDuration);
          return AK
        },
        stop() {
          aK.disconnect()
        }
      }
    }
    var ys = iK(39700),
      zs = iK(44638);
    var Ss = iK(6635),
      ms = iK(4701),
      Ts = iK(770),
      Gs = iK(850),
      Es = iK(900),
      ks = iK(905),
      ls = iK(7532),
      ns = iK(7505),
      Bs = iK(732),
      Kj = iK(6481),
      wj = iK(7998),
      ij = iK(42657),
      pj = iK(6417),
      aj = iK(42481),
      Aj = iK(42432),
      Xj = iK(39691);
    const Vj = {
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
    class rj {
      constructor(KK) {
        this.update = KK, this.data = {}, this.fields = (Qj ??= (0, ms.g)(), Qj), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, ls.e)({
          refreshHz: KK.frame.refreshHz,
          msaa: KK.shell.msaa(),
          autoMsaaOff: (0, Xj.b)()
        })
      }
      step(KK) {
        const wK = Math.min(this.fields.length, this.next + KK);
        for (; this.next < wK; this.next++) {
          const KK = this.fields[this.next].name;
          this.data[KK] = Wj(KK, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let Qj = null;

    function Wj(KK, wK, iK) {
      var pK, aK, AK, XK, VK;
      const {
        shell: rK,
        frame: QK,
        pacing: WK,
        fps: UK,
        initialFps: vK,
        lightFailures: sK,
        colyseusPing: jK,
        page: tK,
        spotDrawn: RK,
        worn: cK,
        worldgen: PK
      } = wK, {
        canvas: uK
      } = rK;
      let YK;
      if ((0, Ts.Pb)(KK)) YK = (0, yv.c)(KK);
      else if ((0, yv.e)(KK)) YK = tK[KK];
      else if ((0, ls.i)(KK)) YK = iK[KK];
      else switch (KK) {
        case "fps":
          YK = UK;
          break;
        case "IQ":
          YK = vK;
          break;
        case "CQ":
          YK = (0, BU.y)((0, zs.f)().n);
          break;
        case "DQ":
          YK = Math.max(uK.width, uK.height);
          break;
        case "JQ":
          YK = Math.min(uK.width, uK.height);
          break;
        case "MQ":
          YK = navigator.hardwareConcurrency || null;
          break;
        case "OQ":
          YK = (0, hr.getWebGpuSupported)();
          break;
        case "dQ":
          YK = null === rK.fallbackReason ? null : Vj[rK.fallbackReason];
          break;
        case "fQ":
          YK = QK.cpuFrameMs;
          break;
        case "eQ":
          YK = QK.refreshHz;
          break;
        case "oQ":
          YK = QK.cpuBottleneck;
          break;
        case "FQ":
          YK = QK.frameIntervalCv;
          break;
        case "ZQ":
          YK = QK.frameMs;
          break;
        case "xQ":
          YK = QK.tickMs;
          break;
        case "kQ":
          YK = QK.mainBusyShare;
          break;
        case "lQ":
          YK = QK.mainProbeDelayMs;
          break;
        case "yQ":
          YK = QK.longAnimationFramesPerMin;
          break;
        case "zQ":
          YK = QK.longAnimationFrameTimeShare;
          break;
        case "SQ":
          YK = QK.longAnimationFrameScriptShare;
          break;
        case "mQ":
          YK = QK.framesOver50msPerMin;
          break;
        case "TQ":
          YK = QK.framesOver100msPerMin;
          break;
        case "GQ":
          YK = QK.missedFramesPerMin;
          break;
        case "EQ":
          YK = QK.missedFramesMainIdlePerMin;
          break;
        case "nQ":
          YK = QK.gpuPassMs;
          break;
        case "BQ":
          YK = QK.gpuSubmitToDoneMs;
          break;
        case "KW":
          YK = WK.lagP50Ms;
          break;
        case "wW":
          YK = WK.lagP90Ms;
          break;
        case "iW":
          YK = WK.heldShare;
          break;
        case "jW":
          YK = (0, jv.j)(sK);
          break;
        case "bQ":
          YK = jK;
          break;
        case "pW":
        case "aW":
        case "AW":
        case "XW":
        case "VW":
        case "rW":
        case "QW":
        case "WW":
        case "UW":
        case "vW":
        case "sW":
        case "uW":
        case "YW":
          YK = null;
          break;
        case "tW":
          YK = PK.busyness;
          break;
        case "RW":
          YK = PK.tasksPerMin;
          break;
        case "cW":
          YK = PK.keptPerMin;
          break;
        case "PW":
          YK = PK.replacedPerMin;
          break;
        case "qW":
          YK = cK.wearers;
          break;
        case "xW":
          YK = (0, hr.getPlatformType)();
          break;
        case "yW":
          YK = (0, hr.getGpuVendor)();
          break;
        case "zW":
          YK = aj.b[rK.backend];
          break;
        case "SW":
          YK = (0, Bs.b)();
          break;
        case "mW":
          YK = (0, hr.getOperatingSystem)();
          break;
        case "TW":
          YK = (0, hr.getTrafficSource)();
          break;
        case "GW":
          YK = null !== (pK = Ep.e.get("gameEntrySource")) && void 0 !== pK ? pK : Gs.g;
          break;
        case "EW":
          YK = null !== (aK = QK.frameLimiter) && void 0 !== aK ? aK : Gs.g;
          break;
        case "kW":
          YK = (0, Es.i)();
          break;
        case "lW":
          YK = null !== (AK = (0, ks.d)()) && void 0 !== AK ? AK : Gs.g;
          break;
        case "nW":
          YK = (0, Es.e)(uK.width, uK.height);
          break;
        case "BW":
          YK = (0, ms.j)(-(new Date).getTimezoneOffset());
          break;
        case "VU":
          YK = null !== (XK = rK.fallbackReason) && void 0 !== XK ? XK : Gs.g;
          break;
        case "WU":
          YK = "ready";
          break;
        case "UU":
          YK = (0, hr.getSoftwareRenderer)();
          break;
        case "wU":
          YK = (0, Kj.e)();
          break;
        case "iU":
          YK = (0, wj.d)().replayState;
          break;
        case "pU":
          YK = (0, wj.d)().replaySelection;
          break;
        case "aU":
          YK = null !== rK.shaderPackReach() ? "true" : "false";
          break;
        case "AU":
          YK = ij.shaderPackPage.presetLabel(null !== rK.shaderPackReach());
          break;
        case "XU": {
          const KK = rK.shaderPackImpl();
          YK = null === KK ? "none" : (0, Aj.g)(KK, RK);
          break
        }
        case "vU":
          YK = null !== (VK = rK.shaderPackReach()) && void 0 !== VK && VK.sceneDepth ? "true" : "false";
          break;
        case "sU":
          YK = (0, Aj.j)(rK.shaderPackReach());
          break;
        case "jU":
          YK = (0, pj.d)();
          break;
        case "tU":
          YK = fs.I;
          break;
        case "gU":
          YK = (0, yv.g)();
          break;
        case "IU":
          YK = ns.b;
          break;
        case "LU":
          YK = cK.shownBand;
          break;
        case "HU":
          YK = cK.nearBand;
          break;
        case "KU": {
          const KK = rK.sG();
          YK = null === KK ? Gs.g : String(KK);
          break
        }
        case "rU":
        case "QU":
          YK = Gs.g;
          break;
        default:
          throw new Error(`Unhandled field name: ${KK}`)
      }
      if (void 0 === YK) throw new Error(`Metric ${KK} has no value`);
      return YK
    }

    function Uj(KK) {
      return new vj(KK)
    }
    class vj {
      constructor(KK) {
        var wK, pK, aK;
        this.shell = KK, this.tracker = new Zv, this.gpu = new Tv, this.pacing = new lv, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new Ps, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.joinedSinceNone = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Sv, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.gameJoinedMs = 0, this.mainStall = new ps(this.tracker, ((KK, wK, iK, pK) => {
          this.shell.mainStalled(KK, wK, iK, pK)
        }), (KK => this.shell.uG(KK))), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || this.flush(), this.stopFirstFlushPoll())
        }, this.onVisibility = KK => {
          var wK, iK;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, KK.timeStamp), document.hidden) && (null === (wK = this.opens) || void 0 === wK || wK.hidden(), null === (iK = this.fights) || void 0 === iK || iK.take(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          var KK;
          this.mainStall.unloading(), null === (KK = this.fights) || void 0 === KK || KK.cut()
        }, this.onPageHide = () => {
          var KK;
          null === (KK = this.fights) || void 0 === KK || KK.take(), this.sending.drain()
        }, this.showFrames = function(KK) {
          const wK = gv.thisPageLoadSampled;
          let iK = 0;
          wK && "webgpu" !== KK.backend && KK.canvas.addEventListener("webglcontextlost", (() => {
            iK++
          }));
          const pK = new os.d,
            aK = new Zs({
              sampled: wK,
              backend: KK.backend,
              menuOpen: ds.s,
              inGame: () => KK.inGame(),
              renderLosses: () => iK + fs.M.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: xs,
              hideCauses: pK,
              send: KK => {
                let {
                  values: wK,
                  context: iK
                } = KK;
                (0, gv.logClientMeasurement)("tab_show_frames", wK, iK)
              }
            });
          return wK && pK.listen(), aK
        }(KK), this.opens = function(KK, wK) {
          if (!bs) return null;
          const iK = new Os({
            inGame: () => KK.inGame(),
            inFrame: () => KK.inFrame(),
            taskBegan: () => {
              wK.missedFrames.onTask(performance.now())
            },
            taskEnded: () => {
              wK.missedFrames.onTaskEnd(performance.now())
            },
            report: kV.Q
          });
          return iK.listen(), wK.judgeFrames((KK => {
            iK.rendered(KK)
          })), iK
        }(KK, this.tracker.limiterTelemetry), this.fights = cs(KK), this.worldgen = new Ks(KK.readWorldgenCounts), (0, ys.i)(KK.backend, KK.canvas, KK.adapterVendor), this.tracker.start((() => !KK.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), wK = "wasm", pK = () => {
          const {
            n: wK,
            sampleCount: iK
          } = (0, zs.f)();
          return `${KK.backend}, quality steps aim at up to ${Ss.e.target.maxFps} fps, pixel n ${wK}, msaa ${iK}`
        }, aK = wK => {
          wK.setLoadCounts(KK.readLoadCounts), this.frameDebug = wK, null !== this.game && wK.joined(!0, this.gameJoinedMs)
        }, (0, La.p)("frame") && iK.e(44).then((() => iK(66061))).then((KK => {
          let {
            startFrameDebug: iK
          } = KK;
          aK(iK(wK, pK()))
        }), (KK => {
          console.error("[debug:frame] the frame topic didn't load", KK)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(KK) {
        var wK;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(KK), this.tracker.onAnimationFrame(KK), null === (wK = this.frameDebug) || void 0 === wK || wK.animationFrame()
      }
      lastAnsweredPing() {
        return this.ping.lastAnswered()
      }
      sendsWent(KK, wK, iK) {
        this.ping.onFrame(KK.headerWord(vX.mb.PingSent), wK), this.sendsStartMs = wK, this.sendsEndMs = iK
      }
      frameRan(KK, wK, iK, pK) {
        var aK, AK, XK;
        this.ping.onFrame(KK.headerWord(vX.mb.PingSent), iK);
        const VK = this.tracker;
        this.pacing.onFrame(KK, VK.isSampling(), pK);
        const rK = KK.headerWord(vX.mb.TickUs) / 1e3 + (0, IX.H)();
        var QK;
        (VK.vI(rK), this.showFrames.frameRan(KK, pK), null !== this.game) && (null === (QK = this.frameDebug) || void 0 === QK || QK.inGame());
        const WK = this.sendsStartMs >= wK ? this.sendsEndMs - this.sendsStartMs : 0,
          UK = Math.max(0, iK - wK - rK - WK);
        if ("drawn" !== pK) {
          var vK, sK;
          if (null === (vK = this.frameDebug) || void 0 === vK || vK.wasmFrame(KK, wK, iK, pK, VK.isSampling(), rK), VK.limiterTelemetry.missedFrames.onUndrawnFrame(wK, iK), null === (sK = this.opens) || void 0 === sK || sK.undrawn(), "paced" === pK) this.pacedCpuMs += UK, this.mainStall.paced();
          else if ("skipped" === pK) {
            var jK;
            this.mainStall.reset(), null === (jK = this.fights) || void 0 === jK || jK.cut()
          }
          return
        }
        this.followGame(), null === (aK = this.frameDebug) || void 0 === aK || aK.wasmFrame(KK, wK, iK, pK, VK.isSampling(), rK), this.mainStall.drawn(wK), VK.onFrameStart(wK), null === (AK = this.opens) || void 0 === AK || AK.drawn(wK, VK.limiterTelemetry.missedFrames.verdict), null === (XK = this.fights) || void 0 === XK || XK.drawn(wK);
        this.gpu.onFrame(KK.headerWord(vX.mb.GpuSampled), KK.headerWord(vX.mb.GpuTimed), KK.headerWord(vX.mb.GpuFrameUs), VK.isSampling()) && VK.onGpuSampleStarted(), VK.onFrameCpu(UK + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(wK)
      }
      framePaced() {
        var KK;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (KK = this.frameDebug) || void 0 === KK || KK.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        null === this.shell.joinedGame() && (this.joinedSinceNone = !0), this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var KK, wK, iK;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), null === (KK = this.frameDebug) || void 0 === KK || KK.left(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (wK = this.opens) || void 0 === wK || wK.stop(), null === (iK = this.fights) || void 0 === iK || iK.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const KK = this.shell.joinedGame();
        if (KK !== this.game) {
          var wK;
          const AK = null === this.game;
          if (this.game = KK, null !== KK) {
            var iK;
            const KK = AK || this.joinedSinceNone;
            KK && (this.gameJoinedMs = performance.now()), null === (iK = this.frameDebug) || void 0 === iK || iK.joined(KK)
          } else {
            var pK;
            null === (pK = this.frameDebug) || void 0 === pK || pK.left()
          }
          var aK;
          if (this.joinedSinceNone = !1, this.tracker.snapshotAndReset(), null === (wK = this.fights) || void 0 === wK || wK.gameLeft(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, AK) this.mainStall.newGame(), null === (aK = this.fights) || void 0 === aK || aK.newGame();
          else this.mainStall.reset()
        }
        return null !== KK
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(KK) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = KK
        }
        this.fpsFrames++;
        const wK = KK - this.fpsSpanStartMs;
        if (!(wK < zv.d)) {
          if (!document.hidden) {
            const iK = 1e3 * this.fpsFrames / wK;
            this.firstSpanFps ??= iK, this.initialFps = this.firstSpanFps, this.fpsOverTime = iK, (0, tX.o)({
              fps: iK,
              startMs: this.fpsSpanStartMs,
              endMs: KK
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = KK
        }
      }
      flush() {
        this.sending.drain();
        const KK = this.followGame(),
          {
            cpuFrameMs: wK,
            refreshHz: iK,
            cpuBottleneck: pK,
            frameIntervalCv: aK,
            ...AK
          } = this.tracker.snapshotAndReset(),
          XK = this.shell.inGame(),
          VK = XK && this.inGameAtLastFlush,
          rK = VK ? AK : function(KK) {
            let {
              frameLimiter: wK
            } = KK;
            return {
              ...fv,
              frameLimiter: null === wK ? null : "unknown"
            }
          }(AK),
          QK = this.pacing.snapshotAndReset(VK),
          WK = (0, as.j)();
        this.inGameAtLastFlush = XK;
        const UK = this.shell.canSend(),
          vK = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && UK);
        this.ranSinceFlush = !document.hidden && UK, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const sK = this.shell.shaderPackSpotFrames(),
          jK = this.spotFramesAtLastFlush,
          tK = null !== sK && null !== jK && sK !== jK && sK > 0;
        if (this.spotFramesAtLastFlush = sK, !KK || !UK) return;
        const RK = !this.hasFlushedSinceConnect;
        this.hasFlushedSinceConnect = !0;
        const cK = performance.now(),
          uK = (0, yv.o)((0, yv.m)(cK), this.unsentPage),
          YK = new rj({
            shell: this.shell,
            frame: {
              cpuFrameMs: wK,
              refreshHz: iK,
              cpuBottleneck: pK,
              frameIntervalCv: aK,
              ...rK
            },
            pacing: QK,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: uK,
            spotDrawn: tK,
            worn: WK,
            worldgen: vK
          }),
          qK = this.game;
        let gK = null,
          IK = !1;
        this.sending.start([() => YK.step(40), () => (gK = function(KK) {
          const wK = (0, bi.h)((0, vA.j)(KK)),
            iK = new Uint8Array(PK.Hd.BYTES + wK.length);
          return new DataView(iK.buffer).setUint16(0, vA.c.AnalyticsUpdate, !0), iK.set(wK, PK.Hd.BYTES), iK
        }(YK.data), !0), () => (IK = null !== gK && this.send(qK, uK, gK), !0), () => (IK && (0, yv.k)(YK.data, "wasm", cK), !0)]), (document.hidden || RK) && this.sending.drain()
      }
      send(KK, wK, iK) {
        return this.shell.joinedGame() === KK && this.shell.canSend() ? function(KK, wK, iK) {
          return (0, WA.b)(), KK(PK.k.Send, wK, iK)
        }(this.shell.writeCmd, RK.Kd, iK) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, jv.i), !0) : (this.unsentPage = wK, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = wK, !1)
      }
    }
    var sj = iK(1904),
      jj = iK(1112),
      tj = iK(1208),
      Rj = iK(775),
      cj = iK(42807),
      Pj = iK(8414);
    const uj = new Set(["forward", "backward", "left", "right"].flatMap((KK => us.m[KK]))),
      Yj = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class qj {
      constructor(KK) {
        this.deps = KK, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(KK, wK, iK) {
        const pK = gj(KK, wK);
        !this.reported && null !== pK && this.deps.inTouchLayout() && (this.held.add(pK), this.keys.add(`${KK||"none"}/${wK}`), this.since ??= iK)
      }
      keyUp(KK, wK) {
        const iK = gj(KK, wK);
        null !== iK && this.held.delete(iK), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(KK) {
        if (this.reported || null === this.since) return;
        const wK = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === wK) return void this.releaseAll();
        if (KK - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, wK)), this.padInHold ||= this.deps.padActive(), KK - this.since < 1500) return;
        const iK = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, iK || this.stillHolds++, (iK || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: iK,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (iK ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function gj(KK, wK) {
      if ("" !== KK) return uj.has(KK) ? KK : null;
      const iK = wK.toLowerCase();
      return Yj.has(iK) ? iK : null
    }

    function Ij() {
      const KK = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((KK => KK ? [KK.id.slice(0, 60)] : []));
      return KK.length > 0 ? KK.join(" | ") : "none"
    }

    function Lj(KK) {
      const wK = KK.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, gv.logClientLineFromEveryPage)(wK, {
        ...(0, tj.e)(),
        client: "wasm",
        keys: KK.keys.slice(0, 120),
        holds: String(KK.holds),
        max_speed: KK.maxSpeed.toFixed(2),
        active_device: Ep.e.get("activeInputDevice"),
        pads: Ij().slice(0, 160),
        pad_holds: String(KK.padHolds),
        focused: String(document.hasFocus()),
        site: Rj.siteUsed,
        mobile: String((0, hr.isMobile)()),
        SW: (0, Bs.b)(),
        android: String((0, jj.e)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, jj.j)(navigator.userAgent))
      })
    }

    function Hj(KK) {
      const wK = new qj({
        speed: () => function(KK) {
          if (null === KK || void 0 === KK || !KK.isCoreRunning || !KK.localPlayerAlive()) return null;
          const wK = KK.api.apiView;
          return Math.hypot(PK.r.localVel(wK, 0, 0), PK.r.localVel(wK, 0, 2))
        }(KK()),
        inTouchLayout: () => Ep.e.get("isTouchScreen") && "inGame" === Ep.e.get("gameState") && !(0, ds.s)(),
        joystickPushed: cj.g,
        padActive: sj.p,
        report: Lj
      });
      let iK = 0;
      const pK = () => {
          window.clearInterval(iK), iK = 0
        },
        aK = KK => {
          KK.repeat || (0, Pj.e)(KK.target) || (wK.keyDown(KK.code, KK.key, performance.now()), wK.timing && 0 === iK && (iK = window.setInterval((() => {
            wK.sample(performance.now()), wK.done ? VK() : wK.timing || pK()
          }), 100)))
        },
        AK = KK => {
          wK.keyUp(KK.code, KK.key)
        },
        XK = () => {
          wK.releaseAll()
        };
      window.addEventListener("keydown", aK, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", AK, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", XK);
      const VK = () => {
        pK(), window.removeEventListener("keydown", aK, {
          capture: !0
        }), window.removeEventListener("keyup", AK, {
          capture: !0
        }), window.removeEventListener("blur", XK)
      };
      return VK
    }
    var hj = iK(10634);
    const Nj = (0, Ap.n)("Noticeboard"),
      bj = (0, Ap.n)("Standing Noticeboard|meta|rot4|lrud");

    function Cj(KK) {
      return Nj <= KK && KK <= bj
    }
    const Dj = new Uint8Array(bj - Nj + 1);
    for (let Qt = Nj; Qt <= bj; Qt++) Dj[Qt - Nj] = (0, hj.l)(Ap.k[Qt].meta.metaStr);
    const Jj = 64,
      Mj = Jj * Jj,
      [Oj, dj, fj, ej] = [0, 1, 2, 3];

    function oj(KK) {
      var wK, iK;
      return "string" === typeof(null === KK || void 0 === KK || null === (wK = KK.persisted) || void 0 === wK || null === (iK = wK.shared) || void 0 === iK ? void 0 : iK.text)
    }

    function Fj(KK, wK) {
      let [iK, , pK] = wK;
      const [aK, , AK] = hj.s[KK][dj];
      return iK * aK + pK * AK
    }

    function Zj(KK, wK, iK) {
      return iK[1] - wK[1] || Fj(KK, wK) - Fj(KK, iK)
    }

    function xj(KK, wK, iK, pK, aK) {
      var AK;
      let XK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : KK(wK[0], wK[1], wK[2]);
      if (!(Dj[XK - Nj] & 1 << iK)) return null;
      const [VK, rK, QK] = hj.s[aK][iK], WK = [wK[0] + VK, wK[1] + rK, wK[2] + QK], UK = KK(WK[0], WK[1], WK[2]), vK = null === (AK = Ap.k[UK]) || void 0 === AK ? void 0 : AK.meta;
      return (null === vK || void 0 === vK ? void 0 : vK.rootId) === pK && vK.rot === aK && Dj[UK - Nj] & 1 << (1 ^ iK) ? WK : null
    }

    function yj(KK, wK, iK, pK) {
      const aK = KK(wK, iK, pK);
      if (!Cj(aK)) return null;
      const {
        rootId: AK,
        rot: XK
      } = Ap.k[aK].meta, VK = (wK, iK) => {
        let pK = wK,
          aK = 1;
        for (let VK = xj(KK, pK, iK, AK, XK); VK && aK < Jj; VK = xj(KK, pK, iK, AK, XK)) pK = VK, aK++;
        return {
          end: pK,
          cells: aK
        }
      }, rK = VK(VK([wK, iK, pK], Oj).end, fj).end, QK = VK(rK, dj).cells, [WK, , UK] = hj.s[XK][dj];
      let vK = 1;
      KK: for (; vK < Jj; vK++)
        for (let wK = 0; wK < QK; wK++)
          if (!xj(KK, [rK[0] + WK * wK, rK[1] - vK + 1, rK[2] + UK * wK], ej, AK, XK)) break KK;
      return {
        anchor: rK,
        rootId: AK,
        rot: XK,
        width: QK,
        height: vK
      }
    }

    function zj(KK, wK) {
      for (const iK of function(KK) {
          let {
            anchor: wK,
            rot: iK,
            width: pK,
            height: aK
          } = KK;
          const [AK, , XK] = hj.s[iK][dj], VK = [];
          for (let rK = 0; rK < aK; rK++)
            for (let KK = 0; KK < pK; KK++) VK.push([wK[0] + AK * KK, wK[1] - rK, wK[2] + XK * KK]);
          return VK
        }(KK))
        if (oj(wK(iK[0], iK[1], iK[2]))) return iK;
      return null
    }

    function Sj(KK, wK, iK, pK, aK) {
      const AK = KK(iK, pK, aK);
      if (!Cj(AK)) return null;
      const {
        rootId: XK,
        rot: VK
      } = Ap.k[AK].meta, rK = [
        [iK, pK, aK]
      ], QK = new Set([rK[0].join()]);
      let WK = rK[0],
        UK = null;
      for (let vK = 0; vK < rK.length; vK++) {
        const iK = rK[vK];
        if (Zj(VK, iK, WK) < 0 && (WK = iK), oj(wK(iK[0], iK[1], iK[2]))) {
          const wK = yj(KK, iK[0], iK[1], iK[2]);
          (!UK || Zj(VK, wK.anchor, UK.anchor) < 0) && (UK = wK)
        }
        for (let wK = 0; wK < 4 && rK.length < Mj; wK++) {
          const pK = xj(KK, iK, wK, XK, VK);
          pK && !QK.has(pK.join()) && (QK.add(pK.join()), rK.push(pK))
        }
      }
      return UK ??= yj(KK, WK[0], WK[1], WK[2]), {
        cells: rK,
        topLeft: WK,
        rect: UK,
        textCell: zj(UK, wK)
      }
    }

    function mj(KK, wK, iK) {
      const pK = new Map;
      return function(KK, wK, iK) {
        var pK, aK, AK, XK, VK, rK, QK;
        const WK = Sj(KK, wK, iK[0], iK[1], iK[2]),
          UK = WK ? null !== (pK = WK.textCell) && void 0 !== pK ? pK : WK.rect.anchor : iK,
          vK = wK(UK[0], UK[1], UK[2]);
        return {
          pos: [iK[0], iK[1], iK[2]],
          noticeboardSpan: WK && {
            width: WK.rect.width,
            height: WK.rect.height
          },
          text: null !== (aK = null === vK || void 0 === vK || null === (AK = vK.persisted) || void 0 === AK || null === (XK = AK.shared) || void 0 === XK ? void 0 : XK.text) && void 0 !== aK ? aK : "",
          textSize: null !== (VK = null === vK || void 0 === vK || null === (rK = vK.persisted) || void 0 === rK || null === (QK = rK.shared) || void 0 === QK ? void 0 : QK.textSize) && void 0 !== VK ? VK : null
        }
      }(((KK, iK, pK) => wK.jr(KK, iK, pK)), ((wK, iK, aK) => {
        const AK = `${wK},${iK},${aK}`;
        return pK.has(AK) || pK.set(AK, (0, wA.d)(KK, wK, iK, aK)), pK.get(AK)
      }), iK)
    }

    function Tj(KK) {
      if (KK === OV.b) return 0;
      const wK = (0, oV.b)(KK);
      if (void 0 !== wK && wK <= gX.MAX_BLOCK_ID) return wK;
      const iK = (0, oV.b)(KK.split("|")[0]);
      if (void 0 !== iK && iK <= gX.MAX_BLOCK_ID && (0, gX.rootMetaDescOf)(iK) === KK) return iK;
      throw new Error(`Invalid block name. You sent ${KK}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function Gj(KK) {
      const wK = null !== KK && 0 !== (PK.r.playerFlags(KK.api.apiView, 0) & PK.rd.CursorAim);
      wK !== (0, Is.B)() && (0, Is.S)(wK, null !== KK)
    }

    function Ej(KK) {
      return (0, ZX.c)(xX.H, KK)
    }
    var kj = iK(44858);
    const lj = new class {
      constructor(KK) {
        this.importGame = KK, this.loads = new Map, this.loaded = new Map
      }
      load(KK) {
        const wK = (0, XK.yb)(KK);
        if (!VK.has(wK)) return Promise.resolve(void 0);
        let iK = this.loads.get(wK);
        return iK || (iK = this.importGame(wK).then((KK => {
          const iK = KK.default;
          if ("function" !== typeof iK) throw new Error(`${wK}'s client code has no default-exported factory`);
          return this.loaded.set(wK, iK), iK
        })).catch((KK => {
          throw this.loads.delete(wK), KK
        })), this.loads.set(wK, iK)), iK
      }
      loadedFactory(KK) {
        const wK = (0, XK.yb)(KK);
        if (!VK.has(wK)) return;
        const iK = this.loaded.get(wK);
        if (!iK) throw new Error(`${wK}'s client code started before it loaded`);
        return iK
      }
    }((KK => iK(54864)(`./${KK}/${KK}Client`)));
    let nj = null,
      Bj = null;
    async function Kt(KK) {
      nj ??= Promise.all([iK.e(133), iK.e(36)]).then((() => iK(66006))).then((KK => {
        Bj = KK.createDefaultClientPlugins
      }), (KK => {
        throw nj = null, KK
      })), await Promise.all([lj.load(KK), nj])
    }

    function wt(KK) {
      KK.load(new la(qV, new LV, void 0, cV.k))
    }
    let it = !1;
    const pt = new WeakMap;

    function At(KK) {
      try {
        KK()
      } catch (wK) {
        console.error("[bloxd-wasm-client] a session-end step failed", wK)
      }
    }

    function Xt(KK, wK) {
      ! function() {
        var KK, wK;
        Va.Howler.volume();
        const iK = Va.Howler;
        null === (KK = iK._autoResume) || void 0 === KK || KK.call(iK), null === (wK = iK._autoSuspend) || void 0 === wK || wK.call(iK)
      }();
      const iK = new LK(wK.core, wK.memory, wK.audio);
      let XK;
      try {
        XK = new TV(iK, wK.options)
      } catch (sK) {
        return KK.crash(EV.z, sK), null
      }(0, WK.d)(GV(iK, XK));
      const VK = new hU({
        running: KK,
        api: iK,
        core: wK.core,
        memory: wK.memory,
        staleOr: wK.staleOr,
        reportFault: wK.reportReplayFault,
        options: wK.options,
        sessionInfo: wK.sessionInfo,
        replayShaderPack: wK.replayShaderPack
      });
      (0, IX.v)();
      const vK = new VV({
        api: iK,
        tables: XK,
        sessionInfo: wK.sessionInfo,
        gameFactory: KK => lj.loadedFactory(KK),
        defaultPlugins: (KK, wK, iK, pK) => {
          if (null === Bj) throw new Error("The default plugins started before they loaded");
          return Bj(KK, wK, iK, pK)
        },
        serverOptions: wK.options,
        onNetEvent: KK => {
          VK.netEvent(KK), wK.onNetEvent(KK)
        },
        playSound: (KK, iK, pK, aK, AK, XK, VK) => wK.audio.playGame(KK, iK, pK, aK, AK, XK, VK),
        preloadSounds: KK => {
          wK.audio.preload(ya(KK))
        },
        onSessionEnd: () => {
          At(AK.o), At(JV), At((() => {
            aK.h.closeDialog()
          })), At((() => {
            wK.audio.endSession()
          }))
        },
        beforeWrite: wK.beforeWrite,
        beforeOp: wK.beforeOp,
        cameraScreen: DV,
        showCameraFacing: MV,
        reportCameraFault: wK.reportCameraFault,
        onEventOverflow: wK.onEventOverflow,
        screenBandY: QK.h,
        replayEntities: VK.entityHooks,
        hasPackModel: wK.hasPackModel,
        connectionSuspended: wK.connectionSuspended,
        batchUpdates: KK => {
          (0, pK.unstable_batchedUpdates)(KK)
        }
      });
      return vK.attach(KK), pt.set(vK, VK), UV(vK.items, wK.audio), wK.audio.preload(ya(RV)),
        function(KK) {
          KK.setClientFreeCameraGrant("isDev", !1);
          const wK = wK => {
            KK.setClientFreeCameraGrant("hasDeveloperRank", wK.playerHasRank("developer"))
          };
          rt.set(KK, (0, rK.o)("userContextUpdated", wK))
        }(vK), it || (it = !0, (0, rK.o)("appManagerUpdated|menuStack", (KK => {
          0 === KK.length && (0, UK.q)().includes(UK.e) && (0, UK.s)(UK.e)
        }))), vK
    }

    function Vt(KK) {
      try {
        KK.closeGame()
      } finally {
        var wK, iK;
        null === (wK = pt.get(KK)) || void 0 === wK || wK.stop(), pt.delete(KK), null === (iK = rt.get(KK)) || void 0 === iK || iK(), rt.delete(KK)
      }
    }
    const rt = new WeakMap
  },
  39700: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK,
      f: () => WK,
      i: () => XK
    });
    var pK = iK(96),
      aK = iK(746),
      AK = iK(6655);

    function XK(KK, wK, iK) {
      if ("webgpu" === KK) return iK ? ((0, pK.seedGpuVendor)(iK), {
        vendor: iK,
        renderer: ""
      }) : null;
      try {
        const iK = UK(KK, wK);
        "webgl" === KK && iK && (0, aK.v)(iK);
        const XK = null === iK || void 0 === iK ? void 0 : iK.getExtension("WEBGL_debug_renderer_info");
        if (iK && XK) {
          const KK = String(iK.getParameter(XK.UNMASKED_VENDOR_WEBGL)),
            wK = String(iK.getParameter(XK.UNMASKED_RENDERER_WEBGL));
          return (0, pK.seedGpuVendor)(KK), (0, aK.C)(KK, wK), (0, AK.k)(wK), {
            vendor: KK,
            renderer: wK
          }
        }
        iK && (0, aK.C)(String(iK.getParameter(iK.VENDOR)), String(iK.getParameter(iK.RENDERER)))
      } catch {}
      return (0, AK.t)(), null
    }
    const VK = !0;
    let rK = !1;

    function QK(KK) {
      const wK = [];
      try {
        const iK = UK("webgl", KK);
        if (iK) {
          const KK = iK.getExtension("WEBGL_debug_renderer_info"),
            pK = [iK.VENDOR, iK.RENDERER, ...KK ? [KK.UNMASKED_VENDOR_WEBGL, KK.UNMASKED_RENDERER_WEBGL] : []];
          wK.push(...pK.map((KK => String(iK.getParameter(KK)))))
        }
      } catch {}
      const iK = wK.join(" ");
      rK = VK && /PowerVR|Imagination/.test(iK) && iK.includes("ANGLE"), rK && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function WK() {
      return rK
    }

    function UK(KK, wK) {
      return "transferControlToOffscreen" in wK ? "webgl" === KK ? wK.getContext("webgl2") : wK.getContext("webgl") : wK.getContext("webgl2")
    }
  },
  54828: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK,
      g: () => VK
    });
    var pK = iK(10618),
      aK = iK(10591),
      AK = iK(146),
      XK = iK(6848);
    const VK = {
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
      ...rK("White"),
      ...rK("Orange"),
      ...rK("Magenta"),
      ...rK("Light Blue"),
      ...rK("Yellow"),
      ...rK("Lime"),
      ...rK("Pink"),
      ...rK("Gray"),
      ...rK("Light Gray"),
      ...rK("Cyan"),
      ...rK("Purple"),
      ...rK("Blue"),
      ...rK("Brown"),
      ...rK("Green"),
      ...rK("Red"),
      ...rK("Black"),
      ...rK("Draugr"),
      ...rK("Skull"),
      ...rK("Rainbow"),
      ...QK("Sheep"),
      ...QK("Cow"),
      ...QK("Pig"),
      ...QK("Horse"),
      ...QK("Camel"),
      ...QK("Wolf"),
      ...QK("Deer"),
      ...QK("Wildcat"),
      ...WK("Radar"),
      ...WK("Inactive Radar"),
      ...WK("Active Radar"),
      ...UK("Magenta"),
      ...UK("Light Gray"),
      ...UK("Red"),
      ...UK("White"),
      ...UK("Orange"),
      ...UK("Light Blue"),
      ...UK("Yellow"),
      ...UK("Lime"),
      ...UK("Pink"),
      ...UK("Gray"),
      ...UK("Cyan"),
      ...UK("Purple"),
      ...UK("Blue"),
      ...UK("Brown"),
      ...UK("Green"),
      ...UK("Black"),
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
        const KK = "Lunite Auto Miner";
        return {
          [KK]: {
            positions: [{
              block: KK,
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
          [`${KK}|meta|rot2`]: {
            positions: [{
              block: `${KK}|meta|rot2`,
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
          [`${KK}|meta|rot3`]: {
            positions: [{
              block: `${KK}|meta|rot3`,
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
          [`${KK}|meta|rot4`]: {
            positions: [{
              block: `${KK}|meta|rot4`,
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
        const KK = {
            1: KK => ({
              x: 0,
              z: KK
            }),
            2: KK => ({
              x: KK,
              z: 0
            }),
            3: KK => ({
              x: 0,
              z: -KK
            }),
            4: KK => ({
              x: -KK,
              z: 0
            })
          },
          wK = {};
        for (let iK = 1; iK <= 4; iK++) {
          const aK = 1 === iK ? "" : `|meta|rot${iK}`;
          wK[`${pK.e[0].block}${aK}`] = {
            positions: pK.e.map((wK => {
              let {
                block: pK,
                y: AK,
                z: XK
              } = wK;
              return {
                block: `${pK}${aK}`,
                y: AK,
                ...KK[iK](XK)
              }
            }))
          }
        }
        return wK
      }(),
      ... function() {
        const KK = {};
        for (let wK = 1; wK <= pK.m; wK++) {
          const iK = (0, pK.lc)(wK),
            aK = pK.o[wK - 1],
            AK = [{
              block: iK,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const KK of pK.k)
            for (let wK = 1; wK <= aK; wK++) {
              if ("southwest" === KK && 1 === wK) continue;
              const {
                x: iK,
                z: aK
              } = pK.l[KK];
              AK.push({
                block: (0, pK.ic)(KK, wK),
                x: iK,
                y: wK - 1,
                z: aK
              })
            }
          KK[iK] = {
            positions: AK
          }
        }
        return KK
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
        const KK = {};
        for (const wK in aK.k) {
          const {
            model: iK,
            meta: pK
          } = aK.k[wK];
          if ("door" === iK && !wK.includes("|") && !wK.startsWith("_") && wK === pK.rootName)
            for (let aK = 1; aK <= 4; aK++)
              for (const iK of [!1, !0]) {
                const pK = (0, XK.m)(wK, aK, iK);
                KK[pK] = {
                  positions: [{
                    block: pK,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, XK.m)(`_${wK} Top`, aK, iK),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return KK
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

    function rK(KK) {
      return {
        [`${KK} Banner`]: {
          positions: [{
            block: `${KK} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${KK} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${KK} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${KK} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${KK} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${KK} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${KK} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${KK} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${KK} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${KK} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${KK} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${KK} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${KK} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${KK} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function QK(KK) {
      const wK = (0, AK.Fb)(KK);
      return {
        [wK]: {
          positions: [{
            block: wK,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${wK} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${wK} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${wK} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${wK}|meta|rot2`]: {
          positions: [{
            block: `${wK}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${wK} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${wK} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${wK} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${wK}|meta|rot3`]: {
          positions: [{
            block: `${wK}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${wK} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${wK} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${wK} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${wK}|meta|rot4`]: {
          positions: [{
            block: `${wK}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${wK} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${wK} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${wK} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function WK(KK) {
      const wK = `_${KK} Back`,
        iK = `_${KK} Dish`;
      return {
        [KK]: {
          positions: [{
            block: KK,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: wK,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: iK,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${KK}|meta|rot2`]: {
          positions: [{
            block: `${KK}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${wK}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${iK}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${KK}|meta|rot3`]: {
          positions: [{
            block: `${KK}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${wK}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${iK}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${KK}|meta|rot4`]: {
          positions: [{
            block: `${KK}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${wK}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${iK}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function UK(KK) {
      const wK = `Small ${KK} Pod`;
      return {
        [wK]: {
          positions: [{
            block: wK,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${KK} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${KK} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const sK in VK) {
      for (const KK of VK[sK].positions)
        if (KK.id = aK.k[KK.block].id, sK === KK.block && (0 !== KK.x || 0 !== KK.y || 0 !== KK.z)) throw new Error(`Multiblock "${sK}" has main block "${KK.block}" at non-origin position (${KK.x}, ${KK.y}, ${KK.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      VK[aK.k[sK].id] = VK[sK]
    }
    const vK = {};
    for (const sK in VK)
      for (const {
          block: KK,
          x: wK,
          y: iK,
          z: pK
        }
        of VK[sK].positions) {
        const AK = {
          mainMultiblock: sK,
          compX: wK,
          compY: iK,
          compZ: pK
        };
        vK[KK] = AK, vK[aK.k[KK].id] = AK
      }
  },
  44490: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      h: () => aK
    });
    const pK = ["creative", "useCreativeInventory"];

    function aK(KK) {
      return Boolean(KK("creative")) || Boolean(KK("useCreativeInventory"))
    }
  },
  39405: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      f: () => VK,
      j: () => XK,
      n: () => aK,
      q: () => pK
    });
    const pK = {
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
      aK = "/textures/dayNight/sun.png",
      AK = "/textures/dayNight/moon.png",
      XK = "/textures/dayNight/stars",
      VK = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45804: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK,
      f: () => AK,
      j: () => VK,
      n: () => XK,
      p: () => QK
    });
    const pK = 64,
      aK = 8e3,
      AK = 20,
      XK = 10,
      VK = 5e3,
      rK = VK + 3e3;

    function QK(KK, wK) {
      const iK = JSON.stringify(wK);
      return 0 === KK.length || KK.length > pK || iK.length > aK ? (console.error(`Not sending game message ${JSON.stringify(KK.slice(0,pK))}: its type must be 1-${pK} characters and its data's JSON at most ${aK} (${iK.length})`), null) : {
        wV: KK,
        iV: iK
      }
    }
  },
  44482: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      e: () => VK
    });
    var pK = iK(146),
      aK = iK(10680);
    const AK = new Set(aK.k),
      XK = new Map;

    function VK(KK, wK) {
      let iK = XK.get(wK);
      void 0 === iK && (iK = new Map, XK.set(wK, iK));
      let aK = iK.get(KK);
      return void 0 === aK && (aK = `${KK}${(0,pK.m)(wK)}`, iK.set(KK, aK)), aK
    }
  },
  54832: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK
    });
    const pK = {
      RQ: 1,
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
  54864: (KK, wK, iK) => {
    var pK = {
      "./bedwars/bedwarsClient": [66064, 191, 229, 144, 233, 10],
      "./bridgeBattle/bridgeBattleClient": [66196, 11],
      "./buildAFactory2/buildAFactory2Client": [66200, 104, 103, 105, 101, 230, 12],
      "./carDash/carDashClient": [66237, 105, 13],
      "./classic/classicClient": [66240, 14],
      "./classic/smp2/smp2Client": [66249, 15],
      "./clutch/clutchClient": [66268, 16],
      "./containmentBreach/containmentBreachClient": [66276, 17],
      "./cooking/cookingClient": [66418, 18],
      "./defusal/defusalClient": [66423, 19],
      "./frontline/frontlineClient": [66425, 104, 103, 105, 101, 20],
      "./goalRush/goalRushClient": [66455, 21],
      "./greenville/greenvilleClient": [66463, 180, 22],
      "./hideseek/hideseekClient": [66547, 23],
      "./luckyBedwars/luckyBedwarsClient": [66556, 191, 229, 144, 233, 24],
      "./murderMystery/murderMysteryClient": [66562, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [66567, 26],
      "./oneBlock/oneBlockClient": [66573, 27],
      "./plots/plotsClient": [66590, 230, 28],
      "./pvpCiv/pvpCivClient": [66670, 29],
      "./secretSanta/secretSantaClient": [66679, 30],
      "./shooting/shootingClient": [66696, 229, 144, 31],
      "./skyIslands/skyIslandsClient": [66703, 32],
      "./skyblock/skyblockClient": [66705, 104, 326, 133, 180, 33],
      "./snowballForts/snowballFortsClient": [66802, 229, 34],
      "./tsunami/tsunamiClient": [66804, 35]
    };

    function aK(KK) {
      if (!iK.o(pK, KK)) return Promise.resolve().then((() => {
        var wK = new Error("Cannot find module '" + KK + "'");
        throw wK.code = "MODULE_NOT_FOUND", wK
      }));
      var wK = pK[KK],
        aK = wK[0];
      return Promise.all(wK.slice(1).map(iK.e)).then((() => iK(aK)))
    }
    aK.keys = () => Object.keys(pK), aK.id = 54864, KK.exports = aK
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);