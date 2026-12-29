export const id = 82;
export const ids = [82];
export const modules = {
  54825: (hh, bh, Bh) => {
    var xh = {
      "./bedwars/bedwarsClient": [66052, 191, 229, 144, 233, 10],
      "./bridgeBattle/bridgeBattleClient": [66158, 11],
      "./buildAFactory2/buildAFactory2Client": [66164, 104, 103, 105, 101, 230, 12],
      "./carDash/carDashClient": [66221, 105, 13],
      "./classic/classicClient": [66228, 14],
      "./classic/smp2/smp2Client": [66236, 15],
      "./clutch/clutchClient": [66249, 16],
      "./containmentBreach/containmentBreachClient": [66252, 17],
      "./cooking/cookingClient": [66389, 18],
      "./defusal/defusalClient": [66391, 19],
      "./frontline/frontlineClient": [66400, 104, 103, 105, 101, 20],
      "./goalRush/goalRushClient": [66429, 21],
      "./greenville/greenvilleClient": [66432, 180, 22],
      "./hideseek/hideseekClient": [66518, 23],
      "./luckyBedwars/luckyBedwarsClient": [66521, 191, 229, 144, 233, 24],
      "./murderMystery/murderMysteryClient": [66529, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [66537, 26],
      "./oneBlock/oneBlockClient": [66543, 27],
      "./plots/plotsClient": [66564, 230, 28],
      "./pvpCiv/pvpCivClient": [66631, 29],
      "./secretSanta/secretSantaClient": [66636, 30],
      "./shooting/shootingClient": [66655, 229, 144, 31],
      "./skyIslands/skyIslandsClient": [66661, 32],
      "./skyblock/skyblockClient": [66669, 104, 326, 133, 180, 33],
      "./snowballForts/snowballFortsClient": [66767, 229, 34],
      "./tsunami/tsunamiClient": [66769, 35]
    };

    function Vh(hh) {
      if (!Bh.o(xh, hh)) return Promise.resolve().then((() => {
        var bh = new Error("Cannot find module '" + hh + "'");
        throw bh.code = "MODULE_NOT_FOUND", bh
      }));
      var bh = xh[hh],
        Vh = bh[0];
      return Promise.all(bh.slice(1).map(Bh.e)).then((() => Bh(Vh)))
    }
    Vh.keys = () => Object.keys(xh), Vh.id = 54825, hh.exports = Vh
  },
  54817: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh,
      f: () => Zh,
      j: () => th,
      l: () => Xh,
      n: () => Hh
    });
    var xh = Bh(879),
      Vh = Bh(4584),
      kh = Bh(3643),
      Oh = Bh(391);
    const vh = Object.freeze({
      wearers: null,
      shownBand: xh.h,
      nearBand: xh.h
    });

    function Zh() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function Rh(hh) {
      for (const bh of Vh.o) hh[bh] = 0
    }
    const nh = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let oh = 0,
      Wh = 0;

    function Th(hh, bh) {
      var Bh, xh;
      const Vh = hh[bh];
      return void 0 !== Vh && "default" !== (null !== (Bh = null === (xh = (0, kh.j)(bh, Vh)) || void 0 === xh ? void 0 : xh.cosmeticPack) && void 0 !== Bh ? Bh : "default")
    }

    function Hh(hh, bh, Bh, xh) {
      hh.players++, hh.aura += Bh ? 1 : 0, hh.pet += xh ? 1 : 0, hh.cape += void 0 !== bh.cape && bh.cape !== Oh.c ? 1 : 0, hh.other += Th(bh, "walk") || Th(bh, "hands") ? 1 : 0
    }

    function th(hh, bh) {
      for (const Bh of Vh.o) nh[Bh] += hh[Bh];
      oh += bh, Wh++
    }

    function fh(hh, bh, Bh) {
      const xh = Math.round(hh),
        Vh = bh.findIndex((hh => xh < hh));
      return Bh[Vh < 0 ? bh.length : Vh]
    }

    function Xh() {
      if (0 === Wh) return vh;
      const hh = {
        wearers: Vh.o.map((hh => nh[hh] / Wh)),
        shownBand: fh(oh / Wh, [1, 4, 12], xh.L),
        nearBand: fh(nh.players / Wh, [2, 6, 16], xh.z)
      };
      return Rh(nh), oh = 0, Wh = 0, hh
    }
  },
  45785: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      f: () => Oh
    });
    var xh = Bh(119),
      Vh = Bh(39837);

    function kh(hh, bh) {
      return "pet" === hh || "aura" === hh ? (0, Vh.e)(bh, hh) : null
    }

    function Oh(hh, bh) {
      var Bh, kh, Oh;
      return null !== (Bh = null !== (kh = (0, xh.c)(hh, bh)) && void 0 !== kh ? kh : null === (Oh = (0, Vh.g)(bh)) || void 0 === Oh ? void 0 : Oh.ownInFirstPerson) && void 0 !== Bh && Bh
    }
  },
  10701: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => kh
    });
    var xh = Bh(10688);
    let Vh = {
      open: async () => {
        throw new Error(xh.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function kh(hh) {
      Vh = hh
    }

    function Oh() {
      return Vh
    }
  },
  54807: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      f: () => Vh
    });
    const xh = new Map;

    function Vh(hh, bh) {
      xh.set(hh, bh)
    }

    function kh(hh) {
      return hh ? xh.get(hh) : void 0
    }
  },
  10688: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => Rh,
      j: () => nh,
      l: () => Zh
    });
    var xh = Bh(23);
    const Vh = 1500,
      kh = 1e3,
      Oh = {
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
      vh = new Set(Object.values(Oh).filter((hh => "Error" === hh.type)).map((hh => hh.text)));

    function Zh(hh) {
      return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
    }

    function Rh(hh) {
      xh.i.OW("hideBottomMessage", hh.text)
    }

    function nh(hh) {
      var bh;
      const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
      xh.i.OW("showBottomMessage", {
        message: hh.text,
        timeoutLength: Bh,
        type: hh.type
      })
    }
  },
  45776: (hh, bh, Bh) => {
    function xh(hh) {
      switch (hh.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Bh.d(bh, {
      d: () => kh,
      e: () => Oh,
      g: () => Vh,
      i: () => xh
    });
    const Vh = 8,
      kh = 4,
      Oh = 3
  },
  54815: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return bh < 0 || hh < bh ? hh : hh - bh
    }
    Bh.d(bh, {
      c: () => xh
    })
  },
  13758: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(19),
      Vh = Bh(1109),
      kh = Bh(87);

    function Oh() {
      const hh = xh.d.get("clientEscMenuOptions");
      return xh.d.get("isTouchScreen") || (0, kh.isMobile)() ? (0, Vh.v)(hh) : hh.mouseSensitivity
    }
  },
  54799: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      f: () => Vh
    });
    const xh = ["recording", "freecam", "keyframe"];

    function Vh() {
      const hh = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(hh[1]) << 32n | BigInt(hh[0])
    }
  },
  44404: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh,
      f: () => Zh,
      h: () => vh
    });
    var xh = Bh(1535),
      Vh = Bh(44382);
    const kh = new TextDecoder,
      Oh = new TextEncoder;

    function vh(hh, bh) {
      const Bh = hh.queries.entityName(bh);
      if (Bh === Vh.Hc) return;
      const Oh = hh.memoryData(hh.scratch(), 4 + Bh, 4, "entity_name's answer");
      if (!Oh) return;
      const vh = Oh.getUint32(0, !0),
        Zh = kh.decode(new Uint8Array(Oh.buffer, Oh.byteOffset + 4, Bh));
      return (0, xh.c)(Zh, !1, vh === Vh.Vd ? null : vh)
    }

    function Zh(hh, bh, Bh) {
      const xh = Oh.encode(Bh);
      if (xh.length > Vh.ub) return !1;
      const kh = hh.memoryView(Uint8Array, hh.scratch(), xh.length, "has_effect's name");
      return !!kh && (kh.set(xh), 1 === hh.queries.hasEffect(bh, xh.length))
    }

    function Rh(hh, bh, Bh, xh) {
      const Oh = hh.queries.blockData(bh, Bh, xh);
      if (Oh === Vh.Hc) return;
      const vh = hh.memoryView(Uint8Array, hh.scratch(), Oh, "block_data's answer");
      return vh ? JSON.parse(kh.decode(vh)) : void 0
    }
  },
  39663: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      g: () => Zh
    });
    var xh = Bh(19);
    const Vh = 24,
      kh = "farNametags",
      Oh = 1e5;

    function vh() {
      var hh;
      return null === (hh = xh.d.get("showDistantNametags")) || void 0 === hh || hh
    }

    function Zh() {
      var hh;
      return null !== (hh = function() {
        const hh = new URLSearchParams(window.location.search).get(kh),
          bh = null === hh || "" === hh ? NaN : Number(hh);
        return Number.isFinite(bh) && bh >= 0 ? Math.min(bh, Oh) : null
      }()) && void 0 !== hh ? hh : vh() ? 0 : Vh
    }
  },
  45768: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      blockIdOf: () => yH,
      clearWasmCameraScreen: () => dv,
      creativeItemIds: () => mO.creativeItemIds,
      decodeMapSettings: () => rH,
      drainTextRerasters: () => Jo.c,
      enchantmentPerksOf: () => mO.enchantmentPerksOf,
      endGameHost: () => kt,
      followCursorAim: () => PH,
      followMenuPrefs: () => JZ,
      loadAudio: () => ht,
      loadClientGame: () => uH,
      loadTextIcons: () => Jo.g,
      rasterText: () => Io.c,
      readBoardToEdit: () => GH,
      readDrawCensus: () => UH.g,
      reloadTextImages: () => Jo.n,
      setTextHost: () => Jo.o,
      setTextLocalPlayer: () => Jo.p,
      showInCreativeInvenOf: () => mO.showInCreativeInvenOf,
      startGameHost: () => Vt,
      startShellAnalytics: () => nH,
      startSkyFeed: () => WW,
      textChanged: () => Jo.t,
      warmText: () => Io.h,
      wasmCameraScreen: () => pv,
      watchTouchWalkKeys: () => YH
    });
    var xh = Bh(66),
      Vh = (Bh(42740), Bh(1334)),
      kh = Bh(42930),
      Oh = Bh(133);
    const vh = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Zh = Bh(23),
      Rh = Bh(6909),
      nh = Bh(42925),
      oh = Bh(1578),
      Wh = Bh(402),
      Th = Bh(138),
      Hh = Bh(410);
    const th = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Hh.j.map((hh => `${hh} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...Th.i, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var fh = Bh(8389),
      Xh = Bh(42340),
      Kh = Bh(44382);
    const mh = Kh.Bb / 4,
      wh = Kh.n.PlaySound,
      lh = Kh.n.SoundReset,
      Ch = fh.lb.ReplayFailed,
      ih = fh.lb.RecorderEvent;
    class Yh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = hh, this.memory = bh, this.audio = Bh, this.serverIds = new Int32Array(256).fill(Kh.dd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Kh.r.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Kh.O(hh, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.Khh(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(hh, bh) {
        const Bh = this.eventView();
        return new Uint8Array(Bh.buffer, Bh.byteOffset + hh, bh)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Kh.r.localId(this.apiView, 0)
      }
      localDeaths() {
        return Kh.r.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const hh = this.apiView,
          bh = Kh.r.entRenderPtr(hh, 0),
          Bh = Kh.r.entVisPtr(hh, 0),
          xh = Kh.r.entCapacity(hh, 0);
        if (bh !== this.renderPtr || Bh !== this.visPtr || xh !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = bh, this.visPtr = Bh, this.capacity = xh, this.renderBuffer = this.buffer;
          const hh = this.memoryView(Float32Array, bh, xh * mh, "the render array"),
            Vh = this.memoryView(Uint8Array, Bh, xh, "the visibility array");
          this.renderCapacity = hh && Vh ? xh : 0, this.render = hh && Vh ? hh : new Float32Array(0), this.vis = hh && Vh ? Vh : new Uint8Array(0)
        }
      }
      memoryView(hh, bh, Bh, xh) {
        try {
          return (0, Xh.q)(hh, this.memory().buffer, bh, Bh, xh)
        } catch (Vh) {
          return this.keepCorruption(Vh), null
        }
      }
      memoryData(hh, bh, Bh, xh) {
        try {
          return (0, Xh.f)(this.memory().buffer, hh, bh, Bh, xh)
        } catch (Vh) {
          return this.keepCorruption(Vh), null
        }
      }
      scratchData(hh, bh) {
        const Bh = this.scratch(),
          xh = this.scratchView;
        return (null === xh || void 0 === xh ? void 0 : xh.buffer) === this.memory().buffer && xh.byteOffset === Bh && xh.byteLength >= hh ? xh : (this.scratchView = this.memoryData(Bh, hh, 8, bh), this.scratchView)
      }
      reportCorruption(hh) {
        this.keepCorruption(new Xh.c(hh))
      }
      keepCorruption(hh) {
        if (!(hh instanceof Xh.c)) throw hh;
        this.corruption ??= hh
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(hh, bh, Bh) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: xh,
          len: Vh
        } = hh;
        this.eventsPtr = xh, this.eventsLen = Vh, this.eventsBuffer = null;
        const kh = this.eventView();
        for (let Rh = 0; Rh < Vh;) {
          const hh = kh.getUint32(Rh, !0),
            Bh = 65535 & hh,
            xh = hh >>> 16,
            Vh = Rh + fh.jb;
          if (Bh === Kh.n.EntitySpawned) {
            var Oh;
            if (xh !== Kh.Ib.BYTES) throw Ih(Bh, Rh, xh);
            const hh = Kh.Ib.serverId(kh, Vh);
            this.spawned(hh, Kh.Ib.index(kh, Vh), Kh.Ib.kind(kh, Vh)), null === (Oh = bh.entityAdded) || void 0 === Oh || Oh.call(bh, hh)
          } else if ((Bh === Kh.n.ChunkSlot || Bh === Kh.n.EntityInfoChanged) && !(0, Kh.ne)(Bh, kh, Vh, xh, bh)) throw Ih(Bh, Rh, xh);
          Rh = Vh + (0, fh.Ce)(xh)
        }
        try {
          var vh;
          null === (vh = bh.afterPrescan) || void 0 === vh || vh.call(bh), this.throwCorruption(), !Bh() && this.dispatch(hh, bh, Bh) && (this.throwCorruption(), this.applyListener(), void 0 !== hh.afterWalkMs && (hh.afterWalkMs = performance.now()), bh.afterWalk(hh.kind)), this.throwCorruption()
        } catch (Zh) {
          throw Zh instanceof Xh.c && (this.corruption ??= Zh), Zh
        } finally {
          Bh() || null !== this.corruption || this.applyDespawns(Vh, bh)
        }
      }
      applyDespawns(hh, bh) {
        const Bh = this.eventView();
        for (let Vh = 0; Vh < hh;) {
          const hh = Bh.getUint32(Vh, !0),
            kh = Vh + fh.jb;
          if ((65535 & hh) === Kh.n.EntityDespawned && hh >>> 16 === Kh.Ib.BYTES) {
            const hh = Kh.Ib.serverId(Bh, kh);
            var xh;
            if (this.despawned(hh, Kh.Ib.index(Bh, kh))) null === (xh = bh.entityRemoved) || void 0 === xh || xh.call(bh, hh)
          }
          Vh = kh + (0, fh.Ce)(hh >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(hh, bh, Bh) {
        const {
          len: xh,
          net: Vh,
          netOffsets: kh
        } = hh;
        let Oh = this.eventView(),
          vh = 0;
        const Zh = bh.netBatch;
        for (let Yh = 0; Yh < xh;) {
          const hh = Oh.getUint32(Yh, !0),
            Qh = 65535 & hh,
            Lh = hh >>> 16,
            ph = Yh + fh.jb,
            Jh = vh < Vh.length && kh[vh] === Yh;
          if (Jh && null !== Zh && void 0 !== Zh && Zh.joins(Vh[vh])) {
            const hh = vh;
            let Rh = ph + (0, fh.Ce)(Lh);
            for (vh++; Rh < xh && vh < Vh.length && kh[vh] === Rh && Zh.joins(Vh[vh]);) Rh += fh.jb + (0, fh.Ce)(Oh.getUint32(Rh, !0) >>> 16), vh++;
            const nh = vh;
            if (Zh.run((() => {
                for (let xh = hh; xh < nh && !Bh(); xh++) bh.netEvent(Vh[xh])
              })), Bh()) return !1;
            Oh = this.eventView(), Yh = Rh;
            continue
          }
          let Sh = !1;
          if (Jh) bh.netEvent(Vh[vh]), vh++, Sh = !0;
          else if (Qh === fh.lb.LocalPlayerBound) {
            var Rh;
            if (Lh !== fh.Xb) throw Ih(Qh, Yh, Lh);
            null === (Rh = bh.localPlayerBound) || void 0 === Rh || Rh.call(bh, Oh.getInt32(ph, !0)), Sh = !0
          } else if (Qh === fh.lb.LocalHurt) {
            var nh;
            if (Lh !== fh.Wb) throw Ih(Qh, Yh, Lh);
            null === (nh = bh.localHurt) || void 0 === nh || nh.call(bh, Oh.getInt32(ph, !0), Oh.getFloat32(ph + 4, !0), Oh.getUint32(ph + 8, !0)), Sh = !0
          } else if (Qh === fh.lb.AttackHit) {
            var oh;
            if (Lh !== fh.m) throw Ih(Qh, Yh, Lh);
            const hh = Oh.getFloat32(ph, !0),
              Bh = Oh.getFloat32(ph + 4, !0),
              xh = Oh.getFloat32(ph + 8, !0),
              Vh = Oh.getUint32(ph + 12, !0);
            null === (oh = bh.attackHit) || void 0 === oh || oh.call(bh, hh, Bh, xh, 0 !== (Vh & fh.y.Crit), 0 !== (Vh & fh.y.HitSelf))
          } else if (Qh === fh.lb.PhysicsType) {
            var Wh;
            if (Lh !== fh.yc) throw Ih(Qh, Yh, Lh);
            null === (Wh = bh.physicsType) || void 0 === Wh || Wh.call(bh, Oh.getUint32(ph, !0), Oh.getInt32(ph + 4, !0)), Sh = !0
          } else if (Qh === fh.lb.VehicleEffect) {
            var Th;
            const hh = dh(Oh, ph, Lh);
            if (null === hh) throw Ih(Qh, Yh, Lh);
            null === (Th = bh.vehicleEffect) || void 0 === Th || Th.call(bh, hh.op, hh.name, hh.icon, hh.level, hh.durationMs), Sh = !0
          } else if (Qh === fh.lb.ZoomChanged) {
            var Hh;
            if (Lh !== fh.me) throw Ih(Qh, Yh, Lh);
            null === (Hh = bh.zoomChanged) || void 0 === Hh || Hh.call(bh, Oh.getFloat32(ph, !0), Oh.getUint8(ph + 4)), Sh = !0
          } else if (Qh === fh.lb.ZoomDisabled) {
            var th;
            if (0 !== Lh) throw Ih(Qh, Yh, Lh);
            null === (th = bh.zoomDisabled) || void 0 === th || th.call(bh), Sh = !0
          } else if (Qh === fh.lb.BhopDisabled) {
            var Xh;
            if (0 !== Lh) throw Ih(Qh, Yh, Lh);
            null === (Xh = bh.bhopDisabled) || void 0 === Xh || Xh.call(bh), Sh = !0
          } else if (Qh === fh.lb.GameCamera) {
            var mh;
            null === (mh = bh.gameCamera) || void 0 === mh || mh.call(bh, new Uint8Array(Oh.buffer, Oh.byteOffset + ph, Lh).slice()), Sh = !0
          } else if (Qh === Kh.n.ChunkSlot || Qh === Kh.n.EntityInfoChanged);
          else if (Qh >= wh && Qh <= lh) {
            if (this.audio && !this.audio.onAudioEvent(Qh, Oh, ph, Lh)) throw Ih(Qh, Yh, Lh)
          } else if (Qh >= Ch && Qh <= ih) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Qh, Oh, ph, Lh)) throw Ih(Qh, Yh, Lh);
              Sh = !0
            }
          } else if (Qh >= Kh.od && Qh <= Kh.rd && Qh !== fh.lb.EnvLighting) {
            if (!(0, Kh.ne)(Qh, Oh, ph, Lh, bh)) throw Ih(Qh, Yh, Lh);
            Sh = !0
          }
          if (Sh) {
            if (Bh()) return !1;
            Oh = this.eventView()
          }
          Yh = ph + (0, fh.Ce)(Lh)
        }
        return !Bh()
      }
      applyListener() {
        var hh;
        if (!this.audio) return;
        const bh = Kh.r.audioViewPtr(this.apiView, 0),
          Bh = this.memory().buffer;
        let xh = this.audioView;
        (null === (hh = xh) || void 0 === hh ? void 0 : hh.buffer) === Bh && xh.byteOffset === bh || (xh = (0, Xh.f)(Bh, bh, Kh.s.BYTES, 8, "the audio view"), this.audioView = xh), xh && this.audio.applyListener(xh)
      }
      indexOf(hh) {
        return this.indexById.get("number" === typeof hh ? hh : +hh)
      }
      isLocal(hh) {
        return hh !== Kh.dd && hh === Kh.r.localId(this.apiView, 0)
      }
      mC(hh) {
        const bh = [0, 0, 0];
        return this.readPosition("number" === typeof hh ? hh : +hh, bh) ? bh : null
      }
      readPosition(hh, bh) {
        const Bh = this.apiView;
        if (void 0 !== this.indexById.get(hh) && this.isLocal(hh)) {
          for (let hh = 0; hh < 3; hh++) bh[hh] = Kh.r.localPos(Bh, 0, hh);
          return !0
        }
        return this.readDrawnPosition(hh, bh)
      }
      readDrawnPosition(hh, bh) {
        const Bh = this.apiView,
          xh = this.indexById.get(hh);
        if (void 0 === xh || xh >= this.renderCapacity) return bh[0] = bh[1] = bh[2] = NaN, !1;
        const Vh = xh * mh;
        for (let kh = 0; kh < 3; kh++) bh[kh] = this.render[Vh + kh] + Kh.r.origin(Bh, 0, kh);
        return !0
      }
      checkValid(hh) {
        return void 0 !== this.indexOf(hh)
      }
      isAlive(hh) {
        const bh = this.indexOf(hh);
        if (void 0 === bh) return null;
        if (this.ensureViews(), bh >= this.renderCapacity) return null;
        const Bh = this.vis[bh];
        return 0 === Bh ? null : 0 !== (Bh & Kh.le.Alive)
      }
      getEntityType(hh) {
        const bh = this.indexOf(hh);
        return void 0 === bh ? this.isLocal("number" === typeof hh ? hh : +hh) ? "Player" : null : Lh(this.kinds[bh])
      }
      spawned(hh, bh, Bh) {
        if (bh >= 1048576) throw new Xh.c(`entity ${hh} spawned at index ${bh}`);
        this.ensureIndex(bh), this.serverIds[bh] === hh && null !== this.idStr[bh] || (this.idStr[bh] = String(hh)), this.serverIds[bh] = hh, this.kinds[bh] = Bh, this.indexById.set(hh, bh)
      }
      despawned(hh, bh) {
        let Bh = !1;
        return this.indexById.get(hh) === bh && (this.indexById.delete(hh), Bh = !0), bh < this.serverIds.length && this.serverIds[bh] === hh && (this.serverIds[bh] = Kh.dd, this.kinds[bh] = 0, this.idStr[bh] = null), Bh
      }
      ensureIndex(hh) {
        const bh = this.serverIds.length;
        if (hh < bh) return;
        let Bh = 2 * bh;
        for (; Bh <= hh;) Bh *= 2;
        const xh = new Int32Array(Bh).fill(Kh.dd);
        xh.set(this.serverIds), this.serverIds = xh;
        const Vh = new Uint16Array(Bh);
        Vh.set(this.kinds), this.kinds = Vh;
        for (let kh = bh; kh < Bh; kh++) this.idStr.push(null)
      }
      eventView() {
        const hh = this.memory().buffer;
        return hh !== this.eventsBuffer && (this.eventsBuffer = hh, this.events = new DataView(hh, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const hh = this.memory().buffer;
        this.buffer = hh, this.viewPtr < 0 && (this.viewPtr = this.core.G9()), this.view = new DataView(hh, this.viewPtr, Kh.r.BYTES), this.rereadDirectory()
      }
    }

    function Qh(hh) {
      return hh >>> Kh.c === Kh.o.Item
    }

    function Lh(hh) {
      var bh, Bh;
      const xh = hh & Kh.f;
      switch (hh >>> Kh.c) {
        case Kh.o.Lifeform:
          return null !== (bh = Wh.h[xh]) && void 0 !== bh ? bh : null;
        case Kh.o.Throwable:
          return null !== (Bh = th[xh]) && void 0 !== Bh ? Bh : null;
        case Kh.o.Mesh:
          return "Mesh";
        case Kh.o.Audio:
          return "AudioEntity";
        case Kh.o.Item:
          return "Item";
        default:
          return null
      }
    }
    const ph = new TextDecoder;

    function dh(hh, bh, Bh) {
      if (Bh < fh.Nd.HEAD_BYTES) return null;
      const xh = hh.getUint32(bh, !0),
        Vh = hh.getUint32(bh + 20, !0),
        kh = hh.getUint32(bh + 24, !0),
        Oh = fh.Nd.HEAD_BYTES + (0, fh.Ce)(Vh);
      if (xh !== fh.Nd.UPDATE && xh !== fh.Nd.REMOVE || Vh > Bh || Oh + kh > Bh) return null;
      const vh = (Bh, xh) => ph.decode(new Uint8Array(hh.buffer, hh.byteOffset + bh + Bh, xh)),
        Zh = hh.getFloat64(bh + 12, !0);
      return {
        op: xh,
        level: hh.getFloat64(bh + 4, !0),
        durationMs: Number.isNaN(Zh) ? null : Zh,
        name: vh(fh.Nd.HEAD_BYTES, Vh),
        icon: vh(Oh, kh)
      }
    }

    function Ih(hh, bh, Bh) {
      return new Xh.c(`event ${hh} at ${bh} of ${Bh} bytes`)
    }
    var Jh = Bh(43086),
      Sh = Bh(734),
      ah = Bh(44466);
    var Nh = Bh(14167),
      gh = Bh(42950),
      Fh = Bh(2662),
      sh = Bh(13467),
      qh = Bh(44801),
      zh = Bh(2598),
      ch = Bh(42866);
    const Dh = ["linear", "easeIn", "easeOut", "easeInOut"],
      jh = ["feet", "eye"],
      eh = ["movement", "camera", "cursor"],
      Gh = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function yh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (hh === bh || Number.isNaN(hh) && Number.isNaN(bh)) return !0;
      if ("object" !== typeof hh || "object" !== typeof bh || null === hh || null === bh || Array.isArray(hh) !== Array.isArray(bh)) return !1;
      const xh = hh,
        Vh = bh;
      for (const kh of new Set([...Object.keys(xh), ...Object.keys(Vh)]))
        if (!Bh.includes(kh) && !yh(xh[kh], Vh[kh])) return !1;
      return !0
    }
    const Ph = 1e4,
      rh = 10,
      Uh = 120,
      Ah = 128,
      Mh = 5e3,
      Eh = 1e4,
      uh = 5e3,
      hb = 200,
      bb = 333,
      Bb = 180,
      xb = 64,
      Vb = 6e5,
      kb = 64,
      Ob = 128,
      vb = 360,
      Zb = 90,
      Rb = 1e6,
      nb = 1e-6,
      ob = -1,
      Wb = 2,
      Tb = "#000000";
    var Hb = Bh(43127);

    function tb(hh, bh, Bh, xh) {
      if (!(xh > 0)) return bh;
      const Vh = bh > hh ? Math.min(bh, hh + Bh / xh) : Math.max(bh, hh - Bh / xh);
      return Math.abs(bh - Vh) < 1e-9 ? bh : Vh
    }
    class fb {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.fC = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Tb,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(hh) {
        !this.isGoingOut() && this.sinceTurnMs < bb ? this.waiting = {
          turn: "out",
          transition: hh
        } : (this.waiting = null, this.startOut(hh))
      }
      fadeIn(hh) {
        this.isGoingOut() ? this.sinceTurnMs < bb ? this.waiting = {
          turn: "in",
          minMs: hh
        } : (this.waiting = null, this.startIn(hh)) : this.waiting = null
      }
      advance(hh) {
        const bh = this.waiting;
        if (null === bh) return this.step(hh);
        const Bh = bb - this.sinceTurnMs;
        if (Bh > hh) return this.step(hh);
        const xh = this.step(Bh);
        return this.waiting = null, "out" === bh.turn ? this.startOut(bh.transition) : this.startIn(bh.minMs), this.step(hh - Bh) || xh
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(hh) {
        ("in" === this.phase || null === this.phase && this.clearMs < bb) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = hh.colour), this.outMs = hh.outMs, this.holdMs = hh.holdMs, this.inMs = hh.inMs
      }
      startIn(hh) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(hh, this.inMs)
      }
      step(hh) {
        const bh = this.screen;
        this.sinceTurnMs += hh, null === this.phase && (this.clearMs += hh);
        let Bh = !1,
          xh = hh;
        if ("out" === this.phase) {
          const Vh = (1 - bh.alpha) * this.outMs;
          if (bh.alpha = tb(bh.alpha, 1, hh, this.outMs), bh.alpha < 1) return !1;
          this.phase = "hold", this.fC = 0, xh = Math.max(0, hh - Vh), Bh = !0
        }
        let Vh = hh;
        if ("hold" === this.phase) {
          this.fC += xh;
          const hh = Math.min(this.fC - this.holdMs, this.sinceTurnMs - bb);
          if (hh < 0 || Bh) return Bh;
          this.phase = "in", this.sinceTurnMs = hh, Vh = hh
        }
        return "in" === this.phase && (bh.alpha = tb(bh.alpha, 0, Vh, this.inMs), bh.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Bh
      }
    }
    const Xb = {
      YF: 0,
      SF: 0
    };

    function Kb(hh, bh) {
      return bh[0] = hh[0], bh[1] = hh[1], bh[2] = hh[2], bh
    }

    function mb(hh, bh) {
      return Kb(hh.position, bh.position), bh.heading = hh.heading, bh.pitch = hh.pitch, bh.fov = hh.fov, bh
    }

    function wb(hh, bh) {
      return Array.isArray(hh) && hh.length === bh && hh.every(Number.isFinite)
    }

    function lb(hh) {
      return wb(hh.position, 3) && Number.isFinite(hh.heading) && Number.isFinite(hh.pitch) && Number.isFinite(hh.fov)
    }
    const Cb = Dh,
      ib = eh,
      Yb = jh;

    function Qb(hh, bh, Bh, xh) {
      return Number.isFinite(hh) ? Math.min(Bh, Math.max(bh, hh)) : xh
    }

    function Lb(hh, bh, Bh) {
      return void 0 !== hh && Number.isFinite(hh) ? Math.min(Bh, Math.max(bh, hh)) : void 0
    }

    function pb(hh) {
      const bh = Rb;
      return [Math.min(bh, Math.max(-bh, hh[0])), Math.min(bh, Math.max(-bh, hh[1])), Math.min(bh, Math.max(-bh, hh[2]))]
    }

    function db(hh) {
      return "string" === typeof hh ? hh : wb(hh, 3) ? pb(hh) : void 0
    }
    const Ib = new RegExp("^-[1-9][0-9]*$");

    function Jb(hh) {
      return "string" === typeof hh && Ib.test(hh)
    }

    function Sb(hh) {
      const bh = [];
      if (!Array.isArray(hh)) return bh;
      for (const Bh of hh.slice(0, kb)) {
        const hh = db(Bh);
        void 0 === hh || "string" === typeof hh && !Jb(hh) || bh.push(hh)
      }
      return bh
    }

    function ab(hh) {
      if (!wb(hh, 3)) return;
      const bh = Math.max(Math.abs(hh[0]), Math.abs(hh[1]), Math.abs(hh[2])),
        Bh = Math.hypot(hh[0] / bh, hh[1] / bh, hh[2] / bh);
      return 0 === bh || bh * Bh < nb ? void 0 : [hh[0] / bh / Bh, hh[1] / bh / Bh, hh[2] / bh / Bh]
    }

    function Nb(hh) {
      if (void 0 !== hh) return "string" === typeof hh ? Cb.includes(hh) ? hh : void 0 : wb(hh, 4) ? [Qb(hh[0], 0, 1, 0), Qb(hh[1], ob, Wb, 0), Qb(hh[2], 0, 1, 1), Qb(hh[3], ob, Wb, 1)] : "linear"
    }

    function gb(hh) {
      if (hh) return {
        maxYaw: Qb(hh.maxYaw, 0, Bb, 0),
        maxPitch: Qb(hh.maxPitch, 0, Bb, 0),
        returnMs: Lb(hh.returnMs, 0, Eh)
      }
    }
    const Fb = new RegExp("^#[0-9a-fA-F]{6}$");

    function sb(hh) {
      var bh;
      if ("object" !== typeof hh || null === hh) return;
      const Bh = uh,
        xh = hb;
      return {
        colour: "string" === typeof hh.colour && Fb.test(hh.colour) ? hh.colour : Tb,
        outMs: Qb(hh.outMs, xh, Bh, xh),
        holdMs: Qb(null !== (bh = hh.holdMs) && void 0 !== bh ? bh : 0, 0, Bh, 0),
        inMs: Qb(hh.inMs, xh, Bh, xh)
      }
    }

    function qb(hh) {
      return !0 === hh || void 0
    }

    function zb(hh) {
      if ("object" !== typeof hh || null === hh) return !1;
      const bh = hh.lookAt;
      return Number.isFinite(hh.timeMs) && wb(hh.position, 3) && (void 0 === bh || "string" === typeof bh || wb(bh, 3))
    }

    function cb(hh) {
      return {
        ...hh,
        timeMs: Qb(hh.timeMs, 0, Vb, 0),
        position: pb(hh.position),
        lookAt: db(hh.lookAt),
        lookDirection: ab(hh.lookDirection),
        fov: Lb(hh.fov, rh, Uh),
        easing: Nb(hh.easing)
      }
    }

    function Db(hh) {
      const bh = [];
      if (!Array.isArray(hh)) return bh;
      for (const Bh of hh.slice(0, xb)) {
        if (!zb(Bh)) continue;
        const hh = cb(Bh);
        (0 === bh.length || hh.timeMs > bh[bh.length - 1].timeMs) && bh.push(hh)
      }
      return bh
    }
    var jb = Bh(43130),
      eb = Bh(4644);

    function Gb(hh, bh) {
      for (let Bh = 0; Bh < bh.length; Bh++) bh[Bh] = hh[Bh]
    }

    function yb(hh, bh) {
      var Bh;
      return null !== (Bh = hh.fov) && void 0 !== Bh ? Bh : bh.getDefaultFov()
    }

    function Pb(hh, bh, Bh, xh, Vh) {
      const kh = 2 / xh,
        Oh = Math.exp(-kh * Vh);
      for (let vh = 0; vh < hh.length; vh++) {
        const xh = hh[vh] - Bh[vh],
          Zh = (bh[vh] + kh * xh) * Vh;
        hh[vh] = Bh[vh] + (xh + Zh) * Oh, bh[vh] = (bh[vh] - kh * Zh) * Oh
      }
    }
    class rb {
      constructor(hh, bh, Bh, xh) {
        var Vh, kh, Oh, vh, Zh;
        this.settings = hh, this.IW = bh, this.targets = Bh, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.gJ = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, ch.r)((0, zh.e)(null !== (Vh = hh.viewHeading) && void 0 !== Vh ? Vh : 0)),
          pitch: (0, ch.i)((0, zh.e)(null !== (kh = hh.viewElevation) && void 0 !== kh ? kh : 45))
        }, this.closestDistance = null !== (Oh = hh.closestDistance) && void 0 !== Oh ? Oh : Math.min(6, null !== (vh = hh.furthestDistance) && void 0 !== vh ? vh : 1 / 0), this.furthestDistance = null !== (Zh = hh.furthestDistance) && void 0 !== Zh ? Zh : Math.max(64, this.closestDistance);
        const Rh = (0, ch.f)(this.base.heading, this.base.pitch, this.forward),
          nh = xh.position,
          oh = this.closestDistance;
        this.goal = [nh[0] + Rh[0] * oh, nh[1] + Rh[1] * oh, nh[2] + Rh[2] * oh, oh, this.base.heading, this.base.pitch]
      }
      update(hh, bh, Bh) {
        var xh, Vh;
        this.placeGoal(null !== (xh = this.settings.fov) && void 0 !== xh ? xh : this.IW.getBaseFov()), this.goal[4] = (0, ch.v)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const kh = null !== (Vh = this.settings.smoothMs) && void 0 !== Vh ? Vh : 400;
        !this.started || kh < 1 ? (Gb(this.goal, this.smoothed), this.gJ.fill(0), this.started = !0) : Pb(this.smoothed, this.gJ, this.goal, kh, hh), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ch.i)(this.smoothed[5]), bh.apply(this.angles, Bh);
        const Oh = (0, ch.f)(Bh.heading, Bh.pitch, this.forward);
        for (let vh = 0; vh < 3; vh++) Bh.position[vh] = this.smoothed[vh] - Oh[vh] * this.smoothed[3];
        Bh.fov = yb(this.settings, this.IW)
      }
      continueFrom(hh) {
        hh instanceof rb && (Gb(hh.goal, this.goal), Gb(hh.smoothed, this.smoothed), Gb(hh.gJ, this.gJ), this.framedTargets = hh.framedTargets, this.started = hh.started)
      }
      reset() {
        this.gJ.fill(0), this.started = !1
      }
      placeGoal(hh) {
        var bh;
        let Bh = 0;
        for (const Rh of this.settings.targets) {
          const hh = this.targets.currentAimPoint(Rh);
          hh && Kb(hh, this.pointAt(Bh++))
        }
        if (Bh > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const hh = this.targets.aimPoint(this.IW.localPlayerId);
          hh && Kb(hh, this.pointAt(Bh++))
        }
        const xh = this.goal;
        if (0 === Bh) return void(xh[3] = this.withinDistances(xh[3]));
        for (let Rh = 0; Rh < 3; Rh++) {
          let hh = 1 / 0,
            bh = -1 / 0;
          for (let xh = 0; xh < Bh; xh++) hh = Math.min(hh, this.points[xh][Rh]), bh = Math.max(bh, this.points[xh][Rh]);
          xh[Rh] = (hh + bh) / 2
        }
        let Vh = 0;
        for (let Rh = 0; Rh < Bh; Rh++) {
          const hh = this.points[Rh];
          Vh = Math.max(Vh, Math.hypot(hh[0] - xh[0], hh[1] - xh[1], hh[2] - xh[2]))
        }
        const kh = Math.tan((0, zh.e)(hh) / 2),
          Oh = Math.atan(kh * (!0 === this.settings.letterbox ? eb.h : 1)),
          vh = Math.atan(kh * this.IW.getAspectRatio()),
          Zh = (Vh + (null !== (bh = this.settings.padding) && void 0 !== bh ? bh : 2)) / Math.sin(Math.min(Oh, vh));
        xh[3] = this.withinDistances(Zh)
      }
      withinDistances(hh) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, hh))
      }
      pointAt(hh) {
        return hh === this.points.length && this.points.push([0, 0, 0]), this.points[hh]
      }
    }
    class Ub {
      constructor(hh) {
        this.limits = hh, this.yawOffset = 0, this.pitchOffset = 0, this.mD = 0, this.pointedAt = null
      }
      continueFrom(hh) {
        this.limits && (this.yawOffset = hh.yawOffset, this.pitchOffset = hh.pitchOffset, this.mD = hh.mD)
      }
      update(hh, bh) {
        const Bh = this.limits;
        if (!Bh) return;
        const xh = Number.isFinite(bh.YF) ? bh.YF : 0,
          Vh = Number.isFinite(bh.SF) ? bh.SF : 0;
        if (bh.pointedAt) this.mD = 0, this.pointedAt = {
          heading: bh.pointedAt.heading,
          pitch: bh.pointedAt.pitch
        };
        else if (0 !== xh || 0 !== Vh) this.mD = 0, this.yawOffset += xh, this.pitchOffset += Vh;
        else {
          const bh = Math.max(0, this.mD + hh - 200) - Math.max(0, this.mD - 200);
          if (this.mD += hh, void 0 !== Bh.returnMs && bh > 0) {
            const hh = Bh.returnMs > 0 ? Math.exp(-3 * bh / Bh.returnMs) : 0;
            this.yawOffset *= hh, this.pitchOffset *= hh
          }
        }
        this.clampOffsets(Bh)
      }
      clampOffsets(hh) {
        if (hh.maxYaw >= 180) this.yawOffset = (0, ch.u)(0, this.yawOffset);
        else {
          const bh = (0, zh.e)(hh.maxYaw);
          this.yawOffset = Math.max(-bh, Math.min(bh, this.yawOffset))
        }
        const bh = (0, zh.e)(hh.maxPitch);
        this.pitchOffset = Math.max(-bh, Math.min(bh, this.pitchOffset))
      }
      apply(hh, bh) {
        this.pointedAt && this.limits && (this.yawOffset = (0, ch.u)(hh.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - hh.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Bh = (0, ch.i)(hh.pitch + this.pitchOffset);
        this.pitchOffset = Bh - hh.pitch, bh.heading = (0, ch.r)(hh.heading + this.yawOffset), bh.pitch = Bh
      }
      unapply(hh, bh) {
        bh.heading = (0, ch.r)(hh.heading - this.yawOffset), bh.pitch = (0, ch.i)(hh.pitch - this.pitchOffset)
      }
    }
    const Ab = 1e-6;

    function Mb(hh) {
      return Math.sqrt(hh[0] * hh[0] + hh[1] * hh[1] + hh[2] * hh[2])
    }

    function Eb(hh, bh, Bh, xh, Vh) {
      const kh = Vh * Vh,
        Oh = kh * Vh;
      return (2 * Oh - 3 * kh + 1) * hh + (Oh - 2 * kh + Vh) * bh + (-2 * Oh + 3 * kh) * Bh + (Oh - kh) * xh
    }

    function ub(hh, bh, Bh, xh, Vh) {
      const kh = Vh * Vh;
      return (6 * kh - 6 * Vh) * hh + (3 * kh - 4 * Vh + 1) * bh + (-6 * kh + 6 * Vh) * Bh + (3 * kh - 2 * Vh) * xh
    }

    function hB(hh, bh) {
      const Bh = bh[0] - hh[0],
        xh = bh[1] - hh[1],
        Vh = bh[2] - hh[2];
      return Math.sqrt(Bh * Bh + xh * xh + Vh * Vh)
    }

    function bB(hh, bh, Bh, xh, Vh, kh) {
      for (let Oh = 0; Oh < 3; Oh++) kh[Oh] = Vh ? hh[Oh] * xh : Bh[Oh] - bh[Oh];
      return Vh && function(hh, bh) {
        const Bh = Mb(hh);
        if (Bh > bh) {
          const xh = bh / Bh;
          hh[0] *= xh, hh[1] *= xh, hh[2] *= xh
        }
      }(kh, 3 * hB(bh, Bh)), kh
    }

    function BB(hh, bh, Bh, xh) {
      for (let Vh = 0; Vh < 3; Vh++) xh[Vh] = 6 * (bh[Vh] - hh[Vh]) - 2 * Bh[Vh];
      if (Mb(xh) < Ab)
        for (let Vh = 0; Vh < 3; Vh++) xh[Vh] = bh[Vh] - hh[Vh];
      return xh
    }

    function xB(hh, bh) {
      return [2 * bh[0] - hh[0], 2 * bh[1] - hh[1], 2 * bh[2] - hh[2]]
    }

    function VB(hh, bh, Bh, xh, Vh, kh, Oh) {
      if (!kh && !Oh) return 0;
      const vh = kh ? hh : 2 * bh - Bh,
        Zh = Oh ? Bh : 2 * bh - hh,
        Rh = kh ? xh : Vh,
        nh = Oh ? Vh : xh,
        oh = (bh - vh) / Rh,
        Wh = (Zh - bh) / nh;
      if (oh * Wh <= 0) return 0;
      const Th = (Zh - vh) / (Rh + nh),
        Hh = 3 * Math.min(Math.abs(oh), Math.abs(Wh));
      return Math.max(-Hh, Math.min(Hh, Th))
    }

    function kB(hh, bh, Bh, xh, Vh, kh, Oh) {
      const {
        u: vh,
        segmentMs: Zh
      } = hh;
      if (!hh.curved) return Bh + (xh - Bh) * vh;
      return Eb(Bh, VB(bh, Bh, xh, hh.beforeMs, Zh, kh, !0) * Zh, xh, VB(Bh, xh, Vh, Zh, hh.afterMs, !0, Oh) * Zh, vh)
    }

    function OB(hh) {
      return Math.abs(hh.pitch) >= ch.c
    }
    class vB {
      constructor(hh, bh, Bh, xh, Vh) {
        this.nodes = hh, this.prevNodes = Bh, this.nextNodes = xh, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = hh.map(((hh, Bh) => this.nodeTangent(bh, Vh, Bh)))
      }
      sample(hh, bh, Bh) {
        const {
          index: xh,
          toIndex: Vh,
          segmentMs: kh,
          curved: Oh
        } = hh, vh = this.fromAngles, Zh = this.toAngles, Rh = this.nodeAngles(xh, Bh.position, bh, vh), nh = this.nodeAngles(Vh, Bh.position, bh, Zh);
        if (kh > 0 && "aim" !== Rh && "aim" !== nh && this.liveTangent(hh, vh)) return Bh.heading = (0, ch.r)(vh.heading), void(Bh.pitch = vh.pitch);
        if ("none" === Rh && "none" === nh) return;
        !Oh && kh > 0 && ("tangent" === Rh && this.liveTangent(hh, vh), "tangent" === nh && this.liveTangent(hh, Zh)), "none" === Rh ? (0, ch.j)(Zh, vh) : "none" === nh && (0, ch.j)(vh, Zh);
        const oh = Oh && hh.beforeIndex >= 0 && "none" !== this.nodeAngles(hh.beforeIndex, Bh.position, bh, this.beforeAngles),
          Wh = Oh && hh.afterIndex >= 0 && "none" !== this.nodeAngles(hh.afterIndex, Bh.position, bh, this.afterAngles),
          Th = (0, ch.v)(vh.heading, Zh.heading),
          Hh = kB(hh, oh ? (0, ch.v)(vh.heading, this.beforeAngles.heading) : 0, vh.heading, Th, Wh ? (0, ch.v)(Th, this.afterAngles.heading) : 0, oh, Wh);
        Bh.heading = (0, ch.r)(Hh), Bh.pitch = (0, ch.i)(kB(hh, this.beforeAngles.pitch, vh.pitch, Zh.pitch, this.afterAngles.pitch, oh, Wh))
      }
      nodeAngles(hh, bh, Bh, xh) {
        const Vh = this.rawNodeAngles(hh, bh, Bh, xh);
        return "none" !== Vh && OB(xh) && !this.borrowHeading(this.prevNodes[hh], bh, Bh, xh) && this.borrowHeading(this.nextNodes[hh], bh, Bh, xh), Vh
      }
      borrowHeading(hh, bh, Bh, xh) {
        const Vh = this.borrowedAngles;
        return !(hh < 0 || "none" === this.rawNodeAngles(hh, bh, Bh, Vh) || OB(Vh)) && (xh.heading = Vh.heading, !0)
      }
      rawNodeAngles(hh, bh, Bh, xh) {
        const Vh = this.nodes[hh].keyframe;
        if (Vh.lookDirection) return (0, ch.n)(Vh.lookDirection, xh), "aim";
        if (void 0 !== Vh.lookAt) {
          const hh = Bh(Vh.lookAt);
          if (hh) return (0, ch.o)(bh, hh, xh), "aim"
        }
        const kh = this.tangents[hh];
        return kh ? ((0, ch.j)(kh, xh), "tangent") : "none"
      }
      liveTangent(hh, bh) {
        const Bh = this.nodes[hh.index].position,
          xh = this.nodes[hh.toIndex].position,
          Vh = this.derivative;
        for (let kh = 0; kh < 3; kh++) Vh[kh] = ub(Bh[kh], hh.fromTangent[kh], xh[kh], hh.toTangent[kh], hh.u);
        return Mb(Vh) > 1e-9 ? ((0, ch.n)(Vh, bh), !0) : !(hB(Bh, xh) < Ab) && ((0, ch.n)(BB(Bh, xh, hh.u < .5 ? hh.toTangent : hh.fromTangent, Vh), bh), !0)
      }
      nodeTangent(hh, bh, Bh) {
        var xh;
        const Vh = hh[Bh];
        if (Mb(Vh) > 1e-9) return (0, ch.n)(Vh, {
          heading: 0,
          pitch: 0
        });
        const kh = null !== (xh = this.restDirectionTo(Bh, Bh + 1, hh, bh)) && void 0 !== xh ? xh : this.restDirectionTo(Bh, Bh - 1, hh, bh);
        return kh ? (0, ch.n)(kh, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(hh, bh, Bh, xh) {
        const Vh = this.nodes[hh],
          kh = this.nodes[bh];
        if (!kh || hB(Vh.position, kh.position) < Ab) return null;
        const [Oh, vh] = bh > hh ? [Vh, kh] : [kh, Vh], Zh = bB(Bh[bh], Oh.position, vh.position, vh.timeMs - Oh.timeMs, xh, [0, 0, 0]);
        return BB(Oh.position, vh.position, Zh, [0, 0, 0])
      }
    }

    function ZB(hh, bh) {
      const Bh = hh.lookDirection || bh.lookDirection ? function(hh, bh) {
        if (!hh || !bh) return hh === bh;
        const Bh = Mb(hh),
          xh = Mb(bh);
        return Math.hypot(hh[0] / Bh - bh[0] / xh, hh[1] / Bh - bh[1] / xh, hh[2] / Bh - bh[2] / xh) < Ab
      }(hh.lookDirection, bh.lookDirection) : (xh = hh.lookAt, Vh = bh.lookAt, "object" !== typeof xh || "object" !== typeof Vh ? xh === Vh : hB(xh, Vh) < Ab);
      var xh, Vh;
      return hB(hh.position, bh.position) < Ab && hh.fov === bh.fov && Bh
    }
    class RB {
      constructor(hh, bh, Bh) {
        if (this.smooth = bh, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === hh.length) throw new Error("A camera path needs at least one keyframe");
        for (let Oh = 1; Oh < hh.length; Oh++)
          if (!(hh[Oh].timeMs > hh[Oh - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = hh.map((hh => {
          var bh;
          return {
            timeMs: hh.timeMs,
            position: [...hh.position],
            keyframe: hh,
            easing: (0, Hb.v)(null !== (bh = hh.easing) && void 0 !== bh ? bh : "linear")
          }
        }));
        const xh = this.nodes[0],
          Vh = this.nodes[this.nodes.length - 1],
          kh = Bh && this.nodes.length > 1;
        kh && !ZB(xh.keyframe, Vh.keyframe) && this.nodes.push({
          ...xh,
          timeMs: Vh.timeMs + (Vh.timeMs - xh.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = kh ? this.nodes[this.nodes.length - 1].timeMs - xh.timeMs : 0, this.prevNodes = this.nodes.map(((hh, bh) => this.neighbour(bh, -1))), this.nextNodes = this.nodes.map(((hh, bh) => this.neighbour(bh, 1))), this.prevGaps = this.prevNodes.map(((hh, bh) => hh >= 0 ? this.gapMs(bh, -1) : 0)), this.nextGaps = this.nextNodes.map(((hh, bh) => hh >= 0 ? this.gapMs(bh, 1) : 0)), this.velocities = this.nodes.map(((hh, bh) => {
          const Bh = this.prevNodes[bh],
            xh = this.nextNodes[bh];
          return function(hh, bh, Bh, xh, Vh, kh) {
            if (kh[0] = 0, kh[1] = 0, kh[2] = 0, !hh && !Bh) return kh;
            const Oh = null !== hh && void 0 !== hh ? hh : xB(null !== Bh && void 0 !== Bh ? Bh : bh, bh),
              vh = null !== Bh && void 0 !== Bh ? Bh : xB(null !== hh && void 0 !== hh ? hh : bh, bh),
              Zh = hh ? xh : Vh,
              Rh = Bh ? Vh : xh,
              nh = hB(Oh, bh),
              oh = hB(bh, vh);
            if (nh < Ab || oh < Ab) return kh;
            const Wh = Math.sqrt(nh),
              Th = Math.sqrt(oh),
              Hh = (Wh + Th) / (Zh + Rh);
            for (let th = 0; th < 3; th++) {
              const hh = (bh[th] - Oh[th]) / Wh - (vh[th] - Oh[th]) / (Wh + Th) + (vh[th] - bh[th]) / Th;
              kh[th] = hh * Hh
            }
            return kh
          }(Bh >= 0 ? this.nodes[Bh].position : null, hh.position, xh >= 0 ? this.nodes[xh].position : null, this.prevGaps[bh], this.nextGaps[bh], [0, 0, 0])
        })), this.aim = new vB(this.nodes, this.velocities, this.prevNodes, this.nextNodes, bh)
      }
      sample(hh, bh, Bh, xh) {
        const Vh = this.findSegment(this.pathTime(hh));
        this.samplePosition(Vh, xh.position), this.aim.sample(Vh, bh, xh);
        const {
          beforeIndex: kh,
          afterIndex: Oh
        } = Vh;
        xh.fov = kB(Vh, kh >= 0 ? this.fovAt(kh, Bh) : 0, this.fovAt(Vh.index, Bh), this.fovAt(Vh.toIndex, Bh), Oh >= 0 ? this.fovAt(Oh, Bh) : 0, kh >= 0, Oh >= 0)
      }
      pathTime(hh) {
        const bh = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || hh <= bh) return hh;
        const Bh = hh - bh;
        return bh + Bh - this.loopMs * Math.floor(Bh / this.loopMs)
      }
      findSegment(hh) {
        const bh = this.nodes,
          Bh = this.segment;
        let xh = Bh.index;
        for (hh < bh[xh].timeMs && (xh = 0); xh < bh.length - 2 && bh[xh + 1].timeMs <= hh;) xh++;
        const Vh = Math.min(xh + 1, bh.length - 1),
          kh = bh[Vh].timeMs - bh[xh].timeMs;
        return Bh.index = xh, Bh.toIndex = Vh, Bh.segmentMs = kh, Bh.u = kh > 0 ? (0, Hb.r)((hh - bh[xh].timeMs) / kh, bh[xh].easing) : 1, Bh.curved = this.smooth && kh > 0, Bh.beforeIndex = this.prevNodes[xh], Bh.afterIndex = this.nextNodes[Vh], Bh.beforeMs = this.prevGaps[xh], Bh.afterMs = this.nextGaps[Vh], Bh
      }
      samplePosition(hh, bh) {
        const {
          fromTangent: Bh,
          toTangent: xh,
          curved: Vh
        } = hh, kh = this.nodes[hh.index].position, Oh = this.nodes[hh.toIndex].position;
        bB(this.velocities[hh.index], kh, Oh, hh.segmentMs, Vh, Bh), bB(this.velocities[hh.toIndex], kh, Oh, hh.segmentMs, Vh, xh);
        const vh = hh.u;
        for (let Zh = 0; Zh < 3; Zh++) bh[Zh] = Vh ? Eb(kh[Zh], Bh[Zh], Oh[Zh], xh[Zh], vh) : kh[Zh] + (Oh[Zh] - kh[Zh]) * vh
      }
      fovAt(hh, bh) {
        var Bh;
        return null !== (Bh = this.nodes[hh].keyframe.fov) && void 0 !== Bh ? Bh : bh
      }
      neighbour(hh, bh) {
        const Bh = this.nodes.length - 1,
          xh = hh + bh;
        return xh >= 0 && xh <= Bh ? xh : this.loopMs <= 0 || Bh < 2 ? -1 : xh < 0 ? Bh - 1 : 1
      }
      gapMs(hh, bh) {
        const Bh = this.nodes.length - 1;
        if (1 === bh) {
          const bh = hh === Bh ? 0 : hh;
          return this.nodes[bh + 1].timeMs - this.nodes[bh].timeMs
        }
        const xh = 0 === hh ? Bh : hh;
        return this.nodes[xh].timeMs - this.nodes[xh - 1].timeMs
      }
    }

    function nB(hh, bh, Bh) {
      return null !== Bh && Number.isFinite(Bh) ? (hh.set(bh, Bh), Bh) : hh.get(bh)
    }
    class oB {
      constructor(hh) {
        this.IW = hh, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = bh => hh.getEntityPosition(bh), this.readAimPoint = bh => hh.getEntityAimPoint(bh)
      }
      aimPoint(hh) {
        return "string" !== typeof hh ? wb(hh, 3) ? hh : null : this.resolve(hh, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(hh) {
        const bh = "string" === typeof hh ? this.IW.getEntityAimPoint(hh) : hh;
        return bh && wb(bh, 3) ? bh : null
      }
      feetPosition(hh) {
        return this.resolve(hh, this.readFeet, this.lastFeet)
      }
      heading(hh) {
        const bh = nB(this.lastHeadings, hh, this.IW.getEntityHeading(hh));
        return void 0 !== bh ? bh : hh === this.IW.localPlayerId ? 0 : this.heading(this.IW.localPlayerId)
      }
      pitch(hh) {
        var bh;
        return null !== (bh = nB(this.lastPitches, hh, this.IW.getEntityPitch(hh))) && void 0 !== bh ? bh : 0
      }
      lookHeading(hh) {
        var bh;
        return null !== (bh = nB(this.lastLookHeadings, hh, this.IW.getEntityLookHeading(hh))) && void 0 !== bh ? bh : this.heading(hh)
      }
      resolve(hh, bh, Bh) {
        const xh = bh(hh);
        let Vh = Bh.get(hh);
        return xh && wb(xh, 3) ? (Vh || (Vh = [0, 0, 0], Bh.set(hh, Vh)), Vh[0] = xh[0], Vh[1] = xh[1], Vh[2] = xh[2], Vh) : Vh || (hh === this.IW.localPlayerId ? null : this.resolve(this.IW.localPlayerId, bh, Bh))
      }
    }
    const WB = 20 * Math.PI / 180,
      TB = Math.cos(WB);
    class HB {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(hh, bh, Bh, xh) {
        this.advance(xh);
        const Vh = this.slice;
        hh < bh && (hh < this.nearest[Vh] || !this.holdsAlong(Vh, Bh)) && (this.nearest[Vh] = hh, this.nearestDir.set(Bh, 3 * Vh));
        let kh = Math.min(hh, bh);
        for (let Zh = 0; Zh < 8; Zh++) this.nearest[Zh] < kh && this.holdsAlong(Zh, Bh) && (kh = this.nearest[Zh]);
        const Oh = this.distance,
          vh = Oh < 0 || kh <= Oh ? kh : kh + (Oh - kh) * Math.exp(-xh / 150);
        return bh - vh < .001 ? (this.reset(), bh) : (this.distance = vh, vh)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      Cbh(hh) {
        this.distance = hh.distance, this.nearest.set(hh.nearest), this.nearestDir.set(hh.nearestDir), this.slice = hh.slice, this.sliceLeftMs = hh.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(hh, bh) {
        const Bh = 3 * hh;
        return bh[0] * this.nearestDir[Bh] + bh[1] * this.nearestDir[Bh + 1] + bh[2] * this.nearestDir[Bh + 2] >= TB
      }
      advance(hh) {
        if (hh >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= hh; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function tB(hh) {
      return {
        heading: hh.heading,
        pitch: hh.pitch
      }
    }

    function fB(hh, bh) {
      Number.isFinite(hh.heading) && Number.isFinite(hh.pitch) || (0, ch.j)(bh, hh)
    }

    function XB(hh, bh, Bh, xh, Vh) {
      if (bh) return void(0, ch.n)(bh, Vh);
      const kh = xh.aimPoint(Bh);
      kh && (0, ch.o)(hh, kh, Vh)
    }
    class KB {
      constructor(hh, bh, Bh, xh) {
        this.settings = hh, this.IW = bh, this.targets = Bh, this.base = void 0, this.base = tB(xh)
      }
      update(hh, bh, Bh) {
        var xh;
        const Vh = this.settings;
        Kb(Vh.position, Bh.position), XB(Vh.position, Vh.lookDirection, null !== (xh = Vh.lookAt) && void 0 !== xh ? xh : this.IW.localPlayerId, this.targets, this.base), bh.apply(this.base, Bh), Bh.fov = yb(Vh, this.IW)
      }
      continueFrom(hh) {
        hh instanceof KB && (0, ch.j)(hh.base, this.base)
      }
      reset(hh) {
        fB(this.base, hh)
      }
    }
    class mB {
      constructor(hh, bh, Bh, xh) {
        this.settings = hh, this.IW = bh, this.targets = Bh, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.gJ = [0, 0, 0], this.started = !1, this.pull = new HB, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new jb.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = tB(xh), this.goal = [...xh.position]
      }
      update(hh, bh, Bh, xh) {
        var Vh, kh;
        const Oh = this.settings,
          vh = null !== (Vh = Oh.target) && void 0 !== Vh ? Vh : this.IW.localPlayerId,
          Zh = this.targets.feetPosition(vh),
          Rh = "eye" === Oh.anchor,
          nh = Rh && !Oh.lookDirection && void 0 === Oh.lookAt;
        this.drag.update(xh);
        let oh = !1;
        var Wh, Th;
        Zh && (oh = this.foundFeet && hB(this.lastFeet, Zh) > 32 + .1 * hh, Kb(Zh, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Wh = Rh ? this.targets.aimPoint(vh) : null) && void 0 !== Wh ? Wh : Zh, vh), nh || this.drag.orbit(this.goal, null !== (Th = this.targets.aimPoint(vh)) && void 0 !== Th ? Th : Zh));
        const Hh = null !== (kh = Oh.smoothMs) && void 0 !== kh ? kh : 0;
        !this.started || Hh < 1 || oh ? (Kb(this.goal, this.smoothed), this.gJ.fill(0), this.started = !0) : Pb(this.smoothed, this.gJ, this.goal, Hh, hh), oh && this.pull.reset(), Kb(this.smoothed, Bh.position);
        const th = !0 === Oh.avoidTerrain ? this.pullIn(vh, hh, Bh) : 1;
        let fh = this.goal;
        if ("target" === Oh.offsetSpace) fh = Bh.position;
        else if (th < 1) {
          fh = this.aimOrigin;
          for (let hh = 0; hh < 3; hh++) fh[hh] = Bh.position[hh] + (this.goal[hh] - this.smoothed[hh]) * th
        }
        if (nh) {
          const bh = this.targets.lookHeading(vh),
            Bh = this.targets.pitch(vh),
            xh = 1 - Math.exp(-hh / 50),
            Vh = (0, ch.r)(this.eyeHeading + (0, ch.u)(this.eyeHeading, bh) * xh),
            kh = this.eyePitch + (Bh - this.eyePitch) * xh,
            Oh = vh !== this.IW.localPlayerId && Number.isFinite(Vh) && Number.isFinite(kh) && !oh;
          this.eyeHeading = Oh ? Vh : (0, ch.r)(bh), this.eyePitch = Oh ? kh : Bh, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var Xh;
          this.eyeHeading = NaN, this.eyePitch = NaN, XB(fh, Oh.lookDirection, null !== (Xh = Oh.lookAt) && void 0 !== Xh ? Xh : vh, this.targets, this.base)
        }
        bh.apply(nh && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Bh), Bh.fov = yb(Oh, this.IW)
      }
      continueFrom(hh) {
        hh instanceof mB && yh(hh.settings.target, this.settings.target) && ((0, ch.j)(hh.base, this.base), Kb(hh.goal, this.goal), Kb(hh.lastFeet, this.lastFeet), this.foundFeet = hh.foundFeet, Kb(hh.smoothed, this.smoothed), Kb(hh.gJ, this.gJ), this.started = hh.started, this.eyeHeading = hh.eyeHeading, this.eyePitch = hh.eyePitch, hh.settings.anchor === this.settings.anchor && this.drag.Cbh(hh.drag), !0 === hh.settings.avoidTerrain && this.pull.Cbh(hh.pull))
      }
      reset(hh) {
        fB(this.base, hh), this.gJ.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(hh, bh, Bh) {
        const xh = this.targets.aimPoint(hh),
          Vh = Bh.position,
          kh = xh ? hB(xh, Vh) : NaN;
        if (!xh || !(kh > 0)) return this.pull.reset(), 1;
        const Oh = this.toCamera;
        for (let Zh = 0; Zh < 3; Zh++) Oh[Zh] = (Vh[Zh] - xh[Zh]) / kh;
        const vh = this.pull.update(function(hh, bh, Bh, xh) {
          const Vh = hh.raycastTerrain(bh, Bh, xh);
          return null !== Vh && Number.isFinite(Vh) ? Math.min(xh, Math.max(0, Vh - .2)) : xh
        }(this.IW, xh, Oh, kh), kh, Oh, bh);
        if (vh >= kh) return 1;
        for (let Zh = 0; Zh < 3; Zh++) Vh[Zh] = xh[Zh] + Oh[Zh] * vh;
        return vh / kh
      }
      placeGoal(hh, bh) {
        const Bh = this.settings.offset;
        let xh = Bh[0],
          Vh = Bh[2];
        if ("target" === this.settings.offsetSpace) {
          const hh = this.targets.heading(bh),
            kh = Math.cos(hh),
            Oh = Math.sin(hh);
          xh = Bh[0] * kh + Bh[2] * Oh, Vh = -Bh[0] * Oh + Bh[2] * kh
        }
        this.goal[0] = hh[0] + xh, this.goal[1] = hh[1] + Bh[1], this.goal[2] = hh[2] + Vh
      }
    }
    class wB {
      constructor(hh, bh, Bh, xh) {
        var Vh, kh;
        this.settings = hh, this.IW = bh, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = hh.keyframes.length > 0 ? new RB(hh.keyframes, null === (Vh = hh.smooth) || void 0 === Vh || Vh, null !== (kh = hh.loop) && void 0 !== kh && kh) : null, this.base = mb(xh, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = hh => Bh.aimPoint(hh)
      }
      update(hh, bh, Bh) {
        this.elapsedMs += hh;
        const xh = yb(this.settings, this.IW);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, xh, this.base) : this.base.fov = xh, Kb(this.base.position, Bh.position), Bh.fov = this.base.fov, bh.apply(this.base, Bh)
      }
      continueFrom(hh) {
        hh instanceof wB && yh(hh.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = hh.elapsedMs, mb(hh.base, this.base))
      }
      reset(hh) {
        fB(this.base, hh), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function lB(hh, bh) {
      return function(hh, bh) {
        return yh(hh, bh, Gh)
      }(hh, bh)
    }
    class CB {
      constructor(hh, bh, Bh) {
        var xh;
        this.settings = hh, this.IW = bh, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Vh = null !== Bh && Bh.settings.mode === hh.mode,
          kh = Vh ? Bh.pose : bh.getDefaultPose();
        this.pose = mb(kh, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = mb(Vh ? Bh.lastGoodPose : kh, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new Ub(hh.playerLook), this.targets = null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.targets) && void 0 !== xh ? xh : new oB(bh);
        const Oh = mb(kh, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        Vh && Bh.look.unapply(Oh, Oh), this.mode = function(hh, bh, Bh, xh) {
          switch (hh.mode) {
            case "fixed":
              return new KB(hh, bh, Bh, xh);
            case "follow":
              return new mB(hh, bh, Bh, xh);
            case "path":
              return new wB(hh, bh, Bh, xh);
            case "frame":
              return new rb(hh, bh, Bh, xh)
          }
        }(hh, bh, this.targets, Oh), Vh && (this.look.continueFrom(Bh.look), this.mode.continueFrom(Bh.mode))
      }
      update(hh, bh) {
        return this.look.update(hh, bh), this.mode.update(hh, this.look, this.pose, bh), lb(this.pose) ? mb(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), mb(this.lastGoodPose, this.pose), this.mode.reset(lb(this.lastGoodPose) ? this.lastGoodPose : this.IW.getDefaultPose())), this.pose
      }
    }

    function iB(hh) {
      return [0, 0, hh[2], hh[3]]
    }
    class YB {
      constructor(hh) {
        this.IW = hh, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new fb, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(hh) {
        const bh = function(hh) {
          if ("object" !== typeof hh || null === hh) return {
            mode: "default"
          };
          const bh = {
              blendInMs: Lb(hh.blendInMs, 0, Ph),
              blendEasing: Nb(hh.blendEasing),
              transition: sb(hh.transition),
              letterbox: qb(hh.letterbox),
              hideHud: qb(hh.hideHud)
            },
            Bh = {
              mode: "default",
              ...bh
            };
          if ("default" === hh.mode || "fixed" === hh.mode && !wb(hh.position, 3)) return Bh;
          const xh = {
            ...bh,
            fov: Lb(hh.fov, rh, Uh),
            playerFacing: (Vh = hh.playerFacing, ib.includes(Vh) ? Vh : void 0),
            playerLook: gb(hh.playerLook)
          };
          var Vh, kh, Oh;
          switch (hh.mode) {
            case "fixed":
              return {
                ...hh, ...xh, position: pb(hh.position), lookAt: db(hh.lookAt), lookDirection: ab(hh.lookDirection)
              };
            case "follow":
              return {
                ...hh, ...xh, target: "string" === typeof hh.target ? hh.target : void 0, anchor: (Oh = hh.anchor, Yb.includes(Oh) ? Oh : void 0), lookAt: db(hh.lookAt), offset: (kh = hh.offset, Array.isArray(kh) ? [Qb(kh[0], -Ah, Ah, 0), Qb(kh[1], -Ah, Ah, 0), Qb(kh[2], -Ah, Ah, 0)] : [0, 0, 0]), lookDirection: ab(hh.lookDirection), smoothMs: Lb(hh.smoothMs, 0, Mh)
              };
            case "path":
              return {
                ...hh, ...xh, keyframes: Db(hh.keyframes)
              };
            case "frame":
              return {
                ...hh, ...xh, targets: Sb(hh.targets), viewHeading: Lb(hh.viewHeading, -vb, vb), viewElevation: Lb(hh.viewElevation, 0, Zb), padding: Lb(hh.padding, 0, Ob), closestDistance: Lb(hh.closestDistance, 0, Ob), furthestDistance: Lb(hh.furthestDistance, 0, Ob), smoothMs: Lb(hh.smoothMs, 0, Mh)
              };
            default:
              return Bh
          }
        }(hh);
        if (yh(bh, this.pending ? this.pending.settings : this.settings)) return;
        const Bh = lB(this.settings, bh);
        if (void 0 !== bh.transition && !Bh) return this.pending = {
          settings: bh,
          shot: "default" === bh.mode ? null : new CB(bh, this.IW, null)
        }, void this.fade.fadeOut(bh.transition);
        const xh = null !== this.pending;
        this.pending = null, !xh && Bh || this.fade.fadeIn(hb), this.show(bh, !1)
      }
      show(hh, bh) {
        var Bh, xh;
        if (yh(hh, this.settings)) return;
        const Vh = !bh && lB(this.settings, hh);
        this.settings = hh;
        const kh = null !== this.blend && this.blend.elapsedMs > 0,
          Oh = mb(this.hasOutput ? this.output : this.IW.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === hh.mode ? null : new CB(hh, this.IW, bh ? null : this.shot), Vh) return;
        const vh = bh || !this.shot && !this.hasOutput ? 0 : null !== (Bh = hh.blendInMs) && void 0 !== Bh ? Bh : 0;
        if (vh <= 0) return void(this.blend = null);
        const Zh = (0, Hb.v)(null !== (xh = hh.blendEasing) && void 0 !== xh ? xh : "easeInOut");
        this.blend = {
          from: Oh,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: vh,
          easing: kh ? iB(Zh) : Zh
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
      update(hh, bh) {
        const Bh = Number.isFinite(hh) && hh > 0 ? hh : 0;
        if (this.fade.advance(Bh) && null !== this.pending) {
          const {
            settings: hh
          } = this.pending;
          this.pending = null, this.show(hh, !0)
        }
        this.loadingPositions.length = 0;
        const xh = this.pending;
        if (null !== xh && void 0 !== xh && xh.shot) {
          const hh = "path" === xh.settings.mode ? 0 : Bh;
          this.noteLoadingPosition(xh.shot.update(hh, Xb).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Vh = this.shot ? this.shot.update(Bh, bh) : this.IW.getDefaultPose();
        this.shot && this.noteLoadingPosition(Vh.position);
        const kh = this.blend;
        if (!kh) return this.writeOutput(Vh);
        kh.elapsedMs += Bh;
        const Oh = Math.min(1, kh.elapsedMs / kh.durationMs);
        if (kh.headingDelta = Number.isFinite(kh.headingDelta) ? (0, ch.v)(kh.headingDelta, Vh.heading - kh.from.heading) : (0, ch.u)(kh.from.heading, Vh.heading), function(hh, bh, Bh, xh, Vh) {
            for (let kh = 0; kh < 3; kh++) Vh.position[kh] = hh.position[kh] + (bh.position[kh] - hh.position[kh]) * xh;
            Vh.heading = (0, ch.r)(hh.heading + Bh * xh), Vh.pitch = hh.pitch + (bh.pitch - hh.pitch) * xh, Vh.fov = hh.fov + (bh.fov - hh.fov) * xh
          }(kh.from, Vh, kh.headingDelta, (0, Hb.r)(Oh, kh.easing), this.mixed), Oh >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else kh.fromScripted && this.noteLoadingPosition(kh.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(hh) {
        if (hh.every(Number.isFinite)) {
          const bh = this.loadingPositions;
          bh.push(Kb(hh, this.loadingSlots[bh.length]))
        }
      }
      writeOutput(hh) {
        const bh = this.output;
        lb(hh) ? mb(hh, bh) : this.hasOutput || mb(this.IW.getDefaultPose(), bh), bh.pitch = (0, ch.i)(bh.pitch);
        const Bh = this.IW.getDefaultFov(),
          xh = Number.isFinite(Bh) && Bh > 0 && Bh < 180,
          Vh = xh ? Math.min(rh, Bh) : rh,
          kh = xh ? Math.max(Uh, Bh) : Uh;
        return bh.fov = Number.isFinite(bh.fov) ? Math.min(kh, Math.max(Vh, bh.fov)) : kh, this.hasOutput = !0, bh
      }
    }
    var QB = Bh(44417),
      LB = Bh(4843),
      pB = Bh(429);

    function dB(hh, bh) {
      switch (hh) {
        case pB.q.next:
          return 1;
        case pB.q.previous:
          return -1;
        case pB.q.view:
          return bh.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class IB {
      constructor(hh, bh) {
        this.now = hh, this.core = bh, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var hh, bh;
        return null !== (hh = null === (bh = this.predicted) || void 0 === bh ? void 0 : bh.settings) && void 0 !== hh ? hh : null
      }
      serverCamera(hh) {
        const bh = this.afterReset || null === hh || void 0 === hh ? void 0 : hh.switchSeq;
        this.afterReset = !1;
        const Bh = "number" === typeof bh && Number.isInteger(bh) && bh >= 0 ? bh : void 0,
          xh = this.serverSeq;
        if (this.serverSeq = Bh, void 0 === Bh || void 0 !== xh && Bh < xh) return this.sent = null !== Bh && void 0 !== Bh ? Bh : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, Bh);
        const Vh = this.predicted;
        return null === Vh || ("follow" !== (null === hh || void 0 === hh ? void 0 : hh.mode) ? (this.drop(), !0) : !(Bh < Vh.seq) && (this.predicted = null, !0))
      }
      click(hh, bh, Bh, xh) {
        var Vh, kh;
        if (!bh || null === dB(hh, bh) || void 0 === this.serverSeq) return null;
        const Oh = this.now();
        Oh - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = Oh;
        const vh = ++this.sent,
          Zh = function(hh, bh, Bh, xh) {
            const Vh = dB(hh, bh),
              {
                order: kh
              } = bh;
            if (null === Vh || 0 === Vh || "follow" !== Bh.mode || void 0 === Bh.target) return null;
            const Oh = (0, pB.Kc)(kh, Bh.target, Vh);
            if (null === Oh || Oh === Bh.target) return null;
            const vh = xh(Oh);
            if (null === vh) return null;
            const [Zh, Rh, nh] = vh, oh = kh.includes(Bh.target) ? xh(Bh.target) : null, Wh = null !== oh && Math.hypot(oh[0] - Zh, oh[1] - Rh, oh[2] - nh) <= pB.u;
            return {
              ...Bh,
              target: Oh,
              blendInMs: Wh ? pB.x : 0
            }
          }(hh, bh, null !== (Vh = null === (kh = this.predicted) || void 0 === kh ? void 0 : kh.settings) && void 0 !== Vh ? Vh : Bh, xh);
        if ("follow" !== (null === Zh || void 0 === Zh ? void 0 : Zh.mode) || void 0 === Zh.target) return null;
        this.predicted = {
          seq: vh,
          settings: Zh
        };
        const Rh = Number(Zh.target);
        var nh;
        Number.isInteger(Rh) && (null === (nh = this.core) || void 0 === nh || nh.predict(Rh, vh));
        return Zh
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var hh;
        null !== this.predicted && (this.predicted = null, null === (hh = this.core) || void 0 === hh || hh.clear())
      }
    }

    function JB(hh) {
      if (!Jb(hh)) return null;
      const bh = Number(hh);
      return (0 | bh) === bh ? bh : null
    }
    class SB {
      constructor(hh) {
        this.api = hh, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Lx = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Kh.dd, this.localName = String(Kh.dd)
      }
      readView() {
        this.defaultPoseRead = !1, this.Lx = null;
        const hh = this.api.queries.directorView() >= Kh.ob.BYTES ? this.api.scratchData(Kh.ob.BYTES, "the director's view") : null;
        null !== hh && (this.defaultFov = (0, zh.r)(Kh.ob.fov(hh, 0)), this.baseFov = (0, zh.r)(Kh.ob.baseFov(hh, 0)), this.aspect = Kh.ob.aspect(hh, 0), this.bodyHeading = Kh.ob.bodyHeading(hh, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(hh) {
        this.viewHeading = hh
      }
      get localPlayerId() {
        const hh = Kh.r.localId(this.api.apiView, 0);
        return hh !== this.localId && (this.localId = hh, this.localName = String(hh)), this.localName
      }
      getEntityPosition(hh) {
        return this.readEntity(hh) ? this.entityFeet : null
      }
      getEntityAimPoint(hh) {
        return this.readEntity(hh) ? this.entityAim : null
      }
      getEntityHeading(hh) {
        const bh = JB(hh);
        if (null === bh) return null;
        const Bh = Kh.r.localId(this.api.apiView, 0);
        return bh === Bh && Bh !== Kh.dd ? this.viewHeading : this.readEntity(hh) ? this.entityHeading : null
      }
      getEntityPitch(hh) {
        return this.readEntity(hh) ? this.entityPitch : null
      }
      getEntityLookHeading(hh) {
        return this.readEntity(hh) ? this.entityLookHeading : null
      }
      raycastTerrain(hh, bh, Bh) {
        const xh = this.api.queries.cameraSweep(hh[0], hh[1], hh[2], bh[0], bh[1], bh[2], Bh);
        return xh < Bh - 1e-6 ? xh : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const hh = this.defaultPose;
        hh.fov = this.defaultFov;
        const bh = this.api.queries.directorDefaultPose() >= Kh.db.BYTES ? this.api.scratchData(Kh.db.BYTES, "the director's default pose") : null;
        if (null === bh) return hh;
        for (let Bh = 0; Bh < 3; Bh++) hh.position[Bh] = Kh.db.eye(bh, 0, Bh);
        return hh.heading = Kh.db.heading(bh, 0), hh.pitch = Kh.db.pitch(bh, 0), hh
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
      readEntity(hh) {
        const bh = JB(hh);
        if (null === bh) return !1;
        if (bh === this.Lx) return this.entityLive;
        this.Lx = bh;
        const Bh = this.api.queries.directorEntity(bh) >= Kh.hb.BYTES ? this.api.scratchData(Kh.hb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Bh, null === Bh) return !1;
        for (let kh = 0; kh < 3; kh++) this.entityFeet[kh] = Kh.hb.feet(Bh, 0, kh), this.entityAim[kh] = this.entityFeet[kh];
        this.entityAim[1] += Kh.hb.eyeHeight(Bh, 0), this.entityHeading = Kh.hb.heading(Bh, 0);
        const xh = Kh.hb.pitch(Bh, 0);
        this.entityPitch = Number.isNaN(xh) ? null : xh;
        const Vh = Kh.hb.lookHeading(Bh, 0);
        return this.entityLookHeading = Number.isNaN(Vh) ? null : Vh, !0
      }
    }
    const aB = {
        mode: "default"
      },
      NB = {
        show: () => {},
        clear: () => {}
      };

    function gB() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class FB {
      constructor(hh) {
        this.options = hh, this.IW = void 0, this.director = void 0, this.latest = aB, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          YF: 0,
          SF: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Kh.cb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.hN = new Int32Array(3 * Kh.Ud), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Kh.Ud), this.switchPrediction = void 0, this.IW = new SB(hh.api), this.director = new YB(this.IW), this.switchPrediction = new IB((() => this.now()), hh.watched)
      }
      settingsChanged(hh) {
        let bh = aB;
        if (hh.length > 0) try {
          bh = (0, QB.e)(hh)
        } catch {}
        this.latest = bh, this.switchPrediction.serverCamera(bh) && (this.pending = bh)
      }
      predictSpectatorSwitch(hh, bh) {
        const Bh = this.switchPrediction.click(hh, bh, this.latest, (hh => this.IW.getEntityPosition(hh)));
        null !== Bh && (this.pending = Bh)
      }
      call(hh, bh, Bh, xh, Vh, kh) {
        var Oh, vh;
        this.holding = !1;
        const Zh = this.answeredPose && 0 === (xh & Kh.lb.Held);
        let Rh;
        try {
          Rh = this.answer(hh, bh, Bh, xh, Vh, kh), this.threw = !1
        } catch (nh) {
          this.options.reportError(nh);
          Rh = !this.threw && this.answeredPose && !Zh ? this.sendLastPose() : Kh.cb.None, this.threw = !0
        }
        return this.answeredPose = Rh !== Kh.cb.None, this.holding = this.answeredPose && !Zh, null === (Oh = (vh = this.options).showFacing) || void 0 === Oh || Oh.call(vh, this.holding ? this.facing : null), Rh
      }
      holdsView() {
        return this.holding
      }
      answer(hh, bh, Bh, xh, Vh, kh) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          IW: Oh
        } = this;
        Oh.readView();
        if (0 !== (xh & Kh.lb.Held) || Oh.setViewHeading((0, ch.r)(Oh.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const hh = this.pending;
          this.pending = void 0, this.director.setSettings(hh), this.syncShownSettings()
        }
        this.readLook((0, LB.e)(bh), (0, LB.e)(Bh), xh, (0, LB.e)(Vh), (0, LB.e)(kh));
        const vh = this.director.update(hh / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !vh) return Kh.cb.None;
        const Zh = this.lastPose;
        return Kb(vh.position, Zh.position), Zh.heading = (0, ch.r)(vh.heading), Zh.pitch = (0, ch.i)(vh.pitch), Zh.fovRadians = (0, zh.e)(vh.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Kh.cb.Pose;
        switch (this.facing) {
          case "camera":
            return Kh.cb.FaceCamera;
          case "cursor":
            return Kh.cb.FaceCursor;
          default:
            return Kh.cb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: hh,
          heading: bh,
          pitch: Bh,
          fovRadians: xh
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(hh[0], hh[1], hh[2], bh, Bh, xh) ? Kh.cb.None : this.lastAnswer
      }
      afterFrame(hh) {
        hh ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = aB, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const hh = this.holding;
        this.idle(), this.holding = hh
      }
      idle() {
        var hh, bh, Bh;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new YB(this.IW), this.pending = null !== (hh = this.switchPrediction.shown()) && void 0 !== hh ? hh : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (bh = (Bh = this.options).showFacing) || void 0 === bh || bh.call(Bh, null), this.setCentres(0)
      }
      syncShownSettings() {
        const hh = this.director.getSettings();
        if (hh === this.shownSettings) return;
        this.shownSettings = hh;
        const bh = function(hh) {
          var bh;
          const Bh = "default" === hh.mode ? "movement" : null !== (bh = hh.playerFacing) && void 0 !== bh ? bh : "movement";
          return "cursor" === Bh ? {
            facing: Bh,
            mouseTurns: null
          } : {
            facing: Bh,
            mouseTurns: "default" !== hh.mode && void 0 !== hh.playerLook ? "look" : "view"
          }
        }(hh);
        this.facing = bh.facing, this.mouseTurns = bh.mouseTurns
      }
      readLook(hh, bh, Bh, xh, Vh) {
        const kh = this.look;
        (0, jb.j)(kh);
        const Oh = 0 !== (Bh & Kh.lb.LookPointed);
        if (null === this.mouseTurns && !Oh) return kh.YF = 0, kh.SF = 0, void(kh.pointedAt = void 0);
        let vh;
        Oh && (this.pointedAt.heading = xh, this.pointedAt.pitch = Vh, vh = this.pointedAt);
        const {
          IW: Zh
        } = this;
        Zh.setViewHeading(function(hh, bh, Bh, xh, Vh, kh) {
          return kh.YF = 0, kh.SF = 0, kh.pointedAt = void 0, void 0 !== xh ? Vh ? (kh.pointedAt = xh, hh) : (0, ch.r)(xh.heading) : Vh ? (kh.YF = bh, kh.SF = Bh, hh) : (0, ch.r)(hh + bh)
        }(Zh.getViewHeading(), hh, bh, vh, "look" === this.mouseTurns, kh))
      }
      writeCentres(hh) {
        const bh = this.next,
          Bh = Math.min(hh.length, Kh.Ud);
        for (let xh = 0; xh < Bh; xh++)
          for (let Bh = 0; Bh < 3; Bh++) bh[3 * xh + Bh] = Math.floor(hh[xh][Bh] / Kh.w);
        this.setCentres(Bh)
      }
      setCentres(hh) {
        const {
          hN: bh,
          next: Bh
        } = this;
        let xh = hh === this.centresLen;
        for (let Vh = 0; xh && Vh < 3 * hh; Vh++) xh = bh[Vh] === Bh[Vh];
        xh || (bh.fill(0), bh.set(Bh.subarray(0, 3 * hh)), this.centresLen = hh, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const hh = this.options.cmd();
        null !== hh && (0, Kh.Zf)(hh, 0, this.hN, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var hh, bh, Bh;
        return null !== (hh = null === (bh = (Bh = this.options).screen) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : NB
      }
      hidden() {
        var hh;
        return (null !== (hh = this.options.isPageHidden) && void 0 !== hh ? hh : gB)()
      }
      now() {
        var hh, bh, Bh;
        return null !== (hh = null === (bh = (Bh = this.options).now) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : performance.now()
      }
    }
    var sB = Bh(889);
    var qB = Bh(42353);
    const zB = Kh.w * Kh.w * Kh.w,
      cB = Math.log2(Kh.w),
      DB = Kh.w - 1,
      jB = 65535,
      eB = Kh.I.BYTES / 4,
      GB = new Uint16Array(zB);

    function yB(hh, bh, Bh) {
      return hh * Kh.w * Kh.w + bh * Kh.w + Bh
    }
    class PB {
      constructor(hh) {
        this.chunk = hh
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(hh, bh, Bh) {
        return yB(hh, bh, Bh)
      }
    }
    class rB {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class UB {
      constructor(hh, bh, Bh, xh) {
        this.table = hh, this.slot = bh, this.generation = Bh, this.epoch = xh, this.WH = new PB(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = GB, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Qbh() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get ibh() {
        const hh = this.gameVoxels(),
          bh = this.layers ??= new Uint16Array(Kh.w);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Bh = 0; 0 !== this.staleLayers; Bh++) {
          const xh = 1 << Bh;
          0 !== (this.staleLayers & xh) && (this.staleLayers &= ~xh, bh[Bh] = AB(hh, Bh))
        }
        return bh
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const hh = this.voxelData(),
          bh = this.writes;
        if (null === bh || 0 === bh.ids.size) return hh;
        if (bh.from !== hh) {
          const Bh = bh.patched ??= new Uint16Array(zB);
          Bh.set(hh);
          for (const [hh, xh] of bh.ids) Bh[hh] = xh;
          bh.from = hh
        }
        return bh.patched
      }
      written(hh) {
        var bh;
        return null === (bh = this.writes) || void 0 === bh ? void 0 : bh.ids.get(hh)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(hh, bh, Bh) {
        const xh = this.writes ??= new rB;
        xh.ids.set(hh, bh), Bh && xh.cleared.add(hh), null !== xh.from && (xh.patched[hh] = bh);
        const Vh = 1 << (hh >> cB & DB);
        xh.layers |= Vh, this.staleLayers |= Vh, this.writeCount++
      }
      clearWrites() {
        const hh = this.writes;
        null !== hh && (this.staleLayers |= hh.layers, hh.ids.clear(), hh.cleared.clear(), hh.layers = 0, hh.from = null)
      }
      dataCleared(hh) {
        var bh;
        return !0 === (null === (bh = this.writes) || void 0 === bh ? void 0 : bh.cleared.has(hh))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const hh = this.table.slotWords(),
          bh = this.slot * eB;
        if (this.epoch !== this.table.epoch || bh + eB > hh.length || 0 === hh[bh + 3] || hh[bh + 2] !== this.generation) return this.data = GB, this.dataPtr = 0, GB;
        this.version = hh[bh + 1];
        const Bh = hh[bh + 0],
          xh = hh.buffer;
        return Bh === this.dataPtr && xh === this.dataBuffer || (this.dataPtr = Bh, this.dataBuffer = xh, this.data = this.table.voxelsAt(xh, Bh)), this.data
      }
    }

    function AB(hh, bh) {
      const Bh = hh[bh * Kh.w];
      for (let xh = 0; xh < Kh.w; xh++) {
        const Vh = yB(xh, bh, 0);
        for (let bh = 0; bh < Kh.w; bh++)
          if (hh[Vh + bh] !== Bh) return jB
      }
      return Bh
    }
    const MB = new Uint32Array(0);

    function EB(hh, bh, Bh) {
      return yB(hh & DB, bh & DB, Bh & DB)
    }
    class uB {
      constructor(hh, bh) {
        this.memory = hh, this.apiView = bh, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = MB, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = MB, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(hh, bh, Bh, xh, Vh, kh) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, kh === Kh.J.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (kh !== Kh.J.Stored && kh !== Kh.J.Unloaded) throw new Xh.c(`ChunkSlot flags ${kh}`);
        const Oh = (0, qB.c)(hh, bh, Bh);
        if (Oh < 0) return null;
        if (kh === Kh.J.Unloaded) return this.chunks.delete(Oh), null;
        const vh = this.chunks.get(Oh);
        return (null === vh || void 0 === vh ? void 0 : vh.slot) === xh && vh.generation === Vh || this.chunks.set(Oh, new UB(this, xh, Vh, this.epoch)), void 0 === vh ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const hh = this.apiView(),
          bh = Kh.r.chunkSlotsPtr(hh, 0),
          Bh = Kh.r.chunkSlotsLen(hh, 0);
        bh === this.slotsPtr && Bh === this.slotsLen || (this.slotsPtr = bh, this.slotsLen = Bh, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const hh = this.apiView(),
          bh = Kh.r.walkThroughPtr(hh, 0),
          Bh = Kh.r.walkThroughLen(hh, 0);
        bh === this.walkPtr && Bh === this.walkLen || (this.walkPtr = bh, this.walkLen = Bh, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const hh of this.written) hh.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const hh = this.memory().buffer;
        var bh;
        hh !== this.slotsBuffer && (this.slotsBuffer = hh, this.slots = null !== (bh = (0, Xh.q)(Uint32Array, hh, this.slotsPtr, this.slotsLen * eB, "the chunk directory")) && void 0 !== bh ? bh : MB);
        return this.slots
      }
      voxelsAt(hh, bh) {
        try {
          var Bh;
          return null !== (Bh = (0, Xh.q)(Uint16Array, hh, bh, zB, "a chunk's voxels")) && void 0 !== Bh ? Bh : GB
        } catch (xh) {
          if (!(xh instanceof Xh.c)) throw xh;
          return this.corruption ??= xh, GB
        }
      }
      chunk(hh, bh, Bh) {
        var xh;
        return null !== (xh = this.chunks.get((0, qB.c)(hh, bh, Bh))) && void 0 !== xh ? xh : null
      }
      isLoaded(hh, bh, Bh) {
        return void 0 !== this.chunkAt(Math.floor(hh), Math.floor(bh), Math.floor(Bh))
      }
      iZ(hh, bh, Bh) {
        var xh;
        const Vh = Math.floor(hh),
          kh = Math.floor(bh),
          Oh = Math.floor(Bh),
          vh = this.chunkAt(Vh, kh, Oh);
        if (!vh) return 0;
        const Zh = EB(Vh, kh, Oh);
        return null !== (xh = vh.written(Zh)) && void 0 !== xh ? xh : vh.voxelData()[Zh]
      }
      setOverlay(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const kh = this.chunkAt(hh, bh, Bh);
        return !!kh && (kh.hasWrites() || this.written.push(kh), kh.write(EB(hh, bh, Bh), xh, Vh), !0)
      }
      version(hh, bh, Bh) {
        var xh, Vh;
        return null !== (xh = null === (Vh = this.chunks.get((0, qB.c)(hh, bh, Bh))) || void 0 === Vh ? void 0 : Vh.Qbh) && void 0 !== xh ? xh : null
      }
      scan(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
        const Zh = Kh.w;
        let Rh = 0;
        for (let nh = Math.floor(bh / Zh); nh * Zh < Vh; nh++) {
          const oh = nh * Zh,
            Wh = Math.min(Vh - oh, Zh);
          for (let Vh = Math.floor(hh / Zh); Vh * Zh < xh; Vh++) {
            const Th = Vh * Zh,
              Hh = Math.min(xh - Th, Zh);
            for (let xh = Math.floor(Bh / Zh); xh * Zh < kh; xh++) {
              const th = this.chunks.get((0, qB.c)(Vh, nh, xh));
              if (!th) continue;
              const fh = xh * Zh,
                Xh = Math.max(Bh - fh, 0),
                Kh = Math.min(kh - fh, Zh),
                mh = th.ibh,
                wh = th.gameVoxels();
              for (let Bh = Math.max(bh - oh, 0); Bh < Wh; Bh++) {
                const bh = mh[Bh];
                if (bh === jB || 0 !== Oh[bh]) {
                  Rh++;
                  for (let bh = Math.max(hh - Th, 0); bh < Hh; bh++) {
                    const hh = yB(bh, Bh, 0);
                    for (let xh = Xh; xh < Kh; xh++) {
                      const Vh = wh[hh + xh];
                      0 !== Oh[Vh] && vh.push(Th + bh, oh + Bh, fh + xh, Vh)
                    }
                  }
                }
              }
            }
          }
        }
        return Rh
      }
      columnTops(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        ! function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh) {
          const oh = sB.l.KW,
            Wh = Vh - Bh;
          let Th = Wh * (kh - xh);
          Rh.fill(0, 0, Th);
          for (let Hh = Math.floor((vh - 1) / oh);
            (Hh + 1) * oh > Oh; Hh--) {
            const th = Hh * oh;
            for (let fh = Math.floor(Bh / oh); fh * oh < Vh; fh++) {
              const Xh = fh * oh,
                Kh = Math.max(Bh - Xh, 0),
                mh = Math.min(Vh - Xh, oh);
              for (let Vh = Math.floor(xh / oh); Vh * oh < kh; Vh++) {
                const wh = hh(fh, Hh, Vh);
                if (!wh) continue;
                const lh = Vh * oh,
                  Ch = Math.max(xh - lh, 0),
                  ih = Math.min(kh - lh, oh),
                  Yh = wh.ibh,
                  Qh = wh.WH,
                  Lh = Qh.data;
                for (let hh = Math.min(vh - 1 - th, oh - 1); hh >= Math.max(Oh - th, 0); hh--) {
                  const Vh = Yh[hh],
                    kh = Vh === bh;
                  if (kh || 0 !== Zh[Vh]) {
                    for (let bh = Kh; bh < mh; bh++)
                      for (let Oh = Ch; Oh < ih; Oh++) {
                        const vh = (lh + Oh - xh) * Wh + Xh + bh - Bh;
                        if (0 !== Rh[vh]) continue;
                        const oh = kh ? Lh[Qh.index(bh, hh, Oh)] : Vh;
                        0 !== Zh[oh] && (Rh[vh] = oh, nh[vh] = th + hh, Th--)
                      }
                    if (0 === Th) return
                  }
                }
              }
            }
          }
        }(((hh, bh, Bh) => {
          var xh;
          return null !== (xh = this.chunks.get((0, qB.c)(hh, bh, Bh))) && void 0 !== xh ? xh : null
        }), jB, hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh)
      }
      dataCleared(hh, bh, Bh) {
        var xh;
        const Vh = Math.floor(hh),
          kh = Math.floor(bh),
          Oh = Math.floor(Bh);
        return !0 === (null === (xh = this.chunkAt(Vh, kh, Oh)) || void 0 === xh ? void 0 : xh.dataCleared(EB(Vh, kh, Oh)))
      }
      isWalkThrough(hh) {
        if (!Number.isInteger(hh) || hh < 0 || hh > 65535) return !1;
        const bh = this.walkWords(),
          Bh = hh >>> 5;
        return Bh < bh.length && 1 === (bh[Bh] >>> (31 & hh) & 1)
      }
      walkWords() {
        const hh = this.memory().buffer;
        var bh;
        hh !== this.walkBuffer && (this.walkBuffer = hh, this.walk = null !== (bh = (0, Xh.q)(Uint32Array, hh, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== bh ? bh : MB);
        return this.walk
      }
      chunkAt(hh, bh, Bh) {
        if ((0 | hh) !== hh || (0 | bh) !== bh || (0 | Bh) !== Bh) return;
        const xh = (0, qB.c)(hh >> cB, bh >> cB, Bh >> cB);
        return xh !== this.lastKey && (this.lastKey = xh, this.lastChunk = this.chunks.get(xh)), this.lastChunk
      }
    }
    var hx = Bh(45776),
      bx = Bh(54787),
      Bx = Bh(10287),
      xx = Bh(10379);
    const Vx = (0, xx.r)("Placed Water", 1),
      kx = (Bx.l.Water.id, Bx.l.Ice.id, Bx.l["River Water"].id, Bx.l[Vx].id, new Set(xx.s.filter((hh => {
        let {
          family: bh
        } = hh;
        return "water" === bh
      })).flatMap((hh => {
        let {
          source: bh,
          reach: Bh
        } = hh;
        return [bh, ...(0, xx.o)(bh, Bh), (0, xx.k)(bh)]
      })).map((hh => Bx.l[hh].id))), [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
      ]);
    var Ox = Bh(54794);
    const vx = {
        CR: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(Oh.Ub.map((hh => [hh, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(Oh.Ub.map((hh => [hh, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      Zx = {
        [Jh.e.WOOD]: {},
        [Jh.e.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [Jh.e.SPEED]: {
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
      Rx = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      nx = {
        CR: 2.5,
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
        steering: Rx
      },
      ox = {
        ...Rx,
        gripStrength: 5,
        turnRate: 2.2
      },
      Wx = {
        CR: 3,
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
        steering: ox,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Tx(hh, bh) {
      return {
        ...Wx,
        speedMultiplier: bh,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: hh
        },
        horizontalBounciness: 0,
        steering: {
          ...ox,
          turnRate: 1.65
        }
      }
    }
    const Hx = {
      [Jh.g.KART]: {},
      [Jh.g.OFF_ROADER]: Wx,
      [Jh.g.CAR]: {
        CR: 2.75,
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
          ...Rx,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((hh => [hh, .6])))
      },
      [Jh.g.GOLD_MINING_DRILL]: Tx("Gold Mining Drill", 5),
      [Jh.g.IRON_MINING_DRILL]: Tx("Iron Mining Drill", 4),
      [Jh.g.DIAMOND_MINING_DRILL]: Tx("Diamond Mining Drill", 6),
      [Jh.g.MOONSTONE_MINING_DRILL]: Tx("Moonstone Mining Drill", 7),
      [Jh.g.ARMORED_CAR]: {
        CR: 4.5,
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
          ...Rx,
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

    function tx(hh) {
      return {
        model: "cameraDirection",
        maxSpeed: hh,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const fx = {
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
          activeMovementType: Jh.o.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: tx(13)
      },
      Xx = {
        [Jh.k.WOOD]: {},
        [Jh.k.IRON]: {
          airborneMovement: tx(17)
        },
        [Jh.k.GOLD]: {
          airborneMovement: tx(21)
        },
        [Jh.k.DIAMOND]: {
          airborneMovement: tx(25)
        }
      },
      Kx = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...wx("Red"),
        airborneMode: {
          activeMovementType: Jh.o.FLOATING,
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
      mx = {
        [Jh.c.YELLOW]: wx("Yellow"),
        [Jh.c.WHITE]: wx("White"),
        [Jh.c.RED]: wx("Red"),
        [Jh.c.PURPLE]: wx("Purple"),
        [Jh.c.PINK]: wx("Pink"),
        [Jh.c.ORANGE]: wx("Orange"),
        [Jh.c.MAGENTA]: wx("Magenta"),
        [Jh.c.LIME]: wx("Lime"),
        [Jh.c.LIGHT_GRAY]: wx("Light Gray"),
        [Jh.c.LIGHT_BLUE]: wx("Light Blue"),
        [Jh.c.GREEN]: wx("Green"),
        [Jh.c.GRAY]: wx("Gray"),
        [Jh.c.CYAN]: wx("Cyan"),
        [Jh.c.BROWN]: wx("Brown"),
        [Jh.c.BLUE]: wx("Blue"),
        [Jh.c.BLACK]: wx("Black")
      };

    function wx(hh) {
      return {
        effect: {
          name: "Floating",
          icon: `${hh} Balloon`,
          duration: 16e3
        }
      }
    }
    const lx = {
      [Jh.t.ROTATION_1]: {
        fixedHeading: 0
      },
      [Jh.t.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [Jh.t.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [Jh.t.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Cx = function(hh) {
      return hh[hh.Unset = 0] = "Unset", hh[hh.Off = 1] = "Off", hh[hh.On = 2] = "On", hh
    }(Cx || {});
    class ix {
      constructor(hh, bh) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Ox.b,
          ...hh
        };
        const Bh = {};
        for (const Zh in bh) {
          const hh = Number(Zh);
          Bh[hh] = {
            ...this.baseSettings,
            ...bh[hh]
          }
        }
        this.tierSettings = {
          ...Bh
        };
        const xh = {},
          Vh = {};
        for (const Zh in this.baseSettings) {
          const hh = this.baseSettings[Zh];
          if ("number" !== typeof hh) continue;
          let bh = hh,
            Bh = hh;
          for (const xh in this.tierSettings) {
            const hh = this.tierSettings[xh][Zh];
            "number" === typeof hh && (hh > Bh && (Bh = hh), hh < bh && (bh = hh))
          }
          xh[Zh] = bh, Vh[Zh] = Bh
        }
        this.minSettings = {
          ...xh
        }, this.maxSettings = {
          ...Vh
        };
        const kh = this.buildTierLookups((hh => hh.speedMultiplierByBlock), Yx),
          Oh = this.buildTierLookups((hh => hh.canAutoStepByBlock), Qx);
        this.baseBlockLookups = {
          speedMultiplier: kh.base,
          canAutoStep: Oh.base
        };
        const vh = {};
        for (const Zh in this.tierSettings) {
          const hh = Number(Zh);
          vh[hh] = {
            speedMultiplier: kh.tiers[hh],
            canAutoStep: Oh.tiers[hh]
          }
        }
        this.tierBlockLookups = vh
      }
      getAllSettingsForTier(hh) {
        return null === hh ? this.baseSettings : this.tierSettings[hh]
      }
      getBlockLookupsForTier(hh) {
        return null === hh ? this.baseBlockLookups : this.tierBlockLookups[hh]
      }
      getMinSetting(hh) {
        return this.minSettings[hh]
      }
      getMaxSetting(hh) {
        return this.maxSettings[hh]
      }
      buildTierLookups(hh, bh) {
        const Bh = hh(this.baseSettings),
          xh = bh(Bh),
          Vh = {};
        for (const kh in this.tierSettings) {
          const Oh = Number(kh),
            vh = hh(this.tierSettings[Oh]);
          Vh[Oh] = vh === Bh ? xh : bh(vh)
        }
        return {
          base: xh,
          tiers: Vh
        }
      }
    }

    function Yx(hh) {
      return (0, Oh._b)(hh) ? null : (0, Oh.N)(Bx.p, (bh => {
        var Bh;
        return null !== (Bh = hh[(0, Bx.i)(bh)]) && void 0 !== Bh ? Bh : 1
      }), Float64Array)
    }

    function Qx(hh) {
      return (0, Oh._b)(hh) ? null : (0, Oh.N)(Bx.p, (bh => {
        const Bh = hh[(0, Bx.i)(bh)];
        return void 0 === Bh ? Cx.Unset : Bh ? Cx.On : Cx.Off
      }), Uint8Array)
    }
    const Lx = {
      [Jh.r.DEFAULT]: new ix(Ox.b, {}),
      [Jh.r.BOAT]: new ix(vx, Zx),
      [Jh.r.GLIDER]: new ix(fx, Xx),
      [Jh.r.BALLOON]: new ix(Kx, mx),
      [Jh.r.SLEEPING]: new ix({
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
      }, lx),
      [Jh.r.RIDING_MOB]: new ix({
        CR: 1,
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
      [Jh.r.CAR]: new ix(nx, Hx),
      [Jh.r.HOVERCRAFT]: new ix({
        CR: .5,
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
    const px = (0, Bx.o)("Water"),
      dx = (0, Bx.o)("Lava"),
      Ix = ((0, Bx.o)("Air"), (0, Bx.o)("River Water"), (0, Bx.o)(Vx), {
        physicsState: {
          type: Jh.r.CAR,
          tier: Jh.g.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      Jx = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function Sx(hh, bh, Bh) {
      return {
        meshItemName: `INTERNAL_MESH_${hh}`,
        physicsState: {
          type: Jh.r.CAR,
          tier: bh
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
            icon: hh
          },
          ...Bh
        }
      }
    }
    const ax = (Nx = Jh.r.CAR, gx = Jh.g.OFF_ROADER, Lx[Nx].getAllSettingsForTier(gx));
    var Nx, gx;
    const Fx = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: Jh.r.BOAT,
          tier: Jh.e.WOOD
        },
        validBlockIds: [px, dx],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: Jh.r.BOAT,
          tier: Jh.e.OBSIDIAN
        },
        validBlockIds: [px, dx],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: Jh.r.BOAT,
          tier: Jh.e.SPEED
        },
        validBlockIds: [px],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: Jh.r.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...Ix,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: Jh.r.CAR,
          tier: Jh.g.OFF_ROADER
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
        ...Jx,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: Jh.r.CAR,
          tier: Jh.g.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...Jx,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: Jh.r.CAR,
          tier: Jh.g.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...Jx,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: Jh.r.CAR,
          tier: Jh.g.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...Jx,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: Jh.r.CAR,
          tier: Jh.g.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: Jh.r.CAR,
          tier: Jh.g.ARMORED_CAR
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
          type: Jh.r.CAR,
          tier: Jh.g.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": Sx("City Mini", Jh.g.CAR),
      "Muscle Car": Sx("Muscle Car", Jh.g.CAR),
      "Police Car": Sx("Police Car", Jh.g.CAR),
      "F1 Racer": Sx("F1 Racer", Jh.g.KART),
      Truck: Sx("Truck", Jh.g.ARMORED_CAR),
      "Monster Truck": Sx("Monster Truck", Jh.g.OFF_ROADER),
      "Amphibious Buggy": {
        ...Sx("Amphibious Buggy", Jh.g.OFF_ROADER, {
          CR: .5,
          jumpMultiplier: .5 * ax.jumpMultiplier / ax.CR,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...ax.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: Sx("Motorcycle", Jh.g.KART)
    };
    Object.values(Fx).map((hh => hh.meshItemName));
    const sx = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      qx = {
        "Yellow Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.YELLOW
          }
        },
        "White Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.WHITE
          }
        },
        "Red Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.RED
          }
        },
        "Purple Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.PURPLE
          }
        },
        "Pink Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.PINK
          }
        },
        "Orange Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.ORANGE
          }
        },
        "Magenta Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.MAGENTA
          }
        },
        "Lime Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.LIME
          }
        },
        "Light Gray Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.GREEN
          }
        },
        "Gray Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.GRAY
          }
        },
        "Cyan Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.CYAN
          }
        },
        "Brown Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.BROWN
          }
        },
        "Blue Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.BLUE
          }
        },
        "Black Balloon": {
          ...sx,
          physicsState: {
            type: Jh.r.BALLOON,
            tier: Jh.c.BLACK
          }
        }
      };
    const zx = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      cx = {
        "Wood Hang Glider": {
          ...zx,
          physicsState: {
            type: Jh.r.GLIDER,
            tier: Jh.k.WOOD
          }
        },
        "Iron Hang Glider": {
          ...zx,
          physicsState: {
            type: Jh.r.GLIDER,
            tier: Jh.k.IRON
          }
        },
        "Gold Hang Glider": {
          ...zx,
          physicsState: {
            type: Jh.r.GLIDER,
            tier: Jh.k.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...zx,
          physicsState: {
            type: Jh.r.GLIDER,
            tier: Jh.k.DIAMOND
          }
        }
      };
    const Dx = new Set(Object.values(qx).map((hh => hh.physicsState.type))),
      jx = new Set(Object.values(cx).map((hh => hh.physicsState.type)));

    function ex(hh) {
      return hh === Jh.r.DEFAULT || function(hh) {
        return Dx.has(hh) || jx.has(hh)
      }(hh)
    }
    var Gx = Bh(19),
      yx = Bh(45785),
      Px = Bh(42851),
      rx = Bh(39681),
      Ux = Bh(45790);
    const Ax = {
        now: () => performance.now(),
        after: (hh, bh) => {
          const Bh = setTimeout(bh, hh);
          return () => {
            clearTimeout(Bh)
          }
        }
      },
      Mx = Ux.g / Ux.l * 1e3 + 200;
    class Ex {
      constructor(hh, bh, Bh) {
        this.send = hh, this.isSuspended = bh, this.clock = Bh, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(hh, bh) {
        const Bh = (0, Ux.p)(hh, bh);
        null !== Bh && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(hh)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Bh,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Bh))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Ux.g || this.clock.now() - this.sentAt[0] >= Mx
      }
      sendNow(hh) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Ux.g && this.sentAt.shift(), this.send(hh)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Ux.j) return;
        const hh = this.held.map((hh => {
          let {
            message: bh
          } = hh;
          return bh.ov
        }));
        this.held.length = 0, console.warn(`Dropping ${hh.length} game messages, the oldest held over ${Ux.j} ms: ${JSON.stringify(hh)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const hh = this.isSuspended() ? 250 : this.sentAt[0] + Mx - this.clock.now();
        this.cancelFlush = this.clock.after(hh, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const hh = this.held[0];
            this.held.shift(), this.sendNow(hh.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var ux = Bh(4932),
      hV = Bh.n(ux);
    const bV = [1, 1, 1];

    function BV(hh) {
      if (!hh) return [...bV];
      try {
        const [bh, Bh, xh] = hV()(hh).rgb().array();
        return [bh / 255, Bh / 255, xh / 255]
      } catch (bh) {
        return console.warn(`Invalid groundArrowPath colour "${hh}":`, bh), [...bV]
      }
    }
    var xV = Bh(8465),
      VV = Bh(913);
    const kV = {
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
      OV = new Map,
      vV = new WeakMap;

    function ZV(hh, bh) {
      let {
        howl: Bh,
        id: xh,
        restore: Vh,
        input: kh,
        masterGain: Oh
      } = bh;
      Bh.off("stop", Vh, xh), Bh.off("end", Vh, xh), vV.delete(hh), hh.disconnect(kh), hh.connect(Oh)
    }

    function RV(hh, bh, Bh) {
      const xh = OV.get(Bh);
      if ((null === xh || void 0 === xh ? void 0 : xh.context) === hh) return xh;
      const {
        hz: Vh,
        dry: kh,
        wet: Oh
      } = kV[Bh], vh = hh.createBiquadFilter();
      vh.type = "lowpass", vh.frequency.value = Vh;
      const Zh = hh.createGain();
      if (Zh.gain.value = kh, vh.connect(Zh).connect(bh), Oh > 0) {
        const Bh = hh.createConvolver();
        Bh.buffer = function(hh) {
          const bh = Math.round(2.2 * hh.sampleRate),
            Bh = hh.createBuffer(2, bh, hh.sampleRate);
          for (let xh = 0; xh < 2; xh++) {
            const hh = Bh.getChannelData(xh);
            for (let Bh = 0; Bh < bh; Bh++) hh[Bh] = (2 * Math.random() - 1) * (1 - Bh / bh) ** 3
          }
          return Bh
        }(hh);
        const xh = hh.createGain();
        xh.gain.value = Oh, vh.connect(Bh).connect(xh).connect(bh)
      }
      return OV.set(Bh, vh), vh
    }
    var nV = Bh(39509);
    const oV = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      WV = [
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
      TV = WV.map((hh => {
        let [bh] = hh;
        return bh
      })),
      HV = Uint8Array.from(WV, (hh => {
        let [, bh] = hh;
        return bh
      })),
      tV = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      fV = 8,
      XV = [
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
    var KV = Bh(14134),
      mV = Bh(39501),
      wV = Bh(2275),
      lV = Bh(42871);
    const CV = "waterEnter",
      iV = "waterDive",
      YV = "waterSwim",
      QV = "waterUnder",
      LV = "waterMove",
      pV = "waterBubble",
      dV = [QV, LV],
      IV = [CV, iV, YV, pV, ...dV];

    function JV(hh, bh) {
      const Bh = hh.getDurationMs();
      return Bh > 0 ? hh.loudness * Math.max(0, 1 - (bh - hh.startMs) / Bh) : 0
    }
    class SV {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = hh, this.maxPerGroup = bh, this.voices = []
      }
      admit(hh) {
        if (this.voices = this.voices.filter((hh => hh.isAlive())), null !== hh.group) {
          const bh = this.voices.filter((bh => bh.group === hh.group));
          if (bh.length >= this.maxPerGroup && !this.dropLeastWorth(bh, hh)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, hh)) && (this.voices.push(hh), !0)
      }
      dropLeastWorth(hh, bh) {
        let Bh = null,
          xh = 1 / 0;
        for (const Vh of hh) {
          if (!Vh.canStop()) continue;
          const hh = JV(Vh, bh.startMs);
          hh < xh && (Bh = Vh, xh = hh)
        }
        return !(!Bh || bh.loudness < xh) && (this.voices.splice(this.voices.indexOf(Bh), 1), Bh.stop(), !0)
      }
    }
    class aV {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV.h;
        this.sound = hh, this.onError = bh, this.idle = Bh, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = hh => {
          this.cancelIdle = null;
          try {
            if (hh.timeRemaining() >= 1) {
              let hh = this.queue.shift();
              for (; void 0 !== hh && !this.load(hh);) hh = this.queue.shift()
            }
          } catch (bh) {
            this.onError(bh)
          } finally {
            this.schedule()
          }
        }
      }
      preload(hh) {
        const bh = [...hh].sort(((hh, bh) => hh - bh));
        for (const Bh of bh) this.asked.has(Bh) || (this.asked.add(Bh), this.queue.push(Bh));
        this.schedule()
      }
      cancel() {
        var hh;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (hh = this.cancelIdle) || void 0 === hh || hh.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(hh) {
        const bh = this.sound(hh, !1),
          Bh = this.sound(hh, !0),
          [xh, Vh] = "unloaded" === bh.state() && "unloaded" !== Bh.state() ? [Bh, bh] : [bh, Bh],
          kh = this.gen,
          Oh = () => {
            try {
              kh === this.gen && "unloaded" === Vh.state() && Vh.load()
            } catch (hh) {
              this.onError(hh)
            }
          },
          vh = xh.state();
        return "unloaded" === vh ? (xh.once("load", Oh), xh.load(), !0) : "unloaded" === Vh.state() && ("loading" === vh ? (xh.once("load", Oh), !1) : (Vh.load(), !0))
      }
    }
    var NV = Bh(44612);

    function gV(hh) {
      var bh;
      const Bh = function(hh) {
        let bh = 0,
          Bh = TV.length;
        for (; bh < Bh;) {
          const xh = bh + Bh >>> 1;
          TV[xh] < hh ? bh = xh + 1 : Bh = xh
        }
        return bh
      }(hh);
      if ("" === hh || null === (bh = TV[Bh]) || void 0 === bh || !bh.startsWith(hh)) return null;
      if (TV[Bh] === hh) return [Bh, 1];
      let xh = Bh + 1;
      for (; xh < TV.length && TV[xh].startsWith(hh);) xh++;
      return [Bh, xh - Bh]
    }

    function FV(hh) {
      let [bh, Bh] = hh, xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Bh ? bh : bh + Math.floor(xh() * Bh)
    }

    function sV(hh) {
      for (const bh of XV)
        if (bh[0] <= hh && hh < bh[0] + bh[1]) return bh;
      return null
    }

    function qV(hh) {
      const bh = [];
      for (const Bh of hh) {
        const hh = gV(Bh);
        if (null !== hh)
          for (let Bh = hh[0]; Bh < hh[0] + hh[1]; Bh++) bh.push(Bh)
      }
      return bh
    }

    function zV(hh) {
      const bh = [];
      for (let Bh = 0; Bh < HV.length; Bh++) HV[Bh] === hh && bh.push(Bh);
      return bh
    }
    const cV = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      DV = sB.l.DH * sB.l.playerEyeToHeightRatio,
      jV = [0, 0, -1, 0, 1, 0],
      eV = oV.indexOf("note");

    function GV(hh) {
      return hh >= 0 ? Math.min(1, hh) : 0
    }
    class yV {
      constructor(hh, bh, Bh, xh, Vh) {
        this.group = hh, this.loudness = bh, this.startMs = Bh, this.howl = xh, this.host = Vh, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const hh = this.host.alive(this.id);
        return hh ? 1e3 * this.howl.duration(this.id) / hh.rate : 0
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
    class PV {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          xh = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = hh, this.listener = bh, this.now = Bh, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new SV, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: hh => this.aliveVoice(hh),
          started: hh => this.started.has(hh),
          drop: hh => {
            var bh;
            null === (bh = this.live.get(hh)) || void 0 === bh || bh.howl.stop(hh), this.forget(hh)
          }
        }, this.handlers = {
          playSound: (hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) => {
            if (xh >= TV.length) return;
            const Rh = 0 !== (Vh & Kh.de.Loop);
            (0, wV.m)("audio") && TV[xh].startsWith("water") && (0, wV.h)("audio", `water: play ${TV[xh]} volume ${Oh.toFixed(2)}${Rh?" loop":""}${Vh&Kh.de.TwoD?"":" spatial (not the local player's)"}`), Vh & Kh.de.TwoD ? this.start(xh, !1, Oh, kh, vh, Rh, sV(xh)) : this.startSpatial(xh, Oh, kh, vh, Rh, hh, bh, Bh, Zh, this.earDistSq(hh, bh, Bh), sV(xh))
          },
          soundPos: (hh, bh, Bh, xh) => {
            const Vh = this.core.get(xh);
            var kh;
            void 0 !== Vh && (null === (kh = this.live.get(Vh)) || void 0 === kh || kh.howl.pos(Bh, bh, hh, Vh))
          },
          soundSet: (hh, bh, Bh, xh) => {
            const Vh = this.core.get(hh),
              kh = void 0 === Vh ? void 0 : this.live.get(Vh);
            void 0 !== Vh && kh && (this.setRel(Vh, bh), kh.rate = Bh, kh.howl.rate(Bh, Vh), kh.spatial && kh.howl.pannerAttr({
              refDistance: xh
            }, Vh))
          },
          soundFade: (hh, bh, Bh, xh) => {
            const Vh = this.core.get(hh);
            void 0 !== Vh && this.fade(Vh, bh, Bh, 0 !== (xh & Kh.be.StopAfter))
          },
          soundStop: hh => {
            const bh = this.core.get(hh);
            void 0 !== bh && (this.stopSound(bh), this.forget(bh))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new aV(((hh, bh) => this.howl(hh, bh)), (hh => {
          this.errors++, console.error("Audio preload failed", hh)
        }), xh)
      }
      preload(hh) {
        this.loader.preload(hh)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let hh = 0; hh < TV.length; hh++) {
          if (mV.c.has(oV[HV[hh]])) continue;
          const bh = [];
          for (const Bh of [!1, !0]) {
            const xh = rV(hh, Bh),
              Vh = this.howls.get(xh);
            void 0 !== Vh && "loading" !== Vh.state() && bh.push({
              key: xh,
              howl: Vh
            })
          }
          if (bh.some((hh => {
              let {
                howl: bh
              } = hh;
              return "loaded" === bh.state()
            })))
            for (const {
                key: hh,
                howl: Bh
              }
              of bh) this.howls.delete(hh), "loaded" === Bh.state() ? (0, KV.g)(Bh) : Bh.unload()
        }
      }
      onAudioEvent(hh, bh, Bh, xh) {
        if (hh < Kh.n.PlaySound || hh > Kh.n.SoundReset) return !1;
        try {
          return (0, Kh.ne)(hh, bh, Bh, xh, this.handlers)
        } catch (Vh) {
          return this.errors++, console.error("Audio event failed", Vh), !0
        }
      }
      applyListener(hh) {
        const bh = 0 !== Kh.s.underwater(hh, 0);
        bh !== this.underwater && (this.underwater = bh, this.listener.muffle(bh));
        const Bh = 0 !== Kh.s.waterNear(hh, 0);
        if (Bh !== this.waterNear && (this.waterNear = Bh, Bh)) try {
          for (const hh of qV(dV)) {
            const bh = this.howl(hh, !1);
            "unloaded" === bh.state() && bh.load()
          }
        } catch (kh) {
          this.errors++, console.error("Audio preload failed", kh)
        }
        const xh = this.nextPose;
        for (let Oh = 0; Oh < 3; Oh++) xh[2 - Oh] = Kh.s.listener(hh, 0, Oh), xh[5 - Oh] = Kh.s.forward(hh, 0, Oh), xh[8 - Oh] = Kh.s.up(hh, 0, Oh);
        0 === xh[3] && 0 === xh[4] && 0 === xh[5] && xh.set(this.posed ? this.pose.subarray(3) : jV, 3);
        for (let Oh = 0; Oh < 9; Oh++)
          if (!Number.isFinite(xh[Oh])) return;
        const Vh = this.pose;
        if (this.posed) {
          let hh = !0;
          for (let bh = 0; bh < 9 && hh; bh++) hh = xh[bh] === Vh[bh];
          if (hh) return
        }
        this.listener.apply(xh) && (Vh.set(xh), this.posed = !0)
      }
      playGame(hh, bh, Bh, xh, Vh, kh, Oh) {
        const vh = gV(hh);
        if (null === vh) return NV.e;
        const Zh = FV(vh),
          Rh = vh[1] > 1 ? vh : null;
        if (!Bh) {
          const {
            howl: hh,
            id: Bh
          } = this.start(Zh, !1, bh, 0, 1, Oh, Rh);
          return this.gameSound(hh, Bh, !1)
        }
        const nh = Bh[0],
          oh = Bh[1] + DV,
          Wh = Bh[2];
        if (!Number.isFinite(nh) || !Number.isFinite(oh) || !Number.isFinite(Wh)) return NV.e;
        let Th;
        if (xh) {
          const hh = nh - xh[0],
            bh = oh - xh[1],
            Bh = Wh - xh[2];
          if (Th = hh * hh + bh * bh + Bh * Bh, Th > Vh * Vh) return NV.e
        } else Th = this.earDistSq(nh, oh, Wh);
        const Hh = this.startSpatial(Zh, bh, 0, 1, Oh, nh, oh, Wh, kh, Th, Rh);
        return Hh ? this.gameSound(Hh.howl, Hh.id, !0) : NV.e
      }
      setMaster(hh, bh) {
        this.level = GV(hh);
        const Bh = bh ? this.level : 0;
        if (Bh !== this.master) {
          this.master = Bh;
          for (const [hh, bh] of this.live) UV(bh), bh.gain = bh.rel * this.master, (0, KV.f)(bh.howl, bh.gain, hh)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const hh of [...this.core.values()]) this.stopSound(hh);
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const hh of [...this.live.keys()]) this.stopSound(hh), this.forget(hh);
        this.core.clear()
      }
      gameSound(hh, bh, Bh) {
        const xh = {
          stop: () => (this.stopSound(bh), xh),
          fade: (hh, Bh, Vh) => {
            var kh, Oh;
            const vh = this.level > 0 ? Bh / this.level : Bh > 0 && null !== (kh = null === (Oh = this.live.get(bh)) || void 0 === Oh ? void 0 : Oh.rel) && void 0 !== kh ? kh : 0;
            return this.fade(bh, vh, Vh, !1), xh
          },
          rate: Bh => {
            const Vh = this.live.get(bh);
            return Vh && (Vh.rate = function(hh) {
              return hh > 0 && hh < 1 / 0 ? hh : 1
            }(Bh), hh.rate(Vh.rate, bh)), xh
          },
          getVolume: () => {
            var hh, Bh;
            return (null !== (hh = null === (Bh = this.live.get(bh)) || void 0 === Bh ? void 0 : Bh.rel) && void 0 !== hh ? hh : 0) * this.level
          },
          getRelativeVolume: () => {
            var hh, Bh;
            return null !== (hh = null === (Bh = this.live.get(bh)) || void 0 === Bh ? void 0 : Bh.rel) && void 0 !== hh ? hh : 0
          },
          setRelativeVolume: hh => (this.setRel(bh, hh), xh),
          fadeRelativeVolume: (hh, Bh) => (this.fade(bh, hh, Bh, !1), xh),
          setPannerAttr: Vh => {
            if (Bh && this.live.has(bh)) {
              const Bh = {
                ...cV,
                refDistance: 3
              };
              for (const [hh, bh] of Object.entries(Vh)) "number" !== typeof bh && "string" !== typeof bh || (Bh[hh] = bh);
              hh.pannerAttr({
                coneOuterAngle: Bh.coneOuterAngle
              }, bh), hh.pannerAttr(Bh, bh)
            }
            return xh
          },
          setPosition: Vh => (Bh && this.live.has(bh) && Number.isFinite(Vh[0] + Vh[1] + Vh[2]) && hh.pos(Vh[2], Vh[1], Vh[0], bh), xh),
          setMuffle: Bh => (this.live.has(bh) && this.listener.muffleSound(hh, bh, Bh), xh)
        };
        return xh
      }
      startSpatial(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh) {
        const oh = this.howl(hh, !0);
        let Wh = null;
        if (!Vh) {
          if (this.failed.has(oh)) return null;
          const Bh = HV[hh] === eV ? null : (Th = TV[hh]).replace(/[_\-\s]*\d+$/, "") || Th,
            xh = function(hh, bh, Bh) {
              return Bh <= 0 ? 0 : hh * Bh / Math.max(bh, Bh)
            }(GV(bh), Math.sqrt(Rh), Zh);
          if (Wh = new yV(Bh, xh, this.now(), oh, this.voiceHost), !this.voices.admit(Wh)) return null
        }
        var Th;
        this.loadOnFirstPlay(oh, nh, !0);
        const Hh = function(hh, bh, Bh, xh, Vh) {
          if ("loaded" !== hh.state() || 0 !== hh._queue.length || !Number.isFinite(bh + Bh + xh)) return Vh();
          hh._pos = [xh, Bh, bh];
          try {
            return Vh()
          } finally {
            hh._pos = null
          }
        }(oh, kh, Oh, vh, (() => this.start(hh, !0, bh, Bh, xh, Vh, nh)));
        return Wh && (Wh.id = Hh.id, Wh.direct = "loaded" === oh.state() && !oh._playLock), oh.pannerAttr({
          coneOuterAngle: 360
        }, Hh.id), oh.pannerAttr({
          ...cV,
          refDistance: Zh
        }, Hh.id), oh.pos(vh, Oh, kh, Hh.id), !Vh && this.posed && (0, lV.i)() && (0, lV.f)(oV[HV[hh]], TV[hh], kh - this.pose[2], vh - this.pose[0]), Hh
      }
      aliveVoice(hh) {
        const bh = this.live.get(hh);
        if (!bh) return;
        const Bh = bh.howl._soundById(hh);
        if (Bh && !Bh._ended) return bh;
        this.forget(hh)
      }
      earDistSq(hh, bh, Bh) {
        if (!this.posed) return 0;
        const xh = hh - this.pose[2],
          Vh = bh - this.pose[1],
          kh = Bh - this.pose[0];
        return xh * xh + Vh * Vh + kh * kh
      }
      start(hh, bh, Bh, xh, Vh, kh, Oh) {
        const vh = GV(Bh),
          Zh = this.howl(hh, bh);
        this.loadOnFirstPlay(Zh, Oh, bh);
        const Rh = Zh.play(KV.c),
          nh = vh * this.master;
        return (0, KV.f)(Zh, nh, Rh), this.live.set(Rh, {
          howl: Zh,
          rel: vh,
          gain: nh,
          fadeFrom: nh,
          fadeAt: 0,
          fadeMs: 0,
          waitingFadeMs: 0,
          rate: Vh,
          handle: xh,
          spatial: bh,
          stopTimer: void 0
        }), 0 !== xh && this.core.set(xh, Rh), 1 !== Vh && Zh.rate(Vh, Rh), kh && Zh.loop(!0, Rh), {
          howl: Zh,
          id: Rh
        }
      }
      loadOnFirstPlay(hh, bh, Bh) {
        "unloaded" === hh.state() && (hh.load(), null !== bh && this.loadPick(bh, Bh))
      }
      loadPick(hh, bh) {
        let [Bh, xh] = hh;
        for (let kh = Bh; kh < Bh + xh; kh++) {
          var Vh;
          const hh = this.howl(kh, bh);
          "unloaded" === hh.state() && "loading" !== (null === (Vh = this.howls.get(rV(kh, !bh))) || void 0 === Vh ? void 0 : Vh.state()) && hh.load()
        }
      }
      howl(hh, bh) {
        const Bh = rV(hh, bh);
        let xh = this.howls.get(Bh);
        if (!xh) {
          const Vh = this.createHowl(TV[hh], bh);
          Vh.on("end", (hh => {
            Vh.loop(hh) || this.forget(hh)
          })), Vh.on("stop", (hh => {
            this.forget(hh)
          })), Vh.on("play", (hh => {
            const bh = this.live.get(hh);
            bh && (this.started.add(hh), bh.waitingFadeMs > 0 && this.runFade(bh, hh, bh.fadeFrom, bh.waitingFadeMs))
          })), Vh.on("loaderror", (hh => {
            if ("loaded" !== Vh.state()) {
              this.failed.add(Vh);
              for (const [hh, bh] of this.live) bh.howl === Vh && this.forget(hh)
            } else "number" === typeof hh && this.forget(hh)
          })), this.howls.set(Bh, Vh), xh = Vh
        }
        return xh
      }
      setRel(hh, bh) {
        const Bh = this.live.get(hh);
        Bh && (AV(Bh), UV(Bh), Bh.rel = GV(bh), Bh.gain = Bh.rel * this.master, (0, KV.f)(Bh.howl, Bh.gain, hh))
      }
      fade(hh, bh, Bh, xh) {
        const Vh = this.live.get(hh);
        if (!Vh) return;
        AV(Vh);
        const {
          howl: kh
        } = Vh, Oh = Vh.waitingFadeMs > 0 ? Vh.fadeFrom : this.gainNow(Vh);
        Vh.rel = GV(bh), Vh.gain = Vh.rel * this.master;
        const vh = Bh > 0 ? Math.min(Bh, 65535) : 0,
          Zh = "loaded" !== kh.state() || kh._playLock,
          Rh = !this.started.has(hh) && (Zh || kh._queue.length > 0),
          nh = 0 === vh || Oh === Vh.gain || Zh && !Rh && kh._queue.some((hh => "fade" === hh.event));
        UV(Vh), nh ? (0, KV.f)(kh, Vh.gain, hh) : Rh ? (Vh.fadeFrom = Oh, Vh.waitingFadeMs = vh) : this.runFade(Vh, hh, Oh, vh), xh && (nh ? this.stopSound(hh) : Vh.stopTimer = setTimeout((() => {
          Vh.stopTimer = void 0, this.stopSound(hh)
        }), vh))
      }
      stopSound(hh) {
        const bh = this.live.get(hh);
        bh && (bh.waitingFadeMs > 0 && (bh.waitingFadeMs = 0, (0, KV.f)(bh.howl, 0, hh)), bh.howl.stop(hh))
      }
      runFade(hh, bh, Bh, xh) {
        hh.waitingFadeMs = 0, hh.fadeFrom = Bh, hh.fadeAt = this.now(), hh.fadeMs = xh, hh.howl.fade(Bh, hh.gain, xh, bh)
      }
      gainNow(hh) {
        if (hh.fadeMs > 0) {
          const bh = (this.now() - hh.fadeAt) / hh.fadeMs;
          if (bh < 1) return hh.fadeFrom + (hh.gain - hh.fadeFrom) * Math.max(0, bh);
          hh.fadeMs = 0
        }
        return hh.gain
      }
      forget(hh) {
        this.started.delete(hh);
        const bh = this.live.get(hh);
        bh && (AV(bh), this.live.delete(hh), 0 !== bh.handle && this.core.get(bh.handle) === hh && this.core.delete(bh.handle))
      }
    }

    function rV(hh, bh) {
      return 2 * hh + (bh ? 1 : 0)
    }

    function UV(hh) {
      hh.fadeMs = 0, hh.waitingFadeMs = 0
    }

    function AV(hh) {
      void 0 !== hh.stopTimer && (clearTimeout(hh.stopTimer), hh.stopTimer = void 0)
    }
    var MV = Bh(44404);

    function EV(hh, bh) {
      return bh.set(hh), bh
    }
    class uV {
      constructor(hh, bh, Bh, xh) {
        this.key = hh, this.model = bh, this.host = xh, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Iq = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.UH = !1, this.capacity = Math.max(1, Math.ceil(Bh)), this.records = new Float32Array(this.capacity * hx.d), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Kh.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(xh.cmd())
      }
      setOrigin(hh, bh, Bh) {
        this.origin[0] = hh, this.origin[1] = bh, this.origin[2] = Bh
      }
      markDirty(hh) {
        !this.UH && hh >= 0 && hh < this.capacity && hh < Kh.qc.Max && this.mN(hh, hh + 1)
      }
      commit(hh) {
        if (this.UH) return;
        (hh = Math.min(Math.max(Math.floor(hh), 0), this.capacity, Kh.qc.Max)) > this.count && this.mN(this.count, hh), this.count = hh;
        const {
          origin: bh,
          sentOrigin: Bh,
          dirtyList: xh
        } = this, Vh = this.Iq !== hh, kh = Bh[0] !== bh[0] || Bh[1] !== bh[1] || Bh[2] !== bh[2];
        if (0 === xh.length && !Vh && !kh) return;
        const Oh = this.host.cmd();
        if (!Oh || !this.make(Oh)) return;
        const vh = xh.length,
          {
            records: Zh,
            tailView: Rh
          } = this;
        for (let nh = 0; nh < vh; nh++) {
          const hh = xh[nh],
            bh = hh * hx.d,
            Bh = nh * Kh.qc.Bytes,
            Vh = 0 !== Zh[bh + hx.e] ? Kh.qc.Hidden : 0;
          Rh.setUint32(Bh, (hh | Vh) >>> 0, !0), Rh.setFloat32(Bh + 4, Zh[bh], !0), Rh.setFloat32(Bh + 8, Zh[bh + 1], !0), Rh.setFloat32(Bh + 12, Zh[bh + 2], !0)
        }
        if ((0, Kh.Se)(Oh, 0, this.key, hh, bh, vh, this.tailOf(vh))) {
          for (let hh = 0; hh < vh; hh++) this.isDirty[xh[hh]] = 0;
          xh.length = 0, this.Iq = hh, Bh[0] = bh[0], Bh[1] = bh[1], Bh[2] = bh[2]
        }
      }
      grow(hh) {
        (hh = Math.ceil(hh)) <= this.capacity || this.UH || (this.records = EV(this.records, new Float32Array(hh * hx.d)), this.isDirty = EV(this.isDirty, new Uint8Array(hh)), this.tail = new Uint8Array(hh * Kh.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = hh)
      }
      dispose() {
        this.UH || (this.UH = !0, this.host.UH(this, this.made ? this.key : null))
      }
      make(hh) {
        if (!this.made && hh) {
          const {
            item: bh,
            scale: Bh,
            yaw: xh
          } = this.model;
          this.made = (0, Kh.Ue)(hh, 0, this.key, bh, Bh, xh)
        }
        return this.made
      }
      tailOf(hh) {
        const bh = hh * Kh.qc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === bh || (this.tailCut = this.tail.subarray(0, bh)), this.tailCut
      }
      mN(hh, bh) {
        const {
          dirtyList: Bh,
          isDirty: xh
        } = this;
        for (let Vh = hh; Vh < bh; Vh++) 0 === xh[Vh] && (xh[Vh] = 1, Bh.push(Vh))
      }
    }
    var hk = Bh(45798);
    const bk = new TextEncoder,
      Bk = new Uint8Array(0),
      xk = [0, 0, 0];
    class Vk {
      constructor(hh, bh) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: hh,
          serverId: bh,
          owes: hh => {
            this.owing.add(hh)
          },
          settled: (hh, bh) => {
            this.owing.delete(hh), bh && this.live.delete(hh)
          }
        }
      }
      create(hh, bh) {
        return function(hh) {
          return Hh.h.includes(hh)
        }(hh) ? this.add({
          lifeform: Wh.h.indexOf(hh)
        }, bh) : null
      }
      createCosmetic(hh, bh) {
        const Bh = hk.COSMETIC_MODEL_KEYS.get(hh);
        return void 0 === Bh ? null : this.add({
          attachment: Bh
        }, bh)
      }
      add(hh, bh) {
        const Bh = new kk(++this.keys, hh, bh, this.host);
        return this.live.add(Bh), Bh
      }
      disposeAll() {
        for (const hh of [...this.live]) hh.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const hh = this.host.cmd();
        for (const bh of this.owing)
          if (!bh.sync(hh)) return
      }
    }
    class kk {
      constructor(hh, bh, Bh, xh) {
        this.key = hh, this.source = bh, this.scale = Bh, this.host = xh, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Bk, this.perch = null, this.opacity = 1, this.owed = 1, this.UH = !1, this.sync()
      }
      setPose(hh, bh) {
        this.UH || (this.feet[0] = hh[0], this.feet[1] = hh[1], this.feet[2] = hh[2], this.yaw = bh, this.owed |= 2, this.sync())
      }
      setVisible(hh) {
        this.UH || hh === this.visible || (this.visible = hh, this.owed |= 4, this.sync())
      }
      setClip(hh) {
        this.UH || hh === this.clip || (this.clip = hh, this.clipBytes = null === hh ? Bk : bk.encode(hh), this.owed |= 16, this.sync())
      }
      setPerch(hh) {
        this.UH || (this.perch = hh, this.owed |= 32, this.sync())
      }
      setOpacity(hh) {
        !this.UH && hh !== this.opacity && Number.isFinite(hh) && (this.opacity = hh, this.owed |= 64, this.sync())
      }
      dispose() {
        this.UH || (this.UH = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(hh) ? (this.host.settled(this, this.UH), !0) : (this.host.owes(this), !1)
      }
      write(hh) {
        if (!hh) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Kh.bf)(hh, 0, this.key, this.source.lifeform, this.scale) : (0, Kh.De)(hh, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: bh,
          perch: Bh
        } = this, xh = (2 & bh ? Kh.Vc.Pose : 0) | (4 & bh ? Kh.Vc.Visible : 0) | (16 & bh ? Kh.Vc.Clip : 0) | (32 & bh ? Kh.Vc.Perch : 0) | (64 & bh ? Kh.Vc.Opacity : 0);
        if (0 !== xh) {
          var Vh, kh;
          if (!(0, Kh.Ze)(hh, 0, this.key, xh, this.visible ? 1 : 0, Bh ? 1 : 0, this.feet, this.yaw, Bh ? this.host.serverId(Bh.Lx) : 0, null !== (Vh = null === Bh || void 0 === Bh ? void 0 : Bh.offset) && void 0 !== Vh ? Vh : xk, null !== (kh = null === Bh || void 0 === Bh ? void 0 : Bh.yaw) && void 0 !== kh ? kh : 0, this.opacity, 16 & bh ? this.clipBytes : Bk)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, Kh.We)(hh, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Ok = Bh(44788);

    function vk(hh, bh, Bh, xh) {
      return (0, Ok.c)(), (0, Kh.bg)(hh, bh, Bh, xh)
    }
    var Zk = Bh(44393),
      Rk = Bh(44799);
    const nk = [0, 0, 0],
      Wk = [0, 0, 0],
      Tk = [0, 0, 0],
      Hk = [0, 0, 0],
      tk = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      fk = [0, 0, 0],
      Xk = [0, 0],
      Kk = [1, 1, 1],
      mk = 1 / 3;
    const wk = bx.e;

    function lk(hh) {
      const bh = bx.d[hh],
        Bh = bh && bx.e[bh.mainMultiblock];
      return Bh && {
        main: Bh,
        x: bh.compX,
        y: bh.compY,
        z: bh.compZ
      }
    }

    function Ck(hh) {
      if (null === hh || void 0 === hh) return Kh.dd;
      const bh = +hh;
      return Number.isInteger(bh) && bh >= -2147483648 && bh <= 2147483647 && String(bh) === String(hh) ? bh : Kh.dd
    }

    function ik(hh, bh, Bh) {
      return (0, Kh.ig)(hh, 0, bh, null !== Bh && void 0 !== Bh ? Bh : Number.NaN)
    }
    class Yk {
      constructor(hh) {
        this.deps = hh, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Vk((() => this.deps.cmd()), Ck), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * hx.g), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Ex((hh => {
          const bh = this.deps.sendCmd();
          null !== bh && vk(bh, 0, Zk.c.GameCodeMessage, (0, QB.i)((0, Zk.x)(hh)))
        }), (() => this.deps.connectionSuspended()), Ax), this.poolHost = {
          cmd: () => this.deps.cmd(),
          UH: (hh, bh) => {
            this.livePools.delete(hh), null !== bh && (this.owedFrees.push(bh), this.flushOwed())
          }
        }, this.api = hh.api, this.live = hh.live, this.chunks = hh.chunks, this.items = hh.items, this.tables = hh.tables
      }
      isLocal(hh) {
        return null !== hh && void 0 !== hh && +hh === this.api.localId
      }
      assertLocal(hh, bh) {
        if (!this.isLocal(hh)) throw new Error(`Attempted to ${bh} for a player that is not the local player`)
      }
      mC(hh) {
        const bh = this.api.mC(hh);
        if (!bh) throw new Error(`Entity ${hh} has no replicated position`);
        return bh
      }
      checkValid(hh) {
        return !!this.deps.isSessionLive() && (null === hh || void 0 === hh || this.api.checkValid(hh))
      }
      isAlive(hh) {
        return !1 !== this.api.isAlive(hh)
      }
      getItemStat(hh, bh, Bh) {
        return this.isLocal(hh) || null !== hh && "Player" === this.api.getEntityType(hh) ? this.tables.getItemStat(bh, Bh) : this.tables.getDefaultItemStat(bh, Bh)
      }
      getClientOption(hh, bh) {
        return this.assertLocal(hh, "get a client option"), this.tables.getClientOption(bh)
      }
      openShop(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bh = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(hh, "open shop"), Zh.i.OW("showShopFromServer", {
          toggle: bh,
          Wh: Bh
        }, !0)
      }
      sendMessage(hh, bh, Bh) {
        this.assertLocal(hh, "send a message");
        const xh = "string" === typeof bh ? [{
          str: bh,
          style: Bh
        }] : bh;
        Zh.i.OW("chat", {
          content: xh
        }, !0)
      }
      getEntityType(hh) {
        return this.api.getEntityType(hh)
      }
      getEntityName(hh) {
        const bh = Ck(hh);
        return bh === Kh.dd ? void 0 : (0, MV.h)(this.api, bh)
      }
      hasEffect(hh, bh) {
        const Bh = Ck(hh);
        return Bh !== Kh.dd && (0, MV.f)(this.api, Bh, bh)
      }
      getMetaInfo(hh) {
        return this.tables.getMetaInfo(hh)
      }
      getPlayerDbId(hh) {
        return this.assertLocal(hh, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(hh, bh, Bh) {
        if (!this.chunks.dataCleared(hh, bh, Bh)) return (0, MV.c)(this.api, hh, bh, Bh)
      }
      rW(hh, bh, Bh, xh) {
        this.setBlockId(hh, bh, Bh, this.tables.getItemId(xh))
      }
      setOtherEntitySetting(hh, bh, Bh, xh) {
        if (!this.isLocal(hh)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Kh.ld, Bh)) throw new Error(`Unknown other-entity setting ${Bh}`);
        const Vh = Kh.ld[Bh],
          kh = Ck(bh);
        if (kh === Kh.dd || !this.deps.beforeWrite()) return;
        const Oh = (0, QB.i)(xh);
        if (Oh.length > 16384) throw new Error(`The other-entity setting ${Bh}'s value is over 16384 bytes`);
        const vh = this.api.memoryView(Uint8Array, this.api.scratch(), Oh.length, "set_other_entity_setting's value");
        vh && (vh.set(Oh), this.api.queries.setOtherEntitySetting(kh, Vh, Oh.length))
      }
      getPositionView(hh) {
        return this.live.position(+hh)
      }
      readDrawnPosition(hh, bh) {
        return this.api.readDrawnPosition(Ck(hh), bh)
      }
      getDrawnHeading(hh) {
        const bh = this.drawnEntity(hh);
        if (!bh) return null;
        if (1 === Kh.hb.headingIsDrawn(bh, 0)) return Kh.hb.heading(bh, 0);
        const Bh = this.api.apiView;
        return this.isLocal(hh) && 0 === (Kh.r.playerFlags(Bh, 0) & Kh.Ld.FreeCam) ? Kh.r.heading(Bh, 0) : null
      }
      getDrawnEyeHeight(hh) {
        const bh = this.drawnEntity(hh),
          Bh = bh ? Kh.hb.eyeHeight(bh, 0) : 0;
        return Bh > 0 ? Bh : null
      }
      getServerOpacity(hh) {
        const bh = this.drawnEntity(hh);
        return bh ? Kh.hb.opacity(bh, 0) : 1
      }
      isArmourPartWorn(hh, bh) {
        const Bh = this.drawnEntity(hh);
        return null !== Bh && 0 !== (Kh.hb.armourWorn(Bh, 0) & 1 << Wh.d.indexOf(bh))
      }
      drawnEntity(hh) {
        const bh = Ck(hh);
        return bh === Kh.dd || this.api.queries.directorEntity(bh) < Kh.hb.BYTES ? null : this.api.scratchData(Kh.hb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(hh) {
        const bh = Ck(hh);
        return bh !== Kh.dd && 1 === this.api.queries.entityDrawn(bh)
      }
      getPlayerIds() {
        return Rk.f.ids()
      }
      getPlayerCosmetics(hh) {
        var bh;
        return null !== (bh = (0, Rk.h)(hh)) && void 0 !== bh ? bh : null
      }
      getLocalPlayerMovement() {
        const hh = Kh.r.playerFlags(this.api.apiView, 0);
        return 0 === (hh & Kh.Ld.Replay) && this.api.readDrawnPosition(this.api.localId, Tk) ? {
          onGround: 0 !== (hh & Kh.Ld.OnGround),
          jumpHeld: 0 !== (hh & Kh.Ld.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !ex(hh = this.deps.localPhysicsType()) && hh !== Jh.r.SLEEPING;
        var hh
      }
      eD(hh) {
        return this.isLocal(hh) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var hh, bh;
        return "Gun" === (null === (hh = this.aliveHeld()) || void 0 === hh || null === (bh = hh.typeObj) || void 0 === bh ? void 0 : bh.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var hh, bh;
        const Bh = (0, Px.c)(Gx.d.get("crosshairGameView"), Gx.d.get("crosshairShownOverride"));
        if (null !== Bh) return Bh;
        const xh = null === (hh = this.aliveHeld()) || void 0 === hh ? void 0 : hh.typeObj,
          Vh = "Gun" === (null === xh || void 0 === xh ? void 0 : xh.type),
          kh = Vh || !0 === (null === xh || void 0 === xh ? void 0 : xh.showsAimingUi),
          Oh = 0 === (Kh.r.playerFlags(this.api.apiView, 0) & Kh.Ld.ZoomFirstPerson),
          vh = null !== (bh = this.tables.getClientOption("gunshotOrigin")) && void 0 !== bh ? bh : null;
        return (0, Px.g)({
          gun: Vh,
          aimable: kh
        }, Oh, (0, rx.d)(), vh)
      }
      setCrosshairShown(hh) {
        Gx.d.set({
          crosshairShownOverride: hh
        })
      }
      getInventoryFreeSlotCount(hh) {
        return this.isLocal(hh) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(hh) {
        return this.isLocal(hh) ? this.items.selectedSlot : null
      }
      getItemSlot(hh, bh) {
        return this.isLocal(hh) ? this.items.slot(bh) : null
      }
      swapInventorySlots(hh, bh) {
        return this.items.swap(hh, bh)
      }
      isPlayerCrouching(hh) {
        if (this.isLocal(hh)) return 0 !== (Kh.r.playerFlags(this.api.apiView, 0) & Kh.Ld.Crouching);
        const bh = Ck(hh);
        return bh !== Kh.dd && 1 === this.api.queries.entityCrouching(bh)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Kh.r.playerFlags(this.api.apiView, 0) & Kh.Ld.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.hG()
      }
      getActionRay() {
        const hh = this.api.apiView;
        for (let bh = 0; bh < 3; bh++) tk.origin[bh] = Kh.r.Lbh(hh, 0, bh), tk.direction[bh] = Kh.r.actionDir(hh, 0, bh);
        return tk
      }
      canModifyBlockAt(hh, bh, Bh) {
        return 1 === this.api.queries.canModify(hh, bh, Bh)
      }
      isSolidToPlayerBlockId(hh) {
        return this.tables.isSolidBlockId(hh) && !this.chunks.isWalkThrough(hh)
      }
      blockNameToBlockId(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(hh, bh)
      }
      blockIdToBlockName(hh) {
        return this.tables.nameOfId(hh)
      }
      pbh(hh, bh, Bh, xh, Vh) {
        return 1 === this.api.queries.terrainBlocked(xh, hh, bh, Bh, Ck(null !== Vh && void 0 !== Vh ? Vh : null))
      }
      getChunkVersion(hh, bh, Bh) {
        return this.chunks.version(hh, bh, Bh)
      }
      scanBlocks(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
        return this.chunks.scan(hh, bh, Bh, xh, Vh, kh, Oh, vh)
      }
      readColumnTops(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        this.chunks.columnTops(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(hh, bh, Bh) {
        return this.chunks.isLoaded(hh, bh, Bh)
      }
      getBlockId(hh, bh, Bh) {
        return this.chunks.iZ(hh, bh, Bh)
      }
      playSound(hh, bh, Bh, xh, Vh) {
        let kh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(hh)) return null;
        const Oh = this.playSoundFrom(bh, Bh, Vh, kh);
        return 1 === xh ? Oh : Oh.rate(xh)
      }
      preloadSounds(hh) {
        var bh, Bh;
        null === (bh = (Bh = this.deps).preloadSounds) || void 0 === bh || bh.call(Bh, hh)
      }
      prepareSoundMuffle(hh) {
        ! function(hh) {
          (0, xV.whenAudioOutput)((() => {
            (0, VV.h)((() => {
              const {
                ctx: bh,
                masterGain: Bh
              } = xV.howlerOutput;
              bh && Bh && RV(bh, Bh, hh)
            }))
          }))
        }(hh)
      }
      setLavaMuffle(hh) {
        (0, nV.e)(hh)
      }
      playSoundFrom(hh, bh, Bh, xh) {
        var Vh, kh;
        const Oh = this.deps.playSound;
        if (!Oh) return NV.e;
        const vh = null === Bh || void 0 === Bh ? void 0 : Bh.AB,
          Zh = null !== (Vh = null === Bh || void 0 === Bh ? void 0 : Bh.maxHearDist) && void 0 !== Vh ? Vh : 15,
          Rh = null !== (kh = null === Bh || void 0 === Bh ? void 0 : Bh.refDistance) && void 0 !== kh ? kh : 3;
        let nh = null;
        if (Array.isArray(vh)) nk[0] = vh[0], nk[1] = vh[1], nk[2] = vh[2], nh = nk;
        else if (void 0 !== vh && null !== vh) {
          const hh = Ck(vh);
          if (!this.api.isLocal(hh)) {
            if (!this.api.readPosition(hh, nk)) return NV.e;
            nh = nk
          }
        }
        return Oh(hh, bh, nh, nh && this.ear(), Zh, Rh, xh)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Wk)) Wk[1] += DV;
        else {
          const hh = this.api.apiView;
          if (0 === Kh.r.viewProj(hh, 0, 3) && 0 === Kh.r.viewProj(hh, 0, 7) && 0 === Kh.r.viewProj(hh, 0, 11)) return null;
          for (let bh = 0; bh < 3; bh++) Wk[bh] = Kh.r.eye(hh, 0, bh)
        }
        return Number.isFinite(Wk[0] + Wk[1] + Wk[2]) ? Wk : null
      }
      setBlockId(hh, bh, Bh, xh) {
        if (!Number.isInteger(xh) || xh < 0 || xh > 65535) throw new Error(`Invalid block id ${xh}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(hh, bh, Bh)) return;
        const Vh = Math.floor(hh),
          kh = Math.floor(bh),
          Oh = Math.floor(Bh),
          vh = this.predictedCells(Vh, kh, Oh, xh);
        if (1 === this.api.queries.rW(Vh, kh, Oh, xh)) {
          for (let hh = 0; hh < vh.length; hh += 5) this.chunks.setOverlay(vh[hh], vh[hh + 1], vh[hh + 2], vh[hh + 3], 1 === vh[hh + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(hh) {
        return (0, yx.f)(Gx.d.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, hh)
      }
      createParticles(hh, bh) {
        return this.deps.particles.create(hh, bh)
      }
      playParticleEffect(hh) {
        this.deps.particles.playEffect(hh)
      }
      burstParticlePreset(hh, bh, Bh) {
        this.deps.particles.burstPreset(hh, bh, Bh)
      }
      createGameMesh(hh, bh, Bh) {
        const xh = ++this.meshKeys,
          Vh = this.deps.cmd();
        if (!Vh) return xh;
        const {
          look: kh,
          colour: Oh
        } = function(hh) {
          switch (hh.kind) {
            case void 0:
            case "flatEmissive":
              return hh.onTop ? {
                look: Kh.Vb.FlatOnTop,
                colour: [...hh.rgb, hh.alpha]
              } : hh.opaque ? {
                look: Kh.Vb.FlatOpaque,
                colour: [...hh.rgb, 1]
              } : {
                look: Kh.Vb.Flat,
                colour: [...hh.rgb, hh.alpha]
              };
            case "chevronPath":
              return {
                look: Kh.Vb.Chevrons, colour: [...BV(hh.colour), hh.alpha]
              };
            case "furnaceFire":
              return {
                look: Kh.Vb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(bh), vh = Math.floor(hh.positions.length / 3), Zh = function(hh, bh) {
          const Bh = Math.floor(hh.positions.length / 3),
            xh = hh.indices.length,
            Vh = Bh * (bh ? 5 : 3),
            kh = new Uint8Array(4 * (Vh + xh)),
            Oh = new DataView(kh.buffer);
          for (let Rh = 0; Rh < 3 * Bh; Rh++) Oh.setFloat32(4 * Rh, hh.positions[Rh], !0);
          if (bh) {
            var vh;
            const bh = null !== (vh = hh.uvs) && void 0 !== vh ? vh : [];
            for (let hh = 0; hh < 2 * Bh; hh++) {
              var Zh;
              Oh.setFloat32(4 * (3 * Bh + hh), null !== (Zh = bh[hh]) && void 0 !== Zh ? Zh : 0, !0)
            }
          }
          for (let Rh = 0; Rh < xh; Rh++) Oh.setUint32(4 * (Vh + Rh), hh.indices[Rh], !0);
          return kh
        }(hh, (0, hx.i)(bh));
        return (0, Kh.Ke)(Vh, 0, xh, kh, Oh, Bh, vh, hh.indices.length, Zh) && this.liveMeshes.add(xh), xh
      }
      setGameMesh(hh, bh) {
        var Bh;
        const xh = this.deps.cmd();
        if (!xh) return;
        let Vh = 0;
        bh.anchor && (Vh |= Kh.Yb.Anchor, fk[0] = bh.anchor[0], fk[1] = bh.anchor[1], fk[2] = bh.anchor[2]), void 0 !== bh.visible && (Vh |= Kh.Yb.Visible), bh.uvOffset && (Vh |= Kh.Yb.UvOffset, Xk[0] = bh.uvOffset[0], Xk[1] = bh.uvOffset[1]);
        const kh = null !== (Bh = bh.visibility) && void 0 !== Bh ? Bh : 1;
        void 0 !== bh.visibility && (Vh |= Kh.Yb.Visibility), bh.scale && (Vh |= Kh.Yb.Scale, Kk[0] = bh.scale[0], Kk[1] = bh.scale[1], Kk[2] = bh.scale[2]), 0 !== Vh && (0, Kh.Pe)(xh, 0, hh, Vh, bh.visible ? 1 : 0, fk, Xk, kh, Kk)
      }
      disposeGameMesh(hh) {
        const bh = this.deps.cmd();
        bh && !(0, Kh.Me)(bh, 0, hh) || this.liveMeshes.delete(hh)
      }
      hasPackModel(hh) {
        var bh, Bh, xh;
        return null !== (bh = null === (Bh = (xh = this.deps).hasPackModel) || void 0 === Bh ? void 0 : Bh.call(xh, hh)) && void 0 !== bh && bh
      }
      disposeGameOutput() {
        const hh = hh => {
          try {
            hh()
          } catch (bh) {
            console.error("Error freeing client game output", bh)
          }
        };
        for (const bh of [...this.liveMeshes]) hh((() => {
          this.disposeGameMesh(bh)
        }));
        for (const bh of [...this.livePools]) hh((() => {
          bh.dispose()
        }));
        hh((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), hh((() => {
          this.setGroundArrowStyle(null)
        })), hh((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), hh((() => {
          this.setCrosshairShown(null)
        })), hh((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), hh((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(hh, bh) {
        const Bh = this.tables.idOf(hh.item);
        if (void 0 === Bh) return null;
        const xh = new uV(++this.poolKeys, {
          item: Bh,
          scale: hh.scale,
          yaw: hh.yaw
        }, bh, this.poolHost);
        return this.livePools.add(xh), xh
      }
      createMobModel(hh, bh) {
        return this.mobModels.create(hh, bh)
      }
      createCosmeticModel(hh, bh) {
        return this.mobModels.createCosmetic(hh, bh)
      }
      setRouteChevrons(hh) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !hh || 0 === hh.cells.length) return;
        const bh = `${hh.colour} ${hh.alpha}`;
        bh !== this.routeLook && (this.routeLook = bh, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(hh) {
          const [bh, Bh, xh] = hh[0].pos, Vh = [], kh = [], Oh = [];
          return hh.forEach(((hh, vh) => {
            let {
              pos: Zh,
              way: [Rh, nh]
            } = hh;
            const oh = Zh[0] - bh + .5,
              Wh = Zh[1] - Bh + .04,
              Th = Zh[2] - xh + .5,
              [Hh, th] = [.35 * -nh, .35 * Rh],
              [fh, Xh] = [vh * mk, (vh + 1) * mk],
              Kh = Vh.length / 3;
            Vh.push(oh - .5 * Rh + Hh, Wh, Th - .5 * nh + th), Vh.push(oh - .5 * Rh - Hh, Wh, Th - .5 * nh - th), Vh.push(oh + .5 * Rh + Hh, Wh, Th + .5 * nh + th), Vh.push(oh + .5 * Rh - Hh, Wh, Th + .5 * nh - th), kh.push(0, fh, 1, fh, 0, Xh, 1, Xh), Oh.push(Kh, Kh + 1, Kh + 2, Kh + 1, Kh + 3, Kh + 2)
          })), {
            positions: Vh,
            uvs: kh,
            indices: Oh
          }
        }(hh.cells), {
          kind: "chevronPath",
          colour: hh.colour,
          alpha: hh.alpha
        }, hh.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(hh) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(hh, 250) / 1e3 * 1.2 * mk) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(hh) {
        this.pendingStyle = hh, this.flushOwed()
      }
      setLavaLights(hh, bh) {
        const Bh = 4 * Math.max(0, Math.min(bh, hx.g));
        for (let xh = 0; xh < this.pendingLava.length; xh++) this.pendingLava[xh] = xh < Bh ? hh[xh] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const hh = this.owedFrees;
        if (0 === hh.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const bh = this.deps.cmd();
        if (!bh) return hh.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let Bh = 0;
        for (; Bh < hh.length && (0, Kh.Te)(bh, 0, hh[Bh]);) Bh++;
        hh.splice(0, Bh);
        const xh = this.pendingStyle;
        if (void 0 !== xh) {
          (xh ? (0, Kh.mg)(bh, 0, xh.width, xh.alpha, 1, xh.endAtSolidFace ? 1 : 0) : (0, Kh.mg)(bh, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Vh = this.pendingFar;
        void 0 !== Vh && (0, Kh.gg)(bh, 0, null !== Vh && void 0 !== Vh ? Vh : 0, null === Vh ? 1 : 0) && (this.pendingFar = void 0);
        const kh = this.pendingTurn;
        void 0 !== kh && (0, Kh.ve)(bh, 0, kh.direction, kh.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Kh.qg)(bh, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(hh, bh) {
        const Bh = this.deps.cmd(),
          xh = Ck(hh);
        Bh && xh !== Kh.dd && (0, Kh.yg)(Bh, 0, xh, bh)
      }
      setFacingTolerance(hh, bh) {
        const Bh = this.deps.cmd(),
          xh = Ck(hh);
        Bh && xh !== Kh.dd && ik(Bh, xh, bh)
      }
      forEachEntity(hh) {
        const {
          api: bh
        } = this;
        for (let Bh = 0; Bh < bh.idStr.length; Bh++) {
          const xh = bh.idStr[Bh];
          null === xh || Qh(bh.kinds[Bh]) || hh(xh)
        }
      }
      getEntityInfo(hh) {
        return this.deps.entityInfo.get(hh)
      }
      isEntityInteractable(hh) {
        const bh = Ck(hh);
        return bh !== Kh.dd && 1 === this.api.queries.entityInteractable(bh)
      }
      isLocalPlayer(hh) {
        return this.isLocal(hh)
      }
      getLineOwner(hh) {
        var bh;
        const Bh = null === (bh = this.deps.entityInfo.get(hh)) || void 0 === bh ? void 0 : bh.meshOpts;
        if (!Bh) return null;
        try {
          const {
            lineToEId: hh
          } = JSON.parse(Bh);
          return null !== hh && void 0 !== hh ? hh : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const hh = this.api.apiView;
        return Hk[0] = Kh.r.eye(hh, 0, 0), Hk[1] = Kh.r.eye(hh, 0, 1), Hk[2] = Kh.r.eye(hh, 0, 2), Hk
      }
      getCameraFar() {
        return Kh.r.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(hh) {
        null !== hh && (this.farSet = !0), this.pendingFar = hh, this.flushOwed()
      }
      turnCamera(hh, bh) {
        this.writeTurn({
          direction: [hh[0], hh[1], hh[2]],
          ms: bh
        })
      }
      writeTurn(hh) {
        const bh = this.deps.cmd();
        this.pendingTurn = bh && !(0, Kh.ve)(bh, 0, hh.direction, hh.ms) ? hh : void 0
      }
      clearPickupDelay(hh) {
        const bh = this.deps.cmd(),
          Bh = Ck(hh);
        bh && Bh !== Kh.dd && (0, Kh.xe)(bh, 0, Bh)
      }
      sendChat(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Bh = this.deps.sendCmd();
        return null !== Bh && vk(Bh, 0, Zk.c.Chat, (0, QB.i)((0, Zk.k)({
          kv: hh,
          Ov: bh
        })))
      }
      sendMessageToServer(hh, bh) {
        this.gameMessages.push(hh, bh)
      }
      predictedCells(hh, bh, Bh, xh) {
        const Vh = this.chunks,
          kh = [],
          Oh = (hh, bh, Bh, xh, Vh) => {
            kh.push(hh, bh, Bh, xh, this.tables.blockRootId(Vh) === this.tables.blockRootId(xh) ? 0 : 1)
          },
          vh = Vh.iZ(hh, bh, Bh),
          Zh = lk(vh);
        if (Zh) {
          const [xh, kh, Rh] = [hh - Zh.x, bh - Zh.y, Bh - Zh.z], nh = wk[Vh.iZ(xh, kh, Rh)], oh = null === nh || void 0 === nh ? void 0 : nh.positions.some((hh => hh.id === vh && hh.x === Zh.x && hh.y === Zh.y && hh.z === Zh.z));
          for (const hh of (oh && nh ? nh : Zh.main).positions) Vh.iZ(xh + hh.x, kh + hh.y, Rh + hh.z) === hh.id && Oh(xh + hh.x, kh + hh.y, Rh + hh.z, 0, hh.id)
        }
        const Rh = lk(xh);
        if (Rh)
          for (const oh of Rh.main.positions) {
            const [xh, kh, vh] = [hh + oh.x - Rh.x, bh + oh.y - Rh.y, Bh + oh.z - Rh.z];
            Oh(xh, kh, vh, oh.id, Vh.iZ(xh, kh, vh))
          } else Oh(hh, bh, Bh, xh, vh);
        const nh = this.tables;
        if ((0 !== nh.attachedTopOf(vh) || 0 !== nh.attachedTopOf(xh)) && Vh.isLoaded(hh, bh + 1, Bh)) {
          let Zh = Vh.iZ(hh, bh + 1, Bh);
          for (let xh = 0; xh < kh.length; xh += 5) kh[xh] === hh && kh[xh + 1] === bh + 1 && kh[xh + 2] === Bh && (Zh = kh[xh + 3]);
          const Rh = this.attachedTopWrite(vh, xh, Zh);
          void 0 !== Rh && Oh(hh, bh + 1, Bh, Rh, Zh)
        }
        return kh
      }
      attachedTopWrite(hh, bh, Bh) {
        const xh = this.tables,
          Vh = xh.attachedTopOf(hh),
          kh = xh.attachedTopOf(bh),
          Oh = 0 !== Vh && 0 !== Bh && xh.blockRootId(Bh) === xh.blockRootId(Vh);
        return 0 !== Vh && 0 !== kh && xh.blockRootId(hh) === xh.blockRootId(bh) ? Oh && Bh !== kh ? kh : void 0 : 0 === kh || !Oh && 0 !== Bh ? Oh ? 0 : void 0 : kh
      }
    }
    const Qk = Kh.kc + Kh.mc * Kh.tc.BYTES,
      Lk = 2147483647,
      pk = new TextDecoder,
      dk = new TextEncoder,
      Ik = Object.freeze({
        qZ: 0,
        LZ: null,
        amountAddedToSlot: 0
      }),
      Jk = new Proxy({}, {
        get: () => () => Kh.kd
      });

    function Sk(hh) {
      return Number.isInteger(hh) && hh >= 0 && hh <= 65535
    }

    function ak(hh) {
      return Number.isInteger(hh) && hh >= 0 && hh <= 4294967295
    }
    class Nk {
      constructor(hh) {
        this.deps = hh, this.yk = [0, 0, 0], this.inaccuracy = 0, this.blockScreen = null, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Kh.mc), this.ids = new Uint16Array(Kh.mc), this.amounts = new Uint16Array(Kh.mc), this.attrRead = new Float64Array(Kh.mc).fill(-1), this.stale = new Uint16Array(Kh.mc), this.staleVersion = new Uint32Array(Kh.mc), this.instances = new Uint32Array(Kh.mc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(hh) {
        var bh;
        return Number.isInteger(hh) && hh >= 0 && hh < this.len && 0 !== this.ids[hh] && null !== (bh = this.facades[hh]) && void 0 !== bh ? bh : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const hh = [];
        for (let bh = 0; bh < Math.min(Kh.td, this.len); bh++) hh.push(this.slot(bh));
        return hh
      }
      freeSlots() {
        let hh = 0;
        for (let bh = 0; bh < Math.min(Kh.td - Kh.g, this.len); bh++) 0 === this.ids[bh] && hh++;
        return hh
      }
      amountOf(hh) {
        let bh = 0;
        for (let xh = 0; xh < Math.min(Kh.td, this.len); xh++) {
          const Vh = this.slot(xh);
          var Bh;
          if ((null === Vh || void 0 === Vh ? void 0 : Vh.name) === hh) bh += null !== (Bh = Vh.amount) && void 0 !== Bh ? Bh : 1
        }
        return bh
      }
      instance(hh) {
        var bh;
        return null !== (bh = this.instances[hh]) && void 0 !== bh ? bh : 0
      }
      watch(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      touch() {
        this.version++
      }
      flush(hh) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Bh of [...this.listeners]) try {
            Bh()
          } catch (bh) {
            hh(bh)
          }
        }
      }
      chestOpened(hh, bh, Bh) {
        this.yk[0] = hh, this.yk[1] = bh, this.yk[2] = Bh, this.version++
      }
      refresh() {
        const hh = this.deps.api.apiView,
          bh = Kh.r.inventoryViewPtr(hh, 0),
          Bh = Kh.r.inventoryVersion(hh, 0),
          xh = Kh.r.selectedSlot(hh, 0);
        xh !== this.selected && (this.selected = xh, this.version++);
        const Vh = Kh.r.slotIcon(hh, 0);
        if (Vh !== this.slotIconId && (this.slotIconId = Vh, this.iconChanged = !0), bh === this.viewPtr && Bh === this.viewVersion) return;
        this.viewPtr = bh, this.viewVersion = Bh;
        const kh = this.deps.api.memoryData(bh, Qk, 4, "the inventory view"),
          Oh = kh ? Math.min(kh.getUint32(0, !0), Kh.mc) : 0;
        Oh !== this.len && (this.len = Oh, this.version++);
        let vh = 0;
        for (let Zh = 0; Zh < Kh.mc; Zh++) {
          const hh = Kh.kc + Zh * Kh.tc.BYTES,
            bh = null !== kh && Zh < Oh ? Kh.tc.item(kh, hh) : 0;
          if (0 === bh || null === kh) {
            0 !== this.ids[Zh] && (this.ids[Zh] = 0, this.attrRead[Zh] = -1, this.instances[Zh]++, this.version++);
            continue
          }
          const Bh = Kh.tc.amount(kh, hh),
            xh = Kh.tc.attrVersion(kh, hh);
          bh === this.ids[Zh] && Bh === this.amounts[Zh] || this.fill(Zh, bh, Bh), xh !== this.attrRead[Zh] && (this.stale[vh] = Zh, this.staleVersion[vh] = xh, vh++)
        }
        vh > 0 && this.fetchAttributes(vh)
      }
      fill(hh, bh, Bh) {
        const {
          tables: xh
        } = this.deps, Vh = bh !== this.ids[hh];
        let kh = this.facades[hh];
        kh || (kh = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[hh] = kh), Vh && (kh.name = xh.nameOfId(bh), kh.typeObj = xh.itemType(bh), kh.attributes = {
          customAttributes: {}
        }, this.attrRead[hh] = -1, this.instances[hh]++), kh.amount = 0 === Bh ? null : Bh, this.ids[hh] = bh, this.amounts[hh] = Bh, this.version++
      }
      fetchAttributes(hh) {
        const {
          api: bh,
          onError: Bh
        } = this.deps, xh = bh.memoryView(Uint16Array, bh.scratch(), hh, "item_attributes_batch's slots");
        if (!xh) return void this.markRead(hh);
        xh.set(this.stale.subarray(0, hh));
        const Vh = bh.queries.itemAttributesBatch(hh),
          kh = 4294967295 === Vh ? null : bh.memoryData(bh.scratch(), Vh, 4, "item_attributes_batch's answer");
        if (!kh) return void this.markRead(hh);
        const Oh = new Uint8Array(kh.buffer, kh.byteOffset, Vh);
        for (let Zh = 0; Zh + 8 <= Vh;) {
          const hh = kh.getUint16(Zh, !0),
            bh = kh.getUint32(Zh + 4, !0),
            xh = Oh.subarray(Zh + 8, Zh + 8 + bh);
          Zh += 8 + (0, fh.Ce)(bh);
          const Vh = this.facades[hh];
          if (Vh && 0 !== this.ids[hh] && 0 !== bh) {
            try {
              Vh.attributes = JSON.parse(pk.decode(xh))
            } catch (vh) {
              Bh(vh)
            }
            this.version++
          }
        }
        this.markRead(hh)
      }
      markRead(hh) {
        for (let bh = 0; bh < hh; bh++) this.attrRead[this.stale[bh]] = this.staleVersion[bh]
      }
      swap(hh, bh) {
        return Sk(hh) && Sk(bh) && this.settle(this.queries().invSwap(hh, bh))
      }
      move(hh, bh, Bh) {
        return Sk(hh) && Sk(bh) && ak(Bh) && this.settle(this.queries().invMove(hh, bh, Bh))
      }
      quickMove(hh, bh, Bh, xh) {
        var Vh, kh;
        if (!Sk(hh) || !Sk(bh) || !Sk(Bh) || null !== xh && !ak(xh)) return null;
        const Oh = this.queries().invQuickMove(hh, bh, Bh, null === xh ? -1 : Math.min(xh, Lk)),
          vh = Oh === Kh.kd ? Kh.Fb : null !== (Vh = null === (kh = this.extras()) || void 0 === kh ? void 0 : kh[1]) && void 0 !== Vh ? Vh : Kh.Fb;
        return this.settle(Oh), vh === Kh.Fb ? null : vh
      }
      remove(hh, bh, Bh) {
        return Sk(hh) && ak(bh) && this.settle(this.queries().invRemove(hh, bh, Bh ? 1 : 0))
      }
      selectSlot(hh) {
        return Sk(hh) && this.settle(this.queries().selectSlot(hh))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(hh, bh, Bh) {
        if (!Sk(hh) || !Number.isInteger(bh)) return !1;
        const [xh, Vh, kh] = Bh;
        return this.settle(this.queries().invEnchant(hh, bh, Math.floor(xh), Math.floor(Vh), Math.floor(kh)))
      }
      craft(hh, bh, Bh) {
        let xh;
        try {
          xh = this.deps.tables.getItemId(hh)
        } catch {
          return Ik
        }
        if (!Sk(bh) || null !== Bh && (Number.isNaN(Bh) || Bh < 0)) return Ik;
        const Vh = null === Bh || Bh > Lk ? -1 : Math.floor(Bh),
          kh = this.queries().craft(xh, bh, Vh);
        let Oh = Ik;
        const vh = kh === Kh.kd ? null : this.extras();
        if (vh) {
          const [hh, bh, Bh] = vh;
          Oh = {
            qZ: hh,
            LZ: bh === Kh.Fb ? null : bh,
            amountAddedToSlot: Bh
          }
        }
        return this.settle(kh), Oh
      }
      salvage(hh, bh, Bh) {
        let xh;
        try {
          xh = this.deps.tables.getItemId(bh)
        } catch {
          return !1
        }
        return Sk(hh) && Number.isInteger(Bh) && this.settle(this.queries().salvage(hh, xh, Math.max(Math.min(Bh, Lk), -Lk)))
      }
      craftingView(hh, bh, Bh) {
        var xh;
        if (this.stopped) return null;
        const {
          api: Vh,
          onError: kh
        } = this.deps, Oh = hh ? dk.encode(hh) : null;
        if (null !== Oh) {
          if (Oh.length > 1024) return kh(new Error(`The crafting station ${hh}'s name is over 1024 bytes`)), null;
          const bh = Vh.memoryView(Uint8Array, Vh.scratch(), Oh.length, "crafting_view's station");
          if (!bh) return null;
          bh.set(Oh)
        }
        const vh = Sk(bh) && Sk(Bh),
          Zh = Vh.queries.craftingView(null !== (xh = null === Oh || void 0 === Oh ? void 0 : Oh.length) && void 0 !== xh ? xh : 0, vh ? bh : 0, vh ? Bh : 0);
        return Zh < Kh._.BYTES ? (Vh.reportCorruption(`crafting_view's answer of ${Zh} bytes`), null) : Vh.memoryData(Vh.scratch(), Zh, 1, "crafting_view's answer")
      }
      queries() {
        var hh, bh;
        return !1 === (null === (hh = (bh = this.deps).beforeOp) || void 0 === hh ? void 0 : hh.call(bh)) ? (this.stopped = !0, Jk) : this.deps.api.queries
      }
      extras() {
        const {
          api: hh
        } = this.deps;
        return hh.memoryView(Uint32Array, hh.scratch(), 3, "a sync query's extra words")
      }
      settle(hh) {
        if (hh === Kh.hd)(0, Ok.c)();
        else if (hh !== Kh.kd) {
          const bh = this.deps.cmd();
          bh && function(hh, bh, Bh) {
            return (0, Ok.c)(), (0, Kh.Fg)(hh, bh, Bh)
          }(bh, 0, hh) || this.deps.onError(new Error(`Sync op ${hh}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), hh !== Kh.kd
      }
    }
    const gk = 1 / .6,
      Fk = [0, 1, 0],
      sk = [0, 0, 0],
      qk = new Uint8Array(0),
      zk = 1.2 * sB.l.cH,
      ck = new TextEncoder,
      Dk = [0, 0, 0],
      jk = [0, 0, 0],
      ek = new Map;

    function Gk(hh) {
      let bh = ek.get(hh);
      return bh || (ek.size >= 64 && ek.clear(), bh = ck.encode(`{"emitRate":${hh}}`), ek.set(hh, bh)), bh
    }

    function yk(hh) {
      return Number.isFinite(hh) && hh > 0 ? hh : 0
    }

    function Pk(hh, bh) {
      for (let Bh = 0; Bh < 3; Bh++) {
        const xh = Math.abs(bh[Bh]);
        Dk[Bh] = hh[Bh] - xh, jk[Bh] = 2 * xh
      }
      return Number.isFinite(Dk[0] + Dk[1] + Dk[2] + jk[0] + jk[1] + jk[2])
    }

    function rk(hh, bh) {
      return "pos1" === hh || "pos2" === hh ? void 0 : bh
    }

    function Uk(hh, bh, Bh) {
      return hh.length > Kh.Id.MaxOpts ? (Bh(new Error(`${bh}'s particle opts are over ${Kh.Id.MaxOpts} bytes of JSON`)), null) : hh
    }
    const Ak = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class Mk {
      constructor(hh) {
        this.deps = hh, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(hh, bh) {
        var Bh;
        const xh = this.sink(),
          Vh = null !== (Bh = bh.half) && void 0 !== Bh ? Bh : sk;
        if (!xh || this.live >= Kh.Id.MaxLiveKeys || this.nextKey > Kh.Id.MaxKey || !Pk(bh.pos, Vh)) return Ak;
        const kh = this.nextKey,
          Oh = Uk(function(hh) {
            var bh, Bh, xh;
            const Vh = JSON.stringify({
              texture: "string" === typeof hh.texture ? hh.texture : "smokePuff",
              capacity: hh.capacity,
              minLifeTime: hh.minLifeTime,
              maxLifeTime: hh.maxLifeTime,
              minSize: hh.minSize,
              maxSize: hh.maxSize,
              minEmitPower: hh.minEmitPower,
              maxEmitPower: hh.maxEmitPower,
              emitRate: yk(hh.emitRate),
              gravity: null !== (bh = hh.gravity) && void 0 !== bh ? bh : sk,
              dir1: null !== (Bh = hh.dir1) && void 0 !== Bh ? Bh : Fk,
              dir2: null !== (xh = hh.dir2) && void 0 !== xh ? xh : Fk,
              colorGradients: hh.colorGradients,
              blendMode: hh.blendMode,
              shrinkFrom: hh.shrinkFrom
            });
            return ck.encode(Vh)
          }(hh), "createParticles", this.deps.onError),
          vh = hh.isLocal ? Kh.Id.Local : 0;
        return Oh && (0, Kh.nf)(xh, 0, kh, 0, Kh.Id.PresetNone, vh, Dk, jk, Oh) ? (this.nextKey++, this.live++, this.started = !0, new Ek(this, this.session, kh, hh, Vh)) : Ak
      }
      playEffect(hh) {
        const bh = this.sink(),
          {
            pos1: Bh,
            pos2: xh
          } = hh;
        if (!bh || !Bh || !xh) return;
        for (let kh = 0; kh < 3; kh++) Dk[kh] = Math.min(Bh[kh], xh[kh]), jk[kh] = Math.abs(xh[kh] - Bh[kh]);
        if (!Number.isFinite(Dk[0] + Dk[1] + Dk[2] + jk[0] + jk[1] + jk[2])) return;
        const Vh = Uk(ck.encode(JSON.stringify(hh, rk)), "playParticleEffect", this.deps.onError);
        Vh && (0, Kh.gf)(bh, 0, 0, Kh.Id.PresetNone, Kh.Id.HasBox, 0, Dk, jk, Vh)
      }
      burstPreset(hh, bh, Bh) {
        const xh = this.sink(),
          Vh = Math.min(Math.floor(Bh), Kh.Id.MaxBurst);
        if (!xh || !Object.hasOwn(Kh.Zb, hh) || !(Vh > 0)) return;
        const kh = zk;
        for (let Oh = 0; Oh < 3; Oh++) Dk[Oh] = bh[Oh] - kh / 2, jk[Oh] = kh;
        Number.isFinite(Dk[0] + Dk[1] + Dk[2]) && (0, Kh.gf)(xh, 0, 0, Kh.Zb[hh], Kh.Id.HasBox, Vh, Dk, jk, qk)
      }
      sessionEnded() {
        this.session++;
        const hh = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !hh || (0, Kh.pf)(hh, 0)
      }
      isSession(hh) {
        return hh === this.session
      }
      sinkFor(hh) {
        return this.isSession(hh) ? this.deps.cmd() : null
      }
      stop(hh, bh) {
        const Bh = this.sinkFor(hh);
        Bh && (0, Kh.tf)(Bh, 0, bh) && this.live--
      }
    }
    class Ek {
      constructor(hh, bh, Bh, xh, Vh) {
        this.owner = hh, this.session = bh, this.key = Bh, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Vh[0]), Math.abs(Vh[1]), Math.abs(Vh[2])], this.rate = yk(xh.emitRate), this.emitted = this.rate > 0;
        const kh = xh.maxLifeTime * gk * 1e3 + 250;
        this.stopDelayMs = kh >= 0 ? Math.min(kh, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(hh, bh) {
        const Bh = this.sink();
        if (Bh) {
          if (bh)
            for (let hh = 0; hh < 3; hh++) this.half[hh] = Math.abs(bh[hh]);
          Pk(hh, this.half) && (0, Kh.wf)(Bh, 0, this.key, Kh.Id.HasBox, Dk, jk, qk)
        }
      }
      setEmitRate(hh) {
        const bh = this.sink(),
          Bh = yk(hh);
        bh && Bh !== this.rate && (0, Kh.wf)(bh, 0, this.key, 0, sk, sk, Gk(Bh)) && (this.rate = Bh, this.emitted ||= Bh > 0)
      }
      emit(hh) {
        const bh = this.sink(),
          Bh = Math.min(Math.floor(hh), Kh.Id.MaxBurst);
        bh && Bh > 0 && (0, Kh.gf)(bh, 0, this.key, Kh.Id.PresetNone, 0, Bh, sk, sk, qk) && (this.emitted = !0)
      }
      emitPoints(hh, bh, Bh) {
        const xh = this.sink(),
          Vh = Math.min(Math.floor(Bh), Kh.Id.MaxPoints, Math.floor(bh.length / 4));
        if (!xh || !(Vh > 0) || !Number.isFinite(hh[0] + hh[1] + hh[2])) return;
        const kh = new Uint8Array(bh.buffer, bh.byteOffset, Vh * Kh.Id.PointBytes);
        (0, Kh.jf)(xh, 0, this.key, Vh, hh, kh) && (this.emitted = !0)
      }
      setDirections(hh, bh) {
        const Bh = this.sink();
        if (!Bh || !Number.isFinite(hh[0] + hh[1] + hh[2] + bh[0] + bh[1] + bh[2])) return;
        const xh = ck.encode(JSON.stringify({
          dir1: [hh[0], hh[1], hh[2]],
          dir2: [bh[0], bh[1], bh[2]]
        }));
        (0, Kh.wf)(Bh, 0, this.key, 0, sk, sk, xh)
      }
      stop() {
        const hh = this.sink();
        this.stopped = !0, hh && (this.emitted ? (this.rate > 0 && (0, Kh.wf)(hh, 0, this.key, 0, sk, sk, Gk(0)), setTimeout((() => {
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
    const uk = Hh.i,
      hO = new TextDecoder;

    function bO(hh, bh) {
      const {
        serverIds: Bh,
        kinds: xh
      } = hh;
      let Vh = 0;
      for (let kh = 0; kh < Bh.length; kh++) {
        const hh = Bh[kh];
        if (hh !== Kh.dd && !Qh(xh[kh])) {
          if (Vh === bh.length) {
            const hh = new Int32Array(Math.max(64, 2 * Vh));
            hh.set(bh), bh = hh
          }
          bh[Vh++] = hh
        }
      }
      return {
        ids: bh,
        count: Vh
      }
    }

    function BO(hh, bh) {
      return hh.length >= bh ? hh : new Int32Array(Math.max(bh, 2 * hh.length))
    }

    function xO(hh, bh, Bh, xh) {
      for (let Vh = 0; Vh < Bh; Vh += 4096) {
        const kh = Math.min(4096, Bh - Vh),
          Oh = hh.memoryView(Int32Array, hh.scratch(), kh, "entity_info_batch's ids");
        if (!Oh) return !1;
        Oh.set(bh.subarray(Vh, Vh + kh));
        const vh = hh.queries.entityInfoBatch(kh),
          Zh = 4294967295 === vh ? null : hh.memoryData(hh.scratch(), vh, 4, "entity_info_batch's records");
        if (!Zh) return !1;
        for (let hh = 0; hh + Kh.Nb.BYTES <= vh;) {
          const bh = Kh.Nb.len(Zh, hh);
          xh(Kh.Nb.serverId(Zh, hh), VO(Zh, hh, bh)), hh += Kh.Nb.BYTES + (0, fh.Ce)(bh)
        }
      }
      return !0
    }

    function VO(hh, bh, Bh) {
      var xh, Vh, kh;
      const Oh = Kh.Nb.kind(hh, bh),
        vh = 0 === Oh ? null : Lh(Oh);
      if (null === vh) return null;
      const Zh = Kh.Nb.variation(hh, bh),
        Rh = Kh.Nb.pose(hh, bh),
        nh = Kh.Nb.meta(hh, bh),
        oh = Kh.Nb.mesh(hh, bh),
        Wh = 0 !== (Kh.Nb.flags(hh, bh) & Kh.Mb.HasOpts),
        Th = uk[vh];
      return Object.freeze({
        type: vh,
        variation: Zh === Kh.gd ? void 0 : null !== (xh = null !== (Vh = null === Th || void 0 === Th ? void 0 : Th[Zh]) && void 0 !== Vh ? Vh : null === Th || void 0 === Th ? void 0 : Th[0]) && void 0 !== xh ? xh : "default",
        pose: Rh === Kh.hc ? void 0 : null !== (kh = Kh.xb[Rh]) && void 0 !== kh ? kh : Kh.xb[0],
        metaInfo: nh === Kh.hc ? void 0 : Kh.Tc[nh],
        meshKind: oh === Kh.hc ? void 0 : Kh.Pc[oh],
        meshOpts: Wh ? hO.decode(new Uint8Array(hh.buffer, hh.byteOffset + bh + Kh.Nb.BYTES, Bh)) : void 0
      })
    }
    const kO = 1,
      OO = 2;
    class vO {
      constructor(hh) {
        this.deps = hh, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(hh, bh) {
        this.wanted = bh ? this.wanted | hh : this.wanted & ~hh;
        const Bh = 0 !== this.wanted;
        if (Bh === this.held) return;
        const xh = this.deps.cmd();
        null !== xh ? (0, Kh.Jg)(xh, 0, Bh ? 1 : 0) ? (this.held = Bh, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class ZO {
      constructor(hh) {
        this.deps = hh, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(hh) {
        var bh;
        return this.complete || this.fill(), null !== (bh = this.entries.get("string" === typeof hh ? hh : String(hh))) && void 0 !== bh ? bh : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(hh) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const hh = new Int32Array(2 * this.pending.length);
            hh.set(this.pending), this.pending = hh
          }
          this.pending[this.pendingCount++] = hh
        }
      }
      removed(hh) {
        this.entries.size > 0 && this.entries.delete(String(hh))
      }
      refresh() {
        const hh = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (hh > 0 && this.complete) {
          const {
            api: bh
          } = this.deps;
          let Bh = 0;
          const xh = this.ids = BO(this.ids, hh);
          for (let Vh = 0; Vh < hh; Vh++) {
            const hh = this.pending[Vh],
              kh = bh.indexById.get(hh);
            void 0 === kh || Qh(bh.kinds[kh]) ? this.entries.delete(String(hh)) : xh[Bh++] = hh
          }
          Bh > 0 && !this.batch(xh, Bh) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(kO, !1)
      }
      fill() {
        const {
          api: hh
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: hh
          } = this.deps, bh = hh.on;
          hh.want(kO, !0), !bh && hh.on && (this.refill = this.midFrame)
        }
        const {
          ids: bh,
          count: Bh
        } = bO(hh, this.ids);
        this.ids = bh, Bh > 0 && !this.batch(bh, Bh) && (this.refill = !0)
      }
      batch(hh, bh) {
        return xO(this.deps.api, hh, bh, ((hh, bh) => {
          null === bh ? this.entries.delete(String(hh)) : this.entries.set(String(hh), bh)
        }))
      }
    }
    var RO = Bh(8393);

    function nO(hh) {
      if ("message" !== hh.type || hh.kv !== RO.Mc.NewClientOptions || hh.payloadKind !== fh.Bc.Msgpack) return null;
      const bh = (0, QB.e)(hh.payload);
      if (null === bh || "object" !== typeof bh || Array.isArray(bh)) throw new Error("NewClientOptions whose body isn't an object of options");
      return bh
    }
    var oO = Bh(747),
      WO = Bh(1757),
      TO = Bh(42860);

    function HO(hh, bh, Bh, xh, kh, Oh, vh) {
      var Rh, nh, oh;
      switch (hh) {
        case Kh.he.ToggleMenu: {
          var Wh;
          const hh = null !== (Wh = Kh.z[bh]) && void 0 !== Wh ? Wh : null;
          kh.blockScreen = null === hh ? null : {
            pos: Bh,
            menu: "inventory",
            opt: hh
          }, Vh.f.toggleDialog("inventory", hh);
          break
        }
        case Kh.he.EditBoard:
          Zh.i.OW("EditBoard", {
            pos: 0 === bh ? null : Bh
          });
          break;
        case Kh.he.EditCodeBlock:
        case Kh.he.ViewCodeBlock:
          Zh.i.OW("EditCodeBlock", {
            pos: Bh,
            canChangePos: hh === Kh.he.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Kh.he.EditCustomLobbyBlock:
          Zh.i.OW("EditCustomLobbyBlock", {
            pos: Bh
          });
          break;
        case Kh.he.OpenIronChest:
          kh.blockScreen = {
            pos: Bh,
            menu: "ironChestPasskeyInput",
            opt: null
          }, Zh.i.OW("OpenIronChest", {
            pos: Bh
          });
          break;
        case Kh.he.EditNameTag:
          Zh.i.OW("EditNameTag", null !== (Rh = null === (nh = kh.held()) || void 0 === nh || null === (oh = nh.attributes.customAttributes) || void 0 === oh ? void 0 : oh.text) && void 0 !== Rh ? Rh : "");
          break;
        case Kh.he.EditBook: {
          var Th, Hh, th;
          const hh = null === (Th = kh.held()) || void 0 === Th ? void 0 : Th.attributes;
          Zh.i.OW("EditBook", {
            pages: (0, oO.Y)(null === hh || void 0 === hh || null === (Hh = hh.customAttributes) || void 0 === Hh ? void 0 : Hh.pages),
            title: null !== (th = null === hh || void 0 === hh ? void 0 : hh.customDisplayName) && void 0 !== th ? th : "Title",
            isPublished: !(null === hh || void 0 === hh || !hh.customDescription)
          });
          break
        }
        case Kh.he.CantChangeBlock:
          0 === bh && (0, WO.i)(),
            function(hh, bh) {
              const Bh = bh.getClientOption("cantChangeError"),
                xh = bh.getClientOption(hh ? "cantBuildError" : "cantBreakError"),
                Vh = hh ? Bh : xh;
              (bh.getClientOption("canChange") || Vh || "You cannot modify this block" !== Bh) && Zh.i.OW("showBottomMessage", {
                message: xh || Bh,
                type: "Error"
              })
            }(1 === bh, Oh);
          break;
        case Kh.he.MiddleBarStart:
          Zh.i.OW("middleScreenBarInitiate", {
            duration: xh,
            SO: 1 === Bh[0],
            horizBarRemOffset: bh
          });
          break;
        case Kh.he.MiddleBarStop:
          Zh.i.OW("middleScreenBarRemove");
          break;
        case Kh.he.Hitmarker:
          Zh.i.OW("localGunHitmarker", {
            ck: 1 === bh
          });
          break;
        case Kh.he.ShotsLeft:
          Zh.i.OW("localPlayerNewShotsLeft", xh);
          break;
        case Kh.he.AimingOverlay:
          Zh.i.OW("aimingOverlay", 3 === (3 & bh) ? "sniper" : "none");
          break;
        case Kh.he.BottomMessage:
          Zh.i.OW("showBottomMessage", JSON.parse(vh()));
          break;
        case Kh.he.Crosshair:
          kh.inaccuracy = (0, LB.e)(xh), (0, TO.b)().crosshairAccuracy(kh.inaccuracy);
          break;
        case Kh.he.ChargeStage:
          break;
        case Kh.he.EmoteWheelClose:
          Zh.i.OW("requestEmoteWheelClose");
          break;
        case Kh.he.BlockMined:
          Zh.i.OW("localBlockMined");
          break;
        default:
          throw new Xh.c(`UiEvent of no kind: what ${hh}`)
      }
    }

    function tO(hh, bh) {
      var Bh;
      bh || (bh = {});
      const xh = null !== (Bh = bh.customAttributes) && void 0 !== Bh ? Bh : {};
      var Vh, kh, Oh;
      "Gun" === (null === hh || void 0 === hh ? void 0 : hh.type) && (xh.shotsLeft = null !== (Vh = null !== (kh = xh.shotsLeft) && void 0 !== kh ? kh : null === (Oh = xh.gunStats) || void 0 === Oh ? void 0 : Oh.clipSize) && void 0 !== Vh ? Vh : hh.clipSize);
      if (xh.enchantmentTier && (xh.enchantmentTier = xh.enchantmentTier.toString()), xh.enchantments)
        for (const oh in xh.enchantments) {
          const hh = xh.enchantments[oh];
          if ("number" !== typeof hh) {
            const bh = parseInt(hh);
            isNaN(bh) || bh < 0 ? xh.enchantments[oh] = void 0 : xh.enchantments[oh] = bh > 1e9 ? 1e9 : bh
          }
        }
      if (xh.enchantmentData)
        for (const oh in xh.enchantmentData) {
          const hh = xh.enchantmentData[oh];
          if (!hh) continue;
          if ("object" !== typeof hh) {
            xh.enchantmentData[oh] = void 0;
            continue
          }
          const bh = hh.icon,
            Bh = hh.description;
          var vh, Zh, Rh, nh;
          if ("string" !== typeof bh) xh.enchantmentData[oh].icon = null !== (vh = null === bh || void 0 === bh || null === (Zh = bh.toString) || void 0 === Zh ? void 0 : Zh.call(bh)) && void 0 !== vh ? vh : void 0;
          if ("string" !== typeof Bh) xh.enchantmentData[oh].description = null !== (Rh = null === Bh || void 0 === Bh || null === (nh = Bh.toString) || void 0 === nh ? void 0 : nh.call(Bh)) && void 0 !== Rh ? Rh : void 0
        }
      return bh.customAttributes = xh, bh
    }
    var fO = Bh(39766),
      XO = Bh(2692),
      KO = Bh(42923),
      mO = Bh(39790),
      wO = Bh(8378);
    const lO = 10,
      CO = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      iO = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      YO = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function QO(hh, bh) {
      let Bh, xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const kh = () => (Bh = (0, XO.k)(Bh, bh()), Bh);
      return {
        current: kh,
        watch(bh) {
          const Bh = () => {
              bh(kh())
            },
            Oh = [hh.watch(Bh)];
          return null !== xh && Oh.push((0, XO.o)((hh => {
            hh.some(xh) && Bh()
          }))), null !== Vh && Oh.push(Vh(Bh)), () => {
            for (const hh of Oh) hh()
          }
        }
      }
    }

    function LO(hh) {
      return hh && {
        name: hh.name,
        amount: hh.amount,
        attributes: hh.attributes
      }
    }
    const pO = new WeakMap;

    function dO(hh) {
      let bh = pO.get(hh);
      return void 0 === bh && (bh = (0, mO.creativeItemIds)().map((bh => ({
        name: hh.nameOfId(bh),
        amount: hh.isStackableId(bh) ? 1 : null,
        attributes: tO("Gun" === (0, mO.itemTypeOf)(bh) ? {
          type: "Gun",
          clipSize: (0, mO.clipSizeOf)(bh)
        } : void 0)
      }))), pO.set(hh, bh)), bh
    }

    function IO(hh, bh, Bh, xh) {
      const Vh = bh => (hh.flush(xh), bh),
        kh = Bh => {
          var xh, Vh, kh, Oh, vh, Zh, Rh;
          const nh = hh.slot(Bh);
          if (!nh) return null;
          const {
            rootName: oh,
            metaStr: Wh
          } = bh.getMetaInfo(nh.name);
          return {
            name: nh.name,
            amount: nh.amount,
            attributes: nh.attributes,
            instance: hh.instance(Bh),
            displayName: null !== (xh = nh.attributes.customDisplayName) && void 0 !== xh ? xh : bh.getDisplayName(oh),
            requiresAmmo: "RequiresAmmo" === Wh,
            clipSize: null !== (Vh = null !== (kh = null === (Oh = nh.attributes.customAttributes) || void 0 === Oh || null === (vh = Oh.gunStats) || void 0 === vh ? void 0 : vh.clipSize) && void 0 !== kh ? kh : null === (Zh = bh.getGunStats(oh)) || void 0 === Zh ? void 0 : Zh.clipSize) && void 0 !== Vh ? Vh : null === (Rh = nh.typeObj) || void 0 === Rh ? void 0 : Rh.clipSize
          }
        },
        Oh = function(hh, bh) {
          let Bh = null,
            xh = {
              focus: null,
              recipes: [],
              detail: null
            },
            Vh = -1,
            kh = !1;
          const Oh = new Set;
          return {
            read() {
              var Oh, vh, Zh;
              if (null === Bh) return null !== xh.focus && (xh = {
                ...xh,
                focus: null
              }), xh;
              const Rh = Vh === hh.changes;
              if (xh.focus === Bh && Rh) return xh;
              const nh = Rh && kh && (null === (Oh = xh.focus) || void 0 === Oh ? void 0 : Oh.station) === Bh.station ? xh.recipes : null;
              if (Vh = hh.changes, 0 === hh.length) return xh = {
                focus: Bh,
                recipes: [],
                detail: null
              }, xh;
              let oh = 0;
              if (null !== Bh.recipe) try {
                oh = bh.getItemId(Bh.recipe.name)
              } catch {}
              const Wh = hh.craftingView(Bh.station, oh, null !== (vh = null === (Zh = Bh.recipe) || void 0 === Zh ? void 0 : Zh.sZ) && void 0 !== vh ? vh : 0);
              return kh = null !== Wh, xh = null === Wh ? {
                focus: Bh,
                recipes: [],
                detail: null
              } : function(hh, bh, Bh, xh) {
                const Vh = null === xh ? function(hh, bh) {
                    let Bh = Kh._.BYTES;
                    const xh = [];
                    for (let Vh = Kh._.recipes(hh, 0); Vh > 0; Vh--) {
                      const Vh = Kh.U.flags(hh, Bh),
                        kh = {
                          name: bh.nameOfId(Kh.U.item(hh, Bh)),
                          sZ: Kh.U.recipe(hh, Bh),
                          requires: [],
                          produces: Kh.U.produces(hh, Bh),
                          haveIngredients: 0 !== (Vh & Kh.T.HaveIngredients),
                          listed: 0 !== (Vh & Kh.T.Listed)
                        };
                      Bh = gO(hh, Bh, ((Bh, xh, Vh) => {
                        kh.requires.push({
                          items: aO(hh, xh, Bh, bh),
                          amt: Vh
                        })
                      })), xh.push(kh)
                    }
                    return {
                      recipes: xh,
                      at: Bh
                    }
                  }(hh, bh) : {
                    recipes: xh,
                    at: NO(hh)
                  },
                  {
                    recipes: kh
                  } = Vh;
                let {
                  at: Oh
                } = Vh;
                const vh = Kh._.flags(hh, 0);
                if (null === Bh.recipe || 0 === (vh & Kh.Z.Detail)) return {
                  focus: Bh,
                  recipes: kh,
                  detail: null
                };
                const Zh = {},
                  Rh = {};
                for (let Wh = Kh._.ingredients(hh, 0); Wh > 0; Wh--) {
                  const Bh = Kh.S.item(hh, Oh),
                    xh = Kh.S.from(hh, Oh),
                    Vh = Kh.S.amount(hh, Oh);
                  Oh += Kh.S.BYTES;
                  const kh = xh === Kh.y ? null : aO(hh, Oh, xh, bh);
                  if (null !== kh && (Oh += 2 * xh), 0 === Bh) continue;
                  const vh = bh.nameOfId(Bh);
                  Zh[vh] = Vh, null !== kh && (Rh[vh] = kh)
                }
                const {
                  name: nh,
                  sZ: oh
                } = Bh.recipe;
                return {
                  focus: Bh,
                  recipes: kh,
                  detail: {
                    name: nh,
                    sZ: oh,
                    craftAllTimes: Kh._.craftAllTimes(hh, 0),
                    roomForOne: 0 !== (vh & Kh.Z.RoomForOne),
                    resultStackable: Boolean(bh.getItemStat(nh, "stackable")),
                    amounts: Zh,
                    ingredientsCraftedFrom: Rh
                  }
                }
              }(Wh, bh, Bh, nh), xh
            },
            setFocus(hh) {
              Bh = hh;
              for (const bh of [...Oh]) bh()
            },
            watchFocus: hh => (Oh.add(hh), () => {
              Oh.delete(hh)
            })
          }
        }(hh, bh);
      return {
        states: {
          inventory: QO(hh, (() => {
            const Bh = hh.length;
            if (0 === Bh) return CO;
            const xh = [];
            for (let bh = 0; bh < Kh.td; bh++) xh.push(LO(hh.slot(bh)));
            const Vh = hh.slotIcon,
              kh = xh[hh.selectedSlot];
            0 !== Vh && kh && (xh[hh.selectedSlot] = {
              ...kh,
              icon: bh.nameOfId(Vh)
            });
            const Oh = (0, ah.d)((hh => bh.getClientOption(hh)));
            let vh = [],
              Zh = null;
            if (Bh > Kh.td) {
              for (let bh = Kh.td; bh < Bh; bh++) vh.push(LO(hh.slot(bh)));
              Zh = {
                type: null,
                pos: [...hh.yk],
                numSlots: Bh - Kh.td,
                ironChest: null
              }
            } else Oh && (vh = dO(bh));
            return {
              player: xh,
              chestOrCreative: vh,
              chest: Zh,
              creative: Oh,
              selectedSlot: hh.selectedSlot,
              freeSlots: hh.freeSlots()
            }
          }), (0, XO.f)(...ah.c)),
          hotbar: QO(hh, (() => {
            if (0 === hh.length) return iO;
            const bh = [];
            for (let hh = 0; hh < lO; hh++) bh.push(kh(hh));
            return {
              items: bh,
              ammo: hh.amountOf("Ammo"),
              selectedSlot: hh.selectedSlot
            }
          }), (0, XO.d)("DisplayName", "GunStats")),
          crafting: QO(hh, Oh.read, null, Oh.watchFocus),
          heldItemAim: QO(hh, (() => {
            var xh;
            if (!Bh()) return YO;
            const Vh = null === (xh = hh.held()) || void 0 === xh ? void 0 : xh.typeObj,
              kh = "Gun" === (null === Vh || void 0 === Vh ? void 0 : Vh.type),
              Oh = void 0 !== Vh && void 0 !== bh.getItemStat(Vh.name, "dashImpulse");
            return {
              gun: kh,
              aimable: kh || !0 === (null === Vh || void 0 === Vh ? void 0 : Vh.showsAimingUi),
              chargeName: "Chargeable" === (null === Vh || void 0 === Vh ? void 0 : Vh.type) ? Vh.name : null,
              dashName: Oh ? Vh.name : null
            }
          }), null, (hh => function(hh, bh) {
            let Bh = hh();
            return (0, wO.r)((() => {
              const xh = hh();
              xh !== Bh && (Bh = xh, bh(xh))
            }))
          }(Bh, hh)))
        },
        events: {
          hotbarSlotRequested: (0, XO.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, XO.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, XO.b)("numkeyPressed"),
          inventoryDropRequested: (0, XO.b)("DropInvenItem"),
          chestToggled: (0, XO.b)("chestToggleFromServer"),
          chestRefreshed: (0, XO.b)("chestRefreshedFromServer", SO),
          inventorySynced: (0, XO.b)("syncedInvenFromServer", SO),
          enchantingTableOpened: (0, XO.b)("enchantingTable", (hh => {
            let {
              position: Bh,
              iZ: xh
            } = hh;
            return {
              position: [...Bh],
              blockName: bh.getMetaInfo(xh).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(bh) {
            hh.selectSlot(bh), hh.flush(xh)
          },
          removeInventoryItem(bh) {
            let {
              slot: Bh,
              amount: xh,
              drop: kh
            } = bh;
            return Vh(hh.remove(Bh, xh, kh))
          },
          swapInventorySlots(bh) {
            let {
              a: Bh,
              b: xh
            } = bh;
            return Vh(hh.swap(Bh, xh))
          },
          moveInventoryItem(bh) {
            let {
              from: Bh,
              to: xh,
              amount: kh
            } = bh;
            return Vh(hh.move(Bh, xh, kh))
          },
          quickMoveInventoryItem(bh) {
            let {
              slot: Bh,
              start: xh,
              end: kh,
              amount: Oh
            } = bh;
            return Vh(hh.quickMove(Bh, xh, kh, Oh))
          },
          closeChest() {
            hh.closeChest(), hh.flush(xh), Zh.i.OW("chestClosedByPlayer")
          },
          focusCrafting(hh) {
            Oh.setFocus(hh)
          },
          craftRecipe(bh) {
            let {
              name: Bh,
              sZ: xh,
              times: kh
            } = bh;
            return Vh(hh.craft(Bh, xh, kh))
          },
          salvageItem(bh) {
            let {
              slot: Bh,
              name: xh,
              amount: kh
            } = bh;
            return Vh(hh.salvage(Bh, xh, kh))
          },
          enchantItem(bh) {
            let {
              slot: Bh,
              level: xh,
              tablePos: Vh
            } = bh;
            hh.enchant(Bh, xh, Vh)
          }
        },
        queries: {
          enchantingOffer(Bh) {
            let {
              slot: xh,
              blockName: Vh
            } = Bh;
            return function(hh, bh, Bh, xh) {
              const Vh = hh.slot(Bh);
              if (!Vh || !bh.getClientOption("canCraft") || !(0, fO.n)(xh) || (0, fO.m)(Vh.attributes)) return JO;
              const kh = (0, mO.enchantmentPerksOf)(bh.getItemId(Vh.name));
              if (0 === kh.length) return JO;
              const Oh = [];
              for (let vh = 0; vh < KO.i; vh++) {
                const {
                  commonProb: hh,
                  uncommonProb: bh,
                  rareProb: Bh,
                  epicProb: Vh,
                  legendaryProb: kh,
                  level: Zh
                } = (0, fO.d)(xh, vh);
                Oh.push({
                  level: Zh,
                  odds: [hh, bh, Bh, Vh, kh].map((hh => 100 * hh))
                })
              }
              return {
                perks: [...kh],
                options: Oh
              }
            }(hh, bh, xh, Vh)
          }
        }
      }
    }
    const JO = Object.freeze({
      perks: [],
      options: []
    });

    function SO() {
      return null
    }

    function aO(hh, bh, Bh, xh) {
      const Vh = [];
      for (let kh = 0; kh < Bh; kh++) {
        const Bh = hh.getUint16(bh + 2 * kh, !0);
        0 !== Bh && Vh.push(xh.nameOfId(Bh))
      }
      return Vh
    }

    function NO(hh) {
      let bh = Kh._.BYTES;
      for (let Bh = Kh._.recipes(hh, 0); Bh > 0; Bh--) bh = gO(hh, bh);
      return bh
    }

    function gO(hh, bh, Bh) {
      let xh = Kh.U.requires(hh, bh);
      for (bh += Kh.U.BYTES; xh > 0; xh--) {
        const xh = Kh.V.items(hh, bh);
        null === Bh || void 0 === Bh || Bh(xh, bh + Kh.V.BYTES, Kh.V.amount(hh, bh)), bh += Kh.V.BYTES + 2 * xh
      }
      return bh
    }
    class FO {
      constructor(hh) {
        this.api = hh, this.positions = new Map, this.targeted = {
          lG: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          bS: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(hh) {
        let bh = this.positions.get(hh);
        return bh || (this.api.checkValid(hh) || this.api.isLocal(hh) ? (bh = [NaN, NaN, NaN], this.api.readPosition(hh, bh), this.positions.set(hh, bh), bh) : null)
      }
      hG() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [bh, Bh] of this.positions) this.api.readPosition(bh, Bh) || this.api.checkValid(bh) || this.api.isLocal(bh) || this.positions.delete(bh);
        const hh = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Kh.r.playerFlags(hh, 0) & Kh.Ld.Breaking) && Kh.r.breakingProgress(hh, 0) >= 0, this.isBreaking)
          for (let bh = 0; bh < 3; bh++) this.breaking[bh] = Kh.r.breakingPos(hh, 0, bh)
      }
      refreshTarget() {
        const hh = this.api.apiView,
          bh = Kh.r.targetBlockId(hh, 0);
        if (this.hasTarget = bh !== Kh.ed, this.hasTarget) {
          const Bh = this.targeted;
          Bh.lG = bh;
          for (let bh = 0; bh < 3; bh++) Bh.position[bh] = Kh.r.targetBlock(hh, 0, bh), Bh.normal[bh] = Kh.r.targetNormal(hh, 0, bh), Bh.bS[bh] = Kh.r.targetAdjacent(hh, 0, bh)
        }
      }
      despawned(hh) {
        const bh = this.positions.get(hh);
        bh && !this.api.isLocal(hh) && (bh.fill(NaN), this.positions.delete(hh))
      }
    }
    var sO = Bh(44424),
      qO = Bh(44411),
      zO = Bh(42588),
      cO = Bh(39514);
    const DO = 1,
      jO = 2;
    class eO {
      constructor() {
        this.game = new cO.e, this.client = new cO.e, this.held = 0, this.movesFly = null
      }
      setGame(hh) {
        if (null === hh || "object" !== typeof hh) return !1;
        const {
          key: bh,
          value: Bh
        } = hh;
        return "string" === typeof bh && (this.game.setBooleanType(bh, Boolean(Bh)), !0)
      }
      setClient(hh, bh) {
        this.client.setBooleanType(hh, bh)
      }
      clearGame() {
        this.game = new cO.e, this.movesFly = null
      }
      setMovesFly(hh) {
        this.movesFly = hh
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? DO : 0) | (this.client._getTotalBooleanVal() ? jO : 0)
      }
      write(hh) {
        const bh = this.perms(),
          {
            movesFly: Bh
          } = this;
        if (bh === this.held && null === Bh) return !0;
        let xh = Kh.Rb.Keep;
        return null !== Bh && (xh = Bh ? Kh.Rb.On : Kh.Rb.Off), !(!hh || !(0, Kh.Ie)(hh, 0, xh, bh, Bh ? 1 : 0)) && (this.held = bh, this.movesFly = null, !0)
      }
    }
    var GO = Bh(44654);
    class yO {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = hh, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Rh.e,
          get y() {
            return bh()
          }
        }
      }
      get hasView() {
        const hh = this.api.apiView,
          bh = Kh.r.viewProj;
        return 0 !== bh(hh, 0, 3) || 0 !== bh(hh, 0, 7) || 0 !== bh(hh, 0, 11) || 0 !== bh(hh, 0, 15)
      }
      get cameraPosition() {
        const hh = this.api.apiView,
          {
            eye: bh
          } = this;
        for (let Bh = 0; Bh < 3; Bh++) bh[Bh] = Kh.r.eye(hh, 0, Bh);
        return bh
      }
      get cameraDirection() {
        const hh = this.api.apiView,
          bh = Kh.r.viewProj,
          Bh = bh(hh, 0, 3),
          xh = bh(hh, 0, 7),
          Vh = bh(hh, 0, 11),
          kh = Math.hypot(Bh, xh, Vh),
          {
            forward: Oh
          } = this;
        return kh > 0 && (Oh[0] = Bh / kh, Oh[1] = xh / kh, Oh[2] = Vh / kh), Oh
      }
      get cameraHeading() {
        return Kh.r.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Kh.r.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Kh.r.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Kh.r.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(hh) {
        return this.screenPos(hh, !0)
      }
      screenPos(hh, bh) {
        this.clip(hh, bh);
        const {
          clipX: Bh,
          clipY: xh,
          clipW: Vh
        } = this;
        if (Vh > 0) {
          const hh = Bh / Vh * 50,
            bh = -xh / Vh * 50;
          return Math.abs(hh) <= this.screenBandPct.x && Math.abs(bh) <= this.screenBandPct.y ? {
            x: 50 + hh,
            y: 50 + bh
          } : this.clampToBand(hh, bh)
        }
        const kh = this.cameraPosition,
          Oh = Math.hypot(hh[0] - kh[0], hh[1] - kh[1], hh[2] - kh[2]),
          vh = this.api.apiView,
          Zh = Kh.r.viewProj,
          Rh = Oh > 0 ? Bh / Oh : 0,
          nh = Oh > 0 ? -xh / Oh : 0,
          oh = Math.hypot(Zh(vh, 0, 1), Zh(vh, 0, 5), Zh(vh, 0, 9)),
          Wh = Rh / Math.hypot(Zh(vh, 0, 0), Zh(vh, 0, 4), Zh(vh, 0, 8)),
          Th = nh / oh,
          Hh = !(Math.abs(Wh) >= .001 || Math.abs(Th) >= .001);
        return this.clampToBand(Rh, Hh ? -(oh || 1) : nh)
      }
      projectDirectionToScreenPos(hh) {
        if (!this.hasView) return;
        const bh = this.cameraPosition,
          Bh = this.along;
        for (let xh = 0; xh < 3; xh++) Bh[xh] = bh[xh] + 10 * hh[xh];
        return this.screenPos(Bh, !1)
      }
      projectWorldPosToViewport(hh) {
        this.clip(hh, !0);
        const {
          clipX: bh,
          clipY: Bh,
          clipW: xh
        } = this;
        return xh > 0 ? {
          x: 50 + bh / xh * 50,
          y: 50 - Bh / xh * 50
        } : null
      }
      clip(hh, bh) {
        bh && (0, GO.b)();
        const Bh = this.api.apiView,
          xh = hh[0] - Kh.r.origin(Bh, 0, 0),
          Vh = hh[1] - Kh.r.origin(Bh, 0, 1),
          kh = hh[2] - Kh.r.origin(Bh, 0, 2),
          Oh = Kh.r.viewProj;
        this.clipX = Oh(Bh, 0, 0) * xh + Oh(Bh, 0, 4) * Vh + Oh(Bh, 0, 8) * kh + Oh(Bh, 0, 12), this.clipY = Oh(Bh, 0, 1) * xh + Oh(Bh, 0, 5) * Vh + Oh(Bh, 0, 9) * kh + Oh(Bh, 0, 13), this.clipW = Oh(Bh, 0, 3) * xh + Oh(Bh, 0, 7) * Vh + Oh(Bh, 0, 11) * kh + Oh(Bh, 0, 15)
      }
      clampToBand(hh, bh) {
        return (0, Rh.h)(hh, bh, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var PO = Bh(8408);
    const rO = new TextEncoder,
      UO = new Uint8Array(Kh.F * Kh.D);
    class AO {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(hh) {
        this.buttons = hh, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(hh) {
        if (this.held) return;
        const bh = new Uint8Array(Kh.F),
          Bh = new Uint8Array(Kh.F);
        let xh = 0,
          Vh = 0;
        for (const {
            id: kh,
            keycode: Oh
          }
          of this.buttons) {
          if (xh === Kh.F) break;
          const {
            read: hh,
            written: vh
          } = rO.encodeInto(kh, UO.subarray(Vh, Vh + Kh.D));
          if (hh < kh.length) continue;
          const Zh = PO.k[Oh];
          bh[xh] = "number" === typeof Zh ? Zh : 0, Bh[xh] = vh, xh++, Vh += vh
        }
        this.held = (0, Kh.re)(hh, 0, xh, bh, Bh, UO.subarray(0, Vh))
      }
    }

    function MO(hh, bh, Bh) {
      const xh = rO.encode(bh);
      return xh.length <= Kh.D && function(hh, bh, Bh, xh) {
        return (0, Ok.c)(), (0, Kh.Df)(hh, bh, Bh, xh)
      }(hh, 0, Bh ? 1 : 0, xh)
    }
    const EO = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      uO = new TextDecoder,
      hv = new TextEncoder,
      bv = new Uint8Array(0),
      Bv = [0, 0, 0],
      xv = {
        off: Kh.Md.Off,
        key: Kh.Md.Key,
        touch: Kh.Md.Touch
      };
    class Vv {
      constructor(hh) {
        var bh;
        this.options = hh, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new AO, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Jh.r.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new eO, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = hh => {
          if ((0, Xh.g)(hh)) throw hh;
          this.onError(hh)
        }, this.api = hh.api, this.tables = hh.tables, this.onError = null !== (bh = hh.onError) && void 0 !== bh ? bh : hh => {
          console.error("Error in client game callback", hh)
        };
        const Bh = hh.batchUpdates;
        this.netBatch = Bh ? function(hh, bh) {
          return {
            joins: hh => "message" === hh.type && hh.kv === RO.Mc.NewClientOptions,
            run: Bh => {
              const xh = {};
              try {
                hh((() => {
                  try {
                    Bh()
                  } catch (hh) {
                    xh.threw = !0, xh.error = hh
                  }
                }))
              } catch (Vh) {
                bh(Vh)
              }
              if (xh.threw) throw xh.error
            }
          }
        }(Bh, this.onError) : void 0, this.renderFrame = new yO(this.api, hh.screenBandY), this.live = new FO(this.api), this.chunks = new uB(this.api.memory, (() => this.api.apiView)), this.items = new Nk({
          api: this.api,
          tables: hh.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: hh.beforeOp
        });
        const xh = () => this.stopped() ? null : this.cmd,
          Vh = () => this.sessionLive;
        this.entityInfoWatch = new vO({
          cmd: xh,
          onError: this.onError
        }), this.entityInfo = new ZO({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Vh
        }), this.particles = new Mk({
          cmd: xh,
          isSessionLive: Vh,
          onError: this.onError
        }), this.clientApi = new Yk({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: hh.tables,
          cmd: xh,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Vh,
          beforeWrite: () => {
            var bh;
            if (this.stopped()) return !1;
            const Bh = this.generation;
            return !1 !== (null === (bh = hh.beforeWrite) || void 0 === bh ? void 0 : bh.call(hh)) && Bh === this.generation
          },
          playerDbId: () => {
            const hh = this.session;
            if (null === hh) throw new Error("No game session has started, so the local player has no DB id");
            return hh.playerDbId
          },
          playSound: hh.playSound,
          preloadSounds: hh.preloadSounds,
          hasPackModel: hh.hasPackModel,
          connectionSuspended: hh.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new FB({
          api: this.api,
          reportError: bh => {
            var Bh;
            this.report(bh), null === (Bh = hh.reportCameraFault) || void 0 === Bh || Bh.call(hh, bh)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: hh.cameraScreen,
          showFacing: hh.showCameraFacing,
          watched: {
            predict: (hh, bh) => {
              this.predictFollowTarget(hh, bh)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= IO(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(hh) {
        const bh = this.sessionLive ? this.sendCmd() : null;
        return null !== bh && (Bh = bh, xh = 0, Vh = hh[0], kh = hh[1], Oh = hh[2], (0, Ok.c)(), (0, Kh.ze)(Bh, xh, Vh, kh, Oh));
        var Bh, xh, Vh, kh, Oh
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(hh) {
        const bh = this.liveCmd();
        return null === bh ? (this.pendingZoom = hh, !1) : (this.pendingZoom = null, (0, Kh.Eg)(bh, 0, hh, 1))
      }
      dN(hh) {
        const bh = this.stopped() ? null : this.cmd;
        return null !== bh && (0, Kh.zg)(bh, 0, hh ? 1 : 0)
      }
      respawn() {
        const hh = this.sessionLive ? this.sendCmd() : null;
        return null !== hh && (bh = hh, Bh = 0, (0, Ok.c)(), (0, Kh.Vf)(bh, Bh));
        var bh, Bh
      }
      bindCustomButtonKeys(hh) {
        this.customButtons.set(hh)
      }
      pressCustomButton(hh, bh) {
        const Bh = this.sessionLive ? this.sendCmd() : null;
        return null !== Bh && MO(Bh, hh, bh)
      }
      predictSpectatorSwitch(hh, bh) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(hh, bh)
      }
      padMove(hh, bh, Bh, xh, Vh, kh) {
        const Oh = this.liveCmd();
        return null !== Oh && (0, Kh.cf)(Oh, 0, hh, bh, Bh, xh, Vh, kh)
      }
      thirdPersonFor(hh) {
        const bh = this.liveCmd();
        return null !== bh && (0, Kh.Hg)(bh, 0, null !== hh && void 0 !== hh ? hh : 1 / 0)
      }
      predictFollowTarget(hh, bh) {
        const Bh = this.liveCmd();
        return null !== Bh && (0, Kh.zf)(Bh, 0, hh, bh, 0)
      }
      clearFollowPrediction() {
        const hh = this.liveCmd();
        return null !== hh && (0, Kh.zf)(hh, 0, 0, 0, 1)
      }
      send(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const xh = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== xh && vk(xh, Bh ? fh.Ad : 0, hh, (0, QB.i)(bh))
      }
      socketAttached(hh) {
        this.openSocket = hh, this.socketLeftSinceAttach = !1
      }
      socketDetached(hh) {
        this.openSocket === hh && (this.openSocket = 0)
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
      attach(hh) {
        const bh = () => hh.isStopped;
        this.stopped = bh, this.cmd = hh.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Bh = this.api.apiView;
        this.overflowGen = Kh.r.eventOverflowGen(Bh, 0), this.resyncOwed = 0 !== Kh.r.eventOverflowMask(Bh, 0), hh.setGameHost(this), hh.setEventWalker((hh => {
          this.api.walk(hh, this, bh)
        }))
      }
      watchPromptPick(hh) {
        this.promptWatch = hh, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : kv(Kh.r.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Kh.sc.None : Kh.r.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Kh.r.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === hh || hh >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, hh, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(hh) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(hh)
      }
      netEvent(hh) {
        "connection" === hh.type ? hh.phase === fh.T.Activated && hh.conn !== this.activeConn && hh.conn > this.closedThrough ? (this.endSession(), this.activeConn = hh.conn, this.endGameGrants(), this.dropGameCamera()) : hh.phase !== fh.T.Left && hh.phase !== fh.T.Closed || hh.conn !== this.activeConn ? hh.phase === fh.T.Resumed && 0 !== this.activeConn && hh.conn > this.closedThrough && (this.activeConn = hh.conn) : this.closeGame() : hh.conn === this.activeConn && 0 !== hh.conn && (hh.kv === qO.s ? this.gunHit(hh.payload) : hh.kv === RO.Mc.EditItemCraftingRecipes || hh.kv === qO.T ? this.items.touch() : (this.serverOptions(hh), this.gameMessage(hh)));
        const bh = this.options.onNetEvent;
        bh && this.guard((() => {
          bh(hh)
        }))
      }
      serverOptions(hh) {
        const bh = this.options.serverOptions,
          Bh = bh ? this.decoded(nO, hh) : null;
        if (bh && Bh) {
          this.guard((() => {
            bh.applyNewClientOptions(Bh)
          }));
          const hh = Bh.holdThirdPerson;
          void 0 !== hh && (this.thirdPersonWanted = hh, this.writeOwedThirdPerson())
        }
      }
      gameMessage(hh) {
        let bh = null;
        try {
          bh = function(hh) {
            if ("message" !== hh.type || hh.kv !== RO.Mc.GameCodeMessage || hh.payloadKind !== fh.Bc.Msgpack) return null;
            const bh = (0, QB.e)(hh.payload);
            if (null === bh || "object" !== typeof bh || "string" !== typeof bh.messageType) throw new Error("GameCodeMessage without a messageType");
            return bh
          }(hh)
        } catch (Bh) {
          this.sessionLive && this.onError(Bh)
        }
        if (bh) {
          const {
            messageType: hh,
            data: Bh
          } = bh;
          if ((0, gh.e)(hh)) return void this.guard((() => {
            (0, gh.c)(hh, Bh)
          }));
          "freeCamPerms" === hh && this.freeCam.setGame(Bh) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (bh => {
            bh.onReceivedMessageFromServer(hh, Bh)
          }))
        }
      }
      decoded(hh, bh) {
        try {
          return hh(bh)
        } catch (Bh) {
          return this.onError(Bh), null
        }
      }
      setClientFreeCameraGrant(hh, bh) {
        this.freeCam.setClient(hh, bh), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(hh) {
        this.freeCam.setMovesFly(hh), this.writeFreeCam()
      }
      setBlockHighlight(hh) {
        this.highlight = hh, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const hh = this.thirdPersonWanted;
        hh !== this.thirdPersonHeld && this.thirdPersonFor(hh ? void 0 : 0) && (this.thirdPersonHeld = hh)
      }
      writeOwedHighlight() {
        const hh = this.liveCmd();
        if (null === hh || !this.highlightOwed) return;
        const bh = this.highlight;
        this.highlightOwed = null === bh ? !(0, Kh.Qe)(hh, 0, Bv, Bv, 0) : !(0, Kh.Qe)(hh, 0, bh.pos, bh.normal, 1)
      }
      localPlayerBound(hh) {
        var bh, Bh;
        if (0 === this.activeConn || this.sessionLive && hh === this.boundId) return;
        const xh = this.sessionLive;
        let Vh, kh, vh, Zh;
        this.endSession(), xh && this.restartGameCamera();
        try {
          var Rh;
          this.session = null;
          const hh = this.options.sessionInfo(this.activeConn);
          if (this.session = hh, !hh) return;
          Vh = hh.gameNameWithVariation, kh = null !== (Rh = (0, Oh.ob)(Vh)) && void 0 !== Rh ? Rh : void 0, vh = (0, Sh.k)(hh.lobbyName), Zh = (0, Sh.t)(hh.lobbyName)
        } catch (mh) {
          return void this.onError(mh)
        }
        const nh = {
          localPlayerId: String(hh)
        };
        let oh = {},
          Wh = [];
        try {
          var Th, Hh;
          oh = null !== (Th = null === (Hh = this.options.gameFactory((0, Oh.wb)(Vh))) || void 0 === Hh ? void 0 : Hh(Zh, vh, kh, nh)) && void 0 !== Th ? Th : {}
        } catch (mh) {
          this.report(mh)
        }
        try {
          var th, fh;
          Wh = function(hh, bh) {
            return Object.values({
              ...hh,
              ...bh
            }).filter((hh => null !== hh))
          }(null === (th = (fh = this.options).defaultPlugins) || void 0 === th ? void 0 : th.call(fh, Zh, vh, kh, nh), oh.plugins)
        } catch (mh) {
          this.report(mh)
        }
        const Xh = [oh, ...Wh];
        this.owners = Xh, this.tickers = Xh.filter((hh => void 0 !== hh.pW)), this.renderers = Xh.filter((hh => void 0 !== hh.onAfterRender)), this.receivers = Xh.filter((hh => void 0 !== hh.onReceivedMessageFromServer)), this.writeAltVeto(Xh), this.writeHooks(Xh), this.writePublicLobby(Zh), this.writeLocalDbId(null !== (bh = null === (Bh = this.session) || void 0 === Bh ? void 0 : Bh.playerDbId) && void 0 !== bh ? bh : null), this.boundId = hh, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Xh, (hh => {
          var bh;
          null === (bh = hh.onCreate) || void 0 === bh || bh.call(hh, this.clientApi)
        }));
        const Kh = this.generation;
        setTimeout((() => {
          if (Kh !== this.generation) return;
          (0, ah.d)((hh => this.tables.getClientOption(hh))) && dO(this.tables)
        }), 0)
      }
      chunkSlot(hh, bh, Bh, xh, Vh, kh) {
        const Oh = this.chunks.apply(hh, bh, Bh, xh, Vh, kh);
        "arrived" === Oh ? (0, Nh.d)() : "reset" === Oh && (0, Nh.b)()
      }
      entityAdded(hh) {
        var bh;
        this.entityInfo.stale(hh), null === (bh = this.options.replayEntities) || void 0 === bh || bh.entityAdded(hh)
      }
      entityInfoChanged(hh) {
        var bh;
        this.entityInfo.stale(hh), null === (bh = this.options.replayEntities) || void 0 === bh || bh.entityInfoChanged(hh)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const hh = performance.now();
          this.round(this.tickers, Ov), (0, wO.d)(performance.now() - hh)
        }
      }
      afterWalk(hh) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const bh = this.options.replayEntities;
        bh && this.guard((() => {
          this.entityInfoWatch.want(OO, bh.wantsWatch), bh.flush(this.entityInfoWatch.on)
        }));
        const Bh = this.api.apiView,
          xh = Kh.r.frameMs(Bh, 0);
        zO.k.frame(xh, Kh.r.heading(Bh, 0), Kh.r.pitch(Bh, 0), zO.f[hh]);
        const Vh = (0, wO.i)(hh, xh);
        if (null !== Vh) {
          const hh = this.renderFrame;
          this.guard((() => {
            (0, TO.b)().turnDamageIndicators(hh.cameraHeading), (0, TO.b)().turnSoundCues(hh.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Vh)
          })), this.round(this.renderers, (bh => {
            bh.onAfterRender(Vh, hh)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Vh)
        } catch (Oh) {
          this.report(Oh)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const kh = this.ticks;
        this.ticks = 0, (0, wO.h)(kh, hh, Vh, this.report)
      }
      entityRemoved(hh) {
        this.live.despawned(hh), this.entityInfo.removed(hh)
      }
      ackEventOverflow() {
        const hh = this.api.apiView,
          bh = Kh.r.eventOverflowGen(hh, 0),
          Bh = bh - this.overflowGen >>> 0;
        if (0 === Bh && !this.resyncOwed) return;
        this.overflowGen = bh;
        const xh = Kh.r.eventOverflowMask(hh, 0),
          Vh = this.cmd;
        0 === xh || null === Vh || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Kh.Fe)(Vh, 0, xh);
        const kh = this.options.onEventOverflow;
        0 !== Bh && kh && this.guard((() => {
          kh(xh, Bh)
        }))
      }
      gameCall(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        if (hh === Kh.dc.Director) try {
          return this.scriptedCamera.call(bh, Bh, xh, Vh, kh, Oh)
        } catch (Rh) {
          return this.report(Rh), Kh.cb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return hh === Kh.dc.AltVeto ? Kh.k.Allow : 0;
        try {
          return this.callGames(hh, bh, Bh, xh, Vh, kh, Oh, vh)
        } catch (Rh) {
          throw (0, Xh.g)(Rh) && (this.fault = Rh), Rh
        }
      }
      takeFault() {
        const hh = this.fault;
        return this.fault = void 0, hh
      }
      callGames(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Zh
        } = this.options, Rh = String(this.boundId);
        switch (hh) {
          case Kh.dc.AltVeto:
          case Kh.dc.AltAction: {
            const vh = 0 !== Oh,
              [nh, oh, Wh] = vh ? [bh, Bh, xh] : [void 0, void 0, void 0],
              Th = vh ? Zh.nameOfId(Vh) : "Air",
              Hh = kv(kh);
            if (hh === Kh.dc.AltAction) return this.first((hh => {
              var bh;
              return null === (bh = hh.onPlayerAltAction) || void 0 === bh ? void 0 : bh.call(hh, Rh, nh, oh, Wh, Th, Hh)
            })), 0;
            const th = this.first((hh => {
              var bh;
              return null === (bh = hh.onPlayerAttemptAltAction) || void 0 === bh ? void 0 : bh.call(hh, Rh, nh, oh, Wh, Th, Hh)
            }));
            return "preventAction" === th ? Kh.k.Prevent : "preventPlacement" === th ? Kh.k.PreventPlacement : Kh.k.Allow
          }
          case Kh.dc.Click: {
            const hh = vh,
              nh = 0 !== (hh & Kh.L.Alt),
              oh = 0 !== (hh & Kh.L.HasPos),
              Wh = oh ? Zh.nameOfId(Vh) : "Air",
              [Th, Hh, th] = oh ? [bh, Bh, xh] : [null, null, null],
              fh = kv(kh),
              Xh = 0 !== (hh & Kh.L.Up),
              mh = kv(Oh);
            if (0 === (hh & Kh.L.AttackOnly) && this.first((hh => {
                var bh, Bh;
                return Xh ? null === (bh = hh.onPlayerClickUp) || void 0 === bh ? void 0 : bh.call(hh, Rh, nh, Th, Hh, th, Wh, fh) : null === (Bh = hh.onPlayerClick) || void 0 === Bh ? void 0 : Bh.call(hh, Rh, nh, Th, Hh, th, Wh, fh)
              })), !Xh && !nh && null !== mh) {
              const hh = this.clientApi.getPositionView(mh),
                bh = hh ? [hh[0], hh[1], hh[2]] : [0, 0, 0];
              this.first((hh => {
                var Bh;
                return null === (Bh = hh.onPlayerAttackEntity) || void 0 === Bh ? void 0 : Bh.call(hh, Rh, mh, bh)
              }))
            }
            return 0
          }
          case Kh.dc.ChangeBlock: {
            const hh = Zh.nameOfId(Vh),
              Oh = Zh.nameOfId(kh);
            return this.first((Vh => {
              var kh;
              return null === (kh = Vh.onPlayerChangeBlock) || void 0 === kh ? void 0 : kh.call(Vh, Rh, bh, Bh, xh, hh, Oh)
            })), 0
          }
          case Kh.dc.DropItem: {
            const hh = Zh.nameOfId(bh);
            return this.first((bh => {
              var Vh;
              return null === (Vh = bh.onPlayerDropItem) || void 0 === Vh ? void 0 : Vh.call(bh, Rh, hh, Bh, xh)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${hh}`)), 0
        }
      }
      changeBlockFail(hh, bh, Bh, xh, Vh, kh, Oh) {
        const vh = Vh === Kh.Zc ? null : uO.decode(this.api.eventBytes(kh, Math.min(Vh, Oh)));
        this.failures.push({
          eh: [hh, bh, Bh],
          Gh: xh,
          yh: vh
        })
      }
      changeBlockFailEnd() {
        const hh = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (bh => {
          var Bh;
          null === (Bh = bh.onChangeBlockFail) || void 0 === Bh || Bh.call(bh, hh)
        })), this.OW("blockChangeRefused", null), this.OW("EditBoard", {
          pos: null
        }), this.OW("EditCodeBlock", {
          pos: null,
          canChangePos: null
        }), this.guard((() => {
          ! function(hh, bh) {
            const {
              blockScreen: Bh
            } = bh;
            if (null === Bh) return;
            const [xh, kh, Oh] = Bh.pos;
            if (!hh.some((hh => {
                let {
                  eh: bh
                } = hh;
                return bh[0] === xh && bh[1] === kh && bh[2] === Oh
              }))) return;
            bh.blockScreen = null;
            const vh = Vh.f.topDialog();
            (null === vh || void 0 === vh ? void 0 : vh.menu) === Bh.menu && vh.opt === Bh.opt && Vh.f.closeDialog()
          }(hh, this.items)
        }))
      }
      inventoryEvent(hh, bh, Bh, xh, Vh, kh) {
        hh === Kh.uc.ChestOpened ? this.items.chestOpened(Bh, xh, Vh) : hh !== Kh.uc.Synced && hh !== Kh.uc.ChestClosed && hh !== Kh.uc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(hh, bh, Bh, xh) {
            switch (hh) {
              case Kh.uc.Synced:
                Zh.i.OW("syncedInvenFromServer");
                break;
              case Kh.uc.ChestOpened:
              case Kh.uc.ChestClosed:
                Zh.i.OW("chestToggleFromServer", hh === Kh.uc.ChestOpened, !0);
                break;
              case Kh.uc.ChestRefreshed:
                Zh.i.OW("chestRefreshedFromServer");
                break;
              case Kh.uc.EnchantingTable:
                Zh.i.OW("enchantingTable", {
                  iZ: xh,
                  position: Bh
                });
                break;
              case Kh.uc.HotbarRequest:
                Zh.i.OW("setSelectedInventorySlotI", bh, !0);
                break;
              case Kh.uc.Scrolled:
                Zh.i.OW("ScrollInventorySlot", bh);
                break;
              case Kh.uc.NumberKey:
                Zh.i.OW("numkeyPressed", bh + 1);
                break;
              case Kh.uc.DropRequested:
                Zh.i.OW("DropInvenItem", 0 !== bh);
                break;
              default:
                throw new Xh.c(`InventoryEvent of no kind: what ${hh}`)
            }
          }(hh, bh, [Bh, xh, Vh], kh)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(hh, bh, Bh, xh) {
        this.OW("shotPlayer", {
          playerId: String(hh),
          damage: bh,
          wasCrit: 0 !== xh,
          distance: Bh
        })
      }
      localHurt(hh, bh, Bh) {
        if (0 === (Bh & fh.$b.Watched)) this.OW("closeShopOnDamaged", null);
        else if (!(0, sh.k)()) return;
        this.guard((() => {
          Zh.i.OW("damagedByOtherPlayer", {
            OO: null,
            direction: Number.isNaN(bh) ? null : bh,
            YO: hh
          })
        }))
      }
      attackHit(hh, bh, Bh, xh, Vh) {
        this.guard((() => {
          Zh.i.OW("yourAttackHit", {
            ck: xh,
            screenPos: this.renderFrame.projectDirectionToScreenPos([hh, bh, Bh]),
            hitSelf: Vh
          })
        }))
      }
      physicsType(hh) {
        this.localPhysicsType = hh, this.OW("PlayerPhysicsTypeUpdate", hh)
      }
      vehicleEffect(hh, bh, Bh, xh, Vh) {
        this.guard((() => {
          hh === fh.Nd.UPDATE ? (0, qh.l)(bh, {
            icon: Bh,
            level: xh,
            displayName: null,
            durationMs: Vh
          }) : Fh.d.remove(bh)
        }))
      }
      zoomChanged(hh) {
        this.zoom = hh, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.OW("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.OW("showBottomMessage", EO)
      }
      showZoom() {
        const hh = this.scriptedCamera.holdsView();
        !this.zoomUnshown || hh && this.zoomHeld || (this.zoomUnshown = !1, this.OW("cameraZoomSet", this.zoom)), this.zoomHeld = hh
      }
      gunHit(hh) {
        this.guard((() => {
          const {
            OO: bh,
            vO: Bh
          } = (0, sO.e)(qO.s, hh);
          Zh.i.OW("damagedByOtherPlayer", {
            OO: bh,
            direction: Bh
          })
        }))
      }
      uiEvent(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
        this.guard((() => {
          HO(hh, bh, [Bh, xh, Vh], kh, this.items, this.options.tables, (() => uO.decode(this.api.eventBytes(Oh, vh))))
        }))
      }
      writeAltVeto(hh) {
        const bh = this.cmd;
        if (!bh) return;
        let Bh;
        try {
          Bh = function(hh, bh) {
            const Bh = new Set;
            let xh = !1;
            for (const Vh of hh)
              if (Vh.onPlayerAttemptAltAction) {
                if (xh = !0, !Vh.altVetoBlocks) return {
                  mode: Kh.je.All,
                  roots: []
                };
                for (const hh of Vh.altVetoBlocks) Bh.add(bh.getMetaInfo(hh).rootId)
              } return xh ? Bh.size > Kh.Lc ? {
              mode: Kh.je.All,
              roots: []
            } : {
              mode: Kh.je.Filter,
              roots: [...Bh]
            } : {
              mode: Kh.je.Off,
              roots: []
            }
          }(hh, this.options.tables)
        } catch (Vh) {
          this.onError(Vh), Bh = {
            mode: Kh.je.All,
            roots: []
          }
        }
        if (Bh.mode === Kh.je.Off && !this.vetoSet) return;
        const xh = new Uint8Array(new Uint32Array(Bh.roots).buffer);
        (0, Kh.eg)(bh, 0, Bh.mode, Bh.roots.length, xh) ? this.vetoSet = Bh.mode !== Kh.je.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(hh) {
        const bh = this.cmd;
        if (!bh) return;
        const Bh = function(hh) {
          let bh = 0;
          for (const Bh of hh) Bh.onPlayerAltAction && (bh |= 1 << Kh.dc.AltAction), (Bh.onPlayerClick || Bh.onPlayerClickUp || Bh.onPlayerAttackEntity) && (bh |= 1 << Kh.dc.Click), Bh.onPlayerChangeBlock && (bh |= 1 << Kh.dc.ChangeBlock), Bh.onPlayerDropItem && (bh |= 1 << Kh.dc.DropItem);
          return bh
        }(hh);
        (0 !== Bh || this.hooksSet) && ((0, Kh.pg)(bh, 0, Bh) ? this.hooksSet = 0 !== Bh : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const hh = this.cmd;
        hh && !this.stopped() && this.customButtons.write(hh)
      }
      writePromptWatch() {
        const hh = this.cmd,
          bh = this.promptWatch;
        bh !== this.promptWatchSent && hh && !this.stopped() && (0, Kh.Mg)(hh, 0, xv[bh]) && (this.promptWatchSent = bh)
      }
      writePublicLobby(hh) {
        const bh = this.cmd;
        bh && hh !== this.writtenPublicLobby && ((0, Kh.Cg)(bh, 0, hh ? 1 : 0) ? this.writtenPublicLobby = hh : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(hh) {
        const bh = this.cmd;
        bh && ((0, Kh.ug)(bh, 0, null === hh ? 0 : 1, null === hh ? bv : hv.encode(hh)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(hh) {
        const bh = this.generation;
        for (const xh of this.owners) {
          if (bh !== this.generation) break;
          try {
            const bh = hh(xh);
            if (void 0 !== bh) return bh
          } catch (Bh) {
            this.report(Bh)
          }
        }
      }
      OW(hh, bh) {
        this.guard((() => {
          Zh.i.OW(hh, bh)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (hh) {
          this.report(hh)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (hh) {
          this.report(hh)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Jh.r.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const hh = this.owners;
        let bh;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (xh) {
          bh = xh
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (xh) {
          bh ??= xh
        }
        this.round(hh, vv, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (xh) {
          bh ??= xh
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (xh) {
          bh ??= xh
        }
        const Bh = this.options.onSessionEnd;
        if (Bh) try {
          Bh()
        } catch (xh) {
          this.onError(xh)
        }
        void 0 !== bh && this.report(bh)
      }
      round(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const xh = this.generation;
        for (const kh of hh) {
          if (xh !== this.generation) break;
          try {
            bh(kh)
          } catch (Vh) {
            Bh ? this.onError(Vh) : this.report(Vh)
          }
        }
      }
      guard(hh) {
        try {
          hh()
        } catch (bh) {
          this.report(bh)
        }
      }
    }

    function kv(hh) {
      return hh === Kh.ad ? null : String(hh)
    }

    function Ov(hh) {
      hh.pW(fh.Hd)
    }

    function vv(hh) {
      var bh;
      null === (bh = hh.onClose) || void 0 === bh || bh.call(hh)
    }

    function Zv(hh, bh) {
      hh.watch((() => {
        const Bh = function(hh) {
          const bh = [],
            Bh = Math.min(lO, hh.length);
          for (let Vh = 0; Vh < Bh; Vh++) {
            var xh;
            const Bh = null === (xh = hh.slot(Vh)) || void 0 === xh ? void 0 : xh.typeObj,
              kh = Bh ? (0, mO.gunTypeOf)(Bh.id) : void 0;
            void 0 !== kh && bh.push(tV[kh])
          }
          return bh
        }(hh);
        Bh.length > 0 && (bh.preload(Bh.flatMap((hh => zV(hh)))), bh.preload(zV(fV)))
      }))
    }
    const Rv = "lavaEnter",
      nv = "lavaExit",
      ov = "lavaPop",
      Wv = [Rv, nv, ov];
    const Tv = [...Wv, ...IV];
    var Hv = Bh(14162),
      tv = Bh(39497),
      fv = Bh(14148),
      Xv = Bh(14142);

    function Kv(hh) {
      const bh = (0, tv.countDecodesAs)(new xV.Howl({
          src: [...(0, fv.r)(hh).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Bh = bh.load.bind(bh);
      return bh.load = () => (bh._preload = !0, (0, Xv.e)(hh), Bh()), bh
    }

    function mv(hh, bh, Bh) {
      const xh = hh.listener;
      if (xh.positionX) wv(xh.positionX, bh, Bh, 0), wv(xh.positionY, bh, Bh, 1), wv(xh.positionZ, bh, Bh, 2), wv(xh.forwardX, bh, Bh, 3), wv(xh.forwardY, bh, Bh, 4), wv(xh.forwardZ, bh, Bh, 5), wv(xh.upX, bh, Bh, 6), wv(xh.upY, bh, Bh, 7), wv(xh.upZ, bh, Bh, 8);
      else {
        let hh = !1;
        for (let xh = 0; xh < 9; xh++) hh ||= bh[xh] !== Bh[xh];
        hh && (xh.setPosition(bh[0], bh[1], bh[2]), xh.setOrientation(bh[3], bh[4], bh[5], bh[6], bh[7], bh[8]), Bh.set(bh))
      }
    }

    function wv(hh, bh, Bh, xh) {
      bh[xh] !== Bh[xh] && (hh.value = bh[xh], Bh[xh] = bh[xh])
    }
    class lv {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(hh) {
        this.pose.set(hh);
        const bh = xV.Howler.ctx;
        return !!bh && (bh !== this.watchedCtx && (this.watchedCtx = bh, this.written.fill(Number.NaN), bh.addEventListener("statechange", (() => {
          "running" === bh.state && mv(bh, this.pose, this.written)
        }))), "running" === bh.state && mv(bh, hh, this.written), !0)
      }
      muffle(hh) {
        (0, nV.h)(hh)
      }
      muffleSound(hh, bh, Bh) {
        ! function(hh, bh, Bh) {
          var xh;
          const Vh = hh,
            kh = Vh._webAudio ? null === (xh = Vh._soundById(bh)) || void 0 === xh ? void 0 : xh._node : void 0,
            {
              ctx: Oh,
              masterGain: vh
            } = xV.howlerOutput;
          if (!kh || !Oh || !vh) return;
          const Zh = vV.get(kh);
          if ((null === Zh || void 0 === Zh ? void 0 : Zh.id) === bh && Zh.muffle === Bh) return;
          if (Zh && ZV(kh, Zh), null === Bh) return;
          const Rh = RV(Oh, vh, Bh);
          kh.disconnect(vh), kh.connect(Rh);
          const nh = () => {
            const hh = vV.get(kh);
            (null === hh || void 0 === hh ? void 0 : hh.id) === bh && ZV(kh, hh)
          };
          vV.set(kh, {
            howl: Vh,
            id: bh,
            muffle: Bh,
            restore: nh,
            input: Rh,
            masterGain: vh
          }), Vh.once("stop", nh, bh), Vh.loop(bh) || Vh.once("end", nh, bh)
        }(hh, bh, Bh)
      }
    }
    var Cv = Bh(4642);
    class iv {
      constructor(hh) {
        this.screen = hh, this.hidesHud = !1
      }
      show(hh, bh) {
        this.screen.setFade(hh.colour, hh.alpha), this.screen.setLetterbox(!0 === bh.letterbox, hh.alpha < 1), this.setHudHidden(!0 === bh.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(hh) {
        this.hidesHud !== hh && (this.hidesHud = hh, Gx.d.set({
          isUiHiddenByCamera: hh
        }))
      }
    }
    let Yv = null,
      Qv = null;

    function Lv() {
      return null === Yv && (Yv = document.createElement("div"), Yv.className = "WasmCameraLayer", Yv.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Yv)), Yv
    }

    function pv() {
      return Qv ??= new iv(new Cv.h(Lv)), Qv
    }

    function dv() {
      var hh;
      null === (hh = Qv) || void 0 === hh || hh.clear(), Iv(null)
    }

    function Iv(hh) {
      Gx.d.get("scriptedCameraFacing") !== hh && Gx.d.set({
        scriptedCameraFacing: hh
      })
    }
    var Jv = Bh(10422),
      Sv = Bh(10324),
      av = Bh(44450),
      Nv = Bh(44839),
      gv = Bh(6797);
    const Fv = Object.entries(Kh.ac).reduce(((hh, bh) => {
      let [Bh, xh] = bh;
      return hh[xh] = Bh, hh
    }), []);

    function sv(hh, bh) {
      var Bh;
      return 0 !== ((null !== (Bh = hh.itemFlags[bh]) && void 0 !== Bh ? Bh : 0) & Kh.yc.Stackable)
    }
    const qv = /^(0|[1-9][0-9]*)$/,
      zv = {
        displayName: (hh, bh) => (0, mO.displayNameOf)(bh),
        description: (hh, bh) => (0, mO.descriptionOf)(bh),
        type: (hh, bh) => (0, mO.itemTypeOf)(bh),
        clipSize: (hh, bh) => (0, mO.clipSizeOf)(bh),
        armourReduction: (hh, bh) => (0, mO.armourReductionOf)(bh),
        dashImpulse: (hh, bh) => (0, mO.dashImpulseOf)(bh),
        scopeType: (hh, bh) => (0, mO.scopeTypeOf)(bh),
        stackable: sv,
        harvestType: (hh, bh) => Fv[hh.blockHarvestTypes[bh]],
        harvestLevel: (hh, bh) => {
          const Bh = hh.blockHarvestLevels[bh];
          return Bh === Kh.Dc ? void 0 : Bh
        },
        harvests: (hh, bh) => {
          var Bh;
          const xh = null !== (Bh = hh.itemHarvests[bh]) && void 0 !== Bh ? Bh : 0;
          return 0 !== xh ? Fv[xh] : void 0 === (0, mO.harvestsNullLevelOf)(bh) ? void 0 : null
        },
        level: (hh, bh) => {
          var Bh, xh;
          const Vh = null !== (Bh = hh.itemLevels[bh]) && void 0 !== Bh ? Bh : Kh.Dc;
          return Vh !== Kh.Dc ? Vh : null !== (xh = (0, mO.harvestsNullLevelOf)(bh)) && void 0 !== xh ? xh : void 0
        }
      };

    function cv(hh, bh, Bh) {
      return jv(new Uint8Array(Math.floor(hh.length / bh)), hh, bh, Bh)
    }

    function Dv(hh, bh, Bh) {
      return jv(new Uint16Array(Math.floor(hh.length / bh)), hh, bh, Bh)
    }

    function jv(hh, bh, Bh, xh) {
      const Vh = new DataView(bh.buffer, bh.byteOffset, bh.byteLength);
      for (let kh = 0; kh < hh.length; kh++) hh[kh] = xh(Vh, kh * Bh);
      return hh
    }
    class ev {
      constructor(hh, bh) {
        this.options = bh, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = hh => {
          const bh = this.idOf(hh);
          if (void 0 === bh) throw new Error(`No item is named ${hh}, an item's root`);
          return bh
        };
        const Bh = bh => {
            const Bh = bh();
            return new Uint8Array(hh.memory().buffer, hh.scratch(), Bh).slice()
          },
          xh = (new TextDecoder).decode(Bh((() => hh.queries.itemNames()))).split("\n"),
          Vh = Bh((() => hh.queries.blockProps())),
          kh = Bh((() => hh.queries.itemProps()));
        this.props = {
          blockFlags: cv(Vh, Kh.v.BYTES, Kh.v.flags),
          blockHarvestTypes: cv(Vh, Kh.v.BYTES, Kh.v.harvestType),
          blockHarvestLevels: cv(Vh, Kh.v.BYTES, Kh.v.harvestLevel),
          blockAttachedTops: Dv(Vh, Kh.v.BYTES, Kh.v.attachedTop),
          itemFlags: cv(kh, Kh.Cc.BYTES, Kh.Cc.flags),
          itemHarvests: cv(kh, Kh.Cc.BYTES, Kh.Cc.harvests),
          itemLevels: cv(kh, Kh.Cc.BYTES, Kh.Cc.level)
        }, (0, gv.f)(Object.freeze(xh)), (0, Nv.d)()
      }
      idOf(hh) {
        if ("number" === typeof hh) return void 0 === (0, gv.d)(hh) ? void 0 : hh;
        const bh = (0, gv.b)(hh);
        return void 0 === bh && qv.test(hh) ? void 0 === (0, gv.d)(+hh) ? void 0 : +hh : bh
      }
      getMetaInfo(hh) {
        if (!hh || hh === Jv.d) return Jv.g;
        const bh = this.idOf(hh);
        if (void 0 === bh) throw new Error(`Item ${hh} not found in registry`);
        return this.metaOf(bh)
      }
      blockRootId(hh) {
        return 0 !== hh && void 0 !== (0, gv.d)(hh) ? this.metaOf(hh).rootId : hh
      }
      metaOf(hh) {
        return this.metas[hh] ??= (0, Sv.g)((0, gv.d)(hh), hh, this.rootIdOf, (0, mO.rootMetaDescOf)(hh))
      }
      getItemId(hh) {
        if (!hh || hh === Jv.d) return 0;
        const bh = this.idOf(hh);
        if (void 0 === bh) throw new Error(`Invalid block name. You sent ${hh}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return bh
      }
      getItemName(hh) {
        if (!hh || hh === Jv.d) return Jv.d;
        const bh = this.idOf(hh);
        if (void 0 === bh) throw new Error(`Item ${hh} not found in registry`);
        return (0, gv.d)(bh)
      }
      blockNameToBlockId(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (hh === Jv.d) return 0;
        let Bh = this.idOf(hh);
        if (void 0 === Bh || !this.isBlockId(Bh)) {
          const bh = hh.indexOf("|"),
            xh = bh > 0 ? (0, gv.b)(hh.slice(0, bh)) : void 0;
          Bh = void 0 !== xh && this.isBlockId(xh) && (0, mO.rootMetaDescOf)(xh) === hh ? xh : void 0
        }
        if (void 0 !== Bh) return Bh;
        if (!bh) throw new Error(`Invalid block name. You sent ${hh}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(hh) {
        return hh > 0 && hh < this.props.blockFlags.length
      }
      nameOfId(hh) {
        return 0 !== hh && (0, gv.d)(hh) || Jv.d
      }
      itemType(hh) {
        const bh = hh ? this.idOf(hh) : void 0;
        if (!bh) return null;
        let Bh = this.types.get(bh);
        return void 0 === Bh && (Bh = Object.freeze({
          id: bh,
          name: (0, gv.d)(bh),
          meta: this.getMetaInfo(bh),
          stackable: sv(this.props, bh),
          type: (0, mO.itemTypeNameOf)(bh),
          clipSize: (0, mO.clipSizeOf)(bh),
          scopeType: (0, mO.scopeTypeOf)(bh),
          showsAimingUi: (0, mO.showsAimingUi)(bh)
        }), this.types.set(bh, Bh)), Bh
      }
      getItemStat(hh, bh) {
        if (av.b.has(bh)) {
          const Bh = "minChargeStateToUse" === bh ? this.getMetaInfo(hh).rootName : this.getItemName(hh),
            xh = this.options.get((0, av.e)(Bh, bh));
          if (null !== xh && void 0 !== xh) return xh
        }
        return this.defaultStat(hh, bh, this.statOf(bh))
      }
      getDisplayName(hh) {
        return this.getItemStat(hh, "displayName")
      }
      getDefaultItemStat(hh, bh) {
        return this.defaultStat(hh, bh, this.statOf(bh))
      }
      statOf(hh) {
        const bh = zv[hh];
        return void 0 === bh && function(hh, bh) {
          throw new Error(`ClientApi.${hh} is not available yet in the wasm client (${bh})`)
        }(`getItemStat("${hh}")`, `a table of the stat: the wasm client answers ${Object.keys(zv).join(", ")}`), bh
      }
      defaultStat(hh, bh, Bh) {
        const xh = this.idOf(hh),
          Vh = void 0 === xh ? void 0 : Bh(this.props, xh);
        return null !== Vh && void 0 !== Vh || "displayName" !== bh ? Vh : this.getItemName(hh)
      }
      getClientOption(hh) {
        return this.options.get(hh)
      }
      getGunStats(hh) {
        return this.getClientOption(`${hh}GunStats`)
      }
      watchClientOption(hh, bh) {
        return this.options.subscribe(hh, bh)
      }
      isSolidBlockId(hh) {
        var bh;
        return 0 !== ((null !== (bh = this.props.blockFlags[hh]) && void 0 !== bh ? bh : 0) & Kh.t.Solid)
      }
      isStackableId(hh) {
        return sv(this.props, hh)
      }
      isFluidBlockId(hh) {
        var bh;
        return 0 !== ((null !== (bh = this.props.blockFlags[hh]) && void 0 !== bh ? bh : 0) & Kh.t.Fluid)
      }
      canPlaceOverBlockId(hh) {
        var bh;
        return 0 !== ((null !== (bh = this.props.blockFlags[hh]) && void 0 !== bh ? bh : 0) & Kh.t.PlaceOver)
      }
      attachedTopOf(hh) {
        var bh;
        return null !== (bh = this.props.blockAttachedTops[hh]) && void 0 !== bh ? bh : 0
      }
      isDroplessBlockId(hh) {
        return (0, mO.dropsNothing)(hh)
      }
    }

    function Gv(hh, bh) {
      const Bh = new Map;
      return (xh, Vh) => {
        const kh = bh.idOf(xh),
          Oh = void 0 === kh ? null : (xh => {
            let Vh = Bh.get(xh);
            if (void 0 === Vh) {
              const kh = hh.queries.salvageRecipe(xh),
                Oh = new DataView(hh.memory().buffer, hh.scratch(), kh),
                vh = [];
              for (let hh = 0; hh + Kh.Wd.BYTES <= kh; hh += Kh.Wd.BYTES) vh.push(Object.freeze({
                item: bh.nameOfId(Kh.Wd.item(Oh, hh)),
                amt: Kh.Wd.amount(Oh, hh)
              }));
              Vh = 0 === vh.length ? null : Object.freeze(vh), Bh.set(xh, Vh)
            }
            return Vh
          })(kh);
        if (null === Oh || void 0 === Vh) return Oh;
        const vh = Vh <= 0 ? 1 : Vh;
        return Oh.map((hh => {
          let {
            item: bh,
            amt: Bh
          } = hh;
          return {
            item: bh,
            amt: Bh * vh
          }
        }))
      }
    }
    var yv = Bh(42337),
      Pv = Bh(1594),
      rv = Bh(39730),
      Uv = Bh(10701),
      Av = Bh(10688),
      Mv = Bh(42727),
      Ev = Bh(1181),
      uv = Bh(6479),
      hZ = Bh(43273),
      bZ = Bh(54799);
    const BZ = -1,
      xZ = new Uint8Array(0),
      VZ = new TextEncoder;

    function kZ(hh) {
      if (null === hh) return null;
      const bh = VZ.encode(hh);
      return bh.byteLength < fh.Zc ? bh : bh.subarray(0, fh.Zc - 1)
    }
    class OZ {
      constructor(hh) {
        this.deps = hh, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = BZ, this.keyframesSettled = !1, this.reloadFrom = BZ
      }
      reloadKeyframes() {
        var hh, bh;
        this.keyframesVersion = BZ, this.reloadFrom = null !== (hh = null === (bh = this.view()) || void 0 === bh ? void 0 : bh.version) && void 0 !== hh ? hh : BZ
      }
      setPlayback(hh) {
        const bh = 1 === this.deps.core.dhh(hh);
        return bh && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = BZ, this.reloadFrom = BZ), bh
      }
      async open(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const xh = await this.deps.replay.open(hh, bh, Bh);
        return "opening" === xh && (this.reloadKeyframes(), this.deps.recorder.prefetch()), xh
      }
      follow(hh) {
        this.deps.replay.follow(hh)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(hh)), bh)
      }
      setSpeed(hh) {
        this.deps.replay.setSpeed(hh)
      }
      setCameraMode(hh) {
        this.deps.replay.setCameraMode(bZ.c.indexOf(hh))
      }
      view() {
        var hh;
        const bh = Kh.r.replayViewPtr(this.deps.apiView(), 0);
        if (0 === bh) return this.lastView = null, null;
        const Bh = new DataView(this.deps.buffer(), bh, Kh.Rd.BYTES),
          xh = Kh.Rd.version(Bh, 0),
          Vh = this.lastView;
        if (null !== Vh && Vh.version === xh) return Vh;
        const kh = Kh.Rd.markIn(Bh, 0),
          Oh = {
            version: xh,
            state: Kh.Rd.state(Bh, 0),
            cameraMode: null !== (hh = bZ.c[Kh.Rd.cameraMode(Bh, 0)]) && void 0 !== hh ? hh : "recording",
            pW: Kh.Rd.pW(Bh, 0),
            totalTicks: Kh.Rd.totalTicks(Bh, 0),
            speed: Kh.Rd.speed(Bh, 0),
            mark: kh === Kh.Nd ? null : {
              inTick: kh,
              outTick: Kh.Rd.markOut(Bh, 0)
            },
            editVersion: Kh.Rd.editVersion(Bh, 0)
          };
        return this.lastView = Oh, Oh
      }
      keyframes() {
        const hh = this.view();
        if (null === hh) return [];
        hh.version !== this.reloadFrom && (this.reloadFrom = BZ);
        const bh = this.reloadFrom === BZ && hh.state !== fh.yd.Cropping && hh.state !== fh.yd.None,
          Bh = bh ? hh.editVersion : hh.version;
        if (Bh === this.keyframesVersion && bh === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: xh
        } = this.deps, Vh = xh.ohh(), kh = xh.aH(), Oh = [];
        if (0 !== kh && Vh > 0) {
          const hh = new DataView(this.deps.buffer(), kh, Vh * fh.Nc);
          for (let bh = 0; bh < Vh; bh++) {
            const Bh = bh * fh.Nc,
              xh = bh => hh.getFloat64(Bh + bh, !0);
            Oh.push({
              pW: hh.getUint32(Bh + fh.Xc, !0),
              position: [xh(fh.Vc), xh(fh.Vc + 8), xh(fh.Vc + 16)],
              direction: [xh(fh.Qc), xh(fh.Qc + 8), xh(fh.Qc + 16)],
              easing: [xh(fh.Rc), xh(fh.Rc + 8), xh(fh.Rc + 16), xh(fh.Rc + 24)]
            })
          }
        }
        return this.keyframesVersion = Bh, this.keyframesSettled = bh, this.lastKeyframes = Oh, Oh
      }
      addKeyframe() {
        const hh = this.deps.apiView(),
          bh = [Kh.r.eye(hh, 0, 0), Kh.r.eye(hh, 0, 1), Kh.r.eye(hh, 0, 2)];
        return this.deps.replay.addKeyframe(bh, function(hh, bh) {
          const Bh = Math.cos(bh);
          return [Bh * Math.sin(hh), -Math.sin(bh), Bh * Math.cos(hh)]
        }(Kh.r.heading(hh, 0), Kh.r.pitch(hh, 0)))
      }
      setKeyframe(hh) {
        return this.deps.replay.setKeyframe(hh.pW, Float64Array.from([...hh.position, ...hh.direction, ...hh.easing]))
      }
      moveKeyframe(hh, bh) {
        return this.deps.replay.moveKeyframe(hh, bh)
      }
      deleteKeyframes(hh, bh) {
        return this.deps.replay.deleteKeyframes(hh, bh)
      }
      setMark(hh) {
        var bh, Bh;
        return this.deps.replay.setMark(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.inTick) && void 0 !== bh ? bh : -1, null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.outTick) && void 0 !== Bh ? Bh : -1)
      }
      crop(hh, bh) {
        const Bh = this.deps.replay.crop(hh, bh);
        return Bh && this.reloadKeyframes(), Bh
      }
      save(hh) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(hh)
      }
      recorderControl(hh) {
        this.deps.recorder.control(hh)
      }
      recorderPrefs(hh, bh) {
        this.deps.recorder.prefs(hh, bh)
      }
      recorderOption(hh, bh) {
        const Bh = this.deps.cmd();
        return null !== Bh && (0, Kh.Of)(Bh, 0, hh, null === bh ? xZ : VZ.encode(bh))
      }
      recordFlyingText(hh, bh, Bh, xh) {
        const Vh = this.deps.cmd(),
          kh = Math.max(0, Math.min(4294967295, Math.round(xh)));
        return null !== Vh && (0, Kh.Hf)(Vh, 0, bh, Bh, kh, VZ.encode(hh))
      }
      recordPlayerKilled(hh, bh, Bh, xh) {
        const Vh = this.deps.cmd();
        return null !== Vh && (0, Kh.Sf)(Vh, 0, hh, bh, Math.max(0, Bh), VZ.encode(xh))
      }
      recordKillfeed(hh, bh, Bh) {
        var xh, Vh;
        const kh = this.deps.cmd(),
          Oh = function(hh) {
            const bh = hh.reduce(((hh, bh) => {
                var Bh;
                return hh + RO.Rb + (null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.byteLength) && void 0 !== Bh ? Bh : 0)
              }), 0),
              Bh = new Uint8Array(bh),
              xh = new DataView(Bh.buffer);
            let Vh = 0;
            for (const Oh of hh) {
              var kh;
              xh.setUint16(Vh, null !== (kh = null === Oh || void 0 === Oh ? void 0 : Oh.byteLength) && void 0 !== kh ? kh : fh.Zc, !0), Vh += RO.Rb, null !== Oh && (Bh.set(Oh, Vh), Vh += Oh.byteLength)
            }
            return Bh
          }([kZ(hh.name), kZ(hh.colour), kZ(bh.name), kZ(bh.colour), kZ(Bh)]);
        return null !== kh && (0, Kh.Lf)(kh, 0, null !== (xh = hh.id) && void 0 !== xh ? xh : Kh.dd, null !== (Vh = bh.id) && void 0 !== Vh ? Vh : Kh.dd, Oh)
      }
      recorderSession(hh, bh) {
        this.deps.recorder.session({
          session: bh,
          lobbyType: hh.lobbyType,
          game: hh.gameNameWithVariation,
          lobby: hh.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.vhh()
      }
      filePartDone(hh, bh) {
        this.deps.recorder.filePartDone(hh, bh)
      }
      fileDone(hh) {
        this.deps.recorder.fileDone(hh)
      }
    }
    const vZ = -2147483648;
    class ZZ {
      constructor(hh) {
        var bh;
        this.deps = hh, this.state = KO.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (bh = hh.now) && void 0 !== bh ? bh : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var hh, bh, Bh;
        return null === (hh = null === (bh = (Bh = this.deps).live) || void 0 === bh ? void 0 : bh.call(Bh)) || void 0 === hh || hh
      }
      activated(hh) {
        var bh, Bh;
        this.live && (this.viewerShown(!0 === (null === (bh = (Bh = this.deps).viewerOpen) || void 0 === bh ? void 0 : bh.call(Bh))), this.deps.client.recorderSession(hh, (0, bZ.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var hh, bh;
        this.live && (this.state.recording || !0 !== (null === (hh = (bh = this.deps).viewerOpen) || void 0 === hh ? void 0 : hh.call(bh))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(fh.gd.ToggleRecording)) : this.deps.notify(Av.d.appCantSave) : this.deps.notify(Av.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(fh.gd.SaveClip) : this.deps.notify(Av.d.appCantSave) : this.deps.notify(Av.d.clippingNotOn)
      }
      viewerShown(hh) {
        this.live && this.deps.client.recorderControl(hh ? fh.gd.ViewerOpened : fh.gd.ViewerClosed)
      }
      setPrefs(hh, bh) {
        if (this.live) {
          const Bh = hh && this.deps.canDownload();
          Bh && this.releaseOptions(), this.deps.client.recorderPrefs(Bh, bh)
        }
      }
      setAllOptions(hh) {
        var bh;
        this.live && (null === (bh = this.heldOptions) || void 0 === bh || bh.clear(), hh.forEach(((hh, bh) => {
          this.sendOption(bh, hh)
        })))
      }
      setOption(hh, bh) {
        this.live && (this.heldOptions ? this.heldOptions.set(hh, bh) : this.sendOption(hh, bh))
      }
      releaseOptions() {
        const hh = this.heldOptions;
        if (hh) {
          this.heldOptions = null;
          for (const [bh, Bh] of hh) this.sendOption(bh, Bh)
        }
      }
      sendOption(hh, bh) {
        var Bh;
        this.deps.client.recorderOption(hh, void 0 === bh || null === bh ? null : null !== (Bh = JSON.stringify(bh)) && void 0 !== Bh ? Bh : null)
      }
      recordFlyingText(hh, bh, Bh, xh) {
        this.live && this.deps.client.recordFlyingText(hh, bh, Bh, xh)
      }
      recordPlayerKilled(hh, bh, Bh, xh) {
        this.live && this.deps.client.recordPlayerKilled(hh, bh, Bh, xh)
      }
      recordKillfeed(hh, bh, Bh) {
        this.live && this.deps.client.recordKillfeed(hh, bh, Bh)
      }
      pW() {
        let hh = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, hh = {
            ...hh,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const bh = Math.floor((this.now() - this.recordingSince) / 1e3);
          bh !== hh.seconds && (hh = {
            ...hh,
            seconds: bh
          })
        }
        this.set(hh)
      }
      onEvent(hh) {
        var bh, Bh;
        const {
          notify: xh
        } = this.deps, Vh = Av.d;
        switch (hh.what) {
          case fh.fd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), xh(Vh.recordingStarted);
            break;
          case fh.fd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && xh(Vh.recordingStopped), this.saveState(fh.sd.Recording, "saving");
            break;
          case fh.fd.RecordingDiscarded:
            this.stopRecording(), xh(Vh.recordingDiscarded);
            break;
          case fh.fd.RecordingTurnedOff:
            this.stopRecording(), xh(Vh.recordingTurnedOff);
            break;
          case fh.fd.LimitReached:
            this.deps.canDownload() && xh(Vh.limitReached);
            break;
          case fh.fd.ClipSaved:
            this.saveState(fh.sd.Clip, "saving");
            break;
          case fh.fd.ClipEmpty:
            xh(Vh.clipEmpty);
            break;
          case fh.fd.ClippingNotOn:
            xh(Vh.clippingNotOn);
            break;
          case fh.fd.Disallowed:
            xh(Vh.disallowed);
            break;
          case fh.fd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case fh.fd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case fh.fd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case fh.fd.SaveBusy:
            null === (bh = (Bh = this.deps).onSaveState) || void 0 === bh || bh.call(Bh, hh.kind, "busy"), xh(Vh.saveBusy);
            break;
          case fh.fd.CloseViewerFirst:
            xh(Vh.closeViewerFirst)
        }
      }
      fileReady(hh, bh) {
        if (!this.deps.canDownload()) return this.saveState(hh, "failed"), void this.deps.notify(Av.d.appCantSave);
        this.deps.download(bh), this.saveState(hh, "done"), this.deps.notify(hh === fh.sd.Clip ? Av.d.clipSaved : Av.d.recordingSaved)
      }
      failed(hh) {
        this.saveState(hh, "failed"), this.deps.notify(hh === fh.sd.Clip ? Av.d.clipFailed : Av.d.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(KO.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(hh, bh) {
        var Bh, xh;
        null === (Bh = (xh = this.deps).onSaveState) || void 0 === Bh || Bh.call(xh, hh, bh)
      }
      set(hh) {
        hh !== this.state && (this.state = hh, this.deps.onState(hh))
      }
    }
    const RZ = new TextDecoder;

    function nZ(hh, bh, Bh, xh) {
      const Vh = [];
      for (let kh = 0; kh < xh; kh++) {
        if (bh + RO.Rb > Bh) return null;
        const xh = hh.getUint16(bh, !0);
        if (bh += RO.Rb, xh !== fh.Zc) {
          if (bh + xh > Bh) return null;
          Vh.push(RZ.decode(new Uint8Array(hh.buffer, hh.byteOffset + bh, xh))), bh += xh
        } else Vh.push(null)
      }
      return bh === Bh ? Vh : null
    }

    function oZ(hh, bh) {
      let Bh = new DataView(new ArrayBuffer(0)),
        xh = !0;
      const Vh = {
        replayFailed: (bh, Bh, xh) => {
          hh.replayFailed({
            reason: bh,
            code: Bh,
            version: xh
          })
        },
        replayOption: (bh, Vh, kh, Oh) => {
          const vh = function(hh, bh, Bh, xh) {
            switch (bh) {
              case fh.wd.Cleared:
                return 0 === xh ? null : void 0;
              case fh.wd.Text:
                return RZ.decode(new Uint8Array(hh.buffer, hh.byteOffset + Bh, xh));
              case fh.wd.Int:
                return xh === Int32Array.BYTES_PER_ELEMENT ? hh.getInt32(Bh, !0) : void 0;
              case fh.wd.Double:
                return xh === Float64Array.BYTES_PER_ELEMENT ? hh.getFloat64(Bh, !0) : void 0;
              default:
                return
            }
          }(Bh, Vh, kh, Oh);
          void 0 !== vh ? hh.replayOption({
            key: bh,
            value: vh
          }) : xh = !1
        },
        replayUiEvent: (bh, Vh, kh, Oh, vh, Zh) => {
          const Rh = function(hh, bh, Bh, xh, Vh, kh, Oh) {
            const vh = kh + Oh;
            switch (bh) {
              case fh.xd.FlyingText: {
                const Oh = nZ(hh, kh, vh, 1);
                return null !== Oh && null !== Oh[0] ? {
                  what: bh,
                  kx: Bh,
                  Vx: xh,
                  angle: Vh,
                  contentJson: Oh[0]
                } : null
              }
              case fh.xd.PlayerKilled: {
                const xh = nZ(hh, kh, vh, 3);
                return xh ? {
                  what: bh,
                  killstreak: Bh,
                  dead: xh[0],
                  killer: xh[1],
                  withItem: xh[2]
                } : null
              }
              case fh.xd.Killfeed: {
                const Bh = nZ(hh, kh, vh, 7);
                return Bh ? {
                  what: bh,
                  killerId: Bh[0],
                  killerName: Bh[1],
                  killerColour: Bh[2],
                  victimId: Bh[3],
                  victimName: Bh[4],
                  victimColour: Bh[5],
                  withItem: Bh[6]
                } : null
              }
              default:
                return null
            }
          }(Bh, bh, Vh, kh, Oh, vh, Zh);
          null !== Rh ? hh.replayUiEvent(Rh) : xh = !1
        },
        replayFilePart: (Bh, Vh, kh, Oh) => {
          const vh = bh();
          kh + Oh > vh.byteLength ? xh = !1 : hh.filePart(Bh, Vh, new Uint8Array(vh, kh, Oh).slice())
        },
        replayFileReady: (bh, Bh, xh, Vh) => {
          hh.fileReady({
            save: bh,
            kind: Bh,
            parts: xh,
            bytes: Vh
          })
        },
        recorderEvent: (bh, Bh, xh) => {
          hh.recorderEvent({
            what: bh,
            kind: Bh,
            save: xh
          })
        },
        replayOpened: (bh, xh, Vh) => {
          hh.replayOpened(RZ.decode(new Uint8Array(Bh.buffer, Bh.byteOffset + xh, Vh)))
        }
      };
      return (hh, bh, kh, Oh) => !(hh < fh.lb.ReplayFailed || hh > fh.lb.RecorderEvent) && (Bh = bh, xh = !0, (0, Kh.ne)(hh, bh, kh, Oh, Vh) && xh)
    }

    function WZ(hh) {
      let bh = null;
      const Bh = oZ(hh, (() => {
        if (null === bh) throw new Error("a recorder event read outside recorderEventReader's call");
        return bh.buffer
      }));
      return (hh, xh) => {
        bh = xh;
        try {
          ! function(hh, bh) {
            const Bh = hh.slice(),
              xh = new DataView(Bh.buffer);
            for (let Vh = 0; Vh < Bh.byteLength;) {
              if (Vh + fh.jb > Bh.byteLength) throw new Error(`the recorder module's events end mid-head at ${Vh}`);
              const hh = xh.getUint32(Vh, !0),
                kh = 65535 & hh,
                Oh = hh >>> 16,
                vh = Vh + fh.jb;
              if (vh + Oh > Bh.byteLength || !bh(kh, xh, vh, Oh)) throw new Error(`the recorder module wrote a malformed event ${kh} (${Oh} bytes) at ${Vh}`);
              Vh = vh + (0, fh.Ce)(Oh)
            }
          }(hh, Bh)
        } finally {
          bh = null
        }
      }
    }
    class TZ {
      constructor(hh, bh) {
        this.acks = hh, this.handlers = bh, this.parts = new Map
      }
      onPart(hh, bh, Bh) {
        let xh = this.parts.get(hh);
        xh || (xh = [], this.parts.set(hh, xh)), xh[bh] = Bh, this.acks.filePartDone(hh, bh)
      }
      onReady(hh) {
        var bh;
        const Bh = null !== (bh = this.parts.get(hh.save)) && void 0 !== bh ? bh : [];
        this.parts.delete(hh.save);
        const xh = function(hh, bh, Bh) {
          if (hh.length !== bh) return null;
          let xh = 0;
          for (let Oh = 0; Oh < bh; Oh++) {
            if (void 0 === hh[Oh]) return null;
            xh += hh[Oh].byteLength
          }
          if (xh !== Bh) return null;
          if (1 === bh) return hh[0];
          const Vh = new Uint8Array(Bh);
          let kh = 0;
          for (const Oh of hh) Vh.set(Oh, kh), kh += Oh.byteLength;
          return Vh
        }(Bh, hh.parts, hh.bytes);
        this.acks.fileDone(hh.save), null === xh ? this.handlers.fileIncomplete(hh.save, hh.kind) : this.handlers.fileReady(hh.save, hh.kind, xh)
      }
      onDiscarded(hh) {
        this.parts.delete(hh)
      }
    }

    function HZ() {
      return Bh.e(86).then((() => Bh(65954)))
    }
    class tZ {
      constructor(hh) {
        var bh;
        this.deps = hh, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Bh
        } = hh;
        this.recorder = new ZZ({
          client: Bh,
          live: () => {
            var hh;
            return !0 !== (null === (hh = this.viewer) || void 0 === hh ? void 0 : hh.inPlayback)
          },
          viewerOpen: hh.viewerOpen,
          notify: hh.notify,
          download: bh => {
            var Bh;
            null === (Bh = hh.download) || void 0 === Bh || Bh.call(hh, bh)
          },
          canDownload: null !== (bh = hh.canDownload) && void 0 !== bh ? bh : () => !0,
          onState: hh.onRecorderState,
          onSaveState: hh.onSaveState
        }), this.parts = new TZ(Bh, {
          fileReady: (hh, bh, Bh) => {
            var xh;
            bh === fh.sd.Edited ? null === (xh = this.viewer) || void 0 === xh || xh.saveDone(Bh) : this.recorder.fileReady(bh, Bh)
          },
          fileIncomplete: (hh, bh) => {
            this.saveFailed(bh)
          }
        });
        const xh = {
          replayFailed: hh => {
            var bh;
            null === (bh = this.viewer) || void 0 === bh || bh.onFailed(hh)
          },
          replayOption: bh => {
            var Bh;
            null === (Bh = hh.onReplayOption) || void 0 === Bh || Bh.call(hh, bh)
          },
          replayUiEvent: bh => {
            var Bh;
            null === (Bh = hh.onReplayUiEvent) || void 0 === Bh || Bh.call(hh, bh)
          },
          filePart: (hh, bh, Bh) => {
            this.parts.onPart(hh, bh, Bh)
          },
          fileReady: hh => {
            this.parts.onReady(hh)
          },
          replayOpened: bh => {
            var Bh;
            null === (Bh = hh.onReplayOpened) || void 0 === Bh || Bh.call(hh, bh)
          },
          recorderEvent: hh => {
            var bh;
            switch (hh.what) {
              case fh.fd.FileDiscarded:
                this.parts.onDiscarded(hh.save);
                break;
              case fh.fd.SaveFailed:
                this.saveFailed(hh.kind);
                break;
              case fh.fd.SaveBusy:
                if (null !== (bh = this.viewer) && void 0 !== bh && bh.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(hh);
                break;
              default:
                this.recorder.onEvent(hh)
            }
          }
        };
        this.sink = function(hh, bh) {
          return {
            onReplayEvent: oZ(hh, bh)
          }
        }(xh, hh.buffer), this.recorderEvents = WZ(xh)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var hh;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (hh = this.deps.loadViewer) && void 0 !== hh ? hh : HZ)().catch((hh => {
          throw this.viewerChunk = null, hh
        })), this.viewerChunk.then((hh => (this.viewer ??= new hh.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var hh, bh;
            null === (hh = (bh = this.deps).onViewerChange) || void 0 === hh || hh.call(bh)
          }
        }), this.viewer))))
      }
      activated(hh) {
        this.recorder.activated(hh)
      }
      afterFrame(hh) {
        try {
          hh > 0 && this.recorder.pW()
        } finally {
          var bh;
          null === (bh = this.viewer) || void 0 === bh || bh.afterFrame()
        }
      }
      end() {
        var hh;
        null === (hh = this.viewer) || void 0 === hh || hh.end()
      }
      saveFailed(hh) {
        var bh;
        hh === fh.sd.Edited ? null === (bh = this.viewer) || void 0 === bh || bh.saveFailed(!1) : this.recorder.failed(hh)
      }
    }
    var fZ = Bh(44414),
      XZ = Bh(44431),
      KZ = Bh(8399),
      mZ = Bh(44657);
    class wZ {
      constructor(hh) {
        this.deps = hh, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(hh, bh) {
        if (!this.deps.live() || 0 === hh && 0 === bh) return;
        const Bh = (0, LB.o)(0, performance.now()),
          xh = this.deps.dragScale();
        (0, mZ.i)((() => {
          (0, LB.w)(fh.Kb.MouseDown, 0, 0, 0, Bh), (0, LB.w)(fh.Kb.MouseMove, 0, hh * xh, bh * xh, 0), (0, LB.w)(fh.Kb.MouseUp, 0, 0, 0, Bh)
        }))
      }
      move(hh) {
        var bh, Bh;
        this.analogue[0] = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.x) && void 0 !== bh ? bh : 0, this.analogue[1] = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.y) && void 0 !== Bh ? Bh : 0, this.send()
      }
      holdVertical(hh, bh) {
        const Bh = "freeCamUp" === hh ? Kh.Sb.Up : Kh.Sb.Down;
        this.keys = bh ? this.keys | Bh : this.keys & ~Bh, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const hh = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== hh && !(0, Kh.Je)(hh, 0, this.analogue, this.keys)
      }
    }
    var lZ = Bh(7045),
      CZ = Bh(1109),
      iZ = Bh(87),
      YZ = Bh(13758),
      QZ = Bh(39663),
      LZ = Bh(13664),
      pZ = Bh(6360);

    function dZ() {
      const hh = Gx.d.get("clientEscMenuOptions"),
        bh = (0, CZ.v)(hh);
      return {
        mouse: (0, iZ.isMobile)() ? bh : hh.mouseSensitivity,
        touch: bh,
        fovPercent: (0, CZ.n)(hh)
      }
    }

    function IZ() {
      const hh = (0, YZ.b)(),
        bh = dZ().mouse;
      return bh > 0 ? hh / bh : 1
    }

    function JZ(hh) {
      const bh = () => {
        hh.setSoundPrefs(Gx.d.get("soundVolume"), Gx.d.get("soundOnFromAd"))
      };
      let Bh = null;
      const xh = () => {
        const {
          showFog: bh,
          enableLighting: xh,
          fogChunkDistance: Vh,
          chunkFadeIn: kh
        } = Gx.d.get("clientEscMenuOptions"), Oh = {
          showFog: bh,
          lighting: xh,
          fogChunks: Vh,
          chunkFade: kh,
          cellLight: (0, lZ.k)("cellLight") ? (0, lZ.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Bh && (0, fh.re)(Bh) === (0, fh.re)(Oh) && Bh.fogChunks === Vh || (Bh = Oh, hh.setEnvPrefs(Bh))
      };
      let Vh = null;
      const kh = () => {
        const bh = function() {
          const hh = Gx.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: Gx.d.get("areNametagsHidden"),
            crouchToggle: hh.crouchIsToggle,
            bhopDisabled: hh.disableBunnyHopping,
            disableBobbing: hh.disableBobbing,
            ezTowering: hh.ezTowering,
            ezBridging: hh.ezBridging,
            showChunkBorders: hh.showChunkBorders,
            touchWalk: !(0, LZ.f)(),
            edgeGuard: hh.touchEdgeGuard,
            nametagCutDistance: (0, QZ.g)(),
            plainOthers: (0, pZ.h)()
          }
        }();
        (0, Oh.Wc)(Vh, bh) || (Vh = bh, hh.setUiPrefs(bh))
      };
      let vh = null;
      const Rh = () => {
        const bh = dZ();
        (0, Oh.Wc)(vh, bh) || (vh = bh, hh.setLookPrefs(bh))
      };
      bh(), xh(), kh(), Rh();
      const nh = [(0, Zh.m)("appManagerUpdated|soundVolume", bh), (0, Zh.m)("appManagerUpdated|soundOnFromAd", bh), (0, Zh.m)("appManagerUpdated|clientEscMenuOptions", (() => {
        xh(), kh(), Rh()
      })), (0, Zh.m)(LZ.b, kh), (0, Zh.m)("appManagerUpdated|enabledDebugFeatures", xh), (0, Zh.m)("appManagerUpdated|areNametagsHidden", kh), (0, Zh.m)("appManagerUpdated|showDistantNametags", kh), (0, CZ.y)(Rh)];
      return () => {
        for (const hh of nh) hh()
      }
    }
    var SZ = Bh(44623),
      aZ = Bh(44625);
    var NZ = (0, aZ.e)("lend"),
      gZ = (0, aZ.e)("starting"),
      FZ = (0, aZ.e)("generation"),
      sZ = (0, aZ.e)("end");
    class qZ {
      constructor(hh) {
        this.deps = hh, Object.defineProperty(this, sZ, {
          value: zZ
        }), Object.defineProperty(this, NZ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gZ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, FZ, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, SZ.e)(this, NZ)[NZ] || (0, SZ.e)(this, gZ)[gZ]
      }
      async start(hh) {
        if (this.active) return "busy";
        const bh = (0, SZ.e)(this, FZ)[FZ];
        (0, SZ.e)(this, gZ)[gZ] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, SZ.e)(this, gZ)[gZ] = !1
        }
        if (bh !== (0, SZ.e)(this, FZ)[FZ]) return "refused";
        const Bh = this.deps.beginSave();
        if (!Bh) return "refused";
        const xh = Number(BigInt.asUintN(32, hh)),
          Vh = Number(BigInt.asUintN(32, hh >> 32n));
        let kh = "refused";
        return this.deps.recorderCall(((hh, bh) => {
          const Oh = Bh.editState,
            vh = hh.stage(Oh.length);
          0 !== vh ? (new Uint8Array(bh.buffer, vh, Oh.length).set(Oh), hh.Sbh(Bh.headLen, xh, Vh) && (kh = "sealing")) : kh = "tooLarge"
        }), !0), "sealing" !== kh ? (Bh.end(), kh) : ((0, SZ.e)(this, NZ)[NZ] = Bh, "sealing")
      }
      beforeRecorderStep() {
        const hh = (0, SZ.e)(this, NZ)[NZ];
        if (!hh) return null;
        let bh = -1,
          Bh = 0;
        if (!this.deps.recorderCall((hh => {
            bh = hh.abh(), bh > 0 && (Bh = hh.Nbh())
          }))) return (0, SZ.e)(this, sZ)[sZ](hh, "stopped");
        if (bh < 0) return (0, SZ.e)(this, sZ)[sZ](hh, "read");
        if (0 === bh) return null;
        const xh = hh.head(Bh, bh);
        let Vh = !1;
        if (xh && this.deps.recorderCall(((hh, Bh) => {
            const kh = hh.stage(bh);
            0 !== kh && (new Uint8Array(Bh.buffer, kh, bh).set(xh), Vh = !0)
          }), !0), Vh) return null;
        const kh = hh.givenUp();
        this.deps.recorderCall((hh => {
          hh.gbh()
        }));
        const Oh = (0, SZ.e)(this, sZ)[sZ](hh, kh ? "givenUp" : "stopped");
        return kh && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Oh
      }
      stop() {
        (0, SZ.e)(this, FZ)[FZ]++;
        const hh = (0, SZ.e)(this, NZ)[NZ];
        hh && (this.deps.recorderCall((hh => {
          hh.gbh()
        })), (0, SZ.e)(this, sZ)[sZ](hh, "stopped"))
      }
    }

    function zZ(hh, bh) {
      return (0, SZ.e)(this, NZ)[NZ] = null, hh.end(), bh
    }

    function cZ(hh, bh) {
      const Bh = new Uint8Array(4),
        xh = new DataView(Bh.buffer);
      return xh.setUint8(0, hh ? 1 : 0), xh.setUint16(2, Math.max(0, Math.min(65535, Math.round(bh))), !0), Bh
    }

    function DZ(hh, bh) {
      return hh > function(hh) {
        return 16777216 + 314572.8 * Math.max(0, hh)
      }(bh) + 33554432
    }
    let jZ = null;

    function eZ(hh) {
      return jZ ??= async function(hh) {
        const bh = hh.loadInFlight();
        bh && await bh.catch((() => {}));
        if (hh.trapped()) return "trapped";
        if (hh.busy() || !DZ(hh.memoryBytes(), hh.clipSeconds())) return "ZW";
        hh.unload();
        let Bh = !1;
        try {
          Bh = await hh.load()
        } catch {
          Bh = !1
        }
        if (!Bh) return hh.trapped() ? "trapped" : hh.UH() ? "UH" : "failed";
        return "recycled"
      }(hh).finally((() => {
        jZ = null
      })), jZ
    }
    const GZ = "Replay recording couldn't load, so try again.",
      yZ = "Replay recording stopped working, so reload the page to record replays again.",
      PZ = new Set([fh.gd.ToggleRecording, fh.gd.SaveClip]);
    let rZ = 0;
    const UZ = new WeakSet;
    var AZ = (0, aZ.e)("bindings"),
      MZ = (0, aZ.e)("module"),
      EZ = (0, aZ.e)("memory"),
      uZ = (0, aZ.e)("trapped"),
      hR = (0, aZ.e)("busyAtStep"),
      bR = (0, aZ.e)("UH"),
      BR = (0, aZ.e)("recycleDue"),
      xR = (0, aZ.e)("loading"),
      VR = (0, aZ.e)("generation"),
      kR = (0, aZ.e)("viewDrawn"),
      OR = (0, aZ.e)("refusedByGame"),
      vR = (0, aZ.e)("loadedAhead"),
      ZR = (0, aZ.e)("clip"),
      RR = (0, aZ.e)("session"),
      nR = (0, aZ.e)("control"),
      oR = (0, aZ.e)("deferred"),
      WR = (0, aZ.e)("coreU8"),
      TR = (0, aZ.e)("coreU32"),
      HR = (0, aZ.e)("moduleU8"),
      tR = (0, aZ.e)("edited"),
      fR = (0, aZ.e)("sendSession"),
      XR = (0, aZ.e)("checkNotInEvents"),
      KR = (0, aZ.e)("clipping"),
      mR = (0, aZ.e)("busy"),
      wR = (0, aZ.e)("useHeldClipping"),
      lR = (0, aZ.e)("loadAhead"),
      CR = (0, aZ.e)("reportLoad"),
      iR = (0, aZ.e)("unloadOvertaken"),
      YR = (0, aZ.e)("dropLoadAhead"),
      QR = (0, aZ.e)("use"),
      LR = (0, aZ.e)("ensureLoaded"),
      pR = (0, aZ.e)("loadOnce"),
      dR = (0, aZ.e)("recycleAfterStep"),
      IR = (0, aZ.e)("settleRecycle"),
      JR = (0, aZ.e)("load"),
      SR = (0, aZ.e)("attach"),
      aR = (0, aZ.e)("resendHeld"),
      NR = (0, aZ.e)("recycle"),
      gR = (0, aZ.e)("send"),
      FR = (0, aZ.e)("unload"),
      sR = (0, aZ.e)("moduleGone"),
      qR = (0, aZ.e)("dropModule"),
      zR = (0, aZ.e)("coreBytes"),
      cR = (0, aZ.e)("coreWords"),
      DR = (0, aZ.e)("moduleBytes"),
      jR = (0, aZ.e)("loadFailed"),
      eR = (0, aZ.e)("call"),
      GR = (0, aZ.e)("guard"),
      yR = (0, aZ.e)("trapOn");
    class PR {
      constructor(hh) {
        this.deps = hh, Object.defineProperty(this, yR, {
          value: Qn
        }), Object.defineProperty(this, GR, {
          value: Yn
        }), Object.defineProperty(this, eR, {
          value: Cn
        }), Object.defineProperty(this, jR, {
          value: wn
        }), Object.defineProperty(this, DR, {
          value: mn
        }), Object.defineProperty(this, cR, {
          value: Kn
        }), Object.defineProperty(this, zR, {
          value: Xn
        }), Object.defineProperty(this, qR, {
          value: fn
        }), Object.defineProperty(this, sR, {
          value: tn
        }), Object.defineProperty(this, FR, {
          value: Hn
        }), Object.defineProperty(this, gR, {
          value: Tn
        }), Object.defineProperty(this, NR, {
          value: Wn
        }), Object.defineProperty(this, aR, {
          value: nn
        }), Object.defineProperty(this, SR, {
          value: Rn
        }), Object.defineProperty(this, JR, {
          value: Zn
        }), Object.defineProperty(this, IR, {
          value: vn
        }), Object.defineProperty(this, dR, {
          value: On
        }), Object.defineProperty(this, pR, {
          value: kn
        }), Object.defineProperty(this, LR, {
          value: Vn
        }), Object.defineProperty(this, QR, {
          value: xn
        }), Object.defineProperty(this, YR, {
          value: Bn
        }), Object.defineProperty(this, iR, {
          value: bn
        }), Object.defineProperty(this, CR, {
          value: hn
        }), Object.defineProperty(this, lR, {
          value: uR
        }), Object.defineProperty(this, wR, {
          value: ER
        }), Object.defineProperty(this, mR, {
          value: MR
        }), Object.defineProperty(this, KR, {
          value: AR
        }), Object.defineProperty(this, XR, {
          value: UR
        }), Object.defineProperty(this, fR, {
          value: rR
        }), Object.defineProperty(this, AZ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MZ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EZ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uZ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, hR, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, bR, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, BR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VR, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, kR, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, OR, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, vR, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ZR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, oR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, WR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HR, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tR, {
          writable: !0,
          value: void 0
        }), (0, SZ.e)(this, tR)[tR] = new qZ({
          ensureLoaded: () => (0, SZ.e)(this, LR)[LR]("edited"),
          recorderCall: (hh, bh) => {
            bh && (0, SZ.e)(this, XR)[XR]("an edited save's stage");
            const Bh = (0, SZ.e)(this, eR)[eR](((bh, Bh) => (hh(bh, Bh), !0)));
            return null !== Bh && void 0 !== Bh && Bh
          },
          beginSave: hh.beginSave,
          givenUp: hh.givenUp
        })
      }
      get active() {
        return null !== (0, SZ.e)(this, MZ)[MZ]
      }
      get trapped() {
        return (0, SZ.e)(this, uZ)[uZ]
      }
      get busy() {
        return (0, SZ.e)(this, hR)[hR]
      }
      get loading() {
        return null !== (0, SZ.e)(this, xR)[xR]
      }
      prefetch() {
        (0, SZ.e)(this, bR)[bR] || (0, SZ.e)(this, uZ)[uZ] || (0, SZ.e)(this, MZ)[MZ] || (0, SZ.e)(this, xR)[xR] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, SZ.e)(this, kR)[kR] = !0, (0, SZ.e)(this, wR)[wR]("clip")
      }
      gateOpened() {
        (0, SZ.e)(this, OR)[OR] && (0, SZ.e)(this, wR)[wR]("gate")
      }
      gateClosed() {
        (0, SZ.e)(this, YR)[YR]()
      }
      prefs(hh, bh) {
        (0, SZ.e)(this, ZR)[ZR] = {
          on: hh,
          seconds: bh
        }, (0, SZ.e)(this, gR)[gR](fh.ed.Prefs, cZ(hh, bh)), hh || (0, SZ.e)(this, YR)[YR](), (0, SZ.e)(this, wR)[wR]("clip")
      }
      control(hh) {
        const bh = function(hh) {
          return new Uint8Array([hh, 0, 0, 0])
        }(hh);
        if (PZ.has(hh)) {
          if (!(0, SZ.e)(this, uZ)[uZ]) return (0, SZ.e)(this, MZ)[MZ] ? void(0, SZ.e)(this, gR)[gR](fh.ed.Control, bh) : ((0, SZ.e)(this, nR)[nR] = bh, void(0, SZ.e)(this, QR)[QR]("press"));
          this.deps.failed(yZ)
        } else(0, SZ.e)(this, bR)[bR] || this.deps.coreCommand(fh.ed.Control, bh)
      }
      session(hh) {
        (0, SZ.e)(this, RR)[RR] = hh, (0, SZ.e)(this, fR)[fR](hh)
      }
      filePartDone(hh, bh) {
        (0, SZ.e)(this, gR)[gR](fh.ed.FilePartDone, function(hh, bh) {
          const Bh = new Uint8Array(8),
            xh = new DataView(Bh.buffer);
          return xh.setUint32(0, hh, !0), xh.setUint32(4, bh, !0), Bh
        }(hh, bh))
      }
      fileDone(hh) {
        return (0, SZ.e)(this, gR)[gR](fh.ed.FileDone, function(hh) {
          const bh = new Uint8Array(4);
          return new DataView(bh.buffer).setUint32(0, hh, !0), bh
        }(hh)), (0, SZ.e)(this, dR)[dR]()
      }
      saveEdited(hh) {
        return (0, SZ.e)(this, XR)[XR]("saveEdited"), (0, SZ.e)(this, tR)[tR].start(hh)
      }
      afterFrame() {
        if (!(0, SZ.e)(this, MZ)[MZ]) return;
        "read" === (0, SZ.e)(this, tR)[tR].beforeRecorderStep() && (0, SZ.e)(this, dR)[dR]();
        const hh = (0, SZ.e)(this, BR)[BR];
        (0, SZ.e)(this, BR)[BR] = null;
        const bh = (0, SZ.e)(this, MZ)[MZ],
          Bh = (0, SZ.e)(this, EZ)[EZ];
        if (!bh || !Bh) return void(null === hh || void 0 === hh || hh.resolve((0, SZ.e)(this, uZ)[uZ] ? "trapped" : "ZW"));
        const {
          core: xh
        } = this.deps, Vh = xh.khh(2);
        let kh, Oh, vh, Zh, Rh = 0,
          nh = 0;
        if (0 !== Vh) {
          var oh, Wh;
          const hh = (0, SZ.e)(this, cR)[cR]();
          Rh = null !== (oh = hh[Vh >>> 2]) && void 0 !== oh ? oh : 0, nh = null !== (Wh = hh[1 + (Vh >>> 2)]) && void 0 !== Wh ? Wh : 0
        }
        try {
          if (nh > 0) {
            const hh = bh.feed(nh);
            0 !== hh && (0, SZ.e)(this, DR)[DR](Bh).set((0, SZ.e)(this, zR)[zR]().subarray(Rh, Rh + nh), hh)
          }
          kh = bh.step(), Oh = bh.zbh(), vh = bh.cbh(), Zh = bh.Dbh()
        } catch (Hh) {
          if (!(0, SZ.e)(this, yR)[yR](Hh)) throw null === hh || void 0 === hh || hh.resolve("ZW"), Hh;
          return void(null === hh || void 0 === hh || hh.resolve("trapped"))
        }
        if (kh > 0) {
          const hh = xh.xhh(2, kh);
          0 !== hh && (0, SZ.e)(this, zR)[zR]().set((0, SZ.e)(this, DR)[DR](Bh).subarray(Oh, Oh + kh), hh)
        }
        if (vh > 0) {
          (0, SZ.e)(this, oR)[oR] = [];
          try {
            this.deps.events(new Uint8Array(Bh.buffer, Zh, vh), Bh)
          } catch (Hh) {
            throw null === hh || void 0 === hh || hh.resolve("ZW"), Hh
          } finally {
            const hh = (0, SZ.e)(this, oR)[oR];
            (0, SZ.e)(this, oR)[oR] = null;
            for (const [bh, Bh] of hh)(0, SZ.e)(this, gR)[gR](bh, Bh)
          }
        }
        const Th = (0, SZ.e)(this, mR)[mR]();
        if (!(0, SZ.e)(this, KR)[KR]() && !Th) return (0, SZ.e)(this, FR)[FR](), void(null === hh || void 0 === hh || hh.resolve("ZW"));
        Th !== (0, SZ.e)(this, hR)[hR] && null !== (0, SZ.e)(this, MZ)[MZ] && ((0, SZ.e)(this, hR)[hR] = Th, this.deps.busyOrModuleChanged()), null === hh || void 0 === hh || hh.resolve((0, SZ.e)(this, NR)[NR]())
      }
      dispose() {
        (0, SZ.e)(this, bR)[bR] = !0, (0, SZ.e)(this, FR)[FR]()
      }
    }

    function rR(hh) {
      (0, SZ.e)(this, gR)[gR](fh.ed.Session, function(hh) {
        const bh = new TextEncoder,
          Bh = bh.encode(hh.game).subarray(0, 65535),
          xh = bh.encode(hh.lobby).subarray(0, 65535),
          Vh = new Uint8Array(22 + Bh.length + 2 + xh.length),
          kh = new DataView(Vh.buffer);
        kh.setFloat64(0, hh.unixMs, !0), kh.setBigUint64(8, BigInt.asUintN(64, hh.session), !0), kh.setUint8(16, hh.lobbyType);
        let Oh = 20;
        for (const vh of [Bh, xh]) kh.setUint16(Oh, vh.length, !0), Vh.set(vh, Oh + 2), Oh += 2 + vh.length;
        return Vh
      }({
        ...hh,
        unixMs: this.deps.unixNow()
      }))
    }

    function UR(hh) {
      false
    }

    function AR() {
      var hh, bh;
      return null !== (hh = null === (bh = (0, SZ.e)(this, ZR)[ZR]) || void 0 === bh ? void 0 : bh.on) && void 0 !== hh && hh
    }

    function MR() {
      const hh = (0, SZ.e)(this, MZ)[MZ];
      let bh = !0;
      if (hh) try {
        bh = hh.busy()
      } catch (Bh) {
        if (!(0, SZ.e)(this, yR)[yR](Bh)) throw Bh
      }
      return bh || (0, SZ.e)(this, tR)[tR].active
    }

    function ER(hh) {
      (0, SZ.e)(this, KR)[KR]() && ((0, SZ.e)(this, kR)[kR] ? (0, SZ.e)(this, QR)[QR](hh) : (0, SZ.e)(this, lR)[lR]())
    }

    function uR() {
      if ((0, SZ.e)(this, vR)[vR] || (0, SZ.e)(this, bR)[bR] || (0, SZ.e)(this, uZ)[uZ] || (0, SZ.e)(this, MZ)[MZ] || (0, SZ.e)(this, xR)[xR] || !this.deps.loadsAhead()) return;
      (0, SZ.e)(this, vR)[vR] = !0;
      const hh = (0, SZ.e)(this, VR)[VR],
        bh = ++rZ,
        Bh = performance.now();
      this.deps.load().then((xh => {
        (0, SZ.e)(this, CR)[CR](xh, "clip", "loading", Bh), hh !== (0, SZ.e)(this, VR)[VR] && (0, SZ.e)(this, iR)[iR](bh)
      }), (hh => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", hh)
      }))
    }

    function hn(hh, bh, Bh, xh) {
      try {
        const Vh = hh.Fbh();
        if ("object" !== typeof Vh || null === Vh || UZ.has(Vh)) return;
        UZ.add(Vh), this.deps.loaded(bh, Bh, performance.now() - xh)
      } catch (Vh) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", Vh)
      }
    }

    function bn(hh) {
      hh === rZ && this.deps.unload()
    }

    function Bn() {
      !(0, SZ.e)(this, vR)[vR] || (0, SZ.e)(this, MZ)[MZ] || (0, SZ.e)(this, xR)[xR] || (0, SZ.e)(this, FR)[FR]()
    }
    async function xn(hh) {
      if (!(0, SZ.e)(this, bR)[bR]) return this.deps.allowed() ? void await (0, SZ.e)(this, LR)[LR](hh) : ((0, SZ.e)(this, nR)[nR] = null, void((0, SZ.e)(this, OR)[OR] = !0));
      (0, SZ.e)(this, nR)[nR] = null
    }

    function Vn(hh) {
      return (0, SZ.e)(this, uZ)[uZ] || (0, SZ.e)(this, bR)[bR] ? Promise.resolve(!1) : (0, SZ.e)(this, MZ)[MZ] ? Promise.resolve(!0) : ((0, SZ.e)(this, OR)[OR] = !1, (0, SZ.e)(this, xR)[xR] ??= (0, SZ.e)(this, pR)[pR](hh), (0, SZ.e)(this, xR)[xR])
    }
    async function kn(hh) {
      let bh = !1;
      try {
        return bh = await (0, SZ.e)(this, JR)[JR](hh), bh
      } finally {
        bh || ((0, SZ.e)(this, nR)[nR] = null), (0, SZ.e)(this, xR)[xR] = null
      }
    }

    function On() {
      if (!(0, SZ.e)(this, MZ)[MZ]) return Promise.resolve((0, SZ.e)(this, uZ)[uZ] ? "trapped" : "ZW");
      if (!(0, SZ.e)(this, BR)[BR]) {
        let hh = () => {};
        const bh = new Promise((bh => {
          hh = bh
        }));
        (0, SZ.e)(this, BR)[BR] = {
          promise: bh,
          resolve: hh
        }
      }
      return (0, SZ.e)(this, BR)[BR].promise
    }

    function vn(hh) {
      const bh = (0, SZ.e)(this, BR)[BR];
      (0, SZ.e)(this, BR)[BR] = null, null === bh || void 0 === bh || bh.resolve(hh)
    }
    async function Zn(hh) {
      let bh = (0, SZ.e)(this, AZ)[AZ];
      if (!bh) {
        const Bh = (0, SZ.e)(this, VR)[VR],
          Vh = ++rZ,
          kh = (0, SZ.e)(this, kR)[kR] ? "in_game" : "loading",
          Oh = performance.now();
        try {
          bh = await this.deps.load()
        } catch (xh) {
          return Bh === (0, SZ.e)(this, VR)[VR] && await (0, SZ.e)(this, jR)[jR](xh), !1
        }
        if ((0, SZ.e)(this, CR)[CR](bh, hh, kh, Oh), Bh !== (0, SZ.e)(this, VR)[VR]) return (0, SZ.e)(this, iR)[iR](Vh), !1;
        const vh = bh,
          Zh = (0, SZ.e)(this, GR)[GR]((() => vh.Whh()));
        if (void 0 === Zh) return !1;
        const Rh = this.deps.core.Thh();
        if (Zh !== Rh) return await (0, SZ.e)(this, jR)[jR](new Error(`recorder port version ${Zh}, the core's ${Rh}`)), !1;
        (0, SZ.e)(this, AZ)[AZ] = bh
      }
      const Bh = bh;
      try {
        if (!(0, SZ.e)(this, GR)[GR]((() => ((0, SZ.e)(this, MZ)[MZ] = new Bh.qbh, (0, SZ.e)(this, EZ)[EZ] = Bh.Fbh(), !0)))) return !1;
        (0, SZ.e)(this, aR)[aR]();
        const hh = (0, SZ.e)(this, nR)[nR];
        return (0, SZ.e)(this, nR)[nR] = null, hh && (0, SZ.e)(this, gR)[gR](fh.ed.Control, hh), (0, SZ.e)(this, SR)[SR]()
      } catch (xh) {
        return (0, SZ.e)(this, FR)[FR](), await (0, SZ.e)(this, jR)[jR](xh), !1
      }
    }

    function Rn() {
      return this.deps.core.Vhh(0), 1 === this.deps.core.Vhh(1) || ((0, SZ.e)(this, FR)[FR](), this.deps.failed(GZ), !1)
    }

    function nn() {
      (0, SZ.e)(this, ZR)[ZR] && (0, SZ.e)(this, gR)[gR](fh.ed.Prefs, cZ((0, SZ.e)(this, ZR)[ZR].on, (0, SZ.e)(this, ZR)[ZR].seconds)), (0, SZ.e)(this, RR)[RR] && (0, SZ.e)(this, fR)[fR]((0, SZ.e)(this, RR)[RR])
    }

    function Wn() {
      return eZ({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var hh, bh;
          return null !== (hh = null === (bh = (0, SZ.e)(this, ZR)[ZR]) || void 0 === bh ? void 0 : bh.seconds) && void 0 !== hh ? hh : 0
        },
        trapped: () => (0, SZ.e)(this, uZ)[uZ],
        busy: () => (0, SZ.e)(this, mR)[mR](),
        loadInFlight: () => (0, SZ.e)(this, xR)[xR],
        UH: () => (0, SZ.e)(this, bR)[bR],
        unload: () => {
          (0, SZ.e)(this, FR)[FR]()
        },
        load: () => (0, SZ.e)(this, LR)[LR]("recycle")
      })
    }

    function Tn(hh, bh) {
      (0, SZ.e)(this, oR)[oR] ? (0, SZ.e)(this, oR)[oR].push([hh, bh]): (0, SZ.e)(this, eR)[eR](((Bh, xh) => {
        const Vh = Bh.sbh(bh.length);
        0 !== Vh && (new Uint8Array(xh.buffer, Vh, bh.length).set(bh), Bh.command(hh, bh.length))
      }))
    }

    function Hn() {
      (0, SZ.e)(this, VR)[VR]++, (0, SZ.e)(this, vR)[vR] = !1, (0, SZ.e)(this, IR)[IR]("ZW"), (0, SZ.e)(this, tR)[tR].stop(), this.deps.core.Vhh(0), (0, SZ.e)(this, qR)[qR](), (0, SZ.e)(this, uZ)[uZ] || ((0, SZ.e)(this, AZ)[AZ] = null, this.deps.unload()), (0, SZ.e)(this, sR)[sR]()
    }

    function tn() {
      (0, SZ.e)(this, hR)[hR] = !1, this.deps.busyOrModuleChanged()
    }

    function fn() {
      (0, SZ.e)(this, eR)[eR]((hh => {
        hh.free()
      })), (0, SZ.e)(this, MZ)[MZ] = null, (0, SZ.e)(this, EZ)[EZ] = null, (0, SZ.e)(this, HR)[HR] = null
    }

    function Xn() {
      var hh;
      const bh = this.deps.coreBuffer();
      return (null === (hh = (0, SZ.e)(this, WR)[WR]) || void 0 === hh ? void 0 : hh.buffer) !== bh && ((0, SZ.e)(this, WR)[WR] = new Uint8Array(bh)), (0, SZ.e)(this, WR)[WR]
    }

    function Kn() {
      var hh;
      const bh = this.deps.coreBuffer();
      return (null === (hh = (0, SZ.e)(this, TR)[TR]) || void 0 === hh ? void 0 : hh.buffer) !== bh && ((0, SZ.e)(this, TR)[TR] = new Uint32Array(bh, 0, bh.byteLength >>> 2)), (0, SZ.e)(this, TR)[TR]
    }

    function mn(hh) {
      var bh;
      const Bh = hh.buffer;
      return (null === (bh = (0, SZ.e)(this, HR)[HR]) || void 0 === bh ? void 0 : bh.buffer) !== Bh && ((0, SZ.e)(this, HR)[HR] = new Uint8Array(Bh)), (0, SZ.e)(this, HR)[HR]
    }
    async function wn(hh) {
      await this.deps.staleOr(hh, (() => {
        this.deps.failed(GZ)
      }))
    }

    function Cn(hh) {
      const bh = (0, SZ.e)(this, MZ)[MZ],
        Bh = (0, SZ.e)(this, EZ)[EZ];
      if (bh && Bh) return (0, SZ.e)(this, GR)[GR]((() => hh(bh, Bh)))
    }

    function Yn(hh) {
      if (!(0, SZ.e)(this, uZ)[uZ]) try {
        return hh()
      } catch (bh) {
        if (!(0, SZ.e)(this, yR)[yR](bh)) throw bh;
        return
      }
    }

    function Qn(hh) {
      return hh instanceof WebAssembly.RuntimeError && ((0, SZ.e)(this, uZ)[uZ] = !0, (0, SZ.e)(this, MZ)[MZ] = null, (0, SZ.e)(this, EZ)[EZ] = null, (0, SZ.e)(this, HR)[HR] = null, (0, SZ.e)(this, AZ)[AZ] = null, (0, SZ.e)(this, nR)[nR] = null, (0, SZ.e)(this, sR)[sR](), (0, SZ.e)(this, IR)[IR]("trapped"), this.deps.core.Vhh(0), (0, SZ.e)(this, tR)[tR].stop(), this.deps.crash(this.deps.markTrapped(hh)), this.deps.failed(yZ), !0)
    }
    var Ln = Bh(54807);
    const pn = new Map([
      ["skyblock", () => Bh.e(70).then((() => Bh(66040)))]
    ]);

    function dn(hh) {
      const bh = pn.get(hh);
      return bh ? bh().then((() => {
        const bh = (0, Ln.b)(hh);
        if (!bh) throw new Error(`${hh}'s replay hook module registered no hook`);
        return bh
      })) : null
    }
    class In {
      constructor(hh) {
        this.deps = hh, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(hh) {
        if (this.pending.clear(), hh === this.game && null !== this.hook) return void(this.all = !0);
        const bh = ++this.generation;
        this.game = hh, this.hook = null, this.all = !1;
        const Bh = this.deps.loadHook(hh);
        null === Bh || void 0 === Bh || Bh.then((hh => {
          bh === this.generation && (this.hook = hh, this.all = !0)
        }), (hh => {
          bh === this.generation && this.deps.onError(hh)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(hh) {
        null === this.hook || this.all || this.pending.set(hh, !0)
      }
      entityInfoChanged(hh) {
        null === this.hook || this.all || this.pending.has(hh) || this.pending.set(hh, !1)
      }
      flush(hh) {
        const {
          hook: bh
        } = this;
        if (null === bh || !hh || !this.all && 0 === this.pending.size) return;
        const Bh = this.deps.cmd();
        if (null === Bh) return;
        const {
          api: xh
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: hh,
            count: bh
          } = bO(xh, this.ids);
          this.ids = hh;
          for (let Bh = 0; Bh < bh; Bh++) this.pending.set(hh[Bh], !0)
        }
        const Vh = this.ids = BO(this.ids, this.pending.size);
        let kh = 0;
        for (const Rh of this.pending.keys()) Vh[kh++] = Rh;
        const Oh = [],
          vh = xO(xh, Vh, kh, ((hh, bh) => {
            null !== bh && Oh.push({
              serverId: hh,
              info: bh,
              spawned: !0 === this.pending.get(hh)
            })
          }));
        if (vh) {
          this.pending.clear();
          for (const {
              serverId: hh,
              info: xh,
              spawned: Vh
            }
            of Oh) try {
            bh(xh, {
              setFacingTolerance: bh => {
                null === bh && Vh || ik(Bh, hh, bh) || this.pending.set(hh, Vh)
              }
            })
          } catch (Zh) {
            this.deps.onError(Zh)
          }
        }
      }
    }
    var Jn = (0, aZ.e)("bindings"),
      Sn = (0, aZ.e)("module"),
      an = (0, aZ.e)("memory"),
      Nn = (0, aZ.e)("trapped"),
      gn = (0, aZ.e)("generation"),
      Fn = (0, aZ.e)("loading"),
      sn = (0, aZ.e)("lend"),
      qn = (0, aZ.e)("givenUp"),
      zn = (0, aZ.e)("afterSave"),
      cn = (0, aZ.e)("opens"),
      Dn = (0, aZ.e)("saveAskedAt"),
      jn = (0, aZ.e)("unload"),
      en = (0, aZ.e)("dropModule"),
      Gn = (0, aZ.e)("loadFailed"),
      yn = (0, aZ.e)("saveReadsBody"),
      Pn = (0, aZ.e)("command"),
      rn = (0, aZ.e)("call"),
      Un = (0, aZ.e)("guard"),
      An = (0, aZ.e)("trapOn");
    class Mn {
      constructor(hh) {
        this.deps = hh, Object.defineProperty(this, An, {
          value: ko
        }), Object.defineProperty(this, Un, {
          value: Vo
        }), Object.defineProperty(this, rn, {
          value: xo
        }), Object.defineProperty(this, Pn, {
          value: Bo
        }), Object.defineProperty(this, yn, {
          get: bo,
          set: void 0
        }), Object.defineProperty(this, Gn, {
          value: ho
        }), Object.defineProperty(this, en, {
          value: un
        }), Object.defineProperty(this, jn, {
          value: En
        }), Object.defineProperty(this, Jn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Sn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, an, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Nn, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, gn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Fn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, sn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Dn, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, SZ.e)(this, Sn)[Sn] && null === (0, SZ.e)(this, zn)[zn]
      }
      async open(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, SZ.e)(this, Nn)[Nn]) return fh.pd.ModuleTrap;
        let xh = (0, SZ.e)(this, Jn)[Jn];
        if (!xh) {
          const hh = (0, SZ.e)(this, gn)[gn];
          (0, SZ.e)(this, Fn)[Fn]++;
          try {
            xh = await this.deps.load()
          } catch (kh) {
            return (0, SZ.e)(this, Fn)[Fn]--, hh !== (0, SZ.e)(this, gn)[gn] ? "stopped" : (0, SZ.e)(this, Gn)[Gn](kh, bh)
          }
          if ((0, SZ.e)(this, Fn)[Fn]--, hh !== (0, SZ.e)(this, gn)[gn]) return (0, SZ.e)(this, Jn)[Jn] || 0 !== (0, SZ.e)(this, Fn)[Fn] || (0, SZ.e)(this, Nn)[Nn] || this.deps.unload(), "stopped";
          if ((0, SZ.e)(this, Nn)[Nn]) return fh.pd.ModuleTrap;
          const Bh = xh.Whh(),
            Vh = this.deps.core.Thh();
          if (Bh !== Vh) return (0, SZ.e)(this, Gn)[Gn](new Error(`replay port version ${Bh}, the core's ${Vh}`), bh);
          (0, SZ.e)(this, Jn)[Jn] = xh
        }
        if (!(0, SZ.e)(this, Sn)[Sn]) {
          const hh = xh;
          if (!(0, SZ.e)(this, Un)[Un]((() => {
              (0, SZ.e)(this, Sn)[Sn] = new hh.jbh, (0, SZ.e)(this, an)[an] = hh.ebh()
            }))) return fh.pd.ModuleTrap
        }
        let Vh = !1;
        return (0, SZ.e)(this, rn)[rn](((bh, xh) => {
          null !== (0, SZ.e)(this, zn)[zn] && bh.step(0, 0);
          const kh = bh.stage(hh.length);
          0 !== kh && (new Uint8Array(xh.buffer, kh, hh.length).set(hh), bh.open(), null !== Bh && bh.Gbh(Bh), (0, SZ.e)(this, qn)[qn] = (0, SZ.e)(this, sn)[sn], (0, SZ.e)(this, zn)[zn] = null, (0, SZ.e)(this, cn)[cn]++, Vh = !0)
        })) ? Vh ? "opening" : fh.pd.TooLarge : fh.pd.ModuleTrap
      }
      beforeFrame(hh) {
        const bh = (0, SZ.e)(this, Sn)[Sn],
          Bh = (0, SZ.e)(this, an)[an];
        if (!bh || !Bh || null !== (0, SZ.e)(this, zn)[zn]) return;
        const {
          core: xh
        } = this.deps, Vh = xh.nhh(hh);
        if (Vh < 0) return;
        const kh = Math.floor(Vh);
        let Oh, vh;
        try {
          Oh = bh.step(kh, Vh - kh), vh = bh.zbh()
        } catch (Rh) {
          return void(0, SZ.e)(this, An)[An](Rh)
        }
        const Zh = xh.xhh(1, Oh);
        if (0 === Zh) {
          const hh = (0, SZ.e)(this, rn)[rn]((hh => {
            hh.close()
          }));
          if (!hh) return;
          return (0, SZ.e)(this, yn)[yn] ? (0, SZ.e)(this, zn)[zn] = "drop" : (0, SZ.e)(this, en)[en](), void xh.Rhh(fh.pd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Zh, Oh).set(new Uint8Array(Bh.buffer, vh, Oh))
      }
      follow(hh) {
        (0, SZ.e)(this, Pn)[Pn]((bh => {
          bh.Gbh(hh)
        }))
      }
      play() {
        (0, SZ.e)(this, Pn)[Pn]((hh => {
          hh.play()
        }))
      }
      pause() {
        (0, SZ.e)(this, Pn)[Pn]((hh => {
          hh.pause()
        }))
      }
      seek(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, SZ.e)(this, Pn)[Pn]((Bh => {
          Bh.seek(hh, bh)
        }))
      }
      setMark(hh, bh) {
        return (0, SZ.e)(this, Pn)[Pn]((Bh => {
          Bh.Pbh(hh, bh)
        }))
      }
      addKeyframe(hh, bh) {
        return (0, SZ.e)(this, Pn)[Pn]((Bh => {
          Bh.rbh(hh[0], hh[1], hh[2], bh[0], bh[1], bh[2])
        }))
      }
      setKeyframe(hh, bh) {
        return (0, SZ.e)(this, Pn)[Pn]((Bh => {
          Bh.Ubh(hh, bh)
        }))
      }
      moveKeyframe(hh, bh) {
        return (0, SZ.e)(this, Pn)[Pn]((Bh => {
          Bh.Abh(hh, bh)
        }))
      }
      deleteKeyframes(hh, bh) {
        return (0, SZ.e)(this, Pn)[Pn]((Bh => {
          Bh.Mbh(hh, bh)
        }))
      }
      crop(hh, bh) {
        return null === (0, SZ.e)(this, sn)[sn] && (0, SZ.e)(this, Pn)[Pn]((Bh => {
          Bh.crop(hh, bh)
        }))
      }
      beginSave() {
        const hh = (0, SZ.e)(this, Dn)[Dn];
        if ((0, SZ.e)(this, Dn)[Dn] = null, null !== hh && hh !== (0, SZ.e)(this, cn)[cn]) return null;
        let bh = 0,
          Bh = null;
        if ((0, SZ.e)(this, rn)[rn](((hh, xh) => {
            bh = hh.save(), 0 !== bh && (Bh = new Uint8Array(xh.buffer, hh.Ebh(), hh.ubh()).slice())
          })), 0 === bh || !Bh) return null;
        const xh = {
          headLen: bh,
          editState: Bh,
          givenUp: () => (0, SZ.e)(this, qn)[qn] === xh,
          head: (hh, bh) => {
            if ((0, SZ.e)(this, sn)[sn] !== xh || !(0, SZ.e)(this, yn)[yn]) return null;
            let Bh = null;
            return (0, SZ.e)(this, rn)[rn](((xh, Vh) => {
              const kh = xh.hBh();
              0 !== kh && hh >= 0 && bh >= 0 && hh + bh <= kh && (Bh = new Uint8Array(Vh.buffer, xh.bBh() + hh, bh))
            })), Bh
          },
          end: () => {
            if ((0, SZ.e)(this, sn)[sn] !== xh) return;
            (0, SZ.e)(this, sn)[sn] = null, (0, SZ.e)(this, qn)[qn] = null, (0, SZ.e)(this, rn)[rn]((hh => {
              hh.BBh()
            }));
            const hh = (0, SZ.e)(this, zn)[zn];
            (0, SZ.e)(this, zn)[zn] = null, "unload" === hh ? (0, SZ.e)(this, jn)[jn]() : "drop" === hh && (0, SZ.e)(this, en)[en]()
          }
        };
        return (0, SZ.e)(this, sn)[sn] = xh, xh
      }
      askSave() {
        (0, SZ.e)(this, Dn)[Dn] = (0, SZ.e)(this, cn)[cn]
      }
      setSpeed(hh) {
        (0, SZ.e)(this, Pn)[Pn]((bh => {
          bh.xBh(hh)
        }))
      }
      setCameraMode(hh) {
        (0, SZ.e)(this, Pn)[Pn]((bh => {
          bh.VBh(hh)
        }))
      }
      close() {
        (0, SZ.e)(this, Pn)[Pn]((hh => {
          hh.close()
        }))
      }
      stop() {
        (0, SZ.e)(this, gn)[gn]++, (0, SZ.e)(this, yn)[yn] && ((0, SZ.e)(this, rn)[rn]((hh => {
          hh.close()
        })), (0, SZ.e)(this, Sn)[Sn]) ? (0, SZ.e)(this, zn)[zn] = "unload" : (0, SZ.e)(this, jn)[jn]()
      }
    }

    function En() {
      (0, SZ.e)(this, en)[en](), (0, SZ.e)(this, Nn)[Nn] || ((0, SZ.e)(this, Jn)[Jn] = null, this.deps.unload())
    }

    function un() {
      (0, SZ.e)(this, rn)[rn]((hh => {
        hh.free()
      })), (0, SZ.e)(this, Sn)[Sn] = null, (0, SZ.e)(this, an)[an] = null
    }
    async function ho(hh, bh) {
      return await this.deps.staleOr(hh, (() => {}), {
        beforeReload: bh
      }) ? "reloading" : fh.pd.ModuleLoad
    }

    function bo() {
      return null !== (0, SZ.e)(this, sn)[sn] && (0, SZ.e)(this, qn)[qn] !== (0, SZ.e)(this, sn)[sn]
    }

    function Bo(hh) {
      return null === (0, SZ.e)(this, zn)[zn] && (0, SZ.e)(this, rn)[rn](hh)
    }

    function xo(hh) {
      const bh = (0, SZ.e)(this, Sn)[Sn],
        Bh = (0, SZ.e)(this, an)[an];
      return !(!bh || !Bh) && (0, SZ.e)(this, Un)[Un]((() => {
        hh(bh, Bh)
      }))
    }

    function Vo(hh) {
      if ((0, SZ.e)(this, Nn)[Nn]) return !1;
      try {
        return hh(), !0
      } catch (bh) {
        return (0, SZ.e)(this, An)[An](bh), !1
      }
    }

    function ko(hh) {
      if (!(hh instanceof WebAssembly.RuntimeError)) throw hh;
      (0, SZ.e)(this, Nn)[Nn] = !0, (0, SZ.e)(this, Sn)[Sn] = null, (0, SZ.e)(this, an)[an] = null, (0, SZ.e)(this, Jn)[Jn] = null, this.deps.crash(this.deps.markTrapped(hh)), this.deps.core.Rhh(fh.pd.ModuleTrap)
    }
    var Oo = Bh(10093),
      vo = Bh(44833);
    const Zo = "[bloxd-wasm-client]";
    const Ro = String(vZ);

    function no(hh) {
      return null === hh || hh === Ro ? void 0 : hh
    }

    function oo(hh) {
      var bh, Bh, xh, Vh, kh, Oh, vh;
      switch (hh.what) {
        case fh.xd.FlyingText: {
          let bh;
          try {
            bh = JSON.parse(hh.contentJson)
          } catch (Rh) {
            return void console.warn(`${Zo} a replay's flying text isn't JSON`, Rh)
          }
          Zh.i.OW("forceFlyingMiddleMessage", {
            content: bh,
            Vx: hh.Vx,
            angle: hh.angle,
            kx: hh.kx
          });
          break
        }
        case fh.xd.PlayerKilled:
          (0, vo.e)({
            kind: "killed",
            body: {
              deadEId: null !== (bh = no(hh.dead)) && void 0 !== bh ? bh : "",
              killerEId: no(hh.killer),
              withItem: null !== (Bh = hh.withItem) && void 0 !== Bh ? Bh : "",
              killstreak: hh.killstreak
            }
          });
          break;
        case fh.xd.Killfeed:
          (0, vo.e)({
            kind: "custom",
            body: {
              killer: {
                eId: no(hh.killerId),
                name: null !== (xh = hh.killerName) && void 0 !== xh ? xh : void 0,
                colour: null !== (Vh = hh.killerColour) && void 0 !== Vh ? Vh : void 0
              },
              victim: {
                eId: no(hh.victimId),
                name: null !== (kh = hh.victimName) && void 0 !== kh ? kh : void 0,
                colour: null !== (Oh = hh.victimColour) && void 0 !== Oh ? Oh : void 0
              },
              withItem: null !== (vh = hh.withItem) && void 0 !== vh ? vh : ""
            }
          })
      }
    }
    const Wo = "[bloxd-wasm-client]";

    function To(hh) {
      if (void 0 === hh || null === hh || "" === hh) return null;
      const bh = Number(hh);
      return Number.isInteger(bh) && bh > vZ && bh <= 2147483647 ? bh : null
    }

    function Ho(hh) {
      return {
        id: To(hh.eId),
        name: "string" === typeof hh.name ? hh.name : null,
        colour: "string" === typeof hh.colour ? hh.colour : null
      }
    }

    function to(hh) {
      const bh = (0, XZ.f)(RO.Mc.PlayerKilled, (bh => {
          var Bh, xh;
          const Vh = (0, fZ.f)(bh);
          if (!(0, fZ.b)(Vh)) return;
          const {
            deadEId: kh,
            killerEId: Oh,
            withItem: vh,
            killstreak: Zh
          } = Vh;
          hh.recordPlayerKilled(null !== (Bh = To(kh)) && void 0 !== Bh ? Bh : vZ, null !== (xh = To(Oh)) && void 0 !== xh ? xh : vZ, "number" === typeof Zh ? Zh : 0, "string" === typeof vh ? vh : "")
        })),
        Bh = (0, XZ.f)(RO.Mc.CustomKillfeed, (bh => {
          const Bh = (0, fZ.f)(bh);
          if (!(0, fZ.b)(Bh) || !(0, fZ.b)(Bh.killer) || !(0, fZ.b)(Bh.victim)) return;
          const {
            killer: xh,
            victim: Vh,
            withItem: kh
          } = Bh;
          hh.recordKillfeed(Ho(xh), Ho(Vh), "string" === typeof kh ? kh : null)
        }));
      return () => {
        bh(), Bh()
      }
    }

    function fo(hh) {
      let bh = null;
      const Bh = () => {
        const {
          enableClipping: Bh,
          clipDurationSeconds: xh
        } = Gx.d.get("clientEscMenuOptions"), Vh = `${Bh}:${xh}`;
        Vh !== bh && (bh = Vh, hh.recorder.setPrefs(Bh, xh))
      };
      return Bh(), (0, Zh.m)("appManagerUpdated|clientEscMenuOptions", Bh)
    }

    function Xo(hh) {
      return !0 === hh.get("canRecordReplays")
    }

    function Ko(hh) {
      return !1 === hh.get("canRecordReplays")
    }
    const mo = "replayModule",
      wo = "recorderModule",
      Co = 64 << 20;

    function io(hh, bh, Bh) {
      return function() {
        return hh.isStopped ? Bh : bh(...arguments)
      }
    }
    const Yo = {
      open: () => Promise.reject(new Error(Av.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Qo() {
      return Bh.e(92).then((() => Bh(66016)))
    }

    function Lo(hh) {
      (0, Av.j)({
        text: hh,
        type: "Error"
      })
    }
    class po {
      constructor(hh) {
        this.deps = hh, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: bh,
          api: xh,
          core: Vh
        } = hh, kh = () => hh.memory().buffer, vh = () => bh.isStopped ? null : bh.rings.cmd, Zh = io(bh, ((hh, bh) => Vh.xhh(hh, bh)), 0), Rh = () => Vh.Thh();
        let nh = null;
        this.replay = new Mn({
          core: {
            nhh: io(bh, (hh => Vh.nhh(hh)), -1),
            xhh: Zh,
            Thh: Rh,
            Rhh: io(bh, (hh => {
              Vh.Rhh(hh)
            }), void 0)
          },
          coreBuffer: kh,
          load: async () => (nh = await Bh.e(93).then((() => Bh(66033))), nh.loadReplayModule()),
          unload: () => {
            var hh;
            null === (hh = nh) || void 0 === hh || hh.unloadReplayModule()
          },
          markTrapped: hh => nh ? nh.markReplayTrapped(hh) : new Error(String(hh)),
          staleOr: (bh, Bh, xh) => hh.staleOr(mo, bh, Bh, xh),
          crash: bh => {
            hh.reportFault(mo, bh)
          }
        });
        let oh = null;
        const Wh = () => {
          var hh, bh;
          return null !== (hh = null === (bh = oh) || void 0 === bh ? void 0 : bh.recorderMemoryBytes()) && void 0 !== hh ? hh : 0
        };
        this.recorder = new PR({
          core: {
            Vhh: io(bh, (hh => Vh.Vhh(hh)), 0),
            khh: io(bh, (hh => Vh.khh(hh)), 0),
            xhh: Zh,
            Thh: Rh
          },
          coreCommand: (hh, bh) => {
            var Bh, xh;
            return null !== (Bh = null === (xh = vh()) || void 0 === xh ? void 0 : xh.writeCmd(hh, 0, bh)) && void 0 !== Bh && Bh
          },
          coreBuffer: kh,
          load: async () => (oh = await Qo(), oh.loadRecorderModule()),
          prefetch: () => {
            Qo().then((hh => hh.prefetchRecorderModule())).catch((hh => {
              console.warn(`${Wo} the recorder module didn't prefetch, so a save loads it:`, hh)
            }))
          },
          unload: () => {
            var hh;
            null === (hh = oh) || void 0 === hh || hh.unloadRecorderModule()
          },
          markTrapped: hh => oh ? oh.markRecorderTrapped(hh) : new Error(String(hh)),
          memoryBytes: Wh,
          staleOr: (bh, Bh) => hh.staleOr(wo, bh, Bh),
          crash: bh => {
            hh.reportFault(wo, bh)
          },
          allowed: () => Xo(hh.options),
          loadsAhead: () => !Ko(hh.options) && (0, uv.d)(),
          loaded: (hh, bh, Bh) => {
            (0, Pv.Z)({
              cause: hh,
              phase: bh,
              ms: Bh
            })
          },
          failed: hh => {
            this.runtime.recorder.stopped(), Lo(hh)
          },
          events: (hh, bh) => {
            this.runtime.recorderEvents(hh, bh)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Lo,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            th()
          }
        });
        const Th = new OZ({
          core: {
            dhh: io(bh, (hh => Vh.dhh(hh)), 0),
            vhh: io(bh, (() => {
              Vh.vhh()
            }), void 0),
            aH: io(bh, (() => Vh.aH()), 0),
            ohh: io(bh, (() => Vh.ohh()), 0)
          },
          buffer: kh,
          apiView: () => xh.apiView,
          cmd: vh,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new In({
          api: xh,
          cmd: vh,
          loadHook: dn,
          onError: hh => {
            console.warn(`${Wo} the recorded game's replay hooks:`, hh)
          }
        });
        let Hh = null;
        const th = () => {
            var hh;
            const bh = (0, hZ.g)(fh.recorder.current, this.recorder.busy, Wh()),
              Bh = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.recState) && void 0 !== hh ? hh : null;
            Bh !== Hh && (Hh = Bh, (0, Ev.Z)())
          },
          fh = new tZ({
            client: Th,
            buffer: kh,
            setHoldDraws: hh => {
              bh.setHoldDraws(hh)
            },
            notify: Av.j,
            onRecorderState: () => {
              var hh;
              null === (hh = (0, hZ.o)()) || void 0 === hh || hh.recorderChanged(), th()
            },
            onViewerChange: () => {
              var hh;
              null === (hh = (0, hZ.o)()) || void 0 === hh || hh.viewerChanged()
            },
            onReplayOption: bh => {
              ! function(hh, bh) {
                var Bh, xh;
                const Vh = RO.Ob[bh.key];
                if (void 0 === Vh) return;
                let kh = null !== (Bh = bh.value) && void 0 !== Bh ? Bh : JSON.parse(JSON.stringify(null !== (xh = Oo.e[Vh]) && void 0 !== xh ? xh : null));
                if (null !== bh.value && bh.key < RO.tc.Environment && "string" === typeof kh) try {
                  kh = JSON.parse(kh)
                } catch (Oh) {
                  return void console.warn(`${Zo} a replay's ${Vh} isn't JSON`, Oh)
                }
                hh.applyNewClientOptions({
                  [Vh]: kh
                })
              }(hh.options, bh)
            },
            onReplayUiEvent: oo,
            onReplayOpened: bh => {
              this.entityHooks.opened((0, Oh.wb)(bh)), hh.replayShaderPack(bh)
            },
            meshPending: () => {
              var hh, Bh;
              return null !== (hh = null === (Bh = bh.lastHeader) || void 0 === Bh ? void 0 : Bh.renderPending) && void 0 !== hh ? hh : 0
            },
            viewerOpen: Mv.c,
            download: hh => {
              (0, rv.g)(hh)
            },
            canDownload: rv.f
          });
        this.runtime = fh, xh.replay = fh.sink, (0, hZ.y)(fh, {
          memoryBytes: Wh,
          busy: () => this.recorder.busy
        });
        const Xh = new wZ({
          live: () => {
            var hh;
            return !bh.isStopped && !0 === (null === (hh = fh.currentViewer) || void 0 === hh ? void 0 : hh.inPlayback)
          },
          cmd: vh,
          dragScale: IZ
        });
        var Kh, mh, wh;
        this.freecam = Xh, (0, hZ.w)(Xh), this.recordedOptions = function(hh, bh) {
          const Bh = RO.Ob,
            xh = Bh.map(((Bh, xh) => bh.subscribe(Bh, (bh => {
              hh.setOption(xh, bh)
            }))));
          return {
            sendAll() {
              hh.setAllOptions(Bh.map((hh => bh.get(hh))))
            },
            stop() {
              for (const hh of xh) hh()
            }
          }
        }(fh.recorder, hh.options), this.stops = [(0, wO.l)((hh => {
          Xh.flush();
          try {
            this.replay.beforeFrame(hh)
          } catch (bh) {
            this.deps.reportFault("replayFrame", bh)
          }
        })), (0, wO.u)(((hh, bh) => {
          try {
            this.recorder.afterFrame(), bh && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Bh) {
            this.deps.reportFault("recorderFrame", Bh)
          }
          try {
            fh.afterFrame(hh)
          } catch (Bh) {
            this.deps.reportFault("replayRuntime", Bh)
          }
        })), fo(fh), (Kh = hh.options, mh = () => {
          this.recorder.gateOpened()
        }, wh = () => {
          this.recorder.gateClosed()
        }, Kh.subscribe("canRecordReplays", (() => {
          Xo(Kh) ? mh() : Ko(Kh) && wh()
        }))), () => {
          this.recordedOptions.stop()
        }, to(fh.recorder), (0, KZ.i)((hh => {
          let {
            action: bh,
            down: Bh
          } = hh;
          var xh;
          Bh && (null === (xh = (0, hZ.o)()) || void 0 === xh || xh.keyDown(bh))
        }))];
        const lh = () => {
          const hh = fh.currentViewer;
          return !0 === (null === hh || void 0 === hh ? void 0 : hh.isOpen) ? hh : null
        };
        (0, Uv.h)({
          open: (hh, bh) => this.open(hh, bh),
          replayKey: () => {
            var hh, bh;
            return null !== (hh = null === (bh = lh()) || void 0 === bh ? void 0 : bh.id) && void 0 !== hh ? hh : null
          },
          maxBytes: Co,
          saveRefusal: () => {
            var hh, bh;
            return null !== (hh = null === (bh = lh()) || void 0 === bh ? void 0 : bh.saveRefusal) && void 0 !== hh ? hh : null
          },
          encode: () => {
            var hh, bh;
            return null !== (hh = null === (bh = lh()) || void 0 === bh ? void 0 : bh.save()) && void 0 !== hh ? hh : Promise.resolve(null)
          },
          fileHandle: () => {
            var hh, bh;
            return null !== (hh = null === (bh = fh.currentViewer) || void 0 === bh ? void 0 : bh.fileHandle) && void 0 !== hh ? hh : null
          },
          markSaved: (hh, bh) => {
            var Bh;
            null === (Bh = fh.currentViewer) || void 0 === Bh || Bh.markSaved(hh, bh)
          }
        })
      }
      netEvent(hh) {
        if ("connection" === hh.type)
          if (hh.phase === fh.T.Activated) {
            this.activeConn = hh.conn;
            const bh = this.deps.sessionInfo(hh.conn);
            null !== bh && (this.runtime.activated({
              lobbyType: (0, Sh.k)(bh.lobbyName),
              gameNameWithVariation: bh.gameNameWithVariation,
              lobbyName: bh.lobbyName
            }), this.recordedOptions.sendAll())
          } else hh.phase !== fh.T.Left && hh.phase !== fh.T.Closed || hh.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const hh of this.stops) hh();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, hZ.s)() === this.runtime && (0, hZ.y)(null), (0, hZ.p)() === this.freecam && (0, hZ.w)(null), (0, Uv.h)(Yo), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(hh, bh) {
        const {
          running: Bh
        } = this.deps;
        if (Bh.isStopped) throw new Error(Av.d.coreStopped.text);
        if (hh.byteLength > Co) throw new Error(Av.d.cantOpen.text);
        const xh = performance.now();
        let Vh;
        try {
          Vh = await async function(hh) {
            const bh = await hh.loadViewer();
            return bh.inPlayback || (0, wO.B)().leaveGame(null), bh
          }(this.runtime)
        } catch (kh) {
          throw console.warn(`${Wo} the replay viewer didn't load`, kh), new Error(Av.d.viewerLoadFailed.text)
        }
        if (Bh.isStopped) throw new Error(Av.d.coreStopped.text);
        await Vh.open(hh, bh), (0, Pv.$)(performance.now() - xh)
      }
    }
    var Io = Bh(42067),
      Jo = Bh(42162),
      So = Bh(44682),
      ao = Bh(44781),
      No = Bh(4039),
      go = Bh(44712);
    class Fo extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class so extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${So.d} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function qo(hh) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const bh = URL.createObjectURL(new Blob([hh], {
        type: "text/javascript"
      }));
      let Bh;
      try {
        Bh = new Worker(bh)
      } catch (xh) {
        throw URL.revokeObjectURL(bh), xh
      }
      return {
        worker: Bh,
        stop: () => {
          Bh.terminate(), URL.revokeObjectURL(bh)
        }
      }
    }
    const zo = new class {
        constructor() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qo;
          this.start = hh, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(hh, bh) {
          return new Promise(((Bh, xh) => {
            let Vh;
            try {
              var kh;
              Vh = null !== (kh = this.running) && void 0 !== kh ? kh : this.started()
            } catch (Zh) {
              return void xh(Zh)
            }
            const Oh = this.nextJob++;
            this.jobs.set(Oh, {
              resolve: Bh,
              reject: xh
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const vh = hh.slice();
            Vh.worker.postMessage({
              job: Oh,
              png: vh.buffer,
              maxSide: bh
            }, [vh.buffer])
          }))
        }
        started() {
          const hh = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return hh.worker.onmessage = hh => {
            this.answered(hh.data)
          }, hh.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, hh.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = hh, hh
        }
        answered(hh) {
          const bh = null !== hh && void 0 !== hh ? hh : {},
            Bh = "number" === typeof bh.job ? this.jobs.get(bh.job) : void 0;
          if (void 0 === Bh) return;
          this.jobs.delete(bh.job);
          const {
            width: xh,
            height: Vh,
            texels: kh
          } = bh;
          "number" === typeof xh && "number" === typeof Vh && kh instanceof Uint8Array && kh.length === xh * Vh && xh > 0 ? Bh.resolve({
            texels: kh,
            width: xh,
            height: Vh
          }) : Bh.reject(new Error("string" === typeof bh.error ? bh.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(hh) {
          const bh = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const Bh = [...this.jobs.values()];
          this.jobs.clear();
          for (const xh of Bh) xh.reject(null !== hh && void 0 !== hh ? hh : new Error("the R8 texels worker stopped"));
          null === bh || void 0 === bh || bh.stop()
        }
      },
      co = {
        takes: So.E,
        decode: (hh, bh) => zo.decode(hh, bh),
        register: hh => {
          let {
            texels: bh,
            width: Bh,
            height: xh
          } = hh;
          return (0, So.x)(bh, Bh, xh)
        }
      },
      Do = new Set;

    function jo(hh, bh) {
      const Bh = bh instanceof Error ? bh.message : String(bh);
      !Do.has(Bh) && Do.size < 4 && (Do.add(Bh), console.warn(`skyTexels: ${hh} didn't decode to R8 texels; the stars load as bitmaps`, bh))
    }
    const eo = [1e3, 3e3, 9e3];
    class Go {
      constructor(hh) {
        this.host = hh, this.sets = new Map, this.table = [], this.generation = 0, this.UH = !1
      }
      onEvent(hh) {
        const bh = function(hh) {
          if (hh.byteLength !== fh.Cd) return null;
          const bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
          return {
            want: bh.getUint16(0, !0),
            release: bh.getUint16(2, !0)
          }
        }(hh);
        bh && !this.UH && (bh.release !== fh.Ed && this.release(bh.release), bh.want !== fh.Ed && this.want(bh.want))
      }
      reset(hh) {
        if (!this.UH) {
          for (const [hh, bh] of this.sets) "ready" === bh.state && this.releaseAll(bh.distinct), this.sets.delete(hh);
          this.table = hh, this.generation++
        }
      }
      dispose() {
        if (this.UH) return;
        this.UH = !0, this.generation++, this.table = [];
        const hh = [...this.sets.values()];
        this.sets.clear();
        let bh = null;
        for (const xh of hh)
          for (const hh of "ready" === xh.state ? xh.distinct : []) try {
            this.host.f6(hh)
          } catch (Bh) {
            bh ??= {
              error: Bh
            }
          }
        if (bh) throw bh.error
      }
      isReady(hh) {
        var bh;
        return "ready" === (null === (bh = this.sets.get(hh)) || void 0 === bh ? void 0 : bh.state)
      }
      want(hh) {
        const bh = this.sets.get(hh);
        if ("loading" === (null === bh || void 0 === bh ? void 0 : bh.state)) return bh.wanted = !0, void this.capAnswer(hh, bh);
        if ("ready" === (null === bh || void 0 === bh ? void 0 : bh.state)) return void this.host.sendReady(Po(hh, bh.images, bh.size));
        const Bh = this.table[hh];
        if (!Bh || 1 !== Bh.urls.length && Bh.urls.length !== RO.Hc.CubeFaces) return this.host.sendReady(ro(hh)), void this.host.onLoadFailed(hh, "", new Error(`no image set ${hh}`));
        const xh = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(hh, xh), this.load(hh, Bh, xh, this.generation, 0), this.capAnswer(hh, xh)
      }
      capAnswer(hh, bh) {
        this.host.wait(4e3, (() => {
          this.sets.get(hh) === bh && bh.wanted && this.host.sendReady(ro(hh))
        }))
      }
      load(hh, bh, Bh, xh, Vh) {
        const kh = [...new Set(bh.urls)];
        Promise.allSettled(kh.map((hh => this.host.loadImage(hh, bh)))).then((Oh => {
          const vh = Oh.flatMap((hh => "fulfilled" === hh.status ? [hh.value] : [])),
            Zh = xh === this.generation && this.sets.get(hh) === Bh,
            Rh = Oh.findIndex((hh => "rejected" === hh.status));
          if (!Zh || !Bh.wanted) return this.UH ? void this.releaseAfterDispose(vh.map(yo)) : (this.releaseAll(vh.map(yo)), void(Zh && this.sets.delete(hh)));
          Rh < 0 ? this.loaded(hh, bh, kh, vh) : (this.releaseAll(vh.map(yo)), this.host.sendReady(ro(hh)), Vh < eo.length ? this.host.wait(eo[Vh], (() => {
            xh === this.generation && this.sets.get(hh) === Bh && (Bh.wanted ? this.load(hh, bh, Bh, xh, Vh + 1) : this.sets.delete(hh))
          })) : (this.sets.delete(hh), this.host.onLoadFailed(hh, kh[Rh], Oh[Rh].reason)))
        }))
      }
      loaded(hh, bh, Bh, xh) {
        const [Vh] = xh, kh = [Vh.width, Vh.height], Oh = xh.every((hh => hh.width === kh[0] && hh.height === kh[1])), vh = bh.urls.length === RO.Hc.CubeFaces;
        if (!Oh || kh[0] <= 0 || kh[1] <= 0 || kh[0] > 65535 || kh[1] > 65535 || vh && kh[0] !== kh[1]) {
          this.releaseAll(xh.map(yo)), this.sets.delete(hh), this.host.sendReady(ro(hh));
          const Bh = xh.map((hh => `${hh.width}x${hh.height}`));
          return void this.host.onLoadFailed(hh, bh.urls[0], new Error(`set ${hh}'s images can't make its texture: ${Bh.join(", ")}`))
        }
        const Zh = bh.urls.map((hh => xh[Bh.indexOf(hh)].id)),
          Rh = xh.map(yo);
        this.sets.set(hh, {
          state: "ready",
          images: Zh,
          distinct: Rh,
          size: kh
        }), this.host.sendReady(Po(hh, Zh, kh))
      }
      release(hh) {
        const bh = this.sets.get(hh);
        "loading" === (null === bh || void 0 === bh ? void 0 : bh.state) ? bh.wanted = !1: "ready" === (null === bh || void 0 === bh ? void 0 : bh.state) && (this.releaseAll(bh.distinct), this.sets.delete(hh))
      }
      releaseAll(hh) {
        for (const bh of hh) this.host.f6(bh)
      }
      releaseAfterDispose(hh) {
        for (const bh of hh) try {
          this.host.f6(bh)
        } catch {}
      }
    }

    function yo(hh) {
      return hh.id
    }

    function Po(hh, bh, Bh) {
      const xh = new Uint8Array(RO.Hc.SkyImagesReadyBytes),
        Vh = new DataView(xh.buffer);
      return Vh.setUint16(0, hh, !0), Vh.setUint16(2, bh.length, !0), Vh.setUint16(4, Bh[0], !0), Vh.setUint16(6, Bh[1], !0), bh.slice(0, RO.Hc.CubeFaces).forEach(((hh, bh) => {
        Vh.setUint32(8 + 4 * bh, hh, !0)
      })), xh
    }

    function ro(hh) {
      const bh = new Uint8Array(RO.Hc.SkyImagesReadyBytes),
        Bh = new DataView(bh.buffer);
      return Bh.setUint16(0, hh, !0), Bh.setUint16(2, RO.Hc.Failed, !0), bh
    }
    const Uo = new class {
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
      request(hh, bh) {
        let {
          downloads: Bh = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((xh, Vh) => {
          const kh = {
              resolve: xh,
              reject: Vh
            },
            Oh = this.byKey.get(hh);
          if (void 0 !== Oh) {
            var vh;
            const bh = Oh.request,
              xh = Bh && (null !== (vh = this.olderByKey.get(hh)) && void 0 !== vh ? vh : 0) >= 1;
            if ("waiting" === Oh.state || "running" === Oh.state || xh) return Oh.request = kh, void(null === bh || void 0 === bh || bh.reject(new Fo));
            Oh.request = null, Oh.older = !0, this.countOlder(hh, 1), null === bh || void 0 === bh || bh.reject(new Fo)
          }
          const Zh = {
            key: hh,
            state: "waiting",
            make: bh,
            request: kh,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(hh, Zh), this.waiting.push(Zh), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(hh) {
        let bh;
        hh.state = "running", this.inSlots.add(hh), hh.slotTimer = setTimeout((() => {
          hh.slotTimer = null, hh.state = "overdue", this.freeOverdueSlots()
        }), go.e), hh.abandonTimer = setTimeout((() => {
          hh.abandonTimer = null, this.leave(hh), hh.state = "abandoned";
          const bh = hh.request;
          hh.request = null, null === bh || void 0 === bh || bh.reject(new so), this.freeOverdueSlots()
        }), So.d);
        try {
          bh = hh.make()
        } catch (Bh) {
          bh = Promise.reject(Bh)
        }
        bh.then((bh => {
          this.settle(hh, bh, null)
        }), (bh => {
          this.settle(hh, null, bh)
        }))
      }
      leave(hh) {
        this.inSlots.delete(hh), "hung" === hh.state && this.hung--
      }
      countOlder(hh, bh) {
        var Bh;
        const xh = (null !== (Bh = this.olderByKey.get(hh)) && void 0 !== Bh ? Bh : 0) + bh;
        xh > 0 ? this.olderByKey.set(hh, xh) : this.olderByKey.delete(hh)
      }
      freeOverdueSlots() {
        for (const hh of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === hh.state && (this.inSlots.delete(hh), hh.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(hh, bh, Bh) {
        for (const kh of [hh.slotTimer, hh.abandonTimer]) null !== kh && clearTimeout(kh);
        hh.slotTimer = null, hh.abandonTimer = null, this.leave(hh), hh.older && this.countOlder(hh.key, -1);
        const xh = this.byKey.get(hh.key);
        xh === hh && this.byKey.delete(hh.key);
        const Vh = hh.request;
        if (hh.request = null, null === bh) null === Vh || void 0 === Vh || Vh.reject(Bh);
        else if (null !== Vh) Vh.resolve(bh);
        else if (void 0 !== xh && xh !== hh && null !== xh.request) {
          const Bh = xh.request;
          xh.request = null, "waiting" === xh.state && (this.waiting.splice(this.waiting.indexOf(xh), 1), this.byKey.delete(hh.key)), Bh.resolve(bh)
        } else bh.close();
        this.freeOverdueSlots()
      }
    };
    async function Ao(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : co;
      const {
        orientation: xh
      } = bh;
      let Vh, kh;
      try {
        Vh = await (0, No.I)(hh)
      } catch (vh) {
        throw new So.e("fetch", hh, {
          cause: vh
        })
      }
      if (!0 === bh.r8 && "none" === xh && Bh.takes()) {
        const bh = await async function(hh, bh, Bh, xh) {
          let Vh;
          try {
            Vh = await xh.decode(hh, Bh)
          } catch (Oh) {
            return jo(bh, Oh), null
          }
          const kh = xh.register(Vh);
          return null === kh ? (jo(bh, new Error("the renderer no longer takes R8 texels")), null) : {
            id: kh,
            width: Vh.width,
            height: Vh.height
          }
        }(Vh, hh, 1024, Bh);
        if (null !== bh) return bh
      }
      try {
        kh = await Uo.request({}, (() => Eo(Vh, xh)))
      } catch (vh) {
        throw new So.e("decode", hh, {
          cause: vh
        })
      }
      const Oh = Vh.byteLength <= kh.width * kh.height * 4 ? Vh : null;
      return {
        id: (0, So.v)(kh, null !== Oh && void 0 !== Oh ? Oh : new Uint8Array(0), Mo(Oh, hh, xh), hh),
        width: kh.width,
        height: kh.height
      }
    }

    function Mo(hh, bh, Bh) {
      const xh = {};
      return () => Uo.request(xh, (async () => Eo(null !== hh && void 0 !== hh ? hh : await (0, No.I)(bh), Bh)), {
        downloads: null === hh
      })
    }
    async function Eo(hh, bh) {
      const Bh = new Blob([hh.slice()]);
      let xh = await createImageBitmap(Bh, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: bh
      });
      const Vh = 1024 / Math.max(xh.width, xh.height);
      if (Vh < 1) {
        const hh = xh;
        try {
          xh = await createImageBitmap(hh, {
            resizeWidth: Math.max(1, Math.round(hh.width * Vh)),
            resizeHeight: Math.max(1, Math.round(hh.height * Vh)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          hh.close()
        }
      }
      return xh
    }
    var uo = Bh(3065),
      hW = Bh(39388),
      bW = (Bh(946), Bh(6490));
    const BW = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function xW(hh) {
      return hh.map((hh => hh.replace(BW, "/textures/skyBoxes/$1/1024/$2")))
    }
    const VW = uo.g.length,
      kW = new Set([...uo.g, "earth"]);

    function OW(hh) {
      const bh = [],
        Bh = [],
        xh = (hh, xh) => {
          if ("custom" === xh.type) {
            Bh.push({
              id: hh,
              kind: RO.Hc.KindCustom,
              set: bh.length,
              earth: null
            });
            const Vh = [xh.px, xh.py, xh.pz, xh.nx, xh.ny, xh.nz];
            bh.push({
              urls: xW(Vh),
              orientation: "none"
            })
          } else Bh.push({
            id: hh,
            kind: RO.Hc.KindEarth,
            set: 0,
            earth: xh
          })
        };
      uo.g.forEach(((bh, Bh) => {
        var Vh;
        xh(Bh, null !== (Vh = vW(hh[bh])) && void 0 !== Vh ? Vh : hW.j[bh])
      }));
      const Vh = vW(hh.earth);
      "earth" === (null === Vh || void 0 === Vh ? void 0 : Vh.type) && xh(VW, Vh);
      const kh = new TextEncoder,
        Oh = [],
        vh = [];
      for (const [Th, Hh] of Object.entries(hh)) {
        const hh = kW.has(Th) ? null : vW(Hh);
        if (null === hh) continue;
        const bh = kh.encode(Th);
        bh.length > 255 ? vh.push(`Ignoring texture pack skybox ${Th}, whose name is over 255 bytes`) : Oh.length === RO.Hc.MaxAdded ? vh.push(`Ignoring texture pack skybox ${Th}, past the ${RO.Hc.MaxAdded} skies a pack can add`) : (Oh.push(bh), xh(RO.Hc.AddedId, hh))
      }
      const Zh = bh.length;
      bh.push({
        urls: hW.c.map((hh => hW.d + hh)),
        orientation: "none",
        r8: !0
      }), bh.push({
        urls: [hW.g],
        orientation: "flipY"
      }), bh.push({
        urls: [hW.b],
        orientation: "flipY"
      });
      const Rh = RO.Hc.SkyTableHeaderBytes + Bh.length * RO.Hc.SkyTableEntryBytes,
        nh = new Uint8Array(Rh + Oh.reduce(((hh, bh) => hh + 1 + bh.length), 0)),
        oh = new DataView(nh.buffer);
      oh.setUint16(0, Zh, !0), oh.setUint16(2, Zh + 1, !0), oh.setUint16(4, Zh + 2, !0), oh.setUint16(6, Bh.length, !0), Bh.forEach(((hh, bh) => {
        const Bh = RO.Hc.SkyTableHeaderBytes + bh * RO.Hc.SkyTableEntryBytes;
        oh.setUint16(Bh, hh.id, !0), oh.setUint8(Bh + 2, hh.kind);
        const xh = Bh + 4;
        hh.earth ? function(hh, bh, Bh) {
          const xh = hh;
          let Vh = 0,
            kh = 0;
          for (const [Oh, vh] of ZW) {
            const hh = xh[Oh];
            "number" === typeof hh && Number.isFinite(hh) && (bh.setFloat32(Bh + 4 * vh, hh, !0), Vh |= 1 << vh)
          }
          for (const [Oh, vh, Zh] of RW) {
            const hh = xh[Oh];
            Array.isArray(hh) && 3 === hh.length && hh.every((hh => "number" === typeof hh && Number.isFinite(hh))) && (hh.forEach(((hh, xh) => {
              bh.setFloat32(Bh + Zh + 4 * xh, hh, !0)
            })), Vh |= vh)
          }
          nW.forEach(((hh, kh) => {
            let [Oh, vh] = hh;
            const Zh = xh[Oh];
            "number" === typeof Zh && Number.isFinite(Zh) && (bh.setFloat32(Bh + RO.M.CameraOffsetAt + 4 * kh, Zh, !0), Vh |= vh)
          }));
          for (const [Oh, vh] of oW) {
            const hh = xh[Oh];
            null !== hh && void 0 !== hh && (Vh |= vh, hh && (kh |= vh >>> 14))
          }
          bh.setUint32(Bh + RO.M.PresentAt, Vh, !0), bh.setUint8(Bh + RO.M.FlagsAt, kh)
        }(hh.earth, oh, xh) : oh.setUint16(xh, hh.set, !0)
      }));
      let Wh = Rh;
      for (const Th of Oh) nh[Wh] = Th.length, nh.set(Th, Wh + 1), Wh += 1 + Th.length;
      return {
        payload: nh,
        sets: bh,
        leftOut: vh
      }
    }

    function vW(hh) {
      if ("object" !== typeof hh || null === hh) return null;
      const bh = hh;
      if ("earth" === bh.type) return hh;
      return "custom" === bh.type && ["px", "py", "pz", "nx", "ny", "nz"].every((hh => {
        const Bh = bh[hh];
        return "string" === typeof Bh && Bh.length > 0
      })) ? hh : null
    }
    const ZW = [
        ["inclination", RO.M.Inclination],
        ["turbidity", RO.M.Turbidity],
        ["luminance", RO.M.Luminance],
        ["rayleigh", RO.M.Rayleigh],
        ["mieCoefficient", RO.M.MieCoefficient],
        ["mieDirectionalG", RO.M.MieDirectionalG],
        ["distance", RO.M.Distance],
        ["azimuth", RO.M.Azimuth]
      ],
      RW = [
        ["sunPosition", RO.M.SunPosition, RO.M.SunPositionAt],
        ["up", RO.M.Up, RO.M.UpAt],
        ["vertexTint", RO.M.VertexTint, RO.M.VertexTintAt]
      ],
      nW = [
        ["xCameraOffset", RO.M.CameraOffsetX],
        ["yCameraOffset", RO.M.CameraOffsetY],
        ["zCameraOffset", RO.M.CameraOffsetZ]
      ],
      oW = [
        ["useSunPosition", RO.M.UseSunPosition],
        ["dithering", RO.M.Dithering],
        ["infiniteDistance", RO.M.InfiniteDistance]
      ];

    function WW(hh, bh, Bh) {
      const xh = new HW({
        writeCmd: hh,
        warn: bh,
        followPack: TW(Bh, bh)
      });
      return xh.start(), xh
    }

    function TW(hh, bh) {
      return Bh => {
        let xh = () => {};
        const Vh = hh((hh => {
          xh(), xh = () => {}, null !== hh ? xh = hh.subscribe((hh => {
            Bh(function(hh, bh, Bh) {
              if ("object" !== typeof hh || null === hh) return null;
              const xh = hh.skyBoxes;
              if ("object" !== typeof xh || null === xh) return null;
              if ("player" === bh) return xh;
              return Object.fromEntries(Object.entries(xh).filter((hh => {
                let [bh, xh] = hh;
                return !! function(hh) {
                  if ("object" !== typeof hh || null === hh) return !1;
                  return "earth" === hh.type || Object.entries(hh).every((hh => {
                    let [bh, Bh] = hh;
                    return "type" === bh || ("" === (xh = Bh) || null !== function(hh) {
                      var bh, Bh, xh;
                      return "string" !== typeof hh ? null : null !== (bh = null === (Bh = tW.exec(hh)) || void 0 === Bh || null === (xh = Bh.groups) || void 0 === xh ? void 0 : xh.base64) && void 0 !== bh ? bh : null
                    }(xh));
                    var xh
                  }))
                }(xh) || (Bh(`Ignoring texture pack skybox ${bh}, whose faces are not all data URLs`, null), !1)
              })))
            }(hh.pack, null === hh.gameSource ? "player" : "customGame", bh))
          })) : Bh(null)
        }));
        return () => {
          Vh(), xh()
        }
      }
    }
    class HW {
      constructor(hh) {
        var bh, Bh, xh;
        this.host = hh, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.UH = !1, this.wait = null !== (bh = hh.wait) && void 0 !== bh ? bh : (hh, bh) => {
          setTimeout(bh, hh)
        }, this.loader = new Go({
          loadImage: null !== (Bh = hh.loadImage) && void 0 !== Bh ? Bh : Ao,
          f6: null !== (xh = hh.f6) && void 0 !== xh ? xh : So.D,
          sendReady: hh => {
            this.queue.push({
              kind: RO.Hc.SkyImagesReady,
              payload: hh
            })
          },
          onLoadFailed: (bh, Bh, xh) => {
            hh.warn(`sky image set ${bh} (${Bh}) didn't load: the last sky stays`, xh)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(ao.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((hh => {
          this.write(null !== hh && void 0 !== hh ? hh : {})
        }))
      }
      onEvent(hh) {
        this.loader.onEvent(hh)
      }
      drain() {
        if (0 === this.queue.length) return;
        let hh = 0;
        for (; hh < this.queue.length && this.host.writeCmd(this.queue[hh].kind, 0, this.queue[hh].payload);) hh++;
        hh > 0 && this.queue.splice(0, hh)
      }
      dispose() {
        this.UH = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(hh) {
        if (this.UH) return;
        const bh = OW(hh);
        if (!(this.written && (Bh = this.written, xh = bh, Bh.payload.length === xh.payload.length && Bh.payload.every(((hh, bh) => hh === xh.payload[bh])) && Bh.sets.length === xh.sets.length && Bh.sets.every(((hh, bh) => {
            const Bh = xh.sets[bh];
            return hh.orientation === Bh.orientation && hh.urls.length === Bh.urls.length && hh.urls.every(((hh, bh) => hh === Bh.urls[bh]))
          }))))) {
          var Bh, xh;
          for (const hh of bh.leftOut) this.host.warn(hh, null);
          this.written = bh, this.loader.reset(bh.sets), this.queue = this.queue.filter((hh => hh.kind !== RO.Hc.SkyImagesReady)), this.queue.push({
            kind: RO.Hc.SkyTable,
            payload: bh.payload
          })
        }
      }
    }
    const tW = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var fW = Bh(4584);

    function XW(hh, bh) {
      return 1e3 / hh >= .85 * bh
    }

    function KW(hh) {
      return null !== hh && hh >= 48
    }

    function mW(hh) {
      return 1e3 / (KW(hh) ? hh : 60)
    }
    const wW = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function lW(hh, bh) {
      let {
        busyMs: Bh,
        frameMs: xh
      } = hh;
      if (Bh / bh < .9) return null;
      const Vh = xh - Bh;
      return Bh / xh >= .85 || Vh < 3 ? "main_saturated" : Vh < bh + 2 ? "main_partial" : null
    }

    function CW(hh, bh) {
      let {
        busyMs: Bh,
        frameMs: xh
      } = hh;
      return Bh / bh <= .6 || xh - Bh >= bh + 6 ? "downstream" : "unclear"
    }

    function iW(hh) {
      let {
        frameMs: bh,
        refreshHz: Bh,
        windowRefreshHz: xh,
        slowFrames: Vh
      } = hh;
      if (null === bh) return "unknown";
      const kh = KW(Bh);
      if (kh && XW(bh, Bh)) return "cap";
      if (!kh && XW(bh, 48)) return "unknown";
      const Oh = mW(Bh);
      var vh;
      if (kh && Bh > 60 && XW(bh, 60)) return null === Vh ? wW.unclear : wW[null !== (vh = lW(Vh, Oh)) && void 0 !== vh ? vh : CW(Vh, Oh)];
      if (null === Vh) return "unknown";
      const Zh = lW(Vh, Oh);
      if (null !== Zh) return Zh;
      const Rh = kh ? null : null !== Bh && void 0 !== Bh ? Bh : xh;
      return null !== Rh && !KW(xh) && XW(bh, Rh) ? "throttled" : CW(Vh, Oh)
    }
    var YW = Bh(1600),
      QW = Bh(1668);
    const LW = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class pW {
      constructor() {
        var hh, bh;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (hh = null === (bh = PerformanceObserver.supportedEntryTypes) || void 0 === bh ? void 0 : bh.includes("long-animation-frame")) && void 0 !== hh && hh, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(hh) {
        this.supported && (this.worst = YW.thisPageLoadSampled ? new QW.e(hh, (hh => {
          let {
            values: bh,
            context: Bh
          } = hh;
          (0, YW.logClientMeasurement)(QW.c, bh, Bh)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((hh => {
          this.onEntries(hh.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const hh = performance.now();
          var bh;
          document.hidden ? (this.closeVisibleSpan(hh), this.closeWorstFrameWindow(), null === (bh = this.worst) || void 0 === bh || bh.flush()) : this.visibleSinceMs = hh
        }), {
          capture: !0
        }))
      }
      markFrame(hh) {
        this.blockingFromMs = hh, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const hh = performance.now();
        this.closeVisibleSpan(hh), this.closeWorstFrameWindow();
        const bh = this.supported ? function(hh) {
          const {
            count: bh,
            durationMs: Bh,
            scriptMs: xh,
            foregroundMs: Vh
          } = hh;
          return Vh < 5e3 ? LW : {
            perMin: 6e4 * bh / Vh,
            timeShare: Math.min(1, Bh / Vh),
            scriptShare: Math.min(1, xh / Vh)
          }
        }(this.totals) : LW;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : hh, bh
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const hh = "inGame" === Gx.d.get("gameState");
        this.worst.closeWindow(hh && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = hh
      }
      onEntries(hh) {
        if (!document.hidden)
          for (const Bh of hh) {
            var bh;
            this.totals.count++, this.totals.durationMs += Bh.duration, this.totals.scriptMs += (0, QW.m)(Bh), null === (bh = this.worst) || void 0 === bh || bh.onEntry(Bh), Bh.startTime + Bh.duration > this.blockingFromMs && (this.blockingMs += Bh.blockingDuration)
          }
      }
      closeVisibleSpan(hh) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += hh - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var dW = Bh(2477);
    const IW = 5e3;
    class JW {
      constructor(hh) {
        this.onProbe = hh, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(hh) {
        if (this.probedVisit = null !== hh && function(hh) {
            return dW.d.indexOf(hh[hh.length - 1]) % 4 === 0
          }(hh) && !(0, pZ.e)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var bh;
          null === (bh = this.stopWorker) || void 0 === bh || bh.call(this)
        }
      }
      startWorker() {
        let hh;
        const bh = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          hh = new Worker(bh)
        } catch (Vh) {
          return URL.revokeObjectURL(bh), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", Vh)
        }
        const Bh = () => {
            hh.postMessage(!document.hidden)
          },
          xh = () => {
            document.removeEventListener("visibilitychange", Bh), hh.terminate(), URL.revokeObjectURL(bh), this.stopWorker === xh && (this.stopWorker = null)
          };
        this.stopWorker = xh, hh.onerror = hh => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", hh.message), xh()
        }, hh.onmessage = Bh => {
          if ("number" === typeof Bh.data) return URL.revokeObjectURL(bh), void(this.workerClockOffsetMs = Bh.data - performance.timeOrigin);
          const [xh, Vh] = Bh.data;
          hh.postMessage(xh);
          for (let hh = 0; hh < Vh.length; hh += 2) {
            const bh = Vh[hh + 1];
            this.onProbe(Vh[hh] + this.workerClockOffsetMs, bh - this.baselineRoundTripMs(bh))
          }
        }, document.addEventListener("visibilitychange", Bh), Bh()
      }
      baselineRoundTripMs(hh) {
        const bh = performance.now();
        if (bh >= this.bucketEndsAtMs) {
          const hh = 6,
            Bh = Math.min(hh, Math.floor((bh - this.bucketEndsAtMs) / IW) + 1);
          for (let bh = 0; bh < Bh; bh++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - hh), this.bucketEndsAtMs = bh + IW
        }
        const Bh = this.recentFastestMs.length - 1;
        return this.recentFastestMs[Bh] = Math.min(this.recentFastestMs[Bh], hh), Math.min(...this.recentFastestMs)
      }
    }
    const SW = 4096;
    class aW {
      constructor() {
        this.spanEndMs = new Float64Array(SW), this.spanCounted = new Uint8Array(SW), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(hh, bh) {
        this.spanCount === SW && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const Bh = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[Bh] = hh, this.spanCounted[Bh] = bh ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < hh - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const xh = this.pending;
        this.pending = this.spare, this.spare = xh;
        for (let Vh = 0; Vh < xh.length; Vh += 2) this.onProbe(xh[Vh], xh[Vh + 1]);
        xh.length = 0
      }
      onProbe(hh, bh) {
        const Bh = this.spanCount;
        if (0 === Bh || hh > this.spanEnd(Bh - 1)) return this.pending.push(hh, bh), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let xh = Bh - 1;
        for (; xh > 0 && this.spanEnd(xh - 1) >= hh;) xh--;
        0 !== xh && 0 !== this.spanCounted[this.spanHead + xh & 4095] && (this.probes.push([this.spanEnd(xh) - this.spanEnd(xh - 1), bh > 1]), this.delaySumMs += bh)
      }
      spanEnd(hh) {
        return this.spanEndMs[this.spanHead + hh & 4095]
      }
      snapshotAndReset(hh, bh) {
        const {
          probes: Bh
        } = this, xh = hh && Bh.length >= 50, Vh = {
          busyShare: xh ? NW(Bh) : null,
          meanDelayMs: xh ? this.delaySumMs / Bh.length : null,
          slowFrames: xh ? gW(Bh, bh) : null
        };
        return Bh.length = 0, this.delaySumMs = 0, Vh
      }
    }

    function NW(hh) {
      return hh.filter((hh => {
        let [, bh] = hh;
        return bh
      })).length / hh.length
    }

    function gW(hh, bh) {
      const Bh = hh.filter((hh => {
          let [Bh] = hh;
          return Bh >= 1.5 * bh
        })),
        xh = Bh.length >= 20 ? Bh : hh;
      let Vh = 0;
      for (const [Oh] of xh) Vh += 1 / Oh;
      const kh = xh.length / Vh;
      return {
        busyMs: NW(xh) * kh,
        frameMs: kh
      }
    }
    class FW {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(hh) {
        var bh;
        hh !== (null !== this.channel) && (null === (bh = this.channel) || void 0 === bh || bh.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, hh && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(hh) {
        this.onRendered = hh
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(hh) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = hh), this.channel.port2.postMessage(null))
      }
      onTask(hh) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(hh), this.busySinceMs < 0 && (this.busySinceMs = hh, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(hh) {
        this.taskUnended = !1, this.inTask && this.closeSpan(hh)
      }
      rendered(hh) {
        var bh;
        this.closeSpan(hh), null === (bh = this.onRendered) || void 0 === bh || bh.call(this, hh)
      }
      onUndrawnFrame(hh, bh) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, hh), this.addBusy(hh, bh)
      }
      onFrameStart(hh, bh) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, hh), this.lastVerdict = this.verdictOf(hh), this.prevStartMs = hh, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = hh, !bh || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(hh, bh) {
        const {
          missed: Bh,
          missedMainIdle: xh,
          periodMs: Vh
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === hh) return null;
        const kh = hh < 48 || null !== bh && bh > 1.26 * hh;
        return this.periodMs = kh ? 0 : 1e3 / hh, null === this.channel || 0 === Vh || 0 === this.periodMs ? null : Math.max(Vh / this.periodMs, this.periodMs / Vh) <= 1.26 ? {
          missed: Bh,
          missedMainIdle: xh
        } : null
      }
      closeSpan(hh) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, hh), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(hh, bh) {
        const Bh = Math.max(hh, this.busyUntilMs);
        bh > Bh && (this.busyMs += bh - Bh, this.busyUntilMs = bh)
      }
      verdictOf(hh) {
        const {
          periodMs: bh,
          prevStartMs: Bh
        } = this;
        if (null === this.channel || 0 === bh || Bh < 0 || !this.animated) return "frame_unknown";
        const xh = hh - Bh;
        return xh < 1.5 * bh ? "frame_on_time" : xh - this.busyMs >= bh ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var sW = Bh(1189);
    const qW = {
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
    class zW {
      constructor(hh) {
        this.minFrameIntervals = hh, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new FW, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new pW, this.busyShare = new aW, this.busyProbe = new JW(((hh, bh) => {
          this.busyShare.onProbe(hh, bh)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(hh, bh) {
        this.gpuSource = hh, this.longAnimationFrameTracker.start(bh), this.followVisit((0, sW.B)()), this.stopFollowingVisits = (0, sW.y)((hh => {
          this.followVisit(hh)
        }))
      }
      followVisit(hh) {
        this.busyProbe.followVisit(hh), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(hh) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(hh), this.missedFrames.measure(!0)
      }
      stop() {
        var hh;
        null === (hh = this.stopFollowingVisits) || void 0 === hh || hh.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      ZC(hh) {
        this.tickMsSum += hh
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(hh, bh, Bh) {
        const xh = null !== bh && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(hh, xh), this.missedFrames.onFrameStart(hh, xh), xh && (this.frameTimeSumMs += bh, this.frameTimeCount++, bh > 50 && (this.framesOver50ms++, bh > 100 && this.framesOver100ms++)), Bh && this.foregroundFrames++
      }
      reset() {
        var hh;
        null === (hh = this.gpuSource) || void 0 === hh || hh.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(hh, bh) {
        var Bh, xh, Vh;
        const kh = this.frameTimeCount >= this.minFrameIntervals,
          Oh = kh ? this.frameTimeSumMs / this.frameTimeCount : null,
          vh = hh => kh && this.frameTimeSumMs >= 5e3 ? 6e4 * hh / this.frameTimeSumMs : null,
          Zh = this.longAnimationFrameTracker.snapshotAndReset(),
          Rh = this.busyShare.snapshotAndReset(this.busyProbe.running, mW(hh)),
          nh = null === (Bh = this.gpuSource) || void 0 === Bh ? void 0 : Bh.snapshotAndReset(),
          oh = this.missedFrames.snapshotAndReset(bh, hh),
          Wh = {
            frameMs: Oh,
            tickMs: kh ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? iW({
              frameMs: Oh,
              refreshHz: hh,
              windowRefreshHz: bh,
              slowFrames: Rh.slowFrames
            }) : null,
            mainBusyShare: Rh.busyShare,
            mainProbeDelayMs: Rh.meanDelayMs,
            longAnimationFramesPerMin: Zh.perMin,
            longAnimationFrameTimeShare: Zh.timeShare,
            longAnimationFrameScriptShare: Zh.scriptShare,
            framesOver50msPerMin: vh(this.framesOver50ms),
            framesOver100msPerMin: vh(this.framesOver100ms),
            missedFramesPerMin: null === oh ? null : vh(oh.missed),
            missedFramesMainIdlePerMin: null === oh ? null : vh(oh.missedMainIdle),
            gpuPassMs: null !== (xh = null === nh || void 0 === nh ? void 0 : nh.passMs) && void 0 !== xh ? xh : null,
            gpuSubmitToDoneMs: null !== (Vh = null === nh || void 0 === nh ? void 0 : nh.submitToDoneMs) && void 0 !== Vh ? Vh : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, Wh
      }
    }
    class cW {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DW;
        this.onChange = hh, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(hh, bh) {
        -1 === this.firstFrameMs && (this.firstFrameMs = hh - bh), this.framesMs += bh
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(hh, bh, Bh, xh) {
        const {
          firstFrameMs: Vh,
          framesMs: kh
        } = this, Oh = null === Bh ? null : Bh + .5 * (null !== xh && void 0 !== xh ? xh : 0);
        this.discardWindow(), null === hh || kh < 5e3 || !this.countsTowardChange(hh, bh, Oh) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = Vh), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(hh, bh, Bh) {
        return this.dropped ? hh >= 48 : 30 === hh && null !== bh && bh >= 48 && null !== Bh && Bh < 12.5
      }
    }

    function DW(hh) {
      Zh.i.OW("refreshRateChange", hh)
    }
    class jW {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new zW(30), this.refreshDrops = new cW
      }
      get started() {
        return null !== this.paused
      }
      start(hh, bh, Bh) {
        this.paused = hh, this.limiterTelemetry.start(bh, Bh)
      }
      onAnimationFrame(hh) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(hh), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const bh = hh - this.prevAnimationFrameMs;
            if (bh < 1.5 || bh > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(bh, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(hh, bh), this.prevAnimationFrameIntervalMs = bh
          }
          this.prevAnimationFrameMs = hh
        } else this.discardRefreshWindow()
      }
      onFrameStart(hh) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(hh, null, !1), void this.resetRenderTickChain();
        const bh = hh - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(hh, -1 !== this.prevRenderTickBeginMs && bh <= 400 ? bh : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const bh = hh - this.prevRenderTickBeginMs;
          bh >= 1.5 && bh <= 400 && (this.frameIntervalSumMs += bh, this.frameIntervalSumSqMs += bh * bh, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = hh, this.renderTickStartMs = hh
      }
      onFrameEnd(hh) {
        this.onFrameCpu(hh - this.renderTickStartMs)
      }
      onFrameCpu(hh) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, hh >= 0 && hh < 100 ? (this.cpuFrameMsSum += hh, this.cpuFrameMsCount++) : hh >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      ZC(hh) {
        this.isSampling() && this.limiterTelemetry.ZC(hh)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var hh;
        const bh = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let Bh = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (Bh = function(hh) {
          const bh = Math.max(3, Math.floor(.1 * (hh.length - 1))),
            Bh = eW(1e3 / hh[bh]),
            xh = function(hh) {
              const bh = 3,
                Bh = 1.1 * hh[bh];
              let xh = bh + 1;
              for (; xh < hh.length && hh[xh] <= Bh;) xh++;
              return hh[bh + Math.floor((xh - 1 - bh) / 2)]
            }(hh),
            Vh = eW(1e3 / xh);
          if (Vh <= Bh) return Bh;
          const kh = hh.every((hh => Number.isInteger(hh)));
          return function(hh, bh) {
            const Bh = Math.max(.1 * bh, 1);
            let xh = 0;
            for (const Vh of hh) {
              const hh = Math.max(1, Math.round(Vh / bh));
              Math.abs(Vh - hh * bh) <= Bh && xh++
            }
            return xh / hh.length
          }(hh, kh ? 1e3 / Vh : xh) >= .9 ? Vh : Bh
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let xh = null,
          Vh = null;
        if (this.frameIntervalCount >= 30 && (xh = this.frameIntervalSumMs / this.frameIntervalCount, xh > 0)) {
          const hh = xh * xh,
            bh = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - hh);
          Vh = Math.sqrt(bh) / xh
        }
        var kh;
        null !== Bh && this.refreshRateVoteCounts.set(Bh, (null !== (kh = this.refreshRateVoteCounts.get(Bh)) && void 0 !== kh ? kh : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const Oh = null === Bh ? null : this.latchedRefreshHz;
        let vh = null;
        if (null !== Oh && null !== xh && null !== bh) {
          1e3 / xh < .85 * Oh && (vh = Math.min(1, Math.max(0, bh / xh)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const Zh = this.limiterTelemetry.snapshotAndReset(null !== (hh = this.latchedRefreshHz) && void 0 !== hh ? hh : this.provisionalRefreshHz(), Bh);
        return this.refreshDrops.onWindow(Bh, this.latchedRefreshHz, bh, Zh.tickMs), {
          cpuFrameMs: bh,
          refreshHz: Oh,
          cpuBottleneck: vh,
          frameIntervalCv: Vh,
          ...Zh
        }
      }
      provisionalRefreshHz() {
        let hh = null,
          bh = 2;
        for (const [Bh, xh] of this.refreshRateVoteCounts) xh > bh && (hh = Bh, bh = xh);
        return hh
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
        let hh = 0;
        for (const Bh of this.refreshRateVoteCounts.values()) hh += Bh;
        if (hh < 20) return this.latchedRefreshHz;
        let bh = this.latchedRefreshHz;
        for (const [Bh, xh] of this.refreshRateVoteCounts) {
          xh >= 5 && xh >= .05 * hh && (null === bh || Bh > bh) && (bh = Bh)
        }
        return bh
      }
    }

    function eW(hh) {
      let bh = fW.e[0],
        Bh = Math.abs(hh - bh);
      for (const xh of fW.e) {
        const Vh = Math.abs(hh - xh);
        Vh < Bh && (bh = xh, Bh = Vh)
      }
      return bh
    }
    var GW = Bh(6239),
      yW = Bh(6260);
    class PW {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, XZ.f)(qO.L, (hh => {
          this.onReply((0, fZ.c)(qO.L, hh), performance.now())
        }))
      }
      onFrame(hh, bh) {
        null === this.id ? this.id = hh : hh !== this.id && (this.id = hh, this.sentMs = document.hidden ? null : bh, document.hidden || (this.inFlight.push({
          id: hh,
          sentMs: bh
        }), this.inFlight.length > 8 && this.inFlight.shift()))
      }
      onVisibilityChange() {
        this.sentMs = null, this.inFlight.length = 0
      }
      onReply(hh, bh) {
        var Bh, xh;
        if ("number" === typeof hh && hh > (null !== (Bh = null === (xh = this.answered) || void 0 === xh ? void 0 : xh.id) && void 0 !== Bh ? Bh : 0)) {
          const Bh = this.inFlight.find((bh => {
            let {
              id: Bh
            } = bh;
            return Bh === hh
          }));
          this.answered = {
            id: hh,
            roundTripMs: void 0 === Bh ? null : Math.round(bh - Bh.sentMs)
          }, this.inFlight = this.inFlight.filter((bh => {
            let {
              id: Bh
            } = bh;
            return Bh > hh
          }))
        }
        hh === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(bh - this.sentMs), (0, WO.o)(this.roundTripMs, bh), this.sentMs = null)
      }
      take() {
        const hh = this.roundTripMs;
        return this.roundTripMs = null, hh
      }
      lastAnswered() {
        return this.answered
      }
      stop() {
        this.stopReplies()
      }
    }
    var rW = Bh(39651);
    class UW {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(hh, bh, Bh, xh) {
        const Vh = hh - this.sampled >>> 0,
          kh = bh - this.timed >>> 0,
          Oh = Bh - this.frameUs >>> 0,
          vh = this.primed;
        return this.sampled = hh, this.timed = bh, this.frameUs = Bh, this.primed = !0, !(!vh || Vh > rW.j || kh > rW.j) && (xh && Oh <= kh * rW.h && (this.windowTimed += kh, this.windowUs += Oh), xh && Vh > 0)
      }
      reset() {}
      snapshotAndReset() {
        const hh = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: hh,
          submitToDoneMs: null
        }
      }
    }
    const AW = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class MW {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(hh, bh) {
        const Bh = Math.min(4096, this.count + bh);
        this.samples.fill(hh, this.count, Bh), this.count = Bh
      }
      clear() {
        this.count = 0
      }
      take() {
        const hh = this.count;
        if (this.count = 0, hh < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const bh = this.samples.subarray(0, hh).sort(),
          Bh = Bh => bh[Math.min(hh - 1, Math.floor(Bh * hh))];
        return {
          lagP50Ms: Bh(.5),
          lagP90Ms: Bh(.9)
        }
      }
    }
    class EW {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(hh) {
        "held" === hh ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const hh = this.held + this.drawn,
          bh = hh >= 60 ? this.held / hh : null;
        return this.clear(), bh
      }
    }
    class uW {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new MW, this.frames = new EW
      }
      onFrame(hh, bh, Bh) {
        const xh = hh.headerWord(RO.Z.Pacing),
          Vh = hh.headerWord(RO.Z.PacingLagUs),
          kh = (xh >>> RO.tb.LagsShift) - (this.word >>> RO.tb.LagsShift) & RO.tb.CountMask,
          Oh = kh > 0 ? (Vh - this.lagUs >>> 0) / kh / 1e3 : 0,
          vh = this.primed && kh <= 64 && Oh <= 6e4;
        this.word = xh, this.lagUs = Vh, this.primed = !0, bh && this.atDefault() && (vh && kh > 0 && this.lags.add(Oh, kh), "paced" === Bh ? this.frames.add("held") : "drawn" === Bh && this.frames.add("drawn"))
      }
      onPeekHeld(hh) {
        hh && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & RO.tb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(hh) {
        return hh ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), AW)
      }
    }
    var hT = Bh(54815);
    const bT = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class BT {
      constructor(hh) {
        this.source = hh, this.now = {
          results: 0,
          workerMs: 0,
          ZW: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          ZW: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(hh, bh) {
        if (!this.source(this.now)) return this.beforeMs = -1, bT;
        const {
          now: Bh,
          before: xh
        } = this, Vh = hh - this.beforeMs, kh = this.beforeMs < 0;
        if (this.before = Bh, this.now = xh, this.beforeMs = hh, this.generated ||= Bh.results > 0, kh || Vh <= 0 || !bh || !this.generated) return bT;
        const Oh = hh => 6e4 * hh / Vh,
          vh = (0, hT.c)(Bh.ZW, xh.ZW),
          Zh = (0, hT.c)(Bh.replaced, xh.replaced),
          Rh = vh + Zh > 0;
        return {
          busyness: Math.min(1, (0, hT.c)(Bh.workerMs, xh.workerMs) / Vh),
          tasksPerMin: Oh((0, hT.c)(Bh.results, xh.results)),
          keptPerMin: Rh ? Oh(vh) : null,
          replacedPerMin: Rh ? Oh(Zh) : null
        }
      }
    }
    var xT = Bh(44616);
    class VT {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = hh, this.stalled = bh, this.lastBlockingLinkRead = Bh, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new xT.c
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
      drawn(hh) {
        this.endGap(hh, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(hh) {
        this.lastDrawnMs >= 0 && this.endGap(hh, !0, !1), this.reset()
      }
      endGap(hh, bh) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const Bh = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          xh = this.lastDrawnMs < 0 ? 0 : hh - this.lastDrawnMs;
        this.lastDrawnMs = hh, bh && this.firstDrawnMs < 0 && (this.firstDrawnMs = hh);
        const Vh = !this.stallPending && xh > 5e3,
          kh = this.firstDrawnMs >= 0 && hh - this.firstDrawnMs <= 3e4,
          Oh = Vh ? this.gap.words(bh, hh, this.lastBlockingLinkRead(hh), kh) : "",
          vh = Vh ? this.gap.seenTimers(hh) : null;
        this.gap.restart(hh), this.stallPending || (null !== vh ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(xh, Bh.blockingSinceMark(), Oh, vh)
        }), 0)) : Bh.markFrame(hh))
      }
      stop() {
        this.gap.stop()
      }
    }
    var kT = Bh(54817),
      OT = Bh(886),
      vT = Bh(1952),
      ZT = Bh(44810),
      RT = Bh(44557);
    const nT = 5e3;
    class oT {
      constructor() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
      add(hh) {
        this.ms += hh, this.frames++, hh > OT.gb && this.long++, hh >= OT.kb && this.stalls++
      }
      get isLongEnough() {
        return this.ms >= 1e3
      }
      send(hh, bh) {
        this.isLongEnough && bh((0, OT.Mc)(hh, {
          ms: this.ms,
          frames: this.frames,
          longFrames: this.long,
          stalls: this.stalls
        }), this.ms)
      }
      take(hh) {
        this.ms += hh.ms, this.frames += hh.frames, this.long += hh.long, this.stalls += hh.stalls, hh.reset()
      }
      reset() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
    }
    class WT {
      constructor() {
        this.newer = new oT, this.older = new oT, this.newerEndedMs = -1
      }
      get ms() {
        return this.newer.ms + this.older.ms
      }
      add(hh, bh) {
        this.newer.add(hh), this.newerEndedMs = bh
      }
      release(hh, bh) {
        if (this.newer.ms < 1e3 && bh < this.newerEndedMs + 1e3) return;
        hh.take(this.older);
        const Bh = this.older;
        this.older = this.newer, this.newer = Bh
      }
      releaseAll(hh) {
        hh.take(this.older), hh.take(this.newer)
      }
      drop() {
        this.newer.reset(), this.older.reset()
      }
    }
    class TT {
      constructor() {
        this.after = new oT, this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
      came(hh) {
        this.lastMs = hh, this.firstSinceDrawnMs = Math.min(this.firstSinceDrawnMs, hh)
      }
      get justCame() {
        return this.firstSinceDrawnMs !== 1 / 0
      }
      drawn() {
        this.lastBeforeDrawnMs = this.lastMs, this.firstSinceDrawnMs = 1 / 0
      }
      msBefore(hh, bh) {
        const Bh = (hh + bh) / 2;
        return hh - (this.firstSinceDrawnMs <= Bh ? this.firstSinceDrawnMs : this.lastBeforeDrawnMs)
      }
      reset() {
        this.after.reset(), this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
    }
    class HT {
      constructor() {
        this.hits = new TT, this.kills = new TT, this.clear = new oT, this.before = new oT, this.held = new WT, this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0, this.lastStartMs = -1
      }
      hit(hh) {
        this.hits.came(hh), this.foughtNow()
      }
      killed(hh) {
        this.kills.came(hh), this.foughtNow()
      }
      died(hh) {
        this.killed(hh), this.clearFromMs = 1 / 0
      }
      respawned(hh) {
        this.clearFromMs = hh + 2e3
      }
      drawn(hh, bh) {
        bh && this.firstStartMs < 0 && (this.firstStartMs = hh), bh && this.lastStartMs >= 0 && this.count(this.lastStartMs, hh), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = bh ? hh : -1
      }
      cut() {
        this.lastStartMs = -1
      }
      get hasFight() {
        return this.hits.after.isLongEnough || this.kills.after.isLongEnough
      }
      take(hh) {
        const {
          hasFight: bh
        } = this;
        return bh && (this.hits.after.send("fight_after_hit", hh), this.kills.after.send("fight_after_kill", hh), this.held.releaseAll(this.clear), this.clear.send("fight_clear", hh), this.before.send("fight_before", hh), this.before.reset()), this.startOver(), bh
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
      count(hh, bh) {
        const Bh = bh - hh;
        if (Bh > nT) return;
        const xh = this.hits.msBefore(hh, bh),
          Vh = this.kills.msBefore(hh, bh);
        xh < 1e3 && this.hits.after.add(Bh), Vh < 1e3 && this.kills.after.add(Bh);
        this.hits.justCame || this.kills.justCame || Math.min(xh, Vh) < 2e3 || hh < this.clearFromMs || (this.held.release(this.fought ? this.clear : this.before, bh), (this.fought ? this.wantsClear() : this.wantsBefore(hh)) && this.held.add(Bh, bh))
      }
      wantsClear() {
        return this.clear.ms + this.held.ms < Math.max(this.hits.after.ms, this.kills.after.ms)
      }
      wantsBefore(hh) {
        return hh >= this.firstStartMs + 1e4 && this.before.ms + this.held.ms < 6e4
      }
    }
    const tT = Math.random() < .02,
      fT = {
        begun: 0
      };

    function XT(hh) {
      return tT ? function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fT;
        const Bh = new HT;
        let xh = null,
          Vh = null;
        const kh = bh => {
            xh ??= (0, vT.c)(), Bh[bh](hh.frameNowMs())
          },
          Oh = (0, sh.o)((() => {
            kh("hit")
          })),
          vh = (0, XZ.f)(RO.Mc.PlayerKilled, (hh => {
            const bh = (0, fZ.f)(hh);
            (0, fZ.b)(bh) && (0, ZT.c)(bh.killerEId) && kh("killed")
          })),
          Zh = (0, XZ.f)(RO.Mc.CustomKillfeed, (hh => {
            const bh = (0, fZ.f)(hh);
            if ((0, fZ.b)(bh) && (0, fZ.b)(bh.victim) && (0, fZ.b)(bh.killer)) {
              const {
                killer: hh,
                victim: Bh
              } = bh;
              void 0 !== Bh.eId && null !== Bh.eId && (0, ZT.c)(hh.eId) && kh("killed")
            }
          })),
          Rh = RT.e.events.localPlayerAliveSet.watch((bh => {
            bh ? Bh.respawned(hh.frameNowMs()) : kh("died")
          })),
          nh = () => {
            Bh.take(((hh, bh) => {
              null !== Vh && (0, Pv.cb)({
                milestone: "fight_ms",
                ms: bh,
                value: hh,
                location: Vh
              })
            })) && (xh = null, Vh = null)
          },
          oh = () => {
            nh(), xh = null
          };
        return {
          drawn: kh => {
            Bh.drawn(kh, hh.inGame() && !(0, sh.e)()), Bh.hasFight && null !== xh && null === Vh && bh.begun < 8 && (Vh = xh, bh.begun++, (0, Pv.cb)({
              milestone: "fight_ms",
              ms: 0,
              value: OT.eb,
              location: xh
            }))
          },
          cut: () => {
            Bh.cut()
          },
          newGame: () => {
            Bh.newGame()
          },
          take: nh,
          gameLeft: oh,
          stop: () => {
            oh(), Oh(), vh(), Zh(), Rh()
          }
        }
      }(hh) : null
    }
    class KT {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = hh => {
          this.cancel = null;
          const bh = !0 === hh.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let Bh = !1;
          for (; this.steps.length > 0 && (hh.timeRemaining() >= 4 || !Bh && bh) && (this.runStep(), Bh = !0, (0, VV.e)()););
          Bh && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(hh) {
        this.drain(), this.steps = hh, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (hh) {
          queueMicrotask((() => {
            throw hh
          }))
        }
      }
      runStep() {
        const hh = this.steps,
          bh = hh.shift();
        if (void 0 !== bh) try {
          bh() || this.steps !== hh || hh.unshift(bh)
        } catch (Bh) {
          throw this.steps = [], Bh
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let hh = !1;
          const bh = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            Bh = (0, VV.h)((bh => {
              hh = !0, this.onIdle(bh)
            }), {
              timeoutMs: bh
            });
          hh || (this.cancel = Bh)
        }
      }
      unschedule() {
        var hh;
        null === (hh = this.cancel) || void 0 === hh || hh.call(this), this.cancel = null
      }
    }
    var mT = Bh(47),
      wT = Bh(2226),
      lT = Bh(42804),
      CT = Bh(1342),
      iT = Bh(44587);

    function YT(hh) {
      let bh = (0, iT.s)(),
        Bh = null;
      const xh = (0, iT.C)(((xh, Vh) => {
        bh = xh, bh ? hh.opened("open_lock") : ((0, iT.f)() && document.hasFocus() && hh.pressed(Vh), null !== Bh && (hh.opened(Bh), Bh = null))
      }));
      let Vh = Gx.d.get("menuStack");
      const kh = Zh.i.subscribe("appManagerUpdated|menuStack", (xh => {
        const kh = function(hh, bh) {
          const Bh = (0, CT.I)(bh);
          return null === Bh || hh.includes(Bh) ? null : "dialog" === Bh.kind ? "open_dialog" : "page" === Bh.kind && Bh.page === pB.o.SHOP ? "open_shop" : "open_menu"
        }(Vh, xh);
        Vh = xh, null !== kh && (!bh || (0, iT.s)() ? hh.opened(kh) : Bh = kh)
      }));
      return () => {
        xh(), Zh.i.unsubscribe(kh)
      }
    }
    var QT = Bh(13577),
      LT = Bh(1197);
    const pT = new Set(["open_emote_wheel_undrawn", "open_emote_wheel_recent", "open_emote_wheel_idle", "open_third_person"]);
    const dT = Math.random() < .02,
      IT = 1e3,
      JT = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((hh => mT.l[hh]))),
      ST = new Map;
    class aT {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ST;
        this.deps = hh, this.page = bh, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = hh => {
          if ((0, wT.o)(hh)) return;
          if (this.deps.taskBegan(), hh.target instanceof Element && null !== hh.target.closest(".JoystickZone")) return;
          const bh = hh.target instanceof HTMLCanvasElement;
          "pointerdown" !== hh.type && bh || (this.press = {
            atMs: hh.timeStamp,
            forLockOnly: bh
          })
        }, this.onKeyDown = hh => {
          this.deps.taskBegan(), hh.repeat || (this.press = {
            atMs: hh.timeStamp,
            forLockOnly: JT.has(hh.code)
          })
        }, this.onKeyUp = hh => {
          this.deps.taskBegan(), "Escape" === hh.key && (this.press = {
            atMs: hh.timeStamp,
            forLockOnly: !0
          })
        }
      }
      listen() {
        const hh = new AbortController,
          {
            signal: bh
          } = hh,
          Bh = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [Oh, vh] of Bh) window.addEventListener(Oh, vh, {
          capture: !0,
          passive: !0,
          signal: bh
        });
        const xh = ["pointerlockchange", "fullscreenchange"];
        for (const Oh of xh) window.addEventListener(Oh, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: bh
        });
        for (const Oh of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...xh]) window.addEventListener(Oh, this.deps.taskEnded, {
          passive: !0,
          signal: bh
        });
        const Vh = YT({
            pressed: hh => {
              this.press = {
                atMs: hh,
                forLockOnly: !1
              }
            },
            opened: hh => {
              this.opened(hh, performance.now())
            }
          }),
          kh = (0, lT.j)((() => {
            (0, lT.c)() && this.opened("open_chat", performance.now())
          }));
        this.emoteWheelAndZoom = function(hh) {
          let bh = -1 / 0,
            Bh = -1 / 0,
            xh = !1,
            Vh = 0;
          const kh = Bh => {
              (xh || 0 !== (4 & Bh.buttons) || Bh.altKey) && Bh.deltaY > 0 && Bh.target instanceof HTMLCanvasElement && Bh.timeStamp - bh > hh.maxNotchAgeMs && (bh = Bh.timeStamp)
            },
            Oh = hh => {
              xh = 0 !== (4 & hh.buttons), "mouseup" !== hh.type && xh && 1 === hh.button && hh.target instanceof HTMLCanvasElement && (Bh = hh.timeStamp)
            },
            vh = (0, LT.d)("pointermove", (hh => {
              1 === hh.button && Oh(hh)
            }));
          window.addEventListener("wheel", kh, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mousedown", Oh, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mouseup", Oh, {
            capture: !0,
            passive: !0
          });
          const Rh = Zh.i.subscribe("cameraZoomSet", (Bh => {
            const xh = Vh,
              kh = bh;
            Vh = Bh, bh = -1 / 0, xh > 0 || Bh <= 0 || hh.leftFirstPerson(kh)
          }));
          return (0, QT.C)((bh => {
            hh.emoteWheelOpened(function(hh) {
              return null === hh ? "open_emote_wheel_undrawn" : hh < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
            }(bh), Bh)
          })), {
            forgetInput: () => {
              bh = -1 / 0, Bh = -1 / 0, xh = !1
            },
            stop: () => {
              vh(), window.removeEventListener("wheel", kh, {
                capture: !0
              }), window.removeEventListener("mousedown", Oh, {
                capture: !0
              }), window.removeEventListener("mouseup", Oh, {
                capture: !0
              }), Zh.i.unsubscribe(Rh), (0, QT.C)(null)
            }
          }
        }({
          maxNotchAgeMs: IT,
          emoteWheelOpened: (hh, bh) => {
            this.emoteWheelOpened(hh, bh, performance.now())
          },
          leftFirstPerson: hh => {
            this.leftFirstPerson(hh, performance.now())
          }
        }), this.unlisten = () => {
          var bh;
          hh.abort(), null === (bh = this.emoteWheelAndZoom) || void 0 === bh || bh.stop(), Vh(), kh()
        }
      }
      stop() {
        var hh;
        null === (hh = this.unlisten) || void 0 === hh || hh.call(this), this.unlisten = null, this.hidden()
      }
      drawn(hh, bh) {
        const Bh = hh - this.lastDrawnMs;
        this.lastDrawnMs = hh, this.drewLast = !0;
        const {
          open: xh,
          ending: Vh
        } = this;
        if (null !== Vh && (this.ending = null, Bh <= nT && this.deps.inGame() && (this.addFrame(Vh, Bh, bh), this.reportWorst(Vh))), null !== xh) {
          if (xh.firstFrameMs < 0) {
            if (xh.firstFrameMs = hh, Bh > nT || "open_third_person" === xh.moment) return
          } else if (Bh > nT || !this.deps.inGame()) return void(this.open = null);
          this.addFrame(xh, Bh, bh), hh - xh.firstFrameMs > 500 && (this.reportWorst(xh), this.open = null)
        }
      }
      addFrame(hh, bh, Bh) {
        bh > hh.worstMs && (hh.worstMs = bh, hh.worstVerdict = Bh)
      }
      reportWorst(hh) {
        this.deps.report({
          milestone: "open_worst_frame",
          ms: hh.worstMs,
          value: `${hh.value}:${hh.worstVerdict}`
        })
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(hh) {
        this.drewLast = !1;
        const {
          open: bh
        } = this;
        if (null === bh || bh.shown || bh.firstFrameMs < 0) return;
        bh.shown = !0;
        const Bh = hh - bh.pressMs;
        Bh > 5e3 ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: Bh,
          value: bh.value
        })
      }
      hidden() {
        var hh;
        this.open = null, this.ending = null, this.press = null, null === (hh = this.emoteWheelAndZoom) || void 0 === hh || hh.forgetInput(), this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(hh, bh) {
        if (!this.deps.inGame()) return;
        const Bh = this.countOpen(hh),
          {
            press: xh
          } = this;
        this.open = null, null === xh || bh - xh.atMs > IT || xh.forLockOnly && "open_lock" !== hh || this.watch(hh, Bh, xh.atMs) && (this.press = null)
      }
      emoteWheelOpened(hh, bh, Bh) {
        var xh, Vh;
        if (!this.deps.inGame()) return;
        const {
          open: kh
        } = this, Oh = Math.max(null !== (xh = null === (Vh = this.press) || void 0 === Vh ? void 0 : Vh.atMs) && void 0 !== xh ? xh : -1 / 0, bh);
        if (null !== kh && pT.has(kh.moment) && kh.pressMs === Oh) return;
        const vh = this.countOpen(hh);
        (null === kh || pT.has(kh.moment)) && (this.open = null, Bh - Oh <= IT && this.watch(hh, vh, Oh))
      }
      leftFirstPerson(hh, bh) {
        if (!this.deps.inGame()) return;
        const {
          open: Bh
        } = this;
        if (null !== Bh && pT.has(Bh.moment) && (this.ending = Bh, this.open = null), bh - hh > IT) return;
        const xh = this.countOpen("open_third_person");
        null === this.open && this.watch("open_third_person", xh, hh)
      }
      countOpen(hh) {
        var bh;
        const Bh = null !== (bh = this.page.get(hh)) && void 0 !== bh ? bh : {
          seen: 0,
          timed: 0
        };
        return this.page.set(hh, Bh), {
          counts: Bh,
          turn: 0 === Bh.seen++ ? "turn_first" : "turn_later"
        }
      }
      watch(hh, bh, Bh) {
        let {
          counts: xh,
          turn: Vh
        } = bh;
        if (xh.timed >= 3) return !1;
        xh.timed++;
        const kh = this.drewLast && this.deps.inFrame() && "open_third_person" !== hh;
        return this.open = {
          moment: hh,
          value: `${hh}:${Vh}`,
          pressMs: Bh,
          firstFrameMs: kh ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }, !0
      }
    }
    var NT = Bh(2129),
      gT = Bh(979),
      FT = Bh(8387),
      sT = Bh(44824);
    const qT = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class zT {
      constructor(hh) {
        this.deps = hh, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = hh.startedHiddenAtMs, this.hiddenFromStart = hh.startedHiddenAtMs >= 0
      }
      visibilityChanged(hh, bh) {
        if (hh) return this.end(bh, !0), this.hiddenAtMs = bh, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const Bh = bh - this.hiddenAtMs,
          xh = this.hiddenFromStart,
          Vh = xh ? sT.e : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(bh);
        const kh = this.deps.menuOpen(),
          Oh = kh && !this.menuSeen;
        this.menuSeen ||= kh, !this.deps.sampled || Bh < 1e3 || this.sent >= 5 || (this.show = {
          showMs: bh,
          hiddenMs: Bh,
          showIndex: this.shows,
          hideCause: Vh,
          startedHidden: xh,
          menuOpen: kh,
          firstMenuShow: Oh,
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
      animationFrame(hh) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const bh = this.show;
        if (null !== bh) {
          if (bh.firstRafMs < 0) bh.firstRafMs = hh;
          else {
            const Bh = hh - bh.lastRafMs;
            bh.firstGapMs < 0 && (bh.firstGapMs = Bh), bh.longestGapMs = Math.max(bh.longestGapMs, Bh)
          }
          bh.lastRafMs = hh, hh - bh.showMs >= 2e3 && this.end(hh, !1)
        }
      }
      frameRan(hh, bh) {
        const Bh = this.show;
        null !== Bh && ("skipped" === bh ? Bh.frameSkipped = !0 : (0, FT.d)(bh) && Bh.coreRenderUs < 0 && (Bh.coreRenderUs = hh.headerWord(RO.Z.RenderUs)))
      }
      stop() {
        var hh, bh;
        null === (hh = this.show) || void 0 === hh || null === (bh = hh.longFrames) || void 0 === bh || bh.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(hh, bh) {
        const Bh = this.show;
        if (null === Bh) return;
        this.show = null, this.sent++;
        const xh = {
          hidden_ms: Math.round(Bh.hiddenMs),
          window_ms: Math.round(hh - Bh.showMs),
          show_index: Bh.showIndex
        };
        Number.isNaN(Bh.hideCause.blurToHideMs) || (xh.blur_to_hide_ms = Math.round(Bh.hideCause.blurToHideMs)), Number.isNaN(Bh.hideCause.lockLossToHideMs) || (xh.lock_loss_to_hide_ms = Math.round(Bh.hideCause.lockLossToHideMs)), Bh.firstRafMs >= 0 && (xh.show_to_first_raf_ms = Math.round(Math.max(0, Bh.firstRafMs - Bh.showMs))), Bh.firstGapMs >= 0 && (xh.first_gap_ms = Math.round(Bh.firstGapMs), xh.longest_gap_2s_ms = Math.round(Bh.longestGapMs)), null !== Bh.longFrames && (xh.loaf_blocking_2s_ms = Math.round(Bh.longFrames.blockingBetween(Bh.showMs, Math.min(hh, Bh.showMs + 2e3))), Bh.longFrames.stop()), Bh.coreRenderUs >= 0 && (xh.core_render_us = Bh.coreRenderUs), this.deps.send({
          values: xh,
          context: {
            client: "wasm",
            renderer: qT[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== Bh.lossesAtShow),
            frame_skipped: String(Bh.frameSkipped),
            menu_open_at_show: String(Bh.menuOpen),
            first_menu_show_this_page: String(Bh.firstMenuShow),
            in_game: String(Bh.inGame),
            rehid: String(bh),
            started_hidden: String(Bh.startedHidden),
            hide_reason: Bh.hideCause.reason
          }
        })
      }
    }

    function cT() {
      var hh, bh;
      if ("undefined" === typeof PerformanceObserver || null === (hh = null === (bh = PerformanceObserver.supportedEntryTypes) || void 0 === bh ? void 0 : bh.includes("long-animation-frame")) || void 0 === hh || !hh) return null;
      const Bh = [],
        xh = hh => {
          Bh.push(...hh)
        },
        Vh = new PerformanceObserver((hh => {
          xh(hh.getEntries())
        }));
      return Vh.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(hh, bh) {
          xh(Vh.takeRecords());
          let kh = 0;
          for (const xh of Bh) xh.startTime + xh.duration > hh && xh.startTime < bh && (kh += xh.blockingDuration);
          return kh
        },
        stop() {
          Vh.disconnect()
        }
      }
    }
    var DT = Bh(39660),
      jT = Bh(44604);
    var eT = Bh(6499),
      GT = Bh(4579),
      yT = Bh(805),
      PT = Bh(879),
      rT = Bh(925),
      UT = Bh(933),
      AT = Bh(7331),
      MT = Bh(7308),
      ET = Bh(757),
      uT = Bh(6311),
      hH = Bh(7773),
      bH = Bh(42699),
      BH = Bh(6256),
      xH = Bh(42500),
      VH = Bh(42433),
      kH = Bh(39642);
    const OH = {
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
    class vH {
      constructor(hh) {
        this.update = hh, this.data = {}, this.fields = (ZH ??= (0, GT.e)(), ZH), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, AT.c)({
          refreshHz: hh.frame.refreshHz,
          msaa: hh.shell.msaa(),
          autoMsaaOff: (0, kH.d)()
        })
      }
      step(hh) {
        const bh = Math.min(this.fields.length, this.next + hh);
        for (; this.next < bh; this.next++) {
          const hh = this.fields[this.next].name;
          this.data[hh] = RH(hh, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let ZH = null;

    function RH(hh, bh, Bh) {
      var xh, Vh, kh, Oh, vh;
      const {
        shell: Zh,
        frame: Rh,
        pacing: nh,
        fps: oh,
        initialFps: Wh,
        lightFailures: Th,
        colyseusPing: Hh,
        page: th,
        spotDrawn: fh,
        worn: Xh,
        worldgen: Kh
      } = bh, {
        canvas: mh
      } = Zh;
      let wh;
      if ((0, yT.Sb)(hh)) wh = (0, GW.b)(hh);
      else if ((0, GW.j)(hh)) wh = th[hh];
      else if ((0, AT.d)(hh)) wh = Bh[hh];
      else switch (hh) {
        case "fps":
          wh = oh;
          break;
        case "dR":
          wh = Wh;
          break;
        case "gR":
          wh = (0, bW.A)((0, jT.f)().n);
          break;
        case "FR":
          wh = Math.max(mh.width, mh.height);
          break;
        case "sR":
          wh = Math.min(mh.width, mh.height);
          break;
        case "qR":
          wh = navigator.hardwareConcurrency || null;
          break;
        case "zR":
          wh = (0, iZ.getWebGpuSupported)();
          break;
        case "cR":
          wh = null === Zh.fallbackReason ? null : OH[Zh.fallbackReason];
          break;
        case "DR":
          wh = Rh.cpuFrameMs;
          break;
        case "jR":
          wh = Rh.refreshHz;
          break;
        case "eR":
          wh = Rh.cpuBottleneck;
          break;
        case "GR":
          wh = Rh.frameIntervalCv;
          break;
        case "yR":
          wh = Rh.frameMs;
          break;
        case "PR":
          wh = Rh.tickMs;
          break;
        case "bn":
          wh = Rh.mainBusyShare;
          break;
        case "Bn":
          wh = Rh.mainProbeDelayMs;
          break;
        case "rR":
          wh = Rh.longAnimationFramesPerMin;
          break;
        case "UR":
          wh = Rh.longAnimationFrameTimeShare;
          break;
        case "AR":
          wh = Rh.longAnimationFrameScriptShare;
          break;
        case "MR":
          wh = Rh.framesOver50msPerMin;
          break;
        case "ER":
          wh = Rh.framesOver100msPerMin;
          break;
        case "uR":
          wh = Rh.missedFramesPerMin;
          break;
        case "hn":
          wh = Rh.missedFramesMainIdlePerMin;
          break;
        case "xn":
          wh = Rh.gpuPassMs;
          break;
        case "Vn":
          wh = Rh.gpuSubmitToDoneMs;
          break;
        case "kn":
          wh = nh.lagP50Ms;
          break;
        case "vn":
          wh = nh.lagP90Ms;
          break;
        case "Zn":
          wh = nh.heldShare;
          break;
        case "Yn":
          wh = (0, fW.h)(Th);
          break;
        case "NR":
          wh = Hh;
          break;
        case "Rn":
        case "nn":
        case "Wn":
        case "Tn":
        case "Hn":
        case "tn":
        case "Xn":
        case "Kn":
        case "mn":
        case "wn":
        case "Cn":
        case "Jn":
        case "Sn":
          wh = null;
          break;
        case "Qn":
          wh = Kh.busyness;
          break;
        case "Ln":
          wh = Kh.tasksPerMin;
          break;
        case "pn":
          wh = Kh.keptPerMin;
          break;
        case "dn":
          wh = Kh.replacedPerMin;
          break;
        case "Nn":
          wh = Xh.wearers;
          break;
        case "bo":
          wh = (0, iZ.getPlatformType)();
          break;
        case "Bo":
          wh = (0, iZ.getGpuVendor)();
          break;
        case "xo":
          wh = xH.e[Zh.backend];
          break;
        case "Vo":
          wh = (0, ET.b)();
          break;
        case "ko":
          wh = (0, iZ.getOperatingSystem)();
          break;
        case "Oo":
          wh = (0, iZ.getTrafficSource)();
          break;
        case "vo":
          wh = null !== (xh = Gx.d.get("gameEntrySource")) && void 0 !== xh ? xh : PT.h;
          break;
        case "Zo":
          wh = null !== (Vh = Rh.frameLimiter) && void 0 !== Vh ? Vh : PT.h;
          break;
        case "Ro":
          wh = (0, rT.g)();
          break;
        case "oo":
          wh = null !== (kh = (0, UT.i)()) && void 0 !== kh ? kh : PT.h;
          break;
        case "Wo":
          wh = (0, rT.b)(mh.width, mh.height);
          break;
        case "Ho":
          wh = (0, GT.g)(-(new Date).getTimezoneOffset());
          break;
        case "Qo":
          wh = null !== (Oh = Zh.fallbackReason) && void 0 !== Oh ? Oh : PT.h;
          break;
        case "Jo":
          wh = "ready";
          break;
        case "ao":
          wh = (0, iZ.getSoftwareRenderer)();
          break;
        case "Xo":
          wh = (0, uT.d)();
          break;
        case "Ko":
          wh = (0, hH.g)().replayState;
          break;
        case "mo":
          wh = (0, hH.g)().replaySelection;
          break;
        case "wo":
          wh = null !== Zh.shaderPackReach() ? "true" : "false";
          break;
        case "Co":
          wh = bH.shaderPackPage.presetLabel(null !== Zh.shaderPackReach());
          break;
        case "Yo": {
          const hh = Zh.shaderPackImpl();
          wh = null === hh ? "none" : (0, VH.i)(hh, fh);
          break
        }
        case "Fo":
          wh = null !== (vh = Zh.shaderPackReach()) && void 0 !== vh && vh.sceneDepth ? "true" : "false";
          break;
        case "qo":
          wh = (0, VH.j)(Zh.shaderPackReach());
          break;
        case "zo":
          wh = (0, BH.c)();
          break;
        case "co":
          wh = gT.H;
          break;
        case "Uo":
          wh = (0, GW.m)();
          break;
        case "Ao":
          wh = MT.e;
          break;
        case "Mo":
          wh = Xh.shownBand;
          break;
        case "Eo":
          wh = Xh.nearBand;
          break;
        case "fo": {
          const hh = Zh.pM();
          wh = null === hh ? PT.h : String(hh);
          break
        }
        case "po":
        case "Io":
          wh = PT.h;
          break;
        default:
          throw new Error(`Unhandled field name: ${hh}`)
      }
      if (void 0 === wh) throw new Error(`Metric ${hh} has no value`);
      return wh
    }

    function nH(hh) {
      return new oH(hh)
    }
    class oH {
      constructor(hh) {
        var bh, xh, Vh;
        this.shell = hh, this.tracker = new jW, this.gpu = new UW, this.pacing = new uW, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new KT, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.joinedSinceNone = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new PW, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.gameJoinedMs = 0, this.mainStall = new VT(this.tracker, ((hh, bh, Bh, xh) => {
          this.shell.mainStalled(hh, bh, Bh, xh)
        }), (hh => this.shell.gM(hh))), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || this.flush(), this.stopFirstFlushPoll())
        }, this.onVisibility = hh => {
          var bh, Bh;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, hh.timeStamp), document.hidden) && (null === (bh = this.opens) || void 0 === bh || bh.hidden(), null === (Bh = this.fights) || void 0 === Bh || Bh.take(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          var hh;
          this.mainStall.unloading(), null === (hh = this.fights) || void 0 === hh || hh.cut()
        }, this.onPageHide = () => {
          var hh;
          null === (hh = this.fights) || void 0 === hh || hh.take(), this.sending.drain()
        }, this.showFrames = function(hh) {
          const bh = YW.thisPageLoadSampled;
          let Bh = 0;
          bh && "webgpu" !== hh.backend && hh.canvas.addEventListener("webglcontextlost", (() => {
            Bh++
          }));
          const xh = new sT.d,
            Vh = new zT({
              sampled: bh,
              backend: hh.backend,
              menuOpen: NT.t,
              inGame: () => hh.inGame(),
              renderLosses: () => Bh + gT.I.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: cT,
              hideCauses: xh,
              send: hh => {
                let {
                  values: bh,
                  context: Bh
                } = hh;
                (0, YW.logClientMeasurement)("tab_show_frames", bh, Bh)
              }
            });
          return bh && xh.listen(), Vh
        }(hh), this.opens = function(hh, bh) {
          if (!dT) return null;
          const Bh = new aT({
            inGame: () => hh.inGame(),
            inFrame: () => hh.inFrame(),
            taskBegan: () => {
              bh.missedFrames.onTask(performance.now())
            },
            taskEnded: () => {
              bh.missedFrames.onTaskEnd(performance.now())
            },
            report: Pv.cb
          });
          return Bh.listen(), bh.judgeFrames((hh => {
            Bh.rendered(hh)
          })), Bh
        }(hh, this.tracker.limiterTelemetry), this.fights = XT(hh), this.worldgen = new BT(hh.readWorldgenCounts), (0, DT.d)(hh.backend, hh.canvas, hh.adapterVendor), this.tracker.start((() => !hh.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), bh = "wasm", xh = () => {
          const {
            n: bh,
            sampleCount: Bh
          } = (0, jT.f)();
          return `${hh.backend}, quality steps aim at up to ${eT.c.target.maxFps} fps, pixel n ${bh}, msaa ${Bh}`
        }, Vh = bh => {
          bh.setLoadCounts(hh.readLoadCounts), this.frameDebug = bh, null !== this.game && bh.joined(!0, this.gameJoinedMs)
        }, (0, wV.m)("frame") && Bh.e(44).then((() => Bh(66047))).then((hh => {
          let {
            startFrameDebug: Bh
          } = hh;
          Vh(Bh(bh, xh()))
        }), (hh => {
          console.error("[debug:frame] the frame topic didn't load", hh)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(hh) {
        var bh;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(hh), this.tracker.onAnimationFrame(hh), null === (bh = this.frameDebug) || void 0 === bh || bh.animationFrame()
      }
      lastAnsweredPing() {
        return this.ping.lastAnswered()
      }
      sendsWent(hh, bh, Bh) {
        this.ping.onFrame(hh.headerWord(RO.Z.PingSent), bh), this.sendsStartMs = bh, this.sendsEndMs = Bh
      }
      frameRan(hh, bh, Bh, xh) {
        var Vh, kh, Oh;
        this.ping.onFrame(hh.headerWord(RO.Z.PingSent), Bh);
        const vh = this.tracker;
        this.pacing.onFrame(hh, vh.isSampling(), xh);
        const Zh = hh.headerWord(RO.Z.TickUs) / 1e3 + (0, wO.C)();
        var Rh;
        (vh.ZC(Zh), this.showFrames.frameRan(hh, xh), null !== this.game) && (null === (Rh = this.frameDebug) || void 0 === Rh || Rh.inGame());
        const nh = this.sendsStartMs >= bh ? this.sendsEndMs - this.sendsStartMs : 0,
          oh = Math.max(0, Bh - bh - Zh - nh);
        if ("drawn" !== xh) {
          var Wh, Th;
          if (null === (Wh = this.frameDebug) || void 0 === Wh || Wh.wasmFrame(hh, bh, Bh, xh, vh.isSampling(), Zh), vh.limiterTelemetry.missedFrames.onUndrawnFrame(bh, Bh), null === (Th = this.opens) || void 0 === Th || Th.undrawn(), "paced" === xh) this.pacedCpuMs += oh, this.mainStall.paced();
          else if ("skipped" === xh) {
            var Hh;
            this.mainStall.reset(), null === (Hh = this.fights) || void 0 === Hh || Hh.cut()
          }
          return
        }
        this.followGame(), null === (Vh = this.frameDebug) || void 0 === Vh || Vh.wasmFrame(hh, bh, Bh, xh, vh.isSampling(), Zh), this.mainStall.drawn(bh), vh.onFrameStart(bh), null === (kh = this.opens) || void 0 === kh || kh.drawn(bh, vh.limiterTelemetry.missedFrames.verdict), null === (Oh = this.fights) || void 0 === Oh || Oh.drawn(bh);
        this.gpu.onFrame(hh.headerWord(RO.Z.GpuSampled), hh.headerWord(RO.Z.GpuTimed), hh.headerWord(RO.Z.GpuFrameUs), vh.isSampling()) && vh.onGpuSampleStarted(), vh.onFrameCpu(oh + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(bh)
      }
      framePaced() {
        var hh;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (hh = this.frameDebug) || void 0 === hh || hh.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        null === this.shell.joinedGame() && (this.joinedSinceNone = !0), this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var hh, bh, Bh;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), null === (hh = this.frameDebug) || void 0 === hh || hh.left(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (bh = this.opens) || void 0 === bh || bh.stop(), null === (Bh = this.fights) || void 0 === Bh || Bh.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const hh = this.shell.joinedGame();
        if (hh !== this.game) {
          var bh;
          const kh = null === this.game;
          if (this.game = hh, null !== hh) {
            var Bh;
            const hh = kh || this.joinedSinceNone;
            hh && (this.gameJoinedMs = performance.now()), null === (Bh = this.frameDebug) || void 0 === Bh || Bh.joined(hh)
          } else {
            var xh;
            null === (xh = this.frameDebug) || void 0 === xh || xh.left()
          }
          var Vh;
          if (this.joinedSinceNone = !1, this.tracker.snapshotAndReset(), null === (bh = this.fights) || void 0 === bh || bh.gameLeft(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, kh) this.mainStall.newGame(), null === (Vh = this.fights) || void 0 === Vh || Vh.newGame();
          else this.mainStall.reset()
        }
        return null !== hh
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(hh) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = hh
        }
        this.fpsFrames++;
        const bh = hh - this.fpsSpanStartMs;
        if (!(bh < yW.c)) {
          if (!document.hidden) {
            const Bh = 1e3 * this.fpsFrames / bh;
            this.firstSpanFps ??= Bh, this.initialFps = this.firstSpanFps, this.fpsOverTime = Bh, (0, WO.m)({
              fps: Bh,
              startMs: this.fpsSpanStartMs,
              endMs: hh
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = hh
        }
      }
      flush() {
        this.sending.drain();
        const hh = this.followGame(),
          {
            cpuFrameMs: bh,
            refreshHz: Bh,
            cpuBottleneck: xh,
            frameIntervalCv: Vh,
            ...kh
          } = this.tracker.snapshotAndReset(),
          Oh = this.shell.inGame(),
          vh = Oh && this.inGameAtLastFlush,
          Zh = vh ? kh : function(hh) {
            let {
              frameLimiter: bh
            } = hh;
            return {
              ...qW,
              frameLimiter: null === bh ? null : "unknown"
            }
          }(kh),
          Rh = this.pacing.snapshotAndReset(vh),
          nh = (0, kT.l)();
        this.inGameAtLastFlush = Oh;
        const oh = this.shell.canSend(),
          Wh = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && oh);
        this.ranSinceFlush = !document.hidden && oh, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const Th = this.shell.shaderPackSpotFrames(),
          Hh = this.spotFramesAtLastFlush,
          th = null !== Th && null !== Hh && Th !== Hh && Th > 0;
        if (this.spotFramesAtLastFlush = Th, !hh || !oh) return;
        const fh = !this.hasFlushedSinceConnect;
        this.hasFlushedSinceConnect = !0;
        const Xh = performance.now(),
          mh = (0, GW.x)((0, GW.t)(Xh), this.unsentPage),
          wh = new vH({
            shell: this.shell,
            frame: {
              cpuFrameMs: bh,
              refreshHz: Bh,
              cpuBottleneck: xh,
              frameIntervalCv: Vh,
              ...Zh
            },
            pacing: Rh,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: mh,
            spotDrawn: th,
            worn: nh,
            worldgen: Wh
          }),
          lh = this.game;
        let Ch = null,
          ih = !1;
        this.sending.start([() => wh.step(40), () => (Ch = function(hh) {
          const bh = (0, QB.i)((0, Zk.g)(hh)),
            Bh = new Uint8Array(Kh._d.BYTES + bh.length);
          return new DataView(Bh.buffer).setUint16(0, Zk.c.AnalyticsUpdate, !0), Bh.set(bh, Kh._d.BYTES), Bh
        }(wh.data), !0), () => (ih = null !== Ch && this.send(lh, mh, Ch), !0), () => (ih && (0, GW.q)(wh.data, "wasm", Xh), !0)]), (document.hidden || fh) && this.sending.drain()
      }
      send(hh, bh, Bh) {
        return this.shell.joinedGame() === hh && this.shell.canSend() ? function(hh, bh, Bh) {
          return (0, Ok.c)(), hh(Kh.l.Send, bh, Bh)
        }(this.shell.writeCmd, fh.Ad, Bh) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, fW.g), !0) : (this.unsentPage = bh, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = bh, !1)
      }
    }
    var WH = Bh(1851),
      TH = Bh(1876),
      HH = Bh(1204),
      tH = Bh(810),
      fH = Bh(42815),
      XH = Bh(8185);
    const KH = new Set(["forward", "backward", "left", "right"].flatMap((hh => mT.l[hh]))),
      mH = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class wH {
      constructor(hh) {
        this.deps = hh, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(hh, bh, Bh) {
        const xh = lH(hh, bh);
        !this.reported && null !== xh && this.deps.inTouchLayout() && (this.held.add(xh), this.keys.add(`${hh||"none"}/${bh}`), this.since ??= Bh)
      }
      keyUp(hh, bh) {
        const Bh = lH(hh, bh);
        null !== Bh && this.held.delete(Bh), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(hh) {
        if (this.reported || null === this.since) return;
        const bh = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === bh) return void this.releaseAll();
        if (hh - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, bh)), this.padInHold ||= this.deps.padActive(), hh - this.since < 1500) return;
        const Bh = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, Bh || this.stillHolds++, (Bh || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: Bh,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (Bh ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function lH(hh, bh) {
      if ("" !== hh) return KH.has(hh) ? hh : null;
      const Bh = bh.toLowerCase();
      return mH.has(Bh) ? Bh : null
    }

    function CH() {
      const hh = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((hh => hh ? [hh.id.slice(0, 60)] : []));
      return hh.length > 0 ? hh.join(" | ") : "none"
    }

    function iH(hh) {
      const bh = hh.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, YW.logClientLineFromEveryPage)(bh, {
        ...(0, HH.d)(),
        client: "wasm",
        keys: hh.keys.slice(0, 120),
        holds: String(hh.holds),
        max_speed: hh.maxSpeed.toFixed(2),
        active_device: Gx.d.get("activeInputDevice"),
        pads: CH().slice(0, 160),
        pad_holds: String(hh.padHolds),
        focused: String(document.hasFocus()),
        site: tH.siteUsed,
        mobile: String((0, iZ.isMobile)()),
        Vo: (0, ET.b)(),
        android: String((0, TH.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, TH.g)(navigator.userAgent))
      })
    }

    function YH(hh) {
      const bh = new wH({
        speed: () => function(hh) {
          if (null === hh || void 0 === hh || !hh.isCoreRunning || !hh.localPlayerAlive()) return null;
          const bh = hh.api.apiView;
          return Math.hypot(Kh.r.localVel(bh, 0, 0), Kh.r.localVel(bh, 0, 2))
        }(hh()),
        inTouchLayout: () => Gx.d.get("isTouchScreen") && "inGame" === Gx.d.get("gameState") && !(0, NT.t)(),
        joystickPushed: fH.f,
        padActive: WH.i,
        report: iH
      });
      let Bh = 0;
      const xh = () => {
          window.clearInterval(Bh), Bh = 0
        },
        Vh = hh => {
          hh.repeat || (0, XH.c)(hh.target) || (bh.keyDown(hh.code, hh.key, performance.now()), bh.timing && 0 === Bh && (Bh = window.setInterval((() => {
            bh.sample(performance.now()), bh.done ? vh() : bh.timing || xh()
          }), 100)))
        },
        kh = hh => {
          bh.keyUp(hh.code, hh.key)
        },
        Oh = () => {
          bh.releaseAll()
        };
      window.addEventListener("keydown", Vh, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", kh, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", Oh);
      const vh = () => {
        xh(), window.removeEventListener("keydown", Vh, {
          capture: !0
        }), window.removeEventListener("keyup", kh, {
          capture: !0
        }), window.removeEventListener("blur", Oh)
      };
      return vh
    }
    var QH = Bh(10314);
    const LH = (0, Bx.o)("Noticeboard"),
      pH = (0, Bx.o)("Standing Noticeboard|meta|rot4|lrud");

    function dH(hh) {
      return LH <= hh && hh <= pH
    }
    const IH = new Uint8Array(pH - LH + 1);
    for (let vt = LH; vt <= pH; vt++) IH[vt - LH] = (0, QH.r)(Bx.l[vt].meta.metaStr);
    const JH = 64,
      SH = JH * JH,
      [aH, NH, gH, FH] = [0, 1, 2, 3];

    function sH(hh) {
      var bh, Bh;
      return "string" === typeof(null === hh || void 0 === hh || null === (bh = hh.persisted) || void 0 === bh || null === (Bh = bh.shared) || void 0 === Bh ? void 0 : Bh.text)
    }

    function qH(hh, bh) {
      let [Bh, , xh] = bh;
      const [Vh, , kh] = QH.y[hh][NH];
      return Bh * Vh + xh * kh
    }

    function zH(hh, bh, Bh) {
      return Bh[1] - bh[1] || qH(hh, bh) - qH(hh, Bh)
    }

    function cH(hh, bh, Bh, xh, Vh) {
      var kh;
      let Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hh(bh[0], bh[1], bh[2]);
      if (!(IH[Oh - LH] & 1 << Bh)) return null;
      const [vh, Zh, Rh] = QH.y[Vh][Bh], nh = [bh[0] + vh, bh[1] + Zh, bh[2] + Rh], oh = hh(nh[0], nh[1], nh[2]), Wh = null === (kh = Bx.l[oh]) || void 0 === kh ? void 0 : kh.meta;
      return (null === Wh || void 0 === Wh ? void 0 : Wh.rootId) === xh && Wh.rot === Vh && IH[oh - LH] & 1 << (1 ^ Bh) ? nh : null
    }

    function DH(hh, bh, Bh, xh) {
      const Vh = hh(bh, Bh, xh);
      if (!dH(Vh)) return null;
      const {
        rootId: kh,
        rot: Oh
      } = Bx.l[Vh].meta, vh = (bh, Bh) => {
        let xh = bh,
          Vh = 1;
        for (let vh = cH(hh, xh, Bh, kh, Oh); vh && Vh < JH; vh = cH(hh, xh, Bh, kh, Oh)) xh = vh, Vh++;
        return {
          end: xh,
          cells: Vh
        }
      }, Zh = vh(vh([bh, Bh, xh], aH).end, gH).end, Rh = vh(Zh, NH).cells, [nh, , oh] = QH.y[Oh][NH];
      let Wh = 1;
      hh: for (; Wh < JH; Wh++)
        for (let bh = 0; bh < Rh; bh++)
          if (!cH(hh, [Zh[0] + nh * bh, Zh[1] - Wh + 1, Zh[2] + oh * bh], FH, kh, Oh)) break hh;
      return {
        anchor: Zh,
        rootId: kh,
        rot: Oh,
        width: Rh,
        height: Wh
      }
    }

    function jH(hh, bh) {
      for (const Bh of function(hh) {
          let {
            anchor: bh,
            rot: Bh,
            width: xh,
            height: Vh
          } = hh;
          const [kh, , Oh] = QH.y[Bh][NH], vh = [];
          for (let Zh = 0; Zh < Vh; Zh++)
            for (let hh = 0; hh < xh; hh++) vh.push([bh[0] + kh * hh, bh[1] - Zh, bh[2] + Oh * hh]);
          return vh
        }(hh))
        if (sH(bh(Bh[0], Bh[1], Bh[2]))) return Bh;
      return null
    }

    function eH(hh, bh, Bh, xh, Vh) {
      const kh = hh(Bh, xh, Vh);
      if (!dH(kh)) return null;
      const {
        rootId: Oh,
        rot: vh
      } = Bx.l[kh].meta, Zh = [
        [Bh, xh, Vh]
      ], Rh = new Set([Zh[0].join()]);
      let nh = Zh[0],
        oh = null;
      for (let Wh = 0; Wh < Zh.length; Wh++) {
        const Bh = Zh[Wh];
        if (zH(vh, Bh, nh) < 0 && (nh = Bh), sH(bh(Bh[0], Bh[1], Bh[2]))) {
          const bh = DH(hh, Bh[0], Bh[1], Bh[2]);
          (!oh || zH(vh, bh.anchor, oh.anchor) < 0) && (oh = bh)
        }
        for (let bh = 0; bh < 4 && Zh.length < SH; bh++) {
          const xh = cH(hh, Bh, bh, Oh, vh);
          xh && !Rh.has(xh.join()) && (Rh.add(xh.join()), Zh.push(xh))
        }
      }
      return oh ??= DH(hh, nh[0], nh[1], nh[2]), {
        cells: Zh,
        topLeft: nh,
        rect: oh,
        textCell: jH(oh, bh)
      }
    }

    function GH(hh, bh, Bh) {
      const xh = new Map;
      return function(hh, bh, Bh) {
        var xh, Vh, kh, Oh, vh, Zh, Rh;
        const nh = eH(hh, bh, Bh[0], Bh[1], Bh[2]),
          oh = nh ? null !== (xh = nh.textCell) && void 0 !== xh ? xh : nh.rect.anchor : Bh,
          Wh = bh(oh[0], oh[1], oh[2]);
        return {
          pos: [Bh[0], Bh[1], Bh[2]],
          noticeboardSpan: nh && {
            width: nh.rect.width,
            height: nh.rect.height
          },
          text: null !== (Vh = null === Wh || void 0 === Wh || null === (kh = Wh.persisted) || void 0 === kh || null === (Oh = kh.shared) || void 0 === Oh ? void 0 : Oh.text) && void 0 !== Vh ? Vh : "",
          textSize: null !== (vh = null === Wh || void 0 === Wh || null === (Zh = Wh.persisted) || void 0 === Zh || null === (Rh = Zh.shared) || void 0 === Rh ? void 0 : Rh.textSize) && void 0 !== vh ? vh : null
        }
      }(((hh, Bh, xh) => bh.iZ(hh, Bh, xh)), ((bh, Bh, Vh) => {
        const kh = `${bh},${Bh},${Vh}`;
        return xh.has(kh) || xh.set(kh, (0, MV.c)(hh, bh, Bh, Vh)), xh.get(kh)
      }), Bh)
    }

    function yH(hh) {
      if (hh === Jv.d) return 0;
      const bh = (0, gv.b)(hh);
      if (void 0 !== bh && bh <= mO.MAX_BLOCK_ID) return bh;
      const Bh = (0, gv.b)(hh.split("|")[0]);
      if (void 0 !== Bh && Bh <= mO.MAX_BLOCK_ID && (0, mO.rootMetaDescOf)(Bh) === hh) return Bh;
      throw new Error(`Invalid block name. You sent ${hh}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function PH(hh) {
      const bh = null !== hh && 0 !== (Kh.r.playerFlags(hh.api.apiView, 0) & Kh.Ld.CursorAim);
      bh !== (0, iT.q)() && (0, iT.J)(bh, null !== hh)
    }

    function rH(hh) {
      return (0, sO.e)(qO.z, hh)
    }
    var UH = Bh(44836);
    const AH = new class {
      constructor(hh) {
        this.importGame = hh, this.loads = new Map, this.loaded = new Map
      }
      load(hh) {
        const bh = (0, Oh.wb)(hh);
        if (!vh.has(bh)) return Promise.resolve(void 0);
        let Bh = this.loads.get(bh);
        return Bh || (Bh = this.importGame(bh).then((hh => {
          const Bh = hh.default;
          if ("function" !== typeof Bh) throw new Error(`${bh}'s client code has no default-exported factory`);
          return this.loaded.set(bh, Bh), Bh
        })).catch((hh => {
          throw this.loads.delete(bh), hh
        })), this.loads.set(bh, Bh)), Bh
      }
      loadedFactory(hh) {
        const bh = (0, Oh.wb)(hh);
        if (!vh.has(bh)) return;
        const Bh = this.loaded.get(bh);
        if (!Bh) throw new Error(`${bh}'s client code started before it loaded`);
        return Bh
      }
    }((hh => Bh(54825)(`./${hh}/${hh}Client`)));
    let MH = null,
      EH = null;
    async function uH(hh) {
      MH ??= Promise.all([Bh.e(133), Bh.e(36)]).then((() => Bh(65981))).then((hh => {
        EH = hh.createDefaultClientPlugins
      }), (hh => {
        throw MH = null, hh
      })), await Promise.all([AH.load(hh), MH])
    }

    function ht(hh) {
      hh.load(new PV(Kv, new lv, void 0, Hv.f))
    }
    let bt = !1;
    const Bt = new WeakMap;

    function xt(hh) {
      try {
        hh()
      } catch (bh) {
        console.error("[bloxd-wasm-client] a session-end step failed", bh)
      }
    }

    function Vt(hh, bh) {
      ! function() {
        var hh, bh;
        xV.Howler.volume();
        const Bh = xV.Howler;
        null === (hh = Bh._autoResume) || void 0 === hh || hh.call(Bh), null === (bh = Bh._autoSuspend) || void 0 === bh || bh.call(Bh)
      }();
      const Bh = new Yh(bh.core, bh.memory, bh.audio);
      let Oh;
      try {
        Oh = new ev(Bh, bh.options)
      } catch (Th) {
        return hh.crash(yv.z, Th), null
      }(0, nh.d)(Gv(Bh, Oh));
      const vh = new po({
        running: hh,
        api: Bh,
        core: bh.core,
        memory: bh.memory,
        staleOr: bh.staleOr,
        reportFault: bh.reportReplayFault,
        options: bh.options,
        sessionInfo: bh.sessionInfo,
        replayShaderPack: bh.replayShaderPack
      });
      (0, wO.v)();
      const Wh = new Vv({
        api: Bh,
        tables: Oh,
        sessionInfo: bh.sessionInfo,
        gameFactory: hh => AH.loadedFactory(hh),
        defaultPlugins: (hh, bh, Bh, xh) => {
          if (null === EH) throw new Error("The default plugins started before they loaded");
          return EH(hh, bh, Bh, xh)
        },
        serverOptions: bh.options,
        onNetEvent: hh => {
          vh.netEvent(hh), bh.onNetEvent(hh)
        },
        playSound: (hh, Bh, xh, Vh, kh, Oh, vh) => bh.audio.playGame(hh, Bh, xh, Vh, kh, Oh, vh),
        preloadSounds: hh => {
          bh.audio.preload(qV(hh))
        },
        onSessionEnd: () => {
          xt(kh.i), xt(dv), xt((() => {
            Vh.f.closeDialog()
          })), xt((() => {
            bh.audio.endSession()
          }))
        },
        beforeWrite: bh.beforeWrite,
        beforeOp: bh.beforeOp,
        cameraScreen: pv,
        showCameraFacing: Iv,
        reportCameraFault: bh.reportCameraFault,
        onEventOverflow: bh.onEventOverflow,
        screenBandY: Rh.m,
        replayEntities: vh.entityHooks,
        hasPackModel: bh.hasPackModel,
        connectionSuspended: bh.connectionSuspended,
        batchUpdates: hh => {
          (0, xh.unstable_batchedUpdates)(hh)
        }
      });
      return Wh.attach(hh), Bt.set(Wh, vh), Zv(Wh.items, bh.audio), bh.audio.preload(qV(Tv)),
        function(hh) {
          hh.setClientFreeCameraGrant("isDev", !1);
          const bh = bh => {
            hh.setClientFreeCameraGrant("hasDeveloperRank", bh.playerHasRank("developer"))
          };
          Ot.set(hh, (0, Zh.m)("userContextUpdated", bh))
        }(Wh), bt || (bt = !0, (0, Zh.m)("appManagerUpdated|menuStack", (hh => {
          0 === hh.length && (0, oh.u)().includes(oh.f) && (0, oh.y)(oh.f)
        }))), Wh
    }

    function kt(hh) {
      try {
        hh.closeGame()
      } finally {
        var bh, Bh;
        null === (bh = Bt.get(hh)) || void 0 === bh || bh.stop(), Bt.delete(hh), null === (Bh = Ot.get(hh)) || void 0 === Bh || Bh(), Ot.delete(hh)
      }
    }
    const Ot = new WeakMap
  },
  39660: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      c: () => nh,
      d: () => Oh
    });
    var xh = Bh(87),
      Vh = Bh(777),
      kh = Bh(6528);

    function Oh(hh, bh, Bh) {
      if ("webgpu" === hh) return Bh ? ((0, xh.seedGpuVendor)(Bh), {
        vendor: Bh,
        renderer: ""
      }) : null;
      try {
        const Bh = oh(hh, bh);
        "webgl" === hh && Bh && (0, Vh.H)(Bh);
        const Oh = null === Bh || void 0 === Bh ? void 0 : Bh.getExtension("WEBGL_debug_renderer_info");
        if (Bh && Oh) {
          const hh = String(Bh.getParameter(Oh.UNMASKED_VENDOR_WEBGL)),
            bh = String(Bh.getParameter(Oh.UNMASKED_RENDERER_WEBGL));
          return (0, xh.seedGpuVendor)(hh), (0, Vh.L)(hh, bh), (0, kh.o)(bh), {
            vendor: hh,
            renderer: bh
          }
        }
        Bh && (0, Vh.L)(String(Bh.getParameter(Bh.VENDOR)), String(Bh.getParameter(Bh.RENDERER)))
      } catch {}
      return (0, kh.x)(), null
    }
    const vh = !0;
    let Zh = !1;

    function Rh(hh) {
      const bh = [];
      try {
        const Bh = oh("webgl", hh);
        if (Bh) {
          const hh = Bh.getExtension("WEBGL_debug_renderer_info"),
            xh = [Bh.VENDOR, Bh.RENDERER, ...hh ? [hh.UNMASKED_VENDOR_WEBGL, hh.UNMASKED_RENDERER_WEBGL] : []];
          bh.push(...xh.map((hh => String(Bh.getParameter(hh)))))
        }
      } catch {}
      const Bh = bh.join(" ");
      Zh = vh && /PowerVR|Imagination/.test(Bh) && Bh.includes("ANGLE"), Zh && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function nh() {
      return Zh
    }

    function oh(hh, bh) {
      return "transferControlToOffscreen" in bh ? "webgl" === hh ? bh.getContext("webgl2") : bh.getContext("webgl") : bh.getContext("webgl2")
    }
  },
  54787: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Wh,
      e: () => vh
    });
    var xh = Bh(10302),
      Vh = Bh(10287),
      kh = Bh(133),
      Oh = Bh(6719);
    const vh = {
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
      ...Zh("White"),
      ...Zh("Orange"),
      ...Zh("Magenta"),
      ...Zh("Light Blue"),
      ...Zh("Yellow"),
      ...Zh("Lime"),
      ...Zh("Pink"),
      ...Zh("Gray"),
      ...Zh("Light Gray"),
      ...Zh("Cyan"),
      ...Zh("Purple"),
      ...Zh("Blue"),
      ...Zh("Brown"),
      ...Zh("Green"),
      ...Zh("Red"),
      ...Zh("Black"),
      ...Zh("Draugr"),
      ...Zh("Skull"),
      ...Zh("Rainbow"),
      ...Rh("Sheep"),
      ...Rh("Cow"),
      ...Rh("Pig"),
      ...Rh("Horse"),
      ...Rh("Camel"),
      ...Rh("Wolf"),
      ...Rh("Deer"),
      ...Rh("Wildcat"),
      ...nh("Radar"),
      ...nh("Inactive Radar"),
      ...nh("Active Radar"),
      ...oh("Magenta"),
      ...oh("Light Gray"),
      ...oh("Red"),
      ...oh("White"),
      ...oh("Orange"),
      ...oh("Light Blue"),
      ...oh("Yellow"),
      ...oh("Lime"),
      ...oh("Pink"),
      ...oh("Gray"),
      ...oh("Cyan"),
      ...oh("Purple"),
      ...oh("Blue"),
      ...oh("Brown"),
      ...oh("Green"),
      ...oh("Black"),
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
        const hh = "Lunite Auto Miner";
        return {
          [hh]: {
            positions: [{
              block: hh,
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
          [`${hh}|meta|rot2`]: {
            positions: [{
              block: `${hh}|meta|rot2`,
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
          [`${hh}|meta|rot3`]: {
            positions: [{
              block: `${hh}|meta|rot3`,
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
          [`${hh}|meta|rot4`]: {
            positions: [{
              block: `${hh}|meta|rot4`,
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
        const hh = {
            1: hh => ({
              x: 0,
              z: hh
            }),
            2: hh => ({
              x: hh,
              z: 0
            }),
            3: hh => ({
              x: 0,
              z: -hh
            }),
            4: hh => ({
              x: -hh,
              z: 0
            })
          },
          bh = {};
        for (let Bh = 1; Bh <= 4; Bh++) {
          const Vh = 1 === Bh ? "" : `|meta|rot${Bh}`;
          bh[`${xh.b[0].block}${Vh}`] = {
            positions: xh.b.map((bh => {
              let {
                block: xh,
                y: kh,
                z: Oh
              } = bh;
              return {
                block: `${xh}${Vh}`,
                y: kh,
                ...hh[Bh](Oh)
              }
            }))
          }
        }
        return bh
      }(),
      ... function() {
        const hh = {};
        for (let bh = 1; bh <= xh.n; bh++) {
          const Bh = (0, xh.ac)(bh),
            Vh = xh.o[bh - 1],
            kh = [{
              block: Bh,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const hh of xh.g)
            for (let bh = 1; bh <= Vh; bh++) {
              if ("southwest" === hh && 1 === bh) continue;
              const {
                x: Bh,
                z: Vh
              } = xh.j[hh];
              kh.push({
                block: (0, xh.Zb)(hh, bh),
                x: Bh,
                y: bh - 1,
                z: Vh
              })
            }
          hh[Bh] = {
            positions: kh
          }
        }
        return hh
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
        const hh = {};
        for (const bh in Vh.l) {
          const {
            model: Bh,
            meta: xh
          } = Vh.l[bh];
          if ("door" === Bh && !bh.includes("|") && !bh.startsWith("_") && bh === xh.rootName)
            for (let Vh = 1; Vh <= 4; Vh++)
              for (const Bh of [!1, !0]) {
                const xh = (0, Oh.m)(bh, Vh, Bh);
                hh[xh] = {
                  positions: [{
                    block: xh,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, Oh.m)(`_${bh} Top`, Vh, Bh),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return hh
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

    function Zh(hh) {
      return {
        [`${hh} Banner`]: {
          positions: [{
            block: `${hh} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${hh} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${hh} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${hh} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${hh} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${hh} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${hh} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${hh} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${hh} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${hh} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${hh} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${hh} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${hh} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${hh} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function Rh(hh) {
      const bh = (0, kh.Bb)(hh);
      return {
        [bh]: {
          positions: [{
            block: bh,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bh} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${bh} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${bh} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${bh}|meta|rot2`]: {
          positions: [{
            block: `${bh}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bh} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${bh} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${bh} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${bh}|meta|rot3`]: {
          positions: [{
            block: `${bh}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bh} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${bh} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${bh} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${bh}|meta|rot4`]: {
          positions: [{
            block: `${bh}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${bh} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${bh} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${bh} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function nh(hh) {
      const bh = `_${hh} Back`,
        Bh = `_${hh} Dish`;
      return {
        [hh]: {
          positions: [{
            block: hh,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: bh,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: Bh,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${hh}|meta|rot2`]: {
          positions: [{
            block: `${hh}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${bh}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${Bh}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${hh}|meta|rot3`]: {
          positions: [{
            block: `${hh}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${bh}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${Bh}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${hh}|meta|rot4`]: {
          positions: [{
            block: `${hh}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${bh}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${Bh}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function oh(hh) {
      const bh = `Small ${hh} Pod`;
      return {
        [bh]: {
          positions: [{
            block: bh,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${hh} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${hh} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const Th in vh) {
      for (const hh of vh[Th].positions)
        if (hh.id = Vh.l[hh.block].id, Th === hh.block && (0 !== hh.x || 0 !== hh.y || 0 !== hh.z)) throw new Error(`Multiblock "${Th}" has main block "${hh.block}" at non-origin position (${hh.x}, ${hh.y}, ${hh.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      vh[Vh.l[Th].id] = vh[Th]
    }
    const Wh = {};
    for (const Th in vh)
      for (const {
          block: hh,
          x: bh,
          y: Bh,
          z: xh
        }
        of vh[Th].positions) {
        const kh = {
          mainMultiblock: Th,
          compX: bh,
          compY: Bh,
          compZ: xh
        };
        Wh[hh] = kh, Wh[Vh.l[hh].id] = kh
      }
  },
  44466: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      d: () => Vh
    });
    const xh = ["creative", "useCreativeInventory"];

    function Vh(hh) {
      return Boolean(hh("creative")) || Boolean(hh("useCreativeInventory"))
    }
  },
  39388: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      c: () => vh,
      d: () => Oh,
      g: () => Vh,
      j: () => xh
    });
    const xh = {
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
      Vh = "/textures/dayNight/sun.png",
      kh = "/textures/dayNight/moon.png",
      Oh = "/textures/dayNight/stars",
      vh = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45790: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh,
      g: () => kh,
      j: () => vh,
      l: () => Oh,
      p: () => Rh
    });
    const xh = 64,
      Vh = 8e3,
      kh = 20,
      Oh = 10,
      vh = 5e3,
      Zh = vh + 3e3;

    function Rh(hh, bh) {
      const Bh = JSON.stringify(bh);
      return 0 === hh.length || hh.length > xh || Bh.length > Vh ? (console.error(`Not sending game message ${JSON.stringify(hh.slice(0,xh))}: its type must be 1-${xh} characters and its data's JSON at most ${Vh} (${Bh.length})`), null) : {
        ov: hh,
        Wv: Bh
      }
    }
  },
  44450: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      e: () => vh
    });
    var xh = Bh(133),
      Vh = Bh(10368);
    const kh = new Set(Vh.h),
      Oh = new Map;

    function vh(hh, bh) {
      let Bh = Oh.get(bh);
      void 0 === Bh && (Bh = new Map, Oh.set(bh, Bh));
      let Vh = Bh.get(hh);
      return void 0 === Vh && (Vh = `${hh}${(0,xh.m)(bh)}`, Bh.set(hh, Vh)), Vh
    }
  },
  54794: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh
    });
    const xh = {
      CR: 1,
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
for (const hh in modules) Object.freeze(modules[hh]);