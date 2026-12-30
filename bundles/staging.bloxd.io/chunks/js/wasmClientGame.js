export const id = 82;
export const ids = [82];
export const modules = {
  54745: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Sw,
      h: () => Ww,
      i: () => Yw,
      j: () => Mw,
      l: () => Dw
    });
    var sw = xw(942),
      Kw = xw(4736),
      ow = xw(3770),
      vw = xw(448);
    const Ow = Object.freeze({
      wearers: null,
      shownBand: sw.d,
      nearBand: sw.d
    });

    function Ww() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function Sw(ww) {
      for (const dw of Kw.q) ww[dw] = 0
    }
    const Cw = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let Hw = 0,
      bw = 0;

    function mw(ww, dw) {
      var xw, sw;
      const Kw = ww[dw];
      return void 0 !== Kw && "default" !== (null !== (xw = null === (sw = (0, ow.j)(dw, Kw)) || void 0 === sw ? void 0 : sw.cosmeticPack) && void 0 !== xw ? xw : "default")
    }

    function Dw(ww, dw, xw, sw) {
      ww.players++, ww.aura += xw ? 1 : 0, ww.pet += sw ? 1 : 0, ww.cape += void 0 !== dw.cape && dw.cape !== vw.e ? 1 : 0, ww.other += mw(dw, "walk") || mw(dw, "hands") ? 1 : 0
    }

    function Yw(ww, dw) {
      for (const xw of Kw.q) Cw[xw] += ww[xw];
      Hw += dw, bw++
    }

    function tw(ww, dw, xw) {
      const sw = Math.round(ww),
        Kw = dw.findIndex((ww => sw < ww));
      return xw[Kw < 0 ? dw.length : Kw]
    }

    function Mw() {
      if (0 === bw) return Ow;
      const ww = {
        wearers: Kw.q.map((ww => Cw[ww] / bw)),
        shownBand: tw(Hw / bw, [1, 4, 12], sw.J),
        nearBand: tw(Cw.players / bw, [2, 6, 16], sw.x)
      };
      return Sw(Cw), Hw = 0, bw = 0, ww
    }
  },
  45838: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      d: () => vw
    });
    var sw = xw(149),
      Kw = xw(39954);

    function ow(ww, dw) {
      return "pet" === ww || "aura" === ww ? (0, Kw.d)(dw, ww) : null
    }

    function vw(ww, dw) {
      var xw, ow, vw;
      return null !== (xw = null !== (ow = (0, sw.e)(ww, dw)) && void 0 !== ow ? ow : null === (vw = (0, Kw.h)(dw)) || void 0 === vw ? void 0 : vw.ownInFirstPerson) && void 0 !== xw && xw
    }
  },
  10813: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      g: () => ow
    });
    var sw = xw(10795);
    let Kw = {
      open: async () => {
        throw new Error(sw.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ow(ww) {
      Kw = ww
    }

    function vw() {
      return Kw
    }
  },
  54737: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      g: () => Kw
    });
    const sw = new Map;

    function Kw(ww, dw) {
      sw.set(ww, dw)
    }

    function ow(ww) {
      return ww ? sw.get(ww) : void 0
    }
  },
  10795: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => Sw,
      e: () => Cw,
      g: () => Ww
    });
    var sw = xw(17);
    const Kw = 1500,
      ow = 1e3,
      vw = {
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
      Ow = new Set(Object.values(vw).filter((ww => "Error" === ww.type)).map((ww => ww.text)));

    function Ww(ww) {
      return ww instanceof Error && Ow.has(ww.message) ? ww.message : void 0
    }

    function Sw(ww) {
      sw.m.Mb("hideBottomMessage", ww.text)
    }

    function Cw(ww) {
      var dw;
      const xw = null !== (dw = ww.timeoutMs) && void 0 !== dw ? dw : "Error" === ww.type ? Kw : ow;
      sw.m.Mb("showBottomMessage", {
        message: ww.text,
        timeoutLength: xw,
        type: ww.type
      })
    }
  },
  45832: (ww, dw, xw) => {
    function sw(ww) {
      switch (ww.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    xw.d(dw, {
      b: () => ow,
      c: () => vw,
      f: () => Kw,
      j: () => sw
    });
    const Kw = 8,
      ow = 4,
      vw = 3
  },
  54741: (ww, dw, xw) => {
    function sw(ww, dw) {
      return dw < 0 || ww < dw ? ww : ww - dw
    }
    xw.d(dw, {
      b: () => sw
    })
  },
  13755: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(14),
      Kw = xw(1183),
      ow = xw(106);

    function vw() {
      const ww = sw.c.get("clientEscMenuOptions");
      return sw.c.get("isTouchScreen") || (0, ow.isMobile)() ? (0, Kw.v)(ww) : ww.mouseSensitivity
    }
  },
  54733: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw,
      g: () => Kw
    });
    const sw = ["recording", "freecam", "keyframe"];

    function Kw() {
      const ww = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ww[1]) << 32n | BigInt(ww[0])
    }
  },
  44460: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw,
      f: () => Ww,
      h: () => Ow
    });
    var sw = xw(1635),
      Kw = xw(44435);
    const ow = new TextDecoder,
      vw = new TextEncoder;

    function Ow(ww, dw) {
      const xw = ww.queries.entityName(dw);
      if (xw === Kw.Qc) return;
      const vw = ww.memoryData(ww.scratch(), 4 + xw, 4, "entity_name's answer");
      if (!vw) return;
      const Ow = vw.getUint32(0, !0),
        Ww = ow.decode(new Uint8Array(vw.buffer, vw.byteOffset + 4, xw));
      return (0, sw.d)(Ww, !1, Ow === Kw.ge ? null : Ow)
    }

    function Ww(ww, dw, xw) {
      const sw = vw.encode(xw);
      if (sw.length > Kw.Fb) return !1;
      const ow = ww.memoryView(Uint8Array, ww.scratch(), sw.length, "has_effect's name");
      return !!ow && (ow.set(sw), 1 === ww.queries.hasEffect(dw, sw.length))
    }

    function Sw(ww, dw, xw, sw) {
      const vw = ww.queries.blockData(dw, xw, sw);
      if (vw === Kw.Qc) return;
      const Ow = ww.memoryView(Uint8Array, ww.scratch(), vw, "block_data's answer");
      return Ow ? JSON.parse(ow.decode(Ow)) : void 0
    }
  },
  39792: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      e: () => Ww
    });
    var sw = xw(14);
    const Kw = 24,
      ow = "farNametags",
      vw = 1e5;

    function Ow() {
      var ww;
      return null === (ww = sw.c.get("showDistantNametags")) || void 0 === ww || ww
    }

    function Ww() {
      var ww;
      return null !== (ww = function() {
        const ww = new URLSearchParams(window.location.search).get(ow),
          dw = null === ww || "" === ww ? NaN : Number(ww);
        return Number.isFinite(dw) && dw >= 0 ? Math.min(dw, vw) : null
      }()) && void 0 !== ww ? ww : Ow() ? 0 : Kw
    }
  },
  45825: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      blockIdOf: () => ZD,
      clearWasmCameraScreen: () => hO,
      creativeItemIds: () => fv.creativeItemIds,
      decodeMapSettings: () => BD,
      drainTextRerasters: () => aH.d,
      enchantmentPerksOf: () => fv.enchantmentPerksOf,
      endGameHost: () => WY,
      followCursorAim: () => XD,
      followMenuPrefs: () => uW,
      loadAudio: () => sY,
      loadClientGame: () => xY,
      loadTextIcons: () => aH.e,
      rasterText: () => iH.b,
      readBoardToEdit: () => FD,
      readDrawCensus: () => LD.e,
      reloadTextImages: () => aH.k,
      setTextHost: () => aH.o,
      setTextLocalPlayer: () => aH.p,
      showInCreativeInvenOf: () => fv.showInCreativeInvenOf,
      startGameHost: () => OY,
      startShellAnalytics: () => mD,
      startSkyFeed: () => Db,
      textChanged: () => aH.u,
      warmText: () => iH.i,
      wasmCameraScreen: () => jO,
      watchTouchWalkKeys: () => JD
    });
    var sw = xw(77),
      Kw = (xw(42785), xw(1417)),
      ow = xw(42980),
      vw = xw(161);
    const Ow = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Ww = xw(17),
      Sw = xw(6988),
      Cw = xw(42978),
      Hw = xw(1688),
      bw = xw(460),
      mw = xw(168),
      Dw = xw(469);
    const Yw = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Dw.o.map((ww => `${ww} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...mw.g, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var tw = xw(8524),
      Mw = xw(42417),
      nw = xw(44435);
    const Vw = nw.Lb / 4,
      Iw = nw.n.PlaySound,
      Nw = nw.n.SoundReset,
      Pw = tw.nb.ReplayFailed,
      yw = tw.nb.RecorderEvent;
    class Ew {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ww, this.memory = dw, this.audio = xw, this.serverIds = new Int32Array(256).fill(nw.nd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(nw.u.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new nw._(ww, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.Sww(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ww, dw) {
        const xw = this.eventView();
        return new Uint8Array(xw.buffer, xw.byteOffset + ww, dw)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return nw.u.localId(this.apiView, 0)
      }
      localDeaths() {
        return nw.u.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ww = this.apiView,
          dw = nw.u.entRenderPtr(ww, 0),
          xw = nw.u.entVisPtr(ww, 0),
          sw = nw.u.entCapacity(ww, 0);
        if (dw !== this.renderPtr || xw !== this.visPtr || sw !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = dw, this.visPtr = xw, this.capacity = sw, this.renderBuffer = this.buffer;
          const ww = this.memoryView(Float32Array, dw, sw * Vw, "the render array"),
            Kw = this.memoryView(Uint8Array, xw, sw, "the visibility array");
          this.renderCapacity = ww && Kw ? sw : 0, this.render = ww && Kw ? ww : new Float32Array(0), this.vis = ww && Kw ? Kw : new Uint8Array(0)
        }
      }
      memoryView(ww, dw, xw, sw) {
        try {
          return (0, Mw.r)(ww, this.memory().buffer, dw, xw, sw)
        } catch (Kw) {
          return this.keepCorruption(Kw), null
        }
      }
      memoryData(ww, dw, xw, sw) {
        try {
          return (0, Mw.f)(this.memory().buffer, ww, dw, xw, sw)
        } catch (Kw) {
          return this.keepCorruption(Kw), null
        }
      }
      scratchData(ww, dw) {
        const xw = this.scratch(),
          sw = this.scratchView;
        return (null === sw || void 0 === sw ? void 0 : sw.buffer) === this.memory().buffer && sw.byteOffset === xw && sw.byteLength >= ww ? sw : (this.scratchView = this.memoryData(xw, ww, 8, dw), this.scratchView)
      }
      reportCorruption(ww) {
        this.keepCorruption(new Mw.e(ww))
      }
      keepCorruption(ww) {
        if (!(ww instanceof Mw.e)) throw ww;
        this.corruption ??= ww
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ww, dw, xw) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: sw,
          len: Kw
        } = ww;
        this.eventsPtr = sw, this.eventsLen = Kw, this.eventsBuffer = null;
        const ow = this.eventView();
        for (let Sw = 0; Sw < Kw;) {
          const ww = ow.getUint32(Sw, !0),
            xw = 65535 & ww,
            sw = ww >>> 16,
            Kw = Sw + tw.kb;
          if (xw === nw.n.EntitySpawned) {
            var vw;
            if (sw !== nw.Rb.BYTES) throw Uw(xw, Sw, sw);
            const ww = nw.Rb.serverId(ow, Kw);
            this.spawned(ww, nw.Rb.index(ow, Kw), nw.Rb.kind(ow, Kw)), null === (vw = dw.entityAdded) || void 0 === vw || vw.call(dw, ww)
          } else if ((xw === nw.n.ChunkSlot || xw === nw.n.EntityInfoChanged) && !(0, nw.te)(xw, ow, Kw, sw, dw)) throw Uw(xw, Sw, sw);
          Sw = Kw + (0, tw._e)(sw)
        }
        try {
          var Ow;
          null === (Ow = dw.afterPrescan) || void 0 === Ow || Ow.call(dw), this.throwCorruption(), !xw() && this.dispatch(ww, dw, xw) && (this.throwCorruption(), this.applyListener(), void 0 !== ww.afterWalkMs && (ww.afterWalkMs = performance.now()), dw.afterWalk(ww.kind)), this.throwCorruption()
        } catch (Ww) {
          throw Ww instanceof Mw.e && (this.corruption ??= Ww), Ww
        } finally {
          xw() || null !== this.corruption || this.applyDespawns(Kw, dw)
        }
      }
      applyDespawns(ww, dw) {
        const xw = this.eventView();
        for (let Kw = 0; Kw < ww;) {
          const ww = xw.getUint32(Kw, !0),
            ow = Kw + tw.kb;
          if ((65535 & ww) === nw.n.EntityDespawned && ww >>> 16 === nw.Rb.BYTES) {
            const ww = nw.Rb.serverId(xw, ow);
            var sw;
            if (this.despawned(ww, nw.Rb.index(xw, ow))) null === (sw = dw.entityRemoved) || void 0 === sw || sw.call(dw, ww)
          }
          Kw = ow + (0, tw._e)(ww >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ww, dw, xw) {
        const {
          len: sw,
          net: Kw,
          netOffsets: ow
        } = ww;
        let vw = this.eventView(),
          Ow = 0;
        const Ww = dw.netBatch;
        for (let Ew = 0; Ew < sw;) {
          const ww = vw.getUint32(Ew, !0),
            fw = 65535 & ww,
            Jw = ww >>> 16,
            pw = Ew + tw.kb,
            iw = Ow < Kw.length && ow[Ow] === Ew;
          if (iw && null !== Ww && void 0 !== Ww && Ww.joins(Kw[Ow])) {
            const ww = Ow;
            let Sw = pw + (0, tw._e)(Jw);
            for (Ow++; Sw < sw && Ow < Kw.length && ow[Ow] === Sw && Ww.joins(Kw[Ow]);) Sw += tw.kb + (0, tw._e)(vw.getUint32(Sw, !0) >>> 16), Ow++;
            const Cw = Ow;
            if (Ww.run((() => {
                for (let sw = ww; sw < Cw && !xw(); sw++) dw.netEvent(Kw[sw])
              })), xw()) return !1;
            vw = this.eventView(), Ew = Sw;
            continue
          }
          let aw = !1;
          if (iw) dw.netEvent(Kw[Ow]), Ow++, aw = !0;
          else if (fw === tw.nb.LocalPlayerBound) {
            var Sw;
            if (Jw !== tw.Zb) throw Uw(fw, Ew, Jw);
            null === (Sw = dw.localPlayerBound) || void 0 === Sw || Sw.call(dw, vw.getInt32(pw, !0)), aw = !0
          } else if (fw === tw.nb.LocalHurt) {
            var Cw;
            if (Jw !== tw.Yb) throw Uw(fw, Ew, Jw);
            null === (Cw = dw.localHurt) || void 0 === Cw || Cw.call(dw, vw.getInt32(pw, !0), vw.getFloat32(pw + 4, !0), vw.getUint32(pw + 8, !0)), aw = !0
          } else if (fw === tw.nb.AttackHit) {
            var Hw;
            if (Jw !== tw.o) throw Uw(fw, Ew, Jw);
            const ww = vw.getFloat32(pw, !0),
              xw = vw.getFloat32(pw + 4, !0),
              sw = vw.getFloat32(pw + 8, !0),
              Kw = vw.getUint32(pw + 12, !0);
            null === (Hw = dw.attackHit) || void 0 === Hw || Hw.call(dw, ww, xw, sw, 0 !== (Kw & tw.C.Crit), 0 !== (Kw & tw.C.HitSelf))
          } else if (fw === tw.nb.PhysicsType) {
            var bw;
            if (Jw !== tw.wc) throw Uw(fw, Ew, Jw);
            null === (bw = dw.physicsType) || void 0 === bw || bw.call(dw, vw.getUint32(pw, !0), vw.getInt32(pw + 4, !0)), aw = !0
          } else if (fw === tw.nb.VehicleEffect) {
            var mw;
            const ww = Tw(vw, pw, Jw);
            if (null === ww) throw Uw(fw, Ew, Jw);
            null === (mw = dw.vehicleEffect) || void 0 === mw || mw.call(dw, ww.op, ww.name, ww.icon, ww.level, ww.durationMs), aw = !0
          } else if (fw === tw.nb.ZoomChanged) {
            var Dw;
            if (Jw !== tw.Fe) throw Uw(fw, Ew, Jw);
            null === (Dw = dw.zoomChanged) || void 0 === Dw || Dw.call(dw, vw.getFloat32(pw, !0), vw.getUint8(pw + 4)), aw = !0
          } else if (fw === tw.nb.ZoomDisabled) {
            var Yw;
            if (0 !== Jw) throw Uw(fw, Ew, Jw);
            null === (Yw = dw.zoomDisabled) || void 0 === Yw || Yw.call(dw), aw = !0
          } else if (fw === tw.nb.BhopDisabled) {
            var Mw;
            if (0 !== Jw) throw Uw(fw, Ew, Jw);
            null === (Mw = dw.bhopDisabled) || void 0 === Mw || Mw.call(dw), aw = !0
          } else if (fw === tw.nb.GameCamera) {
            var Vw;
            null === (Vw = dw.gameCamera) || void 0 === Vw || Vw.call(dw, new Uint8Array(vw.buffer, vw.byteOffset + pw, Jw).slice()), aw = !0
          } else if (fw === nw.n.ChunkSlot || fw === nw.n.EntityInfoChanged);
          else if (fw >= Iw && fw <= Nw) {
            if (this.audio && !this.audio.onAudioEvent(fw, vw, pw, Jw)) throw Uw(fw, Ew, Jw)
          } else if (fw >= Pw && fw <= yw) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(fw, vw, pw, Jw)) throw Uw(fw, Ew, Jw);
              aw = !0
            }
          } else if (fw >= nw.Dd && fw <= nw.Fd && fw !== tw.nb.EnvLighting) {
            if (!(0, nw.te)(fw, vw, pw, Jw, dw)) throw Uw(fw, Ew, Jw);
            aw = !0
          }
          if (aw) {
            if (xw()) return !1;
            vw = this.eventView()
          }
          Ew = pw + (0, tw._e)(Jw)
        }
        return !xw()
      }
      applyListener() {
        var ww;
        if (!this.audio) return;
        const dw = nw.u.audioViewPtr(this.apiView, 0),
          xw = this.memory().buffer;
        let sw = this.audioView;
        (null === (ww = sw) || void 0 === ww ? void 0 : ww.buffer) === xw && sw.byteOffset === dw || (sw = (0, Mw.f)(xw, dw, nw.x.BYTES, 8, "the audio view"), this.audioView = sw), sw && this.audio.applyListener(sw)
      }
      indexOf(ww) {
        return this.indexById.get("number" === typeof ww ? ww : +ww)
      }
      isLocal(ww) {
        return ww !== nw.nd && ww === nw.u.localId(this.apiView, 0)
      }
      yI(ww) {
        const dw = [0, 0, 0];
        return this.readPosition("number" === typeof ww ? ww : +ww, dw) ? dw : null
      }
      readPosition(ww, dw) {
        const xw = this.apiView;
        if (void 0 !== this.indexById.get(ww) && this.isLocal(ww)) {
          for (let ww = 0; ww < 3; ww++) dw[ww] = nw.u.localPos(xw, 0, ww);
          return !0
        }
        return this.readDrawnPosition(ww, dw)
      }
      readDrawnPosition(ww, dw) {
        const xw = this.apiView,
          sw = this.indexById.get(ww);
        if (void 0 === sw || sw >= this.renderCapacity) return dw[0] = dw[1] = dw[2] = NaN, !1;
        const Kw = sw * Vw;
        for (let ow = 0; ow < 3; ow++) dw[ow] = this.render[Kw + ow] + nw.u.origin(xw, 0, ow);
        return !0
      }
      checkValid(ww) {
        return void 0 !== this.indexOf(ww)
      }
      isAlive(ww) {
        const dw = this.indexOf(ww);
        if (void 0 === dw) return null;
        if (this.ensureViews(), dw >= this.renderCapacity) return null;
        const xw = this.vis[dw];
        return 0 === xw ? null : 0 !== (xw & nw.se.Alive)
      }
      getEntityType(ww) {
        const dw = this.indexOf(ww);
        return void 0 === dw ? this.isLocal("number" === typeof ww ? ww : +ww) ? "Player" : null : Jw(this.kinds[dw])
      }
      spawned(ww, dw, xw) {
        if (dw >= 1048576) throw new Mw.e(`entity ${ww} spawned at index ${dw}`);
        this.ensureIndex(dw), this.serverIds[dw] === ww && null !== this.idStr[dw] || (this.idStr[dw] = String(ww)), this.serverIds[dw] = ww, this.kinds[dw] = xw, this.indexById.set(ww, dw)
      }
      despawned(ww, dw) {
        let xw = !1;
        return this.indexById.get(ww) === dw && (this.indexById.delete(ww), xw = !0), dw < this.serverIds.length && this.serverIds[dw] === ww && (this.serverIds[dw] = nw.nd, this.kinds[dw] = 0, this.idStr[dw] = null), xw
      }
      ensureIndex(ww) {
        const dw = this.serverIds.length;
        if (ww < dw) return;
        let xw = 2 * dw;
        for (; xw <= ww;) xw *= 2;
        const sw = new Int32Array(xw).fill(nw.nd);
        sw.set(this.serverIds), this.serverIds = sw;
        const Kw = new Uint16Array(xw);
        Kw.set(this.kinds), this.kinds = Kw;
        for (let ow = dw; ow < xw; ow++) this.idStr.push(null)
      }
      eventView() {
        const ww = this.memory().buffer;
        return ww !== this.eventsBuffer && (this.eventsBuffer = ww, this.events = new DataView(ww, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ww = this.memory().buffer;
        this.buffer = ww, this.viewPtr < 0 && (this.viewPtr = this.core.iL()), this.view = new DataView(ww, this.viewPtr, nw.u.BYTES), this.rereadDirectory()
      }
    }

    function fw(ww) {
      return ww >>> nw.d === nw.r.Item
    }

    function Jw(ww) {
      var dw, xw;
      const sw = ww & nw.e;
      switch (ww >>> nw.d) {
        case nw.r.Lifeform:
          return null !== (dw = bw.i[sw]) && void 0 !== dw ? dw : null;
        case nw.r.Throwable:
          return null !== (xw = Yw[sw]) && void 0 !== xw ? xw : null;
        case nw.r.Mesh:
          return "Mesh";
        case nw.r.Audio:
          return "AudioEntity";
        case nw.r.Item:
          return "Item";
        default:
          return null
      }
    }
    const pw = new TextDecoder;

    function Tw(ww, dw, xw) {
      if (xw < tw.fe.HEAD_BYTES) return null;
      const sw = ww.getUint32(dw, !0),
        Kw = ww.getUint32(dw + 20, !0),
        ow = ww.getUint32(dw + 24, !0),
        vw = tw.fe.HEAD_BYTES + (0, tw._e)(Kw);
      if (sw !== tw.fe.UPDATE && sw !== tw.fe.REMOVE || Kw > xw || vw + ow > xw) return null;
      const Ow = (xw, sw) => pw.decode(new Uint8Array(ww.buffer, ww.byteOffset + dw + xw, sw)),
        Ww = ww.getFloat64(dw + 12, !0);
      return {
        op: sw,
        level: ww.getFloat64(dw + 4, !0),
        durationMs: Number.isNaN(Ww) ? null : Ww,
        name: Ow(tw.fe.HEAD_BYTES, Kw),
        icon: Ow(vw, ow)
      }
    }

    function Uw(ww, dw, xw) {
      return new Mw.e(`event ${ww} at ${dw} of ${xw} bytes`)
    }
    var iw = xw(43126),
      aw = xw(801),
      Aw = xw(44532);
    var jw = xw(14143),
      hw = xw(42994),
      qw = xw(2844),
      uw = xw(13484),
      rw = xw(44855),
      lw = xw(2792),
      kw = xw(42912);
    const Qw = ["linear", "easeIn", "easeOut", "easeInOut"],
      Rw = ["feet", "eye"],
      zw = ["movement", "camera", "cursor"],
      ew = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function Gw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ww === dw || Number.isNaN(ww) && Number.isNaN(dw)) return !0;
      if ("object" !== typeof ww || "object" !== typeof dw || null === ww || null === dw || Array.isArray(ww) !== Array.isArray(dw)) return !1;
      const sw = ww,
        Kw = dw;
      for (const ow of new Set([...Object.keys(sw), ...Object.keys(Kw)]))
        if (!xw.includes(ow) && !Gw(sw[ow], Kw[ow])) return !1;
      return !0
    }
    const Fw = 1e4,
      Zw = 10,
      Xw = 120,
      Bw = 128,
      Lw = 5e3,
      gw = 1e4,
      wd = 5e3,
      dd = 200,
      xd = 333,
      sd = 180,
      Kd = 64,
      od = 6e5,
      vd = 64,
      Od = 128,
      Wd = 360,
      Sd = 90,
      Cd = 1e6,
      Hd = 1e-6,
      bd = -1,
      md = 2,
      Dd = "#000000";
    var Yd = xw(43166);

    function td(ww, dw, xw, sw) {
      if (!(sw > 0)) return dw;
      const Kw = dw > ww ? Math.min(dw, ww + xw / sw) : Math.max(dw, ww - xw / sw);
      return Math.abs(dw - Kw) < 1e-9 ? dw : Kw
    }
    class cd {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.mI = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Dd,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ww) {
        !this.isGoingOut() && this.sinceTurnMs < xd ? this.waiting = {
          turn: "out",
          transition: ww
        } : (this.waiting = null, this.startOut(ww))
      }
      fadeIn(ww) {
        this.isGoingOut() ? this.sinceTurnMs < xd ? this.waiting = {
          turn: "in",
          minMs: ww
        } : (this.waiting = null, this.startIn(ww)) : this.waiting = null
      }
      advance(ww) {
        const dw = this.waiting;
        if (null === dw) return this.step(ww);
        const xw = xd - this.sinceTurnMs;
        if (xw > ww) return this.step(ww);
        const sw = this.step(xw);
        return this.waiting = null, "out" === dw.turn ? this.startOut(dw.transition) : this.startIn(dw.minMs), this.step(ww - xw) || sw
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ww) {
        ("in" === this.phase || null === this.phase && this.clearMs < xd) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ww.colour), this.outMs = ww.outMs, this.holdMs = ww.holdMs, this.inMs = ww.inMs
      }
      startIn(ww) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ww, this.inMs)
      }
      step(ww) {
        const dw = this.screen;
        this.sinceTurnMs += ww, null === this.phase && (this.clearMs += ww);
        let xw = !1,
          sw = ww;
        if ("out" === this.phase) {
          const Kw = (1 - dw.alpha) * this.outMs;
          if (dw.alpha = td(dw.alpha, 1, ww, this.outMs), dw.alpha < 1) return !1;
          this.phase = "hold", this.mI = 0, sw = Math.max(0, ww - Kw), xw = !0
        }
        let Kw = ww;
        if ("hold" === this.phase) {
          this.mI += sw;
          const ww = Math.min(this.mI - this.holdMs, this.sinceTurnMs - xd);
          if (ww < 0 || xw) return xw;
          this.phase = "in", this.sinceTurnMs = ww, Kw = ww
        }
        return "in" === this.phase && (dw.alpha = td(dw.alpha, 0, Kw, this.inMs), dw.alpha <= 0 && (this.phase = null, this.clearMs = 0)), xw
      }
    }
    const Md = {
      jU: 0,
      hU: 0
    };

    function nd(ww, dw) {
      return dw[0] = ww[0], dw[1] = ww[1], dw[2] = ww[2], dw
    }

    function Vd(ww, dw) {
      return nd(ww.position, dw.position), dw.heading = ww.heading, dw.pitch = ww.pitch, dw.fov = ww.fov, dw
    }

    function Id(ww, dw) {
      return Array.isArray(ww) && ww.length === dw && ww.every(Number.isFinite)
    }

    function Nd(ww) {
      return Id(ww.position, 3) && Number.isFinite(ww.heading) && Number.isFinite(ww.pitch) && Number.isFinite(ww.fov)
    }
    const Pd = Qw,
      yd = zw,
      Ed = Rw;

    function fd(ww, dw, xw, sw) {
      return Number.isFinite(ww) ? Math.min(xw, Math.max(dw, ww)) : sw
    }

    function Jd(ww, dw, xw) {
      return void 0 !== ww && Number.isFinite(ww) ? Math.min(xw, Math.max(dw, ww)) : void 0
    }

    function pd(ww) {
      const dw = Cd;
      return [Math.min(dw, Math.max(-dw, ww[0])), Math.min(dw, Math.max(-dw, ww[1])), Math.min(dw, Math.max(-dw, ww[2]))]
    }

    function Td(ww) {
      return "string" === typeof ww ? ww : Id(ww, 3) ? pd(ww) : void 0
    }
    const Ud = new RegExp("^-[1-9][0-9]*$");

    function Ad(ww) {
      return "string" === typeof ww && Ud.test(ww)
    }

    function jd(ww) {
      const dw = [];
      if (!Array.isArray(ww)) return dw;
      for (const xw of ww.slice(0, vd)) {
        const ww = Td(xw);
        void 0 === ww || "string" === typeof ww && !Ad(ww) || dw.push(ww)
      }
      return dw
    }

    function hd(ww) {
      if (!Id(ww, 3)) return;
      const dw = Math.max(Math.abs(ww[0]), Math.abs(ww[1]), Math.abs(ww[2])),
        xw = Math.hypot(ww[0] / dw, ww[1] / dw, ww[2] / dw);
      return 0 === dw || dw * xw < Hd ? void 0 : [ww[0] / dw / xw, ww[1] / dw / xw, ww[2] / dw / xw]
    }

    function qd(ww) {
      if (void 0 !== ww) return "string" === typeof ww ? Pd.includes(ww) ? ww : void 0 : Id(ww, 4) ? [fd(ww[0], 0, 1, 0), fd(ww[1], bd, md, 0), fd(ww[2], 0, 1, 1), fd(ww[3], bd, md, 1)] : "linear"
    }

    function ud(ww) {
      if (ww) return {
        maxYaw: fd(ww.maxYaw, 0, sd, 0),
        maxPitch: fd(ww.maxPitch, 0, sd, 0),
        returnMs: Jd(ww.returnMs, 0, gw)
      }
    }
    const rd = new RegExp("^#[0-9a-fA-F]{6}$");

    function ld(ww) {
      var dw;
      if ("object" !== typeof ww || null === ww) return;
      const xw = wd,
        sw = dd;
      return {
        colour: "string" === typeof ww.colour && rd.test(ww.colour) ? ww.colour : Dd,
        outMs: fd(ww.outMs, sw, xw, sw),
        holdMs: fd(null !== (dw = ww.holdMs) && void 0 !== dw ? dw : 0, 0, xw, 0),
        inMs: fd(ww.inMs, sw, xw, sw)
      }
    }

    function kd(ww) {
      return !0 === ww || void 0
    }

    function Qd(ww) {
      if ("object" !== typeof ww || null === ww) return !1;
      const dw = ww.lookAt;
      return Number.isFinite(ww.timeMs) && Id(ww.position, 3) && (void 0 === dw || "string" === typeof dw || Id(dw, 3))
    }

    function Rd(ww) {
      return {
        ...ww,
        timeMs: fd(ww.timeMs, 0, od, 0),
        position: pd(ww.position),
        lookAt: Td(ww.lookAt),
        lookDirection: hd(ww.lookDirection),
        fov: Jd(ww.fov, Zw, Xw),
        easing: qd(ww.easing)
      }
    }

    function zd(ww) {
      const dw = [];
      if (!Array.isArray(ww)) return dw;
      for (const xw of ww.slice(0, Kd)) {
        if (!Qd(xw)) continue;
        const ww = Rd(xw);
        (0 === dw.length || ww.timeMs > dw[dw.length - 1].timeMs) && dw.push(ww)
      }
      return dw
    }
    var ed = xw(43171),
      Gd = xw(4795);

    function Fd(ww, dw) {
      for (let xw = 0; xw < dw.length; xw++) dw[xw] = ww[xw]
    }

    function Zd(ww, dw) {
      var xw;
      return null !== (xw = ww.fov) && void 0 !== xw ? xw : dw.getDefaultFov()
    }

    function Xd(ww, dw, xw, sw, Kw) {
      const ow = 2 / sw,
        vw = Math.exp(-ow * Kw);
      for (let Ow = 0; Ow < ww.length; Ow++) {
        const sw = ww[Ow] - xw[Ow],
          Ww = (dw[Ow] + ow * sw) * Kw;
        ww[Ow] = xw[Ow] + (sw + Ww) * vw, dw[Ow] = (dw[Ow] - ow * Ww) * vw
      }
    }
    class Bd {
      constructor(ww, dw, xw, sw) {
        var Kw, ow, vw, Ow, Ww;
        this.settings = ww, this.kb = dw, this.targets = xw, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.RJ = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, kw.r)((0, lw.l)(null !== (Kw = ww.viewHeading) && void 0 !== Kw ? Kw : 0)),
          pitch: (0, kw.h)((0, lw.l)(null !== (ow = ww.viewElevation) && void 0 !== ow ? ow : 45))
        }, this.closestDistance = null !== (vw = ww.closestDistance) && void 0 !== vw ? vw : Math.min(6, null !== (Ow = ww.furthestDistance) && void 0 !== Ow ? Ow : 1 / 0), this.furthestDistance = null !== (Ww = ww.furthestDistance) && void 0 !== Ww ? Ww : Math.max(64, this.closestDistance);
        const Sw = (0, kw.g)(this.base.heading, this.base.pitch, this.forward),
          Cw = sw.position,
          Hw = this.closestDistance;
        this.goal = [Cw[0] + Sw[0] * Hw, Cw[1] + Sw[1] * Hw, Cw[2] + Sw[2] * Hw, Hw, this.base.heading, this.base.pitch]
      }
      update(ww, dw, xw) {
        var sw, Kw;
        this.placeGoal(null !== (sw = this.settings.fov) && void 0 !== sw ? sw : this.kb.getBaseFov()), this.goal[4] = (0, kw.w)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const ow = null !== (Kw = this.settings.smoothMs) && void 0 !== Kw ? Kw : 400;
        !this.started || ow < 1 ? (Fd(this.goal, this.smoothed), this.RJ.fill(0), this.started = !0) : Xd(this.smoothed, this.RJ, this.goal, ow, ww), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, kw.h)(this.smoothed[5]), dw.apply(this.angles, xw);
        const vw = (0, kw.g)(xw.heading, xw.pitch, this.forward);
        for (let Ow = 0; Ow < 3; Ow++) xw.position[Ow] = this.smoothed[Ow] - vw[Ow] * this.smoothed[3];
        xw.fov = Zd(this.settings, this.kb)
      }
      continueFrom(ww) {
        ww instanceof Bd && (Fd(ww.goal, this.goal), Fd(ww.smoothed, this.smoothed), Fd(ww.RJ, this.RJ), this.framedTargets = ww.framedTargets, this.started = ww.started)
      }
      reset() {
        this.RJ.fill(0), this.started = !1
      }
      placeGoal(ww) {
        var dw;
        let xw = 0;
        for (const Sw of this.settings.targets) {
          const ww = this.targets.currentAimPoint(Sw);
          ww && nd(ww, this.pointAt(xw++))
        }
        if (xw > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ww = this.targets.aimPoint(this.kb.localPlayerId);
          ww && nd(ww, this.pointAt(xw++))
        }
        const sw = this.goal;
        if (0 === xw) return void(sw[3] = this.withinDistances(sw[3]));
        for (let Sw = 0; Sw < 3; Sw++) {
          let ww = 1 / 0,
            dw = -1 / 0;
          for (let sw = 0; sw < xw; sw++) ww = Math.min(ww, this.points[sw][Sw]), dw = Math.max(dw, this.points[sw][Sw]);
          sw[Sw] = (ww + dw) / 2
        }
        let Kw = 0;
        for (let Sw = 0; Sw < xw; Sw++) {
          const ww = this.points[Sw];
          Kw = Math.max(Kw, Math.hypot(ww[0] - sw[0], ww[1] - sw[1], ww[2] - sw[2]))
        }
        const ow = Math.tan((0, lw.l)(ww) / 2),
          vw = Math.atan(ow * (!0 === this.settings.letterbox ? Gd.f : 1)),
          Ow = Math.atan(ow * this.kb.getAspectRatio()),
          Ww = (Kw + (null !== (dw = this.settings.padding) && void 0 !== dw ? dw : 2)) / Math.sin(Math.min(vw, Ow));
        sw[3] = this.withinDistances(Ww)
      }
      withinDistances(ww) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ww))
      }
      pointAt(ww) {
        return ww === this.points.length && this.points.push([0, 0, 0]), this.points[ww]
      }
    }
    class Ld {
      constructor(ww) {
        this.limits = ww, this.yawOffset = 0, this.pitchOffset = 0, this.Vk = 0, this.pointedAt = null
      }
      continueFrom(ww) {
        this.limits && (this.yawOffset = ww.yawOffset, this.pitchOffset = ww.pitchOffset, this.Vk = ww.Vk)
      }
      update(ww, dw) {
        const xw = this.limits;
        if (!xw) return;
        const sw = Number.isFinite(dw.jU) ? dw.jU : 0,
          Kw = Number.isFinite(dw.hU) ? dw.hU : 0;
        if (dw.pointedAt) this.Vk = 0, this.pointedAt = {
          heading: dw.pointedAt.heading,
          pitch: dw.pointedAt.pitch
        };
        else if (0 !== sw || 0 !== Kw) this.Vk = 0, this.yawOffset += sw, this.pitchOffset += Kw;
        else {
          const dw = Math.max(0, this.Vk + ww - 200) - Math.max(0, this.Vk - 200);
          if (this.Vk += ww, void 0 !== xw.returnMs && dw > 0) {
            const ww = xw.returnMs > 0 ? Math.exp(-3 * dw / xw.returnMs) : 0;
            this.yawOffset *= ww, this.pitchOffset *= ww
          }
        }
        this.clampOffsets(xw)
      }
      clampOffsets(ww) {
        if (ww.maxYaw >= 180) this.yawOffset = (0, kw.t)(0, this.yawOffset);
        else {
          const dw = (0, lw.l)(ww.maxYaw);
          this.yawOffset = Math.max(-dw, Math.min(dw, this.yawOffset))
        }
        const dw = (0, lw.l)(ww.maxPitch);
        this.pitchOffset = Math.max(-dw, Math.min(dw, this.pitchOffset))
      }
      apply(ww, dw) {
        this.pointedAt && this.limits && (this.yawOffset = (0, kw.t)(ww.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ww.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const xw = (0, kw.h)(ww.pitch + this.pitchOffset);
        this.pitchOffset = xw - ww.pitch, dw.heading = (0, kw.r)(ww.heading + this.yawOffset), dw.pitch = xw
      }
      unapply(ww, dw) {
        dw.heading = (0, kw.r)(ww.heading - this.yawOffset), dw.pitch = (0, kw.h)(ww.pitch - this.pitchOffset)
      }
    }
    const gd = 1e-6;

    function wx(ww) {
      return Math.sqrt(ww[0] * ww[0] + ww[1] * ww[1] + ww[2] * ww[2])
    }

    function dx(ww, dw, xw, sw, Kw) {
      const ow = Kw * Kw,
        vw = ow * Kw;
      return (2 * vw - 3 * ow + 1) * ww + (vw - 2 * ow + Kw) * dw + (-2 * vw + 3 * ow) * xw + (vw - ow) * sw
    }

    function xx(ww, dw, xw, sw, Kw) {
      const ow = Kw * Kw;
      return (6 * ow - 6 * Kw) * ww + (3 * ow - 4 * Kw + 1) * dw + (-6 * ow + 6 * Kw) * xw + (3 * ow - 2 * Kw) * sw
    }

    function sx(ww, dw) {
      const xw = dw[0] - ww[0],
        sw = dw[1] - ww[1],
        Kw = dw[2] - ww[2];
      return Math.sqrt(xw * xw + sw * sw + Kw * Kw)
    }

    function Kx(ww, dw, xw, sw, Kw, ow) {
      for (let vw = 0; vw < 3; vw++) ow[vw] = Kw ? ww[vw] * sw : xw[vw] - dw[vw];
      return Kw && function(ww, dw) {
        const xw = wx(ww);
        if (xw > dw) {
          const sw = dw / xw;
          ww[0] *= sw, ww[1] *= sw, ww[2] *= sw
        }
      }(ow, 3 * sx(dw, xw)), ow
    }

    function ox(ww, dw, xw, sw) {
      for (let Kw = 0; Kw < 3; Kw++) sw[Kw] = 6 * (dw[Kw] - ww[Kw]) - 2 * xw[Kw];
      if (wx(sw) < gd)
        for (let Kw = 0; Kw < 3; Kw++) sw[Kw] = dw[Kw] - ww[Kw];
      return sw
    }

    function vx(ww, dw) {
      return [2 * dw[0] - ww[0], 2 * dw[1] - ww[1], 2 * dw[2] - ww[2]]
    }

    function Ox(ww, dw, xw, sw, Kw, ow, vw) {
      if (!ow && !vw) return 0;
      const Ow = ow ? ww : 2 * dw - xw,
        Ww = vw ? xw : 2 * dw - ww,
        Sw = ow ? sw : Kw,
        Cw = vw ? Kw : sw,
        Hw = (dw - Ow) / Sw,
        bw = (Ww - dw) / Cw;
      if (Hw * bw <= 0) return 0;
      const mw = (Ww - Ow) / (Sw + Cw),
        Dw = 3 * Math.min(Math.abs(Hw), Math.abs(bw));
      return Math.max(-Dw, Math.min(Dw, mw))
    }

    function Wx(ww, dw, xw, sw, Kw, ow, vw) {
      const {
        u: Ow,
        segmentMs: Ww
      } = ww;
      if (!ww.curved) return xw + (sw - xw) * Ow;
      return dx(xw, Ox(dw, xw, sw, ww.beforeMs, Ww, ow, !0) * Ww, sw, Ox(xw, sw, Kw, Ww, ww.afterMs, !0, vw) * Ww, Ow)
    }

    function Sx(ww) {
      return Math.abs(ww.pitch) >= kw.c
    }
    class Cx {
      constructor(ww, dw, xw, sw, Kw) {
        this.nodes = ww, this.prevNodes = xw, this.nextNodes = sw, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ww.map(((ww, xw) => this.nodeTangent(dw, Kw, xw)))
      }
      sample(ww, dw, xw) {
        const {
          index: sw,
          toIndex: Kw,
          segmentMs: ow,
          curved: vw
        } = ww, Ow = this.fromAngles, Ww = this.toAngles, Sw = this.nodeAngles(sw, xw.position, dw, Ow), Cw = this.nodeAngles(Kw, xw.position, dw, Ww);
        if (ow > 0 && "aim" !== Sw && "aim" !== Cw && this.liveTangent(ww, Ow)) return xw.heading = (0, kw.r)(Ow.heading), void(xw.pitch = Ow.pitch);
        if ("none" === Sw && "none" === Cw) return;
        !vw && ow > 0 && ("tangent" === Sw && this.liveTangent(ww, Ow), "tangent" === Cw && this.liveTangent(ww, Ww)), "none" === Sw ? (0, kw.j)(Ww, Ow) : "none" === Cw && (0, kw.j)(Ow, Ww);
        const Hw = vw && ww.beforeIndex >= 0 && "none" !== this.nodeAngles(ww.beforeIndex, xw.position, dw, this.beforeAngles),
          bw = vw && ww.afterIndex >= 0 && "none" !== this.nodeAngles(ww.afterIndex, xw.position, dw, this.afterAngles),
          mw = (0, kw.w)(Ow.heading, Ww.heading),
          Dw = Wx(ww, Hw ? (0, kw.w)(Ow.heading, this.beforeAngles.heading) : 0, Ow.heading, mw, bw ? (0, kw.w)(mw, this.afterAngles.heading) : 0, Hw, bw);
        xw.heading = (0, kw.r)(Dw), xw.pitch = (0, kw.h)(Wx(ww, this.beforeAngles.pitch, Ow.pitch, Ww.pitch, this.afterAngles.pitch, Hw, bw))
      }
      nodeAngles(ww, dw, xw, sw) {
        const Kw = this.rawNodeAngles(ww, dw, xw, sw);
        return "none" !== Kw && Sx(sw) && !this.borrowHeading(this.prevNodes[ww], dw, xw, sw) && this.borrowHeading(this.nextNodes[ww], dw, xw, sw), Kw
      }
      borrowHeading(ww, dw, xw, sw) {
        const Kw = this.borrowedAngles;
        return !(ww < 0 || "none" === this.rawNodeAngles(ww, dw, xw, Kw) || Sx(Kw)) && (sw.heading = Kw.heading, !0)
      }
      rawNodeAngles(ww, dw, xw, sw) {
        const Kw = this.nodes[ww].keyframe;
        if (Kw.lookDirection) return (0, kw.n)(Kw.lookDirection, sw), "aim";
        if (void 0 !== Kw.lookAt) {
          const ww = xw(Kw.lookAt);
          if (ww) return (0, kw.q)(dw, ww, sw), "aim"
        }
        const ow = this.tangents[ww];
        return ow ? ((0, kw.j)(ow, sw), "tangent") : "none"
      }
      liveTangent(ww, dw) {
        const xw = this.nodes[ww.index].position,
          sw = this.nodes[ww.toIndex].position,
          Kw = this.derivative;
        for (let ow = 0; ow < 3; ow++) Kw[ow] = xx(xw[ow], ww.fromTangent[ow], sw[ow], ww.toTangent[ow], ww.u);
        return wx(Kw) > 1e-9 ? ((0, kw.n)(Kw, dw), !0) : !(sx(xw, sw) < gd) && ((0, kw.n)(ox(xw, sw, ww.u < .5 ? ww.toTangent : ww.fromTangent, Kw), dw), !0)
      }
      nodeTangent(ww, dw, xw) {
        var sw;
        const Kw = ww[xw];
        if (wx(Kw) > 1e-9) return (0, kw.n)(Kw, {
          heading: 0,
          pitch: 0
        });
        const ow = null !== (sw = this.restDirectionTo(xw, xw + 1, ww, dw)) && void 0 !== sw ? sw : this.restDirectionTo(xw, xw - 1, ww, dw);
        return ow ? (0, kw.n)(ow, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ww, dw, xw, sw) {
        const Kw = this.nodes[ww],
          ow = this.nodes[dw];
        if (!ow || sx(Kw.position, ow.position) < gd) return null;
        const [vw, Ow] = dw > ww ? [Kw, ow] : [ow, Kw], Ww = Kx(xw[dw], vw.position, Ow.position, Ow.timeMs - vw.timeMs, sw, [0, 0, 0]);
        return ox(vw.position, Ow.position, Ww, [0, 0, 0])
      }
    }

    function Hx(ww, dw) {
      const xw = ww.lookDirection || dw.lookDirection ? function(ww, dw) {
        if (!ww || !dw) return ww === dw;
        const xw = wx(ww),
          sw = wx(dw);
        return Math.hypot(ww[0] / xw - dw[0] / sw, ww[1] / xw - dw[1] / sw, ww[2] / xw - dw[2] / sw) < gd
      }(ww.lookDirection, dw.lookDirection) : (sw = ww.lookAt, Kw = dw.lookAt, "object" !== typeof sw || "object" !== typeof Kw ? sw === Kw : sx(sw, Kw) < gd);
      var sw, Kw;
      return sx(ww.position, dw.position) < gd && ww.fov === dw.fov && xw
    }
    class bx {
      constructor(ww, dw, xw) {
        if (this.smooth = dw, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === ww.length) throw new Error("A camera path needs at least one keyframe");
        for (let vw = 1; vw < ww.length; vw++)
          if (!(ww[vw].timeMs > ww[vw - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ww.map((ww => {
          var dw;
          return {
            timeMs: ww.timeMs,
            position: [...ww.position],
            keyframe: ww,
            easing: (0, Yd.s)(null !== (dw = ww.easing) && void 0 !== dw ? dw : "linear")
          }
        }));
        const sw = this.nodes[0],
          Kw = this.nodes[this.nodes.length - 1],
          ow = xw && this.nodes.length > 1;
        ow && !Hx(sw.keyframe, Kw.keyframe) && this.nodes.push({
          ...sw,
          timeMs: Kw.timeMs + (Kw.timeMs - sw.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = ow ? this.nodes[this.nodes.length - 1].timeMs - sw.timeMs : 0, this.prevNodes = this.nodes.map(((ww, dw) => this.neighbour(dw, -1))), this.nextNodes = this.nodes.map(((ww, dw) => this.neighbour(dw, 1))), this.prevGaps = this.prevNodes.map(((ww, dw) => ww >= 0 ? this.gapMs(dw, -1) : 0)), this.nextGaps = this.nextNodes.map(((ww, dw) => ww >= 0 ? this.gapMs(dw, 1) : 0)), this.velocities = this.nodes.map(((ww, dw) => {
          const xw = this.prevNodes[dw],
            sw = this.nextNodes[dw];
          return function(ww, dw, xw, sw, Kw, ow) {
            if (ow[0] = 0, ow[1] = 0, ow[2] = 0, !ww && !xw) return ow;
            const vw = null !== ww && void 0 !== ww ? ww : vx(null !== xw && void 0 !== xw ? xw : dw, dw),
              Ow = null !== xw && void 0 !== xw ? xw : vx(null !== ww && void 0 !== ww ? ww : dw, dw),
              Ww = ww ? sw : Kw,
              Sw = xw ? Kw : sw,
              Cw = sx(vw, dw),
              Hw = sx(dw, Ow);
            if (Cw < gd || Hw < gd) return ow;
            const bw = Math.sqrt(Cw),
              mw = Math.sqrt(Hw),
              Dw = (bw + mw) / (Ww + Sw);
            for (let Yw = 0; Yw < 3; Yw++) {
              const ww = (dw[Yw] - vw[Yw]) / bw - (Ow[Yw] - vw[Yw]) / (bw + mw) + (Ow[Yw] - dw[Yw]) / mw;
              ow[Yw] = ww * Dw
            }
            return ow
          }(xw >= 0 ? this.nodes[xw].position : null, ww.position, sw >= 0 ? this.nodes[sw].position : null, this.prevGaps[dw], this.nextGaps[dw], [0, 0, 0])
        })), this.aim = new Cx(this.nodes, this.velocities, this.prevNodes, this.nextNodes, dw)
      }
      sample(ww, dw, xw, sw) {
        const Kw = this.findSegment(this.pathTime(ww));
        this.samplePosition(Kw, sw.position), this.aim.sample(Kw, dw, sw);
        const {
          beforeIndex: ow,
          afterIndex: vw
        } = Kw;
        sw.fov = Wx(Kw, ow >= 0 ? this.fovAt(ow, xw) : 0, this.fovAt(Kw.index, xw), this.fovAt(Kw.toIndex, xw), vw >= 0 ? this.fovAt(vw, xw) : 0, ow >= 0, vw >= 0)
      }
      pathTime(ww) {
        const dw = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ww <= dw) return ww;
        const xw = ww - dw;
        return dw + xw - this.loopMs * Math.floor(xw / this.loopMs)
      }
      findSegment(ww) {
        const dw = this.nodes,
          xw = this.segment;
        let sw = xw.index;
        for (ww < dw[sw].timeMs && (sw = 0); sw < dw.length - 2 && dw[sw + 1].timeMs <= ww;) sw++;
        const Kw = Math.min(sw + 1, dw.length - 1),
          ow = dw[Kw].timeMs - dw[sw].timeMs;
        return xw.index = sw, xw.toIndex = Kw, xw.segmentMs = ow, xw.u = ow > 0 ? (0, Yd.q)((ww - dw[sw].timeMs) / ow, dw[sw].easing) : 1, xw.curved = this.smooth && ow > 0, xw.beforeIndex = this.prevNodes[sw], xw.afterIndex = this.nextNodes[Kw], xw.beforeMs = this.prevGaps[sw], xw.afterMs = this.nextGaps[Kw], xw
      }
      samplePosition(ww, dw) {
        const {
          fromTangent: xw,
          toTangent: sw,
          curved: Kw
        } = ww, ow = this.nodes[ww.index].position, vw = this.nodes[ww.toIndex].position;
        Kx(this.velocities[ww.index], ow, vw, ww.segmentMs, Kw, xw), Kx(this.velocities[ww.toIndex], ow, vw, ww.segmentMs, Kw, sw);
        const Ow = ww.u;
        for (let Ww = 0; Ww < 3; Ww++) dw[Ww] = Kw ? dx(ow[Ww], xw[Ww], vw[Ww], sw[Ww], Ow) : ow[Ww] + (vw[Ww] - ow[Ww]) * Ow
      }
      fovAt(ww, dw) {
        var xw;
        return null !== (xw = this.nodes[ww].keyframe.fov) && void 0 !== xw ? xw : dw
      }
      neighbour(ww, dw) {
        const xw = this.nodes.length - 1,
          sw = ww + dw;
        return sw >= 0 && sw <= xw ? sw : this.loopMs <= 0 || xw < 2 ? -1 : sw < 0 ? xw - 1 : 1
      }
      gapMs(ww, dw) {
        const xw = this.nodes.length - 1;
        if (1 === dw) {
          const dw = ww === xw ? 0 : ww;
          return this.nodes[dw + 1].timeMs - this.nodes[dw].timeMs
        }
        const sw = 0 === ww ? xw : ww;
        return this.nodes[sw].timeMs - this.nodes[sw - 1].timeMs
      }
    }

    function mx(ww, dw, xw) {
      return null !== xw && Number.isFinite(xw) ? (ww.set(dw, xw), xw) : ww.get(dw)
    }
    class Dx {
      constructor(ww) {
        this.kb = ww, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = dw => ww.getEntityPosition(dw), this.readAimPoint = dw => ww.getEntityAimPoint(dw)
      }
      aimPoint(ww) {
        return "string" !== typeof ww ? Id(ww, 3) ? ww : null : this.resolve(ww, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ww) {
        const dw = "string" === typeof ww ? this.kb.getEntityAimPoint(ww) : ww;
        return dw && Id(dw, 3) ? dw : null
      }
      feetPosition(ww) {
        return this.resolve(ww, this.readFeet, this.lastFeet)
      }
      heading(ww) {
        const dw = mx(this.lastHeadings, ww, this.kb.getEntityHeading(ww));
        return void 0 !== dw ? dw : ww === this.kb.localPlayerId ? 0 : this.heading(this.kb.localPlayerId)
      }
      pitch(ww) {
        var dw;
        return null !== (dw = mx(this.lastPitches, ww, this.kb.getEntityPitch(ww))) && void 0 !== dw ? dw : 0
      }
      lookHeading(ww) {
        var dw;
        return null !== (dw = mx(this.lastLookHeadings, ww, this.kb.getEntityLookHeading(ww))) && void 0 !== dw ? dw : this.heading(ww)
      }
      resolve(ww, dw, xw) {
        const sw = dw(ww);
        let Kw = xw.get(ww);
        return sw && Id(sw, 3) ? (Kw || (Kw = [0, 0, 0], xw.set(ww, Kw)), Kw[0] = sw[0], Kw[1] = sw[1], Kw[2] = sw[2], Kw) : Kw || (ww === this.kb.localPlayerId ? null : this.resolve(this.kb.localPlayerId, dw, xw))
      }
    }
    const Yx = 20 * Math.PI / 180,
      tx = Math.cos(Yx);
    class cx {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ww, dw, xw, sw) {
        this.advance(sw);
        const Kw = this.slice;
        ww < dw && (ww < this.nearest[Kw] || !this.holdsAlong(Kw, xw)) && (this.nearest[Kw] = ww, this.nearestDir.set(xw, 3 * Kw));
        let ow = Math.min(ww, dw);
        for (let Ww = 0; Ww < 8; Ww++) this.nearest[Ww] < ow && this.holdsAlong(Ww, xw) && (ow = this.nearest[Ww]);
        const vw = this.distance,
          Ow = vw < 0 || ow <= vw ? ow : ow + (vw - ow) * Math.exp(-sw / 150);
        return dw - Ow < .001 ? (this.reset(), dw) : (this.distance = Ow, Ow)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      tdw(ww) {
        this.distance = ww.distance, this.nearest.set(ww.nearest), this.nearestDir.set(ww.nearestDir), this.slice = ww.slice, this.sliceLeftMs = ww.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ww, dw) {
        const xw = 3 * ww;
        return dw[0] * this.nearestDir[xw] + dw[1] * this.nearestDir[xw + 1] + dw[2] * this.nearestDir[xw + 2] >= tx
      }
      advance(ww) {
        if (ww >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ww; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function Mx(ww) {
      return {
        heading: ww.heading,
        pitch: ww.pitch
      }
    }

    function nx(ww, dw) {
      Number.isFinite(ww.heading) && Number.isFinite(ww.pitch) || (0, kw.j)(dw, ww)
    }

    function Vx(ww, dw, xw, sw, Kw) {
      if (dw) return void(0, kw.n)(dw, Kw);
      const ow = sw.aimPoint(xw);
      ow && (0, kw.q)(ww, ow, Kw)
    }
    class Ix {
      constructor(ww, dw, xw, sw) {
        this.settings = ww, this.kb = dw, this.targets = xw, this.base = void 0, this.base = Mx(sw)
      }
      update(ww, dw, xw) {
        var sw;
        const Kw = this.settings;
        nd(Kw.position, xw.position), Vx(Kw.position, Kw.lookDirection, null !== (sw = Kw.lookAt) && void 0 !== sw ? sw : this.kb.localPlayerId, this.targets, this.base), dw.apply(this.base, xw), xw.fov = Zd(Kw, this.kb)
      }
      continueFrom(ww) {
        ww instanceof Ix && (0, kw.j)(ww.base, this.base)
      }
      reset(ww) {
        nx(this.base, ww)
      }
    }
    class Nx {
      constructor(ww, dw, xw, sw) {
        this.settings = ww, this.kb = dw, this.targets = xw, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.RJ = [0, 0, 0], this.started = !1, this.pull = new cx, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new ed.c, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = Mx(sw), this.goal = [...sw.position]
      }
      update(ww, dw, xw, sw) {
        var Kw, ow;
        const vw = this.settings,
          Ow = null !== (Kw = vw.target) && void 0 !== Kw ? Kw : this.kb.localPlayerId,
          Ww = this.targets.feetPosition(Ow),
          Sw = "eye" === vw.anchor,
          Cw = Sw && !vw.lookDirection && void 0 === vw.lookAt;
        this.drag.update(sw);
        let Hw = !1;
        var bw, mw;
        Ww && (Hw = this.foundFeet && sx(this.lastFeet, Ww) > 32 + .1 * ww, nd(Ww, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (bw = Sw ? this.targets.aimPoint(Ow) : null) && void 0 !== bw ? bw : Ww, Ow), Cw || this.drag.orbit(this.goal, null !== (mw = this.targets.aimPoint(Ow)) && void 0 !== mw ? mw : Ww));
        const Dw = null !== (ow = vw.smoothMs) && void 0 !== ow ? ow : 0;
        !this.started || Dw < 1 || Hw ? (nd(this.goal, this.smoothed), this.RJ.fill(0), this.started = !0) : Xd(this.smoothed, this.RJ, this.goal, Dw, ww), Hw && this.pull.reset(), nd(this.smoothed, xw.position);
        const Yw = !0 === vw.avoidTerrain ? this.pullIn(Ow, ww, xw) : 1;
        let tw = this.goal;
        if ("target" === vw.offsetSpace) tw = xw.position;
        else if (Yw < 1) {
          tw = this.aimOrigin;
          for (let ww = 0; ww < 3; ww++) tw[ww] = xw.position[ww] + (this.goal[ww] - this.smoothed[ww]) * Yw
        }
        if (Cw) {
          const dw = this.targets.lookHeading(Ow),
            xw = this.targets.pitch(Ow),
            sw = 1 - Math.exp(-ww / 50),
            Kw = (0, kw.r)(this.eyeHeading + (0, kw.t)(this.eyeHeading, dw) * sw),
            ow = this.eyePitch + (xw - this.eyePitch) * sw,
            vw = Ow !== this.kb.localPlayerId && Number.isFinite(Kw) && Number.isFinite(ow) && !Hw;
          this.eyeHeading = vw ? Kw : (0, kw.r)(dw), this.eyePitch = vw ? ow : xw, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var Mw;
          this.eyeHeading = NaN, this.eyePitch = NaN, Vx(tw, vw.lookDirection, null !== (Mw = vw.lookAt) && void 0 !== Mw ? Mw : Ow, this.targets, this.base)
        }
        dw.apply(Cw && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, xw), xw.fov = Zd(vw, this.kb)
      }
      continueFrom(ww) {
        ww instanceof Nx && Gw(ww.settings.target, this.settings.target) && ((0, kw.j)(ww.base, this.base), nd(ww.goal, this.goal), nd(ww.lastFeet, this.lastFeet), this.foundFeet = ww.foundFeet, nd(ww.smoothed, this.smoothed), nd(ww.RJ, this.RJ), this.started = ww.started, this.eyeHeading = ww.eyeHeading, this.eyePitch = ww.eyePitch, ww.settings.anchor === this.settings.anchor && this.drag.tdw(ww.drag), !0 === ww.settings.avoidTerrain && this.pull.tdw(ww.pull))
      }
      reset(ww) {
        nx(this.base, ww), this.RJ.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ww, dw, xw) {
        const sw = this.targets.aimPoint(ww),
          Kw = xw.position,
          ow = sw ? sx(sw, Kw) : NaN;
        if (!sw || !(ow > 0)) return this.pull.reset(), 1;
        const vw = this.toCamera;
        for (let Ww = 0; Ww < 3; Ww++) vw[Ww] = (Kw[Ww] - sw[Ww]) / ow;
        const Ow = this.pull.update(function(ww, dw, xw, sw) {
          const Kw = ww.raycastTerrain(dw, xw, sw);
          return null !== Kw && Number.isFinite(Kw) ? Math.min(sw, Math.max(0, Kw - .2)) : sw
        }(this.kb, sw, vw, ow), ow, vw, dw);
        if (Ow >= ow) return 1;
        for (let Ww = 0; Ww < 3; Ww++) Kw[Ww] = sw[Ww] + vw[Ww] * Ow;
        return Ow / ow
      }
      placeGoal(ww, dw) {
        const xw = this.settings.offset;
        let sw = xw[0],
          Kw = xw[2];
        if ("target" === this.settings.offsetSpace) {
          const ww = this.targets.heading(dw),
            ow = Math.cos(ww),
            vw = Math.sin(ww);
          sw = xw[0] * ow + xw[2] * vw, Kw = -xw[0] * vw + xw[2] * ow
        }
        this.goal[0] = ww[0] + sw, this.goal[1] = ww[1] + xw[1], this.goal[2] = ww[2] + Kw
      }
    }
    class Px {
      constructor(ww, dw, xw, sw) {
        var Kw, ow;
        this.settings = ww, this.kb = dw, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ww.keyframes.length > 0 ? new bx(ww.keyframes, null === (Kw = ww.smooth) || void 0 === Kw || Kw, null !== (ow = ww.loop) && void 0 !== ow && ow) : null, this.base = Vd(sw, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = ww => xw.aimPoint(ww)
      }
      update(ww, dw, xw) {
        this.elapsedMs += ww;
        const sw = Zd(this.settings, this.kb);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, sw, this.base) : this.base.fov = sw, nd(this.base.position, xw.position), xw.fov = this.base.fov, dw.apply(this.base, xw)
      }
      continueFrom(ww) {
        ww instanceof Px && Gw(ww.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ww.elapsedMs, Vd(ww.base, this.base))
      }
      reset(ww) {
        nx(this.base, ww), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function yx(ww, dw) {
      return function(ww, dw) {
        return Gw(ww, dw, ew)
      }(ww, dw)
    }
    class Ex {
      constructor(ww, dw, xw) {
        var sw;
        this.settings = ww, this.kb = dw, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Kw = null !== xw && xw.settings.mode === ww.mode,
          ow = Kw ? xw.pose : dw.getDefaultPose();
        this.pose = Vd(ow, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = Vd(Kw ? xw.lastGoodPose : ow, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new Ld(ww.playerLook), this.targets = null !== (sw = null === xw || void 0 === xw ? void 0 : xw.targets) && void 0 !== sw ? sw : new Dx(dw);
        const vw = Vd(ow, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        Kw && xw.look.unapply(vw, vw), this.mode = function(ww, dw, xw, sw) {
          switch (ww.mode) {
            case "fixed":
              return new Ix(ww, dw, xw, sw);
            case "follow":
              return new Nx(ww, dw, xw, sw);
            case "path":
              return new Px(ww, dw, xw, sw);
            case "frame":
              return new Bd(ww, dw, xw, sw)
          }
        }(ww, dw, this.targets, vw), Kw && (this.look.continueFrom(xw.look), this.mode.continueFrom(xw.mode))
      }
      update(ww, dw) {
        return this.look.update(ww, dw), this.mode.update(ww, this.look, this.pose, dw), Nd(this.pose) ? Vd(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), Vd(this.lastGoodPose, this.pose), this.mode.reset(Nd(this.lastGoodPose) ? this.lastGoodPose : this.kb.getDefaultPose())), this.pose
      }
    }

    function fx(ww) {
      return [0, 0, ww[2], ww[3]]
    }
    class Jx {
      constructor(ww) {
        this.kb = ww, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new cd, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(ww) {
        const dw = function(ww) {
          if ("object" !== typeof ww || null === ww) return {
            mode: "default"
          };
          const dw = {
              blendInMs: Jd(ww.blendInMs, 0, Fw),
              blendEasing: qd(ww.blendEasing),
              transition: ld(ww.transition),
              letterbox: kd(ww.letterbox),
              hideHud: kd(ww.hideHud)
            },
            xw = {
              mode: "default",
              ...dw
            };
          if ("default" === ww.mode || "fixed" === ww.mode && !Id(ww.position, 3)) return xw;
          const sw = {
            ...dw,
            fov: Jd(ww.fov, Zw, Xw),
            playerFacing: (Kw = ww.playerFacing, yd.includes(Kw) ? Kw : void 0),
            playerLook: ud(ww.playerLook)
          };
          var Kw, ow, vw;
          switch (ww.mode) {
            case "fixed":
              return {
                ...ww, ...sw, position: pd(ww.position), lookAt: Td(ww.lookAt), lookDirection: hd(ww.lookDirection)
              };
            case "follow":
              return {
                ...ww, ...sw, target: "string" === typeof ww.target ? ww.target : void 0, anchor: (vw = ww.anchor, Ed.includes(vw) ? vw : void 0), lookAt: Td(ww.lookAt), offset: (ow = ww.offset, Array.isArray(ow) ? [fd(ow[0], -Bw, Bw, 0), fd(ow[1], -Bw, Bw, 0), fd(ow[2], -Bw, Bw, 0)] : [0, 0, 0]), lookDirection: hd(ww.lookDirection), smoothMs: Jd(ww.smoothMs, 0, Lw)
              };
            case "path":
              return {
                ...ww, ...sw, keyframes: zd(ww.keyframes)
              };
            case "frame":
              return {
                ...ww, ...sw, targets: jd(ww.targets), viewHeading: Jd(ww.viewHeading, -Wd, Wd), viewElevation: Jd(ww.viewElevation, 0, Sd), padding: Jd(ww.padding, 0, Od), closestDistance: Jd(ww.closestDistance, 0, Od), furthestDistance: Jd(ww.furthestDistance, 0, Od), smoothMs: Jd(ww.smoothMs, 0, Lw)
              };
            default:
              return xw
          }
        }(ww);
        if (Gw(dw, this.pending ? this.pending.settings : this.settings)) return;
        const xw = yx(this.settings, dw);
        if (void 0 !== dw.transition && !xw) return this.pending = {
          settings: dw,
          shot: "default" === dw.mode ? null : new Ex(dw, this.kb, null)
        }, void this.fade.fadeOut(dw.transition);
        const sw = null !== this.pending;
        this.pending = null, !sw && xw || this.fade.fadeIn(dd), this.show(dw, !1)
      }
      show(ww, dw) {
        var xw, sw;
        if (Gw(ww, this.settings)) return;
        const Kw = !dw && yx(this.settings, ww);
        this.settings = ww;
        const ow = null !== this.blend && this.blend.elapsedMs > 0,
          vw = Vd(this.hasOutput ? this.output : this.kb.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === ww.mode ? null : new Ex(ww, this.kb, dw ? null : this.shot), Kw) return;
        const Ow = dw || !this.shot && !this.hasOutput ? 0 : null !== (xw = ww.blendInMs) && void 0 !== xw ? xw : 0;
        if (Ow <= 0) return void(this.blend = null);
        const Ww = (0, Yd.s)(null !== (sw = ww.blendEasing) && void 0 !== sw ? sw : "easeInOut");
        this.blend = {
          from: vw,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Ow,
          easing: ow ? fx(Ww) : Ww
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
      update(ww, dw) {
        const xw = Number.isFinite(ww) && ww > 0 ? ww : 0;
        if (this.fade.advance(xw) && null !== this.pending) {
          const {
            settings: ww
          } = this.pending;
          this.pending = null, this.show(ww, !0)
        }
        this.loadingPositions.length = 0;
        const sw = this.pending;
        if (null !== sw && void 0 !== sw && sw.shot) {
          const ww = "path" === sw.settings.mode ? 0 : xw;
          this.noteLoadingPosition(sw.shot.update(ww, Md).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Kw = this.shot ? this.shot.update(xw, dw) : this.kb.getDefaultPose();
        this.shot && this.noteLoadingPosition(Kw.position);
        const ow = this.blend;
        if (!ow) return this.writeOutput(Kw);
        ow.elapsedMs += xw;
        const vw = Math.min(1, ow.elapsedMs / ow.durationMs);
        if (ow.headingDelta = Number.isFinite(ow.headingDelta) ? (0, kw.w)(ow.headingDelta, Kw.heading - ow.from.heading) : (0, kw.t)(ow.from.heading, Kw.heading), function(ww, dw, xw, sw, Kw) {
            for (let ow = 0; ow < 3; ow++) Kw.position[ow] = ww.position[ow] + (dw.position[ow] - ww.position[ow]) * sw;
            Kw.heading = (0, kw.r)(ww.heading + xw * sw), Kw.pitch = ww.pitch + (dw.pitch - ww.pitch) * sw, Kw.fov = ww.fov + (dw.fov - ww.fov) * sw
          }(ow.from, Kw, ow.headingDelta, (0, Yd.q)(vw, ow.easing), this.mixed), vw >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else ow.fromScripted && this.noteLoadingPosition(ow.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ww) {
        if (ww.every(Number.isFinite)) {
          const dw = this.loadingPositions;
          dw.push(nd(ww, this.loadingSlots[dw.length]))
        }
      }
      writeOutput(ww) {
        const dw = this.output;
        Nd(ww) ? Vd(ww, dw) : this.hasOutput || Vd(this.kb.getDefaultPose(), dw), dw.pitch = (0, kw.h)(dw.pitch);
        const xw = this.kb.getDefaultFov(),
          sw = Number.isFinite(xw) && xw > 0 && xw < 180,
          Kw = sw ? Math.min(Zw, xw) : Zw,
          ow = sw ? Math.max(Xw, xw) : Xw;
        return dw.fov = Number.isFinite(dw.fov) ? Math.min(ow, Math.max(Kw, dw.fov)) : ow, this.hasOutput = !0, dw
      }
    }
    var px = xw(44478),
      Tx = xw(4968),
      Ux = xw(486);

    function ix(ww, dw) {
      switch (ww) {
        case Ux.u.next:
          return 1;
        case Ux.u.previous:
          return -1;
        case Ux.u.view:
          return dw.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class ax {
      constructor(ww, dw) {
        this.now = ww, this.core = dw, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var ww, dw;
        return null !== (ww = null === (dw = this.predicted) || void 0 === dw ? void 0 : dw.settings) && void 0 !== ww ? ww : null
      }
      serverCamera(ww) {
        const dw = this.afterReset || null === ww || void 0 === ww ? void 0 : ww.switchSeq;
        this.afterReset = !1;
        const xw = "number" === typeof dw && Number.isInteger(dw) && dw >= 0 ? dw : void 0,
          sw = this.serverSeq;
        if (this.serverSeq = xw, void 0 === xw || void 0 !== sw && xw < sw) return this.sent = null !== xw && void 0 !== xw ? xw : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, xw);
        const Kw = this.predicted;
        return null === Kw || ("follow" !== (null === ww || void 0 === ww ? void 0 : ww.mode) ? (this.drop(), !0) : !(xw < Kw.seq) && (this.predicted = null, !0))
      }
      click(ww, dw, xw, sw) {
        var Kw, ow;
        if (!dw || null === ix(ww, dw) || void 0 === this.serverSeq) return null;
        const vw = this.now();
        vw - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = vw;
        const Ow = ++this.sent,
          Ww = function(ww, dw, xw, sw) {
            const Kw = ix(ww, dw),
              {
                order: ow
              } = dw;
            if (null === Kw || 0 === Kw || "follow" !== xw.mode || void 0 === xw.target) return null;
            const vw = (0, Ux.bd)(ow, xw.target, Kw);
            if (null === vw || vw === xw.target) return null;
            const Ow = sw(vw);
            if (null === Ow) return null;
            const [Ww, Sw, Cw] = Ow, Hw = ow.includes(xw.target) ? sw(xw.target) : null, bw = null !== Hw && Math.hypot(Hw[0] - Ww, Hw[1] - Sw, Hw[2] - Cw) <= Ux.w;
            return {
              ...xw,
              target: vw,
              blendInMs: bw ? Ux.z : 0
            }
          }(ww, dw, null !== (Kw = null === (ow = this.predicted) || void 0 === ow ? void 0 : ow.settings) && void 0 !== Kw ? Kw : xw, sw);
        if ("follow" !== (null === Ww || void 0 === Ww ? void 0 : Ww.mode) || void 0 === Ww.target) return null;
        this.predicted = {
          seq: Ow,
          settings: Ww
        };
        const Sw = Number(Ww.target);
        var Cw;
        Number.isInteger(Sw) && (null === (Cw = this.core) || void 0 === Cw || Cw.predict(Sw, Ow));
        return Ww
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var ww;
        null !== this.predicted && (this.predicted = null, null === (ww = this.core) || void 0 === ww || ww.clear())
      }
    }

    function Ax(ww) {
      if (!Ad(ww)) return null;
      const dw = Number(ww);
      return (0 | dw) === dw ? dw : null
    }
    class jx {
      constructor(ww) {
        this.api = ww, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Rs = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = nw.nd, this.localName = String(nw.nd)
      }
      readView() {
        this.defaultPoseRead = !1, this.Rs = null;
        const ww = this.api.queries.directorView() >= nw.zb.BYTES ? this.api.scratchData(nw.zb.BYTES, "the director's view") : null;
        null !== ww && (this.defaultFov = (0, lw.v)(nw.zb.fov(ww, 0)), this.baseFov = (0, lw.v)(nw.zb.baseFov(ww, 0)), this.aspect = nw.zb.aspect(ww, 0), this.bodyHeading = nw.zb.bodyHeading(ww, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ww) {
        this.viewHeading = ww
      }
      get localPlayerId() {
        const ww = nw.u.localId(this.api.apiView, 0);
        return ww !== this.localId && (this.localId = ww, this.localName = String(ww)), this.localName
      }
      getEntityPosition(ww) {
        return this.readEntity(ww) ? this.entityFeet : null
      }
      getEntityAimPoint(ww) {
        return this.readEntity(ww) ? this.entityAim : null
      }
      getEntityHeading(ww) {
        const dw = Ax(ww);
        if (null === dw) return null;
        const xw = nw.u.localId(this.api.apiView, 0);
        return dw === xw && xw !== nw.nd ? this.viewHeading : this.readEntity(ww) ? this.entityHeading : null
      }
      getEntityPitch(ww) {
        return this.readEntity(ww) ? this.entityPitch : null
      }
      getEntityLookHeading(ww) {
        return this.readEntity(ww) ? this.entityLookHeading : null
      }
      raycastTerrain(ww, dw, xw) {
        const sw = this.api.queries.cameraSweep(ww[0], ww[1], ww[2], dw[0], dw[1], dw[2], xw);
        return sw < xw - 1e-6 ? sw : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ww = this.defaultPose;
        ww.fov = this.defaultFov;
        const dw = this.api.queries.directorDefaultPose() >= nw.vb.BYTES ? this.api.scratchData(nw.vb.BYTES, "the director's default pose") : null;
        if (null === dw) return ww;
        for (let xw = 0; xw < 3; xw++) ww.position[xw] = nw.vb.eye(dw, 0, xw);
        return ww.heading = nw.vb.heading(dw, 0), ww.pitch = nw.vb.pitch(dw, 0), ww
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
      readEntity(ww) {
        const dw = Ax(ww);
        if (null === dw) return !1;
        if (dw === this.Rs) return this.entityLive;
        this.Rs = dw;
        const xw = this.api.queries.directorEntity(dw) >= nw.wb.BYTES ? this.api.scratchData(nw.wb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== xw, null === xw) return !1;
        for (let ow = 0; ow < 3; ow++) this.entityFeet[ow] = nw.wb.feet(xw, 0, ow), this.entityAim[ow] = this.entityFeet[ow];
        this.entityAim[1] += nw.wb.eyeHeight(xw, 0), this.entityHeading = nw.wb.heading(xw, 0);
        const sw = nw.wb.pitch(xw, 0);
        this.entityPitch = Number.isNaN(sw) ? null : sw;
        const Kw = nw.wb.lookHeading(xw, 0);
        return this.entityLookHeading = Number.isNaN(Kw) ? null : Kw, !0
      }
    }
    const hx = {
        mode: "default"
      },
      qx = {
        show: () => {},
        clear: () => {}
      };

    function ux() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class rx {
      constructor(ww) {
        this.options = ww, this.kb = void 0, this.director = void 0, this.latest = hx, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          jU: 0,
          hU: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = nw.tb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Cp = new Int32Array(3 * nw.de), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * nw.de), this.switchPrediction = void 0, this.kb = new jx(ww.api), this.director = new Jx(this.kb), this.switchPrediction = new ax((() => this.now()), ww.watched)
      }
      settingsChanged(ww) {
        let dw = hx;
        if (ww.length > 0) try {
          dw = (0, px.c)(ww)
        } catch {}
        this.latest = dw, this.switchPrediction.serverCamera(dw) && (this.pending = dw)
      }
      predictSpectatorSwitch(ww, dw) {
        const xw = this.switchPrediction.click(ww, dw, this.latest, (ww => this.kb.getEntityPosition(ww)));
        null !== xw && (this.pending = xw)
      }
      call(ww, dw, xw, sw, Kw, ow) {
        var vw, Ow;
        this.holding = !1;
        const Ww = this.answeredPose && 0 === (sw & nw.xb.Held);
        let Sw;
        try {
          Sw = this.answer(ww, dw, xw, sw, Kw, ow), this.threw = !1
        } catch (Cw) {
          this.options.reportError(Cw);
          Sw = !this.threw && this.answeredPose && !Ww ? this.sendLastPose() : nw.tb.None, this.threw = !0
        }
        return this.answeredPose = Sw !== nw.tb.None, this.holding = this.answeredPose && !Ww, null === (vw = (Ow = this.options).showFacing) || void 0 === vw || vw.call(Ow, this.holding ? this.facing : null), Sw
      }
      holdsView() {
        return this.holding
      }
      answer(ww, dw, xw, sw, Kw, ow) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          kb: vw
        } = this;
        vw.readView();
        if (0 !== (sw & nw.xb.Held) || vw.setViewHeading((0, kw.r)(vw.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const ww = this.pending;
          this.pending = void 0, this.director.setSettings(ww), this.syncShownSettings()
        }
        this.readLook((0, Tx.d)(dw), (0, Tx.d)(xw), sw, (0, Tx.d)(Kw), (0, Tx.d)(ow));
        const Ow = this.director.update(ww / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Ow) return nw.tb.None;
        const Ww = this.lastPose;
        return nd(Ow.position, Ww.position), Ww.heading = (0, kw.r)(Ow.heading), Ww.pitch = (0, kw.h)(Ow.pitch), Ww.fovRadians = (0, lw.l)(Ow.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return nw.tb.Pose;
        switch (this.facing) {
          case "camera":
            return nw.tb.FaceCamera;
          case "cursor":
            return nw.tb.FaceCursor;
          default:
            return nw.tb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ww,
          heading: dw,
          pitch: xw,
          fovRadians: sw
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ww[0], ww[1], ww[2], dw, xw, sw) ? nw.tb.None : this.lastAnswer
      }
      afterFrame(ww) {
        ww ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = hx, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const ww = this.holding;
        this.idle(), this.holding = ww
      }
      idle() {
        var ww, dw, xw;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Jx(this.kb), this.pending = null !== (ww = this.switchPrediction.shown()) && void 0 !== ww ? ww : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (dw = (xw = this.options).showFacing) || void 0 === dw || dw.call(xw, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ww = this.director.getSettings();
        if (ww === this.shownSettings) return;
        this.shownSettings = ww;
        const dw = function(ww) {
          var dw;
          const xw = "default" === ww.mode ? "movement" : null !== (dw = ww.playerFacing) && void 0 !== dw ? dw : "movement";
          return "cursor" === xw ? {
            facing: xw,
            mouseTurns: null
          } : {
            facing: xw,
            mouseTurns: "default" !== ww.mode && void 0 !== ww.playerLook ? "look" : "view"
          }
        }(ww);
        this.facing = dw.facing, this.mouseTurns = dw.mouseTurns
      }
      readLook(ww, dw, xw, sw, Kw) {
        const ow = this.look;
        (0, ed.m)(ow);
        const vw = 0 !== (xw & nw.xb.LookPointed);
        if (null === this.mouseTurns && !vw) return ow.jU = 0, ow.hU = 0, void(ow.pointedAt = void 0);
        let Ow;
        vw && (this.pointedAt.heading = sw, this.pointedAt.pitch = Kw, Ow = this.pointedAt);
        const {
          kb: Ww
        } = this;
        Ww.setViewHeading(function(ww, dw, xw, sw, Kw, ow) {
          return ow.jU = 0, ow.hU = 0, ow.pointedAt = void 0, void 0 !== sw ? Kw ? (ow.pointedAt = sw, ww) : (0, kw.r)(sw.heading) : Kw ? (ow.jU = dw, ow.hU = xw, ww) : (0, kw.r)(ww + dw)
        }(Ww.getViewHeading(), ww, dw, Ow, "look" === this.mouseTurns, ow))
      }
      writeCentres(ww) {
        const dw = this.next,
          xw = Math.min(ww.length, nw.de);
        for (let sw = 0; sw < xw; sw++)
          for (let xw = 0; xw < 3; xw++) dw[3 * sw + xw] = Math.floor(ww[sw][xw] / nw.H);
        this.setCentres(xw)
      }
      setCentres(ww) {
        const {
          Cp: dw,
          next: xw
        } = this;
        let sw = ww === this.centresLen;
        for (let Kw = 0; sw && Kw < 3 * ww; Kw++) sw = dw[Kw] === xw[Kw];
        sw || (dw.fill(0), dw.set(xw.subarray(0, 3 * ww)), this.centresLen = ww, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ww = this.options.cmd();
        null !== ww && (0, nw.If)(ww, 0, this.Cp, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ww, dw, xw;
        return null !== (ww = null === (dw = (xw = this.options).screen) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : qx
      }
      hidden() {
        var ww;
        return (null !== (ww = this.options.isPageHidden) && void 0 !== ww ? ww : ux)()
      }
      now() {
        var ww, dw, xw;
        return null !== (ww = null === (dw = (xw = this.options).now) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : performance.now()
      }
    }
    var lx = xw(952);
    var kx = xw(42432);
    const Qx = nw.H * nw.H * nw.H,
      Rx = Math.log2(nw.H),
      zx = nw.H - 1,
      ex = 65535,
      Gx = nw.W.BYTES / 4,
      Fx = new Uint16Array(Qx);

    function Zx(ww, dw, xw) {
      return ww * nw.H * nw.H + dw * nw.H + xw
    }
    class Xx {
      constructor(ww) {
        this.chunk = ww
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ww, dw, xw) {
        return Zx(ww, dw, xw)
      }
    }
    class Bx {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Lx {
      constructor(ww, dw, xw, sw) {
        this.table = ww, this.slot = dw, this.generation = xw, this.epoch = sw, this.oD = new Xx(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Fx, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get ndw() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get cdw() {
        const ww = this.gameVoxels(),
          dw = this.layers ??= new Uint16Array(nw.H);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let xw = 0; 0 !== this.staleLayers; xw++) {
          const sw = 1 << xw;
          0 !== (this.staleLayers & sw) && (this.staleLayers &= ~sw, dw[xw] = gx(ww, xw))
        }
        return dw
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ww = this.voxelData(),
          dw = this.writes;
        if (null === dw || 0 === dw.ids.size) return ww;
        if (dw.from !== ww) {
          const xw = dw.patched ??= new Uint16Array(Qx);
          xw.set(ww);
          for (const [ww, sw] of dw.ids) xw[ww] = sw;
          dw.from = ww
        }
        return dw.patched
      }
      written(ww) {
        var dw;
        return null === (dw = this.writes) || void 0 === dw ? void 0 : dw.ids.get(ww)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ww, dw, xw) {
        const sw = this.writes ??= new Bx;
        sw.ids.set(ww, dw), xw && sw.cleared.add(ww), null !== sw.from && (sw.patched[ww] = dw);
        const Kw = 1 << (ww >> Rx & zx);
        sw.layers |= Kw, this.staleLayers |= Kw, this.writeCount++
      }
      clearWrites() {
        const ww = this.writes;
        null !== ww && (this.staleLayers |= ww.layers, ww.ids.clear(), ww.cleared.clear(), ww.layers = 0, ww.from = null)
      }
      dataCleared(ww) {
        var dw;
        return !0 === (null === (dw = this.writes) || void 0 === dw ? void 0 : dw.cleared.has(ww))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ww = this.table.slotWords(),
          dw = this.slot * Gx;
        if (this.epoch !== this.table.epoch || dw + Gx > ww.length || 0 === ww[dw + 3] || ww[dw + 2] !== this.generation) return this.data = Fx, this.dataPtr = 0, Fx;
        this.version = ww[dw + 1];
        const xw = ww[dw + 0],
          sw = ww.buffer;
        return xw === this.dataPtr && sw === this.dataBuffer || (this.dataPtr = xw, this.dataBuffer = sw, this.data = this.table.voxelsAt(sw, xw)), this.data
      }
    }

    function gx(ww, dw) {
      const xw = ww[dw * nw.H];
      for (let sw = 0; sw < nw.H; sw++) {
        const Kw = Zx(sw, dw, 0);
        for (let dw = 0; dw < nw.H; dw++)
          if (ww[Kw + dw] !== xw) return ex
      }
      return xw
    }
    const ws = new Uint32Array(0);

    function ds(ww, dw, xw) {
      return Zx(ww & zx, dw & zx, xw & zx)
    }
    class xs {
      constructor(ww, dw) {
        this.memory = ww, this.apiView = dw, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = ws, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = ws, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ww, dw, xw, sw, Kw, ow) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, ow === nw.X.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (ow !== nw.X.Stored && ow !== nw.X.Unloaded) throw new Mw.e(`ChunkSlot flags ${ow}`);
        const vw = (0, kx.e)(ww, dw, xw);
        if (vw < 0) return null;
        if (ow === nw.X.Unloaded) return this.chunks.delete(vw), null;
        const Ow = this.chunks.get(vw);
        return (null === Ow || void 0 === Ow ? void 0 : Ow.slot) === sw && Ow.generation === Kw || this.chunks.set(vw, new Lx(this, sw, Kw, this.epoch)), void 0 === Ow ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ww = this.apiView(),
          dw = nw.u.chunkSlotsPtr(ww, 0),
          xw = nw.u.chunkSlotsLen(ww, 0);
        dw === this.slotsPtr && xw === this.slotsLen || (this.slotsPtr = dw, this.slotsLen = xw, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ww = this.apiView(),
          dw = nw.u.walkThroughPtr(ww, 0),
          xw = nw.u.walkThroughLen(ww, 0);
        dw === this.walkPtr && xw === this.walkLen || (this.walkPtr = dw, this.walkLen = xw, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const ww of this.written) ww.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const ww = this.memory().buffer;
        var dw;
        ww !== this.slotsBuffer && (this.slotsBuffer = ww, this.slots = null !== (dw = (0, Mw.r)(Uint32Array, ww, this.slotsPtr, this.slotsLen * Gx, "the chunk directory")) && void 0 !== dw ? dw : ws);
        return this.slots
      }
      voxelsAt(ww, dw) {
        try {
          var xw;
          return null !== (xw = (0, Mw.r)(Uint16Array, ww, dw, Qx, "a chunk's voxels")) && void 0 !== xw ? xw : Fx
        } catch (sw) {
          if (!(sw instanceof Mw.e)) throw sw;
          return this.corruption ??= sw, Fx
        }
      }
      chunk(ww, dw, xw) {
        var sw;
        return null !== (sw = this.chunks.get((0, kx.e)(ww, dw, xw))) && void 0 !== sw ? sw : null
      }
      isLoaded(ww, dw, xw) {
        return void 0 !== this.chunkAt(Math.floor(ww), Math.floor(dw), Math.floor(xw))
      }
      eW(ww, dw, xw) {
        var sw;
        const Kw = Math.floor(ww),
          ow = Math.floor(dw),
          vw = Math.floor(xw),
          Ow = this.chunkAt(Kw, ow, vw);
        if (!Ow) return 0;
        const Ww = ds(Kw, ow, vw);
        return null !== (sw = Ow.written(Ww)) && void 0 !== sw ? sw : Ow.voxelData()[Ww]
      }
      setOverlay(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ow = this.chunkAt(ww, dw, xw);
        return !!ow && (ow.hasWrites() || this.written.push(ow), ow.write(ds(ww, dw, xw), sw, Kw), !0)
      }
      version(ww, dw, xw) {
        var sw, Kw;
        return null !== (sw = null === (Kw = this.chunks.get((0, kx.e)(ww, dw, xw))) || void 0 === Kw ? void 0 : Kw.ndw) && void 0 !== sw ? sw : null
      }
      scan(ww, dw, xw, sw, Kw, ow, vw, Ow) {
        const Ww = nw.H;
        let Sw = 0;
        for (let Cw = Math.floor(dw / Ww); Cw * Ww < Kw; Cw++) {
          const Hw = Cw * Ww,
            bw = Math.min(Kw - Hw, Ww);
          for (let Kw = Math.floor(ww / Ww); Kw * Ww < sw; Kw++) {
            const mw = Kw * Ww,
              Dw = Math.min(sw - mw, Ww);
            for (let sw = Math.floor(xw / Ww); sw * Ww < ow; sw++) {
              const Yw = this.chunks.get((0, kx.e)(Kw, Cw, sw));
              if (!Yw) continue;
              const tw = sw * Ww,
                Mw = Math.max(xw - tw, 0),
                nw = Math.min(ow - tw, Ww),
                Vw = Yw.cdw,
                Iw = Yw.gameVoxels();
              for (let xw = Math.max(dw - Hw, 0); xw < bw; xw++) {
                const dw = Vw[xw];
                if (dw === ex || 0 !== vw[dw]) {
                  Sw++;
                  for (let dw = Math.max(ww - mw, 0); dw < Dw; dw++) {
                    const ww = Zx(dw, xw, 0);
                    for (let sw = Mw; sw < nw; sw++) {
                      const Kw = Iw[ww + sw];
                      0 !== vw[Kw] && Ow.push(mw + dw, Hw + xw, tw + sw, Kw)
                    }
                  }
                }
              }
            }
          }
        }
        return Sw
      }
      columnTops(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        ! function(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw) {
          const Hw = lx.f.Ub,
            bw = Kw - xw;
          let mw = bw * (ow - sw);
          Sw.fill(0, 0, mw);
          for (let Dw = Math.floor((Ow - 1) / Hw);
            (Dw + 1) * Hw > vw; Dw--) {
            const Yw = Dw * Hw;
            for (let tw = Math.floor(xw / Hw); tw * Hw < Kw; tw++) {
              const Mw = tw * Hw,
                nw = Math.max(xw - Mw, 0),
                Vw = Math.min(Kw - Mw, Hw);
              for (let Kw = Math.floor(sw / Hw); Kw * Hw < ow; Kw++) {
                const Iw = ww(tw, Dw, Kw);
                if (!Iw) continue;
                const Nw = Kw * Hw,
                  Pw = Math.max(sw - Nw, 0),
                  yw = Math.min(ow - Nw, Hw),
                  Ew = Iw.cdw,
                  fw = Iw.oD,
                  Jw = fw.data;
                for (let ww = Math.min(Ow - 1 - Yw, Hw - 1); ww >= Math.max(vw - Yw, 0); ww--) {
                  const Kw = Ew[ww],
                    ow = Kw === dw;
                  if (ow || 0 !== Ww[Kw]) {
                    for (let dw = nw; dw < Vw; dw++)
                      for (let vw = Pw; vw < yw; vw++) {
                        const Ow = (Nw + vw - sw) * bw + Mw + dw - xw;
                        if (0 !== Sw[Ow]) continue;
                        const Hw = ow ? Jw[fw.index(dw, ww, vw)] : Kw;
                        0 !== Ww[Hw] && (Sw[Ow] = Hw, Cw[Ow] = Yw + ww, mw--)
                      }
                    if (0 === mw) return
                  }
                }
              }
            }
          }
        }(((ww, dw, xw) => {
          var sw;
          return null !== (sw = this.chunks.get((0, kx.e)(ww, dw, xw))) && void 0 !== sw ? sw : null
        }), ex, ww, dw, xw, sw, Kw, ow, vw, Ow, Ww)
      }
      dataCleared(ww, dw, xw) {
        var sw;
        const Kw = Math.floor(ww),
          ow = Math.floor(dw),
          vw = Math.floor(xw);
        return !0 === (null === (sw = this.chunkAt(Kw, ow, vw)) || void 0 === sw ? void 0 : sw.dataCleared(ds(Kw, ow, vw)))
      }
      isWalkThrough(ww) {
        if (!Number.isInteger(ww) || ww < 0 || ww > 65535) return !1;
        const dw = this.walkWords(),
          xw = ww >>> 5;
        return xw < dw.length && 1 === (dw[xw] >>> (31 & ww) & 1)
      }
      walkWords() {
        const ww = this.memory().buffer;
        var dw;
        ww !== this.walkBuffer && (this.walkBuffer = ww, this.walk = null !== (dw = (0, Mw.r)(Uint32Array, ww, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== dw ? dw : ws);
        return this.walk
      }
      chunkAt(ww, dw, xw) {
        if ((0 | ww) !== ww || (0 | dw) !== dw || (0 | xw) !== xw) return;
        const sw = (0, kx.e)(ww >> Rx, dw >> Rx, xw >> Rx);
        return sw !== this.lastKey && (this.lastKey = sw, this.lastChunk = this.chunks.get(sw)), this.lastChunk
      }
    }
    var ss = xw(45832),
      Ks = xw(54725),
      os = xw(10389),
      vs = xw(10477);
    const Os = (0, vs.q)("Placed Water", 1),
      Ws = (os.m.Water.id, os.m.Ice.id, os.m["River Water"].id, os.m[Os].id, new Set(vs.t.filter((ww => {
        let {
          family: dw
        } = ww;
        return "water" === dw
      })).flatMap((ww => {
        let {
          source: dw,
          reach: xw
        } = ww;
        return [dw, ...(0, vs.m)(dw, xw), (0, vs.k)(dw)]
      })).map((ww => os.m[ww].id))), [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
      ]);
    var Ss = xw(54730);
    const Cs = {
        XS: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(vw.$b.map((ww => [ww, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(vw.$b.map((ww => [ww, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      Hs = {
        [iw.e.WOOD]: {},
        [iw.e.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [iw.e.SPEED]: {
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
      bs = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      ms = {
        XS: 2.5,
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
        steering: bs
      },
      Ds = {
        ...bs,
        gripStrength: 5,
        turnRate: 2.2
      },
      Ys = {
        XS: 3,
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
        steering: Ds,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function ts(ww, dw) {
      return {
        ...Ys,
        speedMultiplier: dw,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: ww
        },
        horizontalBounciness: 0,
        steering: {
          ...Ds,
          turnRate: 1.65
        }
      }
    }
    const cs = {
      [iw.g.KART]: {},
      [iw.g.OFF_ROADER]: Ys,
      [iw.g.CAR]: {
        XS: 2.75,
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
          ...bs,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((ww => [ww, .6])))
      },
      [iw.g.GOLD_MINING_DRILL]: ts("Gold Mining Drill", 5),
      [iw.g.IRON_MINING_DRILL]: ts("Iron Mining Drill", 4),
      [iw.g.DIAMOND_MINING_DRILL]: ts("Diamond Mining Drill", 6),
      [iw.g.MOONSTONE_MINING_DRILL]: ts("Moonstone Mining Drill", 7),
      [iw.g.ARMORED_CAR]: {
        XS: 4.5,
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
          ...bs,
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

    function Ms(ww) {
      return {
        model: "cameraDirection",
        maxSpeed: ww,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const ns = {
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
          activeMovementType: iw.l.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Ms(13)
      },
      Vs = {
        [iw.i.WOOD]: {},
        [iw.i.IRON]: {
          airborneMovement: Ms(17)
        },
        [iw.i.GOLD]: {
          airborneMovement: Ms(21)
        },
        [iw.i.DIAMOND]: {
          airborneMovement: Ms(25)
        }
      },
      Is = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...Ps("Red"),
        airborneMode: {
          activeMovementType: iw.l.FLOATING,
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
      Ns = {
        [iw.b.YELLOW]: Ps("Yellow"),
        [iw.b.WHITE]: Ps("White"),
        [iw.b.RED]: Ps("Red"),
        [iw.b.PURPLE]: Ps("Purple"),
        [iw.b.PINK]: Ps("Pink"),
        [iw.b.ORANGE]: Ps("Orange"),
        [iw.b.MAGENTA]: Ps("Magenta"),
        [iw.b.LIME]: Ps("Lime"),
        [iw.b.LIGHT_GRAY]: Ps("Light Gray"),
        [iw.b.LIGHT_BLUE]: Ps("Light Blue"),
        [iw.b.GREEN]: Ps("Green"),
        [iw.b.GRAY]: Ps("Gray"),
        [iw.b.CYAN]: Ps("Cyan"),
        [iw.b.BROWN]: Ps("Brown"),
        [iw.b.BLUE]: Ps("Blue"),
        [iw.b.BLACK]: Ps("Black")
      };

    function Ps(ww) {
      return {
        effect: {
          name: "Floating",
          icon: `${ww} Balloon`,
          duration: 16e3
        }
      }
    }
    const ys = {
      [iw.t.ROTATION_1]: {
        fixedHeading: 0
      },
      [iw.t.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [iw.t.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [iw.t.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Es = function(ww) {
      return ww[ww.Unset = 0] = "Unset", ww[ww.Off = 1] = "Off", ww[ww.On = 2] = "On", ww
    }(Es || {});
    class fs {
      constructor(ww, dw) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Ss.b,
          ...ww
        };
        const xw = {};
        for (const Ww in dw) {
          const ww = Number(Ww);
          xw[ww] = {
            ...this.baseSettings,
            ...dw[ww]
          }
        }
        this.tierSettings = {
          ...xw
        };
        const sw = {},
          Kw = {};
        for (const Ww in this.baseSettings) {
          const ww = this.baseSettings[Ww];
          if ("number" !== typeof ww) continue;
          let dw = ww,
            xw = ww;
          for (const sw in this.tierSettings) {
            const ww = this.tierSettings[sw][Ww];
            "number" === typeof ww && (ww > xw && (xw = ww), ww < dw && (dw = ww))
          }
          sw[Ww] = dw, Kw[Ww] = xw
        }
        this.minSettings = {
          ...sw
        }, this.maxSettings = {
          ...Kw
        };
        const ow = this.buildTierLookups((ww => ww.speedMultiplierByBlock), ps),
          vw = this.buildTierLookups((ww => ww.canAutoStepByBlock), Ts);
        this.baseBlockLookups = {
          speedMultiplier: ow.base,
          canAutoStep: vw.base
        };
        const Ow = {};
        for (const Ww in this.tierSettings) {
          const ww = Number(Ww);
          Ow[ww] = {
            speedMultiplier: ow.tiers[ww],
            canAutoStep: vw.tiers[ww]
          }
        }
        this.tierBlockLookups = Ow
      }
      getAllSettingsForTier(ww) {
        return null === ww ? this.baseSettings : this.tierSettings[ww]
      }
      getBlockLookupsForTier(ww) {
        return null === ww ? this.baseBlockLookups : this.tierBlockLookups[ww]
      }
      getMinSetting(ww) {
        return this.minSettings[ww]
      }
      getMaxSetting(ww) {
        return this.maxSettings[ww]
      }
      buildTierLookups(ww, dw) {
        const xw = ww(this.baseSettings),
          sw = dw(xw),
          Kw = {};
        for (const ow in this.tierSettings) {
          const vw = Number(ow),
            Ow = ww(this.tierSettings[vw]);
          Kw[vw] = Ow === xw ? sw : dw(Ow)
        }
        return {
          base: sw,
          tiers: Kw
        }
      }
    }

    function ps(ww) {
      return (0, vw.ec)(ww) ? null : (0, vw.T)(os.q, (dw => {
        var xw;
        return null !== (xw = ww[(0, os.j)(dw)]) && void 0 !== xw ? xw : 1
      }), Float64Array)
    }

    function Ts(ww) {
      return (0, vw.ec)(ww) ? null : (0, vw.T)(os.q, (dw => {
        const xw = ww[(0, os.j)(dw)];
        return void 0 === xw ? Es.Unset : xw ? Es.On : Es.Off
      }), Uint8Array)
    }
    const Us = {
      [iw.p.DEFAULT]: new fs(Ss.b, {}),
      [iw.p.BOAT]: new fs(Cs, Hs),
      [iw.p.GLIDER]: new fs(ns, Vs),
      [iw.p.BALLOON]: new fs(Is, Ns),
      [iw.p.SLEEPING]: new fs({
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
      }, ys),
      [iw.p.RIDING_MOB]: new fs({
        XS: 1,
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
      [iw.p.CAR]: new fs(ms, cs),
      [iw.p.HOVERCRAFT]: new fs({
        XS: .5,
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
    const as = (0, os.o)("Water"),
      As = (0, os.o)("Lava"),
      hs = ((0, os.o)("Air"), (0, os.o)("River Water"), (0, os.o)(Os), {
        physicsState: {
          type: iw.p.CAR,
          tier: iw.g.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      qs = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function us(ww, dw, xw) {
      return {
        meshItemName: `INTERNAL_MESH_${ww}`,
        physicsState: {
          type: iw.p.CAR,
          tier: dw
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
            icon: ww
          },
          ...xw
        }
      }
    }
    const rs = (ls = iw.p.CAR, ks = iw.g.OFF_ROADER, Us[ls].getAllSettingsForTier(ks));
    var ls, ks;
    const Qs = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: iw.p.BOAT,
          tier: iw.e.WOOD
        },
        validBlockIds: [as, As],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: iw.p.BOAT,
          tier: iw.e.OBSIDIAN
        },
        validBlockIds: [as, As],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: iw.p.BOAT,
          tier: iw.e.SPEED
        },
        validBlockIds: [as],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: iw.p.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...hs,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: iw.p.CAR,
          tier: iw.g.OFF_ROADER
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
        ...qs,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: iw.p.CAR,
          tier: iw.g.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...qs,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: iw.p.CAR,
          tier: iw.g.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...qs,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: iw.p.CAR,
          tier: iw.g.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...qs,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: iw.p.CAR,
          tier: iw.g.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: iw.p.CAR,
          tier: iw.g.ARMORED_CAR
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
          type: iw.p.CAR,
          tier: iw.g.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": us("City Mini", iw.g.CAR),
      "Muscle Car": us("Muscle Car", iw.g.CAR),
      "Police Car": us("Police Car", iw.g.CAR),
      "F1 Racer": us("F1 Racer", iw.g.KART),
      Truck: us("Truck", iw.g.ARMORED_CAR),
      "Monster Truck": us("Monster Truck", iw.g.OFF_ROADER),
      "Amphibious Buggy": {
        ...us("Amphibious Buggy", iw.g.OFF_ROADER, {
          XS: .5,
          jumpMultiplier: .5 * rs.jumpMultiplier / rs.XS,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...rs.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: us("Motorcycle", iw.g.KART)
    };
    Object.values(Qs).map((ww => ww.meshItemName));
    const Rs = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      zs = {
        "Yellow Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.YELLOW
          }
        },
        "White Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.WHITE
          }
        },
        "Red Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.RED
          }
        },
        "Purple Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.PURPLE
          }
        },
        "Pink Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.PINK
          }
        },
        "Orange Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.ORANGE
          }
        },
        "Magenta Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.MAGENTA
          }
        },
        "Lime Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.LIME
          }
        },
        "Light Gray Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.GREEN
          }
        },
        "Gray Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.GRAY
          }
        },
        "Cyan Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.CYAN
          }
        },
        "Brown Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.BROWN
          }
        },
        "Blue Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.BLUE
          }
        },
        "Black Balloon": {
          ...Rs,
          physicsState: {
            type: iw.p.BALLOON,
            tier: iw.b.BLACK
          }
        }
      };
    const es = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      Gs = {
        "Wood Hang Glider": {
          ...es,
          physicsState: {
            type: iw.p.GLIDER,
            tier: iw.i.WOOD
          }
        },
        "Iron Hang Glider": {
          ...es,
          physicsState: {
            type: iw.p.GLIDER,
            tier: iw.i.IRON
          }
        },
        "Gold Hang Glider": {
          ...es,
          physicsState: {
            type: iw.p.GLIDER,
            tier: iw.i.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...es,
          physicsState: {
            type: iw.p.GLIDER,
            tier: iw.i.DIAMOND
          }
        }
      };
    const Fs = new Set(Object.values(zs).map((ww => ww.physicsState.type))),
      Zs = new Set(Object.values(Gs).map((ww => ww.physicsState.type)));

    function Xs(ww) {
      return ww === iw.p.DEFAULT || function(ww) {
        return Fs.has(ww) || Zs.has(ww)
      }(ww)
    }
    var Bs = xw(14),
      Ls = xw(45838),
      gs = xw(42899),
      wK = xw(39806),
      dK = xw(45842);
    const xK = {
        now: () => performance.now(),
        after: (ww, dw) => {
          const xw = setTimeout(dw, ww);
          return () => {
            clearTimeout(xw)
          }
        }
      },
      sK = dK.c / dK.g * 1e3 + 200;
    class KK {
      constructor(ww, dw, xw) {
        this.send = ww, this.isSuspended = dw, this.clock = xw, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(ww, dw) {
        const xw = (0, dK.i)(ww, dw);
        null !== xw && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ww)}: 100 are already waiting to be sent`) : (this.held.push({
          message: xw,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(xw))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < dK.c || this.clock.now() - this.sentAt[0] >= sK
      }
      sendNow(ww) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > dK.c && this.sentAt.shift(), this.send(ww)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= dK.f) return;
        const ww = this.held.map((ww => {
          let {
            message: dw
          } = ww;
          return dw.iO
        }));
        this.held.length = 0, console.warn(`Dropping ${ww.length} game messages, the oldest held over ${dK.f} ms: ${JSON.stringify(ww)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ww = this.isSuspended() ? 250 : this.sentAt[0] + sK - this.clock.now();
        this.cancelFlush = this.clock.after(ww, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const ww = this.held[0];
            this.held.shift(), this.sendNow(ww.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var oK = xw(5066),
      vK = xw.n(oK);
    const OK = [1, 1, 1];

    function WK(ww) {
      if (!ww) return [...OK];
      try {
        const [dw, xw, sw] = vK()(ww).rgb().array();
        return [dw / 255, xw / 255, sw / 255]
      } catch (dw) {
        return console.warn(`Invalid groundArrowPath colour "${ww}":`, dw), [...OK]
      }
    }
    var SK = xw(8592),
      CK = xw(986);
    const HK = {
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
      bK = new Map,
      mK = new WeakMap;

    function DK(ww, dw) {
      let {
        howl: xw,
        id: sw,
        restore: Kw,
        input: ow,
        masterGain: vw
      } = dw;
      xw.off("stop", Kw, sw), xw.off("end", Kw, sw), mK.delete(ww), ww.disconnect(ow), ww.connect(vw)
    }

    function YK(ww, dw, xw) {
      const sw = bK.get(xw);
      if ((null === sw || void 0 === sw ? void 0 : sw.context) === ww) return sw;
      const {
        hz: Kw,
        dry: ow,
        wet: vw
      } = HK[xw], Ow = ww.createBiquadFilter();
      Ow.type = "lowpass", Ow.frequency.value = Kw;
      const Ww = ww.createGain();
      if (Ww.gain.value = ow, Ow.connect(Ww).connect(dw), vw > 0) {
        const xw = ww.createConvolver();
        xw.buffer = function(ww) {
          const dw = Math.round(2.2 * ww.sampleRate),
            xw = ww.createBuffer(2, dw, ww.sampleRate);
          for (let sw = 0; sw < 2; sw++) {
            const ww = xw.getChannelData(sw);
            for (let xw = 0; xw < dw; xw++) ww[xw] = (2 * Math.random() - 1) * (1 - xw / dw) ** 3
          }
          return xw
        }(ww);
        const sw = ww.createGain();
        sw.gain.value = vw, Ow.connect(xw).connect(sw).connect(dw)
      }
      return bK.set(xw, Ow), Ow
    }
    var tK = xw(39620);
    const cK = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      MK = [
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
      nK = MK.map((ww => {
        let [dw] = ww;
        return dw
      })),
      VK = Uint8Array.from(MK, (ww => {
        let [, dw] = ww;
        return dw
      })),
      IK = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      NK = 8,
      PK = [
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
    var yK = xw(14115),
      EK = xw(39612),
      fK = xw(2482),
      JK = xw(42914);
    const pK = "waterEnter",
      TK = "waterDive",
      UK = "waterSwim",
      iK = "waterUnder",
      aK = "waterMove",
      AK = "waterBubble",
      jK = [iK, aK],
      hK = [pK, TK, UK, AK, ...jK];

    function qK(ww, dw) {
      const xw = ww.getDurationMs();
      return xw > 0 ? ww.loudness * Math.max(0, 1 - (dw - ww.startMs) / xw) : 0
    }
    class uK {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ww, this.maxPerGroup = dw, this.voices = []
      }
      admit(ww) {
        if (this.voices = this.voices.filter((ww => ww.isAlive())), null !== ww.group) {
          const dw = this.voices.filter((dw => dw.group === ww.group));
          if (dw.length >= this.maxPerGroup && !this.dropLeastWorth(dw, ww)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ww)) && (this.voices.push(ww), !0)
      }
      dropLeastWorth(ww, dw) {
        let xw = null,
          sw = 1 / 0;
        for (const Kw of ww) {
          if (!Kw.canStop()) continue;
          const ww = qK(Kw, dw.startMs);
          ww < sw && (xw = Kw, sw = ww)
        }
        return !(!xw || dw.loudness < sw) && (this.voices.splice(this.voices.indexOf(xw), 1), xw.stop(), !0)
      }
    }
    class rK {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CK.e;
        this.sound = ww, this.onError = dw, this.idle = xw, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ww => {
          this.cancelIdle = null;
          try {
            if (ww.timeRemaining() >= 1) {
              let ww = this.queue.shift();
              for (; void 0 !== ww && !this.load(ww);) ww = this.queue.shift()
            }
          } catch (dw) {
            this.onError(dw)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ww) {
        const dw = [...ww].sort(((ww, dw) => ww - dw));
        for (const xw of dw) this.asked.has(xw) || (this.asked.add(xw), this.queue.push(xw));
        this.schedule()
      }
      cancel() {
        var ww;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (ww = this.cancelIdle) || void 0 === ww || ww.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(ww) {
        const dw = this.sound(ww, !1),
          xw = this.sound(ww, !0),
          [sw, Kw] = "unloaded" === dw.state() && "unloaded" !== xw.state() ? [xw, dw] : [dw, xw],
          ow = this.gen,
          vw = () => {
            try {
              ow === this.gen && "unloaded" === Kw.state() && Kw.load()
            } catch (ww) {
              this.onError(ww)
            }
          },
          Ow = sw.state();
        return "unloaded" === Ow ? (sw.once("load", vw), sw.load(), !0) : "unloaded" === Kw.state() && ("loading" === Ow ? (sw.once("load", vw), !1) : (Kw.load(), !0))
      }
    }
    var lK = xw(44657);

    function kK(ww) {
      var dw;
      const xw = function(ww) {
        let dw = 0,
          xw = nK.length;
        for (; dw < xw;) {
          const sw = dw + xw >>> 1;
          nK[sw] < ww ? dw = sw + 1 : xw = sw
        }
        return dw
      }(ww);
      if ("" === ww || null === (dw = nK[xw]) || void 0 === dw || !dw.startsWith(ww)) return null;
      if (nK[xw] === ww) return [xw, 1];
      let sw = xw + 1;
      for (; sw < nK.length && nK[sw].startsWith(ww);) sw++;
      return [xw, sw - xw]
    }

    function QK(ww) {
      let [dw, xw] = ww, sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === xw ? dw : dw + Math.floor(sw() * xw)
    }

    function RK(ww) {
      for (const dw of PK)
        if (dw[0] <= ww && ww < dw[0] + dw[1]) return dw;
      return null
    }

    function zK(ww) {
      const dw = [];
      for (const xw of ww) {
        const ww = kK(xw);
        if (null !== ww)
          for (let xw = ww[0]; xw < ww[0] + ww[1]; xw++) dw.push(xw)
      }
      return dw
    }

    function eK(ww) {
      const dw = [];
      for (let xw = 0; xw < VK.length; xw++) VK[xw] === ww && dw.push(xw);
      return dw
    }
    const GK = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      FK = lx.f.hD * lx.f.playerEyeToHeightRatio,
      ZK = [0, 0, -1, 0, 1, 0],
      XK = cK.indexOf("note");

    function BK(ww) {
      return ww >= 0 ? Math.min(1, ww) : 0
    }
    class LK {
      constructor(ww, dw, xw, sw, Kw) {
        this.group = ww, this.loudness = dw, this.startMs = xw, this.howl = sw, this.host = Kw, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const ww = this.host.alive(this.id);
        return ww ? 1e3 * this.howl.duration(this.id) / ww.rate : 0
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
    class gK {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          sw = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ww, this.listener = dw, this.now = xw, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new uK, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ww => this.aliveVoice(ww),
          started: ww => this.started.has(ww),
          drop: ww => {
            var dw;
            null === (dw = this.live.get(ww)) || void 0 === dw || dw.howl.stop(ww), this.forget(ww)
          }
        }, this.handlers = {
          playSound: (ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) => {
            if (sw >= nK.length) return;
            const Sw = 0 !== (Kw & nw.ne.Loop);
            (0, fK.m)("audio") && nK[sw].startsWith("water") && (0, fK.h)("audio", `water: play ${nK[sw]} volume ${vw.toFixed(2)}${Sw?" loop":""}${Kw&nw.ne.TwoD?"":" spatial (not the local player's)"}`), Kw & nw.ne.TwoD ? this.start(sw, !1, vw, ow, Ow, Sw, RK(sw)) : this.startSpatial(sw, vw, ow, Ow, Sw, ww, dw, xw, Ww, this.earDistSq(ww, dw, xw), RK(sw))
          },
          soundPos: (ww, dw, xw, sw) => {
            const Kw = this.core.get(sw);
            var ow;
            void 0 !== Kw && (null === (ow = this.live.get(Kw)) || void 0 === ow || ow.howl.pos(xw, dw, ww, Kw))
          },
          soundSet: (ww, dw, xw, sw) => {
            const Kw = this.core.get(ww),
              ow = void 0 === Kw ? void 0 : this.live.get(Kw);
            void 0 !== Kw && ow && (this.setRel(Kw, dw), ow.rate = xw, ow.howl.rate(xw, Kw), ow.spatial && ow.howl.pannerAttr({
              refDistance: sw
            }, Kw))
          },
          soundFade: (ww, dw, xw, sw) => {
            const Kw = this.core.get(ww);
            void 0 !== Kw && this.fade(Kw, dw, xw, 0 !== (sw & nw.me.StopAfter))
          },
          soundStop: ww => {
            const dw = this.core.get(ww);
            void 0 !== dw && (this.stopSound(dw), this.forget(dw))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new rK(((ww, dw) => this.howl(ww, dw)), (ww => {
          this.errors++, console.error("Audio preload failed", ww)
        }), sw)
      }
      preload(ww) {
        this.loader.preload(ww)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ww = 0; ww < nK.length; ww++) {
          if (EK.e.has(cK[VK[ww]])) continue;
          const dw = [];
          for (const xw of [!1, !0]) {
            const sw = wo(ww, xw),
              Kw = this.howls.get(sw);
            void 0 !== Kw && "loading" !== Kw.state() && dw.push({
              key: sw,
              howl: Kw
            })
          }
          if (dw.some((ww => {
              let {
                howl: dw
              } = ww;
              return "loaded" === dw.state()
            })))
            for (const {
                key: ww,
                howl: xw
              }
              of dw) this.howls.delete(ww), "loaded" === xw.state() ? (0, yK.e)(xw) : xw.unload()
        }
      }
      onAudioEvent(ww, dw, xw, sw) {
        if (ww < nw.n.PlaySound || ww > nw.n.SoundReset) return !1;
        try {
          return (0, nw.te)(ww, dw, xw, sw, this.handlers)
        } catch (Kw) {
          return this.errors++, console.error("Audio event failed", Kw), !0
        }
      }
      applyListener(ww) {
        const dw = 0 !== nw.x.underwater(ww, 0);
        dw !== this.underwater && (this.underwater = dw, this.listener.muffle(dw));
        const xw = 0 !== nw.x.waterNear(ww, 0);
        if (xw !== this.waterNear && (this.waterNear = xw, xw)) try {
          for (const ww of zK(jK)) {
            const dw = this.howl(ww, !1);
            "unloaded" === dw.state() && dw.load()
          }
        } catch (ow) {
          this.errors++, console.error("Audio preload failed", ow)
        }
        const sw = this.nextPose;
        for (let vw = 0; vw < 3; vw++) sw[2 - vw] = nw.x.listener(ww, 0, vw), sw[5 - vw] = nw.x.forward(ww, 0, vw), sw[8 - vw] = nw.x.up(ww, 0, vw);
        0 === sw[3] && 0 === sw[4] && 0 === sw[5] && sw.set(this.posed ? this.pose.subarray(3) : ZK, 3);
        for (let vw = 0; vw < 9; vw++)
          if (!Number.isFinite(sw[vw])) return;
        const Kw = this.pose;
        if (this.posed) {
          let ww = !0;
          for (let dw = 0; dw < 9 && ww; dw++) ww = sw[dw] === Kw[dw];
          if (ww) return
        }
        this.listener.apply(sw) && (Kw.set(sw), this.posed = !0)
      }
      playGame(ww, dw, xw, sw, Kw, ow, vw) {
        const Ow = kK(ww);
        if (null === Ow) return lK.b;
        const Ww = QK(Ow),
          Sw = Ow[1] > 1 ? Ow : null;
        if (!xw) {
          const {
            howl: ww,
            id: xw
          } = this.start(Ww, !1, dw, 0, 1, vw, Sw);
          return this.gameSound(ww, xw, !1)
        }
        const Cw = xw[0],
          Hw = xw[1] + FK,
          bw = xw[2];
        if (!Number.isFinite(Cw) || !Number.isFinite(Hw) || !Number.isFinite(bw)) return lK.b;
        let mw;
        if (sw) {
          const ww = Cw - sw[0],
            dw = Hw - sw[1],
            xw = bw - sw[2];
          if (mw = ww * ww + dw * dw + xw * xw, mw > Kw * Kw) return lK.b
        } else mw = this.earDistSq(Cw, Hw, bw);
        const Dw = this.startSpatial(Ww, dw, 0, 1, vw, Cw, Hw, bw, ow, mw, Sw);
        return Dw ? this.gameSound(Dw.howl, Dw.id, !0) : lK.b
      }
      setMaster(ww, dw) {
        this.level = BK(ww);
        const xw = dw ? this.level : 0;
        if (xw !== this.master) {
          this.master = xw;
          for (const [ww, dw] of this.live) xo(dw), dw.gain = dw.rel * this.master, (0, yK.d)(dw.howl, dw.gain, ww)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const ww of [...this.core.values()]) this.stopSound(ww);
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const ww of [...this.live.keys()]) this.stopSound(ww), this.forget(ww);
        this.core.clear()
      }
      gameSound(ww, dw, xw) {
        const sw = {
          stop: () => (this.stopSound(dw), sw),
          fade: (ww, xw, Kw) => {
            var ow, vw;
            const Ow = this.level > 0 ? xw / this.level : xw > 0 && null !== (ow = null === (vw = this.live.get(dw)) || void 0 === vw ? void 0 : vw.rel) && void 0 !== ow ? ow : 0;
            return this.fade(dw, Ow, Kw, !1), sw
          },
          rate: xw => {
            const Kw = this.live.get(dw);
            return Kw && (Kw.rate = function(ww) {
              return ww > 0 && ww < 1 / 0 ? ww : 1
            }(xw), ww.rate(Kw.rate, dw)), sw
          },
          getVolume: () => {
            var ww, xw;
            return (null !== (ww = null === (xw = this.live.get(dw)) || void 0 === xw ? void 0 : xw.rel) && void 0 !== ww ? ww : 0) * this.level
          },
          getRelativeVolume: () => {
            var ww, xw;
            return null !== (ww = null === (xw = this.live.get(dw)) || void 0 === xw ? void 0 : xw.rel) && void 0 !== ww ? ww : 0
          },
          setRelativeVolume: ww => (this.setRel(dw, ww), sw),
          fadeRelativeVolume: (ww, xw) => (this.fade(dw, ww, xw, !1), sw),
          setPannerAttr: Kw => {
            if (xw && this.live.has(dw)) {
              const xw = {
                ...GK,
                refDistance: 3
              };
              for (const [ww, dw] of Object.entries(Kw)) "number" !== typeof dw && "string" !== typeof dw || (xw[ww] = dw);
              ww.pannerAttr({
                coneOuterAngle: xw.coneOuterAngle
              }, dw), ww.pannerAttr(xw, dw)
            }
            return sw
          },
          setPosition: Kw => (xw && this.live.has(dw) && Number.isFinite(Kw[0] + Kw[1] + Kw[2]) && ww.pos(Kw[2], Kw[1], Kw[0], dw), sw),
          setMuffle: xw => (this.live.has(dw) && this.listener.muffleSound(ww, dw, xw), sw)
        };
        return sw
      }
      startSpatial(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw) {
        const Hw = this.howl(ww, !0);
        let bw = null;
        if (!Kw) {
          if (this.failed.has(Hw)) return null;
          const xw = VK[ww] === XK ? null : (mw = nK[ww]).replace(/[_\-\s]*\d+$/, "") || mw,
            sw = function(ww, dw, xw) {
              return xw <= 0 ? 0 : ww * xw / Math.max(dw, xw)
            }(BK(dw), Math.sqrt(Sw), Ww);
          if (bw = new LK(xw, sw, this.now(), Hw, this.voiceHost), !this.voices.admit(bw)) return null
        }
        var mw;
        this.loadOnFirstPlay(Hw, Cw, !0);
        const Dw = function(ww, dw, xw, sw, Kw) {
          if ("loaded" !== ww.state() || 0 !== ww._queue.length || !Number.isFinite(dw + xw + sw)) return Kw();
          ww._pos = [sw, xw, dw];
          try {
            return Kw()
          } finally {
            ww._pos = null
          }
        }(Hw, ow, vw, Ow, (() => this.start(ww, !0, dw, xw, sw, Kw, Cw)));
        return bw && (bw.id = Dw.id, bw.direct = "loaded" === Hw.state() && !Hw._playLock), Hw.pannerAttr({
          coneOuterAngle: 360
        }, Dw.id), Hw.pannerAttr({
          ...GK,
          refDistance: Ww
        }, Dw.id), Hw.pos(Ow, vw, ow, Dw.id), !Kw && this.posed && (0, JK.i)() && (0, JK.f)(cK[VK[ww]], nK[ww], ow - this.pose[2], Ow - this.pose[0]), Dw
      }
      aliveVoice(ww) {
        const dw = this.live.get(ww);
        if (!dw) return;
        const xw = dw.howl._soundById(ww);
        if (xw && !xw._ended) return dw;
        this.forget(ww)
      }
      earDistSq(ww, dw, xw) {
        if (!this.posed) return 0;
        const sw = ww - this.pose[2],
          Kw = dw - this.pose[1],
          ow = xw - this.pose[0];
        return sw * sw + Kw * Kw + ow * ow
      }
      start(ww, dw, xw, sw, Kw, ow, vw) {
        const Ow = BK(xw),
          Ww = this.howl(ww, dw);
        this.loadOnFirstPlay(Ww, vw, dw);
        const Sw = Ww.play(yK.c),
          Cw = Ow * this.master;
        return (0, yK.d)(Ww, Cw, Sw), this.live.set(Sw, {
          howl: Ww,
          rel: Ow,
          gain: Cw,
          fadeFrom: Cw,
          fadeAt: 0,
          fadeMs: 0,
          waitingFadeMs: 0,
          rate: Kw,
          handle: sw,
          spatial: dw,
          stopTimer: void 0
        }), 0 !== sw && this.core.set(sw, Sw), 1 !== Kw && Ww.rate(Kw, Sw), ow && Ww.loop(!0, Sw), {
          howl: Ww,
          id: Sw
        }
      }
      loadOnFirstPlay(ww, dw, xw) {
        "unloaded" === ww.state() && (ww.load(), null !== dw && this.loadPick(dw, xw))
      }
      loadPick(ww, dw) {
        let [xw, sw] = ww;
        for (let ow = xw; ow < xw + sw; ow++) {
          var Kw;
          const ww = this.howl(ow, dw);
          "unloaded" === ww.state() && "loading" !== (null === (Kw = this.howls.get(wo(ow, !dw))) || void 0 === Kw ? void 0 : Kw.state()) && ww.load()
        }
      }
      howl(ww, dw) {
        const xw = wo(ww, dw);
        let sw = this.howls.get(xw);
        if (!sw) {
          const Kw = this.createHowl(nK[ww], dw);
          Kw.on("end", (ww => {
            Kw.loop(ww) || this.forget(ww)
          })), Kw.on("stop", (ww => {
            this.forget(ww)
          })), Kw.on("play", (ww => {
            const dw = this.live.get(ww);
            dw && (this.started.add(ww), dw.waitingFadeMs > 0 && this.runFade(dw, ww, dw.fadeFrom, dw.waitingFadeMs))
          })), Kw.on("loaderror", (ww => {
            if ("loaded" !== Kw.state()) {
              this.failed.add(Kw);
              for (const [ww, dw] of this.live) dw.howl === Kw && this.forget(ww)
            } else "number" === typeof ww && this.forget(ww)
          })), this.howls.set(xw, Kw), sw = Kw
        }
        return sw
      }
      setRel(ww, dw) {
        const xw = this.live.get(ww);
        xw && (so(xw), xo(xw), xw.rel = BK(dw), xw.gain = xw.rel * this.master, (0, yK.d)(xw.howl, xw.gain, ww))
      }
      fade(ww, dw, xw, sw) {
        const Kw = this.live.get(ww);
        if (!Kw) return;
        so(Kw);
        const {
          howl: ow
        } = Kw, vw = Kw.waitingFadeMs > 0 ? Kw.fadeFrom : this.gainNow(Kw);
        Kw.rel = BK(dw), Kw.gain = Kw.rel * this.master;
        const Ow = xw > 0 ? Math.min(xw, 65535) : 0,
          Ww = "loaded" !== ow.state() || ow._playLock,
          Sw = !this.started.has(ww) && (Ww || ow._queue.length > 0),
          Cw = 0 === Ow || vw === Kw.gain || Ww && !Sw && ow._queue.some((ww => "fade" === ww.event));
        xo(Kw), Cw ? (0, yK.d)(ow, Kw.gain, ww) : Sw ? (Kw.fadeFrom = vw, Kw.waitingFadeMs = Ow) : this.runFade(Kw, ww, vw, Ow), sw && (Cw ? this.stopSound(ww) : Kw.stopTimer = setTimeout((() => {
          Kw.stopTimer = void 0, this.stopSound(ww)
        }), Ow))
      }
      stopSound(ww) {
        const dw = this.live.get(ww);
        dw && (dw.waitingFadeMs > 0 && (dw.waitingFadeMs = 0, (0, yK.d)(dw.howl, 0, ww)), dw.howl.stop(ww))
      }
      runFade(ww, dw, xw, sw) {
        ww.waitingFadeMs = 0, ww.fadeFrom = xw, ww.fadeAt = this.now(), ww.fadeMs = sw, ww.howl.fade(xw, ww.gain, sw, dw)
      }
      gainNow(ww) {
        if (ww.fadeMs > 0) {
          const dw = (this.now() - ww.fadeAt) / ww.fadeMs;
          if (dw < 1) return ww.fadeFrom + (ww.gain - ww.fadeFrom) * Math.max(0, dw);
          ww.fadeMs = 0
        }
        return ww.gain
      }
      forget(ww) {
        this.started.delete(ww);
        const dw = this.live.get(ww);
        dw && (so(dw), this.live.delete(ww), 0 !== dw.handle && this.core.get(dw.handle) === ww && this.core.delete(dw.handle))
      }
    }

    function wo(ww, dw) {
      return 2 * ww + (dw ? 1 : 0)
    }

    function xo(ww) {
      ww.fadeMs = 0, ww.waitingFadeMs = 0
    }

    function so(ww) {
      void 0 !== ww.stopTimer && (clearTimeout(ww.stopTimer), ww.stopTimer = void 0)
    }
    var Ko = xw(44460);

    function oo(ww, dw) {
      return dw.set(ww), dw
    }
    class vo {
      constructor(ww, dw, xw, sw) {
        this.key = ww, this.model = dw, this.host = sw, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Iq = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.kD = !1, this.capacity = Math.max(1, Math.ceil(xw)), this.records = new Float32Array(this.capacity * ss.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * nw.yc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(sw.cmd())
      }
      setOrigin(ww, dw, xw) {
        this.origin[0] = ww, this.origin[1] = dw, this.origin[2] = xw
      }
      markDirty(ww) {
        !this.kD && ww >= 0 && ww < this.capacity && ww < nw.yc.Max && this.Qp(ww, ww + 1)
      }
      commit(ww) {
        if (this.kD) return;
        (ww = Math.min(Math.max(Math.floor(ww), 0), this.capacity, nw.yc.Max)) > this.count && this.Qp(this.count, ww), this.count = ww;
        const {
          origin: dw,
          sentOrigin: xw,
          dirtyList: sw
        } = this, Kw = this.Iq !== ww, ow = xw[0] !== dw[0] || xw[1] !== dw[1] || xw[2] !== dw[2];
        if (0 === sw.length && !Kw && !ow) return;
        const vw = this.host.cmd();
        if (!vw || !this.make(vw)) return;
        const Ow = sw.length,
          {
            records: Ww,
            tailView: Sw
          } = this;
        for (let Cw = 0; Cw < Ow; Cw++) {
          const ww = sw[Cw],
            dw = ww * ss.b,
            xw = Cw * nw.yc.Bytes,
            Kw = 0 !== Ww[dw + ss.c] ? nw.yc.Hidden : 0;
          Sw.setUint32(xw, (ww | Kw) >>> 0, !0), Sw.setFloat32(xw + 4, Ww[dw], !0), Sw.setFloat32(xw + 8, Ww[dw + 1], !0), Sw.setFloat32(xw + 12, Ww[dw + 2], !0)
        }
        if ((0, nw.Xe)(vw, 0, this.key, ww, dw, Ow, this.tailOf(Ow))) {
          for (let ww = 0; ww < Ow; ww++) this.isDirty[sw[ww]] = 0;
          sw.length = 0, this.Iq = ww, xw[0] = dw[0], xw[1] = dw[1], xw[2] = dw[2]
        }
      }
      grow(ww) {
        (ww = Math.ceil(ww)) <= this.capacity || this.kD || (this.records = oo(this.records, new Float32Array(ww * ss.b)), this.isDirty = oo(this.isDirty, new Uint8Array(ww)), this.tail = new Uint8Array(ww * nw.yc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ww)
      }
      dispose() {
        this.kD || (this.kD = !0, this.host.kD(this, this.made ? this.key : null))
      }
      make(ww) {
        if (!this.made && ww) {
          const {
            item: dw,
            scale: xw,
            yaw: sw
          } = this.model;
          this.made = (0, nw.af)(ww, 0, this.key, dw, xw, sw)
        }
        return this.made
      }
      tailOf(ww) {
        const dw = ww * nw.yc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === dw || (this.tailCut = this.tail.subarray(0, dw)), this.tailCut
      }
      Qp(ww, dw) {
        const {
          dirtyList: xw,
          isDirty: sw
        } = this;
        for (let Kw = ww; Kw < dw; Kw++) 0 === sw[Kw] && (sw[Kw] = 1, xw.push(Kw))
      }
    }
    var Oo = xw(45845);
    const Wo = new TextEncoder,
      So = new Uint8Array(0),
      Co = [0, 0, 0];
    class Ho {
      constructor(ww, dw) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ww,
          serverId: dw,
          owes: ww => {
            this.owing.add(ww)
          },
          settled: (ww, dw) => {
            this.owing.delete(ww), dw && this.live.delete(ww)
          }
        }
      }
      create(ww, dw) {
        return function(ww) {
          return Dw.k.includes(ww)
        }(ww) ? this.add({
          lifeform: bw.i.indexOf(ww)
        }, dw) : null
      }
      createCosmetic(ww, dw) {
        const xw = Oo.COSMETIC_MODEL_KEYS.get(ww);
        return void 0 === xw ? null : this.add({
          attachment: xw
        }, dw)
      }
      add(ww, dw) {
        const xw = new bo(++this.keys, ww, dw, this.host);
        return this.live.add(xw), xw
      }
      disposeAll() {
        for (const ww of [...this.live]) ww.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ww = this.host.cmd();
        for (const dw of this.owing)
          if (!dw.sync(ww)) return
      }
    }
    class bo {
      constructor(ww, dw, xw, sw) {
        this.key = ww, this.source = dw, this.scale = xw, this.host = sw, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = So, this.perch = null, this.opacity = 1, this.owed = 1, this.kD = !1, this.sync()
      }
      setPose(ww, dw) {
        this.kD || (this.feet[0] = ww[0], this.feet[1] = ww[1], this.feet[2] = ww[2], this.yaw = dw, this.owed |= 2, this.sync())
      }
      setVisible(ww) {
        this.kD || ww === this.visible || (this.visible = ww, this.owed |= 4, this.sync())
      }
      setClip(ww) {
        this.kD || ww === this.clip || (this.clip = ww, this.clipBytes = null === ww ? So : Wo.encode(ww), this.owed |= 16, this.sync())
      }
      setPerch(ww) {
        this.kD || (this.perch = ww, this.owed |= 32, this.sync())
      }
      setOpacity(ww) {
        !this.kD && ww !== this.opacity && Number.isFinite(ww) && (this.opacity = ww, this.owed |= 64, this.sync())
      }
      dispose() {
        this.kD || (this.kD = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ww) ? (this.host.settled(this, this.kD), !0) : (this.host.owes(this), !1)
      }
      write(ww) {
        if (!ww) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, nw.jf)(ww, 0, this.key, this.source.lifeform, this.scale) : (0, nw.De)(ww, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: dw,
          perch: xw
        } = this, sw = (2 & dw ? nw.bd.Pose : 0) | (4 & dw ? nw.bd.Visible : 0) | (16 & dw ? nw.bd.Clip : 0) | (32 & dw ? nw.bd.Perch : 0) | (64 & dw ? nw.bd.Opacity : 0);
        if (0 !== sw) {
          var Kw, ow;
          if (!(0, nw.hf)(ww, 0, this.key, sw, this.visible ? 1 : 0, xw ? 1 : 0, this.feet, this.yaw, xw ? this.host.serverId(xw.Rs) : 0, null !== (Kw = null === xw || void 0 === xw ? void 0 : xw.offset) && void 0 !== Kw ? Kw : Co, null !== (ow = null === xw || void 0 === xw ? void 0 : xw.yaw) && void 0 !== ow ? ow : 0, this.opacity, 16 & dw ? this.clipBytes : So)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, nw.ef)(ww, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var mo = xw(44838);

    function Do(ww, dw, xw, sw) {
      return (0, mo.c)(), (0, nw.Mf)(ww, dw, xw, sw)
    }
    var Yo = xw(44449),
      to = xw(44852);
    const co = [0, 0, 0],
      Mo = [0, 0, 0],
      no = [0, 0, 0],
      Vo = [0, 0, 0],
      Io = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      No = [0, 0, 0],
      Po = [0, 0],
      yo = [1, 1, 1],
      Eo = 1 / 3;
    const fo = Ks.g;

    function Jo(ww) {
      const dw = Ks.e[ww],
        xw = dw && Ks.g[dw.mainMultiblock];
      return xw && {
        main: xw,
        x: dw.compX,
        y: dw.compY,
        z: dw.compZ
      }
    }

    function po(ww) {
      if (null === ww || void 0 === ww) return nw.nd;
      const dw = +ww;
      return Number.isInteger(dw) && dw >= -2147483648 && dw <= 2147483647 && String(dw) === String(ww) ? dw : nw.nd
    }

    function To(ww, dw, xw) {
      return (0, nw.Vf)(ww, 0, dw, null !== xw && void 0 !== xw ? xw : Number.NaN)
    }
    class Uo {
      constructor(ww) {
        this.deps = ww, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Ho((() => this.deps.cmd()), po), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * ss.f), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new KK((ww => {
          const dw = this.deps.sendCmd();
          null !== dw && Do(dw, 0, Yo.e.GameCodeMessage, (0, px.g)((0, Yo.y)(ww)))
        }), (() => this.deps.connectionSuspended()), xK), this.poolHost = {
          cmd: () => this.deps.cmd(),
          kD: (ww, dw) => {
            this.livePools.delete(ww), null !== dw && (this.owedFrees.push(dw), this.flushOwed())
          }
        }, this.api = ww.api, this.live = ww.live, this.chunks = ww.chunks, this.items = ww.items, this.tables = ww.tables
      }
      isLocal(ww) {
        return null !== ww && void 0 !== ww && +ww === this.api.localId
      }
      assertLocal(ww, dw) {
        if (!this.isLocal(ww)) throw new Error(`Attempted to ${dw} for a player that is not the local player`)
      }
      yI(ww) {
        const dw = this.api.yI(ww);
        if (!dw) throw new Error(`Entity ${ww} has no replicated position`);
        return dw
      }
      checkValid(ww) {
        return !!this.deps.isSessionLive() && (null === ww || void 0 === ww || this.api.checkValid(ww))
      }
      isAlive(ww) {
        return !1 !== this.api.isAlive(ww)
      }
      getItemStat(ww, dw, xw) {
        return this.isLocal(ww) || null !== ww && "Player" === this.api.getEntityType(ww) ? this.tables.getItemStat(dw, xw) : this.tables.getDefaultItemStat(dw, xw)
      }
      getClientOption(ww, dw) {
        return this.assertLocal(ww, "get a client option"), this.tables.getClientOption(dw)
      }
      openShop(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xw = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ww, "open shop"), Ww.m.Mb("showShopFromServer", {
          toggle: dw,
          bw: xw
        }, !0)
      }
      sendMessage(ww, dw, xw) {
        this.assertLocal(ww, "send a message");
        const sw = "string" === typeof dw ? [{
          str: dw,
          style: xw
        }] : dw;
        Ww.m.Mb("chat", {
          content: sw
        }, !0)
      }
      getEntityType(ww) {
        return this.api.getEntityType(ww)
      }
      getEntityName(ww) {
        const dw = po(ww);
        return dw === nw.nd ? void 0 : (0, Ko.h)(this.api, dw)
      }
      hasEffect(ww, dw) {
        const xw = po(ww);
        return xw !== nw.nd && (0, Ko.f)(this.api, xw, dw)
      }
      getMetaInfo(ww) {
        return this.tables.getMetaInfo(ww)
      }
      getPlayerDbId(ww) {
        return this.assertLocal(ww, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ww, dw, xw) {
        if (!this.chunks.dataCleared(ww, dw, xw)) return (0, Ko.c)(this.api, ww, dw, xw)
      }
      Lb(ww, dw, xw, sw) {
        this.setBlockId(ww, dw, xw, this.tables.getItemId(sw))
      }
      setOtherEntitySetting(ww, dw, xw, sw) {
        if (!this.isLocal(ww)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(nw.Bd, xw)) throw new Error(`Unknown other-entity setting ${xw}`);
        const Kw = nw.Bd[xw],
          ow = po(dw);
        if (ow === nw.nd || !this.deps.beforeWrite()) return;
        const vw = (0, px.g)(sw);
        if (vw.length > 16384) throw new Error(`The other-entity setting ${xw}'s value is over 16384 bytes`);
        const Ow = this.api.memoryView(Uint8Array, this.api.scratch(), vw.length, "set_other_entity_setting's value");
        Ow && (Ow.set(vw), this.api.queries.setOtherEntitySetting(ow, Kw, vw.length))
      }
      getPositionView(ww) {
        return this.live.position(+ww)
      }
      readDrawnPosition(ww, dw) {
        return this.api.readDrawnPosition(po(ww), dw)
      }
      getDrawnHeading(ww) {
        const dw = this.drawnEntity(ww);
        if (!dw) return null;
        if (1 === nw.wb.headingIsDrawn(dw, 0)) return nw.wb.heading(dw, 0);
        const xw = this.api.apiView;
        return this.isLocal(ww) && 0 === (nw.u.playerFlags(xw, 0) & nw.Td.FreeCam) ? nw.u.heading(xw, 0) : null
      }
      getDrawnEyeHeight(ww) {
        const dw = this.drawnEntity(ww),
          xw = dw ? nw.wb.eyeHeight(dw, 0) : 0;
        return xw > 0 ? xw : null
      }
      getServerOpacity(ww) {
        const dw = this.drawnEntity(ww);
        return dw ? nw.wb.opacity(dw, 0) : 1
      }
      isArmourPartWorn(ww, dw) {
        const xw = this.drawnEntity(ww);
        return null !== xw && 0 !== (nw.wb.armourWorn(xw, 0) & 1 << bw.d.indexOf(dw))
      }
      drawnEntity(ww) {
        const dw = po(ww);
        return dw === nw.nd || this.api.queries.directorEntity(dw) < nw.wb.BYTES ? null : this.api.scratchData(nw.wb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ww) {
        const dw = po(ww);
        return dw !== nw.nd && 1 === this.api.queries.entityDrawn(dw)
      }
      getPlayerIds() {
        return to.g.ids()
      }
      getPlayerCosmetics(ww) {
        var dw;
        return null !== (dw = (0, to.h)(ww)) && void 0 !== dw ? dw : null
      }
      getLocalPlayerMovement() {
        const ww = nw.u.playerFlags(this.api.apiView, 0);
        return 0 === (ww & nw.Td.Replay) && this.api.readDrawnPosition(this.api.localId, no) ? {
          onGround: 0 !== (ww & nw.Td.OnGround),
          jumpHeld: 0 !== (ww & nw.Td.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !Xs(ww = this.deps.localPhysicsType()) && ww !== iw.p.SLEEPING;
        var ww
      }
      Lk(ww) {
        return this.isLocal(ww) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ww, dw;
        return "Gun" === (null === (ww = this.aliveHeld()) || void 0 === ww || null === (dw = ww.typeObj) || void 0 === dw ? void 0 : dw.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var ww, dw;
        const xw = (0, gs.b)(Bs.c.get("crosshairGameView"), Bs.c.get("crosshairShownOverride"));
        if (null !== xw) return xw;
        const sw = null === (ww = this.aliveHeld()) || void 0 === ww ? void 0 : ww.typeObj,
          Kw = "Gun" === (null === sw || void 0 === sw ? void 0 : sw.type),
          ow = Kw || !0 === (null === sw || void 0 === sw ? void 0 : sw.showsAimingUi),
          vw = 0 === (nw.u.playerFlags(this.api.apiView, 0) & nw.Td.ZoomFirstPerson),
          Ow = null !== (dw = this.tables.getClientOption("gunshotOrigin")) && void 0 !== dw ? dw : null;
        return (0, gs.f)({
          gun: Kw,
          aimable: ow
        }, vw, (0, wK.c)(), Ow)
      }
      setCrosshairShown(ww) {
        Bs.c.set({
          crosshairShownOverride: ww
        })
      }
      getInventoryFreeSlotCount(ww) {
        return this.isLocal(ww) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ww) {
        return this.isLocal(ww) ? this.items.selectedSlot : null
      }
      getItemSlot(ww, dw) {
        return this.isLocal(ww) ? this.items.slot(dw) : null
      }
      swapInventorySlots(ww, dw) {
        return this.items.swap(ww, dw)
      }
      isPlayerCrouching(ww) {
        if (this.isLocal(ww)) return 0 !== (nw.u.playerFlags(this.api.apiView, 0) & nw.Td.Crouching);
        const dw = po(ww);
        return dw !== nw.nd && 1 === this.api.queries.entityCrouching(dw)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (nw.u.playerFlags(this.api.apiView, 0) & nw.Td.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.bR()
      }
      getActionRay() {
        const ww = this.api.apiView;
        for (let dw = 0; dw < 3; dw++) Io.origin[dw] = nw.u.Vdw(ww, 0, dw), Io.direction[dw] = nw.u.actionDir(ww, 0, dw);
        return Io
      }
      canModifyBlockAt(ww, dw, xw) {
        return 1 === this.api.queries.canModify(ww, dw, xw)
      }
      isSolidToPlayerBlockId(ww) {
        return this.tables.isSolidBlockId(ww) && !this.chunks.isWalkThrough(ww)
      }
      blockNameToBlockId(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ww, dw)
      }
      blockIdToBlockName(ww) {
        return this.tables.nameOfId(ww)
      }
      Idw(ww, dw, xw, sw, Kw) {
        return 1 === this.api.queries.terrainBlocked(sw, ww, dw, xw, po(null !== Kw && void 0 !== Kw ? Kw : null))
      }
      getChunkVersion(ww, dw, xw) {
        return this.chunks.version(ww, dw, xw)
      }
      scanBlocks(ww, dw, xw, sw, Kw, ow, vw, Ow) {
        return this.chunks.scan(ww, dw, xw, sw, Kw, ow, vw, Ow)
      }
      readColumnTops(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        this.chunks.columnTops(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ww, dw, xw) {
        return this.chunks.isLoaded(ww, dw, xw)
      }
      getBlockId(ww, dw, xw) {
        return this.chunks.eW(ww, dw, xw)
      }
      playSound(ww, dw, xw, sw, Kw) {
        let ow = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ww)) return null;
        const vw = this.playSoundFrom(dw, xw, Kw, ow);
        return 1 === sw ? vw : vw.rate(sw)
      }
      preloadSounds(ww) {
        var dw, xw;
        null === (dw = (xw = this.deps).preloadSounds) || void 0 === dw || dw.call(xw, ww)
      }
      prepareSoundMuffle(ww) {
        ! function(ww) {
          (0, SK.whenAudioOutput)((() => {
            (0, CK.e)((() => {
              const {
                ctx: dw,
                masterGain: xw
              } = SK.howlerOutput;
              dw && xw && YK(dw, xw, ww)
            }))
          }))
        }(ww)
      }
      setLavaMuffle(ww) {
        (0, tK.f)(ww)
      }
      playSoundFrom(ww, dw, xw, sw) {
        var Kw, ow;
        const vw = this.deps.playSound;
        if (!vw) return lK.b;
        const Ow = null === xw || void 0 === xw ? void 0 : xw.vs,
          Ww = null !== (Kw = null === xw || void 0 === xw ? void 0 : xw.maxHearDist) && void 0 !== Kw ? Kw : 15,
          Sw = null !== (ow = null === xw || void 0 === xw ? void 0 : xw.refDistance) && void 0 !== ow ? ow : 3;
        let Cw = null;
        if (Array.isArray(Ow)) co[0] = Ow[0], co[1] = Ow[1], co[2] = Ow[2], Cw = co;
        else if (void 0 !== Ow && null !== Ow) {
          const ww = po(Ow);
          if (!this.api.isLocal(ww)) {
            if (!this.api.readPosition(ww, co)) return lK.b;
            Cw = co
          }
        }
        return vw(ww, dw, Cw, Cw && this.ear(), Ww, Sw, sw)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Mo)) Mo[1] += FK;
        else {
          const ww = this.api.apiView;
          if (0 === nw.u.viewProj(ww, 0, 3) && 0 === nw.u.viewProj(ww, 0, 7) && 0 === nw.u.viewProj(ww, 0, 11)) return null;
          for (let dw = 0; dw < 3; dw++) Mo[dw] = nw.u.eye(ww, 0, dw)
        }
        return Number.isFinite(Mo[0] + Mo[1] + Mo[2]) ? Mo : null
      }
      setBlockId(ww, dw, xw, sw) {
        if (!Number.isInteger(sw) || sw < 0 || sw > 65535) throw new Error(`Invalid block id ${sw}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ww, dw, xw)) return;
        const Kw = Math.floor(ww),
          ow = Math.floor(dw),
          vw = Math.floor(xw),
          Ow = this.predictedCells(Kw, ow, vw, sw);
        if (1 === this.api.queries.Lb(Kw, ow, vw, sw)) {
          for (let ww = 0; ww < Ow.length; ww += 5) this.chunks.setOverlay(Ow[ww], Ow[ww + 1], Ow[ww + 2], Ow[ww + 3], 1 === Ow[ww + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(ww) {
        return (0, Ls.d)(Bs.c.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, ww)
      }
      createParticles(ww, dw) {
        return this.deps.particles.create(ww, dw)
      }
      playParticleEffect(ww) {
        this.deps.particles.playEffect(ww)
      }
      burstParticlePreset(ww, dw, xw) {
        this.deps.particles.burstPreset(ww, dw, xw)
      }
      createGameMesh(ww, dw, xw) {
        const sw = ++this.meshKeys,
          Kw = this.deps.cmd();
        if (!Kw) return sw;
        const {
          look: ow,
          colour: vw
        } = function(ww) {
          switch (ww.kind) {
            case void 0:
            case "flatEmissive":
              return ww.onTop ? {
                look: nw.dc.FlatOnTop,
                colour: [...ww.rgb, ww.alpha]
              } : ww.opaque ? {
                look: nw.dc.FlatOpaque,
                colour: [...ww.rgb, 1]
              } : {
                look: nw.dc.Flat,
                colour: [...ww.rgb, ww.alpha]
              };
            case "chevronPath":
              return {
                look: nw.dc.Chevrons, colour: [...WK(ww.colour), ww.alpha]
              };
            case "furnaceFire":
              return {
                look: nw.dc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(dw), Ow = Math.floor(ww.positions.length / 3), Ww = function(ww, dw) {
          const xw = Math.floor(ww.positions.length / 3),
            sw = ww.indices.length,
            Kw = xw * (dw ? 5 : 3),
            ow = new Uint8Array(4 * (Kw + sw)),
            vw = new DataView(ow.buffer);
          for (let Sw = 0; Sw < 3 * xw; Sw++) vw.setFloat32(4 * Sw, ww.positions[Sw], !0);
          if (dw) {
            var Ow;
            const dw = null !== (Ow = ww.uvs) && void 0 !== Ow ? Ow : [];
            for (let ww = 0; ww < 2 * xw; ww++) {
              var Ww;
              vw.setFloat32(4 * (3 * xw + ww), null !== (Ww = dw[ww]) && void 0 !== Ww ? Ww : 0, !0)
            }
          }
          for (let Sw = 0; Sw < sw; Sw++) vw.setUint32(4 * (Kw + Sw), ww.indices[Sw], !0);
          return ow
        }(ww, (0, ss.j)(dw));
        return (0, nw.Oe)(Kw, 0, sw, ow, vw, xw, Ow, ww.indices.length, Ww) && this.liveMeshes.add(sw), sw
      }
      setGameMesh(ww, dw) {
        var xw;
        const sw = this.deps.cmd();
        if (!sw) return;
        let Kw = 0;
        dw.anchor && (Kw |= nw.fc.Anchor, No[0] = dw.anchor[0], No[1] = dw.anchor[1], No[2] = dw.anchor[2]), void 0 !== dw.visible && (Kw |= nw.fc.Visible), dw.uvOffset && (Kw |= nw.fc.UvOffset, Po[0] = dw.uvOffset[0], Po[1] = dw.uvOffset[1]);
        const ow = null !== (xw = dw.visibility) && void 0 !== xw ? xw : 1;
        void 0 !== dw.visibility && (Kw |= nw.fc.Visibility), dw.scale && (Kw |= nw.fc.Scale, yo[0] = dw.scale[0], yo[1] = dw.scale[1], yo[2] = dw.scale[2]), 0 !== Kw && (0, nw.Te)(sw, 0, ww, Kw, dw.visible ? 1 : 0, No, Po, ow, yo)
      }
      disposeGameMesh(ww) {
        const dw = this.deps.cmd();
        dw && !(0, nw.Pe)(dw, 0, ww) || this.liveMeshes.delete(ww)
      }
      hasPackModel(ww) {
        var dw, xw, sw;
        return null !== (dw = null === (xw = (sw = this.deps).hasPackModel) || void 0 === xw ? void 0 : xw.call(sw, ww)) && void 0 !== dw && dw
      }
      disposeGameOutput() {
        const ww = ww => {
          try {
            ww()
          } catch (dw) {
            console.error("Error freeing client game output", dw)
          }
        };
        for (const dw of [...this.liveMeshes]) ww((() => {
          this.disposeGameMesh(dw)
        }));
        for (const dw of [...this.livePools]) ww((() => {
          dw.dispose()
        }));
        ww((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), ww((() => {
          this.setGroundArrowStyle(null)
        })), ww((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), ww((() => {
          this.setCrosshairShown(null)
        })), ww((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), ww((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(ww, dw) {
        const xw = this.tables.idOf(ww.item);
        if (void 0 === xw) return null;
        const sw = new vo(++this.poolKeys, {
          item: xw,
          scale: ww.scale,
          yaw: ww.yaw
        }, dw, this.poolHost);
        return this.livePools.add(sw), sw
      }
      createMobModel(ww, dw) {
        return this.mobModels.create(ww, dw)
      }
      createCosmeticModel(ww, dw) {
        return this.mobModels.createCosmetic(ww, dw)
      }
      setRouteChevrons(ww) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ww || 0 === ww.cells.length) return;
        const dw = `${ww.colour} ${ww.alpha}`;
        dw !== this.routeLook && (this.routeLook = dw, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ww) {
          const [dw, xw, sw] = ww[0].pos, Kw = [], ow = [], vw = [];
          return ww.forEach(((ww, Ow) => {
            let {
              pos: Ww,
              way: [Sw, Cw]
            } = ww;
            const Hw = Ww[0] - dw + .5,
              bw = Ww[1] - xw + .04,
              mw = Ww[2] - sw + .5,
              [Dw, Yw] = [.35 * -Cw, .35 * Sw],
              [tw, Mw] = [Ow * Eo, (Ow + 1) * Eo],
              nw = Kw.length / 3;
            Kw.push(Hw - .5 * Sw + Dw, bw, mw - .5 * Cw + Yw), Kw.push(Hw - .5 * Sw - Dw, bw, mw - .5 * Cw - Yw), Kw.push(Hw + .5 * Sw + Dw, bw, mw + .5 * Cw + Yw), Kw.push(Hw + .5 * Sw - Dw, bw, mw + .5 * Cw - Yw), ow.push(0, tw, 1, tw, 0, Mw, 1, Mw), vw.push(nw, nw + 1, nw + 2, nw + 1, nw + 3, nw + 2)
          })), {
            positions: Kw,
            uvs: ow,
            indices: vw
          }
        }(ww.cells), {
          kind: "chevronPath",
          colour: ww.colour,
          alpha: ww.alpha
        }, ww.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ww) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ww, 250) / 1e3 * 1.2 * Eo) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(ww) {
        this.pendingStyle = ww, this.flushOwed()
      }
      setLavaLights(ww, dw) {
        const xw = 4 * Math.max(0, Math.min(dw, ss.f));
        for (let sw = 0; sw < this.pendingLava.length; sw++) this.pendingLava[sw] = sw < xw ? ww[sw] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const ww = this.owedFrees;
        if (0 === ww.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const dw = this.deps.cmd();
        if (!dw) return ww.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let xw = 0;
        for (; xw < ww.length && (0, nw.$e)(dw, 0, ww[xw]);) xw++;
        ww.splice(0, xw);
        const sw = this.pendingStyle;
        if (void 0 !== sw) {
          (sw ? (0, nw.Wf)(dw, 0, sw.width, sw.alpha, 1, sw.endAtSolidFace ? 1 : 0) : (0, nw.Wf)(dw, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Kw = this.pendingFar;
        void 0 !== Kw && (0, nw.Sf)(dw, 0, null !== Kw && void 0 !== Kw ? Kw : 0, null === Kw ? 1 : 0) && (this.pendingFar = void 0);
        const ow = this.pendingTurn;
        void 0 !== ow && (0, nw.we)(dw, 0, ow.direction, ow.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, nw._f)(dw, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(ww, dw) {
        const xw = this.deps.cmd(),
          sw = po(ww);
        xw && sw !== nw.nd && (0, nw.dg)(xw, 0, sw, dw)
      }
      setFacingTolerance(ww, dw) {
        const xw = this.deps.cmd(),
          sw = po(ww);
        xw && sw !== nw.nd && To(xw, sw, dw)
      }
      forEachEntity(ww) {
        const {
          api: dw
        } = this;
        for (let xw = 0; xw < dw.idStr.length; xw++) {
          const sw = dw.idStr[xw];
          null === sw || fw(dw.kinds[xw]) || ww(sw)
        }
      }
      getEntityInfo(ww) {
        return this.deps.entityInfo.get(ww)
      }
      isEntityInteractable(ww) {
        const dw = po(ww);
        return dw !== nw.nd && 1 === this.api.queries.entityInteractable(dw)
      }
      isLocalPlayer(ww) {
        return this.isLocal(ww)
      }
      getLineOwner(ww) {
        var dw;
        const xw = null === (dw = this.deps.entityInfo.get(ww)) || void 0 === dw ? void 0 : dw.meshOpts;
        if (!xw) return null;
        try {
          const {
            lineToEId: ww
          } = JSON.parse(xw);
          return null !== ww && void 0 !== ww ? ww : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ww = this.api.apiView;
        return Vo[0] = nw.u.eye(ww, 0, 0), Vo[1] = nw.u.eye(ww, 0, 1), Vo[2] = nw.u.eye(ww, 0, 2), Vo
      }
      getCameraFar() {
        return nw.u.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ww) {
        null !== ww && (this.farSet = !0), this.pendingFar = ww, this.flushOwed()
      }
      turnCamera(ww, dw) {
        this.writeTurn({
          direction: [ww[0], ww[1], ww[2]],
          ms: dw
        })
      }
      writeTurn(ww) {
        const dw = this.deps.cmd();
        this.pendingTurn = dw && !(0, nw.we)(dw, 0, ww.direction, ww.ms) ? ww : void 0
      }
      clearPickupDelay(ww) {
        const dw = this.deps.cmd(),
          xw = po(ww);
        dw && xw !== nw.nd && (0, nw.ze)(dw, 0, xw)
      }
      sendChat(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const xw = this.deps.sendCmd();
        return null !== xw && Do(xw, 0, Yo.e.Chat, (0, px.g)((0, Yo.l)({
          yO: ww,
          EO: dw
        })))
      }
      sendMessageToServer(ww, dw) {
        this.gameMessages.push(ww, dw)
      }
      predictedCells(ww, dw, xw, sw) {
        const Kw = this.chunks,
          ow = [],
          vw = (ww, dw, xw, sw, Kw) => {
            ow.push(ww, dw, xw, sw, this.tables.blockRootId(Kw) === this.tables.blockRootId(sw) ? 0 : 1)
          },
          Ow = Kw.eW(ww, dw, xw),
          Ww = Jo(Ow);
        if (Ww) {
          const [sw, ow, Sw] = [ww - Ww.x, dw - Ww.y, xw - Ww.z], Cw = fo[Kw.eW(sw, ow, Sw)], Hw = null === Cw || void 0 === Cw ? void 0 : Cw.positions.some((ww => ww.id === Ow && ww.x === Ww.x && ww.y === Ww.y && ww.z === Ww.z));
          for (const ww of (Hw && Cw ? Cw : Ww.main).positions) Kw.eW(sw + ww.x, ow + ww.y, Sw + ww.z) === ww.id && vw(sw + ww.x, ow + ww.y, Sw + ww.z, 0, ww.id)
        }
        const Sw = Jo(sw);
        if (Sw)
          for (const Hw of Sw.main.positions) {
            const [sw, ow, Ow] = [ww + Hw.x - Sw.x, dw + Hw.y - Sw.y, xw + Hw.z - Sw.z];
            vw(sw, ow, Ow, Hw.id, Kw.eW(sw, ow, Ow))
          } else vw(ww, dw, xw, sw, Ow);
        const Cw = this.tables;
        if ((0 !== Cw.attachedTopOf(Ow) || 0 !== Cw.attachedTopOf(sw)) && Kw.isLoaded(ww, dw + 1, xw)) {
          let Ww = Kw.eW(ww, dw + 1, xw);
          for (let sw = 0; sw < ow.length; sw += 5) ow[sw] === ww && ow[sw + 1] === dw + 1 && ow[sw + 2] === xw && (Ww = ow[sw + 3]);
          const Sw = this.attachedTopWrite(Ow, sw, Ww);
          void 0 !== Sw && vw(ww, dw + 1, xw, Sw, Ww)
        }
        return ow
      }
      attachedTopWrite(ww, dw, xw) {
        const sw = this.tables,
          Kw = sw.attachedTopOf(ww),
          ow = sw.attachedTopOf(dw),
          vw = 0 !== Kw && 0 !== xw && sw.blockRootId(xw) === sw.blockRootId(Kw);
        return 0 !== Kw && 0 !== ow && sw.blockRootId(ww) === sw.blockRootId(dw) ? vw && xw !== ow ? ow : void 0 : 0 === ow || !vw && 0 !== xw ? vw ? 0 : void 0 : ow
      }
    }
    const io = nw.tc + nw.uc * nw.Cc.BYTES,
      ao = 2147483647,
      Ao = new TextDecoder,
      jo = new TextEncoder,
      ho = Object.freeze({
        vS: 0,
        ZW: null,
        amountAddedToSlot: 0
      }),
      qo = new Proxy({}, {
        get: () => () => nw.zd
      });

    function uo(ww) {
      return Number.isInteger(ww) && ww >= 0 && ww <= 65535
    }

    function ro(ww) {
      return Number.isInteger(ww) && ww >= 0 && ww <= 4294967295
    }
    class ko {
      constructor(ww) {
        this.deps = ww, this.bv = [0, 0, 0], this.inaccuracy = 0, this.blockScreen = null, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(nw.uc), this.ids = new Uint16Array(nw.uc), this.amounts = new Uint16Array(nw.uc), this.attrRead = new Float64Array(nw.uc).fill(-1), this.stale = new Uint16Array(nw.uc), this.staleVersion = new Uint32Array(nw.uc), this.instances = new Uint32Array(nw.uc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(ww) {
        var dw;
        return Number.isInteger(ww) && ww >= 0 && ww < this.len && 0 !== this.ids[ww] && null !== (dw = this.facades[ww]) && void 0 !== dw ? dw : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ww = [];
        for (let dw = 0; dw < Math.min(nw.Hd, this.len); dw++) ww.push(this.slot(dw));
        return ww
      }
      freeSlots() {
        let ww = 0;
        for (let dw = 0; dw < Math.min(nw.Hd - nw.f, this.len); dw++) 0 === this.ids[dw] && ww++;
        return ww
      }
      amountOf(ww) {
        let dw = 0;
        for (let sw = 0; sw < Math.min(nw.Hd, this.len); sw++) {
          const Kw = this.slot(sw);
          var xw;
          if ((null === Kw || void 0 === Kw ? void 0 : Kw.name) === ww) dw += null !== (xw = Kw.amount) && void 0 !== xw ? xw : 1
        }
        return dw
      }
      instance(ww) {
        var dw;
        return null !== (dw = this.instances[ww]) && void 0 !== dw ? dw : 0
      }
      watch(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      touch() {
        this.version++
      }
      flush(ww) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const xw of [...this.listeners]) try {
            xw()
          } catch (dw) {
            ww(dw)
          }
        }
      }
      chestOpened(ww, dw, xw) {
        this.bv[0] = ww, this.bv[1] = dw, this.bv[2] = xw, this.version++
      }
      refresh() {
        const ww = this.deps.api.apiView,
          dw = nw.u.inventoryViewPtr(ww, 0),
          xw = nw.u.inventoryVersion(ww, 0),
          sw = nw.u.selectedSlot(ww, 0);
        sw !== this.selected && (this.selected = sw, this.version++);
        const Kw = nw.u.slotIcon(ww, 0);
        if (Kw !== this.slotIconId && (this.slotIconId = Kw, this.iconChanged = !0), dw === this.viewPtr && xw === this.viewVersion) return;
        this.viewPtr = dw, this.viewVersion = xw;
        const ow = this.deps.api.memoryData(dw, io, 4, "the inventory view"),
          vw = ow ? Math.min(ow.getUint32(0, !0), nw.uc) : 0;
        vw !== this.len && (this.len = vw, this.version++);
        let Ow = 0;
        for (let Ww = 0; Ww < nw.uc; Ww++) {
          const ww = nw.tc + Ww * nw.Cc.BYTES,
            dw = null !== ow && Ww < vw ? nw.Cc.item(ow, ww) : 0;
          if (0 === dw || null === ow) {
            0 !== this.ids[Ww] && (this.ids[Ww] = 0, this.attrRead[Ww] = -1, this.instances[Ww]++, this.version++);
            continue
          }
          const xw = nw.Cc.amount(ow, ww),
            sw = nw.Cc.attrVersion(ow, ww);
          dw === this.ids[Ww] && xw === this.amounts[Ww] || this.fill(Ww, dw, xw), sw !== this.attrRead[Ww] && (this.stale[Ow] = Ww, this.staleVersion[Ow] = sw, Ow++)
        }
        Ow > 0 && this.fetchAttributes(Ow)
      }
      fill(ww, dw, xw) {
        const {
          tables: sw
        } = this.deps, Kw = dw !== this.ids[ww];
        let ow = this.facades[ww];
        ow || (ow = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ww] = ow), Kw && (ow.name = sw.nameOfId(dw), ow.typeObj = sw.itemType(dw), ow.attributes = {
          customAttributes: {}
        }, this.attrRead[ww] = -1, this.instances[ww]++), ow.amount = 0 === xw ? null : xw, this.ids[ww] = dw, this.amounts[ww] = xw, this.version++
      }
      fetchAttributes(ww) {
        const {
          api: dw,
          onError: xw
        } = this.deps, sw = dw.memoryView(Uint16Array, dw.scratch(), ww, "item_attributes_batch's slots");
        if (!sw) return void this.markRead(ww);
        sw.set(this.stale.subarray(0, ww));
        const Kw = dw.queries.itemAttributesBatch(ww),
          ow = 4294967295 === Kw ? null : dw.memoryData(dw.scratch(), Kw, 4, "item_attributes_batch's answer");
        if (!ow) return void this.markRead(ww);
        const vw = new Uint8Array(ow.buffer, ow.byteOffset, Kw);
        for (let Ww = 0; Ww + 8 <= Kw;) {
          const ww = ow.getUint16(Ww, !0),
            dw = ow.getUint32(Ww + 4, !0),
            sw = vw.subarray(Ww + 8, Ww + 8 + dw);
          Ww += 8 + (0, tw._e)(dw);
          const Kw = this.facades[ww];
          if (Kw && 0 !== this.ids[ww] && 0 !== dw) {
            try {
              Kw.attributes = JSON.parse(Ao.decode(sw))
            } catch (Ow) {
              xw(Ow)
            }
            this.version++
          }
        }
        this.markRead(ww)
      }
      markRead(ww) {
        for (let dw = 0; dw < ww; dw++) this.attrRead[this.stale[dw]] = this.staleVersion[dw]
      }
      swap(ww, dw) {
        return uo(ww) && uo(dw) && this.settle(this.queries().invSwap(ww, dw))
      }
      move(ww, dw, xw) {
        return uo(ww) && uo(dw) && ro(xw) && this.settle(this.queries().invMove(ww, dw, xw))
      }
      quickMove(ww, dw, xw, sw) {
        var Kw, ow;
        if (!uo(ww) || !uo(dw) || !uo(xw) || null !== sw && !ro(sw)) return null;
        const vw = this.queries().invQuickMove(ww, dw, xw, null === sw ? -1 : Math.min(sw, ao)),
          Ow = vw === nw.zd ? nw.Pb : null !== (Kw = null === (ow = this.extras()) || void 0 === ow ? void 0 : ow[1]) && void 0 !== Kw ? Kw : nw.Pb;
        return this.settle(vw), Ow === nw.Pb ? null : Ow
      }
      remove(ww, dw, xw) {
        return uo(ww) && ro(dw) && this.settle(this.queries().invRemove(ww, dw, xw ? 1 : 0))
      }
      selectSlot(ww) {
        return uo(ww) && this.settle(this.queries().selectSlot(ww))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ww, dw, xw) {
        if (!uo(ww) || !Number.isInteger(dw)) return !1;
        const [sw, Kw, ow] = xw;
        return this.settle(this.queries().invEnchant(ww, dw, Math.floor(sw), Math.floor(Kw), Math.floor(ow)))
      }
      craft(ww, dw, xw) {
        let sw;
        try {
          sw = this.deps.tables.getItemId(ww)
        } catch {
          return ho
        }
        if (!uo(dw) || null !== xw && (Number.isNaN(xw) || xw < 0)) return ho;
        const Kw = null === xw || xw > ao ? -1 : Math.floor(xw),
          ow = this.queries().craft(sw, dw, Kw);
        let vw = ho;
        const Ow = ow === nw.zd ? null : this.extras();
        if (Ow) {
          const [ww, dw, xw] = Ow;
          vw = {
            vS: ww,
            ZW: dw === nw.Pb ? null : dw,
            amountAddedToSlot: xw
          }
        }
        return this.settle(ow), vw
      }
      salvage(ww, dw, xw) {
        let sw;
        try {
          sw = this.deps.tables.getItemId(dw)
        } catch {
          return !1
        }
        return uo(ww) && Number.isInteger(xw) && this.settle(this.queries().salvage(ww, sw, Math.max(Math.min(xw, ao), -ao)))
      }
      craftingView(ww, dw, xw) {
        var sw;
        if (this.stopped) return null;
        const {
          api: Kw,
          onError: ow
        } = this.deps, vw = ww ? jo.encode(ww) : null;
        if (null !== vw) {
          if (vw.length > 1024) return ow(new Error(`The crafting station ${ww}'s name is over 1024 bytes`)), null;
          const dw = Kw.memoryView(Uint8Array, Kw.scratch(), vw.length, "crafting_view's station");
          if (!dw) return null;
          dw.set(vw)
        }
        const Ow = uo(dw) && uo(xw),
          Ww = Kw.queries.craftingView(null !== (sw = null === vw || void 0 === vw ? void 0 : vw.length) && void 0 !== sw ? sw : 0, Ow ? dw : 0, Ow ? xw : 0);
        return Ww < nw.pb.BYTES ? (Kw.reportCorruption(`crafting_view's answer of ${Ww} bytes`), null) : Kw.memoryData(Kw.scratch(), Ww, 1, "crafting_view's answer")
      }
      queries() {
        var ww, dw;
        return !1 === (null === (ww = (dw = this.deps).beforeOp) || void 0 === ww ? void 0 : ww.call(dw)) ? (this.stopped = !0, qo) : this.deps.api.queries
      }
      extras() {
        const {
          api: ww
        } = this.deps;
        return ww.memoryView(Uint32Array, ww.scratch(), 3, "a sync query's extra words")
      }
      settle(ww) {
        if (ww === nw.xd)(0, mo.c)();
        else if (ww !== nw.zd) {
          const dw = this.deps.cmd();
          dw && function(ww, dw, xw) {
            return (0, mo.c)(), (0, nw.ng)(ww, dw, xw)
          }(dw, 0, ww) || this.deps.onError(new Error(`Sync op ${ww}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ww !== nw.zd
      }
    }
    const Qo = 1 / .6,
      Ro = [0, 1, 0],
      zo = [0, 0, 0],
      eo = new Uint8Array(0),
      Go = 1.2 * lx.f.jD,
      Fo = new TextEncoder,
      Zo = [0, 0, 0],
      Xo = [0, 0, 0],
      Bo = new Map;

    function Lo(ww) {
      let dw = Bo.get(ww);
      return dw || (Bo.size >= 64 && Bo.clear(), dw = Fo.encode(`{"emitRate":${ww}}`), Bo.set(ww, dw)), dw
    }

    function go(ww) {
      return Number.isFinite(ww) && ww > 0 ? ww : 0
    }

    function wv(ww, dw) {
      for (let xw = 0; xw < 3; xw++) {
        const sw = Math.abs(dw[xw]);
        Zo[xw] = ww[xw] - sw, Xo[xw] = 2 * sw
      }
      return Number.isFinite(Zo[0] + Zo[1] + Zo[2] + Xo[0] + Xo[1] + Xo[2])
    }

    function dv(ww, dw) {
      return "pos1" === ww || "pos2" === ww ? void 0 : dw
    }

    function xv(ww, dw, xw) {
      return ww.length > nw.Sd.MaxOpts ? (xw(new Error(`${dw}'s particle opts are over ${nw.Sd.MaxOpts} bytes of JSON`)), null) : ww
    }
    const sv = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class Kv {
      constructor(ww) {
        this.deps = ww, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ww, dw) {
        var xw;
        const sw = this.sink(),
          Kw = null !== (xw = dw.half) && void 0 !== xw ? xw : zo;
        if (!sw || this.live >= nw.Sd.MaxLiveKeys || this.nextKey > nw.Sd.MaxKey || !wv(dw.pos, Kw)) return sv;
        const ow = this.nextKey,
          vw = xv(function(ww) {
            var dw, xw, sw;
            const Kw = JSON.stringify({
              texture: "string" === typeof ww.texture ? ww.texture : "smokePuff",
              capacity: ww.capacity,
              minLifeTime: ww.minLifeTime,
              maxLifeTime: ww.maxLifeTime,
              minSize: ww.minSize,
              maxSize: ww.maxSize,
              minEmitPower: ww.minEmitPower,
              maxEmitPower: ww.maxEmitPower,
              emitRate: go(ww.emitRate),
              gravity: null !== (dw = ww.gravity) && void 0 !== dw ? dw : zo,
              dir1: null !== (xw = ww.dir1) && void 0 !== xw ? xw : Ro,
              dir2: null !== (sw = ww.dir2) && void 0 !== sw ? sw : Ro,
              colorGradients: ww.colorGradients,
              blendMode: ww.blendMode,
              shrinkFrom: ww.shrinkFrom
            });
            return Fo.encode(Kw)
          }(ww), "createParticles", this.deps.onError),
          Ow = ww.isLocal ? nw.Sd.Local : 0;
        return vw && (0, nw.of)(sw, 0, ow, 0, nw.Sd.PresetNone, Ow, Zo, Xo, vw) ? (this.nextKey++, this.live++, this.started = !0, new ov(this, this.session, ow, ww, Kw)) : sv
      }
      playEffect(ww) {
        const dw = this.sink(),
          {
            pos1: xw,
            pos2: sw
          } = ww;
        if (!dw || !xw || !sw) return;
        for (let ow = 0; ow < 3; ow++) Zo[ow] = Math.min(xw[ow], sw[ow]), Xo[ow] = Math.abs(sw[ow] - xw[ow]);
        if (!Number.isFinite(Zo[0] + Zo[1] + Zo[2] + Xo[0] + Xo[1] + Xo[2])) return;
        const Kw = xv(Fo.encode(JSON.stringify(ww, dv)), "playParticleEffect", this.deps.onError);
        Kw && (0, nw.lf)(dw, 0, 0, nw.Sd.PresetNone, nw.Sd.HasBox, 0, Zo, Xo, Kw)
      }
      burstPreset(ww, dw, xw) {
        const sw = this.sink(),
          Kw = Math.min(Math.floor(xw), nw.Sd.MaxBurst);
        if (!sw || !Object.hasOwn(nw.jc, ww) || !(Kw > 0)) return;
        const ow = Go;
        for (let vw = 0; vw < 3; vw++) Zo[vw] = dw[vw] - ow / 2, Xo[vw] = ow;
        Number.isFinite(Zo[0] + Zo[1] + Zo[2]) && (0, nw.lf)(sw, 0, 0, nw.jc[ww], nw.Sd.HasBox, Kw, Zo, Xo, eo)
      }
      sessionEnded() {
        this.session++;
        const ww = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ww || (0, nw.pf)(ww, 0)
      }
      isSession(ww) {
        return ww === this.session
      }
      sinkFor(ww) {
        return this.isSession(ww) ? this.deps.cmd() : null
      }
      stop(ww, dw) {
        const xw = this.sinkFor(ww);
        xw && (0, nw.qf)(xw, 0, dw) && this.live--
      }
    }
    class ov {
      constructor(ww, dw, xw, sw, Kw) {
        this.owner = ww, this.session = dw, this.key = xw, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Kw[0]), Math.abs(Kw[1]), Math.abs(Kw[2])], this.rate = go(sw.emitRate), this.emitted = this.rate > 0;
        const ow = sw.maxLifeTime * Qo * 1e3 + 250;
        this.stopDelayMs = ow >= 0 ? Math.min(ow, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ww, dw) {
        const xw = this.sink();
        if (xw) {
          if (dw)
            for (let ww = 0; ww < 3; ww++) this.half[ww] = Math.abs(dw[ww]);
          wv(ww, this.half) && (0, nw.rf)(xw, 0, this.key, nw.Sd.HasBox, Zo, Xo, eo)
        }
      }
      setEmitRate(ww) {
        const dw = this.sink(),
          xw = go(ww);
        dw && xw !== this.rate && (0, nw.rf)(dw, 0, this.key, 0, zo, zo, Lo(xw)) && (this.rate = xw, this.emitted ||= xw > 0)
      }
      emit(ww) {
        const dw = this.sink(),
          xw = Math.min(Math.floor(ww), nw.Sd.MaxBurst);
        dw && xw > 0 && (0, nw.lf)(dw, 0, this.key, nw.Sd.PresetNone, 0, xw, zo, zo, eo) && (this.emitted = !0)
      }
      emitPoints(ww, dw, xw) {
        const sw = this.sink(),
          Kw = Math.min(Math.floor(xw), nw.Sd.MaxPoints, Math.floor(dw.length / 4));
        if (!sw || !(Kw > 0) || !Number.isFinite(ww[0] + ww[1] + ww[2])) return;
        const ow = new Uint8Array(dw.buffer, dw.byteOffset, Kw * nw.Sd.PointBytes);
        (0, nw.nf)(sw, 0, this.key, Kw, ww, ow) && (this.emitted = !0)
      }
      setDirections(ww, dw) {
        const xw = this.sink();
        if (!xw || !Number.isFinite(ww[0] + ww[1] + ww[2] + dw[0] + dw[1] + dw[2])) return;
        const sw = Fo.encode(JSON.stringify({
          dir1: [ww[0], ww[1], ww[2]],
          dir2: [dw[0], dw[1], dw[2]]
        }));
        (0, nw.rf)(xw, 0, this.key, 0, zo, zo, sw)
      }
      stop() {
        const ww = this.sink();
        this.stopped = !0, ww && (this.emitted ? (this.rate > 0 && (0, nw.rf)(ww, 0, this.key, 0, zo, zo, Lo(0)), setTimeout((() => {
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
    const vv = Dw.m,
      Ov = new TextDecoder;

    function Wv(ww, dw) {
      const {
        serverIds: xw,
        kinds: sw
      } = ww;
      let Kw = 0;
      for (let ow = 0; ow < xw.length; ow++) {
        const ww = xw[ow];
        if (ww !== nw.nd && !fw(sw[ow])) {
          if (Kw === dw.length) {
            const ww = new Int32Array(Math.max(64, 2 * Kw));
            ww.set(dw), dw = ww
          }
          dw[Kw++] = ww
        }
      }
      return {
        ids: dw,
        count: Kw
      }
    }

    function Sv(ww, dw) {
      return ww.length >= dw ? ww : new Int32Array(Math.max(dw, 2 * ww.length))
    }

    function Cv(ww, dw, xw, sw) {
      for (let Kw = 0; Kw < xw; Kw += 4096) {
        const ow = Math.min(4096, xw - Kw),
          vw = ww.memoryView(Int32Array, ww.scratch(), ow, "entity_info_batch's ids");
        if (!vw) return !1;
        vw.set(dw.subarray(Kw, Kw + ow));
        const Ow = ww.queries.entityInfoBatch(ow),
          Ww = 4294967295 === Ow ? null : ww.memoryData(ww.scratch(), Ow, 4, "entity_info_batch's records");
        if (!Ww) return !1;
        for (let ww = 0; ww + nw.Wb.BYTES <= Ow;) {
          const dw = nw.Wb.len(Ww, ww);
          sw(nw.Wb.serverId(Ww, ww), Hv(Ww, ww, dw)), ww += nw.Wb.BYTES + (0, tw._e)(dw)
        }
      }
      return !0
    }

    function Hv(ww, dw, xw) {
      var sw, Kw, ow;
      const vw = nw.Wb.kind(ww, dw),
        Ow = 0 === vw ? null : Jw(vw);
      if (null === Ow) return null;
      const Ww = nw.Wb.variation(ww, dw),
        Sw = nw.Wb.pose(ww, dw),
        Cw = nw.Wb.meta(ww, dw),
        Hw = nw.Wb.mesh(ww, dw),
        bw = 0 !== (nw.Wb.flags(ww, dw) & nw.Tb.HasOpts),
        mw = vv[Ow];
      return Object.freeze({
        type: Ow,
        variation: Ww === nw.td ? void 0 : null !== (sw = null !== (Kw = null === mw || void 0 === mw ? void 0 : mw[Ww]) && void 0 !== Kw ? Kw : null === mw || void 0 === mw ? void 0 : mw[0]) && void 0 !== sw ? sw : "default",
        pose: Sw === nw.rc ? void 0 : null !== (ow = nw.Jb[Sw]) && void 0 !== ow ? ow : nw.Jb[0],
        metaInfo: Cw === nw.rc ? void 0 : nw.$c[Cw],
        meshKind: Hw === nw.rc ? void 0 : nw.Xc[Hw],
        meshOpts: bw ? Ov.decode(new Uint8Array(ww.buffer, ww.byteOffset + dw + nw.Wb.BYTES, xw)) : void 0
      })
    }
    const bv = 1,
      mv = 2;
    class Dv {
      constructor(ww) {
        this.deps = ww, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(ww, dw) {
        this.wanted = dw ? this.wanted | ww : this.wanted & ~ww;
        const xw = 0 !== this.wanted;
        if (xw === this.held) return;
        const sw = this.deps.cmd();
        null !== sw ? (0, nw.tg)(sw, 0, xw ? 1 : 0) ? (this.held = xw, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Yv {
      constructor(ww) {
        this.deps = ww, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ww) {
        var dw;
        return this.complete || this.fill(), null !== (dw = this.entries.get("string" === typeof ww ? ww : String(ww))) && void 0 !== dw ? dw : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(ww) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const ww = new Int32Array(2 * this.pending.length);
            ww.set(this.pending), this.pending = ww
          }
          this.pending[this.pendingCount++] = ww
        }
      }
      removed(ww) {
        this.entries.size > 0 && this.entries.delete(String(ww))
      }
      refresh() {
        const ww = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (ww > 0 && this.complete) {
          const {
            api: dw
          } = this.deps;
          let xw = 0;
          const sw = this.ids = Sv(this.ids, ww);
          for (let Kw = 0; Kw < ww; Kw++) {
            const ww = this.pending[Kw],
              ow = dw.indexById.get(ww);
            void 0 === ow || fw(dw.kinds[ow]) ? this.entries.delete(String(ww)) : sw[xw++] = ww
          }
          xw > 0 && !this.batch(sw, xw) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(bv, !1)
      }
      fill() {
        const {
          api: ww
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ww
          } = this.deps, dw = ww.on;
          ww.want(bv, !0), !dw && ww.on && (this.refill = this.midFrame)
        }
        const {
          ids: dw,
          count: xw
        } = Wv(ww, this.ids);
        this.ids = dw, xw > 0 && !this.batch(dw, xw) && (this.refill = !0)
      }
      batch(ww, dw) {
        return Cv(this.deps.api, ww, dw, ((ww, dw) => {
          null === dw ? this.entries.delete(String(ww)) : this.entries.set(String(ww), dw)
        }))
      }
    }
    var tv = xw(8527);

    function cv(ww) {
      if ("message" !== ww.type || ww.yO !== tv.Wc.NewClientOptions || ww.payloadKind !== tw.Cc.Msgpack) return null;
      const dw = (0, px.c)(ww.payload);
      if (null === dw || "object" !== typeof dw || Array.isArray(dw)) throw new Error("NewClientOptions whose body isn't an object of options");
      return dw
    }
    var Mv = xw(821),
      nv = xw(1851),
      Vv = xw(42903);

    function Iv(ww, dw, xw, sw, ow, vw, Ow) {
      var Sw, Cw, Hw;
      switch (ww) {
        case nw.pe.ToggleMenu: {
          var bw;
          const ww = null !== (bw = nw.P[dw]) && void 0 !== bw ? bw : null;
          ow.blockScreen = null === ww ? null : {
            pos: xw,
            menu: "inventory",
            opt: ww
          }, Kw.f.toggleDialog("inventory", ww);
          break
        }
        case nw.pe.EditBoard:
          Ww.m.Mb("EditBoard", {
            pos: 0 === dw ? null : xw
          });
          break;
        case nw.pe.EditCodeBlock:
        case nw.pe.ViewCodeBlock:
          Ww.m.Mb("EditCodeBlock", {
            pos: xw,
            canChangePos: ww === nw.pe.EditCodeBlock,
            source: "code_block"
          });
          break;
        case nw.pe.EditCustomLobbyBlock:
          Ww.m.Mb("EditCustomLobbyBlock", {
            pos: xw
          });
          break;
        case nw.pe.OpenIronChest:
          ow.blockScreen = {
            pos: xw,
            menu: "ironChestPasskeyInput",
            opt: null
          }, Ww.m.Mb("OpenIronChest", {
            pos: xw
          });
          break;
        case nw.pe.EditNameTag:
          Ww.m.Mb("EditNameTag", null !== (Sw = null === (Cw = ow.held()) || void 0 === Cw || null === (Hw = Cw.attributes.customAttributes) || void 0 === Hw ? void 0 : Hw.text) && void 0 !== Sw ? Sw : "");
          break;
        case nw.pe.EditBook: {
          var mw, Dw, Yw;
          const ww = null === (mw = ow.held()) || void 0 === mw ? void 0 : mw.attributes;
          Ww.m.Mb("EditBook", {
            pages: (0, Mv.cb)(null === ww || void 0 === ww || null === (Dw = ww.customAttributes) || void 0 === Dw ? void 0 : Dw.pages),
            title: null !== (Yw = null === ww || void 0 === ww ? void 0 : ww.customDisplayName) && void 0 !== Yw ? Yw : "Title",
            isPublished: !(null === ww || void 0 === ww || !ww.customDescription)
          });
          break
        }
        case nw.pe.CantChangeBlock:
          0 === dw && (0, nv.h)(),
            function(ww, dw) {
              const xw = dw.getClientOption("cantChangeError"),
                sw = dw.getClientOption(ww ? "cantBuildError" : "cantBreakError"),
                Kw = ww ? xw : sw;
              (dw.getClientOption("canChange") || Kw || "You cannot modify this block" !== xw) && Ww.m.Mb("showBottomMessage", {
                message: sw || xw,
                type: "Error"
              })
            }(1 === dw, vw);
          break;
        case nw.pe.MiddleBarStart:
          Ww.m.Mb("middleScreenBarInitiate", {
            duration: sw,
            Lv: 1 === xw[0],
            horizBarRemOffset: dw
          });
          break;
        case nw.pe.MiddleBarStop:
          Ww.m.Mb("middleScreenBarRemove");
          break;
        case nw.pe.Hitmarker:
          Ww.m.Mb("localGunHitmarker", {
            Ov: 1 === dw
          });
          break;
        case nw.pe.ShotsLeft:
          Ww.m.Mb("localPlayerNewShotsLeft", sw);
          break;
        case nw.pe.AimingOverlay:
          Ww.m.Mb("aimingOverlay", 3 === (3 & dw) ? "sniper" : "none");
          break;
        case nw.pe.BottomMessage:
          Ww.m.Mb("showBottomMessage", JSON.parse(Ow()));
          break;
        case nw.pe.Crosshair:
          ow.inaccuracy = (0, Tx.d)(sw), (0, Vv.d)().crosshairAccuracy(ow.inaccuracy);
          break;
        case nw.pe.ChargeStage:
          break;
        case nw.pe.EmoteWheelClose:
          Ww.m.Mb("requestEmoteWheelClose");
          break;
        case nw.pe.BlockMined:
          Ww.m.Mb("localBlockMined");
          break;
        default:
          throw new Mw.e(`UiEvent of no kind: what ${ww}`)
      }
    }

    function Nv(ww, dw) {
      var xw;
      dw || (dw = {});
      const sw = null !== (xw = dw.customAttributes) && void 0 !== xw ? xw : {};
      var Kw, ow, vw;
      "Gun" === (null === ww || void 0 === ww ? void 0 : ww.type) && (sw.shotsLeft = null !== (Kw = null !== (ow = sw.shotsLeft) && void 0 !== ow ? ow : null === (vw = sw.gunStats) || void 0 === vw ? void 0 : vw.clipSize) && void 0 !== Kw ? Kw : ww.clipSize);
      if (sw.enchantmentTier && (sw.enchantmentTier = sw.enchantmentTier.toString()), sw.enchantments)
        for (const Hw in sw.enchantments) {
          const ww = sw.enchantments[Hw];
          if ("number" !== typeof ww) {
            const dw = parseInt(ww);
            isNaN(dw) || dw < 0 ? sw.enchantments[Hw] = void 0 : sw.enchantments[Hw] = dw > 1e9 ? 1e9 : dw
          }
        }
      if (sw.enchantmentData)
        for (const Hw in sw.enchantmentData) {
          const ww = sw.enchantmentData[Hw];
          if (!ww) continue;
          if ("object" !== typeof ww) {
            sw.enchantmentData[Hw] = void 0;
            continue
          }
          const dw = ww.icon,
            xw = ww.description;
          var Ow, Ww, Sw, Cw;
          if ("string" !== typeof dw) sw.enchantmentData[Hw].icon = null !== (Ow = null === dw || void 0 === dw || null === (Ww = dw.toString) || void 0 === Ww ? void 0 : Ww.call(dw)) && void 0 !== Ow ? Ow : void 0;
          if ("string" !== typeof xw) sw.enchantmentData[Hw].description = null !== (Sw = null === xw || void 0 === xw || null === (Cw = xw.toString) || void 0 === Cw ? void 0 : Cw.call(xw)) && void 0 !== Sw ? Sw : void 0
        }
      return dw.customAttributes = sw, dw
    }
    var Pv = xw(39874),
      yv = xw(2864),
      Ev = xw(42973),
      fv = xw(39904),
      Jv = xw(8507);
    const pv = 10,
      Tv = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Uv = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      iv = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function av(ww, dw) {
      let xw, sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ow = () => (xw = (0, yv.m)(xw, dw()), xw);
      return {
        current: ow,
        watch(dw) {
          const xw = () => {
              dw(ow())
            },
            vw = [ww.watch(xw)];
          return null !== sw && vw.push((0, yv.q)((ww => {
            ww.some(sw) && xw()
          }))), null !== Kw && vw.push(Kw(xw)), () => {
            for (const ww of vw) ww()
          }
        }
      }
    }

    function Av(ww) {
      return ww && {
        name: ww.name,
        amount: ww.amount,
        attributes: ww.attributes
      }
    }
    const jv = new WeakMap;

    function hv(ww) {
      let dw = jv.get(ww);
      return void 0 === dw && (dw = (0, fv.creativeItemIds)().map((dw => ({
        name: ww.nameOfId(dw),
        amount: ww.isStackableId(dw) ? 1 : null,
        attributes: Nv("Gun" === (0, fv.itemTypeOf)(dw) ? {
          type: "Gun",
          clipSize: (0, fv.clipSizeOf)(dw)
        } : void 0)
      }))), jv.set(ww, dw)), dw
    }

    function qv(ww, dw, xw, sw) {
      const Kw = dw => (ww.flush(sw), dw),
        ow = xw => {
          var sw, Kw, ow, vw, Ow, Ww, Sw;
          const Cw = ww.slot(xw);
          if (!Cw) return null;
          const {
            rootName: Hw,
            metaStr: bw
          } = dw.getMetaInfo(Cw.name);
          return {
            name: Cw.name,
            amount: Cw.amount,
            attributes: Cw.attributes,
            instance: ww.instance(xw),
            displayName: null !== (sw = Cw.attributes.customDisplayName) && void 0 !== sw ? sw : dw.getDisplayName(Hw),
            requiresAmmo: "RequiresAmmo" === bw,
            clipSize: null !== (Kw = null !== (ow = null === (vw = Cw.attributes.customAttributes) || void 0 === vw || null === (Ow = vw.gunStats) || void 0 === Ow ? void 0 : Ow.clipSize) && void 0 !== ow ? ow : null === (Ww = dw.getGunStats(Hw)) || void 0 === Ww ? void 0 : Ww.clipSize) && void 0 !== Kw ? Kw : null === (Sw = Cw.typeObj) || void 0 === Sw ? void 0 : Sw.clipSize
          }
        },
        vw = function(ww, dw) {
          let xw = null,
            sw = {
              focus: null,
              recipes: [],
              detail: null
            },
            Kw = -1,
            ow = !1;
          const vw = new Set;
          return {
            read() {
              var vw, Ow, Ww;
              if (null === xw) return null !== sw.focus && (sw = {
                ...sw,
                focus: null
              }), sw;
              const Sw = Kw === ww.changes;
              if (sw.focus === xw && Sw) return sw;
              const Cw = Sw && ow && (null === (vw = sw.focus) || void 0 === vw ? void 0 : vw.station) === xw.station ? sw.recipes : null;
              if (Kw = ww.changes, 0 === ww.length) return sw = {
                focus: xw,
                recipes: [],
                detail: null
              }, sw;
              let Hw = 0;
              if (null !== xw.recipe) try {
                Hw = dw.getItemId(xw.recipe.name)
              } catch {}
              const bw = ww.craftingView(xw.station, Hw, null !== (Ow = null === (Ww = xw.recipe) || void 0 === Ww ? void 0 : Ww.oS) && void 0 !== Ow ? Ow : 0);
              return ow = null !== bw, sw = null === bw ? {
                focus: xw,
                recipes: [],
                detail: null
              } : function(ww, dw, xw, sw) {
                const Kw = null === sw ? function(ww, dw) {
                    let xw = nw.pb.BYTES;
                    const sw = [];
                    for (let Kw = nw.pb.recipes(ww, 0); Kw > 0; Kw--) {
                      const Kw = nw.hb.flags(ww, xw),
                        ow = {
                          name: dw.nameOfId(nw.hb.item(ww, xw)),
                          oS: nw.hb.recipe(ww, xw),
                          requires: [],
                          produces: nw.hb.produces(ww, xw),
                          haveIngredients: 0 !== (Kw & nw.eb.HaveIngredients),
                          listed: 0 !== (Kw & nw.eb.Listed)
                        };
                      xw = Qv(ww, xw, ((xw, sw, Kw) => {
                        ow.requires.push({
                          items: lv(ww, sw, xw, dw),
                          amt: Kw
                        })
                      })), sw.push(ow)
                    }
                    return {
                      recipes: sw,
                      at: xw
                    }
                  }(ww, dw) : {
                    recipes: sw,
                    at: kv(ww)
                  },
                  {
                    recipes: ow
                  } = Kw;
                let {
                  at: vw
                } = Kw;
                const Ow = nw.pb.flags(ww, 0);
                if (null === xw.recipe || 0 === (Ow & nw.ob.Detail)) return {
                  focus: xw,
                  recipes: ow,
                  detail: null
                };
                const Ww = {},
                  Sw = {};
                for (let bw = nw.pb.ingredients(ww, 0); bw > 0; bw--) {
                  const xw = nw.bb.item(ww, vw),
                    sw = nw.bb.from(ww, vw),
                    Kw = nw.bb.amount(ww, vw);
                  vw += nw.bb.BYTES;
                  const ow = sw === nw.L ? null : lv(ww, vw, sw, dw);
                  if (null !== ow && (vw += 2 * sw), 0 === xw) continue;
                  const Ow = dw.nameOfId(xw);
                  Ww[Ow] = Kw, null !== ow && (Sw[Ow] = ow)
                }
                const {
                  name: Cw,
                  oS: Hw
                } = xw.recipe;
                return {
                  focus: xw,
                  recipes: ow,
                  detail: {
                    name: Cw,
                    oS: Hw,
                    craftAllTimes: nw.pb.craftAllTimes(ww, 0),
                    roomForOne: 0 !== (Ow & nw.ob.RoomForOne),
                    resultStackable: Boolean(dw.getItemStat(Cw, "stackable")),
                    amounts: Ww,
                    ingredientsCraftedFrom: Sw
                  }
                }
              }(bw, dw, xw, Cw), sw
            },
            setFocus(ww) {
              xw = ww;
              for (const dw of [...vw]) dw()
            },
            watchFocus: ww => (vw.add(ww), () => {
              vw.delete(ww)
            })
          }
        }(ww, dw);
      return {
        states: {
          inventory: av(ww, (() => {
            const xw = ww.length;
            if (0 === xw) return Tv;
            const sw = [];
            for (let dw = 0; dw < nw.Hd; dw++) sw.push(Av(ww.slot(dw)));
            const Kw = ww.slotIcon,
              ow = sw[ww.selectedSlot];
            0 !== Kw && ow && (sw[ww.selectedSlot] = {
              ...ow,
              icon: dw.nameOfId(Kw)
            });
            const vw = (0, Aw.g)((ww => dw.getClientOption(ww)));
            let Ow = [],
              Ww = null;
            if (xw > nw.Hd) {
              for (let dw = nw.Hd; dw < xw; dw++) Ow.push(Av(ww.slot(dw)));
              Ww = {
                type: null,
                pos: [...ww.bv],
                numSlots: xw - nw.Hd,
                ironChest: null
              }
            } else vw && (Ow = hv(dw));
            return {
              player: sw,
              chestOrCreative: Ow,
              chest: Ww,
              creative: vw,
              selectedSlot: ww.selectedSlot,
              freeSlots: ww.freeSlots()
            }
          }), (0, yv.j)(...Aw.e)),
          hotbar: av(ww, (() => {
            if (0 === ww.length) return Uv;
            const dw = [];
            for (let ww = 0; ww < pv; ww++) dw.push(ow(ww));
            return {
              items: dw,
              ammo: ww.amountOf("Ammo"),
              selectedSlot: ww.selectedSlot
            }
          }), (0, yv.g)("DisplayName", "GunStats")),
          crafting: av(ww, vw.read, null, vw.watchFocus),
          heldItemAim: av(ww, (() => {
            var sw;
            if (!xw()) return iv;
            const Kw = null === (sw = ww.held()) || void 0 === sw ? void 0 : sw.typeObj,
              ow = "Gun" === (null === Kw || void 0 === Kw ? void 0 : Kw.type),
              vw = void 0 !== Kw && void 0 !== dw.getItemStat(Kw.name, "dashImpulse");
            return {
              gun: ow,
              aimable: ow || !0 === (null === Kw || void 0 === Kw ? void 0 : Kw.showsAimingUi),
              chargeName: "Chargeable" === (null === Kw || void 0 === Kw ? void 0 : Kw.type) ? Kw.name : null,
              dashName: vw ? Kw.name : null
            }
          }), null, (ww => function(ww, dw) {
            let xw = ww();
            return (0, Jv.z)((() => {
              const sw = ww();
              sw !== xw && (xw = sw, dw(sw))
            }))
          }(xw, ww)))
        },
        events: {
          hotbarSlotRequested: (0, yv.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, yv.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, yv.d)("numkeyPressed"),
          inventoryDropRequested: (0, yv.d)("DropInvenItem"),
          chestToggled: (0, yv.d)("chestToggleFromServer"),
          chestRefreshed: (0, yv.d)("chestRefreshedFromServer", rv),
          inventorySynced: (0, yv.d)("syncedInvenFromServer", rv),
          enchantingTableOpened: (0, yv.d)("enchantingTable", (ww => {
            let {
              position: xw,
              eW: sw
            } = ww;
            return {
              position: [...xw],
              blockName: dw.getMetaInfo(sw).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(dw) {
            ww.selectSlot(dw), ww.flush(sw)
          },
          removeInventoryItem(dw) {
            let {
              slot: xw,
              amount: sw,
              drop: ow
            } = dw;
            return Kw(ww.remove(xw, sw, ow))
          },
          swapInventorySlots(dw) {
            let {
              a: xw,
              b: sw
            } = dw;
            return Kw(ww.swap(xw, sw))
          },
          moveInventoryItem(dw) {
            let {
              from: xw,
              to: sw,
              amount: ow
            } = dw;
            return Kw(ww.move(xw, sw, ow))
          },
          quickMoveInventoryItem(dw) {
            let {
              slot: xw,
              start: sw,
              end: ow,
              amount: vw
            } = dw;
            return Kw(ww.quickMove(xw, sw, ow, vw))
          },
          closeChest() {
            ww.closeChest(), ww.flush(sw), Ww.m.Mb("chestClosedByPlayer")
          },
          focusCrafting(ww) {
            vw.setFocus(ww)
          },
          craftRecipe(dw) {
            let {
              name: xw,
              oS: sw,
              times: ow
            } = dw;
            return Kw(ww.craft(xw, sw, ow))
          },
          salvageItem(dw) {
            let {
              slot: xw,
              name: sw,
              amount: ow
            } = dw;
            return Kw(ww.salvage(xw, sw, ow))
          },
          enchantItem(dw) {
            let {
              slot: xw,
              level: sw,
              tablePos: Kw
            } = dw;
            ww.enchant(xw, sw, Kw)
          }
        },
        queries: {
          enchantingOffer(xw) {
            let {
              slot: sw,
              blockName: Kw
            } = xw;
            return function(ww, dw, xw, sw) {
              const Kw = ww.slot(xw);
              if (!Kw || !dw.getClientOption("canCraft") || !(0, Pv.l)(sw) || (0, Pv.j)(Kw.attributes)) return uv;
              const ow = (0, fv.enchantmentPerksOf)(dw.getItemId(Kw.name));
              if (0 === ow.length) return uv;
              const vw = [];
              for (let Ow = 0; Ow < Ev.f; Ow++) {
                const {
                  commonProb: ww,
                  uncommonProb: dw,
                  rareProb: xw,
                  epicProb: Kw,
                  legendaryProb: ow,
                  level: Ww
                } = (0, Pv.c)(sw, Ow);
                vw.push({
                  level: Ww,
                  odds: [ww, dw, xw, Kw, ow].map((ww => 100 * ww))
                })
              }
              return {
                perks: [...ow],
                options: vw
              }
            }(ww, dw, sw, Kw)
          }
        }
      }
    }
    const uv = Object.freeze({
      perks: [],
      options: []
    });

    function rv() {
      return null
    }

    function lv(ww, dw, xw, sw) {
      const Kw = [];
      for (let ow = 0; ow < xw; ow++) {
        const xw = ww.getUint16(dw + 2 * ow, !0);
        0 !== xw && Kw.push(sw.nameOfId(xw))
      }
      return Kw
    }

    function kv(ww) {
      let dw = nw.pb.BYTES;
      for (let xw = nw.pb.recipes(ww, 0); xw > 0; xw--) dw = Qv(ww, dw);
      return dw
    }

    function Qv(ww, dw, xw) {
      let sw = nw.hb.requires(ww, dw);
      for (dw += nw.hb.BYTES; sw > 0; sw--) {
        const sw = nw.lb.items(ww, dw);
        null === xw || void 0 === xw || xw(sw, dw + nw.lb.BYTES, nw.lb.amount(ww, dw)), dw += nw.lb.BYTES + 2 * sw
      }
      return dw
    }
    class Rv {
      constructor(ww) {
        this.api = ww, this.positions = new Map, this.targeted = {
          jR: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          LJ: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ww) {
        let dw = this.positions.get(ww);
        return dw || (this.api.checkValid(ww) || this.api.isLocal(ww) ? (dw = [NaN, NaN, NaN], this.api.readPosition(ww, dw), this.positions.set(ww, dw), dw) : null)
      }
      bR() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [dw, xw] of this.positions) this.api.readPosition(dw, xw) || this.api.checkValid(dw) || this.api.isLocal(dw) || this.positions.delete(dw);
        const ww = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (nw.u.playerFlags(ww, 0) & nw.Td.Breaking) && nw.u.breakingProgress(ww, 0) >= 0, this.isBreaking)
          for (let dw = 0; dw < 3; dw++) this.breaking[dw] = nw.u.breakingPos(ww, 0, dw)
      }
      refreshTarget() {
        const ww = this.api.apiView,
          dw = nw.u.targetBlockId(ww, 0);
        if (this.hasTarget = dw !== nw.qd, this.hasTarget) {
          const xw = this.targeted;
          xw.jR = dw;
          for (let dw = 0; dw < 3; dw++) xw.position[dw] = nw.u.targetBlock(ww, 0, dw), xw.normal[dw] = nw.u.targetNormal(ww, 0, dw), xw.LJ[dw] = nw.u.targetAdjacent(ww, 0, dw)
        }
      }
      despawned(ww) {
        const dw = this.positions.get(ww);
        dw && !this.api.isLocal(ww) && (dw.fill(NaN), this.positions.delete(ww))
      }
    }
    var zv = xw(44480),
      ev = xw(44466),
      Gv = xw(42650),
      Fv = xw(39625);
    const Zv = 1,
      Xv = 2;
    class Bv {
      constructor() {
        this.game = new Fv.e, this.client = new Fv.e, this.held = 0, this.movesFly = null
      }
      setGame(ww) {
        if (null === ww || "object" !== typeof ww) return !1;
        const {
          key: dw,
          value: xw
        } = ww;
        return "string" === typeof dw && (this.game.setBooleanType(dw, Boolean(xw)), !0)
      }
      setClient(ww, dw) {
        this.client.setBooleanType(ww, dw)
      }
      clearGame() {
        this.game = new Fv.e, this.movesFly = null
      }
      setMovesFly(ww) {
        this.movesFly = ww
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Zv : 0) | (this.client._getTotalBooleanVal() ? Xv : 0)
      }
      write(ww) {
        const dw = this.perms(),
          {
            movesFly: xw
          } = this;
        if (dw === this.held && null === xw) return !0;
        let sw = nw.Zb.Keep;
        return null !== xw && (sw = xw ? nw.Zb.On : nw.Zb.Off), !(!ww || !(0, nw.Je)(ww, 0, sw, dw, xw ? 1 : 0)) && (this.held = dw, this.movesFly = null, !0)
      }
    }
    var Lv = xw(44686);
    class gv {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ww, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Sw.b,
          get y() {
            return dw()
          }
        }
      }
      get hasView() {
        const ww = this.api.apiView,
          dw = nw.u.viewProj;
        return 0 !== dw(ww, 0, 3) || 0 !== dw(ww, 0, 7) || 0 !== dw(ww, 0, 11) || 0 !== dw(ww, 0, 15)
      }
      get cameraPosition() {
        const ww = this.api.apiView,
          {
            eye: dw
          } = this;
        for (let xw = 0; xw < 3; xw++) dw[xw] = nw.u.eye(ww, 0, xw);
        return dw
      }
      get cameraDirection() {
        const ww = this.api.apiView,
          dw = nw.u.viewProj,
          xw = dw(ww, 0, 3),
          sw = dw(ww, 0, 7),
          Kw = dw(ww, 0, 11),
          ow = Math.hypot(xw, sw, Kw),
          {
            forward: vw
          } = this;
        return ow > 0 && (vw[0] = xw / ow, vw[1] = sw / ow, vw[2] = Kw / ow), vw
      }
      get cameraHeading() {
        return nw.u.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return nw.u.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return nw.u.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return nw.u.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ww) {
        return this.screenPos(ww, !0)
      }
      screenPos(ww, dw) {
        this.clip(ww, dw);
        const {
          clipX: xw,
          clipY: sw,
          clipW: Kw
        } = this;
        if (Kw > 0) {
          const ww = xw / Kw * 50,
            dw = -sw / Kw * 50;
          return Math.abs(ww) <= this.screenBandPct.x && Math.abs(dw) <= this.screenBandPct.y ? {
            x: 50 + ww,
            y: 50 + dw
          } : this.clampToBand(ww, dw)
        }
        const ow = this.cameraPosition,
          vw = Math.hypot(ww[0] - ow[0], ww[1] - ow[1], ww[2] - ow[2]),
          Ow = this.api.apiView,
          Ww = nw.u.viewProj,
          Sw = vw > 0 ? xw / vw : 0,
          Cw = vw > 0 ? -sw / vw : 0,
          Hw = Math.hypot(Ww(Ow, 0, 1), Ww(Ow, 0, 5), Ww(Ow, 0, 9)),
          bw = Sw / Math.hypot(Ww(Ow, 0, 0), Ww(Ow, 0, 4), Ww(Ow, 0, 8)),
          mw = Cw / Hw,
          Dw = !(Math.abs(bw) >= .001 || Math.abs(mw) >= .001);
        return this.clampToBand(Sw, Dw ? -(Hw || 1) : Cw)
      }
      projectDirectionToScreenPos(ww) {
        if (!this.hasView) return;
        const dw = this.cameraPosition,
          xw = this.along;
        for (let sw = 0; sw < 3; sw++) xw[sw] = dw[sw] + 10 * ww[sw];
        return this.screenPos(xw, !1)
      }
      projectWorldPosToViewport(ww) {
        this.clip(ww, !0);
        const {
          clipX: dw,
          clipY: xw,
          clipW: sw
        } = this;
        return sw > 0 ? {
          x: 50 + dw / sw * 50,
          y: 50 - xw / sw * 50
        } : null
      }
      clip(ww, dw) {
        dw && (0, Lv.d)();
        const xw = this.api.apiView,
          sw = ww[0] - nw.u.origin(xw, 0, 0),
          Kw = ww[1] - nw.u.origin(xw, 0, 1),
          ow = ww[2] - nw.u.origin(xw, 0, 2),
          vw = nw.u.viewProj;
        this.clipX = vw(xw, 0, 0) * sw + vw(xw, 0, 4) * Kw + vw(xw, 0, 8) * ow + vw(xw, 0, 12), this.clipY = vw(xw, 0, 1) * sw + vw(xw, 0, 5) * Kw + vw(xw, 0, 9) * ow + vw(xw, 0, 13), this.clipW = vw(xw, 0, 3) * sw + vw(xw, 0, 7) * Kw + vw(xw, 0, 11) * ow + vw(xw, 0, 15)
      }
      clampToBand(ww, dw) {
        return (0, Sw.f)(ww, dw, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var wO = xw(8535);
    const dO = new TextEncoder,
      xO = new Uint8Array(nw.S * nw.R);
    class sO {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(ww) {
        this.buttons = ww, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(ww) {
        if (this.held) return;
        const dw = new Uint8Array(nw.S),
          xw = new Uint8Array(nw.S);
        let sw = 0,
          Kw = 0;
        for (const {
            id: ow,
            keycode: vw
          }
          of this.buttons) {
          if (sw === nw.S) break;
          const {
            read: ww,
            written: Ow
          } = dO.encodeInto(ow, xO.subarray(Kw, Kw + nw.R));
          if (ww < ow.length) continue;
          const Ww = wO.l[vw];
          dw[sw] = "number" === typeof Ww ? Ww : 0, xw[sw] = Ow, sw++, Kw += Ow
        }
        this.held = (0, nw.ue)(ww, 0, sw, dw, xw, xO.subarray(0, Kw))
      }
    }

    function KO(ww, dw, xw) {
      const sw = dO.encode(dw);
      return sw.length <= nw.R && function(ww, dw, xw, sw) {
        return (0, mo.c)(), (0, nw.xf)(ww, dw, xw, sw)
      }(ww, 0, xw ? 1 : 0, sw)
    }
    const oO = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      vO = new TextDecoder,
      OO = new TextEncoder,
      WO = new Uint8Array(0),
      SO = [0, 0, 0],
      CO = {
        off: nw.Xd.Off,
        key: nw.Xd.Key,
        touch: nw.Xd.Touch
      };
    class HO {
      constructor(ww) {
        var dw;
        this.options = ww, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new sO, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = iw.p.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Bv, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = ww => {
          if ((0, Mw.i)(ww)) throw ww;
          this.onError(ww)
        }, this.api = ww.api, this.tables = ww.tables, this.onError = null !== (dw = ww.onError) && void 0 !== dw ? dw : ww => {
          console.error("Error in client game callback", ww)
        };
        const xw = ww.batchUpdates;
        this.netBatch = xw ? function(ww, dw) {
          return {
            joins: ww => "message" === ww.type && ww.yO === tv.Wc.NewClientOptions,
            run: xw => {
              const sw = {};
              try {
                ww((() => {
                  try {
                    xw()
                  } catch (ww) {
                    sw.threw = !0, sw.error = ww
                  }
                }))
              } catch (Kw) {
                dw(Kw)
              }
              if (sw.threw) throw sw.error
            }
          }
        }(xw, this.onError) : void 0, this.renderFrame = new gv(this.api, ww.screenBandY), this.live = new Rv(this.api), this.chunks = new xs(this.api.memory, (() => this.api.apiView)), this.items = new ko({
          api: this.api,
          tables: ww.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ww.beforeOp
        });
        const sw = () => this.stopped() ? null : this.cmd,
          Kw = () => this.sessionLive;
        this.entityInfoWatch = new Dv({
          cmd: sw,
          onError: this.onError
        }), this.entityInfo = new Yv({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Kw
        }), this.particles = new Kv({
          cmd: sw,
          isSessionLive: Kw,
          onError: this.onError
        }), this.clientApi = new Uo({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ww.tables,
          cmd: sw,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Kw,
          beforeWrite: () => {
            var dw;
            if (this.stopped()) return !1;
            const xw = this.generation;
            return !1 !== (null === (dw = ww.beforeWrite) || void 0 === dw ? void 0 : dw.call(ww)) && xw === this.generation
          },
          playerDbId: () => {
            const ww = this.session;
            if (null === ww) throw new Error("No game session has started, so the local player has no DB id");
            return ww.playerDbId
          },
          playSound: ww.playSound,
          preloadSounds: ww.preloadSounds,
          hasPackModel: ww.hasPackModel,
          connectionSuspended: ww.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new rx({
          api: this.api,
          reportError: dw => {
            var xw;
            this.report(dw), null === (xw = ww.reportCameraFault) || void 0 === xw || xw.call(ww, dw)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ww.cameraScreen,
          showFacing: ww.showCameraFacing,
          watched: {
            predict: (ww, dw) => {
              this.predictFollowTarget(ww, dw)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= qv(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(ww) {
        const dw = this.sessionLive ? this.sendCmd() : null;
        return null !== dw && (xw = dw, sw = 0, Kw = ww[0], ow = ww[1], vw = ww[2], (0, mo.c)(), (0, nw.Ae)(xw, sw, Kw, ow, vw));
        var xw, sw, Kw, ow, vw
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ww) {
        const dw = this.liveCmd();
        return null === dw ? (this.pendingZoom = ww, !1) : (this.pendingZoom = null, (0, nw.mg)(dw, 0, ww, 1))
      }
      jT(ww) {
        const dw = this.stopped() ? null : this.cmd;
        return null !== dw && (0, nw.fg)(dw, 0, ww ? 1 : 0)
      }
      respawn() {
        const ww = this.sessionLive ? this.sendCmd() : null;
        return null !== ww && (dw = ww, xw = 0, (0, mo.c)(), (0, nw.Hf)(dw, xw));
        var dw, xw
      }
      bindCustomButtonKeys(ww) {
        this.customButtons.set(ww)
      }
      pressCustomButton(ww, dw) {
        const xw = this.sessionLive ? this.sendCmd() : null;
        return null !== xw && KO(xw, ww, dw)
      }
      predictSpectatorSwitch(ww, dw) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(ww, dw)
      }
      padMove(ww, dw, xw, sw, Kw, ow) {
        const vw = this.liveCmd();
        return null !== vw && (0, nw.kf)(vw, 0, ww, dw, xw, sw, Kw, ow)
      }
      thirdPersonFor(ww) {
        const dw = this.liveCmd();
        return null !== dw && (0, nw.pg)(dw, 0, null !== ww && void 0 !== ww ? ww : 1 / 0)
      }
      predictFollowTarget(ww, dw) {
        const xw = this.liveCmd();
        return null !== xw && (0, nw.vf)(xw, 0, ww, dw, 0)
      }
      clearFollowPrediction() {
        const ww = this.liveCmd();
        return null !== ww && (0, nw.vf)(ww, 0, 0, 0, 1)
      }
      send(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const sw = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== sw && Do(sw, xw ? tw.Md : 0, ww, (0, px.g)(dw))
      }
      socketAttached(ww) {
        this.openSocket = ww, this.socketLeftSinceAttach = !1
      }
      socketDetached(ww) {
        this.openSocket === ww && (this.openSocket = 0)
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
      attach(ww) {
        const dw = () => ww.isStopped;
        this.stopped = dw, this.cmd = ww.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const xw = this.api.apiView;
        this.overflowGen = nw.u.eventOverflowGen(xw, 0), this.resyncOwed = 0 !== nw.u.eventOverflowMask(xw, 0), ww.setGameHost(this), ww.setEventWalker((ww => {
          this.api.walk(ww, this, dw)
        }))
      }
      watchPromptPick(ww) {
        this.promptWatch = ww, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : bO(nw.u.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? nw.zc.None : nw.u.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : nw.u.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ww || ww >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ww, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ww) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ww)
      }
      netEvent(ww) {
        "connection" === ww.type ? ww.phase === tw.U.Activated && ww.conn !== this.activeConn && ww.conn > this.closedThrough ? (this.endSession(), this.activeConn = ww.conn, this.endGameGrants(), this.dropGameCamera()) : ww.phase !== tw.U.Left && ww.phase !== tw.U.Closed || ww.conn !== this.activeConn ? ww.phase === tw.U.Resumed && 0 !== this.activeConn && ww.conn > this.closedThrough && (this.activeConn = ww.conn) : this.closeGame() : ww.conn === this.activeConn && 0 !== ww.conn && (ww.yO === ev.s ? this.gunHit(ww.payload) : ww.yO === tv.Wc.EditItemCraftingRecipes || ww.yO === ev.Q ? this.items.touch() : (this.serverOptions(ww), this.gameMessage(ww)));
        const dw = this.options.onNetEvent;
        dw && this.guard((() => {
          dw(ww)
        }))
      }
      serverOptions(ww) {
        const dw = this.options.serverOptions,
          xw = dw ? this.decoded(cv, ww) : null;
        if (dw && xw) {
          this.guard((() => {
            dw.applyNewClientOptions(xw)
          }));
          const ww = xw.holdThirdPerson;
          void 0 !== ww && (this.thirdPersonWanted = ww, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ww) {
        let dw = null;
        try {
          dw = function(ww) {
            if ("message" !== ww.type || ww.yO !== tv.Wc.GameCodeMessage || ww.payloadKind !== tw.Cc.Msgpack) return null;
            const dw = (0, px.c)(ww.payload);
            if (null === dw || "object" !== typeof dw || "string" !== typeof dw.messageType) throw new Error("GameCodeMessage without a messageType");
            return dw
          }(ww)
        } catch (xw) {
          this.sessionLive && this.onError(xw)
        }
        if (dw) {
          const {
            messageType: ww,
            data: xw
          } = dw;
          if ((0, hw.f)(ww)) return void this.guard((() => {
            (0, hw.d)(ww, xw)
          }));
          "freeCamPerms" === ww && this.freeCam.setGame(xw) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (dw => {
            dw.onReceivedMessageFromServer(ww, xw)
          }))
        }
      }
      decoded(ww, dw) {
        try {
          return ww(dw)
        } catch (xw) {
          return this.onError(xw), null
        }
      }
      setClientFreeCameraGrant(ww, dw) {
        this.freeCam.setClient(ww, dw), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(ww) {
        this.freeCam.setMovesFly(ww), this.writeFreeCam()
      }
      setBlockHighlight(ww) {
        this.highlight = ww, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const ww = this.thirdPersonWanted;
        ww !== this.thirdPersonHeld && this.thirdPersonFor(ww ? void 0 : 0) && (this.thirdPersonHeld = ww)
      }
      writeOwedHighlight() {
        const ww = this.liveCmd();
        if (null === ww || !this.highlightOwed) return;
        const dw = this.highlight;
        this.highlightOwed = null === dw ? !(0, nw.Ue)(ww, 0, SO, SO, 0) : !(0, nw.Ue)(ww, 0, dw.pos, dw.normal, 1)
      }
      localPlayerBound(ww) {
        var dw, xw;
        if (0 === this.activeConn || this.sessionLive && ww === this.boundId) return;
        const sw = this.sessionLive;
        let Kw, ow, Ow, Ww;
        this.endSession(), sw && this.restartGameCamera();
        try {
          var Sw;
          this.session = null;
          const ww = this.options.sessionInfo(this.activeConn);
          if (this.session = ww, !ww) return;
          Kw = ww.gameNameWithVariation, ow = null !== (Sw = (0, vw.Bb)(Kw)) && void 0 !== Sw ? Sw : void 0, Ow = (0, aw.o)(ww.lobbyName), Ww = (0, aw.D)(ww.lobbyName)
        } catch (Vw) {
          return void this.onError(Vw)
        }
        const Cw = {
          localPlayerId: String(ww)
        };
        let Hw = {},
          bw = [];
        try {
          var mw, Dw;
          Hw = null !== (mw = null === (Dw = this.options.gameFactory((0, vw.Ib)(Kw))) || void 0 === Dw ? void 0 : Dw(Ww, Ow, ow, Cw)) && void 0 !== mw ? mw : {}
        } catch (Vw) {
          this.report(Vw)
        }
        try {
          var Yw, tw;
          bw = function(ww, dw) {
            return Object.values({
              ...ww,
              ...dw
            }).filter((ww => null !== ww))
          }(null === (Yw = (tw = this.options).defaultPlugins) || void 0 === Yw ? void 0 : Yw.call(tw, Ww, Ow, ow, Cw), Hw.plugins)
        } catch (Vw) {
          this.report(Vw)
        }
        const Mw = [Hw, ...bw];
        this.owners = Mw, this.tickers = Mw.filter((ww => void 0 !== ww.rb)), this.renderers = Mw.filter((ww => void 0 !== ww.onAfterRender)), this.receivers = Mw.filter((ww => void 0 !== ww.onReceivedMessageFromServer)), this.writeAltVeto(Mw), this.writeHooks(Mw), this.writePublicLobby(Ww), this.writeLocalDbId(null !== (dw = null === (xw = this.session) || void 0 === xw ? void 0 : xw.playerDbId) && void 0 !== dw ? dw : null), this.boundId = ww, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Mw, (ww => {
          var dw;
          null === (dw = ww.onCreate) || void 0 === dw || dw.call(ww, this.clientApi)
        }));
        const nw = this.generation;
        setTimeout((() => {
          if (nw !== this.generation) return;
          (0, Aw.g)((ww => this.tables.getClientOption(ww))) && hv(this.tables)
        }), 0)
      }
      chunkSlot(ww, dw, xw, sw, Kw, ow) {
        const vw = this.chunks.apply(ww, dw, xw, sw, Kw, ow);
        "arrived" === vw ? (0, jw.e)() : "reset" === vw && (0, jw.b)()
      }
      entityAdded(ww) {
        var dw;
        this.entityInfo.stale(ww), null === (dw = this.options.replayEntities) || void 0 === dw || dw.entityAdded(ww)
      }
      entityInfoChanged(ww) {
        var dw;
        this.entityInfo.stale(ww), null === (dw = this.options.replayEntities) || void 0 === dw || dw.entityInfoChanged(ww)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ww = performance.now();
          this.round(this.tickers, mO), (0, Jv.e)(performance.now() - ww)
        }
      }
      afterWalk(ww) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const dw = this.options.replayEntities;
        dw && this.guard((() => {
          this.entityInfoWatch.want(mv, dw.wantsWatch), dw.flush(this.entityInfoWatch.on)
        }));
        const xw = this.api.apiView,
          sw = nw.u.frameMs(xw, 0);
        Gv.o.frame(sw, nw.u.heading(xw, 0), nw.u.pitch(xw, 0), Gv.i[ww]);
        const Kw = (0, Jv.j)(ww, sw);
        if (null !== Kw) {
          const ww = this.renderFrame;
          this.guard((() => {
            (0, Vv.d)().turnDamageIndicators(ww.cameraHeading), (0, Vv.d)().turnSoundCues(ww.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Kw)
          })), this.round(this.renderers, (dw => {
            dw.onAfterRender(Kw, ww)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Kw)
        } catch (vw) {
          this.report(vw)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const ow = this.ticks;
        this.ticks = 0, (0, Jv.i)(ow, ww, Kw, this.report)
      }
      entityRemoved(ww) {
        this.live.despawned(ww), this.entityInfo.removed(ww)
      }
      ackEventOverflow() {
        const ww = this.api.apiView,
          dw = nw.u.eventOverflowGen(ww, 0),
          xw = dw - this.overflowGen >>> 0;
        if (0 === xw && !this.resyncOwed) return;
        this.overflowGen = dw;
        const sw = nw.u.eventOverflowMask(ww, 0),
          Kw = this.cmd;
        0 === sw || null === Kw || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, nw.He)(Kw, 0, sw);
        const ow = this.options.onEventOverflow;
        0 !== xw && ow && this.guard((() => {
          ow(sw, xw)
        }))
      }
      gameCall(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        if (ww === nw.pc.Director) try {
          return this.scriptedCamera.call(dw, xw, sw, Kw, ow, vw)
        } catch (Sw) {
          return this.report(Sw), nw.tb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ww === nw.pc.AltVeto ? nw.g.Allow : 0;
        try {
          return this.callGames(ww, dw, xw, sw, Kw, ow, vw, Ow)
        } catch (Sw) {
          throw (0, Mw.i)(Sw) && (this.fault = Sw), Sw
        }
      }
      takeFault() {
        const ww = this.fault;
        return this.fault = void 0, ww
      }
      callGames(ww, dw, xw, sw, Kw, ow, vw, Ow) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Ww
        } = this.options, Sw = String(this.boundId);
        switch (ww) {
          case nw.pc.AltVeto:
          case nw.pc.AltAction: {
            const Ow = 0 !== vw,
              [Cw, Hw, bw] = Ow ? [dw, xw, sw] : [void 0, void 0, void 0],
              mw = Ow ? Ww.nameOfId(Kw) : "Air",
              Dw = bO(ow);
            if (ww === nw.pc.AltAction) return this.first((ww => {
              var dw;
              return null === (dw = ww.onPlayerAltAction) || void 0 === dw ? void 0 : dw.call(ww, Sw, Cw, Hw, bw, mw, Dw)
            })), 0;
            const Yw = this.first((ww => {
              var dw;
              return null === (dw = ww.onPlayerAttemptAltAction) || void 0 === dw ? void 0 : dw.call(ww, Sw, Cw, Hw, bw, mw, Dw)
            }));
            return "preventAction" === Yw ? nw.g.Prevent : "preventPlacement" === Yw ? nw.g.PreventPlacement : nw.g.Allow
          }
          case nw.pc.Click: {
            const ww = Ow,
              Cw = 0 !== (ww & nw.Z.Alt),
              Hw = 0 !== (ww & nw.Z.HasPos),
              bw = Hw ? Ww.nameOfId(Kw) : "Air",
              [mw, Dw, Yw] = Hw ? [dw, xw, sw] : [null, null, null],
              tw = bO(ow),
              Mw = 0 !== (ww & nw.Z.Up),
              Vw = bO(vw);
            if (0 === (ww & nw.Z.AttackOnly) && this.first((ww => {
                var dw, xw;
                return Mw ? null === (dw = ww.onPlayerClickUp) || void 0 === dw ? void 0 : dw.call(ww, Sw, Cw, mw, Dw, Yw, bw, tw) : null === (xw = ww.onPlayerClick) || void 0 === xw ? void 0 : xw.call(ww, Sw, Cw, mw, Dw, Yw, bw, tw)
              })), !Mw && !Cw && null !== Vw) {
              const ww = this.clientApi.getPositionView(Vw),
                dw = ww ? [ww[0], ww[1], ww[2]] : [0, 0, 0];
              this.first((ww => {
                var xw;
                return null === (xw = ww.onPlayerAttackEntity) || void 0 === xw ? void 0 : xw.call(ww, Sw, Vw, dw)
              }))
            }
            return 0
          }
          case nw.pc.ChangeBlock: {
            const ww = Ww.nameOfId(Kw),
              vw = Ww.nameOfId(ow);
            return this.first((Kw => {
              var ow;
              return null === (ow = Kw.onPlayerChangeBlock) || void 0 === ow ? void 0 : ow.call(Kw, Sw, dw, xw, sw, ww, vw)
            })), 0
          }
          case nw.pc.DropItem: {
            const ww = Ww.nameOfId(dw);
            return this.first((dw => {
              var Kw;
              return null === (Kw = dw.onPlayerDropItem) || void 0 === Kw ? void 0 : Kw.call(dw, Sw, ww, xw, sw)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ww}`)), 0
        }
      }
      changeBlockFail(ww, dw, xw, sw, Kw, ow, vw) {
        const Ow = Kw === nw.fd ? null : vO.decode(this.api.eventBytes(ow, Math.min(Kw, vw)));
        this.failures.push({
          kw: [ww, dw, xw],
          Qw: sw,
          Rw: Ow
        })
      }
      changeBlockFailEnd() {
        const ww = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (dw => {
          var xw;
          null === (xw = dw.onChangeBlockFail) || void 0 === xw || xw.call(dw, ww)
        })), this.Mb("blockChangeRefused", null), this.Mb("EditBoard", {
          pos: null
        }), this.Mb("EditCodeBlock", {
          pos: null,
          canChangePos: null
        }), this.guard((() => {
          ! function(ww, dw) {
            const {
              blockScreen: xw
            } = dw;
            if (null === xw) return;
            const [sw, ow, vw] = xw.pos;
            if (!ww.some((ww => {
                let {
                  kw: dw
                } = ww;
                return dw[0] === sw && dw[1] === ow && dw[2] === vw
              }))) return;
            dw.blockScreen = null;
            const Ow = Kw.f.topDialog();
            (null === Ow || void 0 === Ow ? void 0 : Ow.menu) === xw.menu && Ow.opt === xw.opt && Kw.f.closeDialog()
          }(ww, this.items)
        }))
      }
      inventoryEvent(ww, dw, xw, sw, Kw, ow) {
        ww === nw.Gc.ChestOpened ? this.items.chestOpened(xw, sw, Kw) : ww !== nw.Gc.Synced && ww !== nw.Gc.ChestClosed && ww !== nw.Gc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ww, dw, xw, sw) {
            switch (ww) {
              case nw.Gc.Synced:
                Ww.m.Mb("syncedInvenFromServer");
                break;
              case nw.Gc.ChestOpened:
              case nw.Gc.ChestClosed:
                Ww.m.Mb("chestToggleFromServer", ww === nw.Gc.ChestOpened, !0);
                break;
              case nw.Gc.ChestRefreshed:
                Ww.m.Mb("chestRefreshedFromServer");
                break;
              case nw.Gc.EnchantingTable:
                Ww.m.Mb("enchantingTable", {
                  eW: sw,
                  position: xw
                });
                break;
              case nw.Gc.HotbarRequest:
                Ww.m.Mb("setSelectedInventorySlotI", dw, !0);
                break;
              case nw.Gc.Scrolled:
                Ww.m.Mb("ScrollInventorySlot", dw);
                break;
              case nw.Gc.NumberKey:
                Ww.m.Mb("numkeyPressed", dw + 1);
                break;
              case nw.Gc.DropRequested:
                Ww.m.Mb("DropInvenItem", 0 !== dw);
                break;
              default:
                throw new Mw.e(`InventoryEvent of no kind: what ${ww}`)
            }
          }(ww, dw, [xw, sw, Kw], ow)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ww, dw, xw, sw) {
        this.Mb("shotPlayer", {
          playerId: String(ww),
          damage: dw,
          wasCrit: 0 !== sw,
          distance: xw
        })
      }
      localHurt(ww, dw, xw) {
        if (0 === (xw & tw.$b.Watched)) this.Mb("closeShopOnDamaged", null);
        else if (!(0, uw.f)()) return;
        this.guard((() => {
          Ww.m.Mb("damagedByOtherPlayer", {
            fv: null,
            direction: Number.isNaN(dw) ? null : dw,
            zv: ww
          })
        }))
      }
      attackHit(ww, dw, xw, sw, Kw) {
        this.guard((() => {
          Ww.m.Mb("yourAttackHit", {
            Ov: sw,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ww, dw, xw]),
            hitSelf: Kw
          })
        }))
      }
      physicsType(ww) {
        this.localPhysicsType = ww, this.Mb("PlayerPhysicsTypeUpdate", ww)
      }
      vehicleEffect(ww, dw, xw, sw, Kw) {
        this.guard((() => {
          ww === tw.fe.UPDATE ? (0, rw.i)(dw, {
            icon: xw,
            level: sw,
            displayName: null,
            durationMs: Kw
          }) : qw.e.remove(dw)
        }))
      }
      zoomChanged(ww) {
        this.zoom = ww, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Mb("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Mb("showBottomMessage", oO)
      }
      showZoom() {
        const ww = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ww && this.zoomHeld || (this.zoomUnshown = !1, this.Mb("cameraZoomSet", this.zoom)), this.zoomHeld = ww
      }
      gunHit(ww) {
        this.guard((() => {
          const {
            fv: dw,
            Jv: xw
          } = (0, zv.d)(ev.s, ww);
          Ww.m.Mb("damagedByOtherPlayer", {
            fv: dw,
            direction: xw
          })
        }))
      }
      uiEvent(ww, dw, xw, sw, Kw, ow, vw, Ow) {
        this.guard((() => {
          Iv(ww, dw, [xw, sw, Kw], ow, this.items, this.options.tables, (() => vO.decode(this.api.eventBytes(vw, Ow))))
        }))
      }
      writeAltVeto(ww) {
        const dw = this.cmd;
        if (!dw) return;
        let xw;
        try {
          xw = function(ww, dw) {
            const xw = new Set;
            let sw = !1;
            for (const Kw of ww)
              if (Kw.onPlayerAttemptAltAction) {
                if (sw = !0, !Kw.altVetoBlocks) return {
                  mode: nw.re.All,
                  roots: []
                };
                for (const ww of Kw.altVetoBlocks) xw.add(dw.getMetaInfo(ww).rootId)
              } return sw ? xw.size > nw.Uc ? {
              mode: nw.re.All,
              roots: []
            } : {
              mode: nw.re.Filter,
              roots: [...xw]
            } : {
              mode: nw.re.Off,
              roots: []
            }
          }(ww, this.options.tables)
        } catch (Kw) {
          this.onError(Kw), xw = {
            mode: nw.re.All,
            roots: []
          }
        }
        if (xw.mode === nw.re.Off && !this.vetoSet) return;
        const sw = new Uint8Array(new Uint32Array(xw.roots).buffer);
        (0, nw.Of)(dw, 0, xw.mode, xw.roots.length, sw) ? this.vetoSet = xw.mode !== nw.re.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ww) {
        const dw = this.cmd;
        if (!dw) return;
        const xw = function(ww) {
          let dw = 0;
          for (const xw of ww) xw.onPlayerAltAction && (dw |= 1 << nw.pc.AltAction), (xw.onPlayerClick || xw.onPlayerClickUp || xw.onPlayerAttackEntity) && (dw |= 1 << nw.pc.Click), xw.onPlayerChangeBlock && (dw |= 1 << nw.pc.ChangeBlock), xw.onPlayerDropItem && (dw |= 1 << nw.pc.DropItem);
          return dw
        }(ww);
        (0 !== xw || this.hooksSet) && ((0, nw.Xf)(dw, 0, xw) ? this.hooksSet = 0 !== xw : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ww = this.cmd;
        ww && !this.stopped() && this.customButtons.write(ww)
      }
      writePromptWatch() {
        const ww = this.cmd,
          dw = this.promptWatch;
        dw !== this.promptWatchSent && ww && !this.stopped() && (0, nw.vg)(ww, 0, CO[dw]) && (this.promptWatchSent = dw)
      }
      writePublicLobby(ww) {
        const dw = this.cmd;
        dw && ww !== this.writtenPublicLobby && ((0, nw.ig)(dw, 0, ww ? 1 : 0) ? this.writtenPublicLobby = ww : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ww) {
        const dw = this.cmd;
        dw && ((0, nw.ag)(dw, 0, null === ww ? 0 : 1, null === ww ? WO : OO.encode(ww)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ww) {
        const dw = this.generation;
        for (const sw of this.owners) {
          if (dw !== this.generation) break;
          try {
            const dw = ww(sw);
            if (void 0 !== dw) return dw
          } catch (xw) {
            this.report(xw)
          }
        }
      }
      Mb(ww, dw) {
        this.guard((() => {
          Ww.m.Mb(ww, dw)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ww) {
          this.report(ww)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ww) {
          this.report(ww)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = iw.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ww = this.owners;
        let dw;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (sw) {
          dw = sw
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (sw) {
          dw ??= sw
        }
        this.round(ww, DO, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (sw) {
          dw ??= sw
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (sw) {
          dw ??= sw
        }
        const xw = this.options.onSessionEnd;
        if (xw) try {
          xw()
        } catch (sw) {
          this.onError(sw)
        }
        void 0 !== dw && this.report(dw)
      }
      round(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const sw = this.generation;
        for (const ow of ww) {
          if (sw !== this.generation) break;
          try {
            dw(ow)
          } catch (Kw) {
            xw ? this.onError(Kw) : this.report(Kw)
          }
        }
      }
      guard(ww) {
        try {
          ww()
        } catch (dw) {
          this.report(dw)
        }
      }
    }

    function bO(ww) {
      return ww === nw.jd ? null : String(ww)
    }

    function mO(ww) {
      ww.rb(tw.Xd)
    }

    function DO(ww) {
      var dw;
      null === (dw = ww.onClose) || void 0 === dw || dw.call(ww)
    }

    function YO(ww, dw) {
      ww.watch((() => {
        const xw = function(ww) {
          const dw = [],
            xw = Math.min(pv, ww.length);
          for (let Kw = 0; Kw < xw; Kw++) {
            var sw;
            const xw = null === (sw = ww.slot(Kw)) || void 0 === sw ? void 0 : sw.typeObj,
              ow = xw ? (0, fv.gunTypeOf)(xw.id) : void 0;
            void 0 !== ow && dw.push(IK[ow])
          }
          return dw
        }(ww);
        xw.length > 0 && (dw.preload(xw.flatMap((ww => eK(ww)))), dw.preload(eK(NK)))
      }))
    }
    const tO = "lavaEnter",
      cO = "lavaExit",
      MO = "lavaPop",
      nO = [tO, cO, MO];
    const VO = [...nO, ...hK];
    var IO = xw(14136),
      NO = xw(39610),
      PO = xw(14125),
      yO = xw(14120);

    function EO(ww) {
      const dw = (0, NO.countDecodesAs)(new SK.Howl({
          src: [...(0, PO.q)(ww).src],
          pool: 15,
          preload: !1
        }), "sound"),
        xw = dw.load.bind(dw);
      return dw.load = () => (dw._preload = !0, (0, yO.g)(ww), xw()), dw
    }

    function fO(ww, dw, xw) {
      const sw = ww.listener;
      if (sw.positionX) JO(sw.positionX, dw, xw, 0), JO(sw.positionY, dw, xw, 1), JO(sw.positionZ, dw, xw, 2), JO(sw.forwardX, dw, xw, 3), JO(sw.forwardY, dw, xw, 4), JO(sw.forwardZ, dw, xw, 5), JO(sw.upX, dw, xw, 6), JO(sw.upY, dw, xw, 7), JO(sw.upZ, dw, xw, 8);
      else {
        let ww = !1;
        for (let sw = 0; sw < 9; sw++) ww ||= dw[sw] !== xw[sw];
        ww && (sw.setPosition(dw[0], dw[1], dw[2]), sw.setOrientation(dw[3], dw[4], dw[5], dw[6], dw[7], dw[8]), xw.set(dw))
      }
    }

    function JO(ww, dw, xw, sw) {
      dw[sw] !== xw[sw] && (ww.value = dw[sw], xw[sw] = dw[sw])
    }
    class pO {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ww) {
        this.pose.set(ww);
        const dw = SK.Howler.ctx;
        return !!dw && (dw !== this.watchedCtx && (this.watchedCtx = dw, this.written.fill(Number.NaN), dw.addEventListener("statechange", (() => {
          "running" === dw.state && fO(dw, this.pose, this.written)
        }))), "running" === dw.state && fO(dw, ww, this.written), !0)
      }
      muffle(ww) {
        (0, tK.j)(ww)
      }
      muffleSound(ww, dw, xw) {
        ! function(ww, dw, xw) {
          var sw;
          const Kw = ww,
            ow = Kw._webAudio ? null === (sw = Kw._soundById(dw)) || void 0 === sw ? void 0 : sw._node : void 0,
            {
              ctx: vw,
              masterGain: Ow
            } = SK.howlerOutput;
          if (!ow || !vw || !Ow) return;
          const Ww = mK.get(ow);
          if ((null === Ww || void 0 === Ww ? void 0 : Ww.id) === dw && Ww.muffle === xw) return;
          if (Ww && DK(ow, Ww), null === xw) return;
          const Sw = YK(vw, Ow, xw);
          ow.disconnect(Ow), ow.connect(Sw);
          const Cw = () => {
            const ww = mK.get(ow);
            (null === ww || void 0 === ww ? void 0 : ww.id) === dw && DK(ow, ww)
          };
          mK.set(ow, {
            howl: Kw,
            id: dw,
            muffle: xw,
            restore: Cw,
            input: Sw,
            masterGain: Ow
          }), Kw.once("stop", Cw, dw), Kw.loop(dw) || Kw.once("end", Cw, dw)
        }(ww, dw, xw)
      }
    }
    var TO = xw(4786);
    class UO {
      constructor(ww) {
        this.screen = ww, this.hidesHud = !1
      }
      show(ww, dw) {
        this.screen.setFade(ww.colour, ww.alpha), this.screen.setLetterbox(!0 === dw.letterbox, ww.alpha < 1), this.setHudHidden(!0 === dw.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ww) {
        this.hidesHud !== ww && (this.hidesHud = ww, Bs.c.set({
          isUiHiddenByCamera: ww
        }))
      }
    }
    let iO = null,
      aO = null;

    function AO() {
      return null === iO && (iO = document.createElement("div"), iO.className = "WasmCameraLayer", iO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(iO)), iO
    }

    function jO() {
      return aO ??= new UO(new TO.f(AO)), aO
    }

    function hO() {
      var ww;
      null === (ww = aO) || void 0 === ww || ww.clear(), qO(null)
    }

    function qO(ww) {
      Bs.c.get("scriptedCameraFacing") !== ww && Bs.c.set({
        scriptedCameraFacing: ww
      })
    }
    var uO = xw(10508),
      rO = xw(10431),
      lO = xw(44519),
      kO = xw(44894),
      QO = xw(6864);
    const RO = Object.entries(nw.lc).reduce(((ww, dw) => {
      let [xw, sw] = dw;
      return ww[sw] = xw, ww
    }), []);

    function zO(ww, dw) {
      var xw;
      return 0 !== ((null !== (xw = ww.itemFlags[dw]) && void 0 !== xw ? xw : 0) & nw.Ic.Stackable)
    }
    const eO = /^(0|[1-9][0-9]*)$/,
      GO = {
        displayName: (ww, dw) => (0, fv.displayNameOf)(dw),
        description: (ww, dw) => (0, fv.descriptionOf)(dw),
        type: (ww, dw) => (0, fv.itemTypeOf)(dw),
        clipSize: (ww, dw) => (0, fv.clipSizeOf)(dw),
        armourReduction: (ww, dw) => (0, fv.armourReductionOf)(dw),
        dashImpulse: (ww, dw) => (0, fv.dashImpulseOf)(dw),
        scopeType: (ww, dw) => (0, fv.scopeTypeOf)(dw),
        stackable: zO,
        harvestType: (ww, dw) => RO[ww.blockHarvestTypes[dw]],
        harvestLevel: (ww, dw) => {
          const xw = ww.blockHarvestLevels[dw];
          return xw === nw.Nc ? void 0 : xw
        },
        harvests: (ww, dw) => {
          var xw;
          const sw = null !== (xw = ww.itemHarvests[dw]) && void 0 !== xw ? xw : 0;
          return 0 !== sw ? RO[sw] : void 0 === (0, fv.harvestsNullLevelOf)(dw) ? void 0 : null
        },
        level: (ww, dw) => {
          var xw, sw;
          const Kw = null !== (xw = ww.itemLevels[dw]) && void 0 !== xw ? xw : nw.Nc;
          return Kw !== nw.Nc ? Kw : null !== (sw = (0, fv.harvestsNullLevelOf)(dw)) && void 0 !== sw ? sw : void 0
        }
      };

    function FO(ww, dw, xw) {
      return XO(new Uint8Array(Math.floor(ww.length / dw)), ww, dw, xw)
    }

    function ZO(ww, dw, xw) {
      return XO(new Uint16Array(Math.floor(ww.length / dw)), ww, dw, xw)
    }

    function XO(ww, dw, xw, sw) {
      const Kw = new DataView(dw.buffer, dw.byteOffset, dw.byteLength);
      for (let ow = 0; ow < ww.length; ow++) ww[ow] = sw(Kw, ow * xw);
      return ww
    }
    class BO {
      constructor(ww, dw) {
        this.options = dw, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ww => {
          const dw = this.idOf(ww);
          if (void 0 === dw) throw new Error(`No item is named ${ww}, an item's root`);
          return dw
        };
        const xw = dw => {
            const xw = dw();
            return new Uint8Array(ww.memory().buffer, ww.scratch(), xw).slice()
          },
          sw = (new TextDecoder).decode(xw((() => ww.queries.itemNames()))).split("\n"),
          Kw = xw((() => ww.queries.blockProps())),
          ow = xw((() => ww.queries.itemProps()));
        this.props = {
          blockFlags: FO(Kw, nw.F.BYTES, nw.F.flags),
          blockHarvestTypes: FO(Kw, nw.F.BYTES, nw.F.harvestType),
          blockHarvestLevels: FO(Kw, nw.F.BYTES, nw.F.harvestLevel),
          blockAttachedTops: ZO(Kw, nw.F.BYTES, nw.F.attachedTop),
          itemFlags: FO(ow, nw.Kc.BYTES, nw.Kc.flags),
          itemHarvests: FO(ow, nw.Kc.BYTES, nw.Kc.harvests),
          itemLevels: FO(ow, nw.Kc.BYTES, nw.Kc.level)
        }, (0, QO.j)(Object.freeze(sw)), (0, kO.h)()
      }
      idOf(ww) {
        if ("number" === typeof ww) return void 0 === (0, QO.e)(ww) ? void 0 : ww;
        const dw = (0, QO.d)(ww);
        return void 0 === dw && eO.test(ww) ? void 0 === (0, QO.e)(+ww) ? void 0 : +ww : dw
      }
      getMetaInfo(ww) {
        if (!ww || ww === uO.c) return uO.f;
        const dw = this.idOf(ww);
        if (void 0 === dw) throw new Error(`Item ${ww} not found in registry`);
        return this.metaOf(dw)
      }
      blockRootId(ww) {
        return 0 !== ww && void 0 !== (0, QO.e)(ww) ? this.metaOf(ww).rootId : ww
      }
      metaOf(ww) {
        return this.metas[ww] ??= (0, rO.j)((0, QO.e)(ww), ww, this.rootIdOf, (0, fv.rootMetaDescOf)(ww))
      }
      getItemId(ww) {
        if (!ww || ww === uO.c) return 0;
        const dw = this.idOf(ww);
        if (void 0 === dw) throw new Error(`Invalid block name. You sent ${ww}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return dw
      }
      getItemName(ww) {
        if (!ww || ww === uO.c) return uO.c;
        const dw = this.idOf(ww);
        if (void 0 === dw) throw new Error(`Item ${ww} not found in registry`);
        return (0, QO.e)(dw)
      }
      blockNameToBlockId(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ww === uO.c) return 0;
        let xw = this.idOf(ww);
        if (void 0 === xw || !this.isBlockId(xw)) {
          const dw = ww.indexOf("|"),
            sw = dw > 0 ? (0, QO.d)(ww.slice(0, dw)) : void 0;
          xw = void 0 !== sw && this.isBlockId(sw) && (0, fv.rootMetaDescOf)(sw) === ww ? sw : void 0
        }
        if (void 0 !== xw) return xw;
        if (!dw) throw new Error(`Invalid block name. You sent ${ww}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ww) {
        return ww > 0 && ww < this.props.blockFlags.length
      }
      nameOfId(ww) {
        return 0 !== ww && (0, QO.e)(ww) || uO.c
      }
      itemType(ww) {
        const dw = ww ? this.idOf(ww) : void 0;
        if (!dw) return null;
        let xw = this.types.get(dw);
        return void 0 === xw && (xw = Object.freeze({
          id: dw,
          name: (0, QO.e)(dw),
          meta: this.getMetaInfo(dw),
          stackable: zO(this.props, dw),
          type: (0, fv.itemTypeNameOf)(dw),
          clipSize: (0, fv.clipSizeOf)(dw),
          scopeType: (0, fv.scopeTypeOf)(dw),
          showsAimingUi: (0, fv.showsAimingUi)(dw)
        }), this.types.set(dw, xw)), xw
      }
      getItemStat(ww, dw) {
        if (lO.b.has(dw)) {
          const xw = "minChargeStateToUse" === dw ? this.getMetaInfo(ww).rootName : this.getItemName(ww),
            sw = this.options.get((0, lO.f)(xw, dw));
          if (null !== sw && void 0 !== sw) return sw
        }
        return this.defaultStat(ww, dw, this.statOf(dw))
      }
      getDisplayName(ww) {
        return this.getItemStat(ww, "displayName")
      }
      getDefaultItemStat(ww, dw) {
        return this.defaultStat(ww, dw, this.statOf(dw))
      }
      statOf(ww) {
        const dw = GO[ww];
        return void 0 === dw && function(ww, dw) {
          throw new Error(`ClientApi.${ww} is not available yet in the wasm client (${dw})`)
        }(`getItemStat("${ww}")`, `a table of the stat: the wasm client answers ${Object.keys(GO).join(", ")}`), dw
      }
      defaultStat(ww, dw, xw) {
        const sw = this.idOf(ww),
          Kw = void 0 === sw ? void 0 : xw(this.props, sw);
        return null !== Kw && void 0 !== Kw || "displayName" !== dw ? Kw : this.getItemName(ww)
      }
      getClientOption(ww) {
        return this.options.get(ww)
      }
      getGunStats(ww) {
        return this.getClientOption(`${ww}GunStats`)
      }
      watchClientOption(ww, dw) {
        return this.options.subscribe(ww, dw)
      }
      isSolidBlockId(ww) {
        var dw;
        return 0 !== ((null !== (dw = this.props.blockFlags[ww]) && void 0 !== dw ? dw : 0) & nw.B.Solid)
      }
      isStackableId(ww) {
        return zO(this.props, ww)
      }
      isFluidBlockId(ww) {
        var dw;
        return 0 !== ((null !== (dw = this.props.blockFlags[ww]) && void 0 !== dw ? dw : 0) & nw.B.Fluid)
      }
      canPlaceOverBlockId(ww) {
        var dw;
        return 0 !== ((null !== (dw = this.props.blockFlags[ww]) && void 0 !== dw ? dw : 0) & nw.B.PlaceOver)
      }
      attachedTopOf(ww) {
        var dw;
        return null !== (dw = this.props.blockAttachedTops[ww]) && void 0 !== dw ? dw : 0
      }
      isDroplessBlockId(ww) {
        return (0, fv.dropsNothing)(ww)
      }
    }

    function LO(ww, dw) {
      const xw = new Map;
      return (sw, Kw) => {
        const ow = dw.idOf(sw),
          vw = void 0 === ow ? null : (sw => {
            let Kw = xw.get(sw);
            if (void 0 === Kw) {
              const ow = ww.queries.salvageRecipe(sw),
                vw = new DataView(ww.memory().buffer, ww.scratch(), ow),
                Ow = [];
              for (let ww = 0; ww + nw.he.BYTES <= ow; ww += nw.he.BYTES) Ow.push(Object.freeze({
                item: dw.nameOfId(nw.he.item(vw, ww)),
                amt: nw.he.amount(vw, ww)
              }));
              Kw = 0 === Ow.length ? null : Object.freeze(Ow), xw.set(sw, Kw)
            }
            return Kw
          })(ow);
        if (null === vw || void 0 === Kw) return vw;
        const Ow = Kw <= 0 ? 1 : Kw;
        return vw.map((ww => {
          let {
            item: dw,
            amt: xw
          } = ww;
          return {
            item: dw,
            amt: xw * Ow
          }
        }))
      }
    }
    var gO = xw(42415),
      wW = xw(1693),
      dW = xw(39845),
      xW = xw(10813),
      sW = xw(10795),
      KW = xw(42768),
      oW = xw(1254),
      vW = xw(6551),
      OW = xw(43340),
      WW = xw(54733);
    const SW = -1,
      CW = new Uint8Array(0),
      HW = new TextEncoder;

    function bW(ww) {
      if (null === ww) return null;
      const dw = HW.encode(ww);
      return dw.byteLength < tw.$c ? dw : dw.subarray(0, tw.$c - 1)
    }
    class mW {
      constructor(ww) {
        this.deps = ww, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = SW, this.keyframesSettled = !1, this.reloadFrom = SW
      }
      reloadKeyframes() {
        var ww, dw;
        this.keyframesVersion = SW, this.reloadFrom = null !== (ww = null === (dw = this.view()) || void 0 === dw ? void 0 : dw.version) && void 0 !== ww ? ww : SW
      }
      setPlayback(ww) {
        const dw = 1 === this.deps.core.nww(ww);
        return dw && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = SW, this.reloadFrom = SW), dw
      }
      async open(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const sw = await this.deps.replay.open(ww, dw, xw);
        return "opening" === sw && (this.reloadKeyframes(), this.deps.recorder.prefetch()), sw
      }
      follow(ww) {
        this.deps.replay.follow(ww)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ww)), dw)
      }
      setSpeed(ww) {
        this.deps.replay.setSpeed(ww)
      }
      setCameraMode(ww) {
        this.deps.replay.setCameraMode(WW.c.indexOf(ww))
      }
      view() {
        var ww;
        const dw = nw.u.replayViewPtr(this.deps.apiView(), 0);
        if (0 === dw) return this.lastView = null, null;
        const xw = new DataView(this.deps.buffer(), dw, nw.be.BYTES),
          sw = nw.be.version(xw, 0),
          Kw = this.lastView;
        if (null !== Kw && Kw.version === sw) return Kw;
        const ow = nw.be.markIn(xw, 0),
          vw = {
            version: sw,
            state: nw.be.state(xw, 0),
            cameraMode: null !== (ww = WW.c[nw.be.cameraMode(xw, 0)]) && void 0 !== ww ? ww : "recording",
            rb: nw.be.rb(xw, 0),
            totalTicks: nw.be.totalTicks(xw, 0),
            speed: nw.be.speed(xw, 0),
            mark: ow === nw.$d ? null : {
              inTick: ow,
              outTick: nw.be.markOut(xw, 0)
            },
            editVersion: nw.be.editVersion(xw, 0)
          };
        return this.lastView = vw, vw
      }
      keyframes() {
        const ww = this.view();
        if (null === ww) return [];
        ww.version !== this.reloadFrom && (this.reloadFrom = SW);
        const dw = this.reloadFrom === SW && ww.state !== tw.Hd.Cropping && ww.state !== tw.Hd.None,
          xw = dw ? ww.editVersion : ww.version;
        if (xw === this.keyframesVersion && dw === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: sw
        } = this.deps, Kw = sw.xww(), ow = sw.ED(), vw = [];
        if (0 !== ow && Kw > 0) {
          const ww = new DataView(this.deps.buffer(), ow, Kw * tw.Nc);
          for (let dw = 0; dw < Kw; dw++) {
            const xw = dw * tw.Nc,
              sw = dw => ww.getFloat64(xw + dw, !0);
            vw.push({
              rb: ww.getUint32(xw + tw.Zc, !0),
              position: [sw(tw.Yc), sw(tw.Yc + 8), sw(tw.Yc + 16)],
              direction: [sw(tw.Rc), sw(tw.Rc + 8), sw(tw.Rc + 16)],
              easing: [sw(tw.Vc), sw(tw.Vc + 8), sw(tw.Vc + 16), sw(tw.Vc + 24)]
            })
          }
        }
        return this.keyframesVersion = xw, this.keyframesSettled = dw, this.lastKeyframes = vw, vw
      }
      addKeyframe() {
        const ww = this.deps.apiView(),
          dw = [nw.u.eye(ww, 0, 0), nw.u.eye(ww, 0, 1), nw.u.eye(ww, 0, 2)];
        return this.deps.replay.addKeyframe(dw, function(ww, dw) {
          const xw = Math.cos(dw);
          return [xw * Math.sin(ww), -Math.sin(dw), xw * Math.cos(ww)]
        }(nw.u.heading(ww, 0), nw.u.pitch(ww, 0)))
      }
      setKeyframe(ww) {
        return this.deps.replay.setKeyframe(ww.rb, Float64Array.from([...ww.position, ...ww.direction, ...ww.easing]))
      }
      moveKeyframe(ww, dw) {
        return this.deps.replay.moveKeyframe(ww, dw)
      }
      deleteKeyframes(ww, dw) {
        return this.deps.replay.deleteKeyframes(ww, dw)
      }
      setMark(ww) {
        var dw, xw;
        return this.deps.replay.setMark(null !== (dw = null === ww || void 0 === ww ? void 0 : ww.inTick) && void 0 !== dw ? dw : -1, null !== (xw = null === ww || void 0 === ww ? void 0 : ww.outTick) && void 0 !== xw ? xw : -1)
      }
      crop(ww, dw) {
        const xw = this.deps.replay.crop(ww, dw);
        return xw && this.reloadKeyframes(), xw
      }
      save(ww) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ww)
      }
      recorderControl(ww) {
        this.deps.recorder.control(ww)
      }
      recorderPrefs(ww, dw) {
        this.deps.recorder.prefs(ww, dw)
      }
      recorderOption(ww, dw) {
        const xw = this.deps.cmd();
        return null !== xw && (0, nw.Cf)(xw, 0, ww, null === dw ? CW : HW.encode(dw))
      }
      recordFlyingText(ww, dw, xw, sw) {
        const Kw = this.deps.cmd(),
          ow = Math.max(0, Math.min(4294967295, Math.round(sw)));
        return null !== Kw && (0, nw.Af)(Kw, 0, dw, xw, ow, HW.encode(ww))
      }
      recordPlayerKilled(ww, dw, xw, sw) {
        const Kw = this.deps.cmd();
        return null !== Kw && (0, nw.Ef)(Kw, 0, ww, dw, Math.max(0, xw), HW.encode(sw))
      }
      recordKillfeed(ww, dw, xw) {
        var sw, Kw;
        const ow = this.deps.cmd(),
          vw = function(ww) {
            const dw = ww.reduce(((ww, dw) => {
                var xw;
                return ww + tv.Zb + (null !== (xw = null === dw || void 0 === dw ? void 0 : dw.byteLength) && void 0 !== xw ? xw : 0)
              }), 0),
              xw = new Uint8Array(dw),
              sw = new DataView(xw.buffer);
            let Kw = 0;
            for (const vw of ww) {
              var ow;
              sw.setUint16(Kw, null !== (ow = null === vw || void 0 === vw ? void 0 : vw.byteLength) && void 0 !== ow ? ow : tw.$c, !0), Kw += tv.Zb, null !== vw && (xw.set(vw, Kw), Kw += vw.byteLength)
            }
            return xw
          }([bW(ww.name), bW(ww.colour), bW(dw.name), bW(dw.colour), bW(xw)]);
        return null !== ow && (0, nw.Bf)(ow, 0, null !== (sw = ww.id) && void 0 !== sw ? sw : nw.nd, null !== (Kw = dw.id) && void 0 !== Kw ? Kw : nw.nd, vw)
      }
      recorderSession(ww, dw) {
        this.deps.recorder.session({
          session: dw,
          lobbyType: ww.lobbyType,
          game: ww.gameNameWithVariation,
          lobby: ww.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.I5()
      }
      filePartDone(ww, dw) {
        this.deps.recorder.filePartDone(ww, dw)
      }
      fileDone(ww) {
        this.deps.recorder.fileDone(ww)
      }
    }
    const DW = -2147483648;
    class YW {
      constructor(ww) {
        var dw;
        this.deps = ww, this.state = Ev.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (dw = ww.now) && void 0 !== dw ? dw : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ww, dw, xw;
        return null === (ww = null === (dw = (xw = this.deps).live) || void 0 === dw ? void 0 : dw.call(xw)) || void 0 === ww || ww
      }
      activated(ww) {
        var dw, xw;
        this.live && (this.viewerShown(!0 === (null === (dw = (xw = this.deps).viewerOpen) || void 0 === dw ? void 0 : dw.call(xw))), this.deps.client.recorderSession(ww, (0, WW.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ww, dw;
        this.live && (this.state.recording || !0 !== (null === (ww = (dw = this.deps).viewerOpen) || void 0 === ww ? void 0 : ww.call(dw))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(tw.od.ToggleRecording)) : this.deps.notify(sW.c.appCantSave) : this.deps.notify(sW.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(tw.od.SaveClip) : this.deps.notify(sW.c.appCantSave) : this.deps.notify(sW.c.clippingNotOn)
      }
      viewerShown(ww) {
        this.live && this.deps.client.recorderControl(ww ? tw.od.ViewerOpened : tw.od.ViewerClosed)
      }
      setPrefs(ww, dw) {
        if (this.live) {
          const xw = ww && this.deps.canDownload();
          xw && this.releaseOptions(), this.deps.client.recorderPrefs(xw, dw)
        }
      }
      setAllOptions(ww) {
        var dw;
        this.live && (null === (dw = this.heldOptions) || void 0 === dw || dw.clear(), ww.forEach(((ww, dw) => {
          this.sendOption(dw, ww)
        })))
      }
      setOption(ww, dw) {
        this.live && (this.heldOptions ? this.heldOptions.set(ww, dw) : this.sendOption(ww, dw))
      }
      releaseOptions() {
        const ww = this.heldOptions;
        if (ww) {
          this.heldOptions = null;
          for (const [dw, xw] of ww) this.sendOption(dw, xw)
        }
      }
      sendOption(ww, dw) {
        var xw;
        this.deps.client.recorderOption(ww, void 0 === dw || null === dw ? null : null !== (xw = JSON.stringify(dw)) && void 0 !== xw ? xw : null)
      }
      recordFlyingText(ww, dw, xw, sw) {
        this.live && this.deps.client.recordFlyingText(ww, dw, xw, sw)
      }
      recordPlayerKilled(ww, dw, xw, sw) {
        this.live && this.deps.client.recordPlayerKilled(ww, dw, xw, sw)
      }
      recordKillfeed(ww, dw, xw) {
        this.live && this.deps.client.recordKillfeed(ww, dw, xw)
      }
      rb() {
        let ww = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ww = {
            ...ww,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const dw = Math.floor((this.now() - this.recordingSince) / 1e3);
          dw !== ww.seconds && (ww = {
            ...ww,
            seconds: dw
          })
        }
        this.set(ww)
      }
      onEvent(ww) {
        var dw, xw;
        const {
          notify: sw
        } = this.deps, Kw = sW.c;
        switch (ww.what) {
          case tw.nd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), sw(Kw.recordingStarted);
            break;
          case tw.nd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && sw(Kw.recordingStopped), this.saveState(tw.yd.Recording, "saving");
            break;
          case tw.nd.RecordingDiscarded:
            this.stopRecording(), sw(Kw.recordingDiscarded);
            break;
          case tw.nd.RecordingTurnedOff:
            this.stopRecording(), sw(Kw.recordingTurnedOff);
            break;
          case tw.nd.LimitReached:
            this.deps.canDownload() && sw(Kw.limitReached);
            break;
          case tw.nd.ClipSaved:
            this.saveState(tw.yd.Clip, "saving");
            break;
          case tw.nd.ClipEmpty:
            sw(Kw.clipEmpty);
            break;
          case tw.nd.ClippingNotOn:
            sw(Kw.clippingNotOn);
            break;
          case tw.nd.Disallowed:
            sw(Kw.disallowed);
            break;
          case tw.nd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case tw.nd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case tw.nd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case tw.nd.SaveBusy:
            null === (dw = (xw = this.deps).onSaveState) || void 0 === dw || dw.call(xw, ww.kind, "busy"), sw(Kw.saveBusy);
            break;
          case tw.nd.CloseViewerFirst:
            sw(Kw.closeViewerFirst)
        }
      }
      fileReady(ww, dw) {
        if (!this.deps.canDownload()) return this.saveState(ww, "failed"), void this.deps.notify(sW.c.appCantSave);
        this.deps.download(dw), this.saveState(ww, "done"), this.deps.notify(ww === tw.yd.Clip ? sW.c.clipSaved : sW.c.recordingSaved)
      }
      failed(ww) {
        this.saveState(ww, "failed"), this.deps.notify(ww === tw.yd.Clip ? sW.c.clipFailed : sW.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Ev.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ww, dw) {
        var xw, sw;
        null === (xw = (sw = this.deps).onSaveState) || void 0 === xw || xw.call(sw, ww, dw)
      }
      set(ww) {
        ww !== this.state && (this.state = ww, this.deps.onState(ww))
      }
    }
    const tW = new TextDecoder;

    function cW(ww, dw, xw, sw) {
      const Kw = [];
      for (let ow = 0; ow < sw; ow++) {
        if (dw + tv.Zb > xw) return null;
        const sw = ww.getUint16(dw, !0);
        if (dw += tv.Zb, sw !== tw.$c) {
          if (dw + sw > xw) return null;
          Kw.push(tW.decode(new Uint8Array(ww.buffer, ww.byteOffset + dw, sw))), dw += sw
        } else Kw.push(null)
      }
      return dw === xw ? Kw : null
    }

    function MW(ww, dw) {
      let xw = new DataView(new ArrayBuffer(0)),
        sw = !0;
      const Kw = {
        replayFailed: (dw, xw, sw) => {
          ww.replayFailed({
            reason: dw,
            code: xw,
            version: sw
          })
        },
        replayOption: (dw, Kw, ow, vw) => {
          const Ow = function(ww, dw, xw, sw) {
            switch (dw) {
              case tw.Cd.Cleared:
                return 0 === sw ? null : void 0;
              case tw.Cd.Text:
                return tW.decode(new Uint8Array(ww.buffer, ww.byteOffset + xw, sw));
              case tw.Cd.Int:
                return sw === Int32Array.BYTES_PER_ELEMENT ? ww.getInt32(xw, !0) : void 0;
              case tw.Cd.Double:
                return sw === Float64Array.BYTES_PER_ELEMENT ? ww.getFloat64(xw, !0) : void 0;
              default:
                return
            }
          }(xw, Kw, ow, vw);
          void 0 !== Ow ? ww.replayOption({
            key: dw,
            value: Ow
          }) : sw = !1
        },
        replayUiEvent: (dw, Kw, ow, vw, Ow, Ww) => {
          const Sw = function(ww, dw, xw, sw, Kw, ow, vw) {
            const Ow = ow + vw;
            switch (dw) {
              case tw.Gd.FlyingText: {
                const vw = cW(ww, ow, Ow, 1);
                return null !== vw && null !== vw[0] ? {
                  what: dw,
                  Ds: xw,
                  bs: sw,
                  angle: Kw,
                  contentJson: vw[0]
                } : null
              }
              case tw.Gd.PlayerKilled: {
                const sw = cW(ww, ow, Ow, 3);
                return sw ? {
                  what: dw,
                  killstreak: xw,
                  dead: sw[0],
                  killer: sw[1],
                  withItem: sw[2]
                } : null
              }
              case tw.Gd.Killfeed: {
                const xw = cW(ww, ow, Ow, 7);
                return xw ? {
                  what: dw,
                  killerId: xw[0],
                  killerName: xw[1],
                  killerColour: xw[2],
                  victimId: xw[3],
                  victimName: xw[4],
                  victimColour: xw[5],
                  withItem: xw[6]
                } : null
              }
              default:
                return null
            }
          }(xw, dw, Kw, ow, vw, Ow, Ww);
          null !== Sw ? ww.replayUiEvent(Sw) : sw = !1
        },
        replayFilePart: (xw, Kw, ow, vw) => {
          const Ow = dw();
          ow + vw > Ow.byteLength ? sw = !1 : ww.filePart(xw, Kw, new Uint8Array(Ow, ow, vw).slice())
        },
        replayFileReady: (dw, xw, sw, Kw) => {
          ww.fileReady({
            save: dw,
            kind: xw,
            parts: sw,
            bytes: Kw
          })
        },
        recorderEvent: (dw, xw, sw) => {
          ww.recorderEvent({
            what: dw,
            kind: xw,
            save: sw
          })
        },
        replayOpened: (dw, sw, Kw) => {
          ww.replayOpened(tW.decode(new Uint8Array(xw.buffer, xw.byteOffset + sw, Kw)))
        }
      };
      return (ww, dw, ow, vw) => !(ww < tw.nb.ReplayFailed || ww > tw.nb.RecorderEvent) && (xw = dw, sw = !0, (0, nw.te)(ww, dw, ow, vw, Kw) && sw)
    }

    function nW(ww) {
      let dw = null;
      const xw = MW(ww, (() => {
        if (null === dw) throw new Error("a recorder event read outside recorderEventReader's call");
        return dw.buffer
      }));
      return (ww, sw) => {
        dw = sw;
        try {
          ! function(ww, dw) {
            const xw = ww.slice(),
              sw = new DataView(xw.buffer);
            for (let Kw = 0; Kw < xw.byteLength;) {
              if (Kw + tw.kb > xw.byteLength) throw new Error(`the recorder module's events end mid-head at ${Kw}`);
              const ww = sw.getUint32(Kw, !0),
                ow = 65535 & ww,
                vw = ww >>> 16,
                Ow = Kw + tw.kb;
              if (Ow + vw > xw.byteLength || !dw(ow, sw, Ow, vw)) throw new Error(`the recorder module wrote a malformed event ${ow} (${vw} bytes) at ${Kw}`);
              Kw = Ow + (0, tw._e)(vw)
            }
          }(ww, xw)
        } finally {
          dw = null
        }
      }
    }
    class VW {
      constructor(ww, dw) {
        this.acks = ww, this.handlers = dw, this.parts = new Map
      }
      onPart(ww, dw, xw) {
        let sw = this.parts.get(ww);
        sw || (sw = [], this.parts.set(ww, sw)), sw[dw] = xw, this.acks.filePartDone(ww, dw)
      }
      onReady(ww) {
        var dw;
        const xw = null !== (dw = this.parts.get(ww.save)) && void 0 !== dw ? dw : [];
        this.parts.delete(ww.save);
        const sw = function(ww, dw, xw) {
          if (ww.length !== dw) return null;
          let sw = 0;
          for (let vw = 0; vw < dw; vw++) {
            if (void 0 === ww[vw]) return null;
            sw += ww[vw].byteLength
          }
          if (sw !== xw) return null;
          if (1 === dw) return ww[0];
          const Kw = new Uint8Array(xw);
          let ow = 0;
          for (const vw of ww) Kw.set(vw, ow), ow += vw.byteLength;
          return Kw
        }(xw, ww.parts, ww.bytes);
        this.acks.fileDone(ww.save), null === sw ? this.handlers.fileIncomplete(ww.save, ww.kind) : this.handlers.fileReady(ww.save, ww.kind, sw)
      }
      onDiscarded(ww) {
        this.parts.delete(ww)
      }
    }

    function IW() {
      return xw.e(86).then((() => xw(65550)))
    }
    class NW {
      constructor(ww) {
        var dw;
        this.deps = ww, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: xw
        } = ww;
        this.recorder = new YW({
          client: xw,
          live: () => {
            var ww;
            return !0 !== (null === (ww = this.viewer) || void 0 === ww ? void 0 : ww.inPlayback)
          },
          viewerOpen: ww.viewerOpen,
          notify: ww.notify,
          download: dw => {
            var xw;
            null === (xw = ww.download) || void 0 === xw || xw.call(ww, dw)
          },
          canDownload: null !== (dw = ww.canDownload) && void 0 !== dw ? dw : () => !0,
          onState: ww.onRecorderState,
          onSaveState: ww.onSaveState
        }), this.parts = new VW(xw, {
          fileReady: (ww, dw, xw) => {
            var sw;
            dw === tw.yd.Edited ? null === (sw = this.viewer) || void 0 === sw || sw.saveDone(xw) : this.recorder.fileReady(dw, xw)
          },
          fileIncomplete: (ww, dw) => {
            this.saveFailed(dw)
          }
        });
        const sw = {
          replayFailed: ww => {
            var dw;
            null === (dw = this.viewer) || void 0 === dw || dw.onFailed(ww)
          },
          replayOption: dw => {
            var xw;
            null === (xw = ww.onReplayOption) || void 0 === xw || xw.call(ww, dw)
          },
          replayUiEvent: dw => {
            var xw;
            null === (xw = ww.onReplayUiEvent) || void 0 === xw || xw.call(ww, dw)
          },
          filePart: (ww, dw, xw) => {
            this.parts.onPart(ww, dw, xw)
          },
          fileReady: ww => {
            this.parts.onReady(ww)
          },
          replayOpened: dw => {
            var xw;
            null === (xw = ww.onReplayOpened) || void 0 === xw || xw.call(ww, dw)
          },
          recorderEvent: ww => {
            var dw;
            switch (ww.what) {
              case tw.nd.FileDiscarded:
                this.parts.onDiscarded(ww.save);
                break;
              case tw.nd.SaveFailed:
                this.saveFailed(ww.kind);
                break;
              case tw.nd.SaveBusy:
                if (null !== (dw = this.viewer) && void 0 !== dw && dw.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(ww);
                break;
              default:
                this.recorder.onEvent(ww)
            }
          }
        };
        this.sink = function(ww, dw) {
          return {
            onReplayEvent: MW(ww, dw)
          }
        }(sw, ww.buffer), this.recorderEvents = nW(sw)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ww;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ww = this.deps.loadViewer) && void 0 !== ww ? ww : IW)().catch((ww => {
          throw this.viewerChunk = null, ww
        })), this.viewerChunk.then((ww => (this.viewer ??= new ww.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ww, dw;
            null === (ww = (dw = this.deps).onViewerChange) || void 0 === ww || ww.call(dw)
          }
        }), this.viewer))))
      }
      activated(ww) {
        this.recorder.activated(ww)
      }
      afterFrame(ww) {
        try {
          ww > 0 && this.recorder.rb()
        } finally {
          var dw;
          null === (dw = this.viewer) || void 0 === dw || dw.afterFrame()
        }
      }
      end() {
        var ww;
        null === (ww = this.viewer) || void 0 === ww || ww.end()
      }
      saveFailed(ww) {
        var dw;
        ww === tw.yd.Edited ? null === (dw = this.viewer) || void 0 === dw || dw.saveFailed(!1) : this.recorder.failed(ww)
      }
    }
    var PW = xw(44471),
      yW = xw(44487),
      EW = xw(8531),
      fW = xw(44695);
    class JW {
      constructor(ww) {
        this.deps = ww, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ww, dw) {
        if (!this.deps.live() || 0 === ww && 0 === dw) return;
        const xw = (0, Tx.o)(0, performance.now()),
          sw = this.deps.dragScale();
        (0, fW.j)((() => {
          (0, Tx.s)(tw.Rb.MouseDown, 0, 0, 0, xw), (0, Tx.s)(tw.Rb.MouseMove, 0, ww * sw, dw * sw, 0), (0, Tx.s)(tw.Rb.MouseUp, 0, 0, 0, xw)
        }))
      }
      move(ww) {
        var dw, xw;
        this.analogue[0] = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.x) && void 0 !== dw ? dw : 0, this.analogue[1] = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.y) && void 0 !== xw ? xw : 0, this.send()
      }
      holdVertical(ww, dw) {
        const xw = "freeCamUp" === ww ? nw.$b.Up : nw.$b.Down;
        this.keys = dw ? this.keys | xw : this.keys & ~xw, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ww = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ww && !(0, nw.Ke)(ww, 0, this.analogue, this.keys)
      }
    }
    var pW = xw(7161),
      TW = xw(1183),
      UW = xw(106),
      iW = xw(13755),
      aW = xw(39792),
      AW = xw(13681),
      jW = xw(6464);

    function hW() {
      const ww = Bs.c.get("clientEscMenuOptions"),
        dw = (0, TW.v)(ww);
      return {
        mouse: (0, UW.isMobile)() ? dw : ww.mouseSensitivity,
        touch: dw,
        fovPercent: (0, TW.n)(ww)
      }
    }

    function qW() {
      const ww = (0, iW.b)(),
        dw = hW().mouse;
      return dw > 0 ? ww / dw : 1
    }

    function uW(ww) {
      const dw = () => {
        ww.setSoundPrefs(Bs.c.get("soundVolume"), Bs.c.get("soundOnFromAd"))
      };
      let xw = null;
      const sw = () => {
        const {
          showFog: dw,
          enableLighting: sw,
          fogChunkDistance: Kw,
          chunkFadeIn: ow
        } = Bs.c.get("clientEscMenuOptions"), vw = {
          showFog: dw,
          lighting: sw,
          fogChunks: Kw,
          chunkFade: ow,
          cellLight: (0, pW.l)("cellLight") ? (0, pW.l)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        xw && (0, tw.Le)(xw) === (0, tw.Le)(vw) && xw.fogChunks === Kw || (xw = vw, ww.setEnvPrefs(xw))
      };
      let Kw = null;
      const ow = () => {
        const dw = function() {
          const ww = Bs.c.get("clientEscMenuOptions");
          return {
            nametagsHidden: Bs.c.get("areNametagsHidden"),
            crouchToggle: ww.crouchIsToggle,
            bhopDisabled: ww.disableBunnyHopping,
            disableBobbing: ww.disableBobbing,
            ezTowering: ww.ezTowering,
            ezBridging: ww.ezBridging,
            showChunkBorders: ww.showChunkBorders,
            touchWalk: !(0, AW.e)(),
            edgeGuard: ww.touchEdgeGuard,
            nametagCutDistance: (0, aW.e)(),
            plainOthers: (0, jW.k)()
          }
        }();
        (0, vw.Zc)(Kw, dw) || (Kw = dw, ww.setUiPrefs(dw))
      };
      let Ow = null;
      const Sw = () => {
        const dw = hW();
        (0, vw.Zc)(Ow, dw) || (Ow = dw, ww.setLookPrefs(dw))
      };
      dw(), sw(), ow(), Sw();
      const Cw = [(0, Ww.q)("appManagerUpdated|soundVolume", dw), (0, Ww.q)("appManagerUpdated|soundOnFromAd", dw), (0, Ww.q)("appManagerUpdated|clientEscMenuOptions", (() => {
        sw(), ow(), Sw()
      })), (0, Ww.q)(AW.c, ow), (0, Ww.q)("appManagerUpdated|enabledDebugFeatures", sw), (0, Ww.q)("appManagerUpdated|areNametagsHidden", ow), (0, Ww.q)("appManagerUpdated|showDistantNametags", ow), (0, TW.x)(Sw)];
      return () => {
        for (const ww of Cw) ww()
      }
    }
    var rW = xw(44662),
      lW = xw(44670);
    var kW = (0, lW.d)("lend"),
      QW = (0, lW.d)("starting"),
      RW = (0, lW.d)("generation"),
      zW = (0, lW.d)("end");
    class eW {
      constructor(ww) {
        this.deps = ww, Object.defineProperty(this, zW, {
          value: GW
        }), Object.defineProperty(this, kW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QW, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, RW, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, rW.e)(this, kW)[kW] || (0, rW.e)(this, QW)[QW]
      }
      async start(ww) {
        if (this.active) return "busy";
        const dw = (0, rW.e)(this, RW)[RW];
        (0, rW.e)(this, QW)[QW] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, rW.e)(this, QW)[QW] = !1
        }
        if (dw !== (0, rW.e)(this, RW)[RW]) return "refused";
        const xw = this.deps.beginSave();
        if (!xw) return "refused";
        const sw = Number(BigInt.asUintN(32, ww)),
          Kw = Number(BigInt.asUintN(32, ww >> 32n));
        let ow = "refused";
        return this.deps.recorderCall(((ww, dw) => {
          const vw = xw.editState,
            Ow = ww.stage(vw.length);
          0 !== Ow ? (new Uint8Array(dw.buffer, Ow, vw.length).set(vw), ww.Edw(xw.headLen, sw, Kw) && (ow = "sealing")) : ow = "tooLarge"
        }), !0), "sealing" !== ow ? (xw.end(), ow) : ((0, rW.e)(this, kW)[kW] = xw, "sealing")
      }
      beforeRecorderStep() {
        const ww = (0, rW.e)(this, kW)[kW];
        if (!ww) return null;
        let dw = -1,
          xw = 0;
        if (!this.deps.recorderCall((ww => {
            dw = ww.fdw(), dw > 0 && (xw = ww.Jdw())
          }))) return (0, rW.e)(this, zW)[zW](ww, "stopped");
        if (dw < 0) return (0, rW.e)(this, zW)[zW](ww, "read");
        if (0 === dw) return null;
        const sw = ww.head(xw, dw);
        let Kw = !1;
        if (sw && this.deps.recorderCall(((ww, xw) => {
            const ow = ww.stage(dw);
            0 !== ow && (new Uint8Array(xw.buffer, ow, dw).set(sw), Kw = !0)
          }), !0), Kw) return null;
        const ow = ww.givenUp();
        this.deps.recorderCall((ww => {
          ww.pdw()
        }));
        const vw = (0, rW.e)(this, zW)[zW](ww, ow ? "givenUp" : "stopped");
        return ow && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), vw
      }
      stop() {
        (0, rW.e)(this, RW)[RW]++;
        const ww = (0, rW.e)(this, kW)[kW];
        ww && (this.deps.recorderCall((ww => {
          ww.pdw()
        })), (0, rW.e)(this, zW)[zW](ww, "stopped"))
      }
    }

    function GW(ww, dw) {
      return (0, rW.e)(this, kW)[kW] = null, ww.end(), dw
    }

    function FW(ww, dw) {
      const xw = new Uint8Array(4),
        sw = new DataView(xw.buffer);
      return sw.setUint8(0, ww ? 1 : 0), sw.setUint16(2, Math.max(0, Math.min(65535, Math.round(dw))), !0), xw
    }

    function ZW(ww, dw) {
      return ww > function(ww) {
        return 16777216 + 314572.8 * Math.max(0, ww)
      }(dw) + 33554432
    }
    let XW = null;

    function BW(ww) {
      return XW ??= async function(ww) {
        const dw = ww.loadInFlight();
        dw && await dw.catch((() => {}));
        if (ww.trapped()) return "trapped";
        if (ww.busy() || !ZW(ww.memoryBytes(), ww.clipSeconds())) return "Vb";
        ww.unload();
        let xw = !1;
        try {
          xw = await ww.load()
        } catch {
          xw = !1
        }
        if (!xw) return ww.trapped() ? "trapped" : ww.kD() ? "kD" : "failed";
        return "recycled"
      }(ww).finally((() => {
        XW = null
      })), XW
    }
    const LW = "Replay recording couldn't load, so try again.",
      gW = "Replay recording stopped working, so reload the page to record replays again.",
      wS = new Set([tw.od.ToggleRecording, tw.od.SaveClip]);
    let dS = 0;
    const xS = new WeakSet;
    var sS = (0, lW.d)("bindings"),
      KS = (0, lW.d)("module"),
      oS = (0, lW.d)("memory"),
      vS = (0, lW.d)("trapped"),
      OS = (0, lW.d)("busyAtStep"),
      WS = (0, lW.d)("kD"),
      SS = (0, lW.d)("recycleDue"),
      CS = (0, lW.d)("loading"),
      HS = (0, lW.d)("generation"),
      bS = (0, lW.d)("viewDrawn"),
      mS = (0, lW.d)("refusedByGame"),
      DS = (0, lW.d)("loadedAhead"),
      YS = (0, lW.d)("clip"),
      tS = (0, lW.d)("session"),
      cS = (0, lW.d)("control"),
      MS = (0, lW.d)("deferred"),
      nS = (0, lW.d)("coreU8"),
      VS = (0, lW.d)("coreU32"),
      IS = (0, lW.d)("moduleU8"),
      NS = (0, lW.d)("edited"),
      PS = (0, lW.d)("sendSession"),
      yS = (0, lW.d)("checkNotInEvents"),
      ES = (0, lW.d)("clipping"),
      fS = (0, lW.d)("busy"),
      JS = (0, lW.d)("useHeldClipping"),
      pS = (0, lW.d)("loadAhead"),
      TS = (0, lW.d)("reportLoad"),
      US = (0, lW.d)("unloadOvertaken"),
      iS = (0, lW.d)("dropLoadAhead"),
      aS = (0, lW.d)("use"),
      AS = (0, lW.d)("ensureLoaded"),
      jS = (0, lW.d)("loadOnce"),
      hS = (0, lW.d)("recycleAfterStep"),
      qS = (0, lW.d)("settleRecycle"),
      uS = (0, lW.d)("load"),
      rS = (0, lW.d)("attach"),
      lS = (0, lW.d)("resendHeld"),
      kS = (0, lW.d)("recycle"),
      QS = (0, lW.d)("send"),
      RS = (0, lW.d)("unload"),
      zS = (0, lW.d)("moduleGone"),
      eS = (0, lW.d)("dropModule"),
      GS = (0, lW.d)("coreBytes"),
      FS = (0, lW.d)("coreWords"),
      ZS = (0, lW.d)("moduleBytes"),
      XS = (0, lW.d)("loadFailed"),
      BS = (0, lW.d)("call"),
      LS = (0, lW.d)("guard"),
      gS = (0, lW.d)("trapOn");
    class wC {
      constructor(ww) {
        this.deps = ww, Object.defineProperty(this, gS, {
          value: TC
        }), Object.defineProperty(this, LS, {
          value: pC
        }), Object.defineProperty(this, BS, {
          value: JC
        }), Object.defineProperty(this, XS, {
          value: fC
        }), Object.defineProperty(this, ZS, {
          value: EC
        }), Object.defineProperty(this, FS, {
          value: yC
        }), Object.defineProperty(this, GS, {
          value: PC
        }), Object.defineProperty(this, eS, {
          value: NC
        }), Object.defineProperty(this, zS, {
          value: IC
        }), Object.defineProperty(this, RS, {
          value: VC
        }), Object.defineProperty(this, QS, {
          value: nC
        }), Object.defineProperty(this, kS, {
          value: MC
        }), Object.defineProperty(this, lS, {
          value: cC
        }), Object.defineProperty(this, rS, {
          value: tC
        }), Object.defineProperty(this, uS, {
          value: YC
        }), Object.defineProperty(this, qS, {
          value: DC
        }), Object.defineProperty(this, hS, {
          value: mC
        }), Object.defineProperty(this, jS, {
          value: bC
        }), Object.defineProperty(this, AS, {
          value: HC
        }), Object.defineProperty(this, aS, {
          value: CC
        }), Object.defineProperty(this, iS, {
          value: SC
        }), Object.defineProperty(this, US, {
          value: WC
        }), Object.defineProperty(this, TS, {
          value: OC
        }), Object.defineProperty(this, pS, {
          value: vC
        }), Object.defineProperty(this, JS, {
          value: oC
        }), Object.defineProperty(this, fS, {
          value: KC
        }), Object.defineProperty(this, ES, {
          value: sC
        }), Object.defineProperty(this, yS, {
          value: xC
        }), Object.defineProperty(this, PS, {
          value: dC
        }), Object.defineProperty(this, sS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, oS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vS, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, OS, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, WS, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, SS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, CS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HS, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, bS, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, mS, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, DS, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, YS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, NS, {
          writable: !0,
          value: void 0
        }), (0, rW.e)(this, NS)[NS] = new eW({
          ensureLoaded: () => (0, rW.e)(this, AS)[AS]("edited"),
          recorderCall: (ww, dw) => {
            dw && (0, rW.e)(this, yS)[yS]("an edited save's stage");
            const xw = (0, rW.e)(this, BS)[BS](((dw, xw) => (ww(dw, xw), !0)));
            return null !== xw && void 0 !== xw && xw
          },
          beginSave: ww.beginSave,
          givenUp: ww.givenUp
        })
      }
      get active() {
        return null !== (0, rW.e)(this, KS)[KS]
      }
      get trapped() {
        return (0, rW.e)(this, vS)[vS]
      }
      get busy() {
        return (0, rW.e)(this, OS)[OS]
      }
      get loading() {
        return null !== (0, rW.e)(this, CS)[CS]
      }
      prefetch() {
        (0, rW.e)(this, WS)[WS] || (0, rW.e)(this, vS)[vS] || (0, rW.e)(this, KS)[KS] || (0, rW.e)(this, CS)[CS] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, rW.e)(this, bS)[bS] = !0, (0, rW.e)(this, JS)[JS]("clip")
      }
      gateOpened() {
        (0, rW.e)(this, mS)[mS] && (0, rW.e)(this, JS)[JS]("gate")
      }
      gateClosed() {
        (0, rW.e)(this, iS)[iS]()
      }
      prefs(ww, dw) {
        (0, rW.e)(this, YS)[YS] = {
          on: ww,
          seconds: dw
        }, (0, rW.e)(this, QS)[QS](tw.ld.Prefs, FW(ww, dw)), ww || (0, rW.e)(this, iS)[iS](), (0, rW.e)(this, JS)[JS]("clip")
      }
      control(ww) {
        const dw = function(ww) {
          return new Uint8Array([ww, 0, 0, 0])
        }(ww);
        if (wS.has(ww)) {
          if (!(0, rW.e)(this, vS)[vS]) return (0, rW.e)(this, KS)[KS] ? void(0, rW.e)(this, QS)[QS](tw.ld.Control, dw) : ((0, rW.e)(this, cS)[cS] = dw, void(0, rW.e)(this, aS)[aS]("press"));
          this.deps.failed(gW)
        } else(0, rW.e)(this, WS)[WS] || this.deps.coreCommand(tw.ld.Control, dw)
      }
      session(ww) {
        (0, rW.e)(this, tS)[tS] = ww, (0, rW.e)(this, PS)[PS](ww)
      }
      filePartDone(ww, dw) {
        (0, rW.e)(this, QS)[QS](tw.ld.FilePartDone, function(ww, dw) {
          const xw = new Uint8Array(8),
            sw = new DataView(xw.buffer);
          return sw.setUint32(0, ww, !0), sw.setUint32(4, dw, !0), xw
        }(ww, dw))
      }
      fileDone(ww) {
        return (0, rW.e)(this, QS)[QS](tw.ld.FileDone, function(ww) {
          const dw = new Uint8Array(4);
          return new DataView(dw.buffer).setUint32(0, ww, !0), dw
        }(ww)), (0, rW.e)(this, hS)[hS]()
      }
      saveEdited(ww) {
        return (0, rW.e)(this, yS)[yS]("saveEdited"), (0, rW.e)(this, NS)[NS].start(ww)
      }
      afterFrame() {
        if (!(0, rW.e)(this, KS)[KS]) return;
        "read" === (0, rW.e)(this, NS)[NS].beforeRecorderStep() && (0, rW.e)(this, hS)[hS]();
        const ww = (0, rW.e)(this, SS)[SS];
        (0, rW.e)(this, SS)[SS] = null;
        const dw = (0, rW.e)(this, KS)[KS],
          xw = (0, rW.e)(this, oS)[oS];
        if (!dw || !xw) return void(null === ww || void 0 === ww || ww.resolve((0, rW.e)(this, vS)[vS] ? "trapped" : "Vb"));
        const {
          core: sw
        } = this.deps, Kw = sw.o5(2);
        let ow, vw, Ow, Ww, Sw = 0,
          Cw = 0;
        if (0 !== Kw) {
          var Hw, bw;
          const ww = (0, rW.e)(this, FS)[FS]();
          Sw = null !== (Hw = ww[Kw >>> 2]) && void 0 !== Hw ? Hw : 0, Cw = null !== (bw = ww[1 + (Kw >>> 2)]) && void 0 !== bw ? bw : 0
        }
        try {
          if (Cw > 0) {
            const ww = dw.feed(Cw);
            0 !== ww && (0, rW.e)(this, ZS)[ZS](xw).set((0, rW.e)(this, GS)[GS]().subarray(Sw, Sw + Cw), ww)
          }
          ow = dw.step(), vw = dw.Adw(), Ow = dw.jdw(), Ww = dw.hdw()
        } catch (Dw) {
          if (!(0, rW.e)(this, gS)[gS](Dw)) throw null === ww || void 0 === ww || ww.resolve("Vb"), Dw;
          return void(null === ww || void 0 === ww || ww.resolve("trapped"))
        }
        if (ow > 0) {
          const ww = sw.K8(2, ow);
          0 !== ww && (0, rW.e)(this, GS)[GS]().set((0, rW.e)(this, ZS)[ZS](xw).subarray(vw, vw + ow), ww)
        }
        if (Ow > 0) {
          (0, rW.e)(this, MS)[MS] = [];
          try {
            this.deps.events(new Uint8Array(xw.buffer, Ww, Ow), xw)
          } catch (Dw) {
            throw null === ww || void 0 === ww || ww.resolve("Vb"), Dw
          } finally {
            const ww = (0, rW.e)(this, MS)[MS];
            (0, rW.e)(this, MS)[MS] = null;
            for (const [dw, xw] of ww)(0, rW.e)(this, QS)[QS](dw, xw)
          }
        }
        const mw = (0, rW.e)(this, fS)[fS]();
        if (!(0, rW.e)(this, ES)[ES]() && !mw) return (0, rW.e)(this, RS)[RS](), void(null === ww || void 0 === ww || ww.resolve("Vb"));
        mw !== (0, rW.e)(this, OS)[OS] && null !== (0, rW.e)(this, KS)[KS] && ((0, rW.e)(this, OS)[OS] = mw, this.deps.busyOrModuleChanged()), null === ww || void 0 === ww || ww.resolve((0, rW.e)(this, kS)[kS]())
      }
      dispose() {
        (0, rW.e)(this, WS)[WS] = !0, (0, rW.e)(this, RS)[RS]()
      }
    }

    function dC(ww) {
      (0, rW.e)(this, QS)[QS](tw.ld.Session, function(ww) {
        const dw = new TextEncoder,
          xw = dw.encode(ww.game).subarray(0, 65535),
          sw = dw.encode(ww.lobby).subarray(0, 65535),
          Kw = new Uint8Array(22 + xw.length + 2 + sw.length),
          ow = new DataView(Kw.buffer);
        ow.setFloat64(0, ww.unixMs, !0), ow.setBigUint64(8, BigInt.asUintN(64, ww.session), !0), ow.setUint8(16, ww.lobbyType);
        let vw = 20;
        for (const Ow of [xw, sw]) ow.setUint16(vw, Ow.length, !0), Kw.set(Ow, vw + 2), vw += 2 + Ow.length;
        return Kw
      }({
        ...ww,
        unixMs: this.deps.unixNow()
      }))
    }

    function xC(ww) {
      false
    }

    function sC() {
      var ww, dw;
      return null !== (ww = null === (dw = (0, rW.e)(this, YS)[YS]) || void 0 === dw ? void 0 : dw.on) && void 0 !== ww && ww
    }

    function KC() {
      const ww = (0, rW.e)(this, KS)[KS];
      let dw = !0;
      if (ww) try {
        dw = ww.busy()
      } catch (xw) {
        if (!(0, rW.e)(this, gS)[gS](xw)) throw xw
      }
      return dw || (0, rW.e)(this, NS)[NS].active
    }

    function oC(ww) {
      (0, rW.e)(this, ES)[ES]() && ((0, rW.e)(this, bS)[bS] ? (0, rW.e)(this, aS)[aS](ww) : (0, rW.e)(this, pS)[pS]())
    }

    function vC() {
      if ((0, rW.e)(this, DS)[DS] || (0, rW.e)(this, WS)[WS] || (0, rW.e)(this, vS)[vS] || (0, rW.e)(this, KS)[KS] || (0, rW.e)(this, CS)[CS] || !this.deps.loadsAhead()) return;
      (0, rW.e)(this, DS)[DS] = !0;
      const ww = (0, rW.e)(this, HS)[HS],
        dw = ++dS,
        xw = performance.now();
      this.deps.load().then((sw => {
        (0, rW.e)(this, TS)[TS](sw, "clip", "loading", xw), ww !== (0, rW.e)(this, HS)[HS] && (0, rW.e)(this, US)[US](dw)
      }), (ww => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", ww)
      }))
    }

    function OC(ww, dw, xw, sw) {
      try {
        const Kw = ww.Tdw();
        if ("object" !== typeof Kw || null === Kw || xS.has(Kw)) return;
        xS.add(Kw), this.deps.loaded(dw, xw, performance.now() - sw)
      } catch (Kw) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", Kw)
      }
    }

    function WC(ww) {
      ww === dS && this.deps.unload()
    }

    function SC() {
      !(0, rW.e)(this, DS)[DS] || (0, rW.e)(this, KS)[KS] || (0, rW.e)(this, CS)[CS] || (0, rW.e)(this, RS)[RS]()
    }
    async function CC(ww) {
      if (!(0, rW.e)(this, WS)[WS]) return this.deps.allowed() ? void await (0, rW.e)(this, AS)[AS](ww) : ((0, rW.e)(this, cS)[cS] = null, void((0, rW.e)(this, mS)[mS] = !0));
      (0, rW.e)(this, cS)[cS] = null
    }

    function HC(ww) {
      return (0, rW.e)(this, vS)[vS] || (0, rW.e)(this, WS)[WS] ? Promise.resolve(!1) : (0, rW.e)(this, KS)[KS] ? Promise.resolve(!0) : ((0, rW.e)(this, mS)[mS] = !1, (0, rW.e)(this, CS)[CS] ??= (0, rW.e)(this, jS)[jS](ww), (0, rW.e)(this, CS)[CS])
    }
    async function bC(ww) {
      let dw = !1;
      try {
        return dw = await (0, rW.e)(this, uS)[uS](ww), dw
      } finally {
        dw || ((0, rW.e)(this, cS)[cS] = null), (0, rW.e)(this, CS)[CS] = null
      }
    }

    function mC() {
      if (!(0, rW.e)(this, KS)[KS]) return Promise.resolve((0, rW.e)(this, vS)[vS] ? "trapped" : "Vb");
      if (!(0, rW.e)(this, SS)[SS]) {
        let ww = () => {};
        const dw = new Promise((dw => {
          ww = dw
        }));
        (0, rW.e)(this, SS)[SS] = {
          promise: dw,
          resolve: ww
        }
      }
      return (0, rW.e)(this, SS)[SS].promise
    }

    function DC(ww) {
      const dw = (0, rW.e)(this, SS)[SS];
      (0, rW.e)(this, SS)[SS] = null, null === dw || void 0 === dw || dw.resolve(ww)
    }
    async function YC(ww) {
      let dw = (0, rW.e)(this, sS)[sS];
      if (!dw) {
        const xw = (0, rW.e)(this, HS)[HS],
          Kw = ++dS,
          ow = (0, rW.e)(this, bS)[bS] ? "in_game" : "loading",
          vw = performance.now();
        try {
          dw = await this.deps.load()
        } catch (sw) {
          return xw === (0, rW.e)(this, HS)[HS] && await (0, rW.e)(this, XS)[XS](sw), !1
        }
        if ((0, rW.e)(this, TS)[TS](dw, ww, ow, vw), xw !== (0, rW.e)(this, HS)[HS]) return (0, rW.e)(this, US)[US](Kw), !1;
        const Ow = dw,
          Ww = (0, rW.e)(this, LS)[LS]((() => Ow.sww()));
        if (void 0 === Ww) return !1;
        const Sw = this.deps.core.Kww();
        if (Ww !== Sw) return await (0, rW.e)(this, XS)[XS](new Error(`recorder port version ${Ww}, the core's ${Sw}`)), !1;
        (0, rW.e)(this, sS)[sS] = dw
      }
      const xw = dw;
      try {
        if (!(0, rW.e)(this, LS)[LS]((() => ((0, rW.e)(this, KS)[KS] = new xw.idw, (0, rW.e)(this, oS)[oS] = xw.Tdw(), !0)))) return !1;
        (0, rW.e)(this, lS)[lS]();
        const ww = (0, rW.e)(this, cS)[cS];
        return (0, rW.e)(this, cS)[cS] = null, ww && (0, rW.e)(this, QS)[QS](tw.ld.Control, ww), (0, rW.e)(this, rS)[rS]()
      } catch (sw) {
        return (0, rW.e)(this, RS)[RS](), await (0, rW.e)(this, XS)[XS](sw), !1
      }
    }

    function tC() {
      return this.deps.core.W8(0), 1 === this.deps.core.W8(1) || ((0, rW.e)(this, RS)[RS](), this.deps.failed(LW), !1)
    }

    function cC() {
      (0, rW.e)(this, YS)[YS] && (0, rW.e)(this, QS)[QS](tw.ld.Prefs, FW((0, rW.e)(this, YS)[YS].on, (0, rW.e)(this, YS)[YS].seconds)), (0, rW.e)(this, tS)[tS] && (0, rW.e)(this, PS)[PS]((0, rW.e)(this, tS)[tS])
    }

    function MC() {
      return BW({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ww, dw;
          return null !== (ww = null === (dw = (0, rW.e)(this, YS)[YS]) || void 0 === dw ? void 0 : dw.seconds) && void 0 !== ww ? ww : 0
        },
        trapped: () => (0, rW.e)(this, vS)[vS],
        busy: () => (0, rW.e)(this, fS)[fS](),
        loadInFlight: () => (0, rW.e)(this, CS)[CS],
        kD: () => (0, rW.e)(this, WS)[WS],
        unload: () => {
          (0, rW.e)(this, RS)[RS]()
        },
        load: () => (0, rW.e)(this, AS)[AS]("recycle")
      })
    }

    function nC(ww, dw) {
      (0, rW.e)(this, MS)[MS] ? (0, rW.e)(this, MS)[MS].push([ww, dw]): (0, rW.e)(this, BS)[BS](((xw, sw) => {
        const Kw = xw.Udw(dw.length);
        0 !== Kw && (new Uint8Array(sw.buffer, Kw, dw.length).set(dw), xw.command(ww, dw.length))
      }))
    }

    function VC() {
      (0, rW.e)(this, HS)[HS]++, (0, rW.e)(this, DS)[DS] = !1, (0, rW.e)(this, qS)[qS]("Vb"), (0, rW.e)(this, NS)[NS].stop(), this.deps.core.W8(0), (0, rW.e)(this, eS)[eS](), (0, rW.e)(this, vS)[vS] || ((0, rW.e)(this, sS)[sS] = null, this.deps.unload()), (0, rW.e)(this, zS)[zS]()
    }

    function IC() {
      (0, rW.e)(this, OS)[OS] = !1, this.deps.busyOrModuleChanged()
    }

    function NC() {
      (0, rW.e)(this, BS)[BS]((ww => {
        ww.free()
      })), (0, rW.e)(this, KS)[KS] = null, (0, rW.e)(this, oS)[oS] = null, (0, rW.e)(this, IS)[IS] = null
    }

    function PC() {
      var ww;
      const dw = this.deps.coreBuffer();
      return (null === (ww = (0, rW.e)(this, nS)[nS]) || void 0 === ww ? void 0 : ww.buffer) !== dw && ((0, rW.e)(this, nS)[nS] = new Uint8Array(dw)), (0, rW.e)(this, nS)[nS]
    }

    function yC() {
      var ww;
      const dw = this.deps.coreBuffer();
      return (null === (ww = (0, rW.e)(this, VS)[VS]) || void 0 === ww ? void 0 : ww.buffer) !== dw && ((0, rW.e)(this, VS)[VS] = new Uint32Array(dw, 0, dw.byteLength >>> 2)), (0, rW.e)(this, VS)[VS]
    }

    function EC(ww) {
      var dw;
      const xw = ww.buffer;
      return (null === (dw = (0, rW.e)(this, IS)[IS]) || void 0 === dw ? void 0 : dw.buffer) !== xw && ((0, rW.e)(this, IS)[IS] = new Uint8Array(xw)), (0, rW.e)(this, IS)[IS]
    }
    async function fC(ww) {
      await this.deps.staleOr(ww, (() => {
        this.deps.failed(LW)
      }))
    }

    function JC(ww) {
      const dw = (0, rW.e)(this, KS)[KS],
        xw = (0, rW.e)(this, oS)[oS];
      if (dw && xw) return (0, rW.e)(this, LS)[LS]((() => ww(dw, xw)))
    }

    function pC(ww) {
      if (!(0, rW.e)(this, vS)[vS]) try {
        return ww()
      } catch (dw) {
        if (!(0, rW.e)(this, gS)[gS](dw)) throw dw;
        return
      }
    }

    function TC(ww) {
      return ww instanceof WebAssembly.RuntimeError && ((0, rW.e)(this, vS)[vS] = !0, (0, rW.e)(this, KS)[KS] = null, (0, rW.e)(this, oS)[oS] = null, (0, rW.e)(this, IS)[IS] = null, (0, rW.e)(this, sS)[sS] = null, (0, rW.e)(this, cS)[cS] = null, (0, rW.e)(this, zS)[zS](), (0, rW.e)(this, qS)[qS]("trapped"), this.deps.core.W8(0), (0, rW.e)(this, NS)[NS].stop(), this.deps.crash(this.deps.markTrapped(ww)), this.deps.failed(gW), !0)
    }
    var UC = xw(54737);
    const iC = new Map([
      ["skyblock", () => xw.e(70).then((() => xw(65649)))]
    ]);

    function aC(ww) {
      const dw = iC.get(ww);
      return dw ? dw().then((() => {
        const dw = (0, UC.c)(ww);
        if (!dw) throw new Error(`${ww}'s replay hook module registered no hook`);
        return dw
      })) : null
    }
    class AC {
      constructor(ww) {
        this.deps = ww, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ww) {
        if (this.pending.clear(), ww === this.game && null !== this.hook) return void(this.all = !0);
        const dw = ++this.generation;
        this.game = ww, this.hook = null, this.all = !1;
        const xw = this.deps.loadHook(ww);
        null === xw || void 0 === xw || xw.then((ww => {
          dw === this.generation && (this.hook = ww, this.all = !0)
        }), (ww => {
          dw === this.generation && this.deps.onError(ww)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(ww) {
        null === this.hook || this.all || this.pending.set(ww, !0)
      }
      entityInfoChanged(ww) {
        null === this.hook || this.all || this.pending.has(ww) || this.pending.set(ww, !1)
      }
      flush(ww) {
        const {
          hook: dw
        } = this;
        if (null === dw || !ww || !this.all && 0 === this.pending.size) return;
        const xw = this.deps.cmd();
        if (null === xw) return;
        const {
          api: sw
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ww,
            count: dw
          } = Wv(sw, this.ids);
          this.ids = ww;
          for (let xw = 0; xw < dw; xw++) this.pending.set(ww[xw], !0)
        }
        const Kw = this.ids = Sv(this.ids, this.pending.size);
        let ow = 0;
        for (const Sw of this.pending.keys()) Kw[ow++] = Sw;
        const vw = [],
          Ow = Cv(sw, Kw, ow, ((ww, dw) => {
            null !== dw && vw.push({
              serverId: ww,
              info: dw,
              spawned: !0 === this.pending.get(ww)
            })
          }));
        if (Ow) {
          this.pending.clear();
          for (const {
              serverId: ww,
              info: sw,
              spawned: Kw
            }
            of vw) try {
            dw(sw, {
              setFacingTolerance: dw => {
                null === dw && Kw || To(xw, ww, dw) || this.pending.set(ww, Kw)
              }
            })
          } catch (Ww) {
            this.deps.onError(Ww)
          }
        }
      }
    }
    var jC = (0, lW.d)("bindings"),
      hC = (0, lW.d)("module"),
      qC = (0, lW.d)("memory"),
      uC = (0, lW.d)("trapped"),
      rC = (0, lW.d)("generation"),
      lC = (0, lW.d)("loading"),
      kC = (0, lW.d)("lend"),
      QC = (0, lW.d)("givenUp"),
      RC = (0, lW.d)("afterSave"),
      zC = (0, lW.d)("opens"),
      eC = (0, lW.d)("saveAskedAt"),
      GC = (0, lW.d)("unload"),
      FC = (0, lW.d)("dropModule"),
      ZC = (0, lW.d)("loadFailed"),
      XC = (0, lW.d)("saveReadsBody"),
      BC = (0, lW.d)("command"),
      LC = (0, lW.d)("call"),
      gC = (0, lW.d)("guard"),
      wH = (0, lW.d)("trapOn");
    class dH {
      constructor(ww) {
        this.deps = ww, Object.defineProperty(this, wH, {
          value: SH
        }), Object.defineProperty(this, gC, {
          value: WH
        }), Object.defineProperty(this, LC, {
          value: OH
        }), Object.defineProperty(this, BC, {
          value: vH
        }), Object.defineProperty(this, XC, {
          get: oH,
          set: void 0
        }), Object.defineProperty(this, ZC, {
          value: KH
        }), Object.defineProperty(this, FC, {
          value: sH
        }), Object.defineProperty(this, GC, {
          value: xH
        }), Object.defineProperty(this, jC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uC, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, rC, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, lC, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, kC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RC, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zC, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, eC, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, rW.e)(this, hC)[hC] && null === (0, rW.e)(this, RC)[RC]
      }
      async open(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, rW.e)(this, uC)[uC]) return tw.ud.ModuleTrap;
        let sw = (0, rW.e)(this, jC)[jC];
        if (!sw) {
          const ww = (0, rW.e)(this, rC)[rC];
          (0, rW.e)(this, lC)[lC]++;
          try {
            sw = await this.deps.load()
          } catch (ow) {
            return (0, rW.e)(this, lC)[lC]--, ww !== (0, rW.e)(this, rC)[rC] ? "stopped" : (0, rW.e)(this, ZC)[ZC](ow, dw)
          }
          if ((0, rW.e)(this, lC)[lC]--, ww !== (0, rW.e)(this, rC)[rC]) return (0, rW.e)(this, jC)[jC] || 0 !== (0, rW.e)(this, lC)[lC] || (0, rW.e)(this, uC)[uC] || this.deps.unload(), "stopped";
          if ((0, rW.e)(this, uC)[uC]) return tw.ud.ModuleTrap;
          const xw = sw.sww(),
            Kw = this.deps.core.Kww();
          if (xw !== Kw) return (0, rW.e)(this, ZC)[ZC](new Error(`replay port version ${xw}, the core's ${Kw}`), dw);
          (0, rW.e)(this, jC)[jC] = sw
        }
        if (!(0, rW.e)(this, hC)[hC]) {
          const ww = sw;
          if (!(0, rW.e)(this, gC)[gC]((() => {
              (0, rW.e)(this, hC)[hC] = new ww.qdw, (0, rW.e)(this, qC)[qC] = ww.udw()
            }))) return tw.ud.ModuleTrap
        }
        let Kw = !1;
        return (0, rW.e)(this, LC)[LC](((dw, sw) => {
          null !== (0, rW.e)(this, RC)[RC] && dw.step(0, 0);
          const ow = dw.stage(ww.length);
          0 !== ow && (new Uint8Array(sw.buffer, ow, ww.length).set(ww), dw.open(), null !== xw && dw.rdw(xw), (0, rW.e)(this, QC)[QC] = (0, rW.e)(this, kC)[kC], (0, rW.e)(this, RC)[RC] = null, (0, rW.e)(this, zC)[zC]++, Kw = !0)
        })) ? Kw ? "opening" : tw.ud.TooLarge : tw.ud.ModuleTrap
      }
      beforeFrame(ww) {
        const dw = (0, rW.e)(this, hC)[hC],
          xw = (0, rW.e)(this, qC)[qC];
        if (!dw || !xw || null !== (0, rW.e)(this, RC)[RC]) return;
        const {
          core: sw
        } = this.deps, Kw = sw.dww(ww);
        if (Kw < 0) return;
        const ow = Math.floor(Kw);
        let vw, Ow;
        try {
          vw = dw.step(ow, Kw - ow), Ow = dw.Adw()
        } catch (Sw) {
          return void(0, rW.e)(this, wH)[wH](Sw)
        }
        const Ww = sw.K8(1, vw);
        if (0 === Ww) {
          const ww = (0, rW.e)(this, LC)[LC]((ww => {
            ww.close()
          }));
          if (!ww) return;
          return (0, rW.e)(this, XC)[XC] ? (0, rW.e)(this, RC)[RC] = "drop" : (0, rW.e)(this, FC)[FC](), void sw.G9(tw.ud.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Ww, vw).set(new Uint8Array(xw.buffer, Ow, vw))
      }
      follow(ww) {
        (0, rW.e)(this, BC)[BC]((dw => {
          dw.rdw(ww)
        }))
      }
      play() {
        (0, rW.e)(this, BC)[BC]((ww => {
          ww.play()
        }))
      }
      pause() {
        (0, rW.e)(this, BC)[BC]((ww => {
          ww.pause()
        }))
      }
      seek(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, rW.e)(this, BC)[BC]((xw => {
          xw.seek(ww, dw)
        }))
      }
      setMark(ww, dw) {
        return (0, rW.e)(this, BC)[BC]((xw => {
          xw.ldw(ww, dw)
        }))
      }
      addKeyframe(ww, dw) {
        return (0, rW.e)(this, BC)[BC]((xw => {
          xw.kdw(ww[0], ww[1], ww[2], dw[0], dw[1], dw[2])
        }))
      }
      setKeyframe(ww, dw) {
        return (0, rW.e)(this, BC)[BC]((xw => {
          xw.Qdw(ww, dw)
        }))
      }
      moveKeyframe(ww, dw) {
        return (0, rW.e)(this, BC)[BC]((xw => {
          xw.Rdw(ww, dw)
        }))
      }
      deleteKeyframes(ww, dw) {
        return (0, rW.e)(this, BC)[BC]((xw => {
          xw.zdw(ww, dw)
        }))
      }
      crop(ww, dw) {
        return null === (0, rW.e)(this, kC)[kC] && (0, rW.e)(this, BC)[BC]((xw => {
          xw.crop(ww, dw)
        }))
      }
      beginSave() {
        const ww = (0, rW.e)(this, eC)[eC];
        if ((0, rW.e)(this, eC)[eC] = null, null !== ww && ww !== (0, rW.e)(this, zC)[zC]) return null;
        let dw = 0,
          xw = null;
        if ((0, rW.e)(this, LC)[LC](((ww, sw) => {
            dw = ww.save(), 0 !== dw && (xw = new Uint8Array(sw.buffer, ww.edw(), ww.Gdw()).slice())
          })), 0 === dw || !xw) return null;
        const sw = {
          headLen: dw,
          editState: xw,
          givenUp: () => (0, rW.e)(this, QC)[QC] === sw,
          head: (ww, dw) => {
            if ((0, rW.e)(this, kC)[kC] !== sw || !(0, rW.e)(this, XC)[XC]) return null;
            let xw = null;
            return (0, rW.e)(this, LC)[LC](((sw, Kw) => {
              const ow = sw.Fdw();
              0 !== ow && ww >= 0 && dw >= 0 && ww + dw <= ow && (xw = new Uint8Array(Kw.buffer, sw.Zdw() + ww, dw))
            })), xw
          },
          end: () => {
            if ((0, rW.e)(this, kC)[kC] !== sw) return;
            (0, rW.e)(this, kC)[kC] = null, (0, rW.e)(this, QC)[QC] = null, (0, rW.e)(this, LC)[LC]((ww => {
              ww.Xdw()
            }));
            const ww = (0, rW.e)(this, RC)[RC];
            (0, rW.e)(this, RC)[RC] = null, "unload" === ww ? (0, rW.e)(this, GC)[GC]() : "drop" === ww && (0, rW.e)(this, FC)[FC]()
          }
        };
        return (0, rW.e)(this, kC)[kC] = sw, sw
      }
      askSave() {
        (0, rW.e)(this, eC)[eC] = (0, rW.e)(this, zC)[zC]
      }
      setSpeed(ww) {
        (0, rW.e)(this, BC)[BC]((dw => {
          dw.Bdw(ww)
        }))
      }
      setCameraMode(ww) {
        (0, rW.e)(this, BC)[BC]((dw => {
          dw.Ldw(ww)
        }))
      }
      close() {
        (0, rW.e)(this, BC)[BC]((ww => {
          ww.close()
        }))
      }
      stop() {
        (0, rW.e)(this, rC)[rC]++, (0, rW.e)(this, XC)[XC] && ((0, rW.e)(this, LC)[LC]((ww => {
          ww.close()
        })), (0, rW.e)(this, hC)[hC]) ? (0, rW.e)(this, RC)[RC] = "unload" : (0, rW.e)(this, GC)[GC]()
      }
    }

    function xH() {
      (0, rW.e)(this, FC)[FC](), (0, rW.e)(this, uC)[uC] || ((0, rW.e)(this, jC)[jC] = null, this.deps.unload())
    }

    function sH() {
      (0, rW.e)(this, LC)[LC]((ww => {
        ww.free()
      })), (0, rW.e)(this, hC)[hC] = null, (0, rW.e)(this, qC)[qC] = null
    }
    async function KH(ww, dw) {
      return await this.deps.staleOr(ww, (() => {}), {
        beforeReload: dw
      }) ? "reloading" : tw.ud.ModuleLoad
    }

    function oH() {
      return null !== (0, rW.e)(this, kC)[kC] && (0, rW.e)(this, QC)[QC] !== (0, rW.e)(this, kC)[kC]
    }

    function vH(ww) {
      return null === (0, rW.e)(this, RC)[RC] && (0, rW.e)(this, LC)[LC](ww)
    }

    function OH(ww) {
      const dw = (0, rW.e)(this, hC)[hC],
        xw = (0, rW.e)(this, qC)[qC];
      return !(!dw || !xw) && (0, rW.e)(this, gC)[gC]((() => {
        ww(dw, xw)
      }))
    }

    function WH(ww) {
      if ((0, rW.e)(this, uC)[uC]) return !1;
      try {
        return ww(), !0
      } catch (dw) {
        return (0, rW.e)(this, wH)[wH](dw), !1
      }
    }

    function SH(ww) {
      if (!(ww instanceof WebAssembly.RuntimeError)) throw ww;
      (0, rW.e)(this, uC)[uC] = !0, (0, rW.e)(this, hC)[hC] = null, (0, rW.e)(this, qC)[qC] = null, (0, rW.e)(this, jC)[jC] = null, this.deps.crash(this.deps.markTrapped(ww)), this.deps.core.G9(tw.ud.ModuleTrap)
    }
    var CH = xw(10176),
      HH = xw(44876);
    const bH = "[bloxd-wasm-client]";
    const mH = String(DW);

    function DH(ww) {
      return null === ww || ww === mH ? void 0 : ww
    }

    function YH(ww) {
      var dw, xw, sw, Kw, ow, vw, Ow;
      switch (ww.what) {
        case tw.Gd.FlyingText: {
          let dw;
          try {
            dw = JSON.parse(ww.contentJson)
          } catch (Sw) {
            return void console.warn(`${bH} a replay's flying text isn't JSON`, Sw)
          }
          Ww.m.Mb("forceFlyingMiddleMessage", {
            content: dw,
            bs: ww.bs,
            angle: ww.angle,
            Ds: ww.Ds
          });
          break
        }
        case tw.Gd.PlayerKilled:
          (0, HH.c)({
            kind: "killed",
            body: {
              deadEId: null !== (dw = DH(ww.dead)) && void 0 !== dw ? dw : "",
              killerEId: DH(ww.killer),
              withItem: null !== (xw = ww.withItem) && void 0 !== xw ? xw : "",
              killstreak: ww.killstreak
            }
          });
          break;
        case tw.Gd.Killfeed:
          (0, HH.c)({
            kind: "custom",
            body: {
              killer: {
                eId: DH(ww.killerId),
                name: null !== (sw = ww.killerName) && void 0 !== sw ? sw : void 0,
                colour: null !== (Kw = ww.killerColour) && void 0 !== Kw ? Kw : void 0
              },
              victim: {
                eId: DH(ww.victimId),
                name: null !== (ow = ww.victimName) && void 0 !== ow ? ow : void 0,
                colour: null !== (vw = ww.victimColour) && void 0 !== vw ? vw : void 0
              },
              withItem: null !== (Ow = ww.withItem) && void 0 !== Ow ? Ow : ""
            }
          })
      }
    }
    const tH = "[bloxd-wasm-client]";

    function cH(ww) {
      if (void 0 === ww || null === ww || "" === ww) return null;
      const dw = Number(ww);
      return Number.isInteger(dw) && dw > DW && dw <= 2147483647 ? dw : null
    }

    function MH(ww) {
      return {
        id: cH(ww.eId),
        name: "string" === typeof ww.name ? ww.name : null,
        colour: "string" === typeof ww.colour ? ww.colour : null
      }
    }

    function nH(ww) {
      const dw = (0, yW.l)(tv.Wc.PlayerKilled, (dw => {
          var xw, sw;
          const Kw = (0, PW.f)(dw);
          if (!(0, PW.b)(Kw)) return;
          const {
            deadEId: ow,
            killerEId: vw,
            withItem: Ow,
            killstreak: Ww
          } = Kw;
          ww.recordPlayerKilled(null !== (xw = cH(ow)) && void 0 !== xw ? xw : DW, null !== (sw = cH(vw)) && void 0 !== sw ? sw : DW, "number" === typeof Ww ? Ww : 0, "string" === typeof Ow ? Ow : "")
        })),
        xw = (0, yW.l)(tv.Wc.CustomKillfeed, (dw => {
          const xw = (0, PW.f)(dw);
          if (!(0, PW.b)(xw) || !(0, PW.b)(xw.killer) || !(0, PW.b)(xw.victim)) return;
          const {
            killer: sw,
            victim: Kw,
            withItem: ow
          } = xw;
          ww.recordKillfeed(MH(sw), MH(Kw), "string" === typeof ow ? ow : null)
        }));
      return () => {
        dw(), xw()
      }
    }

    function VH(ww) {
      let dw = null;
      const xw = () => {
        const {
          enableClipping: xw,
          clipDurationSeconds: sw
        } = Bs.c.get("clientEscMenuOptions"), Kw = `${xw}:${sw}`;
        Kw !== dw && (dw = Kw, ww.recorder.setPrefs(xw, sw))
      };
      return xw(), (0, Ww.q)("appManagerUpdated|clientEscMenuOptions", xw)
    }

    function IH(ww) {
      return !0 === ww.get("canRecordReplays")
    }

    function NH(ww) {
      return !1 === ww.get("canRecordReplays")
    }
    const PH = "replayModule",
      yH = "recorderModule",
      EH = 64 << 20;

    function fH(ww, dw, xw) {
      return function() {
        return ww.isStopped ? xw : dw(...arguments)
      }
    }
    const JH = {
      open: () => Promise.reject(new Error(sW.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function pH() {
      return xw.e(92).then((() => xw(65625)))
    }

    function TH(ww) {
      (0, sW.e)({
        text: ww,
        type: "Error"
      })
    }
    class UH {
      constructor(ww) {
        this.deps = ww, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: dw,
          api: sw,
          core: Kw
        } = ww, ow = () => ww.memory().buffer, Ow = () => dw.isStopped ? null : dw.rings.cmd, Ww = fH(dw, ((ww, dw) => Kw.K8(ww, dw)), 0), Sw = () => Kw.Kww();
        let Cw = null;
        this.replay = new dH({
          core: {
            dww: fH(dw, (ww => Kw.dww(ww)), -1),
            K8: Ww,
            Kww: Sw,
            G9: fH(dw, (ww => {
              Kw.G9(ww)
            }), void 0)
          },
          coreBuffer: ow,
          load: async () => (Cw = await xw.e(93).then((() => xw(65637))), Cw.loadReplayModule()),
          unload: () => {
            var ww;
            null === (ww = Cw) || void 0 === ww || ww.unloadReplayModule()
          },
          markTrapped: ww => Cw ? Cw.markReplayTrapped(ww) : new Error(String(ww)),
          staleOr: (dw, xw, sw) => ww.staleOr(PH, dw, xw, sw),
          crash: dw => {
            ww.reportFault(PH, dw)
          }
        });
        let Hw = null;
        const bw = () => {
          var ww, dw;
          return null !== (ww = null === (dw = Hw) || void 0 === dw ? void 0 : dw.recorderMemoryBytes()) && void 0 !== ww ? ww : 0
        };
        this.recorder = new wC({
          core: {
            W8: fH(dw, (ww => Kw.W8(ww)), 0),
            o5: fH(dw, (ww => Kw.o5(ww)), 0),
            K8: Ww,
            Kww: Sw
          },
          coreCommand: (ww, dw) => {
            var xw, sw;
            return null !== (xw = null === (sw = Ow()) || void 0 === sw ? void 0 : sw.writeCmd(ww, 0, dw)) && void 0 !== xw && xw
          },
          coreBuffer: ow,
          load: async () => (Hw = await pH(), Hw.loadRecorderModule()),
          prefetch: () => {
            pH().then((ww => ww.prefetchRecorderModule())).catch((ww => {
              console.warn(`${tH} the recorder module didn't prefetch, so a save loads it:`, ww)
            }))
          },
          unload: () => {
            var ww;
            null === (ww = Hw) || void 0 === ww || ww.unloadRecorderModule()
          },
          markTrapped: ww => Hw ? Hw.markRecorderTrapped(ww) : new Error(String(ww)),
          memoryBytes: bw,
          staleOr: (dw, xw) => ww.staleOr(yH, dw, xw),
          crash: dw => {
            ww.reportFault(yH, dw)
          },
          allowed: () => IH(ww.options),
          loadsAhead: () => !NH(ww.options) && (0, vW.d)(),
          loaded: (ww, dw, xw) => {
            (0, wW.R)({
              cause: ww,
              phase: dw,
              ms: xw
            })
          },
          failed: ww => {
            this.runtime.recorder.stopped(), TH(ww)
          },
          events: (ww, dw) => {
            this.runtime.recorderEvents(ww, dw)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: TH,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            Yw()
          }
        });
        const mw = new mW({
          core: {
            nww: fH(dw, (ww => Kw.nww(ww)), 0),
            I5: fH(dw, (() => {
              Kw.I5()
            }), void 0),
            ED: fH(dw, (() => Kw.ED()), 0),
            xww: fH(dw, (() => Kw.xww()), 0)
          },
          buffer: ow,
          apiView: () => sw.apiView,
          cmd: Ow,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new AC({
          api: sw,
          cmd: Ow,
          loadHook: aC,
          onError: ww => {
            console.warn(`${tH} the recorded game's replay hooks:`, ww)
          }
        });
        let Dw = null;
        const Yw = () => {
            var ww;
            const dw = (0, OW.d)(tw.recorder.current, this.recorder.busy, bw()),
              xw = null !== (ww = null === dw || void 0 === dw ? void 0 : dw.recState) && void 0 !== ww ? ww : null;
            xw !== Dw && (Dw = xw, (0, oW.fb)())
          },
          tw = new NW({
            client: mw,
            buffer: ow,
            setHoldDraws: ww => {
              dw.setHoldDraws(ww)
            },
            notify: sW.e,
            onRecorderState: () => {
              var ww;
              null === (ww = (0, OW.k)()) || void 0 === ww || ww.recorderChanged(), Yw()
            },
            onViewerChange: () => {
              var ww;
              null === (ww = (0, OW.k)()) || void 0 === ww || ww.viewerChanged()
            },
            onReplayOption: dw => {
              ! function(ww, dw) {
                var xw, sw;
                const Kw = tv.Xb[dw.key];
                if (void 0 === Kw) return;
                let ow = null !== (xw = dw.value) && void 0 !== xw ? xw : JSON.parse(JSON.stringify(null !== (sw = CH.e[Kw]) && void 0 !== sw ? sw : null));
                if (null !== dw.value && dw.key < tv.Ac.Environment && "string" === typeof ow) try {
                  ow = JSON.parse(ow)
                } catch (vw) {
                  return void console.warn(`${bH} a replay's ${Kw} isn't JSON`, vw)
                }
                ww.applyNewClientOptions({
                  [Kw]: ow
                })
              }(ww.options, dw)
            },
            onReplayUiEvent: YH,
            onReplayOpened: dw => {
              this.entityHooks.opened((0, vw.Ib)(dw)), ww.replayShaderPack(dw)
            },
            meshPending: () => {
              var ww, xw;
              return null !== (ww = null === (xw = dw.lastHeader) || void 0 === xw ? void 0 : xw.renderPending) && void 0 !== ww ? ww : 0
            },
            viewerOpen: KW.e,
            download: ww => {
              (0, dW.m)(ww)
            },
            canDownload: dW.k
          });
        this.runtime = tw, sw.replay = tw.sink, (0, OW.y)(tw, {
          memoryBytes: bw,
          busy: () => this.recorder.busy
        });
        const Mw = new JW({
          live: () => {
            var ww;
            return !dw.isStopped && !0 === (null === (ww = tw.currentViewer) || void 0 === ww ? void 0 : ww.inPlayback)
          },
          cmd: Ow,
          dragScale: qW
        });
        var nw, Vw, Iw;
        this.freecam = Mw, (0, OW.x)(Mw), this.recordedOptions = function(ww, dw) {
          const xw = tv.Xb,
            sw = xw.map(((xw, sw) => dw.subscribe(xw, (dw => {
              ww.setOption(sw, dw)
            }))));
          return {
            sendAll() {
              ww.setAllOptions(xw.map((ww => dw.get(ww))))
            },
            stop() {
              for (const ww of sw) ww()
            }
          }
        }(tw.recorder, ww.options), this.stops = [(0, Jv.n)((ww => {
          Mw.flush();
          try {
            this.replay.beforeFrame(ww)
          } catch (dw) {
            this.deps.reportFault("replayFrame", dw)
          }
        })), (0, Jv.C)(((ww, dw) => {
          try {
            this.recorder.afterFrame(), dw && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (xw) {
            this.deps.reportFault("recorderFrame", xw)
          }
          try {
            tw.afterFrame(ww)
          } catch (xw) {
            this.deps.reportFault("replayRuntime", xw)
          }
        })), VH(tw), (nw = ww.options, Vw = () => {
          this.recorder.gateOpened()
        }, Iw = () => {
          this.recorder.gateClosed()
        }, nw.subscribe("canRecordReplays", (() => {
          IH(nw) ? Vw() : NH(nw) && Iw()
        }))), () => {
          this.recordedOptions.stop()
        }, nH(tw.recorder), (0, EW.i)((ww => {
          let {
            action: dw,
            down: xw
          } = ww;
          var sw;
          xw && (null === (sw = (0, OW.k)()) || void 0 === sw || sw.keyDown(dw))
        }))];
        const Nw = () => {
          const ww = tw.currentViewer;
          return !0 === (null === ww || void 0 === ww ? void 0 : ww.isOpen) ? ww : null
        };
        (0, xW.g)({
          open: (ww, dw) => this.open(ww, dw),
          replayKey: () => {
            var ww, dw;
            return null !== (ww = null === (dw = Nw()) || void 0 === dw ? void 0 : dw.id) && void 0 !== ww ? ww : null
          },
          maxBytes: EH,
          saveRefusal: () => {
            var ww, dw;
            return null !== (ww = null === (dw = Nw()) || void 0 === dw ? void 0 : dw.saveRefusal) && void 0 !== ww ? ww : null
          },
          encode: () => {
            var ww, dw;
            return null !== (ww = null === (dw = Nw()) || void 0 === dw ? void 0 : dw.save()) && void 0 !== ww ? ww : Promise.resolve(null)
          },
          fileHandle: () => {
            var ww, dw;
            return null !== (ww = null === (dw = tw.currentViewer) || void 0 === dw ? void 0 : dw.fileHandle) && void 0 !== ww ? ww : null
          },
          markSaved: (ww, dw) => {
            var xw;
            null === (xw = tw.currentViewer) || void 0 === xw || xw.markSaved(ww, dw)
          }
        })
      }
      netEvent(ww) {
        if ("connection" === ww.type)
          if (ww.phase === tw.U.Activated) {
            this.activeConn = ww.conn;
            const dw = this.deps.sessionInfo(ww.conn);
            null !== dw && (this.runtime.activated({
              lobbyType: (0, aw.o)(dw.lobbyName),
              gameNameWithVariation: dw.gameNameWithVariation,
              lobbyName: dw.lobbyName
            }), this.recordedOptions.sendAll())
          } else ww.phase !== tw.U.Left && ww.phase !== tw.U.Closed || ww.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ww of this.stops) ww();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, OW.p)() === this.runtime && (0, OW.y)(null), (0, OW.l)() === this.freecam && (0, OW.x)(null), (0, xW.g)(JH), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ww, dw) {
        const {
          running: xw
        } = this.deps;
        if (xw.isStopped) throw new Error(sW.c.coreStopped.text);
        if (ww.byteLength > EH) throw new Error(sW.c.cantOpen.text);
        const sw = performance.now();
        let Kw;
        try {
          Kw = await async function(ww) {
            const dw = await ww.loadViewer();
            return dw.inPlayback || (0, Jv.P)().leaveGame(null), dw
          }(this.runtime)
        } catch (ow) {
          throw console.warn(`${tH} the replay viewer didn't load`, ow), new Error(sW.c.viewerLoadFailed.text)
        }
        if (xw.isStopped) throw new Error(sW.c.coreStopped.text);
        await Kw.open(ww, dw), (0, wW.T)(performance.now() - sw)
      }
    }
    var iH = xw(42158),
      aH = xw(42249),
      AH = xw(44721),
      jH = xw(44833),
      hH = xw(4181),
      qH = xw(44757);
    class uH extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class rH extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${AH.c} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function lH(ww) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const dw = URL.createObjectURL(new Blob([ww], {
        type: "text/javascript"
      }));
      let xw;
      try {
        xw = new Worker(dw)
      } catch (sw) {
        throw URL.revokeObjectURL(dw), sw
      }
      return {
        worker: xw,
        stop: () => {
          xw.terminate(), URL.revokeObjectURL(dw)
        }
      }
    }
    const kH = new class {
        constructor() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lH;
          this.start = ww, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(ww, dw) {
          return new Promise(((xw, sw) => {
            let Kw;
            try {
              var ow;
              Kw = null !== (ow = this.running) && void 0 !== ow ? ow : this.started()
            } catch (Ww) {
              return void sw(Ww)
            }
            const vw = this.nextJob++;
            this.jobs.set(vw, {
              resolve: xw,
              reject: sw
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const Ow = ww.slice();
            Kw.worker.postMessage({
              job: vw,
              png: Ow.buffer,
              maxSide: dw
            }, [Ow.buffer])
          }))
        }
        started() {
          const ww = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return ww.worker.onmessage = ww => {
            this.answered(ww.data)
          }, ww.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, ww.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = ww, ww
        }
        answered(ww) {
          const dw = null !== ww && void 0 !== ww ? ww : {},
            xw = "number" === typeof dw.job ? this.jobs.get(dw.job) : void 0;
          if (void 0 === xw) return;
          this.jobs.delete(dw.job);
          const {
            width: sw,
            height: Kw,
            texels: ow
          } = dw;
          "number" === typeof sw && "number" === typeof Kw && ow instanceof Uint8Array && ow.length === sw * Kw && sw > 0 ? xw.resolve({
            texels: ow,
            width: sw,
            height: Kw
          }) : xw.reject(new Error("string" === typeof dw.error ? dw.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(ww) {
          const dw = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const xw = [...this.jobs.values()];
          this.jobs.clear();
          for (const sw of xw) sw.reject(null !== ww && void 0 !== ww ? ww : new Error("the R8 texels worker stopped"));
          null === dw || void 0 === dw || dw.stop()
        }
      },
      QH = {
        takes: AH.E,
        decode: (ww, dw) => kH.decode(ww, dw),
        register: ww => {
          let {
            texels: dw,
            width: xw,
            height: sw
          } = ww;
          return (0, AH.y)(dw, xw, sw)
        }
      },
      RH = new Set;

    function zH(ww, dw) {
      const xw = dw instanceof Error ? dw.message : String(dw);
      !RH.has(xw) && RH.size < 4 && (RH.add(xw), console.warn(`skyTexels: ${ww} didn't decode to R8 texels; the stars load as bitmaps`, dw))
    }
    const eH = [1e3, 3e3, 9e3];
    class GH {
      constructor(ww) {
        this.host = ww, this.sets = new Map, this.table = [], this.generation = 0, this.kD = !1
      }
      onEvent(ww) {
        const dw = function(ww) {
          if (ww.byteLength !== tw.Pd) return null;
          const dw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
          return {
            want: dw.getUint16(0, !0),
            release: dw.getUint16(2, !0)
          }
        }(ww);
        dw && !this.kD && (dw.release !== tw.Rd && this.release(dw.release), dw.want !== tw.Rd && this.want(dw.want))
      }
      reset(ww) {
        if (!this.kD) {
          for (const [ww, dw] of this.sets) "ready" === dw.state && this.releaseAll(dw.distinct), this.sets.delete(ww);
          this.table = ww, this.generation++
        }
      }
      dispose() {
        if (this.kD) return;
        this.kD = !0, this.generation++, this.table = [];
        const ww = [...this.sets.values()];
        this.sets.clear();
        let dw = null;
        for (const sw of ww)
          for (const ww of "ready" === sw.state ? sw.distinct : []) try {
            this.host.FX(ww)
          } catch (xw) {
            dw ??= {
              error: xw
            }
          }
        if (dw) throw dw.error
      }
      isReady(ww) {
        var dw;
        return "ready" === (null === (dw = this.sets.get(ww)) || void 0 === dw ? void 0 : dw.state)
      }
      want(ww) {
        const dw = this.sets.get(ww);
        if ("loading" === (null === dw || void 0 === dw ? void 0 : dw.state)) return dw.wanted = !0, void this.capAnswer(ww, dw);
        if ("ready" === (null === dw || void 0 === dw ? void 0 : dw.state)) return void this.host.sendReady(ZH(ww, dw.images, dw.size));
        const xw = this.table[ww];
        if (!xw || 1 !== xw.urls.length && xw.urls.length !== tv.Qc.CubeFaces) return this.host.sendReady(XH(ww)), void this.host.onLoadFailed(ww, "", new Error(`no image set ${ww}`));
        const sw = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ww, sw), this.load(ww, xw, sw, this.generation, 0), this.capAnswer(ww, sw)
      }
      capAnswer(ww, dw) {
        this.host.wait(4e3, (() => {
          this.sets.get(ww) === dw && dw.wanted && this.host.sendReady(XH(ww))
        }))
      }
      load(ww, dw, xw, sw, Kw) {
        const ow = [...new Set(dw.urls)];
        Promise.allSettled(ow.map((ww => this.host.loadImage(ww, dw)))).then((vw => {
          const Ow = vw.flatMap((ww => "fulfilled" === ww.status ? [ww.value] : [])),
            Ww = sw === this.generation && this.sets.get(ww) === xw,
            Sw = vw.findIndex((ww => "rejected" === ww.status));
          if (!Ww || !xw.wanted) return this.kD ? void this.releaseAfterDispose(Ow.map(FH)) : (this.releaseAll(Ow.map(FH)), void(Ww && this.sets.delete(ww)));
          Sw < 0 ? this.loaded(ww, dw, ow, Ow) : (this.releaseAll(Ow.map(FH)), this.host.sendReady(XH(ww)), Kw < eH.length ? this.host.wait(eH[Kw], (() => {
            sw === this.generation && this.sets.get(ww) === xw && (xw.wanted ? this.load(ww, dw, xw, sw, Kw + 1) : this.sets.delete(ww))
          })) : (this.sets.delete(ww), this.host.onLoadFailed(ww, ow[Sw], vw[Sw].reason)))
        }))
      }
      loaded(ww, dw, xw, sw) {
        const [Kw] = sw, ow = [Kw.width, Kw.height], vw = sw.every((ww => ww.width === ow[0] && ww.height === ow[1])), Ow = dw.urls.length === tv.Qc.CubeFaces;
        if (!vw || ow[0] <= 0 || ow[1] <= 0 || ow[0] > 65535 || ow[1] > 65535 || Ow && ow[0] !== ow[1]) {
          this.releaseAll(sw.map(FH)), this.sets.delete(ww), this.host.sendReady(XH(ww));
          const xw = sw.map((ww => `${ww.width}x${ww.height}`));
          return void this.host.onLoadFailed(ww, dw.urls[0], new Error(`set ${ww}'s images can't make its texture: ${xw.join(", ")}`))
        }
        const Ww = dw.urls.map((ww => sw[xw.indexOf(ww)].id)),
          Sw = sw.map(FH);
        this.sets.set(ww, {
          state: "ready",
          images: Ww,
          distinct: Sw,
          size: ow
        }), this.host.sendReady(ZH(ww, Ww, ow))
      }
      release(ww) {
        const dw = this.sets.get(ww);
        "loading" === (null === dw || void 0 === dw ? void 0 : dw.state) ? dw.wanted = !1: "ready" === (null === dw || void 0 === dw ? void 0 : dw.state) && (this.releaseAll(dw.distinct), this.sets.delete(ww))
      }
      releaseAll(ww) {
        for (const dw of ww) this.host.FX(dw)
      }
      releaseAfterDispose(ww) {
        for (const dw of ww) try {
          this.host.FX(dw)
        } catch {}
      }
    }

    function FH(ww) {
      return ww.id
    }

    function ZH(ww, dw, xw) {
      const sw = new Uint8Array(tv.Qc.SkyImagesReadyBytes),
        Kw = new DataView(sw.buffer);
      return Kw.setUint16(0, ww, !0), Kw.setUint16(2, dw.length, !0), Kw.setUint16(4, xw[0], !0), Kw.setUint16(6, xw[1], !0), dw.slice(0, tv.Qc.CubeFaces).forEach(((ww, dw) => {
        Kw.setUint32(8 + 4 * dw, ww, !0)
      })), sw
    }

    function XH(ww) {
      const dw = new Uint8Array(tv.Qc.SkyImagesReadyBytes),
        xw = new DataView(dw.buffer);
      return xw.setUint16(0, ww, !0), xw.setUint16(2, tv.Qc.Failed, !0), dw
    }
    const BH = new class {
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
      request(ww, dw) {
        let {
          downloads: xw = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((sw, Kw) => {
          const ow = {
              resolve: sw,
              reject: Kw
            },
            vw = this.byKey.get(ww);
          if (void 0 !== vw) {
            var Ow;
            const dw = vw.request,
              sw = xw && (null !== (Ow = this.olderByKey.get(ww)) && void 0 !== Ow ? Ow : 0) >= 1;
            if ("waiting" === vw.state || "running" === vw.state || sw) return vw.request = ow, void(null === dw || void 0 === dw || dw.reject(new uH));
            vw.request = null, vw.older = !0, this.countOlder(ww, 1), null === dw || void 0 === dw || dw.reject(new uH)
          }
          const Ww = {
            key: ww,
            state: "waiting",
            make: dw,
            request: ow,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(ww, Ww), this.waiting.push(Ww), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(ww) {
        let dw;
        ww.state = "running", this.inSlots.add(ww), ww.slotTimer = setTimeout((() => {
          ww.slotTimer = null, ww.state = "overdue", this.freeOverdueSlots()
        }), qH.e), ww.abandonTimer = setTimeout((() => {
          ww.abandonTimer = null, this.leave(ww), ww.state = "abandoned";
          const dw = ww.request;
          ww.request = null, null === dw || void 0 === dw || dw.reject(new rH), this.freeOverdueSlots()
        }), AH.c);
        try {
          dw = ww.make()
        } catch (xw) {
          dw = Promise.reject(xw)
        }
        dw.then((dw => {
          this.settle(ww, dw, null)
        }), (dw => {
          this.settle(ww, null, dw)
        }))
      }
      leave(ww) {
        this.inSlots.delete(ww), "hung" === ww.state && this.hung--
      }
      countOlder(ww, dw) {
        var xw;
        const sw = (null !== (xw = this.olderByKey.get(ww)) && void 0 !== xw ? xw : 0) + dw;
        sw > 0 ? this.olderByKey.set(ww, sw) : this.olderByKey.delete(ww)
      }
      freeOverdueSlots() {
        for (const ww of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === ww.state && (this.inSlots.delete(ww), ww.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(ww, dw, xw) {
        for (const ow of [ww.slotTimer, ww.abandonTimer]) null !== ow && clearTimeout(ow);
        ww.slotTimer = null, ww.abandonTimer = null, this.leave(ww), ww.older && this.countOlder(ww.key, -1);
        const sw = this.byKey.get(ww.key);
        sw === ww && this.byKey.delete(ww.key);
        const Kw = ww.request;
        if (ww.request = null, null === dw) null === Kw || void 0 === Kw || Kw.reject(xw);
        else if (null !== Kw) Kw.resolve(dw);
        else if (void 0 !== sw && sw !== ww && null !== sw.request) {
          const xw = sw.request;
          sw.request = null, "waiting" === sw.state && (this.waiting.splice(this.waiting.indexOf(sw), 1), this.byKey.delete(ww.key)), xw.resolve(dw)
        } else dw.close();
        this.freeOverdueSlots()
      }
    };
    async function LH(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QH;
      const {
        orientation: sw
      } = dw;
      let Kw, ow;
      try {
        Kw = await (0, hH.C)(ww)
      } catch (Ow) {
        throw new AH.g("fetch", ww, {
          cause: Ow
        })
      }
      if (!0 === dw.r8 && "none" === sw && xw.takes()) {
        const dw = await async function(ww, dw, xw, sw) {
          let Kw;
          try {
            Kw = await sw.decode(ww, xw)
          } catch (vw) {
            return zH(dw, vw), null
          }
          const ow = sw.register(Kw);
          return null === ow ? (zH(dw, new Error("the renderer no longer takes R8 texels")), null) : {
            id: ow,
            width: Kw.width,
            height: Kw.height
          }
        }(Kw, ww, 1024, xw);
        if (null !== dw) return dw
      }
      try {
        ow = await BH.request({}, (() => wb(Kw, sw)))
      } catch (Ow) {
        throw new AH.g("decode", ww, {
          cause: Ow
        })
      }
      const vw = Kw.byteLength <= ow.width * ow.height * 4 ? Kw : null;
      return {
        id: (0, AH.v)(ow, null !== vw && void 0 !== vw ? vw : new Uint8Array(0), gH(vw, ww, sw), ww),
        width: ow.width,
        height: ow.height
      }
    }

    function gH(ww, dw, xw) {
      const sw = {};
      return () => BH.request(sw, (async () => wb(null !== ww && void 0 !== ww ? ww : await (0, hH.C)(dw), xw)), {
        downloads: null === ww
      })
    }
    async function wb(ww, dw) {
      const xw = new Blob([ww.slice()]);
      let sw = await createImageBitmap(xw, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: dw
      });
      const Kw = 1024 / Math.max(sw.width, sw.height);
      if (Kw < 1) {
        const ww = sw;
        try {
          sw = await createImageBitmap(ww, {
            resizeWidth: Math.max(1, Math.round(ww.width * Kw)),
            resizeHeight: Math.max(1, Math.round(ww.height * Kw)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          ww.close()
        }
      }
      return sw
    }
    var db = xw(3246),
      xb = xw(39507),
      sb = (xw(1023), xw(6561));
    const Kb = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function ob(ww) {
      return ww.map((ww => ww.replace(Kb, "/textures/skyBoxes/$1/1024/$2")))
    }
    const vb = db.g.length,
      Ob = new Set([...db.g, "earth"]);

    function Wb(ww) {
      const dw = [],
        xw = [],
        sw = (ww, sw) => {
          if ("custom" === sw.type) {
            xw.push({
              id: ww,
              kind: tv.Qc.KindCustom,
              set: dw.length,
              earth: null
            });
            const Kw = [sw.px, sw.py, sw.pz, sw.nx, sw.ny, sw.nz];
            dw.push({
              urls: ob(Kw),
              orientation: "none"
            })
          } else xw.push({
            id: ww,
            kind: tv.Qc.KindEarth,
            set: 0,
            earth: sw
          })
        };
      db.g.forEach(((dw, xw) => {
        var Kw;
        sw(xw, null !== (Kw = Sb(ww[dw])) && void 0 !== Kw ? Kw : xb.o[dw])
      }));
      const Kw = Sb(ww.earth);
      "earth" === (null === Kw || void 0 === Kw ? void 0 : Kw.type) && sw(vb, Kw);
      const ow = new TextEncoder,
        vw = [],
        Ow = [];
      for (const [mw, Dw] of Object.entries(ww)) {
        const ww = Ob.has(mw) ? null : Sb(Dw);
        if (null === ww) continue;
        const dw = ow.encode(mw);
        dw.length > 255 ? Ow.push(`Ignoring texture pack skybox ${mw}, whose name is over 255 bytes`) : vw.length === tv.Qc.MaxAdded ? Ow.push(`Ignoring texture pack skybox ${mw}, past the ${tv.Qc.MaxAdded} skies a pack can add`) : (vw.push(dw), sw(tv.Qc.AddedId, ww))
      }
      const Ww = dw.length;
      dw.push({
        urls: xb.h.map((ww => xb.k + ww)),
        orientation: "none",
        r8: !0
      }), dw.push({
        urls: [xb.l],
        orientation: "flipY"
      }), dw.push({
        urls: [xb.e],
        orientation: "flipY"
      });
      const Sw = tv.Qc.SkyTableHeaderBytes + xw.length * tv.Qc.SkyTableEntryBytes,
        Cw = new Uint8Array(Sw + vw.reduce(((ww, dw) => ww + 1 + dw.length), 0)),
        Hw = new DataView(Cw.buffer);
      Hw.setUint16(0, Ww, !0), Hw.setUint16(2, Ww + 1, !0), Hw.setUint16(4, Ww + 2, !0), Hw.setUint16(6, xw.length, !0), xw.forEach(((ww, dw) => {
        const xw = tv.Qc.SkyTableHeaderBytes + dw * tv.Qc.SkyTableEntryBytes;
        Hw.setUint16(xw, ww.id, !0), Hw.setUint8(xw + 2, ww.kind);
        const sw = xw + 4;
        ww.earth ? function(ww, dw, xw) {
          const sw = ww;
          let Kw = 0,
            ow = 0;
          for (const [vw, Ow] of Cb) {
            const ww = sw[vw];
            "number" === typeof ww && Number.isFinite(ww) && (dw.setFloat32(xw + 4 * Ow, ww, !0), Kw |= 1 << Ow)
          }
          for (const [vw, Ow, Ww] of Hb) {
            const ww = sw[vw];
            Array.isArray(ww) && 3 === ww.length && ww.every((ww => "number" === typeof ww && Number.isFinite(ww))) && (ww.forEach(((ww, sw) => {
              dw.setFloat32(xw + Ww + 4 * sw, ww, !0)
            })), Kw |= Ow)
          }
          bb.forEach(((ww, ow) => {
            let [vw, Ow] = ww;
            const Ww = sw[vw];
            "number" === typeof Ww && Number.isFinite(Ww) && (dw.setFloat32(xw + tv.T.CameraOffsetAt + 4 * ow, Ww, !0), Kw |= Ow)
          }));
          for (const [vw, Ow] of mb) {
            const ww = sw[vw];
            null !== ww && void 0 !== ww && (Kw |= Ow, ww && (ow |= Ow >>> 14))
          }
          dw.setUint32(xw + tv.T.PresentAt, Kw, !0), dw.setUint8(xw + tv.T.FlagsAt, ow)
        }(ww.earth, Hw, sw) : Hw.setUint16(sw, ww.set, !0)
      }));
      let bw = Sw;
      for (const mw of vw) Cw[bw] = mw.length, Cw.set(mw, bw + 1), bw += 1 + mw.length;
      return {
        payload: Cw,
        sets: dw,
        leftOut: Ow
      }
    }

    function Sb(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const dw = ww;
      if ("earth" === dw.type) return ww;
      return "custom" === dw.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ww => {
        const xw = dw[ww];
        return "string" === typeof xw && xw.length > 0
      })) ? ww : null
    }
    const Cb = [
        ["inclination", tv.T.Inclination],
        ["turbidity", tv.T.Turbidity],
        ["luminance", tv.T.Luminance],
        ["rayleigh", tv.T.Rayleigh],
        ["mieCoefficient", tv.T.MieCoefficient],
        ["mieDirectionalG", tv.T.MieDirectionalG],
        ["distance", tv.T.Distance],
        ["azimuth", tv.T.Azimuth]
      ],
      Hb = [
        ["sunPosition", tv.T.SunPosition, tv.T.SunPositionAt],
        ["up", tv.T.Up, tv.T.UpAt],
        ["vertexTint", tv.T.VertexTint, tv.T.VertexTintAt]
      ],
      bb = [
        ["xCameraOffset", tv.T.CameraOffsetX],
        ["yCameraOffset", tv.T.CameraOffsetY],
        ["zCameraOffset", tv.T.CameraOffsetZ]
      ],
      mb = [
        ["useSunPosition", tv.T.UseSunPosition],
        ["dithering", tv.T.Dithering],
        ["infiniteDistance", tv.T.InfiniteDistance]
      ];

    function Db(ww, dw, xw) {
      const sw = new tb({
        writeCmd: ww,
        warn: dw,
        followPack: Yb(xw, dw)
      });
      return sw.start(), sw
    }

    function Yb(ww, dw) {
      return xw => {
        let sw = () => {};
        const Kw = ww((ww => {
          sw(), sw = () => {}, null !== ww ? sw = ww.subscribe((ww => {
            xw(function(ww, dw, xw) {
              if ("object" !== typeof ww || null === ww) return null;
              const sw = ww.skyBoxes;
              if ("object" !== typeof sw || null === sw) return null;
              if ("player" === dw) return sw;
              return Object.fromEntries(Object.entries(sw).filter((ww => {
                let [dw, sw] = ww;
                return !! function(ww) {
                  if ("object" !== typeof ww || null === ww) return !1;
                  return "earth" === ww.type || Object.entries(ww).every((ww => {
                    let [dw, xw] = ww;
                    return "type" === dw || ("" === (sw = xw) || null !== function(ww) {
                      var dw, xw, sw;
                      return "string" !== typeof ww ? null : null !== (dw = null === (xw = cb.exec(ww)) || void 0 === xw || null === (sw = xw.groups) || void 0 === sw ? void 0 : sw.base64) && void 0 !== dw ? dw : null
                    }(sw));
                    var sw
                  }))
                }(sw) || (xw(`Ignoring texture pack skybox ${dw}, whose faces are not all data URLs`, null), !1)
              })))
            }(ww.pack, null === ww.gameSource ? "player" : "customGame", dw))
          })) : xw(null)
        }));
        return () => {
          Kw(), sw()
        }
      }
    }
    class tb {
      constructor(ww) {
        var dw, xw, sw;
        this.host = ww, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.kD = !1, this.wait = null !== (dw = ww.wait) && void 0 !== dw ? dw : (ww, dw) => {
          setTimeout(dw, ww)
        }, this.loader = new GH({
          loadImage: null !== (xw = ww.loadImage) && void 0 !== xw ? xw : LH,
          FX: null !== (sw = ww.FX) && void 0 !== sw ? sw : AH.C,
          sendReady: ww => {
            this.queue.push({
              kind: tv.Qc.SkyImagesReady,
              payload: ww
            })
          },
          onLoadFailed: (dw, xw, sw) => {
            ww.warn(`sky image set ${dw} (${xw}) didn't load: the last sky stays`, sw)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(jH.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((ww => {
          this.write(null !== ww && void 0 !== ww ? ww : {})
        }))
      }
      onEvent(ww) {
        this.loader.onEvent(ww)
      }
      drain() {
        if (0 === this.queue.length) return;
        let ww = 0;
        for (; ww < this.queue.length && this.host.writeCmd(this.queue[ww].kind, 0, this.queue[ww].payload);) ww++;
        ww > 0 && this.queue.splice(0, ww)
      }
      dispose() {
        this.kD = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ww) {
        if (this.kD) return;
        const dw = Wb(ww);
        if (!(this.written && (xw = this.written, sw = dw, xw.payload.length === sw.payload.length && xw.payload.every(((ww, dw) => ww === sw.payload[dw])) && xw.sets.length === sw.sets.length && xw.sets.every(((ww, dw) => {
            const xw = sw.sets[dw];
            return ww.orientation === xw.orientation && ww.urls.length === xw.urls.length && ww.urls.every(((ww, dw) => ww === xw.urls[dw]))
          }))))) {
          var xw, sw;
          for (const ww of dw.leftOut) this.host.warn(ww, null);
          this.written = dw, this.loader.reset(dw.sets), this.queue = this.queue.filter((ww => ww.kind !== tv.Qc.SkyImagesReady)), this.queue.push({
            kind: tv.Qc.SkyTable,
            payload: dw.payload
          })
        }
      }
    }
    const cb = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Mb = xw(4736);

    function nb(ww, dw) {
      return 1e3 / ww >= .85 * dw
    }

    function Vb(ww) {
      return null !== ww && ww >= 48
    }

    function Ib(ww) {
      return 1e3 / (Vb(ww) ? ww : 60)
    }
    const Nb = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function Pb(ww, dw) {
      let {
        busyMs: xw,
        frameMs: sw
      } = ww;
      if (xw / dw < .9) return null;
      const Kw = sw - xw;
      return xw / sw >= .85 || Kw < 3 ? "main_saturated" : Kw < dw + 2 ? "main_partial" : null
    }

    function yb(ww, dw) {
      let {
        busyMs: xw,
        frameMs: sw
      } = ww;
      return xw / dw <= .6 || sw - xw >= dw + 6 ? "downstream" : "unclear"
    }

    function Eb(ww) {
      let {
        frameMs: dw,
        refreshHz: xw,
        windowRefreshHz: sw,
        slowFrames: Kw
      } = ww;
      if (null === dw) return "unknown";
      const ow = Vb(xw);
      if (ow && nb(dw, xw)) return "cap";
      if (!ow && nb(dw, 48)) return "unknown";
      const vw = Ib(xw);
      var Ow;
      if (ow && xw > 60 && nb(dw, 60)) return null === Kw ? Nb.unclear : Nb[null !== (Ow = Pb(Kw, vw)) && void 0 !== Ow ? Ow : yb(Kw, vw)];
      if (null === Kw) return "unknown";
      const Ww = Pb(Kw, vw);
      if (null !== Ww) return Ww;
      const Sw = ow ? null : null !== xw && void 0 !== xw ? xw : sw;
      return null !== Sw && !Vb(sw) && nb(dw, Sw) ? "throttled" : yb(Kw, vw)
    }
    var fb = xw(1696),
      Jb = xw(1760);
    const pb = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class Tb {
      constructor() {
        var ww, dw;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (ww = null === (dw = PerformanceObserver.supportedEntryTypes) || void 0 === dw ? void 0 : dw.includes("long-animation-frame")) && void 0 !== ww && ww, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(ww) {
        this.supported && (this.worst = fb.thisPageLoadSampled ? new Jb.e(ww, (ww => {
          let {
            values: dw,
            context: xw
          } = ww;
          (0, fb.logClientMeasurement)(Jb.c, dw, xw)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((ww => {
          this.onEntries(ww.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const ww = performance.now();
          var dw;
          document.hidden ? (this.closeVisibleSpan(ww), this.closeWorstFrameWindow(), null === (dw = this.worst) || void 0 === dw || dw.flush()) : this.visibleSinceMs = ww
        }), {
          capture: !0
        }))
      }
      markFrame(ww) {
        this.blockingFromMs = ww, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const ww = performance.now();
        this.closeVisibleSpan(ww), this.closeWorstFrameWindow();
        const dw = this.supported ? function(ww) {
          const {
            count: dw,
            durationMs: xw,
            scriptMs: sw,
            foregroundMs: Kw
          } = ww;
          return Kw < 5e3 ? pb : {
            perMin: 6e4 * dw / Kw,
            timeShare: Math.min(1, xw / Kw),
            scriptShare: Math.min(1, sw / Kw)
          }
        }(this.totals) : pb;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : ww, dw
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const ww = "inGame" === Bs.c.get("gameState");
        this.worst.closeWindow(ww && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = ww
      }
      onEntries(ww) {
        if (!document.hidden)
          for (const xw of ww) {
            var dw;
            this.totals.count++, this.totals.durationMs += xw.duration, this.totals.scriptMs += (0, Jb.m)(xw), null === (dw = this.worst) || void 0 === dw || dw.onEntry(xw), xw.startTime + xw.duration > this.blockingFromMs && (this.blockingMs += xw.blockingDuration)
          }
      }
      closeVisibleSpan(ww) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += ww - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var Ub = xw(2650);
    const ib = 5e3;
    class ab {
      constructor(ww) {
        this.onProbe = ww, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(ww) {
        if (this.probedVisit = null !== ww && function(ww) {
            return Ub.c.indexOf(ww[ww.length - 1]) % 4 === 0
          }(ww) && !(0, jW.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var dw;
          null === (dw = this.stopWorker) || void 0 === dw || dw.call(this)
        }
      }
      startWorker() {
        let ww;
        const dw = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          ww = new Worker(dw)
        } catch (Kw) {
          return URL.revokeObjectURL(dw), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", Kw)
        }
        const xw = () => {
            ww.postMessage(!document.hidden)
          },
          sw = () => {
            document.removeEventListener("visibilitychange", xw), ww.terminate(), URL.revokeObjectURL(dw), this.stopWorker === sw && (this.stopWorker = null)
          };
        this.stopWorker = sw, ww.onerror = ww => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", ww.message), sw()
        }, ww.onmessage = xw => {
          if ("number" === typeof xw.data) return URL.revokeObjectURL(dw), void(this.workerClockOffsetMs = xw.data - performance.timeOrigin);
          const [sw, Kw] = xw.data;
          ww.postMessage(sw);
          for (let ww = 0; ww < Kw.length; ww += 2) {
            const dw = Kw[ww + 1];
            this.onProbe(Kw[ww] + this.workerClockOffsetMs, dw - this.baselineRoundTripMs(dw))
          }
        }, document.addEventListener("visibilitychange", xw), xw()
      }
      baselineRoundTripMs(ww) {
        const dw = performance.now();
        if (dw >= this.bucketEndsAtMs) {
          const ww = 6,
            xw = Math.min(ww, Math.floor((dw - this.bucketEndsAtMs) / ib) + 1);
          for (let dw = 0; dw < xw; dw++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - ww), this.bucketEndsAtMs = dw + ib
        }
        const xw = this.recentFastestMs.length - 1;
        return this.recentFastestMs[xw] = Math.min(this.recentFastestMs[xw], ww), Math.min(...this.recentFastestMs)
      }
    }
    const Ab = 4096;
    class jb {
      constructor() {
        this.spanEndMs = new Float64Array(Ab), this.spanCounted = new Uint8Array(Ab), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(ww, dw) {
        this.spanCount === Ab && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const xw = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[xw] = ww, this.spanCounted[xw] = dw ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < ww - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const sw = this.pending;
        this.pending = this.spare, this.spare = sw;
        for (let Kw = 0; Kw < sw.length; Kw += 2) this.onProbe(sw[Kw], sw[Kw + 1]);
        sw.length = 0
      }
      onProbe(ww, dw) {
        const xw = this.spanCount;
        if (0 === xw || ww > this.spanEnd(xw - 1)) return this.pending.push(ww, dw), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let sw = xw - 1;
        for (; sw > 0 && this.spanEnd(sw - 1) >= ww;) sw--;
        0 !== sw && 0 !== this.spanCounted[this.spanHead + sw & 4095] && (this.probes.push([this.spanEnd(sw) - this.spanEnd(sw - 1), dw > 1]), this.delaySumMs += dw)
      }
      spanEnd(ww) {
        return this.spanEndMs[this.spanHead + ww & 4095]
      }
      snapshotAndReset(ww, dw) {
        const {
          probes: xw
        } = this, sw = ww && xw.length >= 50, Kw = {
          busyShare: sw ? hb(xw) : null,
          meanDelayMs: sw ? this.delaySumMs / xw.length : null,
          slowFrames: sw ? qb(xw, dw) : null
        };
        return xw.length = 0, this.delaySumMs = 0, Kw
      }
    }

    function hb(ww) {
      return ww.filter((ww => {
        let [, dw] = ww;
        return dw
      })).length / ww.length
    }

    function qb(ww, dw) {
      const xw = ww.filter((ww => {
          let [xw] = ww;
          return xw >= 1.5 * dw
        })),
        sw = xw.length >= 20 ? xw : ww;
      let Kw = 0;
      for (const [vw] of sw) Kw += 1 / vw;
      const ow = sw.length / Kw;
      return {
        busyMs: hb(sw) * ow,
        frameMs: ow
      }
    }
    class ub {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(ww) {
        var dw;
        ww !== (null !== this.channel) && (null === (dw = this.channel) || void 0 === dw || dw.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, ww && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(ww) {
        this.onRendered = ww
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(ww) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = ww), this.channel.port2.postMessage(null))
      }
      onTask(ww) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(ww), this.busySinceMs < 0 && (this.busySinceMs = ww, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(ww) {
        this.taskUnended = !1, this.inTask && this.closeSpan(ww)
      }
      rendered(ww) {
        var dw;
        this.closeSpan(ww), null === (dw = this.onRendered) || void 0 === dw || dw.call(this, ww)
      }
      onUndrawnFrame(ww, dw) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, ww), this.addBusy(ww, dw)
      }
      onFrameStart(ww, dw) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, ww), this.lastVerdict = this.verdictOf(ww), this.prevStartMs = ww, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = ww, !dw || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(ww, dw) {
        const {
          missed: xw,
          missedMainIdle: sw,
          periodMs: Kw
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === ww) return null;
        const ow = ww < 48 || null !== dw && dw > 1.26 * ww;
        return this.periodMs = ow ? 0 : 1e3 / ww, null === this.channel || 0 === Kw || 0 === this.periodMs ? null : Math.max(Kw / this.periodMs, this.periodMs / Kw) <= 1.26 ? {
          missed: xw,
          missedMainIdle: sw
        } : null
      }
      closeSpan(ww) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, ww), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(ww, dw) {
        const xw = Math.max(ww, this.busyUntilMs);
        dw > xw && (this.busyMs += dw - xw, this.busyUntilMs = dw)
      }
      verdictOf(ww) {
        const {
          periodMs: dw,
          prevStartMs: xw
        } = this;
        if (null === this.channel || 0 === dw || xw < 0 || !this.animated) return "frame_unknown";
        const sw = ww - xw;
        return sw < 1.5 * dw ? "frame_on_time" : sw - this.busyMs >= dw ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var rb = xw(1263);
    const lb = {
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
    class kb {
      constructor(ww) {
        this.minFrameIntervals = ww, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new ub, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new Tb, this.busyShare = new jb, this.busyProbe = new ab(((ww, dw) => {
          this.busyShare.onProbe(ww, dw)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(ww, dw) {
        this.gpuSource = ww, this.longAnimationFrameTracker.start(dw), this.followVisit((0, rb.v)()), this.stopFollowingVisits = (0, rb.r)((ww => {
          this.followVisit(ww)
        }))
      }
      followVisit(ww) {
        this.busyProbe.followVisit(ww), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(ww) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(ww), this.missedFrames.measure(!0)
      }
      stop() {
        var ww;
        null === (ww = this.stopFollowingVisits) || void 0 === ww || ww.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      vI(ww) {
        this.tickMsSum += ww
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(ww, dw, xw) {
        const sw = null !== dw && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(ww, sw), this.missedFrames.onFrameStart(ww, sw), sw && (this.frameTimeSumMs += dw, this.frameTimeCount++, dw > 50 && (this.framesOver50ms++, dw > 100 && this.framesOver100ms++)), xw && this.foregroundFrames++
      }
      reset() {
        var ww;
        null === (ww = this.gpuSource) || void 0 === ww || ww.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(ww, dw) {
        var xw, sw, Kw;
        const ow = this.frameTimeCount >= this.minFrameIntervals,
          vw = ow ? this.frameTimeSumMs / this.frameTimeCount : null,
          Ow = ww => ow && this.frameTimeSumMs >= 5e3 ? 6e4 * ww / this.frameTimeSumMs : null,
          Ww = this.longAnimationFrameTracker.snapshotAndReset(),
          Sw = this.busyShare.snapshotAndReset(this.busyProbe.running, Ib(ww)),
          Cw = null === (xw = this.gpuSource) || void 0 === xw ? void 0 : xw.snapshotAndReset(),
          Hw = this.missedFrames.snapshotAndReset(dw, ww),
          bw = {
            frameMs: vw,
            tickMs: ow ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? Eb({
              frameMs: vw,
              refreshHz: ww,
              windowRefreshHz: dw,
              slowFrames: Sw.slowFrames
            }) : null,
            mainBusyShare: Sw.busyShare,
            mainProbeDelayMs: Sw.meanDelayMs,
            longAnimationFramesPerMin: Ww.perMin,
            longAnimationFrameTimeShare: Ww.timeShare,
            longAnimationFrameScriptShare: Ww.scriptShare,
            framesOver50msPerMin: Ow(this.framesOver50ms),
            framesOver100msPerMin: Ow(this.framesOver100ms),
            missedFramesPerMin: null === Hw ? null : Ow(Hw.missed),
            missedFramesMainIdlePerMin: null === Hw ? null : Ow(Hw.missedMainIdle),
            gpuPassMs: null !== (sw = null === Cw || void 0 === Cw ? void 0 : Cw.passMs) && void 0 !== sw ? sw : null,
            gpuSubmitToDoneMs: null !== (Kw = null === Cw || void 0 === Cw ? void 0 : Cw.submitToDoneMs) && void 0 !== Kw ? Kw : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, bw
      }
    }
    class Qb {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rb;
        this.onChange = ww, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(ww, dw) {
        -1 === this.firstFrameMs && (this.firstFrameMs = ww - dw), this.framesMs += dw
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(ww, dw, xw, sw) {
        const {
          firstFrameMs: Kw,
          framesMs: ow
        } = this, vw = null === xw ? null : xw + .5 * (null !== sw && void 0 !== sw ? sw : 0);
        this.discardWindow(), null === ww || ow < 5e3 || !this.countsTowardChange(ww, dw, vw) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = Kw), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(ww, dw, xw) {
        return this.dropped ? ww >= 48 : 30 === ww && null !== dw && dw >= 48 && null !== xw && xw < 12.5
      }
    }

    function Rb(ww) {
      Ww.m.Mb("refreshRateChange", ww)
    }
    class zb {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new kb(30), this.refreshDrops = new Qb
      }
      get started() {
        return null !== this.paused
      }
      start(ww, dw, xw) {
        this.paused = ww, this.limiterTelemetry.start(dw, xw)
      }
      onAnimationFrame(ww) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(ww), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const dw = ww - this.prevAnimationFrameMs;
            if (dw < 1.5 || dw > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(dw, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(ww, dw), this.prevAnimationFrameIntervalMs = dw
          }
          this.prevAnimationFrameMs = ww
        } else this.discardRefreshWindow()
      }
      onFrameStart(ww) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(ww, null, !1), void this.resetRenderTickChain();
        const dw = ww - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(ww, -1 !== this.prevRenderTickBeginMs && dw <= 400 ? dw : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const dw = ww - this.prevRenderTickBeginMs;
          dw >= 1.5 && dw <= 400 && (this.frameIntervalSumMs += dw, this.frameIntervalSumSqMs += dw * dw, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = ww, this.renderTickStartMs = ww
      }
      onFrameEnd(ww) {
        this.onFrameCpu(ww - this.renderTickStartMs)
      }
      onFrameCpu(ww) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, ww >= 0 && ww < 100 ? (this.cpuFrameMsSum += ww, this.cpuFrameMsCount++) : ww >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      vI(ww) {
        this.isSampling() && this.limiterTelemetry.vI(ww)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var ww;
        const dw = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let xw = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (xw = function(ww) {
          const dw = Math.max(3, Math.floor(.1 * (ww.length - 1))),
            xw = eb(1e3 / ww[dw]),
            sw = function(ww) {
              const dw = 3,
                xw = 1.1 * ww[dw];
              let sw = dw + 1;
              for (; sw < ww.length && ww[sw] <= xw;) sw++;
              return ww[dw + Math.floor((sw - 1 - dw) / 2)]
            }(ww),
            Kw = eb(1e3 / sw);
          if (Kw <= xw) return xw;
          const ow = ww.every((ww => Number.isInteger(ww)));
          return function(ww, dw) {
            const xw = Math.max(.1 * dw, 1);
            let sw = 0;
            for (const Kw of ww) {
              const ww = Math.max(1, Math.round(Kw / dw));
              Math.abs(Kw - ww * dw) <= xw && sw++
            }
            return sw / ww.length
          }(ww, ow ? 1e3 / Kw : sw) >= .9 ? Kw : xw
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let sw = null,
          Kw = null;
        if (this.frameIntervalCount >= 30 && (sw = this.frameIntervalSumMs / this.frameIntervalCount, sw > 0)) {
          const ww = sw * sw,
            dw = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - ww);
          Kw = Math.sqrt(dw) / sw
        }
        var ow;
        null !== xw && this.refreshRateVoteCounts.set(xw, (null !== (ow = this.refreshRateVoteCounts.get(xw)) && void 0 !== ow ? ow : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const vw = null === xw ? null : this.latchedRefreshHz;
        let Ow = null;
        if (null !== vw && null !== sw && null !== dw) {
          1e3 / sw < .85 * vw && (Ow = Math.min(1, Math.max(0, dw / sw)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const Ww = this.limiterTelemetry.snapshotAndReset(null !== (ww = this.latchedRefreshHz) && void 0 !== ww ? ww : this.provisionalRefreshHz(), xw);
        return this.refreshDrops.onWindow(xw, this.latchedRefreshHz, dw, Ww.tickMs), {
          cpuFrameMs: dw,
          refreshHz: vw,
          cpuBottleneck: Ow,
          frameIntervalCv: Kw,
          ...Ww
        }
      }
      provisionalRefreshHz() {
        let ww = null,
          dw = 2;
        for (const [xw, sw] of this.refreshRateVoteCounts) sw > dw && (ww = xw, dw = sw);
        return ww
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
        let ww = 0;
        for (const xw of this.refreshRateVoteCounts.values()) ww += xw;
        if (ww < 20) return this.latchedRefreshHz;
        let dw = this.latchedRefreshHz;
        for (const [xw, sw] of this.refreshRateVoteCounts) {
          sw >= 5 && sw >= .05 * ww && (null === dw || xw > dw) && (dw = xw)
        }
        return dw
      }
    }

    function eb(ww) {
      let dw = Mb.e[0],
        xw = Math.abs(ww - dw);
      for (const sw of Mb.e) {
        const Kw = Math.abs(ww - sw);
        Kw < xw && (dw = sw, xw = Kw)
      }
      return dw
    }
    var Gb = xw(6347),
      Fb = xw(6369);
    class Zb {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, yW.l)(ev.I, (ww => {
          this.onReply((0, PW.d)(ev.I, ww), performance.now())
        }))
      }
      onFrame(ww, dw) {
        null === this.id ? this.id = ww : ww !== this.id && (this.id = ww, this.sentMs = document.hidden ? null : dw, document.hidden || (this.inFlight.push({
          id: ww,
          sentMs: dw
        }), this.inFlight.length > 8 && this.inFlight.shift()))
      }
      onVisibilityChange() {
        this.sentMs = null, this.inFlight.length = 0
      }
      onReply(ww, dw) {
        var xw, sw;
        if ("number" === typeof ww && ww > (null !== (xw = null === (sw = this.answered) || void 0 === sw ? void 0 : sw.id) && void 0 !== xw ? xw : 0)) {
          const xw = this.inFlight.find((dw => {
            let {
              id: xw
            } = dw;
            return xw === ww
          }));
          this.answered = {
            id: ww,
            roundTripMs: void 0 === xw ? null : Math.round(dw - xw.sentMs)
          }, this.inFlight = this.inFlight.filter((dw => {
            let {
              id: xw
            } = dw;
            return xw > ww
          }))
        }
        ww === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(dw - this.sentMs), (0, nv.m)(this.roundTripMs, dw), this.sentMs = null)
      }
      take() {
        const ww = this.roundTripMs;
        return this.roundTripMs = null, ww
      }
      lastAnswered() {
        return this.answered
      }
      stop() {
        this.stopReplies()
      }
    }
    var Xb = xw(39776);
    class Bb {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ww, dw, xw, sw) {
        const Kw = ww - this.sampled >>> 0,
          ow = dw - this.timed >>> 0,
          vw = xw - this.frameUs >>> 0,
          Ow = this.primed;
        return this.sampled = ww, this.timed = dw, this.frameUs = xw, this.primed = !0, !(!Ow || Kw > Xb.j || ow > Xb.j) && (sw && vw <= ow * Xb.i && (this.windowTimed += ow, this.windowUs += vw), sw && Kw > 0)
      }
      reset() {}
      snapshotAndReset() {
        const ww = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: ww,
          submitToDoneMs: null
        }
      }
    }
    const Lb = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class gb {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ww, dw) {
        const xw = Math.min(4096, this.count + dw);
        this.samples.fill(ww, this.count, xw), this.count = xw
      }
      clear() {
        this.count = 0
      }
      take() {
        const ww = this.count;
        if (this.count = 0, ww < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const dw = this.samples.subarray(0, ww).sort(),
          xw = xw => dw[Math.min(ww - 1, Math.floor(xw * ww))];
        return {
          lagP50Ms: xw(.5),
          lagP90Ms: xw(.9)
        }
      }
    }
    class wm {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(ww) {
        "held" === ww ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const ww = this.held + this.drawn,
          dw = ww >= 60 ? this.held / ww : null;
        return this.clear(), dw
      }
    }
    class dm {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new gb, this.frames = new wm
      }
      onFrame(ww, dw, xw) {
        const sw = ww.headerWord(tv.jb.Pacing),
          Kw = ww.headerWord(tv.jb.PacingLagUs),
          ow = (sw >>> tv.Fb.LagsShift) - (this.word >>> tv.Fb.LagsShift) & tv.Fb.CountMask,
          vw = ow > 0 ? (Kw - this.lagUs >>> 0) / ow / 1e3 : 0,
          Ow = this.primed && ow <= 64 && vw <= 6e4;
        this.word = sw, this.lagUs = Kw, this.primed = !0, dw && this.atDefault() && (Ow && ow > 0 && this.lags.add(vw, ow), "paced" === xw ? this.frames.add("held") : "drawn" === xw && this.frames.add("drawn"))
      }
      onPeekHeld(ww) {
        ww && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & tv.Fb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(ww) {
        return ww ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), Lb)
      }
    }
    var xm = xw(54741);
    const sm = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class Km {
      constructor(ww) {
        this.source = ww, this.now = {
          results: 0,
          workerMs: 0,
          Vb: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          Vb: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(ww, dw) {
        if (!this.source(this.now)) return this.beforeMs = -1, sm;
        const {
          now: xw,
          before: sw
        } = this, Kw = ww - this.beforeMs, ow = this.beforeMs < 0;
        if (this.before = xw, this.now = sw, this.beforeMs = ww, this.generated ||= xw.results > 0, ow || Kw <= 0 || !dw || !this.generated) return sm;
        const vw = ww => 6e4 * ww / Kw,
          Ow = (0, xm.b)(xw.Vb, sw.Vb),
          Ww = (0, xm.b)(xw.replaced, sw.replaced),
          Sw = Ow + Ww > 0;
        return {
          busyness: Math.min(1, (0, xm.b)(xw.workerMs, sw.workerMs) / Kw),
          tasksPerMin: vw((0, xm.b)(xw.results, sw.results)),
          keptPerMin: Sw ? vw(Ow) : null,
          replacedPerMin: Sw ? vw(Ww) : null
        }
      }
    }
    var om = xw(44660);
    class Om {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = ww, this.stalled = dw, this.lastBlockingLinkRead = xw, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new om.b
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
      drawn(ww) {
        this.endGap(ww, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(ww) {
        this.lastDrawnMs >= 0 && this.endGap(ww, !0, !1), this.reset()
      }
      endGap(ww, dw) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const xw = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          sw = this.lastDrawnMs < 0 ? 0 : ww - this.lastDrawnMs;
        this.lastDrawnMs = ww, dw && this.firstDrawnMs < 0 && (this.firstDrawnMs = ww);
        const Kw = !this.stallPending && sw > 5e3,
          ow = this.firstDrawnMs >= 0 && ww - this.firstDrawnMs <= 3e4,
          vw = Kw ? this.gap.words(dw, ww, this.lastBlockingLinkRead(ww), ow) : "",
          Ow = Kw ? this.gap.seenTimers(ww) : null;
        this.gap.restart(ww), this.stallPending || (null !== Ow ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(sw, xw.blockingSinceMark(), vw, Ow)
        }), 0)) : xw.markFrame(ww))
      }
      stop() {
        this.gap.stop()
      }
    }
    var Wm = xw(54745),
      Sm = xw(946),
      Cm = xw(2081),
      Hm = xw(44862),
      bm = xw(44615);
    const mm = 5e3;
    class Dm {
      constructor() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
      add(ww) {
        this.ms += ww, this.frames++, ww > Sm.kb && this.long++, ww >= Sm.lb && this.stalls++
      }
      get isLongEnough() {
        return this.ms >= 1e3
      }
      send(ww, dw) {
        this.isLongEnough && dw((0, Sm.Pc)(ww, {
          ms: this.ms,
          frames: this.frames,
          longFrames: this.long,
          stalls: this.stalls
        }), this.ms)
      }
      take(ww) {
        this.ms += ww.ms, this.frames += ww.frames, this.long += ww.long, this.stalls += ww.stalls, ww.reset()
      }
      reset() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
    }
    class Ym {
      constructor() {
        this.newer = new Dm, this.older = new Dm, this.newerEndedMs = -1
      }
      get ms() {
        return this.newer.ms + this.older.ms
      }
      add(ww, dw) {
        this.newer.add(ww), this.newerEndedMs = dw
      }
      release(ww, dw) {
        if (this.newer.ms < 1e3 && dw < this.newerEndedMs + 1e3) return;
        ww.take(this.older);
        const xw = this.older;
        this.older = this.newer, this.newer = xw
      }
      releaseAll(ww) {
        ww.take(this.older), ww.take(this.newer)
      }
      drop() {
        this.newer.reset(), this.older.reset()
      }
    }
    class tm {
      constructor() {
        this.after = new Dm, this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
      came(ww) {
        this.lastMs = ww, this.firstSinceDrawnMs = Math.min(this.firstSinceDrawnMs, ww)
      }
      get justCame() {
        return this.firstSinceDrawnMs !== 1 / 0
      }
      drawn() {
        this.lastBeforeDrawnMs = this.lastMs, this.firstSinceDrawnMs = 1 / 0
      }
      msBefore(ww, dw) {
        const xw = (ww + dw) / 2;
        return ww - (this.firstSinceDrawnMs <= xw ? this.firstSinceDrawnMs : this.lastBeforeDrawnMs)
      }
      reset() {
        this.after.reset(), this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
    }
    class cm {
      constructor() {
        this.hits = new tm, this.kills = new tm, this.clear = new Dm, this.before = new Dm, this.held = new Ym, this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0, this.lastStartMs = -1
      }
      hit(ww) {
        this.hits.came(ww), this.foughtNow()
      }
      killed(ww) {
        this.kills.came(ww), this.foughtNow()
      }
      died(ww) {
        this.killed(ww), this.clearFromMs = 1 / 0
      }
      respawned(ww) {
        this.clearFromMs = ww + 2e3
      }
      drawn(ww, dw) {
        dw && this.firstStartMs < 0 && (this.firstStartMs = ww), dw && this.lastStartMs >= 0 && this.count(this.lastStartMs, ww), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = dw ? ww : -1
      }
      cut() {
        this.lastStartMs = -1
      }
      get hasFight() {
        return this.hits.after.isLongEnough || this.kills.after.isLongEnough
      }
      take(ww) {
        const {
          hasFight: dw
        } = this;
        return dw && (this.hits.after.send("fight_after_hit", ww), this.kills.after.send("fight_after_kill", ww), this.held.releaseAll(this.clear), this.clear.send("fight_clear", ww), this.before.send("fight_before", ww), this.before.reset()), this.startOver(), dw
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
      count(ww, dw) {
        const xw = dw - ww;
        if (xw > mm) return;
        const sw = this.hits.msBefore(ww, dw),
          Kw = this.kills.msBefore(ww, dw);
        sw < 1e3 && this.hits.after.add(xw), Kw < 1e3 && this.kills.after.add(xw);
        this.hits.justCame || this.kills.justCame || Math.min(sw, Kw) < 2e3 || ww < this.clearFromMs || (this.held.release(this.fought ? this.clear : this.before, dw), (this.fought ? this.wantsClear() : this.wantsBefore(ww)) && this.held.add(xw, dw))
      }
      wantsClear() {
        return this.clear.ms + this.held.ms < Math.max(this.hits.after.ms, this.kills.after.ms)
      }
      wantsBefore(ww) {
        return ww >= this.firstStartMs + 1e4 && this.before.ms + this.held.ms < 6e4
      }
    }
    const Mm = Math.random() < .02,
      nm = {
        begun: 0
      };

    function Vm(ww) {
      return Mm ? function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm;
        const xw = new cm;
        let sw = null,
          Kw = null;
        const ow = dw => {
            sw ??= (0, Cm.d)(), xw[dw](ww.frameNowMs())
          },
          vw = (0, uw.l)((() => {
            ow("hit")
          })),
          Ow = (0, yW.l)(tv.Wc.PlayerKilled, (ww => {
            const dw = (0, PW.f)(ww);
            (0, PW.b)(dw) && (0, Hm.b)(dw.killerEId) && ow("killed")
          })),
          Ww = (0, yW.l)(tv.Wc.CustomKillfeed, (ww => {
            const dw = (0, PW.f)(ww);
            if ((0, PW.b)(dw) && (0, PW.b)(dw.victim) && (0, PW.b)(dw.killer)) {
              const {
                killer: ww,
                victim: xw
              } = dw;
              void 0 !== xw.eId && null !== xw.eId && (0, Hm.b)(ww.eId) && ow("killed")
            }
          })),
          Sw = bm.b.events.localPlayerAliveSet.watch((dw => {
            dw ? xw.respawned(ww.frameNowMs()) : ow("died")
          })),
          Cw = () => {
            xw.take(((ww, dw) => {
              null !== Kw && (0, wW.W)({
                milestone: "fight_ms",
                ms: dw,
                value: ww,
                location: Kw
              })
            })) && (sw = null, Kw = null)
          },
          Hw = () => {
            Cw(), sw = null
          };
        return {
          drawn: ow => {
            xw.drawn(ow, ww.inGame() && !(0, uw.d)()), xw.hasFight && null !== sw && null === Kw && dw.begun < 8 && (Kw = sw, dw.begun++, (0, wW.W)({
              milestone: "fight_ms",
              ms: 0,
              value: Sm.gb,
              location: sw
            }))
          },
          cut: () => {
            xw.cut()
          },
          newGame: () => {
            xw.newGame()
          },
          take: Cw,
          gameLeft: Hw,
          stop: () => {
            Hw(), vw(), Ow(), Ww(), Sw()
          }
        }
      }(ww) : null
    }
    class Im {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = ww => {
          this.cancel = null;
          const dw = !0 === ww.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let xw = !1;
          for (; this.steps.length > 0 && (ww.timeRemaining() >= 4 || !xw && dw) && (this.runStep(), xw = !0, (0, CK.b)()););
          xw && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(ww) {
        this.drain(), this.steps = ww, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (ww) {
          queueMicrotask((() => {
            throw ww
          }))
        }
      }
      runStep() {
        const ww = this.steps,
          dw = ww.shift();
        if (void 0 !== dw) try {
          dw() || this.steps !== ww || ww.unshift(dw)
        } catch (xw) {
          throw this.steps = [], xw
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let ww = !1;
          const dw = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            xw = (0, CK.e)((dw => {
              ww = !0, this.onIdle(dw)
            }), {
              timeoutMs: dw
            });
          ww || (this.cancel = xw)
        }
      }
      unschedule() {
        var ww;
        null === (ww = this.cancel) || void 0 === ww || ww.call(this), this.cancel = null
      }
    }
    var Nm = xw(55),
      Pm = xw(2428),
      ym = xw(42846),
      Em = xw(1428),
      fm = xw(44639);

    function Jm(ww) {
      let dw = (0, fm.s)(),
        xw = null;
      const sw = (0, fm.z)(((sw, Kw) => {
        dw = sw, dw ? ww.opened("open_lock") : ((0, fm.f)() && document.hasFocus() && ww.pressed(Kw), null !== xw && (ww.opened(xw), xw = null))
      }));
      let Kw = Bs.c.get("menuStack");
      const ow = Ww.m.subscribe("appManagerUpdated|menuStack", (sw => {
        const ow = function(ww, dw) {
          const xw = (0, Em.V)(dw);
          return null === xw || ww.includes(xw) ? null : "dialog" === xw.kind ? "open_dialog" : "page" === xw.kind && xw.page === Ux.r.SHOP ? "open_shop" : "open_menu"
        }(Kw, sw);
        Kw = sw, null !== ow && (!dw || (0, fm.s)() ? ww.opened(ow) : xw = ow)
      }));
      return () => {
        sw(), Ww.m.unsubscribe(ow)
      }
    }
    var pm = xw(13603),
      Tm = xw(1271);
    const Um = new Set(["open_emote_wheel_undrawn", "open_emote_wheel_recent", "open_emote_wheel_idle", "open_third_person"]);
    const im = Math.random() < .02,
      am = 1e3,
      Am = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((ww => Nm.i[ww]))),
      jm = new Map;
    class hm {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jm;
        this.deps = ww, this.page = dw, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = ww => {
          if ((0, Pm.s)(ww)) return;
          if (this.deps.taskBegan(), ww.target instanceof Element && null !== ww.target.closest(".JoystickZone")) return;
          const dw = ww.target instanceof HTMLCanvasElement;
          "pointerdown" !== ww.type && dw || (this.press = {
            atMs: ww.timeStamp,
            forLockOnly: dw
          })
        }, this.onKeyDown = ww => {
          this.deps.taskBegan(), ww.repeat || (this.press = {
            atMs: ww.timeStamp,
            forLockOnly: Am.has(ww.code)
          })
        }, this.onKeyUp = ww => {
          this.deps.taskBegan(), "Escape" === ww.key && (this.press = {
            atMs: ww.timeStamp,
            forLockOnly: !0
          })
        }
      }
      listen() {
        const ww = new AbortController,
          {
            signal: dw
          } = ww,
          xw = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [vw, Ow] of xw) window.addEventListener(vw, Ow, {
          capture: !0,
          passive: !0,
          signal: dw
        });
        const sw = ["pointerlockchange", "fullscreenchange"];
        for (const vw of sw) window.addEventListener(vw, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: dw
        });
        for (const vw of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...sw]) window.addEventListener(vw, this.deps.taskEnded, {
          passive: !0,
          signal: dw
        });
        const Kw = Jm({
            pressed: ww => {
              this.press = {
                atMs: ww,
                forLockOnly: !1
              }
            },
            opened: ww => {
              this.opened(ww, performance.now())
            }
          }),
          ow = (0, ym.o)((() => {
            (0, ym.e)() && this.opened("open_chat", performance.now())
          }));
        this.emoteWheelAndZoom = function(ww) {
          let dw = -1 / 0,
            xw = -1 / 0,
            sw = !1,
            Kw = 0;
          const ow = xw => {
              (sw || 0 !== (4 & xw.buttons) || xw.altKey) && xw.deltaY > 0 && xw.target instanceof HTMLCanvasElement && xw.timeStamp - dw > ww.maxNotchAgeMs && (dw = xw.timeStamp)
            },
            vw = ww => {
              sw = 0 !== (4 & ww.buttons), "mouseup" !== ww.type && sw && 1 === ww.button && ww.target instanceof HTMLCanvasElement && (xw = ww.timeStamp)
            },
            Ow = (0, Tm.e)("pointermove", (ww => {
              1 === ww.button && vw(ww)
            }));
          window.addEventListener("wheel", ow, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mousedown", vw, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mouseup", vw, {
            capture: !0,
            passive: !0
          });
          const Sw = Ww.m.subscribe("cameraZoomSet", (xw => {
            const sw = Kw,
              ow = dw;
            Kw = xw, dw = -1 / 0, sw > 0 || xw <= 0 || ww.leftFirstPerson(ow)
          }));
          return (0, pm.F)((dw => {
            ww.emoteWheelOpened(function(ww) {
              return null === ww ? "open_emote_wheel_undrawn" : ww < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
            }(dw), xw)
          })), {
            forgetInput: () => {
              dw = -1 / 0, xw = -1 / 0, sw = !1
            },
            stop: () => {
              Ow(), window.removeEventListener("wheel", ow, {
                capture: !0
              }), window.removeEventListener("mousedown", vw, {
                capture: !0
              }), window.removeEventListener("mouseup", vw, {
                capture: !0
              }), Ww.m.unsubscribe(Sw), (0, pm.F)(null)
            }
          }
        }({
          maxNotchAgeMs: am,
          emoteWheelOpened: (ww, dw) => {
            this.emoteWheelOpened(ww, dw, performance.now())
          },
          leftFirstPerson: ww => {
            this.leftFirstPerson(ww, performance.now())
          }
        }), this.unlisten = () => {
          var dw;
          ww.abort(), null === (dw = this.emoteWheelAndZoom) || void 0 === dw || dw.stop(), Kw(), ow()
        }
      }
      stop() {
        var ww;
        null === (ww = this.unlisten) || void 0 === ww || ww.call(this), this.unlisten = null, this.hidden()
      }
      drawn(ww, dw) {
        const xw = ww - this.lastDrawnMs;
        this.lastDrawnMs = ww, this.drewLast = !0;
        const {
          open: sw,
          ending: Kw
        } = this;
        if (null !== Kw && (this.ending = null, xw <= mm && this.deps.inGame() && (this.addFrame(Kw, xw, dw), this.reportWorst(Kw))), null !== sw) {
          if (sw.firstFrameMs < 0) {
            if (sw.firstFrameMs = ww, xw > mm || "open_third_person" === sw.moment) return
          } else if (xw > mm || !this.deps.inGame()) return void(this.open = null);
          this.addFrame(sw, xw, dw), ww - sw.firstFrameMs > 500 && (this.reportWorst(sw), this.open = null)
        }
      }
      addFrame(ww, dw, xw) {
        dw > ww.worstMs && (ww.worstMs = dw, ww.worstVerdict = xw)
      }
      reportWorst(ww) {
        this.deps.report({
          milestone: "open_worst_frame",
          ms: ww.worstMs,
          value: `${ww.value}:${ww.worstVerdict}`
        })
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(ww) {
        this.drewLast = !1;
        const {
          open: dw
        } = this;
        if (null === dw || dw.shown || dw.firstFrameMs < 0) return;
        dw.shown = !0;
        const xw = ww - dw.pressMs;
        xw > 5e3 ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: xw,
          value: dw.value
        })
      }
      hidden() {
        var ww;
        this.open = null, this.ending = null, this.press = null, null === (ww = this.emoteWheelAndZoom) || void 0 === ww || ww.forgetInput(), this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(ww, dw) {
        if (!this.deps.inGame()) return;
        const xw = this.countOpen(ww),
          {
            press: sw
          } = this;
        this.open = null, null === sw || dw - sw.atMs > am || sw.forLockOnly && "open_lock" !== ww || this.watch(ww, xw, sw.atMs) && (this.press = null)
      }
      emoteWheelOpened(ww, dw, xw) {
        var sw, Kw;
        if (!this.deps.inGame()) return;
        const {
          open: ow
        } = this, vw = Math.max(null !== (sw = null === (Kw = this.press) || void 0 === Kw ? void 0 : Kw.atMs) && void 0 !== sw ? sw : -1 / 0, dw);
        if (null !== ow && Um.has(ow.moment) && ow.pressMs === vw) return;
        const Ow = this.countOpen(ww);
        (null === ow || Um.has(ow.moment)) && (this.open = null, xw - vw <= am && this.watch(ww, Ow, vw))
      }
      leftFirstPerson(ww, dw) {
        if (!this.deps.inGame()) return;
        const {
          open: xw
        } = this;
        if (null !== xw && Um.has(xw.moment) && (this.ending = xw, this.open = null), dw - ww > am) return;
        const sw = this.countOpen("open_third_person");
        null === this.open && this.watch("open_third_person", sw, ww)
      }
      countOpen(ww) {
        var dw;
        const xw = null !== (dw = this.page.get(ww)) && void 0 !== dw ? dw : {
          seen: 0,
          timed: 0
        };
        return this.page.set(ww, xw), {
          counts: xw,
          turn: 0 === xw.seen++ ? "turn_first" : "turn_later"
        }
      }
      watch(ww, dw, xw) {
        let {
          counts: sw,
          turn: Kw
        } = dw;
        if (sw.timed >= 3) return !1;
        sw.timed++;
        const ow = this.drewLast && this.deps.inFrame() && "open_third_person" !== ww;
        return this.open = {
          moment: ww,
          value: `${ww}:${Kw}`,
          pressMs: xw,
          firstFrameMs: ow ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }, !0
      }
    }
    var qm = xw(2303),
      um = xw(1061),
      rm = xw(8516),
      lm = xw(44872);
    const km = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Qm {
      constructor(ww) {
        this.deps = ww, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = ww.startedHiddenAtMs, this.hiddenFromStart = ww.startedHiddenAtMs >= 0
      }
      visibilityChanged(ww, dw) {
        if (ww) return this.end(dw, !0), this.hiddenAtMs = dw, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const xw = dw - this.hiddenAtMs,
          sw = this.hiddenFromStart,
          Kw = sw ? lm.g : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(dw);
        const ow = this.deps.menuOpen(),
          vw = ow && !this.menuSeen;
        this.menuSeen ||= ow, !this.deps.sampled || xw < 1e3 || this.sent >= 5 || (this.show = {
          showMs: dw,
          hiddenMs: xw,
          showIndex: this.shows,
          hideCause: Kw,
          startedHidden: sw,
          menuOpen: ow,
          firstMenuShow: vw,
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
      animationFrame(ww) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const dw = this.show;
        if (null !== dw) {
          if (dw.firstRafMs < 0) dw.firstRafMs = ww;
          else {
            const xw = ww - dw.lastRafMs;
            dw.firstGapMs < 0 && (dw.firstGapMs = xw), dw.longestGapMs = Math.max(dw.longestGapMs, xw)
          }
          dw.lastRafMs = ww, ww - dw.showMs >= 2e3 && this.end(ww, !1)
        }
      }
      frameRan(ww, dw) {
        const xw = this.show;
        null !== xw && ("skipped" === dw ? xw.frameSkipped = !0 : (0, rm.e)(dw) && xw.coreRenderUs < 0 && (xw.coreRenderUs = ww.headerWord(tv.jb.RenderUs)))
      }
      stop() {
        var ww, dw;
        null === (ww = this.show) || void 0 === ww || null === (dw = ww.longFrames) || void 0 === dw || dw.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(ww, dw) {
        const xw = this.show;
        if (null === xw) return;
        this.show = null, this.sent++;
        const sw = {
          hidden_ms: Math.round(xw.hiddenMs),
          window_ms: Math.round(ww - xw.showMs),
          show_index: xw.showIndex
        };
        Number.isNaN(xw.hideCause.blurToHideMs) || (sw.blur_to_hide_ms = Math.round(xw.hideCause.blurToHideMs)), Number.isNaN(xw.hideCause.lockLossToHideMs) || (sw.lock_loss_to_hide_ms = Math.round(xw.hideCause.lockLossToHideMs)), xw.firstRafMs >= 0 && (sw.show_to_first_raf_ms = Math.round(Math.max(0, xw.firstRafMs - xw.showMs))), xw.firstGapMs >= 0 && (sw.first_gap_ms = Math.round(xw.firstGapMs), sw.longest_gap_2s_ms = Math.round(xw.longestGapMs)), null !== xw.longFrames && (sw.loaf_blocking_2s_ms = Math.round(xw.longFrames.blockingBetween(xw.showMs, Math.min(ww, xw.showMs + 2e3))), xw.longFrames.stop()), xw.coreRenderUs >= 0 && (sw.core_render_us = xw.coreRenderUs), this.deps.send({
          values: sw,
          context: {
            client: "wasm",
            renderer: km[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== xw.lossesAtShow),
            frame_skipped: String(xw.frameSkipped),
            menu_open_at_show: String(xw.menuOpen),
            first_menu_show_this_page: String(xw.firstMenuShow),
            in_game: String(xw.inGame),
            rehid: String(dw),
            started_hidden: String(xw.startedHidden),
            hide_reason: xw.hideCause.reason
          }
        })
      }
    }

    function Rm() {
      var ww, dw;
      if ("undefined" === typeof PerformanceObserver || null === (ww = null === (dw = PerformanceObserver.supportedEntryTypes) || void 0 === dw ? void 0 : dw.includes("long-animation-frame")) || void 0 === ww || !ww) return null;
      const xw = [],
        sw = ww => {
          xw.push(...ww)
        },
        Kw = new PerformanceObserver((ww => {
          sw(ww.getEntries())
        }));
      return Kw.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(ww, dw) {
          sw(Kw.takeRecords());
          let ow = 0;
          for (const sw of xw) sw.startTime + sw.duration > ww && sw.startTime < dw && (ow += sw.blockingDuration);
          return ow
        },
        stop() {
          Kw.disconnect()
        }
      }
    }
    var zm = xw(39785),
      em = xw(44651);
    var Gm = xw(6564),
      Fm = xw(4727),
      Zm = xw(872),
      Xm = xw(942),
      Bm = xw(997),
      Lm = xw(1005),
      gm = xw(7465),
      wD = xw(7445),
      dD = xw(836),
      xD = xw(6423),
      sD = xw(7922),
      KD = xw(42738),
      oD = xw(6362),
      vD = xw(42569),
      OD = xw(42510),
      WD = xw(39771);
    const SD = {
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
    class CD {
      constructor(ww) {
        this.update = ww, this.data = {}, this.fields = (HD ??= (0, Fm.d)(), HD), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, gm.d)({
          refreshHz: ww.frame.refreshHz,
          msaa: ww.shell.msaa(),
          autoMsaaOff: (0, WD.c)()
        })
      }
      step(ww) {
        const dw = Math.min(this.fields.length, this.next + ww);
        for (; this.next < dw; this.next++) {
          const ww = this.fields[this.next].name;
          this.data[ww] = bD(ww, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let HD = null;

    function bD(ww, dw, xw) {
      var sw, Kw, ow, vw, Ow;
      const {
        shell: Ww,
        frame: Sw,
        pacing: Cw,
        fps: Hw,
        initialFps: bw,
        lightFailures: mw,
        colyseusPing: Dw,
        page: Yw,
        spotDrawn: tw,
        worn: Mw,
        worldgen: nw
      } = dw, {
        canvas: Vw
      } = Ww;
      let Iw;
      if ((0, Zm.Qb)(ww)) Iw = (0, Gb.d)(ww);
      else if ((0, Gb.i)(ww)) Iw = Yw[ww];
      else if ((0, gm.f)(ww)) Iw = xw[ww];
      else switch (ww) {
        case "fps":
          Iw = Hw;
          break;
        case "xC":
          Iw = bw;
          break;
        case "OC":
          Iw = (0, sb.E)((0, em.f)().n);
          break;
        case "WC":
          Iw = Math.max(Vw.width, Vw.height);
          break;
        case "SC":
          Iw = Math.min(Vw.width, Vw.height);
          break;
        case "CC":
          Iw = navigator.hardwareConcurrency || null;
          break;
        case "HC":
          Iw = (0, UW.getWebGpuSupported)();
          break;
        case "bC":
          Iw = null === Ww.fallbackReason ? null : SD[Ww.fallbackReason];
          break;
        case "mC":
          Iw = Sw.cpuFrameMs;
          break;
        case "DC":
          Iw = Sw.refreshHz;
          break;
        case "YC":
          Iw = Sw.cpuBottleneck;
          break;
        case "tC":
          Iw = Sw.frameIntervalCv;
          break;
        case "cC":
          Iw = Sw.frameMs;
          break;
        case "MC":
          Iw = Sw.tickMs;
          break;
        case "JC":
          Iw = Sw.mainBusyShare;
          break;
        case "pC":
          Iw = Sw.mainProbeDelayMs;
          break;
        case "nC":
          Iw = Sw.longAnimationFramesPerMin;
          break;
        case "VC":
          Iw = Sw.longAnimationFrameTimeShare;
          break;
        case "IC":
          Iw = Sw.longAnimationFrameScriptShare;
          break;
        case "NC":
          Iw = Sw.framesOver50msPerMin;
          break;
        case "PC":
          Iw = Sw.framesOver100msPerMin;
          break;
        case "yC":
          Iw = Sw.missedFramesPerMin;
          break;
        case "fC":
          Iw = Sw.missedFramesMainIdlePerMin;
          break;
        case "TC":
          Iw = Sw.gpuPassMs;
          break;
        case "UC":
          Iw = Sw.gpuSubmitToDoneMs;
          break;
        case "iC":
          Iw = Cw.lagP50Ms;
          break;
        case "aC":
          Iw = Cw.lagP90Ms;
          break;
        case "jC":
          Iw = Cw.heldShare;
          break;
        case "ZC":
          Iw = (0, Mb.m)(mw);
          break;
        case "vC":
          Iw = Dw;
          break;
        case "hC":
        case "qC":
        case "uC":
        case "rC":
        case "lC":
        case "kC":
        case "QC":
        case "RC":
        case "zC":
        case "eC":
        case "FC":
        case "dH":
        case "xH":
          Iw = null;
          break;
        case "XC":
          Iw = nw.busyness;
          break;
        case "BC":
          Iw = nw.tasksPerMin;
          break;
        case "gC":
          Iw = nw.keptPerMin;
          break;
        case "wH":
          Iw = nw.replacedPerMin;
          break;
        case "sH":
          Iw = Mw.wearers;
          break;
        case "NH":
          Iw = (0, UW.getPlatformType)();
          break;
        case "PH":
          Iw = (0, UW.getGpuVendor)();
          break;
        case "yH":
          Iw = vD.c[Ww.backend];
          break;
        case "EH":
          Iw = (0, dD.d)();
          break;
        case "fH":
          Iw = (0, UW.getOperatingSystem)();
          break;
        case "JH":
          Iw = (0, UW.getTrafficSource)();
          break;
        case "pH":
          Iw = null !== (sw = Bs.c.get("gameEntrySource")) && void 0 !== sw ? sw : Xm.d;
          break;
        case "TH":
          Iw = null !== (Kw = Sw.frameLimiter) && void 0 !== Kw ? Kw : Xm.d;
          break;
        case "UH":
          Iw = (0, Bm.l)();
          break;
        case "iH":
          Iw = null !== (ow = (0, Lm.i)()) && void 0 !== ow ? ow : Xm.d;
          break;
        case "aH":
          Iw = (0, Bm.e)(Vw.width, Vw.height);
          break;
        case "AH":
          Iw = (0, Fm.h)(-(new Date).getTimezoneOffset());
          break;
        case "QH":
          Iw = null !== (vw = Ww.fallbackReason) && void 0 !== vw ? vw : Xm.d;
          break;
        case "eH":
          Iw = "ready";
          break;
        case "GH":
          Iw = (0, UW.getSoftwareRenderer)();
          break;
        case "hH":
          Iw = (0, xD.c)();
          break;
        case "qH":
          Iw = (0, sD.f)().replayState;
          break;
        case "uH":
          Iw = (0, sD.f)().replaySelection;
          break;
        case "rH":
          Iw = null !== Ww.shaderPackReach() ? "true" : "false";
          break;
        case "lH":
          Iw = KD.shaderPackPage.presetLabel(null !== Ww.shaderPackReach());
          break;
        case "kH": {
          const ww = Ww.shaderPackImpl();
          Iw = null === ww ? "none" : (0, OD.h)(ww, tw);
          break
        }
        case "FH":
          Iw = null !== (Ow = Ww.shaderPackReach()) && void 0 !== Ow && Ow.sceneDepth ? "true" : "false";
          break;
        case "ZH":
          Iw = (0, OD.l)(Ww.shaderPackReach());
          break;
        case "XH":
          Iw = (0, oD.e)();
          break;
        case "BH":
          Iw = um.A;
          break;
        case "Ob":
          Iw = (0, Gb.k)();
          break;
        case "Wb":
          Iw = wD.e;
          break;
        case "Sb":
          Iw = Mw.shownBand;
          break;
        case "Cb":
          Iw = Mw.nearBand;
          break;
        case "jH": {
          const ww = Ww.mF();
          Iw = null === ww ? Xm.d : String(ww);
          break
        }
        case "RH":
        case "zH":
          Iw = Xm.d;
          break;
        default:
          throw new Error(`Unhandled field name: ${ww}`)
      }
      if (void 0 === Iw) throw new Error(`Metric ${ww} has no value`);
      return Iw
    }

    function mD(ww) {
      return new DD(ww)
    }
    class DD {
      constructor(ww) {
        var dw, sw, Kw;
        this.shell = ww, this.tracker = new zb, this.gpu = new Bb, this.pacing = new dm, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new Im, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.joinedSinceNone = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Zb, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.gameJoinedMs = 0, this.mainStall = new Om(this.tracker, ((ww, dw, xw, sw) => {
          this.shell.mainStalled(ww, dw, xw, sw)
        }), (ww => this.shell.YF(ww))), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || this.flush(), this.stopFirstFlushPoll())
        }, this.onVisibility = ww => {
          var dw, xw;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, ww.timeStamp), document.hidden) && (null === (dw = this.opens) || void 0 === dw || dw.hidden(), null === (xw = this.fights) || void 0 === xw || xw.take(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          var ww;
          this.mainStall.unloading(), null === (ww = this.fights) || void 0 === ww || ww.cut()
        }, this.onPageHide = () => {
          var ww;
          null === (ww = this.fights) || void 0 === ww || ww.take(), this.sending.drain()
        }, this.showFrames = function(ww) {
          const dw = fb.thisPageLoadSampled;
          let xw = 0;
          dw && "webgpu" !== ww.backend && ww.canvas.addEventListener("webglcontextlost", (() => {
            xw++
          }));
          const sw = new lm.e,
            Kw = new Qm({
              sampled: dw,
              backend: ww.backend,
              menuOpen: qm.q,
              inGame: () => ww.inGame(),
              renderLosses: () => xw + um.E.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: Rm,
              hideCauses: sw,
              send: ww => {
                let {
                  values: dw,
                  context: xw
                } = ww;
                (0, fb.logClientMeasurement)("tab_show_frames", dw, xw)
              }
            });
          return dw && sw.listen(), Kw
        }(ww), this.opens = function(ww, dw) {
          if (!im) return null;
          const xw = new hm({
            inGame: () => ww.inGame(),
            inFrame: () => ww.inFrame(),
            taskBegan: () => {
              dw.missedFrames.onTask(performance.now())
            },
            taskEnded: () => {
              dw.missedFrames.onTaskEnd(performance.now())
            },
            report: wW.W
          });
          return xw.listen(), dw.judgeFrames((ww => {
            xw.rendered(ww)
          })), xw
        }(ww, this.tracker.limiterTelemetry), this.fights = Vm(ww), this.worldgen = new Km(ww.readWorldgenCounts), (0, zm.j)(ww.backend, ww.canvas, ww.adapterVendor), this.tracker.start((() => !ww.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), dw = "wasm", sw = () => {
          const {
            n: dw,
            sampleCount: xw
          } = (0, em.f)();
          return `${ww.backend}, quality steps aim at up to ${Gm.d.target.maxFps} fps, pixel n ${dw}, msaa ${xw}`
        }, Kw = dw => {
          dw.setLoadCounts(ww.readLoadCounts), this.frameDebug = dw, null !== this.game && dw.joined(!0, this.gameJoinedMs)
        }, (0, fK.m)("frame") && xw.e(44).then((() => xw(65655))).then((ww => {
          let {
            startFrameDebug: xw
          } = ww;
          Kw(xw(dw, sw()))
        }), (ww => {
          console.error("[debug:frame] the frame topic didn't load", ww)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(ww) {
        var dw;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(ww), this.tracker.onAnimationFrame(ww), null === (dw = this.frameDebug) || void 0 === dw || dw.animationFrame()
      }
      lastAnsweredPing() {
        return this.ping.lastAnswered()
      }
      sendsWent(ww, dw, xw) {
        this.ping.onFrame(ww.headerWord(tv.jb.PingSent), dw), this.sendsStartMs = dw, this.sendsEndMs = xw
      }
      frameRan(ww, dw, xw, sw) {
        var Kw, ow, vw;
        this.ping.onFrame(ww.headerWord(tv.jb.PingSent), xw);
        const Ow = this.tracker;
        this.pacing.onFrame(ww, Ow.isSampling(), sw);
        const Ww = ww.headerWord(tv.jb.TickUs) / 1e3 + (0, Jv.R)();
        var Sw;
        (Ow.vI(Ww), this.showFrames.frameRan(ww, sw), null !== this.game) && (null === (Sw = this.frameDebug) || void 0 === Sw || Sw.inGame());
        const Cw = this.sendsStartMs >= dw ? this.sendsEndMs - this.sendsStartMs : 0,
          Hw = Math.max(0, xw - dw - Ww - Cw);
        if ("drawn" !== sw) {
          var bw, mw;
          if (null === (bw = this.frameDebug) || void 0 === bw || bw.wasmFrame(ww, dw, xw, sw, Ow.isSampling(), Ww), Ow.limiterTelemetry.missedFrames.onUndrawnFrame(dw, xw), null === (mw = this.opens) || void 0 === mw || mw.undrawn(), "paced" === sw) this.pacedCpuMs += Hw, this.mainStall.paced();
          else if ("skipped" === sw) {
            var Dw;
            this.mainStall.reset(), null === (Dw = this.fights) || void 0 === Dw || Dw.cut()
          }
          return
        }
        this.followGame(), null === (Kw = this.frameDebug) || void 0 === Kw || Kw.wasmFrame(ww, dw, xw, sw, Ow.isSampling(), Ww), this.mainStall.drawn(dw), Ow.onFrameStart(dw), null === (ow = this.opens) || void 0 === ow || ow.drawn(dw, Ow.limiterTelemetry.missedFrames.verdict), null === (vw = this.fights) || void 0 === vw || vw.drawn(dw);
        this.gpu.onFrame(ww.headerWord(tv.jb.GpuSampled), ww.headerWord(tv.jb.GpuTimed), ww.headerWord(tv.jb.GpuFrameUs), Ow.isSampling()) && Ow.onGpuSampleStarted(), Ow.onFrameCpu(Hw + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(dw)
      }
      framePaced() {
        var ww;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (ww = this.frameDebug) || void 0 === ww || ww.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        null === this.shell.joinedGame() && (this.joinedSinceNone = !0), this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var ww, dw, xw;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), null === (ww = this.frameDebug) || void 0 === ww || ww.left(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (dw = this.opens) || void 0 === dw || dw.stop(), null === (xw = this.fights) || void 0 === xw || xw.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ww = this.shell.joinedGame();
        if (ww !== this.game) {
          var dw;
          const ow = null === this.game;
          if (this.game = ww, null !== ww) {
            var xw;
            const ww = ow || this.joinedSinceNone;
            ww && (this.gameJoinedMs = performance.now()), null === (xw = this.frameDebug) || void 0 === xw || xw.joined(ww)
          } else {
            var sw;
            null === (sw = this.frameDebug) || void 0 === sw || sw.left()
          }
          var Kw;
          if (this.joinedSinceNone = !1, this.tracker.snapshotAndReset(), null === (dw = this.fights) || void 0 === dw || dw.gameLeft(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, ow) this.mainStall.newGame(), null === (Kw = this.fights) || void 0 === Kw || Kw.newGame();
          else this.mainStall.reset()
        }
        return null !== ww
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(ww) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ww
        }
        this.fpsFrames++;
        const dw = ww - this.fpsSpanStartMs;
        if (!(dw < Fb.c)) {
          if (!document.hidden) {
            const xw = 1e3 * this.fpsFrames / dw;
            this.firstSpanFps ??= xw, this.initialFps = this.firstSpanFps, this.fpsOverTime = xw, (0, nv.l)({
              fps: xw,
              startMs: this.fpsSpanStartMs,
              endMs: ww
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ww
        }
      }
      flush() {
        this.sending.drain();
        const ww = this.followGame(),
          {
            cpuFrameMs: dw,
            refreshHz: xw,
            cpuBottleneck: sw,
            frameIntervalCv: Kw,
            ...ow
          } = this.tracker.snapshotAndReset(),
          vw = this.shell.inGame(),
          Ow = vw && this.inGameAtLastFlush,
          Ww = Ow ? ow : function(ww) {
            let {
              frameLimiter: dw
            } = ww;
            return {
              ...lb,
              frameLimiter: null === dw ? null : "unknown"
            }
          }(ow),
          Sw = this.pacing.snapshotAndReset(Ow),
          Cw = (0, Wm.j)();
        this.inGameAtLastFlush = vw;
        const Hw = this.shell.canSend(),
          bw = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && Hw);
        this.ranSinceFlush = !document.hidden && Hw, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const mw = this.shell.shaderPackSpotFrames(),
          Dw = this.spotFramesAtLastFlush,
          Yw = null !== mw && null !== Dw && mw !== Dw && mw > 0;
        if (this.spotFramesAtLastFlush = mw, !ww || !Hw) return;
        const tw = !this.hasFlushedSinceConnect;
        this.hasFlushedSinceConnect = !0;
        const Mw = performance.now(),
          Vw = (0, Gb.t)((0, Gb.q)(Mw), this.unsentPage),
          Iw = new CD({
            shell: this.shell,
            frame: {
              cpuFrameMs: dw,
              refreshHz: xw,
              cpuBottleneck: sw,
              frameIntervalCv: Kw,
              ...Ww
            },
            pacing: Sw,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: Vw,
            spotDrawn: Yw,
            worn: Cw,
            worldgen: bw
          }),
          Nw = this.game;
        let Pw = null,
          yw = !1;
        this.sending.start([() => Iw.step(40), () => (Pw = function(ww) {
          const dw = (0, px.g)((0, Yo.h)(ww)),
            xw = new Uint8Array(nw.ie.BYTES + dw.length);
          return new DataView(xw.buffer).setUint16(0, Yo.e.AnalyticsUpdate, !0), xw.set(dw, nw.ie.BYTES), xw
        }(Iw.data), !0), () => (yw = null !== Pw && this.send(Nw, Vw, Pw), !0), () => (yw && (0, Gb.p)(Iw.data, "wasm", Mw), !0)]), (document.hidden || tw) && this.sending.drain()
      }
      send(ww, dw, xw) {
        return this.shell.joinedGame() === ww && this.shell.canSend() ? function(ww, dw, xw) {
          return (0, mo.c)(), ww(nw.j.Send, dw, xw)
        }(this.shell.writeCmd, tw.Md, xw) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Mb.i), !0) : (this.unsentPage = dw, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = dw, !1)
      }
    }
    var YD = xw(1963),
      tD = xw(1169),
      cD = xw(1279),
      MD = xw(879),
      nD = xw(42862),
      VD = xw(8301);
    const ID = new Set(["forward", "backward", "left", "right"].flatMap((ww => Nm.i[ww]))),
      ND = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class PD {
      constructor(ww) {
        this.deps = ww, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(ww, dw, xw) {
        const sw = yD(ww, dw);
        !this.reported && null !== sw && this.deps.inTouchLayout() && (this.held.add(sw), this.keys.add(`${ww||"none"}/${dw}`), this.since ??= xw)
      }
      keyUp(ww, dw) {
        const xw = yD(ww, dw);
        null !== xw && this.held.delete(xw), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(ww) {
        if (this.reported || null === this.since) return;
        const dw = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === dw) return void this.releaseAll();
        if (ww - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, dw)), this.padInHold ||= this.deps.padActive(), ww - this.since < 1500) return;
        const xw = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, xw || this.stillHolds++, (xw || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: xw,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (xw ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function yD(ww, dw) {
      if ("" !== ww) return ID.has(ww) ? ww : null;
      const xw = dw.toLowerCase();
      return ND.has(xw) ? xw : null
    }

    function ED() {
      const ww = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((ww => ww ? [ww.id.slice(0, 60)] : []));
      return ww.length > 0 ? ww.join(" | ") : "none"
    }

    function fD(ww) {
      const dw = ww.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, fb.logClientLineFromEveryPage)(dw, {
        ...(0, cD.d)(),
        client: "wasm",
        keys: ww.keys.slice(0, 120),
        holds: String(ww.holds),
        max_speed: ww.maxSpeed.toFixed(2),
        active_device: Bs.c.get("activeInputDevice"),
        pads: ED().slice(0, 160),
        pad_holds: String(ww.padHolds),
        focused: String(document.hasFocus()),
        site: MD.siteUsed,
        mobile: String((0, UW.isMobile)()),
        EH: (0, dD.d)(),
        android: String((0, tD.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, tD.k)(navigator.userAgent))
      })
    }

    function JD(ww) {
      const dw = new PD({
        speed: () => function(ww) {
          if (null === ww || void 0 === ww || !ww.isCoreRunning || !ww.localPlayerAlive()) return null;
          const dw = ww.api.apiView;
          return Math.hypot(nw.u.localVel(dw, 0, 0), nw.u.localVel(dw, 0, 2))
        }(ww()),
        inTouchLayout: () => Bs.c.get("isTouchScreen") && "inGame" === Bs.c.get("gameState") && !(0, qm.q)(),
        joystickPushed: nD.c,
        padActive: YD.i,
        report: fD
      });
      let xw = 0;
      const sw = () => {
          window.clearInterval(xw), xw = 0
        },
        Kw = ww => {
          ww.repeat || (0, VD.f)(ww.target) || (dw.keyDown(ww.code, ww.key, performance.now()), dw.timing && 0 === xw && (xw = window.setInterval((() => {
            dw.sample(performance.now()), dw.done ? Ow() : dw.timing || sw()
          }), 100)))
        },
        ow = ww => {
          dw.keyUp(ww.code, ww.key)
        },
        vw = () => {
          dw.releaseAll()
        };
      window.addEventListener("keydown", Kw, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", ow, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", vw);
      const Ow = () => {
        sw(), window.removeEventListener("keydown", Kw, {
          capture: !0
        }), window.removeEventListener("keyup", ow, {
          capture: !0
        }), window.removeEventListener("blur", vw)
      };
      return Ow
    }
    var pD = xw(10422);
    const TD = (0, os.o)("Noticeboard"),
      UD = (0, os.o)("Standing Noticeboard|meta|rot4|lrud");

    function iD(ww) {
      return TD <= ww && ww <= UD
    }
    const aD = new Uint8Array(UD - TD + 1);
    for (let CY = TD; CY <= UD; CY++) aD[CY - TD] = (0, pD.u)(os.m[CY].meta.metaStr);
    const AD = 64,
      jD = AD * AD,
      [hD, qD, uD, rD] = [0, 1, 2, 3];

    function lD(ww) {
      var dw, xw;
      return "string" === typeof(null === ww || void 0 === ww || null === (dw = ww.persisted) || void 0 === dw || null === (xw = dw.shared) || void 0 === xw ? void 0 : xw.text)
    }

    function kD(ww, dw) {
      let [xw, , sw] = dw;
      const [Kw, , ow] = pD.w[ww][qD];
      return xw * Kw + sw * ow
    }

    function QD(ww, dw, xw) {
      return xw[1] - dw[1] || kD(ww, dw) - kD(ww, xw)
    }

    function RD(ww, dw, xw, sw, Kw) {
      var ow;
      let vw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww(dw[0], dw[1], dw[2]);
      if (!(aD[vw - TD] & 1 << xw)) return null;
      const [Ow, Ww, Sw] = pD.w[Kw][xw], Cw = [dw[0] + Ow, dw[1] + Ww, dw[2] + Sw], Hw = ww(Cw[0], Cw[1], Cw[2]), bw = null === (ow = os.m[Hw]) || void 0 === ow ? void 0 : ow.meta;
      return (null === bw || void 0 === bw ? void 0 : bw.rootId) === sw && bw.rot === Kw && aD[Hw - TD] & 1 << (1 ^ xw) ? Cw : null
    }

    function zD(ww, dw, xw, sw) {
      const Kw = ww(dw, xw, sw);
      if (!iD(Kw)) return null;
      const {
        rootId: ow,
        rot: vw
      } = os.m[Kw].meta, Ow = (dw, xw) => {
        let sw = dw,
          Kw = 1;
        for (let Ow = RD(ww, sw, xw, ow, vw); Ow && Kw < AD; Ow = RD(ww, sw, xw, ow, vw)) sw = Ow, Kw++;
        return {
          end: sw,
          cells: Kw
        }
      }, Ww = Ow(Ow([dw, xw, sw], hD).end, uD).end, Sw = Ow(Ww, qD).cells, [Cw, , Hw] = pD.w[vw][qD];
      let bw = 1;
      ww: for (; bw < AD; bw++)
        for (let dw = 0; dw < Sw; dw++)
          if (!RD(ww, [Ww[0] + Cw * dw, Ww[1] - bw + 1, Ww[2] + Hw * dw], rD, ow, vw)) break ww;
      return {
        anchor: Ww,
        rootId: ow,
        rot: vw,
        width: Sw,
        height: bw
      }
    }

    function eD(ww, dw) {
      for (const xw of function(ww) {
          let {
            anchor: dw,
            rot: xw,
            width: sw,
            height: Kw
          } = ww;
          const [ow, , vw] = pD.w[xw][qD], Ow = [];
          for (let Ww = 0; Ww < Kw; Ww++)
            for (let ww = 0; ww < sw; ww++) Ow.push([dw[0] + ow * ww, dw[1] - Ww, dw[2] + vw * ww]);
          return Ow
        }(ww))
        if (lD(dw(xw[0], xw[1], xw[2]))) return xw;
      return null
    }

    function GD(ww, dw, xw, sw, Kw) {
      const ow = ww(xw, sw, Kw);
      if (!iD(ow)) return null;
      const {
        rootId: vw,
        rot: Ow
      } = os.m[ow].meta, Ww = [
        [xw, sw, Kw]
      ], Sw = new Set([Ww[0].join()]);
      let Cw = Ww[0],
        Hw = null;
      for (let bw = 0; bw < Ww.length; bw++) {
        const xw = Ww[bw];
        if (QD(Ow, xw, Cw) < 0 && (Cw = xw), lD(dw(xw[0], xw[1], xw[2]))) {
          const dw = zD(ww, xw[0], xw[1], xw[2]);
          (!Hw || QD(Ow, dw.anchor, Hw.anchor) < 0) && (Hw = dw)
        }
        for (let dw = 0; dw < 4 && Ww.length < jD; dw++) {
          const sw = RD(ww, xw, dw, vw, Ow);
          sw && !Sw.has(sw.join()) && (Sw.add(sw.join()), Ww.push(sw))
        }
      }
      return Hw ??= zD(ww, Cw[0], Cw[1], Cw[2]), {
        cells: Ww,
        topLeft: Cw,
        rect: Hw,
        textCell: eD(Hw, dw)
      }
    }

    function FD(ww, dw, xw) {
      const sw = new Map;
      return function(ww, dw, xw) {
        var sw, Kw, ow, vw, Ow, Ww, Sw;
        const Cw = GD(ww, dw, xw[0], xw[1], xw[2]),
          Hw = Cw ? null !== (sw = Cw.textCell) && void 0 !== sw ? sw : Cw.rect.anchor : xw,
          bw = dw(Hw[0], Hw[1], Hw[2]);
        return {
          pos: [xw[0], xw[1], xw[2]],
          noticeboardSpan: Cw && {
            width: Cw.rect.width,
            height: Cw.rect.height
          },
          text: null !== (Kw = null === bw || void 0 === bw || null === (ow = bw.persisted) || void 0 === ow || null === (vw = ow.shared) || void 0 === vw ? void 0 : vw.text) && void 0 !== Kw ? Kw : "",
          textSize: null !== (Ow = null === bw || void 0 === bw || null === (Ww = bw.persisted) || void 0 === Ww || null === (Sw = Ww.shared) || void 0 === Sw ? void 0 : Sw.textSize) && void 0 !== Ow ? Ow : null
        }
      }(((ww, xw, sw) => dw.eW(ww, xw, sw)), ((dw, xw, Kw) => {
        const ow = `${dw},${xw},${Kw}`;
        return sw.has(ow) || sw.set(ow, (0, Ko.c)(ww, dw, xw, Kw)), sw.get(ow)
      }), xw)
    }

    function ZD(ww) {
      if (ww === uO.c) return 0;
      const dw = (0, QO.d)(ww);
      if (void 0 !== dw && dw <= fv.MAX_BLOCK_ID) return dw;
      const xw = (0, QO.d)(ww.split("|")[0]);
      if (void 0 !== xw && xw <= fv.MAX_BLOCK_ID && (0, fv.rootMetaDescOf)(xw) === ww) return xw;
      throw new Error(`Invalid block name. You sent ${ww}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function XD(ww) {
      const dw = null !== ww && 0 !== (nw.u.playerFlags(ww.api.apiView, 0) & nw.Td.CursorAim);
      dw !== (0, fm.q)() && (0, fm.H)(dw, null !== ww)
    }

    function BD(ww) {
      return (0, zv.d)(ev.A, ww)
    }
    var LD = xw(44885);
    const gD = new class {
      constructor(ww) {
        this.importGame = ww, this.loads = new Map, this.loaded = new Map
      }
      load(ww) {
        const dw = (0, vw.Ib)(ww);
        if (!Ow.has(dw)) return Promise.resolve(void 0);
        let xw = this.loads.get(dw);
        return xw || (xw = this.importGame(dw).then((ww => {
          const xw = ww.default;
          if ("function" !== typeof xw) throw new Error(`${dw}'s client code has no default-exported factory`);
          return this.loaded.set(dw, xw), xw
        })).catch((ww => {
          throw this.loads.delete(dw), ww
        })), this.loads.set(dw, xw)), xw
      }
      loadedFactory(ww) {
        const dw = (0, vw.Ib)(ww);
        if (!Ow.has(dw)) return;
        const xw = this.loaded.get(dw);
        if (!xw) throw new Error(`${dw}'s client code started before it loaded`);
        return xw
      }
    }((ww => xw(54751)(`./${ww}/${ww}Client`)));
    let wY = null,
      dY = null;
    async function xY(ww) {
      wY ??= Promise.all([xw.e(133), xw.e(36)]).then((() => xw(65582))).then((ww => {
        dY = ww.createDefaultClientPlugins
      }), (ww => {
        throw wY = null, ww
      })), await Promise.all([gD.load(ww), wY])
    }

    function sY(ww) {
      ww.load(new gK(EO, new pO, void 0, IO.i))
    }
    let KY = !1;
    const oY = new WeakMap;

    function vY(ww) {
      try {
        ww()
      } catch (dw) {
        console.error("[bloxd-wasm-client] a session-end step failed", dw)
      }
    }

    function OY(ww, dw) {
      ! function() {
        var ww, dw;
        SK.Howler.volume();
        const xw = SK.Howler;
        null === (ww = xw._autoResume) || void 0 === ww || ww.call(xw), null === (dw = xw._autoSuspend) || void 0 === dw || dw.call(xw)
      }();
      const xw = new Ew(dw.core, dw.memory, dw.audio);
      let vw;
      try {
        vw = new BO(xw, dw.options)
      } catch (mw) {
        return ww.crash(gO.v, mw), null
      }(0, Cw.f)(LO(xw, vw));
      const Ow = new UH({
        running: ww,
        api: xw,
        core: dw.core,
        memory: dw.memory,
        staleOr: dw.staleOr,
        reportFault: dw.reportReplayFault,
        options: dw.options,
        sessionInfo: dw.sessionInfo,
        replayShaderPack: dw.replayShaderPack
      });
      (0, Jv.F)();
      const bw = new HO({
        api: xw,
        tables: vw,
        sessionInfo: dw.sessionInfo,
        gameFactory: ww => gD.loadedFactory(ww),
        defaultPlugins: (ww, dw, xw, sw) => {
          if (null === dY) throw new Error("The default plugins started before they loaded");
          return dY(ww, dw, xw, sw)
        },
        serverOptions: dw.options,
        onNetEvent: ww => {
          Ow.netEvent(ww), dw.onNetEvent(ww)
        },
        playSound: (ww, xw, sw, Kw, ow, vw, Ow) => dw.audio.playGame(ww, xw, sw, Kw, ow, vw, Ow),
        preloadSounds: ww => {
          dw.audio.preload(zK(ww))
        },
        onSessionEnd: () => {
          vY(ow.p), vY(hO), vY((() => {
            Kw.f.closeDialog()
          })), vY((() => {
            dw.audio.endSession()
          }))
        },
        beforeWrite: dw.beforeWrite,
        beforeOp: dw.beforeOp,
        cameraScreen: jO,
        showCameraFacing: qO,
        reportCameraFault: dw.reportCameraFault,
        onEventOverflow: dw.onEventOverflow,
        screenBandY: Sw.j,
        replayEntities: Ow.entityHooks,
        hasPackModel: dw.hasPackModel,
        connectionSuspended: dw.connectionSuspended,
        batchUpdates: ww => {
          (0, sw.unstable_batchedUpdates)(ww)
        }
      });
      return bw.attach(ww), oY.set(bw, Ow), YO(bw.items, dw.audio), dw.audio.preload(zK(VO)),
        function(ww) {
          ww.setClientFreeCameraGrant("isDev", !1);
          const dw = dw => {
            ww.setClientFreeCameraGrant("hasDeveloperRank", dw.playerHasRank("developer"))
          };
          SY.set(ww, (0, Ww.q)("userContextUpdated", dw))
        }(bw), KY || (KY = !0, (0, Ww.q)("appManagerUpdated|menuStack", (ww => {
          0 === ww.length && (0, Hw.y)().includes(Hw.i) && (0, Hw.z)(Hw.i)
        }))), bw
    }

    function WY(ww) {
      try {
        ww.closeGame()
      } finally {
        var dw, xw;
        null === (dw = oY.get(ww)) || void 0 === dw || dw.stop(), oY.delete(ww), null === (xw = SY.get(ww)) || void 0 === xw || xw(), SY.delete(ww)
      }
    }
    const SY = new WeakMap
  },
  39785: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      h: () => Cw,
      j: () => vw
    });
    var sw = xw(106),
      Kw = xw(850),
      ow = xw(6582);

    function vw(ww, dw, xw) {
      if ("webgpu" === ww) return xw ? ((0, sw.seedGpuVendor)(xw), {
        vendor: xw,
        renderer: ""
      }) : null;
      try {
        const xw = Hw(ww, dw);
        "webgl" === ww && xw && (0, Kw.y)(xw);
        const vw = null === xw || void 0 === xw ? void 0 : xw.getExtension("WEBGL_debug_renderer_info");
        if (xw && vw) {
          const ww = String(xw.getParameter(vw.UNMASKED_VENDOR_WEBGL)),
            dw = String(xw.getParameter(vw.UNMASKED_RENDERER_WEBGL));
          return (0, sw.seedGpuVendor)(ww), (0, Kw.E)(ww, dw), (0, ow.m)(dw), {
            vendor: ww,
            renderer: dw
          }
        }
        xw && (0, Kw.E)(String(xw.getParameter(xw.VENDOR)), String(xw.getParameter(xw.RENDERER)))
      } catch {}
      return (0, ow.u)(), null
    }
    const Ow = !0;
    let Ww = !1;

    function Sw(ww) {
      const dw = [];
      try {
        const xw = Hw("webgl", ww);
        if (xw) {
          const ww = xw.getExtension("WEBGL_debug_renderer_info"),
            sw = [xw.VENDOR, xw.RENDERER, ...ww ? [ww.UNMASKED_VENDOR_WEBGL, ww.UNMASKED_RENDERER_WEBGL] : []];
          dw.push(...sw.map((ww => String(xw.getParameter(ww)))))
        }
      } catch {}
      const xw = dw.join(" ");
      Ww = Ow && /PowerVR|Imagination/.test(xw) && xw.includes("ANGLE"), Ww && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Cw() {
      return Ww
    }

    function Hw(ww, dw) {
      return "transferControlToOffscreen" in dw ? "webgl" === ww ? dw.getContext("webgl2") : dw.getContext("webgl") : dw.getContext("webgl2")
    }
  },
  54725: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => bw,
      g: () => Ow
    });
    var sw = xw(10415),
      Kw = xw(10389),
      ow = xw(161),
      vw = xw(6772);
    const Ow = {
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
      ...Ww("White"),
      ...Ww("Orange"),
      ...Ww("Magenta"),
      ...Ww("Light Blue"),
      ...Ww("Yellow"),
      ...Ww("Lime"),
      ...Ww("Pink"),
      ...Ww("Gray"),
      ...Ww("Light Gray"),
      ...Ww("Cyan"),
      ...Ww("Purple"),
      ...Ww("Blue"),
      ...Ww("Brown"),
      ...Ww("Green"),
      ...Ww("Red"),
      ...Ww("Black"),
      ...Ww("Draugr"),
      ...Ww("Skull"),
      ...Ww("Rainbow"),
      ...Sw("Sheep"),
      ...Sw("Cow"),
      ...Sw("Pig"),
      ...Sw("Horse"),
      ...Sw("Camel"),
      ...Sw("Wolf"),
      ...Sw("Deer"),
      ...Sw("Wildcat"),
      ...Cw("Radar"),
      ...Cw("Inactive Radar"),
      ...Cw("Active Radar"),
      ...Hw("Magenta"),
      ...Hw("Light Gray"),
      ...Hw("Red"),
      ...Hw("White"),
      ...Hw("Orange"),
      ...Hw("Light Blue"),
      ...Hw("Yellow"),
      ...Hw("Lime"),
      ...Hw("Pink"),
      ...Hw("Gray"),
      ...Hw("Cyan"),
      ...Hw("Purple"),
      ...Hw("Blue"),
      ...Hw("Brown"),
      ...Hw("Green"),
      ...Hw("Black"),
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
        const ww = "Lunite Auto Miner";
        return {
          [ww]: {
            positions: [{
              block: ww,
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
          [`${ww}|meta|rot2`]: {
            positions: [{
              block: `${ww}|meta|rot2`,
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
          [`${ww}|meta|rot3`]: {
            positions: [{
              block: `${ww}|meta|rot3`,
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
          [`${ww}|meta|rot4`]: {
            positions: [{
              block: `${ww}|meta|rot4`,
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
        const ww = {
            1: ww => ({
              x: 0,
              z: ww
            }),
            2: ww => ({
              x: ww,
              z: 0
            }),
            3: ww => ({
              x: 0,
              z: -ww
            }),
            4: ww => ({
              x: -ww,
              z: 0
            })
          },
          dw = {};
        for (let xw = 1; xw <= 4; xw++) {
          const Kw = 1 === xw ? "" : `|meta|rot${xw}`;
          dw[`${sw.b[0].block}${Kw}`] = {
            positions: sw.b.map((dw => {
              let {
                block: sw,
                y: ow,
                z: vw
              } = dw;
              return {
                block: `${sw}${Kw}`,
                y: ow,
                ...ww[xw](vw)
              }
            }))
          }
        }
        return dw
      }(),
      ... function() {
        const ww = {};
        for (let dw = 1; dw <= sw.k; dw++) {
          const xw = (0, sw.gc)(dw),
            Kw = sw.n[dw - 1],
            ow = [{
              block: xw,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const ww of sw.f)
            for (let dw = 1; dw <= Kw; dw++) {
              if ("southwest" === ww && 1 === dw) continue;
              const {
                x: xw,
                z: Kw
              } = sw.j[ww];
              ow.push({
                block: (0, sw.ec)(ww, dw),
                x: xw,
                y: dw - 1,
                z: Kw
              })
            }
          ww[xw] = {
            positions: ow
          }
        }
        return ww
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
        const ww = {};
        for (const dw in Kw.m) {
          const {
            model: xw,
            meta: sw
          } = Kw.m[dw];
          if ("door" === xw && !dw.includes("|") && !dw.startsWith("_") && dw === sw.rootName)
            for (let Kw = 1; Kw <= 4; Kw++)
              for (const xw of [!1, !0]) {
                const sw = (0, vw.p)(dw, Kw, xw);
                ww[sw] = {
                  positions: [{
                    block: sw,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, vw.p)(`_${dw} Top`, Kw, xw),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return ww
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

    function Ww(ww) {
      return {
        [`${ww} Banner`]: {
          positions: [{
            block: `${ww} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${ww} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${ww} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${ww} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${ww} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${ww} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${ww} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${ww} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${ww} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${ww} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${ww} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ww} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${ww} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ww} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function Sw(ww) {
      const dw = (0, ow.Nb)(ww);
      return {
        [dw]: {
          positions: [{
            block: dw,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${dw} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${dw} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${dw} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${dw}|meta|rot2`]: {
          positions: [{
            block: `${dw}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${dw} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${dw} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${dw} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${dw}|meta|rot3`]: {
          positions: [{
            block: `${dw}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${dw} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${dw} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${dw} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${dw}|meta|rot4`]: {
          positions: [{
            block: `${dw}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${dw} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${dw} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${dw} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function Cw(ww) {
      const dw = `_${ww} Back`,
        xw = `_${ww} Dish`;
      return {
        [ww]: {
          positions: [{
            block: ww,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: dw,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: xw,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${ww}|meta|rot2`]: {
          positions: [{
            block: `${ww}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${dw}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${xw}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${ww}|meta|rot3`]: {
          positions: [{
            block: `${ww}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${dw}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${xw}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${ww}|meta|rot4`]: {
          positions: [{
            block: `${ww}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${dw}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${xw}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function Hw(ww) {
      const dw = `Small ${ww} Pod`;
      return {
        [dw]: {
          positions: [{
            block: dw,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${ww} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${ww} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const mw in Ow) {
      for (const ww of Ow[mw].positions)
        if (ww.id = Kw.m[ww.block].id, mw === ww.block && (0 !== ww.x || 0 !== ww.y || 0 !== ww.z)) throw new Error(`Multiblock "${mw}" has main block "${ww.block}" at non-origin position (${ww.x}, ${ww.y}, ${ww.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      Ow[Kw.m[mw].id] = Ow[mw]
    }
    const bw = {};
    for (const mw in Ow)
      for (const {
          block: ww,
          x: dw,
          y: xw,
          z: sw
        }
        of Ow[mw].positions) {
        const ow = {
          mainMultiblock: mw,
          compX: dw,
          compY: xw,
          compZ: sw
        };
        bw[ww] = ow, bw[Kw.m[ww].id] = ow
      }
  },
  44532: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      g: () => Kw
    });
    const sw = ["creative", "useCreativeInventory"];

    function Kw(ww) {
      return Boolean(ww("creative")) || Boolean(ww("useCreativeInventory"))
    }
  },
  39507: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      h: () => Ow,
      k: () => vw,
      l: () => Kw,
      o: () => sw
    });
    const sw = {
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
      Kw = "/textures/dayNight/sun.png",
      ow = "/textures/dayNight/moon.png",
      vw = "/textures/dayNight/stars",
      Ow = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45842: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww,
      c: () => ow,
      f: () => Ow,
      g: () => vw,
      i: () => Sw
    });
    const sw = 64,
      Kw = 8e3,
      ow = 20,
      vw = 10,
      Ow = 5e3,
      Ww = Ow + 3e3;

    function Sw(ww, dw) {
      const xw = JSON.stringify(dw);
      return 0 === ww.length || ww.length > sw || xw.length > Kw ? (console.error(`Not sending game message ${JSON.stringify(ww.slice(0,sw))}: its type must be 1-${sw} characters and its data's JSON at most ${Kw} (${xw.length})`), null) : {
        iO: ww,
        aO: xw
      }
    }
  },
  44519: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      f: () => Ow
    });
    var sw = xw(161),
      Kw = xw(10473);
    const ow = new Set(Kw.n),
      vw = new Map;

    function Ow(ww, dw) {
      let xw = vw.get(dw);
      void 0 === xw && (xw = new Map, vw.set(dw, xw));
      let Kw = xw.get(ww);
      return void 0 === Kw && (Kw = `${ww}${(0,sw.p)(dw)}`, xw.set(ww, Kw)), Kw
    }
  },
  54730: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    const sw = {
      XS: 1,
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
  54751: (ww, dw, xw) => {
    var sw = {
      "./bedwars/bedwarsClient": [65663, 191, 229, 144, 233, 10],
      "./bridgeBattle/bridgeBattleClient": [65766, 11],
      "./buildAFactory2/buildAFactory2Client": [65768, 104, 103, 105, 101, 230, 12],
      "./carDash/carDashClient": [65831, 105, 13],
      "./classic/classicClient": [65834, 14],
      "./classic/smp2/smp2Client": [65840, 15],
      "./clutch/clutchClient": [65854, 16],
      "./containmentBreach/containmentBreachClient": [65859, 17],
      "./cooking/cookingClient": [66001, 18],
      "./defusal/defusalClient": [66003, 19],
      "./frontline/frontlineClient": [66012, 104, 103, 105, 101, 20],
      "./goalRush/goalRushClient": [66043, 21],
      "./greenville/greenvilleClient": [66052, 180, 22],
      "./hideseek/hideseekClient": [66125, 23],
      "./luckyBedwars/luckyBedwarsClient": [66131, 191, 229, 144, 233, 24],
      "./murderMystery/murderMysteryClient": [66134, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [66142, 26],
      "./oneBlock/oneBlockClient": [66145, 27],
      "./plots/plotsClient": [66167, 230, 28],
      "./pvpCiv/pvpCivClient": [66232, 29],
      "./secretSanta/secretSantaClient": [66237, 30],
      "./shooting/shootingClient": [66250, 229, 144, 31],
      "./skyIslands/skyIslandsClient": [66252, 32],
      "./skyblock/skyblockClient": [66260, 104, 326, 133, 180, 33],
      "./snowballForts/snowballFortsClient": [66348, 229, 34],
      "./tsunami/tsunamiClient": [66357, 35]
    };

    function Kw(ww) {
      if (!xw.o(sw, ww)) return Promise.resolve().then((() => {
        var dw = new Error("Cannot find module '" + ww + "'");
        throw dw.code = "MODULE_NOT_FOUND", dw
      }));
      var dw = sw[ww],
        Kw = dw[0];
      return Promise.all(dw.slice(1).map(xw.e)).then((() => xw(Kw)))
    }
    Kw.keys = () => Object.keys(sw), Kw.id = 54751, ww.exports = Kw
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);