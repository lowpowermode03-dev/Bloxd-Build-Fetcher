export const id = 82;
export const ids = [82];
export const modules = {
  55111: (DD, ED, aD) => {
    var cD = {
      "./bedwars/bedwarsClient": [66267, 192, 230, 145, 234, 10],
      "./bridgeBattle/bridgeBattleClient": [66370, 11],
      "./buildAFactory2/buildAFactory2Client": [66372, 105, 104, 106, 101, 231, 12],
      "./carDash/carDashClient": [66441, 106, 13],
      "./classic/classicClient": [66443, 14],
      "./classic/smp2/smp2Client": [66449, 15],
      "./clutch/clutchClient": [66460, 16],
      "./containmentBreach/containmentBreachClient": [66463, 17],
      "./cooking/cookingClient": [66592, 18],
      "./defusal/defusalClient": [66600, 19],
      "./frontline/frontlineClient": [66604, 105, 104, 106, 101, 20],
      "./goalRush/goalRushClient": [66628, 21],
      "./greenville/greenvilleClient": [66636, 181, 22],
      "./hideseek/hideseekClient": [66730, 23],
      "./luckyBedwars/luckyBedwarsClient": [66738, 192, 230, 145, 234, 24],
      "./murderMystery/murderMysteryClient": [66742, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [66746, 26],
      "./oneBlock/oneBlockClient": [66753, 27],
      "./plots/plotsClient": [66771, 231, 28],
      "./pvpCiv/pvpCivClient": [66838, 29],
      "./secretSanta/secretSantaClient": [66846, 30],
      "./shooting/shootingClient": [66859, 230, 145, 31],
      "./skyIslands/skyIslandsClient": [66866, 32],
      "./skyblock/skyblockClient": [66874, 105, 328, 134, 181, 33],
      "./snowballForts/snowballFortsClient": [66974, 230, 34],
      "./tsunami/tsunamiClient": [66979, 35]
    };

    function mD(DD) {
      if (!aD.o(cD, DD)) return Promise.resolve().then((() => {
        var ED = new Error("Cannot find module '" + DD + "'");
        throw ED.code = "MODULE_NOT_FOUND", ED
      }));
      var ED = cD[DD],
        mD = ED[0];
      return Promise.all(ED.slice(1).map(aD.e)).then((() => aD(mD)))
    }
    mD.keys = () => Object.keys(cD), mD.id = 55111, DD.exports = mD
  },
  55102: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD,
      i: () => nD,
      l: () => FD,
      o: () => VD,
      q: () => CD
    });
    var cD = aD(866),
      mD = aD(4676),
      kD = aD(3777),
      TD = aD(409);
    const vD = Object.freeze({
      wearers: null,
      shownBand: cD.g,
      nearBand: cD.g
    });

    function nD() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function sD(DD) {
      for (const ED of mD.q) DD[ED] = 0
    }
    const ID = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let uD = 0,
      yD = 0;

    function SD(DD, ED) {
      var aD, cD;
      const mD = DD[ED];
      return void 0 !== mD && "default" !== (null !== (aD = null === (cD = (0, kD.i)(ED, mD)) || void 0 === cD ? void 0 : cD.cosmeticPack) && void 0 !== aD ? aD : "default")
    }

    function CD(DD, ED, aD, cD) {
      DD.players++, DD.aura += aD ? 1 : 0, DD.pet += cD ? 1 : 0, DD.cape += void 0 !== ED.cape && ED.cape !== TD.h ? 1 : 0, DD.other += SD(ED, "walk") || SD(ED, "hands") ? 1 : 0
    }

    function FD(DD, ED) {
      for (const aD of mD.q) ID[aD] += DD[aD];
      uD += ED, yD++
    }

    function jD(DD, ED, aD) {
      const cD = Math.round(DD),
        mD = ED.findIndex((DD => cD < DD));
      return aD[mD < 0 ? ED.length : mD]
    }

    function VD() {
      if (0 === yD) return vD;
      const DD = {
        wearers: mD.q.map((DD => ID[DD] / yD)),
        shownBand: jD(uD / yD, [1, 4, 12], cD.K),
        nearBand: jD(ID.players / yD, [2, 6, 16], cD.B)
      };
      return sD(ID), uD = 0, yD = 0, DD
    }
  },
  46161: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      d: () => TD
    });
    var cD = aD(140),
      mD = aD(40138);

    function kD(DD, ED) {
      return "pet" === DD || "aura" === DD ? (0, mD.b)(ED, DD) : null
    }

    function TD(DD, ED) {
      var aD, kD, TD;
      return null !== (aD = null !== (kD = (0, cD.b)(DD, ED)) && void 0 !== kD ? kD : null === (TD = (0, mD.f)(ED)) || void 0 === TD ? void 0 : TD.ownInFirstPerson) && void 0 !== aD && aD
    }
  },
  10917: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      h: () => kD
    });
    var cD = aD(10903);
    let mD = {
      open: async () => {
        throw new Error(cD.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function kD(DD) {
      mD = DD
    }

    function TD() {
      return mD
    }
  },
  55094: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      h: () => mD
    });
    const cD = new Map;

    function mD(DD, ED) {
      cD.set(DD, ED)
    }

    function kD(DD) {
      return DD ? cD.get(DD) : void 0
    }
  },
  10903: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => sD,
      i: () => ID,
      j: () => nD
    });
    var cD = aD(28);
    const mD = 1500,
      kD = 1e3,
      TD = {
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
      vD = new Set(Object.values(TD).filter((DD => "Error" === DD.type)).map((DD => DD.text)));

    function nD(DD) {
      return DD instanceof Error && vD.has(DD.message) ? DD.message : void 0
    }

    function sD(DD) {
      cD.l.Ou("hideBottomMessage", DD.text)
    }

    function ID(DD) {
      var ED;
      const aD = null !== (ED = DD.timeoutMs) && void 0 !== ED ? ED : "Error" === DD.type ? mD : kD;
      cD.l.Ou("showBottomMessage", {
        message: DD.text,
        timeoutLength: aD,
        type: DD.type
      })
    }
  },
  46154: (DD, ED, aD) => {
    function cD(DD) {
      switch (DD.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    aD.d(ED, {
      d: () => kD,
      e: () => TD,
      i: () => mD,
      l: () => cD
    });
    const mD = 8,
      kD = 4,
      TD = 3
  },
  55097: (DD, ED, aD) => {
    function cD(DD, ED) {
      return ED < 0 || DD < ED ? DD : DD - ED
    }
    aD.d(ED, {
      e: () => cD
    })
  },
  13893: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(25),
      mD = aD(1162),
      kD = aD(104);

    function TD() {
      const DD = cD.d.get("clientEscMenuOptions");
      return cD.d.get("isTouchScreen") || (0, kD.isMobile)() ? (0, mD.t)(DD) : DD.mouseSensitivity
    }
  },
  55090: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      c: () => mD
    });
    const cD = ["recording", "freecam", "keyframe"];

    function mD() {
      const DD = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(DD[1]) << 32n | BigInt(DD[0])
    }
  },
  44772: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD,
      f: () => nD,
      i: () => vD
    });
    var cD = aD(1574),
      mD = aD(44745);
    const kD = new TextDecoder,
      TD = new TextEncoder;

    function vD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const TD = DD.queries.entityName(ED);
      if (TD === mD.yc) return;
      const vD = DD.memoryData(DD.scratch(), 4 + TD, 4, "entity_name's answer");
      if (!vD) return;
      const nD = vD.getUint32(0, !0),
        sD = kD.decode(new Uint8Array(vD.buffer, vD.byteOffset + 4, TD));
      return (0, cD.e)(sD, aD, nD === mD.Md ? null : nD)
    }

    function nD(DD, ED, aD) {
      const cD = TD.encode(aD);
      if (cD.length > mD.ub) return !1;
      const kD = DD.memoryView(Uint8Array, DD.scratch(), cD.length, "has_effect's name");
      return !!kD && (kD.set(cD), 1 === DD.queries.hasEffect(ED, cD.length))
    }

    function sD(DD, ED, aD, cD) {
      const TD = DD.queries.blockData(ED, aD, cD);
      if (TD === mD.yc) return;
      const vD = DD.memoryView(Uint8Array, DD.scratch(), TD, "block_data's answer");
      return vD ? JSON.parse(kD.decode(vD)) : void 0
    }
  },
  39968: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      d: () => nD
    });
    var cD = aD(25);
    const mD = 24,
      kD = "farNametags",
      TD = 1e5;

    function vD() {
      var DD;
      return null === (DD = cD.d.get("showDistantNametags")) || void 0 === DD || DD
    }

    function nD() {
      var DD;
      return null !== (DD = function() {
        const DD = new URLSearchParams(window.location.search).get(kD),
          ED = null === DD || "" === DD ? NaN : Number(DD);
        return Number.isFinite(ED) && ED >= 0 ? Math.min(ED, TD) : null
      }()) && void 0 !== DD ? DD : vD() ? 0 : mD
    }
  },
  46152: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      blockIdOf: () => ZC,
      clearWasmCameraScreen: () => Hv,
      creativeItemIds: () => WT.creativeItemIds,
      decodeMapSettings: () => dC,
      drainTextRerasters: () => qu.c,
      enchantmentPerksOf: () => WT.enchantmentPerksOf,
      endGameHost: () => IF,
      followCursorAim: () => OC,
      followMenuPrefs: () => rn,
      loadAudio: () => kF,
      loadClientGame: () => mF,
      loadTextIcons: () => qu.d,
      rasterText: () => ru.b,
      readBoardToEdit: () => gC,
      readDrawCensus: () => DF.g,
      reloadTextImages: () => qu.l,
      setTextHost: () => qu.n,
      setTextLocalPlayer: () => qu.q,
      showInCreativeInvenOf: () => WT.showInCreativeInvenOf,
      startGameHost: () => sF,
      startShellAnalytics: () => FC,
      startSkyFeed: () => Cy,
      textChanged: () => qu.v,
      warmText: () => ru.h,
      wasmCameraScreen: () => Kv,
      watchTouchWalkKeys: () => HC
    });
    var cD = aD(85),
      mD = (aD(43011), aD(1407)),
      kD = aD(43228),
      TD = aD(148);
    const vD = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var nD = aD(28),
      sD = aD(7110),
      ID = aD(43220),
      uD = aD(1645),
      yD = aD(421),
      SD = aD(154),
      CD = aD(428);
    const FD = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...CD.q.map((DD => `${DD} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...SD.l, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var jD = aD(8576),
      VD = aD(42634),
      eD = aD(44745);
    const bD = eD.zb / 4,
      WD = eD.o.PlaySound,
      wD = eD.o.SoundReset,
      MD = jD.lb.ReplayFailed,
      AD = jD.lb.RecorderEvent;
    class PD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = DD, this.memory = ED, this.audio = aD, this.serverIds = new Int32Array(256).fill(eD.Oc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(eD.r.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new eD.V(DD, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.h_(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(DD, ED) {
        const aD = this.eventView();
        return new Uint8Array(aD.buffer, aD.byteOffset + DD, ED)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return eD.r.localId(this.apiView, 0)
      }
      localDeaths() {
        return eD.r.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const DD = this.apiView,
          ED = eD.r.entRenderPtr(DD, 0),
          aD = eD.r.entVisPtr(DD, 0),
          cD = eD.r.entCapacity(DD, 0);
        if (ED !== this.renderPtr || aD !== this.visPtr || cD !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = ED, this.visPtr = aD, this.capacity = cD, this.renderBuffer = this.buffer;
          const DD = this.memoryView(Float32Array, ED, cD * bD, "the render array"),
            mD = this.memoryView(Uint8Array, aD, cD, "the visibility array");
          this.renderCapacity = DD && mD ? cD : 0, this.render = DD && mD ? DD : new Float32Array(0), this.vis = DD && mD ? mD : new Uint8Array(0)
        }
      }
      memoryView(DD, ED, aD, cD) {
        try {
          return (0, VD.q)(DD, this.memory().buffer, ED, aD, cD)
        } catch (mD) {
          return this.keepCorruption(mD), null
        }
      }
      memoryData(DD, ED, aD, cD) {
        try {
          return (0, VD.h)(this.memory().buffer, DD, ED, aD, cD)
        } catch (mD) {
          return this.keepCorruption(mD), null
        }
      }
      scratchData(DD, ED) {
        const aD = this.scratch(),
          cD = this.scratchView;
        return (null === cD || void 0 === cD ? void 0 : cD.buffer) === this.memory().buffer && cD.byteOffset === aD && cD.byteLength >= DD ? cD : (this.scratchView = this.memoryData(aD, DD, 8, ED), this.scratchView)
      }
      reportCorruption(DD) {
        this.keepCorruption(new VD.d(DD))
      }
      keepCorruption(DD) {
        if (!(DD instanceof VD.d)) throw DD;
        this.corruption ??= DD
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(DD, ED, aD) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: cD,
          len: mD
        } = DD;
        this.eventsPtr = cD, this.eventsLen = mD, this.eventsBuffer = null;
        const kD = this.eventView();
        for (let sD = 0; sD < mD;) {
          const DD = kD.getUint32(sD, !0),
            aD = 65535 & DD,
            cD = DD >>> 16,
            mD = sD + jD.hb;
          if (aD === eD.o.EntitySpawned) {
            var TD;
            if (cD !== eD.Db.BYTES) throw HD(aD, sD, cD);
            const DD = eD.Db.serverId(kD, mD);
            this.spawned(DD, eD.Db.index(kD, mD), eD.Db.kind(kD, mD)), null === (TD = ED.entityAdded) || void 0 === TD || TD.call(ED, DD)
          } else if ((aD === eD.o.ChunkSlot || aD === eD.o.EntityInfoChanged) && !(0, eD.fe)(aD, kD, mD, cD, ED)) throw HD(aD, sD, cD);
          sD = mD + (0, jD._e)(cD)
        }
        try {
          var vD;
          null === (vD = ED.afterPrescan) || void 0 === vD || vD.call(ED), this.throwCorruption(), !aD() && this.dispatch(DD, ED, aD) && (this.throwCorruption(), this.applyListener(), void 0 !== DD.afterWalkMs && (DD.afterWalkMs = performance.now()), ED.afterWalk(DD.kind)), this.throwCorruption()
        } catch (nD) {
          throw nD instanceof VD.d && (this.corruption ??= nD), nD
        } finally {
          aD() || null !== this.corruption || this.applyDespawns(mD, ED)
        }
      }
      applyDespawns(DD, ED) {
        const aD = this.eventView();
        for (let mD = 0; mD < DD;) {
          const DD = aD.getUint32(mD, !0),
            kD = mD + jD.hb;
          if ((65535 & DD) === eD.o.EntityDespawned && DD >>> 16 === eD.Db.BYTES) {
            const DD = eD.Db.serverId(aD, kD);
            var cD;
            if (this.despawned(DD, eD.Db.index(aD, kD))) null === (cD = ED.entityRemoved) || void 0 === cD || cD.call(ED, DD)
          }
          mD = kD + (0, jD._e)(DD >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(DD, ED, aD) {
        const {
          len: cD,
          net: mD,
          netOffsets: kD
        } = DD;
        let TD = this.eventView(),
          vD = 0;
        const nD = ED.netBatch;
        for (let PD = 0; PD < cD;) {
          const DD = TD.getUint32(PD, !0),
            ND = 65535 & DD,
            GD = DD >>> 16,
            tD = PD + jD.hb,
            QD = vD < mD.length && kD[vD] === PD;
          if (QD && null !== nD && void 0 !== nD && nD.joins(mD[vD])) {
            const DD = vD;
            let sD = tD + (0, jD._e)(GD);
            for (vD++; sD < cD && vD < mD.length && kD[vD] === sD && nD.joins(mD[vD]);) sD += jD.hb + (0, jD._e)(TD.getUint32(sD, !0) >>> 16), vD++;
            const ID = vD;
            if (nD.run((() => {
                for (let cD = DD; cD < ID && !aD(); cD++) ED.netEvent(mD[cD])
              })), aD()) return !1;
            TD = this.eventView(), PD = sD;
            continue
          }
          let rD = !1;
          if (QD) ED.netEvent(mD[vD]), vD++, rD = !0;
          else if (ND === jD.lb.LocalPlayerBound) {
            var sD;
            if (GD !== jD.Wb) throw HD(ND, PD, GD);
            null === (sD = ED.localPlayerBound) || void 0 === sD || sD.call(ED, TD.getInt32(tD, !0)), rD = !0
          } else if (ND === jD.lb.LocalHurt) {
            var ID;
            if (GD !== jD.Vb) throw HD(ND, PD, GD);
            null === (ID = ED.localHurt) || void 0 === ID || ID.call(ED, TD.getInt32(tD, !0), TD.getFloat32(tD + 4, !0), TD.getUint32(tD + 8, !0)), rD = !0
          } else if (ND === jD.lb.AttackHit) {
            var uD;
            if (GD !== jD.j) throw HD(ND, PD, GD);
            const DD = TD.getFloat32(tD, !0),
              aD = TD.getFloat32(tD + 4, !0),
              cD = TD.getFloat32(tD + 8, !0),
              mD = TD.getUint32(tD + 12, !0);
            null === (uD = ED.attackHit) || void 0 === uD || uD.call(ED, DD, aD, cD, 0 !== (mD & jD.y.Crit), 0 !== (mD & jD.y.HitSelf))
          } else if (ND === jD.lb.PhysicsType) {
            var yD;
            if (GD !== jD.Cc) throw HD(ND, PD, GD);
            null === (yD = ED.physicsType) || void 0 === yD || yD.call(ED, TD.getUint32(tD, !0), TD.getInt32(tD + 4, !0)), rD = !0
          } else if (ND === jD.lb.VehicleEffect) {
            var SD;
            const DD = KD(TD, tD, GD);
            if (null === DD) throw HD(ND, PD, GD);
            null === (SD = ED.vehicleEffect) || void 0 === SD || SD.call(ED, DD.op, DD.name, DD.icon, DD.level, DD.durationMs), rD = !0
          } else if (ND === jD.lb.ZoomChanged) {
            var CD;
            if (GD !== jD.Ce) throw HD(ND, PD, GD);
            null === (CD = ED.zoomChanged) || void 0 === CD || CD.call(ED, TD.getFloat32(tD, !0), TD.getUint8(tD + 4)), rD = !0
          } else if (ND === jD.lb.ZoomDisabled) {
            var FD;
            if (0 !== GD) throw HD(ND, PD, GD);
            null === (FD = ED.zoomDisabled) || void 0 === FD || FD.call(ED), rD = !0
          } else if (ND === jD.lb.BhopDisabled) {
            var VD;
            if (0 !== GD) throw HD(ND, PD, GD);
            null === (VD = ED.bhopDisabled) || void 0 === VD || VD.call(ED), rD = !0
          } else if (ND === jD.lb.GameCamera) {
            var bD;
            null === (bD = ED.gameCamera) || void 0 === bD || bD.call(ED, new Uint8Array(TD.buffer, TD.byteOffset + tD, GD).slice()), rD = !0
          } else if (ND === eD.o.ChunkSlot || ND === eD.o.EntityInfoChanged);
          else if (ND >= WD && ND <= wD) {
            if (this.audio && !this.audio.onAudioEvent(ND, TD, tD, GD)) throw HD(ND, PD, GD)
          } else if (ND >= MD && ND <= AD) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(ND, TD, tD, GD)) throw HD(ND, PD, GD);
              rD = !0
            }
          } else if (ND >= eD.hd && ND <= eD.jd && ND !== jD.lb.EnvLighting) {
            if (!(0, eD.fe)(ND, TD, tD, GD, ED)) throw HD(ND, PD, GD);
            rD = !0
          }
          if (rD) {
            if (aD()) return !1;
            TD = this.eventView()
          }
          PD = tD + (0, jD._e)(GD)
        }
        return !aD()
      }
      applyListener() {
        var DD;
        if (!this.audio) return;
        const ED = eD.r.audioViewPtr(this.apiView, 0),
          aD = this.memory().buffer;
        let cD = this.audioView;
        (null === (DD = cD) || void 0 === DD ? void 0 : DD.buffer) === aD && cD.byteOffset === ED || (cD = (0, VD.h)(aD, ED, eD.t.BYTES, 8, "the audio view"), this.audioView = cD), cD && this.audio.applyListener(cD)
      }
      indexOf(DD) {
        return this.indexById.get("number" === typeof DD ? DD : +DD)
      }
      isLocal(DD) {
        return DD !== eD.Oc && DD === eD.r.localId(this.apiView, 0)
      }
      xW(DD) {
        const ED = [0, 0, 0];
        return this.readPosition("number" === typeof DD ? DD : +DD, ED) ? ED : null
      }
      readPosition(DD, ED) {
        const aD = this.apiView;
        if (void 0 !== this.indexById.get(DD) && this.isLocal(DD)) {
          for (let DD = 0; DD < 3; DD++) ED[DD] = eD.r.localPos(aD, 0, DD);
          return !0
        }
        return this.readDrawnPosition(DD, ED)
      }
      readDrawnPosition(DD, ED) {
        const aD = this.apiView,
          cD = this.indexById.get(DD);
        if (void 0 === cD || cD >= this.renderCapacity) return ED[0] = ED[1] = ED[2] = NaN, !1;
        const mD = cD * bD;
        for (let kD = 0; kD < 3; kD++) ED[kD] = this.render[mD + kD] + eD.r.origin(aD, 0, kD);
        return !0
      }
      checkValid(DD) {
        return void 0 !== this.indexOf(DD)
      }
      isAlive(DD) {
        const ED = this.indexOf(DD);
        if (void 0 === ED) return null;
        if (this.ensureViews(), ED >= this.renderCapacity) return null;
        const aD = this.vis[ED];
        return 0 === aD ? null : 0 !== (aD & eD.be.Alive)
      }
      getEntityType(DD) {
        const ED = this.indexOf(DD);
        return void 0 === ED ? this.isLocal("number" === typeof DD ? DD : +DD) ? "Player" : null : GD(this.kinds[ED])
      }
      spawned(DD, ED, aD) {
        if (ED >= 1048576) throw new VD.d(`entity ${DD} spawned at index ${ED}`);
        this.ensureIndex(ED), this.serverIds[ED] === DD && null !== this.idStr[ED] || (this.idStr[ED] = String(DD)), this.serverIds[ED] = DD, this.kinds[ED] = aD, this.indexById.set(DD, ED)
      }
      despawned(DD, ED) {
        let aD = !1;
        return this.indexById.get(DD) === ED && (this.indexById.delete(DD), aD = !0), ED < this.serverIds.length && this.serverIds[ED] === DD && (this.serverIds[ED] = eD.Oc, this.kinds[ED] = 0, this.idStr[ED] = null), aD
      }
      ensureIndex(DD) {
        const ED = this.serverIds.length;
        if (DD < ED) return;
        let aD = 2 * ED;
        for (; aD <= DD;) aD *= 2;
        const cD = new Int32Array(aD).fill(eD.Oc);
        cD.set(this.serverIds), this.serverIds = cD;
        const mD = new Uint16Array(aD);
        mD.set(this.kinds), this.kinds = mD;
        for (let kD = ED; kD < aD; kD++) this.idStr.push(null)
      }
      eventView() {
        const DD = this.memory().buffer;
        return DD !== this.eventsBuffer && (this.eventsBuffer = DD, this.events = new DataView(DD, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const DD = this.memory().buffer;
        this.buffer = DD, this.viewPtr < 0 && (this.viewPtr = this.core.hU()), this.view = new DataView(DD, this.viewPtr, eD.r.BYTES), this.rereadDirectory()
      }
    }

    function ND(DD) {
      return DD >>> eD.c === eD.q.Item
    }

    function GD(DD) {
      var ED, aD;
      const cD = DD & eD.e;
      switch (DD >>> eD.c) {
        case eD.q.Lifeform:
          return null !== (ED = yD.k[cD]) && void 0 !== ED ? ED : null;
        case eD.q.Throwable:
          return null !== (aD = FD[cD]) && void 0 !== aD ? aD : null;
        case eD.q.Mesh:
          return "Mesh";
        case eD.q.Audio:
          return "AudioEntity";
        case eD.q.Item:
          return "Item";
        default:
          return null
      }
    }
    const tD = new TextDecoder;

    function KD(DD, ED, aD) {
      if (aD < jD.ge.HEAD_BYTES) return null;
      const cD = DD.getUint32(ED, !0),
        mD = DD.getUint32(ED + 20, !0),
        kD = DD.getUint32(ED + 24, !0),
        TD = jD.ge.HEAD_BYTES + (0, jD._e)(mD);
      if (cD !== jD.ge.UPDATE && cD !== jD.ge.REMOVE || mD > aD || TD + kD > aD) return null;
      const vD = (aD, cD) => tD.decode(new Uint8Array(DD.buffer, DD.byteOffset + ED + aD, cD)),
        nD = DD.getFloat64(ED + 12, !0);
      return {
        op: cD,
        level: DD.getFloat64(ED + 4, !0),
        durationMs: Number.isNaN(nD) ? null : nD,
        name: vD(jD.ge.HEAD_BYTES, mD),
        icon: vD(TD, kD)
      }
    }

    function HD(DD, ED, aD) {
      return new VD.d(`event ${DD} at ${ED} of ${aD} bytes`)
    }
    var QD = aD(43402),
      rD = aD(715),
      qD = aD(44850);
    var BD = aD(14273),
      JD = aD(43250),
      RD = aD(2783),
      XD = aD(13624),
      oD = aD(45173),
      LD = aD(2722),
      xD = aD(43152);
    const iD = ["linear", "easeIn", "easeOut", "easeInOut"],
      zD = ["feet", "eye"],
      fD = ["movement", "camera", "cursor"],
      lD = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function hD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (DD === ED || Number.isNaN(DD) && Number.isNaN(ED)) return !0;
      if ("object" !== typeof DD || "object" !== typeof ED || null === DD || null === ED || Array.isArray(DD) !== Array.isArray(ED)) return !1;
      const cD = DD,
        mD = ED;
      for (const kD of new Set([...Object.keys(cD), ...Object.keys(mD)]))
        if (!aD.includes(kD) && !hD(cD[kD], mD[kD])) return !1;
      return !0
    }
    const YD = 1e4,
      UD = 10,
      pD = 120,
      gD = 128,
      ZD = 5e3,
      OD = 1e4,
      dD = 5e3,
      DE = 200,
      EE = 333,
      aE = 180,
      cE = 64,
      mE = 6e5,
      kE = 64,
      TE = 128,
      vE = 360,
      nE = 90,
      sE = 1e6,
      IE = 1e-6,
      uE = -1,
      yE = 2,
      SE = "#000000";
    var CE = aD(43458);

    function FE(DD, ED, aD, cD) {
      if (!(cD > 0)) return ED;
      const mD = ED > DD ? Math.min(ED, DD + aD / cD) : Math.max(ED, DD - aD / cD);
      return Math.abs(ED - mD) < 1e-9 ? ED : mD
    }
    class jE {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.qW = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: SE,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(DD) {
        !this.isGoingOut() && this.sinceTurnMs < EE ? this.waiting = {
          turn: "out",
          transition: DD
        } : (this.waiting = null, this.startOut(DD))
      }
      fadeIn(DD) {
        this.isGoingOut() ? this.sinceTurnMs < EE ? this.waiting = {
          turn: "in",
          minMs: DD
        } : (this.waiting = null, this.startIn(DD)) : this.waiting = null
      }
      advance(DD) {
        const ED = this.waiting;
        if (null === ED) return this.step(DD);
        const aD = EE - this.sinceTurnMs;
        if (aD > DD) return this.step(DD);
        const cD = this.step(aD);
        return this.waiting = null, "out" === ED.turn ? this.startOut(ED.transition) : this.startIn(ED.minMs), this.step(DD - aD) || cD
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(DD) {
        ("in" === this.phase || null === this.phase && this.clearMs < EE) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = DD.colour), this.outMs = DD.outMs, this.holdMs = DD.holdMs, this.inMs = DD.inMs
      }
      startIn(DD) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(DD, this.inMs)
      }
      step(DD) {
        const ED = this.screen;
        this.sinceTurnMs += DD, null === this.phase && (this.clearMs += DD);
        let aD = !1,
          cD = DD;
        if ("out" === this.phase) {
          const mD = (1 - ED.alpha) * this.outMs;
          if (ED.alpha = FE(ED.alpha, 1, DD, this.outMs), ED.alpha < 1) return !1;
          this.phase = "hold", this.qW = 0, cD = Math.max(0, DD - mD), aD = !0
        }
        let mD = DD;
        if ("hold" === this.phase) {
          this.qW += cD;
          const DD = Math.min(this.qW - this.holdMs, this.sinceTurnMs - EE);
          if (DD < 0 || aD) return aD;
          this.phase = "in", this.sinceTurnMs = DD, mD = DD
        }
        return "in" === this.phase && (ED.alpha = FE(ED.alpha, 0, mD, this.inMs), ED.alpha <= 0 && (this.phase = null, this.clearMs = 0)), aD
      }
    }
    const VE = {
      FQ: 0,
      JQ: 0
    };

    function eE(DD, ED) {
      return ED[0] = DD[0], ED[1] = DD[1], ED[2] = DD[2], ED
    }

    function bE(DD, ED) {
      return eE(DD.position, ED.position), ED.heading = DD.heading, ED.pitch = DD.pitch, ED.fov = DD.fov, ED
    }

    function WE(DD, ED) {
      return Array.isArray(DD) && DD.length === ED && DD.every(Number.isFinite)
    }

    function wE(DD) {
      return WE(DD.position, 3) && Number.isFinite(DD.heading) && Number.isFinite(DD.pitch) && Number.isFinite(DD.fov)
    }
    const ME = iD,
      AE = fD,
      PE = zD;

    function NE(DD, ED, aD, cD) {
      return Number.isFinite(DD) ? Math.min(aD, Math.max(ED, DD)) : cD
    }

    function GE(DD, ED, aD) {
      return void 0 !== DD && Number.isFinite(DD) ? Math.min(aD, Math.max(ED, DD)) : void 0
    }

    function tE(DD) {
      const ED = sE;
      return [Math.min(ED, Math.max(-ED, DD[0])), Math.min(ED, Math.max(-ED, DD[1])), Math.min(ED, Math.max(-ED, DD[2]))]
    }

    function KE(DD) {
      return "string" === typeof DD ? DD : WE(DD, 3) ? tE(DD) : void 0
    }
    const HE = new RegExp("^-[1-9][0-9]*$");

    function QE(DD) {
      return "string" === typeof DD && HE.test(DD)
    }

    function rE(DD) {
      const ED = [];
      if (!Array.isArray(DD)) return ED;
      for (const aD of DD.slice(0, kE)) {
        const DD = KE(aD);
        void 0 === DD || "string" === typeof DD && !QE(DD) || ED.push(DD)
      }
      return ED
    }

    function qE(DD) {
      if (!WE(DD, 3)) return;
      const ED = Math.max(Math.abs(DD[0]), Math.abs(DD[1]), Math.abs(DD[2])),
        aD = Math.hypot(DD[0] / ED, DD[1] / ED, DD[2] / ED);
      return 0 === ED || ED * aD < IE ? void 0 : [DD[0] / ED / aD, DD[1] / ED / aD, DD[2] / ED / aD]
    }

    function BE(DD) {
      if (void 0 !== DD) return "string" === typeof DD ? ME.includes(DD) ? DD : void 0 : WE(DD, 4) ? [NE(DD[0], 0, 1, 0), NE(DD[1], uE, yE, 0), NE(DD[2], 0, 1, 1), NE(DD[3], uE, yE, 1)] : "linear"
    }

    function JE(DD) {
      if (DD) return {
        maxYaw: NE(DD.maxYaw, 0, aE, 0),
        maxPitch: NE(DD.maxPitch, 0, aE, 0),
        returnMs: GE(DD.returnMs, 0, OD)
      }
    }
    const RE = new RegExp("^#[0-9a-fA-F]{6}$");

    function XE(DD) {
      var ED;
      if ("object" !== typeof DD || null === DD) return;
      const aD = dD,
        cD = DE;
      return {
        colour: "string" === typeof DD.colour && RE.test(DD.colour) ? DD.colour : SE,
        outMs: NE(DD.outMs, cD, aD, cD),
        holdMs: NE(null !== (ED = DD.holdMs) && void 0 !== ED ? ED : 0, 0, aD, 0),
        inMs: NE(DD.inMs, cD, aD, cD)
      }
    }

    function oE(DD) {
      return !0 === DD || void 0
    }

    function LE(DD) {
      if ("object" !== typeof DD || null === DD) return !1;
      const ED = DD.lookAt;
      return Number.isFinite(DD.timeMs) && WE(DD.position, 3) && (void 0 === ED || "string" === typeof ED || WE(ED, 3))
    }

    function xE(DD) {
      return {
        ...DD,
        timeMs: NE(DD.timeMs, 0, mE, 0),
        position: tE(DD.position),
        lookAt: KE(DD.lookAt),
        lookDirection: qE(DD.lookDirection),
        fov: GE(DD.fov, UD, pD),
        easing: BE(DD.easing)
      }
    }

    function iE(DD) {
      const ED = [];
      if (!Array.isArray(DD)) return ED;
      for (const aD of DD.slice(0, cE)) {
        if (!LE(aD)) continue;
        const DD = xE(aD);
        (0 === ED.length || DD.timeMs > ED[ED.length - 1].timeMs) && ED.push(DD)
      }
      return ED
    }
    var zE = aD(43460),
      fE = aD(4726);

    function lE(DD, ED) {
      for (let aD = 0; aD < ED.length; aD++) ED[aD] = DD[aD]
    }

    function hE(DD, ED) {
      var aD;
      return null !== (aD = DD.fov) && void 0 !== aD ? aD : ED.getDefaultFov()
    }

    function YE(DD, ED, aD, cD, mD) {
      const kD = 2 / cD,
        TD = Math.exp(-kD * mD);
      for (let vD = 0; vD < DD.length; vD++) {
        const cD = DD[vD] - aD[vD],
          nD = (ED[vD] + kD * cD) * mD;
        DD[vD] = aD[vD] + (cD + nD) * TD, ED[vD] = (ED[vD] - kD * nD) * TD
      }
    }
    class UE {
      constructor(DD, ED, aD, cD) {
        var mD, kD, TD, vD, nD;
        this.settings = DD, this.Py = ED, this.targets = aD, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.bK = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, xD.w)((0, LD.h)(null !== (mD = DD.viewHeading) && void 0 !== mD ? mD : 0)),
          pitch: (0, xD.k)((0, LD.h)(null !== (kD = DD.viewElevation) && void 0 !== kD ? kD : 45))
        }, this.closestDistance = null !== (TD = DD.closestDistance) && void 0 !== TD ? TD : Math.min(6, null !== (vD = DD.furthestDistance) && void 0 !== vD ? vD : 1 / 0), this.furthestDistance = null !== (nD = DD.furthestDistance) && void 0 !== nD ? nD : Math.max(64, this.closestDistance);
        const sD = (0, xD.i)(this.base.heading, this.base.pitch, this.forward),
          ID = cD.position,
          uD = this.closestDistance;
        this.goal = [ID[0] + sD[0] * uD, ID[1] + sD[1] * uD, ID[2] + sD[2] * uD, uD, this.base.heading, this.base.pitch]
      }
      update(DD, ED, aD) {
        var cD, mD;
        this.placeGoal(null !== (cD = this.settings.fov) && void 0 !== cD ? cD : this.Py.getBaseFov()), this.goal[4] = (0, xD.B)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const kD = null !== (mD = this.settings.smoothMs) && void 0 !== mD ? mD : 400;
        !this.started || kD < 1 ? (lE(this.goal, this.smoothed), this.bK.fill(0), this.started = !0) : YE(this.smoothed, this.bK, this.goal, kD, DD), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, xD.k)(this.smoothed[5]), ED.apply(this.angles, aD);
        const TD = (0, xD.i)(aD.heading, aD.pitch, this.forward);
        for (let vD = 0; vD < 3; vD++) aD.position[vD] = this.smoothed[vD] - TD[vD] * this.smoothed[3];
        aD.fov = hE(this.settings, this.Py)
      }
      continueFrom(DD) {
        DD instanceof UE && (lE(DD.goal, this.goal), lE(DD.smoothed, this.smoothed), lE(DD.bK, this.bK), this.framedTargets = DD.framedTargets, this.started = DD.started)
      }
      reset() {
        this.bK.fill(0), this.started = !1
      }
      placeGoal(DD) {
        var ED;
        let aD = 0;
        for (const sD of this.settings.targets) {
          const DD = this.targets.currentAimPoint(sD);
          DD && eE(DD, this.pointAt(aD++))
        }
        if (aD > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const DD = this.targets.aimPoint(this.Py.localPlayerId);
          DD && eE(DD, this.pointAt(aD++))
        }
        const cD = this.goal;
        if (0 === aD) return void(cD[3] = this.withinDistances(cD[3]));
        for (let sD = 0; sD < 3; sD++) {
          let DD = 1 / 0,
            ED = -1 / 0;
          for (let cD = 0; cD < aD; cD++) DD = Math.min(DD, this.points[cD][sD]), ED = Math.max(ED, this.points[cD][sD]);
          cD[sD] = (DD + ED) / 2
        }
        let mD = 0;
        for (let sD = 0; sD < aD; sD++) {
          const DD = this.points[sD];
          mD = Math.max(mD, Math.hypot(DD[0] - cD[0], DD[1] - cD[1], DD[2] - cD[2]))
        }
        const kD = Math.tan((0, LD.h)(DD) / 2),
          TD = Math.atan(kD * (!0 === this.settings.letterbox ? fE.f : 1)),
          vD = Math.atan(kD * this.Py.getAspectRatio()),
          nD = (mD + (null !== (ED = this.settings.padding) && void 0 !== ED ? ED : 2)) / Math.sin(Math.min(TD, vD));
        cD[3] = this.withinDistances(nD)
      }
      withinDistances(DD) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, DD))
      }
      pointAt(DD) {
        return DD === this.points.length && this.points.push([0, 0, 0]), this.points[DD]
      }
    }
    class pE {
      constructor(DD) {
        this.limits = DD, this.yawOffset = 0, this.pitchOffset = 0, this.bJ = 0, this.pointedAt = null
      }
      continueFrom(DD) {
        this.limits && (this.yawOffset = DD.yawOffset, this.pitchOffset = DD.pitchOffset, this.bJ = DD.bJ)
      }
      update(DD, ED) {
        const aD = this.limits;
        if (!aD) return;
        const cD = Number.isFinite(ED.FQ) ? ED.FQ : 0,
          mD = Number.isFinite(ED.JQ) ? ED.JQ : 0;
        if (ED.pointedAt) this.bJ = 0, this.pointedAt = {
          heading: ED.pointedAt.heading,
          pitch: ED.pointedAt.pitch
        };
        else if (0 !== cD || 0 !== mD) this.bJ = 0, this.yawOffset += cD, this.pitchOffset += mD;
        else {
          const ED = Math.max(0, this.bJ + DD - 200) - Math.max(0, this.bJ - 200);
          if (this.bJ += DD, void 0 !== aD.returnMs && ED > 0) {
            const DD = aD.returnMs > 0 ? Math.exp(-3 * ED / aD.returnMs) : 0;
            this.yawOffset *= DD, this.pitchOffset *= DD
          }
        }
        this.clampOffsets(aD)
      }
      clampOffsets(DD) {
        if (DD.maxYaw >= 180) this.yawOffset = (0, xD.A)(0, this.yawOffset);
        else {
          const ED = (0, LD.h)(DD.maxYaw);
          this.yawOffset = Math.max(-ED, Math.min(ED, this.yawOffset))
        }
        const ED = (0, LD.h)(DD.maxPitch);
        this.pitchOffset = Math.max(-ED, Math.min(ED, this.pitchOffset))
      }
      apply(DD, ED) {
        this.pointedAt && this.limits && (this.yawOffset = (0, xD.A)(DD.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - DD.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const aD = (0, xD.k)(DD.pitch + this.pitchOffset);
        this.pitchOffset = aD - DD.pitch, ED.heading = (0, xD.w)(DD.heading + this.yawOffset), ED.pitch = aD
      }
      unapply(DD, ED) {
        ED.heading = (0, xD.w)(DD.heading - this.yawOffset), ED.pitch = (0, xD.k)(DD.pitch - this.pitchOffset)
      }
    }
    const gE = 1e-6;

    function ZE(DD) {
      return Math.sqrt(DD[0] * DD[0] + DD[1] * DD[1] + DD[2] * DD[2])
    }

    function OE(DD, ED, aD, cD, mD) {
      const kD = mD * mD,
        TD = kD * mD;
      return (2 * TD - 3 * kD + 1) * DD + (TD - 2 * kD + mD) * ED + (-2 * TD + 3 * kD) * aD + (TD - kD) * cD
    }

    function dE(DD, ED, aD, cD, mD) {
      const kD = mD * mD;
      return (6 * kD - 6 * mD) * DD + (3 * kD - 4 * mD + 1) * ED + (-6 * kD + 6 * mD) * aD + (3 * kD - 2 * mD) * cD
    }

    function Da(DD, ED) {
      const aD = ED[0] - DD[0],
        cD = ED[1] - DD[1],
        mD = ED[2] - DD[2];
      return Math.sqrt(aD * aD + cD * cD + mD * mD)
    }

    function Ea(DD, ED, aD, cD, mD, kD) {
      for (let TD = 0; TD < 3; TD++) kD[TD] = mD ? DD[TD] * cD : aD[TD] - ED[TD];
      return mD && function(DD, ED) {
        const aD = ZE(DD);
        if (aD > ED) {
          const cD = ED / aD;
          DD[0] *= cD, DD[1] *= cD, DD[2] *= cD
        }
      }(kD, 3 * Da(ED, aD)), kD
    }

    function aa(DD, ED, aD, cD) {
      for (let mD = 0; mD < 3; mD++) cD[mD] = 6 * (ED[mD] - DD[mD]) - 2 * aD[mD];
      if (ZE(cD) < gE)
        for (let mD = 0; mD < 3; mD++) cD[mD] = ED[mD] - DD[mD];
      return cD
    }

    function ca(DD, ED) {
      return [2 * ED[0] - DD[0], 2 * ED[1] - DD[1], 2 * ED[2] - DD[2]]
    }

    function ma(DD, ED, aD, cD, mD, kD, TD) {
      if (!kD && !TD) return 0;
      const vD = kD ? DD : 2 * ED - aD,
        nD = TD ? aD : 2 * ED - DD,
        sD = kD ? cD : mD,
        ID = TD ? mD : cD,
        uD = (ED - vD) / sD,
        yD = (nD - ED) / ID;
      if (uD * yD <= 0) return 0;
      const SD = (nD - vD) / (sD + ID),
        CD = 3 * Math.min(Math.abs(uD), Math.abs(yD));
      return Math.max(-CD, Math.min(CD, SD))
    }

    function ka(DD, ED, aD, cD, mD, kD, TD) {
      const {
        u: vD,
        segmentMs: nD
      } = DD;
      if (!DD.curved) return aD + (cD - aD) * vD;
      return OE(aD, ma(ED, aD, cD, DD.beforeMs, nD, kD, !0) * nD, cD, ma(aD, cD, mD, nD, DD.afterMs, !0, TD) * nD, vD)
    }

    function Ta(DD) {
      return Math.abs(DD.pitch) >= xD.d
    }
    class va {
      constructor(DD, ED, aD, cD, mD) {
        this.nodes = DD, this.prevNodes = aD, this.nextNodes = cD, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = DD.map(((DD, aD) => this.nodeTangent(ED, mD, aD)))
      }
      sample(DD, ED, aD) {
        const {
          index: cD,
          toIndex: mD,
          segmentMs: kD,
          curved: TD
        } = DD, vD = this.fromAngles, nD = this.toAngles, sD = this.nodeAngles(cD, aD.position, ED, vD), ID = this.nodeAngles(mD, aD.position, ED, nD);
        if (kD > 0 && "aim" !== sD && "aim" !== ID && this.liveTangent(DD, vD)) return aD.heading = (0, xD.w)(vD.heading), void(aD.pitch = vD.pitch);
        if ("none" === sD && "none" === ID) return;
        !TD && kD > 0 && ("tangent" === sD && this.liveTangent(DD, vD), "tangent" === ID && this.liveTangent(DD, nD)), "none" === sD ? (0, xD.o)(nD, vD) : "none" === ID && (0, xD.o)(vD, nD);
        const uD = TD && DD.beforeIndex >= 0 && "none" !== this.nodeAngles(DD.beforeIndex, aD.position, ED, this.beforeAngles),
          yD = TD && DD.afterIndex >= 0 && "none" !== this.nodeAngles(DD.afterIndex, aD.position, ED, this.afterAngles),
          SD = (0, xD.B)(vD.heading, nD.heading),
          CD = ka(DD, uD ? (0, xD.B)(vD.heading, this.beforeAngles.heading) : 0, vD.heading, SD, yD ? (0, xD.B)(SD, this.afterAngles.heading) : 0, uD, yD);
        aD.heading = (0, xD.w)(CD), aD.pitch = (0, xD.k)(ka(DD, this.beforeAngles.pitch, vD.pitch, nD.pitch, this.afterAngles.pitch, uD, yD))
      }
      nodeAngles(DD, ED, aD, cD) {
        const mD = this.rawNodeAngles(DD, ED, aD, cD);
        return "none" !== mD && Ta(cD) && !this.borrowHeading(this.prevNodes[DD], ED, aD, cD) && this.borrowHeading(this.nextNodes[DD], ED, aD, cD), mD
      }
      borrowHeading(DD, ED, aD, cD) {
        const mD = this.borrowedAngles;
        return !(DD < 0 || "none" === this.rawNodeAngles(DD, ED, aD, mD) || Ta(mD)) && (cD.heading = mD.heading, !0)
      }
      rawNodeAngles(DD, ED, aD, cD) {
        const mD = this.nodes[DD].keyframe;
        if (mD.lookDirection) return (0, xD.r)(mD.lookDirection, cD), "aim";
        if (void 0 !== mD.lookAt) {
          const DD = aD(mD.lookAt);
          if (DD) return (0, xD.v)(ED, DD, cD), "aim"
        }
        const kD = this.tangents[DD];
        return kD ? ((0, xD.o)(kD, cD), "tangent") : "none"
      }
      liveTangent(DD, ED) {
        const aD = this.nodes[DD.index].position,
          cD = this.nodes[DD.toIndex].position,
          mD = this.derivative;
        for (let kD = 0; kD < 3; kD++) mD[kD] = dE(aD[kD], DD.fromTangent[kD], cD[kD], DD.toTangent[kD], DD.u);
        return ZE(mD) > 1e-9 ? ((0, xD.r)(mD, ED), !0) : !(Da(aD, cD) < gE) && ((0, xD.r)(aa(aD, cD, DD.u < .5 ? DD.toTangent : DD.fromTangent, mD), ED), !0)
      }
      nodeTangent(DD, ED, aD) {
        var cD;
        const mD = DD[aD];
        if (ZE(mD) > 1e-9) return (0, xD.r)(mD, {
          heading: 0,
          pitch: 0
        });
        const kD = null !== (cD = this.restDirectionTo(aD, aD + 1, DD, ED)) && void 0 !== cD ? cD : this.restDirectionTo(aD, aD - 1, DD, ED);
        return kD ? (0, xD.r)(kD, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(DD, ED, aD, cD) {
        const mD = this.nodes[DD],
          kD = this.nodes[ED];
        if (!kD || Da(mD.position, kD.position) < gE) return null;
        const [TD, vD] = ED > DD ? [mD, kD] : [kD, mD], nD = Ea(aD[ED], TD.position, vD.position, vD.timeMs - TD.timeMs, cD, [0, 0, 0]);
        return aa(TD.position, vD.position, nD, [0, 0, 0])
      }
    }

    function na(DD, ED) {
      const aD = DD.lookDirection || ED.lookDirection ? function(DD, ED) {
        if (!DD || !ED) return DD === ED;
        const aD = ZE(DD),
          cD = ZE(ED);
        return Math.hypot(DD[0] / aD - ED[0] / cD, DD[1] / aD - ED[1] / cD, DD[2] / aD - ED[2] / cD) < gE
      }(DD.lookDirection, ED.lookDirection) : (cD = DD.lookAt, mD = ED.lookAt, "object" !== typeof cD || "object" !== typeof mD ? cD === mD : Da(cD, mD) < gE);
      var cD, mD;
      return Da(DD.position, ED.position) < gE && DD.fov === ED.fov && aD
    }
    class sa {
      constructor(DD, ED, aD) {
        if (this.smooth = ED, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === DD.length) throw new Error("A camera path needs at least one keyframe");
        for (let TD = 1; TD < DD.length; TD++)
          if (!(DD[TD].timeMs > DD[TD - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = DD.map((DD => {
          var ED;
          return {
            timeMs: DD.timeMs,
            position: [...DD.position],
            keyframe: DD,
            easing: (0, CE.v)(null !== (ED = DD.easing) && void 0 !== ED ? ED : "linear")
          }
        }));
        const cD = this.nodes[0],
          mD = this.nodes[this.nodes.length - 1],
          kD = aD && this.nodes.length > 1;
        kD && !na(cD.keyframe, mD.keyframe) && this.nodes.push({
          ...cD,
          timeMs: mD.timeMs + (mD.timeMs - cD.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = kD ? this.nodes[this.nodes.length - 1].timeMs - cD.timeMs : 0, this.prevNodes = this.nodes.map(((DD, ED) => this.neighbour(ED, -1))), this.nextNodes = this.nodes.map(((DD, ED) => this.neighbour(ED, 1))), this.prevGaps = this.prevNodes.map(((DD, ED) => DD >= 0 ? this.gapMs(ED, -1) : 0)), this.nextGaps = this.nextNodes.map(((DD, ED) => DD >= 0 ? this.gapMs(ED, 1) : 0)), this.velocities = this.nodes.map(((DD, ED) => {
          const aD = this.prevNodes[ED],
            cD = this.nextNodes[ED];
          return function(DD, ED, aD, cD, mD, kD) {
            if (kD[0] = 0, kD[1] = 0, kD[2] = 0, !DD && !aD) return kD;
            const TD = null !== DD && void 0 !== DD ? DD : ca(null !== aD && void 0 !== aD ? aD : ED, ED),
              vD = null !== aD && void 0 !== aD ? aD : ca(null !== DD && void 0 !== DD ? DD : ED, ED),
              nD = DD ? cD : mD,
              sD = aD ? mD : cD,
              ID = Da(TD, ED),
              uD = Da(ED, vD);
            if (ID < gE || uD < gE) return kD;
            const yD = Math.sqrt(ID),
              SD = Math.sqrt(uD),
              CD = (yD + SD) / (nD + sD);
            for (let FD = 0; FD < 3; FD++) {
              const DD = (ED[FD] - TD[FD]) / yD - (vD[FD] - TD[FD]) / (yD + SD) + (vD[FD] - ED[FD]) / SD;
              kD[FD] = DD * CD
            }
            return kD
          }(aD >= 0 ? this.nodes[aD].position : null, DD.position, cD >= 0 ? this.nodes[cD].position : null, this.prevGaps[ED], this.nextGaps[ED], [0, 0, 0])
        })), this.aim = new va(this.nodes, this.velocities, this.prevNodes, this.nextNodes, ED)
      }
      sample(DD, ED, aD, cD) {
        const mD = this.findSegment(this.pathTime(DD));
        this.samplePosition(mD, cD.position), this.aim.sample(mD, ED, cD);
        const {
          beforeIndex: kD,
          afterIndex: TD
        } = mD;
        cD.fov = ka(mD, kD >= 0 ? this.fovAt(kD, aD) : 0, this.fovAt(mD.index, aD), this.fovAt(mD.toIndex, aD), TD >= 0 ? this.fovAt(TD, aD) : 0, kD >= 0, TD >= 0)
      }
      pathTime(DD) {
        const ED = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || DD <= ED) return DD;
        const aD = DD - ED;
        return ED + aD - this.loopMs * Math.floor(aD / this.loopMs)
      }
      findSegment(DD) {
        const ED = this.nodes,
          aD = this.segment;
        let cD = aD.index;
        for (DD < ED[cD].timeMs && (cD = 0); cD < ED.length - 2 && ED[cD + 1].timeMs <= DD;) cD++;
        const mD = Math.min(cD + 1, ED.length - 1),
          kD = ED[mD].timeMs - ED[cD].timeMs;
        return aD.index = cD, aD.toIndex = mD, aD.segmentMs = kD, aD.u = kD > 0 ? (0, CE.r)((DD - ED[cD].timeMs) / kD, ED[cD].easing) : 1, aD.curved = this.smooth && kD > 0, aD.beforeIndex = this.prevNodes[cD], aD.afterIndex = this.nextNodes[mD], aD.beforeMs = this.prevGaps[cD], aD.afterMs = this.nextGaps[mD], aD
      }
      samplePosition(DD, ED) {
        const {
          fromTangent: aD,
          toTangent: cD,
          curved: mD
        } = DD, kD = this.nodes[DD.index].position, TD = this.nodes[DD.toIndex].position;
        Ea(this.velocities[DD.index], kD, TD, DD.segmentMs, mD, aD), Ea(this.velocities[DD.toIndex], kD, TD, DD.segmentMs, mD, cD);
        const vD = DD.u;
        for (let nD = 0; nD < 3; nD++) ED[nD] = mD ? OE(kD[nD], aD[nD], TD[nD], cD[nD], vD) : kD[nD] + (TD[nD] - kD[nD]) * vD
      }
      fovAt(DD, ED) {
        var aD;
        return null !== (aD = this.nodes[DD].keyframe.fov) && void 0 !== aD ? aD : ED
      }
      neighbour(DD, ED) {
        const aD = this.nodes.length - 1,
          cD = DD + ED;
        return cD >= 0 && cD <= aD ? cD : this.loopMs <= 0 || aD < 2 ? -1 : cD < 0 ? aD - 1 : 1
      }
      gapMs(DD, ED) {
        const aD = this.nodes.length - 1;
        if (1 === ED) {
          const ED = DD === aD ? 0 : DD;
          return this.nodes[ED + 1].timeMs - this.nodes[ED].timeMs
        }
        const cD = 0 === DD ? aD : DD;
        return this.nodes[cD].timeMs - this.nodes[cD - 1].timeMs
      }
    }

    function Ia(DD, ED, aD) {
      return null !== aD && Number.isFinite(aD) ? (DD.set(ED, aD), aD) : DD.get(ED)
    }
    class ua {
      constructor(DD) {
        this.Py = DD, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = ED => DD.getEntityPosition(ED), this.readAimPoint = ED => DD.getEntityAimPoint(ED)
      }
      aimPoint(DD) {
        return "string" !== typeof DD ? WE(DD, 3) ? DD : null : this.resolve(DD, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(DD) {
        const ED = "string" === typeof DD ? this.Py.getEntityAimPoint(DD) : DD;
        return ED && WE(ED, 3) ? ED : null
      }
      feetPosition(DD) {
        return this.resolve(DD, this.readFeet, this.lastFeet)
      }
      heading(DD) {
        const ED = Ia(this.lastHeadings, DD, this.Py.getEntityHeading(DD));
        return void 0 !== ED ? ED : DD === this.Py.localPlayerId ? 0 : this.heading(this.Py.localPlayerId)
      }
      pitch(DD) {
        var ED;
        return null !== (ED = Ia(this.lastPitches, DD, this.Py.getEntityPitch(DD))) && void 0 !== ED ? ED : 0
      }
      lookHeading(DD) {
        var ED;
        return null !== (ED = Ia(this.lastLookHeadings, DD, this.Py.getEntityLookHeading(DD))) && void 0 !== ED ? ED : this.heading(DD)
      }
      resolve(DD, ED, aD) {
        const cD = ED(DD);
        let mD = aD.get(DD);
        return cD && WE(cD, 3) ? (mD || (mD = [0, 0, 0], aD.set(DD, mD)), mD[0] = cD[0], mD[1] = cD[1], mD[2] = cD[2], mD) : mD || (DD === this.Py.localPlayerId ? null : this.resolve(this.Py.localPlayerId, ED, aD))
      }
    }
    const ya = 20 * Math.PI / 180,
      Sa = Math.cos(ya);
    class Ca {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(DD, ED, aD, cD) {
        this.advance(cD);
        const mD = this.slice;
        DD < ED && (DD < this.nearest[mD] || !this.holdsAlong(mD, aD)) && (this.nearest[mD] = DD, this.nearestDir.set(aD, 3 * mD));
        let kD = Math.min(DD, ED);
        for (let nD = 0; nD < 8; nD++) this.nearest[nD] < kD && this.holdsAlong(nD, aD) && (kD = this.nearest[nD]);
        const TD = this.distance,
          vD = TD < 0 || kD <= TD ? kD : kD + (TD - kD) * Math.exp(-cD / 150);
        return ED - vD < .001 ? (this.reset(), ED) : (this.distance = vD, vD)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      ODD(DD) {
        this.distance = DD.distance, this.nearest.set(DD.nearest), this.nearestDir.set(DD.nearestDir), this.slice = DD.slice, this.sliceLeftMs = DD.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(DD, ED) {
        const aD = 3 * DD;
        return ED[0] * this.nearestDir[aD] + ED[1] * this.nearestDir[aD + 1] + ED[2] * this.nearestDir[aD + 2] >= Sa
      }
      advance(DD) {
        if (DD >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= DD; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function Fa(DD) {
      return {
        heading: DD.heading,
        pitch: DD.pitch
      }
    }

    function ja(DD, ED) {
      Number.isFinite(DD.heading) && Number.isFinite(DD.pitch) || (0, xD.o)(ED, DD)
    }

    function Va(DD, ED, aD, cD, mD) {
      if (ED) return void(0, xD.r)(ED, mD);
      const kD = cD.aimPoint(aD);
      kD && (0, xD.v)(DD, kD, mD)
    }
    class ea {
      constructor(DD, ED, aD, cD) {
        this.settings = DD, this.Py = ED, this.targets = aD, this.base = void 0, this.base = Fa(cD)
      }
      update(DD, ED, aD) {
        var cD;
        const mD = this.settings;
        eE(mD.position, aD.position), Va(mD.position, mD.lookDirection, null !== (cD = mD.lookAt) && void 0 !== cD ? cD : this.Py.localPlayerId, this.targets, this.base), ED.apply(this.base, aD), aD.fov = hE(mD, this.Py)
      }
      continueFrom(DD) {
        DD instanceof ea && (0, xD.o)(DD.base, this.base)
      }
      reset(DD) {
        ja(this.base, DD)
      }
    }
    class ba {
      constructor(DD, ED, aD, cD) {
        this.settings = DD, this.Py = ED, this.targets = aD, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.bK = [0, 0, 0], this.started = !1, this.pull = new Ca, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new zE.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = Fa(cD), this.goal = [...cD.position]
      }
      update(DD, ED, aD, cD) {
        var mD, kD;
        const TD = this.settings,
          vD = null !== (mD = TD.target) && void 0 !== mD ? mD : this.Py.localPlayerId,
          nD = this.targets.feetPosition(vD),
          sD = "eye" === TD.anchor,
          ID = sD && !TD.lookDirection && void 0 === TD.lookAt;
        this.drag.update(cD);
        let uD = !1;
        var yD, SD;
        nD && (uD = this.foundFeet && Da(this.lastFeet, nD) > 32 + .1 * DD, eE(nD, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (yD = sD ? this.targets.aimPoint(vD) : null) && void 0 !== yD ? yD : nD, vD), ID || this.drag.orbit(this.goal, null !== (SD = this.targets.aimPoint(vD)) && void 0 !== SD ? SD : nD));
        const CD = null !== (kD = TD.smoothMs) && void 0 !== kD ? kD : 0;
        !this.started || CD < 1 || uD ? (eE(this.goal, this.smoothed), this.bK.fill(0), this.started = !0) : YE(this.smoothed, this.bK, this.goal, CD, DD), uD && this.pull.reset(), eE(this.smoothed, aD.position);
        const FD = !0 === TD.avoidTerrain ? this.pullIn(vD, DD, aD) : 1;
        let jD = this.goal;
        if ("target" === TD.offsetSpace) jD = aD.position;
        else if (FD < 1) {
          jD = this.aimOrigin;
          for (let DD = 0; DD < 3; DD++) jD[DD] = aD.position[DD] + (this.goal[DD] - this.smoothed[DD]) * FD
        }
        if (ID) {
          const ED = this.targets.lookHeading(vD),
            aD = this.targets.pitch(vD),
            cD = 1 - Math.exp(-DD / 50),
            mD = (0, xD.w)(this.eyeHeading + (0, xD.A)(this.eyeHeading, ED) * cD),
            kD = this.eyePitch + (aD - this.eyePitch) * cD,
            TD = vD !== this.Py.localPlayerId && Number.isFinite(mD) && Number.isFinite(kD) && !uD;
          this.eyeHeading = TD ? mD : (0, xD.w)(ED), this.eyePitch = TD ? kD : aD, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var VD;
          this.eyeHeading = NaN, this.eyePitch = NaN, Va(jD, TD.lookDirection, null !== (VD = TD.lookAt) && void 0 !== VD ? VD : vD, this.targets, this.base)
        }
        ED.apply(ID && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, aD), aD.fov = hE(TD, this.Py)
      }
      continueFrom(DD) {
        DD instanceof ba && hD(DD.settings.target, this.settings.target) && ((0, xD.o)(DD.base, this.base), eE(DD.goal, this.goal), eE(DD.lastFeet, this.lastFeet), this.foundFeet = DD.foundFeet, eE(DD.smoothed, this.smoothed), eE(DD.bK, this.bK), this.started = DD.started, this.eyeHeading = DD.eyeHeading, this.eyePitch = DD.eyePitch, DD.settings.anchor === this.settings.anchor && this.drag.ODD(DD.drag), !0 === DD.settings.avoidTerrain && this.pull.ODD(DD.pull))
      }
      reset(DD) {
        ja(this.base, DD), this.bK.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(DD, ED, aD) {
        const cD = this.targets.aimPoint(DD),
          mD = aD.position,
          kD = cD ? Da(cD, mD) : NaN;
        if (!cD || !(kD > 0)) return this.pull.reset(), 1;
        const TD = this.toCamera;
        for (let nD = 0; nD < 3; nD++) TD[nD] = (mD[nD] - cD[nD]) / kD;
        const vD = this.pull.update(function(DD, ED, aD, cD) {
          const mD = DD.raycastTerrain(ED, aD, cD);
          return null !== mD && Number.isFinite(mD) ? Math.min(cD, Math.max(0, mD - .2)) : cD
        }(this.Py, cD, TD, kD), kD, TD, ED);
        if (vD >= kD) return 1;
        for (let nD = 0; nD < 3; nD++) mD[nD] = cD[nD] + TD[nD] * vD;
        return vD / kD
      }
      placeGoal(DD, ED) {
        const aD = this.settings.offset;
        let cD = aD[0],
          mD = aD[2];
        if ("target" === this.settings.offsetSpace) {
          const DD = this.targets.heading(ED),
            kD = Math.cos(DD),
            TD = Math.sin(DD);
          cD = aD[0] * kD + aD[2] * TD, mD = -aD[0] * TD + aD[2] * kD
        }
        this.goal[0] = DD[0] + cD, this.goal[1] = DD[1] + aD[1], this.goal[2] = DD[2] + mD
      }
    }
    class Wa {
      constructor(DD, ED, aD, cD) {
        var mD, kD;
        this.settings = DD, this.Py = ED, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = DD.keyframes.length > 0 ? new sa(DD.keyframes, null === (mD = DD.smooth) || void 0 === mD || mD, null !== (kD = DD.loop) && void 0 !== kD && kD) : null, this.base = bE(cD, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = DD => aD.aimPoint(DD)
      }
      update(DD, ED, aD) {
        this.elapsedMs += DD;
        const cD = hE(this.settings, this.Py);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, cD, this.base) : this.base.fov = cD, eE(this.base.position, aD.position), aD.fov = this.base.fov, ED.apply(this.base, aD)
      }
      continueFrom(DD) {
        DD instanceof Wa && hD(DD.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = DD.elapsedMs, bE(DD.base, this.base))
      }
      reset(DD) {
        ja(this.base, DD), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function wa(DD, ED) {
      return function(DD, ED) {
        return hD(DD, ED, lD)
      }(DD, ED)
    }
    class Ma {
      constructor(DD, ED, aD) {
        var cD;
        this.settings = DD, this.Py = ED, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const mD = null !== aD && aD.settings.mode === DD.mode,
          kD = mD ? aD.pose : ED.getDefaultPose();
        this.pose = bE(kD, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = bE(mD ? aD.lastGoodPose : kD, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new pE(DD.playerLook), this.targets = null !== (cD = null === aD || void 0 === aD ? void 0 : aD.targets) && void 0 !== cD ? cD : new ua(ED);
        const TD = bE(kD, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        mD && aD.look.unapply(TD, TD), this.mode = function(DD, ED, aD, cD) {
          switch (DD.mode) {
            case "fixed":
              return new ea(DD, ED, aD, cD);
            case "follow":
              return new ba(DD, ED, aD, cD);
            case "path":
              return new Wa(DD, ED, aD, cD);
            case "frame":
              return new UE(DD, ED, aD, cD)
          }
        }(DD, ED, this.targets, TD), mD && (this.look.continueFrom(aD.look), this.mode.continueFrom(aD.mode))
      }
      update(DD, ED) {
        return this.look.update(DD, ED), this.mode.update(DD, this.look, this.pose, ED), wE(this.pose) ? bE(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), bE(this.lastGoodPose, this.pose), this.mode.reset(wE(this.lastGoodPose) ? this.lastGoodPose : this.Py.getDefaultPose())), this.pose
      }
    }

    function Aa(DD) {
      return [0, 0, DD[2], DD[3]]
    }
    class Pa {
      constructor(DD) {
        this.Py = DD, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new jE, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(DD) {
        const ED = function(DD) {
          if ("object" !== typeof DD || null === DD) return {
            mode: "default"
          };
          const ED = {
              blendInMs: GE(DD.blendInMs, 0, YD),
              blendEasing: BE(DD.blendEasing),
              transition: XE(DD.transition),
              letterbox: oE(DD.letterbox),
              hideHud: oE(DD.hideHud)
            },
            aD = {
              mode: "default",
              ...ED
            };
          if ("default" === DD.mode || "fixed" === DD.mode && !WE(DD.position, 3)) return aD;
          const cD = {
            ...ED,
            fov: GE(DD.fov, UD, pD),
            playerFacing: (mD = DD.playerFacing, AE.includes(mD) ? mD : void 0),
            playerLook: JE(DD.playerLook)
          };
          var mD, kD, TD;
          switch (DD.mode) {
            case "fixed":
              return {
                ...DD, ...cD, position: tE(DD.position), lookAt: KE(DD.lookAt), lookDirection: qE(DD.lookDirection)
              };
            case "follow":
              return {
                ...DD, ...cD, target: "string" === typeof DD.target ? DD.target : void 0, anchor: (TD = DD.anchor, PE.includes(TD) ? TD : void 0), lookAt: KE(DD.lookAt), offset: (kD = DD.offset, Array.isArray(kD) ? [NE(kD[0], -gD, gD, 0), NE(kD[1], -gD, gD, 0), NE(kD[2], -gD, gD, 0)] : [0, 0, 0]), lookDirection: qE(DD.lookDirection), smoothMs: GE(DD.smoothMs, 0, ZD)
              };
            case "path":
              return {
                ...DD, ...cD, keyframes: iE(DD.keyframes)
              };
            case "frame":
              return {
                ...DD, ...cD, targets: rE(DD.targets), viewHeading: GE(DD.viewHeading, -vE, vE), viewElevation: GE(DD.viewElevation, 0, nE), padding: GE(DD.padding, 0, TE), closestDistance: GE(DD.closestDistance, 0, TE), furthestDistance: GE(DD.furthestDistance, 0, TE), smoothMs: GE(DD.smoothMs, 0, ZD)
              };
            default:
              return aD
          }
        }(DD);
        if (hD(ED, this.pending ? this.pending.settings : this.settings)) return;
        const aD = wa(this.settings, ED);
        if (void 0 !== ED.transition && !aD) return this.pending = {
          settings: ED,
          shot: "default" === ED.mode ? null : new Ma(ED, this.Py, null)
        }, void this.fade.fadeOut(ED.transition);
        const cD = null !== this.pending;
        this.pending = null, !cD && aD || this.fade.fadeIn(DE), this.show(ED, !1)
      }
      show(DD, ED) {
        var aD, cD;
        if (hD(DD, this.settings)) return;
        const mD = !ED && wa(this.settings, DD);
        this.settings = DD;
        const kD = null !== this.blend && this.blend.elapsedMs > 0,
          TD = bE(this.hasOutput ? this.output : this.Py.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === DD.mode ? null : new Ma(DD, this.Py, ED ? null : this.shot), mD) return;
        const vD = ED || !this.shot && !this.hasOutput ? 0 : null !== (aD = DD.blendInMs) && void 0 !== aD ? aD : 0;
        if (vD <= 0) return void(this.blend = null);
        const nD = (0, CE.v)(null !== (cD = DD.blendEasing) && void 0 !== cD ? cD : "easeInOut");
        this.blend = {
          from: TD,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: vD,
          easing: kD ? Aa(nD) : nD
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
      update(DD, ED) {
        const aD = Number.isFinite(DD) && DD > 0 ? DD : 0;
        if (this.fade.advance(aD) && null !== this.pending) {
          const {
            settings: DD
          } = this.pending;
          this.pending = null, this.show(DD, !0)
        }
        this.loadingPositions.length = 0;
        const cD = this.pending;
        if (null !== cD && void 0 !== cD && cD.shot) {
          const DD = "path" === cD.settings.mode ? 0 : aD;
          this.noteLoadingPosition(cD.shot.update(DD, VE).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const mD = this.shot ? this.shot.update(aD, ED) : this.Py.getDefaultPose();
        this.shot && this.noteLoadingPosition(mD.position);
        const kD = this.blend;
        if (!kD) return this.writeOutput(mD);
        kD.elapsedMs += aD;
        const TD = Math.min(1, kD.elapsedMs / kD.durationMs);
        if (kD.headingDelta = Number.isFinite(kD.headingDelta) ? (0, xD.B)(kD.headingDelta, mD.heading - kD.from.heading) : (0, xD.A)(kD.from.heading, mD.heading), function(DD, ED, aD, cD, mD) {
            for (let kD = 0; kD < 3; kD++) mD.position[kD] = DD.position[kD] + (ED.position[kD] - DD.position[kD]) * cD;
            mD.heading = (0, xD.w)(DD.heading + aD * cD), mD.pitch = DD.pitch + (ED.pitch - DD.pitch) * cD, mD.fov = DD.fov + (ED.fov - DD.fov) * cD
          }(kD.from, mD, kD.headingDelta, (0, CE.r)(TD, kD.easing), this.mixed), TD >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else kD.fromScripted && this.noteLoadingPosition(kD.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(DD) {
        if (DD.every(Number.isFinite)) {
          const ED = this.loadingPositions;
          ED.push(eE(DD, this.loadingSlots[ED.length]))
        }
      }
      writeOutput(DD) {
        const ED = this.output;
        wE(DD) ? bE(DD, ED) : this.hasOutput || bE(this.Py.getDefaultPose(), ED), ED.pitch = (0, xD.k)(ED.pitch);
        const aD = this.Py.getDefaultFov(),
          cD = Number.isFinite(aD) && aD > 0 && aD < 180,
          mD = cD ? Math.min(UD, aD) : UD,
          kD = cD ? Math.max(pD, aD) : pD;
        return ED.fov = Number.isFinite(ED.fov) ? Math.min(kD, Math.max(mD, ED.fov)) : kD, this.hasOutput = !0, ED
      }
    }
    var Na = aD(44792),
      Ga = aD(4945),
      ta = aD(442);

    function Ka(DD, ED) {
      switch (DD) {
        case ta.r.next:
          return 1;
        case ta.r.previous:
          return -1;
        case ta.r.view:
          return ED.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class Ha {
      constructor(DD, ED) {
        this.now = DD, this.core = ED, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var DD, ED;
        return null !== (DD = null === (ED = this.predicted) || void 0 === ED ? void 0 : ED.settings) && void 0 !== DD ? DD : null
      }
      serverCamera(DD) {
        const ED = this.afterReset || null === DD || void 0 === DD ? void 0 : DD.switchSeq;
        this.afterReset = !1;
        const aD = "number" === typeof ED && Number.isInteger(ED) && ED >= 0 ? ED : void 0,
          cD = this.serverSeq;
        if (this.serverSeq = aD, void 0 === aD || void 0 !== cD && aD < cD) return this.sent = null !== aD && void 0 !== aD ? aD : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, aD);
        const mD = this.predicted;
        return null === mD || ("follow" !== (null === DD || void 0 === DD ? void 0 : DD.mode) ? (this.drop(), !0) : !(aD < mD.seq) && (this.predicted = null, !0))
      }
      click(DD, ED, aD, cD) {
        var mD, kD;
        if (!ED || null === Ka(DD, ED) || void 0 === this.serverSeq) return null;
        const TD = this.now();
        TD - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = TD;
        const vD = ++this.sent,
          nD = function(DD, ED, aD, cD) {
            const mD = Ka(DD, ED),
              {
                order: kD
              } = ED;
            if (null === mD || 0 === mD || "follow" !== aD.mode || void 0 === aD.target) return null;
            const TD = (0, ta.Ac)(kD, aD.target, mD);
            if (null === TD || TD === aD.target) return null;
            const vD = cD(TD);
            if (null === vD) return null;
            const [nD, sD, ID] = vD, uD = kD.includes(aD.target) ? cD(aD.target) : null, yD = null !== uD && Math.hypot(uD[0] - nD, uD[1] - sD, uD[2] - ID) <= ta.u;
            return {
              ...aD,
              target: TD,
              blendInMs: yD ? ta.y : 0
            }
          }(DD, ED, null !== (mD = null === (kD = this.predicted) || void 0 === kD ? void 0 : kD.settings) && void 0 !== mD ? mD : aD, cD);
        if ("follow" !== (null === nD || void 0 === nD ? void 0 : nD.mode) || void 0 === nD.target) return null;
        this.predicted = {
          seq: vD,
          settings: nD
        };
        const sD = Number(nD.target);
        var ID;
        Number.isInteger(sD) && (null === (ID = this.core) || void 0 === ID || ID.predict(sD, vD));
        return nD
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var DD;
        null !== this.predicted && (this.predicted = null, null === (DD = this.core) || void 0 === DD || DD.clear())
      }
    }

    function Qa(DD) {
      if (!QE(DD)) return null;
      const ED = Number(DD);
      return (0 | ED) === ED ? ED : null
    }
    class ra {
      constructor(DD) {
        this.api = DD, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.ND = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = eD.Oc, this.localName = String(eD.Oc)
      }
      readView() {
        this.defaultPoseRead = !1, this.ND = null;
        const DD = this.api.queries.directorView() >= eD.qb.BYTES ? this.api.scratchData(eD.qb.BYTES, "the director's view") : null;
        null !== DD && (this.defaultFov = (0, LD.t)(eD.qb.fov(DD, 0)), this.baseFov = (0, LD.t)(eD.qb.baseFov(DD, 0)), this.aspect = eD.qb.aspect(DD, 0), this.bodyHeading = eD.qb.bodyHeading(DD, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(DD) {
        this.viewHeading = DD
      }
      get localPlayerId() {
        const DD = eD.r.localId(this.api.apiView, 0);
        return DD !== this.localId && (this.localId = DD, this.localName = String(DD)), this.localName
      }
      getEntityPosition(DD) {
        return this.readEntity(DD) ? this.entityFeet : null
      }
      getEntityAimPoint(DD) {
        return this.readEntity(DD) ? this.entityAim : null
      }
      getEntityHeading(DD) {
        const ED = Qa(DD);
        if (null === ED) return null;
        const aD = eD.r.localId(this.api.apiView, 0);
        return ED === aD && aD !== eD.Oc ? this.viewHeading : this.readEntity(DD) ? this.entityHeading : null
      }
      getEntityPitch(DD) {
        return this.readEntity(DD) ? this.entityPitch : null
      }
      getEntityLookHeading(DD) {
        return this.readEntity(DD) ? this.entityLookHeading : null
      }
      raycastTerrain(DD, ED, aD) {
        const cD = this.api.queries.cameraSweep(DD[0], DD[1], DD[2], ED[0], ED[1], ED[2], aD);
        return cD < aD - 1e-6 ? cD : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const DD = this.defaultPose;
        DD.fov = this.defaultFov;
        const ED = this.api.queries.directorDefaultPose() >= eD.ib.BYTES ? this.api.scratchData(eD.ib.BYTES, "the director's default pose") : null;
        if (null === ED) return DD;
        for (let aD = 0; aD < 3; aD++) DD.position[aD] = eD.ib.eye(ED, 0, aD);
        return DD.heading = eD.ib.heading(ED, 0), DD.pitch = eD.ib.pitch(ED, 0), DD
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
      readEntity(DD) {
        const ED = Qa(DD);
        if (null === ED) return !1;
        if (ED === this.ND) return this.entityLive;
        this.ND = ED;
        const aD = this.api.queries.directorEntity(ED) >= eD.lb.BYTES ? this.api.scratchData(eD.lb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== aD, null === aD) return !1;
        for (let kD = 0; kD < 3; kD++) this.entityFeet[kD] = eD.lb.feet(aD, 0, kD), this.entityAim[kD] = this.entityFeet[kD];
        this.entityAim[1] += eD.lb.eyeHeight(aD, 0), this.entityHeading = eD.lb.heading(aD, 0);
        const cD = eD.lb.pitch(aD, 0);
        this.entityPitch = Number.isNaN(cD) ? null : cD;
        const mD = eD.lb.lookHeading(aD, 0);
        return this.entityLookHeading = Number.isNaN(mD) ? null : mD, !0
      }
    }
    const qa = {
        mode: "default"
      },
      Ba = {
        show: () => {},
        clear: () => {}
      };

    function Ja() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Ra {
      constructor(DD) {
        this.options = DD, this.Py = void 0, this.director = void 0, this.latest = qa, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          FQ: 0,
          JQ: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = eD.hb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.lK = new Int32Array(3 * eD.Id), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * eD.Id), this.switchPrediction = void 0, this.Py = new ra(DD.api), this.director = new Pa(this.Py), this.switchPrediction = new Ha((() => this.now()), DD.watched)
      }
      settingsChanged(DD) {
        let ED = qa;
        if (DD.length > 0) try {
          ED = (0, Na.c)(DD)
        } catch {}
        this.latest = ED, this.switchPrediction.serverCamera(ED) && (this.pending = ED)
      }
      predictSpectatorSwitch(DD, ED) {
        const aD = this.switchPrediction.click(DD, ED, this.latest, (DD => this.Py.getEntityPosition(DD)));
        null !== aD && (this.pending = aD)
      }
      call(DD, ED, aD, cD, mD, kD) {
        var TD, vD;
        this.holding = !1;
        const nD = this.answeredPose && 0 === (cD & eD.ob.Held);
        let sD;
        try {
          sD = this.answer(DD, ED, aD, cD, mD, kD), this.threw = !1
        } catch (ID) {
          this.options.reportError(ID);
          sD = !this.threw && this.answeredPose && !nD ? this.sendLastPose() : eD.hb.None, this.threw = !0
        }
        return this.answeredPose = sD !== eD.hb.None, this.holding = this.answeredPose && !nD, null === (TD = (vD = this.options).showFacing) || void 0 === TD || TD.call(vD, this.holding ? this.facing : null), sD
      }
      holdsView() {
        return this.holding
      }
      answer(DD, ED, aD, cD, mD, kD) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Py: TD
        } = this;
        TD.readView();
        if (0 !== (cD & eD.ob.Held) || TD.setViewHeading((0, xD.w)(TD.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const DD = this.pending;
          this.pending = void 0, this.director.setSettings(DD), this.syncShownSettings()
        }
        this.readLook((0, Ga.c)(ED), (0, Ga.c)(aD), cD, (0, Ga.c)(mD), (0, Ga.c)(kD));
        const vD = this.director.update(DD / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !vD) return eD.hb.None;
        const nD = this.lastPose;
        return eE(vD.position, nD.position), nD.heading = (0, xD.w)(vD.heading), nD.pitch = (0, xD.k)(vD.pitch), nD.fovRadians = (0, LD.h)(vD.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return eD.hb.Pose;
        switch (this.facing) {
          case "camera":
            return eD.hb.FaceCamera;
          case "cursor":
            return eD.hb.FaceCursor;
          default:
            return eD.hb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: DD,
          heading: ED,
          pitch: aD,
          fovRadians: cD
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(DD[0], DD[1], DD[2], ED, aD, cD) ? eD.hb.None : this.lastAnswer
      }
      afterFrame(DD) {
        DD ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = qa, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const DD = this.holding;
        this.idle(), this.holding = DD
      }
      idle() {
        var DD, ED, aD;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Pa(this.Py), this.pending = null !== (DD = this.switchPrediction.shown()) && void 0 !== DD ? DD : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ED = (aD = this.options).showFacing) || void 0 === ED || ED.call(aD, null), this.setCentres(0)
      }
      syncShownSettings() {
        const DD = this.director.getSettings();
        if (DD === this.shownSettings) return;
        this.shownSettings = DD;
        const ED = function(DD) {
          var ED;
          const aD = "default" === DD.mode ? "movement" : null !== (ED = DD.playerFacing) && void 0 !== ED ? ED : "movement";
          return "cursor" === aD ? {
            facing: aD,
            mouseTurns: null
          } : {
            facing: aD,
            mouseTurns: "default" !== DD.mode && void 0 !== DD.playerLook ? "look" : "view"
          }
        }(DD);
        this.facing = ED.facing, this.mouseTurns = ED.mouseTurns
      }
      readLook(DD, ED, aD, cD, mD) {
        const kD = this.look;
        (0, zE.h)(kD);
        const TD = 0 !== (aD & eD.ob.LookPointed);
        if (null === this.mouseTurns && !TD) return kD.FQ = 0, kD.JQ = 0, void(kD.pointedAt = void 0);
        let vD;
        TD && (this.pointedAt.heading = cD, this.pointedAt.pitch = mD, vD = this.pointedAt);
        const {
          Py: nD
        } = this;
        nD.setViewHeading(function(DD, ED, aD, cD, mD, kD) {
          return kD.FQ = 0, kD.JQ = 0, kD.pointedAt = void 0, void 0 !== cD ? mD ? (kD.pointedAt = cD, DD) : (0, xD.w)(cD.heading) : mD ? (kD.FQ = ED, kD.JQ = aD, DD) : (0, xD.w)(DD + ED)
        }(nD.getViewHeading(), DD, ED, vD, "look" === this.mouseTurns, kD))
      }
      writeCentres(DD) {
        const ED = this.next,
          aD = Math.min(DD.length, eD.Id);
        for (let cD = 0; cD < aD; cD++)
          for (let aD = 0; aD < 3; aD++) ED[3 * cD + aD] = Math.floor(DD[cD][aD] / eD.E);
        this.setCentres(aD)
      }
      setCentres(DD) {
        const {
          lK: ED,
          next: aD
        } = this;
        let cD = DD === this.centresLen;
        for (let mD = 0; cD && mD < 3 * DD; mD++) cD = ED[mD] === aD[mD];
        cD || (ED.fill(0), ED.set(aD.subarray(0, 3 * DD)), this.centresLen = DD, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const DD = this.options.cmd();
        null !== DD && (0, eD.Nf)(DD, 0, this.lK, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var DD, ED, aD;
        return null !== (DD = null === (ED = (aD = this.options).screen) || void 0 === ED ? void 0 : ED.call(aD)) && void 0 !== DD ? DD : Ba
      }
      hidden() {
        var DD;
        return (null !== (DD = this.options.isPageHidden) && void 0 !== DD ? DD : Ja)()
      }
      now() {
        var DD, ED, aD;
        return null !== (DD = null === (ED = (aD = this.options).now) || void 0 === ED ? void 0 : ED.call(aD)) && void 0 !== DD ? DD : performance.now()
      }
    }
    var Xa = aD(879);
    var oa = aD(42643);
    const La = eD.E * eD.E * eD.E,
      xa = Math.log2(eD.E),
      ia = eD.E - 1,
      za = 65535,
      fa = eD.N.BYTES / 4,
      la = new Uint16Array(La);

    function ha(DD, ED, aD) {
      return DD * eD.E * eD.E + ED * eD.E + aD
    }
    class Ya {
      constructor(DD) {
        this.chunk = DD
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(DD, ED, aD) {
        return ha(DD, ED, aD)
      }
    }
    class Ua {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class pa {
      constructor(DD, ED, aD, cD) {
        this.table = DD, this.slot = ED, this.generation = aD, this.epoch = cD, this.FC = new Ya(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = la, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get EED() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get dDD() {
        const DD = this.gameVoxels(),
          ED = this.layers ??= new Uint16Array(eD.E);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let aD = 0; 0 !== this.staleLayers; aD++) {
          const cD = 1 << aD;
          0 !== (this.staleLayers & cD) && (this.staleLayers &= ~cD, ED[aD] = ga(DD, aD))
        }
        return ED
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const DD = this.voxelData(),
          ED = this.writes;
        if (null === ED || 0 === ED.ids.size) return DD;
        if (ED.from !== DD) {
          const aD = ED.patched ??= new Uint16Array(La);
          aD.set(DD);
          for (const [DD, cD] of ED.ids) aD[DD] = cD;
          ED.from = DD
        }
        return ED.patched
      }
      written(DD) {
        var ED;
        return null === (ED = this.writes) || void 0 === ED ? void 0 : ED.ids.get(DD)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(DD, ED, aD) {
        const cD = this.writes ??= new Ua;
        cD.ids.set(DD, ED), aD && cD.cleared.add(DD), null !== cD.from && (cD.patched[DD] = ED);
        const mD = 1 << (DD >> xa & ia);
        cD.layers |= mD, this.staleLayers |= mD, this.writeCount++
      }
      clearWrites() {
        const DD = this.writes;
        null !== DD && (this.staleLayers |= DD.layers, DD.ids.clear(), DD.cleared.clear(), DD.layers = 0, DD.from = null)
      }
      dataCleared(DD) {
        var ED;
        return !0 === (null === (ED = this.writes) || void 0 === ED ? void 0 : ED.cleared.has(DD))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const DD = this.table.slotWords(),
          ED = this.slot * fa;
        if (this.epoch !== this.table.epoch || ED + fa > DD.length || 0 === DD[ED + 3] || DD[ED + 2] !== this.generation) return this.data = la, this.dataPtr = 0, la;
        this.version = DD[ED + 1];
        const aD = DD[ED + 0],
          cD = DD.buffer;
        return aD === this.dataPtr && cD === this.dataBuffer || (this.dataPtr = aD, this.dataBuffer = cD, this.data = this.table.voxelsAt(cD, aD)), this.data
      }
    }

    function ga(DD, ED) {
      const aD = DD[ED * eD.E];
      for (let cD = 0; cD < eD.E; cD++) {
        const mD = ha(cD, ED, 0);
        for (let ED = 0; ED < eD.E; ED++)
          if (DD[mD + ED] !== aD) return za
      }
      return aD
    }
    const Za = new Uint32Array(0);

    function Oa(DD, ED, aD) {
      return ha(DD & ia, ED & ia, aD & ia)
    }
    class da {
      constructor(DD, ED) {
        this.memory = DD, this.apiView = ED, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Za, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Za, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(DD, ED, aD, cD, mD, kD) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, kD === eD.Q.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (kD !== eD.Q.Stored && kD !== eD.Q.Unloaded) throw new VD.d(`ChunkSlot flags ${kD}`);
        const TD = (0, oa.b)(DD, ED, aD);
        if (TD < 0) return null;
        if (kD === eD.Q.Unloaded) return this.chunks.delete(TD), null;
        const vD = this.chunks.get(TD);
        return (null === vD || void 0 === vD ? void 0 : vD.slot) === cD && vD.generation === mD || this.chunks.set(TD, new pa(this, cD, mD, this.epoch)), void 0 === vD ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const DD = this.apiView(),
          ED = eD.r.chunkSlotsPtr(DD, 0),
          aD = eD.r.chunkSlotsLen(DD, 0);
        ED === this.slotsPtr && aD === this.slotsLen || (this.slotsPtr = ED, this.slotsLen = aD, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const DD = this.apiView(),
          ED = eD.r.walkThroughPtr(DD, 0),
          aD = eD.r.walkThroughLen(DD, 0);
        ED === this.walkPtr && aD === this.walkLen || (this.walkPtr = ED, this.walkLen = aD, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const DD of this.written) DD.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const DD = this.memory().buffer;
        var ED;
        DD !== this.slotsBuffer && (this.slotsBuffer = DD, this.slots = null !== (ED = (0, VD.q)(Uint32Array, DD, this.slotsPtr, this.slotsLen * fa, "the chunk directory")) && void 0 !== ED ? ED : Za);
        return this.slots
      }
      voxelsAt(DD, ED) {
        try {
          var aD;
          return null !== (aD = (0, VD.q)(Uint16Array, DD, ED, La, "a chunk's voxels")) && void 0 !== aD ? aD : la
        } catch (cD) {
          if (!(cD instanceof VD.d)) throw cD;
          return this.corruption ??= cD, la
        }
      }
      chunk(DD, ED, aD) {
        var cD;
        return null !== (cD = this.chunks.get((0, oa.b)(DD, ED, aD))) && void 0 !== cD ? cD : null
      }
      isLoaded(DD, ED, aD) {
        return void 0 !== this.chunkAt(Math.floor(DD), Math.floor(ED), Math.floor(aD))
      }
      Ln(DD, ED, aD) {
        var cD;
        const mD = Math.floor(DD),
          kD = Math.floor(ED),
          TD = Math.floor(aD),
          vD = this.chunkAt(mD, kD, TD);
        if (!vD) return 0;
        const nD = Oa(mD, kD, TD);
        return null !== (cD = vD.written(nD)) && void 0 !== cD ? cD : vD.voxelData()[nD]
      }
      setOverlay(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const kD = this.chunkAt(DD, ED, aD);
        return !!kD && (kD.hasWrites() || this.written.push(kD), kD.write(Oa(DD, ED, aD), cD, mD), !0)
      }
      version(DD, ED, aD) {
        var cD, mD;
        return null !== (cD = null === (mD = this.chunks.get((0, oa.b)(DD, ED, aD))) || void 0 === mD ? void 0 : mD.EED) && void 0 !== cD ? cD : null
      }
      scan(DD, ED, aD, cD, mD, kD, TD, vD) {
        const nD = eD.E;
        let sD = 0;
        for (let ID = Math.floor(ED / nD); ID * nD < mD; ID++) {
          const uD = ID * nD,
            yD = Math.min(mD - uD, nD);
          for (let mD = Math.floor(DD / nD); mD * nD < cD; mD++) {
            const SD = mD * nD,
              CD = Math.min(cD - SD, nD);
            for (let cD = Math.floor(aD / nD); cD * nD < kD; cD++) {
              const FD = this.chunks.get((0, oa.b)(mD, ID, cD));
              if (!FD) continue;
              const jD = cD * nD,
                VD = Math.max(aD - jD, 0),
                eD = Math.min(kD - jD, nD),
                bD = FD.dDD,
                WD = FD.gameVoxels();
              for (let aD = Math.max(ED - uD, 0); aD < yD; aD++) {
                const ED = bD[aD];
                if (ED === za || 0 !== TD[ED]) {
                  sD++;
                  for (let ED = Math.max(DD - SD, 0); ED < CD; ED++) {
                    const DD = ha(ED, aD, 0);
                    for (let cD = VD; cD < eD; cD++) {
                      const mD = WD[DD + cD];
                      0 !== TD[mD] && vD.push(SD + ED, uD + aD, jD + cD, mD)
                    }
                  }
                }
              }
            }
          }
        }
        return sD
      }
      columnTops(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        ! function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID) {
          const uD = Xa.f.Sy,
            yD = mD - aD;
          let SD = yD * (kD - cD);
          sD.fill(0, 0, SD);
          for (let CD = Math.floor((vD - 1) / uD);
            (CD + 1) * uD > TD; CD--) {
            const FD = CD * uD;
            for (let jD = Math.floor(aD / uD); jD * uD < mD; jD++) {
              const VD = jD * uD,
                eD = Math.max(aD - VD, 0),
                bD = Math.min(mD - VD, uD);
              for (let mD = Math.floor(cD / uD); mD * uD < kD; mD++) {
                const WD = DD(jD, CD, mD);
                if (!WD) continue;
                const wD = mD * uD,
                  MD = Math.max(cD - wD, 0),
                  AD = Math.min(kD - wD, uD),
                  PD = WD.dDD,
                  ND = WD.FC,
                  GD = ND.data;
                for (let DD = Math.min(vD - 1 - FD, uD - 1); DD >= Math.max(TD - FD, 0); DD--) {
                  const mD = PD[DD],
                    kD = mD === ED;
                  if (kD || 0 !== nD[mD]) {
                    for (let ED = eD; ED < bD; ED++)
                      for (let TD = MD; TD < AD; TD++) {
                        const vD = (wD + TD - cD) * yD + VD + ED - aD;
                        if (0 !== sD[vD]) continue;
                        const uD = kD ? GD[ND.index(ED, DD, TD)] : mD;
                        0 !== nD[uD] && (sD[vD] = uD, ID[vD] = FD + DD, SD--)
                      }
                    if (0 === SD) return
                  }
                }
              }
            }
          }
        }(((DD, ED, aD) => {
          var cD;
          return null !== (cD = this.chunks.get((0, oa.b)(DD, ED, aD))) && void 0 !== cD ? cD : null
        }), za, DD, ED, aD, cD, mD, kD, TD, vD, nD)
      }
      dataCleared(DD, ED, aD) {
        var cD;
        const mD = Math.floor(DD),
          kD = Math.floor(ED),
          TD = Math.floor(aD);
        return !0 === (null === (cD = this.chunkAt(mD, kD, TD)) || void 0 === cD ? void 0 : cD.dataCleared(Oa(mD, kD, TD)))
      }
      isWalkThrough(DD) {
        if (!Number.isInteger(DD) || DD < 0 || DD > 65535) return !1;
        const ED = this.walkWords(),
          aD = DD >>> 5;
        return aD < ED.length && 1 === (ED[aD] >>> (31 & DD) & 1)
      }
      walkWords() {
        const DD = this.memory().buffer;
        var ED;
        DD !== this.walkBuffer && (this.walkBuffer = DD, this.walk = null !== (ED = (0, VD.q)(Uint32Array, DD, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== ED ? ED : Za);
        return this.walk
      }
      chunkAt(DD, ED, aD) {
        if ((0 | DD) !== DD || (0 | ED) !== ED || (0 | aD) !== aD) return;
        const cD = (0, oa.b)(DD >> xa, ED >> xa, aD >> xa);
        return cD !== this.lastKey && (this.lastKey = cD, this.lastChunk = this.chunks.get(cD)), this.lastChunk
      }
    }
    var Dc = aD(46154),
      Ec = aD(55081),
      ac = aD(10504),
      cc = aD(10600);
    const mc = (0, cc.l)("Placed Water", 1),
      kc = (ac.m.Water.id, ac.m.Ice.id, ac.m["River Water"].id, ac.m[mc].id, new Set(cc.m.filter((DD => {
        let {
          family: ED
        } = DD;
        return "water" === ED
      })).flatMap((DD => {
        let {
          source: ED,
          reach: aD
        } = DD;
        return [ED, ...(0, cc.i)(ED, aD), (0, cc.h)(ED)]
      })).map((DD => ac.m[DD].id))), [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
      ]);
    var Tc = aD(55086);
    const vc = {
        Rn: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(TD.ic.map((DD => [DD, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(TD.ic.map((DD => [DD, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      nc = {
        [QD.g.WOOD]: {},
        [QD.g.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [QD.g.SPEED]: {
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
      sc = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      Ic = {
        Rn: 2.5,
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
        steering: sc
      },
      uc = {
        ...sc,
        gripStrength: 5,
        turnRate: 2.2
      },
      yc = {
        Rn: 3,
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
        steering: uc,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Sc(DD, ED) {
      return {
        ...yc,
        speedMultiplier: ED,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: DD
        },
        horizontalBounciness: 0,
        steering: {
          ...uc,
          turnRate: 1.65
        }
      }
    }
    const Cc = {
      [QD.j.KART]: {},
      [QD.j.OFF_ROADER]: yc,
      [QD.j.CAR]: {
        Rn: 2.75,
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
          ...sc,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((DD => [DD, .6])))
      },
      [QD.j.GOLD_MINING_DRILL]: Sc("Gold Mining Drill", 5),
      [QD.j.IRON_MINING_DRILL]: Sc("Iron Mining Drill", 4),
      [QD.j.DIAMOND_MINING_DRILL]: Sc("Diamond Mining Drill", 6),
      [QD.j.MOONSTONE_MINING_DRILL]: Sc("Moonstone Mining Drill", 7),
      [QD.j.ARMORED_CAR]: {
        Rn: 4.5,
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
          ...sc,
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

    function Fc(DD) {
      return {
        model: "cameraDirection",
        maxSpeed: DD,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const jc = {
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
          activeMovementType: QD.o.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Fc(13)
      },
      Vc = {
        [QD.m.WOOD]: {},
        [QD.m.IRON]: {
          airborneMovement: Fc(17)
        },
        [QD.m.GOLD]: {
          airborneMovement: Fc(21)
        },
        [QD.m.DIAMOND]: {
          airborneMovement: Fc(25)
        }
      },
      ec = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...Wc("Red"),
        airborneMode: {
          activeMovementType: QD.o.FLOATING,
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
      bc = {
        [QD.e.YELLOW]: Wc("Yellow"),
        [QD.e.WHITE]: Wc("White"),
        [QD.e.RED]: Wc("Red"),
        [QD.e.PURPLE]: Wc("Purple"),
        [QD.e.PINK]: Wc("Pink"),
        [QD.e.ORANGE]: Wc("Orange"),
        [QD.e.MAGENTA]: Wc("Magenta"),
        [QD.e.LIME]: Wc("Lime"),
        [QD.e.LIGHT_GRAY]: Wc("Light Gray"),
        [QD.e.LIGHT_BLUE]: Wc("Light Blue"),
        [QD.e.GREEN]: Wc("Green"),
        [QD.e.GRAY]: Wc("Gray"),
        [QD.e.CYAN]: Wc("Cyan"),
        [QD.e.BROWN]: Wc("Brown"),
        [QD.e.BLUE]: Wc("Blue"),
        [QD.e.BLACK]: Wc("Black")
      };

    function Wc(DD) {
      return {
        effect: {
          name: "Floating",
          icon: `${DD} Balloon`,
          duration: 16e3
        }
      }
    }
    const wc = {
      [QD.s.ROTATION_1]: {
        fixedHeading: 0
      },
      [QD.s.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [QD.s.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [QD.s.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Mc = function(DD) {
      return DD[DD.Unset = 0] = "Unset", DD[DD.Off = 1] = "Off", DD[DD.On = 2] = "On", DD
    }(Mc || {});
    class Ac {
      constructor(DD, ED) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Tc.d,
          ...DD
        };
        const aD = {};
        for (const nD in ED) {
          const DD = Number(nD);
          aD[DD] = {
            ...this.baseSettings,
            ...ED[DD]
          }
        }
        this.tierSettings = {
          ...aD
        };
        const cD = {},
          mD = {};
        for (const nD in this.baseSettings) {
          const DD = this.baseSettings[nD];
          if ("number" !== typeof DD) continue;
          let ED = DD,
            aD = DD;
          for (const cD in this.tierSettings) {
            const DD = this.tierSettings[cD][nD];
            "number" === typeof DD && (DD > aD && (aD = DD), DD < ED && (ED = DD))
          }
          cD[nD] = ED, mD[nD] = aD
        }
        this.minSettings = {
          ...cD
        }, this.maxSettings = {
          ...mD
        };
        const kD = this.buildTierLookups((DD => DD.speedMultiplierByBlock), Pc),
          TD = this.buildTierLookups((DD => DD.canAutoStepByBlock), Nc);
        this.baseBlockLookups = {
          speedMultiplier: kD.base,
          canAutoStep: TD.base
        };
        const vD = {};
        for (const nD in this.tierSettings) {
          const DD = Number(nD);
          vD[DD] = {
            speedMultiplier: kD.tiers[DD],
            canAutoStep: TD.tiers[DD]
          }
        }
        this.tierBlockLookups = vD
      }
      getAllSettingsForTier(DD) {
        return null === DD ? this.baseSettings : this.tierSettings[DD]
      }
      getBlockLookupsForTier(DD) {
        return null === DD ? this.baseBlockLookups : this.tierBlockLookups[DD]
      }
      getMinSetting(DD) {
        return this.minSettings[DD]
      }
      getMaxSetting(DD) {
        return this.maxSettings[DD]
      }
      buildTierLookups(DD, ED) {
        const aD = DD(this.baseSettings),
          cD = ED(aD),
          mD = {};
        for (const kD in this.tierSettings) {
          const TD = Number(kD),
            vD = DD(this.tierSettings[TD]);
          mD[TD] = vD === aD ? cD : ED(vD)
        }
        return {
          base: cD,
          tiers: mD
        }
      }
    }

    function Pc(DD) {
      return (0, TD.lc)(DD) ? null : (0, TD.P)(ac.r, (ED => {
        var aD;
        return null !== (aD = DD[(0, ac.i)(ED)]) && void 0 !== aD ? aD : 1
      }), Float64Array)
    }

    function Nc(DD) {
      return (0, TD.lc)(DD) ? null : (0, TD.P)(ac.r, (ED => {
        const aD = DD[(0, ac.i)(ED)];
        return void 0 === aD ? Mc.Unset : aD ? Mc.On : Mc.Off
      }), Uint8Array)
    }
    const Gc = {
      [QD.p.DEFAULT]: new Ac(Tc.d, {}),
      [QD.p.BOAT]: new Ac(vc, nc),
      [QD.p.GLIDER]: new Ac(jc, Vc),
      [QD.p.BALLOON]: new Ac(ec, bc),
      [QD.p.SLEEPING]: new Ac({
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
      }, wc),
      [QD.p.RIDING_MOB]: new Ac({
        Rn: 1,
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
      [QD.p.CAR]: new Ac(Ic, Cc),
      [QD.p.HOVERCRAFT]: new Ac({
        Rn: .5,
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
    const tc = (0, ac.q)("Water"),
      Kc = (0, ac.q)("Lava"),
      Hc = ((0, ac.q)("Air"), (0, ac.q)("River Water"), (0, ac.q)(mc), {
        physicsState: {
          type: QD.p.CAR,
          tier: QD.j.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      Qc = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function rc(DD, ED, aD) {
      return {
        meshItemName: `INTERNAL_MESH_${DD}`,
        physicsState: {
          type: QD.p.CAR,
          tier: ED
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
            icon: DD
          },
          ...aD
        }
      }
    }
    const qc = (Bc = QD.p.CAR, Jc = QD.j.OFF_ROADER, Gc[Bc].getAllSettingsForTier(Jc));
    var Bc, Jc;
    const Rc = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: QD.p.BOAT,
          tier: QD.g.WOOD
        },
        validBlockIds: [tc, Kc],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: QD.p.BOAT,
          tier: QD.g.OBSIDIAN
        },
        validBlockIds: [tc, Kc],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: QD.p.BOAT,
          tier: QD.g.SPEED
        },
        validBlockIds: [tc],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: QD.p.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...Hc,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: QD.p.CAR,
          tier: QD.j.OFF_ROADER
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
        ...Qc,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: QD.p.CAR,
          tier: QD.j.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...Qc,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: QD.p.CAR,
          tier: QD.j.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...Qc,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: QD.p.CAR,
          tier: QD.j.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...Qc,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: QD.p.CAR,
          tier: QD.j.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: QD.p.CAR,
          tier: QD.j.ARMORED_CAR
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
          type: QD.p.CAR,
          tier: QD.j.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": rc("City Mini", QD.j.CAR),
      "Muscle Car": rc("Muscle Car", QD.j.CAR),
      "Police Car": rc("Police Car", QD.j.CAR),
      "F1 Racer": rc("F1 Racer", QD.j.KART),
      Truck: rc("Truck", QD.j.ARMORED_CAR),
      "Monster Truck": rc("Monster Truck", QD.j.OFF_ROADER),
      "Amphibious Buggy": {
        ...rc("Amphibious Buggy", QD.j.OFF_ROADER, {
          Rn: .5,
          jumpMultiplier: .5 * qc.jumpMultiplier / qc.Rn,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...qc.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: rc("Motorcycle", QD.j.KART)
    };
    Object.values(Rc).map((DD => DD.meshItemName));
    const Xc = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      oc = {
        "Yellow Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.YELLOW
          }
        },
        "White Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.WHITE
          }
        },
        "Red Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.RED
          }
        },
        "Purple Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.PURPLE
          }
        },
        "Pink Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.PINK
          }
        },
        "Orange Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.ORANGE
          }
        },
        "Magenta Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.MAGENTA
          }
        },
        "Lime Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.LIME
          }
        },
        "Light Gray Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.GREEN
          }
        },
        "Gray Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.GRAY
          }
        },
        "Cyan Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.CYAN
          }
        },
        "Brown Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.BROWN
          }
        },
        "Blue Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.BLUE
          }
        },
        "Black Balloon": {
          ...Xc,
          physicsState: {
            type: QD.p.BALLOON,
            tier: QD.e.BLACK
          }
        }
      };
    const Lc = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      xc = {
        "Wood Hang Glider": {
          ...Lc,
          physicsState: {
            type: QD.p.GLIDER,
            tier: QD.m.WOOD
          }
        },
        "Iron Hang Glider": {
          ...Lc,
          physicsState: {
            type: QD.p.GLIDER,
            tier: QD.m.IRON
          }
        },
        "Gold Hang Glider": {
          ...Lc,
          physicsState: {
            type: QD.p.GLIDER,
            tier: QD.m.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...Lc,
          physicsState: {
            type: QD.p.GLIDER,
            tier: QD.m.DIAMOND
          }
        }
      };
    const ic = new Set(Object.values(oc).map((DD => DD.physicsState.type))),
      zc = new Set(Object.values(xc).map((DD => DD.physicsState.type)));

    function fc(DD) {
      return DD === QD.p.DEFAULT || function(DD) {
        return ic.has(DD) || zc.has(DD)
      }(DD)
    }
    var lc = aD(25),
      hc = aD(46161),
      Yc = aD(43145),
      Uc = aD(39991),
      pc = aD(46164);
    const gc = {
        now: () => performance.now(),
        after: (DD, ED) => {
          const aD = setTimeout(ED, DD);
          return () => {
            clearTimeout(aD)
          }
        }
      },
      Zc = pc.f / pc.j * 1e3 + 200;
    class Oc {
      constructor(DD, ED, aD) {
        this.send = DD, this.isSuspended = ED, this.clock = aD, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(DD, ED) {
        const aD = (0, pc.n)(DD, ED);
        null !== aD && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(DD)}: 100 are already waiting to be sent`) : (this.held.push({
          message: aD,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(aD))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < pc.f || this.clock.now() - this.sentAt[0] >= Zc
      }
      sendNow(DD) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > pc.f && this.sentAt.shift(), this.send(DD)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= pc.g) return;
        const DD = this.held.map((DD => {
          let {
            message: ED
          } = DD;
          return ED.bn
        }));
        this.held.length = 0, console.warn(`Dropping ${DD.length} game messages, the oldest held over ${pc.g} ms: ${JSON.stringify(DD)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const DD = this.isSuspended() ? 250 : this.sentAt[0] + Zc - this.clock.now();
        this.cancelFlush = this.clock.after(DD, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const DD = this.held[0];
            this.held.shift(), this.sendNow(DD.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var dc = aD(5059),
      Dm = aD.n(dc);
    const Em = [1, 1, 1];

    function am(DD) {
      if (!DD) return [...Em];
      try {
        const [ED, aD, cD] = Dm()(DD).rgb().array();
        return [ED / 255, aD / 255, cD / 255]
      } catch (ED) {
        return console.warn(`Invalid groundArrowPath colour "${DD}":`, ED), [...Em]
      }
    }
    var cm = aD(8652),
      mm = aD(905);
    const km = {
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
      Tm = new Map,
      nm = new WeakMap;

    function sm(DD, ED) {
      let {
        howl: aD,
        id: cD,
        restore: mD,
        input: kD,
        masterGain: TD
      } = ED;
      aD.off("stop", mD, cD), aD.off("end", mD, cD), nm.delete(DD), DD.disconnect(kD), DD.connect(TD)
    }

    function Im(DD, ED, aD) {
      const cD = Tm.get(aD);
      if ((null === cD || void 0 === cD ? void 0 : cD.context) === DD) return cD;
      const {
        hz: mD,
        dry: kD,
        wet: TD
      } = km[aD], vD = DD.createBiquadFilter();
      vD.type = "lowpass", vD.frequency.value = mD;
      const nD = DD.createGain();
      if (nD.gain.value = kD, vD.connect(nD).connect(ED), TD > 0) {
        const aD = DD.createConvolver();
        aD.buffer = function(DD) {
          const ED = Math.round(2.2 * DD.sampleRate),
            aD = DD.createBuffer(2, ED, DD.sampleRate);
          for (let cD = 0; cD < 2; cD++) {
            const DD = aD.getChannelData(cD);
            for (let aD = 0; aD < ED; aD++) DD[aD] = (2 * Math.random() - 1) * (1 - aD / ED) ** 3
          }
          return aD
        }(DD);
        const cD = DD.createGain();
        cD.gain.value = TD, vD.connect(aD).connect(cD).connect(ED)
      }
      return Tm.set(aD, vD), vD
    }
    var um = aD(39794);
    const ym = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Sm = [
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
      Cm = Sm.map((DD => {
        let [ED] = DD;
        return ED
      })),
      Fm = Uint8Array.from(Sm, (DD => {
        let [, ED] = DD;
        return ED
      })),
      jm = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Vm = 8,
      em = [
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
    var bm = aD(14245),
      Wm = aD(39785),
      wm = aD(2381),
      Mm = aD(43155);
    const Am = "waterEnter",
      Pm = "waterDive",
      Nm = "waterSwim",
      Gm = "waterUnder",
      tm = "waterMove",
      Km = "waterBubble",
      Hm = [Gm, tm],
      Qm = [Am, Pm, Nm, Km, ...Hm];

    function rm(DD, ED) {
      const aD = DD.getDurationMs();
      return aD > 0 ? DD.loudness * Math.max(0, 1 - (ED - DD.startMs) / aD) : 0
    }
    class qm {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = DD, this.maxPerGroup = ED, this.voices = []
      }
      admit(DD) {
        if (this.voices = this.voices.filter((DD => DD.isAlive())), null !== DD.group) {
          const ED = this.voices.filter((ED => ED.group === DD.group));
          if (ED.length >= this.maxPerGroup && !this.dropLeastWorth(ED, DD)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, DD)) && (this.voices.push(DD), !0)
      }
      dropLeastWorth(DD, ED) {
        let aD = null,
          cD = 1 / 0;
        for (const mD of DD) {
          if (!mD.canStop()) continue;
          const DD = rm(mD, ED.startMs);
          DD < cD && (aD = mD, cD = DD)
        }
        return !(!aD || ED.loudness < cD) && (this.voices.splice(this.voices.indexOf(aD), 1), aD.stop(), !0)
      }
    }
    class Bm {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mm.f;
        this.sound = DD, this.onError = ED, this.idle = aD, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = DD => {
          this.cancelIdle = null;
          try {
            if (DD.timeRemaining() >= 1) {
              let DD = this.queue.shift();
              for (; void 0 !== DD && !this.load(DD);) DD = this.queue.shift()
            }
          } catch (ED) {
            this.onError(ED)
          } finally {
            this.schedule()
          }
        }
      }
      preload(DD) {
        const ED = [...DD].sort(((DD, ED) => DD - ED));
        for (const aD of ED) this.asked.has(aD) || (this.asked.add(aD), this.queue.push(aD));
        this.schedule()
      }
      cancel() {
        var DD;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (DD = this.cancelIdle) || void 0 === DD || DD.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(DD) {
        const ED = this.sound(DD, !1),
          aD = this.sound(DD, !0),
          [cD, mD] = "unloaded" === ED.state() && "unloaded" !== aD.state() ? [aD, ED] : [ED, aD],
          kD = this.gen,
          TD = () => {
            try {
              kD === this.gen && "unloaded" === mD.state() && mD.load()
            } catch (DD) {
              this.onError(DD)
            }
          },
          vD = cD.state();
        return "unloaded" === vD ? (cD.once("load", TD), cD.load(), !0) : "unloaded" === mD.state() && ("loading" === vD ? (cD.once("load", TD), !1) : (mD.load(), !0))
      }
    }
    var Jm = aD(44985);

    function Rm(DD) {
      var ED;
      const aD = function(DD) {
        let ED = 0,
          aD = Cm.length;
        for (; ED < aD;) {
          const cD = ED + aD >>> 1;
          Cm[cD] < DD ? ED = cD + 1 : aD = cD
        }
        return ED
      }(DD);
      if ("" === DD || null === (ED = Cm[aD]) || void 0 === ED || !ED.startsWith(DD)) return null;
      if (Cm[aD] === DD) return [aD, 1];
      let cD = aD + 1;
      for (; cD < Cm.length && Cm[cD].startsWith(DD);) cD++;
      return [aD, cD - aD]
    }

    function Xm(DD) {
      let [ED, aD] = DD, cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === aD ? ED : ED + Math.floor(cD() * aD)
    }

    function om(DD) {
      for (const ED of em)
        if (ED[0] <= DD && DD < ED[0] + ED[1]) return ED;
      return null
    }

    function Lm(DD) {
      const ED = [];
      for (const aD of DD) {
        const DD = Rm(aD);
        if (null !== DD)
          for (let aD = DD[0]; aD < DD[0] + DD[1]; aD++) ED.push(aD)
      }
      return ED
    }

    function xm(DD) {
      const ED = [];
      for (let aD = 0; aD < Fm.length; aD++) Fm[aD] === DD && ED.push(aD);
      return ED
    }
    const im = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      zm = Xa.f.hC * Xa.f.playerEyeToHeightRatio,
      fm = [0, 0, -1, 0, 1, 0],
      lm = ym.indexOf("note");

    function hm(DD) {
      return DD >= 0 ? Math.min(1, DD) : 0
    }
    class Ym {
      constructor(DD, ED, aD, cD, mD) {
        this.group = DD, this.loudness = ED, this.startMs = aD, this.howl = cD, this.host = mD, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const DD = this.host.alive(this.id);
        return DD ? 1e3 * this.howl.duration(this.id) / DD.rate : 0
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
    class Um {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          cD = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = DD, this.listener = ED, this.now = aD, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new qm, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: DD => this.aliveVoice(DD),
          started: DD => this.started.has(DD),
          drop: DD => {
            var ED;
            null === (ED = this.live.get(DD)) || void 0 === ED || ED.howl.stop(DD), this.forget(DD)
          }
        }, this.handlers = {
          playSound: (DD, ED, aD, cD, mD, kD, TD, vD, nD) => {
            if (cD >= Cm.length) return;
            const sD = 0 !== (mD & eD.Xd.Loop);
            (0, wm.n)("audio") && Cm[cD].startsWith("water") && (0, wm.k)("audio", `water: play ${Cm[cD]} volume ${TD.toFixed(2)}${sD?" loop":""}${mD&eD.Xd.TwoD?"":" spatial (not the local player's)"}`), mD & eD.Xd.TwoD ? this.start(cD, !1, TD, kD, vD, sD, om(cD)) : this.startSpatial(cD, TD, kD, vD, sD, DD, ED, aD, nD, this.earDistSq(DD, ED, aD), om(cD))
          },
          soundPos: (DD, ED, aD, cD) => {
            const mD = this.core.get(cD);
            var kD;
            void 0 !== mD && (null === (kD = this.live.get(mD)) || void 0 === kD || kD.howl.pos(aD, ED, DD, mD))
          },
          soundSet: (DD, ED, aD, cD) => {
            const mD = this.core.get(DD),
              kD = void 0 === mD ? void 0 : this.live.get(mD);
            void 0 !== mD && kD && (this.setRel(mD, ED), kD.rate = aD, kD.howl.rate(aD, mD), kD.spatial && kD.howl.pannerAttr({
              refDistance: cD
            }, mD))
          },
          soundFade: (DD, ED, aD, cD) => {
            const mD = this.core.get(DD);
            void 0 !== mD && this.fade(mD, ED, aD, 0 !== (cD & eD.Td.StopAfter))
          },
          soundStop: DD => {
            const ED = this.core.get(DD);
            void 0 !== ED && (this.stopSound(ED), this.forget(ED))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Bm(((DD, ED) => this.howl(DD, ED)), (DD => {
          this.errors++, console.error("Audio preload failed", DD)
        }), cD)
      }
      preload(DD) {
        this.loader.preload(DD)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let DD = 0; DD < Cm.length; DD++) {
          if (Wm.e.has(ym[Fm[DD]])) continue;
          const ED = [];
          for (const aD of [!1, !0]) {
            const cD = pm(DD, aD),
              mD = this.howls.get(cD);
            void 0 !== mD && "loading" !== mD.state() && ED.push({
              key: cD,
              howl: mD
            })
          }
          if (ED.some((DD => {
              let {
                howl: ED
              } = DD;
              return "loaded" === ED.state()
            })))
            for (const {
                key: DD,
                howl: aD
              }
              of ED) this.howls.delete(DD), "loaded" === aD.state() ? (0, bm.i)(aD) : aD.unload()
        }
      }
      onAudioEvent(DD, ED, aD, cD) {
        if (DD < eD.o.PlaySound || DD > eD.o.SoundReset) return !1;
        try {
          return (0, eD.fe)(DD, ED, aD, cD, this.handlers)
        } catch (mD) {
          return this.errors++, console.error("Audio event failed", mD), !0
        }
      }
      applyListener(DD) {
        const ED = 0 !== eD.t.underwater(DD, 0);
        ED !== this.underwater && (this.underwater = ED, this.listener.muffle(ED));
        const aD = 0 !== eD.t.waterNear(DD, 0);
        if (aD !== this.waterNear && (this.waterNear = aD, aD)) try {
          for (const DD of Lm(Hm)) {
            const ED = this.howl(DD, !1);
            "unloaded" === ED.state() && ED.load()
          }
        } catch (kD) {
          this.errors++, console.error("Audio preload failed", kD)
        }
        const cD = this.nextPose;
        for (let TD = 0; TD < 3; TD++) cD[2 - TD] = eD.t.listener(DD, 0, TD), cD[5 - TD] = eD.t.forward(DD, 0, TD), cD[8 - TD] = eD.t.up(DD, 0, TD);
        0 === cD[3] && 0 === cD[4] && 0 === cD[5] && cD.set(this.posed ? this.pose.subarray(3) : fm, 3);
        for (let TD = 0; TD < 9; TD++)
          if (!Number.isFinite(cD[TD])) return;
        const mD = this.pose;
        if (this.posed) {
          let DD = !0;
          for (let ED = 0; ED < 9 && DD; ED++) DD = cD[ED] === mD[ED];
          if (DD) return
        }
        this.listener.apply(cD) && (mD.set(cD), this.posed = !0)
      }
      playGame(DD, ED, aD, cD, mD, kD, TD) {
        const vD = Rm(DD);
        if (null === vD) return Jm.e;
        const nD = Xm(vD),
          sD = vD[1] > 1 ? vD : null;
        if (!aD) {
          const {
            howl: DD,
            id: aD
          } = this.start(nD, !1, ED, 0, 1, TD, sD);
          return this.gameSound(DD, aD, !1)
        }
        const ID = aD[0],
          uD = aD[1] + zm,
          yD = aD[2];
        if (!Number.isFinite(ID) || !Number.isFinite(uD) || !Number.isFinite(yD)) return Jm.e;
        let SD;
        if (cD) {
          const DD = ID - cD[0],
            ED = uD - cD[1],
            aD = yD - cD[2];
          if (SD = DD * DD + ED * ED + aD * aD, SD > mD * mD) return Jm.e
        } else SD = this.earDistSq(ID, uD, yD);
        const CD = this.startSpatial(nD, ED, 0, 1, TD, ID, uD, yD, kD, SD, sD);
        return CD ? this.gameSound(CD.howl, CD.id, !0) : Jm.e
      }
      setMaster(DD, ED) {
        this.level = hm(DD);
        const aD = ED ? this.level : 0;
        if (aD !== this.master) {
          this.master = aD;
          for (const [DD, ED] of this.live) gm(ED), ED.gain = ED.rel * this.master, (0, bm.e)(ED.howl, ED.gain, DD)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const DD of [...this.core.values()]) this.stopSound(DD);
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const DD of [...this.live.keys()]) this.stopSound(DD), this.forget(DD);
        this.core.clear()
      }
      gameSound(DD, ED, aD) {
        const cD = {
          stop: () => (this.stopSound(ED), cD),
          fade: (DD, aD, mD) => {
            var kD, TD;
            const vD = this.level > 0 ? aD / this.level : aD > 0 && null !== (kD = null === (TD = this.live.get(ED)) || void 0 === TD ? void 0 : TD.rel) && void 0 !== kD ? kD : 0;
            return this.fade(ED, vD, mD, !1), cD
          },
          rate: aD => {
            const mD = this.live.get(ED);
            return mD && (mD.rate = function(DD) {
              return DD > 0 && DD < 1 / 0 ? DD : 1
            }(aD), DD.rate(mD.rate, ED)), cD
          },
          getVolume: () => {
            var DD, aD;
            return (null !== (DD = null === (aD = this.live.get(ED)) || void 0 === aD ? void 0 : aD.rel) && void 0 !== DD ? DD : 0) * this.level
          },
          getRelativeVolume: () => {
            var DD, aD;
            return null !== (DD = null === (aD = this.live.get(ED)) || void 0 === aD ? void 0 : aD.rel) && void 0 !== DD ? DD : 0
          },
          setRelativeVolume: DD => (this.setRel(ED, DD), cD),
          fadeRelativeVolume: (DD, aD) => (this.fade(ED, DD, aD, !1), cD),
          setPannerAttr: mD => {
            if (aD && this.live.has(ED)) {
              const aD = {
                ...im,
                refDistance: 3
              };
              for (const [DD, ED] of Object.entries(mD)) "number" !== typeof ED && "string" !== typeof ED || (aD[DD] = ED);
              DD.pannerAttr({
                coneOuterAngle: aD.coneOuterAngle
              }, ED), DD.pannerAttr(aD, ED)
            }
            return cD
          },
          setPosition: mD => (aD && this.live.has(ED) && Number.isFinite(mD[0] + mD[1] + mD[2]) && DD.pos(mD[2], mD[1], mD[0], ED), cD),
          setMuffle: aD => (this.live.has(ED) && this.listener.muffleSound(DD, ED, aD), cD)
        };
        return cD
      }
      startSpatial(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID) {
        const uD = this.howl(DD, !0);
        let yD = null;
        if (!mD) {
          if (this.failed.has(uD)) return null;
          const aD = Fm[DD] === lm ? null : (SD = Cm[DD]).replace(/[_\-\s]*\d+$/, "") || SD,
            cD = function(DD, ED, aD) {
              return aD <= 0 ? 0 : DD * aD / Math.max(ED, aD)
            }(hm(ED), Math.sqrt(sD), nD);
          if (yD = new Ym(aD, cD, this.now(), uD, this.voiceHost), !this.voices.admit(yD)) return null
        }
        var SD;
        this.loadOnFirstPlay(uD, ID, !0);
        const CD = function(DD, ED, aD, cD, mD) {
          if ("loaded" !== DD.state() || 0 !== DD._queue.length || !Number.isFinite(ED + aD + cD)) return mD();
          DD._pos = [cD, aD, ED];
          try {
            return mD()
          } finally {
            DD._pos = null
          }
        }(uD, kD, TD, vD, (() => this.start(DD, !0, ED, aD, cD, mD, ID)));
        return yD && (yD.id = CD.id, yD.direct = "loaded" === uD.state() && !uD._playLock), uD.pannerAttr({
          coneOuterAngle: 360
        }, CD.id), uD.pannerAttr({
          ...im,
          refDistance: nD
        }, CD.id), uD.pos(vD, TD, kD, CD.id), !mD && this.posed && (0, Mm.d)() && (0, Mm.c)(ym[Fm[DD]], Cm[DD], kD - this.pose[2], vD - this.pose[0]), CD
      }
      aliveVoice(DD) {
        const ED = this.live.get(DD);
        if (!ED) return;
        const aD = ED.howl._soundById(DD);
        if (aD && !aD._ended) return ED;
        this.forget(DD)
      }
      earDistSq(DD, ED, aD) {
        if (!this.posed) return 0;
        const cD = DD - this.pose[2],
          mD = ED - this.pose[1],
          kD = aD - this.pose[0];
        return cD * cD + mD * mD + kD * kD
      }
      start(DD, ED, aD, cD, mD, kD, TD) {
        const vD = hm(aD),
          nD = this.howl(DD, ED);
        this.loadOnFirstPlay(nD, TD, ED);
        const sD = vD * this.master,
          ID = (0, bm.c)(nD, sD);
        return this.live.set(ID, {
          howl: nD,
          rel: vD,
          gain: sD,
          fadeFrom: sD,
          fadeAt: 0,
          fadeMs: 0,
          waitingFadeMs: 0,
          rate: mD,
          handle: cD,
          spatial: ED,
          stopTimer: void 0
        }), 0 !== cD && this.core.set(cD, ID), 1 !== mD && nD.rate(mD, ID), kD && nD.loop(!0, ID), {
          howl: nD,
          id: ID
        }
      }
      loadOnFirstPlay(DD, ED, aD) {
        "unloaded" === DD.state() && (DD.load(), null !== ED && this.loadPick(ED, aD))
      }
      loadPick(DD, ED) {
        let [aD, cD] = DD;
        for (let kD = aD; kD < aD + cD; kD++) {
          var mD;
          const DD = this.howl(kD, ED);
          "unloaded" === DD.state() && "loading" !== (null === (mD = this.howls.get(pm(kD, !ED))) || void 0 === mD ? void 0 : mD.state()) && DD.load()
        }
      }
      howl(DD, ED) {
        const aD = pm(DD, ED);
        let cD = this.howls.get(aD);
        if (!cD) {
          const mD = this.createHowl(Cm[DD], ED);
          mD.on("end", (DD => {
            mD.loop(DD) || this.forget(DD)
          })), mD.on("stop", (DD => {
            this.forget(DD)
          })), mD.on("play", (DD => {
            const ED = this.live.get(DD);
            ED && (this.started.add(DD), ED.waitingFadeMs > 0 && this.runFade(ED, DD, ED.fadeFrom, ED.waitingFadeMs))
          })), mD.on("loaderror", (DD => {
            if ("loaded" !== mD.state()) {
              this.failed.add(mD);
              for (const [DD, ED] of this.live) ED.howl === mD && this.forget(DD)
            } else "number" === typeof DD && this.forget(DD)
          })), this.howls.set(aD, mD), cD = mD
        }
        return cD
      }
      setRel(DD, ED) {
        const aD = this.live.get(DD);
        aD && (Zm(aD), gm(aD), aD.rel = hm(ED), aD.gain = aD.rel * this.master, (0, bm.e)(aD.howl, aD.gain, DD))
      }
      fade(DD, ED, aD, cD) {
        const mD = this.live.get(DD);
        if (!mD) return;
        Zm(mD);
        const {
          howl: kD
        } = mD, TD = mD.waitingFadeMs > 0 ? mD.fadeFrom : this.gainNow(mD);
        mD.rel = hm(ED), mD.gain = mD.rel * this.master;
        const vD = aD > 0 ? Math.min(aD, 65535) : 0,
          nD = "loaded" !== kD.state() || kD._playLock,
          sD = !this.started.has(DD) && (nD || kD._queue.length > 0),
          ID = 0 === vD || TD === mD.gain || nD && !sD && kD._queue.some((DD => "fade" === DD.event));
        gm(mD), ID ? (0, bm.e)(kD, mD.gain, DD) : sD ? (mD.fadeFrom = TD, mD.waitingFadeMs = vD) : this.runFade(mD, DD, TD, vD), cD && (ID ? this.stopSound(DD) : mD.stopTimer = setTimeout((() => {
          mD.stopTimer = void 0, this.stopSound(DD)
        }), vD))
      }
      stopSound(DD) {
        const ED = this.live.get(DD);
        ED && (ED.waitingFadeMs > 0 && (ED.waitingFadeMs = 0, (0, bm.e)(ED.howl, 0, DD)), ED.howl.stop(DD))
      }
      runFade(DD, ED, aD, cD) {
        DD.waitingFadeMs = 0, DD.fadeFrom = aD, DD.fadeAt = this.now(), DD.fadeMs = cD, DD.howl.fade(aD, DD.gain, cD, ED)
      }
      gainNow(DD) {
        if (DD.fadeMs > 0) {
          const ED = (this.now() - DD.fadeAt) / DD.fadeMs;
          if (ED < 1) return DD.fadeFrom + (DD.gain - DD.fadeFrom) * Math.max(0, ED);
          DD.fadeMs = 0
        }
        return DD.gain
      }
      forget(DD) {
        this.started.delete(DD);
        const ED = this.live.get(DD);
        ED && (Zm(ED), this.live.delete(DD), 0 !== ED.handle && this.core.get(ED.handle) === DD && this.core.delete(ED.handle))
      }
    }

    function pm(DD, ED) {
      return 2 * DD + (ED ? 1 : 0)
    }

    function gm(DD) {
      DD.fadeMs = 0, DD.waitingFadeMs = 0
    }

    function Zm(DD) {
      void 0 !== DD.stopTimer && (clearTimeout(DD.stopTimer), DD.stopTimer = void 0)
    }
    var Om = aD(44772);

    function dm(DD, ED) {
      return ED.set(DD), ED
    }
    class Dk {
      constructor(DD, ED, aD, cD) {
        this.key = DD, this.model = ED, this.host = cD, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Qq = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.ZC = !1, this.capacity = Math.max(1, Math.ceil(aD)), this.records = new Float32Array(this.capacity * Dc.d), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * eD.hc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(cD.cmd())
      }
      setOrigin(DD, ED, aD) {
        this.origin[0] = DD, this.origin[1] = ED, this.origin[2] = aD
      }
      markDirty(DD) {
        !this.ZC && DD >= 0 && DD < this.capacity && DD < eD.hc.Max && this.nH(DD, DD + 1)
      }
      commit(DD) {
        if (this.ZC) return;
        (DD = Math.min(Math.max(Math.floor(DD), 0), this.capacity, eD.hc.Max)) > this.count && this.nH(this.count, DD), this.count = DD;
        const {
          origin: ED,
          sentOrigin: aD,
          dirtyList: cD
        } = this, mD = this.Qq !== DD, kD = aD[0] !== ED[0] || aD[1] !== ED[1] || aD[2] !== ED[2];
        if (0 === cD.length && !mD && !kD) return;
        const TD = this.host.cmd();
        if (!TD || !this.make(TD)) return;
        const vD = cD.length,
          {
            records: nD,
            tailView: sD
          } = this;
        for (let ID = 0; ID < vD; ID++) {
          const DD = cD[ID],
            ED = DD * Dc.d,
            aD = ID * eD.hc.Bytes,
            mD = 0 !== nD[ED + Dc.e] ? eD.hc.Hidden : 0;
          sD.setUint32(aD, (DD | mD) >>> 0, !0), sD.setFloat32(aD + 4, nD[ED], !0), sD.setFloat32(aD + 8, nD[ED + 1], !0), sD.setFloat32(aD + 12, nD[ED + 2], !0)
        }
        if ((0, eD.Oe)(TD, 0, this.key, DD, ED, vD, this.tailOf(vD))) {
          for (let DD = 0; DD < vD; DD++) this.isDirty[cD[DD]] = 0;
          cD.length = 0, this.Qq = DD, aD[0] = ED[0], aD[1] = ED[1], aD[2] = ED[2]
        }
      }
      grow(DD) {
        (DD = Math.ceil(DD)) <= this.capacity || this.ZC || (this.records = dm(this.records, new Float32Array(DD * Dc.d)), this.isDirty = dm(this.isDirty, new Uint8Array(DD)), this.tail = new Uint8Array(DD * eD.hc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = DD)
      }
      dispose() {
        this.ZC || (this.ZC = !0, this.host.ZC(this, this.made ? this.key : null))
      }
      make(DD) {
        if (!this.made && DD) {
          const {
            item: ED,
            scale: aD,
            yaw: cD
          } = this.model;
          this.made = (0, eD.Ue)(DD, 0, this.key, ED, aD, cD)
        }
        return this.made
      }
      tailOf(DD) {
        const ED = DD * eD.hc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === ED || (this.tailCut = this.tail.subarray(0, ED)), this.tailCut
      }
      nH(DD, ED) {
        const {
          dirtyList: aD,
          isDirty: cD
        } = this;
        for (let mD = DD; mD < ED; mD++) 0 === cD[mD] && (cD[mD] = 1, aD.push(mD))
      }
    }
    var Ek = aD(46168);
    const ak = new TextEncoder,
      ck = new Uint8Array(0),
      mk = [0, 0, 0];
    class kk {
      constructor(DD, ED) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: DD,
          serverId: ED,
          owes: DD => {
            this.owing.add(DD)
          },
          settled: (DD, ED) => {
            this.owing.delete(DD), ED && this.live.delete(DD)
          }
        }
      }
      create(DD, ED) {
        return function(DD) {
          return CD.j.includes(DD)
        }(DD) ? this.add({
          lifeform: yD.k.indexOf(DD)
        }, ED) : null
      }
      createCosmetic(DD, ED) {
        const aD = Ek.COSMETIC_MODEL_KEYS.get(DD);
        return void 0 === aD ? null : this.add({
          attachment: aD
        }, ED)
      }
      add(DD, ED) {
        const aD = new Tk(++this.keys, DD, ED, this.host);
        return this.live.add(aD), aD
      }
      disposeAll() {
        for (const DD of [...this.live]) DD.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const DD = this.host.cmd();
        for (const ED of this.owing)
          if (!ED.sync(DD)) return
      }
    }
    class Tk {
      constructor(DD, ED, aD, cD) {
        this.key = DD, this.source = ED, this.scale = aD, this.host = cD, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = ck, this.perch = null, this.opacity = 1, this.owed = 1, this.ZC = !1, this.sync()
      }
      setPose(DD, ED) {
        this.ZC || (this.feet[0] = DD[0], this.feet[1] = DD[1], this.feet[2] = DD[2], this.yaw = ED, this.owed |= 2, this.sync())
      }
      setVisible(DD) {
        this.ZC || DD === this.visible || (this.visible = DD, this.owed |= 4, this.sync())
      }
      setClip(DD) {
        this.ZC || DD === this.clip || (this.clip = DD, this.clipBytes = null === DD ? ck : ak.encode(DD), this.owed |= 16, this.sync())
      }
      setPerch(DD) {
        this.ZC || (this.perch = DD, this.owed |= 32, this.sync())
      }
      setOpacity(DD) {
        !this.ZC && DD !== this.opacity && Number.isFinite(DD) && (this.opacity = DD, this.owed |= 64, this.sync())
      }
      dispose() {
        this.ZC || (this.ZC = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(DD) ? (this.host.settled(this, this.ZC), !0) : (this.host.owes(this), !1)
      }
      write(DD) {
        if (!DD) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, eD.bf)(DD, 0, this.key, this.source.lifeform, this.scale) : (0, eD.qe)(DD, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: ED,
          perch: aD
        } = this, cD = (2 & ED ? eD.Hc.Pose : 0) | (4 & ED ? eD.Hc.Visible : 0) | (16 & ED ? eD.Hc.Clip : 0) | (32 & ED ? eD.Hc.Perch : 0) | (64 & ED ? eD.Hc.Opacity : 0);
        if (0 !== cD) {
          var mD, kD;
          if (!(0, eD._e)(DD, 0, this.key, cD, this.visible ? 1 : 0, aD ? 1 : 0, this.feet, this.yaw, aD ? this.host.serverId(aD.ND) : 0, null !== (mD = null === aD || void 0 === aD ? void 0 : aD.offset) && void 0 !== mD ? mD : mk, null !== (kD = null === aD || void 0 === aD ? void 0 : aD.yaw) && void 0 !== kD ? kD : 0, this.opacity, 16 & ED ? this.clipBytes : ck)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, eD.Ye)(DD, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var vk = aD(45159);

    function nk(DD, ED, aD, cD) {
      return (0, vk.b)(), (0, eD.Pf)(DD, ED, aD, cD)
    }
    var sk = aD(44758),
      Ik = aD(45166);
    const uk = [0, 0, 0],
      yk = [0, 0, 0],
      Sk = [0, 0, 0],
      Ck = [0, 0, 0],
      Fk = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      jk = [0, 0, 0],
      Vk = [0, 0],
      ek = [1, 1, 1],
      bk = 1 / 3;
    const Wk = Ec.g;

    function wk(DD) {
      const ED = Ec.e[DD],
        aD = ED && Ec.g[ED.mainMultiblock];
      return aD && {
        main: aD,
        x: ED.compX,
        y: ED.compY,
        z: ED.compZ
      }
    }

    function Mk(DD) {
      if (null === DD || void 0 === DD) return eD.Oc;
      const ED = +DD;
      return Number.isInteger(ED) && ED >= -2147483648 && ED <= 2147483647 && String(ED) === String(DD) ? ED : eD.Oc
    }

    function Ak(DD, ED, aD) {
      return (0, eD.Wf)(DD, 0, ED, null !== aD && void 0 !== aD ? aD : Number.NaN)
    }
    class Pk {
      constructor(DD) {
        this.deps = DD, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new kk((() => this.deps.cmd()), Mk), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * Dc.i), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Oc((DD => {
          const ED = this.deps.sendCmd();
          null !== ED && nk(ED, 0, sk.b.GameCodeMessage, (0, Na.d)((0, sk.y)(DD)))
        }), (() => this.deps.connectionSuspended()), gc), this.poolHost = {
          cmd: () => this.deps.cmd(),
          ZC: (DD, ED) => {
            this.livePools.delete(DD), null !== ED && (this.owedFrees.push(ED), this.flushOwed())
          }
        }, this.api = DD.api, this.live = DD.live, this.chunks = DD.chunks, this.items = DD.items, this.tables = DD.tables
      }
      isLocal(DD) {
        return null !== DD && void 0 !== DD && +DD === this.api.localId
      }
      assertLocal(DD, ED) {
        if (!this.isLocal(DD)) throw new Error(`Attempted to ${ED} for a player that is not the local player`)
      }
      xW(DD) {
        const ED = this.api.xW(DD);
        if (!ED) throw new Error(`Entity ${DD} has no replicated position`);
        return ED
      }
      checkValid(DD) {
        return !!this.deps.isSessionLive() && (null === DD || void 0 === DD || this.api.checkValid(DD))
      }
      isAlive(DD) {
        return !1 !== this.api.isAlive(DD)
      }
      getItemStat(DD, ED, aD) {
        return this.isLocal(DD) || null !== DD && "Player" === this.api.getEntityType(DD) ? this.tables.getItemStat(ED, aD) : this.tables.getDefaultItemStat(ED, aD)
      }
      getClientOption(DD, ED) {
        return this.assertLocal(DD, "get a client option"), this.tables.getClientOption(ED)
      }
      openShop(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aD = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(DD, "open shop"), nD.l.Ou("showShopFromServer", {
          toggle: ED,
          hc: aD
        }, !0)
      }
      sendMessage(DD, ED, aD) {
        this.assertLocal(DD, "send a message");
        const cD = "string" === typeof ED ? [{
          str: ED,
          style: aD
        }] : ED;
        nD.l.Ou("chat", {
          content: cD
        }, !0)
      }
      getEntityType(DD) {
        return this.api.getEntityType(DD)
      }
      getEntityName(DD) {
        const ED = Mk(DD);
        return ED === eD.Oc ? void 0 : (0, Om.i)(this.api, ED)
      }
      hasEffect(DD, ED) {
        const aD = Mk(DD);
        return aD !== eD.Oc && (0, Om.f)(this.api, aD, ED)
      }
      getMetaInfo(DD) {
        return this.tables.getMetaInfo(DD)
      }
      getPlayerDbId(DD) {
        return this.assertLocal(DD, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(DD, ED, aD) {
        if (!this.chunks.dataCleared(DD, ED, aD)) return (0, Om.d)(this.api, DD, ED, aD)
      }
      Uy(DD, ED, aD, cD) {
        this.setBlockId(DD, ED, aD, this.tables.getItemId(cD))
      }
      setOtherEntitySetting(DD, ED, aD, cD) {
        if (!this.isLocal(DD)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(eD.ed, aD)) throw new Error(`Unknown other-entity setting ${aD}`);
        const mD = eD.ed[aD],
          kD = Mk(ED);
        if (kD === eD.Oc || !this.deps.beforeWrite()) return;
        const TD = (0, Na.d)(cD);
        if (TD.length > 16384) throw new Error(`The other-entity setting ${aD}'s value is over 16384 bytes`);
        const vD = this.api.memoryView(Uint8Array, this.api.scratch(), TD.length, "set_other_entity_setting's value");
        vD && (vD.set(TD), this.api.queries.setOtherEntitySetting(kD, mD, TD.length))
      }
      getPositionView(DD) {
        return this.live.position(+DD)
      }
      readDrawnPosition(DD, ED) {
        return this.api.readDrawnPosition(Mk(DD), ED)
      }
      getDrawnHeading(DD) {
        const ED = this.drawnEntity(DD);
        if (!ED) return null;
        if (1 === eD.lb.headingIsDrawn(ED, 0)) return eD.lb.heading(ED, 0);
        const aD = this.api.apiView;
        return this.isLocal(DD) && 0 === (eD.r.playerFlags(aD, 0) & eD.Bd.FreeCam) ? eD.r.heading(aD, 0) : null
      }
      getDrawnEyeHeight(DD) {
        const ED = this.drawnEntity(DD),
          aD = ED ? eD.lb.eyeHeight(ED, 0) : 0;
        return aD > 0 ? aD : null
      }
      getServerOpacity(DD) {
        const ED = this.drawnEntity(DD);
        return ED ? eD.lb.opacity(ED, 0) : 1
      }
      isArmourPartWorn(DD, ED) {
        const aD = this.drawnEntity(DD);
        return null !== aD && 0 !== (eD.lb.armourWorn(aD, 0) & 1 << yD.e.indexOf(ED))
      }
      drawnEntity(DD) {
        const ED = Mk(DD);
        return ED === eD.Oc || this.api.queries.directorEntity(ED) < eD.lb.BYTES ? null : this.api.scratchData(eD.lb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(DD) {
        const ED = Mk(DD);
        return ED !== eD.Oc && 1 === this.api.queries.entityDrawn(ED)
      }
      getPlayerIds() {
        return Ik.f.ids()
      }
      getPlayerCosmetics(DD) {
        var ED;
        return null !== (ED = (0, Ik.i)(DD)) && void 0 !== ED ? ED : null
      }
      getLocalPlayerMovement() {
        const DD = eD.r.playerFlags(this.api.apiView, 0);
        return 0 === (DD & eD.Bd.Replay) && this.api.readDrawnPosition(this.api.localId, Sk) ? {
          onGround: 0 !== (DD & eD.Bd.OnGround),
          jumpHeld: 0 !== (DD & eD.Bd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !fc(DD = this.deps.localPhysicsType()) && DD !== QD.p.SLEEPING;
        var DD
      }
      gJ(DD) {
        return this.isLocal(DD) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var DD, ED;
        return "Gun" === (null === (DD = this.aliveHeld()) || void 0 === DD || null === (ED = DD.typeObj) || void 0 === ED ? void 0 : ED.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var DD, ED;
        const aD = (0, Yc.c)(lc.d.get("crosshairGameView"), lc.d.get("crosshairShownOverride"));
        if (null !== aD) return aD;
        const cD = null === (DD = this.aliveHeld()) || void 0 === DD ? void 0 : DD.typeObj,
          mD = "Gun" === (null === cD || void 0 === cD ? void 0 : cD.type),
          kD = mD || !0 === (null === cD || void 0 === cD ? void 0 : cD.showsAimingUi),
          TD = 0 === (eD.r.playerFlags(this.api.apiView, 0) & eD.Bd.ZoomFirstPerson),
          vD = null !== (ED = this.tables.getClientOption("gunshotOrigin")) && void 0 !== ED ? ED : null;
        return (0, Yc.i)({
          gun: mD,
          aimable: kD
        }, TD, (0, Uc.b)(), vD)
      }
      setCrosshairShown(DD) {
        lc.d.set({
          crosshairShownOverride: DD
        })
      }
      getInventoryFreeSlotCount(DD) {
        return this.isLocal(DD) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(DD) {
        return this.isLocal(DD) ? this.items.selectedSlot : null
      }
      getItemSlot(DD, ED) {
        return this.isLocal(DD) ? this.items.slot(ED) : null
      }
      swapInventorySlots(DD, ED) {
        return this.items.swap(DD, ED)
      }
      isPlayerCrouching(DD) {
        if (this.isLocal(DD)) return 0 !== (eD.r.playerFlags(this.api.apiView, 0) & eD.Bd.Crouching);
        const ED = Mk(DD);
        return ED !== eD.Oc && 1 === this.api.queries.entityCrouching(ED)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (eD.r.playerFlags(this.api.apiView, 0) & eD.Bd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.kR()
      }
      getActionRay() {
        const DD = this.api.apiView;
        for (let ED = 0; ED < 3; ED++) Fk.origin[ED] = eD.r.aED(DD, 0, ED), Fk.direction[ED] = eD.r.actionDir(DD, 0, ED);
        return Fk
      }
      canModifyBlockAt(DD, ED, aD) {
        return 1 === this.api.queries.canModify(DD, ED, aD)
      }
      isSolidToPlayerBlockId(DD) {
        return this.tables.isSolidBlockId(DD) && !this.chunks.isWalkThrough(DD)
      }
      blockNameToBlockId(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(DD, ED)
      }
      blockIdToBlockName(DD) {
        return this.tables.nameOfId(DD)
      }
      cED(DD, ED, aD, cD, mD) {
        return 1 === this.api.queries.terrainBlocked(cD, DD, ED, aD, Mk(null !== mD && void 0 !== mD ? mD : null))
      }
      getChunkVersion(DD, ED, aD) {
        return this.chunks.version(DD, ED, aD)
      }
      scanBlocks(DD, ED, aD, cD, mD, kD, TD, vD) {
        return this.chunks.scan(DD, ED, aD, cD, mD, kD, TD, vD)
      }
      readColumnTops(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        this.chunks.columnTops(DD, ED, aD, cD, mD, kD, TD, vD, nD)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(DD, ED, aD) {
        return this.chunks.isLoaded(DD, ED, aD)
      }
      getBlockId(DD, ED, aD) {
        return this.chunks.Ln(DD, ED, aD)
      }
      playSound(DD, ED, aD, cD, mD) {
        let kD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(DD)) return null;
        const TD = this.playSoundFrom(ED, aD, mD, kD);
        return 1 === cD ? TD : TD.rate(cD)
      }
      preloadSounds(DD) {
        var ED, aD;
        null === (ED = (aD = this.deps).preloadSounds) || void 0 === ED || ED.call(aD, DD)
      }
      prepareSoundMuffle(DD) {
        ! function(DD) {
          (0, cm.whenAudioOutput)((() => {
            (0, mm.f)((() => {
              const {
                ctx: ED,
                masterGain: aD
              } = cm.howlerOutput;
              ED && aD && Im(ED, aD, DD)
            }))
          }))
        }(DD)
      }
      setLavaMuffle(DD) {
        (0, um.e)(DD)
      }
      playSoundFrom(DD, ED, aD, cD) {
        var mD, kD;
        const TD = this.deps.playSound;
        if (!TD) return Jm.e;
        const vD = null === aD || void 0 === aD ? void 0 : aD.Oc,
          nD = null !== (mD = null === aD || void 0 === aD ? void 0 : aD.maxHearDist) && void 0 !== mD ? mD : 15,
          sD = null !== (kD = null === aD || void 0 === aD ? void 0 : aD.refDistance) && void 0 !== kD ? kD : 3;
        let ID = null;
        if (Array.isArray(vD)) uk[0] = vD[0], uk[1] = vD[1], uk[2] = vD[2], ID = uk;
        else if (void 0 !== vD && null !== vD) {
          const DD = Mk(vD);
          if (!this.api.isLocal(DD)) {
            if (!this.api.readPosition(DD, uk)) return Jm.e;
            ID = uk
          }
        }
        return TD(DD, ED, ID, ID && this.ear(), nD, sD, cD)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, yk)) yk[1] += zm;
        else {
          const DD = this.api.apiView;
          if (0 === eD.r.viewProj(DD, 0, 3) && 0 === eD.r.viewProj(DD, 0, 7) && 0 === eD.r.viewProj(DD, 0, 11)) return null;
          for (let ED = 0; ED < 3; ED++) yk[ED] = eD.r.eye(DD, 0, ED)
        }
        return Number.isFinite(yk[0] + yk[1] + yk[2]) ? yk : null
      }
      setBlockId(DD, ED, aD, cD) {
        if (!Number.isInteger(cD) || cD < 0 || cD > 65535) throw new Error(`Invalid block id ${cD}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(DD, ED, aD)) return;
        const mD = Math.floor(DD),
          kD = Math.floor(ED),
          TD = Math.floor(aD),
          vD = this.predictedCells(mD, kD, TD, cD);
        if (1 === this.api.queries.Uy(mD, kD, TD, cD)) {
          for (let DD = 0; DD < vD.length; DD += 5) this.chunks.setOverlay(vD[DD], vD[DD + 1], vD[DD + 2], vD[DD + 3], 1 === vD[DD + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(DD) {
        return (0, hc.d)(lc.d.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, DD)
      }
      createParticles(DD, ED) {
        return this.deps.particles.create(DD, ED)
      }
      playParticleEffect(DD) {
        this.deps.particles.playEffect(DD)
      }
      burstParticlePreset(DD, ED, aD) {
        this.deps.particles.burstPreset(DD, ED, aD)
      }
      createGameMesh(DD, ED, aD) {
        const cD = ++this.meshKeys,
          mD = this.deps.cmd();
        if (!mD) return cD;
        const {
          look: kD,
          colour: TD
        } = function(DD) {
          switch (DD.kind) {
            case void 0:
            case "flatEmissive":
              return DD.onTop ? {
                look: eD.Rb.FlatOnTop,
                colour: [...DD.rgb, DD.alpha]
              } : DD.opaque ? {
                look: eD.Rb.FlatOpaque,
                colour: [...DD.rgb, 1]
              } : {
                look: eD.Rb.Flat,
                colour: [...DD.rgb, DD.alpha]
              };
            case "chevronPath":
              return {
                look: eD.Rb.Chevrons, colour: [...am(DD.colour), DD.alpha]
              };
            case "furnaceFire":
              return {
                look: eD.Rb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(ED), vD = Math.floor(DD.positions.length / 3), nD = function(DD, ED) {
          const aD = Math.floor(DD.positions.length / 3),
            cD = DD.indices.length,
            mD = aD * (ED ? 5 : 3),
            kD = new Uint8Array(4 * (mD + cD)),
            TD = new DataView(kD.buffer);
          for (let sD = 0; sD < 3 * aD; sD++) TD.setFloat32(4 * sD, DD.positions[sD], !0);
          if (ED) {
            var vD;
            const ED = null !== (vD = DD.uvs) && void 0 !== vD ? vD : [];
            for (let DD = 0; DD < 2 * aD; DD++) {
              var nD;
              TD.setFloat32(4 * (3 * aD + DD), null !== (nD = ED[DD]) && void 0 !== nD ? nD : 0, !0)
            }
          }
          for (let sD = 0; sD < cD; sD++) TD.setUint32(4 * (mD + sD), DD.indices[sD], !0);
          return kD
        }(DD, (0, Dc.l)(ED));
        return (0, eD.Ee)(mD, 0, cD, kD, TD, aD, vD, DD.indices.length, nD) && this.liveMeshes.add(cD), cD
      }
      setGameMesh(DD, ED) {
        var aD;
        const cD = this.deps.cmd();
        if (!cD) return;
        let mD = 0;
        ED.anchor && (mD |= eD.Tb.Anchor, jk[0] = ED.anchor[0], jk[1] = ED.anchor[1], jk[2] = ED.anchor[2]), void 0 !== ED.visible && (mD |= eD.Tb.Visible), ED.uvOffset && (mD |= eD.Tb.UvOffset, Vk[0] = ED.uvOffset[0], Vk[1] = ED.uvOffset[1]);
        const kD = null !== (aD = ED.visibility) && void 0 !== aD ? aD : 1;
        void 0 !== ED.visibility && (mD |= eD.Tb.Visibility), ED.scale && (mD |= eD.Tb.Scale, ek[0] = ED.scale[0], ek[1] = ED.scale[1], ek[2] = ED.scale[2]), 0 !== mD && (0, eD.Ie)(cD, 0, DD, mD, ED.visible ? 1 : 0, jk, Vk, kD, ek)
      }
      disposeGameMesh(DD) {
        const ED = this.deps.cmd();
        ED && !(0, eD.Fe)(ED, 0, DD) || this.liveMeshes.delete(DD)
      }
      hasPackModel(DD) {
        var ED, aD, cD;
        return null !== (ED = null === (aD = (cD = this.deps).hasPackModel) || void 0 === aD ? void 0 : aD.call(cD, DD)) && void 0 !== ED && ED
      }
      disposeGameOutput() {
        const DD = DD => {
          try {
            DD()
          } catch (ED) {
            console.error("Error freeing client game output", ED)
          }
        };
        for (const ED of [...this.liveMeshes]) DD((() => {
          this.disposeGameMesh(ED)
        }));
        for (const ED of [...this.livePools]) DD((() => {
          ED.dispose()
        }));
        DD((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), DD((() => {
          this.setGroundArrowStyle(null)
        })), DD((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), DD((() => {
          this.setCrosshairShown(null)
        })), DD((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), DD((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(DD, ED) {
        const aD = this.tables.idOf(DD.item);
        if (void 0 === aD) return null;
        const cD = new Dk(++this.poolKeys, {
          item: aD,
          scale: DD.scale,
          yaw: DD.yaw
        }, ED, this.poolHost);
        return this.livePools.add(cD), cD
      }
      createMobModel(DD, ED) {
        return this.mobModels.create(DD, ED)
      }
      createCosmeticModel(DD, ED) {
        return this.mobModels.createCosmetic(DD, ED)
      }
      setRouteChevrons(DD) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !DD || 0 === DD.cells.length) return;
        const ED = `${DD.colour} ${DD.alpha}`;
        ED !== this.routeLook && (this.routeLook = ED, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(DD) {
          const [ED, aD, cD] = DD[0].pos, mD = [], kD = [], TD = [];
          return DD.forEach(((DD, vD) => {
            let {
              pos: nD,
              way: [sD, ID]
            } = DD;
            const uD = nD[0] - ED + .5,
              yD = nD[1] - aD + .04,
              SD = nD[2] - cD + .5,
              [CD, FD] = [.35 * -ID, .35 * sD],
              [jD, VD] = [vD * bk, (vD + 1) * bk],
              eD = mD.length / 3;
            mD.push(uD - .5 * sD + CD, yD, SD - .5 * ID + FD), mD.push(uD - .5 * sD - CD, yD, SD - .5 * ID - FD), mD.push(uD + .5 * sD + CD, yD, SD + .5 * ID + FD), mD.push(uD + .5 * sD - CD, yD, SD + .5 * ID - FD), kD.push(0, jD, 1, jD, 0, VD, 1, VD), TD.push(eD, eD + 1, eD + 2, eD + 1, eD + 3, eD + 2)
          })), {
            positions: mD,
            uvs: kD,
            indices: TD
          }
        }(DD.cells), {
          kind: "chevronPath",
          colour: DD.colour,
          alpha: DD.alpha
        }, DD.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(DD) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(DD, 250) / 1e3 * 1.2 * bk) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(DD) {
        this.pendingStyle = DD, this.flushOwed()
      }
      setLavaLights(DD, ED) {
        const aD = 4 * Math.max(0, Math.min(ED, Dc.i));
        for (let cD = 0; cD < this.pendingLava.length; cD++) this.pendingLava[cD] = cD < aD ? DD[cD] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const DD = this.owedFrees;
        if (0 === DD.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const ED = this.deps.cmd();
        if (!ED) return DD.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let aD = 0;
        for (; aD < DD.length && (0, eD.Se)(ED, 0, DD[aD]);) aD++;
        DD.splice(0, aD);
        const cD = this.pendingStyle;
        if (void 0 !== cD) {
          (cD ? (0, eD._f)(ED, 0, cD.width, cD.alpha, 1, cD.endAtSolidFace ? 1 : 0) : (0, eD._f)(ED, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const mD = this.pendingFar;
        void 0 !== mD && (0, eD.Vf)(ED, 0, null !== mD && void 0 !== mD ? mD : 0, null === mD ? 1 : 0) && (this.pendingFar = void 0);
        const kD = this.pendingTurn;
        void 0 !== kD && (0, eD.ke)(ED, 0, kD.direction, kD.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, eD.bg)(ED, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(DD, ED) {
        const aD = this.deps.cmd(),
          cD = Mk(DD);
        aD && cD !== eD.Oc && (0, eD.ig)(aD, 0, cD, ED)
      }
      setFacingTolerance(DD, ED) {
        const aD = this.deps.cmd(),
          cD = Mk(DD);
        aD && cD !== eD.Oc && Ak(aD, cD, ED)
      }
      forEachEntity(DD) {
        const {
          api: ED
        } = this;
        for (let aD = 0; aD < ED.idStr.length; aD++) {
          const cD = ED.idStr[aD];
          null === cD || ND(ED.kinds[aD]) || DD(cD)
        }
      }
      getEntityInfo(DD) {
        return this.deps.entityInfo.get(DD)
      }
      isEntityInteractable(DD) {
        const ED = Mk(DD);
        return ED !== eD.Oc && 1 === this.api.queries.entityInteractable(ED)
      }
      isLocalPlayer(DD) {
        return this.isLocal(DD)
      }
      getLineOwner(DD) {
        var ED;
        const aD = null === (ED = this.deps.entityInfo.get(DD)) || void 0 === ED ? void 0 : ED.meshOpts;
        if (!aD) return null;
        try {
          const {
            lineToEId: DD
          } = JSON.parse(aD);
          return null !== DD && void 0 !== DD ? DD : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const DD = this.api.apiView;
        return Ck[0] = eD.r.eye(DD, 0, 0), Ck[1] = eD.r.eye(DD, 0, 1), Ck[2] = eD.r.eye(DD, 0, 2), Ck
      }
      getCameraFar() {
        return eD.r.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(DD) {
        null !== DD && (this.farSet = !0), this.pendingFar = DD, this.flushOwed()
      }
      turnCamera(DD, ED) {
        this.writeTurn({
          direction: [DD[0], DD[1], DD[2]],
          ms: ED
        })
      }
      writeTurn(DD) {
        const ED = this.deps.cmd();
        this.pendingTurn = ED && !(0, eD.ke)(ED, 0, DD.direction, DD.ms) ? DD : void 0
      }
      clearPickupDelay(DD) {
        const ED = this.deps.cmd(),
          aD = Mk(DD);
        ED && aD !== eD.Oc && (0, eD.me)(ED, 0, aD)
      }
      sendChat(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const aD = this.deps.sendCmd();
        return null !== aD && nk(aD, 0, sk.b.Chat, (0, Na.d)((0, sk.k)({
          eu: DD,
          bu: ED
        })))
      }
      sendMessageToServer(DD, ED) {
        this.gameMessages.push(DD, ED)
      }
      predictedCells(DD, ED, aD, cD) {
        const mD = this.chunks,
          kD = [],
          TD = (DD, ED, aD, cD, mD) => {
            kD.push(DD, ED, aD, cD, this.tables.blockRootId(mD) === this.tables.blockRootId(cD) ? 0 : 1)
          },
          vD = mD.Ln(DD, ED, aD),
          nD = wk(vD);
        if (nD) {
          const [cD, kD, sD] = [DD - nD.x, ED - nD.y, aD - nD.z], ID = Wk[mD.Ln(cD, kD, sD)], uD = null === ID || void 0 === ID ? void 0 : ID.positions.some((DD => DD.id === vD && DD.x === nD.x && DD.y === nD.y && DD.z === nD.z));
          for (const DD of (uD && ID ? ID : nD.main).positions) mD.Ln(cD + DD.x, kD + DD.y, sD + DD.z) === DD.id && TD(cD + DD.x, kD + DD.y, sD + DD.z, 0, DD.id)
        }
        const sD = wk(cD);
        if (sD)
          for (const uD of sD.main.positions) {
            const [cD, kD, vD] = [DD + uD.x - sD.x, ED + uD.y - sD.y, aD + uD.z - sD.z];
            TD(cD, kD, vD, uD.id, mD.Ln(cD, kD, vD))
          } else TD(DD, ED, aD, cD, vD);
        const ID = this.tables;
        if ((0 !== ID.attachedTopOf(vD) || 0 !== ID.attachedTopOf(cD)) && mD.isLoaded(DD, ED + 1, aD)) {
          let nD = mD.Ln(DD, ED + 1, aD);
          for (let cD = 0; cD < kD.length; cD += 5) kD[cD] === DD && kD[cD + 1] === ED + 1 && kD[cD + 2] === aD && (nD = kD[cD + 3]);
          const sD = this.attachedTopWrite(vD, cD, nD);
          void 0 !== sD && TD(DD, ED + 1, aD, sD, nD)
        }
        return kD
      }
      attachedTopWrite(DD, ED, aD) {
        const cD = this.tables,
          mD = cD.attachedTopOf(DD),
          kD = cD.attachedTopOf(ED),
          TD = 0 !== mD && 0 !== aD && cD.blockRootId(aD) === cD.blockRootId(mD);
        return 0 !== mD && 0 !== kD && cD.blockRootId(DD) === cD.blockRootId(ED) ? TD && aD !== kD ? kD : void 0 : 0 === kD || !TD && 0 !== aD ? TD ? 0 : void 0 : kD
      }
    }
    const Nk = eD.cc + eD.fc * eD.nc.BYTES,
      Gk = 2147483647,
      tk = new TextDecoder,
      Kk = new TextEncoder,
      Hk = Object.freeze({
        pv: 0,
        yn: null,
        amountAddedToSlot: 0
      }),
      Qk = new Proxy({}, {
        get: () => () => eD.bd
      });

    function rk(DD) {
      return Number.isInteger(DD) && DD >= 0 && DD <= 65535
    }

    function qk(DD) {
      return Number.isInteger(DD) && DD >= 0 && DD <= 4294967295
    }
    class Bk {
      constructor(DD) {
        this.deps = DD, this.ba = [0, 0, 0], this.inaccuracy = 0, this.blockScreen = null, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(eD.fc), this.ids = new Uint16Array(eD.fc), this.amounts = new Uint16Array(eD.fc), this.attrRead = new Float64Array(eD.fc).fill(-1), this.stale = new Uint16Array(eD.fc), this.staleVersion = new Uint32Array(eD.fc), this.instances = new Uint32Array(eD.fc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(DD) {
        var ED;
        return Number.isInteger(DD) && DD >= 0 && DD < this.len && 0 !== this.ids[DD] && null !== (ED = this.facades[DD]) && void 0 !== ED ? ED : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const DD = [];
        for (let ED = 0; ED < Math.min(eD.ld, this.len); ED++) DD.push(this.slot(ED));
        return DD
      }
      freeSlots() {
        let DD = 0;
        for (let ED = 0; ED < Math.min(eD.ld - eD.i, this.len); ED++) 0 === this.ids[ED] && DD++;
        return DD
      }
      amountOf(DD) {
        let ED = 0;
        for (let cD = 0; cD < Math.min(eD.ld, this.len); cD++) {
          const mD = this.slot(cD);
          var aD;
          if ((null === mD || void 0 === mD ? void 0 : mD.name) === DD) ED += null !== (aD = mD.amount) && void 0 !== aD ? aD : 1
        }
        return ED
      }
      instance(DD) {
        var ED;
        return null !== (ED = this.instances[DD]) && void 0 !== ED ? ED : 0
      }
      watch(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      touch() {
        this.version++
      }
      flush(DD) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const aD of [...this.listeners]) try {
            aD()
          } catch (ED) {
            DD(ED)
          }
        }
      }
      chestOpened(DD, ED, aD) {
        this.ba[0] = DD, this.ba[1] = ED, this.ba[2] = aD, this.version++
      }
      refresh() {
        const DD = this.deps.api.apiView,
          ED = eD.r.inventoryViewPtr(DD, 0),
          aD = eD.r.inventoryVersion(DD, 0),
          cD = eD.r.selectedSlot(DD, 0);
        cD !== this.selected && (this.selected = cD, this.version++);
        const mD = eD.r.slotIcon(DD, 0);
        if (mD !== this.slotIconId && (this.slotIconId = mD, this.iconChanged = !0), ED === this.viewPtr && aD === this.viewVersion) return;
        this.viewPtr = ED, this.viewVersion = aD;
        const kD = this.deps.api.memoryData(ED, Nk, 4, "the inventory view"),
          TD = kD ? Math.min(kD.getUint32(0, !0), eD.fc) : 0;
        TD !== this.len && (this.len = TD, this.version++);
        let vD = 0;
        for (let nD = 0; nD < eD.fc; nD++) {
          const DD = eD.cc + nD * eD.nc.BYTES,
            ED = null !== kD && nD < TD ? eD.nc.item(kD, DD) : 0;
          if (0 === ED || null === kD) {
            0 !== this.ids[nD] && (this.ids[nD] = 0, this.attrRead[nD] = -1, this.instances[nD]++, this.version++);
            continue
          }
          const aD = eD.nc.amount(kD, DD),
            cD = eD.nc.attrVersion(kD, DD);
          ED === this.ids[nD] && aD === this.amounts[nD] || this.fill(nD, ED, aD), cD !== this.attrRead[nD] && (this.stale[vD] = nD, this.staleVersion[vD] = cD, vD++)
        }
        vD > 0 && this.fetchAttributes(vD)
      }
      fill(DD, ED, aD) {
        const {
          tables: cD
        } = this.deps, mD = ED !== this.ids[DD];
        let kD = this.facades[DD];
        kD || (kD = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[DD] = kD), mD && (kD.name = cD.nameOfId(ED), kD.typeObj = cD.itemType(ED), kD.attributes = {
          customAttributes: {}
        }, this.attrRead[DD] = -1, this.instances[DD]++), kD.amount = 0 === aD ? null : aD, this.ids[DD] = ED, this.amounts[DD] = aD, this.version++
      }
      fetchAttributes(DD) {
        const {
          api: ED,
          onError: aD
        } = this.deps, cD = ED.memoryView(Uint16Array, ED.scratch(), DD, "item_attributes_batch's slots");
        if (!cD) return void this.markRead(DD);
        cD.set(this.stale.subarray(0, DD));
        const mD = ED.queries.itemAttributesBatch(DD),
          kD = 4294967295 === mD ? null : ED.memoryData(ED.scratch(), mD, 4, "item_attributes_batch's answer");
        if (!kD) return void this.markRead(DD);
        const TD = new Uint8Array(kD.buffer, kD.byteOffset, mD);
        for (let nD = 0; nD + 8 <= mD;) {
          const DD = kD.getUint16(nD, !0),
            ED = kD.getUint32(nD + 4, !0),
            cD = TD.subarray(nD + 8, nD + 8 + ED);
          nD += 8 + (0, jD._e)(ED);
          const mD = this.facades[DD];
          if (mD && 0 !== this.ids[DD] && 0 !== ED) {
            try {
              mD.attributes = JSON.parse(tk.decode(cD))
            } catch (vD) {
              aD(vD)
            }
            this.version++
          }
        }
        this.markRead(DD)
      }
      markRead(DD) {
        for (let ED = 0; ED < DD; ED++) this.attrRead[this.stale[ED]] = this.staleVersion[ED]
      }
      swap(DD, ED) {
        return rk(DD) && rk(ED) && this.settle(this.queries().invSwap(DD, ED))
      }
      move(DD, ED, aD) {
        return rk(DD) && rk(ED) && qk(aD) && this.settle(this.queries().invMove(DD, ED, aD))
      }
      quickMove(DD, ED, aD, cD) {
        var mD, kD;
        if (!rk(DD) || !rk(ED) || !rk(aD) || null !== cD && !qk(cD)) return null;
        const TD = this.queries().invQuickMove(DD, ED, aD, null === cD ? -1 : Math.min(cD, Gk)),
          vD = TD === eD.bd ? eD.Cb : null !== (mD = null === (kD = this.extras()) || void 0 === kD ? void 0 : kD[1]) && void 0 !== mD ? mD : eD.Cb;
        return this.settle(TD), vD === eD.Cb ? null : vD
      }
      remove(DD, ED, aD) {
        return rk(DD) && qk(ED) && this.settle(this.queries().invRemove(DD, ED, aD ? 1 : 0))
      }
      selectSlot(DD) {
        return rk(DD) && this.settle(this.queries().selectSlot(DD))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(DD, ED, aD) {
        if (!rk(DD) || !Number.isInteger(ED)) return !1;
        const [cD, mD, kD] = aD;
        return this.settle(this.queries().invEnchant(DD, ED, Math.floor(cD), Math.floor(mD), Math.floor(kD)))
      }
      craft(DD, ED, aD) {
        let cD;
        try {
          cD = this.deps.tables.getItemId(DD)
        } catch {
          return Hk
        }
        if (!rk(ED) || null !== aD && (Number.isNaN(aD) || aD < 0)) return Hk;
        const mD = null === aD || aD > Gk ? -1 : Math.floor(aD),
          kD = this.queries().craft(cD, ED, mD);
        let TD = Hk;
        const vD = kD === eD.bd ? null : this.extras();
        if (vD) {
          const [DD, ED, aD] = vD;
          TD = {
            pv: DD,
            yn: ED === eD.Cb ? null : ED,
            amountAddedToSlot: aD
          }
        }
        return this.settle(kD), TD
      }
      salvage(DD, ED, aD) {
        let cD;
        try {
          cD = this.deps.tables.getItemId(ED)
        } catch {
          return !1
        }
        return rk(DD) && Number.isInteger(aD) && this.settle(this.queries().salvage(DD, cD, Math.max(Math.min(aD, Gk), -Gk)))
      }
      craftingView(DD, ED, aD) {
        var cD;
        if (this.stopped) return null;
        const {
          api: mD,
          onError: kD
        } = this.deps, TD = DD ? Kk.encode(DD) : null;
        if (null !== TD) {
          if (TD.length > 1024) return kD(new Error(`The crafting station ${DD}'s name is over 1024 bytes`)), null;
          const ED = mD.memoryView(Uint8Array, mD.scratch(), TD.length, "crafting_view's station");
          if (!ED) return null;
          ED.set(TD)
        }
        const vD = rk(ED) && rk(aD),
          nD = mD.queries.craftingView(null !== (cD = null === TD || void 0 === TD ? void 0 : TD.length) && void 0 !== cD ? cD : 0, vD ? ED : 0, vD ? aD : 0);
        return nD < eD.fb.BYTES ? (mD.reportCorruption(`crafting_view's answer of ${nD} bytes`), null) : mD.memoryData(mD.scratch(), nD, 1, "crafting_view's answer")
      }
      queries() {
        var DD, ED;
        return !1 === (null === (DD = (ED = this.deps).beforeOp) || void 0 === DD ? void 0 : DD.call(ED)) ? (this.stopped = !0, Qk) : this.deps.api.queries
      }
      extras() {
        const {
          api: DD
        } = this.deps;
        return DD.memoryView(Uint32Array, DD.scratch(), 3, "a sync query's extra words")
      }
      settle(DD) {
        if (DD === eD.Zc)(0, vk.b)();
        else if (DD !== eD.bd) {
          const ED = this.deps.cmd();
          ED && function(DD, ED, aD) {
            return (0, vk.b)(), (0, eD.vg)(DD, ED, aD)
          }(ED, 0, DD) || this.deps.onError(new Error(`Sync op ${DD}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), DD !== eD.bd
      }
    }
    const Jk = 1 / .6,
      Rk = [0, 1, 0],
      Xk = [0, 0, 0],
      Lk = new Uint8Array(0),
      xk = 1.2 * Xa.f.lC,
      ik = new TextEncoder,
      zk = [0, 0, 0],
      fk = [0, 0, 0],
      lk = new Map;

    function hk(DD) {
      let ED = lk.get(DD);
      return ED || (lk.size >= 64 && lk.clear(), ED = ik.encode(`{"emitRate":${DD}}`), lk.set(DD, ED)), ED
    }

    function Yk(DD) {
      return Number.isFinite(DD) && DD > 0 ? DD : 0
    }

    function Uk(DD, ED) {
      for (let aD = 0; aD < 3; aD++) {
        const cD = Math.abs(ED[aD]);
        zk[aD] = DD[aD] - cD, fk[aD] = 2 * cD
      }
      return Number.isFinite(zk[0] + zk[1] + zk[2] + fk[0] + fk[1] + fk[2])
    }

    function pk(DD, ED) {
      return "pos1" === DD || "pos2" === DD ? void 0 : ED
    }

    function gk(DD, ED, aD) {
      return DD.length > eD.xd.MaxOpts ? (aD(new Error(`${ED}'s particle opts are over ${eD.xd.MaxOpts} bytes of JSON`)), null) : DD
    }
    const Zk = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class Ok {
      constructor(DD) {
        this.deps = DD, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(DD, ED) {
        var aD;
        const cD = this.sink(),
          mD = null !== (aD = ED.half) && void 0 !== aD ? aD : Xk;
        if (!cD || this.live >= eD.xd.MaxLiveKeys || this.nextKey > eD.xd.MaxKey || !Uk(ED.pos, mD)) return Zk;
        const kD = this.nextKey,
          TD = gk(function(DD) {
            var ED, aD, cD;
            const mD = JSON.stringify({
              texture: "string" === typeof DD.texture ? DD.texture : "smokePuff",
              capacity: DD.capacity,
              minLifeTime: DD.minLifeTime,
              maxLifeTime: DD.maxLifeTime,
              minSize: DD.minSize,
              maxSize: DD.maxSize,
              minEmitPower: DD.minEmitPower,
              maxEmitPower: DD.maxEmitPower,
              emitRate: Yk(DD.emitRate),
              gravity: null !== (ED = DD.gravity) && void 0 !== ED ? ED : Xk,
              dir1: null !== (aD = DD.dir1) && void 0 !== aD ? aD : Rk,
              dir2: null !== (cD = DD.dir2) && void 0 !== cD ? cD : Rk,
              colorGradients: DD.colorGradients,
              blendMode: DD.blendMode,
              shrinkFrom: DD.shrinkFrom
            });
            return ik.encode(mD)
          }(DD), "createParticles", this.deps.onError),
          vD = DD.isLocal ? eD.xd.Local : 0;
        return TD && (0, eD.lf)(cD, 0, kD, 0, eD.xd.PresetNone, vD, zk, fk, TD) ? (this.nextKey++, this.live++, this.started = !0, new dk(this, this.session, kD, DD, mD)) : Zk
      }
      playEffect(DD) {
        const ED = this.sink(),
          {
            pos1: aD,
            pos2: cD
          } = DD;
        if (!ED || !aD || !cD) return;
        for (let kD = 0; kD < 3; kD++) zk[kD] = Math.min(aD[kD], cD[kD]), fk[kD] = Math.abs(cD[kD] - aD[kD]);
        if (!Number.isFinite(zk[0] + zk[1] + zk[2] + fk[0] + fk[1] + fk[2])) return;
        const mD = gk(ik.encode(JSON.stringify(DD, pk)), "playParticleEffect", this.deps.onError);
        mD && (0, eD.hf)(ED, 0, 0, eD.xd.PresetNone, eD.xd.HasBox, 0, zk, fk, mD)
      }
      burstPreset(DD, ED, aD) {
        const cD = this.sink(),
          mD = Math.min(Math.floor(aD), eD.xd.MaxBurst);
        if (!cD || !Object.hasOwn(eD.Vb, DD) || !(mD > 0)) return;
        const kD = xk;
        for (let TD = 0; TD < 3; TD++) zk[TD] = ED[TD] - kD / 2, fk[TD] = kD;
        Number.isFinite(zk[0] + zk[1] + zk[2]) && (0, eD.hf)(cD, 0, 0, eD.Vb[DD], eD.xd.HasBox, mD, zk, fk, Lk)
      }
      sessionEnded() {
        this.session++;
        const DD = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !DD || (0, eD.pf)(DD, 0)
      }
      isSession(DD) {
        return DD === this.session
      }
      sinkFor(DD) {
        return this.isSession(DD) ? this.deps.cmd() : null
      }
      stop(DD, ED) {
        const aD = this.sinkFor(DD);
        aD && (0, eD.sf)(aD, 0, ED) && this.live--
      }
    }
    class dk {
      constructor(DD, ED, aD, cD, mD) {
        this.owner = DD, this.session = ED, this.key = aD, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(mD[0]), Math.abs(mD[1]), Math.abs(mD[2])], this.rate = Yk(cD.emitRate), this.emitted = this.rate > 0;
        const kD = cD.maxLifeTime * Jk * 1e3 + 250;
        this.stopDelayMs = kD >= 0 ? Math.min(kD, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(DD, ED) {
        const aD = this.sink();
        if (aD) {
          if (ED)
            for (let DD = 0; DD < 3; DD++) this.half[DD] = Math.abs(ED[DD]);
          Uk(DD, this.half) && (0, eD.tf)(aD, 0, this.key, eD.xd.HasBox, zk, fk, Lk)
        }
      }
      setEmitRate(DD) {
        const ED = this.sink(),
          aD = Yk(DD);
        ED && aD !== this.rate && (0, eD.tf)(ED, 0, this.key, 0, Xk, Xk, hk(aD)) && (this.rate = aD, this.emitted ||= aD > 0)
      }
      emit(DD) {
        const ED = this.sink(),
          aD = Math.min(Math.floor(DD), eD.xd.MaxBurst);
        ED && aD > 0 && (0, eD.hf)(ED, 0, this.key, eD.xd.PresetNone, 0, aD, Xk, Xk, Lk) && (this.emitted = !0)
      }
      emitPoints(DD, ED, aD) {
        const cD = this.sink(),
          mD = Math.min(Math.floor(aD), eD.xd.MaxPoints, Math.floor(ED.length / 4));
        if (!cD || !(mD > 0) || !Number.isFinite(DD[0] + DD[1] + DD[2])) return;
        const kD = new Uint8Array(ED.buffer, ED.byteOffset, mD * eD.xd.PointBytes);
        (0, eD.kf)(cD, 0, this.key, mD, DD, kD) && (this.emitted = !0)
      }
      setDirections(DD, ED) {
        const aD = this.sink();
        if (!aD || !Number.isFinite(DD[0] + DD[1] + DD[2] + ED[0] + ED[1] + ED[2])) return;
        const cD = ik.encode(JSON.stringify({
          dir1: [DD[0], DD[1], DD[2]],
          dir2: [ED[0], ED[1], ED[2]]
        }));
        (0, eD.tf)(aD, 0, this.key, 0, Xk, Xk, cD)
      }
      stop() {
        const DD = this.sink();
        this.stopped = !0, DD && (this.emitted ? (this.rate > 0 && (0, eD.tf)(DD, 0, this.key, 0, Xk, Xk, hk(0)), setTimeout((() => {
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
    const DT = CD.m,
      ET = new TextDecoder;

    function aT(DD, ED) {
      const {
        serverIds: aD,
        kinds: cD
      } = DD;
      let mD = 0;
      for (let kD = 0; kD < aD.length; kD++) {
        const DD = aD[kD];
        if (DD !== eD.Oc && !ND(cD[kD])) {
          if (mD === ED.length) {
            const DD = new Int32Array(Math.max(64, 2 * mD));
            DD.set(ED), ED = DD
          }
          ED[mD++] = DD
        }
      }
      return {
        ids: ED,
        count: mD
      }
    }

    function cT(DD, ED) {
      return DD.length >= ED ? DD : new Int32Array(Math.max(ED, 2 * DD.length))
    }

    function mT(DD, ED, aD, cD) {
      for (let mD = 0; mD < aD; mD += 4096) {
        const kD = Math.min(4096, aD - mD),
          TD = DD.memoryView(Int32Array, DD.scratch(), kD, "entity_info_batch's ids");
        if (!TD) return !1;
        TD.set(ED.subarray(mD, mD + kD));
        const vD = DD.queries.entityInfoBatch(kD),
          nD = 4294967295 === vD ? null : DD.memoryData(DD.scratch(), vD, 4, "entity_info_batch's records");
        if (!nD) return !1;
        for (let DD = 0; DD + eD.Hb.BYTES <= vD;) {
          const ED = eD.Hb.len(nD, DD);
          cD(eD.Hb.serverId(nD, DD), kT(nD, DD, ED)), DD += eD.Hb.BYTES + (0, jD._e)(ED)
        }
      }
      return !0
    }

    function kT(DD, ED, aD) {
      var cD, mD, kD;
      const TD = eD.Hb.kind(DD, ED),
        vD = 0 === TD ? null : GD(TD);
      if (null === vD) return null;
      const nD = eD.Hb.variation(DD, ED),
        sD = eD.Hb.pose(DD, ED),
        ID = eD.Hb.meta(DD, ED),
        uD = eD.Hb.mesh(DD, ED),
        yD = 0 !== (eD.Hb.flags(DD, ED) & eD.Gb.HasOpts),
        SD = DT[vD];
      return Object.freeze({
        type: vD,
        variation: nD === eD.Wc ? void 0 : null !== (cD = null !== (mD = null === SD || void 0 === SD ? void 0 : SD[nD]) && void 0 !== mD ? mD : null === SD || void 0 === SD ? void 0 : SD[0]) && void 0 !== cD ? cD : "default",
        pose: sD === eD.bc ? void 0 : null !== (kD = eD.vb[sD]) && void 0 !== kD ? kD : eD.vb[0],
        metaInfo: ID === eD.bc ? void 0 : eD.Ec[ID],
        meshKind: uD === eD.bc ? void 0 : eD.Cc[uD],
        meshOpts: yD ? ET.decode(new Uint8Array(DD.buffer, DD.byteOffset + ED + eD.Hb.BYTES, aD)) : void 0
      })
    }
    const TT = 1,
      vT = 2;
    class nT {
      constructor(DD) {
        this.deps = DD, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(DD, ED) {
        this.wanted = ED ? this.wanted | DD : this.wanted & ~DD;
        const aD = 0 !== this.wanted;
        if (aD === this.held) return;
        const cD = this.deps.cmd();
        null !== cD ? (0, eD.zg)(cD, 0, aD ? 1 : 0) ? (this.held = aD, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class sT {
      constructor(DD) {
        this.deps = DD, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(DD) {
        var ED;
        return this.complete || this.fill(), null !== (ED = this.entries.get("string" === typeof DD ? DD : String(DD))) && void 0 !== ED ? ED : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(DD) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const DD = new Int32Array(2 * this.pending.length);
            DD.set(this.pending), this.pending = DD
          }
          this.pending[this.pendingCount++] = DD
        }
      }
      removed(DD) {
        this.entries.size > 0 && this.entries.delete(String(DD))
      }
      refresh() {
        const DD = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (DD > 0 && this.complete) {
          const {
            api: ED
          } = this.deps;
          let aD = 0;
          const cD = this.ids = cT(this.ids, DD);
          for (let mD = 0; mD < DD; mD++) {
            const DD = this.pending[mD],
              kD = ED.indexById.get(DD);
            void 0 === kD || ND(ED.kinds[kD]) ? this.entries.delete(String(DD)) : cD[aD++] = DD
          }
          aD > 0 && !this.batch(cD, aD) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(TT, !1)
      }
      fill() {
        const {
          api: DD
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: DD
          } = this.deps, ED = DD.on;
          DD.want(TT, !0), !ED && DD.on && (this.refill = this.midFrame)
        }
        const {
          ids: ED,
          count: aD
        } = aT(DD, this.ids);
        this.ids = ED, aD > 0 && !this.batch(ED, aD) && (this.refill = !0)
      }
      batch(DD, ED) {
        return mT(this.deps.api, DD, ED, ((DD, ED) => {
          null === ED ? this.entries.delete(String(DD)) : this.entries.set(String(DD), ED)
        }))
      }
    }
    var IT = aD(8578);

    function uT(DD) {
      if ("message" !== DD.type || DD.eu !== IT.bd.NewClientOptions || DD.payloadKind !== jD.Jc.Msgpack) return null;
      const ED = (0, Na.c)(DD.payload);
      if (null === ED || "object" !== typeof ED || Array.isArray(ED)) throw new Error("NewClientOptions whose body isn't an object of options");
      return ED
    }
    var yT = aD(727),
      ST = aD(1819),
      CT = aD(43150);

    function FT(DD, ED, aD, cD, kD, TD, vD) {
      var sD, ID, uD;
      switch (DD) {
        case eD._d.ToggleMenu: {
          var yD;
          const DD = null !== (yD = eD.J[ED]) && void 0 !== yD ? yD : null;
          kD.blockScreen = null === DD ? null : {
            pos: aD,
            menu: "inventory",
            opt: DD
          }, mD.f.toggleDialog("inventory", DD);
          break
        }
        case eD._d.EditBoard:
          nD.l.Ou("EditBoard", {
            pos: 0 === ED ? null : aD
          });
          break;
        case eD._d.EditCodeBlock:
        case eD._d.ViewCodeBlock:
          nD.l.Ou("EditCodeBlock", {
            pos: aD,
            canChangePos: DD === eD._d.EditCodeBlock,
            source: "code_block"
          });
          break;
        case eD._d.EditCustomLobbyBlock:
          nD.l.Ou("EditCustomLobbyBlock", {
            pos: aD
          });
          break;
        case eD._d.OpenIronChest:
          kD.blockScreen = {
            pos: aD,
            menu: "ironChestPasskeyInput",
            opt: null
          }, nD.l.Ou("OpenIronChest", {
            pos: aD
          });
          break;
        case eD._d.EditNameTag:
          nD.l.Ou("EditNameTag", null !== (sD = null === (ID = kD.held()) || void 0 === ID || null === (uD = ID.attributes.customAttributes) || void 0 === uD ? void 0 : uD.text) && void 0 !== sD ? sD : "");
          break;
        case eD._d.EditBook: {
          var SD, CD, FD;
          const DD = null === (SD = kD.held()) || void 0 === SD ? void 0 : SD.attributes;
          nD.l.Ou("EditBook", {
            pages: (0, yT.Q)(null === DD || void 0 === DD || null === (CD = DD.customAttributes) || void 0 === CD ? void 0 : CD.pages),
            title: null !== (FD = null === DD || void 0 === DD ? void 0 : DD.customDisplayName) && void 0 !== FD ? FD : "Title",
            isPublished: !(null === DD || void 0 === DD || !DD.customDescription)
          });
          break
        }
        case eD._d.CantChangeBlock:
          0 === ED && (0, ST.h)(),
            function(DD, ED) {
              const aD = ED.getClientOption("cantChangeError"),
                cD = ED.getClientOption(DD ? "cantBuildError" : "cantBreakError"),
                mD = DD ? aD : cD;
              (ED.getClientOption("canChange") || mD || "You cannot modify this block" !== aD) && nD.l.Ou("showBottomMessage", {
                message: cD || aD,
                type: "Error"
              })
            }(1 === ED, TD);
          break;
        case eD._d.MiddleBarStart:
          nD.l.Ou("middleScreenBarInitiate", {
            duration: cD,
            mD: 1 === aD[0],
            horizBarRemOffset: ED
          });
          break;
        case eD._d.MiddleBarStop:
          nD.l.Ou("middleScreenBarRemove");
          break;
        case eD._d.Hitmarker:
          nD.l.Ou("localGunHitmarker", {
            eD: 1 === ED
          });
          break;
        case eD._d.ShotsLeft:
          nD.l.Ou("localPlayerNewShotsLeft", cD);
          break;
        case eD._d.AimingOverlay:
          nD.l.Ou("aimingOverlay", 3 === (3 & ED) ? "sniper" : "none");
          break;
        case eD._d.BottomMessage:
          nD.l.Ou("showBottomMessage", JSON.parse(vD()));
          break;
        case eD._d.Crosshair:
          kD.inaccuracy = (0, Ga.c)(cD), (0, CT.b)().crosshairAccuracy(kD.inaccuracy);
          break;
        case eD._d.ChargeStage:
          break;
        case eD._d.EmoteWheelClose:
          nD.l.Ou("requestEmoteWheelClose");
          break;
        case eD._d.BlockMined:
          nD.l.Ou("localBlockMined");
          break;
        default:
          throw new VD.d(`UiEvent of no kind: what ${DD}`)
      }
    }

    function jT(DD, ED) {
      var aD;
      ED || (ED = {});
      const cD = null !== (aD = ED.customAttributes) && void 0 !== aD ? aD : {};
      var mD, kD, TD;
      "Gun" === (null === DD || void 0 === DD ? void 0 : DD.type) && (cD.shotsLeft = null !== (mD = null !== (kD = cD.shotsLeft) && void 0 !== kD ? kD : null === (TD = cD.gunStats) || void 0 === TD ? void 0 : TD.clipSize) && void 0 !== mD ? mD : DD.clipSize);
      if (cD.enchantmentTier && (cD.enchantmentTier = cD.enchantmentTier.toString()), cD.enchantments)
        for (const uD in cD.enchantments) {
          const DD = cD.enchantments[uD];
          if ("number" !== typeof DD) {
            const ED = parseInt(DD);
            isNaN(ED) || ED < 0 ? cD.enchantments[uD] = void 0 : cD.enchantments[uD] = ED > 1e9 ? 1e9 : ED
          }
        }
      if (cD.enchantmentData)
        for (const uD in cD.enchantmentData) {
          const DD = cD.enchantmentData[uD];
          if (!DD) continue;
          if ("object" !== typeof DD) {
            cD.enchantmentData[uD] = void 0;
            continue
          }
          const ED = DD.icon,
            aD = DD.description;
          var vD, nD, sD, ID;
          if ("string" !== typeof ED) cD.enchantmentData[uD].icon = null !== (vD = null === ED || void 0 === ED || null === (nD = ED.toString) || void 0 === nD ? void 0 : nD.call(ED)) && void 0 !== vD ? vD : void 0;
          if ("string" !== typeof aD) cD.enchantmentData[uD].description = null !== (sD = null === aD || void 0 === aD || null === (ID = aD.toString) || void 0 === ID ? void 0 : ID.call(aD)) && void 0 !== sD ? sD : void 0
        }
      return ED.customAttributes = cD, ED
    }
    var VT = aD(40067),
      eT = aD(2808),
      bT = aD(43216),
      WT = aD(40103),
      wT = aD(8559);
    const MT = 10,
      AT = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      PT = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      NT = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function GT(DD, ED) {
      let aD, cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const kD = () => (aD = (0, eT.n)(aD, ED()), aD);
      return {
        current: kD,
        watch(ED) {
          const aD = () => {
              ED(kD())
            },
            TD = [DD.watch(aD)];
          return null !== cD && TD.push((0, eT.p)((DD => {
            DD.some(cD) && aD()
          }))), null !== mD && TD.push(mD(aD)), () => {
            for (const DD of TD) DD()
          }
        }
      }
    }

    function tT(DD) {
      return DD && {
        name: DD.name,
        amount: DD.amount,
        attributes: DD.attributes
      }
    }
    const KT = new WeakMap;

    function HT(DD) {
      let ED = KT.get(DD);
      return void 0 === ED && (ED = (0, WT.creativeItemIds)().map((ED => ({
        name: DD.nameOfId(ED),
        amount: DD.isStackableId(ED) ? 1 : null,
        attributes: jT("Gun" === (0, WT.itemTypeOf)(ED) ? {
          type: "Gun",
          clipSize: (0, WT.clipSizeOf)(ED)
        } : void 0)
      }))), KT.set(DD, ED)), ED
    }

    function QT(DD, ED, aD, cD) {
      const mD = ED => (DD.flush(cD), ED),
        kD = aD => {
          var cD, mD, kD, TD, vD, nD, sD;
          const ID = DD.slot(aD);
          if (!ID) return null;
          const {
            rootName: uD,
            metaStr: yD
          } = ED.getMetaInfo(ID.name);
          return {
            name: ID.name,
            amount: ID.amount,
            attributes: ID.attributes,
            instance: DD.instance(aD),
            displayName: null !== (cD = ID.attributes.customDisplayName) && void 0 !== cD ? cD : ED.getDisplayName(uD),
            requiresAmmo: "RequiresAmmo" === yD,
            clipSize: null !== (mD = null !== (kD = null === (TD = ID.attributes.customAttributes) || void 0 === TD || null === (vD = TD.gunStats) || void 0 === vD ? void 0 : vD.clipSize) && void 0 !== kD ? kD : null === (nD = ED.getGunStats(uD)) || void 0 === nD ? void 0 : nD.clipSize) && void 0 !== mD ? mD : null === (sD = ID.typeObj) || void 0 === sD ? void 0 : sD.clipSize
          }
        },
        TD = function(DD, ED) {
          let aD = null,
            cD = {
              focus: null,
              recipes: [],
              detail: null
            },
            mD = -1,
            kD = !1;
          const TD = new Set;
          return {
            read() {
              var TD, vD, nD;
              if (null === aD) return null !== cD.focus && (cD = {
                ...cD,
                focus: null
              }), cD;
              const sD = mD === DD.changes;
              if (cD.focus === aD && sD) return cD;
              const ID = sD && kD && (null === (TD = cD.focus) || void 0 === TD ? void 0 : TD.station) === aD.station ? cD.recipes : null;
              if (mD = DD.changes, 0 === DD.length) return cD = {
                focus: aD,
                recipes: [],
                detail: null
              }, cD;
              let uD = 0;
              if (null !== aD.recipe) try {
                uD = ED.getItemId(aD.recipe.name)
              } catch {}
              const yD = DD.craftingView(aD.station, uD, null !== (vD = null === (nD = aD.recipe) || void 0 === nD ? void 0 : nD.Uv) && void 0 !== vD ? vD : 0);
              return kD = null !== yD, cD = null === yD ? {
                focus: aD,
                recipes: [],
                detail: null
              } : function(DD, ED, aD, cD) {
                const mD = null === cD ? function(DD, ED) {
                    let aD = eD.fb.BYTES;
                    const cD = [];
                    for (let mD = eD.fb.recipes(DD, 0); mD > 0; mD--) {
                      const mD = eD.bb.flags(DD, aD),
                        kD = {
                          name: ED.nameOfId(eD.bb.item(DD, aD)),
                          Uv: eD.bb.recipe(DD, aD),
                          requires: [],
                          produces: eD.bb.produces(DD, aD),
                          haveIngredients: 0 !== (mD & eD.$.HaveIngredients),
                          listed: 0 !== (mD & eD.$.Listed)
                        };
                      aD = RT(DD, aD, ((aD, cD, mD) => {
                        kD.requires.push({
                          items: BT(DD, cD, aD, ED),
                          amt: mD
                        })
                      })), cD.push(kD)
                    }
                    return {
                      recipes: cD,
                      at: aD
                    }
                  }(DD, ED) : {
                    recipes: cD,
                    at: JT(DD)
                  },
                  {
                    recipes: kD
                  } = mD;
                let {
                  at: TD
                } = mD;
                const vD = eD.fb.flags(DD, 0);
                if (null === aD.recipe || 0 === (vD & eD.eb.Detail)) return {
                  focus: aD,
                  recipes: kD,
                  detail: null
                };
                const nD = {},
                  sD = {};
                for (let yD = eD.fb.ingredients(DD, 0); yD > 0; yD--) {
                  const aD = eD.X.item(DD, TD),
                    cD = eD.X.from(DD, TD),
                    mD = eD.X.amount(DD, TD);
                  TD += eD.X.BYTES;
                  const kD = cD === eD.F ? null : BT(DD, TD, cD, ED);
                  if (null !== kD && (TD += 2 * cD), 0 === aD) continue;
                  const vD = ED.nameOfId(aD);
                  nD[vD] = mD, null !== kD && (sD[vD] = kD)
                }
                const {
                  name: ID,
                  Uv: uD
                } = aD.recipe;
                return {
                  focus: aD,
                  recipes: kD,
                  detail: {
                    name: ID,
                    Uv: uD,
                    craftAllTimes: eD.fb.craftAllTimes(DD, 0),
                    roomForOne: 0 !== (vD & eD.eb.RoomForOne),
                    resultStackable: Boolean(ED.getItemStat(ID, "stackable")),
                    amounts: nD,
                    ingredientsCraftedFrom: sD
                  }
                }
              }(yD, ED, aD, ID), cD
            },
            setFocus(DD) {
              aD = DD;
              for (const ED of [...TD]) ED()
            },
            watchFocus: DD => (TD.add(DD), () => {
              TD.delete(DD)
            })
          }
        }(DD, ED);
      return {
        states: {
          inventory: GT(DD, (() => {
            const aD = DD.length;
            if (0 === aD) return AT;
            const cD = [];
            for (let ED = 0; ED < eD.ld; ED++) cD.push(tT(DD.slot(ED)));
            const mD = DD.slotIcon,
              kD = cD[DD.selectedSlot];
            0 !== mD && kD && (cD[DD.selectedSlot] = {
              ...kD,
              icon: ED.nameOfId(mD)
            });
            const TD = (0, qD.g)((DD => ED.getClientOption(DD)));
            let vD = [],
              nD = null;
            if (aD > eD.ld) {
              for (let ED = eD.ld; ED < aD; ED++) vD.push(tT(DD.slot(ED)));
              nD = {
                type: null,
                pos: [...DD.ba],
                numSlots: aD - eD.ld,
                ironChest: null
              }
            } else TD && (vD = HT(ED));
            return {
              player: cD,
              chestOrCreative: vD,
              chest: nD,
              creative: TD,
              selectedSlot: DD.selectedSlot,
              freeSlots: DD.freeSlots()
            }
          }), (0, eT.f)(...qD.e)),
          hotbar: GT(DD, (() => {
            if (0 === DD.length) return PT;
            const ED = [];
            for (let DD = 0; DD < MT; DD++) ED.push(kD(DD));
            return {
              items: ED,
              ammo: DD.amountOf("Ammo"),
              selectedSlot: DD.selectedSlot
            }
          }), (0, eT.d)("DisplayName", "GunStats")),
          crafting: GT(DD, TD.read, null, TD.watchFocus),
          heldItemAim: GT(DD, (() => {
            var cD;
            if (!aD()) return NT;
            const mD = null === (cD = DD.held()) || void 0 === cD ? void 0 : cD.typeObj,
              kD = "Gun" === (null === mD || void 0 === mD ? void 0 : mD.type),
              TD = void 0 !== mD && void 0 !== ED.getItemStat(mD.name, "dashImpulse");
            return {
              gun: kD,
              aimable: kD || !0 === (null === mD || void 0 === mD ? void 0 : mD.showsAimingUi),
              chargeName: "Chargeable" === (null === mD || void 0 === mD ? void 0 : mD.type) ? mD.name : null,
              dashName: TD ? mD.name : null
            }
          }), null, (DD => function(DD, ED) {
            let aD = DD();
            return (0, wT.A)((() => {
              const cD = DD();
              cD !== aD && (aD = cD, ED(cD))
            }))
          }(aD, DD)))
        },
        events: {
          hotbarSlotRequested: (0, eT.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, eT.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, eT.b)("numkeyPressed"),
          inventoryDropRequested: (0, eT.b)("DropInvenItem"),
          chestToggled: (0, eT.b)("chestToggleFromServer"),
          chestRefreshed: (0, eT.b)("chestRefreshedFromServer", qT),
          inventorySynced: (0, eT.b)("syncedInvenFromServer", qT),
          enchantingTableOpened: (0, eT.b)("enchantingTable", (DD => {
            let {
              position: aD,
              Ln: cD
            } = DD;
            return {
              position: [...aD],
              blockName: ED.getMetaInfo(cD).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(ED) {
            DD.selectSlot(ED), DD.flush(cD)
          },
          removeInventoryItem(ED) {
            let {
              slot: aD,
              amount: cD,
              drop: kD
            } = ED;
            return mD(DD.remove(aD, cD, kD))
          },
          swapInventorySlots(ED) {
            let {
              a: aD,
              b: cD
            } = ED;
            return mD(DD.swap(aD, cD))
          },
          moveInventoryItem(ED) {
            let {
              from: aD,
              to: cD,
              amount: kD
            } = ED;
            return mD(DD.move(aD, cD, kD))
          },
          quickMoveInventoryItem(ED) {
            let {
              slot: aD,
              start: cD,
              end: kD,
              amount: TD
            } = ED;
            return mD(DD.quickMove(aD, cD, kD, TD))
          },
          closeChest() {
            DD.closeChest(), DD.flush(cD), nD.l.Ou("chestClosedByPlayer")
          },
          focusCrafting(DD) {
            TD.setFocus(DD)
          },
          craftRecipe(ED) {
            let {
              name: aD,
              Uv: cD,
              times: kD
            } = ED;
            return mD(DD.craft(aD, cD, kD))
          },
          salvageItem(ED) {
            let {
              slot: aD,
              name: cD,
              amount: kD
            } = ED;
            return mD(DD.salvage(aD, cD, kD))
          },
          enchantItem(ED) {
            let {
              slot: aD,
              level: cD,
              tablePos: mD
            } = ED;
            DD.enchant(aD, cD, mD)
          }
        },
        queries: {
          enchantingOffer(aD) {
            let {
              slot: cD,
              blockName: mD
            } = aD;
            return function(DD, ED, aD, cD) {
              const mD = DD.slot(aD);
              if (!mD || !ED.getClientOption("canCraft") || !(0, VT.m)(cD) || (0, VT.l)(mD.attributes)) return rT;
              const kD = (0, WT.enchantmentPerksOf)(ED.getItemId(mD.name));
              if (0 === kD.length) return rT;
              const TD = [];
              for (let vD = 0; vD < bT.g; vD++) {
                const {
                  commonProb: DD,
                  uncommonProb: ED,
                  rareProb: aD,
                  epicProb: mD,
                  legendaryProb: kD,
                  level: nD
                } = (0, VT.c)(cD, vD);
                TD.push({
                  level: nD,
                  odds: [DD, ED, aD, mD, kD].map((DD => 100 * DD))
                })
              }
              return {
                perks: [...kD],
                options: TD
              }
            }(DD, ED, cD, mD)
          }
        }
      }
    }
    const rT = Object.freeze({
      perks: [],
      options: []
    });

    function qT() {
      return null
    }

    function BT(DD, ED, aD, cD) {
      const mD = [];
      for (let kD = 0; kD < aD; kD++) {
        const aD = DD.getUint16(ED + 2 * kD, !0);
        0 !== aD && mD.push(cD.nameOfId(aD))
      }
      return mD
    }

    function JT(DD) {
      let ED = eD.fb.BYTES;
      for (let aD = eD.fb.recipes(DD, 0); aD > 0; aD--) ED = RT(DD, ED);
      return ED
    }

    function RT(DD, ED, aD) {
      let cD = eD.bb.requires(DD, ED);
      for (ED += eD.bb.BYTES; cD > 0; cD--) {
        const cD = eD.cb.items(DD, ED);
        null === aD || void 0 === aD || aD(cD, ED + eD.cb.BYTES, eD.cb.amount(DD, ED)), ED += eD.cb.BYTES + 2 * cD
      }
      return ED
    }
    class XT {
      constructor(DD) {
        this.api = DD, this.positions = new Map, this.targeted = {
          rR: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          NK: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(DD) {
        let ED = this.positions.get(DD);
        return ED || (this.api.checkValid(DD) || this.api.isLocal(DD) ? (ED = [NaN, NaN, NaN], this.api.readPosition(DD, ED), this.positions.set(DD, ED), ED) : null)
      }
      kR() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [ED, aD] of this.positions) this.api.readPosition(ED, aD) || this.api.checkValid(ED) || this.api.isLocal(ED) || this.positions.delete(ED);
        const DD = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (eD.r.playerFlags(DD, 0) & eD.Bd.Breaking) && eD.r.breakingProgress(DD, 0) >= 0, this.isBreaking)
          for (let ED = 0; ED < 3; ED++) this.breaking[ED] = eD.r.breakingPos(DD, 0, ED)
      }
      refreshTarget() {
        const DD = this.api.apiView,
          ED = eD.r.targetBlockId(DD, 0);
        if (this.hasTarget = ED !== eD.Sc, this.hasTarget) {
          const aD = this.targeted;
          aD.rR = ED;
          for (let ED = 0; ED < 3; ED++) aD.position[ED] = eD.r.targetBlock(DD, 0, ED), aD.normal[ED] = eD.r.targetNormal(DD, 0, ED), aD.NK[ED] = eD.r.targetAdjacent(DD, 0, ED)
        }
      }
      despawned(DD) {
        const ED = this.positions.get(DD);
        ED && !this.api.isLocal(DD) && (ED.fill(NaN), this.positions.delete(DD))
      }
    }
    var oT = aD(44795),
      LT = aD(44781),
      xT = aD(42878),
      iT = aD(39803);
    const zT = 1,
      fT = 2;
    class lT {
      constructor() {
        this.game = new iT.d, this.client = new iT.d, this.held = 0, this.movesFly = null
      }
      setGame(DD) {
        if (null === DD || "object" !== typeof DD) return !1;
        const {
          key: ED,
          value: aD
        } = DD;
        return "string" === typeof ED && (this.game.setBooleanType(ED, Boolean(aD)), !0)
      }
      setClient(DD, ED) {
        this.client.setBooleanType(DD, ED)
      }
      clearGame() {
        this.game = new iT.d, this.movesFly = null
      }
      setMovesFly(DD) {
        this.movesFly = DD
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? zT : 0) | (this.client._getTotalBooleanVal() ? fT : 0)
      }
      write(DD) {
        const ED = this.perms(),
          {
            movesFly: aD
          } = this;
        if (ED === this.held && null === aD) return !0;
        let cD = eD.Lb.Keep;
        return null !== aD && (cD = aD ? eD.Lb.On : eD.Lb.Off), !(!DD || !(0, eD.ye)(DD, 0, cD, ED, aD ? 1 : 0)) && (this.held = ED, this.movesFly = null, !0)
      }
    }
    var hT = aD(45027);
    class YT {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = DD, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: sD.e,
          get y() {
            return ED()
          }
        }
      }
      get hasView() {
        const DD = this.api.apiView,
          ED = eD.r.viewProj;
        return 0 !== ED(DD, 0, 3) || 0 !== ED(DD, 0, 7) || 0 !== ED(DD, 0, 11) || 0 !== ED(DD, 0, 15)
      }
      get cameraPosition() {
        const DD = this.api.apiView,
          {
            eye: ED
          } = this;
        for (let aD = 0; aD < 3; aD++) ED[aD] = eD.r.eye(DD, 0, aD);
        return ED
      }
      get cameraDirection() {
        const DD = this.api.apiView,
          ED = eD.r.viewProj,
          aD = ED(DD, 0, 3),
          cD = ED(DD, 0, 7),
          mD = ED(DD, 0, 11),
          kD = Math.hypot(aD, cD, mD),
          {
            forward: TD
          } = this;
        return kD > 0 && (TD[0] = aD / kD, TD[1] = cD / kD, TD[2] = mD / kD), TD
      }
      get cameraHeading() {
        return eD.r.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return eD.r.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return eD.r.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return eD.r.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(DD) {
        return this.screenPos(DD, !0)
      }
      screenPos(DD, ED) {
        this.clip(DD, ED);
        const {
          clipX: aD,
          clipY: cD,
          clipW: mD
        } = this;
        if (mD > 0) {
          const DD = aD / mD * 50,
            ED = -cD / mD * 50;
          return Math.abs(DD) <= this.screenBandPct.x && Math.abs(ED) <= this.screenBandPct.y ? {
            x: 50 + DD,
            y: 50 + ED
          } : this.clampToBand(DD, ED)
        }
        const kD = this.cameraPosition,
          TD = Math.hypot(DD[0] - kD[0], DD[1] - kD[1], DD[2] - kD[2]),
          vD = this.api.apiView,
          nD = eD.r.viewProj,
          sD = TD > 0 ? aD / TD : 0,
          ID = TD > 0 ? -cD / TD : 0,
          uD = Math.hypot(nD(vD, 0, 1), nD(vD, 0, 5), nD(vD, 0, 9)),
          yD = sD / Math.hypot(nD(vD, 0, 0), nD(vD, 0, 4), nD(vD, 0, 8)),
          SD = ID / uD,
          CD = !(Math.abs(yD) >= .001 || Math.abs(SD) >= .001);
        return this.clampToBand(sD, CD ? -(uD || 1) : ID)
      }
      projectDirectionToScreenPos(DD) {
        if (!this.hasView) return;
        const ED = this.cameraPosition,
          aD = this.along;
        for (let cD = 0; cD < 3; cD++) aD[cD] = ED[cD] + 10 * DD[cD];
        return this.screenPos(aD, !1)
      }
      projectWorldPosToViewport(DD) {
        this.clip(DD, !0);
        const {
          clipX: ED,
          clipY: aD,
          clipW: cD
        } = this;
        return cD > 0 ? {
          x: 50 + ED / cD * 50,
          y: 50 - aD / cD * 50
        } : null
      }
      clip(DD, ED) {
        ED && (0, hT.c)();
        const aD = this.api.apiView,
          cD = DD[0] - eD.r.origin(aD, 0, 0),
          mD = DD[1] - eD.r.origin(aD, 0, 1),
          kD = DD[2] - eD.r.origin(aD, 0, 2),
          TD = eD.r.viewProj;
        this.clipX = TD(aD, 0, 0) * cD + TD(aD, 0, 4) * mD + TD(aD, 0, 8) * kD + TD(aD, 0, 12), this.clipY = TD(aD, 0, 1) * cD + TD(aD, 0, 5) * mD + TD(aD, 0, 9) * kD + TD(aD, 0, 13), this.clipW = TD(aD, 0, 3) * cD + TD(aD, 0, 7) * mD + TD(aD, 0, 11) * kD + TD(aD, 0, 15)
      }
      clampToBand(DD, ED) {
        return (0, sD.f)(DD, ED, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var UT = aD(8590);
    const pT = new TextEncoder,
      gT = new Uint8Array(eD.L * eD.K);
    class ZT {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(DD) {
        this.buttons = DD, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(DD) {
        if (this.held) return;
        const ED = new Uint8Array(eD.L),
          aD = new Uint8Array(eD.L);
        let cD = 0,
          mD = 0;
        for (const {
            id: kD,
            keycode: TD
          }
          of this.buttons) {
          if (cD === eD.L) break;
          const {
            read: DD,
            written: vD
          } = pT.encodeInto(kD, gT.subarray(mD, mD + eD.K));
          if (DD < kD.length) continue;
          const nD = UT.j[TD];
          ED[cD] = "number" === typeof nD ? nD : 0, aD[cD] = vD, cD++, mD += vD
        }
        this.held = (0, eD.ge)(DD, 0, cD, ED, aD, gT.subarray(0, mD))
      }
    }

    function OT(DD, ED, aD) {
      const cD = pT.encode(ED);
      return cD.length <= eD.K && function(DD, ED, aD, cD) {
        return (0, vk.b)(), (0, eD.wf)(DD, ED, aD, cD)
      }(DD, 0, aD ? 1 : 0, cD)
    }
    const dT = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      Dv = new TextDecoder,
      Ev = new TextEncoder,
      av = new Uint8Array(0),
      cv = [0, 0, 0],
      mv = {
        off: eD.Cd.Off,
        key: eD.Cd.Key,
        touch: eD.Cd.Touch
      };
    class kv {
      constructor(DD) {
        var ED;
        this.options = DD, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new ZT, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = QD.p.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new lT, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = DD => {
          if ((0, VD.k)(DD)) throw DD;
          this.onError(DD)
        }, this.api = DD.api, this.tables = DD.tables, this.onError = null !== (ED = DD.onError) && void 0 !== ED ? ED : DD => {
          console.error("Error in client game callback", DD)
        };
        const aD = DD.batchUpdates;
        this.netBatch = aD ? function(DD, ED) {
          return {
            joins: DD => "message" === DD.type && DD.eu === IT.bd.NewClientOptions,
            run: aD => {
              const cD = {};
              try {
                DD((() => {
                  try {
                    aD()
                  } catch (DD) {
                    cD.threw = !0, cD.error = DD
                  }
                }))
              } catch (mD) {
                ED(mD)
              }
              if (cD.threw) throw cD.error
            }
          }
        }(aD, this.onError) : void 0, this.renderFrame = new YT(this.api, DD.screenBandY), this.live = new XT(this.api), this.chunks = new da(this.api.memory, (() => this.api.apiView)), this.items = new Bk({
          api: this.api,
          tables: DD.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: DD.beforeOp
        });
        const cD = () => this.stopped() ? null : this.cmd,
          mD = () => this.sessionLive;
        this.entityInfoWatch = new nT({
          cmd: cD,
          onError: this.onError
        }), this.entityInfo = new sT({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: mD
        }), this.particles = new Ok({
          cmd: cD,
          isSessionLive: mD,
          onError: this.onError
        }), this.clientApi = new Pk({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: DD.tables,
          cmd: cD,
          sendCmd: () => this.sendCmd(),
          isSessionLive: mD,
          beforeWrite: () => {
            var ED;
            if (this.stopped()) return !1;
            const aD = this.generation;
            return !1 !== (null === (ED = DD.beforeWrite) || void 0 === ED ? void 0 : ED.call(DD)) && aD === this.generation
          },
          playerDbId: () => {
            const DD = this.session;
            if (null === DD) throw new Error("No game session has started, so the local player has no DB id");
            return DD.playerDbId
          },
          playSound: DD.playSound,
          preloadSounds: DD.preloadSounds,
          hasPackModel: DD.hasPackModel,
          connectionSuspended: DD.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Ra({
          api: this.api,
          reportError: ED => {
            var aD;
            this.report(ED), null === (aD = DD.reportCameraFault) || void 0 === aD || aD.call(DD, ED)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: DD.cameraScreen,
          showFacing: DD.showCameraFacing,
          watched: {
            predict: (DD, ED) => {
              this.predictFollowTarget(DD, ED)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= QT(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(DD) {
        const ED = this.sessionLive ? this.sendCmd() : null;
        return null !== ED && (aD = ED, cD = 0, mD = DD[0], kD = DD[1], TD = DD[2], (0, vk.b)(), (0, eD.pe)(aD, cD, mD, kD, TD));
        var aD, cD, mD, kD, TD
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(DD) {
        const ED = this.liveCmd();
        return null === ED ? (this.pendingZoom = DD, !1) : (this.pendingZoom = null, (0, eD.sg)(ED, 0, DD, 1))
      }
      WH(DD) {
        const ED = this.stopped() ? null : this.cmd;
        return null !== ED && (0, eD.mg)(ED, 0, DD ? 1 : 0)
      }
      respawn() {
        const DD = this.sessionLive ? this.sendCmd() : null;
        return null !== DD && (ED = DD, aD = 0, (0, vk.b)(), (0, eD.Kf)(ED, aD));
        var ED, aD
      }
      bindCustomButtonKeys(DD) {
        this.customButtons.set(DD)
      }
      pressCustomButton(DD, ED) {
        const aD = this.sessionLive ? this.sendCmd() : null;
        return null !== aD && OT(aD, DD, ED)
      }
      predictSpectatorSwitch(DD, ED) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(DD, ED)
      }
      padMove(DD, ED, aD, cD, mD, kD) {
        const TD = this.liveCmd();
        return null !== TD && (0, eD.ff)(TD, 0, DD, ED, aD, cD, mD, kD)
      }
      thirdPersonFor(DD) {
        const ED = this.liveCmd();
        return null !== ED && (0, eD.xg)(ED, 0, null !== DD && void 0 !== DD ? DD : 1 / 0)
      }
      predictFollowTarget(DD, ED) {
        const aD = this.liveCmd();
        return null !== aD && (0, eD.uf)(aD, 0, DD, ED, 0)
      }
      clearFollowPrediction() {
        const DD = this.liveCmd();
        return null !== DD && (0, eD.uf)(DD, 0, 0, 0, 1)
      }
      send(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const cD = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== cD && nk(cD, aD ? jD.Rd : 0, DD, (0, Na.d)(ED))
      }
      socketAttached(DD) {
        this.openSocket = DD, this.socketLeftSinceAttach = !1
      }
      socketDetached(DD) {
        this.openSocket === DD && (this.openSocket = 0)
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
      attach(DD) {
        const ED = () => DD.isStopped;
        this.stopped = ED, this.cmd = DD.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const aD = this.api.apiView;
        this.overflowGen = eD.r.eventOverflowGen(aD, 0), this.resyncOwed = 0 !== eD.r.eventOverflowMask(aD, 0), DD.setGameHost(this), DD.setEventWalker((DD => {
          this.api.walk(DD, this, ED)
        }))
      }
      watchPromptPick(DD) {
        this.promptWatch = DD, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Tv(eD.r.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? eD.lc.None : eD.r.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : eD.r.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === DD || DD >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, DD, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(DD) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(DD)
      }
      netEvent(DD) {
        "connection" === DD.type ? DD.phase === jD.S.Activated && DD.conn !== this.activeConn && DD.conn > this.closedThrough ? (this.endSession(), this.activeConn = DD.conn, this.endGameGrants(), this.dropGameCamera()) : DD.phase !== jD.S.Left && DD.phase !== jD.S.Closed || DD.conn !== this.activeConn ? DD.phase === jD.S.Resumed && 0 !== this.activeConn && DD.conn > this.closedThrough && (this.activeConn = DD.conn) : this.closeGame() : DD.conn === this.activeConn && 0 !== DD.conn && (DD.eu === LT.v ? this.gunHit(DD.payload) : DD.eu === IT.bd.EditItemCraftingRecipes || DD.eu === LT.W ? this.items.touch() : (this.serverOptions(DD), this.gameMessage(DD)));
        const ED = this.options.onNetEvent;
        ED && this.guard((() => {
          ED(DD)
        }))
      }
      serverOptions(DD) {
        const ED = this.options.serverOptions,
          aD = ED ? this.decoded(uT, DD) : null;
        if (ED && aD) {
          this.guard((() => {
            ED.applyNewClientOptions(aD)
          }));
          const DD = aD.holdThirdPerson;
          void 0 !== DD && (this.thirdPersonWanted = DD, this.writeOwedThirdPerson())
        }
      }
      gameMessage(DD) {
        let ED = null;
        try {
          ED = function(DD) {
            if ("message" !== DD.type || DD.eu !== IT.bd.GameCodeMessage || DD.payloadKind !== jD.Jc.Msgpack) return null;
            const ED = (0, Na.c)(DD.payload);
            if (null === ED || "object" !== typeof ED || "string" !== typeof ED.messageType) throw new Error("GameCodeMessage without a messageType");
            return ED
          }(DD)
        } catch (aD) {
          this.sessionLive && this.onError(aD)
        }
        if (ED) {
          const {
            messageType: DD,
            data: aD
          } = ED;
          if ((0, JD.g)(DD)) return void this.guard((() => {
            (0, JD.c)(DD, aD)
          }));
          "freeCamPerms" === DD && this.freeCam.setGame(aD) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (ED => {
            ED.onReceivedMessageFromServer(DD, aD)
          }))
        }
      }
      decoded(DD, ED) {
        try {
          return DD(ED)
        } catch (aD) {
          return this.onError(aD), null
        }
      }
      setClientFreeCameraGrant(DD, ED) {
        this.freeCam.setClient(DD, ED), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(DD) {
        this.freeCam.setMovesFly(DD), this.writeFreeCam()
      }
      setBlockHighlight(DD) {
        this.highlight = DD, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const DD = this.thirdPersonWanted;
        DD !== this.thirdPersonHeld && this.thirdPersonFor(DD ? void 0 : 0) && (this.thirdPersonHeld = DD)
      }
      writeOwedHighlight() {
        const DD = this.liveCmd();
        if (null === DD || !this.highlightOwed) return;
        const ED = this.highlight;
        this.highlightOwed = null === ED ? !(0, eD.Me)(DD, 0, cv, cv, 0) : !(0, eD.Me)(DD, 0, ED.pos, ED.normal, 1)
      }
      localPlayerBound(DD) {
        var ED, aD;
        if (0 === this.activeConn || this.sessionLive && DD === this.boundId) return;
        const cD = this.sessionLive;
        let mD, kD, vD, nD;
        this.endSession(), cD && this.restartGameCamera();
        try {
          var sD;
          this.session = null;
          const DD = this.options.sessionInfo(this.activeConn);
          if (this.session = DD, !DD) return;
          mD = DD.gameNameWithVariation, kD = null !== (sD = (0, TD.Ab)(mD)) && void 0 !== sD ? sD : void 0, vD = (0, rD.n)(DD.lobbyName), nD = (0, rD.y)(DD.lobbyName)
        } catch (bD) {
          return void this.onError(bD)
        }
        const ID = {
          localPlayerId: String(DD)
        };
        let uD = {},
          yD = [];
        try {
          var SD, CD;
          uD = null !== (SD = null === (CD = this.options.gameFactory((0, TD.Gb)(mD))) || void 0 === CD ? void 0 : CD(nD, vD, kD, ID)) && void 0 !== SD ? SD : {}
        } catch (bD) {
          this.report(bD)
        }
        try {
          var FD, jD;
          yD = function(DD, ED) {
            return Object.values({
              ...DD,
              ...ED
            }).filter((DD => null !== DD))
          }(null === (FD = (jD = this.options).defaultPlugins) || void 0 === FD ? void 0 : FD.call(jD, nD, vD, kD, ID), uD.plugins)
        } catch (bD) {
          this.report(bD)
        }
        const VD = [uD, ...yD];
        this.owners = VD, this.tickers = VD.filter((DD => void 0 !== DD.My)), this.renderers = VD.filter((DD => void 0 !== DD.onAfterRender)), this.receivers = VD.filter((DD => void 0 !== DD.onReceivedMessageFromServer)), this.writeAltVeto(VD), this.writeHooks(VD), this.writePublicLobby(nD), this.writeLocalDbId(null !== (ED = null === (aD = this.session) || void 0 === aD ? void 0 : aD.playerDbId) && void 0 !== ED ? ED : null), this.boundId = DD, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(VD, (DD => {
          var ED;
          null === (ED = DD.onCreate) || void 0 === ED || ED.call(DD, this.clientApi)
        }));
        const eD = this.generation;
        setTimeout((() => {
          if (eD !== this.generation) return;
          (0, qD.g)((DD => this.tables.getClientOption(DD))) && HT(this.tables)
        }), 0)
      }
      chunkSlot(DD, ED, aD, cD, mD, kD) {
        const TD = this.chunks.apply(DD, ED, aD, cD, mD, kD);
        "arrived" === TD ? (0, BD.f)() : "reset" === TD && (0, BD.d)()
      }
      entityAdded(DD) {
        var ED;
        this.entityInfo.stale(DD), null === (ED = this.options.replayEntities) || void 0 === ED || ED.entityAdded(DD)
      }
      entityInfoChanged(DD) {
        var ED;
        this.entityInfo.stale(DD), null === (ED = this.options.replayEntities) || void 0 === ED || ED.entityInfoChanged(DD)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const DD = performance.now();
          this.round(this.tickers, vv), (0, wT.c)(performance.now() - DD)
        }
      }
      afterWalk(DD) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const ED = this.options.replayEntities;
        ED && this.guard((() => {
          this.entityInfoWatch.want(vT, ED.wantsWatch), ED.flush(this.entityInfoWatch.on)
        }));
        const aD = this.api.apiView,
          cD = eD.r.frameMs(aD, 0);
        xT.m.frame(cD, eD.r.heading(aD, 0), eD.r.pitch(aD, 0), xT.g[DD]);
        const mD = (0, wT.l)(DD, cD);
        if (null !== mD) {
          const DD = this.renderFrame;
          this.guard((() => {
            (0, CT.b)().turnDamageIndicators(DD.cameraHeading), (0, CT.b)().turnSoundCues(DD.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(mD)
          })), this.round(this.renderers, (ED => {
            ED.onAfterRender(mD, DD)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== mD)
        } catch (TD) {
          this.report(TD)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const kD = this.ticks;
        this.ticks = 0, (0, wT.h)(kD, DD, mD, this.report)
      }
      entityRemoved(DD) {
        this.live.despawned(DD), this.entityInfo.removed(DD)
      }
      ackEventOverflow() {
        const DD = this.api.apiView,
          ED = eD.r.eventOverflowGen(DD, 0),
          aD = ED - this.overflowGen >>> 0;
        if (0 === aD && !this.resyncOwed) return;
        this.overflowGen = ED;
        const cD = eD.r.eventOverflowMask(DD, 0),
          mD = this.cmd;
        0 === cD || null === mD || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, eD.ue)(mD, 0, cD);
        const kD = this.options.onEventOverflow;
        0 !== aD && kD && this.guard((() => {
          kD(cD, aD)
        }))
      }
      gameCall(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        if (DD === eD.Zb.Director) try {
          return this.scriptedCamera.call(ED, aD, cD, mD, kD, TD)
        } catch (sD) {
          return this.report(sD), eD.hb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return DD === eD.Zb.AltVeto ? eD.l.Allow : 0;
        try {
          return this.callGames(DD, ED, aD, cD, mD, kD, TD, vD)
        } catch (sD) {
          throw (0, VD.k)(sD) && (this.fault = sD), sD
        }
      }
      takeFault() {
        const DD = this.fault;
        return this.fault = void 0, DD
      }
      callGames(DD, ED, aD, cD, mD, kD, TD, vD) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: nD
        } = this.options, sD = String(this.boundId);
        switch (DD) {
          case eD.Zb.AltVeto:
          case eD.Zb.AltAction: {
            const vD = 0 !== TD,
              [ID, uD, yD] = vD ? [ED, aD, cD] : [void 0, void 0, void 0],
              SD = vD ? nD.nameOfId(mD) : "Air",
              CD = Tv(kD);
            if (DD === eD.Zb.AltAction) return this.first((DD => {
              var ED;
              return null === (ED = DD.onPlayerAltAction) || void 0 === ED ? void 0 : ED.call(DD, sD, ID, uD, yD, SD, CD)
            })), 0;
            const FD = this.first((DD => {
              var ED;
              return null === (ED = DD.onPlayerAttemptAltAction) || void 0 === ED ? void 0 : ED.call(DD, sD, ID, uD, yD, SD, CD)
            }));
            return "preventAction" === FD ? eD.l.Prevent : "preventPlacement" === FD ? eD.l.PreventPlacement : eD.l.Allow
          }
          case eD.Zb.Click: {
            const DD = vD,
              ID = 0 !== (DD & eD.T.Alt),
              uD = 0 !== (DD & eD.T.HasPos),
              yD = uD ? nD.nameOfId(mD) : "Air",
              [SD, CD, FD] = uD ? [ED, aD, cD] : [null, null, null],
              jD = Tv(kD),
              VD = 0 !== (DD & eD.T.Up),
              bD = Tv(TD);
            if (0 === (DD & eD.T.AttackOnly) && this.first((DD => {
                var ED, aD;
                return VD ? null === (ED = DD.onPlayerClickUp) || void 0 === ED ? void 0 : ED.call(DD, sD, ID, SD, CD, FD, yD, jD) : null === (aD = DD.onPlayerClick) || void 0 === aD ? void 0 : aD.call(DD, sD, ID, SD, CD, FD, yD, jD)
              })), !VD && !ID && null !== bD) {
              const DD = this.clientApi.getPositionView(bD),
                ED = DD ? [DD[0], DD[1], DD[2]] : [0, 0, 0];
              this.first((DD => {
                var aD;
                return null === (aD = DD.onPlayerAttackEntity) || void 0 === aD ? void 0 : aD.call(DD, sD, bD, ED)
              }))
            }
            return 0
          }
          case eD.Zb.ChangeBlock: {
            const DD = nD.nameOfId(mD),
              TD = nD.nameOfId(kD);
            return this.first((mD => {
              var kD;
              return null === (kD = mD.onPlayerChangeBlock) || void 0 === kD ? void 0 : kD.call(mD, sD, ED, aD, cD, DD, TD)
            })), 0
          }
          case eD.Zb.DropItem: {
            const DD = nD.nameOfId(ED);
            return this.first((ED => {
              var mD;
              return null === (mD = ED.onPlayerDropItem) || void 0 === mD ? void 0 : mD.call(ED, sD, DD, aD, cD)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${DD}`)), 0
        }
      }
      changeBlockFail(DD, ED, aD, cD, mD, kD, TD) {
        const vD = mD === eD.Jc ? null : Dv.decode(this.api.eventBytes(kD, Math.min(mD, TD)));
        this.failures.push({
          DD: [DD, ED, aD],
          ED: cD,
          aD: vD
        })
      }
      changeBlockFailEnd() {
        const DD = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (ED => {
          var aD;
          null === (aD = ED.onChangeBlockFail) || void 0 === aD || aD.call(ED, DD)
        })), this.Ou("blockChangeRefused", null), this.Ou("EditBoard", {
          pos: null
        }), this.Ou("EditCodeBlock", {
          pos: null,
          canChangePos: null
        }), this.guard((() => {
          ! function(DD, ED) {
            const {
              blockScreen: aD
            } = ED;
            if (null === aD) return;
            const [cD, kD, TD] = aD.pos;
            if (!DD.some((DD => {
                let {
                  DD: ED
                } = DD;
                return ED[0] === cD && ED[1] === kD && ED[2] === TD
              }))) return;
            ED.blockScreen = null;
            const vD = mD.f.topDialog();
            (null === vD || void 0 === vD ? void 0 : vD.menu) === aD.menu && vD.opt === aD.opt && mD.f.closeDialog()
          }(DD, this.items)
        }))
      }
      inventoryEvent(DD, ED, aD, cD, mD, kD) {
        DD === eD.pc.ChestOpened ? this.items.chestOpened(aD, cD, mD) : DD !== eD.pc.Synced && DD !== eD.pc.ChestClosed && DD !== eD.pc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(DD, ED, aD, cD) {
            switch (DD) {
              case eD.pc.Synced:
                nD.l.Ou("syncedInvenFromServer");
                break;
              case eD.pc.ChestOpened:
              case eD.pc.ChestClosed:
                nD.l.Ou("chestToggleFromServer", DD === eD.pc.ChestOpened, !0);
                break;
              case eD.pc.ChestRefreshed:
                nD.l.Ou("chestRefreshedFromServer");
                break;
              case eD.pc.EnchantingTable:
                nD.l.Ou("enchantingTable", {
                  Ln: cD,
                  position: aD
                });
                break;
              case eD.pc.HotbarRequest:
                nD.l.Ou("setSelectedInventorySlotI", ED, !0);
                break;
              case eD.pc.Scrolled:
                nD.l.Ou("ScrollInventorySlot", ED);
                break;
              case eD.pc.NumberKey:
                nD.l.Ou("numkeyPressed", ED + 1);
                break;
              case eD.pc.DropRequested:
                nD.l.Ou("DropInvenItem", 0 !== ED);
                break;
              default:
                throw new VD.d(`InventoryEvent of no kind: what ${DD}`)
            }
          }(DD, ED, [aD, cD, mD], kD)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(DD, ED, aD, cD) {
        this.Ou("shotPlayer", {
          playerId: String(DD),
          damage: ED,
          wasCrit: 0 !== cD,
          distance: aD
        })
      }
      localHurt(DD, ED, aD) {
        if (0 === (aD & jD._b.Watched)) this.Ou("closeShopOnDamaged", null);
        else if (!(0, XD.e)()) return;
        this.guard((() => {
          nD.l.Ou("damagedByOtherPlayer", {
            ra: null,
            direction: Number.isNaN(ED) ? null : ED,
            Jk: DD
          })
        }))
      }
      attackHit(DD, ED, aD, cD, mD) {
        this.guard((() => {
          nD.l.Ou("yourAttackHit", {
            eD: cD,
            screenPos: this.renderFrame.projectDirectionToScreenPos([DD, ED, aD]),
            hitSelf: mD
          })
        }))
      }
      physicsType(DD) {
        this.localPhysicsType = DD, this.Ou("PlayerPhysicsTypeUpdate", DD)
      }
      vehicleEffect(DD, ED, aD, cD, mD) {
        this.guard((() => {
          DD === jD.ge.UPDATE ? (0, oD.j)(ED, {
            icon: aD,
            level: cD,
            displayName: null,
            durationMs: mD
          }) : RD.b.remove(ED)
        }))
      }
      zoomChanged(DD) {
        this.zoom = DD, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Ou("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Ou("showBottomMessage", dT)
      }
      showZoom() {
        const DD = this.scriptedCamera.holdsView();
        !this.zoomUnshown || DD && this.zoomHeld || (this.zoomUnshown = !1, this.Ou("cameraZoomSet", this.zoom)), this.zoomHeld = DD
      }
      gunHit(DD) {
        this.guard((() => {
          const {
            ra: ED,
            qa: aD
          } = (0, oT.d)(LT.v, DD);
          nD.l.Ou("damagedByOtherPlayer", {
            ra: ED,
            direction: aD
          })
        }))
      }
      uiEvent(DD, ED, aD, cD, mD, kD, TD, vD) {
        this.guard((() => {
          FT(DD, ED, [aD, cD, mD], kD, this.items, this.options.tables, (() => Dv.decode(this.api.eventBytes(TD, vD))))
        }))
      }
      writeAltVeto(DD) {
        const ED = this.cmd;
        if (!ED) return;
        let aD;
        try {
          aD = function(DD, ED) {
            const aD = new Set;
            let cD = !1;
            for (const mD of DD)
              if (mD.onPlayerAttemptAltAction) {
                if (cD = !0, !mD.altVetoBlocks) return {
                  mode: eD.ae.All,
                  roots: []
                };
                for (const DD of mD.altVetoBlocks) aD.add(ED.getMetaInfo(DD).rootId)
              } return cD ? aD.size > eD.Ac ? {
              mode: eD.ae.All,
              roots: []
            } : {
              mode: eD.ae.Filter,
              roots: [...aD]
            } : {
              mode: eD.ae.Off,
              roots: []
            }
          }(DD, this.options.tables)
        } catch (mD) {
          this.onError(mD), aD = {
            mode: eD.ae.All,
            roots: []
          }
        }
        if (aD.mode === eD.ae.Off && !this.vetoSet) return;
        const cD = new Uint8Array(new Uint32Array(aD.roots).buffer);
        (0, eD.Tf)(ED, 0, aD.mode, aD.roots.length, cD) ? this.vetoSet = aD.mode !== eD.ae.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(DD) {
        const ED = this.cmd;
        if (!ED) return;
        const aD = function(DD) {
          let ED = 0;
          for (const aD of DD) aD.onPlayerAltAction && (ED |= 1 << eD.Zb.AltAction), (aD.onPlayerClick || aD.onPlayerClickUp || aD.onPlayerAttackEntity) && (ED |= 1 << eD.Zb.Click), aD.onPlayerChangeBlock && (ED |= 1 << eD.Zb.ChangeBlock), aD.onPlayerDropItem && (ED |= 1 << eD.Zb.DropItem);
          return ED
        }(DD);
        (0 !== aD || this.hooksSet) && ((0, eD.ag)(ED, 0, aD) ? this.hooksSet = 0 !== aD : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const DD = this.cmd;
        DD && !this.stopped() && this.customButtons.write(DD)
      }
      writePromptWatch() {
        const DD = this.cmd,
          ED = this.promptWatch;
        ED !== this.promptWatchSent && DD && !this.stopped() && (0, eD.Dg)(DD, 0, mv[ED]) && (this.promptWatchSent = ED)
      }
      writePublicLobby(DD) {
        const ED = this.cmd;
        ED && DD !== this.writtenPublicLobby && ((0, eD.qg)(ED, 0, DD ? 1 : 0) ? this.writtenPublicLobby = DD : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(DD) {
        const ED = this.cmd;
        ED && ((0, eD.fg)(ED, 0, null === DD ? 0 : 1, null === DD ? av : Ev.encode(DD)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(DD) {
        const ED = this.generation;
        for (const cD of this.owners) {
          if (ED !== this.generation) break;
          try {
            const ED = DD(cD);
            if (void 0 !== ED) return ED
          } catch (aD) {
            this.report(aD)
          }
        }
      }
      Ou(DD, ED) {
        this.guard((() => {
          nD.l.Ou(DD, ED)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (DD) {
          this.report(DD)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (DD) {
          this.report(DD)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = QD.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const DD = this.owners;
        let ED;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (cD) {
          ED = cD
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (cD) {
          ED ??= cD
        }
        this.round(DD, nv, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (cD) {
          ED ??= cD
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (cD) {
          ED ??= cD
        }
        const aD = this.options.onSessionEnd;
        if (aD) try {
          aD()
        } catch (cD) {
          this.onError(cD)
        }
        void 0 !== ED && this.report(ED)
      }
      round(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const cD = this.generation;
        for (const kD of DD) {
          if (cD !== this.generation) break;
          try {
            ED(kD)
          } catch (mD) {
            aD ? this.onError(mD) : this.report(mD)
          }
        }
      }
      guard(DD) {
        try {
          DD()
        } catch (ED) {
          this.report(ED)
        }
      }
    }

    function Tv(DD) {
      return DD === eD.Mc ? null : String(DD)
    }

    function vv(DD) {
      DD.My(jD.Zd)
    }

    function nv(DD) {
      var ED;
      null === (ED = DD.onClose) || void 0 === ED || ED.call(DD)
    }

    function sv(DD, ED) {
      DD.watch((() => {
        const aD = function(DD) {
          const ED = [],
            aD = Math.min(MT, DD.length);
          for (let mD = 0; mD < aD; mD++) {
            var cD;
            const aD = null === (cD = DD.slot(mD)) || void 0 === cD ? void 0 : cD.typeObj,
              kD = aD ? (0, WT.gunTypeOf)(aD.id) : void 0;
            void 0 !== kD && ED.push(jm[kD])
          }
          return ED
        }(DD);
        aD.length > 0 && (ED.preload(aD.flatMap((DD => xm(DD)))), ED.preload(xm(Vm)))
      }))
    }
    const Iv = "lavaEnter",
      uv = "lavaExit",
      yv = "lavaPop",
      Sv = [Iv, uv, yv];
    const Cv = [...Sv, ...Qm];
    var Fv = aD(14264),
      jv = aD(39778),
      Vv = aD(14255),
      ev = aD(14253);

    function bv(DD) {
      const ED = (0, jv.countDecodesAs)(new cm.Howl({
          src: [...(0, Vv.s)(DD).src],
          pool: 15,
          preload: !1
        }), "sound"),
        aD = ED.load.bind(ED);
      return ED.load = () => (ED._preload = !0, (0, ev.e)(DD), aD()), ED
    }

    function Wv(DD, ED, aD) {
      const cD = DD.listener;
      if (cD.positionX) wv(cD.positionX, ED, aD, 0), wv(cD.positionY, ED, aD, 1), wv(cD.positionZ, ED, aD, 2), wv(cD.forwardX, ED, aD, 3), wv(cD.forwardY, ED, aD, 4), wv(cD.forwardZ, ED, aD, 5), wv(cD.upX, ED, aD, 6), wv(cD.upY, ED, aD, 7), wv(cD.upZ, ED, aD, 8);
      else {
        let DD = !1;
        for (let cD = 0; cD < 9; cD++) DD ||= ED[cD] !== aD[cD];
        DD && (cD.setPosition(ED[0], ED[1], ED[2]), cD.setOrientation(ED[3], ED[4], ED[5], ED[6], ED[7], ED[8]), aD.set(ED))
      }
    }

    function wv(DD, ED, aD, cD) {
      ED[cD] !== aD[cD] && (DD.value = ED[cD], aD[cD] = ED[cD])
    }
    class Mv {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(DD) {
        this.pose.set(DD);
        const ED = cm.Howler.ctx;
        return !!ED && (ED !== this.watchedCtx && (this.watchedCtx = ED, this.written.fill(Number.NaN), ED.addEventListener("statechange", (() => {
          "running" === ED.state && Wv(ED, this.pose, this.written)
        }))), "running" === ED.state && Wv(ED, DD, this.written), !0)
      }
      muffle(DD) {
        (0, um.i)(DD)
      }
      muffleSound(DD, ED, aD) {
        ! function(DD, ED, aD) {
          var cD;
          const mD = DD,
            kD = mD._webAudio ? null === (cD = mD._soundById(ED)) || void 0 === cD ? void 0 : cD._node : void 0,
            {
              ctx: TD,
              masterGain: vD
            } = cm.howlerOutput;
          if (!kD || !TD || !vD) return;
          const nD = nm.get(kD);
          if ((null === nD || void 0 === nD ? void 0 : nD.id) === ED && nD.muffle === aD) return;
          if (nD && sm(kD, nD), null === aD) return;
          const sD = Im(TD, vD, aD);
          kD.disconnect(vD), kD.connect(sD);
          const ID = () => {
            const DD = nm.get(kD);
            (null === DD || void 0 === DD ? void 0 : DD.id) === ED && sm(kD, DD)
          };
          nm.set(kD, {
            howl: mD,
            id: ED,
            muffle: aD,
            restore: ID,
            input: sD,
            masterGain: vD
          }), mD.once("stop", ID, ED), mD.loop(ED) || mD.once("end", ID, ED)
        }(DD, ED, aD)
      }
    }
    var Av = aD(4721);
    class Pv {
      constructor(DD) {
        this.screen = DD, this.hidesHud = !1
      }
      show(DD, ED) {
        this.screen.setFade(DD.colour, DD.alpha), this.screen.setLetterbox(!0 === ED.letterbox, DD.alpha < 1), this.setHudHidden(!0 === ED.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(DD) {
        this.hidesHud !== DD && (this.hidesHud = DD, lc.d.set({
          isUiHiddenByCamera: DD
        }))
      }
    }
    let Nv = null,
      Gv = null;

    function tv() {
      return null === Nv && (Nv = document.createElement("div"), Nv.className = "WasmCameraLayer", Nv.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Nv)), Nv
    }

    function Kv() {
      return Gv ??= new Pv(new Av.h(tv)), Gv
    }

    function Hv() {
      var DD;
      null === (DD = Gv) || void 0 === DD || DD.clear(), Qv(null)
    }

    function Qv(DD) {
      lc.d.get("scriptedCameraFacing") !== DD && lc.d.set({
        scriptedCameraFacing: DD
      })
    }
    var rv = aD(10632),
      qv = aD(10551),
      Bv = aD(44833),
      Jv = aD(45206),
      Rv = aD(6974);
    const Xv = Object.entries(eD.Yb).reduce(((DD, ED) => {
      let [aD, cD] = ED;
      return DD[cD] = aD, DD
    }), []);

    function ov(DD, ED) {
      var aD;
      return 0 !== ((null !== (aD = DD.itemFlags[ED]) && void 0 !== aD ? aD : 0) & eD.rc.Stackable)
    }
    const Lv = /^(0|[1-9][0-9]*)$/,
      xv = {
        displayName: (DD, ED) => (0, WT.displayNameOf)(ED),
        description: (DD, ED) => (0, WT.descriptionOf)(ED),
        type: (DD, ED) => (0, WT.itemTypeOf)(ED),
        clipSize: (DD, ED) => (0, WT.clipSizeOf)(ED),
        armourReduction: (DD, ED) => (0, WT.armourReductionOf)(ED),
        dashImpulse: (DD, ED) => (0, WT.dashImpulseOf)(ED),
        scopeType: (DD, ED) => (0, WT.scopeTypeOf)(ED),
        stackable: ov,
        harvestType: (DD, ED) => Xv[DD.blockHarvestTypes[ED]],
        harvestLevel: (DD, ED) => {
          const aD = DD.blockHarvestLevels[ED];
          return aD === eD.vc ? void 0 : aD
        },
        harvests: (DD, ED) => {
          var aD;
          const cD = null !== (aD = DD.itemHarvests[ED]) && void 0 !== aD ? aD : 0;
          return 0 !== cD ? Xv[cD] : void 0 === (0, WT.harvestsNullLevelOf)(ED) ? void 0 : null
        },
        level: (DD, ED) => {
          var aD, cD;
          const mD = null !== (aD = DD.itemLevels[ED]) && void 0 !== aD ? aD : eD.vc;
          return mD !== eD.vc ? mD : null !== (cD = (0, WT.harvestsNullLevelOf)(ED)) && void 0 !== cD ? cD : void 0
        }
      };

    function iv(DD, ED, aD) {
      return fv(new Uint8Array(Math.floor(DD.length / ED)), DD, ED, aD)
    }

    function zv(DD, ED, aD) {
      return fv(new Uint16Array(Math.floor(DD.length / ED)), DD, ED, aD)
    }

    function fv(DD, ED, aD, cD) {
      const mD = new DataView(ED.buffer, ED.byteOffset, ED.byteLength);
      for (let kD = 0; kD < DD.length; kD++) DD[kD] = cD(mD, kD * aD);
      return DD
    }
    class lv {
      constructor(DD, ED) {
        this.options = ED, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = DD => {
          const ED = this.idOf(DD);
          if (void 0 === ED) throw new Error(`No item is named ${DD}, an item's root`);
          return ED
        };
        const aD = ED => {
            const aD = ED();
            return new Uint8Array(DD.memory().buffer, DD.scratch(), aD).slice()
          },
          cD = (new TextDecoder).decode(aD((() => DD.queries.itemNames()))).split("\n"),
          mD = aD((() => DD.queries.blockProps())),
          kD = aD((() => DD.queries.itemProps()));
        this.props = {
          blockFlags: iv(mD, eD.B.BYTES, eD.B.flags),
          blockHarvestTypes: iv(mD, eD.B.BYTES, eD.B.harvestType),
          blockHarvestLevels: iv(mD, eD.B.BYTES, eD.B.harvestLevel),
          blockAttachedTops: zv(mD, eD.B.BYTES, eD.B.attachedTop),
          itemFlags: iv(kD, eD.sc.BYTES, eD.sc.flags),
          itemHarvests: iv(kD, eD.sc.BYTES, eD.sc.harvests),
          itemLevels: iv(kD, eD.sc.BYTES, eD.sc.level)
        }, (0, Rv.j)(Object.freeze(cD)), (0, Jv.e)()
      }
      idOf(DD) {
        if ("number" === typeof DD) return void 0 === (0, Rv.e)(DD) ? void 0 : DD;
        const ED = (0, Rv.d)(DD);
        return void 0 === ED && Lv.test(DD) ? void 0 === (0, Rv.e)(+DD) ? void 0 : +DD : ED
      }
      getMetaInfo(DD) {
        if (!DD || DD === rv.b) return rv.f;
        const ED = this.idOf(DD);
        if (void 0 === ED) throw new Error(`Item ${DD} not found in registry`);
        return this.metaOf(ED)
      }
      blockRootId(DD) {
        return 0 !== DD && void 0 !== (0, Rv.e)(DD) ? this.metaOf(DD).rootId : DD
      }
      metaOf(DD) {
        return this.metas[DD] ??= (0, qv.i)((0, Rv.e)(DD), DD, this.rootIdOf, (0, WT.rootMetaDescOf)(DD))
      }
      getItemId(DD) {
        if (!DD || DD === rv.b) return 0;
        const ED = this.idOf(DD);
        if (void 0 === ED) throw new Error(`Invalid block name. You sent ${DD}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return ED
      }
      getItemName(DD) {
        if (!DD || DD === rv.b) return rv.b;
        const ED = this.idOf(DD);
        if (void 0 === ED) throw new Error(`Item ${DD} not found in registry`);
        return (0, Rv.e)(ED)
      }
      blockNameToBlockId(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (DD === rv.b) return 0;
        let aD = this.idOf(DD);
        if (void 0 === aD || !this.isBlockId(aD)) {
          const ED = DD.indexOf("|"),
            cD = ED > 0 ? (0, Rv.d)(DD.slice(0, ED)) : void 0;
          aD = void 0 !== cD && this.isBlockId(cD) && (0, WT.rootMetaDescOf)(cD) === DD ? cD : void 0
        }
        if (void 0 !== aD) return aD;
        if (!ED) throw new Error(`Invalid block name. You sent ${DD}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(DD) {
        return DD > 0 && DD < this.props.blockFlags.length
      }
      nameOfId(DD) {
        return 0 !== DD && (0, Rv.e)(DD) || rv.b
      }
      itemType(DD) {
        const ED = DD ? this.idOf(DD) : void 0;
        if (!ED) return null;
        let aD = this.types.get(ED);
        return void 0 === aD && (aD = Object.freeze({
          id: ED,
          name: (0, Rv.e)(ED),
          meta: this.getMetaInfo(ED),
          stackable: ov(this.props, ED),
          type: (0, WT.itemTypeNameOf)(ED),
          clipSize: (0, WT.clipSizeOf)(ED),
          scopeType: (0, WT.scopeTypeOf)(ED),
          showsAimingUi: (0, WT.showsAimingUi)(ED)
        }), this.types.set(ED, aD)), aD
      }
      getItemStat(DD, ED) {
        if (Bv.d.has(ED)) {
          const aD = "minChargeStateToUse" === ED ? this.getMetaInfo(DD).rootName : this.getItemName(DD),
            cD = this.options.get((0, Bv.f)(aD, ED));
          if (null !== cD && void 0 !== cD) return cD
        }
        return this.defaultStat(DD, ED, this.statOf(ED))
      }
      getDisplayName(DD) {
        return this.getItemStat(DD, "displayName")
      }
      getDefaultItemStat(DD, ED) {
        return this.defaultStat(DD, ED, this.statOf(ED))
      }
      statOf(DD) {
        const ED = xv[DD];
        return void 0 === ED && function(DD, ED) {
          throw new Error(`ClientApi.${DD} is not available yet in the wasm client (${ED})`)
        }(`getItemStat("${DD}")`, `a table of the stat: the wasm client answers ${Object.keys(xv).join(", ")}`), ED
      }
      defaultStat(DD, ED, aD) {
        const cD = this.idOf(DD),
          mD = void 0 === cD ? void 0 : aD(this.props, cD);
        return null !== mD && void 0 !== mD || "displayName" !== ED ? mD : this.getItemName(DD)
      }
      getClientOption(DD) {
        return this.options.get(DD)
      }
      getGunStats(DD) {
        return this.getClientOption(`${DD}GunStats`)
      }
      watchClientOption(DD, ED) {
        return this.options.subscribe(DD, ED)
      }
      isSolidBlockId(DD) {
        var ED;
        return 0 !== ((null !== (ED = this.props.blockFlags[DD]) && void 0 !== ED ? ED : 0) & eD.x.Solid)
      }
      isStackableId(DD) {
        return ov(this.props, DD)
      }
      isFluidBlockId(DD) {
        var ED;
        return 0 !== ((null !== (ED = this.props.blockFlags[DD]) && void 0 !== ED ? ED : 0) & eD.x.Fluid)
      }
      canPlaceOverBlockId(DD) {
        var ED;
        return 0 !== ((null !== (ED = this.props.blockFlags[DD]) && void 0 !== ED ? ED : 0) & eD.x.PlaceOver)
      }
      attachedTopOf(DD) {
        var ED;
        return null !== (ED = this.props.blockAttachedTops[DD]) && void 0 !== ED ? ED : 0
      }
      isDroplessBlockId(DD) {
        return (0, WT.dropsNothing)(DD)
      }
    }

    function hv(DD, ED) {
      const aD = new Map;
      return (cD, mD) => {
        const kD = ED.idOf(cD),
          TD = void 0 === kD ? null : (cD => {
            let mD = aD.get(cD);
            if (void 0 === mD) {
              const kD = DD.queries.salvageRecipe(cD),
                TD = new DataView(DD.memory().buffer, DD.scratch(), kD),
                vD = [];
              for (let DD = 0; DD + eD.Pd.BYTES <= kD; DD += eD.Pd.BYTES) vD.push(Object.freeze({
                item: ED.nameOfId(eD.Pd.item(TD, DD)),
                amt: eD.Pd.amount(TD, DD)
              }));
              mD = 0 === vD.length ? null : Object.freeze(vD), aD.set(cD, mD)
            }
            return mD
          })(kD);
        if (null === TD || void 0 === mD) return TD;
        const vD = mD <= 0 ? 1 : mD;
        return TD.map((DD => {
          let {
            item: ED,
            amt: aD
          } = DD;
          return {
            item: ED,
            amt: aD * vD
          }
        }))
      }
    }
    var Yv = aD(42632),
      Uv = aD(1656),
      pv = aD(40028),
      gv = aD(10917),
      Zv = aD(10903),
      Ov = aD(42997),
      dv = aD(1250),
      Dn = aD(6666),
      En = aD(43610),
      an = aD(55090);
    const cn = -1,
      mn = new Uint8Array(0),
      kn = new TextEncoder;

    function Tn(DD) {
      if (null === DD) return null;
      const ED = kn.encode(DD);
      return ED.byteLength < jD.dd ? ED : ED.subarray(0, jD.dd - 1)
    }
    class vn {
      constructor(DD) {
        this.deps = DD, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = cn, this.keyframesSettled = !1, this.reloadFrom = cn
      }
      reloadKeyframes() {
        var DD, ED;
        this.keyframesVersion = cn, this.reloadFrom = null !== (DD = null === (ED = this.view()) || void 0 === ED ? void 0 : ED.version) && void 0 !== DD ? DD : cn
      }
      setPlayback(DD) {
        const ED = 1 === this.deps.core.EDD(DD);
        return ED && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = cn, this.reloadFrom = cn), ED
      }
      async open(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const cD = await this.deps.replay.open(DD, ED, aD);
        return "opening" === cD && (this.reloadKeyframes(), this.deps.recorder.prefetch()), cD
      }
      follow(DD) {
        this.deps.replay.follow(DD)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(DD)), ED)
      }
      setSpeed(DD) {
        this.deps.replay.setSpeed(DD)
      }
      setCameraMode(DD) {
        this.deps.replay.setCameraMode(an.b.indexOf(DD))
      }
      view() {
        var DD;
        const ED = eD.r.replayViewPtr(this.deps.apiView(), 0);
        if (0 === ED) return this.lastView = null, null;
        const aD = new DataView(this.deps.buffer(), ED, eD.Gd.BYTES),
          cD = eD.Gd.version(aD, 0),
          mD = this.lastView;
        if (null !== mD && mD.version === cD) return mD;
        const kD = eD.Gd.markIn(aD, 0),
          TD = {
            version: cD,
            state: eD.Gd.state(aD, 0),
            cameraMode: null !== (DD = an.b[eD.Gd.cameraMode(aD, 0)]) && void 0 !== DD ? DD : "recording",
            My: eD.Gd.My(aD, 0),
            totalTicks: eD.Gd.totalTicks(aD, 0),
            speed: eD.Gd.speed(aD, 0),
            mark: kD === eD.Dd ? null : {
              inTick: kD,
              outTick: eD.Gd.markOut(aD, 0)
            },
            editVersion: eD.Gd.editVersion(aD, 0)
          };
        return this.lastView = TD, TD
      }
      keyframes() {
        const DD = this.view();
        if (null === DD) return [];
        DD.version !== this.reloadFrom && (this.reloadFrom = cn);
        const ED = this.reloadFrom === cn && DD.state !== jD.Nd.Cropping && DD.state !== jD.Nd.None,
          aD = ED ? DD.editVersion : DD.version;
        if (aD === this.keyframesVersion && ED === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: cD
        } = this.deps, mD = cD.R_(), kD = cD.RC(), TD = [];
        if (0 !== kD && mD > 0) {
          const DD = new DataView(this.deps.buffer(), kD, mD * jD.Tc);
          for (let ED = 0; ED < mD; ED++) {
            const aD = ED * jD.Tc,
              cD = ED => DD.getFloat64(aD + ED, !0);
            TD.push({
              My: DD.getUint32(aD + jD.cd, !0),
              position: [cD(jD._c), cD(jD._c + 8), cD(jD._c + 16)],
              direction: [cD(jD.Wc), cD(jD.Wc + 8), cD(jD.Wc + 16)],
              easing: [cD(jD.Xc), cD(jD.Xc + 8), cD(jD.Xc + 16), cD(jD.Xc + 24)]
            })
          }
        }
        return this.keyframesVersion = aD, this.keyframesSettled = ED, this.lastKeyframes = TD, TD
      }
      addKeyframe() {
        const DD = this.deps.apiView(),
          ED = [eD.r.eye(DD, 0, 0), eD.r.eye(DD, 0, 1), eD.r.eye(DD, 0, 2)];
        return this.deps.replay.addKeyframe(ED, function(DD, ED) {
          const aD = Math.cos(ED);
          return [aD * Math.sin(DD), -Math.sin(ED), aD * Math.cos(DD)]
        }(eD.r.heading(DD, 0), eD.r.pitch(DD, 0)))
      }
      setKeyframe(DD) {
        return this.deps.replay.setKeyframe(DD.My, Float64Array.from([...DD.position, ...DD.direction, ...DD.easing]))
      }
      moveKeyframe(DD, ED) {
        return this.deps.replay.moveKeyframe(DD, ED)
      }
      deleteKeyframes(DD, ED) {
        return this.deps.replay.deleteKeyframes(DD, ED)
      }
      setMark(DD) {
        var ED, aD;
        return this.deps.replay.setMark(null !== (ED = null === DD || void 0 === DD ? void 0 : DD.inTick) && void 0 !== ED ? ED : -1, null !== (aD = null === DD || void 0 === DD ? void 0 : DD.outTick) && void 0 !== aD ? aD : -1)
      }
      crop(DD, ED) {
        const aD = this.deps.replay.crop(DD, ED);
        return aD && this.reloadKeyframes(), aD
      }
      save(DD) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(DD)
      }
      recorderControl(DD) {
        this.deps.recorder.control(DD)
      }
      recorderPrefs(DD, ED) {
        this.deps.recorder.prefs(DD, ED)
      }
      recorderOption(DD, ED) {
        const aD = this.deps.cmd();
        return null !== aD && (0, eD.Ef)(aD, 0, DD, null === ED ? mn : kn.encode(ED))
      }
      recordFlyingText(DD, ED, aD, cD) {
        const mD = this.deps.cmd(),
          kD = Math.max(0, Math.min(4294967295, Math.round(cD)));
        return null !== mD && (0, eD.xf)(mD, 0, ED, aD, kD, kn.encode(DD))
      }
      recordPlayerKilled(DD, ED, aD, cD) {
        const mD = this.deps.cmd();
        return null !== mD && (0, eD.Gf)(mD, 0, DD, ED, Math.max(0, aD), kn.encode(cD))
      }
      recordKillfeed(DD, ED, aD) {
        var cD, mD;
        const kD = this.deps.cmd(),
          TD = function(DD) {
            const ED = DD.reduce(((DD, ED) => {
                var aD;
                return DD + IT.hc + (null !== (aD = null === ED || void 0 === ED ? void 0 : ED.byteLength) && void 0 !== aD ? aD : 0)
              }), 0),
              aD = new Uint8Array(ED),
              cD = new DataView(aD.buffer);
            let mD = 0;
            for (const TD of DD) {
              var kD;
              cD.setUint16(mD, null !== (kD = null === TD || void 0 === TD ? void 0 : TD.byteLength) && void 0 !== kD ? kD : jD.dd, !0), mD += IT.hc, null !== TD && (aD.set(TD, mD), mD += TD.byteLength)
            }
            return aD
          }([Tn(DD.name), Tn(DD.colour), Tn(ED.name), Tn(ED.colour), Tn(aD)]);
        return null !== kD && (0, eD.Bf)(kD, 0, null !== (cD = DD.id) && void 0 !== cD ? cD : eD.Oc, null !== (mD = ED.id) && void 0 !== mD ? mD : eD.Oc, TD)
      }
      recorderSession(DD, ED) {
        this.deps.recorder.session({
          session: ED,
          lobbyType: DD.lobbyType,
          game: DD.gameNameWithVariation,
          lobby: DD.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.r_()
      }
      filePartDone(DD, ED) {
        this.deps.recorder.filePartDone(DD, ED)
      }
      fileDone(DD) {
        this.deps.recorder.fileDone(DD)
      }
    }
    const nn = -2147483648;
    class sn {
      constructor(DD) {
        var ED;
        this.deps = DD, this.state = bT.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (ED = DD.now) && void 0 !== ED ? ED : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var DD, ED, aD;
        return null === (DD = null === (ED = (aD = this.deps).live) || void 0 === ED ? void 0 : ED.call(aD)) || void 0 === DD || DD
      }
      activated(DD) {
        var ED, aD;
        this.live && (this.viewerShown(!0 === (null === (ED = (aD = this.deps).viewerOpen) || void 0 === ED ? void 0 : ED.call(aD))), this.deps.client.recorderSession(DD, (0, an.c)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var DD, ED;
        this.live && (this.state.recording || !0 !== (null === (DD = (ED = this.deps).viewerOpen) || void 0 === DD ? void 0 : DD.call(ED))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(jD.sd.ToggleRecording)) : this.deps.notify(Zv.b.appCantSave) : this.deps.notify(Zv.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(jD.sd.SaveClip) : this.deps.notify(Zv.b.appCantSave) : this.deps.notify(Zv.b.clippingNotOn)
      }
      viewerShown(DD) {
        this.live && this.deps.client.recorderControl(DD ? jD.sd.ViewerOpened : jD.sd.ViewerClosed)
      }
      setPrefs(DD, ED) {
        if (this.live) {
          const aD = DD && this.deps.canDownload();
          aD && this.releaseOptions(), this.deps.client.recorderPrefs(aD, ED)
        }
      }
      setAllOptions(DD) {
        var ED;
        this.live && (null === (ED = this.heldOptions) || void 0 === ED || ED.clear(), DD.forEach(((DD, ED) => {
          this.sendOption(ED, DD)
        })))
      }
      setOption(DD, ED) {
        this.live && (this.heldOptions ? this.heldOptions.set(DD, ED) : this.sendOption(DD, ED))
      }
      releaseOptions() {
        const DD = this.heldOptions;
        if (DD) {
          this.heldOptions = null;
          for (const [ED, aD] of DD) this.sendOption(ED, aD)
        }
      }
      sendOption(DD, ED) {
        var aD;
        this.deps.client.recorderOption(DD, void 0 === ED || null === ED ? null : null !== (aD = JSON.stringify(ED)) && void 0 !== aD ? aD : null)
      }
      recordFlyingText(DD, ED, aD, cD) {
        this.live && this.deps.client.recordFlyingText(DD, ED, aD, cD)
      }
      recordPlayerKilled(DD, ED, aD, cD) {
        this.live && this.deps.client.recordPlayerKilled(DD, ED, aD, cD)
      }
      recordKillfeed(DD, ED, aD) {
        this.live && this.deps.client.recordKillfeed(DD, ED, aD)
      }
      My() {
        let DD = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, DD = {
            ...DD,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const ED = Math.floor((this.now() - this.recordingSince) / 1e3);
          ED !== DD.seconds && (DD = {
            ...DD,
            seconds: ED
          })
        }
        this.set(DD)
      }
      onEvent(DD) {
        var ED, aD;
        const {
          notify: cD
        } = this.deps, mD = Zv.b;
        switch (DD.what) {
          case jD.rd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), cD(mD.recordingStarted);
            break;
          case jD.rd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && cD(mD.recordingStopped), this.saveState(jD.Dd.Recording, "saving");
            break;
          case jD.rd.RecordingDiscarded:
            this.stopRecording(), cD(mD.recordingDiscarded);
            break;
          case jD.rd.RecordingTurnedOff:
            this.stopRecording(), cD(mD.recordingTurnedOff);
            break;
          case jD.rd.LimitReached:
            this.deps.canDownload() && cD(mD.limitReached);
            break;
          case jD.rd.ClipSaved:
            this.saveState(jD.Dd.Clip, "saving");
            break;
          case jD.rd.ClipEmpty:
            cD(mD.clipEmpty);
            break;
          case jD.rd.ClippingNotOn:
            cD(mD.clippingNotOn);
            break;
          case jD.rd.Disallowed:
            cD(mD.disallowed);
            break;
          case jD.rd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case jD.rd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case jD.rd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case jD.rd.SaveBusy:
            null === (ED = (aD = this.deps).onSaveState) || void 0 === ED || ED.call(aD, DD.kind, "busy"), cD(mD.saveBusy);
            break;
          case jD.rd.CloseViewerFirst:
            cD(mD.closeViewerFirst)
        }
      }
      fileReady(DD, ED) {
        if (!this.deps.canDownload()) return this.saveState(DD, "failed"), void this.deps.notify(Zv.b.appCantSave);
        this.deps.download(ED), this.saveState(DD, "done"), this.deps.notify(DD === jD.Dd.Clip ? Zv.b.clipSaved : Zv.b.recordingSaved)
      }
      failed(DD) {
        this.saveState(DD, "failed"), this.deps.notify(DD === jD.Dd.Clip ? Zv.b.clipFailed : Zv.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(bT.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(DD, ED) {
        var aD, cD;
        null === (aD = (cD = this.deps).onSaveState) || void 0 === aD || aD.call(cD, DD, ED)
      }
      set(DD) {
        DD !== this.state && (this.state = DD, this.deps.onState(DD))
      }
    }
    const In = new TextDecoder;

    function un(DD, ED, aD, cD) {
      const mD = [];
      for (let kD = 0; kD < cD; kD++) {
        if (ED + IT.hc > aD) return null;
        const cD = DD.getUint16(ED, !0);
        if (ED += IT.hc, cD !== jD.dd) {
          if (ED + cD > aD) return null;
          mD.push(In.decode(new Uint8Array(DD.buffer, DD.byteOffset + ED, cD))), ED += cD
        } else mD.push(null)
      }
      return ED === aD ? mD : null
    }

    function yn(DD, ED) {
      let aD = new DataView(new ArrayBuffer(0)),
        cD = !0;
      const mD = {
        replayFailed: (ED, aD, cD) => {
          DD.replayFailed({
            reason: ED,
            code: aD,
            version: cD
          })
        },
        replayOption: (ED, mD, kD, TD) => {
          const vD = function(DD, ED, aD, cD) {
            switch (ED) {
              case jD.Hd.Cleared:
                return 0 === cD ? null : void 0;
              case jD.Hd.Text:
                return In.decode(new Uint8Array(DD.buffer, DD.byteOffset + aD, cD));
              case jD.Hd.Int:
                return cD === Int32Array.BYTES_PER_ELEMENT ? DD.getInt32(aD, !0) : void 0;
              case jD.Hd.Double:
                return cD === Float64Array.BYTES_PER_ELEMENT ? DD.getFloat64(aD, !0) : void 0;
              default:
                return
            }
          }(aD, mD, kD, TD);
          void 0 !== vD ? DD.replayOption({
            key: ED,
            value: vD
          }) : cD = !1
        },
        replayUiEvent: (ED, mD, kD, TD, vD, nD) => {
          const sD = function(DD, ED, aD, cD, mD, kD, TD) {
            const vD = kD + TD;
            switch (ED) {
              case jD.Jd.FlyingText: {
                const TD = un(DD, kD, vD, 1);
                return null !== TD && null !== TD[0] ? {
                  what: ED,
                  Ha: aD,
                  Ka: cD,
                  angle: mD,
                  contentJson: TD[0]
                } : null
              }
              case jD.Jd.PlayerKilled: {
                const cD = un(DD, kD, vD, 3);
                return cD ? {
                  what: ED,
                  killstreak: aD,
                  dead: cD[0],
                  killer: cD[1],
                  withItem: cD[2]
                } : null
              }
              case jD.Jd.Killfeed: {
                const aD = un(DD, kD, vD, 7);
                return aD ? {
                  what: ED,
                  killerId: aD[0],
                  killerName: aD[1],
                  killerColour: aD[2],
                  victimId: aD[3],
                  victimName: aD[4],
                  victimColour: aD[5],
                  withItem: aD[6]
                } : null
              }
              default:
                return null
            }
          }(aD, ED, mD, kD, TD, vD, nD);
          null !== sD ? DD.replayUiEvent(sD) : cD = !1
        },
        replayFilePart: (aD, mD, kD, TD) => {
          const vD = ED();
          kD + TD > vD.byteLength ? cD = !1 : DD.filePart(aD, mD, new Uint8Array(vD, kD, TD).slice())
        },
        replayFileReady: (ED, aD, cD, mD) => {
          DD.fileReady({
            save: ED,
            kind: aD,
            parts: cD,
            bytes: mD
          })
        },
        recorderEvent: (ED, aD, cD) => {
          DD.recorderEvent({
            what: ED,
            kind: aD,
            save: cD
          })
        },
        replayOpened: (ED, cD, mD) => {
          DD.replayOpened(In.decode(new Uint8Array(aD.buffer, aD.byteOffset + cD, mD)))
        }
      };
      return (DD, ED, kD, TD) => !(DD < jD.lb.ReplayFailed || DD > jD.lb.RecorderEvent) && (aD = ED, cD = !0, (0, eD.fe)(DD, ED, kD, TD, mD) && cD)
    }

    function Sn(DD) {
      let ED = null;
      const aD = yn(DD, (() => {
        if (null === ED) throw new Error("a recorder event read outside recorderEventReader's call");
        return ED.buffer
      }));
      return (DD, cD) => {
        ED = cD;
        try {
          ! function(DD, ED) {
            const aD = DD.slice(),
              cD = new DataView(aD.buffer);
            for (let mD = 0; mD < aD.byteLength;) {
              if (mD + jD.hb > aD.byteLength) throw new Error(`the recorder module's events end mid-head at ${mD}`);
              const DD = cD.getUint32(mD, !0),
                kD = 65535 & DD,
                TD = DD >>> 16,
                vD = mD + jD.hb;
              if (vD + TD > aD.byteLength || !ED(kD, cD, vD, TD)) throw new Error(`the recorder module wrote a malformed event ${kD} (${TD} bytes) at ${mD}`);
              mD = vD + (0, jD._e)(TD)
            }
          }(DD, aD)
        } finally {
          ED = null
        }
      }
    }
    class Cn {
      constructor(DD, ED) {
        this.acks = DD, this.handlers = ED, this.parts = new Map
      }
      onPart(DD, ED, aD) {
        let cD = this.parts.get(DD);
        cD || (cD = [], this.parts.set(DD, cD)), cD[ED] = aD, this.acks.filePartDone(DD, ED)
      }
      onReady(DD) {
        var ED;
        const aD = null !== (ED = this.parts.get(DD.save)) && void 0 !== ED ? ED : [];
        this.parts.delete(DD.save);
        const cD = function(DD, ED, aD) {
          if (DD.length !== ED) return null;
          let cD = 0;
          for (let TD = 0; TD < ED; TD++) {
            if (void 0 === DD[TD]) return null;
            cD += DD[TD].byteLength
          }
          if (cD !== aD) return null;
          if (1 === ED) return DD[0];
          const mD = new Uint8Array(aD);
          let kD = 0;
          for (const TD of DD) mD.set(TD, kD), kD += TD.byteLength;
          return mD
        }(aD, DD.parts, DD.bytes);
        this.acks.fileDone(DD.save), null === cD ? this.handlers.fileIncomplete(DD.save, DD.kind) : this.handlers.fileReady(DD.save, DD.kind, cD)
      }
      onDiscarded(DD) {
        this.parts.delete(DD)
      }
    }

    function Fn() {
      return aD.e(86).then((() => aD(66163)))
    }
    class jn {
      constructor(DD) {
        var ED;
        this.deps = DD, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: aD
        } = DD;
        this.recorder = new sn({
          client: aD,
          live: () => {
            var DD;
            return !0 !== (null === (DD = this.viewer) || void 0 === DD ? void 0 : DD.inPlayback)
          },
          viewerOpen: DD.viewerOpen,
          notify: DD.notify,
          download: ED => {
            var aD;
            null === (aD = DD.download) || void 0 === aD || aD.call(DD, ED)
          },
          canDownload: null !== (ED = DD.canDownload) && void 0 !== ED ? ED : () => !0,
          onState: DD.onRecorderState,
          onSaveState: DD.onSaveState
        }), this.parts = new Cn(aD, {
          fileReady: (DD, ED, aD) => {
            var cD;
            ED === jD.Dd.Edited ? null === (cD = this.viewer) || void 0 === cD || cD.saveDone(aD) : this.recorder.fileReady(ED, aD)
          },
          fileIncomplete: (DD, ED) => {
            this.saveFailed(ED)
          }
        });
        const cD = {
          replayFailed: DD => {
            var ED;
            null === (ED = this.viewer) || void 0 === ED || ED.onFailed(DD)
          },
          replayOption: ED => {
            var aD;
            null === (aD = DD.onReplayOption) || void 0 === aD || aD.call(DD, ED)
          },
          replayUiEvent: ED => {
            var aD;
            null === (aD = DD.onReplayUiEvent) || void 0 === aD || aD.call(DD, ED)
          },
          filePart: (DD, ED, aD) => {
            this.parts.onPart(DD, ED, aD)
          },
          fileReady: DD => {
            this.parts.onReady(DD)
          },
          replayOpened: ED => {
            var aD;
            null === (aD = DD.onReplayOpened) || void 0 === aD || aD.call(DD, ED)
          },
          recorderEvent: DD => {
            var ED;
            switch (DD.what) {
              case jD.rd.FileDiscarded:
                this.parts.onDiscarded(DD.save);
                break;
              case jD.rd.SaveFailed:
                this.saveFailed(DD.kind);
                break;
              case jD.rd.SaveBusy:
                if (null !== (ED = this.viewer) && void 0 !== ED && ED.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(DD);
                break;
              default:
                this.recorder.onEvent(DD)
            }
          }
        };
        this.sink = function(DD, ED) {
          return {
            onReplayEvent: yn(DD, ED)
          }
        }(cD, DD.buffer), this.recorderEvents = Sn(cD)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var DD;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (DD = this.deps.loadViewer) && void 0 !== DD ? DD : Fn)().catch((DD => {
          throw this.viewerChunk = null, DD
        })), this.viewerChunk.then((DD => (this.viewer ??= new DD.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var DD, ED;
            null === (DD = (ED = this.deps).onViewerChange) || void 0 === DD || DD.call(ED)
          }
        }), this.viewer))))
      }
      activated(DD) {
        this.recorder.activated(DD)
      }
      afterFrame(DD) {
        try {
          DD > 0 && this.recorder.My()
        } finally {
          var ED;
          null === (ED = this.viewer) || void 0 === ED || ED.afterFrame()
        }
      }
      end() {
        var DD;
        null === (DD = this.viewer) || void 0 === DD || DD.end()
      }
      saveFailed(DD) {
        var ED;
        DD === jD.Dd.Edited ? null === (ED = this.viewer) || void 0 === ED || ED.saveFailed(!1) : this.recorder.failed(DD)
      }
    }
    var Vn = aD(44790),
      en = aD(44804),
      bn = aD(8582),
      Wn = aD(45034);
    class wn {
      constructor(DD) {
        this.deps = DD, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(DD, ED) {
        if (!this.deps.live() || 0 === DD && 0 === ED) return;
        const aD = (0, Ga.o)(0, performance.now()),
          cD = this.deps.dragScale();
        (0, Wn.l)((() => {
          (0, Ga.u)(jD.Lb.MouseDown, 0, 0, 0, aD), (0, Ga.u)(jD.Lb.MouseMove, 0, DD * cD, ED * cD, 0), (0, Ga.u)(jD.Lb.MouseUp, 0, 0, 0, aD)
        }))
      }
      move(DD) {
        var ED, aD;
        this.analogue[0] = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.x) && void 0 !== ED ? ED : 0, this.analogue[1] = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.y) && void 0 !== aD ? aD : 0, this.send()
      }
      holdVertical(DD, ED) {
        const aD = "freeCamUp" === DD ? eD.Ob.Up : eD.Ob.Down;
        this.keys = ED ? this.keys | aD : this.keys & ~aD, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const DD = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== DD && !(0, eD.Be)(DD, 0, this.analogue, this.keys)
      }
    }
    var Mn = aD(7270),
      An = aD(1162),
      Pn = aD(104),
      Nn = aD(13893),
      Gn = aD(39968),
      tn = aD(13813),
      Kn = aD(6563);

    function Hn() {
      const DD = lc.d.get("clientEscMenuOptions"),
        ED = (0, An.t)(DD);
      return {
        mouse: (0, Pn.isMobile)() ? ED : DD.mouseSensitivity,
        touch: ED,
        fovPercent: (0, An.l)(DD)
      }
    }

    function Qn() {
      const DD = (0, Nn.b)(),
        ED = Hn().mouse;
      return ED > 0 ? DD / ED : 1
    }

    function rn(DD) {
      const ED = () => {
        DD.setSoundPrefs(lc.d.get("soundVolume"), lc.d.get("soundOnFromAd"))
      };
      let aD = null;
      const cD = () => {
        const {
          showFog: ED,
          enableLighting: cD,
          fogChunkDistance: mD,
          chunkFadeIn: kD
        } = lc.d.get("clientEscMenuOptions"), TD = {
          showFog: ED,
          lighting: cD,
          fogChunks: mD,
          chunkFade: kD,
          cellLight: (0, Mn.m)("cellLight") ? (0, Mn.m)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        aD && (0, jD.Je)(aD) === (0, jD.Je)(TD) && aD.fogChunks === mD || (aD = TD, DD.setEnvPrefs(aD))
      };
      let mD = null;
      const kD = () => {
        const ED = function() {
          const DD = lc.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: lc.d.get("areNametagsHidden"),
            crouchToggle: DD.crouchIsToggle,
            bhopDisabled: DD.disableBunnyHopping,
            disableBobbing: DD.disableBobbing,
            ezTowering: DD.ezTowering,
            ezBridging: DD.ezBridging,
            showChunkBorders: DD.showChunkBorders,
            touchWalk: !(0, tn.i)(),
            edgeGuard: DD.touchEdgeGuard,
            nametagCutDistance: (0, Gn.d)(),
            plainOthers: (0, Kn.m)()
          }
        }();
        (0, TD.cd)(mD, ED) || (mD = ED, DD.setUiPrefs(ED))
      };
      let vD = null;
      const sD = () => {
        const ED = Hn();
        (0, TD.cd)(vD, ED) || (vD = ED, DD.setLookPrefs(ED))
      };
      ED(), cD(), kD(), sD();
      const ID = [(0, nD.m)("appManagerUpdated|soundVolume", ED), (0, nD.m)("appManagerUpdated|soundOnFromAd", ED), (0, nD.m)("appManagerUpdated|clientEscMenuOptions", (() => {
        cD(), kD(), sD()
      })), (0, nD.m)(tn.e, kD), (0, nD.m)("appManagerUpdated|enabledDebugFeatures", cD), (0, nD.m)("appManagerUpdated|areNametagsHidden", kD), (0, nD.m)("appManagerUpdated|showDistantNametags", kD), (0, An.v)(sD)];
      return () => {
        for (const DD of ID) DD()
      }
    }
    var qn = aD(44997),
      Bn = aD(44999);
    var Jn = (0, Bn.c)("lend"),
      Rn = (0, Bn.c)("starting"),
      Xn = (0, Bn.c)("generation"),
      Ln = (0, Bn.c)("end");
    class xn {
      constructor(DD) {
        this.deps = DD, Object.defineProperty(this, Ln, {
          value: zn
        }), Object.defineProperty(this, Jn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rn, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Xn, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, qn.c)(this, Jn)[Jn] || (0, qn.c)(this, Rn)[Rn]
      }
      async start(DD) {
        if (this.active) return "busy";
        const ED = (0, qn.c)(this, Xn)[Xn];
        (0, qn.c)(this, Rn)[Rn] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, qn.c)(this, Rn)[Rn] = !1
        }
        if (ED !== (0, qn.c)(this, Xn)[Xn]) return "refused";
        const aD = this.deps.beginSave();
        if (!aD) return "refused";
        const cD = Number(BigInt.asUintN(32, DD)),
          mD = Number(BigInt.asUintN(32, DD >> 32n));
        let kD = "refused";
        return this.deps.recorderCall(((DD, ED) => {
          const TD = aD.editState,
            vD = DD.stage(TD.length);
          0 !== vD ? (new Uint8Array(ED.buffer, vD, TD.length).set(TD), DD.vED(aD.headLen, cD, mD) && (kD = "sealing")) : kD = "tooLarge"
        }), !0), "sealing" !== kD ? (aD.end(), kD) : ((0, qn.c)(this, Jn)[Jn] = aD, "sealing")
      }
      beforeRecorderStep() {
        const DD = (0, qn.c)(this, Jn)[Jn];
        if (!DD) return null;
        let ED = -1,
          aD = 0;
        if (!this.deps.recorderCall((DD => {
            ED = DD.nED(), ED > 0 && (aD = DD.sED())
          }))) return (0, qn.c)(this, Ln)[Ln](DD, "stopped");
        if (ED < 0) return (0, qn.c)(this, Ln)[Ln](DD, "read");
        if (0 === ED) return null;
        const cD = DD.head(aD, ED);
        let mD = !1;
        if (cD && this.deps.recorderCall(((DD, aD) => {
            const kD = DD.stage(ED);
            0 !== kD && (new Uint8Array(aD.buffer, kD, ED).set(cD), mD = !0)
          }), !0), mD) return null;
        const kD = DD.givenUp();
        this.deps.recorderCall((DD => {
          DD.IED()
        }));
        const TD = (0, qn.c)(this, Ln)[Ln](DD, kD ? "givenUp" : "stopped");
        return kD && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), TD
      }
      stop() {
        (0, qn.c)(this, Xn)[Xn]++;
        const DD = (0, qn.c)(this, Jn)[Jn];
        DD && (this.deps.recorderCall((DD => {
          DD.IED()
        })), (0, qn.c)(this, Ln)[Ln](DD, "stopped"))
      }
    }

    function zn(DD, ED) {
      return (0, qn.c)(this, Jn)[Jn] = null, DD.end(), ED
    }

    function fn(DD, ED) {
      const aD = new Uint8Array(4),
        cD = new DataView(aD.buffer);
      return cD.setUint8(0, DD ? 1 : 0), cD.setUint16(2, Math.max(0, Math.min(65535, Math.round(ED))), !0), aD
    }

    function hn(DD, ED) {
      return DD > function(DD) {
        return 16777216 + 314572.8 * Math.max(0, DD)
      }(ED) + 33554432
    }
    let Yn = null;

    function Un(DD) {
      return Yn ??= async function(DD) {
        const ED = DD.loadInFlight();
        ED && await ED.catch((() => {}));
        if (DD.trapped()) return "trapped";
        if (DD.busy() || !hn(DD.memoryBytes(), DD.clipSeconds())) return "Dy";
        DD.unload();
        let aD = !1;
        try {
          aD = await DD.load()
        } catch {
          aD = !1
        }
        if (!aD) return DD.trapped() ? "trapped" : DD.ZC() ? "ZC" : "failed";
        return "recycled"
      }(DD).finally((() => {
        Yn = null
      })), Yn
    }
    const pn = "Replay recording couldn't load, so try again.",
      gn = "Replay recording stopped working, so reload the page to record replays again.",
      Zn = new Set([jD.sd.ToggleRecording, jD.sd.SaveClip]);
    let On = 0;
    const dn = new WeakSet;
    var Ds = (0, Bn.c)("bindings"),
      Es = (0, Bn.c)("module"),
      as = (0, Bn.c)("memory"),
      cs = (0, Bn.c)("trapped"),
      ms = (0, Bn.c)("busyAtStep"),
      ks = (0, Bn.c)("ZC"),
      Ts = (0, Bn.c)("recycleDue"),
      vs = (0, Bn.c)("loading"),
      ns = (0, Bn.c)("generation"),
      ss = (0, Bn.c)("viewDrawn"),
      Is = (0, Bn.c)("refusedByGame"),
      us = (0, Bn.c)("loadedAhead"),
      ys = (0, Bn.c)("clip"),
      Ss = (0, Bn.c)("session"),
      Cs = (0, Bn.c)("control"),
      Fs = (0, Bn.c)("deferred"),
      Vs = (0, Bn.c)("coreU8"),
      es = (0, Bn.c)("coreU32"),
      bs = (0, Bn.c)("moduleU8"),
      Ws = (0, Bn.c)("edited"),
      ws = (0, Bn.c)("sendSession"),
      Ms = (0, Bn.c)("checkNotInEvents"),
      As = (0, Bn.c)("clipping"),
      Ps = (0, Bn.c)("busy"),
      Ns = (0, Bn.c)("useHeldClipping"),
      Gs = (0, Bn.c)("loadAhead"),
      ts = (0, Bn.c)("reportLoad"),
      Ks = (0, Bn.c)("unloadOvertaken"),
      Hs = (0, Bn.c)("dropLoadAhead"),
      Qs = (0, Bn.c)("use"),
      rs = (0, Bn.c)("ensureLoaded"),
      qs = (0, Bn.c)("loadOnce"),
      Bs = (0, Bn.c)("recycleAfterStep"),
      Rs = (0, Bn.c)("settleRecycle"),
      Xs = (0, Bn.c)("load"),
      os = (0, Bn.c)("attach"),
      Ls = (0, Bn.c)("resendHeld"),
      xs = (0, Bn.c)("recycle"),
      zs = (0, Bn.c)("send"),
      fs = (0, Bn.c)("unload"),
      ls = (0, Bn.c)("moduleGone"),
      hs = (0, Bn.c)("dropModule"),
      Ys = (0, Bn.c)("coreBytes"),
      Us = (0, Bn.c)("coreWords"),
      ps = (0, Bn.c)("moduleBytes"),
      gs = (0, Bn.c)("loadFailed"),
      Zs = (0, Bn.c)("call"),
      Os = (0, Bn.c)("guard"),
      ds = (0, Bn.c)("trapOn");
    class DI {
      constructor(DD) {
        this.deps = DD, Object.defineProperty(this, ds, {
          value: HI
        }), Object.defineProperty(this, Os, {
          value: KI
        }), Object.defineProperty(this, Zs, {
          value: tI
        }), Object.defineProperty(this, gs, {
          value: GI
        }), Object.defineProperty(this, ps, {
          value: NI
        }), Object.defineProperty(this, Us, {
          value: PI
        }), Object.defineProperty(this, Ys, {
          value: AI
        }), Object.defineProperty(this, hs, {
          value: MI
        }), Object.defineProperty(this, ls, {
          value: wI
        }), Object.defineProperty(this, fs, {
          value: WI
        }), Object.defineProperty(this, zs, {
          value: bI
        }), Object.defineProperty(this, xs, {
          value: eI
        }), Object.defineProperty(this, Ls, {
          value: VI
        }), Object.defineProperty(this, os, {
          value: jI
        }), Object.defineProperty(this, Xs, {
          value: FI
        }), Object.defineProperty(this, Rs, {
          value: CI
        }), Object.defineProperty(this, Bs, {
          value: SI
        }), Object.defineProperty(this, qs, {
          value: yI
        }), Object.defineProperty(this, rs, {
          value: uI
        }), Object.defineProperty(this, Qs, {
          value: II
        }), Object.defineProperty(this, Hs, {
          value: sI
        }), Object.defineProperty(this, Ks, {
          value: nI
        }), Object.defineProperty(this, ts, {
          value: vI
        }), Object.defineProperty(this, Gs, {
          value: TI
        }), Object.defineProperty(this, Ns, {
          value: kI
        }), Object.defineProperty(this, Ps, {
          value: mI
        }), Object.defineProperty(this, As, {
          value: cI
        }), Object.defineProperty(this, Ms, {
          value: aI
        }), Object.defineProperty(this, ws, {
          value: EI
        }), Object.defineProperty(this, Ds, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Es, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, as, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cs, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ms, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ks, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Ts, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vs, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ns, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ss, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Is, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, us, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ys, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ss, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Cs, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fs, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Vs, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, es, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bs, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ws, {
          writable: !0,
          value: void 0
        }), (0, qn.c)(this, Ws)[Ws] = new xn({
          ensureLoaded: () => (0, qn.c)(this, rs)[rs]("edited"),
          recorderCall: (DD, ED) => {
            ED && (0, qn.c)(this, Ms)[Ms]("an edited save's stage");
            const aD = (0, qn.c)(this, Zs)[Zs](((ED, aD) => (DD(ED, aD), !0)));
            return null !== aD && void 0 !== aD && aD
          },
          beginSave: DD.beginSave,
          givenUp: DD.givenUp
        })
      }
      get active() {
        return null !== (0, qn.c)(this, Es)[Es]
      }
      get trapped() {
        return (0, qn.c)(this, cs)[cs]
      }
      get busy() {
        return (0, qn.c)(this, ms)[ms]
      }
      get loading() {
        return null !== (0, qn.c)(this, vs)[vs]
      }
      prefetch() {
        (0, qn.c)(this, ks)[ks] || (0, qn.c)(this, cs)[cs] || (0, qn.c)(this, Es)[Es] || (0, qn.c)(this, vs)[vs] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, qn.c)(this, ss)[ss] = !0, (0, qn.c)(this, Ns)[Ns]("clip")
      }
      gateOpened() {
        (0, qn.c)(this, Is)[Is] && (0, qn.c)(this, Ns)[Ns]("gate")
      }
      gateClosed() {
        (0, qn.c)(this, Hs)[Hs]()
      }
      prefs(DD, ED) {
        (0, qn.c)(this, ys)[ys] = {
          on: DD,
          seconds: ED
        }, (0, qn.c)(this, zs)[zs](jD.pd.Prefs, fn(DD, ED)), DD || (0, qn.c)(this, Hs)[Hs](), (0, qn.c)(this, Ns)[Ns]("clip")
      }
      control(DD) {
        const ED = function(DD) {
          return new Uint8Array([DD, 0, 0, 0])
        }(DD);
        if (Zn.has(DD)) {
          if (!(0, qn.c)(this, cs)[cs]) return (0, qn.c)(this, Es)[Es] ? void(0, qn.c)(this, zs)[zs](jD.pd.Control, ED) : ((0, qn.c)(this, Cs)[Cs] = ED, void(0, qn.c)(this, Qs)[Qs]("press"));
          this.deps.failed(gn)
        } else(0, qn.c)(this, ks)[ks] || this.deps.coreCommand(jD.pd.Control, ED)
      }
      session(DD) {
        (0, qn.c)(this, Ss)[Ss] = DD, (0, qn.c)(this, ws)[ws](DD)
      }
      filePartDone(DD, ED) {
        (0, qn.c)(this, zs)[zs](jD.pd.FilePartDone, function(DD, ED) {
          const aD = new Uint8Array(8),
            cD = new DataView(aD.buffer);
          return cD.setUint32(0, DD, !0), cD.setUint32(4, ED, !0), aD
        }(DD, ED))
      }
      fileDone(DD) {
        return (0, qn.c)(this, zs)[zs](jD.pd.FileDone, function(DD) {
          const ED = new Uint8Array(4);
          return new DataView(ED.buffer).setUint32(0, DD, !0), ED
        }(DD)), (0, qn.c)(this, Bs)[Bs]()
      }
      saveEdited(DD) {
        return (0, qn.c)(this, Ms)[Ms]("saveEdited"), (0, qn.c)(this, Ws)[Ws].start(DD)
      }
      afterFrame() {
        if (!(0, qn.c)(this, Es)[Es]) return;
        "read" === (0, qn.c)(this, Ws)[Ws].beforeRecorderStep() && (0, qn.c)(this, Bs)[Bs]();
        const DD = (0, qn.c)(this, Ts)[Ts];
        (0, qn.c)(this, Ts)[Ts] = null;
        const ED = (0, qn.c)(this, Es)[Es],
          aD = (0, qn.c)(this, as)[as];
        if (!ED || !aD) return void(null === DD || void 0 === DD || DD.resolve((0, qn.c)(this, cs)[cs] ? "trapped" : "Dy"));
        const {
          core: cD
        } = this.deps, mD = cD.N_(2);
        let kD, TD, vD, nD, sD = 0,
          ID = 0;
        if (0 !== mD) {
          var uD, yD;
          const DD = (0, qn.c)(this, Us)[Us]();
          sD = null !== (uD = DD[mD >>> 2]) && void 0 !== uD ? uD : 0, ID = null !== (yD = DD[1 + (mD >>> 2)]) && void 0 !== yD ? yD : 0
        }
        try {
          if (ID > 0) {
            const DD = ED.feed(ID);
            0 !== DD && (0, qn.c)(this, ps)[ps](aD).set((0, qn.c)(this, Ys)[Ys]().subarray(sD, sD + ID), DD)
          }
          kD = ED.step(), TD = ED.CED(), vD = ED.FED(), nD = ED.jED()
        } catch (CD) {
          if (!(0, qn.c)(this, ds)[ds](CD)) throw null === DD || void 0 === DD || DD.resolve("Dy"), CD;
          return void(null === DD || void 0 === DD || DD.resolve("trapped"))
        }
        if (kD > 0) {
          const DD = cD.M_(2, kD);
          0 !== DD && (0, qn.c)(this, Ys)[Ys]().set((0, qn.c)(this, ps)[ps](aD).subarray(TD, TD + kD), DD)
        }
        if (vD > 0) {
          (0, qn.c)(this, Fs)[Fs] = [];
          try {
            this.deps.events(new Uint8Array(aD.buffer, nD, vD), aD)
          } catch (CD) {
            throw null === DD || void 0 === DD || DD.resolve("Dy"), CD
          } finally {
            const DD = (0, qn.c)(this, Fs)[Fs];
            (0, qn.c)(this, Fs)[Fs] = null;
            for (const [ED, aD] of DD)(0, qn.c)(this, zs)[zs](ED, aD)
          }
        }
        const SD = (0, qn.c)(this, Ps)[Ps]();
        if (!(0, qn.c)(this, As)[As]() && !SD) return (0, qn.c)(this, fs)[fs](), void(null === DD || void 0 === DD || DD.resolve("Dy"));
        SD !== (0, qn.c)(this, ms)[ms] && null !== (0, qn.c)(this, Es)[Es] && ((0, qn.c)(this, ms)[ms] = SD, this.deps.busyOrModuleChanged()), null === DD || void 0 === DD || DD.resolve((0, qn.c)(this, xs)[xs]())
      }
      dispose() {
        (0, qn.c)(this, ks)[ks] = !0, (0, qn.c)(this, fs)[fs]()
      }
    }

    function EI(DD) {
      (0, qn.c)(this, zs)[zs](jD.pd.Session, function(DD) {
        const ED = new TextEncoder,
          aD = ED.encode(DD.game).subarray(0, 65535),
          cD = ED.encode(DD.lobby).subarray(0, 65535),
          mD = new Uint8Array(22 + aD.length + 2 + cD.length),
          kD = new DataView(mD.buffer);
        kD.setFloat64(0, DD.unixMs, !0), kD.setBigUint64(8, BigInt.asUintN(64, DD.session), !0), kD.setUint8(16, DD.lobbyType);
        let TD = 20;
        for (const vD of [aD, cD]) kD.setUint16(TD, vD.length, !0), mD.set(vD, TD + 2), TD += 2 + vD.length;
        return mD
      }({
        ...DD,
        unixMs: this.deps.unixNow()
      }))
    }

    function aI(DD) {
      false
    }

    function cI() {
      var DD, ED;
      return null !== (DD = null === (ED = (0, qn.c)(this, ys)[ys]) || void 0 === ED ? void 0 : ED.on) && void 0 !== DD && DD
    }

    function mI() {
      const DD = (0, qn.c)(this, Es)[Es];
      let ED = !0;
      if (DD) try {
        ED = DD.busy()
      } catch (aD) {
        if (!(0, qn.c)(this, ds)[ds](aD)) throw aD
      }
      return ED || (0, qn.c)(this, Ws)[Ws].active
    }

    function kI(DD) {
      (0, qn.c)(this, As)[As]() && ((0, qn.c)(this, ss)[ss] ? (0, qn.c)(this, Qs)[Qs](DD) : (0, qn.c)(this, Gs)[Gs]())
    }

    function TI() {
      if ((0, qn.c)(this, us)[us] || (0, qn.c)(this, ks)[ks] || (0, qn.c)(this, cs)[cs] || (0, qn.c)(this, Es)[Es] || (0, qn.c)(this, vs)[vs] || !this.deps.loadsAhead()) return;
      (0, qn.c)(this, us)[us] = !0;
      const DD = (0, qn.c)(this, ns)[ns],
        ED = ++On,
        aD = performance.now();
      this.deps.load().then((cD => {
        (0, qn.c)(this, ts)[ts](cD, "clip", "loading", aD), DD !== (0, qn.c)(this, ns)[ns] && (0, qn.c)(this, Ks)[Ks](ED)
      }), (DD => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", DD)
      }))
    }

    function vI(DD, ED, aD, cD) {
      try {
        const mD = DD.uED();
        if ("object" !== typeof mD || null === mD || dn.has(mD)) return;
        dn.add(mD), this.deps.loaded(ED, aD, performance.now() - cD)
      } catch (mD) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", mD)
      }
    }

    function nI(DD) {
      DD === On && this.deps.unload()
    }

    function sI() {
      !(0, qn.c)(this, us)[us] || (0, qn.c)(this, Es)[Es] || (0, qn.c)(this, vs)[vs] || (0, qn.c)(this, fs)[fs]()
    }
    async function II(DD) {
      if (!(0, qn.c)(this, ks)[ks]) return this.deps.allowed() ? void await (0, qn.c)(this, rs)[rs](DD) : ((0, qn.c)(this, Cs)[Cs] = null, void((0, qn.c)(this, Is)[Is] = !0));
      (0, qn.c)(this, Cs)[Cs] = null
    }

    function uI(DD) {
      return (0, qn.c)(this, cs)[cs] || (0, qn.c)(this, ks)[ks] ? Promise.resolve(!1) : (0, qn.c)(this, Es)[Es] ? Promise.resolve(!0) : ((0, qn.c)(this, Is)[Is] = !1, (0, qn.c)(this, vs)[vs] ??= (0, qn.c)(this, qs)[qs](DD), (0, qn.c)(this, vs)[vs])
    }
    async function yI(DD) {
      let ED = !1;
      try {
        return ED = await (0, qn.c)(this, Xs)[Xs](DD), ED
      } finally {
        ED || ((0, qn.c)(this, Cs)[Cs] = null), (0, qn.c)(this, vs)[vs] = null
      }
    }

    function SI() {
      if (!(0, qn.c)(this, Es)[Es]) return Promise.resolve((0, qn.c)(this, cs)[cs] ? "trapped" : "Dy");
      if (!(0, qn.c)(this, Ts)[Ts]) {
        let DD = () => {};
        const ED = new Promise((ED => {
          DD = ED
        }));
        (0, qn.c)(this, Ts)[Ts] = {
          promise: ED,
          resolve: DD
        }
      }
      return (0, qn.c)(this, Ts)[Ts].promise
    }

    function CI(DD) {
      const ED = (0, qn.c)(this, Ts)[Ts];
      (0, qn.c)(this, Ts)[Ts] = null, null === ED || void 0 === ED || ED.resolve(DD)
    }
    async function FI(DD) {
      let ED = (0, qn.c)(this, Ds)[Ds];
      if (!ED) {
        const aD = (0, qn.c)(this, ns)[ns],
          mD = ++On,
          kD = (0, qn.c)(this, ss)[ss] ? "in_game" : "loading",
          TD = performance.now();
        try {
          ED = await this.deps.load()
        } catch (cD) {
          return aD === (0, qn.c)(this, ns)[ns] && await (0, qn.c)(this, gs)[gs](cD), !1
        }
        if ((0, qn.c)(this, ts)[ts](ED, DD, kD, TD), aD !== (0, qn.c)(this, ns)[ns]) return (0, qn.c)(this, Ks)[Ks](mD), !1;
        const vD = ED,
          nD = (0, qn.c)(this, Os)[Os]((() => vD.o_()));
        if (void 0 === nD) return !1;
        const sD = this.deps.core.L_();
        if (nD !== sD) return await (0, qn.c)(this, gs)[gs](new Error(`recorder port version ${nD}, the core's ${sD}`)), !1;
        (0, qn.c)(this, Ds)[Ds] = ED
      }
      const aD = ED;
      try {
        if (!(0, qn.c)(this, Os)[Os]((() => ((0, qn.c)(this, Es)[Es] = new aD.SED, (0, qn.c)(this, as)[as] = aD.uED(), !0)))) return !1;
        (0, qn.c)(this, Ls)[Ls]();
        const DD = (0, qn.c)(this, Cs)[Cs];
        return (0, qn.c)(this, Cs)[Cs] = null, DD && (0, qn.c)(this, zs)[zs](jD.pd.Control, DD), (0, qn.c)(this, os)[os]()
      } catch (cD) {
        return (0, qn.c)(this, fs)[fs](), await (0, qn.c)(this, gs)[gs](cD), !1
      }
    }

    function jI() {
      return this.deps.core.P_(0), 1 === this.deps.core.P_(1) || ((0, qn.c)(this, fs)[fs](), this.deps.failed(pn), !1)
    }

    function VI() {
      (0, qn.c)(this, ys)[ys] && (0, qn.c)(this, zs)[zs](jD.pd.Prefs, fn((0, qn.c)(this, ys)[ys].on, (0, qn.c)(this, ys)[ys].seconds)), (0, qn.c)(this, Ss)[Ss] && (0, qn.c)(this, ws)[ws]((0, qn.c)(this, Ss)[Ss])
    }

    function eI() {
      return Un({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var DD, ED;
          return null !== (DD = null === (ED = (0, qn.c)(this, ys)[ys]) || void 0 === ED ? void 0 : ED.seconds) && void 0 !== DD ? DD : 0
        },
        trapped: () => (0, qn.c)(this, cs)[cs],
        busy: () => (0, qn.c)(this, Ps)[Ps](),
        loadInFlight: () => (0, qn.c)(this, vs)[vs],
        ZC: () => (0, qn.c)(this, ks)[ks],
        unload: () => {
          (0, qn.c)(this, fs)[fs]()
        },
        load: () => (0, qn.c)(this, rs)[rs]("recycle")
      })
    }

    function bI(DD, ED) {
      (0, qn.c)(this, Fs)[Fs] ? (0, qn.c)(this, Fs)[Fs].push([DD, ED]): (0, qn.c)(this, Zs)[Zs](((aD, cD) => {
        const mD = aD.yED(ED.length);
        0 !== mD && (new Uint8Array(cD.buffer, mD, ED.length).set(ED), aD.command(DD, ED.length))
      }))
    }

    function WI() {
      (0, qn.c)(this, ns)[ns]++, (0, qn.c)(this, us)[us] = !1, (0, qn.c)(this, Rs)[Rs]("Dy"), (0, qn.c)(this, Ws)[Ws].stop(), this.deps.core.P_(0), (0, qn.c)(this, hs)[hs](), (0, qn.c)(this, cs)[cs] || ((0, qn.c)(this, Ds)[Ds] = null, this.deps.unload()), (0, qn.c)(this, ls)[ls]()
    }

    function wI() {
      (0, qn.c)(this, ms)[ms] = !1, this.deps.busyOrModuleChanged()
    }

    function MI() {
      (0, qn.c)(this, Zs)[Zs]((DD => {
        DD.free()
      })), (0, qn.c)(this, Es)[Es] = null, (0, qn.c)(this, as)[as] = null, (0, qn.c)(this, bs)[bs] = null
    }

    function AI() {
      var DD;
      const ED = this.deps.coreBuffer();
      return (null === (DD = (0, qn.c)(this, Vs)[Vs]) || void 0 === DD ? void 0 : DD.buffer) !== ED && ((0, qn.c)(this, Vs)[Vs] = new Uint8Array(ED)), (0, qn.c)(this, Vs)[Vs]
    }

    function PI() {
      var DD;
      const ED = this.deps.coreBuffer();
      return (null === (DD = (0, qn.c)(this, es)[es]) || void 0 === DD ? void 0 : DD.buffer) !== ED && ((0, qn.c)(this, es)[es] = new Uint32Array(ED, 0, ED.byteLength >>> 2)), (0, qn.c)(this, es)[es]
    }

    function NI(DD) {
      var ED;
      const aD = DD.buffer;
      return (null === (ED = (0, qn.c)(this, bs)[bs]) || void 0 === ED ? void 0 : ED.buffer) !== aD && ((0, qn.c)(this, bs)[bs] = new Uint8Array(aD)), (0, qn.c)(this, bs)[bs]
    }
    async function GI(DD) {
      await this.deps.staleOr(DD, (() => {
        this.deps.failed(pn)
      }))
    }

    function tI(DD) {
      const ED = (0, qn.c)(this, Es)[Es],
        aD = (0, qn.c)(this, as)[as];
      if (ED && aD) return (0, qn.c)(this, Os)[Os]((() => DD(ED, aD)))
    }

    function KI(DD) {
      if (!(0, qn.c)(this, cs)[cs]) try {
        return DD()
      } catch (ED) {
        if (!(0, qn.c)(this, ds)[ds](ED)) throw ED;
        return
      }
    }

    function HI(DD) {
      return DD instanceof WebAssembly.RuntimeError && ((0, qn.c)(this, cs)[cs] = !0, (0, qn.c)(this, Es)[Es] = null, (0, qn.c)(this, as)[as] = null, (0, qn.c)(this, bs)[bs] = null, (0, qn.c)(this, Ds)[Ds] = null, (0, qn.c)(this, Cs)[Cs] = null, (0, qn.c)(this, ls)[ls](), (0, qn.c)(this, Rs)[Rs]("trapped"), this.deps.core.P_(0), (0, qn.c)(this, Ws)[Ws].stop(), this.deps.crash(this.deps.markTrapped(DD)), this.deps.failed(gn), !0)
    }
    var QI = aD(55094);
    const rI = new Map([
      ["skyblock", () => aD.e(70).then((() => aD(66253)))]
    ]);

    function qI(DD) {
      const ED = rI.get(DD);
      return ED ? ED().then((() => {
        const ED = (0, QI.e)(DD);
        if (!ED) throw new Error(`${DD}'s replay hook module registered no hook`);
        return ED
      })) : null
    }
    class BI {
      constructor(DD) {
        this.deps = DD, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(DD) {
        if (this.pending.clear(), DD === this.game && null !== this.hook) return void(this.all = !0);
        const ED = ++this.generation;
        this.game = DD, this.hook = null, this.all = !1;
        const aD = this.deps.loadHook(DD);
        null === aD || void 0 === aD || aD.then((DD => {
          ED === this.generation && (this.hook = DD, this.all = !0)
        }), (DD => {
          ED === this.generation && this.deps.onError(DD)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(DD) {
        null === this.hook || this.all || this.pending.set(DD, !0)
      }
      entityInfoChanged(DD) {
        null === this.hook || this.all || this.pending.has(DD) || this.pending.set(DD, !1)
      }
      flush(DD) {
        const {
          hook: ED
        } = this;
        if (null === ED || !DD || !this.all && 0 === this.pending.size) return;
        const aD = this.deps.cmd();
        if (null === aD) return;
        const {
          api: cD
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: DD,
            count: ED
          } = aT(cD, this.ids);
          this.ids = DD;
          for (let aD = 0; aD < ED; aD++) this.pending.set(DD[aD], !0)
        }
        const mD = this.ids = cT(this.ids, this.pending.size);
        let kD = 0;
        for (const sD of this.pending.keys()) mD[kD++] = sD;
        const TD = [],
          vD = mT(cD, mD, kD, ((DD, ED) => {
            null !== ED && TD.push({
              serverId: DD,
              info: ED,
              spawned: !0 === this.pending.get(DD)
            })
          }));
        if (vD) {
          this.pending.clear();
          for (const {
              serverId: DD,
              info: cD,
              spawned: mD
            }
            of TD) try {
            ED(cD, {
              setFacingTolerance: ED => {
                null === ED && mD || Ak(aD, DD, ED) || this.pending.set(DD, mD)
              }
            })
          } catch (nD) {
            this.deps.onError(nD)
          }
        }
      }
    }
    var JI = (0, Bn.c)("bindings"),
      RI = (0, Bn.c)("module"),
      XI = (0, Bn.c)("memory"),
      oI = (0, Bn.c)("trapped"),
      LI = (0, Bn.c)("generation"),
      xI = (0, Bn.c)("loading"),
      iI = (0, Bn.c)("lend"),
      zI = (0, Bn.c)("givenUp"),
      fI = (0, Bn.c)("afterSave"),
      lI = (0, Bn.c)("opens"),
      hI = (0, Bn.c)("saveAskedAt"),
      YI = (0, Bn.c)("unload"),
      UI = (0, Bn.c)("dropModule"),
      pI = (0, Bn.c)("loadFailed"),
      gI = (0, Bn.c)("saveReadsBody"),
      ZI = (0, Bn.c)("command"),
      OI = (0, Bn.c)("call"),
      dI = (0, Bn.c)("guard"),
      Du = (0, Bn.c)("trapOn");
    class Eu {
      constructor(DD) {
        this.deps = DD, Object.defineProperty(this, Du, {
          value: su
        }), Object.defineProperty(this, dI, {
          value: nu
        }), Object.defineProperty(this, OI, {
          value: vu
        }), Object.defineProperty(this, ZI, {
          value: Tu
        }), Object.defineProperty(this, gI, {
          get: ku,
          set: void 0
        }), Object.defineProperty(this, pI, {
          value: mu
        }), Object.defineProperty(this, UI, {
          value: cu
        }), Object.defineProperty(this, YI, {
          value: au
        }), Object.defineProperty(this, JI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, oI, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, LI, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, xI, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, iI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lI, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, hI, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, qn.c)(this, RI)[RI] && null === (0, qn.c)(this, fI)[fI]
      }
      async open(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, qn.c)(this, oI)[oI]) return jD.Ad.ModuleTrap;
        let cD = (0, qn.c)(this, JI)[JI];
        if (!cD) {
          const DD = (0, qn.c)(this, LI)[LI];
          (0, qn.c)(this, xI)[xI]++;
          try {
            cD = await this.deps.load()
          } catch (kD) {
            return (0, qn.c)(this, xI)[xI]--, DD !== (0, qn.c)(this, LI)[LI] ? "stopped" : (0, qn.c)(this, pI)[pI](kD, ED)
          }
          if ((0, qn.c)(this, xI)[xI]--, DD !== (0, qn.c)(this, LI)[LI]) return (0, qn.c)(this, JI)[JI] || 0 !== (0, qn.c)(this, xI)[xI] || (0, qn.c)(this, oI)[oI] || this.deps.unload(), "stopped";
          if ((0, qn.c)(this, oI)[oI]) return jD.Ad.ModuleTrap;
          const aD = cD.o_(),
            mD = this.deps.core.L_();
          if (aD !== mD) return (0, qn.c)(this, pI)[pI](new Error(`replay port version ${aD}, the core's ${mD}`), ED);
          (0, qn.c)(this, JI)[JI] = cD
        }
        if (!(0, qn.c)(this, RI)[RI]) {
          const DD = cD;
          if (!(0, qn.c)(this, dI)[dI]((() => {
              (0, qn.c)(this, RI)[RI] = new DD.VED, (0, qn.c)(this, XI)[XI] = DD.eED()
            }))) return jD.Ad.ModuleTrap
        }
        let mD = !1;
        return (0, qn.c)(this, OI)[OI](((ED, cD) => {
          null !== (0, qn.c)(this, fI)[fI] && ED.step(0, 0);
          const kD = ED.stage(DD.length);
          0 !== kD && (new Uint8Array(cD.buffer, kD, DD.length).set(DD), ED.open(), null !== aD && ED.bED(aD), (0, qn.c)(this, zI)[zI] = (0, qn.c)(this, iI)[iI], (0, qn.c)(this, fI)[fI] = null, (0, qn.c)(this, lI)[lI]++, mD = !0)
        })) ? mD ? "opening" : jD.Ad.TooLarge : jD.Ad.ModuleTrap
      }
      beforeFrame(DD) {
        const ED = (0, qn.c)(this, RI)[RI],
          aD = (0, qn.c)(this, XI)[XI];
        if (!ED || !aD || null !== (0, qn.c)(this, fI)[fI]) return;
        const {
          core: cD
        } = this.deps, mD = cD.J_(DD);
        if (mD < 0) return;
        const kD = Math.floor(mD);
        let TD, vD;
        try {
          TD = ED.step(kD, mD - kD), vD = ED.CED()
        } catch (sD) {
          return void(0, qn.c)(this, Du)[Du](sD)
        }
        const nD = cD.M_(1, TD);
        if (0 === nD) {
          const DD = (0, qn.c)(this, OI)[OI]((DD => {
            DD.close()
          }));
          if (!DD) return;
          return (0, qn.c)(this, gI)[gI] ? (0, qn.c)(this, fI)[fI] = "drop" : (0, qn.c)(this, UI)[UI](), void cD.B_(jD.Ad.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), nD, TD).set(new Uint8Array(aD.buffer, vD, TD))
      }
      follow(DD) {
        (0, qn.c)(this, ZI)[ZI]((ED => {
          ED.bED(DD)
        }))
      }
      play() {
        (0, qn.c)(this, ZI)[ZI]((DD => {
          DD.play()
        }))
      }
      pause() {
        (0, qn.c)(this, ZI)[ZI]((DD => {
          DD.pause()
        }))
      }
      seek(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, qn.c)(this, ZI)[ZI]((aD => {
          aD.seek(DD, ED)
        }))
      }
      setMark(DD, ED) {
        return (0, qn.c)(this, ZI)[ZI]((aD => {
          aD.WED(DD, ED)
        }))
      }
      addKeyframe(DD, ED) {
        return (0, qn.c)(this, ZI)[ZI]((aD => {
          aD.wED(DD[0], DD[1], DD[2], ED[0], ED[1], ED[2])
        }))
      }
      setKeyframe(DD, ED) {
        return (0, qn.c)(this, ZI)[ZI]((aD => {
          aD.MED(DD, ED)
        }))
      }
      moveKeyframe(DD, ED) {
        return (0, qn.c)(this, ZI)[ZI]((aD => {
          aD.PED(DD, ED)
        }))
      }
      deleteKeyframes(DD, ED) {
        return (0, qn.c)(this, ZI)[ZI]((aD => {
          aD.NED(DD, ED)
        }))
      }
      crop(DD, ED) {
        return null === (0, qn.c)(this, iI)[iI] && (0, qn.c)(this, ZI)[ZI]((aD => {
          aD.crop(DD, ED)
        }))
      }
      beginSave() {
        const DD = (0, qn.c)(this, hI)[hI];
        if ((0, qn.c)(this, hI)[hI] = null, null !== DD && DD !== (0, qn.c)(this, lI)[lI]) return null;
        let ED = 0,
          aD = null;
        if ((0, qn.c)(this, OI)[OI](((DD, cD) => {
            ED = DD.save(), 0 !== ED && (aD = new Uint8Array(cD.buffer, DD.GED(), DD.tED()).slice())
          })), 0 === ED || !aD) return null;
        const cD = {
          headLen: ED,
          editState: aD,
          givenUp: () => (0, qn.c)(this, zI)[zI] === cD,
          head: (DD, ED) => {
            if ((0, qn.c)(this, iI)[iI] !== cD || !(0, qn.c)(this, gI)[gI]) return null;
            let aD = null;
            return (0, qn.c)(this, OI)[OI](((cD, mD) => {
              const kD = cD.KED();
              0 !== kD && DD >= 0 && ED >= 0 && DD + ED <= kD && (aD = new Uint8Array(mD.buffer, cD.QED() + DD, ED))
            })), aD
          },
          end: () => {
            if ((0, qn.c)(this, iI)[iI] !== cD) return;
            (0, qn.c)(this, iI)[iI] = null, (0, qn.c)(this, zI)[zI] = null, (0, qn.c)(this, OI)[OI]((DD => {
              DD.rED()
            }));
            const DD = (0, qn.c)(this, fI)[fI];
            (0, qn.c)(this, fI)[fI] = null, "unload" === DD ? (0, qn.c)(this, YI)[YI]() : "drop" === DD && (0, qn.c)(this, UI)[UI]()
          }
        };
        return (0, qn.c)(this, iI)[iI] = cD, cD
      }
      askSave() {
        (0, qn.c)(this, hI)[hI] = (0, qn.c)(this, lI)[lI]
      }
      setSpeed(DD) {
        (0, qn.c)(this, ZI)[ZI]((ED => {
          ED.qED(DD)
        }))
      }
      setCameraMode(DD) {
        (0, qn.c)(this, ZI)[ZI]((ED => {
          ED.JED(DD)
        }))
      }
      close() {
        (0, qn.c)(this, ZI)[ZI]((DD => {
          DD.close()
        }))
      }
      stop() {
        (0, qn.c)(this, LI)[LI]++, (0, qn.c)(this, gI)[gI] && ((0, qn.c)(this, OI)[OI]((DD => {
          DD.close()
        })), (0, qn.c)(this, RI)[RI]) ? (0, qn.c)(this, fI)[fI] = "unload" : (0, qn.c)(this, YI)[YI]()
      }
    }

    function au() {
      (0, qn.c)(this, UI)[UI](), (0, qn.c)(this, oI)[oI] || ((0, qn.c)(this, JI)[JI] = null, this.deps.unload())
    }

    function cu() {
      (0, qn.c)(this, OI)[OI]((DD => {
        DD.free()
      })), (0, qn.c)(this, RI)[RI] = null, (0, qn.c)(this, XI)[XI] = null
    }
    async function mu(DD, ED) {
      return await this.deps.staleOr(DD, (() => {}), {
        beforeReload: ED
      }) ? "reloading" : jD.Ad.ModuleLoad
    }

    function ku() {
      return null !== (0, qn.c)(this, iI)[iI] && (0, qn.c)(this, zI)[zI] !== (0, qn.c)(this, iI)[iI]
    }

    function Tu(DD) {
      return null === (0, qn.c)(this, fI)[fI] && (0, qn.c)(this, OI)[OI](DD)
    }

    function vu(DD) {
      const ED = (0, qn.c)(this, RI)[RI],
        aD = (0, qn.c)(this, XI)[XI];
      return !(!ED || !aD) && (0, qn.c)(this, dI)[dI]((() => {
        DD(ED, aD)
      }))
    }

    function nu(DD) {
      if ((0, qn.c)(this, oI)[oI]) return !1;
      try {
        return DD(), !0
      } catch (ED) {
        return (0, qn.c)(this, Du)[Du](ED), !1
      }
    }

    function su(DD) {
      if (!(DD instanceof WebAssembly.RuntimeError)) throw DD;
      (0, qn.c)(this, oI)[oI] = !0, (0, qn.c)(this, RI)[RI] = null, (0, qn.c)(this, XI)[XI] = null, (0, qn.c)(this, JI)[JI] = null, this.deps.crash(this.deps.markTrapped(DD)), this.deps.core.B_(jD.Ad.ModuleTrap)
    }
    var Iu = aD(10294),
      uu = aD(45190);
    const yu = "[bloxd-wasm-client]";
    const Su = String(nn);

    function Cu(DD) {
      return null === DD || DD === Su ? void 0 : DD
    }

    function Fu(DD) {
      var ED, aD, cD, mD, kD, TD, vD;
      switch (DD.what) {
        case jD.Jd.FlyingText: {
          let ED;
          try {
            ED = JSON.parse(DD.contentJson)
          } catch (sD) {
            return void console.warn(`${yu} a replay's flying text isn't JSON`, sD)
          }
          nD.l.Ou("forceFlyingMiddleMessage", {
            content: ED,
            Ka: DD.Ka,
            angle: DD.angle,
            Ha: DD.Ha
          });
          break
        }
        case jD.Jd.PlayerKilled:
          (0, uu.e)({
            kind: "killed",
            body: {
              deadEId: null !== (ED = Cu(DD.dead)) && void 0 !== ED ? ED : "",
              killerEId: Cu(DD.killer),
              withItem: null !== (aD = DD.withItem) && void 0 !== aD ? aD : "",
              killstreak: DD.killstreak
            }
          });
          break;
        case jD.Jd.Killfeed:
          (0, uu.e)({
            kind: "custom",
            body: {
              killer: {
                eId: Cu(DD.killerId),
                name: null !== (cD = DD.killerName) && void 0 !== cD ? cD : void 0,
                colour: null !== (mD = DD.killerColour) && void 0 !== mD ? mD : void 0
              },
              victim: {
                eId: Cu(DD.victimId),
                name: null !== (kD = DD.victimName) && void 0 !== kD ? kD : void 0,
                colour: null !== (TD = DD.victimColour) && void 0 !== TD ? TD : void 0
              },
              withItem: null !== (vD = DD.withItem) && void 0 !== vD ? vD : ""
            }
          })
      }
    }
    const ju = "[bloxd-wasm-client]";

    function Vu(DD) {
      if (void 0 === DD || null === DD || "" === DD) return null;
      const ED = Number(DD);
      return Number.isInteger(ED) && ED > nn && ED <= 2147483647 ? ED : null
    }

    function eu(DD) {
      return {
        id: Vu(DD.eId),
        name: "string" === typeof DD.name ? DD.name : null,
        colour: "string" === typeof DD.colour ? DD.colour : null
      }
    }

    function bu(DD) {
      const ED = (0, en.j)(IT.bd.PlayerKilled, (ED => {
          var aD, cD;
          const mD = (0, Vn.j)(ED);
          if (!(0, Vn.d)(mD)) return;
          const {
            deadEId: kD,
            killerEId: TD,
            withItem: vD,
            killstreak: nD
          } = mD;
          DD.recordPlayerKilled(null !== (aD = Vu(kD)) && void 0 !== aD ? aD : nn, null !== (cD = Vu(TD)) && void 0 !== cD ? cD : nn, "number" === typeof nD ? nD : 0, "string" === typeof vD ? vD : "")
        })),
        aD = (0, en.j)(IT.bd.CustomKillfeed, (ED => {
          const aD = (0, Vn.j)(ED);
          if (!(0, Vn.d)(aD) || !(0, Vn.d)(aD.killer) || !(0, Vn.d)(aD.victim)) return;
          const {
            killer: cD,
            victim: mD,
            withItem: kD
          } = aD;
          DD.recordKillfeed(eu(cD), eu(mD), "string" === typeof kD ? kD : null)
        }));
      return () => {
        ED(), aD()
      }
    }

    function Wu(DD) {
      let ED = null;
      const aD = () => {
        const {
          enableClipping: aD,
          clipDurationSeconds: cD
        } = lc.d.get("clientEscMenuOptions"), mD = `${aD}:${cD}`;
        mD !== ED && (ED = mD, DD.recorder.setPrefs(aD, cD))
      };
      return aD(), (0, nD.m)("appManagerUpdated|clientEscMenuOptions", aD)
    }

    function wu(DD) {
      return !0 === DD.get("canRecordReplays")
    }

    function Mu(DD) {
      return !1 === DD.get("canRecordReplays")
    }
    const Au = "replayModule",
      Pu = "recorderModule",
      Nu = 64 << 20;

    function Gu(DD, ED, aD) {
      return function() {
        return DD.isStopped ? aD : ED(...arguments)
      }
    }
    const tu = {
      open: () => Promise.reject(new Error(Zv.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Ku() {
      return aD.e(92).then((() => aD(66231)))
    }

    function Hu(DD) {
      (0, Zv.i)({
        text: DD,
        type: "Error"
      })
    }
    class Qu {
      constructor(DD) {
        this.deps = DD, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: ED,
          api: cD,
          core: mD
        } = DD, kD = () => DD.memory().buffer, vD = () => ED.isStopped ? null : ED.rings.cmd, nD = Gu(ED, ((DD, ED) => mD.M_(DD, ED)), 0), sD = () => mD.L_();
        let ID = null;
        this.replay = new Eu({
          core: {
            J_: Gu(ED, (DD => mD.J_(DD)), -1),
            M_: nD,
            L_: sD,
            B_: Gu(ED, (DD => {
              mD.B_(DD)
            }), void 0)
          },
          coreBuffer: kD,
          load: async () => (ID = await aD.e(93).then((() => aD(66245))), ID.loadReplayModule()),
          unload: () => {
            var DD;
            null === (DD = ID) || void 0 === DD || DD.unloadReplayModule()
          },
          markTrapped: DD => ID ? ID.markReplayTrapped(DD) : new Error(String(DD)),
          staleOr: (ED, aD, cD) => DD.staleOr(Au, ED, aD, cD),
          crash: ED => {
            DD.reportFault(Au, ED)
          }
        });
        let uD = null;
        const yD = () => {
          var DD, ED;
          return null !== (DD = null === (ED = uD) || void 0 === ED ? void 0 : ED.recorderMemoryBytes()) && void 0 !== DD ? DD : 0
        };
        this.recorder = new DI({
          core: {
            P_: Gu(ED, (DD => mD.P_(DD)), 0),
            N_: Gu(ED, (DD => mD.N_(DD)), 0),
            M_: nD,
            L_: sD
          },
          coreCommand: (DD, ED) => {
            var aD, cD;
            return null !== (aD = null === (cD = vD()) || void 0 === cD ? void 0 : cD.writeCmd(DD, 0, ED)) && void 0 !== aD && aD
          },
          coreBuffer: kD,
          load: async () => (uD = await Ku(), uD.loadRecorderModule()),
          prefetch: () => {
            Ku().then((DD => DD.prefetchRecorderModule())).catch((DD => {
              console.warn(`${ju} the recorder module didn't prefetch, so a save loads it:`, DD)
            }))
          },
          unload: () => {
            var DD;
            null === (DD = uD) || void 0 === DD || DD.unloadRecorderModule()
          },
          markTrapped: DD => uD ? uD.markRecorderTrapped(DD) : new Error(String(DD)),
          memoryBytes: yD,
          staleOr: (ED, aD) => DD.staleOr(Pu, ED, aD),
          crash: ED => {
            DD.reportFault(Pu, ED)
          },
          allowed: () => wu(DD.options),
          loadsAhead: () => !Mu(DD.options) && (0, Dn.c)(),
          loaded: (DD, ED, aD) => {
            (0, Uv.T)({
              cause: DD,
              phase: ED,
              ms: aD
            })
          },
          failed: DD => {
            this.runtime.recorder.stopped(), Hu(DD)
          },
          events: (DD, ED) => {
            this.runtime.recorderEvents(DD, ED)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Hu,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            FD()
          }
        });
        const SD = new vn({
          core: {
            EDD: Gu(ED, (DD => mD.EDD(DD)), 0),
            r_: Gu(ED, (() => {
              mD.r_()
            }), void 0),
            RC: Gu(ED, (() => mD.RC()), 0),
            R_: Gu(ED, (() => mD.R_()), 0)
          },
          buffer: kD,
          apiView: () => cD.apiView,
          cmd: vD,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new BI({
          api: cD,
          cmd: vD,
          loadHook: qI,
          onError: DD => {
            console.warn(`${ju} the recorded game's replay hooks:`, DD)
          }
        });
        let CD = null;
        const FD = () => {
            var DD;
            const ED = (0, En.g)(jD.recorder.current, this.recorder.busy, yD()),
              aD = null !== (DD = null === ED || void 0 === ED ? void 0 : ED.recState) && void 0 !== DD ? DD : null;
            aD !== CD && (CD = aD, (0, dv.Z)())
          },
          jD = new jn({
            client: SD,
            buffer: kD,
            setHoldDraws: DD => {
              ED.setHoldDraws(DD)
            },
            notify: Zv.i,
            onRecorderState: () => {
              var DD;
              null === (DD = (0, En.m)()) || void 0 === DD || DD.recorderChanged(), FD()
            },
            onViewerChange: () => {
              var DD;
              null === (DD = (0, En.m)()) || void 0 === DD || DD.viewerChanged()
            },
            onReplayOption: ED => {
              ! function(DD, ED) {
                var aD, cD;
                const mD = IT.gc[ED.key];
                if (void 0 === mD) return;
                let kD = null !== (aD = ED.value) && void 0 !== aD ? aD : JSON.parse(JSON.stringify(null !== (cD = Iu.b[mD]) && void 0 !== cD ? cD : null));
                if (null !== ED.value && ED.key < IT.Gc.Environment && "string" === typeof kD) try {
                  kD = JSON.parse(kD)
                } catch (TD) {
                  return void console.warn(`${yu} a replay's ${mD} isn't JSON`, TD)
                }
                DD.applyNewClientOptions({
                  [mD]: kD
                })
              }(DD.options, ED)
            },
            onReplayUiEvent: Fu,
            onReplayOpened: ED => {
              this.entityHooks.opened((0, TD.Gb)(ED)), DD.replayShaderPack(ED)
            },
            meshPending: () => {
              var DD, aD;
              return null !== (DD = null === (aD = ED.lastHeader) || void 0 === aD ? void 0 : aD.renderPending) && void 0 !== DD ? DD : 0
            },
            viewerOpen: Ov.d,
            download: DD => {
              (0, pv.o)(DD)
            },
            canDownload: pv.k
          });
        this.runtime = jD, cD.replay = jD.sink, (0, En.z)(jD, {
          memoryBytes: yD,
          busy: () => this.recorder.busy
        });
        const VD = new wn({
          live: () => {
            var DD;
            return !ED.isStopped && !0 === (null === (DD = jD.currentViewer) || void 0 === DD ? void 0 : DD.inPlayback)
          },
          cmd: vD,
          dragScale: Qn
        });
        var eD, bD, WD;
        this.freecam = VD, (0, En.y)(VD), this.recordedOptions = function(DD, ED) {
          const aD = IT.gc,
            cD = aD.map(((aD, cD) => ED.subscribe(aD, (ED => {
              DD.setOption(cD, ED)
            }))));
          return {
            sendAll() {
              DD.setAllOptions(aD.map((DD => ED.get(DD))))
            },
            stop() {
              for (const DD of cD) DD()
            }
          }
        }(jD.recorder, DD.options), this.stops = [(0, wT.n)((DD => {
          VD.flush();
          try {
            this.replay.beforeFrame(DD)
          } catch (ED) {
            this.deps.reportFault("replayFrame", ED)
          }
        })), (0, wT.E)(((DD, ED) => {
          try {
            this.recorder.afterFrame(), ED && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (aD) {
            this.deps.reportFault("recorderFrame", aD)
          }
          try {
            jD.afterFrame(DD)
          } catch (aD) {
            this.deps.reportFault("replayRuntime", aD)
          }
        })), Wu(jD), (eD = DD.options, bD = () => {
          this.recorder.gateOpened()
        }, WD = () => {
          this.recorder.gateClosed()
        }, eD.subscribe("canRecordReplays", (() => {
          wu(eD) ? bD() : Mu(eD) && WD()
        }))), () => {
          this.recordedOptions.stop()
        }, bu(jD.recorder), (0, bn.h)((DD => {
          let {
            action: ED,
            down: aD
          } = DD;
          var cD;
          aD && (null === (cD = (0, En.m)()) || void 0 === cD || cD.keyDown(ED))
        }))];
        const wD = () => {
          const DD = jD.currentViewer;
          return !0 === (null === DD || void 0 === DD ? void 0 : DD.isOpen) ? DD : null
        };
        (0, gv.h)({
          open: (DD, ED) => this.open(DD, ED),
          replayKey: () => {
            var DD, ED;
            return null !== (DD = null === (ED = wD()) || void 0 === ED ? void 0 : ED.id) && void 0 !== DD ? DD : null
          },
          maxBytes: Nu,
          saveRefusal: () => {
            var DD, ED;
            return null !== (DD = null === (ED = wD()) || void 0 === ED ? void 0 : ED.saveRefusal) && void 0 !== DD ? DD : null
          },
          encode: () => {
            var DD, ED;
            return null !== (DD = null === (ED = wD()) || void 0 === ED ? void 0 : ED.save()) && void 0 !== DD ? DD : Promise.resolve(null)
          },
          fileHandle: () => {
            var DD, ED;
            return null !== (DD = null === (ED = jD.currentViewer) || void 0 === ED ? void 0 : ED.fileHandle) && void 0 !== DD ? DD : null
          },
          markSaved: (DD, ED) => {
            var aD;
            null === (aD = jD.currentViewer) || void 0 === aD || aD.markSaved(DD, ED)
          }
        })
      }
      netEvent(DD) {
        if ("connection" === DD.type)
          if (DD.phase === jD.S.Activated) {
            this.activeConn = DD.conn;
            const ED = this.deps.sessionInfo(DD.conn);
            null !== ED && (this.runtime.activated({
              lobbyType: (0, rD.n)(ED.lobbyName),
              gameNameWithVariation: ED.gameNameWithVariation,
              lobbyName: ED.lobbyName
            }), this.recordedOptions.sendAll())
          } else DD.phase !== jD.S.Left && DD.phase !== jD.S.Closed || DD.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const DD of this.stops) DD();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, En.r)() === this.runtime && (0, En.z)(null), (0, En.n)() === this.freecam && (0, En.y)(null), (0, gv.h)(tu), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(DD, ED) {
        const {
          running: aD
        } = this.deps;
        if (aD.isStopped) throw new Error(Zv.b.coreStopped.text);
        if (DD.byteLength > Nu) throw new Error(Zv.b.cantOpen.text);
        const cD = performance.now();
        let mD;
        try {
          mD = await async function(DD) {
            const ED = await DD.loadViewer();
            return ED.inPlayback || (0, wT.I)().leaveGame(null), ED
          }(this.runtime)
        } catch (kD) {
          throw console.warn(`${ju} the replay viewer didn't load`, kD), new Error(Zv.b.viewerLoadFailed.text)
        }
        if (aD.isStopped) throw new Error(Zv.b.coreStopped.text);
        await mD.open(DD, ED), (0, Uv.U)(performance.now() - cD)
      }
    }
    var ru = aD(42386),
      qu = aD(42456),
      Bu = aD(45070),
      Ju = aD(45155),
      Ru = aD(4148),
      Xu = aD(45094);
    class ou extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class Lu extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${Bu.c} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function xu(DD) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const ED = URL.createObjectURL(new Blob([DD], {
        type: "text/javascript"
      }));
      let aD;
      try {
        aD = new Worker(ED)
      } catch (cD) {
        throw URL.revokeObjectURL(ED), cD
      }
      return {
        worker: aD,
        stop: () => {
          aD.terminate(), URL.revokeObjectURL(ED)
        }
      }
    }
    const iu = new class {
        constructor() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xu;
          this.start = DD, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(DD, ED) {
          return new Promise(((aD, cD) => {
            let mD;
            try {
              var kD;
              mD = null !== (kD = this.running) && void 0 !== kD ? kD : this.started()
            } catch (nD) {
              return void cD(nD)
            }
            const TD = this.nextJob++;
            this.jobs.set(TD, {
              resolve: aD,
              reject: cD
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const vD = DD.slice();
            mD.worker.postMessage({
              job: TD,
              png: vD.buffer,
              maxSide: ED
            }, [vD.buffer])
          }))
        }
        started() {
          const DD = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return DD.worker.onmessage = DD => {
            this.answered(DD.data)
          }, DD.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, DD.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = DD, DD
        }
        answered(DD) {
          const ED = null !== DD && void 0 !== DD ? DD : {},
            aD = "number" === typeof ED.job ? this.jobs.get(ED.job) : void 0;
          if (void 0 === aD) return;
          this.jobs.delete(ED.job);
          const {
            width: cD,
            height: mD,
            texels: kD
          } = ED;
          "number" === typeof cD && "number" === typeof mD && kD instanceof Uint8Array && kD.length === cD * mD && cD > 0 ? aD.resolve({
            texels: kD,
            width: cD,
            height: mD
          }) : aD.reject(new Error("string" === typeof ED.error ? ED.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(DD) {
          const ED = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const aD = [...this.jobs.values()];
          this.jobs.clear();
          for (const cD of aD) cD.reject(null !== DD && void 0 !== DD ? DD : new Error("the R8 texels worker stopped"));
          null === ED || void 0 === ED || ED.stop()
        }
      },
      zu = {
        takes: Bu.C,
        decode: (DD, ED) => iu.decode(DD, ED),
        register: DD => {
          let {
            texels: ED,
            width: aD,
            height: cD
          } = DD;
          return (0, Bu.t)(ED, aD, cD)
        }
      },
      fu = new Set;

    function lu(DD, ED) {
      const aD = ED instanceof Error ? ED.message : String(ED);
      !fu.has(aD) && fu.size < 4 && (fu.add(aD), console.warn(`skyTexels: ${DD} didn't decode to R8 texels; the stars load as bitmaps`, ED))
    }
    const hu = [1e3, 3e3, 9e3];
    class Yu {
      constructor(DD) {
        this.host = DD, this.sets = new Map, this.table = [], this.generation = 0, this.ZC = !1
      }
      onEvent(DD) {
        const ED = function(DD) {
          if (DD.byteLength !== jD.Td) return null;
          const ED = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
          return {
            want: ED.getUint16(0, !0),
            release: ED.getUint16(2, !0)
          }
        }(DD);
        ED && !this.ZC && (ED.release !== jD.Wd && this.release(ED.release), ED.want !== jD.Wd && this.want(ED.want))
      }
      reset(DD) {
        if (!this.ZC) {
          for (const [DD, ED] of this.sets) "ready" === ED.state && this.releaseAll(ED.distinct), this.sets.delete(DD);
          this.table = DD, this.generation++
        }
      }
      dispose() {
        if (this.ZC) return;
        this.ZC = !0, this.generation++, this.table = [];
        const DD = [...this.sets.values()];
        this.sets.clear();
        let ED = null;
        for (const cD of DD)
          for (const DD of "ready" === cD.state ? cD.distinct : []) try {
            this.host.JY(DD)
          } catch (aD) {
            ED ??= {
              error: aD
            }
          }
        if (ED) throw ED.error
      }
      isReady(DD) {
        var ED;
        return "ready" === (null === (ED = this.sets.get(DD)) || void 0 === ED ? void 0 : ED.state)
      }
      want(DD) {
        const ED = this.sets.get(DD);
        if ("loading" === (null === ED || void 0 === ED ? void 0 : ED.state)) return ED.wanted = !0, void this.capAnswer(DD, ED);
        if ("ready" === (null === ED || void 0 === ED ? void 0 : ED.state)) return void this.host.sendReady(pu(DD, ED.images, ED.size));
        const aD = this.table[DD];
        if (!aD || 1 !== aD.urls.length && aD.urls.length !== IT.Wc.CubeFaces) return this.host.sendReady(gu(DD)), void this.host.onLoadFailed(DD, "", new Error(`no image set ${DD}`));
        const cD = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(DD, cD), this.load(DD, aD, cD, this.generation, 0), this.capAnswer(DD, cD)
      }
      capAnswer(DD, ED) {
        this.host.wait(4e3, (() => {
          this.sets.get(DD) === ED && ED.wanted && this.host.sendReady(gu(DD))
        }))
      }
      load(DD, ED, aD, cD, mD) {
        const kD = [...new Set(ED.urls)];
        Promise.allSettled(kD.map((DD => this.host.loadImage(DD, ED)))).then((TD => {
          const vD = TD.flatMap((DD => "fulfilled" === DD.status ? [DD.value] : [])),
            nD = cD === this.generation && this.sets.get(DD) === aD,
            sD = TD.findIndex((DD => "rejected" === DD.status));
          if (!nD || !aD.wanted) return this.ZC ? void this.releaseAfterDispose(vD.map(Uu)) : (this.releaseAll(vD.map(Uu)), void(nD && this.sets.delete(DD)));
          sD < 0 ? this.loaded(DD, ED, kD, vD) : (this.releaseAll(vD.map(Uu)), this.host.sendReady(gu(DD)), mD < hu.length ? this.host.wait(hu[mD], (() => {
            cD === this.generation && this.sets.get(DD) === aD && (aD.wanted ? this.load(DD, ED, aD, cD, mD + 1) : this.sets.delete(DD))
          })) : (this.sets.delete(DD), this.host.onLoadFailed(DD, kD[sD], TD[sD].reason)))
        }))
      }
      loaded(DD, ED, aD, cD) {
        const [mD] = cD, kD = [mD.width, mD.height], TD = cD.every((DD => DD.width === kD[0] && DD.height === kD[1])), vD = ED.urls.length === IT.Wc.CubeFaces;
        if (!TD || kD[0] <= 0 || kD[1] <= 0 || kD[0] > 65535 || kD[1] > 65535 || vD && kD[0] !== kD[1]) {
          this.releaseAll(cD.map(Uu)), this.sets.delete(DD), this.host.sendReady(gu(DD));
          const aD = cD.map((DD => `${DD.width}x${DD.height}`));
          return void this.host.onLoadFailed(DD, ED.urls[0], new Error(`set ${DD}'s images can't make its texture: ${aD.join(", ")}`))
        }
        const nD = ED.urls.map((DD => cD[aD.indexOf(DD)].id)),
          sD = cD.map(Uu);
        this.sets.set(DD, {
          state: "ready",
          images: nD,
          distinct: sD,
          size: kD
        }), this.host.sendReady(pu(DD, nD, kD))
      }
      release(DD) {
        const ED = this.sets.get(DD);
        "loading" === (null === ED || void 0 === ED ? void 0 : ED.state) ? ED.wanted = !1: "ready" === (null === ED || void 0 === ED ? void 0 : ED.state) && (this.releaseAll(ED.distinct), this.sets.delete(DD))
      }
      releaseAll(DD) {
        for (const ED of DD) this.host.JY(ED)
      }
      releaseAfterDispose(DD) {
        for (const ED of DD) try {
          this.host.JY(ED)
        } catch {}
      }
    }

    function Uu(DD) {
      return DD.id
    }

    function pu(DD, ED, aD) {
      const cD = new Uint8Array(IT.Wc.SkyImagesReadyBytes),
        mD = new DataView(cD.buffer);
      return mD.setUint16(0, DD, !0), mD.setUint16(2, ED.length, !0), mD.setUint16(4, aD[0], !0), mD.setUint16(6, aD[1], !0), ED.slice(0, IT.Wc.CubeFaces).forEach(((DD, ED) => {
        mD.setUint32(8 + 4 * ED, DD, !0)
      })), cD
    }

    function gu(DD) {
      const ED = new Uint8Array(IT.Wc.SkyImagesReadyBytes),
        aD = new DataView(ED.buffer);
      return aD.setUint16(0, DD, !0), aD.setUint16(2, IT.Wc.Failed, !0), ED
    }
    const Zu = new class {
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
      request(DD, ED) {
        let {
          downloads: aD = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((cD, mD) => {
          const kD = {
              resolve: cD,
              reject: mD
            },
            TD = this.byKey.get(DD);
          if (void 0 !== TD) {
            var vD;
            const ED = TD.request,
              cD = aD && (null !== (vD = this.olderByKey.get(DD)) && void 0 !== vD ? vD : 0) >= 1;
            if ("waiting" === TD.state || "running" === TD.state || cD) return TD.request = kD, void(null === ED || void 0 === ED || ED.reject(new ou));
            TD.request = null, TD.older = !0, this.countOlder(DD, 1), null === ED || void 0 === ED || ED.reject(new ou)
          }
          const nD = {
            key: DD,
            state: "waiting",
            make: ED,
            request: kD,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(DD, nD), this.waiting.push(nD), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(DD) {
        let ED;
        DD.state = "running", this.inSlots.add(DD), DD.slotTimer = setTimeout((() => {
          DD.slotTimer = null, DD.state = "overdue", this.freeOverdueSlots()
        }), Xu.d), DD.abandonTimer = setTimeout((() => {
          DD.abandonTimer = null, this.leave(DD), DD.state = "abandoned";
          const ED = DD.request;
          DD.request = null, null === ED || void 0 === ED || ED.reject(new Lu), this.freeOverdueSlots()
        }), Bu.c);
        try {
          ED = DD.make()
        } catch (aD) {
          ED = Promise.reject(aD)
        }
        ED.then((ED => {
          this.settle(DD, ED, null)
        }), (ED => {
          this.settle(DD, null, ED)
        }))
      }
      leave(DD) {
        this.inSlots.delete(DD), "hung" === DD.state && this.hung--
      }
      countOlder(DD, ED) {
        var aD;
        const cD = (null !== (aD = this.olderByKey.get(DD)) && void 0 !== aD ? aD : 0) + ED;
        cD > 0 ? this.olderByKey.set(DD, cD) : this.olderByKey.delete(DD)
      }
      freeOverdueSlots() {
        for (const DD of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === DD.state && (this.inSlots.delete(DD), DD.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(DD, ED, aD) {
        for (const kD of [DD.slotTimer, DD.abandonTimer]) null !== kD && clearTimeout(kD);
        DD.slotTimer = null, DD.abandonTimer = null, this.leave(DD), DD.older && this.countOlder(DD.key, -1);
        const cD = this.byKey.get(DD.key);
        cD === DD && this.byKey.delete(DD.key);
        const mD = DD.request;
        if (DD.request = null, null === ED) null === mD || void 0 === mD || mD.reject(aD);
        else if (null !== mD) mD.resolve(ED);
        else if (void 0 !== cD && cD !== DD && null !== cD.request) {
          const aD = cD.request;
          cD.request = null, "waiting" === cD.state && (this.waiting.splice(this.waiting.indexOf(cD), 1), this.byKey.delete(DD.key)), aD.resolve(ED)
        } else ED.close();
        this.freeOverdueSlots()
      }
    };
    async function Ou(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zu;
      const {
        orientation: cD
      } = ED;
      let mD, kD;
      try {
        mD = await (0, Ru.E)(DD)
      } catch (vD) {
        throw new Bu.f("fetch", DD, {
          cause: vD
        })
      }
      if (!0 === ED.r8 && "none" === cD && aD.takes()) {
        const ED = await async function(DD, ED, aD, cD) {
          let mD;
          try {
            mD = await cD.decode(DD, aD)
          } catch (TD) {
            return lu(ED, TD), null
          }
          const kD = cD.register(mD);
          return null === kD ? (lu(ED, new Error("the renderer no longer takes R8 texels")), null) : {
            id: kD,
            width: mD.width,
            height: mD.height
          }
        }(mD, DD, 1024, aD);
        if (null !== ED) return ED
      }
      try {
        kD = await Zu.request({}, (() => Dy(mD, cD)))
      } catch (vD) {
        throw new Bu.f("decode", DD, {
          cause: vD
        })
      }
      const TD = mD.byteLength <= kD.width * kD.height * 4 ? mD : null;
      return {
        id: (0, Bu.r)(kD, null !== TD && void 0 !== TD ? TD : new Uint8Array(0), du(TD, DD, cD), DD),
        width: kD.width,
        height: kD.height
      }
    }

    function du(DD, ED, aD) {
      const cD = {};
      return () => Zu.request(cD, (async () => Dy(null !== DD && void 0 !== DD ? DD : await (0, Ru.E)(ED), aD)), {
        downloads: null === DD
      })
    }
    async function Dy(DD, ED) {
      const aD = new Blob([DD.slice()]);
      let cD = await createImageBitmap(aD, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: ED
      });
      const mD = 1024 / Math.max(cD.width, cD.height);
      if (mD < 1) {
        const DD = cD;
        try {
          cD = await createImageBitmap(DD, {
            resizeWidth: Math.max(1, Math.round(DD.width * mD)),
            resizeHeight: Math.max(1, Math.round(DD.height * mD)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          DD.close()
        }
      }
      return cD
    }
    var Ey = aD(3196),
      ay = aD(39681),
      cy = (aD(944), aD(6678));
    const my = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function ky(DD) {
      return DD.map((DD => DD.replace(my, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Ty = Ey.h.length,
      vy = new Set([...Ey.h, "earth"]);

    function ny(DD) {
      const ED = [],
        aD = [],
        cD = (DD, cD) => {
          if ("custom" === cD.type) {
            aD.push({
              id: DD,
              kind: IT.Wc.KindCustom,
              set: ED.length,
              earth: null
            });
            const mD = [cD.px, cD.py, cD.pz, cD.nx, cD.ny, cD.nz];
            ED.push({
              urls: ky(mD),
              orientation: "none"
            })
          } else aD.push({
            id: DD,
            kind: IT.Wc.KindEarth,
            set: 0,
            earth: cD
          })
        };
      Ey.h.forEach(((ED, aD) => {
        var mD;
        cD(aD, null !== (mD = sy(DD[ED])) && void 0 !== mD ? mD : ay.r[ED])
      }));
      const mD = sy(DD.earth);
      "earth" === (null === mD || void 0 === mD ? void 0 : mD.type) && cD(Ty, mD);
      const kD = new TextEncoder,
        TD = [],
        vD = [];
      for (const [SD, CD] of Object.entries(DD)) {
        const DD = vy.has(SD) ? null : sy(CD);
        if (null === DD) continue;
        const ED = kD.encode(SD);
        ED.length > 255 ? vD.push(`Ignoring texture pack skybox ${SD}, whose name is over 255 bytes`) : TD.length === IT.Wc.MaxAdded ? vD.push(`Ignoring texture pack skybox ${SD}, past the ${IT.Wc.MaxAdded} skies a pack can add`) : (TD.push(ED), cD(IT.Wc.AddedId, DD))
      }
      const nD = ED.length;
      ED.push({
        urls: ay.i.map((DD => ay.m + DD)),
        orientation: "none",
        r8: !0
      }), ED.push({
        urls: [ay.q],
        orientation: "flipY"
      }), ED.push({
        urls: [ay.e],
        orientation: "flipY"
      });
      const sD = IT.Wc.SkyTableHeaderBytes + aD.length * IT.Wc.SkyTableEntryBytes,
        ID = new Uint8Array(sD + TD.reduce(((DD, ED) => DD + 1 + ED.length), 0)),
        uD = new DataView(ID.buffer);
      uD.setUint16(0, nD, !0), uD.setUint16(2, nD + 1, !0), uD.setUint16(4, nD + 2, !0), uD.setUint16(6, aD.length, !0), aD.forEach(((DD, ED) => {
        const aD = IT.Wc.SkyTableHeaderBytes + ED * IT.Wc.SkyTableEntryBytes;
        uD.setUint16(aD, DD.id, !0), uD.setUint8(aD + 2, DD.kind);
        const cD = aD + 4;
        DD.earth ? function(DD, ED, aD) {
          const cD = DD;
          let mD = 0,
            kD = 0;
          for (const [TD, vD] of Iy) {
            const DD = cD[TD];
            "number" === typeof DD && Number.isFinite(DD) && (ED.setFloat32(aD + 4 * vD, DD, !0), mD |= 1 << vD)
          }
          for (const [TD, vD, nD] of uy) {
            const DD = cD[TD];
            Array.isArray(DD) && 3 === DD.length && DD.every((DD => "number" === typeof DD && Number.isFinite(DD))) && (DD.forEach(((DD, cD) => {
              ED.setFloat32(aD + nD + 4 * cD, DD, !0)
            })), mD |= vD)
          }
          yy.forEach(((DD, kD) => {
            let [TD, vD] = DD;
            const nD = cD[TD];
            "number" === typeof nD && Number.isFinite(nD) && (ED.setFloat32(aD + IT.N.CameraOffsetAt + 4 * kD, nD, !0), mD |= vD)
          }));
          for (const [TD, vD] of Sy) {
            const DD = cD[TD];
            null !== DD && void 0 !== DD && (mD |= vD, DD && (kD |= vD >>> 14))
          }
          ED.setUint32(aD + IT.N.PresentAt, mD, !0), ED.setUint8(aD + IT.N.FlagsAt, kD)
        }(DD.earth, uD, cD) : uD.setUint16(cD, DD.set, !0)
      }));
      let yD = sD;
      for (const SD of TD) ID[yD] = SD.length, ID.set(SD, yD + 1), yD += 1 + SD.length;
      return {
        payload: ID,
        sets: ED,
        leftOut: vD
      }
    }

    function sy(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const ED = DD;
      if ("earth" === ED.type) return DD;
      return "custom" === ED.type && ["px", "py", "pz", "nx", "ny", "nz"].every((DD => {
        const aD = ED[DD];
        return "string" === typeof aD && aD.length > 0
      })) ? DD : null
    }
    const Iy = [
        ["inclination", IT.N.Inclination],
        ["turbidity", IT.N.Turbidity],
        ["luminance", IT.N.Luminance],
        ["rayleigh", IT.N.Rayleigh],
        ["mieCoefficient", IT.N.MieCoefficient],
        ["mieDirectionalG", IT.N.MieDirectionalG],
        ["distance", IT.N.Distance],
        ["azimuth", IT.N.Azimuth]
      ],
      uy = [
        ["sunPosition", IT.N.SunPosition, IT.N.SunPositionAt],
        ["up", IT.N.Up, IT.N.UpAt],
        ["vertexTint", IT.N.VertexTint, IT.N.VertexTintAt]
      ],
      yy = [
        ["xCameraOffset", IT.N.CameraOffsetX],
        ["yCameraOffset", IT.N.CameraOffsetY],
        ["zCameraOffset", IT.N.CameraOffsetZ]
      ],
      Sy = [
        ["useSunPosition", IT.N.UseSunPosition],
        ["dithering", IT.N.Dithering],
        ["infiniteDistance", IT.N.InfiniteDistance]
      ];

    function Cy(DD, ED, aD) {
      const cD = new jy({
        writeCmd: DD,
        warn: ED,
        followPack: Fy(aD, ED)
      });
      return cD.start(), cD
    }

    function Fy(DD, ED) {
      return aD => {
        let cD = () => {};
        const mD = DD((DD => {
          cD(), cD = () => {}, null !== DD ? cD = DD.subscribe((DD => {
            aD(function(DD, ED, aD) {
              if ("object" !== typeof DD || null === DD) return null;
              const cD = DD.skyBoxes;
              if ("object" !== typeof cD || null === cD) return null;
              if ("player" === ED) return cD;
              return Object.fromEntries(Object.entries(cD).filter((DD => {
                let [ED, cD] = DD;
                return !! function(DD) {
                  if ("object" !== typeof DD || null === DD) return !1;
                  return "earth" === DD.type || Object.entries(DD).every((DD => {
                    let [ED, aD] = DD;
                    return "type" === ED || ("" === (cD = aD) || null !== function(DD) {
                      var ED, aD, cD;
                      return "string" !== typeof DD ? null : null !== (ED = null === (aD = Vy.exec(DD)) || void 0 === aD || null === (cD = aD.groups) || void 0 === cD ? void 0 : cD.base64) && void 0 !== ED ? ED : null
                    }(cD));
                    var cD
                  }))
                }(cD) || (aD(`Ignoring texture pack skybox ${ED}, whose faces are not all data URLs`, null), !1)
              })))
            }(DD.pack, null === DD.gameSource ? "player" : "customGame", ED))
          })) : aD(null)
        }));
        return () => {
          mD(), cD()
        }
      }
    }
    class jy {
      constructor(DD) {
        var ED, aD, cD;
        this.host = DD, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.ZC = !1, this.wait = null !== (ED = DD.wait) && void 0 !== ED ? ED : (DD, ED) => {
          setTimeout(ED, DD)
        }, this.loader = new Yu({
          loadImage: null !== (aD = DD.loadImage) && void 0 !== aD ? aD : Ou,
          JY: null !== (cD = DD.JY) && void 0 !== cD ? cD : Bu.A,
          sendReady: DD => {
            this.queue.push({
              kind: IT.Wc.SkyImagesReady,
              payload: DD
            })
          },
          onLoadFailed: (ED, aD, cD) => {
            DD.warn(`sky image set ${ED} (${aD}) didn't load: the last sky stays`, cD)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Ju.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((DD => {
          this.write(null !== DD && void 0 !== DD ? DD : {})
        }))
      }
      onEvent(DD) {
        this.loader.onEvent(DD)
      }
      drain() {
        if (0 === this.queue.length) return;
        let DD = 0;
        for (; DD < this.queue.length && this.host.writeCmd(this.queue[DD].kind, 0, this.queue[DD].payload);) DD++;
        DD > 0 && this.queue.splice(0, DD)
      }
      dispose() {
        this.ZC = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(DD) {
        if (this.ZC) return;
        const ED = ny(DD);
        if (!(this.written && (aD = this.written, cD = ED, aD.payload.length === cD.payload.length && aD.payload.every(((DD, ED) => DD === cD.payload[ED])) && aD.sets.length === cD.sets.length && aD.sets.every(((DD, ED) => {
            const aD = cD.sets[ED];
            return DD.orientation === aD.orientation && DD.urls.length === aD.urls.length && DD.urls.every(((DD, ED) => DD === aD.urls[ED]))
          }))))) {
          var aD, cD;
          for (const DD of ED.leftOut) this.host.warn(DD, null);
          this.written = ED, this.loader.reset(ED.sets), this.queue = this.queue.filter((DD => DD.kind !== IT.Wc.SkyImagesReady)), this.queue.push({
            kind: IT.Wc.SkyTable,
            payload: ED.payload
          })
        }
      }
    }
    const Vy = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var ey = aD(4676);

    function by(DD, ED) {
      return 1e3 / DD >= .85 * ED
    }

    function Wy(DD) {
      return null !== DD && DD >= 48
    }

    function wy(DD) {
      return 1e3 / (Wy(DD) ? DD : 60)
    }
    const My = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function Ay(DD, ED) {
      let {
        busyMs: aD,
        frameMs: cD
      } = DD;
      if (aD / ED < .9) return null;
      const mD = cD - aD;
      return aD / cD >= .85 || mD < 3 ? "main_saturated" : mD < ED + 2 ? "main_partial" : null
    }

    function Py(DD, ED) {
      let {
        busyMs: aD,
        frameMs: cD
      } = DD;
      return aD / ED <= .6 || cD - aD >= ED + 6 ? "downstream" : "unclear"
    }

    function Ny(DD) {
      let {
        frameMs: ED,
        refreshHz: aD,
        windowRefreshHz: cD,
        slowFrames: mD
      } = DD;
      if (null === ED) return "unknown";
      const kD = Wy(aD);
      if (kD && by(ED, aD)) return "cap";
      if (!kD && by(ED, 48)) return "unknown";
      const TD = wy(aD);
      var vD;
      if (kD && aD > 60 && by(ED, 60)) return null === mD ? My.unclear : My[null !== (vD = Ay(mD, TD)) && void 0 !== vD ? vD : Py(mD, TD)];
      if (null === mD) return "unknown";
      const nD = Ay(mD, TD);
      if (null !== nD) return nD;
      const sD = kD ? null : null !== aD && void 0 !== aD ? aD : cD;
      return null !== sD && !Wy(cD) && by(ED, sD) ? "throttled" : Py(mD, TD)
    }
    var Gy = aD(1665),
      ty = aD(2551),
      Ky = aD(1723);
    const Hy = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class Qy {
      constructor() {
        var DD, ED;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (DD = null === (ED = PerformanceObserver.supportedEntryTypes) || void 0 === ED ? void 0 : ED.includes("long-animation-frame")) && void 0 !== DD && DD, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new ty.h
      }
      start(DD) {
        this.supported && (this.worst = Gy.thisPageLoadSampled ? new Ky.e(DD, (DD => {
          let {
            values: ED,
            context: aD
          } = DD;
          (0, Gy.logClientMeasurement)(Ky.d, ED, aD)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((DD => {
          this.onEntries(DD.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const DD = performance.now();
          var ED;
          document.hidden ? (this.closeVisibleSpan(DD), this.closeWorstFrameWindow(), null === (ED = this.worst) || void 0 === ED || ED.flush()) : this.visibleSinceMs = DD
        }), {
          capture: !0
        }))
      }
      markFrame(DD) {
        this.blockingFromMs = DD, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      endSpan(DD) {
        this.spanEndMs = DD
      }
      blockersSinceMark() {
        return null === this.blockingSinceMark() ? null : (this.startSums(), this.scripts.blockers(this.blockedMs))
      }
      startSums() {
        this.sumsFromMs !== this.blockingFromMs && (this.sumsFromMs = this.blockingFromMs, this.blockedMs = 0, this.scripts.reset())
      }
      addToSpan(DD) {
        this.startSums();
        const ED = this.blockingFromMs,
          aD = this.spanEndMs > ED ? this.spanEndMs : 1 / 0;
        if (DD.startTime >= aD) return;
        const cD = DD.startTime + DD.duration,
          mD = DD.blockingDuration - Math.max(0, cD - aD);
        this.blockedMs += Math.max(0, Math.min(mD, Math.min(cD, aD) - Math.max(DD.startTime, ED)));
        for (const kD of DD.scripts) this.scripts.add(kD, ED, aD)
      }
      snapshotAndReset() {
        const DD = performance.now();
        this.closeVisibleSpan(DD), this.closeWorstFrameWindow();
        const ED = this.supported ? function(DD) {
          const {
            count: ED,
            durationMs: aD,
            scriptMs: cD,
            foregroundMs: mD
          } = DD;
          return mD < 5e3 ? Hy : {
            perMin: 6e4 * ED / mD,
            timeShare: Math.min(1, aD / mD),
            scriptShare: Math.min(1, cD / mD)
          }
        }(this.totals) : Hy;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : DD, ED
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const DD = "inGame" === lc.d.get("gameState");
        this.worst.closeWindow(DD && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = DD
      }
      onEntries(DD) {
        if (!document.hidden)
          for (const aD of DD) {
            var ED;
            this.totals.count++, this.totals.durationMs += aD.duration, this.totals.scriptMs += (0, Ky.n)(aD), null === (ED = this.worst) || void 0 === ED || ED.onEntry(aD), aD.startTime + aD.duration > this.blockingFromMs && (this.blockingMs += aD.blockingDuration, this.addToSpan(aD))
          }
      }
      closeVisibleSpan(DD) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += DD - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var ry = aD(2589);
    const qy = 5e3;
    class By {
      constructor(DD) {
        this.onProbe = DD, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(DD) {
        if (this.probedVisit = null !== DD && function(DD) {
            return ry.c.indexOf(DD[DD.length - 1]) % 4 === 0
          }(DD) && !(0, Kn.i)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var ED;
          null === (ED = this.stopWorker) || void 0 === ED || ED.call(this)
        }
      }
      startWorker() {
        let DD;
        const ED = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          DD = new Worker(ED)
        } catch (mD) {
          return URL.revokeObjectURL(ED), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", mD)
        }
        const aD = () => {
            DD.postMessage(!document.hidden)
          },
          cD = () => {
            document.removeEventListener("visibilitychange", aD), DD.terminate(), URL.revokeObjectURL(ED), this.stopWorker === cD && (this.stopWorker = null)
          };
        this.stopWorker = cD, DD.onerror = DD => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", DD.message), cD()
        }, DD.onmessage = aD => {
          if ("number" === typeof aD.data) return URL.revokeObjectURL(ED), void(this.workerClockOffsetMs = aD.data - performance.timeOrigin);
          const [cD, mD] = aD.data;
          DD.postMessage(cD);
          for (let DD = 0; DD < mD.length; DD += 2) {
            const ED = mD[DD + 1];
            this.onProbe(mD[DD] + this.workerClockOffsetMs, ED - this.baselineRoundTripMs(ED))
          }
        }, document.addEventListener("visibilitychange", aD), aD()
      }
      baselineRoundTripMs(DD) {
        const ED = performance.now();
        if (ED >= this.bucketEndsAtMs) {
          const DD = 6,
            aD = Math.min(DD, Math.floor((ED - this.bucketEndsAtMs) / qy) + 1);
          for (let ED = 0; ED < aD; ED++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - DD), this.bucketEndsAtMs = ED + qy
        }
        const aD = this.recentFastestMs.length - 1;
        return this.recentFastestMs[aD] = Math.min(this.recentFastestMs[aD], DD), Math.min(...this.recentFastestMs)
      }
    }
    const Jy = 4096;
    class Ry {
      constructor() {
        this.spanEndMs = new Float64Array(Jy), this.spanCounted = new Uint8Array(Jy), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(DD, ED) {
        this.spanCount === Jy && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const aD = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[aD] = DD, this.spanCounted[aD] = ED ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < DD - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const cD = this.pending;
        this.pending = this.spare, this.spare = cD;
        for (let mD = 0; mD < cD.length; mD += 2) this.onProbe(cD[mD], cD[mD + 1]);
        cD.length = 0
      }
      onProbe(DD, ED) {
        const aD = this.spanCount;
        if (0 === aD || DD > this.spanEnd(aD - 1)) return this.pending.push(DD, ED), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let cD = aD - 1;
        for (; cD > 0 && this.spanEnd(cD - 1) >= DD;) cD--;
        0 !== cD && 0 !== this.spanCounted[this.spanHead + cD & 4095] && (this.probes.push([this.spanEnd(cD) - this.spanEnd(cD - 1), ED > 1]), this.delaySumMs += ED)
      }
      spanEnd(DD) {
        return this.spanEndMs[this.spanHead + DD & 4095]
      }
      snapshotAndReset(DD, ED) {
        const {
          probes: aD
        } = this, cD = DD && aD.length >= 50, mD = {
          busyShare: cD ? Xy(aD) : null,
          meanDelayMs: cD ? this.delaySumMs / aD.length : null,
          slowFrames: cD ? oy(aD, ED) : null
        };
        return aD.length = 0, this.delaySumMs = 0, mD
      }
    }

    function Xy(DD) {
      return DD.filter((DD => {
        let [, ED] = DD;
        return ED
      })).length / DD.length
    }

    function oy(DD, ED) {
      const aD = DD.filter((DD => {
          let [aD] = DD;
          return aD >= 1.5 * ED
        })),
        cD = aD.length >= 20 ? aD : DD;
      let mD = 0;
      for (const [TD] of cD) mD += 1 / TD;
      const kD = cD.length / mD;
      return {
        busyMs: Xy(cD) * kD,
        frameMs: kD
      }
    }
    class Ly {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(DD) {
        var ED;
        DD !== (null !== this.channel) && (null === (ED = this.channel) || void 0 === ED || ED.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, DD && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(DD) {
        this.onRendered = DD
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(DD) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = DD), this.channel.port2.postMessage(null))
      }
      onTask(DD) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(DD), this.busySinceMs < 0 && (this.busySinceMs = DD, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(DD) {
        this.taskUnended = !1, this.inTask && this.closeSpan(DD)
      }
      rendered(DD) {
        var ED;
        this.closeSpan(DD), null === (ED = this.onRendered) || void 0 === ED || ED.call(this, DD)
      }
      onUndrawnFrame(DD, ED) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, DD), this.addBusy(DD, ED)
      }
      onFrameStart(DD, ED) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, DD), this.lastVerdict = this.verdictOf(DD), this.prevStartMs = DD, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = DD, !ED || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(DD, ED) {
        const {
          missed: aD,
          missedMainIdle: cD,
          periodMs: mD
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === DD) return null;
        const kD = DD < 48 || null !== ED && ED > 1.26 * DD;
        return this.periodMs = kD ? 0 : 1e3 / DD, null === this.channel || 0 === mD || 0 === this.periodMs ? null : Math.max(mD / this.periodMs, this.periodMs / mD) <= 1.26 ? {
          missed: aD,
          missedMainIdle: cD
        } : null
      }
      closeSpan(DD) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, DD), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(DD, ED) {
        const aD = Math.max(DD, this.busyUntilMs);
        ED > aD && (this.busyMs += ED - aD, this.busyUntilMs = ED)
      }
      verdictOf(DD) {
        const {
          periodMs: ED,
          prevStartMs: aD
        } = this;
        if (null === this.channel || 0 === ED || aD < 0 || !this.animated) return "frame_unknown";
        const cD = DD - aD;
        return cD < 1.5 * ED ? "frame_on_time" : cD - this.busyMs >= ED ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var xy = aD(1254);
    const iy = {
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
    class zy {
      constructor(DD) {
        this.minFrameIntervals = DD, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new Ly, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new Qy, this.busyShare = new Ry, this.busyProbe = new By(((DD, ED) => {
          this.busyShare.onProbe(DD, ED)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(DD, ED) {
        this.gpuSource = DD, this.longAnimationFrameTracker.start(ED), this.followVisit((0, xy.v)()), this.stopFollowingVisits = (0, xy.u)((DD => {
          this.followVisit(DD)
        }))
      }
      followVisit(DD) {
        this.busyProbe.followVisit(DD), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(DD) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(DD), this.missedFrames.measure(!0)
      }
      stop() {
        var DD;
        null === (DD = this.stopFollowingVisits) || void 0 === DD || DD.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      wW(DD) {
        this.tickMsSum += DD
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(DD, ED, aD) {
        const cD = null !== ED && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(DD, cD), this.missedFrames.onFrameStart(DD, cD), cD && (this.frameTimeSumMs += ED, this.frameTimeCount++, ED > 50 && (this.framesOver50ms++, ED > 100 && this.framesOver100ms++)), aD && this.foregroundFrames++
      }
      reset() {
        var DD;
        null === (DD = this.gpuSource) || void 0 === DD || DD.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(DD, ED) {
        var aD, cD, mD;
        const kD = this.frameTimeCount >= this.minFrameIntervals,
          TD = kD ? this.frameTimeSumMs / this.frameTimeCount : null,
          vD = DD => kD && this.frameTimeSumMs >= 5e3 ? 6e4 * DD / this.frameTimeSumMs : null,
          nD = this.longAnimationFrameTracker.snapshotAndReset(),
          sD = this.busyShare.snapshotAndReset(this.busyProbe.running, wy(DD)),
          ID = null === (aD = this.gpuSource) || void 0 === aD ? void 0 : aD.snapshotAndReset(),
          uD = this.missedFrames.snapshotAndReset(ED, DD),
          yD = {
            frameMs: TD,
            tickMs: kD ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? Ny({
              frameMs: TD,
              refreshHz: DD,
              windowRefreshHz: ED,
              slowFrames: sD.slowFrames
            }) : null,
            mainBusyShare: sD.busyShare,
            mainProbeDelayMs: sD.meanDelayMs,
            longAnimationFramesPerMin: nD.perMin,
            longAnimationFrameTimeShare: nD.timeShare,
            longAnimationFrameScriptShare: nD.scriptShare,
            framesOver50msPerMin: vD(this.framesOver50ms),
            framesOver100msPerMin: vD(this.framesOver100ms),
            missedFramesPerMin: null === uD ? null : vD(uD.missed),
            missedFramesMainIdlePerMin: null === uD ? null : vD(uD.missedMainIdle),
            gpuPassMs: null !== (cD = null === ID || void 0 === ID ? void 0 : ID.passMs) && void 0 !== cD ? cD : null,
            gpuSubmitToDoneMs: null !== (mD = null === ID || void 0 === ID ? void 0 : ID.submitToDoneMs) && void 0 !== mD ? mD : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, yD
      }
    }
    class fy {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ly;
        this.onChange = DD, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(DD, ED) {
        -1 === this.firstFrameMs && (this.firstFrameMs = DD - ED), this.framesMs += ED
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(DD, ED, aD, cD) {
        const {
          firstFrameMs: mD,
          framesMs: kD
        } = this, TD = null === aD ? null : aD + .5 * (null !== cD && void 0 !== cD ? cD : 0);
        this.discardWindow(), null === DD || kD < 5e3 || !this.countsTowardChange(DD, ED, TD) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = mD), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(DD, ED, aD) {
        return this.dropped ? DD >= 48 : 30 === DD && null !== ED && ED >= 48 && null !== aD && aD < 12.5
      }
    }

    function ly(DD) {
      nD.l.Ou("refreshRateChange", DD)
    }
    class hy {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new zy(30), this.refreshDrops = new fy
      }
      get started() {
        return null !== this.paused
      }
      start(DD, ED, aD) {
        this.paused = DD, this.limiterTelemetry.start(ED, aD)
      }
      onAnimationFrame(DD) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(DD), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const ED = DD - this.prevAnimationFrameMs;
            if (ED < 1.5 || ED > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(ED, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(DD, ED), this.prevAnimationFrameIntervalMs = ED
          }
          this.prevAnimationFrameMs = DD
        } else this.discardRefreshWindow()
      }
      onFrameStart(DD) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(DD, null, !1), void this.resetRenderTickChain();
        const ED = DD - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(DD, -1 !== this.prevRenderTickBeginMs && ED <= 400 ? ED : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const ED = DD - this.prevRenderTickBeginMs;
          ED >= 1.5 && ED <= 400 && (this.frameIntervalSumMs += ED, this.frameIntervalSumSqMs += ED * ED, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = DD, this.renderTickStartMs = DD
      }
      onFrameEnd(DD) {
        this.onFrameCpu(DD - this.renderTickStartMs)
      }
      onFrameCpu(DD) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, DD >= 0 && DD < 100 ? (this.cpuFrameMsSum += DD, this.cpuFrameMsCount++) : DD >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      wW(DD) {
        this.isSampling() && this.limiterTelemetry.wW(DD)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var DD;
        const ED = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let aD = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (aD = function(DD) {
          const ED = Math.max(3, Math.floor(.1 * (DD.length - 1))),
            aD = Yy(1e3 / DD[ED]),
            cD = function(DD) {
              const ED = 3,
                aD = 1.1 * DD[ED];
              let cD = ED + 1;
              for (; cD < DD.length && DD[cD] <= aD;) cD++;
              return DD[ED + Math.floor((cD - 1 - ED) / 2)]
            }(DD),
            mD = Yy(1e3 / cD);
          if (mD <= aD) return aD;
          const kD = DD.every((DD => Number.isInteger(DD)));
          return function(DD, ED) {
            const aD = Math.max(.1 * ED, 1);
            let cD = 0;
            for (const mD of DD) {
              const DD = Math.max(1, Math.round(mD / ED));
              Math.abs(mD - DD * ED) <= aD && cD++
            }
            return cD / DD.length
          }(DD, kD ? 1e3 / mD : cD) >= .9 ? mD : aD
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let cD = null,
          mD = null;
        if (this.frameIntervalCount >= 30 && (cD = this.frameIntervalSumMs / this.frameIntervalCount, cD > 0)) {
          const DD = cD * cD,
            ED = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - DD);
          mD = Math.sqrt(ED) / cD
        }
        var kD;
        null !== aD && this.refreshRateVoteCounts.set(aD, (null !== (kD = this.refreshRateVoteCounts.get(aD)) && void 0 !== kD ? kD : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const TD = null === aD ? null : this.latchedRefreshHz;
        let vD = null;
        if (null !== TD && null !== cD && null !== ED) {
          1e3 / cD < .85 * TD && (vD = Math.min(1, Math.max(0, ED / cD)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const nD = this.limiterTelemetry.snapshotAndReset(null !== (DD = this.latchedRefreshHz) && void 0 !== DD ? DD : this.provisionalRefreshHz(), aD);
        return this.refreshDrops.onWindow(aD, this.latchedRefreshHz, ED, nD.tickMs), {
          cpuFrameMs: ED,
          refreshHz: TD,
          cpuBottleneck: vD,
          frameIntervalCv: mD,
          ...nD
        }
      }
      provisionalRefreshHz() {
        let DD = null,
          ED = 2;
        for (const [aD, cD] of this.refreshRateVoteCounts) cD > ED && (DD = aD, ED = cD);
        return DD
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
        let DD = 0;
        for (const aD of this.refreshRateVoteCounts.values()) DD += aD;
        if (DD < 20) return this.latchedRefreshHz;
        let ED = this.latchedRefreshHz;
        for (const [aD, cD] of this.refreshRateVoteCounts) {
          cD >= 5 && cD >= .05 * DD && (null === ED || aD > ED) && (ED = aD)
        }
        return ED
      }
    }

    function Yy(DD) {
      let ED = ey.e[0],
        aD = Math.abs(DD - ED);
      for (const cD of ey.e) {
        const mD = Math.abs(DD - cD);
        mD < aD && (ED = cD, aD = mD)
      }
      return ED
    }
    var Uy = aD(6435),
      py = aD(6455);
    class gy {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, en.j)(LT.M, (DD => {
          this.onReply((0, Vn.f)(LT.M, DD), performance.now())
        }))
      }
      onFrame(DD, ED) {
        null === this.id ? this.id = DD : DD !== this.id && (this.id = DD, this.sentMs = document.hidden ? null : ED, document.hidden || (this.inFlight.push({
          id: DD,
          sentMs: ED
        }), this.inFlight.length > 8 && this.inFlight.shift()))
      }
      onVisibilityChange() {
        this.sentMs = null, this.inFlight.length = 0
      }
      onReply(DD, ED) {
        var aD, cD;
        if ("number" === typeof DD && DD > (null !== (aD = null === (cD = this.answered) || void 0 === cD ? void 0 : cD.id) && void 0 !== aD ? aD : 0)) {
          const aD = this.inFlight.find((ED => {
            let {
              id: aD
            } = ED;
            return aD === DD
          }));
          this.answered = {
            id: DD,
            roundTripMs: void 0 === aD ? null : Math.round(ED - aD.sentMs)
          }, this.inFlight = this.inFlight.filter((ED => {
            let {
              id: aD
            } = ED;
            return aD > DD
          }))
        }
        DD === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(ED - this.sentMs), (0, ST.m)(this.roundTripMs, ED), this.sentMs = null)
      }
      take() {
        const DD = this.roundTripMs;
        return this.roundTripMs = null, DD
      }
      lastAnswered() {
        return this.answered
      }
      stop() {
        this.stopReplies()
      }
    }
    var Zy = aD(39960);
    class Oy {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(DD, ED, aD, cD) {
        const mD = DD - this.sampled >>> 0,
          kD = ED - this.timed >>> 0,
          TD = aD - this.frameUs >>> 0,
          vD = this.primed;
        return this.sampled = DD, this.timed = ED, this.frameUs = aD, this.primed = !0, !(!vD || mD > Zy.j || kD > Zy.j) && (cD && TD <= kD * Zy.f && (this.windowTimed += kD, this.windowUs += TD), cD && mD > 0)
      }
      reset() {}
      snapshotAndReset() {
        const DD = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: DD,
          submitToDoneMs: null
        }
      }
    }
    const dy = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class DS {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(DD, ED) {
        const aD = Math.min(4096, this.count + ED);
        this.samples.fill(DD, this.count, aD), this.count = aD
      }
      clear() {
        this.count = 0
      }
      take() {
        const DD = this.count;
        if (this.count = 0, DD < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const ED = this.samples.subarray(0, DD).sort(),
          aD = aD => ED[Math.min(DD - 1, Math.floor(aD * DD))];
        return {
          lagP50Ms: aD(.5),
          lagP90Ms: aD(.9)
        }
      }
    }
    class ES {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(DD) {
        "held" === DD ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const DD = this.held + this.drawn,
          ED = DD >= 60 ? this.held / DD : null;
        return this.clear(), ED
      }
    }
    class aS {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new DS, this.frames = new ES
      }
      onFrame(DD, ED, aD) {
        const cD = DD.headerWord(IT.lb.Pacing),
          mD = DD.headerWord(IT.lb.PacingLagUs),
          kD = (cD >>> IT.Lb.LagsShift) - (this.word >>> IT.Lb.LagsShift) & IT.Lb.CountMask,
          TD = kD > 0 ? (mD - this.lagUs >>> 0) / kD / 1e3 : 0,
          vD = this.primed && kD <= 64 && TD <= 6e4;
        this.word = cD, this.lagUs = mD, this.primed = !0, ED && this.atDefault() && (vD && kD > 0 && this.lags.add(TD, kD), "paced" === aD ? this.frames.add("held") : "drawn" === aD && this.frames.add("drawn"))
      }
      onPeekHeld(DD) {
        DD && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & IT.Lb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(DD) {
        return DD ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), dy)
      }
    }
    var cS = aD(55097);
    const mS = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class kS {
      constructor(DD) {
        this.source = DD, this.now = {
          results: 0,
          workerMs: 0,
          Dy: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          Dy: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(DD, ED) {
        if (!this.source(this.now)) return this.beforeMs = -1, mS;
        const {
          now: aD,
          before: cD
        } = this, mD = DD - this.beforeMs, kD = this.beforeMs < 0;
        if (this.before = aD, this.now = cD, this.beforeMs = DD, this.generated ||= aD.results > 0, kD || mD <= 0 || !ED || !this.generated) return mS;
        const TD = DD => 6e4 * DD / mD,
          vD = (0, cS.e)(aD.Dy, cD.Dy),
          nD = (0, cS.e)(aD.replaced, cD.replaced),
          sD = vD + nD > 0;
        return {
          busyness: Math.min(1, (0, cS.e)(aD.workerMs, cD.workerMs) / mD),
          tasksPerMin: TD((0, cS.e)(aD.results, cD.results)),
          keptPerMin: sD ? TD(vD) : null,
          replacedPerMin: sD ? TD(nD) : null
        }
      }
    }
    var TS = aD(44994);
    class vS {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
        this.tracker = DD, this.stalled = ED, this.lastBlockingLinkRead = aD, this.firstDrawn = cD, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new TS.d
      }
      animationFrame() {
        this.gap.animationFrame()
      }
      paced() {
        this.gap.paced()
      }
      peeked(DD) {
        this.gap.ran(DD, "held:peek", DD)
      }
      frameTook(DD, ED, aD, cD, mD) {
        const kD = Math.max(ED, aD, cD, mD),
          TD = kD === mD ? "held:draw" : kD === cD ? "held:prep" : kD === aD ? "held:tick" : "held:net";
        this.gap.ran(DD, TD, kD)
      }
      reset() {
        this.lastDrawnMs = -1, this.gap.pause()
      }
      newGame() {
        this.reset(), this.firstDrawnMs = -1
      }
      drawn(DD) {
        this.endGap(DD, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(DD) {
        this.lastDrawnMs >= 0 && this.endGap(DD, !0, !1), this.reset()
      }
      endGap(DD, ED) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const aD = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          cD = this.lastDrawnMs < 0 ? 0 : DD - this.lastDrawnMs;
        this.lastDrawnMs = DD, ED && this.firstDrawnMs < 0 && (this.firstDrawnMs = DD, this.firstDrawn(DD));
        const mD = !this.stallPending && cD > 5e3,
          kD = this.firstDrawnMs >= 0 && DD - this.firstDrawnMs <= ty.d,
          TD = mD ? this.gap.words(ED, DD, this.lastBlockingLinkRead(DD), kD) : "",
          vD = mD ? this.gap.heldRunMs(ED, DD) : 0,
          nD = mD ? (0, ty.q)(cD, this.gap.heldRun) : "",
          sD = mD ? this.gap.focusWord() : null,
          ID = mD ? (0, ty.t)(DD - this.firstDrawnMs) : "",
          uD = mD ? this.gap.seenTimers(DD) : null;
        this.gap.restart(DD), this.stallPending || (null !== uD ? (this.stallPending = !0, aD.endSpan(DD), setTimeout((() => {
          this.stallPending = !1;
          const DD = aD.blockersSinceMark(),
            ED = null === DD ? nD : (0, ty.j)(cD, DD, vD),
            mD = `${(0,ty.r)(cD)} ${ID} ${ED}${null===sD?"":` ${sD}`}`;
          this.stalled(cD, aD.blockingSinceMark(), `${TD} ${mD}`, uD, DD)
        }), 0)) : aD.markFrame(DD))
      }
      stop() {
        this.gap.stop()
      }
    }
    var nS = aD(55102),
      sS = aD(875),
      IS = aD(2048),
      uS = aD(45180),
      yS = aD(44946);
    const SS = 5e3;
    class CS {
      constructor() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
      add(DD) {
        this.ms += DD, this.frames++, DD > sS.ib && this.long++, DD >= sS.lb && this.stalls++
      }
      get isLongEnough() {
        return this.ms >= 1e3
      }
      send(DD, ED) {
        this.isLongEnough && ED((0, sS.Oc)(DD, {
          ms: this.ms,
          frames: this.frames,
          longFrames: this.long,
          stalls: this.stalls
        }), this.ms)
      }
      take(DD) {
        this.ms += DD.ms, this.frames += DD.frames, this.long += DD.long, this.stalls += DD.stalls, DD.reset()
      }
      reset() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
    }
    class FS {
      constructor() {
        this.newer = new CS, this.older = new CS, this.newerEndedMs = -1
      }
      get ms() {
        return this.newer.ms + this.older.ms
      }
      add(DD, ED) {
        this.newer.add(DD), this.newerEndedMs = ED
      }
      release(DD, ED) {
        if (this.newer.ms < 1e3 && ED < this.newerEndedMs + 1e3) return;
        DD.take(this.older);
        const aD = this.older;
        this.older = this.newer, this.newer = aD
      }
      releaseAll(DD) {
        DD.take(this.older), DD.take(this.newer)
      }
      drop() {
        this.newer.reset(), this.older.reset()
      }
    }
    class jS {
      constructor() {
        this.after = new CS, this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
      came(DD) {
        this.lastMs = DD, this.firstSinceDrawnMs = Math.min(this.firstSinceDrawnMs, DD)
      }
      get justCame() {
        return this.firstSinceDrawnMs !== 1 / 0
      }
      drawn() {
        this.lastBeforeDrawnMs = this.lastMs, this.firstSinceDrawnMs = 1 / 0
      }
      msBefore(DD, ED) {
        const aD = (DD + ED) / 2;
        return DD - (this.firstSinceDrawnMs <= aD ? this.firstSinceDrawnMs : this.lastBeforeDrawnMs)
      }
      reset() {
        this.after.reset(), this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
    }
    class VS {
      constructor() {
        this.hits = new jS, this.kills = new jS, this.clear = new CS, this.before = new CS, this.held = new FS, this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0, this.lastStartMs = -1
      }
      hit(DD) {
        this.hits.came(DD), this.foughtNow()
      }
      killed(DD) {
        this.kills.came(DD), this.foughtNow()
      }
      died(DD) {
        this.killed(DD), this.clearFromMs = 1 / 0
      }
      respawned(DD) {
        this.clearFromMs = DD + 2e3
      }
      drawn(DD, ED) {
        ED && this.firstStartMs < 0 && (this.firstStartMs = DD), ED && this.lastStartMs >= 0 && this.count(this.lastStartMs, DD), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = ED ? DD : -1
      }
      cut() {
        this.lastStartMs = -1
      }
      get hasFight() {
        return this.hits.after.isLongEnough || this.kills.after.isLongEnough
      }
      take(DD) {
        const {
          hasFight: ED
        } = this;
        return ED && (this.hits.after.send("fight_after_hit", DD), this.kills.after.send("fight_after_kill", DD), this.held.releaseAll(this.clear), this.clear.send("fight_clear", DD), this.before.send("fight_before", DD), this.before.reset()), this.startOver(), ED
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
      count(DD, ED) {
        const aD = ED - DD;
        if (aD > SS) return;
        const cD = this.hits.msBefore(DD, ED),
          mD = this.kills.msBefore(DD, ED);
        cD < 1e3 && this.hits.after.add(aD), mD < 1e3 && this.kills.after.add(aD);
        this.hits.justCame || this.kills.justCame || Math.min(cD, mD) < 2e3 || DD < this.clearFromMs || (this.held.release(this.fought ? this.clear : this.before, ED), (this.fought ? this.wantsClear() : this.wantsBefore(DD)) && this.held.add(aD, ED))
      }
      wantsClear() {
        return this.clear.ms + this.held.ms < Math.max(this.hits.after.ms, this.kills.after.ms)
      }
      wantsBefore(DD) {
        return DD >= this.firstStartMs + 1e4 && this.before.ms + this.held.ms < 6e4
      }
    }
    const eS = Math.random() < .02,
      bS = {
        begun: 0
      };

    function WS(DD) {
      return eS ? function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bS;
        const aD = new VS;
        let cD = null,
          mD = null;
        const kD = ED => {
            cD ??= (0, IS.c)(), aD[ED](DD.frameNowMs())
          },
          TD = (0, XD.k)((() => {
            kD("hit")
          })),
          vD = (0, en.j)(IT.bd.PlayerKilled, (DD => {
            const ED = (0, Vn.j)(DD);
            (0, Vn.d)(ED) && (0, uS.e)(ED.killerEId) && kD("killed")
          })),
          nD = (0, en.j)(IT.bd.CustomKillfeed, (DD => {
            const ED = (0, Vn.j)(DD);
            if ((0, Vn.d)(ED) && (0, Vn.d)(ED.victim) && (0, Vn.d)(ED.killer)) {
              const {
                killer: DD,
                victim: aD
              } = ED;
              void 0 !== aD.eId && null !== aD.eId && (0, uS.e)(DD.eId) && kD("killed")
            }
          })),
          sD = yS.e.events.localPlayerAliveSet.watch((ED => {
            ED ? aD.respawned(DD.frameNowMs()) : kD("died")
          })),
          ID = () => {
            aD.take(((DD, ED) => {
              null !== mD && (0, Uv.X)({
                milestone: "fight_ms",
                ms: ED,
                value: DD,
                location: mD
              })
            })) && (cD = null, mD = null)
          },
          uD = () => {
            ID(), cD = null
          };
        return {
          drawn: kD => {
            aD.drawn(kD, DD.inGame() && !(0, XD.b)()), aD.hasFight && null !== cD && null === mD && ED.begun < 8 && (mD = cD, ED.begun++, (0, Uv.X)({
              milestone: "fight_ms",
              ms: 0,
              value: sS.eb,
              location: cD
            }))
          },
          cut: () => {
            aD.cut()
          },
          newGame: () => {
            aD.newGame()
          },
          take: ID,
          gameLeft: uD,
          stop: () => {
            uD(), TD(), vD(), nD(), sD()
          }
        }
      }(DD) : null
    }
    class wS {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = DD => {
          this.cancel = null;
          const ED = !0 === DD.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let aD = !1;
          for (; this.steps.length > 0 && (DD.timeRemaining() >= 4 || !aD && ED) && (this.runStep(), aD = !0, (0, mm.b)()););
          aD && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(DD) {
        this.drain(), this.steps = DD, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (DD) {
          queueMicrotask((() => {
            throw DD
          }))
        }
      }
      runStep() {
        const DD = this.steps,
          ED = DD.shift();
        if (void 0 !== ED) try {
          ED() || this.steps !== DD || DD.unshift(ED)
        } catch (aD) {
          throw this.steps = [], aD
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let DD = !1;
          const ED = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            aD = (0, mm.f)((ED => {
              DD = !0, this.onIdle(ED)
            }), {
              timeoutMs: ED
            });
          DD || (this.cancel = aD)
        }
      }
      unschedule() {
        var DD;
        null === (DD = this.cancel) || void 0 === DD || DD.call(this), this.cancel = null
      }
    }
    var MS = aD(61),
      AS = aD(2345),
      PS = aD(13739),
      NS = aD(43089);

    function GS(DD, ED, aD, cD) {
      return aD > DD.worstMs && (DD.worstMs = aD, DD.worstVerdict = cD), ED - DD.firstFrameMs > 500
    }
    var tS = aD(1415),
      KS = aD(44964);

    function HS(DD) {
      let ED = (0, KS.x)(),
        aD = null;
      const cD = (0, KS.D)(((cD, mD) => {
        ED = cD, ED ? DD.opened("open_lock") : ((0, KS.i)() && document.hasFocus() && DD.pressed(mD), null !== aD && (DD.opened(aD), aD = null))
      }));
      let mD = lc.d.get("menuStack");
      const kD = nD.l.subscribe("appManagerUpdated|menuStack", (cD => {
        const kD = function(DD, ED) {
          const aD = (0, tS.O)(ED);
          return null === aD || DD.includes(aD) ? null : "dialog" === aD.kind ? "open_dialog" : "page" === aD.kind && aD.page === ta.p.SHOP ? "open_shop" : "open_menu"
        }(mD, cD);
        mD = cD, null !== kD && (!ED || (0, KS.x)() ? DD.opened(kD) : aD = kD)
      }));
      return () => {
        cD(), nD.l.unsubscribe(kD)
      }
    }
    class QS {
      constructor(DD) {
        this.deps = DD, this.controls = [], this.lastOpenMs = -1 / 0
      }
      opened(DD) {
        this.lastOpenMs = DD
      }
      add(DD, ED, aD, cD) {
        (function(DD) {
          return sS.ic.includes(DD)
        })(DD) && this.controls.push(this.picked(`${DD}:${ED}`, aD, 1, cD))
      }
      drawn(DD, ED, aD) {
        if (!this.controls.some((ED => {
            let {
              atMs: aD
            } = ED;
            return DD >= aD
          }))) return;
        const cD = ED <= SS && this.deps.inGame() && !this.deps.screenUp();
        this.controls = this.controls.flatMap((mD => {
          if (DD < mD.atMs) return [mD];
          if (!cD || mD.atMs - this.lastOpenMs < 5e3) {
            const {
              value: ED,
              fromDrawnFrame: aD,
              picks: cD
            } = mD;
            return cD < 3 ? [this.picked(ED, aD, cD + 1, DD)] : []
          }
          return mD.firstFrameMs < 0 && (mD.firstFrameMs = mD.fromDrawnFrame ? DD - ED : DD), GS(mD, DD, ED, aD) ? (this.deps.report({
            milestone: "open_control_frame",
            ms: mD.worstMs,
            value: `${mD.value}:${mD.worstVerdict}`
          }), []) : [mD]
        }))
      }
      stop() {
        this.controls = []
      }
      picked(DD, ED, aD, cD) {
        return {
          value: DD,
          fromDrawnFrame: ED,
          picks: aD,
          atMs: cD + 5e3 + 6e4 * this.deps.random(),
          firstFrameMs: -1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }
      }
    }
    var rS = aD(1268);
    const qS = new Set(["open_emote_wheel_undrawn", "open_emote_wheel_recent", "open_emote_wheel_idle", "open_third_person"]);
    const BS = Math.random() < .02,
      JS = 1e3,
      RS = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((DD => MS.j[DD]))),
      XS = new Map;
    class oS {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XS;
        this.deps = DD, this.page = ED, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.controls = void 0, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = DD => {
          if ((0, AS.o)(DD)) return;
          if (this.deps.taskBegan(), DD.target instanceof Element && null !== DD.target.closest(".JoystickZone")) return;
          const ED = DD.target instanceof HTMLCanvasElement;
          "pointerdown" !== DD.type && ED || (this.press = {
            atMs: DD.timeStamp,
            forLockOnly: ED
          })
        }, this.onKeyDown = DD => {
          this.deps.taskBegan(), DD.repeat || (this.press = {
            atMs: DD.timeStamp,
            forLockOnly: RS.has(DD.code)
          })
        }, this.onKeyUp = DD => {
          this.deps.taskBegan(), "Escape" === DD.key && (this.press = {
            atMs: DD.timeStamp,
            forLockOnly: !0
          })
        }, this.controls = new QS(DD)
      }
      listen() {
        const DD = new AbortController,
          {
            signal: ED
          } = DD,
          aD = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [TD, vD] of aD) window.addEventListener(TD, vD, {
          capture: !0,
          passive: !0,
          signal: ED
        });
        const cD = ["pointerlockchange", "fullscreenchange"];
        for (const TD of cD) window.addEventListener(TD, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: ED
        });
        for (const TD of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...cD]) window.addEventListener(TD, this.deps.taskEnded, {
          passive: !0,
          signal: ED
        });
        const mD = HS({
            pressed: DD => {
              this.press = {
                atMs: DD,
                forLockOnly: !1
              }
            },
            opened: DD => {
              this.opened(DD, performance.now())
            }
          }),
          kD = (0, NS.i)((() => {
            (0, NS.e)() && this.opened("open_chat", performance.now())
          }));
        this.emoteWheelAndZoom = function(DD) {
          let ED = -1 / 0,
            aD = -1 / 0,
            cD = !1,
            mD = 0;
          const kD = aD => {
              (cD || 0 !== (4 & aD.buttons) || aD.altKey) && aD.deltaY > 0 && aD.target instanceof HTMLCanvasElement && aD.timeStamp - ED > DD.maxNotchAgeMs && (ED = aD.timeStamp)
            },
            TD = DD => {
              cD = 0 !== (4 & DD.buttons), "mouseup" !== DD.type && cD && 1 === DD.button && DD.target instanceof HTMLCanvasElement && (aD = DD.timeStamp)
            },
            vD = (0, rS.d)("pointermove", (DD => {
              1 === DD.button && TD(DD)
            }));
          window.addEventListener("wheel", kD, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mousedown", TD, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mouseup", TD, {
            capture: !0,
            passive: !0
          });
          const sD = nD.l.subscribe("cameraZoomSet", (aD => {
            const cD = mD,
              kD = ED;
            mD = aD, ED = -1 / 0, cD > 0 || aD <= 0 || DD.leftFirstPerson(kD)
          }));
          return (0, PS.J)((ED => {
            DD.emoteWheelOpened(function(DD) {
              return null === DD ? "open_emote_wheel_undrawn" : DD < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
            }(ED), aD)
          })), {
            forgetInput: () => {
              ED = -1 / 0, aD = -1 / 0, cD = !1
            },
            stop: () => {
              vD(), window.removeEventListener("wheel", kD, {
                capture: !0
              }), window.removeEventListener("mousedown", TD, {
                capture: !0
              }), window.removeEventListener("mouseup", TD, {
                capture: !0
              }), nD.l.unsubscribe(sD), (0, PS.J)(null)
            }
          }
        }({
          maxNotchAgeMs: JS,
          emoteWheelOpened: (DD, ED) => {
            this.emoteWheelOpened(DD, ED, performance.now())
          },
          leftFirstPerson: DD => {
            this.leftFirstPerson(DD, performance.now())
          }
        }), this.unlisten = () => {
          var ED;
          DD.abort(), null === (ED = this.emoteWheelAndZoom) || void 0 === ED || ED.stop(), mD(), kD()
        }
      }
      stop() {
        var DD;
        null === (DD = this.unlisten) || void 0 === DD || DD.call(this), this.unlisten = null, this.hidden(), this.controls.stop()
      }
      drawn(DD, ED) {
        const aD = DD - this.lastDrawnMs;
        this.lastDrawnMs = DD, this.drewLast = !0, this.controls.drawn(DD, aD, ED);
        const {
          open: cD,
          ending: mD
        } = this;
        if (null !== mD && (this.ending = null, aD <= SS && this.deps.inGame() && (GS(mD, DD, aD, ED), this.reportWorst(mD))), null !== cD) {
          if (cD.firstFrameMs < 0) {
            if (cD.firstFrameMs = DD, aD > SS || "open_third_person" === cD.moment) return
          } else if (aD > SS || !this.deps.inGame()) return void(this.open = null);
          GS(cD, DD, aD, ED) && (this.reportWorst(cD), this.open = null, this.controls.add(cD.moment, cD.turn, cD.inDrawnFrame, DD))
        }
      }
      reportWorst(DD) {
        this.deps.report({
          milestone: "open_worst_frame",
          ms: DD.worstMs,
          value: `${DD.moment}:${DD.turn}:${DD.worstVerdict}`
        })
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(DD) {
        this.drewLast = !1;
        const {
          open: ED
        } = this;
        if (null === ED || ED.shown || ED.firstFrameMs < 0) return;
        ED.shown = !0;
        const aD = DD - ED.pressMs;
        aD > 5e3 ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: aD,
          value: `${ED.moment}:${ED.turn}`
        })
      }
      hidden() {
        var DD;
        this.open = null, this.ending = null, this.press = null, null === (DD = this.emoteWheelAndZoom) || void 0 === DD || DD.forgetInput(), this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(DD, ED) {
        if (this.controls.opened(ED), !this.deps.inGame()) return;
        const aD = this.countOpen(DD),
          {
            press: cD
          } = this;
        this.open = null, null === cD || ED - cD.atMs > JS || cD.forLockOnly && "open_lock" !== DD || this.watch(DD, aD, cD.atMs) && (this.press = null)
      }
      emoteWheelOpened(DD, ED, aD) {
        var cD, mD;
        if (this.controls.opened(aD), !this.deps.inGame()) return;
        const {
          open: kD
        } = this, TD = Math.max(null !== (cD = null === (mD = this.press) || void 0 === mD ? void 0 : mD.atMs) && void 0 !== cD ? cD : -1 / 0, ED);
        if (null !== kD && qS.has(kD.moment) && kD.pressMs === TD) return;
        const vD = this.countOpen(DD);
        (null === kD || qS.has(kD.moment)) && (this.open = null, aD - TD <= JS && this.watch(DD, vD, TD))
      }
      leftFirstPerson(DD, ED) {
        if (this.controls.opened(ED), !this.deps.inGame()) return;
        const {
          open: aD
        } = this;
        if (null !== aD && qS.has(aD.moment) && (this.ending = aD, this.open = null), ED - DD > JS) return;
        const cD = this.countOpen("open_third_person");
        null === this.open && this.watch("open_third_person", cD, DD)
      }
      countOpen(DD) {
        var ED;
        const aD = null !== (ED = this.page.get(DD)) && void 0 !== ED ? ED : {
          seen: 0,
          timed: 0
        };
        return this.page.set(DD, aD), {
          counts: aD,
          turn: 0 === aD.seen++ ? "turn_first" : "turn_later"
        }
      }
      watch(DD, ED, aD) {
        let {
          counts: cD,
          turn: mD
        } = ED;
        if (cD.timed >= 3) return !1;
        cD.timed++;
        const kD = this.drewLast && this.deps.inFrame() && "open_third_person" !== DD;
        return this.open = {
          moment: DD,
          turn: mD,
          inDrawnFrame: kD,
          pressMs: aD,
          firstFrameMs: kD ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }, !0
      }
    }
    var LS = aD(2238),
      xS = aD(979),
      iS = aD(8568),
      zS = aD(45186);
    const fS = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class lS {
      constructor(DD) {
        this.deps = DD, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = DD.startedHiddenAtMs, this.hiddenFromStart = DD.startedHiddenAtMs >= 0
      }
      visibilityChanged(DD, ED) {
        if (DD) return this.end(ED, !0), this.hiddenAtMs = ED, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const aD = ED - this.hiddenAtMs,
          cD = this.hiddenFromStart,
          mD = cD ? zS.g : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(ED);
        const kD = this.deps.menuOpen(),
          TD = kD && !this.menuSeen;
        this.menuSeen ||= kD, !this.deps.sampled || aD < 1e3 || this.sent >= 5 || (this.show = {
          showMs: ED,
          hiddenMs: aD,
          showIndex: this.shows,
          hideCause: mD,
          startedHidden: cD,
          menuOpen: kD,
          firstMenuShow: TD,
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
      animationFrame(DD) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const ED = this.show;
        if (null !== ED) {
          if (ED.firstRafMs < 0) ED.firstRafMs = DD;
          else {
            const aD = DD - ED.lastRafMs;
            ED.firstGapMs < 0 && (ED.firstGapMs = aD), ED.longestGapMs = Math.max(ED.longestGapMs, aD)
          }
          ED.lastRafMs = DD, DD - ED.showMs >= 2e3 && this.end(DD, !1)
        }
      }
      frameRan(DD, ED) {
        const aD = this.show;
        null !== aD && ("skipped" === ED ? aD.frameSkipped = !0 : (0, iS.c)(ED) && aD.coreRenderUs < 0 && (aD.coreRenderUs = DD.headerWord(IT.lb.RenderUs)))
      }
      stop() {
        var DD, ED;
        null === (DD = this.show) || void 0 === DD || null === (ED = DD.longFrames) || void 0 === ED || ED.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(DD, ED) {
        const aD = this.show;
        if (null === aD) return;
        this.show = null, this.sent++;
        const cD = {
          hidden_ms: Math.round(aD.hiddenMs),
          window_ms: Math.round(DD - aD.showMs),
          show_index: aD.showIndex
        };
        Number.isNaN(aD.hideCause.blurToHideMs) || (cD.blur_to_hide_ms = Math.round(aD.hideCause.blurToHideMs)), Number.isNaN(aD.hideCause.lockLossToHideMs) || (cD.lock_loss_to_hide_ms = Math.round(aD.hideCause.lockLossToHideMs)), aD.firstRafMs >= 0 && (cD.show_to_first_raf_ms = Math.round(Math.max(0, aD.firstRafMs - aD.showMs))), aD.firstGapMs >= 0 && (cD.first_gap_ms = Math.round(aD.firstGapMs), cD.longest_gap_2s_ms = Math.round(aD.longestGapMs)), null !== aD.longFrames && (cD.loaf_blocking_2s_ms = Math.round(aD.longFrames.blockingBetween(aD.showMs, Math.min(DD, aD.showMs + 2e3))), aD.longFrames.stop()), aD.coreRenderUs >= 0 && (cD.core_render_us = aD.coreRenderUs), this.deps.send({
          values: cD,
          context: {
            client: "wasm",
            renderer: fS[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== aD.lossesAtShow),
            frame_skipped: String(aD.frameSkipped),
            menu_open_at_show: String(aD.menuOpen),
            first_menu_show_this_page: String(aD.firstMenuShow),
            in_game: String(aD.inGame),
            rehid: String(ED),
            started_hidden: String(aD.startedHidden),
            hide_reason: aD.hideCause.reason
          }
        })
      }
    }

    function hS() {
      var DD, ED;
      if ("undefined" === typeof PerformanceObserver || null === (DD = null === (ED = PerformanceObserver.supportedEntryTypes) || void 0 === ED ? void 0 : ED.includes("long-animation-frame")) || void 0 === DD || !DD) return null;
      const aD = [],
        cD = DD => {
          aD.push(...DD)
        },
        mD = new PerformanceObserver((DD => {
          cD(DD.getEntries())
        }));
      return mD.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(DD, ED) {
          cD(mD.takeRecords());
          let kD = 0;
          for (const cD of aD) cD.startTime + cD.duration > DD && cD.startTime < ED && (kD += cD.blockingDuration);
          return kD
        },
        stop() {
          mD.disconnect()
        }
      }
    }
    var YS = aD(39963),
      US = aD(44979);
    var pS = aD(6687),
      gS = aD(4669),
      ZS = aD(795),
      OS = aD(866),
      dS = aD(918),
      DC = aD(925),
      EC = aD(7581),
      aC = aD(7563),
      cC = aD(759),
      mC = aD(6510),
      kC = aD(7967),
      TC = aD(42967),
      vC = aD(6450),
      nC = aD(42796),
      sC = aD(42727),
      IC = aD(39954);
    const uC = {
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
    class yC {
      constructor(DD) {
        this.update = DD, this.data = {}, this.fields = (SC ??= (0, gS.h)(), SC), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, EC.b)({
          refreshHz: DD.frame.refreshHz,
          msaa: DD.shell.msaa(),
          autoMsaaOff: (0, IC.d)()
        })
      }
      step(DD) {
        const ED = Math.min(this.fields.length, this.next + DD);
        for (; this.next < ED; this.next++) {
          const DD = this.fields[this.next].name;
          this.data[DD] = CC(DD, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let SC = null;

    function CC(DD, ED, aD) {
      var cD, mD, kD, TD, vD;
      const {
        shell: nD,
        frame: sD,
        pacing: ID,
        fps: uD,
        initialFps: yD,
        lightFailures: SD,
        colyseusPing: CD,
        page: FD,
        spotDrawn: jD,
        worn: VD,
        worldgen: eD
      } = ED, {
        canvas: bD
      } = nD;
      let WD;
      if ((0, ZS.Rb)(DD)) WD = (0, Uy.b)(DD);
      else if ((0, Uy.e)(DD)) WD = FD[DD];
      else if ((0, EC.d)(DD)) WD = aD[DD];
      else switch (DD) {
        case "fps":
          WD = uD;
          break;
        case "hn":
          WD = yD;
          break;
        case "Zn":
          WD = (0, cy.C)((0, US.f)().n);
          break;
        case "dn":
          WD = Math.max(bD.width, bD.height);
          break;
        case "Ds":
          WD = Math.min(bD.width, bD.height);
          break;
        case "Es":
          WD = navigator.hardwareConcurrency || null;
          break;
        case "cs":
          WD = (0, Pn.getWebGpuSupported)();
          break;
        case "ks":
          WD = null === nD.fallbackReason ? null : uC[nD.fallbackReason];
          break;
        case "Ts":
          WD = sD.cpuFrameMs;
          break;
        case "vs":
          WD = sD.refreshHz;
          break;
        case "ss":
          WD = sD.cpuBottleneck;
          break;
        case "Is":
          WD = sD.frameIntervalCv;
          break;
        case "ys":
          WD = sD.frameMs;
          break;
        case "Ss":
          WD = sD.tickMs;
          break;
        case "Ms":
          WD = sD.mainBusyShare;
          break;
        case "Ps":
          WD = sD.mainProbeDelayMs;
          break;
        case "Cs":
          WD = sD.longAnimationFramesPerMin;
          break;
        case "Fs":
          WD = sD.longAnimationFrameTimeShare;
          break;
        case "Vs":
          WD = sD.longAnimationFrameScriptShare;
          break;
        case "es":
          WD = sD.framesOver50msPerMin;
          break;
        case "bs":
          WD = sD.framesOver100msPerMin;
          break;
        case "Ws":
          WD = sD.missedFramesPerMin;
          break;
        case "ws":
          WD = sD.missedFramesMainIdlePerMin;
          break;
        case "Ns":
          WD = sD.gpuPassMs;
          break;
        case "Gs":
          WD = sD.gpuSubmitToDoneMs;
          break;
        case "Ks":
          WD = ID.lagP50Ms;
          break;
        case "Hs":
          WD = ID.lagP90Ms;
          break;
        case "Qs":
          WD = ID.heldShare;
          break;
        case "Ys":
          WD = (0, ey.m)(SD);
          break;
        case "gn":
          WD = CD;
          break;
        case "rs":
        case "qs":
        case "Bs":
        case "Rs":
        case "Xs":
        case "os":
        case "Ls":
        case "xs":
        case "zs":
        case "ls":
        case "hs":
        case "Os":
        case "ds":
          WD = null;
          break;
        case "Us":
          WD = eD.busyness;
          break;
        case "ps":
          WD = eD.tasksPerMin;
          break;
        case "gs":
          WD = eD.keptPerMin;
          break;
        case "Zs":
          WD = eD.replacedPerMin;
          break;
        case "DI":
          WD = VD.wearers;
          break;
        case "eI":
          WD = (0, Pn.getPlatformType)();
          break;
        case "bI":
          WD = (0, Pn.getGpuVendor)();
          break;
        case "WI":
          WD = nC.b[nD.backend];
          break;
        case "wI":
          WD = (0, cC.d)();
          break;
        case "MI":
          WD = (0, Pn.getOperatingSystem)();
          break;
        case "AI":
          WD = (0, Pn.getTrafficSource)();
          break;
        case "NI":
          WD = null !== (cD = lc.d.get("gameEntrySource")) && void 0 !== cD ? cD : OS.g;
          break;
        case "GI":
          WD = null !== (mD = sD.frameLimiter) && void 0 !== mD ? mD : OS.g;
          break;
        case "tI":
          WD = (0, dS.l)();
          break;
        case "KI":
          WD = null !== (kD = (0, DC.e)()) && void 0 !== kD ? kD : OS.g;
          break;
        case "HI":
          WD = (0, dS.d)(bD.width, bD.height);
          break;
        case "QI":
          WD = (0, gS.j)(-(new Date).getTimezoneOffset());
          break;
        case "LI":
          WD = null !== (TD = nD.fallbackReason) && void 0 !== TD ? TD : OS.g;
          break;
        case "zI":
          WD = "ready";
          break;
        case "fI":
          WD = (0, Pn.getSoftwareRenderer)();
          break;
        case "qI":
          WD = (0, mC.d)();
          break;
        case "BI":
          WD = (0, kC.f)().replayState;
          break;
        case "JI":
          WD = (0, kC.f)().replaySelection;
          break;
        case "RI":
          WD = null !== nD.shaderPackReach() ? "true" : "false";
          break;
        case "XI":
          WD = TC.shaderPackPage.presetLabel(null !== nD.shaderPackReach());
          break;
        case "oI": {
          const DD = nD.shaderPackImpl();
          WD = null === DD ? "none" : (0, sC.i)(DD, jD);
          break
        }
        case "lI":
          WD = null !== (vD = nD.shaderPackReach()) && void 0 !== vD && vD.sceneDepth ? "true" : "false";
          break;
        case "hI":
          WD = (0, sC.k)(nD.shaderPackReach());
          break;
        case "YI":
          WD = (0, vC.c)();
          break;
        case "UI":
          WD = xS.I;
          break;
        case "Eu":
          WD = (0, Uy.h)();
          break;
        case "au":
          WD = aC.c;
          break;
        case "cu":
          WD = VD.shownBand;
          break;
        case "mu":
          WD = VD.nearBand;
          break;
        case "rI": {
          const DD = nD.Cz();
          WD = null === DD ? OS.g : String(DD);
          break
        }
        case "xI":
        case "iI":
          WD = OS.g;
          break;
        default:
          throw new Error(`Unhandled field name: ${DD}`)
      }
      if (void 0 === WD) throw new Error(`Metric ${DD} has no value`);
      return WD
    }

    function FC(DD) {
      return new jC(DD)
    }
    class jC {
      constructor(DD) {
        var ED, cD, mD;
        this.shell = DD, this.tracker = new hy, this.gpu = new Oy, this.pacing = new aS, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new wS, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.joinedSinceNone = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new gy, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.gameJoinedMs = 0, this.mainStall = new vS(this.tracker, ((DD, ED, aD, cD, mD) => {
          this.shell.mainStalled(DD, ED, aD, cD, mD)
        }), (DD => this.shell.EY(DD)), (DD => {
          this.shell.firstDrawn(DD)
        })), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || this.flush(), this.stopFirstFlushPoll())
        }, this.onVisibility = DD => {
          var ED, aD;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, DD.timeStamp), document.hidden) && (null === (ED = this.opens) || void 0 === ED || ED.hidden(), null === (aD = this.fights) || void 0 === aD || aD.take(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          var DD;
          this.mainStall.unloading(), null === (DD = this.fights) || void 0 === DD || DD.cut()
        }, this.onPageHide = () => {
          var DD;
          null === (DD = this.fights) || void 0 === DD || DD.take(), this.sending.drain()
        }, this.showFrames = function(DD) {
          const ED = Gy.thisPageLoadSampled;
          let aD = 0;
          ED && "webgpu" !== DD.backend && DD.canvas.addEventListener("webglcontextlost", (() => {
            aD++
          }));
          const cD = new zS.c,
            mD = new lS({
              sampled: ED,
              backend: DD.backend,
              menuOpen: LS.t,
              inGame: () => DD.inGame(),
              renderLosses: () => aD + xS.J.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: hS,
              hideCauses: cD,
              send: DD => {
                let {
                  values: ED,
                  context: aD
                } = DD;
                (0, Gy.logClientMeasurement)("tab_show_frames", ED, aD)
              }
            });
          return ED && cD.listen(), mD
        }(DD), this.opens = function(DD, ED) {
          if (!BS) return null;
          const aD = new oS({
            inGame: () => DD.inGame(),
            inFrame: () => DD.inFrame(),
            screenUp: () => lc.d.get("menuStack").length > 0 || (0, NS.e)() || (0, PS.b)(),
            random: Math.random,
            taskBegan: () => {
              ED.missedFrames.onTask(performance.now())
            },
            taskEnded: () => {
              ED.missedFrames.onTaskEnd(performance.now())
            },
            report: Uv.X
          });
          return aD.listen(), ED.judgeFrames((DD => {
            aD.rendered(DD)
          })), aD
        }(DD, this.tracker.limiterTelemetry), this.fights = WS(DD), this.worldgen = new kS(DD.readWorldgenCounts), (0, YS.g)(DD.backend, DD.canvas, DD.adapterVendor), this.tracker.start((() => !DD.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), ED = "wasm", cD = () => {
          const {
            n: ED,
            sampleCount: aD
          } = (0, US.f)();
          return `${DD.backend}, quality steps aim at up to ${pS.b.target.maxFps} fps, pixel n ${ED}, msaa ${aD}`
        }, mD = ED => {
          ED.setLoadCounts(DD.readLoadCounts), this.frameDebug = ED, null !== this.game && ED.joined(!0, this.gameJoinedMs)
        }, (0, wm.n)("frame") && aD.e(44).then((() => aD(66261))).then((DD => {
          let {
            startFrameDebug: aD
          } = DD;
          mD(aD(ED, cD()))
        }), (DD => {
          console.error("[debug:frame] the frame topic didn't load", DD)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(DD) {
        var ED;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(DD), this.tracker.onAnimationFrame(DD), null === (ED = this.frameDebug) || void 0 === ED || ED.animationFrame()
      }
      lastAnsweredPing() {
        return this.ping.lastAnswered()
      }
      sendsWent(DD, ED, aD) {
        this.ping.onFrame(DD.headerWord(IT.lb.PingSent), ED), this.sendsStartMs = ED, this.sendsEndMs = aD
      }
      frameRan(DD, ED, aD, cD) {
        var mD, kD, TD;
        this.ping.onFrame(DD.headerWord(IT.lb.PingSent), aD);
        const vD = this.tracker;
        this.pacing.onFrame(DD, vD.isSampling(), cD);
        const nD = DD.headerWord(IT.lb.TickUs) / 1e3 + (0, wT.K)();
        var sD;
        (vD.wW(nD), this.showFrames.frameRan(DD, cD), null !== this.game) && (null === (sD = this.frameDebug) || void 0 === sD || sD.inGame());
        const ID = this.sendsStartMs >= ED ? this.sendsEndMs - this.sendsStartMs : 0,
          uD = Math.max(0, aD - ED - nD - ID);
        if ("drawn" !== cD) {
          var yD, SD;
          if (null === (yD = this.frameDebug) || void 0 === yD || yD.wasmFrame(DD, ED, aD, cD, vD.isSampling(), nD), vD.limiterTelemetry.missedFrames.onUndrawnFrame(ED, aD), null === (SD = this.opens) || void 0 === SD || SD.undrawn(), "paced" === cD) this.pacedCpuMs += uD, this.mainStall.paced();
          else if ("skipped" === cD) {
            var CD;
            this.mainStall.reset(), null === (CD = this.fights) || void 0 === CD || CD.cut()
          }
          return void this.frameTook(DD, aD - ED, nD)
        }
        this.followGame(), null === (mD = this.frameDebug) || void 0 === mD || mD.wasmFrame(DD, ED, aD, cD, vD.isSampling(), nD), this.mainStall.drawn(ED), this.frameTook(DD, aD - ED, nD), vD.onFrameStart(ED), null === (kD = this.opens) || void 0 === kD || kD.drawn(ED, vD.limiterTelemetry.missedFrames.verdict), null === (TD = this.fights) || void 0 === TD || TD.drawn(ED);
        this.gpu.onFrame(DD.headerWord(IT.lb.GpuSampled), DD.headerWord(IT.lb.GpuTimed), DD.headerWord(IT.lb.GpuFrameUs), vD.isSampling()) && vD.onGpuSampleStarted(), vD.onFrameCpu(uD + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(ED)
      }
      frameTook(DD, ED, aD) {
        this.mainStall.frameTook(ED, DD.headerWord(IT.lb.NetDrainUs) / 1e3, aD, DD.headerWord(IT.lb.RenderPrepUs) / 1e3, DD.headerWord(IT.lb.RenderDrawUs) / 1e3)
      }
      peeked(DD, ED) {
        this.mainStall.peeked(ED - DD)
      }
      framePaced() {
        var DD;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (DD = this.frameDebug) || void 0 === DD || DD.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        null === this.shell.joinedGame() && (this.joinedSinceNone = !0), this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var DD, ED, aD;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), null === (DD = this.frameDebug) || void 0 === DD || DD.left(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (ED = this.opens) || void 0 === ED || ED.stop(), null === (aD = this.fights) || void 0 === aD || aD.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const DD = this.shell.joinedGame();
        if (DD !== this.game) {
          var ED;
          const kD = null === this.game;
          if (this.game = DD, null !== DD) {
            var aD;
            const DD = kD || this.joinedSinceNone;
            DD && (this.gameJoinedMs = performance.now()), null === (aD = this.frameDebug) || void 0 === aD || aD.joined(DD)
          } else {
            var cD;
            null === (cD = this.frameDebug) || void 0 === cD || cD.left()
          }
          var mD;
          if (this.joinedSinceNone = !1, this.tracker.snapshotAndReset(), null === (ED = this.fights) || void 0 === ED || ED.gameLeft(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, kD) this.mainStall.newGame(), null === (mD = this.fights) || void 0 === mD || mD.newGame();
          else this.mainStall.reset()
        }
        return null !== DD
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(DD) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = DD
        }
        this.fpsFrames++;
        const ED = DD - this.fpsSpanStartMs;
        if (!(ED < py.c)) {
          if (!document.hidden) {
            const aD = 1e3 * this.fpsFrames / ED;
            this.firstSpanFps ??= aD, this.initialFps = this.firstSpanFps, this.fpsOverTime = aD, (0, ST.j)({
              fps: aD,
              startMs: this.fpsSpanStartMs,
              endMs: DD
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = DD
        }
      }
      flush() {
        this.sending.drain();
        const DD = this.followGame(),
          {
            cpuFrameMs: ED,
            refreshHz: aD,
            cpuBottleneck: cD,
            frameIntervalCv: mD,
            ...kD
          } = this.tracker.snapshotAndReset(),
          TD = this.shell.inGame(),
          vD = TD && this.inGameAtLastFlush,
          nD = vD ? kD : function(DD) {
            let {
              frameLimiter: ED
            } = DD;
            return {
              ...iy,
              frameLimiter: null === ED ? null : "unknown"
            }
          }(kD),
          sD = this.pacing.snapshotAndReset(vD),
          ID = (0, nS.o)();
        this.inGameAtLastFlush = TD;
        const uD = this.shell.canSend(),
          yD = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && uD);
        this.ranSinceFlush = !document.hidden && uD, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const SD = this.shell.shaderPackSpotFrames(),
          CD = this.spotFramesAtLastFlush,
          FD = null !== SD && null !== CD && SD !== CD && SD > 0;
        if (this.spotFramesAtLastFlush = SD, !DD || !uD) return;
        const jD = !this.hasFlushedSinceConnect;
        this.hasFlushedSinceConnect = !0;
        const VD = performance.now(),
          bD = (0, Uy.u)((0, Uy.r)(VD), this.unsentPage),
          WD = new yC({
            shell: this.shell,
            frame: {
              cpuFrameMs: ED,
              refreshHz: aD,
              cpuBottleneck: cD,
              frameIntervalCv: mD,
              ...nD
            },
            pacing: sD,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: bD,
            spotDrawn: FD,
            worn: ID,
            worldgen: yD
          }),
          wD = this.game;
        let MD = null,
          AD = !1;
        this.sending.start([() => WD.step(40), () => (MD = function(DD) {
          const ED = (0, Na.d)((0, sk.e)(DD)),
            aD = new Uint8Array(eD.Qd.BYTES + ED.length);
          return new DataView(aD.buffer).setUint16(0, sk.b.AnalyticsUpdate, !0), aD.set(ED, eD.Qd.BYTES), aD
        }(WD.data), !0), () => (AD = null !== MD && this.send(wD, bD, MD), !0), () => (AD && (0, Uy.o)(WD.data, "wasm", VD), !0)]), (document.hidden || jD) && this.sending.drain()
      }
      send(DD, ED, aD) {
        return this.shell.joinedGame() === DD && this.shell.canSend() ? function(DD, ED, aD) {
          return (0, vk.b)(), DD(eD.m.Send, ED, aD)
        }(this.shell.writeCmd, jD.Rd, aD) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, ey.i), !0) : (this.unsentPage = ED, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = ED, !1)
      }
    }
    var VC = aD(1934),
      eC = aD(1137),
      bC = aD(1276),
      WC = aD(806),
      wC = aD(43105),
      MC = aD(8351);
    const AC = new Set(["forward", "backward", "left", "right"].flatMap((DD => MS.j[DD]))),
      PC = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class NC {
      constructor(DD) {
        this.deps = DD, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(DD, ED, aD) {
        const cD = GC(DD, ED);
        !this.reported && null !== cD && this.deps.inTouchLayout() && (this.held.add(cD), this.keys.add(`${DD||"none"}/${ED}`), this.since ??= aD)
      }
      keyUp(DD, ED) {
        const aD = GC(DD, ED);
        null !== aD && this.held.delete(aD), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(DD) {
        if (this.reported || null === this.since) return;
        const ED = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === ED) return void this.releaseAll();
        if (DD - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, ED)), this.padInHold ||= this.deps.padActive(), DD - this.since < 1500) return;
        const aD = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, aD || this.stillHolds++, (aD || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: aD,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (aD ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function GC(DD, ED) {
      if ("" !== DD) return AC.has(DD) ? DD : null;
      const aD = ED.toLowerCase();
      return PC.has(aD) ? aD : null
    }

    function tC() {
      const DD = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((DD => DD ? [DD.id.slice(0, 60)] : []));
      return DD.length > 0 ? DD.join(" | ") : "none"
    }

    function KC(DD) {
      const ED = DD.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, Gy.logClientLineFromEveryPage)(ED, {
        ...(0, bC.c)(),
        client: "wasm",
        keys: DD.keys.slice(0, 120),
        holds: String(DD.holds),
        max_speed: DD.maxSpeed.toFixed(2),
        active_device: lc.d.get("activeInputDevice"),
        pads: tC().slice(0, 160),
        pad_holds: String(DD.padHolds),
        focused: String(document.hasFocus()),
        site: WC.siteUsed,
        mobile: String((0, Pn.isMobile)()),
        wI: (0, cC.d)(),
        android: String((0, eC.e)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, eC.j)(navigator.userAgent))
      })
    }

    function HC(DD) {
      const ED = new NC({
        speed: () => function(DD) {
          if (null === DD || void 0 === DD || !DD.isCoreRunning || !DD.localPlayerAlive()) return null;
          const ED = DD.api.apiView;
          return Math.hypot(eD.r.localVel(ED, 0, 0), eD.r.localVel(ED, 0, 2))
        }(DD()),
        inTouchLayout: () => lc.d.get("isTouchScreen") && "inGame" === lc.d.get("gameState") && !(0, LS.t)(),
        joystickPushed: wC.f,
        padActive: VC.j,
        report: KC
      });
      let aD = 0;
      const cD = () => {
          window.clearInterval(aD), aD = 0
        },
        mD = DD => {
          DD.repeat || (0, MC.h)(DD.target) || (ED.keyDown(DD.code, DD.key, performance.now()), ED.timing && 0 === aD && (aD = window.setInterval((() => {
            ED.sample(performance.now()), ED.done ? vD() : ED.timing || cD()
          }), 100)))
        },
        kD = DD => {
          ED.keyUp(DD.code, DD.key)
        },
        TD = () => {
          ED.releaseAll()
        };
      window.addEventListener("keydown", mD, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", kD, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", TD);
      const vD = () => {
        cD(), window.removeEventListener("keydown", mD, {
          capture: !0
        }), window.removeEventListener("keyup", kD, {
          capture: !0
        }), window.removeEventListener("blur", TD)
      };
      return vD
    }
    var QC = aD(10543);
    const rC = (0, ac.q)("Noticeboard"),
      qC = (0, ac.q)("Standing Noticeboard|meta|rot4|lrud");

    function BC(DD) {
      return rC <= DD && DD <= qC
    }
    const JC = new Uint8Array(qC - rC + 1);
    for (let yF = rC; yF <= qC; yF++) JC[yF - rC] = (0, QC.n)(ac.m[yF].meta.metaStr);
    const RC = 64,
      XC = RC * RC,
      [oC, LC, xC, iC] = [0, 1, 2, 3];

    function zC(DD) {
      var ED, aD;
      return "string" === typeof(null === DD || void 0 === DD || null === (ED = DD.persisted) || void 0 === ED || null === (aD = ED.shared) || void 0 === aD ? void 0 : aD.text)
    }

    function fC(DD, ED) {
      let [aD, , cD] = ED;
      const [mD, , kD] = QC.s[DD][LC];
      return aD * mD + cD * kD
    }

    function lC(DD, ED, aD) {
      return aD[1] - ED[1] || fC(DD, ED) - fC(DD, aD)
    }

    function hC(DD, ED, aD, cD, mD) {
      var kD;
      let TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD(ED[0], ED[1], ED[2]);
      if (!(JC[TD - rC] & 1 << aD)) return null;
      const [vD, nD, sD] = QC.s[mD][aD], ID = [ED[0] + vD, ED[1] + nD, ED[2] + sD], uD = DD(ID[0], ID[1], ID[2]), yD = null === (kD = ac.m[uD]) || void 0 === kD ? void 0 : kD.meta;
      return (null === yD || void 0 === yD ? void 0 : yD.rootId) === cD && yD.rot === mD && JC[uD - rC] & 1 << (1 ^ aD) ? ID : null
    }

    function YC(DD, ED, aD, cD) {
      const mD = DD(ED, aD, cD);
      if (!BC(mD)) return null;
      const {
        rootId: kD,
        rot: TD
      } = ac.m[mD].meta, vD = (ED, aD) => {
        let cD = ED,
          mD = 1;
        for (let vD = hC(DD, cD, aD, kD, TD); vD && mD < RC; vD = hC(DD, cD, aD, kD, TD)) cD = vD, mD++;
        return {
          end: cD,
          cells: mD
        }
      }, nD = vD(vD([ED, aD, cD], oC).end, xC).end, sD = vD(nD, LC).cells, [ID, , uD] = QC.s[TD][LC];
      let yD = 1;
      DD: for (; yD < RC; yD++)
        for (let ED = 0; ED < sD; ED++)
          if (!hC(DD, [nD[0] + ID * ED, nD[1] - yD + 1, nD[2] + uD * ED], iC, kD, TD)) break DD;
      return {
        anchor: nD,
        rootId: kD,
        rot: TD,
        width: sD,
        height: yD
      }
    }

    function UC(DD, ED) {
      for (const aD of function(DD) {
          let {
            anchor: ED,
            rot: aD,
            width: cD,
            height: mD
          } = DD;
          const [kD, , TD] = QC.s[aD][LC], vD = [];
          for (let nD = 0; nD < mD; nD++)
            for (let DD = 0; DD < cD; DD++) vD.push([ED[0] + kD * DD, ED[1] - nD, ED[2] + TD * DD]);
          return vD
        }(DD))
        if (zC(ED(aD[0], aD[1], aD[2]))) return aD;
      return null
    }

    function pC(DD, ED, aD, cD, mD) {
      const kD = DD(aD, cD, mD);
      if (!BC(kD)) return null;
      const {
        rootId: TD,
        rot: vD
      } = ac.m[kD].meta, nD = [
        [aD, cD, mD]
      ], sD = new Set([nD[0].join()]);
      let ID = nD[0],
        uD = null;
      for (let yD = 0; yD < nD.length; yD++) {
        const aD = nD[yD];
        if (lC(vD, aD, ID) < 0 && (ID = aD), zC(ED(aD[0], aD[1], aD[2]))) {
          const ED = YC(DD, aD[0], aD[1], aD[2]);
          (!uD || lC(vD, ED.anchor, uD.anchor) < 0) && (uD = ED)
        }
        for (let ED = 0; ED < 4 && nD.length < XC; ED++) {
          const cD = hC(DD, aD, ED, TD, vD);
          cD && !sD.has(cD.join()) && (sD.add(cD.join()), nD.push(cD))
        }
      }
      return uD ??= YC(DD, ID[0], ID[1], ID[2]), {
        cells: nD,
        topLeft: ID,
        rect: uD,
        textCell: UC(uD, ED)
      }
    }

    function gC(DD, ED, aD) {
      const cD = new Map;
      return function(DD, ED, aD) {
        var cD, mD, kD, TD, vD, nD, sD;
        const ID = pC(DD, ED, aD[0], aD[1], aD[2]),
          uD = ID ? null !== (cD = ID.textCell) && void 0 !== cD ? cD : ID.rect.anchor : aD,
          yD = ED(uD[0], uD[1], uD[2]);
        return {
          pos: [aD[0], aD[1], aD[2]],
          noticeboardSpan: ID && {
            width: ID.rect.width,
            height: ID.rect.height
          },
          text: null !== (mD = null === yD || void 0 === yD || null === (kD = yD.persisted) || void 0 === kD || null === (TD = kD.shared) || void 0 === TD ? void 0 : TD.text) && void 0 !== mD ? mD : "",
          textSize: null !== (vD = null === yD || void 0 === yD || null === (nD = yD.persisted) || void 0 === nD || null === (sD = nD.shared) || void 0 === sD ? void 0 : sD.textSize) && void 0 !== vD ? vD : null
        }
      }(((DD, aD, cD) => ED.Ln(DD, aD, cD)), ((ED, aD, mD) => {
        const kD = `${ED},${aD},${mD}`;
        return cD.has(kD) || cD.set(kD, (0, Om.d)(DD, ED, aD, mD)), cD.get(kD)
      }), aD)
    }

    function ZC(DD) {
      if (DD === rv.b) return 0;
      const ED = (0, Rv.d)(DD);
      if (void 0 !== ED && ED <= WT.MAX_BLOCK_ID) return ED;
      const aD = (0, Rv.d)(DD.split("|")[0]);
      if (void 0 !== aD && aD <= WT.MAX_BLOCK_ID && (0, WT.rootMetaDescOf)(aD) === DD) return aD;
      throw new Error(`Invalid block name. You sent ${DD}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function OC(DD) {
      const ED = null !== DD && 0 !== (eD.r.playerFlags(DD.api.apiView, 0) & eD.Bd.CursorAim);
      ED !== (0, KS.u)() && (0, KS.L)(ED, null !== DD)
    }

    function dC(DD) {
      return (0, oT.d)(LT.H, DD)
    }
    var DF = aD(45198);
    const EF = new class {
      constructor(DD) {
        this.importGame = DD, this.loads = new Map, this.loaded = new Map
      }
      load(DD) {
        const ED = (0, TD.Gb)(DD);
        if (!vD.has(ED)) return Promise.resolve(void 0);
        let aD = this.loads.get(ED);
        return aD || (aD = this.importGame(ED).then((DD => {
          const aD = DD.default;
          if ("function" !== typeof aD) throw new Error(`${ED}'s client code has no default-exported factory`);
          return this.loaded.set(ED, aD), aD
        })).catch((DD => {
          throw this.loads.delete(ED), DD
        })), this.loads.set(ED, aD)), aD
      }
      loadedFactory(DD) {
        const ED = (0, TD.Gb)(DD);
        if (!vD.has(ED)) return;
        const aD = this.loaded.get(ED);
        if (!aD) throw new Error(`${ED}'s client code started before it loaded`);
        return aD
      }
    }((DD => aD(55111)(`./${DD}/${DD}Client`)));
    let aF = null,
      cF = null;
    async function mF(DD) {
      aF ??= Promise.all([aD.e(134), aD.e(36)]).then((() => aD(66193))).then((DD => {
        cF = DD.createDefaultClientPlugins
      }), (DD => {
        throw aF = null, DD
      })), await Promise.all([EF.load(DD), aF])
    }

    function kF(DD) {
      DD.load(new Um(bv, new Mv, void 0, Fv.h))
    }
    let TF = !1;
    const vF = new WeakMap;

    function nF(DD) {
      try {
        DD()
      } catch (ED) {
        console.error("[bloxd-wasm-client] a session-end step failed", ED)
      }
    }

    function sF(DD, ED) {
      ! function() {
        var DD, ED;
        cm.Howler.volume();
        const aD = cm.Howler;
        null === (DD = aD._autoResume) || void 0 === DD || DD.call(aD), null === (ED = aD._autoSuspend) || void 0 === ED || ED.call(aD)
      }();
      const aD = new PD(ED.core, ED.memory, ED.audio);
      let TD;
      try {
        TD = new lv(aD, ED.options)
      } catch (SD) {
        return DD.crash(Yv.u, SD), null
      }(0, ID.d)(hv(aD, TD));
      const vD = new Qu({
        running: DD,
        api: aD,
        core: ED.core,
        memory: ED.memory,
        staleOr: ED.staleOr,
        reportFault: ED.reportReplayFault,
        options: ED.options,
        sessionInfo: ED.sessionInfo,
        replayShaderPack: ED.replayShaderPack
      });
      (0, wT.F)();
      const yD = new kv({
        api: aD,
        tables: TD,
        sessionInfo: ED.sessionInfo,
        gameFactory: DD => EF.loadedFactory(DD),
        defaultPlugins: (DD, ED, aD, cD) => {
          if (null === cF) throw new Error("The default plugins started before they loaded");
          return cF(DD, ED, aD, cD)
        },
        serverOptions: ED.options,
        onNetEvent: DD => {
          vD.netEvent(DD), ED.onNetEvent(DD)
        },
        playSound: (DD, aD, cD, mD, kD, TD, vD) => ED.audio.playGame(DD, aD, cD, mD, kD, TD, vD),
        preloadSounds: DD => {
          ED.audio.preload(Lm(DD))
        },
        onSessionEnd: () => {
          nF(kD.n), nF(Hv), nF((() => {
            mD.f.closeDialog()
          })), nF((() => {
            ED.audio.endSession()
          }))
        },
        beforeWrite: ED.beforeWrite,
        beforeOp: ED.beforeOp,
        cameraScreen: Kv,
        showCameraFacing: Qv,
        reportCameraFault: ED.reportCameraFault,
        onEventOverflow: ED.onEventOverflow,
        screenBandY: sD.l,
        replayEntities: vD.entityHooks,
        hasPackModel: ED.hasPackModel,
        connectionSuspended: ED.connectionSuspended,
        batchUpdates: DD => {
          (0, cD.unstable_batchedUpdates)(DD)
        }
      });
      return yD.attach(DD), vF.set(yD, vD), sv(yD.items, ED.audio), ED.audio.preload(Lm(Cv)),
        function(DD) {
          DD.setClientFreeCameraGrant("isDev", !1);
          const ED = ED => {
            DD.setClientFreeCameraGrant("hasDeveloperRank", ED.playerHasRank("developer"))
          };
          uF.set(DD, (0, nD.m)("userContextUpdated", ED))
        }(yD), TF || (TF = !0, (0, nD.m)("appManagerUpdated|menuStack", (DD => {
          0 === DD.length && (0, uD.q)().includes(uD.d) && (0, uD.s)(uD.d)
        }))), yD
    }

    function IF(DD) {
      try {
        DD.closeGame()
      } finally {
        var ED, aD;
        null === (ED = vF.get(DD)) || void 0 === ED || ED.stop(), vF.delete(DD), null === (aD = uF.get(DD)) || void 0 === aD || aD(), uF.delete(DD)
      }
    }
    const uF = new WeakMap
  },
  39963: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      c: () => ID,
      g: () => TD
    });
    var cD = aD(104),
      mD = aD(771),
      kD = aD(6718);

    function TD(DD, ED, aD) {
      if ("webgpu" === DD) return aD ? ((0, cD.seedGpuVendor)(aD), {
        vendor: aD,
        renderer: ""
      }) : null;
      try {
        const aD = uD(DD, ED);
        "webgl" === DD && aD && (0, mD.v)(aD);
        const TD = null === aD || void 0 === aD ? void 0 : aD.getExtension("WEBGL_debug_renderer_info");
        if (aD && TD) {
          const DD = String(aD.getParameter(TD.UNMASKED_VENDOR_WEBGL)),
            ED = String(aD.getParameter(TD.UNMASKED_RENDERER_WEBGL));
          return (0, cD.seedGpuVendor)(DD), (0, mD.C)(DD, ED), (0, kD.m)(ED), {
            vendor: DD,
            renderer: ED
          }
        }
        aD && (0, mD.C)(String(aD.getParameter(aD.VENDOR)), String(aD.getParameter(aD.RENDERER)))
      } catch {}
      return (0, kD.v)(), null
    }
    const vD = !0;
    let nD = !1;

    function sD(DD) {
      const ED = [];
      try {
        const aD = uD("webgl", DD);
        if (aD) {
          const DD = aD.getExtension("WEBGL_debug_renderer_info"),
            cD = [aD.VENDOR, aD.RENDERER, ...DD ? [DD.UNMASKED_VENDOR_WEBGL, DD.UNMASKED_RENDERER_WEBGL] : []];
          ED.push(...cD.map((DD => String(aD.getParameter(DD)))))
        }
      } catch {}
      const aD = ED.join(" ");
      nD = vD && /PowerVR|Imagination/.test(aD) && aD.includes("ANGLE"), nD && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function ID() {
      return nD
    }

    function uD(DD, ED) {
      return "transferControlToOffscreen" in ED ? "webgl" === DD ? ED.getContext("webgl2") : ED.getContext("webgl") : ED.getContext("webgl2")
    }
  },
  55081: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      g: () => vD
    });
    var cD = aD(10531),
      mD = aD(10504),
      kD = aD(148),
      TD = aD(6891);
    const vD = {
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
      ...nD("White"),
      ...nD("Orange"),
      ...nD("Magenta"),
      ...nD("Light Blue"),
      ...nD("Yellow"),
      ...nD("Lime"),
      ...nD("Pink"),
      ...nD("Gray"),
      ...nD("Light Gray"),
      ...nD("Cyan"),
      ...nD("Purple"),
      ...nD("Blue"),
      ...nD("Brown"),
      ...nD("Green"),
      ...nD("Red"),
      ...nD("Black"),
      ...nD("Draugr"),
      ...nD("Skull"),
      ...nD("Rainbow"),
      ...sD("Sheep"),
      ...sD("Cow"),
      ...sD("Pig"),
      ...sD("Horse"),
      ...sD("Camel"),
      ...sD("Wolf"),
      ...sD("Deer"),
      ...sD("Wildcat"),
      ...ID("Radar"),
      ...ID("Inactive Radar"),
      ...ID("Active Radar"),
      ...uD("Magenta"),
      ...uD("Light Gray"),
      ...uD("Red"),
      ...uD("White"),
      ...uD("Orange"),
      ...uD("Light Blue"),
      ...uD("Yellow"),
      ...uD("Lime"),
      ...uD("Pink"),
      ...uD("Gray"),
      ...uD("Cyan"),
      ...uD("Purple"),
      ...uD("Blue"),
      ...uD("Brown"),
      ...uD("Green"),
      ...uD("Black"),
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
        const DD = "Lunite Auto Miner";
        return {
          [DD]: {
            positions: [{
              block: DD,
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
          [`${DD}|meta|rot2`]: {
            positions: [{
              block: `${DD}|meta|rot2`,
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
          [`${DD}|meta|rot3`]: {
            positions: [{
              block: `${DD}|meta|rot3`,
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
          [`${DD}|meta|rot4`]: {
            positions: [{
              block: `${DD}|meta|rot4`,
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
        const DD = {
            1: DD => ({
              x: 0,
              z: DD
            }),
            2: DD => ({
              x: DD,
              z: 0
            }),
            3: DD => ({
              x: 0,
              z: -DD
            }),
            4: DD => ({
              x: -DD,
              z: 0
            })
          },
          ED = {};
        for (let aD = 1; aD <= 4; aD++) {
          const mD = 1 === aD ? "" : `|meta|rot${aD}`;
          ED[`${cD.b[0].block}${mD}`] = {
            positions: cD.b.map((ED => {
              let {
                block: cD,
                y: kD,
                z: TD
              } = ED;
              return {
                block: `${cD}${mD}`,
                y: kD,
                ...DD[aD](TD)
              }
            }))
          }
        }
        return ED
      }(),
      ... function() {
        const DD = {};
        for (let ED = 1; ED <= cD.m; ED++) {
          const aD = (0, cD.jc)(ED),
            mD = cD.q[ED - 1],
            kD = [{
              block: aD,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const DD of cD.h)
            for (let ED = 1; ED <= mD; ED++) {
              if ("southwest" === DD && 1 === ED) continue;
              const {
                x: aD,
                z: mD
              } = cD.i[DD];
              kD.push({
                block: (0, cD.fc)(DD, ED),
                x: aD,
                y: ED - 1,
                z: mD
              })
            }
          DD[aD] = {
            positions: kD
          }
        }
        return DD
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
        const DD = {};
        for (const ED in mD.m) {
          const {
            model: aD,
            meta: cD
          } = mD.m[ED];
          if ("door" === aD && !ED.includes("|") && !ED.startsWith("_") && ED === cD.rootName)
            for (let mD = 1; mD <= 4; mD++)
              for (const aD of [!1, !0]) {
                const cD = (0, TD.m)(ED, mD, aD);
                DD[cD] = {
                  positions: [{
                    block: cD,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, TD.m)(`_${ED} Top`, mD, aD),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return DD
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

    function nD(DD) {
      return {
        [`${DD} Banner`]: {
          positions: [{
            block: `${DD} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${DD} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${DD} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${DD} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${DD} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${DD} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${DD} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${DD} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${DD} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${DD} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${DD} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${DD} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${DD} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DD} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function sD(DD) {
      const ED = (0, kD.Pb)(DD);
      return {
        [ED]: {
          positions: [{
            block: ED,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ED} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ED} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${ED} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${ED}|meta|rot2`]: {
          positions: [{
            block: `${ED}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ED} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ED} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${ED} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${ED}|meta|rot3`]: {
          positions: [{
            block: `${ED}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ED} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ED} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${ED} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${ED}|meta|rot4`]: {
          positions: [{
            block: `${ED}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ED} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ED} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${ED} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function ID(DD) {
      const ED = `_${DD} Back`,
        aD = `_${DD} Dish`;
      return {
        [DD]: {
          positions: [{
            block: DD,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: ED,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: aD,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${DD}|meta|rot2`]: {
          positions: [{
            block: `${DD}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${ED}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${aD}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${DD}|meta|rot3`]: {
          positions: [{
            block: `${DD}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${ED}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${aD}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${DD}|meta|rot4`]: {
          positions: [{
            block: `${DD}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${ED}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${aD}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function uD(DD) {
      const ED = `Small ${DD} Pod`;
      return {
        [ED]: {
          positions: [{
            block: ED,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${DD} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${DD} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const SD in vD) {
      for (const DD of vD[SD].positions)
        if (DD.id = mD.m[DD.block].id, SD === DD.block && (0 !== DD.x || 0 !== DD.y || 0 !== DD.z)) throw new Error(`Multiblock "${SD}" has main block "${DD.block}" at non-origin position (${DD.x}, ${DD.y}, ${DD.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      vD[mD.m[SD].id] = vD[SD]
    }
    const yD = {};
    for (const SD in vD)
      for (const {
          block: DD,
          x: ED,
          y: aD,
          z: cD
        }
        of vD[SD].positions) {
        const kD = {
          mainMultiblock: SD,
          compX: ED,
          compY: aD,
          compZ: cD
        };
        yD[DD] = kD, yD[mD.m[DD].id] = kD
      }
  },
  44850: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      g: () => mD
    });
    const cD = ["creative", "useCreativeInventory"];

    function mD(DD) {
      return Boolean(DD("creative")) || Boolean(DD("useCreativeInventory"))
    }
  },
  39681: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      i: () => vD,
      m: () => TD,
      q: () => mD,
      r: () => cD
    });
    const cD = {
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
      mD = "/textures/dayNight/sun.png",
      kD = "/textures/dayNight/moon.png",
      TD = "/textures/dayNight/stars",
      vD = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  46164: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD,
      f: () => kD,
      g: () => vD,
      j: () => TD,
      n: () => sD
    });
    const cD = 64,
      mD = 8e3,
      kD = 20,
      TD = 10,
      vD = 5e3,
      nD = vD + 3e3;

    function sD(DD, ED) {
      const aD = JSON.stringify(ED);
      return 0 === DD.length || DD.length > cD || aD.length > mD ? (console.error(`Not sending game message ${JSON.stringify(DD.slice(0,cD))}: its type must be 1-${cD} characters and its data's JSON at most ${mD} (${aD.length})`), null) : {
        bn: DD,
        Wn: aD
      }
    }
  },
  44833: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => vD
    });
    var cD = aD(148),
      mD = aD(10592);
    const kD = new Set(mD.i),
      TD = new Map;

    function vD(DD, ED) {
      let aD = TD.get(ED);
      void 0 === aD && (aD = new Map, TD.set(ED, aD));
      let mD = aD.get(DD);
      return void 0 === mD && (mD = `${DD}${(0,cD.p)(ED)}`, aD.set(DD, mD)), mD
    }
  },
  55086: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD
    });
    const cD = {
      Rn: 1,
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
for (const DD in modules) Object.freeze(modules[DD]);