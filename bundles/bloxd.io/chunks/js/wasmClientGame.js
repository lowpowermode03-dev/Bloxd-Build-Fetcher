export const id = 82;
export const ids = [82];
export const modules = {
  55289: (UU, pU, aU) => {
    var EU = {
      "./bedwars/bedwarsClient": [66650, 192, 231, 145, 235, 10],
      "./bridgeBattle/bridgeBattleClient": [66784, 11],
      "./buildAFactory2/buildAFactory2Client": [66793, 105, 104, 106, 101, 232, 12],
      "./carDash/carDashClient": [66840, 106, 13],
      "./classic/classicClient": [66845, 14],
      "./classic/smp2/smp2Client": [66852, 15],
      "./clutch/clutchClient": [66873, 16],
      "./containmentBreach/containmentBreachClient": [66879, 17],
      "./cooking/cookingClient": [67028, 18],
      "./defusal/defusalClient": [67037, 19],
      "./frontline/frontlineClient": [67045, 105, 104, 106, 101, 20],
      "./goalRush/goalRushClient": [67075, 21],
      "./greenville/greenvilleClient": [67081, 181, 22],
      "./hideseek/hideseekClient": [67188, 23],
      "./luckyBedwars/luckyBedwarsClient": [67194, 192, 231, 145, 235, 24],
      "./murderMystery/murderMysteryClient": [67196, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [67201, 26],
      "./oneBlock/oneBlockClient": [67207, 27],
      "./plots/plotsClient": [67218, 232, 28],
      "./pvpCiv/pvpCivClient": [67286, 29],
      "./secretSanta/secretSantaClient": [67290, 30],
      "./shooting/shootingClient": [67307, 231, 145, 31],
      "./skyIslands/skyIslandsClient": [67316, 32],
      "./skyblock/skyblockClient": [67319, 105, 330, 134, 181, 33],
      "./snowballForts/snowballFortsClient": [67412, 231, 34],
      "./tsunami/tsunamiClient": [67420, 35]
    };

    function cU(UU) {
      if (!aU.o(EU, UU)) return Promise.resolve().then((() => {
        var pU = new Error("Cannot find module '" + UU + "'");
        throw pU.code = "MODULE_NOT_FOUND", pU
      }));
      var pU = EU[UU],
        cU = pU[0];
      return Promise.all(pU.slice(1).map(aU.e)).then((() => aU(cU)))
    }
    cU.keys = () => Object.keys(EU), cU.id = 55289, UU.exports = cU
  },
  55285: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU,
      e: () => sU,
      g: () => KU,
      j: () => bU,
      l: () => MU
    });
    var EU = aU(938),
      cU = aU(4784),
      XU = aU(3791),
      dU = aU(428);
    const HU = Object.freeze({
      wearers: null,
      shownBand: EU.g,
      nearBand: EU.g
    });

    function sU() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function hU(UU) {
      for (const pU of cU.q) UU[pU] = 0
    }
    const DU = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let vU = 0,
      AU = 0;

    function nU(UU, pU) {
      var aU, EU;
      const cU = UU[pU];
      return void 0 !== cU && "default" !== (null !== (aU = null === (EU = (0, XU.k)(pU, cU)) || void 0 === EU ? void 0 : EU.cosmeticPack) && void 0 !== aU ? aU : "default")
    }

    function MU(UU, pU, aU, EU) {
      UU.players++, UU.aura += aU ? 1 : 0, UU.pet += EU ? 1 : 0, UU.cape += void 0 !== pU.cape && pU.cape !== dU.c ? 1 : 0, UU.other += nU(pU, "walk") || nU(pU, "hands") ? 1 : 0
    }

    function KU(UU, pU) {
      for (const aU of cU.q) DU[aU] += UU[aU];
      vU += pU, AU++
    }

    function VU(UU, pU, aU) {
      const EU = Math.round(UU),
        cU = pU.findIndex((UU => EU < UU));
      return aU[cU < 0 ? pU.length : cU]
    }

    function bU() {
      if (0 === AU) return HU;
      const UU = {
        wearers: cU.q.map((UU => DU[UU] / AU)),
        shownBand: VU(vU / AU, [1, 4, 12], EU.N),
        nearBand: VU(DU.players / AU, [2, 6, 16], EU.z)
      };
      return hU(DU), vU = 0, AU = 0, UU
    }
  },
  46355: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      d: () => dU
    });
    var EU = aU(139),
      cU = aU(40413);

    function XU(UU, pU) {
      return "pet" === UU || "aura" === UU ? (0, cU.d)(pU, UU) : null
    }

    function dU(UU, pU) {
      var aU, XU, dU;
      return null !== (aU = null !== (XU = (0, EU.c)(UU, pU)) && void 0 !== XU ? XU : null === (dU = (0, cU.h)(pU)) || void 0 === dU ? void 0 : dU.ownInFirstPerson) && void 0 !== aU && aU
    }
  },
  11045: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      d: () => XU
    });
    var EU = aU(11029);
    let cU = {
      open: async () => {
        throw new Error(EU.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function XU(UU) {
      cU = UU
    }

    function dU() {
      return cU
    }
  },
  55280: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      h: () => cU
    });
    const EU = new Map;

    function cU(UU, pU) {
      EU.set(UU, pU)
    }

    function XU(UU) {
      return UU ? EU.get(UU) : void 0
    }
  },
  46353: (UU, pU, aU) => {
    function EU(UU) {
      switch (UU.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    aU.d(pU, {
      b: () => XU,
      c: () => dU,
      e: () => cU,
      f: () => EU
    });
    const cU = 8,
      XU = 4,
      dU = 3
  },
  55282: (UU, pU, aU) => {
    function EU(UU, pU) {
      return pU < 0 || UU < pU ? UU : UU - pU
    }
    aU.d(pU, {
      b: () => EU
    })
  },
  14060: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(28),
      cU = aU(1193),
      XU = aU(106);

    function dU() {
      const UU = EU.e.get("clientEscMenuOptions");
      return EU.e.get("isTouchScreen") || (0, XU.isMobile)() ? (0, cU.u)(UU) : UU.mouseSensitivity
    }
  },
  44936: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => hU,
      e: () => sU,
      i: () => HU
    });
    var EU = aU(1641),
      cU = aU(44920);
    const XU = new TextDecoder,
      dU = new TextEncoder;

    function HU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const dU = UU.queries.entityName(pU);
      if (dU === cU.Tc) return;
      const HU = UU.memoryData(UU.scratch(), 4 + dU, 4, "entity_name's answer");
      if (!HU) return;
      const sU = HU.getUint32(0, !0),
        hU = XU.decode(new Uint8Array(HU.buffer, HU.byteOffset + 4, dU));
      return (0, EU.b)(hU, aU, sU === cU.ke ? null : sU)
    }

    function sU(UU, pU, aU) {
      const EU = dU.encode(aU);
      if (EU.length > cU.Cb) return !1;
      const XU = UU.memoryView(Uint8Array, UU.scratch(), EU.length, "has_effect's name");
      return !!XU && (XU.set(EU), 1 === UU.queries.hasEffect(pU, EU.length))
    }

    function hU(UU, pU, aU, EU) {
      const dU = UU.queries.blockData(pU, aU, EU);
      if (dU === cU.Tc) return;
      const HU = UU.memoryView(Uint8Array, UU.scratch(), dU, "block_data's answer");
      return HU ? JSON.parse(XU.decode(HU)) : void 0
    }
  },
  40243: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      h: () => hU
    });
    var EU = aU(28);
    const cU = 24,
      XU = "farNametags",
      dU = 1e5;

    function HU() {
      const UU = new URLSearchParams(window.location.search).get(XU),
        pU = null === UU || "" === UU ? NaN : Number(UU);
      return Number.isFinite(pU) && pU >= 0 ? Math.min(pU, dU) : null
    }

    function sU() {
      var UU;
      return null === (UU = EU.e.get("showDistantNametags")) || void 0 === UU || UU
    }

    function hU() {
      var UU;
      return null !== (UU = HU()) && void 0 !== UU ? UU : sU() ? 0 : cU
    }
  },
  46344: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      blockIdOf: () => iV,
      clearWasmCameraScreen: () => fs,
      creativeItemIds: () => cH.creativeItemIds,
      decodeMapSettings: () => eV,
      drainTextRerasters: () => JA.b,
      enchantmentPerksOf: () => cH.enchantmentPerksOf,
      endGameHost: () => Ub,
      followCursorAim: () => jV,
      followMenuPrefs: () => Qh,
      loadAudio: () => oV,
      loadClientGame: () => kV,
      loadTextIcons: () => JA.c,
      rasterText: () => tA.e,
      readBoardToEdit: () => SV,
      readDrawCensus: () => QV.g,
      reloadTextImages: () => JA.k,
      setTextHost: () => JA.o,
      setTextLocalPlayer: () => JA.p,
      showInCreativeInvenOf: () => cH.showInCreativeInvenOf,
      startGameHost: () => OV,
      startShellAnalytics: () => pV,
      startSkyFeed: () => xn,
      textChanged: () => JA.x,
      warmText: () => tA.h,
      wasmCameraScreen: () => Ts,
      watchTouchWalkKeys: () => bV
    });
    var EU = aU(89),
      cU = (aU(43267), aU(1428)),
      XU = aU(43481),
      dU = aU(153);
    const HU = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var sU = aU(31),
      hU = aU(7203),
      DU = aU(43478),
      vU = aU(1705),
      AU = aU(438),
      nU = aU(155),
      MU = aU(447);
    const KU = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...MU.r.map((UU => `${UU} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...nU.j, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var VU = aU(8668),
      bU = aU(42873),
      CU = aU(44920);
    const rU = CU.Kb / 4,
      TU = CU.r.PlaySound,
      fU = CU.r.SoundReset,
      WU = VU.nb.ReplayFailed,
      qU = VU.nb.RecorderEvent;
    class lU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = UU, this.memory = pU, this.audio = aU, this.serverIds = new Int32Array(256).fill(CU.id), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(CU.x.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new CU.Z(UU, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.r_(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(UU, pU) {
        const aU = this.eventView();
        return new Uint8Array(aU.buffer, aU.byteOffset + UU, pU)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return CU.x.localId(this.apiView, 0)
      }
      localDeaths() {
        return CU.x.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const UU = this.apiView,
          pU = CU.x.entRenderPtr(UU, 0),
          aU = CU.x.entVisPtr(UU, 0),
          EU = CU.x.entCapacity(UU, 0);
        if (pU !== this.renderPtr || aU !== this.visPtr || EU !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = pU, this.visPtr = aU, this.capacity = EU, this.renderBuffer = this.buffer;
          const UU = this.memoryView(Float32Array, pU, EU * rU, "the render array"),
            cU = this.memoryView(Uint8Array, aU, EU, "the visibility array");
          this.renderCapacity = UU && cU ? EU : 0, this.render = UU && cU ? UU : new Float32Array(0), this.vis = UU && cU ? cU : new Uint8Array(0)
        }
      }
      memoryView(UU, pU, aU, EU) {
        try {
          return (0, bU.o)(UU, this.memory().buffer, pU, aU, EU)
        } catch (cU) {
          return this.keepCorruption(cU), null
        }
      }
      memoryData(UU, pU, aU, EU) {
        try {
          return (0, bU.g)(this.memory().buffer, UU, pU, aU, EU)
        } catch (cU) {
          return this.keepCorruption(cU), null
        }
      }
      scratchData(UU, pU) {
        const aU = this.scratch(),
          EU = this.scratchView;
        return (null === EU || void 0 === EU ? void 0 : EU.buffer) === this.memory().buffer && EU.byteOffset === aU && EU.byteLength >= UU ? EU : (this.scratchView = this.memoryData(aU, UU, 8, pU), this.scratchView)
      }
      reportCorruption(UU) {
        this.keepCorruption(new bU.e(UU))
      }
      keepCorruption(UU) {
        if (!(UU instanceof bU.e)) throw UU;
        this.corruption ??= UU
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(UU, pU, aU) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: EU,
          len: cU
        } = UU;
        this.eventsPtr = EU, this.eventsLen = cU, this.eventsBuffer = null;
        const XU = this.eventView();
        for (let hU = 0; hU < cU;) {
          const UU = XU.getUint32(hU, !0),
            aU = 65535 & UU,
            EU = UU >>> 16,
            cU = hU + VU.lb;
          if (aU === CU.r.EntitySpawned) {
            var dU;
            if (EU !== CU.Rb.BYTES) throw ZU(aU, hU, EU);
            const UU = CU.Rb.serverId(XU, cU);
            this.spawned(UU, CU.Rb.index(XU, cU), CU.Rb.kind(XU, cU)), null === (dU = pU.entityAdded) || void 0 === dU || dU.call(pU, UU)
          } else if ((aU === CU.r.ChunkSlot || aU === CU.r.EntityInfoChanged) && !(0, CU.Je)(aU, XU, cU, EU, pU)) throw ZU(aU, hU, EU);
          hU = cU + (0, VU.$e)(EU)
        }
        try {
          var HU;
          null === (HU = pU.afterPrescan) || void 0 === HU || HU.call(pU), this.throwCorruption(), !aU() && this.dispatch(UU, pU, aU) && (this.throwCorruption(), this.applyListener(), void 0 !== UU.afterWalkMs && (UU.afterWalkMs = performance.now()), pU.afterWalk(UU.kind)), this.throwCorruption()
        } catch (sU) {
          throw sU instanceof bU.e && (this.corruption ??= sU), sU
        } finally {
          aU() || null !== this.corruption || this.applyDespawns(cU, pU)
        }
      }
      applyDespawns(UU, pU) {
        const aU = this.eventView();
        for (let cU = 0; cU < UU;) {
          const UU = aU.getUint32(cU, !0),
            XU = cU + VU.lb;
          if ((65535 & UU) === CU.r.EntityDespawned && UU >>> 16 === CU.Rb.BYTES) {
            const UU = CU.Rb.serverId(aU, XU);
            var EU;
            if (this.despawned(UU, CU.Rb.index(aU, XU))) null === (EU = pU.entityRemoved) || void 0 === EU || EU.call(pU, UU)
          }
          cU = XU + (0, VU.$e)(UU >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(UU, pU, aU) {
        const {
          len: EU,
          net: cU,
          netOffsets: XU
        } = UU;
        let dU = this.eventView(),
          HU = 0;
        const sU = pU.netBatch;
        for (let lU = 0; lU < EU;) {
          const UU = dU.getUint32(lU, !0),
            RU = 65535 & UU,
            FU = UU >>> 16,
            PU = lU + VU.lb,
            xU = HU < cU.length && XU[HU] === lU;
          if (xU && null !== sU && void 0 !== sU && sU.joins(cU[HU])) {
            const UU = HU;
            let hU = PU + (0, VU.$e)(FU);
            for (HU++; hU < EU && HU < cU.length && XU[HU] === hU && sU.joins(cU[HU]);) hU += VU.lb + (0, VU.$e)(dU.getUint32(hU, !0) >>> 16), HU++;
            const DU = HU;
            if (sU.run((() => {
                for (let EU = UU; EU < DU && !aU(); EU++) pU.netEvent(cU[EU])
              })), aU()) return !1;
            dU = this.eventView(), lU = hU;
            continue
          }
          let zU = !1;
          if (xU) pU.netEvent(cU[HU]), HU++, zU = !0;
          else if (RU === VU.nb.LocalPlayerBound) {
            var hU;
            if (FU !== VU.ac) throw ZU(RU, lU, FU);
            null === (hU = pU.localPlayerBound) || void 0 === hU || hU.call(pU, dU.getInt32(PU, !0)), zU = !0
          } else if (RU === VU.nb.LocalHurt) {
            var DU;
            if (FU !== VU.Zb) throw ZU(RU, lU, FU);
            null === (DU = pU.localHurt) || void 0 === DU || DU.call(pU, dU.getInt32(PU, !0), dU.getFloat32(PU + 4, !0), dU.getUint32(PU + 8, !0)), zU = !0
          } else if (RU === VU.nb.AttackHit) {
            var vU;
            if (FU !== VU.i) throw ZU(RU, lU, FU);
            const UU = dU.getFloat32(PU, !0),
              aU = dU.getFloat32(PU + 4, !0),
              EU = dU.getFloat32(PU + 8, !0),
              cU = dU.getUint32(PU + 12, !0);
            null === (vU = pU.attackHit) || void 0 === vU || vU.call(pU, UU, aU, EU, 0 !== (cU & VU.y.Crit), 0 !== (cU & VU.y.HitSelf))
          } else if (RU === VU.nb.PhysicsType) {
            var AU;
            if (FU !== VU.Bc) throw ZU(RU, lU, FU);
            null === (AU = pU.physicsType) || void 0 === AU || AU.call(pU, dU.getUint32(PU, !0), dU.getInt32(PU + 4, !0)), zU = !0
          } else if (RU === VU.nb.VehicleEffect) {
            var nU;
            const UU = IU(dU, PU, FU);
            if (null === UU) throw ZU(RU, lU, FU);
            null === (nU = pU.vehicleEffect) || void 0 === nU || nU.call(pU, UU.op, UU.name, UU.icon, UU.level, UU.durationMs), zU = !0
          } else if (RU === VU.nb.ZoomChanged) {
            var MU;
            if (FU !== VU.He) throw ZU(RU, lU, FU);
            null === (MU = pU.zoomChanged) || void 0 === MU || MU.call(pU, dU.getFloat32(PU, !0), dU.getUint8(PU + 4)), zU = !0
          } else if (RU === VU.nb.ZoomDisabled) {
            var KU;
            if (0 !== FU) throw ZU(RU, lU, FU);
            null === (KU = pU.zoomDisabled) || void 0 === KU || KU.call(pU), zU = !0
          } else if (RU === VU.nb.BhopDisabled) {
            var bU;
            if (0 !== FU) throw ZU(RU, lU, FU);
            null === (bU = pU.bhopDisabled) || void 0 === bU || bU.call(pU), zU = !0
          } else if (RU === VU.nb.GameCamera) {
            var rU;
            null === (rU = pU.gameCamera) || void 0 === rU || rU.call(pU, new Uint8Array(dU.buffer, dU.byteOffset + PU, FU).slice()), zU = !0
          } else if (RU === CU.r.ChunkSlot || RU === CU.r.EntityInfoChanged);
          else if (RU >= TU && RU <= fU) {
            if (this.audio && !this.audio.onAudioEvent(RU, dU, PU, FU)) throw ZU(RU, lU, FU)
          } else if (RU >= WU && RU <= qU) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(RU, dU, PU, FU)) throw ZU(RU, lU, FU);
              zU = !0
            }
          } else if (RU >= CU.Bd && RU <= CU.Cd && RU !== VU.nb.EnvLighting) {
            if (!(0, CU.Je)(RU, dU, PU, FU, pU)) throw ZU(RU, lU, FU);
            zU = !0
          }
          if (zU) {
            if (aU()) return !1;
            dU = this.eventView()
          }
          lU = PU + (0, VU.$e)(FU)
        }
        return !aU()
      }
      applyListener() {
        var UU;
        if (!this.audio) return;
        const pU = CU.x.audioViewPtr(this.apiView, 0),
          aU = this.memory().buffer;
        let EU = this.audioView;
        (null === (UU = EU) || void 0 === UU ? void 0 : UU.buffer) === aU && EU.byteOffset === pU || (EU = (0, bU.g)(aU, pU, CU.B.BYTES, 8, "the audio view"), this.audioView = EU), EU && this.audio.applyListener(EU)
      }
      indexOf(UU) {
        return this.indexById.get("number" === typeof UU ? UU : +UU)
      }
      isLocal(UU) {
        return UU !== CU.id && UU === CU.x.localId(this.apiView, 0)
      }
      uC(UU) {
        const pU = [0, 0, 0];
        return this.readPosition("number" === typeof UU ? UU : +UU, pU) ? pU : null
      }
      readPosition(UU, pU) {
        const aU = this.apiView;
        if (void 0 !== this.indexById.get(UU) && this.isLocal(UU)) {
          for (let UU = 0; UU < 3; UU++) pU[UU] = CU.x.localPos(aU, 0, UU);
          return !0
        }
        return this.readDrawnPosition(UU, pU)
      }
      readDrawnPosition(UU, pU) {
        const aU = this.apiView,
          EU = this.indexById.get(UU);
        if (void 0 === EU || EU >= this.renderCapacity) return pU[0] = pU[1] = pU[2] = NaN, !1;
        const cU = EU * rU;
        for (let XU = 0; XU < 3; XU++) pU[XU] = this.render[cU + XU] + CU.x.origin(aU, 0, XU);
        return !0
      }
      checkValid(UU) {
        return void 0 !== this.indexOf(UU)
      }
      isAlive(UU) {
        const pU = this.indexOf(UU);
        if (void 0 === pU) return null;
        if (this.ensureViews(), pU >= this.renderCapacity) return null;
        const aU = this.vis[pU];
        return 0 === aU ? null : 0 !== (aU & CU.He.Alive)
      }
      getEntityType(UU) {
        const pU = this.indexOf(UU);
        return void 0 === pU ? this.isLocal("number" === typeof UU ? UU : +UU) ? "Player" : null : FU(this.kinds[pU])
      }
      spawned(UU, pU, aU) {
        if (pU >= 1048576) throw new bU.e(`entity ${UU} spawned at index ${pU}`);
        this.ensureIndex(pU), this.serverIds[pU] === UU && null !== this.idStr[pU] || (this.idStr[pU] = String(UU)), this.serverIds[pU] = UU, this.kinds[pU] = aU, this.indexById.set(UU, pU)
      }
      despawned(UU, pU) {
        let aU = !1;
        return this.indexById.get(UU) === pU && (this.indexById.delete(UU), aU = !0), pU < this.serverIds.length && this.serverIds[pU] === UU && (this.serverIds[pU] = CU.id, this.kinds[pU] = 0, this.idStr[pU] = null), aU
      }
      ensureIndex(UU) {
        const pU = this.serverIds.length;
        if (UU < pU) return;
        let aU = 2 * pU;
        for (; aU <= UU;) aU *= 2;
        const EU = new Int32Array(aU).fill(CU.id);
        EU.set(this.serverIds), this.serverIds = EU;
        const cU = new Uint16Array(aU);
        cU.set(this.kinds), this.kinds = cU;
        for (let XU = pU; XU < aU; XU++) this.idStr.push(null)
      }
      eventView() {
        const UU = this.memory().buffer;
        return UU !== this.eventsBuffer && (this.eventsBuffer = UU, this.events = new DataView(UU, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const UU = this.memory().buffer;
        this.buffer = UU, this.viewPtr < 0 && (this.viewPtr = this.core.xJ()), this.view = new DataView(UU, this.viewPtr, CU.x.BYTES), this.rereadDirectory()
      }
    }

    function RU(UU) {
      return UU >>> CU.b === CU.v.Item
    }

    function FU(UU) {
      var pU, aU;
      const EU = UU & CU.f;
      switch (UU >>> CU.b) {
        case CU.v.Lifeform:
          return null !== (pU = AU.d[EU]) && void 0 !== pU ? pU : null;
        case CU.v.Throwable:
          return null !== (aU = KU[EU]) && void 0 !== aU ? aU : null;
        case CU.v.Mesh:
          return "Mesh";
        case CU.v.Audio:
          return "AudioEntity";
        case CU.v.Item:
          return "Item";
        default:
          return null
      }
    }
    const PU = new TextDecoder;

    function IU(UU, pU, aU) {
      if (aU < VU.ke.HEAD_BYTES) return null;
      const EU = UU.getUint32(pU, !0),
        cU = UU.getUint32(pU + 20, !0),
        XU = UU.getUint32(pU + 24, !0),
        dU = VU.ke.HEAD_BYTES + (0, VU.$e)(cU);
      if (EU !== VU.ke.UPDATE && EU !== VU.ke.REMOVE || cU > aU || dU + XU > aU) return null;
      const HU = (aU, EU) => PU.decode(new Uint8Array(UU.buffer, UU.byteOffset + pU + aU, EU)),
        sU = UU.getFloat64(pU + 12, !0);
      return {
        op: EU,
        level: UU.getFloat64(pU + 4, !0),
        durationMs: Number.isNaN(sU) ? null : sU,
        name: HU(VU.ke.HEAD_BYTES, cU),
        icon: HU(dU, XU)
      }
    }

    function ZU(UU, pU, aU) {
      return new bU.e(`event ${UU} at ${pU} of ${aU} bytes`)
    }
    var xU = aU(43636),
      zU = aU(768),
      BU = aU(45004);

    function uU(UU, pU) {
      return Object.values({
        ...UU,
        ...pU
      }).filter((UU => null !== UU))
    }
    var YU = aU(14403),
      NU = aU(43503),
      LU = aU(2779),
      GU = aU(13798),
      SU = aU(45324),
      iU = aU(2708),
      jU = aU(43407);

    function eU(UU) {
      var pU;
      const aU = "default" === UU.mode ? "movement" : null !== (pU = UU.playerFacing) && void 0 !== pU ? pU : "movement";
      return "cursor" === aU ? {
        facing: aU,
        mouseTurns: null
      } : {
        facing: aU,
        mouseTurns: "default" !== UU.mode && void 0 !== UU.playerLook ? "look" : "view"
      }
    }

    function QU(UU, pU, aU, EU, cU, XU) {
      return XU.HZ = 0, XU.nZ = 0, XU.pointedAt = void 0, void 0 !== EU ? cU ? (XU.pointedAt = EU, UU) : (0, jU.s)(EU.heading) : cU ? (XU.HZ = pU, XU.nZ = aU, UU) : (0, jU.s)(UU + pU)
    }
    const tU = ["linear", "easeIn", "easeOut", "easeInOut"],
      JU = ["feet", "eye"],
      yU = ["movement", "camera", "cursor"],
      kU = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function oU(UU, pU) {
      return gU(UU, pU, kU)
    }

    function gU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (UU === pU || Number.isNaN(UU) && Number.isNaN(pU)) return !0;
      if ("object" !== typeof UU || "object" !== typeof pU || null === UU || null === pU || Array.isArray(UU) !== Array.isArray(pU)) return !1;
      const EU = UU,
        cU = pU;
      for (const XU of new Set([...Object.keys(EU), ...Object.keys(cU)]))
        if (!aU.includes(XU) && !gU(EU[XU], cU[XU])) return !1;
      return !0
    }
    const mU = 1e4,
      wU = 10,
      OU = 120,
      Up = 128,
      pp = 5e3,
      ap = 1e4,
      Ep = 5e3,
      cp = 200,
      Xp = 333,
      dp = 180,
      Hp = 64,
      sp = 6e5,
      hp = 64,
      Dp = 128,
      vp = 360,
      Ap = 90,
      np = 1e6,
      Mp = 1e-6,
      Kp = -1,
      Vp = 2,
      bp = "#000000";
    var Cp = aU(43669);

    function rp(UU, pU, aU, EU) {
      if (!(EU > 0)) return pU;
      const cU = pU > UU ? Math.min(pU, UU + aU / EU) : Math.max(pU, UU - aU / EU);
      return Math.abs(pU - cU) < 1e-9 ? pU : cU
    }
    class Tp {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.zC = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: bp,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(UU) {
        !this.isGoingOut() && this.sinceTurnMs < Xp ? this.waiting = {
          turn: "out",
          transition: UU
        } : (this.waiting = null, this.startOut(UU))
      }
      fadeIn(UU) {
        this.isGoingOut() ? this.sinceTurnMs < Xp ? this.waiting = {
          turn: "in",
          minMs: UU
        } : (this.waiting = null, this.startIn(UU)) : this.waiting = null
      }
      advance(UU) {
        const pU = this.waiting;
        if (null === pU) return this.step(UU);
        const aU = Xp - this.sinceTurnMs;
        if (aU > UU) return this.step(UU);
        const EU = this.step(aU);
        return this.waiting = null, "out" === pU.turn ? this.startOut(pU.transition) : this.startIn(pU.minMs), this.step(UU - aU) || EU
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(UU) {
        ("in" === this.phase || null === this.phase && this.clearMs < Xp) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = UU.colour), this.outMs = UU.outMs, this.holdMs = UU.holdMs, this.inMs = UU.inMs
      }
      startIn(UU) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(UU, this.inMs)
      }
      step(UU) {
        const pU = this.screen;
        this.sinceTurnMs += UU, null === this.phase && (this.clearMs += UU);
        let aU = !1,
          EU = UU;
        if ("out" === this.phase) {
          const cU = (1 - pU.alpha) * this.outMs;
          if (pU.alpha = rp(pU.alpha, 1, UU, this.outMs), pU.alpha < 1) return !1;
          this.phase = "hold", this.zC = 0, EU = Math.max(0, UU - cU), aU = !0
        }
        let cU = UU;
        if ("hold" === this.phase) {
          this.zC += EU;
          const UU = Math.min(this.zC - this.holdMs, this.sinceTurnMs - Xp);
          if (UU < 0 || aU) return aU;
          this.phase = "in", this.sinceTurnMs = UU, cU = UU
        }
        return "in" === this.phase && (pU.alpha = rp(pU.alpha, 0, cU, this.inMs), pU.alpha <= 0 && (this.phase = null, this.clearMs = 0)), aU
      }
    }
    const fp = {
      HZ: 0,
      nZ: 0
    };

    function Wp(UU, pU) {
      return pU[0] = UU[0], pU[1] = UU[1], pU[2] = UU[2], pU
    }

    function qp(UU, pU) {
      return Wp(UU.position, pU.position), pU.heading = UU.heading, pU.pitch = UU.pitch, pU.fov = UU.fov, pU
    }

    function lp(UU, pU) {
      return Array.isArray(UU) && UU.length === pU && UU.every(Number.isFinite)
    }

    function Rp(UU) {
      return lp(UU.position, 3) && Number.isFinite(UU.heading) && Number.isFinite(UU.pitch) && Number.isFinite(UU.fov)
    }

    function Fp(UU, pU, aU, EU, cU) {
      for (let XU = 0; XU < 3; XU++) cU.position[XU] = UU.position[XU] + (pU.position[XU] - UU.position[XU]) * EU;
      return cU.heading = (0, jU.s)(UU.heading + aU * EU), cU.pitch = UU.pitch + (pU.pitch - UU.pitch) * EU, cU.fov = UU.fov + (pU.fov - UU.fov) * EU, cU
    }
    const Pp = tU,
      Ip = yU,
      Zp = JU;

    function xp(UU, pU, aU, EU) {
      return Number.isFinite(UU) ? Math.min(aU, Math.max(pU, UU)) : EU
    }

    function zp(UU, pU, aU) {
      return void 0 !== UU && Number.isFinite(UU) ? Math.min(aU, Math.max(pU, UU)) : void 0
    }

    function Bp(UU) {
      const pU = np;
      return [Math.min(pU, Math.max(-pU, UU[0])), Math.min(pU, Math.max(-pU, UU[1])), Math.min(pU, Math.max(-pU, UU[2]))]
    }

    function Yp(UU) {
      return "string" === typeof UU ? UU : lp(UU, 3) ? Bp(UU) : void 0
    }
    const Np = new RegExp("^-[1-9][0-9]*$");

    function Lp(UU) {
      return "string" === typeof UU && Np.test(UU)
    }

    function Gp(UU) {
      const pU = [];
      if (!Array.isArray(UU)) return pU;
      for (const aU of UU.slice(0, hp)) {
        const UU = Yp(aU);
        void 0 === UU || "string" === typeof UU && !Lp(UU) || pU.push(UU)
      }
      return pU
    }

    function Sp(UU) {
      if (!lp(UU, 3)) return;
      const pU = Math.max(Math.abs(UU[0]), Math.abs(UU[1]), Math.abs(UU[2])),
        aU = Math.hypot(UU[0] / pU, UU[1] / pU, UU[2] / pU);
      return 0 === pU || pU * aU < Mp ? void 0 : [UU[0] / pU / aU, UU[1] / pU / aU, UU[2] / pU / aU]
    }

    function ip(UU) {
      if (void 0 !== UU) return "string" === typeof UU ? Pp.includes(UU) ? UU : void 0 : lp(UU, 4) ? [xp(UU[0], 0, 1, 0), xp(UU[1], Kp, Vp, 0), xp(UU[2], 0, 1, 1), xp(UU[3], Kp, Vp, 1)] : "linear"
    }

    function jp(UU) {
      if (UU) return {
        maxYaw: xp(UU.maxYaw, 0, dp, 0),
        maxPitch: xp(UU.maxPitch, 0, dp, 0),
        returnMs: zp(UU.returnMs, 0, ap)
      }
    }
    const ep = new RegExp("^#[0-9a-fA-F]{6}$");

    function Qp(UU) {
      var pU;
      if ("object" !== typeof UU || null === UU) return;
      const aU = Ep,
        EU = cp;
      return {
        colour: "string" === typeof UU.colour && ep.test(UU.colour) ? UU.colour : bp,
        outMs: xp(UU.outMs, EU, aU, EU),
        holdMs: xp(null !== (pU = UU.holdMs) && void 0 !== pU ? pU : 0, 0, aU, 0),
        inMs: xp(UU.inMs, EU, aU, EU)
      }
    }

    function tp(UU) {
      return !0 === UU || void 0
    }

    function Jp(UU) {
      if ("object" !== typeof UU || null === UU) return !1;
      const pU = UU.lookAt;
      return Number.isFinite(UU.timeMs) && lp(UU.position, 3) && (void 0 === pU || "string" === typeof pU || lp(pU, 3))
    }

    function yp(UU) {
      return {
        ...UU,
        timeMs: xp(UU.timeMs, 0, sp, 0),
        position: Bp(UU.position),
        lookAt: Yp(UU.lookAt),
        lookDirection: Sp(UU.lookDirection),
        fov: zp(UU.fov, wU, OU),
        easing: ip(UU.easing)
      }
    }

    function kp(UU) {
      const pU = [];
      if (!Array.isArray(UU)) return pU;
      for (const aU of UU.slice(0, Hp)) {
        if (!Jp(aU)) continue;
        const UU = yp(aU);
        (0 === pU.length || UU.timeMs > pU[pU.length - 1].timeMs) && pU.push(UU)
      }
      return pU
    }

    function op(UU) {
      if ("object" !== typeof UU || null === UU) return {
        mode: "default"
      };
      const pU = {
          blendInMs: zp(UU.blendInMs, 0, mU),
          blendEasing: ip(UU.blendEasing),
          transition: Qp(UU.transition),
          letterbox: tp(UU.letterbox),
          hideHud: tp(UU.hideHud)
        },
        aU = {
          mode: "default",
          ...pU
        };
      if ("default" === UU.mode || "fixed" === UU.mode && !lp(UU.position, 3)) return aU;
      const EU = {
        ...pU,
        fov: zp(UU.fov, wU, OU),
        playerFacing: (cU = UU.playerFacing, Ip.includes(cU) ? cU : void 0),
        playerLook: jp(UU.playerLook)
      };
      var cU, XU, dU;
      switch (UU.mode) {
        case "fixed":
          return {
            ...UU, ...EU, position: Bp(UU.position), lookAt: Yp(UU.lookAt), lookDirection: Sp(UU.lookDirection)
          };
        case "follow":
          return {
            ...UU, ...EU, target: "string" === typeof UU.target ? UU.target : void 0, anchor: (dU = UU.anchor, Zp.includes(dU) ? dU : void 0), lookAt: Yp(UU.lookAt), offset: (XU = UU.offset, Array.isArray(XU) ? [xp(XU[0], -Up, Up, 0), xp(XU[1], -Up, Up, 0), xp(XU[2], -Up, Up, 0)] : [0, 0, 0]), lookDirection: Sp(UU.lookDirection), smoothMs: zp(UU.smoothMs, 0, pp)
          };
        case "path":
          return {
            ...UU, ...EU, keyframes: kp(UU.keyframes)
          };
        case "frame":
          return {
            ...UU, ...EU, targets: Gp(UU.targets), viewHeading: zp(UU.viewHeading, -vp, vp), viewElevation: zp(UU.viewElevation, 0, Ap), padding: zp(UU.padding, 0, Dp), closestDistance: zp(UU.closestDistance, 0, Dp), furthestDistance: zp(UU.furthestDistance, 0, Dp), smoothMs: zp(UU.smoothMs, 0, pp)
          };
        default:
          return aU
      }
    }
    var gp = aU(43676),
      mp = aU(4843);

    function wp(UU, pU) {
      for (let aU = 0; aU < pU.length; aU++) pU[aU] = UU[aU]
    }

    function Op(UU, pU) {
      var aU;
      return null !== (aU = UU.fov) && void 0 !== aU ? aU : pU.getDefaultFov()
    }

    function Ua(UU, pU, aU, EU, cU) {
      const XU = 2 / EU,
        dU = Math.exp(-XU * cU);
      for (let HU = 0; HU < UU.length; HU++) {
        const EU = UU[HU] - aU[HU],
          sU = (pU[HU] + XU * EU) * cU;
        UU[HU] = aU[HU] + (EU + sU) * dU, pU[HU] = (pU[HU] - XU * sU) * dU
      }
    }
    class pa {
      constructor(UU, pU, aU, EU) {
        var cU, XU, dU, HU, sU;
        this.settings = UU, this.WA = pU, this.targets = aU, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.wR = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, jU.s)((0, iU.m)(null !== (cU = UU.viewHeading) && void 0 !== cU ? cU : 0)),
          pitch: (0, jU.j)((0, iU.m)(null !== (XU = UU.viewElevation) && void 0 !== XU ? XU : 45))
        }, this.closestDistance = null !== (dU = UU.closestDistance) && void 0 !== dU ? dU : Math.min(6, null !== (HU = UU.furthestDistance) && void 0 !== HU ? HU : 1 / 0), this.furthestDistance = null !== (sU = UU.furthestDistance) && void 0 !== sU ? sU : Math.max(64, this.closestDistance);
        const hU = (0, jU.f)(this.base.heading, this.base.pitch, this.forward),
          DU = EU.position,
          vU = this.closestDistance;
        this.goal = [DU[0] + hU[0] * vU, DU[1] + hU[1] * vU, DU[2] + hU[2] * vU, vU, this.base.heading, this.base.pitch]
      }
      update(UU, pU, aU) {
        var EU, cU;
        this.placeGoal(null !== (EU = this.settings.fov) && void 0 !== EU ? EU : this.WA.getBaseFov()), this.goal[4] = (0, jU.w)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const XU = null !== (cU = this.settings.smoothMs) && void 0 !== cU ? cU : 400;
        !this.started || XU < 1 ? (wp(this.goal, this.smoothed), this.wR.fill(0), this.started = !0) : Ua(this.smoothed, this.wR, this.goal, XU, UU), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, jU.j)(this.smoothed[5]), pU.apply(this.angles, aU);
        const dU = (0, jU.f)(aU.heading, aU.pitch, this.forward);
        for (let HU = 0; HU < 3; HU++) aU.position[HU] = this.smoothed[HU] - dU[HU] * this.smoothed[3];
        aU.fov = Op(this.settings, this.WA)
      }
      continueFrom(UU) {
        UU instanceof pa && (wp(UU.goal, this.goal), wp(UU.smoothed, this.smoothed), wp(UU.wR, this.wR), this.framedTargets = UU.framedTargets, this.started = UU.started)
      }
      reset() {
        this.wR.fill(0), this.started = !1
      }
      placeGoal(UU) {
        var pU;
        let aU = 0;
        for (const hU of this.settings.targets) {
          const UU = this.targets.currentAimPoint(hU);
          UU && Wp(UU, this.pointAt(aU++))
        }
        if (aU > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const UU = this.targets.aimPoint(this.WA.localPlayerId);
          UU && Wp(UU, this.pointAt(aU++))
        }
        const EU = this.goal;
        if (0 === aU) return void(EU[3] = this.withinDistances(EU[3]));
        for (let hU = 0; hU < 3; hU++) {
          let UU = 1 / 0,
            pU = -1 / 0;
          for (let EU = 0; EU < aU; EU++) UU = Math.min(UU, this.points[EU][hU]), pU = Math.max(pU, this.points[EU][hU]);
          EU[hU] = (UU + pU) / 2
        }
        let cU = 0;
        for (let hU = 0; hU < aU; hU++) {
          const UU = this.points[hU];
          cU = Math.max(cU, Math.hypot(UU[0] - EU[0], UU[1] - EU[1], UU[2] - EU[2]))
        }
        const XU = Math.tan((0, iU.m)(UU) / 2),
          dU = Math.atan(XU * (!0 === this.settings.letterbox ? mp.e : 1)),
          HU = Math.atan(XU * this.WA.getAspectRatio()),
          sU = (cU + (null !== (pU = this.settings.padding) && void 0 !== pU ? pU : 2)) / Math.sin(Math.min(dU, HU));
        EU[3] = this.withinDistances(sU)
      }
      withinDistances(UU) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, UU))
      }
      pointAt(UU) {
        return UU === this.points.length && this.points.push([0, 0, 0]), this.points[UU]
      }
    }
    class aa {
      constructor(UU) {
        this.limits = UU, this.yawOffset = 0, this.pitchOffset = 0, this.uB = 0, this.pointedAt = null
      }
      continueFrom(UU) {
        this.limits && (this.yawOffset = UU.yawOffset, this.pitchOffset = UU.pitchOffset, this.uB = UU.uB)
      }
      update(UU, pU) {
        const aU = this.limits;
        if (!aU) return;
        const EU = Number.isFinite(pU.HZ) ? pU.HZ : 0,
          cU = Number.isFinite(pU.nZ) ? pU.nZ : 0;
        if (pU.pointedAt) this.uB = 0, this.pointedAt = {
          heading: pU.pointedAt.heading,
          pitch: pU.pointedAt.pitch
        };
        else if (0 !== EU || 0 !== cU) this.uB = 0, this.yawOffset += EU, this.pitchOffset += cU;
        else {
          const pU = Math.max(0, this.uB + UU - 200) - Math.max(0, this.uB - 200);
          if (this.uB += UU, void 0 !== aU.returnMs && pU > 0) {
            const UU = aU.returnMs > 0 ? Math.exp(-3 * pU / aU.returnMs) : 0;
            this.yawOffset *= UU, this.pitchOffset *= UU
          }
        }
        this.clampOffsets(aU)
      }
      clampOffsets(UU) {
        if (UU.maxYaw >= 180) this.yawOffset = (0, jU.u)(0, this.yawOffset);
        else {
          const pU = (0, iU.m)(UU.maxYaw);
          this.yawOffset = Math.max(-pU, Math.min(pU, this.yawOffset))
        }
        const pU = (0, iU.m)(UU.maxPitch);
        this.pitchOffset = Math.max(-pU, Math.min(pU, this.pitchOffset))
      }
      apply(UU, pU) {
        this.pointedAt && this.limits && (this.yawOffset = (0, jU.u)(UU.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - UU.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const aU = (0, jU.j)(UU.pitch + this.pitchOffset);
        this.pitchOffset = aU - UU.pitch, pU.heading = (0, jU.s)(UU.heading + this.yawOffset), pU.pitch = aU
      }
      unapply(UU, pU) {
        pU.heading = (0, jU.s)(UU.heading - this.yawOffset), pU.pitch = (0, jU.j)(UU.pitch - this.pitchOffset)
      }
    }
    const Ea = 1e-6;

    function ca(UU) {
      return Math.sqrt(UU[0] * UU[0] + UU[1] * UU[1] + UU[2] * UU[2])
    }

    function Xa(UU, pU, aU, EU, cU) {
      const XU = cU * cU,
        dU = XU * cU;
      return (2 * dU - 3 * XU + 1) * UU + (dU - 2 * XU + cU) * pU + (-2 * dU + 3 * XU) * aU + (dU - XU) * EU
    }

    function da(UU, pU, aU, EU, cU) {
      const XU = cU * cU;
      return (6 * XU - 6 * cU) * UU + (3 * XU - 4 * cU + 1) * pU + (-6 * XU + 6 * cU) * aU + (3 * XU - 2 * cU) * EU
    }

    function Ha(UU, pU) {
      const aU = pU[0] - UU[0],
        EU = pU[1] - UU[1],
        cU = pU[2] - UU[2];
      return Math.sqrt(aU * aU + EU * EU + cU * cU)
    }

    function sa(UU, pU) {
      const aU = ca(UU);
      if (aU > pU) {
        const EU = pU / aU;
        UU[0] *= EU, UU[1] *= EU, UU[2] *= EU
      }
    }

    function ha(UU, pU, aU, EU, cU, XU) {
      for (let dU = 0; dU < 3; dU++) XU[dU] = cU ? UU[dU] * EU : aU[dU] - pU[dU];
      return cU && sa(XU, 3 * Ha(pU, aU)), XU
    }

    function Da(UU, pU, aU, EU) {
      for (let cU = 0; cU < 3; cU++) EU[cU] = 6 * (pU[cU] - UU[cU]) - 2 * aU[cU];
      if (ca(EU) < Ea)
        for (let cU = 0; cU < 3; cU++) EU[cU] = pU[cU] - UU[cU];
      return EU
    }

    function va(UU, pU) {
      return [2 * pU[0] - UU[0], 2 * pU[1] - UU[1], 2 * pU[2] - UU[2]]
    }

    function Aa(UU, pU, aU, EU, cU, XU) {
      if (XU[0] = 0, XU[1] = 0, XU[2] = 0, !UU && !aU) return XU;
      const dU = null !== UU && void 0 !== UU ? UU : va(null !== aU && void 0 !== aU ? aU : pU, pU),
        HU = null !== aU && void 0 !== aU ? aU : va(null !== UU && void 0 !== UU ? UU : pU, pU),
        sU = UU ? EU : cU,
        hU = aU ? cU : EU,
        DU = Ha(dU, pU),
        vU = Ha(pU, HU);
      if (DU < Ea || vU < Ea) return XU;
      const AU = Math.sqrt(DU),
        nU = Math.sqrt(vU),
        MU = (AU + nU) / (sU + hU);
      for (let KU = 0; KU < 3; KU++) {
        const UU = (pU[KU] - dU[KU]) / AU - (HU[KU] - dU[KU]) / (AU + nU) + (HU[KU] - pU[KU]) / nU;
        XU[KU] = UU * MU
      }
      return XU
    }

    function na(UU, pU, aU, EU, cU, XU, dU) {
      if (!XU && !dU) return 0;
      const HU = XU ? UU : 2 * pU - aU,
        sU = dU ? aU : 2 * pU - UU,
        hU = XU ? EU : cU,
        DU = dU ? cU : EU,
        vU = (pU - HU) / hU,
        AU = (sU - pU) / DU;
      if (vU * AU <= 0) return 0;
      const nU = (sU - HU) / (hU + DU),
        MU = 3 * Math.min(Math.abs(vU), Math.abs(AU));
      return Math.max(-MU, Math.min(MU, nU))
    }

    function Ma(UU, pU, aU, EU, cU, XU, dU) {
      const {
        u: HU,
        segmentMs: sU
      } = UU;
      if (!UU.curved) return aU + (EU - aU) * HU;
      return Xa(aU, na(pU, aU, EU, UU.beforeMs, sU, XU, !0) * sU, EU, na(aU, EU, cU, sU, UU.afterMs, !0, dU) * sU, HU)
    }

    function Ka(UU) {
      return Math.abs(UU.pitch) >= jU.c
    }
    class Va {
      constructor(UU, pU, aU, EU, cU) {
        this.nodes = UU, this.prevNodes = aU, this.nextNodes = EU, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = UU.map(((UU, aU) => this.nodeTangent(pU, cU, aU)))
      }
      sample(UU, pU, aU) {
        const {
          index: EU,
          toIndex: cU,
          segmentMs: XU,
          curved: dU
        } = UU, HU = this.fromAngles, sU = this.toAngles, hU = this.nodeAngles(EU, aU.position, pU, HU), DU = this.nodeAngles(cU, aU.position, pU, sU);
        if (XU > 0 && "aim" !== hU && "aim" !== DU && this.liveTangent(UU, HU)) return aU.heading = (0, jU.s)(HU.heading), void(aU.pitch = HU.pitch);
        if ("none" === hU && "none" === DU) return;
        !dU && XU > 0 && ("tangent" === hU && this.liveTangent(UU, HU), "tangent" === DU && this.liveTangent(UU, sU)), "none" === hU ? (0, jU.l)(sU, HU) : "none" === DU && (0, jU.l)(HU, sU);
        const vU = dU && UU.beforeIndex >= 0 && "none" !== this.nodeAngles(UU.beforeIndex, aU.position, pU, this.beforeAngles),
          AU = dU && UU.afterIndex >= 0 && "none" !== this.nodeAngles(UU.afterIndex, aU.position, pU, this.afterAngles),
          nU = (0, jU.w)(HU.heading, sU.heading),
          MU = Ma(UU, vU ? (0, jU.w)(HU.heading, this.beforeAngles.heading) : 0, HU.heading, nU, AU ? (0, jU.w)(nU, this.afterAngles.heading) : 0, vU, AU);
        aU.heading = (0, jU.s)(MU), aU.pitch = (0, jU.j)(Ma(UU, this.beforeAngles.pitch, HU.pitch, sU.pitch, this.afterAngles.pitch, vU, AU))
      }
      nodeAngles(UU, pU, aU, EU) {
        const cU = this.rawNodeAngles(UU, pU, aU, EU);
        return "none" !== cU && Ka(EU) && !this.borrowHeading(this.prevNodes[UU], pU, aU, EU) && this.borrowHeading(this.nextNodes[UU], pU, aU, EU), cU
      }
      borrowHeading(UU, pU, aU, EU) {
        const cU = this.borrowedAngles;
        return !(UU < 0 || "none" === this.rawNodeAngles(UU, pU, aU, cU) || Ka(cU)) && (EU.heading = cU.heading, !0)
      }
      rawNodeAngles(UU, pU, aU, EU) {
        const cU = this.nodes[UU].keyframe;
        if (cU.lookDirection) return (0, jU.p)(cU.lookDirection, EU), "aim";
        if (void 0 !== cU.lookAt) {
          const UU = aU(cU.lookAt);
          if (UU) return (0, jU.r)(pU, UU, EU), "aim"
        }
        const XU = this.tangents[UU];
        return XU ? ((0, jU.l)(XU, EU), "tangent") : "none"
      }
      liveTangent(UU, pU) {
        const aU = this.nodes[UU.index].position,
          EU = this.nodes[UU.toIndex].position,
          cU = this.derivative;
        for (let XU = 0; XU < 3; XU++) cU[XU] = da(aU[XU], UU.fromTangent[XU], EU[XU], UU.toTangent[XU], UU.u);
        return ca(cU) > 1e-9 ? ((0, jU.p)(cU, pU), !0) : !(Ha(aU, EU) < Ea) && ((0, jU.p)(Da(aU, EU, UU.u < .5 ? UU.toTangent : UU.fromTangent, cU), pU), !0)
      }
      nodeTangent(UU, pU, aU) {
        var EU;
        const cU = UU[aU];
        if (ca(cU) > 1e-9) return (0, jU.p)(cU, {
          heading: 0,
          pitch: 0
        });
        const XU = null !== (EU = this.restDirectionTo(aU, aU + 1, UU, pU)) && void 0 !== EU ? EU : this.restDirectionTo(aU, aU - 1, UU, pU);
        return XU ? (0, jU.p)(XU, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(UU, pU, aU, EU) {
        const cU = this.nodes[UU],
          XU = this.nodes[pU];
        if (!XU || Ha(cU.position, XU.position) < Ea) return null;
        const [dU, HU] = pU > UU ? [cU, XU] : [XU, cU], sU = ha(aU[pU], dU.position, HU.position, HU.timeMs - dU.timeMs, EU, [0, 0, 0]);
        return Da(dU.position, HU.position, sU, [0, 0, 0])
      }
    }

    function ba(UU, pU) {
      if (!UU || !pU) return UU === pU;
      const aU = ca(UU),
        EU = ca(pU);
      return Math.hypot(UU[0] / aU - pU[0] / EU, UU[1] / aU - pU[1] / EU, UU[2] / aU - pU[2] / EU) < Ea
    }

    function Ca(UU, pU) {
      const aU = UU.lookDirection || pU.lookDirection ? ba(UU.lookDirection, pU.lookDirection) : (EU = UU.lookAt, cU = pU.lookAt, "object" !== typeof EU || "object" !== typeof cU ? EU === cU : Ha(EU, cU) < Ea);
      var EU, cU;
      return Ha(UU.position, pU.position) < Ea && UU.fov === pU.fov && aU
    }
    class ra {
      constructor(UU, pU, aU) {
        if (this.smooth = pU, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === UU.length) throw new Error("A camera path needs at least one keyframe");
        for (let dU = 1; dU < UU.length; dU++)
          if (!(UU[dU].timeMs > UU[dU - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = UU.map((UU => {
          var pU;
          return {
            timeMs: UU.timeMs,
            position: [...UU.position],
            keyframe: UU,
            easing: (0, Cp.p)(null !== (pU = UU.easing) && void 0 !== pU ? pU : "linear")
          }
        }));
        const EU = this.nodes[0],
          cU = this.nodes[this.nodes.length - 1],
          XU = aU && this.nodes.length > 1;
        XU && !Ca(EU.keyframe, cU.keyframe) && this.nodes.push({
          ...EU,
          timeMs: cU.timeMs + (cU.timeMs - EU.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = XU ? this.nodes[this.nodes.length - 1].timeMs - EU.timeMs : 0, this.prevNodes = this.nodes.map(((UU, pU) => this.neighbour(pU, -1))), this.nextNodes = this.nodes.map(((UU, pU) => this.neighbour(pU, 1))), this.prevGaps = this.prevNodes.map(((UU, pU) => UU >= 0 ? this.gapMs(pU, -1) : 0)), this.nextGaps = this.nextNodes.map(((UU, pU) => UU >= 0 ? this.gapMs(pU, 1) : 0)), this.velocities = this.nodes.map(((UU, pU) => {
          const aU = this.prevNodes[pU],
            EU = this.nextNodes[pU];
          return Aa(aU >= 0 ? this.nodes[aU].position : null, UU.position, EU >= 0 ? this.nodes[EU].position : null, this.prevGaps[pU], this.nextGaps[pU], [0, 0, 0])
        })), this.aim = new Va(this.nodes, this.velocities, this.prevNodes, this.nextNodes, pU)
      }
      sample(UU, pU, aU, EU) {
        const cU = this.findSegment(this.pathTime(UU));
        this.samplePosition(cU, EU.position), this.aim.sample(cU, pU, EU);
        const {
          beforeIndex: XU,
          afterIndex: dU
        } = cU;
        EU.fov = Ma(cU, XU >= 0 ? this.fovAt(XU, aU) : 0, this.fovAt(cU.index, aU), this.fovAt(cU.toIndex, aU), dU >= 0 ? this.fovAt(dU, aU) : 0, XU >= 0, dU >= 0)
      }
      pathTime(UU) {
        const pU = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || UU <= pU) return UU;
        const aU = UU - pU;
        return pU + aU - this.loopMs * Math.floor(aU / this.loopMs)
      }
      findSegment(UU) {
        const pU = this.nodes,
          aU = this.segment;
        let EU = aU.index;
        for (UU < pU[EU].timeMs && (EU = 0); EU < pU.length - 2 && pU[EU + 1].timeMs <= UU;) EU++;
        const cU = Math.min(EU + 1, pU.length - 1),
          XU = pU[cU].timeMs - pU[EU].timeMs;
        return aU.index = EU, aU.toIndex = cU, aU.segmentMs = XU, aU.u = XU > 0 ? (0, Cp.o)((UU - pU[EU].timeMs) / XU, pU[EU].easing) : 1, aU.curved = this.smooth && XU > 0, aU.beforeIndex = this.prevNodes[EU], aU.afterIndex = this.nextNodes[cU], aU.beforeMs = this.prevGaps[EU], aU.afterMs = this.nextGaps[cU], aU
      }
      samplePosition(UU, pU) {
        const {
          fromTangent: aU,
          toTangent: EU,
          curved: cU
        } = UU, XU = this.nodes[UU.index].position, dU = this.nodes[UU.toIndex].position;
        ha(this.velocities[UU.index], XU, dU, UU.segmentMs, cU, aU), ha(this.velocities[UU.toIndex], XU, dU, UU.segmentMs, cU, EU);
        const HU = UU.u;
        for (let sU = 0; sU < 3; sU++) pU[sU] = cU ? Xa(XU[sU], aU[sU], dU[sU], EU[sU], HU) : XU[sU] + (dU[sU] - XU[sU]) * HU
      }
      fovAt(UU, pU) {
        var aU;
        return null !== (aU = this.nodes[UU].keyframe.fov) && void 0 !== aU ? aU : pU
      }
      neighbour(UU, pU) {
        const aU = this.nodes.length - 1,
          EU = UU + pU;
        return EU >= 0 && EU <= aU ? EU : this.loopMs <= 0 || aU < 2 ? -1 : EU < 0 ? aU - 1 : 1
      }
      gapMs(UU, pU) {
        const aU = this.nodes.length - 1;
        if (1 === pU) {
          const pU = UU === aU ? 0 : UU;
          return this.nodes[pU + 1].timeMs - this.nodes[pU].timeMs
        }
        const EU = 0 === UU ? aU : UU;
        return this.nodes[EU].timeMs - this.nodes[EU - 1].timeMs
      }
    }

    function Ta(UU, pU, aU) {
      return null !== aU && Number.isFinite(aU) ? (UU.set(pU, aU), aU) : UU.get(pU)
    }
    class fa {
      constructor(UU) {
        this.WA = UU, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = pU => UU.getEntityPosition(pU), this.readAimPoint = pU => UU.getEntityAimPoint(pU)
      }
      aimPoint(UU) {
        return "string" !== typeof UU ? lp(UU, 3) ? UU : null : this.resolve(UU, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(UU) {
        const pU = "string" === typeof UU ? this.WA.getEntityAimPoint(UU) : UU;
        return pU && lp(pU, 3) ? pU : null
      }
      feetPosition(UU) {
        return this.resolve(UU, this.readFeet, this.lastFeet)
      }
      heading(UU) {
        const pU = Ta(this.lastHeadings, UU, this.WA.getEntityHeading(UU));
        return void 0 !== pU ? pU : UU === this.WA.localPlayerId ? 0 : this.heading(this.WA.localPlayerId)
      }
      pitch(UU) {
        var pU;
        return null !== (pU = Ta(this.lastPitches, UU, this.WA.getEntityPitch(UU))) && void 0 !== pU ? pU : 0
      }
      lookHeading(UU) {
        var pU;
        return null !== (pU = Ta(this.lastLookHeadings, UU, this.WA.getEntityLookHeading(UU))) && void 0 !== pU ? pU : this.heading(UU)
      }
      resolve(UU, pU, aU) {
        const EU = pU(UU);
        let cU = aU.get(UU);
        return EU && lp(EU, 3) ? (cU || (cU = [0, 0, 0], aU.set(UU, cU)), cU[0] = EU[0], cU[1] = EU[1], cU[2] = EU[2], cU) : cU || (UU === this.WA.localPlayerId ? null : this.resolve(this.WA.localPlayerId, pU, aU))
      }
    }
    const Wa = 20 * Math.PI / 180,
      qa = Math.cos(Wa);

    function la(UU, pU, aU, EU) {
      const cU = UU.raycastTerrain(pU, aU, EU);
      return null !== cU && Number.isFinite(cU) ? Math.min(EU, Math.max(0, cU - .2)) : EU
    }
    class Ra {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(UU, pU, aU, EU) {
        this.advance(EU);
        const cU = this.slice;
        UU < pU && (UU < this.nearest[cU] || !this.holdsAlong(cU, aU)) && (this.nearest[cU] = UU, this.nearestDir.set(aU, 3 * cU));
        let XU = Math.min(UU, pU);
        for (let sU = 0; sU < 8; sU++) this.nearest[sU] < XU && this.holdsAlong(sU, aU) && (XU = this.nearest[sU]);
        const dU = this.distance,
          HU = dU < 0 || XU <= dU ? XU : XU + (dU - XU) * Math.exp(-EU / 150);
        return pU - HU < .001 ? (this.reset(), pU) : (this.distance = HU, HU)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      qUU(UU) {
        this.distance = UU.distance, this.nearest.set(UU.nearest), this.nearestDir.set(UU.nearestDir), this.slice = UU.slice, this.sliceLeftMs = UU.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(UU, pU) {
        const aU = 3 * UU;
        return pU[0] * this.nearestDir[aU] + pU[1] * this.nearestDir[aU + 1] + pU[2] * this.nearestDir[aU + 2] >= qa
      }
      advance(UU) {
        if (UU >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= UU; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function Fa(UU) {
      return {
        heading: UU.heading,
        pitch: UU.pitch
      }
    }

    function Pa(UU, pU) {
      Number.isFinite(UU.heading) && Number.isFinite(UU.pitch) || (0, jU.l)(pU, UU)
    }

    function Ia(UU, pU, aU, EU, cU) {
      if (pU) return void(0, jU.p)(pU, cU);
      const XU = EU.aimPoint(aU);
      XU && (0, jU.r)(UU, XU, cU)
    }
    class Za {
      constructor(UU, pU, aU, EU) {
        this.settings = UU, this.WA = pU, this.targets = aU, this.base = void 0, this.base = Fa(EU)
      }
      update(UU, pU, aU) {
        var EU;
        const cU = this.settings;
        Wp(cU.position, aU.position), Ia(cU.position, cU.lookDirection, null !== (EU = cU.lookAt) && void 0 !== EU ? EU : this.WA.localPlayerId, this.targets, this.base), pU.apply(this.base, aU), aU.fov = Op(cU, this.WA)
      }
      continueFrom(UU) {
        UU instanceof Za && (0, jU.l)(UU.base, this.base)
      }
      reset(UU) {
        Pa(this.base, UU)
      }
    }
    class xa {
      constructor(UU, pU, aU, EU) {
        this.settings = UU, this.WA = pU, this.targets = aU, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.wR = [0, 0, 0], this.started = !1, this.pull = new Ra, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new gp.e, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = Fa(EU), this.goal = [...EU.position]
      }
      update(UU, pU, aU, EU) {
        var cU, XU;
        const dU = this.settings,
          HU = null !== (cU = dU.target) && void 0 !== cU ? cU : this.WA.localPlayerId,
          sU = this.targets.feetPosition(HU),
          hU = "eye" === dU.anchor,
          DU = hU && !dU.lookDirection && void 0 === dU.lookAt;
        this.drag.update(EU);
        let vU = !1;
        var AU, nU;
        sU && (vU = this.foundFeet && Ha(this.lastFeet, sU) > 32 + .1 * UU, Wp(sU, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (AU = hU ? this.targets.aimPoint(HU) : null) && void 0 !== AU ? AU : sU, HU), DU || this.drag.orbit(this.goal, null !== (nU = this.targets.aimPoint(HU)) && void 0 !== nU ? nU : sU));
        const MU = null !== (XU = dU.smoothMs) && void 0 !== XU ? XU : 0;
        !this.started || MU < 1 || vU ? (Wp(this.goal, this.smoothed), this.wR.fill(0), this.started = !0) : Ua(this.smoothed, this.wR, this.goal, MU, UU), vU && this.pull.reset(), Wp(this.smoothed, aU.position);
        const KU = !0 === dU.avoidTerrain ? this.pullIn(HU, UU, aU) : 1;
        let VU = this.goal;
        if ("target" === dU.offsetSpace) VU = aU.position;
        else if (KU < 1) {
          VU = this.aimOrigin;
          for (let UU = 0; UU < 3; UU++) VU[UU] = aU.position[UU] + (this.goal[UU] - this.smoothed[UU]) * KU
        }
        if (DU) {
          const pU = this.targets.lookHeading(HU),
            aU = this.targets.pitch(HU),
            EU = 1 - Math.exp(-UU / 50),
            cU = (0, jU.s)(this.eyeHeading + (0, jU.u)(this.eyeHeading, pU) * EU),
            XU = this.eyePitch + (aU - this.eyePitch) * EU,
            dU = HU !== this.WA.localPlayerId && Number.isFinite(cU) && Number.isFinite(XU) && !vU;
          this.eyeHeading = dU ? cU : (0, jU.s)(pU), this.eyePitch = dU ? XU : aU, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var bU;
          this.eyeHeading = NaN, this.eyePitch = NaN, Ia(VU, dU.lookDirection, null !== (bU = dU.lookAt) && void 0 !== bU ? bU : HU, this.targets, this.base)
        }
        pU.apply(DU && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, aU), aU.fov = Op(dU, this.WA)
      }
      continueFrom(UU) {
        UU instanceof xa && gU(UU.settings.target, this.settings.target) && ((0, jU.l)(UU.base, this.base), Wp(UU.goal, this.goal), Wp(UU.lastFeet, this.lastFeet), this.foundFeet = UU.foundFeet, Wp(UU.smoothed, this.smoothed), Wp(UU.wR, this.wR), this.started = UU.started, this.eyeHeading = UU.eyeHeading, this.eyePitch = UU.eyePitch, UU.settings.anchor === this.settings.anchor && this.drag.qUU(UU.drag), !0 === UU.settings.avoidTerrain && this.pull.qUU(UU.pull))
      }
      reset(UU) {
        Pa(this.base, UU), this.wR.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(UU, pU, aU) {
        const EU = this.targets.aimPoint(UU),
          cU = aU.position,
          XU = EU ? Ha(EU, cU) : NaN;
        if (!EU || !(XU > 0)) return this.pull.reset(), 1;
        const dU = this.toCamera;
        for (let sU = 0; sU < 3; sU++) dU[sU] = (cU[sU] - EU[sU]) / XU;
        const HU = this.pull.update(la(this.WA, EU, dU, XU), XU, dU, pU);
        if (HU >= XU) return 1;
        for (let sU = 0; sU < 3; sU++) cU[sU] = EU[sU] + dU[sU] * HU;
        return HU / XU
      }
      placeGoal(UU, pU) {
        const aU = this.settings.offset;
        let EU = aU[0],
          cU = aU[2];
        if ("target" === this.settings.offsetSpace) {
          const UU = this.targets.heading(pU),
            XU = Math.cos(UU),
            dU = Math.sin(UU);
          EU = aU[0] * XU + aU[2] * dU, cU = -aU[0] * dU + aU[2] * XU
        }
        this.goal[0] = UU[0] + EU, this.goal[1] = UU[1] + aU[1], this.goal[2] = UU[2] + cU
      }
    }
    class za {
      constructor(UU, pU, aU, EU) {
        var cU, XU;
        this.settings = UU, this.WA = pU, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = UU.keyframes.length > 0 ? new ra(UU.keyframes, null === (cU = UU.smooth) || void 0 === cU || cU, null !== (XU = UU.loop) && void 0 !== XU && XU) : null, this.base = qp(EU, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = UU => aU.aimPoint(UU)
      }
      update(UU, pU, aU) {
        this.elapsedMs += UU;
        const EU = Op(this.settings, this.WA);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, EU, this.base) : this.base.fov = EU, Wp(this.base.position, aU.position), aU.fov = this.base.fov, pU.apply(this.base, aU)
      }
      continueFrom(UU) {
        UU instanceof za && gU(UU.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = UU.elapsedMs, qp(UU.base, this.base))
      }
      reset(UU) {
        Pa(this.base, UU), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Ba(UU, pU, aU, EU) {
      switch (UU.mode) {
        case "fixed":
          return new Za(UU, pU, aU, EU);
        case "follow":
          return new xa(UU, pU, aU, EU);
        case "path":
          return new za(UU, pU, aU, EU);
        case "frame":
          return new pa(UU, pU, aU, EU)
      }
    }

    function ua(UU, pU) {
      return oU(UU, pU)
    }
    class Ya {
      constructor(UU, pU, aU) {
        var EU;
        this.settings = UU, this.WA = pU, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const cU = null !== aU && aU.settings.mode === UU.mode,
          XU = cU ? aU.pose : pU.getDefaultPose();
        this.pose = qp(XU, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = qp(cU ? aU.lastGoodPose : XU, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new aa(UU.playerLook), this.targets = null !== (EU = null === aU || void 0 === aU ? void 0 : aU.targets) && void 0 !== EU ? EU : new fa(pU);
        const dU = qp(XU, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        cU && aU.look.unapply(dU, dU), this.mode = Ba(UU, pU, this.targets, dU), cU && (this.look.continueFrom(aU.look), this.mode.continueFrom(aU.mode))
      }
      update(UU, pU) {
        return this.look.update(UU, pU), this.mode.update(UU, this.look, this.pose, pU), Rp(this.pose) ? qp(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), qp(this.lastGoodPose, this.pose), this.mode.reset(Rp(this.lastGoodPose) ? this.lastGoodPose : this.WA.getDefaultPose())), this.pose
      }
    }

    function Na(UU) {
      return [0, 0, UU[2], UU[3]]
    }
    class La {
      constructor(UU) {
        this.WA = UU, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Tp, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(UU) {
        const pU = op(UU);
        if (gU(pU, this.pending ? this.pending.settings : this.settings)) return;
        const aU = ua(this.settings, pU);
        if (void 0 !== pU.transition && !aU) return this.pending = {
          settings: pU,
          shot: "default" === pU.mode ? null : new Ya(pU, this.WA, null)
        }, void this.fade.fadeOut(pU.transition);
        const EU = null !== this.pending;
        this.pending = null, !EU && aU || this.fade.fadeIn(cp), this.show(pU, !1)
      }
      show(UU, pU) {
        var aU, EU;
        if (gU(UU, this.settings)) return;
        const cU = !pU && ua(this.settings, UU);
        this.settings = UU;
        const XU = null !== this.blend && this.blend.elapsedMs > 0,
          dU = qp(this.hasOutput ? this.output : this.WA.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === UU.mode ? null : new Ya(UU, this.WA, pU ? null : this.shot), cU) return;
        const HU = pU || !this.shot && !this.hasOutput ? 0 : null !== (aU = UU.blendInMs) && void 0 !== aU ? aU : 0;
        if (HU <= 0) return void(this.blend = null);
        const sU = (0, Cp.p)(null !== (EU = UU.blendEasing) && void 0 !== EU ? EU : "easeInOut");
        this.blend = {
          from: dU,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: HU,
          easing: XU ? Na(sU) : sU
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
      update(UU, pU) {
        const aU = Number.isFinite(UU) && UU > 0 ? UU : 0;
        if (this.fade.advance(aU) && null !== this.pending) {
          const {
            settings: UU
          } = this.pending;
          this.pending = null, this.show(UU, !0)
        }
        this.loadingPositions.length = 0;
        const EU = this.pending;
        if (null !== EU && void 0 !== EU && EU.shot) {
          const UU = "path" === EU.settings.mode ? 0 : aU;
          this.noteLoadingPosition(EU.shot.update(UU, fp).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const cU = this.shot ? this.shot.update(aU, pU) : this.WA.getDefaultPose();
        this.shot && this.noteLoadingPosition(cU.position);
        const XU = this.blend;
        if (!XU) return this.writeOutput(cU);
        XU.elapsedMs += aU;
        const dU = Math.min(1, XU.elapsedMs / XU.durationMs);
        if (XU.headingDelta = Number.isFinite(XU.headingDelta) ? (0, jU.w)(XU.headingDelta, cU.heading - XU.from.heading) : (0, jU.u)(XU.from.heading, cU.heading), Fp(XU.from, cU, XU.headingDelta, (0, Cp.o)(dU, XU.easing), this.mixed), dU >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else XU.fromScripted && this.noteLoadingPosition(XU.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(UU) {
        if (UU.every(Number.isFinite)) {
          const pU = this.loadingPositions;
          pU.push(Wp(UU, this.loadingSlots[pU.length]))
        }
      }
      writeOutput(UU) {
        const pU = this.output;
        Rp(UU) ? qp(UU, pU) : this.hasOutput || qp(this.WA.getDefaultPose(), pU), pU.pitch = (0, jU.j)(pU.pitch);
        const aU = this.WA.getDefaultFov(),
          EU = Number.isFinite(aU) && aU > 0 && aU < 180,
          cU = EU ? Math.min(wU, aU) : wU,
          XU = EU ? Math.max(OU, aU) : OU;
        return pU.fov = Number.isFinite(pU.fov) ? Math.min(XU, Math.max(cU, pU.fov)) : XU, this.hasOutput = !0, pU
      }
    }
    var Ga = aU(44951),
      Sa = aU(5065),
      ia = aU(467);

    function ja(UU, pU) {
      switch (UU) {
        case ia.w.next:
          return 1;
        case ia.w.previous:
          return -1;
        case ia.w.view:
          return pU.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }

    function ea(UU, pU, aU, EU) {
      const cU = ja(UU, pU),
        {
          order: XU
        } = pU;
      if (null === cU || 0 === cU || "follow" !== aU.mode || void 0 === aU.target) return null;
      const dU = (0, ia.Hc)(XU, aU.target, cU);
      if (null === dU || dU === aU.target) return null;
      const HU = EU(dU);
      if (null === HU) return null;
      const [sU, hU, DU] = HU, vU = XU.includes(aU.target) ? EU(aU.target) : null, AU = null !== vU && Math.hypot(vU[0] - sU, vU[1] - hU, vU[2] - DU) <= ia.x;
      return {
        ...aU,
        target: dU,
        blendInMs: AU ? ia.B : 0
      }
    }
    class Qa {
      constructor(UU, pU) {
        this.now = UU, this.core = pU, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var UU, pU;
        return null !== (UU = null === (pU = this.predicted) || void 0 === pU ? void 0 : pU.settings) && void 0 !== UU ? UU : null
      }
      serverCamera(UU) {
        const pU = this.afterReset || null === UU || void 0 === UU ? void 0 : UU.switchSeq;
        this.afterReset = !1;
        const aU = "number" === typeof pU && Number.isInteger(pU) && pU >= 0 ? pU : void 0,
          EU = this.serverSeq;
        if (this.serverSeq = aU, void 0 === aU || void 0 !== EU && aU < EU) return this.sent = null !== aU && void 0 !== aU ? aU : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, aU);
        const cU = this.predicted;
        return null === cU || ("follow" !== (null === UU || void 0 === UU ? void 0 : UU.mode) ? (this.drop(), !0) : !(aU < cU.seq) && (this.predicted = null, !0))
      }
      click(UU, pU, aU, EU) {
        var cU, XU;
        if (!pU || null === ja(UU, pU) || void 0 === this.serverSeq) return null;
        const dU = this.now();
        dU - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = dU;
        const HU = ++this.sent,
          sU = ea(UU, pU, null !== (cU = null === (XU = this.predicted) || void 0 === XU ? void 0 : XU.settings) && void 0 !== cU ? cU : aU, EU);
        if ("follow" !== (null === sU || void 0 === sU ? void 0 : sU.mode) || void 0 === sU.target) return null;
        this.predicted = {
          seq: HU,
          settings: sU
        };
        const hU = Number(sU.target);
        var DU;
        Number.isInteger(hU) && (null === (DU = this.core) || void 0 === DU || DU.predict(hU, HU));
        return sU
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var UU;
        null !== this.predicted && (this.predicted = null, null === (UU = this.core) || void 0 === UU || UU.clear())
      }
    }

    function ta(UU) {
      if (!Lp(UU)) return null;
      const pU = Number(UU);
      return (0 | pU) === pU ? pU : null
    }
    class Ja {
      constructor(UU) {
        this.api = UU, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Uc = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = CU.id, this.localName = String(CU.id)
      }
      readView() {
        this.defaultPoseRead = !1, this.Uc = null;
        const UU = this.api.queries.directorView() >= CU.vb.BYTES ? this.api.scratchData(CU.vb.BYTES, "the director's view") : null;
        null !== UU && (this.defaultFov = (0, iU.B)(CU.vb.fov(UU, 0)), this.baseFov = (0, iU.B)(CU.vb.baseFov(UU, 0)), this.aspect = CU.vb.aspect(UU, 0), this.bodyHeading = CU.vb.bodyHeading(UU, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(UU) {
        this.viewHeading = UU
      }
      get localPlayerId() {
        const UU = CU.x.localId(this.api.apiView, 0);
        return UU !== this.localId && (this.localId = UU, this.localName = String(UU)), this.localName
      }
      getEntityPosition(UU) {
        return this.readEntity(UU) ? this.entityFeet : null
      }
      getEntityAimPoint(UU) {
        return this.readEntity(UU) ? this.entityAim : null
      }
      getEntityHeading(UU) {
        const pU = ta(UU);
        if (null === pU) return null;
        const aU = CU.x.localId(this.api.apiView, 0);
        return pU === aU && aU !== CU.id ? this.viewHeading : this.readEntity(UU) ? this.entityHeading : null
      }
      getEntityPitch(UU) {
        return this.readEntity(UU) ? this.entityPitch : null
      }
      getEntityLookHeading(UU) {
        return this.readEntity(UU) ? this.entityLookHeading : null
      }
      raycastTerrain(UU, pU, aU) {
        const EU = this.api.queries.cameraSweep(UU[0], UU[1], UU[2], pU[0], pU[1], pU[2], aU);
        return EU < aU - 1e-6 ? EU : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const UU = this.defaultPose;
        UU.fov = this.defaultFov;
        const pU = this.api.queries.directorDefaultPose() >= CU.pb.BYTES ? this.api.scratchData(CU.pb.BYTES, "the director's default pose") : null;
        if (null === pU) return UU;
        for (let aU = 0; aU < 3; aU++) UU.position[aU] = CU.pb.eye(pU, 0, aU);
        return UU.heading = CU.pb.heading(pU, 0), UU.pitch = CU.pb.pitch(pU, 0), UU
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
      readEntity(UU) {
        const pU = ta(UU);
        if (null === pU) return !1;
        if (pU === this.Uc) return this.entityLive;
        this.Uc = pU;
        const aU = this.api.queries.directorEntity(pU) >= CU.sb.BYTES ? this.api.scratchData(CU.sb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== aU, null === aU) return !1;
        for (let XU = 0; XU < 3; XU++) this.entityFeet[XU] = CU.sb.feet(aU, 0, XU), this.entityAim[XU] = this.entityFeet[XU];
        this.entityAim[1] += CU.sb.eyeHeight(aU, 0), this.entityHeading = CU.sb.heading(aU, 0);
        const EU = CU.sb.pitch(aU, 0);
        this.entityPitch = Number.isNaN(EU) ? null : EU;
        const cU = CU.sb.lookHeading(aU, 0);
        return this.entityLookHeading = Number.isNaN(cU) ? null : cU, !0
      }
    }
    const ya = {
        mode: "default"
      },
      ka = {
        show: () => {},
        clear: () => {}
      };

    function oa() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class ga {
      constructor(UU) {
        this.options = UU, this.WA = void 0, this.director = void 0, this.latest = ya, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          HZ: 0,
          nZ: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = CU.ob.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.YF = new Int32Array(3 * CU.he), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * CU.he), this.switchPrediction = void 0, this.WA = new Ja(UU.api), this.director = new La(this.WA), this.switchPrediction = new Qa((() => this.now()), UU.watched)
      }
      settingsChanged(UU) {
        let pU = ya;
        if (UU.length > 0) try {
          pU = (0, Ga.e)(UU)
        } catch {}
        this.latest = pU, this.switchPrediction.serverCamera(pU) && (this.pending = pU)
      }
      predictSpectatorSwitch(UU, pU) {
        const aU = this.switchPrediction.click(UU, pU, this.latest, (UU => this.WA.getEntityPosition(UU)));
        null !== aU && (this.pending = aU)
      }
      call(UU, pU, aU, EU, cU, XU) {
        var dU, HU;
        this.holding = !1;
        const sU = this.answeredPose && 0 === (EU & CU.tb.Held);
        let hU;
        try {
          hU = this.answer(UU, pU, aU, EU, cU, XU), this.threw = !1
        } catch (DU) {
          this.options.reportError(DU);
          hU = !this.threw && this.answeredPose && !sU ? this.sendLastPose() : CU.ob.None, this.threw = !0
        }
        return this.answeredPose = hU !== CU.ob.None, this.holding = this.answeredPose && !sU, null === (dU = (HU = this.options).showFacing) || void 0 === dU || dU.call(HU, this.holding ? this.facing : null), hU
      }
      holdsView() {
        return this.holding
      }
      answer(UU, pU, aU, EU, cU, XU) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          WA: dU
        } = this;
        dU.readView();
        if (0 !== (EU & CU.tb.Held) || dU.setViewHeading((0, jU.s)(dU.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const UU = this.pending;
          this.pending = void 0, this.director.setSettings(UU), this.syncShownSettings()
        }
        this.readLook((0, Sa.c)(pU), (0, Sa.c)(aU), EU, (0, Sa.c)(cU), (0, Sa.c)(XU));
        const HU = this.director.update(UU / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !HU) return CU.ob.None;
        const sU = this.lastPose;
        return Wp(HU.position, sU.position), sU.heading = (0, jU.s)(HU.heading), sU.pitch = (0, jU.j)(HU.pitch), sU.fovRadians = (0, iU.m)(HU.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return CU.ob.Pose;
        switch (this.facing) {
          case "camera":
            return CU.ob.FaceCamera;
          case "cursor":
            return CU.ob.FaceCursor;
          default:
            return CU.ob.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: UU,
          heading: pU,
          pitch: aU,
          fovRadians: EU
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(UU[0], UU[1], UU[2], pU, aU, EU) ? CU.ob.None : this.lastAnswer
      }
      afterFrame(UU) {
        UU ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = ya, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const UU = this.holding;
        this.idle(), this.holding = UU
      }
      idle() {
        var UU, pU, aU;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new La(this.WA), this.pending = null !== (UU = this.switchPrediction.shown()) && void 0 !== UU ? UU : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (pU = (aU = this.options).showFacing) || void 0 === pU || pU.call(aU, null), this.setCentres(0)
      }
      syncShownSettings() {
        const UU = this.director.getSettings();
        if (UU === this.shownSettings) return;
        this.shownSettings = UU;
        const pU = eU(UU);
        this.facing = pU.facing, this.mouseTurns = pU.mouseTurns
      }
      readLook(UU, pU, aU, EU, cU) {
        const XU = this.look;
        (0, gp.k)(XU);
        const dU = 0 !== (aU & CU.tb.LookPointed);
        if (null === this.mouseTurns && !dU) return XU.HZ = 0, XU.nZ = 0, void(XU.pointedAt = void 0);
        let HU;
        dU && (this.pointedAt.heading = EU, this.pointedAt.pitch = cU, HU = this.pointedAt);
        const {
          WA: sU
        } = this;
        sU.setViewHeading(QU(sU.getViewHeading(), UU, pU, HU, "look" === this.mouseTurns, XU))
      }
      writeCentres(UU) {
        const pU = this.next,
          aU = Math.min(UU.length, CU.he);
        for (let EU = 0; EU < aU; EU++)
          for (let aU = 0; aU < 3; aU++) pU[3 * EU + aU] = Math.floor(UU[EU][aU] / CU.K);
        this.setCentres(aU)
      }
      setCentres(UU) {
        const {
          YF: pU,
          next: aU
        } = this;
        let EU = UU === this.centresLen;
        for (let cU = 0; EU && cU < 3 * UU; cU++) EU = pU[cU] === aU[cU];
        EU || (pU.fill(0), pU.set(aU.subarray(0, 3 * UU)), this.centresLen = UU, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const UU = this.options.cmd();
        null !== UU && (0, CU.jg)(UU, 0, this.YF, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var UU, pU, aU;
        return null !== (UU = null === (pU = (aU = this.options).screen) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : ka
      }
      hidden() {
        var UU;
        return (null !== (UU = this.options.isPageHidden) && void 0 !== UU ? UU : oa)()
      }
      now() {
        var UU, pU, aU;
        return null !== (UU = null === (pU = (aU = this.options).now) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : performance.now()
      }
    }
    var ma = aU(951);

    function wa(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU) {
      const vU = ma.f.vA,
        AU = cU - aU;
      let nU = AU * (XU - EU);
      hU.fill(0, 0, nU);
      for (let MU = Math.floor((HU - 1) / vU);
        (MU + 1) * vU > dU; MU--) {
        const KU = MU * vU;
        for (let VU = Math.floor(aU / vU); VU * vU < cU; VU++) {
          const bU = VU * vU,
            CU = Math.max(aU - bU, 0),
            rU = Math.min(cU - bU, vU);
          for (let cU = Math.floor(EU / vU); cU * vU < XU; cU++) {
            const TU = UU(VU, MU, cU);
            if (!TU) continue;
            const fU = cU * vU,
              WU = Math.max(EU - fU, 0),
              qU = Math.min(XU - fU, vU),
              lU = TU.lUU,
              RU = TU.cM,
              FU = RU.data;
            for (let UU = Math.min(HU - 1 - KU, vU - 1); UU >= Math.max(dU - KU, 0); UU--) {
              const cU = lU[UU],
                XU = cU === pU;
              if (XU || 0 !== sU[cU]) {
                for (let pU = CU; pU < rU; pU++)
                  for (let dU = WU; dU < qU; dU++) {
                    const HU = (fU + dU - EU) * AU + bU + pU - aU;
                    if (0 !== hU[HU]) continue;
                    const vU = XU ? FU[RU.index(pU, UU, dU)] : cU;
                    0 !== sU[vU] && (hU[HU] = vU, DU[HU] = KU + UU, nU--)
                  }
                if (0 === nU) return
              }
            }
          }
        }
      }
    }
    var Oa = aU(42886);
    const UE = CU.K * CU.K * CU.K,
      pE = Math.log2(CU.K),
      aE = CU.K - 1,
      EE = 65535,
      cE = CU.U.BYTES / 4,
      XE = new Uint16Array(UE);

    function dE(UU, pU, aU) {
      return UU * CU.K * CU.K + pU * CU.K + aU
    }
    class HE {
      constructor(UU) {
        this.chunk = UU
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(UU, pU, aU) {
        return dE(UU, pU, aU)
      }
    }
    class sE {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class hE {
      constructor(UU, pU, aU, EU) {
        this.table = UU, this.slot = pU, this.generation = aU, this.epoch = EU, this.cM = new HE(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = XE, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get FUU() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get lUU() {
        const UU = this.gameVoxels(),
          pU = this.layers ??= new Uint16Array(CU.K);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let aU = 0; 0 !== this.staleLayers; aU++) {
          const EU = 1 << aU;
          0 !== (this.staleLayers & EU) && (this.staleLayers &= ~EU, pU[aU] = DE(UU, aU))
        }
        return pU
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const UU = this.voxelData(),
          pU = this.writes;
        if (null === pU || 0 === pU.ids.size) return UU;
        if (pU.from !== UU) {
          const aU = pU.patched ??= new Uint16Array(UE);
          aU.set(UU);
          for (const [UU, EU] of pU.ids) aU[UU] = EU;
          pU.from = UU
        }
        return pU.patched
      }
      written(UU) {
        var pU;
        return null === (pU = this.writes) || void 0 === pU ? void 0 : pU.ids.get(UU)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(UU, pU, aU) {
        const EU = this.writes ??= new sE;
        EU.ids.set(UU, pU), aU && EU.cleared.add(UU), null !== EU.from && (EU.patched[UU] = pU);
        const cU = 1 << (UU >> pE & aE);
        EU.layers |= cU, this.staleLayers |= cU, this.writeCount++
      }
      clearWrites() {
        const UU = this.writes;
        null !== UU && (this.staleLayers |= UU.layers, UU.ids.clear(), UU.cleared.clear(), UU.layers = 0, UU.from = null)
      }
      dataCleared(UU) {
        var pU;
        return !0 === (null === (pU = this.writes) || void 0 === pU ? void 0 : pU.cleared.has(UU))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const UU = this.table.slotWords(),
          pU = this.slot * cE;
        if (this.epoch !== this.table.epoch || pU + cE > UU.length || 0 === UU[pU + 3] || UU[pU + 2] !== this.generation) return this.data = XE, this.dataPtr = 0, XE;
        this.version = UU[pU + 1];
        const aU = UU[pU + 0],
          EU = UU.buffer;
        return aU === this.dataPtr && EU === this.dataBuffer || (this.dataPtr = aU, this.dataBuffer = EU, this.data = this.table.voxelsAt(EU, aU)), this.data
      }
    }

    function DE(UU, pU) {
      const aU = UU[pU * CU.K];
      for (let EU = 0; EU < CU.K; EU++) {
        const cU = dE(EU, pU, 0);
        for (let pU = 0; pU < CU.K; pU++)
          if (UU[cU + pU] !== aU) return EE
      }
      return aU
    }
    const vE = new Uint32Array(0);

    function AE(UU, pU, aU) {
      return dE(UU & aE, pU & aE, aU & aE)
    }
    class nE {
      constructor(UU, pU) {
        this.memory = UU, this.apiView = pU, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = vE, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = vE, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(UU, pU, aU, EU, cU, XU) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, XU === CU.V.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (XU !== CU.V.Stored && XU !== CU.V.Unloaded) throw new bU.e(`ChunkSlot flags ${XU}`);
        const dU = (0, Oa.d)(UU, pU, aU);
        if (dU < 0) return null;
        if (XU === CU.V.Unloaded) return this.chunks.delete(dU), null;
        const HU = this.chunks.get(dU);
        return (null === HU || void 0 === HU ? void 0 : HU.slot) === EU && HU.generation === cU || this.chunks.set(dU, new hE(this, EU, cU, this.epoch)), void 0 === HU ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const UU = this.apiView(),
          pU = CU.x.chunkSlotsPtr(UU, 0),
          aU = CU.x.chunkSlotsLen(UU, 0);
        pU === this.slotsPtr && aU === this.slotsLen || (this.slotsPtr = pU, this.slotsLen = aU, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const UU = this.apiView(),
          pU = CU.x.walkThroughPtr(UU, 0),
          aU = CU.x.walkThroughLen(UU, 0);
        pU === this.walkPtr && aU === this.walkLen || (this.walkPtr = pU, this.walkLen = aU, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const UU of this.written) UU.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const UU = this.memory().buffer;
        var pU;
        UU !== this.slotsBuffer && (this.slotsBuffer = UU, this.slots = null !== (pU = (0, bU.o)(Uint32Array, UU, this.slotsPtr, this.slotsLen * cE, "the chunk directory")) && void 0 !== pU ? pU : vE);
        return this.slots
      }
      voxelsAt(UU, pU) {
        try {
          var aU;
          return null !== (aU = (0, bU.o)(Uint16Array, UU, pU, UE, "a chunk's voxels")) && void 0 !== aU ? aU : XE
        } catch (EU) {
          if (!(EU instanceof bU.e)) throw EU;
          return this.corruption ??= EU, XE
        }
      }
      chunk(UU, pU, aU) {
        var EU;
        return null !== (EU = this.chunks.get((0, Oa.d)(UU, pU, aU))) && void 0 !== EU ? EU : null
      }
      isLoaded(UU, pU, aU) {
        return void 0 !== this.chunkAt(Math.floor(UU), Math.floor(pU), Math.floor(aU))
      }
      fH(UU, pU, aU) {
        var EU;
        const cU = Math.floor(UU),
          XU = Math.floor(pU),
          dU = Math.floor(aU),
          HU = this.chunkAt(cU, XU, dU);
        if (!HU) return 0;
        const sU = AE(cU, XU, dU);
        return null !== (EU = HU.written(sU)) && void 0 !== EU ? EU : HU.voxelData()[sU]
      }
      setOverlay(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const XU = this.chunkAt(UU, pU, aU);
        return !!XU && (XU.hasWrites() || this.written.push(XU), XU.write(AE(UU, pU, aU), EU, cU), !0)
      }
      version(UU, pU, aU) {
        var EU, cU;
        return null !== (EU = null === (cU = this.chunks.get((0, Oa.d)(UU, pU, aU))) || void 0 === cU ? void 0 : cU.FUU) && void 0 !== EU ? EU : null
      }
      scan(UU, pU, aU, EU, cU, XU, dU, HU) {
        const sU = CU.K;
        let hU = 0;
        for (let DU = Math.floor(pU / sU); DU * sU < cU; DU++) {
          const vU = DU * sU,
            AU = Math.min(cU - vU, sU);
          for (let cU = Math.floor(UU / sU); cU * sU < EU; cU++) {
            const nU = cU * sU,
              MU = Math.min(EU - nU, sU);
            for (let EU = Math.floor(aU / sU); EU * sU < XU; EU++) {
              const KU = this.chunks.get((0, Oa.d)(cU, DU, EU));
              if (!KU) continue;
              const VU = EU * sU,
                bU = Math.max(aU - VU, 0),
                CU = Math.min(XU - VU, sU),
                rU = KU.lUU,
                TU = KU.gameVoxels();
              for (let aU = Math.max(pU - vU, 0); aU < AU; aU++) {
                const pU = rU[aU];
                if (pU === EE || 0 !== dU[pU]) {
                  hU++;
                  for (let pU = Math.max(UU - nU, 0); pU < MU; pU++) {
                    const UU = dE(pU, aU, 0);
                    for (let EU = bU; EU < CU; EU++) {
                      const cU = TU[UU + EU];
                      0 !== dU[cU] && HU.push(nU + pU, vU + aU, VU + EU, cU)
                    }
                  }
                }
              }
            }
          }
        }
        return hU
      }
      columnTops(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        wa(((UU, pU, aU) => {
          var EU;
          return null !== (EU = this.chunks.get((0, Oa.d)(UU, pU, aU))) && void 0 !== EU ? EU : null
        }), EE, UU, pU, aU, EU, cU, XU, dU, HU, sU)
      }
      dataCleared(UU, pU, aU) {
        var EU;
        const cU = Math.floor(UU),
          XU = Math.floor(pU),
          dU = Math.floor(aU);
        return !0 === (null === (EU = this.chunkAt(cU, XU, dU)) || void 0 === EU ? void 0 : EU.dataCleared(AE(cU, XU, dU)))
      }
      isWalkThrough(UU) {
        if (!Number.isInteger(UU) || UU < 0 || UU > 65535) return !1;
        const pU = this.walkWords(),
          aU = UU >>> 5;
        return aU < pU.length && 1 === (pU[aU] >>> (31 & UU) & 1)
      }
      walkWords() {
        const UU = this.memory().buffer;
        var pU;
        UU !== this.walkBuffer && (this.walkBuffer = UU, this.walk = null !== (pU = (0, bU.o)(Uint32Array, UU, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== pU ? pU : vE);
        return this.walk
      }
      chunkAt(UU, pU, aU) {
        if ((0 | UU) !== UU || (0 | pU) !== pU || (0 | aU) !== aU) return;
        const EU = (0, Oa.d)(UU >> pE, pU >> pE, aU >> pE);
        return EU !== this.lastKey && (this.lastKey = EU, this.lastChunk = this.chunks.get(EU)), this.lastChunk
      }
    }
    var ME = aU(46353),
      KE = aU(55245),
      VE = aU(10610),
      bE = aU(10706);
    const CE = (0, bE.k)("Placed Water", 1),
      rE = (VE.l.Water.id, VE.l.Ice.id, VE.l["River Water"].id, VE.l[CE].id, new Set(bE.o.filter((UU => {
        let {
          family: pU
        } = UU;
        return "water" === pU
      })).flatMap((UU => {
        let {
          source: pU,
          reach: aU
        } = UU;
        return [pU, ...(0, bE.j)(pU, aU), (0, bE.h)(pU)]
      })).map((UU => VE.l[UU].id))), [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
      ]);
    var TE = aU(55253);
    const fE = {
        Fh: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(dU.sc.map((UU => [UU, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(dU.sc.map((UU => [UU, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      WE = {
        [xU.h.WOOD]: {},
        [xU.h.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [xU.h.SPEED]: {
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
      qE = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      lE = {
        Fh: 2.5,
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
        steering: qE
      },
      RE = {
        ...qE,
        gripStrength: 5,
        turnRate: 2.2
      },
      FE = {
        Fh: 3,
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
        steering: RE,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function PE(UU, pU) {
      return {
        ...FE,
        speedMultiplier: pU,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: UU
        },
        horizontalBounciness: 0,
        steering: {
          ...RE,
          turnRate: 1.65
        }
      }
    }
    const IE = {
      [xU.k.KART]: {},
      [xU.k.OFF_ROADER]: FE,
      [xU.k.CAR]: {
        Fh: 2.75,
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
          ...qE,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((UU => [UU, .6])))
      },
      [xU.k.GOLD_MINING_DRILL]: PE("Gold Mining Drill", 5),
      [xU.k.IRON_MINING_DRILL]: PE("Iron Mining Drill", 4),
      [xU.k.DIAMOND_MINING_DRILL]: PE("Diamond Mining Drill", 6),
      [xU.k.MOONSTONE_MINING_DRILL]: PE("Moonstone Mining Drill", 7),
      [xU.k.ARMORED_CAR]: {
        Fh: 4.5,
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
          ...qE,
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

    function ZE(UU) {
      return {
        model: "cameraDirection",
        maxSpeed: UU,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const xE = {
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
          activeMovementType: xU.o.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: ZE(13)
      },
      zE = {
        [xU.m.WOOD]: {},
        [xU.m.IRON]: {
          airborneMovement: ZE(17)
        },
        [xU.m.GOLD]: {
          airborneMovement: ZE(21)
        },
        [xU.m.DIAMOND]: {
          airborneMovement: ZE(25)
        }
      },
      BE = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...YE("Red"),
        airborneMode: {
          activeMovementType: xU.o.FLOATING,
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
      uE = {
        [xU.d.YELLOW]: YE("Yellow"),
        [xU.d.WHITE]: YE("White"),
        [xU.d.RED]: YE("Red"),
        [xU.d.PURPLE]: YE("Purple"),
        [xU.d.PINK]: YE("Pink"),
        [xU.d.ORANGE]: YE("Orange"),
        [xU.d.MAGENTA]: YE("Magenta"),
        [xU.d.LIME]: YE("Lime"),
        [xU.d.LIGHT_GRAY]: YE("Light Gray"),
        [xU.d.LIGHT_BLUE]: YE("Light Blue"),
        [xU.d.GREEN]: YE("Green"),
        [xU.d.GRAY]: YE("Gray"),
        [xU.d.CYAN]: YE("Cyan"),
        [xU.d.BROWN]: YE("Brown"),
        [xU.d.BLUE]: YE("Blue"),
        [xU.d.BLACK]: YE("Black")
      };

    function YE(UU) {
      return {
        effect: {
          name: "Floating",
          icon: `${UU} Balloon`,
          duration: 16e3
        }
      }
    }
    const NE = {
      [xU.u.ROTATION_1]: {
        fixedHeading: 0
      },
      [xU.u.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [xU.u.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [xU.u.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };

    function LE(UU, pU) {
      var aU;
      return null !== (aU = UU[pU]) && void 0 !== aU ? aU : UU[pU.split("|meta|")[0]]
    }
    new Set(Object.keys(TE.e).map((UU => UU.toLowerCase())));
    var GE = function(UU) {
      return UU[UU.Unset = 0] = "Unset", UU[UU.Off = 1] = "Off", UU[UU.On = 2] = "On", UU
    }(GE || {});
    class SE {
      constructor(UU, pU) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...TE.e,
          ...UU
        };
        const aU = {};
        for (const sU in pU) {
          const UU = Number(sU);
          aU[UU] = {
            ...this.baseSettings,
            ...pU[UU]
          }
        }
        this.tierSettings = {
          ...aU
        };
        const EU = {},
          cU = {};
        for (const sU in this.baseSettings) {
          const UU = this.baseSettings[sU];
          if ("number" !== typeof UU) continue;
          let pU = UU,
            aU = UU;
          for (const EU in this.tierSettings) {
            const UU = this.tierSettings[EU][sU];
            "number" === typeof UU && (UU > aU && (aU = UU), UU < pU && (pU = UU))
          }
          EU[sU] = pU, cU[sU] = aU
        }
        this.minSettings = {
          ...EU
        }, this.maxSettings = {
          ...cU
        };
        const XU = this.buildTierLookups((UU => UU.speedMultiplierByBlock), iE),
          dU = this.buildTierLookups((UU => UU.canAutoStepByBlock), jE);
        this.baseBlockLookups = {
          speedMultiplier: XU.base,
          canAutoStep: dU.base
        };
        const HU = {};
        for (const sU in this.tierSettings) {
          const UU = Number(sU);
          HU[UU] = {
            speedMultiplier: XU.tiers[UU],
            canAutoStep: dU.tiers[UU]
          }
        }
        this.tierBlockLookups = HU
      }
      getAllSettingsForTier(UU) {
        return null === UU ? this.baseSettings : this.tierSettings[UU]
      }
      getBlockLookupsForTier(UU) {
        return null === UU ? this.baseBlockLookups : this.tierBlockLookups[UU]
      }
      getMinSetting(UU) {
        return this.minSettings[UU]
      }
      getMaxSetting(UU) {
        return this.maxSettings[UU]
      }
      buildTierLookups(UU, pU) {
        const aU = UU(this.baseSettings),
          EU = pU(aU),
          cU = {};
        for (const XU in this.tierSettings) {
          const dU = Number(XU),
            HU = UU(this.tierSettings[dU]);
          cU[dU] = HU === aU ? EU : pU(HU)
        }
        return {
          base: EU,
          tiers: cU
        }
      }
    }

    function iE(UU) {
      return (0, dU.xc)(UU) ? null : (0, dU.P)(VE.p, (pU => {
        var aU;
        return null !== (aU = LE(UU, (0, VE.i)(pU))) && void 0 !== aU ? aU : 1
      }), Float64Array)
    }

    function jE(UU) {
      return (0, dU.xc)(UU) ? null : (0, dU.P)(VE.p, (pU => {
        const aU = LE(UU, (0, VE.i)(pU));
        return void 0 === aU ? GE.Unset : aU ? GE.On : GE.Off
      }), Uint8Array)
    }
    const eE = {
      [xU.r.DEFAULT]: new SE(TE.e, {}),
      [xU.r.BOAT]: new SE(fE, WE),
      [xU.r.GLIDER]: new SE(xE, zE),
      [xU.r.BALLOON]: new SE(BE, uE),
      [xU.r.SLEEPING]: new SE({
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
      }, NE),
      [xU.r.RIDING_MOB]: new SE({
        Fh: 1,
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
      [xU.r.CAR]: new SE(lE, IE),
      [xU.r.HOVERCRAFT]: new SE({
        Fh: .5,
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
    const QE = (0, VE.n)("Water"),
      tE = (0, VE.n)("Lava"),
      JE = ((0, VE.n)("Air"), (0, VE.n)("River Water"), (0, VE.n)(CE), {
        physicsState: {
          type: xU.r.CAR,
          tier: xU.k.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      yE = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function kE(UU, pU, aU) {
      return {
        meshItemName: `INTERNAL_MESH_${UU}`,
        physicsState: {
          type: xU.r.CAR,
          tier: pU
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
            icon: UU
          },
          ...aU
        }
      }
    }
    const oE = (gE = xU.r.CAR, mE = xU.k.OFF_ROADER, eE[gE].getAllSettingsForTier(mE));
    var gE, mE;
    const wE = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: xU.r.BOAT,
          tier: xU.h.WOOD
        },
        validBlockIds: [QE, tE],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: xU.r.BOAT,
          tier: xU.h.OBSIDIAN
        },
        validBlockIds: [QE, tE],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: xU.r.BOAT,
          tier: xU.h.SPEED
        },
        validBlockIds: [QE],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: xU.r.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...JE,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: xU.r.CAR,
          tier: xU.k.OFF_ROADER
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
        ...yE,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: xU.r.CAR,
          tier: xU.k.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...yE,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: xU.r.CAR,
          tier: xU.k.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...yE,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: xU.r.CAR,
          tier: xU.k.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...yE,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: xU.r.CAR,
          tier: xU.k.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: xU.r.CAR,
          tier: xU.k.ARMORED_CAR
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
          type: xU.r.CAR,
          tier: xU.k.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": kE("City Mini", xU.k.CAR),
      "Muscle Car": kE("Muscle Car", xU.k.CAR),
      "Police Car": kE("Police Car", xU.k.CAR),
      "F1 Racer": kE("F1 Racer", xU.k.KART),
      Truck: kE("Truck", xU.k.ARMORED_CAR),
      "Monster Truck": kE("Monster Truck", xU.k.OFF_ROADER),
      "Amphibious Buggy": {
        ...kE("Amphibious Buggy", xU.k.OFF_ROADER, {
          Fh: .5,
          jumpMultiplier: .5 * oE.jumpMultiplier / oE.Fh,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...oE.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: kE("Motorcycle", xU.k.KART)
    };
    Object.values(wE).map((UU => UU.meshItemName));
    const OE = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      Uc = {
        "Yellow Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.YELLOW
          }
        },
        "White Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.WHITE
          }
        },
        "Red Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.RED
          }
        },
        "Purple Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.PINK
          }
        },
        "Orange Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.GREEN
          }
        },
        "Gray Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.CYAN
          }
        },
        "Brown Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.BROWN
          }
        },
        "Blue Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.BLUE
          }
        },
        "Black Balloon": {
          ...OE,
          physicsState: {
            type: xU.r.BALLOON,
            tier: xU.d.BLACK
          }
        }
      };
    const pc = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      ac = {
        "Wood Hang Glider": {
          ...pc,
          physicsState: {
            type: xU.r.GLIDER,
            tier: xU.m.WOOD
          }
        },
        "Iron Hang Glider": {
          ...pc,
          physicsState: {
            type: xU.r.GLIDER,
            tier: xU.m.IRON
          }
        },
        "Gold Hang Glider": {
          ...pc,
          physicsState: {
            type: xU.r.GLIDER,
            tier: xU.m.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...pc,
          physicsState: {
            type: xU.r.GLIDER,
            tier: xU.m.DIAMOND
          }
        }
      };
    const Ec = new Set(Object.values(Uc).map((UU => UU.physicsState.type))),
      cc = new Set(Object.values(ac).map((UU => UU.physicsState.type)));

    function Xc(UU) {
      return Ec.has(UU) || cc.has(UU)
    }

    function dc(UU) {
      return UU === xU.r.DEFAULT || Xc(UU)
    }
    var Hc = aU(28),
      sc = aU(46355),
      hc = aU(43394),
      Dc = aU(40258),
      vc = aU(46357);
    const Ac = {
        now: () => performance.now(),
        after: (UU, pU) => {
          const aU = setTimeout(pU, UU);
          return () => {
            clearTimeout(aU)
          }
        }
      },
      nc = vc.g / vc.i * 1e3 + 200;
    class Mc {
      constructor(UU, pU, aU) {
        this.send = UU, this.isSuspended = pU, this.clock = aU, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(UU, pU) {
        const aU = (0, vc.m)(UU, pU);
        null !== aU && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(UU)}: 100 are already waiting to be sent`) : (this.held.push({
          message: aU,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(aU))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < vc.g || this.clock.now() - this.sentAt[0] >= nc
      }
      sendNow(UU) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > vc.g && this.sentAt.shift(), this.send(UU)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= vc.h) return;
        const UU = this.held.map((UU => {
          let {
            message: pU
          } = UU;
          return pU.ZH
        }));
        this.held.length = 0, console.warn(`Dropping ${UU.length} game messages, the oldest held over ${vc.h} ms: ${JSON.stringify(UU)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const UU = this.isSuspended() ? 250 : this.sentAt[0] + nc - this.clock.now();
        this.cancelFlush = this.clock.after(UU, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const UU = this.held[0];
            this.held.shift(), this.sendNow(UU.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var Kc = aU(5197),
      Vc = aU.n(Kc);
    const bc = [1, 1, 1];

    function Cc(UU) {
      if (!UU) return [...bc];
      try {
        const [pU, aU, EU] = Vc()(UU).rgb().array();
        return [pU / 255, aU / 255, EU / 255]
      } catch (pU) {
        return console.warn(`Invalid groundArrowPath colour "${UU}":`, pU), [...bc]
      }
    }
    var rc = aU(8734),
      Tc = aU(979);
    const fc = {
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
      Wc = new Map,
      qc = new WeakMap;

    function lc(UU, pU, aU) {
      var EU;
      const cU = UU,
        XU = cU._webAudio ? null === (EU = cU._soundById(pU)) || void 0 === EU ? void 0 : EU._node : void 0,
        {
          ctx: dU,
          masterGain: HU
        } = rc.howlerOutput;
      if (!XU || !dU || !HU) return;
      const sU = qc.get(XU);
      if ((null === sU || void 0 === sU ? void 0 : sU.id) === pU && sU.muffle === aU) return;
      if (sU && Fc(XU, sU), null === aU) return;
      const hU = Pc(dU, HU, aU);
      XU.disconnect(HU), XU.connect(hU);
      const DU = () => {
        const UU = qc.get(XU);
        (null === UU || void 0 === UU ? void 0 : UU.id) === pU && Fc(XU, UU)
      };
      qc.set(XU, {
        howl: cU,
        id: pU,
        muffle: aU,
        restore: DU,
        input: hU,
        masterGain: HU
      }), cU.once("stop", DU, pU), cU.loop(pU) || cU.once("end", DU, pU)
    }

    function Rc(UU) {
      (0, rc.whenAudioOutput)((() => {
        (0, Tc.i)((() => {
          const {
            ctx: pU,
            masterGain: aU
          } = rc.howlerOutput;
          pU && aU && Pc(pU, aU, UU)
        }))
      }))
    }

    function Fc(UU, pU) {
      let {
        howl: aU,
        id: EU,
        restore: cU,
        input: XU,
        masterGain: dU
      } = pU;
      aU.off("stop", cU, EU), aU.off("end", cU, EU), qc.delete(UU), UU.disconnect(XU), UU.connect(dU)
    }

    function Pc(UU, pU, aU) {
      const EU = Wc.get(aU);
      if ((null === EU || void 0 === EU ? void 0 : EU.context) === UU) return EU;
      const {
        hz: cU,
        dry: XU,
        wet: dU
      } = fc[aU], HU = UU.createBiquadFilter();
      HU.type = "lowpass", HU.frequency.value = cU;
      const sU = UU.createGain();
      if (sU.gain.value = XU, HU.connect(sU).connect(pU), dU > 0) {
        const aU = UU.createConvolver();
        aU.buffer = Ic(UU);
        const EU = UU.createGain();
        EU.gain.value = dU, HU.connect(aU).connect(EU).connect(pU)
      }
      return Wc.set(aU, HU), HU
    }

    function Ic(UU) {
      const pU = Math.round(2.2 * UU.sampleRate),
        aU = UU.createBuffer(2, pU, UU.sampleRate);
      for (let EU = 0; EU < 2; EU++) {
        const UU = aU.getChannelData(EU);
        for (let aU = 0; aU < pU; aU++) UU[aU] = (2 * Math.random() - 1) * (1 - aU / pU) ** 3
      }
      return aU
    }
    var Zc = aU(40052);
    const xc = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      zc = [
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
      Bc = zc.map((UU => {
        let [pU] = UU;
        return pU
      })),
      uc = Uint8Array.from(zc, (UU => {
        let [, pU] = UU;
        return pU
      })),
      Yc = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Nc = 8,
      Lc = [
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
    var Gc = aU(14382),
      Sc = aU(40048),
      ic = aU(2387),
      jc = aU(43412);
    const ec = "waterEnter",
      Qc = "waterDive",
      tc = "waterSwim",
      Jc = "waterUnder",
      yc = "waterMove",
      kc = "waterBubble",
      oc = [Jc, yc],
      gc = [ec, Qc, tc, kc, ...oc];

    function mc(UU, pU, aU) {
      return aU <= 0 ? 0 : UU * aU / Math.max(pU, aU)
    }

    function wc(UU, pU) {
      const aU = UU.getDurationMs();
      return aU > 0 ? UU.loudness * Math.max(0, 1 - (pU - UU.startMs) / aU) : 0
    }
    class Oc {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = UU, this.maxPerGroup = pU, this.voices = []
      }
      admit(UU) {
        if (this.voices = this.voices.filter((UU => UU.isAlive())), null !== UU.group) {
          const pU = this.voices.filter((pU => pU.group === UU.group));
          if (pU.length >= this.maxPerGroup && !this.dropLeastWorth(pU, UU)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, UU)) && (this.voices.push(UU), !0)
      }
      dropLeastWorth(UU, pU) {
        let aU = null,
          EU = 1 / 0;
        for (const cU of UU) {
          if (!cU.canStop()) continue;
          const UU = wc(cU, pU.startMs);
          UU < EU && (aU = cU, EU = UU)
        }
        return !(!aU || pU.loudness < EU) && (this.voices.splice(this.voices.indexOf(aU), 1), aU.stop(), !0)
      }
    }
    class UX {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tc.i;
        this.sound = UU, this.onError = pU, this.idle = aU, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = UU => {
          this.cancelIdle = null;
          try {
            if (UU.timeRemaining() >= 1) {
              let UU = this.queue.shift();
              for (; void 0 !== UU && !this.load(UU);) UU = this.queue.shift()
            }
          } catch (pU) {
            this.onError(pU)
          } finally {
            this.schedule()
          }
        }
      }
      preload(UU) {
        const pU = [...UU].sort(((UU, pU) => UU - pU));
        for (const aU of pU) this.asked.has(aU) || (this.asked.add(aU), this.queue.push(aU));
        this.schedule()
      }
      cancel() {
        var UU;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(UU) {
        const pU = this.sound(UU, !1),
          aU = this.sound(UU, !0),
          [EU, cU] = "unloaded" === pU.state() && "unloaded" !== aU.state() ? [aU, pU] : [pU, aU],
          XU = this.gen,
          dU = () => {
            try {
              XU === this.gen && "unloaded" === cU.state() && cU.load()
            } catch (UU) {
              this.onError(UU)
            }
          },
          HU = EU.state();
        return "unloaded" === HU ? (EU.once("load", dU), EU.load(), !0) : "unloaded" === cU.state() && ("loading" === HU ? (EU.once("load", dU), !1) : (cU.load(), !0))
      }
    }
    var pX = aU(45136);

    function aX(UU) {
      let pU = 0,
        aU = Bc.length;
      for (; pU < aU;) {
        const EU = pU + aU >>> 1;
        Bc[EU] < UU ? pU = EU + 1 : aU = EU
      }
      return pU
    }

    function EX(UU) {
      var pU;
      const aU = aX(UU);
      if ("" === UU || null === (pU = Bc[aU]) || void 0 === pU || !pU.startsWith(UU)) return null;
      if (Bc[aU] === UU) return [aU, 1];
      let EU = aU + 1;
      for (; EU < Bc.length && Bc[EU].startsWith(UU);) EU++;
      return [aU, EU - aU]
    }

    function cX(UU) {
      let [pU, aU] = UU, EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === aU ? pU : pU + Math.floor(EU() * aU)
    }

    function XX(UU) {
      for (const pU of Lc)
        if (pU[0] <= UU && UU < pU[0] + pU[1]) return pU;
      return null
    }

    function dX(UU) {
      const pU = [];
      for (const aU of UU) {
        const UU = EX(aU);
        if (null !== UU)
          for (let aU = UU[0]; aU < UU[0] + UU[1]; aU++) pU.push(aU)
      }
      return pU
    }

    function HX(UU) {
      const pU = [];
      for (let aU = 0; aU < uc.length; aU++) uc[aU] === UU && pU.push(aU);
      return pU
    }
    const sX = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      hX = ma.f.QM * ma.f.playerEyeToHeightRatio,
      DX = [0, 0, -1, 0, 1, 0],
      vX = xc.indexOf("note");

    function AX(UU) {
      return UU > 0 && UU < 1 / 0 ? UU : 1
    }

    function nX(UU) {
      return UU >= 0 ? Math.min(1, UU) : 0
    }
    class MX {
      constructor(UU, pU, aU, EU, cU) {
        this.group = UU, this.loudness = pU, this.startMs = aU, this.howl = EU, this.host = cU, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const UU = this.host.alive(this.id);
        return UU ? 1e3 * this.howl.duration(this.id) / UU.rate : 0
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

    function KX(UU, pU, aU, EU, cU) {
      if (!("loaded" === UU.state() && 0 === UU._queue.length && Number.isFinite(pU + aU + EU))) return cU();
      UU._pos = [EU, aU, pU];
      try {
        return cU()
      } finally {
        UU._pos = null
      }
    }
    class VX {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          EU = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = UU, this.listener = pU, this.now = aU, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Oc, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: UU => this.aliveVoice(UU),
          started: UU => this.started.has(UU),
          drop: UU => {
            var pU;
            null === (pU = this.live.get(UU)) || void 0 === pU || pU.howl.stop(UU), this.forget(UU)
          }
        }, this.handlers = {
          playSound: (UU, pU, aU, EU, cU, XU, dU, HU, sU) => {
            if (EU >= Bc.length) return;
            const hU = 0 !== (cU & CU.ve.Loop);
            (0, ic.m)("audio") && Bc[EU].startsWith("water") && (0, ic.h)("audio", `water: play ${Bc[EU]} volume ${dU.toFixed(2)}${hU?" loop":""}${cU&CU.ve.TwoD?"":" spatial (not the local player's)"}`), cU & CU.ve.TwoD ? this.start(EU, !1, dU, XU, HU, hU, XX(EU)) : this.startSpatial(EU, dU, XU, HU, hU, UU, pU, aU, sU, this.earDistSq(UU, pU, aU), XX(EU))
          },
          soundPos: (UU, pU, aU, EU) => {
            const cU = this.core.get(EU);
            var XU;
            void 0 !== cU && (null === (XU = this.live.get(cU)) || void 0 === XU || XU.howl.pos(aU, pU, UU, cU))
          },
          soundSet: (UU, pU, aU, EU) => {
            const cU = this.core.get(UU),
              XU = void 0 === cU ? void 0 : this.live.get(cU);
            void 0 !== cU && XU && (this.setRel(cU, pU), XU.rate = aU, XU.howl.rate(aU, cU), XU.spatial && XU.howl.pannerAttr({
              refDistance: EU
            }, cU))
          },
          soundFade: (UU, pU, aU, EU) => {
            const cU = this.core.get(UU);
            void 0 !== cU && this.fade(cU, pU, aU, 0 !== (EU & CU.re.StopAfter))
          },
          soundStop: UU => {
            const pU = this.core.get(UU);
            void 0 !== pU && (this.stopSound(pU), this.forget(pU))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new UX(((UU, pU) => this.howl(UU, pU)), (UU => {
          this.errors++, console.error("Audio preload failed", UU)
        }), EU)
      }
      preload(UU) {
        this.loader.preload(UU)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let UU = 0; UU < Bc.length; UU++) {
          if (Sc.d.has(xc[uc[UU]])) continue;
          const pU = [];
          for (const aU of [!1, !0]) {
            const EU = bX(UU, aU),
              cU = this.howls.get(EU);
            void 0 !== cU && "loading" !== cU.state() && pU.push({
              key: EU,
              howl: cU
            })
          }
          if (pU.some((UU => {
              let {
                howl: pU
              } = UU;
              return "loaded" === pU.state()
            })))
            for (const {
                key: UU,
                howl: aU
              }
              of pU) this.howls.delete(UU), "loaded" === aU.state() ? (0, Gc.f)(aU) : aU.unload()
        }
      }
      onAudioEvent(UU, pU, aU, EU) {
        if (UU < CU.r.PlaySound || UU > CU.r.SoundReset) return !1;
        try {
          return (0, CU.Je)(UU, pU, aU, EU, this.handlers)
        } catch (cU) {
          return this.errors++, console.error("Audio event failed", cU), !0
        }
      }
      applyListener(UU) {
        const pU = 0 !== CU.B.underwater(UU, 0);
        pU !== this.underwater && (this.underwater = pU, this.listener.muffle(pU));
        const aU = 0 !== CU.B.waterNear(UU, 0);
        if (aU !== this.waterNear && (this.waterNear = aU, aU)) try {
          for (const UU of dX(oc)) {
            const pU = this.howl(UU, !1);
            "unloaded" === pU.state() && pU.load()
          }
        } catch (XU) {
          this.errors++, console.error("Audio preload failed", XU)
        }
        const EU = this.nextPose;
        for (let dU = 0; dU < 3; dU++) EU[2 - dU] = CU.B.listener(UU, 0, dU), EU[5 - dU] = CU.B.forward(UU, 0, dU), EU[8 - dU] = CU.B.up(UU, 0, dU);
        0 === EU[3] && 0 === EU[4] && 0 === EU[5] && EU.set(this.posed ? this.pose.subarray(3) : DX, 3);
        for (let dU = 0; dU < 9; dU++)
          if (!Number.isFinite(EU[dU])) return;
        const cU = this.pose;
        if (this.posed) {
          let UU = !0;
          for (let pU = 0; pU < 9 && UU; pU++) UU = EU[pU] === cU[pU];
          if (UU) return
        }
        this.listener.apply(EU) && (cU.set(EU), this.posed = !0)
      }
      playGame(UU, pU, aU, EU, cU, XU, dU) {
        const HU = EX(UU);
        if (null === HU) return pX.c;
        const sU = cX(HU),
          hU = HU[1] > 1 ? HU : null;
        if (!aU) {
          const {
            howl: UU,
            id: aU
          } = this.start(sU, !1, pU, 0, 1, dU, hU);
          return this.gameSound(UU, aU, !1)
        }
        const DU = aU[0],
          vU = aU[1] + hX,
          AU = aU[2];
        if (!Number.isFinite(DU) || !Number.isFinite(vU) || !Number.isFinite(AU)) return pX.c;
        let nU;
        if (EU) {
          const UU = DU - EU[0],
            pU = vU - EU[1],
            aU = AU - EU[2];
          if (nU = UU * UU + pU * pU + aU * aU, nU > cU * cU) return pX.c
        } else nU = this.earDistSq(DU, vU, AU);
        const MU = this.startSpatial(sU, pU, 0, 1, dU, DU, vU, AU, XU, nU, hU);
        return MU ? this.gameSound(MU.howl, MU.id, !0) : pX.c
      }
      setMaster(UU, pU) {
        this.level = nX(UU);
        const aU = pU ? this.level : 0;
        if (aU !== this.master) {
          this.master = aU;
          for (const [UU, pU] of this.live) CX(pU), pU.gain = pU.rel * this.master, (0, Gc.c)(pU.howl, pU.gain, UU)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const UU of [...this.core.values()]) this.stopSound(UU);
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const UU of [...this.live.keys()]) this.stopSound(UU), this.forget(UU);
        this.core.clear()
      }
      gameSound(UU, pU, aU) {
        const EU = {
          stop: () => (this.stopSound(pU), EU),
          fade: (UU, aU, cU) => {
            var XU, dU;
            const HU = this.level > 0 ? aU / this.level : aU > 0 && null !== (XU = null === (dU = this.live.get(pU)) || void 0 === dU ? void 0 : dU.rel) && void 0 !== XU ? XU : 0;
            return this.fade(pU, HU, cU, !1), EU
          },
          rate: aU => {
            const cU = this.live.get(pU);
            return cU && (cU.rate = AX(aU), UU.rate(cU.rate, pU)), EU
          },
          getVolume: () => {
            var UU, aU;
            return (null !== (UU = null === (aU = this.live.get(pU)) || void 0 === aU ? void 0 : aU.rel) && void 0 !== UU ? UU : 0) * this.level
          },
          getRelativeVolume: () => {
            var UU, aU;
            return null !== (UU = null === (aU = this.live.get(pU)) || void 0 === aU ? void 0 : aU.rel) && void 0 !== UU ? UU : 0
          },
          setRelativeVolume: UU => (this.setRel(pU, UU), EU),
          fadeRelativeVolume: (UU, aU) => (this.fade(pU, UU, aU, !1), EU),
          setPannerAttr: cU => {
            if (aU && this.live.has(pU)) {
              const aU = {
                ...sX,
                refDistance: 3
              };
              for (const [UU, pU] of Object.entries(cU)) "number" !== typeof pU && "string" !== typeof pU || (aU[UU] = pU);
              UU.pannerAttr({
                coneOuterAngle: aU.coneOuterAngle
              }, pU), UU.pannerAttr(aU, pU)
            }
            return EU
          },
          setPosition: cU => (aU && this.live.has(pU) && Number.isFinite(cU[0] + cU[1] + cU[2]) && UU.pos(cU[2], cU[1], cU[0], pU), EU),
          setMuffle: aU => (this.live.has(pU) && this.listener.muffleSound(UU, pU, aU), EU)
        };
        return EU
      }
      startSpatial(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU) {
        const vU = this.howl(UU, !0);
        let AU = null;
        if (!cU) {
          if (this.failed.has(vU)) return null;
          const aU = uc[UU] === vX ? null : (nU = Bc[UU]).replace(/[_\-\s]*\d+$/, "") || nU,
            EU = mc(nX(pU), Math.sqrt(hU), sU);
          if (AU = new MX(aU, EU, this.now(), vU, this.voiceHost), !this.voices.admit(AU)) return null
        }
        var nU;
        this.loadOnFirstPlay(vU, DU, !0);
        const MU = KX(vU, XU, dU, HU, (() => this.start(UU, !0, pU, aU, EU, cU, DU)));
        return AU && (AU.id = MU.id, AU.direct = "loaded" === vU.state() && !vU._playLock), vU.pannerAttr({
          coneOuterAngle: 360
        }, MU.id), vU.pannerAttr({
          ...sX,
          refDistance: sU
        }, MU.id), vU.pos(HU, dU, XU, MU.id), !cU && this.posed && (0, jc.g)() && (0, jc.e)(xc[uc[UU]], Bc[UU], XU - this.pose[2], HU - this.pose[0]), MU
      }
      aliveVoice(UU) {
        const pU = this.live.get(UU);
        if (!pU) return;
        const aU = pU.howl._soundById(UU);
        if (aU && !aU._ended) return pU;
        this.forget(UU)
      }
      earDistSq(UU, pU, aU) {
        if (!this.posed) return 0;
        const EU = UU - this.pose[2],
          cU = pU - this.pose[1],
          XU = aU - this.pose[0];
        return EU * EU + cU * cU + XU * XU
      }
      start(UU, pU, aU, EU, cU, XU, dU) {
        const HU = nX(aU),
          sU = this.howl(UU, pU);
        this.loadOnFirstPlay(sU, dU, pU);
        const hU = HU * this.master,
          DU = (0, Gc.b)(sU, hU);
        return this.live.set(DU, {
          howl: sU,
          rel: HU,
          gain: hU,
          fadeFrom: hU,
          fadeAt: 0,
          fadeMs: 0,
          waitingFadeMs: 0,
          rate: cU,
          handle: EU,
          spatial: pU,
          stopTimer: void 0
        }), 0 !== EU && this.core.set(EU, DU), 1 !== cU && sU.rate(cU, DU), XU && sU.loop(!0, DU), {
          howl: sU,
          id: DU
        }
      }
      loadOnFirstPlay(UU, pU, aU) {
        "unloaded" === UU.state() && (UU.load(), null !== pU && this.loadPick(pU, aU))
      }
      loadPick(UU, pU) {
        let [aU, EU] = UU;
        for (let XU = aU; XU < aU + EU; XU++) {
          var cU;
          const UU = this.howl(XU, pU);
          "unloaded" === UU.state() && "loading" !== (null === (cU = this.howls.get(bX(XU, !pU))) || void 0 === cU ? void 0 : cU.state()) && UU.load()
        }
      }
      howl(UU, pU) {
        const aU = bX(UU, pU);
        let EU = this.howls.get(aU);
        if (!EU) {
          const cU = this.createHowl(Bc[UU], pU);
          cU.on("end", (UU => {
            cU.loop(UU) || this.forget(UU)
          })), cU.on("stop", (UU => {
            this.forget(UU)
          })), cU.on("play", (UU => {
            const pU = this.live.get(UU);
            pU && (this.started.add(UU), pU.waitingFadeMs > 0 && this.runFade(pU, UU, pU.fadeFrom, pU.waitingFadeMs))
          })), cU.on("loaderror", (UU => {
            if ("loaded" !== cU.state()) {
              this.failed.add(cU);
              for (const [UU, pU] of this.live) pU.howl === cU && this.forget(UU)
            } else "number" === typeof UU && this.forget(UU)
          })), this.howls.set(aU, cU), EU = cU
        }
        return EU
      }
      setRel(UU, pU) {
        const aU = this.live.get(UU);
        aU && (rX(aU), CX(aU), aU.rel = nX(pU), aU.gain = aU.rel * this.master, (0, Gc.c)(aU.howl, aU.gain, UU))
      }
      fade(UU, pU, aU, EU) {
        const cU = this.live.get(UU);
        if (!cU) return;
        rX(cU);
        const {
          howl: XU
        } = cU, dU = cU.waitingFadeMs > 0 ? cU.fadeFrom : this.gainNow(cU);
        cU.rel = nX(pU), cU.gain = cU.rel * this.master;
        const HU = aU > 0 ? Math.min(aU, 65535) : 0,
          sU = "loaded" !== XU.state() || XU._playLock,
          hU = !this.started.has(UU) && (sU || XU._queue.length > 0),
          DU = 0 === HU || dU === cU.gain || sU && !hU && XU._queue.some((UU => "fade" === UU.event));
        CX(cU), DU ? (0, Gc.c)(XU, cU.gain, UU) : hU ? (cU.fadeFrom = dU, cU.waitingFadeMs = HU) : this.runFade(cU, UU, dU, HU), EU && (DU ? this.stopSound(UU) : cU.stopTimer = setTimeout((() => {
          cU.stopTimer = void 0, this.stopSound(UU)
        }), HU))
      }
      stopSound(UU) {
        const pU = this.live.get(UU);
        pU && (pU.waitingFadeMs > 0 && (pU.waitingFadeMs = 0, (0, Gc.c)(pU.howl, 0, UU)), pU.howl.stop(UU))
      }
      runFade(UU, pU, aU, EU) {
        UU.waitingFadeMs = 0, UU.fadeFrom = aU, UU.fadeAt = this.now(), UU.fadeMs = EU, UU.howl.fade(aU, UU.gain, EU, pU)
      }
      gainNow(UU) {
        if (UU.fadeMs > 0) {
          const pU = (this.now() - UU.fadeAt) / UU.fadeMs;
          if (pU < 1) return UU.fadeFrom + (UU.gain - UU.fadeFrom) * Math.max(0, pU);
          UU.fadeMs = 0
        }
        return UU.gain
      }
      forget(UU) {
        this.started.delete(UU);
        const pU = this.live.get(UU);
        pU && (rX(pU), this.live.delete(UU), 0 !== pU.handle && this.core.get(pU.handle) === UU && this.core.delete(pU.handle))
      }
    }

    function bX(UU, pU) {
      return 2 * UU + (pU ? 1 : 0)
    }

    function CX(UU) {
      UU.fadeMs = 0, UU.waitingFadeMs = 0
    }

    function rX(UU) {
      void 0 !== UU.stopTimer && (clearTimeout(UU.stopTimer), UU.stopTimer = void 0)
    }
    var TX = aU(44936);

    function fX(UU, pU) {
      return pU.set(UU), pU
    }
    class WX {
      constructor(UU, pU, aU, EU) {
        this.key = UU, this.model = pU, this.host = EU, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Kx = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.gM = !1, this.capacity = Math.max(1, Math.ceil(aU)), this.records = new Float32Array(this.capacity * ME.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * CU.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(EU.cmd())
      }
      setOrigin(UU, pU, aU) {
        this.origin[0] = UU, this.origin[1] = pU, this.origin[2] = aU
      }
      markDirty(UU) {
        !this.gM && UU >= 0 && UU < this.capacity && UU < CU.wc.Max && this.kF(UU, UU + 1)
      }
      commit(UU) {
        if (this.gM) return;
        (UU = Math.min(Math.max(Math.floor(UU), 0), this.capacity, CU.wc.Max)) > this.count && this.kF(this.count, UU), this.count = UU;
        const {
          origin: pU,
          sentOrigin: aU,
          dirtyList: EU
        } = this, cU = this.Kx !== UU, XU = aU[0] !== pU[0] || aU[1] !== pU[1] || aU[2] !== pU[2];
        if (0 === EU.length && !cU && !XU) return;
        const dU = this.host.cmd();
        if (!dU || !this.make(dU)) return;
        const HU = EU.length,
          {
            records: sU,
            tailView: hU
          } = this;
        for (let DU = 0; DU < HU; DU++) {
          const UU = EU[DU],
            pU = UU * ME.b,
            aU = DU * CU.wc.Bytes,
            cU = 0 !== sU[pU + ME.c] ? CU.wc.Hidden : 0;
          hU.setUint32(aU, (UU | cU) >>> 0, !0), hU.setFloat32(aU + 4, sU[pU], !0), hU.setFloat32(aU + 8, sU[pU + 1], !0), hU.setFloat32(aU + 12, sU[pU + 2], !0)
        }
        if ((0, CU.lf)(dU, 0, this.key, UU, pU, HU, this.tailOf(HU))) {
          for (let UU = 0; UU < HU; UU++) this.isDirty[EU[UU]] = 0;
          EU.length = 0, this.Kx = UU, aU[0] = pU[0], aU[1] = pU[1], aU[2] = pU[2]
        }
      }
      grow(UU) {
        (UU = Math.ceil(UU)) <= this.capacity || this.gM || (this.records = fX(this.records, new Float32Array(UU * ME.b)), this.isDirty = fX(this.isDirty, new Uint8Array(UU)), this.tail = new Uint8Array(UU * CU.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = UU)
      }
      dispose() {
        this.gM || (this.gM = !0, this.host.gM(this, this.made ? this.key : null))
      }
      make(UU) {
        if (!this.made && UU) {
          const {
            item: pU,
            scale: aU,
            yaw: EU
          } = this.model;
          this.made = (0, CU.pf)(UU, 0, this.key, pU, aU, EU)
        }
        return this.made
      }
      tailOf(UU) {
        const pU = UU * CU.wc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === pU || (this.tailCut = this.tail.subarray(0, pU)), this.tailCut
      }
      kF(UU, pU) {
        const {
          dirtyList: aU,
          isDirty: EU
        } = this;
        for (let cU = UU; cU < pU; cU++) 0 === EU[cU] && (EU[cU] = 1, aU.push(cU))
      }
    }
    var qX = aU(46359);
    const lX = new TextEncoder,
      RX = new Uint8Array(0),
      FX = [0, 0, 0];

    function PX(UU) {
      return MU.n.includes(UU)
    }
    class IX {
      constructor(UU, pU) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: UU,
          serverId: pU,
          owes: UU => {
            this.owing.add(UU)
          },
          settled: (UU, pU) => {
            this.owing.delete(UU), pU && this.live.delete(UU)
          }
        }
      }
      create(UU, pU) {
        return PX(UU) ? this.add({
          lifeform: AU.d.indexOf(UU)
        }, pU) : null
      }
      createCosmetic(UU, pU) {
        const aU = qX.COSMETIC_MODEL_KEYS.get(UU);
        return void 0 === aU ? null : this.add({
          attachment: aU
        }, pU)
      }
      add(UU, pU) {
        const aU = new ZX(++this.keys, UU, pU, this.host);
        return this.live.add(aU), aU
      }
      disposeAll() {
        for (const UU of [...this.live]) UU.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const UU = this.host.cmd();
        for (const pU of this.owing)
          if (!pU.sync(UU)) return
      }
    }
    class ZX {
      constructor(UU, pU, aU, EU) {
        this.key = UU, this.source = pU, this.scale = aU, this.host = EU, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = RX, this.perch = null, this.opacity = 1, this.owed = 1, this.gM = !1, this.sync()
      }
      setPose(UU, pU) {
        this.gM || (this.feet[0] = UU[0], this.feet[1] = UU[1], this.feet[2] = UU[2], this.yaw = pU, this.owed |= 2, this.sync())
      }
      setVisible(UU) {
        this.gM || UU === this.visible || (this.visible = UU, this.owed |= 4, this.sync())
      }
      setClip(UU) {
        this.gM || UU === this.clip || (this.clip = UU, this.clipBytes = null === UU ? RX : lX.encode(UU), this.owed |= 16, this.sync())
      }
      setPerch(UU) {
        this.gM || (this.perch = UU, this.owed |= 32, this.sync())
      }
      setOpacity(UU) {
        !this.gM && UU !== this.opacity && Number.isFinite(UU) && (this.opacity = UU, this.owed |= 64, this.sync())
      }
      dispose() {
        this.gM || (this.gM = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(UU) ? (this.host.settled(this, this.gM), !0) : (this.host.owes(this), !1)
      }
      write(UU) {
        if (!UU) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, CU.xf)(UU, 0, this.key, this.source.lifeform, this.scale) : (0, CU.Ve)(UU, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: pU,
          perch: aU
        } = this, EU = (2 & pU ? CU.bd.Pose : 0) | (4 & pU ? CU.bd.Visible : 0) | (16 & pU ? CU.bd.Clip : 0) | (32 & pU ? CU.bd.Perch : 0) | (64 & pU ? CU.bd.Opacity : 0);
        if (0 !== EU) {
          var cU, XU;
          if (!(0, CU.tf)(UU, 0, this.key, EU, this.visible ? 1 : 0, aU ? 1 : 0, this.feet, this.yaw, aU ? this.host.serverId(aU.Uc) : 0, null !== (cU = null === aU || void 0 === aU ? void 0 : aU.offset) && void 0 !== cU ? cU : FX, null !== (XU = null === aU || void 0 === aU ? void 0 : aU.yaw) && void 0 !== XU ? XU : 0, this.opacity, 16 & pU ? this.clipBytes : RX)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, CU.sf)(UU, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }

    function xX(UU, pU) {
      const aU = Math.floor(UU.positions.length / 3),
        EU = UU.indices.length,
        cU = aU * (pU ? 5 : 3),
        XU = new Uint8Array(4 * (cU + EU)),
        dU = new DataView(XU.buffer);
      for (let hU = 0; hU < 3 * aU; hU++) dU.setFloat32(4 * hU, UU.positions[hU], !0);
      if (pU) {
        var HU;
        const pU = null !== (HU = UU.uvs) && void 0 !== HU ? HU : [];
        for (let UU = 0; UU < 2 * aU; UU++) {
          var sU;
          dU.setFloat32(4 * (3 * aU + UU), null !== (sU = pU[UU]) && void 0 !== sU ? sU : 0, !0)
        }
      }
      for (let hU = 0; hU < EU; hU++) dU.setUint32(4 * (cU + hU), UU.indices[hU], !0);
      return XU
    }
    var zX = aU(45313);

    function BX(UU, pU, aU, EU) {
      return (0, zX.b)(), (0, CU.ng)(UU, pU, aU, EU)
    }

    function uX(UU, pU, aU) {
      return (0, zX.b)(), UU(CU.n.Send, pU, aU)
    }

    function YX(UU, pU, aU, EU) {
      return (0, zX.b)(), (0, CU.Uf)(UU, pU, aU, EU)
    }

    function NX(UU, pU, aU) {
      return (0, zX.b)(), (0, CU.Tg)(UU, pU, aU)
    }
    var LX = aU(44930),
      GX = aU(45322);
    const SX = [0, 0, 0],
      iX = [0, 0, 0],
      jX = [0, 0, 0],
      eX = [0, 0, 0],
      QX = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      tX = [0, 0, 0],
      JX = [0, 0],
      yX = [1, 1, 1],
      kX = 1 / 3;

    function oX(UU) {
      const [pU, aU, EU] = UU[0].pos, cU = [], XU = [], dU = [];
      return UU.forEach(((UU, HU) => {
        let {
          pos: sU,
          way: [hU, DU]
        } = UU;
        const vU = sU[0] - pU + .5,
          AU = sU[1] - aU + .04,
          nU = sU[2] - EU + .5,
          [MU, KU] = [.35 * -DU, .35 * hU],
          [VU, bU] = [HU * kX, (HU + 1) * kX],
          CU = cU.length / 3;
        cU.push(vU - .5 * hU + MU, AU, nU - .5 * DU + KU), cU.push(vU - .5 * hU - MU, AU, nU - .5 * DU - KU), cU.push(vU + .5 * hU + MU, AU, nU + .5 * DU + KU), cU.push(vU + .5 * hU - MU, AU, nU + .5 * DU - KU), XU.push(0, VU, 1, VU, 0, bU, 1, bU), dU.push(CU, CU + 1, CU + 2, CU + 1, CU + 3, CU + 2)
      })), {
        positions: cU,
        uvs: XU,
        indices: dU
      }
    }
    const gX = KE.e;

    function mX(UU) {
      const pU = KE.d[UU],
        aU = pU && KE.e[pU.mainMultiblock];
      return aU && {
        main: aU,
        x: pU.compX,
        y: pU.compY,
        z: pU.compZ
      }
    }

    function wX(UU) {
      switch (UU.kind) {
        case void 0:
        case "flatEmissive":
          return UU.onTop ? {
            look: CU.ec.FlatOnTop,
            colour: [...UU.rgb, UU.alpha]
          } : UU.opaque ? {
            look: CU.ec.FlatOpaque,
            colour: [...UU.rgb, 1]
          } : {
            look: CU.ec.Flat,
            colour: [...UU.rgb, UU.alpha]
          };
        case "chevronPath":
          return {
            look: CU.ec.Chevrons, colour: [...Cc(UU.colour), UU.alpha]
          };
        case "furnaceFire":
          return {
            look: CU.ec.FurnaceFire, colour: [1, 1, 1, 1]
          }
      }
    }

    function OX(UU) {
      if (null === UU || void 0 === UU) return CU.id;
      const pU = +UU;
      return Number.isInteger(pU) && pU >= -2147483648 && pU <= 2147483647 && String(pU) === String(UU) ? pU : CU.id
    }

    function Ud(UU, pU, aU) {
      return (0, CU.xg)(UU, 0, pU, null !== aU && void 0 !== aU ? aU : Number.NaN)
    }
    class pd {
      constructor(UU) {
        this.deps = UU, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new IX((() => this.deps.cmd()), OX), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * ME.e), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Mc((UU => {
          const pU = this.deps.sendCmd();
          null !== pU && BX(pU, 0, LX.c.GameCodeMessage, (0, Ga.g)((0, LX.B)(UU)))
        }), (() => this.deps.connectionSuspended()), Ac), this.poolHost = {
          cmd: () => this.deps.cmd(),
          gM: (UU, pU) => {
            this.livePools.delete(UU), null !== pU && (this.owedFrees.push(pU), this.flushOwed())
          }
        }, this.api = UU.api, this.live = UU.live, this.chunks = UU.chunks, this.items = UU.items, this.tables = UU.tables
      }
      isLocal(UU) {
        return null !== UU && void 0 !== UU && +UU === this.api.localId
      }
      assertLocal(UU, pU) {
        if (!this.isLocal(UU)) throw new Error(`Attempted to ${pU} for a player that is not the local player`)
      }
      uC(UU) {
        const pU = this.api.uC(UU);
        if (!pU) throw new Error(`Entity ${UU} has no replicated position`);
        return pU
      }
      checkValid(UU) {
        return !!this.deps.isSessionLive() && (null === UU || void 0 === UU || this.api.checkValid(UU))
      }
      isAlive(UU) {
        return !1 !== this.api.isAlive(UU)
      }
      getItemStat(UU, pU, aU) {
        return this.isLocal(UU) || null !== UU && "Player" === this.api.getEntityType(UU) ? this.tables.getItemStat(pU, aU) : this.tables.getDefaultItemStat(pU, aU)
      }
      getClientOption(UU, pU) {
        return this.assertLocal(UU, "get a client option"), this.tables.getClientOption(pU)
      }
      openShop(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aU = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(UU, "open shop"), sU.n.Ov("showShopFromServer", {
          toggle: pU,
          Kp: aU
        }, !0)
      }
      sendMessage(UU, pU, aU) {
        this.assertLocal(UU, "send a message");
        const EU = "string" === typeof pU ? [{
          str: pU,
          style: aU
        }] : pU;
        sU.n.Ov("chat", {
          content: EU
        }, !0)
      }
      getEntityType(UU) {
        return this.api.getEntityType(UU)
      }
      getEntityName(UU) {
        const pU = OX(UU);
        return pU === CU.id ? void 0 : (0, TX.i)(this.api, pU)
      }
      hasEffect(UU, pU) {
        const aU = OX(UU);
        return aU !== CU.id && (0, TX.e)(this.api, aU, pU)
      }
      getMetaInfo(UU) {
        return this.tables.getMetaInfo(UU)
      }
      getPlayerDbId(UU) {
        return this.assertLocal(UU, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(UU, pU, aU) {
        if (!this.chunks.dataCleared(UU, pU, aU)) return (0, TX.c)(this.api, UU, pU, aU)
      }
      jA(UU, pU, aU, EU) {
        this.setBlockId(UU, pU, aU, this.tables.getItemId(EU))
      }
      setOtherEntitySetting(UU, pU, aU, EU) {
        if (!this.isLocal(UU)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(CU.yd, aU)) throw new Error(`Unknown other-entity setting ${aU}`);
        const cU = CU.yd[aU],
          XU = OX(pU);
        if (XU === CU.id || !this.deps.beforeWrite()) return;
        const dU = (0, Ga.g)(EU);
        if (dU.length > 16384) throw new Error(`The other-entity setting ${aU}'s value is over 16384 bytes`);
        const HU = this.api.memoryView(Uint8Array, this.api.scratch(), dU.length, "set_other_entity_setting's value");
        HU && (HU.set(dU), this.api.queries.setOtherEntitySetting(XU, cU, dU.length))
      }
      getPositionView(UU) {
        return this.live.position(+UU)
      }
      readDrawnPosition(UU, pU) {
        return this.api.readDrawnPosition(OX(UU), pU)
      }
      getDrawnHeading(UU) {
        const pU = this.drawnEntity(UU);
        if (!pU) return null;
        if (1 === CU.sb.headingIsDrawn(pU, 0)) return CU.sb.heading(pU, 0);
        const aU = this.api.apiView;
        return this.isLocal(UU) && 0 === (CU.x.playerFlags(aU, 0) & CU.Wd.FreeCam) ? CU.x.heading(aU, 0) : null
      }
      getDrawnEyeHeight(UU) {
        const pU = this.drawnEntity(UU),
          aU = pU ? CU.sb.eyeHeight(pU, 0) : 0;
        return aU > 0 ? aU : null
      }
      getServerOpacity(UU) {
        const pU = this.drawnEntity(UU);
        return pU ? CU.sb.opacity(pU, 0) : 1
      }
      isArmourPartWorn(UU, pU) {
        const aU = this.drawnEntity(UU);
        return null !== aU && 0 !== (CU.sb.armourWorn(aU, 0) & 1 << AU.b.indexOf(pU))
      }
      drawnEntity(UU) {
        const pU = OX(UU);
        return pU === CU.id || this.api.queries.directorEntity(pU) < CU.sb.BYTES ? null : this.api.scratchData(CU.sb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(UU) {
        const pU = OX(UU);
        return pU !== CU.id && 1 === this.api.queries.entityDrawn(pU)
      }
      getPlayerIds() {
        return GX.f.ids()
      }
      getPlayerCosmetics(UU) {
        var pU;
        return null !== (pU = (0, GX.j)(UU)) && void 0 !== pU ? pU : null
      }
      getLocalPlayerMovement() {
        const UU = CU.x.playerFlags(this.api.apiView, 0);
        return 0 === (UU & CU.Wd.Replay) && this.api.readDrawnPosition(this.api.localId, jX) ? {
          onGround: 0 !== (UU & CU.Wd.OnGround),
          jumpHeld: 0 !== (UU & CU.Wd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !dc(UU = this.deps.localPhysicsType()) && UU !== xU.r.SLEEPING;
        var UU
      }
      rY(UU) {
        return this.isLocal(UU) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var UU, pU;
        return "Gun" === (null === (UU = this.aliveHeld()) || void 0 === UU || null === (pU = UU.typeObj) || void 0 === pU ? void 0 : pU.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var UU, pU;
        const aU = (0, hc.b)(Hc.e.get("crosshairGameView"), Hc.e.get("crosshairShownOverride"));
        if (null !== aU) return aU;
        const EU = null === (UU = this.aliveHeld()) || void 0 === UU ? void 0 : UU.typeObj,
          cU = "Gun" === (null === EU || void 0 === EU ? void 0 : EU.type),
          XU = cU || !0 === (null === EU || void 0 === EU ? void 0 : EU.showsAimingUi),
          dU = 0 === (CU.x.playerFlags(this.api.apiView, 0) & CU.Wd.ZoomFirstPerson),
          HU = null !== (pU = this.tables.getClientOption("gunshotOrigin")) && void 0 !== pU ? pU : null;
        return (0, hc.e)({
          gun: cU,
          aimable: XU
        }, dU, (0, Dc.d)(), HU)
      }
      setCrosshairShown(UU) {
        Hc.e.set({
          crosshairShownOverride: UU
        })
      }
      getInventoryFreeSlotCount(UU) {
        return this.isLocal(UU) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(UU) {
        return this.isLocal(UU) ? this.items.selectedSlot : null
      }
      getItemSlot(UU, pU) {
        return this.isLocal(UU) ? this.items.slot(pU) : null
      }
      swapInventorySlots(UU, pU) {
        return this.items.swap(UU, pU)
      }
      isPlayerCrouching(UU) {
        if (this.isLocal(UU)) return 0 !== (CU.x.playerFlags(this.api.apiView, 0) & CU.Wd.Crouching);
        const pU = OX(UU);
        return pU !== CU.id && 1 === this.api.queries.entityCrouching(pU)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (CU.x.playerFlags(this.api.apiView, 0) & CU.Wd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.RY()
      }
      getActionRay() {
        const UU = this.api.apiView;
        for (let pU = 0; pU < 3; pU++) QX.origin[pU] = CU.x.PUU(UU, 0, pU), QX.direction[pU] = CU.x.actionDir(UU, 0, pU);
        return QX
      }
      canModifyBlockAt(UU, pU, aU) {
        return 1 === this.api.queries.canModify(UU, pU, aU)
      }
      isSolidToPlayerBlockId(UU) {
        return this.tables.isSolidBlockId(UU) && !this.chunks.isWalkThrough(UU)
      }
      blockNameToBlockId(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(UU, pU)
      }
      blockIdToBlockName(UU) {
        return this.tables.nameOfId(UU)
      }
      IUU(UU, pU, aU, EU, cU) {
        return 1 === this.api.queries.terrainBlocked(EU, UU, pU, aU, OX(null !== cU && void 0 !== cU ? cU : null))
      }
      getChunkVersion(UU, pU, aU) {
        return this.chunks.version(UU, pU, aU)
      }
      scanBlocks(UU, pU, aU, EU, cU, XU, dU, HU) {
        return this.chunks.scan(UU, pU, aU, EU, cU, XU, dU, HU)
      }
      readColumnTops(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        this.chunks.columnTops(UU, pU, aU, EU, cU, XU, dU, HU, sU)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(UU, pU, aU) {
        return this.chunks.isLoaded(UU, pU, aU)
      }
      getBlockId(UU, pU, aU) {
        return this.chunks.fH(UU, pU, aU)
      }
      playSound(UU, pU, aU, EU, cU) {
        let XU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(UU)) return null;
        const dU = this.playSoundFrom(pU, aU, cU, XU);
        return 1 === EU ? dU : dU.rate(EU)
      }
      preloadSounds(UU) {
        var pU, aU;
        null === (pU = (aU = this.deps).preloadSounds) || void 0 === pU || pU.call(aU, UU)
      }
      prepareSoundMuffle(UU) {
        Rc(UU)
      }
      setLavaMuffle(UU) {
        (0, Zc.g)(UU)
      }
      playSoundFrom(UU, pU, aU, EU) {
        var cU, XU;
        const dU = this.deps.playSound;
        if (!dU) return pX.c;
        const HU = null === aU || void 0 === aU ? void 0 : aU.vp,
          sU = null !== (cU = null === aU || void 0 === aU ? void 0 : aU.maxHearDist) && void 0 !== cU ? cU : 15,
          hU = null !== (XU = null === aU || void 0 === aU ? void 0 : aU.refDistance) && void 0 !== XU ? XU : 3;
        let DU = null;
        if (Array.isArray(HU)) SX[0] = HU[0], SX[1] = HU[1], SX[2] = HU[2], DU = SX;
        else if (void 0 !== HU && null !== HU) {
          const UU = OX(HU);
          if (!this.api.isLocal(UU)) {
            if (!this.api.readPosition(UU, SX)) return pX.c;
            DU = SX
          }
        }
        return dU(UU, pU, DU, DU && this.ear(), sU, hU, EU)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, iX)) iX[1] += hX;
        else {
          const UU = this.api.apiView;
          if (0 === CU.x.viewProj(UU, 0, 3) && 0 === CU.x.viewProj(UU, 0, 7) && 0 === CU.x.viewProj(UU, 0, 11)) return null;
          for (let pU = 0; pU < 3; pU++) iX[pU] = CU.x.eye(UU, 0, pU)
        }
        return Number.isFinite(iX[0] + iX[1] + iX[2]) ? iX : null
      }
      setBlockId(UU, pU, aU, EU) {
        if (!Number.isInteger(EU) || EU < 0 || EU > 65535) throw new Error(`Invalid block id ${EU}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(UU, pU, aU)) return;
        const cU = Math.floor(UU),
          XU = Math.floor(pU),
          dU = Math.floor(aU),
          HU = this.predictedCells(cU, XU, dU, EU);
        if (1 === this.api.queries.jA(cU, XU, dU, EU)) {
          for (let UU = 0; UU < HU.length; UU += 5) this.chunks.setOverlay(HU[UU], HU[UU + 1], HU[UU + 2], HU[UU + 3], 1 === HU[UU + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(UU) {
        return (0, sc.d)(Hc.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, UU)
      }
      createParticles(UU, pU) {
        return this.deps.particles.create(UU, pU)
      }
      playParticleEffect(UU) {
        this.deps.particles.playEffect(UU)
      }
      burstParticlePreset(UU, pU, aU) {
        this.deps.particles.burstPreset(UU, pU, aU)
      }
      createGameMesh(UU, pU, aU) {
        const EU = ++this.meshKeys,
          cU = this.deps.cmd();
        if (!cU) return EU;
        const {
          look: XU,
          colour: dU
        } = wX(pU), HU = Math.floor(UU.positions.length / 3), sU = xX(UU, (0, ME.f)(pU));
        return (0, CU.df)(cU, 0, EU, XU, dU, aU, HU, UU.indices.length, sU) && this.liveMeshes.add(EU), EU
      }
      setGameMesh(UU, pU) {
        var aU;
        const EU = this.deps.cmd();
        if (!EU) return;
        let cU = 0;
        pU.anchor && (cU |= CU.hc.Anchor, tX[0] = pU.anchor[0], tX[1] = pU.anchor[1], tX[2] = pU.anchor[2]), void 0 !== pU.visible && (cU |= CU.hc.Visible), pU.uvOffset && (cU |= CU.hc.UvOffset, JX[0] = pU.uvOffset[0], JX[1] = pU.uvOffset[1]);
        const XU = null !== (aU = pU.visibility) && void 0 !== aU ? aU : 1;
        void 0 !== pU.visibility && (cU |= CU.hc.Visibility), pU.scale && (cU |= CU.hc.Scale, yX[0] = pU.scale[0], yX[1] = pU.scale[1], yX[2] = pU.scale[2]), 0 !== cU && (0, CU.ff)(EU, 0, UU, cU, pU.visible ? 1 : 0, tX, JX, XU, yX)
      }
      disposeGameMesh(UU) {
        const pU = this.deps.cmd();
        pU && !(0, CU.ef)(pU, 0, UU) || this.liveMeshes.delete(UU)
      }
      hasPackModel(UU) {
        var pU, aU, EU;
        return null !== (pU = null === (aU = (EU = this.deps).hasPackModel) || void 0 === aU ? void 0 : aU.call(EU, UU)) && void 0 !== pU && pU
      }
      disposeGameOutput() {
        const UU = UU => {
          try {
            UU()
          } catch (pU) {
            console.error("Error freeing client game output", pU)
          }
        };
        for (const pU of [...this.liveMeshes]) UU((() => {
          this.disposeGameMesh(pU)
        }));
        for (const pU of [...this.livePools]) UU((() => {
          pU.dispose()
        }));
        UU((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), UU((() => {
          this.setGroundArrowStyle(null)
        })), UU((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), UU((() => {
          this.setCrosshairShown(null)
        })), UU((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), UU((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(UU, pU) {
        const aU = this.tables.idOf(UU.item);
        if (void 0 === aU) return null;
        const EU = new WX(++this.poolKeys, {
          item: aU,
          scale: UU.scale,
          yaw: UU.yaw
        }, pU, this.poolHost);
        return this.livePools.add(EU), EU
      }
      createMobModel(UU, pU) {
        return this.mobModels.create(UU, pU)
      }
      createCosmeticModel(UU, pU) {
        return this.mobModels.createCosmetic(UU, pU)
      }
      setRouteChevrons(UU) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !UU || 0 === UU.cells.length) return;
        const pU = `${UU.colour} ${UU.alpha}`;
        pU !== this.routeLook && (this.routeLook = pU, this.routeOffset = 0), this.routeMesh = this.createGameMesh(oX(UU.cells), {
          kind: "chevronPath",
          colour: UU.colour,
          alpha: UU.alpha
        }, UU.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(UU) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(UU, 250) / 1e3 * 1.2 * kX) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(UU) {
        this.pendingStyle = UU, this.flushOwed()
      }
      setLavaLights(UU, pU) {
        const aU = 4 * Math.max(0, Math.min(pU, ME.e));
        for (let EU = 0; EU < this.pendingLava.length; EU++) this.pendingLava[EU] = EU < aU ? UU[EU] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const UU = this.owedFrees;
        if (0 === UU.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const pU = this.deps.cmd();
        if (!pU) return UU.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let aU = 0;
        for (; aU < UU.length && (0, CU.mf)(pU, 0, UU[aU]);) aU++;
        UU.splice(0, aU);
        const EU = this.pendingStyle;
        if (void 0 !== EU) {
          (EU ? (0, CU.Bg)(pU, 0, EU.width, EU.alpha, 1, EU.endAtSolidFace ? 1 : 0) : (0, CU.Bg)(pU, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const cU = this.pendingFar;
        void 0 !== cU && (0, CU.tg)(pU, 0, null !== cU && void 0 !== cU ? cU : 0, null === cU ? 1 : 0) && (this.pendingFar = void 0);
        const XU = this.pendingTurn;
        void 0 !== XU && (0, CU.Pe)(pU, 0, XU.direction, XU.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, CU.Gg)(pU, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(UU, pU) {
        const aU = this.deps.cmd(),
          EU = OX(UU);
        aU && EU !== CU.id && (0, CU.Kg)(aU, 0, EU, pU)
      }
      setFacingTolerance(UU, pU) {
        const aU = this.deps.cmd(),
          EU = OX(UU);
        aU && EU !== CU.id && Ud(aU, EU, pU)
      }
      forEachEntity(UU) {
        const {
          api: pU
        } = this;
        for (let aU = 0; aU < pU.idStr.length; aU++) {
          const EU = pU.idStr[aU];
          null === EU || RU(pU.kinds[aU]) || UU(EU)
        }
      }
      getEntityInfo(UU) {
        return this.deps.entityInfo.get(UU)
      }
      isEntityInteractable(UU) {
        const pU = OX(UU);
        return pU !== CU.id && 1 === this.api.queries.entityInteractable(pU)
      }
      isLocalPlayer(UU) {
        return this.isLocal(UU)
      }
      getLineOwner(UU) {
        var pU;
        const aU = null === (pU = this.deps.entityInfo.get(UU)) || void 0 === pU ? void 0 : pU.meshOpts;
        if (!aU) return null;
        try {
          const {
            lineToEId: UU
          } = JSON.parse(aU);
          return null !== UU && void 0 !== UU ? UU : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const UU = this.api.apiView;
        return eX[0] = CU.x.eye(UU, 0, 0), eX[1] = CU.x.eye(UU, 0, 1), eX[2] = CU.x.eye(UU, 0, 2), eX
      }
      getCameraFar() {
        return CU.x.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(UU) {
        null !== UU && (this.farSet = !0), this.pendingFar = UU, this.flushOwed()
      }
      turnCamera(UU, pU) {
        this.writeTurn({
          direction: [UU[0], UU[1], UU[2]],
          ms: pU
        })
      }
      writeTurn(UU) {
        const pU = this.deps.cmd();
        this.pendingTurn = pU && !(0, CU.Pe)(pU, 0, UU.direction, UU.ms) ? UU : void 0
      }
      clearPickupDelay(UU) {
        const pU = this.deps.cmd(),
          aU = OX(UU);
        pU && aU !== CU.id && (0, CU.Se)(pU, 0, aU)
      }
      sendChat(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const aU = this.deps.sendCmd();
        return null !== aU && BX(aU, 0, LX.c.Chat, (0, Ga.g)((0, LX.p)({
          KH: UU,
          VH: pU
        })))
      }
      sendMessageToServer(UU, pU) {
        this.gameMessages.push(UU, pU)
      }
      predictedCells(UU, pU, aU, EU) {
        const cU = this.chunks,
          XU = [],
          dU = (UU, pU, aU, EU, cU) => {
            XU.push(UU, pU, aU, EU, this.tables.blockRootId(cU) === this.tables.blockRootId(EU) ? 0 : 1)
          },
          HU = cU.fH(UU, pU, aU),
          sU = mX(HU);
        if (sU) {
          const [EU, XU, hU] = [UU - sU.x, pU - sU.y, aU - sU.z], DU = gX[cU.fH(EU, XU, hU)], vU = null === DU || void 0 === DU ? void 0 : DU.positions.some((UU => UU.id === HU && UU.x === sU.x && UU.y === sU.y && UU.z === sU.z));
          for (const UU of (vU && DU ? DU : sU.main).positions) cU.fH(EU + UU.x, XU + UU.y, hU + UU.z) === UU.id && dU(EU + UU.x, XU + UU.y, hU + UU.z, 0, UU.id)
        }
        const hU = mX(EU);
        if (hU)
          for (const vU of hU.main.positions) {
            const [EU, XU, HU] = [UU + vU.x - hU.x, pU + vU.y - hU.y, aU + vU.z - hU.z];
            dU(EU, XU, HU, vU.id, cU.fH(EU, XU, HU))
          } else dU(UU, pU, aU, EU, HU);
        const DU = this.tables;
        if ((0 !== DU.attachedTopOf(HU) || 0 !== DU.attachedTopOf(EU)) && cU.isLoaded(UU, pU + 1, aU)) {
          let sU = cU.fH(UU, pU + 1, aU);
          for (let EU = 0; EU < XU.length; EU += 5) XU[EU] === UU && XU[EU + 1] === pU + 1 && XU[EU + 2] === aU && (sU = XU[EU + 3]);
          const hU = this.attachedTopWrite(HU, EU, sU);
          void 0 !== hU && dU(UU, pU + 1, aU, hU, sU)
        }
        return XU
      }
      attachedTopWrite(UU, pU, aU) {
        const EU = this.tables,
          cU = EU.attachedTopOf(UU),
          XU = EU.attachedTopOf(pU),
          dU = 0 !== cU && 0 !== aU && EU.blockRootId(aU) === EU.blockRootId(cU);
        return 0 !== cU && 0 !== XU && EU.blockRootId(UU) === EU.blockRootId(pU) ? dU && aU !== XU ? XU : void 0 : 0 === XU || !dU && 0 !== aU ? dU ? 0 : void 0 : XU
      }
    }
    const Ed = CU.rc + CU.tc * CU.Ec.BYTES,
      cd = 2147483647,
      Xd = new TextDecoder,
      dd = new TextEncoder,
      Hd = Object.freeze({
        Es: 0,
        Pd: null,
        amountAddedToSlot: 0
      }),
      sd = new Proxy({}, {
        get: () => () => CU.ud
      });

    function hd(UU) {
      return Number.isInteger(UU) && UU >= 0 && UU <= 65535
    }

    function Dd(UU) {
      return Number.isInteger(UU) && UU >= 0 && UU <= 4294967295
    }
    class vd {
      constructor(UU) {
        this.deps = UU, this.Md = [0, 0, 0], this.inaccuracy = 0, this.blockScreen = null, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(CU.tc), this.ids = new Uint16Array(CU.tc), this.amounts = new Uint16Array(CU.tc), this.attrRead = new Float64Array(CU.tc).fill(-1), this.stale = new Uint16Array(CU.tc), this.staleVersion = new Uint32Array(CU.tc), this.instances = new Uint32Array(CU.tc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(UU) {
        var pU;
        return Number.isInteger(UU) && UU >= 0 && UU < this.len && 0 !== this.ids[UU] && null !== (pU = this.facades[UU]) && void 0 !== pU ? pU : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const UU = [];
        for (let pU = 0; pU < Math.min(CU.Fd, this.len); pU++) UU.push(this.slot(pU));
        return UU
      }
      freeSlots() {
        let UU = 0;
        for (let pU = 0; pU < Math.min(CU.Fd - CU.i, this.len); pU++) 0 === this.ids[pU] && UU++;
        return UU
      }
      amountOf(UU) {
        let pU = 0;
        for (let EU = 0; EU < Math.min(CU.Fd, this.len); EU++) {
          const cU = this.slot(EU);
          var aU;
          if ((null === cU || void 0 === cU ? void 0 : cU.name) === UU) pU += null !== (aU = cU.amount) && void 0 !== aU ? aU : 1
        }
        return pU
      }
      instance(UU) {
        var pU;
        return null !== (pU = this.instances[UU]) && void 0 !== pU ? pU : 0
      }
      watch(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      touch() {
        this.version++
      }
      flush(UU) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const aU of [...this.listeners]) try {
            aU()
          } catch (pU) {
            UU(pU)
          }
        }
      }
      chestOpened(UU, pU, aU) {
        this.Md[0] = UU, this.Md[1] = pU, this.Md[2] = aU, this.version++
      }
      refresh() {
        const UU = this.deps.api.apiView,
          pU = CU.x.inventoryViewPtr(UU, 0),
          aU = CU.x.inventoryVersion(UU, 0),
          EU = CU.x.selectedSlot(UU, 0);
        EU !== this.selected && (this.selected = EU, this.version++);
        const cU = CU.x.slotIcon(UU, 0);
        if (cU !== this.slotIconId && (this.slotIconId = cU, this.iconChanged = !0), pU === this.viewPtr && aU === this.viewVersion) return;
        this.viewPtr = pU, this.viewVersion = aU;
        const XU = this.deps.api.memoryData(pU, Ed, 4, "the inventory view"),
          dU = XU ? Math.min(XU.getUint32(0, !0), CU.tc) : 0;
        dU !== this.len && (this.len = dU, this.version++);
        let HU = 0;
        for (let sU = 0; sU < CU.tc; sU++) {
          const UU = CU.rc + sU * CU.Ec.BYTES,
            pU = null !== XU && sU < dU ? CU.Ec.item(XU, UU) : 0;
          if (0 === pU || null === XU) {
            0 !== this.ids[sU] && (this.ids[sU] = 0, this.attrRead[sU] = -1, this.instances[sU]++, this.version++);
            continue
          }
          const aU = CU.Ec.amount(XU, UU),
            EU = CU.Ec.attrVersion(XU, UU);
          pU === this.ids[sU] && aU === this.amounts[sU] || this.fill(sU, pU, aU), EU !== this.attrRead[sU] && (this.stale[HU] = sU, this.staleVersion[HU] = EU, HU++)
        }
        HU > 0 && this.fetchAttributes(HU)
      }
      fill(UU, pU, aU) {
        const {
          tables: EU
        } = this.deps, cU = pU !== this.ids[UU];
        let XU = this.facades[UU];
        XU || (XU = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[UU] = XU), cU && (XU.name = EU.nameOfId(pU), XU.typeObj = EU.itemType(pU), XU.attributes = {
          customAttributes: {}
        }, this.attrRead[UU] = -1, this.instances[UU]++), XU.amount = 0 === aU ? null : aU, this.ids[UU] = pU, this.amounts[UU] = aU, this.version++
      }
      fetchAttributes(UU) {
        const {
          api: pU,
          onError: aU
        } = this.deps, EU = pU.memoryView(Uint16Array, pU.scratch(), UU, "item_attributes_batch's slots");
        if (!EU) return void this.markRead(UU);
        EU.set(this.stale.subarray(0, UU));
        const cU = pU.queries.itemAttributesBatch(UU),
          XU = 4294967295 === cU ? null : pU.memoryData(pU.scratch(), cU, 4, "item_attributes_batch's answer");
        if (!XU) return void this.markRead(UU);
        const dU = new Uint8Array(XU.buffer, XU.byteOffset, cU);
        for (let sU = 0; sU + 8 <= cU;) {
          const UU = XU.getUint16(sU, !0),
            pU = XU.getUint32(sU + 4, !0),
            EU = dU.subarray(sU + 8, sU + 8 + pU);
          sU += 8 + (0, VU.$e)(pU);
          const cU = this.facades[UU];
          if (cU && 0 !== this.ids[UU] && 0 !== pU) {
            try {
              cU.attributes = JSON.parse(Xd.decode(EU))
            } catch (HU) {
              aU(HU)
            }
            this.version++
          }
        }
        this.markRead(UU)
      }
      markRead(UU) {
        for (let pU = 0; pU < UU; pU++) this.attrRead[this.stale[pU]] = this.staleVersion[pU]
      }
      swap(UU, pU) {
        return hd(UU) && hd(pU) && this.settle(this.queries().invSwap(UU, pU))
      }
      move(UU, pU, aU) {
        return hd(UU) && hd(pU) && Dd(aU) && this.settle(this.queries().invMove(UU, pU, aU))
      }
      quickMove(UU, pU, aU, EU) {
        var cU, XU;
        if (!hd(UU) || !hd(pU) || !hd(aU) || null !== EU && !Dd(EU)) return null;
        const dU = this.queries().invQuickMove(UU, pU, aU, null === EU ? -1 : Math.min(EU, cd)),
          HU = dU === CU.ud ? CU.Ob : null !== (cU = null === (XU = this.extras()) || void 0 === XU ? void 0 : XU[1]) && void 0 !== cU ? cU : CU.Ob;
        return this.settle(dU), HU === CU.Ob ? null : HU
      }
      remove(UU, pU, aU) {
        return hd(UU) && Dd(pU) && this.settle(this.queries().invRemove(UU, pU, aU ? 1 : 0))
      }
      selectSlot(UU) {
        return hd(UU) && this.settle(this.queries().selectSlot(UU))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(UU, pU, aU) {
        if (!hd(UU) || !Number.isInteger(pU)) return !1;
        const [EU, cU, XU] = aU;
        return this.settle(this.queries().invEnchant(UU, pU, Math.floor(EU), Math.floor(cU), Math.floor(XU)))
      }
      craft(UU, pU, aU) {
        let EU;
        try {
          EU = this.deps.tables.getItemId(UU)
        } catch {
          return Hd
        }
        if (!hd(pU) || null !== aU && (Number.isNaN(aU) || aU < 0)) return Hd;
        const cU = null === aU || aU > cd ? -1 : Math.floor(aU),
          XU = this.queries().craft(EU, pU, cU);
        let dU = Hd;
        const HU = XU === CU.ud ? null : this.extras();
        if (HU) {
          const [UU, pU, aU] = HU;
          dU = {
            Es: UU,
            Pd: pU === CU.Ob ? null : pU,
            amountAddedToSlot: aU
          }
        }
        return this.settle(XU), dU
      }
      salvage(UU, pU, aU) {
        let EU;
        try {
          EU = this.deps.tables.getItemId(pU)
        } catch {
          return !1
        }
        return hd(UU) && Number.isInteger(aU) && this.settle(this.queries().salvage(UU, EU, Math.max(Math.min(aU, cd), -cd)))
      }
      craftingView(UU, pU, aU) {
        var EU;
        if (this.stopped) return null;
        const {
          api: cU,
          onError: XU
        } = this.deps, dU = UU ? dd.encode(UU) : null;
        if (null !== dU) {
          if (dU.length > 1024) return XU(new Error(`The crafting station ${UU}'s name is over 1024 bytes`)), null;
          const pU = cU.memoryView(Uint8Array, cU.scratch(), dU.length, "crafting_view's station");
          if (!pU) return null;
          pU.set(dU)
        }
        const HU = hd(pU) && hd(aU),
          sU = cU.queries.craftingView(null !== (EU = null === dU || void 0 === dU ? void 0 : dU.length) && void 0 !== EU ? EU : 0, HU ? pU : 0, HU ? aU : 0);
        return sU < CU.kb.BYTES ? (cU.reportCorruption(`crafting_view's answer of ${sU} bytes`), null) : cU.memoryData(cU.scratch(), sU, 1, "crafting_view's answer")
      }
      queries() {
        var UU, pU;
        return !1 === (null === (UU = (pU = this.deps).beforeOp) || void 0 === UU ? void 0 : UU.call(pU)) ? (this.stopped = !0, sd) : this.deps.api.queries
      }
      extras() {
        const {
          api: UU
        } = this.deps;
        return UU.memoryView(Uint32Array, UU.scratch(), 3, "a sync query's extra words")
      }
      settle(UU) {
        if (UU === CU.rd)(0, zX.b)();
        else if (UU !== CU.ud) {
          const pU = this.deps.cmd();
          pU && NX(pU, 0, UU) || this.deps.onError(new Error(`Sync op ${UU}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), UU !== CU.ud
      }
    }
    const Ad = 1 / .6,
      nd = [0, 1, 0],
      Md = [0, 0, 0],
      Kd = new Uint8Array(0),
      Vd = 1.2 * ma.f.eM,
      bd = new TextEncoder,
      Cd = [0, 0, 0],
      rd = [0, 0, 0],
      Td = new Map;

    function fd(UU) {
      let pU = Td.get(UU);
      return pU || (Td.size >= 64 && Td.clear(), pU = bd.encode(`{"emitRate":${UU}}`), Td.set(UU, pU)), pU
    }

    function Wd(UU) {
      return Number.isFinite(UU) && UU > 0 ? UU : 0
    }

    function qd(UU, pU) {
      for (let aU = 0; aU < 3; aU++) {
        const EU = Math.abs(pU[aU]);
        Cd[aU] = UU[aU] - EU, rd[aU] = 2 * EU
      }
      return Number.isFinite(Cd[0] + Cd[1] + Cd[2] + rd[0] + rd[1] + rd[2])
    }

    function ld(UU) {
      var pU, aU, EU;
      const cU = JSON.stringify({
        texture: "string" === typeof UU.texture ? UU.texture : "smokePuff",
        capacity: UU.capacity,
        minLifeTime: UU.minLifeTime,
        maxLifeTime: UU.maxLifeTime,
        minSize: UU.minSize,
        maxSize: UU.maxSize,
        minEmitPower: UU.minEmitPower,
        maxEmitPower: UU.maxEmitPower,
        emitRate: Wd(UU.emitRate),
        gravity: null !== (pU = UU.gravity) && void 0 !== pU ? pU : Md,
        dir1: null !== (aU = UU.dir1) && void 0 !== aU ? aU : nd,
        dir2: null !== (EU = UU.dir2) && void 0 !== EU ? EU : nd,
        colorGradients: UU.colorGradients,
        blendMode: UU.blendMode,
        shrinkFrom: UU.shrinkFrom
      });
      return bd.encode(cU)
    }

    function Rd(UU, pU) {
      return "pos1" === UU || "pos2" === UU ? void 0 : pU
    }

    function Fd(UU, pU, aU) {
      return UU.length > CU.Td.MaxOpts ? (aU(new Error(`${pU}'s particle opts are over ${CU.Td.MaxOpts} bytes of JSON`)), null) : UU
    }
    const Pd = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class Id {
      constructor(UU) {
        this.deps = UU, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(UU, pU) {
        var aU;
        const EU = this.sink(),
          cU = null !== (aU = pU.half) && void 0 !== aU ? aU : Md;
        if (!EU || this.live >= CU.Td.MaxLiveKeys || this.nextKey > CU.Td.MaxKey || !qd(pU.pos, cU)) return Pd;
        const XU = this.nextKey,
          dU = Fd(ld(UU), "createParticles", this.deps.onError),
          HU = UU.isLocal ? CU.Td.Local : 0;
        return dU && (0, CU.If)(EU, 0, XU, 0, CU.Td.PresetNone, HU, Cd, rd, dU) ? (this.nextKey++, this.live++, this.started = !0, new Zd(this, this.session, XU, UU, cU)) : Pd
      }
      playEffect(UU) {
        const pU = this.sink(),
          {
            pos1: aU,
            pos2: EU
          } = UU;
        if (!pU || !aU || !EU) return;
        for (let XU = 0; XU < 3; XU++) Cd[XU] = Math.min(aU[XU], EU[XU]), rd[XU] = Math.abs(EU[XU] - aU[XU]);
        if (!Number.isFinite(Cd[0] + Cd[1] + Cd[2] + rd[0] + rd[1] + rd[2])) return;
        const cU = Fd(bd.encode(JSON.stringify(UU, Rd)), "playParticleEffect", this.deps.onError);
        cU && (0, CU.Df)(pU, 0, 0, CU.Td.PresetNone, CU.Td.HasBox, 0, Cd, rd, cU)
      }
      burstPreset(UU, pU, aU) {
        const EU = this.sink(),
          cU = Math.min(Math.floor(aU), CU.Td.MaxBurst);
        if (!EU || !Object.hasOwn(CU.jc, UU) || !(cU > 0)) return;
        const XU = Vd;
        for (let dU = 0; dU < 3; dU++) Cd[dU] = pU[dU] - XU / 2, rd[dU] = XU;
        Number.isFinite(Cd[0] + Cd[1] + Cd[2]) && (0, CU.Df)(EU, 0, 0, CU.jc[UU], CU.Td.HasBox, cU, Cd, rd, Kd)
      }
      sessionEnded() {
        this.session++;
        const UU = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !UU || (0, CU.Kf)(UU, 0)
      }
      isSession(UU) {
        return UU === this.session
      }
      sinkFor(UU) {
        return this.isSession(UU) ? this.deps.cmd() : null
      }
      stop(UU, pU) {
        const aU = this.sinkFor(UU);
        aU && (0, CU.Mf)(aU, 0, pU) && this.live--
      }
    }
    class Zd {
      constructor(UU, pU, aU, EU, cU) {
        this.owner = UU, this.session = pU, this.key = aU, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(cU[0]), Math.abs(cU[1]), Math.abs(cU[2])], this.rate = Wd(EU.emitRate), this.emitted = this.rate > 0;
        const XU = EU.maxLifeTime * Ad * 1e3 + 250;
        this.stopDelayMs = XU >= 0 ? Math.min(XU, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(UU, pU) {
        const aU = this.sink();
        if (aU) {
          if (pU)
            for (let UU = 0; UU < 3; UU++) this.half[UU] = Math.abs(pU[UU]);
          qd(UU, this.half) && (0, CU.Qf)(aU, 0, this.key, CU.Td.HasBox, Cd, rd, Kd)
        }
      }
      setEmitRate(UU) {
        const pU = this.sink(),
          aU = Wd(UU);
        pU && aU !== this.rate && (0, CU.Qf)(pU, 0, this.key, 0, Md, Md, fd(aU)) && (this.rate = aU, this.emitted ||= aU > 0)
      }
      emit(UU) {
        const pU = this.sink(),
          aU = Math.min(Math.floor(UU), CU.Td.MaxBurst);
        pU && aU > 0 && (0, CU.Df)(pU, 0, this.key, CU.Td.PresetNone, 0, aU, Md, Md, Kd) && (this.emitted = !0)
      }
      emitPoints(UU, pU, aU) {
        const EU = this.sink(),
          cU = Math.min(Math.floor(aU), CU.Td.MaxPoints, Math.floor(pU.length / 4));
        if (!EU || !(cU > 0) || !Number.isFinite(UU[0] + UU[1] + UU[2])) return;
        const XU = new Uint8Array(pU.buffer, pU.byteOffset, cU * CU.Td.PointBytes);
        (0, CU.Gf)(EU, 0, this.key, cU, UU, XU) && (this.emitted = !0)
      }
      setDirections(UU, pU) {
        const aU = this.sink();
        if (!aU || !Number.isFinite(UU[0] + UU[1] + UU[2] + pU[0] + pU[1] + pU[2])) return;
        const EU = bd.encode(JSON.stringify({
          dir1: [UU[0], UU[1], UU[2]],
          dir2: [pU[0], pU[1], pU[2]]
        }));
        (0, CU.Qf)(aU, 0, this.key, 0, Md, Md, EU)
      }
      stop() {
        const UU = this.sink();
        this.stopped = !0, UU && (this.emitted ? (this.rate > 0 && (0, CU.Qf)(UU, 0, this.key, 0, Md, Md, fd(0)), setTimeout((() => {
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
    const xd = MU.p,
      zd = new TextDecoder;

    function Bd(UU, pU) {
      const {
        serverIds: aU,
        kinds: EU
      } = UU;
      let cU = 0;
      for (let XU = 0; XU < aU.length; XU++) {
        const UU = aU[XU];
        if (UU !== CU.id && !RU(EU[XU])) {
          if (cU === pU.length) {
            const UU = new Int32Array(Math.max(64, 2 * cU));
            UU.set(pU), pU = UU
          }
          pU[cU++] = UU
        }
      }
      return {
        ids: pU,
        count: cU
      }
    }

    function ud(UU, pU) {
      return UU.length >= pU ? UU : new Int32Array(Math.max(pU, 2 * UU.length))
    }

    function Yd(UU, pU, aU, EU) {
      for (let cU = 0; cU < aU; cU += 4096) {
        const XU = Math.min(4096, aU - cU),
          dU = UU.memoryView(Int32Array, UU.scratch(), XU, "entity_info_batch's ids");
        if (!dU) return !1;
        dU.set(pU.subarray(cU, cU + XU));
        const HU = UU.queries.entityInfoBatch(XU),
          sU = 4294967295 === HU ? null : UU.memoryData(UU.scratch(), HU, 4, "entity_info_batch's records");
        if (!sU) return !1;
        for (let UU = 0; UU + CU.Yb.BYTES <= HU;) {
          const pU = CU.Yb.len(sU, UU);
          EU(CU.Yb.serverId(sU, UU), Nd(sU, UU, pU)), UU += CU.Yb.BYTES + (0, VU.$e)(pU)
        }
      }
      return !0
    }

    function Nd(UU, pU, aU) {
      var EU, cU, XU;
      const dU = CU.Yb.kind(UU, pU),
        HU = 0 === dU ? null : FU(dU);
      if (null === HU) return null;
      const sU = CU.Yb.variation(UU, pU),
        hU = CU.Yb.pose(UU, pU),
        DU = CU.Yb.meta(UU, pU),
        vU = CU.Yb.mesh(UU, pU),
        AU = 0 !== (CU.Yb.flags(UU, pU) & CU.Vb.HasOpts),
        nU = xd[HU];
      return Object.freeze({
        type: HU,
        variation: sU === CU.nd ? void 0 : null !== (EU = null !== (cU = null === nU || void 0 === nU ? void 0 : nU[sU]) && void 0 !== cU ? cU : null === nU || void 0 === nU ? void 0 : nU[0]) && void 0 !== EU ? EU : "default",
        pose: hU === CU.pc ? void 0 : null !== (XU = CU.Gb[hU]) && void 0 !== XU ? XU : CU.Gb[0],
        metaInfo: DU === CU.pc ? void 0 : CU.$c[DU],
        meshKind: vU === CU.pc ? void 0 : CU.Zc[vU],
        meshOpts: AU ? zd.decode(new Uint8Array(UU.buffer, UU.byteOffset + pU + CU.Yb.BYTES, aU)) : void 0
      })
    }
    const Ld = 1,
      Gd = 2;
    class Sd {
      constructor(UU) {
        this.deps = UU, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(UU, pU) {
        this.wanted = pU ? this.wanted | UU : this.wanted & ~UU;
        const aU = 0 !== this.wanted;
        if (aU === this.held) return;
        const EU = this.deps.cmd();
        null !== EU ? (0, CU.Wg)(EU, 0, aU ? 1 : 0) ? (this.held = aU, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class jd {
      constructor(UU) {
        this.deps = UU, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(UU) {
        var pU;
        return this.complete || this.fill(), null !== (pU = this.entries.get("string" === typeof UU ? UU : String(UU))) && void 0 !== pU ? pU : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(UU) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const UU = new Int32Array(2 * this.pending.length);
            UU.set(this.pending), this.pending = UU
          }
          this.pending[this.pendingCount++] = UU
        }
      }
      removed(UU) {
        this.entries.size > 0 && this.entries.delete(String(UU))
      }
      refresh() {
        const UU = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (UU > 0 && this.complete) {
          const {
            api: pU
          } = this.deps;
          let aU = 0;
          const EU = this.ids = ud(this.ids, UU);
          for (let cU = 0; cU < UU; cU++) {
            const UU = this.pending[cU],
              XU = pU.indexById.get(UU);
            void 0 === XU || RU(pU.kinds[XU]) ? this.entries.delete(String(UU)) : EU[aU++] = UU
          }
          aU > 0 && !this.batch(EU, aU) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Ld, !1)
      }
      fill() {
        const {
          api: UU
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: UU
          } = this.deps, pU = UU.on;
          UU.want(Ld, !0), !pU && UU.on && (this.refill = this.midFrame)
        }
        const {
          ids: pU,
          count: aU
        } = Bd(UU, this.ids);
        this.ids = pU, aU > 0 && !this.batch(pU, aU) && (this.refill = !0)
      }
      batch(UU, pU) {
        return Yd(this.deps.api, UU, pU, ((UU, pU) => {
          null === pU ? this.entries.delete(String(UU)) : this.entries.set(String(UU), pU)
        }))
      }
    }
    var ed = aU(8673);

    function Qd(UU) {
      if ("message" !== UU.type || UU.KH !== ed.Tc.GameCodeMessage || UU.payloadKind !== VU.Fc.Msgpack) return null;
      const pU = (0, Ga.e)(UU.payload);
      if (null === pU || "object" !== typeof pU || "string" !== typeof pU.messageType) throw new Error("GameCodeMessage without a messageType");
      return pU
    }

    function td(UU) {
      if ("message" !== UU.type || UU.KH !== ed.Tc.NewClientOptions || UU.payloadKind !== VU.Fc.Msgpack) return null;
      const pU = (0, Ga.e)(UU.payload);
      if (null === pU || "object" !== typeof pU || Array.isArray(pU)) throw new Error("NewClientOptions whose body isn't an object of options");
      return pU
    }
    var Jd = aU(789),
      yd = aU(1849),
      kd = aU(43399);

    function od(UU, pU) {
      const {
        blockScreen: aU
      } = pU;
      if (null === aU) return;
      const [EU, XU, dU] = aU.pos;
      if (!UU.some((UU => {
          let {
            hE: pU
          } = UU;
          return pU[0] === EU && pU[1] === XU && pU[2] === dU
        }))) return;
      pU.blockScreen = null;
      const HU = cU.d.topDialog();
      (null === HU || void 0 === HU ? void 0 : HU.menu) === aU.menu && HU.opt === aU.opt && cU.d.closeDialog()
    }

    function gd(UU, pU, aU, EU) {
      switch (UU) {
        case CU.Ic.Synced:
          sU.n.Ov("syncedInvenFromServer");
          break;
        case CU.Ic.ChestOpened:
        case CU.Ic.ChestClosed:
          sU.n.Ov("chestToggleFromServer", UU === CU.Ic.ChestOpened, !0);
          break;
        case CU.Ic.ChestRefreshed:
          sU.n.Ov("chestRefreshedFromServer");
          break;
        case CU.Ic.EnchantingTable:
          sU.n.Ov("enchantingTable", {
            fH: EU,
            position: aU
          });
          break;
        case CU.Ic.HotbarRequest:
          sU.n.Ov("setSelectedInventorySlotI", pU, !0);
          break;
        case CU.Ic.Scrolled:
          sU.n.Ov("ScrollInventorySlot", pU);
          break;
        case CU.Ic.NumberKey:
          sU.n.Ov("numkeyPressed", pU + 1);
          break;
        case CU.Ic.DropRequested:
          sU.n.Ov("DropInvenItem", 0 !== pU);
          break;
        default:
          throw new bU.e(`InventoryEvent of no kind: what ${UU}`)
      }
    }

    function md(UU, pU) {
      const aU = pU.getClientOption("cantChangeError"),
        EU = pU.getClientOption(UU ? "cantBuildError" : "cantBreakError"),
        cU = UU ? aU : EU;
      (pU.getClientOption("canChange") || cU || "You cannot modify this block" !== aU) && sU.n.Ov("showBottomMessage", {
        message: EU || aU,
        type: "Error"
      })
    }

    function wd(UU, pU, aU, EU, XU, dU, HU) {
      var hU, DU, vU;
      switch (UU) {
        case CU.ze.ToggleMenu: {
          var AU;
          const UU = null !== (AU = CU.N[pU]) && void 0 !== AU ? AU : null;
          XU.blockScreen = null === UU ? null : {
            pos: aU,
            menu: "inventory",
            opt: UU
          }, cU.d.toggleDialog("inventory", UU);
          break
        }
        case CU.ze.EditBoard:
          sU.n.Ov("EditBoard", {
            pos: 0 === pU ? null : aU
          });
          break;
        case CU.ze.EditCodeBlock:
        case CU.ze.ViewCodeBlock:
          sU.n.Ov("EditCodeBlock", {
            pos: aU,
            canChangePos: UU === CU.ze.EditCodeBlock,
            source: "code_block"
          });
          break;
        case CU.ze.EditCustomLobbyBlock:
          sU.n.Ov("EditCustomLobbyBlock", {
            pos: aU
          });
          break;
        case CU.ze.OpenIronChest:
          XU.blockScreen = {
            pos: aU,
            menu: "ironChestPasskeyInput",
            opt: null
          }, sU.n.Ov("OpenIronChest", {
            pos: aU
          });
          break;
        case CU.ze.EditNameTag:
          sU.n.Ov("EditNameTag", null !== (hU = null === (DU = XU.held()) || void 0 === DU || null === (vU = DU.attributes.customAttributes) || void 0 === vU ? void 0 : vU.text) && void 0 !== hU ? hU : "");
          break;
        case CU.ze.EditBook: {
          var nU, MU, KU;
          const UU = null === (nU = XU.held()) || void 0 === nU ? void 0 : nU.attributes;
          sU.n.Ov("EditBook", {
            pages: (0, Jd.N)(null === UU || void 0 === UU || null === (MU = UU.customAttributes) || void 0 === MU ? void 0 : MU.pages),
            title: null !== (KU = null === UU || void 0 === UU ? void 0 : UU.customDisplayName) && void 0 !== KU ? KU : "Title",
            isPublished: !(null === UU || void 0 === UU || !UU.customDescription)
          });
          break
        }
        case CU.ze.CantChangeBlock:
          0 === pU && (0, yd.f)(), md(1 === pU, dU);
          break;
        case CU.ze.MiddleBarStart:
          sU.n.Ov("middleScreenBarInitiate", {
            duration: EU,
            ea: 1 === aU[0],
            horizBarRemOffset: pU
          });
          break;
        case CU.ze.MiddleBarStop:
          sU.n.Ov("middleScreenBarRemove");
          break;
        case CU.ze.Hitmarker:
          sU.n.Ov("localGunHitmarker", {
            dU: 1 === pU
          });
          break;
        case CU.ze.ShotsLeft:
          sU.n.Ov("localPlayerNewShotsLeft", EU);
          break;
        case CU.ze.AimingOverlay:
          sU.n.Ov("aimingOverlay", 3 === (3 & pU) ? "sniper" : "none");
          break;
        case CU.ze.BottomMessage:
          sU.n.Ov("showBottomMessage", JSON.parse(HU()));
          break;
        case CU.ze.Crosshair:
          XU.inaccuracy = (0, Sa.c)(EU), (0, kd.c)().crosshairAccuracy(XU.inaccuracy);
          break;
        case CU.ze.ChargeStage:
          break;
        case CU.ze.EmoteWheelClose:
          sU.n.Ov("requestEmoteWheelClose");
          break;
        case CU.ze.BlockMined:
          sU.n.Ov("localBlockMined");
          break;
        default:
          throw new bU.e(`UiEvent of no kind: what ${UU}`)
      }
    }

    function Od(UU, pU) {
      const aU = new Set;
      let EU = !1;
      for (const cU of UU)
        if (cU.onPlayerAttemptAltAction) {
          if (EU = !0, !cU.altVetoBlocks) return {
            mode: CU.De.All,
            roots: []
          };
          for (const UU of cU.altVetoBlocks) aU.add(pU.getMetaInfo(UU).rootId)
        } return EU ? aU.size > CU.Xc ? {
        mode: CU.De.All,
        roots: []
      } : {
        mode: CU.De.Filter,
        roots: [...aU]
      } : {
        mode: CU.De.Off,
        roots: []
      }
    }

    function UH(UU, pU) {
      var aU;
      pU || (pU = {});
      const EU = null !== (aU = pU.customAttributes) && void 0 !== aU ? aU : {};
      var cU, XU, dU;
      "Gun" === (null === UU || void 0 === UU ? void 0 : UU.type) && (EU.shotsLeft = null !== (cU = null !== (XU = EU.shotsLeft) && void 0 !== XU ? XU : null === (dU = EU.gunStats) || void 0 === dU ? void 0 : dU.clipSize) && void 0 !== cU ? cU : UU.clipSize);
      if (EU.enchantmentTier && (EU.enchantmentTier = EU.enchantmentTier.toString()), EU.enchantments)
        for (const vU in EU.enchantments) {
          const UU = EU.enchantments[vU];
          if ("number" !== typeof UU) {
            const pU = parseInt(UU);
            isNaN(pU) || pU < 0 ? EU.enchantments[vU] = void 0 : EU.enchantments[vU] = pU > 1e9 ? 1e9 : pU
          }
        }
      if (EU.enchantmentData)
        for (const vU in EU.enchantmentData) {
          const UU = EU.enchantmentData[vU];
          if (!UU) continue;
          if ("object" !== typeof UU) {
            EU.enchantmentData[vU] = void 0;
            continue
          }
          const pU = UU.icon,
            aU = UU.description;
          var HU, sU, hU, DU;
          if ("string" !== typeof pU) EU.enchantmentData[vU].icon = null !== (HU = null === pU || void 0 === pU || null === (sU = pU.toString) || void 0 === sU ? void 0 : sU.call(pU)) && void 0 !== HU ? HU : void 0;
          if ("string" !== typeof aU) EU.enchantmentData[vU].description = null !== (hU = null === aU || void 0 === aU || null === (DU = aU.toString) || void 0 === DU ? void 0 : DU.call(aU)) && void 0 !== hU ? hU : void 0
        }
      return pU.customAttributes = EU, pU
    }
    var pH = aU(40338),
      aH = aU(2801),
      EH = aU(43475),
      cH = aU(40373),
      XH = aU(8660);

    function dH(UU, pU) {
      let aU = UU();
      return (0, XH.C)((() => {
        const EU = UU();
        EU !== aU && (aU = EU, pU(EU))
      }))
    }
    const HH = 10,
      sH = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      hH = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      DH = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function vH(UU, pU) {
      let aU, EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const XU = () => (aU = (0, aH.n)(aU, pU()), aU);
      return {
        current: XU,
        watch(pU) {
          const aU = () => {
              pU(XU())
            },
            dU = [UU.watch(aU)];
          return null !== EU && dU.push((0, aH.r)((UU => {
            UU.some(EU) && aU()
          }))), null !== cU && dU.push(cU(aU)), () => {
            for (const UU of dU) UU()
          }
        }
      }
    }

    function AH(UU) {
      return UU && {
        name: UU.name,
        amount: UU.amount,
        attributes: UU.attributes
      }
    }
    const nH = new WeakMap;

    function MH(UU) {
      let pU = nH.get(UU);
      return void 0 === pU && (pU = (0, cH.creativeItemIds)().map((pU => ({
        name: UU.nameOfId(pU),
        amount: UU.isStackableId(pU) ? 1 : null,
        attributes: UH("Gun" === (0, cH.itemTypeOf)(pU) ? {
          type: "Gun",
          clipSize: (0, cH.clipSizeOf)(pU)
        } : void 0)
      }))), nH.set(UU, pU)), pU
    }

    function KH(UU, pU, aU, EU) {
      const cU = pU => (UU.flush(EU), pU),
        XU = aU => {
          var EU, cU, XU, dU, HU, sU, hU;
          const DU = UU.slot(aU);
          if (!DU) return null;
          const {
            rootName: vU,
            metaStr: AU
          } = pU.getMetaInfo(DU.name);
          return {
            name: DU.name,
            amount: DU.amount,
            attributes: DU.attributes,
            instance: UU.instance(aU),
            displayName: null !== (EU = DU.attributes.customDisplayName) && void 0 !== EU ? EU : pU.getDisplayName(vU),
            requiresAmmo: "RequiresAmmo" === AU,
            clipSize: null !== (cU = null !== (XU = null === (dU = DU.attributes.customAttributes) || void 0 === dU || null === (HU = dU.gunStats) || void 0 === HU ? void 0 : HU.clipSize) && void 0 !== XU ? XU : null === (sU = pU.getGunStats(vU)) || void 0 === sU ? void 0 : sU.clipSize) && void 0 !== cU ? cU : null === (hU = DU.typeObj) || void 0 === hU ? void 0 : hU.clipSize
          }
        },
        dU = lH(UU, pU);
      return {
        states: {
          inventory: vH(UU, (() => {
            const aU = UU.length;
            if (0 === aU) return sH;
            const EU = [];
            for (let pU = 0; pU < CU.Fd; pU++) EU.push(AH(UU.slot(pU)));
            const cU = UU.slotIcon,
              XU = EU[UU.selectedSlot];
            0 !== cU && XU && (EU[UU.selectedSlot] = {
              ...XU,
              icon: pU.nameOfId(cU)
            });
            const dU = (0, BU.i)((UU => pU.getClientOption(UU)));
            let HU = [],
              sU = null;
            if (aU > CU.Fd) {
              for (let pU = CU.Fd; pU < aU; pU++) HU.push(AH(UU.slot(pU)));
              sU = {
                type: null,
                pos: [...UU.Md],
                numSlots: aU - CU.Fd,
                ironChest: null
              }
            } else dU && (HU = MH(pU));
            return {
              player: EU,
              chestOrCreative: HU,
              chest: sU,
              creative: dU,
              selectedSlot: UU.selectedSlot,
              freeSlots: UU.freeSlots()
            }
          }), (0, aH.j)(...BU.e)),
          hotbar: vH(UU, (() => {
            if (0 === UU.length) return hH;
            const pU = [];
            for (let UU = 0; UU < HH; UU++) pU.push(XU(UU));
            return {
              items: pU,
              ammo: UU.amountOf("Ammo"),
              selectedSlot: UU.selectedSlot
            }
          }), (0, aH.f)("DisplayName", "GunStats")),
          crafting: vH(UU, dU.read, null, dU.watchFocus),
          heldItemAim: vH(UU, (() => {
            var EU;
            if (!aU()) return DH;
            const cU = null === (EU = UU.held()) || void 0 === EU ? void 0 : EU.typeObj,
              XU = "Gun" === (null === cU || void 0 === cU ? void 0 : cU.type),
              dU = void 0 !== cU && void 0 !== pU.getItemStat(cU.name, "dashImpulse");
            return {
              gun: XU,
              aimable: XU || !0 === (null === cU || void 0 === cU ? void 0 : cU.showsAimingUi),
              chargeName: "Chargeable" === (null === cU || void 0 === cU ? void 0 : cU.type) ? cU.name : null,
              dashName: dU ? cU.name : null
            }
          }), null, (UU => dH(aU, UU)))
        },
        events: {
          hotbarSlotRequested: (0, aH.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, aH.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, aH.d)("numkeyPressed"),
          inventoryDropRequested: (0, aH.d)("DropInvenItem"),
          chestToggled: (0, aH.d)("chestToggleFromServer"),
          chestRefreshed: (0, aH.d)("chestRefreshedFromServer", CH),
          inventorySynced: (0, aH.d)("syncedInvenFromServer", CH),
          enchantingTableOpened: (0, aH.d)("enchantingTable", (UU => {
            let {
              position: aU,
              fH: EU
            } = UU;
            return {
              position: [...aU],
              blockName: pU.getMetaInfo(EU).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(pU) {
            UU.selectSlot(pU), UU.flush(EU)
          },
          removeInventoryItem(pU) {
            let {
              slot: aU,
              amount: EU,
              drop: XU
            } = pU;
            return cU(UU.remove(aU, EU, XU))
          },
          swapInventorySlots(pU) {
            let {
              a: aU,
              b: EU
            } = pU;
            return cU(UU.swap(aU, EU))
          },
          moveInventoryItem(pU) {
            let {
              from: aU,
              to: EU,
              amount: XU
            } = pU;
            return cU(UU.move(aU, EU, XU))
          },
          quickMoveInventoryItem(pU) {
            let {
              slot: aU,
              start: EU,
              end: XU,
              amount: dU
            } = pU;
            return cU(UU.quickMove(aU, EU, XU, dU))
          },
          closeChest() {
            UU.closeChest(), UU.flush(EU), sU.n.Ov("chestClosedByPlayer")
          },
          focusCrafting(UU) {
            dU.setFocus(UU)
          },
          craftRecipe(pU) {
            let {
              name: aU,
              ps: EU,
              times: XU
            } = pU;
            return cU(UU.craft(aU, EU, XU))
          },
          salvageItem(pU) {
            let {
              slot: aU,
              name: EU,
              amount: XU
            } = pU;
            return cU(UU.salvage(aU, EU, XU))
          },
          enchantItem(pU) {
            let {
              slot: aU,
              level: EU,
              tablePos: cU
            } = pU;
            UU.enchant(aU, EU, cU)
          }
        },
        queries: {
          enchantingOffer(aU) {
            let {
              slot: EU,
              blockName: cU
            } = aU;
            return bH(UU, pU, EU, cU)
          }
        }
      }
    }
    const VH = Object.freeze({
      perks: [],
      options: []
    });

    function bH(UU, pU, aU, EU) {
      const cU = UU.slot(aU);
      if (!cU || !pU.getClientOption("canCraft") || !(0, pH.s)(EU) || (0, pH.o)(cU.attributes)) return VH;
      const XU = (0, cH.enchantmentPerksOf)(pU.getItemId(cU.name));
      if (0 === XU.length) return VH;
      const dU = [];
      for (let HU = 0; HU < EH.g; HU++) {
        const {
          commonProb: UU,
          uncommonProb: pU,
          rareProb: aU,
          epicProb: cU,
          legendaryProb: XU,
          level: sU
        } = (0, pH.e)(EU, HU);
        dU.push({
          level: sU,
          odds: [UU, pU, aU, cU, XU].map((UU => 100 * UU))
        })
      }
      return {
        perks: [...XU],
        options: dU
      }
    }

    function CH() {
      return null
    }

    function rH(UU, pU, aU, EU) {
      const cU = [];
      for (let XU = 0; XU < aU; XU++) {
        const aU = UU.getUint16(pU + 2 * XU, !0);
        0 !== aU && cU.push(EU.nameOfId(aU))
      }
      return cU
    }

    function TH(UU, pU) {
      let aU = CU.kb.BYTES;
      const EU = [];
      for (let cU = CU.kb.recipes(UU, 0); cU > 0; cU--) {
        const cU = CU.fb.flags(UU, aU),
          XU = {
            name: pU.nameOfId(CU.fb.item(UU, aU)),
            ps: CU.fb.recipe(UU, aU),
            requires: [],
            produces: CU.fb.produces(UU, aU),
            haveIngredients: 0 !== (cU & CU.cb.HaveIngredients),
            listed: 0 !== (cU & CU.cb.Listed)
          };
        aU = WH(UU, aU, ((aU, EU, cU) => {
          XU.requires.push({
            items: rH(UU, EU, aU, pU),
            amt: cU
          })
        })), EU.push(XU)
      }
      return {
        recipes: EU,
        at: aU
      }
    }

    function fH(UU) {
      let pU = CU.kb.BYTES;
      for (let aU = CU.kb.recipes(UU, 0); aU > 0; aU--) pU = WH(UU, pU);
      return pU
    }

    function WH(UU, pU, aU) {
      let EU = CU.fb.requires(UU, pU);
      for (pU += CU.fb.BYTES; EU > 0; EU--) {
        const EU = CU.gb.items(UU, pU);
        null === aU || void 0 === aU || aU(EU, pU + CU.gb.BYTES, CU.gb.amount(UU, pU)), pU += CU.gb.BYTES + 2 * EU
      }
      return pU
    }

    function qH(UU, pU, aU, EU) {
      const cU = null === EU ? TH(UU, pU) : {
          recipes: EU,
          at: fH(UU)
        },
        {
          recipes: XU
        } = cU;
      let {
        at: dU
      } = cU;
      const HU = CU.kb.flags(UU, 0);
      if (null === aU.recipe || 0 === (HU & CU.hb.Detail)) return {
        focus: aU,
        recipes: XU,
        detail: null
      };
      const sU = {},
        hU = {};
      for (let AU = CU.kb.ingredients(UU, 0); AU > 0; AU--) {
        const aU = CU.bb.item(UU, dU),
          EU = CU.bb.from(UU, dU),
          cU = CU.bb.amount(UU, dU);
        dU += CU.bb.BYTES;
        const XU = EU === CU.L ? null : rH(UU, dU, EU, pU);
        if (null !== XU && (dU += 2 * EU), 0 === aU) continue;
        const HU = pU.nameOfId(aU);
        sU[HU] = cU, null !== XU && (hU[HU] = XU)
      }
      const {
        name: DU,
        ps: vU
      } = aU.recipe;
      return {
        focus: aU,
        recipes: XU,
        detail: {
          name: DU,
          ps: vU,
          craftAllTimes: CU.kb.craftAllTimes(UU, 0),
          roomForOne: 0 !== (HU & CU.hb.RoomForOne),
          resultStackable: Boolean(pU.getItemStat(DU, "stackable")),
          amounts: sU,
          ingredientsCraftedFrom: hU
        }
      }
    }

    function lH(UU, pU) {
      let aU = null,
        EU = {
          focus: null,
          recipes: [],
          detail: null
        },
        cU = -1,
        XU = !1;
      const dU = new Set;
      return {
        read() {
          var dU, HU, sU;
          if (null === aU) return null !== EU.focus && (EU = {
            ...EU,
            focus: null
          }), EU;
          const hU = cU === UU.changes;
          if (EU.focus === aU && hU) return EU;
          const DU = hU && XU && (null === (dU = EU.focus) || void 0 === dU ? void 0 : dU.station) === aU.station ? EU.recipes : null;
          if (cU = UU.changes, 0 === UU.length) return EU = {
            focus: aU,
            recipes: [],
            detail: null
          }, EU;
          let vU = 0;
          if (null !== aU.recipe) try {
            vU = pU.getItemId(aU.recipe.name)
          } catch {}
          const AU = UU.craftingView(aU.station, vU, null !== (HU = null === (sU = aU.recipe) || void 0 === sU ? void 0 : sU.ps) && void 0 !== HU ? HU : 0);
          return XU = null !== AU, EU = null === AU ? {
            focus: aU,
            recipes: [],
            detail: null
          } : qH(AU, pU, aU, DU), EU
        },
        setFocus(UU) {
          aU = UU;
          for (const pU of [...dU]) pU()
        },
        watchFocus: UU => (dU.add(UU), () => {
          dU.delete(UU)
        })
      }
    }
    class RH {
      constructor(UU) {
        this.api = UU, this.positions = new Map, this.targeted = {
          fN: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          vF: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(UU) {
        let pU = this.positions.get(UU);
        return pU || (this.api.checkValid(UU) || this.api.isLocal(UU) ? (pU = [NaN, NaN, NaN], this.api.readPosition(UU, pU), this.positions.set(UU, pU), pU) : null)
      }
      RY() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [pU, aU] of this.positions) this.api.readPosition(pU, aU) || this.api.checkValid(pU) || this.api.isLocal(pU) || this.positions.delete(pU);
        const UU = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (CU.x.playerFlags(UU, 0) & CU.Wd.Breaking) && CU.x.breakingProgress(UU, 0) >= 0, this.isBreaking)
          for (let pU = 0; pU < 3; pU++) this.breaking[pU] = CU.x.breakingPos(UU, 0, pU)
      }
      refreshTarget() {
        const UU = this.api.apiView,
          pU = CU.x.targetBlockId(UU, 0);
        if (this.hasTarget = pU !== CU.ld, this.hasTarget) {
          const aU = this.targeted;
          aU.fN = pU;
          for (let pU = 0; pU < 3; pU++) aU.position[pU] = CU.x.targetBlock(UU, 0, pU), aU.normal[pU] = CU.x.targetNormal(UU, 0, pU), aU.vF[pU] = CU.x.targetAdjacent(UU, 0, pU)
        }
      }
      despawned(UU) {
        const pU = this.positions.get(UU);
        pU && !this.api.isLocal(UU) && (pU.fill(NaN), this.positions.delete(UU))
      }
    }
    var FH = aU(44958),
      PH = aU(44940),
      IH = aU(43110),
      ZH = aU(40056);
    const xH = 1,
      zH = 2;
    class BH {
      constructor() {
        this.game = new ZH.e, this.client = new ZH.e, this.held = 0, this.movesFly = null
      }
      setGame(UU) {
        if (null === UU || "object" !== typeof UU) return !1;
        const {
          key: pU,
          value: aU
        } = UU;
        return "string" === typeof pU && (this.game.setBooleanType(pU, Boolean(aU)), !0)
      }
      setClient(UU, pU) {
        this.client.setBooleanType(UU, pU)
      }
      clearGame() {
        this.game = new ZH.e, this.movesFly = null
      }
      setMovesFly(UU) {
        this.movesFly = UU
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? xH : 0) | (this.client._getTotalBooleanVal() ? zH : 0)
      }
      write(UU) {
        const pU = this.perms(),
          {
            movesFly: aU
          } = this;
        if (pU === this.held && null === aU) return !0;
        let EU = CU.Zb.Keep;
        return null !== aU && (EU = aU ? CU.Zb.On : CU.Zb.Off), !(!UU || !(0, CU.$e)(UU, 0, EU, pU, aU ? 1 : 0)) && (this.held = pU, this.movesFly = null, !0)
      }
    }

    function uH(UU, pU) {
      return {
        joins: UU => "message" === UU.type && UU.KH === ed.Tc.NewClientOptions,
        run: aU => {
          const EU = {};
          try {
            UU((() => {
              try {
                aU()
              } catch (UU) {
                EU.threw = !0, EU.error = UU
              }
            }))
          } catch (cU) {
            pU(cU)
          }
          if (EU.threw) throw EU.error
        }
      }
    }
    var YH = aU(45178);
    class NH {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = UU, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: hU.d,
          get y() {
            return pU()
          }
        }
      }
      get hasView() {
        const UU = this.api.apiView,
          pU = CU.x.viewProj;
        return 0 !== pU(UU, 0, 3) || 0 !== pU(UU, 0, 7) || 0 !== pU(UU, 0, 11) || 0 !== pU(UU, 0, 15)
      }
      get cameraPosition() {
        const UU = this.api.apiView,
          {
            eye: pU
          } = this;
        for (let aU = 0; aU < 3; aU++) pU[aU] = CU.x.eye(UU, 0, aU);
        return pU
      }
      get cameraDirection() {
        const UU = this.api.apiView,
          pU = CU.x.viewProj,
          aU = pU(UU, 0, 3),
          EU = pU(UU, 0, 7),
          cU = pU(UU, 0, 11),
          XU = Math.hypot(aU, EU, cU),
          {
            forward: dU
          } = this;
        return XU > 0 && (dU[0] = aU / XU, dU[1] = EU / XU, dU[2] = cU / XU), dU
      }
      get cameraHeading() {
        return CU.x.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return CU.x.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return CU.x.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return CU.x.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(UU) {
        return this.screenPos(UU, !0)
      }
      screenPos(UU, pU) {
        this.clip(UU, pU);
        const {
          clipX: aU,
          clipY: EU,
          clipW: cU
        } = this;
        if (cU > 0) {
          const UU = aU / cU * 50,
            pU = -EU / cU * 50;
          return Math.abs(UU) <= this.screenBandPct.x && Math.abs(pU) <= this.screenBandPct.y ? {
            x: 50 + UU,
            y: 50 + pU
          } : this.clampToBand(UU, pU)
        }
        const XU = this.cameraPosition,
          dU = Math.hypot(UU[0] - XU[0], UU[1] - XU[1], UU[2] - XU[2]),
          HU = this.api.apiView,
          sU = CU.x.viewProj,
          hU = dU > 0 ? aU / dU : 0,
          DU = dU > 0 ? -EU / dU : 0,
          vU = Math.hypot(sU(HU, 0, 1), sU(HU, 0, 5), sU(HU, 0, 9)),
          AU = hU / Math.hypot(sU(HU, 0, 0), sU(HU, 0, 4), sU(HU, 0, 8)),
          nU = DU / vU,
          MU = !(Math.abs(AU) >= .001 || Math.abs(nU) >= .001);
        return this.clampToBand(hU, MU ? -(vU || 1) : DU)
      }
      projectDirectionToScreenPos(UU) {
        if (!this.hasView) return;
        const pU = this.cameraPosition,
          aU = this.along;
        for (let EU = 0; EU < 3; EU++) aU[EU] = pU[EU] + 10 * UU[EU];
        return this.screenPos(aU, !1)
      }
      projectWorldPosToViewport(UU) {
        this.clip(UU, !0);
        const {
          clipX: pU,
          clipY: aU,
          clipW: EU
        } = this;
        return EU > 0 ? {
          x: 50 + pU / EU * 50,
          y: 50 - aU / EU * 50
        } : null
      }
      clip(UU, pU) {
        pU && (0, YH.d)();
        const aU = this.api.apiView,
          EU = UU[0] - CU.x.origin(aU, 0, 0),
          cU = UU[1] - CU.x.origin(aU, 0, 1),
          XU = UU[2] - CU.x.origin(aU, 0, 2),
          dU = CU.x.viewProj;
        this.clipX = dU(aU, 0, 0) * EU + dU(aU, 0, 4) * cU + dU(aU, 0, 8) * XU + dU(aU, 0, 12), this.clipY = dU(aU, 0, 1) * EU + dU(aU, 0, 5) * cU + dU(aU, 0, 9) * XU + dU(aU, 0, 13), this.clipW = dU(aU, 0, 3) * EU + dU(aU, 0, 7) * cU + dU(aU, 0, 11) * XU + dU(aU, 0, 15)
      }
      clampToBand(UU, pU) {
        return (0, hU.e)(UU, pU, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var LH = aU(8684);
    const GH = new TextEncoder,
      SH = new Uint8Array(CU.Q * CU.O);
    class iH {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(UU) {
        this.buttons = UU, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(UU) {
        if (this.held) return;
        const pU = new Uint8Array(CU.Q),
          aU = new Uint8Array(CU.Q);
        let EU = 0,
          cU = 0;
        for (const {
            id: XU,
            keycode: dU
          }
          of this.buttons) {
          if (EU === CU.Q) break;
          const {
            read: UU,
            written: HU
          } = GH.encodeInto(XU, SH.subarray(cU, cU + CU.O));
          if (UU < XU.length) continue;
          const sU = LH.m[dU];
          pU[EU] = "number" === typeof sU ? sU : 0, aU[EU] = HU, EU++, cU += HU
        }
        this.held = (0, CU.Ne)(UU, 0, EU, pU, aU, SH.subarray(0, cU))
      }
    }

    function jH(UU, pU, aU) {
      const EU = GH.encode(pU);
      return EU.length <= CU.O && YX(UU, 0, aU ? 1 : 0, EU)
    }
    const eH = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      QH = new TextDecoder,
      tH = new TextEncoder,
      JH = new Uint8Array(0),
      yH = [0, 0, 0],
      kH = {
        off: CU._d.Off,
        key: CU._d.Key,
        touch: CU._d.Touch
      };
    class oH {
      constructor(UU) {
        var pU;
        this.options = UU, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new iH, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = xU.r.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new BH, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = UU => {
          if ((0, bU.h)(UU)) throw UU;
          this.onError(UU)
        }, this.api = UU.api, this.tables = UU.tables, this.onError = null !== (pU = UU.onError) && void 0 !== pU ? pU : UU => {
          console.error("Error in client game callback", UU)
        };
        const aU = UU.batchUpdates;
        this.netBatch = aU ? uH(aU, this.onError) : void 0, this.renderFrame = new NH(this.api, UU.screenBandY), this.live = new RH(this.api), this.chunks = new nE(this.api.memory, (() => this.api.apiView)), this.items = new vd({
          api: this.api,
          tables: UU.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: UU.beforeOp
        });
        const EU = () => this.stopped() ? null : this.cmd,
          cU = () => this.sessionLive;
        this.entityInfoWatch = new Sd({
          cmd: EU,
          onError: this.onError
        }), this.entityInfo = new jd({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: cU
        }), this.particles = new Id({
          cmd: EU,
          isSessionLive: cU,
          onError: this.onError
        }), this.clientApi = new pd({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: UU.tables,
          cmd: EU,
          sendCmd: () => this.sendCmd(),
          isSessionLive: cU,
          beforeWrite: () => {
            var pU;
            if (this.stopped()) return !1;
            const aU = this.generation;
            return !1 !== (null === (pU = UU.beforeWrite) || void 0 === pU ? void 0 : pU.call(UU)) && aU === this.generation
          },
          playerDbId: () => {
            const UU = this.session;
            if (null === UU) throw new Error("No game session has started, so the local player has no DB id");
            return UU.playerDbId
          },
          playSound: UU.playSound,
          preloadSounds: UU.preloadSounds,
          hasPackModel: UU.hasPackModel,
          connectionSuspended: UU.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new ga({
          api: this.api,
          reportError: pU => {
            var aU;
            this.report(pU), null === (aU = UU.reportCameraFault) || void 0 === aU || aU.call(UU, pU)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: UU.cameraScreen,
          showFacing: UU.showCameraFacing,
          watched: {
            predict: (UU, pU) => {
              this.predictFollowTarget(UU, pU)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= KH(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(UU) {
        const pU = this.sessionLive ? this.sendCmd() : null;
        return null !== pU && (aU = pU, EU = 0, cU = UU[0], XU = UU[1], dU = UU[2], (0, zX.b)(), (0, CU.Ue)(aU, EU, cU, XU, dU));
        var aU, EU, cU, XU, dU
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(UU) {
        const pU = this.liveCmd();
        return null === pU ? (this.pendingZoom = UU, !1) : (this.pendingZoom = null, (0, CU.Sg)(pU, 0, UU, 1))
      }
      vI(UU) {
        const pU = this.stopped() ? null : this.cmd;
        return null !== pU && (0, CU.Lg)(pU, 0, UU ? 1 : 0)
      }
      respawn() {
        const UU = this.sessionLive ? this.sendCmd() : null;
        return null !== UU && (pU = UU, aU = 0, (0, zX.b)(), (0, CU.fg)(pU, aU));
        var pU, aU
      }
      bindCustomButtonKeys(UU) {
        this.customButtons.set(UU)
      }
      pressCustomButton(UU, pU) {
        const aU = this.sessionLive ? this.sendCmd() : null;
        return null !== aU && jH(aU, UU, pU)
      }
      predictSpectatorSwitch(UU, pU) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(UU, pU)
      }
      padMove(UU, pU, aU, EU, cU, XU) {
        const dU = this.liveCmd();
        return null !== dU && (0, CU.zf)(dU, 0, UU, pU, aU, EU, cU, XU)
      }
      thirdPersonFor(UU) {
        const pU = this.liveCmd();
        return null !== pU && (0, CU.Vg)(pU, 0, null !== UU && void 0 !== UU ? UU : 1 / 0)
      }
      predictFollowTarget(UU, pU) {
        const aU = this.liveCmd();
        return null !== aU && (0, CU.Tf)(aU, 0, UU, pU, 0)
      }
      clearFollowPrediction() {
        const UU = this.liveCmd();
        return null !== UU && (0, CU.Tf)(UU, 0, 0, 0, 1)
      }
      send(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EU = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== EU && BX(EU, aU ? VU.Rd : 0, UU, (0, Ga.g)(pU))
      }
      socketAttached(UU) {
        this.openSocket = UU, this.socketLeftSinceAttach = !1
      }
      socketDetached(UU) {
        this.openSocket === UU && (this.openSocket = 0)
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
      attach(UU) {
        const pU = () => UU.isStopped;
        this.stopped = pU, this.cmd = UU.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const aU = this.api.apiView;
        this.overflowGen = CU.x.eventOverflowGen(aU, 0), this.resyncOwed = 0 !== CU.x.eventOverflowMask(aU, 0), UU.setGameHost(this), UU.setEventWalker((UU => {
          this.api.walk(UU, this, pU)
        }))
      }
      watchPromptPick(UU) {
        this.promptWatch = UU, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : mH(CU.x.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? CU.Ac.None : CU.x.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : CU.x.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === UU || UU >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, UU, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(UU) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(UU)
      }
      netEvent(UU) {
        "connection" === UU.type ? UU.phase === VU.X.Activated && UU.conn !== this.activeConn && UU.conn > this.closedThrough ? (this.endSession(), this.activeConn = UU.conn, this.endGameGrants(), this.dropGameCamera()) : UU.phase !== VU.X.Left && UU.phase !== VU.X.Closed || UU.conn !== this.activeConn ? UU.phase === VU.X.Resumed && 0 !== this.activeConn && UU.conn > this.closedThrough && (this.activeConn = UU.conn) : this.closeGame() : UU.conn === this.activeConn && 0 !== UU.conn && (UU.KH === PH.u ? this.gunHit(UU.payload) : UU.KH === ed.Tc.EditItemCraftingRecipes || UU.KH === PH.Z ? this.items.touch() : (this.serverOptions(UU), this.gameMessage(UU)));
        const pU = this.options.onNetEvent;
        pU && this.guard((() => {
          pU(UU)
        }))
      }
      serverOptions(UU) {
        const pU = this.options.serverOptions,
          aU = pU ? this.decoded(td, UU) : null;
        if (pU && aU) {
          this.guard((() => {
            pU.applyNewClientOptions(aU)
          }));
          const UU = aU.holdThirdPerson;
          void 0 !== UU && (this.thirdPersonWanted = UU, this.writeOwedThirdPerson())
        }
      }
      gameMessage(UU) {
        let pU = null;
        try {
          pU = Qd(UU)
        } catch (aU) {
          this.sessionLive && this.onError(aU)
        }
        if (pU) {
          const {
            messageType: UU,
            data: aU
          } = pU;
          if ((0, NU.d)(UU)) return void this.guard((() => {
            (0, NU.c)(UU, aU)
          }));
          "freeCamPerms" === UU && this.freeCam.setGame(aU) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (pU => {
            pU.onReceivedMessageFromServer(UU, aU)
          }))
        }
      }
      decoded(UU, pU) {
        try {
          return UU(pU)
        } catch (aU) {
          return this.onError(aU), null
        }
      }
      setClientFreeCameraGrant(UU, pU) {
        this.freeCam.setClient(UU, pU), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(UU) {
        this.freeCam.setMovesFly(UU), this.writeFreeCam()
      }
      setBlockHighlight(UU) {
        this.highlight = UU, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const UU = this.thirdPersonWanted;
        UU !== this.thirdPersonHeld && this.thirdPersonFor(UU ? void 0 : 0) && (this.thirdPersonHeld = UU)
      }
      writeOwedHighlight() {
        const UU = this.liveCmd();
        if (null === UU || !this.highlightOwed) return;
        const pU = this.highlight;
        this.highlightOwed = null === pU ? !(0, CU.hf)(UU, 0, yH, yH, 0) : !(0, CU.hf)(UU, 0, pU.pos, pU.normal, 1)
      }
      localPlayerBound(UU) {
        var pU, aU;
        if (0 === this.activeConn || this.sessionLive && UU === this.boundId) return;
        const EU = this.sessionLive;
        let cU, XU, HU, sU;
        this.endSession(), EU && this.restartGameCamera();
        try {
          var hU;
          this.session = null;
          const UU = this.options.sessionInfo(this.activeConn);
          if (this.session = UU, !UU) return;
          cU = UU.gameNameWithVariation, XU = null !== (hU = (0, dU.Gb)(cU)) && void 0 !== hU ? hU : void 0, HU = (0, zU.k)(UU.lobbyName), sU = (0, zU.y)(UU.lobbyName)
        } catch (rU) {
          return void this.onError(rU)
        }
        const DU = {
          localPlayerId: String(UU)
        };
        let vU = {},
          AU = [];
        try {
          var nU, MU;
          vU = null !== (nU = null === (MU = this.options.gameFactory((0, dU.Mb)(cU))) || void 0 === MU ? void 0 : MU(sU, HU, XU, DU)) && void 0 !== nU ? nU : {}
        } catch (rU) {
          this.report(rU)
        }
        try {
          var KU, VU;
          AU = uU(null === (KU = (VU = this.options).defaultPlugins) || void 0 === KU ? void 0 : KU.call(VU, sU, HU, XU, DU), vU.plugins)
        } catch (rU) {
          this.report(rU)
        }
        const bU = [vU, ...AU];
        this.owners = bU, this.tickers = bU.filter((UU => void 0 !== UU.rA)), this.renderers = bU.filter((UU => void 0 !== UU.onAfterRender)), this.receivers = bU.filter((UU => void 0 !== UU.onReceivedMessageFromServer)), this.writeAltVeto(bU), this.writeHooks(bU), this.writePublicLobby(sU), this.writeLocalDbId(null !== (pU = null === (aU = this.session) || void 0 === aU ? void 0 : aU.playerDbId) && void 0 !== pU ? pU : null), this.boundId = UU, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(bU, (UU => {
          var pU;
          null === (pU = UU.onCreate) || void 0 === pU || pU.call(UU, this.clientApi)
        }));
        const CU = this.generation;
        setTimeout((() => {
          if (CU !== this.generation) return;
          (0, BU.i)((UU => this.tables.getClientOption(UU))) && MH(this.tables)
        }), 0)
      }
      chunkSlot(UU, pU, aU, EU, cU, XU) {
        const dU = this.chunks.apply(UU, pU, aU, EU, cU, XU);
        "arrived" === dU ? (0, YU.d)() : "reset" === dU && (0, YU.b)()
      }
      entityAdded(UU) {
        var pU;
        this.entityInfo.stale(UU), null === (pU = this.options.replayEntities) || void 0 === pU || pU.entityAdded(UU)
      }
      entityInfoChanged(UU) {
        var pU;
        this.entityInfo.stale(UU), null === (pU = this.options.replayEntities) || void 0 === pU || pU.entityInfoChanged(UU)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const UU = performance.now();
          this.round(this.tickers, wH), (0, XH.e)(performance.now() - UU)
        }
      }
      afterWalk(UU) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const pU = this.options.replayEntities;
        pU && this.guard((() => {
          this.entityInfoWatch.want(Gd, pU.wantsWatch), pU.flush(this.entityInfoWatch.on)
        }));
        const aU = this.api.apiView,
          EU = CU.x.frameMs(aU, 0);
        IH.l.frame(EU, CU.x.heading(aU, 0), CU.x.pitch(aU, 0), IH.f[UU]);
        const cU = (0, XH.m)(UU, EU);
        if (null !== cU) {
          const UU = this.renderFrame;
          this.guard((() => {
            (0, kd.c)().turnDamageIndicators(UU.cameraHeading), (0, kd.c)().turnSoundCues(UU.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(cU)
          })), this.round(this.renderers, (pU => {
            pU.onAfterRender(cU, UU)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== cU)
        } catch (dU) {
          this.report(dU)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const XU = this.ticks;
        this.ticks = 0, (0, XH.k)(XU, UU, cU, this.report)
      }
      entityRemoved(UU) {
        this.live.despawned(UU), this.entityInfo.removed(UU)
      }
      ackEventOverflow() {
        const UU = this.api.apiView,
          pU = CU.x.eventOverflowGen(UU, 0),
          aU = pU - this.overflowGen >>> 0;
        if (0 === aU && !this.resyncOwed) return;
        this.overflowGen = pU;
        const EU = CU.x.eventOverflowMask(UU, 0),
          cU = this.cmd;
        0 === EU || null === cU || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, CU.Ze)(cU, 0, EU);
        const XU = this.options.onEventOverflow;
        0 !== aU && XU && this.guard((() => {
          XU(EU, aU)
        }))
      }
      gameCall(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        if (UU === CU.oc.Director) try {
          return this.scriptedCamera.call(pU, aU, EU, cU, XU, dU)
        } catch (hU) {
          return this.report(hU), CU.ob.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return UU === CU.oc.AltVeto ? CU.l.Allow : 0;
        try {
          return this.callGames(UU, pU, aU, EU, cU, XU, dU, HU)
        } catch (hU) {
          throw (0, bU.h)(hU) && (this.fault = hU), hU
        }
      }
      takeFault() {
        const UU = this.fault;
        return this.fault = void 0, UU
      }
      callGames(UU, pU, aU, EU, cU, XU, dU, HU) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: sU
        } = this.options, hU = String(this.boundId);
        switch (UU) {
          case CU.oc.AltVeto:
          case CU.oc.AltAction: {
            const HU = 0 !== dU,
              [DU, vU, AU] = HU ? [pU, aU, EU] : [void 0, void 0, void 0],
              nU = HU ? sU.nameOfId(cU) : "Air",
              MU = mH(XU);
            if (UU === CU.oc.AltAction) return this.first((UU => {
              var pU;
              return null === (pU = UU.onPlayerAltAction) || void 0 === pU ? void 0 : pU.call(UU, hU, DU, vU, AU, nU, MU)
            })), 0;
            const KU = this.first((UU => {
              var pU;
              return null === (pU = UU.onPlayerAttemptAltAction) || void 0 === pU ? void 0 : pU.call(UU, hU, DU, vU, AU, nU, MU)
            }));
            return "preventAction" === KU ? CU.l.Prevent : "preventPlacement" === KU ? CU.l.PreventPlacement : CU.l.Allow
          }
          case CU.oc.Click: {
            const UU = HU,
              DU = 0 !== (UU & CU.X.Alt),
              vU = 0 !== (UU & CU.X.HasPos),
              AU = vU ? sU.nameOfId(cU) : "Air",
              [nU, MU, KU] = vU ? [pU, aU, EU] : [null, null, null],
              VU = mH(XU),
              bU = 0 !== (UU & CU.X.Up),
              rU = mH(dU);
            if (0 === (UU & CU.X.AttackOnly) && this.first((UU => {
                var pU, aU;
                return bU ? null === (pU = UU.onPlayerClickUp) || void 0 === pU ? void 0 : pU.call(UU, hU, DU, nU, MU, KU, AU, VU) : null === (aU = UU.onPlayerClick) || void 0 === aU ? void 0 : aU.call(UU, hU, DU, nU, MU, KU, AU, VU)
              })), !bU && !DU && null !== rU) {
              const UU = this.clientApi.getPositionView(rU),
                pU = UU ? [UU[0], UU[1], UU[2]] : [0, 0, 0];
              this.first((UU => {
                var aU;
                return null === (aU = UU.onPlayerAttackEntity) || void 0 === aU ? void 0 : aU.call(UU, hU, rU, pU)
              }))
            }
            return 0
          }
          case CU.oc.ChangeBlock: {
            const UU = sU.nameOfId(cU),
              dU = sU.nameOfId(XU);
            return this.first((cU => {
              var XU;
              return null === (XU = cU.onPlayerChangeBlock) || void 0 === XU ? void 0 : XU.call(cU, hU, pU, aU, EU, UU, dU)
            })), 0
          }
          case CU.oc.DropItem: {
            const UU = sU.nameOfId(pU);
            return this.first((pU => {
              var cU;
              return null === (cU = pU.onPlayerDropItem) || void 0 === cU ? void 0 : cU.call(pU, hU, UU, aU, EU)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${UU}`)), 0
        }
      }
      changeBlockFail(UU, pU, aU, EU, cU, XU, dU) {
        const HU = cU === CU.fd ? null : QH.decode(this.api.eventBytes(XU, Math.min(cU, dU)));
        this.failures.push({
          hE: [UU, pU, aU],
          DE: EU,
          vE: HU
        })
      }
      changeBlockFailEnd() {
        const UU = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (pU => {
          var aU;
          null === (aU = pU.onChangeBlockFail) || void 0 === aU || aU.call(pU, UU)
        })), this.Ov("blockChangeRefused", null), this.Ov("EditBoard", {
          pos: null
        }), this.Ov("EditCodeBlock", {
          pos: null,
          canChangePos: null
        }), this.guard((() => {
          od(UU, this.items)
        }))
      }
      inventoryEvent(UU, pU, aU, EU, cU, XU) {
        UU === CU.Ic.ChestOpened ? this.items.chestOpened(aU, EU, cU) : UU !== CU.Ic.Synced && UU !== CU.Ic.ChestClosed && UU !== CU.Ic.ChestRefreshed || this.items.touch(), this.guard((() => {
          gd(UU, pU, [aU, EU, cU], XU)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(UU, pU, aU, EU) {
        this.Ov("shotPlayer", {
          playerId: String(UU),
          damage: pU,
          wasCrit: 0 !== EU,
          distance: aU
        })
      }
      localHurt(UU, pU, aU) {
        if (0 === (aU & VU.ec.Watched)) this.Ov("closeShopOnDamaged", null);
        else if (!(0, GU.g)()) return;
        this.guard((() => {
          sU.n.Ov("damagedByOtherPlayer", {
            dE: null,
            direction: Number.isNaN(pU) ? null : pU,
            VU: UU
          })
        }))
      }
      attackHit(UU, pU, aU, EU, cU) {
        this.guard((() => {
          sU.n.Ov("yourAttackHit", {
            dU: EU,
            screenPos: this.renderFrame.projectDirectionToScreenPos([UU, pU, aU]),
            hitSelf: cU
          })
        }))
      }
      physicsType(UU) {
        this.localPhysicsType = UU, this.Ov("PlayerPhysicsTypeUpdate", UU)
      }
      vehicleEffect(UU, pU, aU, EU, cU) {
        this.guard((() => {
          UU === VU.ke.UPDATE ? (0, SU.h)(pU, {
            icon: aU,
            level: EU,
            displayName: null,
            durationMs: cU
          }) : LU.c.remove(pU)
        }))
      }
      zoomChanged(UU) {
        this.zoom = UU, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Ov("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Ov("showBottomMessage", eH)
      }
      showZoom() {
        const UU = this.scriptedCamera.holdsView();
        !this.zoomUnshown || UU && this.zoomHeld || (this.zoomUnshown = !1, this.Ov("cameraZoomSet", this.zoom)), this.zoomHeld = UU
      }
      gunHit(UU) {
        this.guard((() => {
          const {
            dE: pU,
            sE: aU
          } = (0, FH.b)(PH.u, UU);
          sU.n.Ov("damagedByOtherPlayer", {
            dE: pU,
            direction: aU
          })
        }))
      }
      uiEvent(UU, pU, aU, EU, cU, XU, dU, HU) {
        this.guard((() => {
          wd(UU, pU, [aU, EU, cU], XU, this.items, this.options.tables, (() => QH.decode(this.api.eventBytes(dU, HU))))
        }))
      }
      writeAltVeto(UU) {
        const pU = this.cmd;
        if (!pU) return;
        let aU;
        try {
          aU = Od(UU, this.options.tables)
        } catch (cU) {
          this.onError(cU), aU = {
            mode: CU.De.All,
            roots: []
          }
        }
        if (aU.mode === CU.De.Off && !this.vetoSet) return;
        const EU = new Uint8Array(new Uint32Array(aU.roots).buffer);
        (0, CU.pg)(pU, 0, aU.mode, aU.roots.length, EU) ? this.vetoSet = aU.mode !== CU.De.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(UU) {
        const pU = this.cmd;
        if (!pU) return;
        const aU = gH(UU);
        (0 !== aU || this.hooksSet) && ((0, CU.Cg)(pU, 0, aU) ? this.hooksSet = 0 !== aU : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const UU = this.cmd;
        UU && !this.stopped() && this.customButtons.write(UU)
      }
      writePromptWatch() {
        const UU = this.cmd,
          pU = this.promptWatch;
        pU !== this.promptWatchSent && UU && !this.stopped() && (0, CU.Xg)(UU, 0, kH[pU]) && (this.promptWatchSent = pU)
      }
      writePublicLobby(UU) {
        const pU = this.cmd;
        pU && UU !== this.writtenPublicLobby && ((0, CU.Pg)(pU, 0, UU ? 1 : 0) ? this.writtenPublicLobby = UU : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(UU) {
        const pU = this.cmd;
        pU && ((0, CU.Hg)(pU, 0, null === UU ? 0 : 1, null === UU ? JH : tH.encode(UU)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(UU) {
        const pU = this.generation;
        for (const EU of this.owners) {
          if (pU !== this.generation) break;
          try {
            const pU = UU(EU);
            if (void 0 !== pU) return pU
          } catch (aU) {
            this.report(aU)
          }
        }
      }
      Ov(UU, pU) {
        this.guard((() => {
          sU.n.Ov(UU, pU)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (UU) {
          this.report(UU)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (UU) {
          this.report(UU)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = xU.r.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const UU = this.owners;
        let pU;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (EU) {
          pU = EU
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (EU) {
          pU ??= EU
        }
        this.round(UU, OH, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (EU) {
          pU ??= EU
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (EU) {
          pU ??= EU
        }
        const aU = this.options.onSessionEnd;
        if (aU) try {
          aU()
        } catch (EU) {
          this.onError(EU)
        }
        void 0 !== pU && this.report(pU)
      }
      round(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EU = this.generation;
        for (const XU of UU) {
          if (EU !== this.generation) break;
          try {
            pU(XU)
          } catch (cU) {
            aU ? this.onError(cU) : this.report(cU)
          }
        }
      }
      guard(UU) {
        try {
          UU()
        } catch (pU) {
          this.report(pU)
        }
      }
    }

    function gH(UU) {
      let pU = 0;
      for (const aU of UU) aU.onPlayerAltAction && (pU |= 1 << CU.oc.AltAction), (aU.onPlayerClick || aU.onPlayerClickUp || aU.onPlayerAttackEntity) && (pU |= 1 << CU.oc.Click), aU.onPlayerChangeBlock && (pU |= 1 << CU.oc.ChangeBlock), aU.onPlayerDropItem && (pU |= 1 << CU.oc.DropItem);
      return pU
    }

    function mH(UU) {
      return UU === CU.hd ? null : String(UU)
    }

    function wH(UU) {
      UU.rA(VU.$d)
    }

    function OH(UU) {
      var pU;
      null === (pU = UU.onClose) || void 0 === pU || pU.call(UU)
    }

    function Us(UU) {
      const pU = [],
        aU = Math.min(HH, UU.length);
      for (let cU = 0; cU < aU; cU++) {
        var EU;
        const aU = null === (EU = UU.slot(cU)) || void 0 === EU ? void 0 : EU.typeObj,
          XU = aU ? (0, cH.gunTypeOf)(aU.id) : void 0;
        void 0 !== XU && pU.push(Yc[XU])
      }
      return pU
    }
    const ps = "lavaEnter",
      as = "lavaExit",
      Es = "lavaPop",
      cs = [ps, as, Es];
    const Xs = [...cs, ...gc];
    var ds = aU(14401),
      Hs = aU(40043),
      ss = aU(14390),
      hs = aU(14385);

    function Ds(UU) {
      const pU = (0, Hs.countDecodesAs)(new rc.Howl({
          src: [...(0, ss.u)(UU).src],
          pool: 15,
          preload: !1
        }), "sound"),
        aU = pU.load.bind(pU);
      return pU.load = () => (pU._preload = !0, (0, hs.h)(UU), aU()), pU
    }

    function vs() {
      var UU, pU;
      rc.Howler.volume();
      const aU = rc.Howler;
      null === (UU = aU._autoResume) || void 0 === UU || UU.call(aU), null === (pU = aU._autoSuspend) || void 0 === pU || pU.call(aU)
    }

    function As(UU, pU, aU) {
      const EU = UU.listener;
      if (EU.positionX) ns(EU.positionX, pU, aU, 0), ns(EU.positionY, pU, aU, 1), ns(EU.positionZ, pU, aU, 2), ns(EU.forwardX, pU, aU, 3), ns(EU.forwardY, pU, aU, 4), ns(EU.forwardZ, pU, aU, 5), ns(EU.upX, pU, aU, 6), ns(EU.upY, pU, aU, 7), ns(EU.upZ, pU, aU, 8);
      else {
        let UU = !1;
        for (let EU = 0; EU < 9; EU++) UU ||= pU[EU] !== aU[EU];
        UU && (EU.setPosition(pU[0], pU[1], pU[2]), EU.setOrientation(pU[3], pU[4], pU[5], pU[6], pU[7], pU[8]), aU.set(pU))
      }
    }

    function ns(UU, pU, aU, EU) {
      pU[EU] !== aU[EU] && (UU.value = pU[EU], aU[EU] = pU[EU])
    }
    class Ms {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(UU) {
        this.pose.set(UU);
        const pU = rc.Howler.ctx;
        return !!pU && (pU !== this.watchedCtx && (this.watchedCtx = pU, this.written.fill(Number.NaN), pU.addEventListener("statechange", (() => {
          "running" === pU.state && As(pU, this.pose, this.written)
        }))), "running" === pU.state && As(pU, UU, this.written), !0)
      }
      muffle(UU) {
        (0, Zc.j)(UU)
      }
      muffleSound(UU, pU, aU) {
        lc(UU, pU, aU)
      }
    }
    var Ks = aU(4841);
    class Vs {
      constructor(UU) {
        this.screen = UU, this.hidesHud = !1
      }
      show(UU, pU) {
        this.screen.setFade(UU.colour, UU.alpha), this.screen.setLetterbox(!0 === pU.letterbox, UU.alpha < 1), this.setHudHidden(!0 === pU.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(UU) {
        this.hidesHud !== UU && (this.hidesHud = UU, Hc.e.set({
          isUiHiddenByCamera: UU
        }))
      }
    }
    let bs = null,
      Cs = null;

    function rs() {
      return null === bs && (bs = document.createElement("div"), bs.className = "WasmCameraLayer", bs.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(bs)), bs
    }

    function Ts() {
      return Cs ??= new Vs(new Ks.f(rs)), Cs
    }

    function fs() {
      var UU;
      null === (UU = Cs) || void 0 === UU || UU.clear(), Ws(null)
    }

    function Ws(UU) {
      Hc.e.get("scriptedCameraFacing") !== UU && Hc.e.set({
        scriptedCameraFacing: UU
      })
    }
    var qs = aU(10752),
      ls = aU(10663),
      Rs = aU(44992),
      Fs = aU(45367),
      Ps = aU(7096);

    function Is(UU, pU) {
      throw new Error(`ClientApi.${UU} is not available yet in the wasm client (${pU})`)
    }
    const Zs = Object.entries(CU.lc).reduce(((UU, pU) => {
      let [aU, EU] = pU;
      return UU[EU] = aU, UU
    }), []);

    function xs(UU, pU) {
      var aU;
      return 0 !== ((null !== (aU = UU.itemFlags[pU]) && void 0 !== aU ? aU : 0) & CU.Mc.Stackable)
    }
    const zs = /^(0|[1-9][0-9]*)$/,
      Bs = {
        displayName: (UU, pU) => (0, cH.displayNameOf)(pU),
        description: (UU, pU) => (0, cH.descriptionOf)(pU),
        type: (UU, pU) => (0, cH.itemTypeOf)(pU),
        clipSize: (UU, pU) => (0, cH.clipSizeOf)(pU),
        armourReduction: (UU, pU) => (0, cH.armourReductionOf)(pU),
        dashImpulse: (UU, pU) => (0, cH.dashImpulseOf)(pU),
        scopeType: (UU, pU) => (0, cH.scopeTypeOf)(pU),
        stackable: xs,
        harvestType: (UU, pU) => Zs[UU.blockHarvestTypes[pU]],
        harvestLevel: (UU, pU) => {
          const aU = UU.blockHarvestLevels[pU];
          return aU === CU.Pc ? void 0 : aU
        },
        harvests: (UU, pU) => {
          var aU;
          const EU = null !== (aU = UU.itemHarvests[pU]) && void 0 !== aU ? aU : 0;
          return 0 !== EU ? Zs[EU] : void 0 === (0, cH.harvestsNullLevelOf)(pU) ? void 0 : null
        },
        level: (UU, pU) => {
          var aU, EU;
          const cU = null !== (aU = UU.itemLevels[pU]) && void 0 !== aU ? aU : CU.Pc;
          return cU !== CU.Pc ? cU : null !== (EU = (0, cH.harvestsNullLevelOf)(pU)) && void 0 !== EU ? EU : void 0
        }
      };

    function us(UU, pU, aU) {
      return Ns(new Uint8Array(Math.floor(UU.length / pU)), UU, pU, aU)
    }

    function Ys(UU, pU, aU) {
      return Ns(new Uint16Array(Math.floor(UU.length / pU)), UU, pU, aU)
    }

    function Ns(UU, pU, aU, EU) {
      const cU = new DataView(pU.buffer, pU.byteOffset, pU.byteLength);
      for (let XU = 0; XU < UU.length; XU++) UU[XU] = EU(cU, XU * aU);
      return UU
    }
    class Ls {
      constructor(UU, pU) {
        this.options = pU, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = UU => {
          const pU = this.idOf(UU);
          if (void 0 === pU) throw new Error(`No item is named ${UU}, an item's root`);
          return pU
        };
        const aU = pU => {
            const aU = pU();
            return new Uint8Array(UU.memory().buffer, UU.scratch(), aU).slice()
          },
          EU = (new TextDecoder).decode(aU((() => UU.queries.itemNames()))).split("\n"),
          cU = aU((() => UU.queries.blockProps())),
          XU = aU((() => UU.queries.itemProps()));
        this.props = {
          blockFlags: us(cU, CU.I.BYTES, CU.I.flags),
          blockHarvestTypes: us(cU, CU.I.BYTES, CU.I.harvestType),
          blockHarvestLevels: us(cU, CU.I.BYTES, CU.I.harvestLevel),
          blockAttachedTops: Ys(cU, CU.I.BYTES, CU.I.attachedTop),
          itemFlags: us(XU, CU.Nc.BYTES, CU.Nc.flags),
          itemHarvests: us(XU, CU.Nc.BYTES, CU.Nc.harvests),
          itemLevels: us(XU, CU.Nc.BYTES, CU.Nc.level)
        }, (0, Ps.l)(Object.freeze(EU)), (0, Fs.e)()
      }
      idOf(UU) {
        if ("number" === typeof UU) return void 0 === (0, Ps.h)(UU) ? void 0 : UU;
        const pU = (0, Ps.e)(UU);
        return void 0 === pU && zs.test(UU) ? void 0 === (0, Ps.h)(+UU) ? void 0 : +UU : pU
      }
      getMetaInfo(UU) {
        if (!UU || UU === qs.c) return qs.d;
        const pU = this.idOf(UU);
        if (void 0 === pU) throw new Error(`Item ${UU} not found in registry`);
        return this.metaOf(pU)
      }
      blockRootId(UU) {
        return 0 !== UU && void 0 !== (0, Ps.h)(UU) ? this.metaOf(UU).rootId : UU
      }
      metaOf(UU) {
        return this.metas[UU] ??= (0, ls.h)((0, Ps.h)(UU), UU, this.rootIdOf, (0, cH.rootMetaDescOf)(UU))
      }
      getItemId(UU) {
        if (!UU || UU === qs.c) return 0;
        const pU = this.idOf(UU);
        if (void 0 === pU) throw new Error(`Invalid block name. You sent ${UU}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return pU
      }
      getItemName(UU) {
        if (!UU || UU === qs.c) return qs.c;
        const pU = this.idOf(UU);
        if (void 0 === pU) throw new Error(`Item ${UU} not found in registry`);
        return (0, Ps.h)(pU)
      }
      blockNameToBlockId(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (UU === qs.c) return 0;
        let aU = this.idOf(UU);
        if (void 0 === aU || !this.isBlockId(aU)) {
          const pU = UU.indexOf("|"),
            EU = pU > 0 ? (0, Ps.e)(UU.slice(0, pU)) : void 0;
          aU = void 0 !== EU && this.isBlockId(EU) && (0, cH.rootMetaDescOf)(EU) === UU ? EU : void 0
        }
        if (void 0 !== aU) return aU;
        if (!pU) throw new Error(`Invalid block name. You sent ${UU}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(UU) {
        return UU > 0 && UU < this.props.blockFlags.length
      }
      nameOfId(UU) {
        return 0 !== UU && (0, Ps.h)(UU) || qs.c
      }
      itemType(UU) {
        const pU = UU ? this.idOf(UU) : void 0;
        if (!pU) return null;
        let aU = this.types.get(pU);
        return void 0 === aU && (aU = Object.freeze({
          id: pU,
          name: (0, Ps.h)(pU),
          meta: this.getMetaInfo(pU),
          stackable: xs(this.props, pU),
          type: (0, cH.itemTypeNameOf)(pU),
          clipSize: (0, cH.clipSizeOf)(pU),
          scopeType: (0, cH.scopeTypeOf)(pU),
          showsAimingUi: (0, cH.showsAimingUi)(pU)
        }), this.types.set(pU, aU)), aU
      }
      getItemStat(UU, pU) {
        if (Rs.b.has(pU)) {
          const aU = "minChargeStateToUse" === pU ? this.getMetaInfo(UU).rootName : this.getItemName(UU),
            EU = this.options.get((0, Rs.d)(aU, pU));
          if (null !== EU && void 0 !== EU) return EU
        }
        return this.defaultStat(UU, pU, this.statOf(pU))
      }
      getDisplayName(UU) {
        return this.getItemStat(UU, "displayName")
      }
      getDefaultItemStat(UU, pU) {
        return this.defaultStat(UU, pU, this.statOf(pU))
      }
      statOf(UU) {
        const pU = Bs[UU];
        return void 0 === pU && Is(`getItemStat("${UU}")`, `a table of the stat: the wasm client answers ${Object.keys(Bs).join(", ")}`), pU
      }
      defaultStat(UU, pU, aU) {
        const EU = this.idOf(UU),
          cU = void 0 === EU ? void 0 : aU(this.props, EU);
        return null !== cU && void 0 !== cU || "displayName" !== pU ? cU : this.getItemName(UU)
      }
      getClientOption(UU) {
        return this.options.get(UU)
      }
      getGunStats(UU) {
        return this.getClientOption(`${UU}GunStats`)
      }
      watchClientOption(UU, pU) {
        return this.options.subscribe(UU, pU)
      }
      isSolidBlockId(UU) {
        var pU;
        return 0 !== ((null !== (pU = this.props.blockFlags[UU]) && void 0 !== pU ? pU : 0) & CU.F.Solid)
      }
      isStackableId(UU) {
        return xs(this.props, UU)
      }
      isFluidBlockId(UU) {
        var pU;
        return 0 !== ((null !== (pU = this.props.blockFlags[UU]) && void 0 !== pU ? pU : 0) & CU.F.Fluid)
      }
      canPlaceOverBlockId(UU) {
        var pU;
        return 0 !== ((null !== (pU = this.props.blockFlags[UU]) && void 0 !== pU ? pU : 0) & CU.F.PlaceOver)
      }
      attachedTopOf(UU) {
        var pU;
        return null !== (pU = this.props.blockAttachedTops[UU]) && void 0 !== pU ? pU : 0
      }
      isDroplessBlockId(UU) {
        return (0, cH.dropsNothing)(UU)
      }
    }

    function Gs(UU, pU) {
      const aU = new Map,
        EU = EU => {
          let cU = aU.get(EU);
          if (void 0 === cU) {
            const XU = UU.queries.salvageRecipe(EU),
              dU = new DataView(UU.memory().buffer, UU.scratch(), XU),
              HU = [];
            for (let UU = 0; UU + CU.le.BYTES <= XU; UU += CU.le.BYTES) HU.push(Object.freeze({
              item: pU.nameOfId(CU.le.item(dU, UU)),
              amt: CU.le.amount(dU, UU)
            }));
            cU = 0 === HU.length ? null : Object.freeze(HU), aU.set(EU, cU)
          }
          return cU
        };
      return (UU, aU) => {
        const cU = pU.idOf(UU),
          XU = void 0 === cU ? null : EU(cU);
        if (null === XU || void 0 === aU) return XU;
        const dU = aU <= 0 ? 1 : aU;
        return XU.map((UU => {
          let {
            item: pU,
            amt: aU
          } = UU;
          return {
            item: pU,
            amt: aU * dU
          }
        }))
      }
    }
    var Ss = aU(42865),
      es = aU(1715),
      Qs = aU(40296),
      ts = aU(11045),
      ys = aU(11029),
      ks = aU(43256),
      os = aU(1265),
      gs = aU(6800),
      ms = aU(43811),
      ws = aU(55255);
    const Os = -1,
      Uh = new Uint8Array(0),
      ph = new TextEncoder;

    function ah(UU) {
      if (null === UU) return null;
      const pU = ph.encode(UU);
      return pU.byteLength < VU.fd ? pU : pU.subarray(0, VU.fd - 1)
    }

    function Eh(UU) {
      const pU = UU.reduce(((UU, pU) => {
          var aU;
          return UU + ed.gc + (null !== (aU = null === pU || void 0 === pU ? void 0 : pU.byteLength) && void 0 !== aU ? aU : 0)
        }), 0),
        aU = new Uint8Array(pU),
        EU = new DataView(aU.buffer);
      let cU = 0;
      for (const dU of UU) {
        var XU;
        EU.setUint16(cU, null !== (XU = null === dU || void 0 === dU ? void 0 : dU.byteLength) && void 0 !== XU ? XU : VU.fd, !0), cU += ed.gc, null !== dU && (aU.set(dU, cU), cU += dU.byteLength)
      }
      return aU
    }

    function ch(UU, pU) {
      const aU = Math.cos(pU);
      return [aU * Math.sin(UU), -Math.sin(pU), aU * Math.cos(UU)]
    }
    class Xh {
      constructor(UU) {
        this.deps = UU, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Os, this.keyframesSettled = !1, this.reloadFrom = Os
      }
      reloadKeyframes() {
        var UU, pU;
        this.keyframesVersion = Os, this.reloadFrom = null !== (UU = null === (pU = this.view()) || void 0 === pU ? void 0 : pU.version) && void 0 !== UU ? UU : Os
      }
      setPlayback(UU) {
        const pU = 1 === this.deps.core.Y_(UU);
        return pU && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Os, this.reloadFrom = Os), pU
      }
      async open(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const EU = await this.deps.replay.open(UU, pU, aU);
        return "opening" === EU && (this.reloadKeyframes(), this.deps.recorder.prefetch()), EU
      }
      follow(UU) {
        this.deps.replay.follow(UU)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(UU)), pU)
      }
      setSpeed(UU) {
        this.deps.replay.setSpeed(UU)
      }
      setCameraMode(UU) {
        this.deps.replay.setCameraMode(ws.e.indexOf(UU))
      }
      view() {
        var UU;
        const pU = CU.x.replayViewPtr(this.deps.apiView(), 0);
        if (0 === pU) return this.lastView = null, null;
        const aU = new DataView(this.deps.buffer(), pU, CU.ee.BYTES),
          EU = CU.ee.version(aU, 0),
          cU = this.lastView;
        if (null !== cU && cU.version === EU) return cU;
        const XU = CU.ee.markIn(aU, 0),
          dU = {
            version: EU,
            state: CU.ee.state(aU, 0),
            cameraMode: null !== (UU = ws.e[CU.ee.cameraMode(aU, 0)]) && void 0 !== UU ? UU : "recording",
            rA: CU.ee.rA(aU, 0),
            totalTicks: CU.ee.totalTicks(aU, 0),
            speed: CU.ee.speed(aU, 0),
            mark: XU === CU.ae ? null : {
              inTick: XU,
              outTick: CU.ee.markOut(aU, 0)
            },
            editVersion: CU.ee.editVersion(aU, 0)
          };
        return this.lastView = dU, dU
      }
      keyframes() {
        const UU = this.view();
        if (null === UU) return [];
        UU.version !== this.reloadFrom && (this.reloadFrom = Os);
        const pU = this.reloadFrom === Os && UU.state !== VU.Md.Cropping && UU.state !== VU.Md.None,
          aU = pU ? UU.editVersion : UU.version;
        if (aU === this.keyframesVersion && pU === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: EU
        } = this.deps, cU = EU.U_(), XU = EU.zM(), dU = [];
        if (0 !== XU && cU > 0) {
          const UU = new DataView(this.deps.buffer(), XU, cU * VU.Qc);
          for (let pU = 0; pU < cU; pU++) {
            const aU = pU * VU.Qc,
              EU = pU => UU.getFloat64(aU + pU, !0);
            dU.push({
              rA: UU.getUint32(aU + VU.bd, !0),
              position: [EU(VU._c), EU(VU._c + 8), EU(VU._c + 16)],
              direction: [EU(VU.Uc), EU(VU.Uc + 8), EU(VU.Uc + 16)],
              easing: [EU(VU.Xc), EU(VU.Xc + 8), EU(VU.Xc + 16), EU(VU.Xc + 24)]
            })
          }
        }
        return this.keyframesVersion = aU, this.keyframesSettled = pU, this.lastKeyframes = dU, dU
      }
      addKeyframe() {
        const UU = this.deps.apiView(),
          pU = [CU.x.eye(UU, 0, 0), CU.x.eye(UU, 0, 1), CU.x.eye(UU, 0, 2)];
        return this.deps.replay.addKeyframe(pU, ch(CU.x.heading(UU, 0), CU.x.pitch(UU, 0)))
      }
      setKeyframe(UU) {
        return this.deps.replay.setKeyframe(UU.rA, Float64Array.from([...UU.position, ...UU.direction, ...UU.easing]))
      }
      moveKeyframe(UU, pU) {
        return this.deps.replay.moveKeyframe(UU, pU)
      }
      deleteKeyframes(UU, pU) {
        return this.deps.replay.deleteKeyframes(UU, pU)
      }
      setMark(UU) {
        var pU, aU;
        return this.deps.replay.setMark(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.inTick) && void 0 !== pU ? pU : -1, null !== (aU = null === UU || void 0 === UU ? void 0 : UU.outTick) && void 0 !== aU ? aU : -1)
      }
      crop(UU, pU) {
        const aU = this.deps.replay.crop(UU, pU);
        return aU && this.reloadKeyframes(), aU
      }
      save(UU) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(UU)
      }
      recorderControl(UU) {
        this.deps.recorder.control(UU)
      }
      recorderPrefs(UU, pU) {
        this.deps.recorder.prefs(UU, pU)
      }
      recorderOption(UU, pU) {
        const aU = this.deps.cmd();
        return null !== aU && (0, CU._f)(aU, 0, UU, null === pU ? Uh : ph.encode(pU))
      }
      recordFlyingText(UU, pU, aU, EU) {
        const cU = this.deps.cmd(),
          XU = Math.max(0, Math.min(4294967295, Math.round(EU)));
        return null !== cU && (0, CU.Yf)(cU, 0, pU, aU, XU, ph.encode(UU))
      }
      recordPlayerKilled(UU, pU, aU, EU) {
        const cU = this.deps.cmd();
        return null !== cU && (0, CU.cg)(cU, 0, UU, pU, Math.max(0, aU), ph.encode(EU))
      }
      recordKillfeed(UU, pU, aU) {
        var EU, cU;
        const XU = this.deps.cmd(),
          dU = Eh([ah(UU.name), ah(UU.colour), ah(pU.name), ah(pU.colour), ah(aU)]);
        return null !== XU && (0, CU.Zf)(XU, 0, null !== (EU = UU.id) && void 0 !== EU ? EU : CU.id, null !== (cU = pU.id) && void 0 !== cU ? cU : CU.id, dU)
      }
      recorderSession(UU, pU) {
        this.deps.recorder.session({
          session: pU,
          lobbyType: UU.lobbyType,
          game: UU.gameNameWithVariation,
          lobby: UU.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.I9()
      }
      filePartDone(UU, pU) {
        this.deps.recorder.filePartDone(UU, pU)
      }
      fileDone(UU) {
        this.deps.recorder.fileDone(UU)
      }
    }
    var dh = aU(2766),
      Hh = aU(55260),
      sh = aU(1163);
    class hh {
      constructor(UU, pU) {
        this.capturing = UU, this.maxItems = pU, this.items = [], this.ticks = 0, this.clipTicks = (sh.i + 5) * VU.de, this.saved = new Map, this.failedNow = null
      }
      add(UU) {
        const {
          clipping: pU,
          recording: aU
        } = this.capturing();
        (pU || aU) && (this.items.push(UU(this.ticks)), aU || (this.items = this.inClip()), this.items.length > 2 * this.maxItems && (this.items = this.items.slice(-this.maxItems)))
      }
      inClip() {
        return this.items.filter((UU => {
          let {
            rA: pU
          } = UU;
          return pU >= this.ticks - this.clipTicks
        }))
      }
      setClipSeconds(UU) {
        this.clipTicks = (UU + 5) * VU.de
      }
      ran(UU) {
        var pU;
        (this.ticks += UU, null !== this.failedNow) && (null === (pU = this.saved.get(this.failedNow)) || void 0 === pU || pU.pop(), this.failedNow = null)
      }
      started() {
        this.items = []
      }
      took(UU) {
        var pU;
        const aU = UU === VU.Gd.Clip ? this.inClip() : this.items;
        if (this.items = [], this.failedNow === UU) return void(this.failedNow = null);
        const EU = null !== (pU = this.saved.get(UU)) && void 0 !== pU ? pU : [];
        EU.push({
          items: aU,
          lastTick: this.ticks
        }), this.saved.set(UU, EU)
      }
      takeSaved(UU) {
        var pU, aU;
        return null !== (pU = null === (aU = this.saved.get(UU)) || void 0 === aU ? void 0 : aU.shift()) && void 0 !== pU ? pU : {
          items: [],
          lastTick: 0
        }
      }
      keepOnly(UU) {
        this.items = this.items.filter(UU);
        for (const pU of [...this.saved.values()].flat()) pU.items = pU.items.filter(UU)
      }
      failed(UU, pU) {
        var aU;
        pU ? null === (aU = this.saved.get(UU)) || void 0 === aU || aU.shift() : this.failedNow = UU
      }
      stopped() {
        this.items = [], this.saved.clear(), this.failedNow = null
      }
    }
    class Dh {
      constructor(UU) {
        this.capture = void 0, this.included = !1, this.stops = void 0, this.capture = new hh(UU, Hh.c), this.stops = [(0, sU.o)("chatLineShown", (UU => {
          this.add(UU)
        })), (0, sU.o)("chatRemoved", (UU => {
          this.capture.keepOnly((pU => {
            let {
              ids: aU
            } = pU;
            return !aU.includes(UU)
          }))
        }))]
      }
      setIncluded(UU) {
        this.included = UU, UU || this.capture.keepOnly((() => !1))
      }
      add(UU) {
        let {
          serverChatMsgId: pU,
          worldCodeLineId: aU,
          content: EU,
          fromPlayer: cU
        } = UU;
        this.included && this.capture.add((UU => ({
          rA: UU,
          ids: [pU, aU],
          segments: (0, Hh.e)(EU, dh.c.shown),
          fromPlayer: cU
        })))
      }
      withChat(UU, pU) {
        const {
          items: aU,
          lastTick: EU
        } = this.capture.takeSaved(UU);
        return (0, Hh.j)(pU, aU, EU)
      }
      dispose() {
        for (const UU of this.stops) UU()
      }
    }
    var vh = aU(55274);
    class Ah {
      constructor(UU) {
        this.capture = void 0, this.stops = void 0, this.capture = new hh(UU, vh.e);
        const pU = (UU, pU) => {
          this.add({
            type: "hit",
            dU: UU,
            screenPos: null !== pU && void 0 !== pU ? pU : null
          })
        };
        this.stops = [(0, sU.o)("localGunHitmarker", (UU => {
          let {
            dU: aU
          } = UU;
          pU(aU, void 0)
        })), (0, sU.o)("yourAttackHit", (UU => {
          let {
            dU: aU,
            screenPos: EU
          } = UU;
          pU(aU, Hc.e.get("isTouchScreen") ? EU : void 0)
        })), (0, sU.o)("sendHitmarker", (UU => {
          let {
            dU: aU,
            screenPos: EU
          } = UU;
          pU(aU, EU)
        })), (0, sU.o)("damagedByOtherPlayer", (UU => {
          let {
            direction: pU
          } = UU;
          this.add({
            type: "damage",
            direction: pU
          })
        }))]
      }
      add(UU) {
        this.capture.add((pU => ({
          rA: pU,
          mark: UU
        })))
      }
      withMarks(UU, pU) {
        const {
          items: aU,
          lastTick: EU
        } = this.capture.takeSaved(UU);
        return (0, vh.j)(pU, aU, EU)
      }
      dispose() {
        for (const UU of this.stops) UU()
      }
    }
    const nh = -2147483648;
    class Mh {
      constructor(UU) {
        var pU;
        this.deps = UU, this.state = EH.e, this.recordingSince = null, this.replayModeOn = !0, this.clipTickPending = !1, this.now = void 0, this.marks = new Ah((() => this.state)), this.chat = new Dh((() => this.state)), this.captures = [this.marks.capture, this.chat.capture], this.heldOptions = new Map, this.now = null !== (pU = UU.now) && void 0 !== pU ? pU : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var UU, pU, aU;
        return null === (UU = null === (pU = (aU = this.deps).live) || void 0 === pU ? void 0 : pU.call(aU)) || void 0 === UU || UU
      }
      activated(UU) {
        var pU, aU;
        this.live && (this.viewerShown(!0 === (null === (pU = (aU = this.deps).viewerOpen) || void 0 === pU ? void 0 : pU.call(aU))), this.deps.client.recorderSession(UU, (0, ws.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var UU, pU;
        this.live && (this.state.recording || !0 !== (null === (UU = (pU = this.deps).viewerOpen) || void 0 === UU ? void 0 : UU.call(pU))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(VU.wd.ToggleRecording)) : this.deps.notify(ys.b.appCantSave) : this.deps.notify(ys.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(VU.wd.SaveClip) : this.deps.notify(ys.b.appCantSave) : this.deps.notify(ys.b.clippingNotOn)
      }
      viewerShown(UU) {
        this.live && this.deps.client.recorderControl(UU ? VU.wd.ViewerOpened : VU.wd.ViewerClosed)
      }
      setReplayMode(UU) {
        UU !== this.replayModeOn && (this.replayModeOn = UU, this.stopWhereOff())
      }
      stopWhereOff() {
        !this.replayModeOn && this.state.recording && this.live && this.deps.client.recorderControl(VU.wd.ToggleRecording)
      }
      setIncludeChat(UU) {
        this.chat.setIncluded(UU)
      }
      setPrefs(UU, pU) {
        for (const aU of this.captures) aU.setClipSeconds(pU);
        if (this.live) {
          const aU = UU && this.replayModeOn && this.deps.canDownload();
          aU && this.releaseOptions(), this.deps.client.recorderPrefs(aU, pU)
        }
      }
      setAllOptions(UU) {
        var pU;
        this.live && (null === (pU = this.heldOptions) || void 0 === pU || pU.clear(), UU.forEach(((UU, pU) => {
          this.sendOption(pU, UU)
        })))
      }
      setOption(UU, pU) {
        this.live && (this.heldOptions ? this.heldOptions.set(UU, pU) : this.sendOption(UU, pU))
      }
      releaseOptions() {
        const UU = this.heldOptions;
        if (UU) {
          this.heldOptions = null;
          for (const [pU, aU] of UU) this.sendOption(pU, aU)
        }
      }
      sendOption(UU, pU) {
        var aU;
        this.deps.client.recorderOption(UU, void 0 === pU || null === pU ? null : null !== (aU = JSON.stringify(pU)) && void 0 !== aU ? aU : null)
      }
      recordFlyingText(UU, pU, aU, EU) {
        this.live && this.deps.client.recordFlyingText(UU, pU, aU, EU)
      }
      recordPlayerKilled(UU, pU, aU, EU) {
        this.live && this.deps.client.recordPlayerKilled(UU, pU, aU, EU)
      }
      recordKillfeed(UU, pU, aU) {
        this.live && this.deps.client.recordKillfeed(UU, pU, aU)
      }
      rA(UU) {
        for (const aU of this.captures) aU.ran(UU);
        let pU = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, pU = {
            ...pU,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const UU = Math.floor((this.now() - this.recordingSince) / 1e3);
          UU !== pU.seconds && (pU = {
            ...pU,
            seconds: UU
          })
        }
        this.set(pU)
      }
      onEvent(UU) {
        var pU, aU;
        const {
          notify: EU
        } = this.deps, cU = ys.b;
        switch (UU.what) {
          case VU.vd.RecordingStarted:
            this.recordingSince = this.now(), this.captureStarted(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), EU(cU.recordingStarted), this.stopWhereOff();
            break;
          case VU.vd.RecordingStopped:
            this.stopRecording(), this.captured(VU.Gd.Recording), this.deps.canDownload() && EU(cU.recordingStopped), this.saveState(VU.Gd.Recording, "saving");
            break;
          case VU.vd.RecordingDiscarded:
            this.stopRecording(), EU(cU.recordingDiscarded);
            break;
          case VU.vd.RecordingTurnedOff:
            this.stopRecording(), EU(cU.recordingTurnedOff);
            break;
          case VU.vd.LimitReached:
            this.deps.canDownload() && EU(cU.limitReached);
            break;
          case VU.vd.ClipSaved:
            this.captured(VU.Gd.Clip), this.saveState(VU.Gd.Clip, "saving");
            break;
          case VU.vd.ClipEmpty:
            EU(cU.clipEmpty);
            break;
          case VU.vd.ClippingNotOn:
            EU(cU.clippingNotOn);
            break;
          case VU.vd.Disallowed:
            EU(cU.disallowed);
            break;
          case VU.vd.ClippingOn:
            this.clipTickPending = !0, this.captureStarted(), this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case VU.vd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case VU.vd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case VU.vd.SaveBusy:
            null === (pU = (aU = this.deps).onSaveState) || void 0 === pU || pU.call(aU, UU.kind, "busy"), EU(cU.saveBusy);
            break;
          case VU.vd.CloseViewerFirst:
            EU(cU.closeViewerFirst)
        }
      }
      fileReady(UU, pU) {
        const aU = this.marks.withMarks(UU, this.chat.withChat(UU, pU));
        if (!this.deps.canDownload()) return this.saveState(UU, "failed"), void this.deps.notify(ys.b.appCantSave);
        this.deps.download(aU), this.saveState(UU, "done"), this.deps.notify(UU === VU.Gd.Clip ? ys.b.clipSaved : ys.b.recordingSaved)
      }
      failed(UU, pU) {
        for (const aU of this.captures) aU.failed(UU, pU);
        this.saveState(UU, "failed"), this.deps.notify(UU === VU.Gd.Clip ? ys.b.clipFailed : ys.b.recordingFailed)
      }
      dispose() {
        this.marks.dispose(), this.chat.dispose()
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1;
        for (const UU of this.captures) UU.stopped();
        this.set(EH.e)
      }
      captureStarted() {
        for (const UU of this.captures) UU.started()
      }
      captured(UU) {
        for (const pU of this.captures) pU.took(UU)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(UU, pU) {
        var aU, EU;
        null === (aU = (EU = this.deps).onSaveState) || void 0 === aU || aU.call(EU, UU, pU)
      }
      set(UU) {
        UU !== this.state && (this.state = UU, this.deps.onState(UU))
      }
    }
    const Kh = new TextDecoder;

    function Vh(UU, pU, aU, EU) {
      switch (pU) {
        case VU.Kd.Cleared:
          return 0 === EU ? null : void 0;
        case VU.Kd.Text:
          return Kh.decode(new Uint8Array(UU.buffer, UU.byteOffset + aU, EU));
        case VU.Kd.Int:
          return EU === Int32Array.BYTES_PER_ELEMENT ? UU.getInt32(aU, !0) : void 0;
        case VU.Kd.Double:
          return EU === Float64Array.BYTES_PER_ELEMENT ? UU.getFloat64(aU, !0) : void 0;
        default:
          return
      }
    }

    function bh(UU, pU, aU, EU) {
      const cU = [];
      for (let XU = 0; XU < EU; XU++) {
        if (pU + ed.gc > aU) return null;
        const EU = UU.getUint16(pU, !0);
        if (pU += ed.gc, EU !== VU.fd) {
          if (pU + EU > aU) return null;
          cU.push(Kh.decode(new Uint8Array(UU.buffer, UU.byteOffset + pU, EU))), pU += EU
        } else cU.push(null)
      }
      return pU === aU ? cU : null
    }

    function Ch(UU, pU, aU, EU, cU, XU, dU) {
      const HU = XU + dU;
      switch (pU) {
        case VU.Ld.FlyingText: {
          const dU = bh(UU, XU, HU, 1);
          return null !== dU && null !== dU[0] ? {
            what: pU,
            dp: aU,
            Xp: EU,
            angle: cU,
            contentJson: dU[0]
          } : null
        }
        case VU.Ld.PlayerKilled: {
          const EU = bh(UU, XU, HU, 3);
          return EU ? {
            what: pU,
            killstreak: aU,
            dead: EU[0],
            killer: EU[1],
            withItem: EU[2]
          } : null
        }
        case VU.Ld.Killfeed: {
          const aU = bh(UU, XU, HU, 7);
          return aU ? {
            what: pU,
            killerId: aU[0],
            killerName: aU[1],
            killerColour: aU[2],
            victimId: aU[3],
            victimName: aU[4],
            victimColour: aU[5],
            withItem: aU[6]
          } : null
        }
        default:
          return null
      }
    }

    function rh(UU, pU) {
      let aU = new DataView(new ArrayBuffer(0)),
        EU = !0;
      const cU = {
        replayFailed: (pU, aU, EU) => {
          UU.replayFailed({
            reason: pU,
            code: aU,
            version: EU
          })
        },
        replayOption: (pU, cU, XU, dU) => {
          const HU = Vh(aU, cU, XU, dU);
          void 0 !== HU ? UU.replayOption({
            key: pU,
            value: HU
          }) : EU = !1
        },
        replayUiEvent: (pU, cU, XU, dU, HU, sU) => {
          const hU = Ch(aU, pU, cU, XU, dU, HU, sU);
          null !== hU ? UU.replayUiEvent(hU) : EU = !1
        },
        replayFilePart: (aU, cU, XU, dU) => {
          const HU = pU();
          XU + dU > HU.byteLength ? EU = !1 : UU.filePart(aU, cU, new Uint8Array(HU, XU, dU).slice())
        },
        replayFileReady: (pU, aU, EU, cU) => {
          UU.fileReady({
            save: pU,
            kind: aU,
            parts: EU,
            bytes: cU
          })
        },
        recorderEvent: (pU, aU, EU) => {
          UU.recorderEvent({
            what: pU,
            kind: aU,
            save: EU
          })
        },
        replayOpened: (pU, EU, cU) => {
          UU.replayOpened(Kh.decode(new Uint8Array(aU.buffer, aU.byteOffset + EU, cU)))
        }
      };
      return (UU, pU, XU, dU) => !(UU < VU.nb.ReplayFailed || UU > VU.nb.RecorderEvent) && (aU = pU, EU = !0, (0, CU.Je)(UU, pU, XU, dU, cU) && EU)
    }

    function Th(UU, pU) {
      return {
        onReplayEvent: rh(UU, pU)
      }
    }

    function fh(UU) {
      let pU = null;
      const aU = rh(UU, (() => {
        if (null === pU) throw new Error("a recorder event read outside recorderEventReader's call");
        return pU.buffer
      }));
      return (UU, EU) => {
        pU = EU;
        try {
          Wh(UU, aU)
        } finally {
          pU = null
        }
      }
    }

    function Wh(UU, pU) {
      const aU = UU.slice(),
        EU = new DataView(aU.buffer);
      for (let cU = 0; cU < aU.byteLength;) {
        if (cU + VU.lb > aU.byteLength) throw new Error(`the recorder module's events end mid-head at ${cU}`);
        const UU = EU.getUint32(cU, !0),
          XU = 65535 & UU,
          dU = UU >>> 16,
          HU = cU + VU.lb;
        if (HU + dU > aU.byteLength || !pU(XU, EU, HU, dU)) throw new Error(`the recorder module wrote a malformed event ${XU} (${dU} bytes) at ${cU}`);
        cU = HU + (0, VU.$e)(dU)
      }
    }
    class qh {
      constructor(UU, pU) {
        this.acks = UU, this.handlers = pU, this.parts = new Map
      }
      onPart(UU, pU, aU) {
        let EU = this.parts.get(UU);
        EU || (EU = [], this.parts.set(UU, EU)), EU[pU] = aU, this.acks.filePartDone(UU, pU)
      }
      onReady(UU) {
        var pU;
        const aU = null !== (pU = this.parts.get(UU.save)) && void 0 !== pU ? pU : [];
        this.parts.delete(UU.save);
        const EU = lh(aU, UU.parts, UU.bytes);
        this.acks.fileDone(UU.save), null === EU ? this.handlers.fileIncomplete(UU.save, UU.kind) : this.handlers.fileReady(UU.save, UU.kind, EU)
      }
      onDiscarded(UU) {
        this.parts.delete(UU)
      }
    }

    function lh(UU, pU, aU) {
      if (UU.length !== pU) return null;
      let EU = 0;
      for (let dU = 0; dU < pU; dU++) {
        if (void 0 === UU[dU]) return null;
        EU += UU[dU].byteLength
      }
      if (EU !== aU) return null;
      if (1 === pU) return UU[0];
      const cU = new Uint8Array(aU);
      let XU = 0;
      for (const dU of UU) cU.set(dU, XU), XU += dU.byteLength;
      return cU
    }

    function Rh() {
      return aU.e(86).then((() => aU(66527)))
    }
    class Fh {
      constructor(UU) {
        var pU;
        this.deps = UU, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: aU
        } = UU;
        this.recorder = new Mh({
          client: aU,
          live: () => {
            var UU;
            return !0 !== (null === (UU = this.viewer) || void 0 === UU ? void 0 : UU.inPlayback)
          },
          viewerOpen: UU.viewerOpen,
          notify: UU.notify,
          download: pU => {
            var aU;
            null === (aU = UU.download) || void 0 === aU || aU.call(UU, pU)
          },
          canDownload: null !== (pU = UU.canDownload) && void 0 !== pU ? pU : () => !0,
          onState: UU.onRecorderState,
          onSaveState: UU.onSaveState
        }), this.parts = new qh(aU, {
          fileReady: (UU, pU, aU) => {
            var EU;
            pU === VU.Gd.Edited ? null === (EU = this.viewer) || void 0 === EU || EU.saveDone(aU) : this.recorder.fileReady(pU, aU)
          },
          fileIncomplete: (UU, pU) => {
            this.saveFailed(pU, !0)
          }
        });
        let EU = !1;
        const cU = {
          replayFailed: UU => {
            var pU;
            null === (pU = this.viewer) || void 0 === pU || pU.onFailed(UU)
          },
          replayOption: pU => {
            var aU;
            null === (aU = UU.onReplayOption) || void 0 === aU || aU.call(UU, pU)
          },
          replayUiEvent: pU => {
            var aU;
            null === (aU = UU.onReplayUiEvent) || void 0 === aU || aU.call(UU, pU)
          },
          filePart: (UU, pU, aU) => {
            this.parts.onPart(UU, pU, aU)
          },
          fileReady: UU => {
            this.parts.onReady(UU)
          },
          replayOpened: pU => {
            var aU;
            null === (aU = UU.onReplayOpened) || void 0 === aU || aU.call(UU, pU)
          },
          recorderEvent: UU => {
            var pU;
            switch (UU.what) {
              case VU.vd.FileDiscarded:
                this.parts.onDiscarded(UU.save), EU = !0;
                break;
              case VU.vd.SaveFailed:
                this.saveFailed(UU.kind, EU), EU = !1;
                break;
              case VU.vd.SaveBusy:
                if (null !== (pU = this.viewer) && void 0 !== pU && pU.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(UU);
                break;
              default:
                this.recorder.onEvent(UU)
            }
          }
        };
        this.sink = Th(cU, UU.buffer), this.recorderEvents = fh(cU)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var UU;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (UU = this.deps.loadViewer) && void 0 !== UU ? UU : Rh)().catch((UU => {
          throw this.viewerChunk = null, UU
        })), this.viewerChunk.then((UU => (this.viewer ??= new UU.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var UU, pU;
            null === (UU = (pU = this.deps).onViewerChange) || void 0 === UU || UU.call(pU)
          }
        }), this.viewer))))
      }
      activated(UU) {
        this.recorder.activated(UU)
      }
      afterFrame(UU) {
        try {
          UU > 0 && this.recorder.rA(UU)
        } finally {
          var pU;
          null === (pU = this.viewer) || void 0 === pU || pU.afterFrame()
        }
      }
      end() {
        var UU;
        this.recorder.dispose(), null === (UU = this.viewer) || void 0 === UU || UU.end()
      }
      saveFailed(UU, pU) {
        var aU;
        UU === VU.Gd.Edited ? null === (aU = this.viewer) || void 0 === aU || aU.saveFailed(!1) : this.recorder.failed(UU, pU)
      }
    }
    var Ph = aU(44945),
      Ih = aU(44963),
      Zh = aU(8678),
      xh = aU(45183);
    class zh {
      constructor(UU) {
        this.deps = UU, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(UU, pU) {
        if (!this.deps.live() || 0 === UU && 0 === pU) return;
        const aU = (0, Sa.r)(0, performance.now()),
          EU = this.deps.dragScale();
        (0, xh.g)((() => {
          (0, Sa.v)(VU.Mb.MouseDown, 0, 0, 0, aU), (0, Sa.v)(VU.Mb.MouseMove, 0, UU * EU, pU * EU, 0), (0, Sa.v)(VU.Mb.MouseUp, 0, 0, 0, aU)
        }))
      }
      move(UU) {
        var pU, aU;
        this.analogue[0] = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.x) && void 0 !== pU ? pU : 0, this.analogue[1] = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.y) && void 0 !== aU ? aU : 0, this.send()
      }
      holdVertical(UU, pU) {
        const aU = "freeCamUp" === UU ? CU.ac.Up : CU.ac.Down;
        this.keys = pU ? this.keys | aU : this.keys & ~aU, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const UU = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== UU && !(0, CU.bf)(UU, 0, this.analogue, this.keys)
      }
    }
    var Bh = aU(7357),
      uh = aU(1193),
      Yh = aU(106),
      Nh = aU(14060),
      Lh = aU(40243),
      Gh = aU(13999),
      Sh = aU(6684);

    function ih() {
      const UU = Hc.e.get("clientEscMenuOptions"),
        pU = (0, uh.u)(UU);
      return {
        mouse: (0, Yh.isMobile)() ? pU : UU.mouseSensitivity,
        touch: pU,
        fovPercent: (0, uh.o)(UU)
      }
    }

    function jh() {
      const UU = (0, Nh.b)(),
        pU = ih().mouse;
      return pU > 0 ? UU / pU : 1
    }

    function eh() {
      const UU = Hc.e.get("clientEscMenuOptions");
      return {
        nametagsHidden: Hc.e.get("areNametagsHidden"),
        crouchToggle: UU.crouchIsToggle,
        bhopDisabled: UU.disableBunnyHopping,
        disableBobbing: UU.disableBobbing,
        ezTowering: UU.ezTowering,
        ezBridging: UU.ezBridging,
        showChunkBorders: UU.showChunkBorders,
        touchWalk: !(0, Gh.e)(),
        edgeGuard: UU.touchEdgeGuard,
        nametagCutDistance: (0, Lh.h)(),
        plainOthers: (0, Sh.k)()
      }
    }

    function Qh(UU) {
      const pU = () => {
        UU.setSoundPrefs(Hc.e.get("soundVolume"), Hc.e.get("soundOnFromAd"))
      };
      let aU = null;
      const EU = () => {
        const {
          showFog: pU,
          enableLighting: EU,
          fogChunkDistance: cU,
          chunkFadeIn: XU
        } = Hc.e.get("clientEscMenuOptions"), dU = {
          showFog: pU,
          lighting: EU,
          fogChunks: cU,
          chunkFade: XU,
          cellLight: (0, Bh.m)("cellLight") ? (0, Bh.m)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        aU && (0, VU.Ne)(aU) === (0, VU.Ne)(dU) && aU.fogChunks === cU || (aU = dU, UU.setEnvPrefs(aU))
      };
      let cU = null;
      const XU = () => {
        const pU = eh();
        (0, dU.pd)(cU, pU) || (cU = pU, UU.setUiPrefs(pU))
      };
      let HU = null;
      const hU = () => {
        const pU = ih();
        (0, dU.pd)(HU, pU) || (HU = pU, UU.setLookPrefs(pU))
      };
      pU(), EU(), XU(), hU();
      const DU = [(0, sU.o)("appManagerUpdated|soundVolume", pU), (0, sU.o)("appManagerUpdated|soundOnFromAd", pU), (0, sU.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        EU(), XU(), hU()
      })), (0, sU.o)(Gh.b, XU), (0, sU.o)("appManagerUpdated|enabledDebugFeatures", EU), (0, sU.o)("appManagerUpdated|areNametagsHidden", XU), (0, sU.o)("appManagerUpdated|showDistantNametags", XU), (0, uh.v)(hU)];
      return () => {
        for (const UU of DU) UU()
      }
    }
    var th = aU(45147),
      Jh = aU(45155);
    var yh = (0, Jh.c)("lend"),
      kh = (0, Jh.c)("starting"),
      oh = (0, Jh.c)("generation"),
      gh = (0, Jh.c)("end");
    class mh {
      constructor(UU) {
        this.deps = UU, Object.defineProperty(this, gh, {
          value: wh
        }), Object.defineProperty(this, yh, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kh, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, oh, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, th.b)(this, yh)[yh] || (0, th.b)(this, kh)[kh]
      }
      async start(UU) {
        if (this.active) return "busy";
        const pU = (0, th.b)(this, oh)[oh];
        (0, th.b)(this, kh)[kh] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, th.b)(this, kh)[kh] = !1
        }
        if (pU !== (0, th.b)(this, oh)[oh]) return "refused";
        const aU = this.deps.beginSave();
        if (!aU) return "refused";
        const EU = Number(BigInt.asUintN(32, UU)),
          cU = Number(BigInt.asUintN(32, UU >> 32n));
        let XU = "refused";
        return this.deps.recorderCall(((UU, pU) => {
          const dU = aU.editState,
            HU = UU.stage(dU.length);
          0 !== HU ? (new Uint8Array(pU.buffer, HU, dU.length).set(dU), UU.zUU(aU.headLen, EU, cU) && (XU = "sealing")) : XU = "tooLarge"
        }), !0), "sealing" !== XU ? (aU.end(), XU) : ((0, th.b)(this, yh)[yh] = aU, "sealing")
      }
      beforeRecorderStep() {
        const UU = (0, th.b)(this, yh)[yh];
        if (!UU) return null;
        let pU = -1,
          aU = 0;
        if (!this.deps.recorderCall((UU => {
            pU = UU.BUU(), pU > 0 && (aU = UU.uUU())
          }))) return (0, th.b)(this, gh)[gh](UU, "stopped");
        if (pU < 0) return (0, th.b)(this, gh)[gh](UU, "read");
        if (0 === pU) return null;
        const EU = UU.head(aU, pU);
        let cU = !1;
        if (EU && this.deps.recorderCall(((UU, aU) => {
            const XU = UU.stage(pU);
            0 !== XU && (new Uint8Array(aU.buffer, XU, pU).set(EU), cU = !0)
          }), !0), cU) return null;
        const XU = UU.givenUp();
        this.deps.recorderCall((UU => {
          UU.YUU()
        }));
        const dU = (0, th.b)(this, gh)[gh](UU, XU ? "givenUp" : "stopped");
        return XU && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), dU
      }
      stop() {
        (0, th.b)(this, oh)[oh]++;
        const UU = (0, th.b)(this, yh)[yh];
        UU && (this.deps.recorderCall((UU => {
          UU.YUU()
        })), (0, th.b)(this, gh)[gh](UU, "stopped"))
      }
    }

    function wh(UU, pU) {
      return (0, th.b)(this, yh)[yh] = null, UU.end(), pU
    }

    function Oh(UU, pU) {
      const aU = new Uint8Array(4),
        EU = new DataView(aU.buffer);
      return EU.setUint8(0, UU ? 1 : 0), EU.setUint16(2, Math.max(0, Math.min(65535, Math.round(pU))), !0), aU
    }

    function UD(UU) {
      return new Uint8Array([UU, 0, 0, 0])
    }

    function pD(UU, pU) {
      const aU = new Uint8Array(8),
        EU = new DataView(aU.buffer);
      return EU.setUint32(0, UU, !0), EU.setUint32(4, pU, !0), aU
    }

    function aD(UU) {
      const pU = new Uint8Array(4);
      return new DataView(pU.buffer).setUint32(0, UU, !0), pU
    }

    function ED(UU) {
      const pU = new TextEncoder,
        aU = pU.encode(UU.game).subarray(0, 65535),
        EU = pU.encode(UU.lobby).subarray(0, 65535),
        cU = new Uint8Array(22 + aU.length + 2 + EU.length),
        XU = new DataView(cU.buffer);
      XU.setFloat64(0, UU.unixMs, !0), XU.setBigUint64(8, BigInt.asUintN(64, UU.session), !0), XU.setUint8(16, UU.lobbyType);
      let dU = 20;
      for (const HU of [aU, EU]) XU.setUint16(dU, HU.length, !0), cU.set(HU, dU + 2), dU += 2 + HU.length;
      return cU
    }

    function cD(UU) {
      return 16777216 + 314572.8 * Math.max(0, UU)
    }
    let XD = null;
    async function dD(UU) {
      const pU = UU.loadInFlight();
      if (pU && await pU.catch((() => {})), UU.trapped()) return "trapped";
      if (UU.busy() || (aU = UU.memoryBytes(), EU = UU.clipSeconds(), !(aU > cD(EU) + 33554432))) return "pA";
      var aU, EU;
      UU.unload();
      let cU = !1;
      try {
        cU = await UU.load()
      } catch {
        cU = !1
      }
      return cU ? "recycled" : UU.trapped() ? "trapped" : UU.gM() ? "gM" : "failed"
    }
    const HD = "Replay recording couldn't load, so try again.",
      sD = "Replay recording stopped working, so reload the page to record replays again.",
      hD = new Set([VU.wd.ToggleRecording, VU.wd.SaveClip]);
    let DD = 0;
    const vD = new WeakSet;
    var AD = (0, Jh.c)("bindings"),
      nD = (0, Jh.c)("module"),
      MD = (0, Jh.c)("memory"),
      KD = (0, Jh.c)("trapped"),
      VD = (0, Jh.c)("busyAtStep"),
      bD = (0, Jh.c)("gM"),
      CD = (0, Jh.c)("recycleDue"),
      rD = (0, Jh.c)("loading"),
      TD = (0, Jh.c)("generation"),
      fD = (0, Jh.c)("viewDrawn"),
      WD = (0, Jh.c)("refusedByGame"),
      qD = (0, Jh.c)("loadedAhead"),
      lD = (0, Jh.c)("clip"),
      RD = (0, Jh.c)("session"),
      FD = (0, Jh.c)("control"),
      PD = (0, Jh.c)("deferred"),
      ID = (0, Jh.c)("coreU8"),
      ZD = (0, Jh.c)("coreU32"),
      xD = (0, Jh.c)("moduleU8"),
      zD = (0, Jh.c)("edited"),
      BD = (0, Jh.c)("sendSession"),
      uD = (0, Jh.c)("checkNotInEvents"),
      YD = (0, Jh.c)("clipping"),
      ND = (0, Jh.c)("busy"),
      LD = (0, Jh.c)("useHeldClipping"),
      GD = (0, Jh.c)("loadAhead"),
      SD = (0, Jh.c)("reportLoad"),
      iD = (0, Jh.c)("unloadOvertaken"),
      jD = (0, Jh.c)("dropLoadAhead"),
      eD = (0, Jh.c)("use"),
      QD = (0, Jh.c)("ensureLoaded"),
      tD = (0, Jh.c)("loadOnce"),
      JD = (0, Jh.c)("recycleAfterStep"),
      yD = (0, Jh.c)("settleRecycle"),
      kD = (0, Jh.c)("load"),
      oD = (0, Jh.c)("attach"),
      gD = (0, Jh.c)("resendHeld"),
      mD = (0, Jh.c)("recycle"),
      wD = (0, Jh.c)("send"),
      OD = (0, Jh.c)("unload"),
      Uv = (0, Jh.c)("moduleGone"),
      pv = (0, Jh.c)("dropModule"),
      av = (0, Jh.c)("coreBytes"),
      Ev = (0, Jh.c)("coreWords"),
      cv = (0, Jh.c)("moduleBytes"),
      Xv = (0, Jh.c)("loadFailed"),
      dv = (0, Jh.c)("call"),
      Hv = (0, Jh.c)("guard"),
      sv = (0, Jh.c)("trapOn");
    class hv {
      constructor(UU) {
        this.deps = UU, Object.defineProperty(this, sv, {
          value: Sv
        }), Object.defineProperty(this, Hv, {
          value: Gv
        }), Object.defineProperty(this, dv, {
          value: Lv
        }), Object.defineProperty(this, Xv, {
          value: Nv
        }), Object.defineProperty(this, cv, {
          value: Yv
        }), Object.defineProperty(this, Ev, {
          value: uv
        }), Object.defineProperty(this, av, {
          value: Bv
        }), Object.defineProperty(this, pv, {
          value: zv
        }), Object.defineProperty(this, Uv, {
          value: xv
        }), Object.defineProperty(this, OD, {
          value: Zv
        }), Object.defineProperty(this, wD, {
          value: Iv
        }), Object.defineProperty(this, mD, {
          value: Pv
        }), Object.defineProperty(this, gD, {
          value: Fv
        }), Object.defineProperty(this, oD, {
          value: Rv
        }), Object.defineProperty(this, kD, {
          value: lv
        }), Object.defineProperty(this, yD, {
          value: qv
        }), Object.defineProperty(this, JD, {
          value: Wv
        }), Object.defineProperty(this, tD, {
          value: fv
        }), Object.defineProperty(this, QD, {
          value: Tv
        }), Object.defineProperty(this, eD, {
          value: rv
        }), Object.defineProperty(this, jD, {
          value: Cv
        }), Object.defineProperty(this, iD, {
          value: bv
        }), Object.defineProperty(this, SD, {
          value: Vv
        }), Object.defineProperty(this, GD, {
          value: Kv
        }), Object.defineProperty(this, LD, {
          value: Mv
        }), Object.defineProperty(this, ND, {
          value: nv
        }), Object.defineProperty(this, YD, {
          value: Av
        }), Object.defineProperty(this, uD, {
          value: vv
        }), Object.defineProperty(this, BD, {
          value: Dv
        }), Object.defineProperty(this, AD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, VD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, bD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, CD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TD, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, fD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, WD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, qD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, lD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, FD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ID, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zD, {
          writable: !0,
          value: void 0
        }), (0, th.b)(this, zD)[zD] = new mh({
          ensureLoaded: () => (0, th.b)(this, QD)[QD]("edited"),
          recorderCall: (UU, pU) => {
            pU && (0, th.b)(this, uD)[uD]("an edited save's stage");
            const aU = (0, th.b)(this, dv)[dv](((pU, aU) => (UU(pU, aU), !0)));
            return null !== aU && void 0 !== aU && aU
          },
          beginSave: UU.beginSave,
          givenUp: UU.givenUp
        })
      }
      get active() {
        return null !== (0, th.b)(this, nD)[nD]
      }
      get trapped() {
        return (0, th.b)(this, KD)[KD]
      }
      get busy() {
        return (0, th.b)(this, VD)[VD]
      }
      get loading() {
        return null !== (0, th.b)(this, rD)[rD]
      }
      prefetch() {
        (0, th.b)(this, bD)[bD] || (0, th.b)(this, KD)[KD] || (0, th.b)(this, nD)[nD] || (0, th.b)(this, rD)[rD] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, th.b)(this, fD)[fD] = !0, (0, th.b)(this, LD)[LD]("clip")
      }
      gateOpened() {
        (0, th.b)(this, WD)[WD] && (0, th.b)(this, LD)[LD]("gate")
      }
      gateClosed() {
        (0, th.b)(this, jD)[jD]()
      }
      prefs(UU, pU) {
        (0, th.b)(this, lD)[lD] = {
          on: UU,
          seconds: pU
        }, (0, th.b)(this, wD)[wD](VU.sd.Prefs, Oh(UU, pU)), UU || (0, th.b)(this, jD)[jD](), (0, th.b)(this, LD)[LD]("clip")
      }
      control(UU) {
        const pU = UD(UU);
        if (hD.has(UU)) {
          if (!(0, th.b)(this, KD)[KD]) return (0, th.b)(this, nD)[nD] ? void(0, th.b)(this, wD)[wD](VU.sd.Control, pU) : ((0, th.b)(this, FD)[FD] = pU, void(0, th.b)(this, eD)[eD]("press"));
          this.deps.failed(sD)
        } else(0, th.b)(this, bD)[bD] || this.deps.coreCommand(VU.sd.Control, pU)
      }
      session(UU) {
        (0, th.b)(this, RD)[RD] = UU, (0, th.b)(this, BD)[BD](UU)
      }
      filePartDone(UU, pU) {
        (0, th.b)(this, wD)[wD](VU.sd.FilePartDone, pD(UU, pU))
      }
      fileDone(UU) {
        return (0, th.b)(this, wD)[wD](VU.sd.FileDone, aD(UU)), (0, th.b)(this, JD)[JD]()
      }
      saveEdited(UU) {
        return (0, th.b)(this, uD)[uD]("saveEdited"), (0, th.b)(this, zD)[zD].start(UU)
      }
      afterFrame() {
        if (!(0, th.b)(this, nD)[nD]) return;
        "read" === (0, th.b)(this, zD)[zD].beforeRecorderStep() && (0, th.b)(this, JD)[JD]();
        const UU = (0, th.b)(this, CD)[CD];
        (0, th.b)(this, CD)[CD] = null;
        const pU = (0, th.b)(this, nD)[nD],
          aU = (0, th.b)(this, MD)[MD];
        if (!pU || !aU) return void(null === UU || void 0 === UU || UU.resolve((0, th.b)(this, KD)[KD] ? "trapped" : "pA"));
        const {
          core: EU
        } = this.deps, cU = EU.w6(2);
        let XU, dU, HU, sU, hU = 0,
          DU = 0;
        if (0 !== cU) {
          var vU, AU;
          const UU = (0, th.b)(this, Ev)[Ev]();
          hU = null !== (vU = UU[cU >>> 2]) && void 0 !== vU ? vU : 0, DU = null !== (AU = UU[1 + (cU >>> 2)]) && void 0 !== AU ? AU : 0
        }
        try {
          if (DU > 0) {
            const UU = pU.feed(DU);
            0 !== UU && (0, th.b)(this, cv)[cv](aU).set((0, th.b)(this, av)[av]().subarray(hU, hU + DU), UU)
          }
          XU = pU.step(), dU = pU.SUU(), HU = pU.iUU(), sU = pU.jUU()
        } catch (MU) {
          if (!(0, th.b)(this, sv)[sv](MU)) throw null === UU || void 0 === UU || UU.resolve("pA"), MU;
          return void(null === UU || void 0 === UU || UU.resolve("trapped"))
        }
        if (XU > 0) {
          const UU = EU.I6(2, XU);
          0 !== UU && (0, th.b)(this, av)[av]().set((0, th.b)(this, cv)[cv](aU).subarray(dU, dU + XU), UU)
        }
        if (HU > 0) {
          (0, th.b)(this, PD)[PD] = [];
          try {
            this.deps.events(new Uint8Array(aU.buffer, sU, HU), aU)
          } catch (MU) {
            throw null === UU || void 0 === UU || UU.resolve("pA"), MU
          } finally {
            const UU = (0, th.b)(this, PD)[PD];
            (0, th.b)(this, PD)[PD] = null;
            for (const [pU, aU] of UU)(0, th.b)(this, wD)[wD](pU, aU)
          }
        }
        const nU = (0, th.b)(this, ND)[ND]();
        if (!(0, th.b)(this, YD)[YD]() && !nU) return (0, th.b)(this, OD)[OD](), void(null === UU || void 0 === UU || UU.resolve("pA"));
        nU !== (0, th.b)(this, VD)[VD] && null !== (0, th.b)(this, nD)[nD] && ((0, th.b)(this, VD)[VD] = nU, this.deps.busyOrModuleChanged()), null === UU || void 0 === UU || UU.resolve((0, th.b)(this, mD)[mD]())
      }
      dispose() {
        (0, th.b)(this, bD)[bD] = !0, (0, th.b)(this, OD)[OD]()
      }
    }

    function Dv(UU) {
      (0, th.b)(this, wD)[wD](VU.sd.Session, ED({
        ...UU,
        unixMs: this.deps.unixNow()
      }))
    }

    function vv(UU) {
      false
    }

    function Av() {
      var UU, pU;
      return null !== (UU = null === (pU = (0, th.b)(this, lD)[lD]) || void 0 === pU ? void 0 : pU.on) && void 0 !== UU && UU
    }

    function nv() {
      const UU = (0, th.b)(this, nD)[nD];
      let pU = !0;
      if (UU) try {
        pU = UU.busy()
      } catch (aU) {
        if (!(0, th.b)(this, sv)[sv](aU)) throw aU
      }
      return pU || (0, th.b)(this, zD)[zD].active
    }

    function Mv(UU) {
      (0, th.b)(this, YD)[YD]() && ((0, th.b)(this, fD)[fD] ? (0, th.b)(this, eD)[eD](UU) : (0, th.b)(this, GD)[GD]())
    }

    function Kv() {
      if ((0, th.b)(this, qD)[qD] || (0, th.b)(this, bD)[bD] || (0, th.b)(this, KD)[KD] || (0, th.b)(this, nD)[nD] || (0, th.b)(this, rD)[rD] || !this.deps.loadsAhead()) return;
      (0, th.b)(this, qD)[qD] = !0;
      const UU = (0, th.b)(this, TD)[TD],
        pU = ++DD,
        aU = performance.now();
      this.deps.load().then((EU => {
        (0, th.b)(this, SD)[SD](EU, "clip", "loading", aU), UU !== (0, th.b)(this, TD)[TD] && (0, th.b)(this, iD)[iD](pU)
      }), (UU => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", UU)
      }))
    }

    function Vv(UU, pU, aU, EU) {
      try {
        const cU = UU.NUU();
        if ("object" !== typeof cU || null === cU || vD.has(cU)) return;
        vD.add(cU), this.deps.loaded(pU, aU, performance.now() - EU)
      } catch (cU) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", cU)
      }
    }

    function bv(UU) {
      UU === DD && this.deps.unload()
    }

    function Cv() {
      !(0, th.b)(this, qD)[qD] || (0, th.b)(this, nD)[nD] || (0, th.b)(this, rD)[rD] || (0, th.b)(this, OD)[OD]()
    }
    async function rv(UU) {
      if (!(0, th.b)(this, bD)[bD]) return this.deps.allowed() ? void await (0, th.b)(this, QD)[QD](UU) : ((0, th.b)(this, FD)[FD] = null, void((0, th.b)(this, WD)[WD] = !0));
      (0, th.b)(this, FD)[FD] = null
    }

    function Tv(UU) {
      return (0, th.b)(this, KD)[KD] || (0, th.b)(this, bD)[bD] ? Promise.resolve(!1) : (0, th.b)(this, nD)[nD] ? Promise.resolve(!0) : ((0, th.b)(this, WD)[WD] = !1, (0, th.b)(this, rD)[rD] ??= (0, th.b)(this, tD)[tD](UU), (0, th.b)(this, rD)[rD])
    }
    async function fv(UU) {
      let pU = !1;
      try {
        return pU = await (0, th.b)(this, kD)[kD](UU), pU
      } finally {
        pU || ((0, th.b)(this, FD)[FD] = null), (0, th.b)(this, rD)[rD] = null
      }
    }

    function Wv() {
      if (!(0, th.b)(this, nD)[nD]) return Promise.resolve((0, th.b)(this, KD)[KD] ? "trapped" : "pA");
      if (!(0, th.b)(this, CD)[CD]) {
        let UU = () => {};
        const pU = new Promise((pU => {
          UU = pU
        }));
        (0, th.b)(this, CD)[CD] = {
          promise: pU,
          resolve: UU
        }
      }
      return (0, th.b)(this, CD)[CD].promise
    }

    function qv(UU) {
      const pU = (0, th.b)(this, CD)[CD];
      (0, th.b)(this, CD)[CD] = null, null === pU || void 0 === pU || pU.resolve(UU)
    }
    async function lv(UU) {
      let pU = (0, th.b)(this, AD)[AD];
      if (!pU) {
        const aU = (0, th.b)(this, TD)[TD],
          cU = ++DD,
          XU = (0, th.b)(this, fD)[fD] ? "in_game" : "loading",
          dU = performance.now();
        try {
          pU = await this.deps.load()
        } catch (EU) {
          return aU === (0, th.b)(this, TD)[TD] && await (0, th.b)(this, Xv)[Xv](EU), !1
        }
        if ((0, th.b)(this, SD)[SD](pU, UU, XU, dU), aU !== (0, th.b)(this, TD)[TD]) return (0, th.b)(this, iD)[iD](cU), !1;
        const HU = pU,
          sU = (0, th.b)(this, Hv)[Hv]((() => HU.p_()));
        if (void 0 === sU) return !1;
        const hU = this.deps.core.E_();
        if (sU !== hU) return await (0, th.b)(this, Xv)[Xv](new Error(`recorder port version ${sU}, the core's ${hU}`)), !1;
        (0, th.b)(this, AD)[AD] = pU
      }
      const aU = pU;
      try {
        if (!(0, th.b)(this, Hv)[Hv]((() => ((0, th.b)(this, nD)[nD] = new aU.GUU, (0, th.b)(this, MD)[MD] = aU.NUU(), !0)))) return !1;
        (0, th.b)(this, gD)[gD]();
        const UU = (0, th.b)(this, FD)[FD];
        return (0, th.b)(this, FD)[FD] = null, UU && (0, th.b)(this, wD)[wD](VU.sd.Control, UU), (0, th.b)(this, oD)[oD]()
      } catch (EU) {
        return (0, th.b)(this, OD)[OD](), await (0, th.b)(this, Xv)[Xv](EU), !1
      }
    }

    function Rv() {
      return this.deps.core.u6(0), 1 === this.deps.core.u6(1) || ((0, th.b)(this, OD)[OD](), this.deps.failed(HD), !1)
    }

    function Fv() {
      (0, th.b)(this, lD)[lD] && (0, th.b)(this, wD)[wD](VU.sd.Prefs, Oh((0, th.b)(this, lD)[lD].on, (0, th.b)(this, lD)[lD].seconds)), (0, th.b)(this, RD)[RD] && (0, th.b)(this, BD)[BD]((0, th.b)(this, RD)[RD])
    }

    function Pv() {
      return UU = {
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var UU, pU;
          return null !== (UU = null === (pU = (0, th.b)(this, lD)[lD]) || void 0 === pU ? void 0 : pU.seconds) && void 0 !== UU ? UU : 0
        },
        trapped: () => (0, th.b)(this, KD)[KD],
        busy: () => (0, th.b)(this, ND)[ND](),
        loadInFlight: () => (0, th.b)(this, rD)[rD],
        gM: () => (0, th.b)(this, bD)[bD],
        unload: () => {
          (0, th.b)(this, OD)[OD]()
        },
        load: () => (0, th.b)(this, QD)[QD]("recycle")
      }, XD ??= dD(UU).finally((() => {
        XD = null
      })), XD;
      var UU
    }

    function Iv(UU, pU) {
      (0, th.b)(this, PD)[PD] ? (0, th.b)(this, PD)[PD].push([UU, pU]): (0, th.b)(this, dv)[dv](((aU, EU) => {
        const cU = aU.LUU(pU.length);
        0 !== cU && (new Uint8Array(EU.buffer, cU, pU.length).set(pU), aU.command(UU, pU.length))
      }))
    }

    function Zv() {
      (0, th.b)(this, TD)[TD]++, (0, th.b)(this, qD)[qD] = !1, (0, th.b)(this, yD)[yD]("pA"), (0, th.b)(this, zD)[zD].stop(), this.deps.core.u6(0), (0, th.b)(this, pv)[pv](), (0, th.b)(this, KD)[KD] || ((0, th.b)(this, AD)[AD] = null, this.deps.unload()), (0, th.b)(this, Uv)[Uv]()
    }

    function xv() {
      (0, th.b)(this, VD)[VD] = !1, this.deps.busyOrModuleChanged()
    }

    function zv() {
      (0, th.b)(this, dv)[dv]((UU => {
        UU.free()
      })), (0, th.b)(this, nD)[nD] = null, (0, th.b)(this, MD)[MD] = null, (0, th.b)(this, xD)[xD] = null
    }

    function Bv() {
      var UU;
      const pU = this.deps.coreBuffer();
      return (null === (UU = (0, th.b)(this, ID)[ID]) || void 0 === UU ? void 0 : UU.buffer) !== pU && ((0, th.b)(this, ID)[ID] = new Uint8Array(pU)), (0, th.b)(this, ID)[ID]
    }

    function uv() {
      var UU;
      const pU = this.deps.coreBuffer();
      return (null === (UU = (0, th.b)(this, ZD)[ZD]) || void 0 === UU ? void 0 : UU.buffer) !== pU && ((0, th.b)(this, ZD)[ZD] = new Uint32Array(pU, 0, pU.byteLength >>> 2)), (0, th.b)(this, ZD)[ZD]
    }

    function Yv(UU) {
      var pU;
      const aU = UU.buffer;
      return (null === (pU = (0, th.b)(this, xD)[xD]) || void 0 === pU ? void 0 : pU.buffer) !== aU && ((0, th.b)(this, xD)[xD] = new Uint8Array(aU)), (0, th.b)(this, xD)[xD]
    }
    async function Nv(UU) {
      await this.deps.staleOr(UU, (() => {
        this.deps.failed(HD)
      }))
    }

    function Lv(UU) {
      const pU = (0, th.b)(this, nD)[nD],
        aU = (0, th.b)(this, MD)[MD];
      if (pU && aU) return (0, th.b)(this, Hv)[Hv]((() => UU(pU, aU)))
    }

    function Gv(UU) {
      if (!(0, th.b)(this, KD)[KD]) try {
        return UU()
      } catch (pU) {
        if (!(0, th.b)(this, sv)[sv](pU)) throw pU;
        return
      }
    }

    function Sv(UU) {
      return UU instanceof WebAssembly.RuntimeError && ((0, th.b)(this, KD)[KD] = !0, (0, th.b)(this, nD)[nD] = null, (0, th.b)(this, MD)[MD] = null, (0, th.b)(this, xD)[xD] = null, (0, th.b)(this, AD)[AD] = null, (0, th.b)(this, FD)[FD] = null, (0, th.b)(this, Uv)[Uv](), (0, th.b)(this, yD)[yD]("trapped"), this.deps.core.u6(0), (0, th.b)(this, zD)[zD].stop(), this.deps.crash(this.deps.markTrapped(UU)), this.deps.failed(sD), !0)
    }
    var iv = aU(55280);
    const jv = new Map([
      ["skyblock", () => aU.e(70).then((() => aU(66641)))]
    ]);

    function ev(UU) {
      const pU = jv.get(UU);
      return pU ? pU().then((() => {
        const pU = (0, iv.d)(UU);
        if (!pU) throw new Error(`${UU}'s replay hook module registered no hook`);
        return pU
      })) : null
    }
    class Qv {
      constructor(UU) {
        this.deps = UU, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(UU) {
        if (this.pending.clear(), UU === this.game && null !== this.hook) return void(this.all = !0);
        const pU = ++this.generation;
        this.game = UU, this.hook = null, this.all = !1;
        const aU = this.deps.loadHook(UU);
        null === aU || void 0 === aU || aU.then((UU => {
          pU === this.generation && (this.hook = UU, this.all = !0)
        }), (UU => {
          pU === this.generation && this.deps.onError(UU)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(UU) {
        null === this.hook || this.all || this.pending.set(UU, !0)
      }
      entityInfoChanged(UU) {
        null === this.hook || this.all || this.pending.has(UU) || this.pending.set(UU, !1)
      }
      flush(UU) {
        const {
          hook: pU
        } = this;
        if (null === pU || !UU || !this.all && 0 === this.pending.size) return;
        const aU = this.deps.cmd();
        if (null === aU) return;
        const {
          api: EU
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: UU,
            count: pU
          } = Bd(EU, this.ids);
          this.ids = UU;
          for (let aU = 0; aU < pU; aU++) this.pending.set(UU[aU], !0)
        }
        const cU = this.ids = ud(this.ids, this.pending.size);
        let XU = 0;
        for (const hU of this.pending.keys()) cU[XU++] = hU;
        const dU = [],
          HU = Yd(EU, cU, XU, ((UU, pU) => {
            null !== pU && dU.push({
              serverId: UU,
              info: pU,
              spawned: !0 === this.pending.get(UU)
            })
          }));
        if (HU) {
          this.pending.clear();
          for (const {
              serverId: UU,
              info: EU,
              spawned: cU
            }
            of dU) try {
            pU(EU, {
              setFacingTolerance: pU => {
                null === pU && cU || Ud(aU, UU, pU) || this.pending.set(UU, cU)
              }
            })
          } catch (sU) {
            this.deps.onError(sU)
          }
        }
      }
    }
    var tv = (0, Jh.c)("bindings"),
      Jv = (0, Jh.c)("module"),
      yv = (0, Jh.c)("memory"),
      kv = (0, Jh.c)("trapped"),
      ov = (0, Jh.c)("generation"),
      gv = (0, Jh.c)("loading"),
      mv = (0, Jh.c)("lend"),
      wv = (0, Jh.c)("givenUp"),
      Ov = (0, Jh.c)("afterSave"),
      UA = (0, Jh.c)("opens"),
      pA = (0, Jh.c)("saveAskedAt"),
      aA = (0, Jh.c)("unload"),
      EA = (0, Jh.c)("dropModule"),
      cA = (0, Jh.c)("loadFailed"),
      XA = (0, Jh.c)("saveReadsBody"),
      dA = (0, Jh.c)("command"),
      HA = (0, Jh.c)("call"),
      sA = (0, Jh.c)("guard"),
      hA = (0, Jh.c)("trapOn");
    class DA {
      constructor(UU) {
        this.deps = UU, Object.defineProperty(this, hA, {
          value: CA
        }), Object.defineProperty(this, sA, {
          value: bA
        }), Object.defineProperty(this, HA, {
          value: VA
        }), Object.defineProperty(this, dA, {
          value: KA
        }), Object.defineProperty(this, XA, {
          get: MA,
          set: void 0
        }), Object.defineProperty(this, cA, {
          value: nA
        }), Object.defineProperty(this, EA, {
          value: AA
        }), Object.defineProperty(this, aA, {
          value: vA
        }), Object.defineProperty(this, tv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Jv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ov, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, gv, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, mv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ov, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, UA, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, pA, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, th.b)(this, Jv)[Jv] && null === (0, th.b)(this, Ov)[Ov]
      }
      async open(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, th.b)(this, kv)[kv]) return VU.Fd.ModuleTrap;
        let EU = (0, th.b)(this, tv)[tv];
        if (!EU) {
          const UU = (0, th.b)(this, ov)[ov];
          (0, th.b)(this, gv)[gv]++;
          try {
            EU = await this.deps.load()
          } catch (XU) {
            return (0, th.b)(this, gv)[gv]--, UU !== (0, th.b)(this, ov)[ov] ? "stopped" : (0, th.b)(this, cA)[cA](XU, pU)
          }
          if ((0, th.b)(this, gv)[gv]--, UU !== (0, th.b)(this, ov)[ov]) return (0, th.b)(this, tv)[tv] || 0 !== (0, th.b)(this, gv)[gv] || (0, th.b)(this, kv)[kv] || this.deps.unload(), "stopped";
          if ((0, th.b)(this, kv)[kv]) return VU.Fd.ModuleTrap;
          const aU = EU.p_(),
            cU = this.deps.core.E_();
          if (aU !== cU) return (0, th.b)(this, cA)[cA](new Error(`replay port version ${aU}, the core's ${cU}`), pU);
          (0, th.b)(this, tv)[tv] = EU
        }
        if (!(0, th.b)(this, Jv)[Jv]) {
          const UU = EU;
          if (!(0, th.b)(this, sA)[sA]((() => {
              (0, th.b)(this, Jv)[Jv] = new UU.eUU, (0, th.b)(this, yv)[yv] = UU.QUU()
            }))) return VU.Fd.ModuleTrap
        }
        let cU = !1;
        return (0, th.b)(this, HA)[HA](((pU, EU) => {
          null !== (0, th.b)(this, Ov)[Ov] && pU.step(0, 0);
          const XU = pU.stage(UU.length);
          0 !== XU && (new Uint8Array(EU.buffer, XU, UU.length).set(UU), pU.open(), null !== aU && pU.tUU(aU), (0, th.b)(this, wv)[wv] = (0, th.b)(this, mv)[mv], (0, th.b)(this, Ov)[Ov] = null, (0, th.b)(this, UA)[UA]++, cU = !0)
        })) ? cU ? "opening" : VU.Fd.TooLarge : VU.Fd.ModuleTrap
      }
      beforeFrame(UU) {
        const pU = (0, th.b)(this, Jv)[Jv],
          aU = (0, th.b)(this, yv)[yv];
        if (!pU || !aU || null !== (0, th.b)(this, Ov)[Ov]) return;
        const {
          core: EU
        } = this.deps, cU = EU.I3(UU);
        if (cU < 0) return;
        const XU = Math.floor(cU);
        let dU, HU;
        try {
          dU = pU.step(XU, cU - XU), HU = pU.SUU()
        } catch (hU) {
          return void(0, th.b)(this, hA)[hA](hU)
        }
        const sU = EU.I6(1, dU);
        if (0 === sU) {
          const UU = (0, th.b)(this, HA)[HA]((UU => {
            UU.close()
          }));
          if (!UU) return;
          return (0, th.b)(this, XA)[XA] ? (0, th.b)(this, Ov)[Ov] = "drop" : (0, th.b)(this, EA)[EA](), void EU.K3(VU.Fd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), sU, dU).set(new Uint8Array(aU.buffer, HU, dU))
      }
      follow(UU) {
        (0, th.b)(this, dA)[dA]((pU => {
          pU.tUU(UU)
        }))
      }
      play() {
        (0, th.b)(this, dA)[dA]((UU => {
          UU.play()
        }))
      }
      pause() {
        (0, th.b)(this, dA)[dA]((UU => {
          UU.pause()
        }))
      }
      seek(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, th.b)(this, dA)[dA]((aU => {
          aU.seek(UU, pU)
        }))
      }
      setMark(UU, pU) {
        return (0, th.b)(this, dA)[dA]((aU => {
          aU.JUU(UU, pU)
        }))
      }
      addKeyframe(UU, pU) {
        return (0, th.b)(this, dA)[dA]((aU => {
          aU.yUU(UU[0], UU[1], UU[2], pU[0], pU[1], pU[2])
        }))
      }
      setKeyframe(UU, pU) {
        return (0, th.b)(this, dA)[dA]((aU => {
          aU.kUU(UU, pU)
        }))
      }
      moveKeyframe(UU, pU) {
        return (0, th.b)(this, dA)[dA]((aU => {
          aU.oUU(UU, pU)
        }))
      }
      deleteKeyframes(UU, pU) {
        return (0, th.b)(this, dA)[dA]((aU => {
          aU.gUU(UU, pU)
        }))
      }
      crop(UU, pU) {
        return null === (0, th.b)(this, mv)[mv] && (0, th.b)(this, dA)[dA]((aU => {
          aU.crop(UU, pU)
        }))
      }
      beginSave() {
        const UU = (0, th.b)(this, pA)[pA];
        if ((0, th.b)(this, pA)[pA] = null, null !== UU && UU !== (0, th.b)(this, UA)[UA]) return null;
        let pU = 0,
          aU = null;
        if ((0, th.b)(this, HA)[HA](((UU, EU) => {
            pU = UU.save(), 0 !== pU && (aU = new Uint8Array(EU.buffer, UU.mUU(), UU.wUU()).slice())
          })), 0 === pU || !aU) return null;
        const EU = {
          headLen: pU,
          editState: aU,
          givenUp: () => (0, th.b)(this, wv)[wv] === EU,
          head: (UU, pU) => {
            if ((0, th.b)(this, mv)[mv] !== EU || !(0, th.b)(this, XA)[XA]) return null;
            let aU = null;
            return (0, th.b)(this, HA)[HA](((EU, cU) => {
              const XU = EU.OUU();
              0 !== XU && UU >= 0 && pU >= 0 && UU + pU <= XU && (aU = new Uint8Array(cU.buffer, EU.UpU() + UU, pU))
            })), aU
          },
          end: () => {
            if ((0, th.b)(this, mv)[mv] !== EU) return;
            (0, th.b)(this, mv)[mv] = null, (0, th.b)(this, wv)[wv] = null, (0, th.b)(this, HA)[HA]((UU => {
              UU.ppU()
            }));
            const UU = (0, th.b)(this, Ov)[Ov];
            (0, th.b)(this, Ov)[Ov] = null, "unload" === UU ? (0, th.b)(this, aA)[aA]() : "drop" === UU && (0, th.b)(this, EA)[EA]()
          }
        };
        return (0, th.b)(this, mv)[mv] = EU, EU
      }
      askSave() {
        (0, th.b)(this, pA)[pA] = (0, th.b)(this, UA)[UA]
      }
      setSpeed(UU) {
        (0, th.b)(this, dA)[dA]((pU => {
          pU.apU(UU)
        }))
      }
      setCameraMode(UU) {
        (0, th.b)(this, dA)[dA]((pU => {
          pU.EpU(UU)
        }))
      }
      close() {
        (0, th.b)(this, dA)[dA]((UU => {
          UU.close()
        }))
      }
      stop() {
        (0, th.b)(this, ov)[ov]++, (0, th.b)(this, XA)[XA] && ((0, th.b)(this, HA)[HA]((UU => {
          UU.close()
        })), (0, th.b)(this, Jv)[Jv]) ? (0, th.b)(this, Ov)[Ov] = "unload" : (0, th.b)(this, aA)[aA]()
      }
    }

    function vA() {
      (0, th.b)(this, EA)[EA](), (0, th.b)(this, kv)[kv] || ((0, th.b)(this, tv)[tv] = null, this.deps.unload())
    }

    function AA() {
      (0, th.b)(this, HA)[HA]((UU => {
        UU.free()
      })), (0, th.b)(this, Jv)[Jv] = null, (0, th.b)(this, yv)[yv] = null
    }
    async function nA(UU, pU) {
      return await this.deps.staleOr(UU, (() => {}), {
        beforeReload: pU
      }) ? "reloading" : VU.Fd.ModuleLoad
    }

    function MA() {
      return null !== (0, th.b)(this, mv)[mv] && (0, th.b)(this, wv)[wv] !== (0, th.b)(this, mv)[mv]
    }

    function KA(UU) {
      return null === (0, th.b)(this, Ov)[Ov] && (0, th.b)(this, HA)[HA](UU)
    }

    function VA(UU) {
      const pU = (0, th.b)(this, Jv)[Jv],
        aU = (0, th.b)(this, yv)[yv];
      return !(!pU || !aU) && (0, th.b)(this, sA)[sA]((() => {
        UU(pU, aU)
      }))
    }

    function bA(UU) {
      if ((0, th.b)(this, kv)[kv]) return !1;
      try {
        return UU(), !0
      } catch (pU) {
        return (0, th.b)(this, hA)[hA](pU), !1
      }
    }

    function CA(UU) {
      if (!(UU instanceof WebAssembly.RuntimeError)) throw UU;
      (0, th.b)(this, kv)[kv] = !0, (0, th.b)(this, Jv)[Jv] = null, (0, th.b)(this, yv)[yv] = null, (0, th.b)(this, tv)[tv] = null, this.deps.crash(this.deps.markTrapped(UU)), this.deps.core.K3(VU.Fd.ModuleTrap)
    }
    var rA = aU(10368),
      TA = aU(45350);
    const fA = "[bloxd-wasm-client]";

    function WA(UU, pU) {
      var aU, EU;
      const cU = ed.fc[pU.key];
      if (void 0 === cU) return;
      let XU = null !== (aU = pU.value) && void 0 !== aU ? aU : JSON.parse(JSON.stringify(null !== (EU = rA.b[cU]) && void 0 !== EU ? EU : null));
      if (null !== pU.value && pU.key < ed.Dc.Environment && "string" === typeof XU) try {
        XU = JSON.parse(XU)
      } catch (dU) {
        return void console.warn(`${fA} a replay's ${cU} isn't JSON`, dU)
      }
      UU.applyNewClientOptions({
        [cU]: XU
      })
    }
    const qA = String(nh);

    function lA(UU) {
      return null === UU || UU === qA ? void 0 : UU
    }

    function RA(UU) {
      var pU, aU, EU, cU, XU, dU, HU;
      switch (UU.what) {
        case VU.Ld.FlyingText: {
          let pU;
          try {
            pU = JSON.parse(UU.contentJson)
          } catch (hU) {
            return void console.warn(`${fA} a replay's flying text isn't JSON`, hU)
          }
          sU.n.Ov("forceFlyingMiddleMessage", {
            content: pU,
            Xp: UU.Xp,
            angle: UU.angle,
            dp: UU.dp
          });
          break
        }
        case VU.Ld.PlayerKilled:
          (0, TA.e)({
            kind: "killed",
            body: {
              deadEId: null !== (pU = lA(UU.dead)) && void 0 !== pU ? pU : "",
              killerEId: lA(UU.killer),
              withItem: null !== (aU = UU.withItem) && void 0 !== aU ? aU : "",
              killstreak: UU.killstreak
            }
          });
          break;
        case VU.Ld.Killfeed:
          (0, TA.e)({
            kind: "custom",
            body: {
              killer: {
                eId: lA(UU.killerId),
                name: null !== (EU = UU.killerName) && void 0 !== EU ? EU : void 0,
                colour: null !== (cU = UU.killerColour) && void 0 !== cU ? cU : void 0
              },
              victim: {
                eId: lA(UU.victimId),
                name: null !== (XU = UU.victimName) && void 0 !== XU ? XU : void 0,
                colour: null !== (dU = UU.victimColour) && void 0 !== dU ? dU : void 0
              },
              withItem: null !== (HU = UU.withItem) && void 0 !== HU ? HU : ""
            }
          })
      }
    }
    const FA = "[bloxd-wasm-client]";

    function PA(UU) {
      if (void 0 === UU || null === UU || "" === UU) return null;
      const pU = Number(UU);
      return Number.isInteger(pU) && pU > nh && pU <= 2147483647 ? pU : null
    }

    function IA(UU) {
      return {
        id: PA(UU.eId),
        name: "string" === typeof UU.name ? UU.name : null,
        colour: "string" === typeof UU.colour ? UU.colour : null
      }
    }

    function ZA(UU) {
      const pU = (0, Ih.p)(ed.Tc.PlayerKilled, (pU => {
          var aU, EU;
          const cU = (0, Ph.h)(pU);
          if (!(0, Ph.e)(cU)) return;
          const {
            deadEId: XU,
            killerEId: dU,
            withItem: HU,
            killstreak: sU
          } = cU;
          UU.recordPlayerKilled(null !== (aU = PA(XU)) && void 0 !== aU ? aU : nh, null !== (EU = PA(dU)) && void 0 !== EU ? EU : nh, "number" === typeof sU ? sU : 0, "string" === typeof HU ? HU : "")
        })),
        aU = (0, Ih.p)(ed.Tc.CustomKillfeed, (pU => {
          const aU = (0, Ph.h)(pU);
          if (!(0, Ph.e)(aU) || !(0, Ph.e)(aU.killer) || !(0, Ph.e)(aU.victim)) return;
          const {
            killer: EU,
            victim: cU,
            withItem: XU
          } = aU;
          UU.recordKillfeed(IA(EU), IA(cU), "string" === typeof XU ? XU : null)
        }));
      return () => {
        pU(), aU()
      }
    }

    function xA(UU, pU) {
      const aU = ed.fc,
        EU = aU.map(((aU, EU) => pU.subscribe(aU, (pU => {
          UU.setOption(EU, pU)
        }))));
      return {
        sendAll() {
          UU.setAllOptions(aU.map((UU => pU.get(UU))))
        },
        stop() {
          for (const UU of EU) UU()
        }
      }
    }

    function zA(UU) {
      let pU = null;
      const aU = () => {
        const {
          enableReplayMode: aU,
          enableClipping: EU,
          clipDurationSeconds: cU,
          includeReplayChat: XU
        } = Hc.e.get("clientEscMenuOptions"), dU = `${aU}:${EU}:${cU}`;
        dU !== pU && (pU = dU, UU.recorder.setReplayMode(aU), UU.recorder.setPrefs(EU, cU)), UU.recorder.setIncludeChat(XU)
      };
      return aU(), (0, sU.o)("appManagerUpdated|clientEscMenuOptions", aU)
    }

    function BA(UU) {
      return !0 === UU.get("canRecordReplays")
    }

    function uA(UU) {
      return !1 === UU.get("canRecordReplays")
    }
    const YA = "replayModule",
      NA = "recorderModule",
      LA = 64 << 20;
    async function GA(UU) {
      const pU = await UU.loadViewer();
      return pU.inPlayback || (0, XH.Q)().leaveGame(null), pU
    }

    function SA(UU, pU, aU) {
      return function() {
        return UU.isStopped ? aU : pU(...arguments)
      }
    }
    const iA = {
      open: () => Promise.reject(new Error(ys.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function jA() {
      return aU.e(92).then((() => aU(66617)))
    }

    function eA(UU) {
      (0, ys.g)({
        text: UU,
        type: "Error"
      })
    }
    class QA {
      constructor(UU) {
        this.deps = UU, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: pU,
          api: EU,
          core: cU
        } = UU, XU = () => UU.memory().buffer, HU = () => pU.isStopped ? null : pU.rings.cmd, sU = SA(pU, ((UU, pU) => cU.I6(UU, pU)), 0), hU = () => cU.E_();
        let DU = null;
        this.replay = new DA({
          core: {
            I3: SA(pU, (UU => cU.I3(UU)), -1),
            I6: sU,
            E_: hU,
            K3: SA(pU, (UU => {
              cU.K3(UU)
            }), void 0)
          },
          coreBuffer: XU,
          load: async () => (DU = await aU.e(93).then((() => aU(66629))), DU.loadReplayModule()),
          unload: () => {
            var UU;
            null === (UU = DU) || void 0 === UU || UU.unloadReplayModule()
          },
          markTrapped: UU => DU ? DU.markReplayTrapped(UU) : new Error(String(UU)),
          staleOr: (pU, aU, EU) => UU.staleOr(YA, pU, aU, EU),
          crash: pU => {
            UU.reportFault(YA, pU)
          }
        });
        let vU = null;
        const AU = () => {
          var UU, pU;
          return null !== (UU = null === (pU = vU) || void 0 === pU ? void 0 : pU.recorderMemoryBytes()) && void 0 !== UU ? UU : 0
        };
        this.recorder = new hv({
          core: {
            u6: SA(pU, (UU => cU.u6(UU)), 0),
            w6: SA(pU, (UU => cU.w6(UU)), 0),
            I6: sU,
            E_: hU
          },
          coreCommand: (UU, pU) => {
            var aU, EU;
            return null !== (aU = null === (EU = HU()) || void 0 === EU ? void 0 : EU.writeCmd(UU, 0, pU)) && void 0 !== aU && aU
          },
          coreBuffer: XU,
          load: async () => (vU = await jA(), vU.loadRecorderModule()),
          prefetch: () => {
            jA().then((UU => UU.prefetchRecorderModule())).catch((UU => {
              console.warn(`${FA} the recorder module didn't prefetch, so a save loads it:`, UU)
            }))
          },
          unload: () => {
            var UU;
            null === (UU = vU) || void 0 === UU || UU.unloadRecorderModule()
          },
          markTrapped: UU => vU ? vU.markRecorderTrapped(UU) : new Error(String(UU)),
          memoryBytes: AU,
          staleOr: (pU, aU) => UU.staleOr(NA, pU, aU),
          crash: pU => {
            UU.reportFault(NA, pU)
          },
          allowed: () => BA(UU.options),
          loadsAhead: () => !uA(UU.options) && (0, gs.d)(),
          loaded: (UU, pU, aU) => {
            (0, es.U)({
              cause: UU,
              phase: pU,
              ms: aU
            })
          },
          failed: UU => {
            this.runtime.recorder.stopped(), eA(UU)
          },
          events: (UU, pU) => {
            this.runtime.recorderEvents(UU, pU)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: eA,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            KU()
          }
        });
        const nU = new Xh({
          core: {
            Y_: SA(pU, (UU => cU.Y_(UU)), 0),
            I9: SA(pU, (() => {
              cU.I9()
            }), void 0),
            zM: SA(pU, (() => cU.zM()), 0),
            U_: SA(pU, (() => cU.U_()), 0)
          },
          buffer: XU,
          apiView: () => EU.apiView,
          cmd: HU,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Qv({
          api: EU,
          cmd: HU,
          loadHook: ev,
          onError: UU => {
            console.warn(`${FA} the recorded game's replay hooks:`, UU)
          }
        });
        let MU = null;
        const KU = () => {
            var UU;
            const pU = (0, ms.c)(VU.recorder.current, this.recorder.busy, AU()),
              aU = null !== (UU = null === pU || void 0 === pU ? void 0 : pU.recState) && void 0 !== UU ? UU : null;
            aU !== MU && (MU = aU, (0, os.X)())
          },
          VU = new Fh({
            client: nU,
            buffer: XU,
            setHoldDraws: UU => {
              pU.setHoldDraws(UU)
            },
            notify: ys.g,
            onRecorderState: () => {
              var UU;
              null === (UU = (0, ms.f)()) || void 0 === UU || UU.recorderChanged(), KU()
            },
            onViewerChange: () => {
              var UU;
              null === (UU = (0, ms.f)()) || void 0 === UU || UU.viewerChanged()
            },
            onReplayOption: pU => {
              WA(UU.options, pU)
            },
            onReplayUiEvent: RA,
            onReplayOpened: pU => {
              this.entityHooks.opened((0, dU.Mb)(pU)), UU.replayShaderPack(pU)
            },
            meshPending: () => {
              var UU, aU;
              return null !== (UU = null === (aU = pU.lastHeader) || void 0 === aU ? void 0 : aU.renderPending) && void 0 !== UU ? UU : 0
            },
            viewerOpen: ks.d,
            download: UU => {
              (0, Qs.j)(UU)
            },
            canDownload: Qs.h
          });
        this.runtime = VU, EU.replay = VU.sink, (0, ms.x)(VU, {
          memoryBytes: AU,
          busy: () => this.recorder.busy
        });
        const bU = new zh({
          live: () => {
            var UU;
            return !pU.isStopped && !0 === (null === (UU = VU.currentViewer) || void 0 === UU ? void 0 : UU.inPlayback)
          },
          cmd: HU,
          dragScale: jh
        });
        var CU, rU, TU;
        this.freecam = bU, (0, ms.t)(bU), this.recordedOptions = xA(VU.recorder, UU.options), this.stops = [(0, XH.q)((UU => {
          bU.flush();
          try {
            this.replay.beforeFrame(UU)
          } catch (pU) {
            this.deps.reportFault("replayFrame", pU)
          }
        })), (0, XH.F)(((UU, pU) => {
          try {
            this.recorder.afterFrame(), pU && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (aU) {
            this.deps.reportFault("recorderFrame", aU)
          }
          try {
            VU.afterFrame(UU)
          } catch (aU) {
            this.deps.reportFault("replayRuntime", aU)
          }
        })), zA(VU), (CU = UU.options, rU = () => {
          this.recorder.gateOpened()
        }, TU = () => {
          this.recorder.gateClosed()
        }, CU.subscribe("canRecordReplays", (() => {
          BA(CU) ? rU() : uA(CU) && TU()
        }))), () => {
          this.recordedOptions.stop()
        }, ZA(VU.recorder), (0, Zh.i)((UU => {
          let {
            action: pU,
            down: aU
          } = UU;
          var EU;
          aU && (null === (EU = (0, ms.f)()) || void 0 === EU || EU.keyDown(pU))
        }))];
        const fU = () => {
          const UU = VU.currentViewer;
          return !0 === (null === UU || void 0 === UU ? void 0 : UU.isOpen) ? UU : null
        };
        (0, ts.d)({
          open: (UU, pU) => this.open(UU, pU),
          replayKey: () => {
            var UU, pU;
            return null !== (UU = null === (pU = fU()) || void 0 === pU ? void 0 : pU.id) && void 0 !== UU ? UU : null
          },
          maxBytes: LA,
          saveRefusal: () => {
            var UU, pU;
            return null !== (UU = null === (pU = fU()) || void 0 === pU ? void 0 : pU.saveRefusal) && void 0 !== UU ? UU : null
          },
          encode: () => {
            var UU, pU;
            return null !== (UU = null === (pU = fU()) || void 0 === pU ? void 0 : pU.save()) && void 0 !== UU ? UU : Promise.resolve(null)
          },
          fileHandle: () => {
            var UU, pU;
            return null !== (UU = null === (pU = VU.currentViewer) || void 0 === pU ? void 0 : pU.fileHandle) && void 0 !== UU ? UU : null
          },
          markSaved: (UU, pU) => {
            var aU;
            null === (aU = VU.currentViewer) || void 0 === aU || aU.markSaved(UU, pU)
          }
        })
      }
      netEvent(UU) {
        if ("connection" === UU.type)
          if (UU.phase === VU.X.Activated) {
            this.activeConn = UU.conn;
            const pU = this.deps.sessionInfo(UU.conn);
            null !== pU && (this.runtime.activated({
              lobbyType: (0, zU.k)(pU.lobbyName),
              gameNameWithVariation: pU.gameNameWithVariation,
              lobbyName: pU.lobbyName
            }), this.recordedOptions.sendAll())
          } else UU.phase !== VU.X.Left && UU.phase !== VU.X.Closed || UU.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const UU of this.stops) UU();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, ms.o)() === this.runtime && (0, ms.x)(null), (0, ms.i)() === this.freecam && (0, ms.t)(null), (0, ts.d)(iA), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(UU, pU) {
        const {
          running: aU
        } = this.deps;
        if (aU.isStopped) throw new Error(ys.b.coreStopped.text);
        if (UU.byteLength > LA) throw new Error(ys.b.cantOpen.text);
        const EU = performance.now();
        let cU;
        try {
          cU = await GA(this.runtime)
        } catch (XU) {
          throw console.warn(`${FA} the replay viewer didn't load`, XU), new Error(ys.b.viewerLoadFailed.text)
        }
        if (aU.isStopped) throw new Error(ys.b.coreStopped.text);
        await cU.open(UU, pU), (0, es.Y)(performance.now() - EU)
      }
    }
    var tA = aU(42588),
      JA = aU(42668),
      yA = aU(45206),
      kA = aU(45311),
      oA = aU(4233),
      gA = aU(45241);
    class mA extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class wA extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${yA.d} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function OA(UU) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const pU = URL.createObjectURL(new Blob([UU], {
        type: "text/javascript"
      }));
      let aU;
      try {
        aU = new Worker(pU)
      } catch (EU) {
        throw URL.revokeObjectURL(pU), EU
      }
      return {
        worker: aU,
        stop: () => {
          aU.terminate(), URL.revokeObjectURL(pU)
        }
      }
    }
    const Un = new class {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OA;
          this.start = UU, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(UU, pU) {
          return new Promise(((aU, EU) => {
            let cU;
            try {
              var XU;
              cU = null !== (XU = this.running) && void 0 !== XU ? XU : this.started()
            } catch (sU) {
              return void EU(sU)
            }
            const dU = this.nextJob++;
            this.jobs.set(dU, {
              resolve: aU,
              reject: EU
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const HU = UU.slice();
            cU.worker.postMessage({
              job: dU,
              png: HU.buffer,
              maxSide: pU
            }, [HU.buffer])
          }))
        }
        started() {
          const UU = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return UU.worker.onmessage = UU => {
            this.answered(UU.data)
          }, UU.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, UU.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = UU, UU
        }
        answered(UU) {
          const pU = null !== UU && void 0 !== UU ? UU : {},
            aU = "number" === typeof pU.job ? this.jobs.get(pU.job) : void 0;
          if (void 0 === aU) return;
          this.jobs.delete(pU.job);
          const {
            width: EU,
            height: cU,
            texels: XU
          } = pU;
          "number" === typeof EU && "number" === typeof cU && XU instanceof Uint8Array && XU.length === EU * cU && EU > 0 ? aU.resolve({
            texels: XU,
            width: EU,
            height: cU
          }) : aU.reject(new Error("string" === typeof pU.error ? pU.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(UU) {
          const pU = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const aU = [...this.jobs.values()];
          this.jobs.clear();
          for (const EU of aU) EU.reject(null !== UU && void 0 !== UU ? UU : new Error("the R8 texels worker stopped"));
          null === pU || void 0 === pU || pU.stop()
        }
      },
      pn = {
        takes: yA.H,
        decode: (UU, pU) => Un.decode(UU, pU),
        register: UU => {
          let {
            texels: pU,
            width: aU,
            height: EU
          } = UU;
          return (0, yA.A)(pU, aU, EU)
        }
      },
      an = new Set;
    async function En(UU, pU, aU, EU) {
      let cU;
      try {
        cU = await EU.decode(UU, aU)
      } catch (dU) {
        return cn(pU, dU), null
      }
      const XU = EU.register(cU);
      return null === XU ? (cn(pU, new Error("the renderer no longer takes R8 texels")), null) : {
        id: XU,
        width: cU.width,
        height: cU.height
      }
    }

    function cn(UU, pU) {
      const aU = pU instanceof Error ? pU.message : String(pU);
      !an.has(aU) && an.size < 4 && (an.add(aU), console.warn(`skyTexels: ${UU} didn't decode to R8 texels; the stars load as bitmaps`, pU))
    }
    const Xn = [1e3, 3e3, 9e3];
    class dn {
      constructor(UU) {
        this.host = UU, this.sets = new Map, this.table = [], this.generation = 0, this.gM = !1
      }
      onEvent(UU) {
        const pU = sn(UU);
        pU && !this.gM && (pU.release !== VU.Xd && this.release(pU.release), pU.want !== VU.Xd && this.want(pU.want))
      }
      reset(UU) {
        if (!this.gM) {
          for (const [UU, pU] of this.sets) "ready" === pU.state && this.releaseAll(pU.distinct), this.sets.delete(UU);
          this.table = UU, this.generation++
        }
      }
      dispose() {
        if (this.gM) return;
        this.gM = !0, this.generation++, this.table = [];
        const UU = [...this.sets.values()];
        this.sets.clear();
        let pU = null;
        for (const EU of UU)
          for (const UU of "ready" === EU.state ? EU.distinct : []) try {
            this.host.mG(UU)
          } catch (aU) {
            pU ??= {
              error: aU
            }
          }
        if (pU) throw pU.error
      }
      isReady(UU) {
        var pU;
        return "ready" === (null === (pU = this.sets.get(UU)) || void 0 === pU ? void 0 : pU.state)
      }
      want(UU) {
        const pU = this.sets.get(UU);
        if ("loading" === (null === pU || void 0 === pU ? void 0 : pU.state)) return pU.wanted = !0, void this.capAnswer(UU, pU);
        if ("ready" === (null === pU || void 0 === pU ? void 0 : pU.state)) return void this.host.sendReady(hn(UU, pU.images, pU.size));
        const aU = this.table[UU];
        if (!aU || 1 !== aU.urls.length && aU.urls.length !== ed.Qc.CubeFaces) return this.host.sendReady(Dn(UU)), void this.host.onLoadFailed(UU, "", new Error(`no image set ${UU}`));
        const EU = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(UU, EU), this.load(UU, aU, EU, this.generation, 0), this.capAnswer(UU, EU)
      }
      capAnswer(UU, pU) {
        this.host.wait(4e3, (() => {
          this.sets.get(UU) === pU && pU.wanted && this.host.sendReady(Dn(UU))
        }))
      }
      load(UU, pU, aU, EU, cU) {
        const XU = [...new Set(pU.urls)];
        Promise.allSettled(XU.map((UU => this.host.loadImage(UU, pU)))).then((dU => {
          const HU = dU.flatMap((UU => "fulfilled" === UU.status ? [UU.value] : [])),
            sU = EU === this.generation && this.sets.get(UU) === aU,
            hU = dU.findIndex((UU => "rejected" === UU.status));
          if (!sU || !aU.wanted) return this.gM ? void this.releaseAfterDispose(HU.map(Hn)) : (this.releaseAll(HU.map(Hn)), void(sU && this.sets.delete(UU)));
          hU < 0 ? this.loaded(UU, pU, XU, HU) : (this.releaseAll(HU.map(Hn)), this.host.sendReady(Dn(UU)), cU < Xn.length ? this.host.wait(Xn[cU], (() => {
            EU === this.generation && this.sets.get(UU) === aU && (aU.wanted ? this.load(UU, pU, aU, EU, cU + 1) : this.sets.delete(UU))
          })) : (this.sets.delete(UU), this.host.onLoadFailed(UU, XU[hU], dU[hU].reason)))
        }))
      }
      loaded(UU, pU, aU, EU) {
        const [cU] = EU, XU = [cU.width, cU.height], dU = EU.every((UU => UU.width === XU[0] && UU.height === XU[1])), HU = pU.urls.length === ed.Qc.CubeFaces;
        if (!dU || XU[0] <= 0 || XU[1] <= 0 || XU[0] > 65535 || XU[1] > 65535 || HU && XU[0] !== XU[1]) {
          this.releaseAll(EU.map(Hn)), this.sets.delete(UU), this.host.sendReady(Dn(UU));
          const aU = EU.map((UU => `${UU.width}x${UU.height}`));
          return void this.host.onLoadFailed(UU, pU.urls[0], new Error(`set ${UU}'s images can't make its texture: ${aU.join(", ")}`))
        }
        const sU = pU.urls.map((UU => EU[aU.indexOf(UU)].id)),
          hU = EU.map(Hn);
        this.sets.set(UU, {
          state: "ready",
          images: sU,
          distinct: hU,
          size: XU
        }), this.host.sendReady(hn(UU, sU, XU))
      }
      release(UU) {
        const pU = this.sets.get(UU);
        "loading" === (null === pU || void 0 === pU ? void 0 : pU.state) ? pU.wanted = !1: "ready" === (null === pU || void 0 === pU ? void 0 : pU.state) && (this.releaseAll(pU.distinct), this.sets.delete(UU))
      }
      releaseAll(UU) {
        for (const pU of UU) this.host.mG(pU)
      }
      releaseAfterDispose(UU) {
        for (const pU of UU) try {
          this.host.mG(pU)
        } catch {}
      }
    }

    function Hn(UU) {
      return UU.id
    }

    function sn(UU) {
      if (UU.byteLength !== VU.Ud) return null;
      const pU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      return {
        want: pU.getUint16(0, !0),
        release: pU.getUint16(2, !0)
      }
    }

    function hn(UU, pU, aU) {
      const EU = new Uint8Array(ed.Qc.SkyImagesReadyBytes),
        cU = new DataView(EU.buffer);
      return cU.setUint16(0, UU, !0), cU.setUint16(2, pU.length, !0), cU.setUint16(4, aU[0], !0), cU.setUint16(6, aU[1], !0), pU.slice(0, ed.Qc.CubeFaces).forEach(((UU, pU) => {
        cU.setUint32(8 + 4 * pU, UU, !0)
      })), EU
    }

    function Dn(UU) {
      const pU = new Uint8Array(ed.Qc.SkyImagesReadyBytes),
        aU = new DataView(pU.buffer);
      return aU.setUint16(0, UU, !0), aU.setUint16(2, ed.Qc.Failed, !0), pU
    }
    const vn = new class {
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
      request(UU, pU) {
        let {
          downloads: aU = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((EU, cU) => {
          const XU = {
              resolve: EU,
              reject: cU
            },
            dU = this.byKey.get(UU);
          if (void 0 !== dU) {
            var HU;
            const pU = dU.request,
              EU = aU && (null !== (HU = this.olderByKey.get(UU)) && void 0 !== HU ? HU : 0) >= 1;
            if ("waiting" === dU.state || "running" === dU.state || EU) return dU.request = XU, void(null === pU || void 0 === pU || pU.reject(new mA));
            dU.request = null, dU.older = !0, this.countOlder(UU, 1), null === pU || void 0 === pU || pU.reject(new mA)
          }
          const sU = {
            key: UU,
            state: "waiting",
            make: pU,
            request: XU,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(UU, sU), this.waiting.push(sU), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(UU) {
        let pU;
        UU.state = "running", this.inSlots.add(UU), UU.slotTimer = setTimeout((() => {
          UU.slotTimer = null, UU.state = "overdue", this.freeOverdueSlots()
        }), gA.c), UU.abandonTimer = setTimeout((() => {
          UU.abandonTimer = null, this.leave(UU), UU.state = "abandoned";
          const pU = UU.request;
          UU.request = null, null === pU || void 0 === pU || pU.reject(new wA), this.freeOverdueSlots()
        }), yA.d);
        try {
          pU = UU.make()
        } catch (aU) {
          pU = Promise.reject(aU)
        }
        pU.then((pU => {
          this.settle(UU, pU, null)
        }), (pU => {
          this.settle(UU, null, pU)
        }))
      }
      leave(UU) {
        this.inSlots.delete(UU), "hung" === UU.state && this.hung--
      }
      countOlder(UU, pU) {
        var aU;
        const EU = (null !== (aU = this.olderByKey.get(UU)) && void 0 !== aU ? aU : 0) + pU;
        EU > 0 ? this.olderByKey.set(UU, EU) : this.olderByKey.delete(UU)
      }
      freeOverdueSlots() {
        for (const UU of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === UU.state && (this.inSlots.delete(UU), UU.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(UU, pU, aU) {
        for (const XU of [UU.slotTimer, UU.abandonTimer]) null !== XU && clearTimeout(XU);
        UU.slotTimer = null, UU.abandonTimer = null, this.leave(UU), UU.older && this.countOlder(UU.key, -1);
        const EU = this.byKey.get(UU.key);
        EU === UU && this.byKey.delete(UU.key);
        const cU = UU.request;
        if (UU.request = null, null === pU) null === cU || void 0 === cU || cU.reject(aU);
        else if (null !== cU) cU.resolve(pU);
        else if (void 0 !== EU && EU !== UU && null !== EU.request) {
          const aU = EU.request;
          EU.request = null, "waiting" === EU.state && (this.waiting.splice(this.waiting.indexOf(EU), 1), this.byKey.delete(UU.key)), aU.resolve(pU)
        } else pU.close();
        this.freeOverdueSlots()
      }
    };
    async function An(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pn;
      const {
        orientation: EU
      } = pU;
      let cU, XU;
      try {
        cU = await (0, oA.J)(UU)
      } catch (HU) {
        throw new yA.h("fetch", UU, {
          cause: HU
        })
      }
      if (!0 === pU.r8 && "none" === EU && aU.takes()) {
        const pU = await En(cU, UU, 1024, aU);
        if (null !== pU) return pU
      }
      try {
        XU = await vn.request({}, (() => Mn(cU, EU)))
      } catch (HU) {
        throw new yA.h("decode", UU, {
          cause: HU
        })
      }
      const dU = cU.byteLength <= XU.width * XU.height * 4 ? cU : null;
      return {
        id: (0, yA.x)(XU, null !== dU && void 0 !== dU ? dU : new Uint8Array(0), nn(dU, UU, EU), UU),
        width: XU.width,
        height: XU.height
      }
    }

    function nn(UU, pU, aU) {
      const EU = {};
      return () => vn.request(EU, (async () => Mn(null !== UU && void 0 !== UU ? UU : await (0, oA.J)(pU), aU)), {
        downloads: null === UU
      })
    }
    async function Mn(UU, pU) {
      const aU = new Blob([UU.slice()]);
      let EU = await createImageBitmap(aU, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: pU
      });
      const cU = 1024 / Math.max(EU.width, EU.height);
      if (cU < 1) {
        const UU = EU;
        try {
          EU = await createImageBitmap(UU, {
            resizeWidth: Math.max(1, Math.round(UU.width * cU)),
            resizeHeight: Math.max(1, Math.round(UU.height * cU)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          UU.close()
        }
      }
      return EU
    }
    var Kn = aU(3255),
      Vn = aU(39933),
      bn = (aU(1007), aU(6806));
    const Cn = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function rn(UU) {
      return UU.map((UU => UU.replace(Cn, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Tn = Kn.f.length,
      fn = new Set([...Kn.f, "earth"]);

    function Wn(UU) {
      const pU = [],
        aU = [],
        EU = (UU, EU) => {
          if ("custom" === EU.type) {
            aU.push({
              id: UU,
              kind: ed.Qc.KindCustom,
              set: pU.length,
              earth: null
            });
            const cU = [EU.px, EU.py, EU.pz, EU.nx, EU.ny, EU.nz];
            pU.push({
              urls: rn(cU),
              orientation: "none"
            })
          } else aU.push({
            id: UU,
            kind: ed.Qc.KindEarth,
            set: 0,
            earth: EU
          })
        };
      Kn.f.forEach(((pU, aU) => {
        var cU;
        EU(aU, null !== (cU = qn(UU[pU])) && void 0 !== cU ? cU : Vn.n[pU])
      }));
      const cU = qn(UU.earth);
      "earth" === (null === cU || void 0 === cU ? void 0 : cU.type) && EU(Tn, cU);
      const XU = new TextEncoder,
        dU = [],
        HU = [];
      for (const [nU, MU] of Object.entries(UU)) {
        const UU = fn.has(nU) ? null : qn(MU);
        if (null === UU) continue;
        const pU = XU.encode(nU);
        pU.length > 255 ? HU.push(`Ignoring texture pack skybox ${nU}, whose name is over 255 bytes`) : dU.length === ed.Qc.MaxAdded ? HU.push(`Ignoring texture pack skybox ${nU}, past the ${ed.Qc.MaxAdded} skies a pack can add`) : (dU.push(pU), EU(ed.Qc.AddedId, UU))
      }
      const sU = pU.length;
      pU.push({
        urls: Vn.f.map((UU => Vn.i + UU)),
        orientation: "none",
        r8: !0
      }), pU.push({
        urls: [Vn.k],
        orientation: "flipY"
      }), pU.push({
        urls: [Vn.d],
        orientation: "flipY"
      });
      const hU = ed.Qc.SkyTableHeaderBytes + aU.length * ed.Qc.SkyTableEntryBytes,
        DU = new Uint8Array(hU + dU.reduce(((UU, pU) => UU + 1 + pU.length), 0)),
        vU = new DataView(DU.buffer);
      vU.setUint16(0, sU, !0), vU.setUint16(2, sU + 1, !0), vU.setUint16(4, sU + 2, !0), vU.setUint16(6, aU.length, !0), aU.forEach(((UU, pU) => {
        const aU = ed.Qc.SkyTableHeaderBytes + pU * ed.Qc.SkyTableEntryBytes;
        vU.setUint16(aU, UU.id, !0), vU.setUint8(aU + 2, UU.kind);
        const EU = aU + 4;
        UU.earth ? Zn(UU.earth, vU, EU) : vU.setUint16(EU, UU.set, !0)
      }));
      let AU = hU;
      for (const nU of dU) DU[AU] = nU.length, DU.set(nU, AU + 1), AU += 1 + nU.length;
      return {
        payload: DU,
        sets: pU,
        leftOut: HU
      }
    }

    function qn(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const pU = UU;
      if ("earth" === pU.type) return UU;
      return "custom" === pU.type && ["px", "py", "pz", "nx", "ny", "nz"].every((UU => {
        const aU = pU[UU];
        return "string" === typeof aU && aU.length > 0
      })) ? UU : null
    }
    const Rn = [
        ["inclination", ed.W.Inclination],
        ["turbidity", ed.W.Turbidity],
        ["luminance", ed.W.Luminance],
        ["rayleigh", ed.W.Rayleigh],
        ["mieCoefficient", ed.W.MieCoefficient],
        ["mieDirectionalG", ed.W.MieDirectionalG],
        ["distance", ed.W.Distance],
        ["azimuth", ed.W.Azimuth]
      ],
      Fn = [
        ["sunPosition", ed.W.SunPosition, ed.W.SunPositionAt],
        ["up", ed.W.Up, ed.W.UpAt],
        ["vertexTint", ed.W.VertexTint, ed.W.VertexTintAt]
      ],
      Pn = [
        ["xCameraOffset", ed.W.CameraOffsetX],
        ["yCameraOffset", ed.W.CameraOffsetY],
        ["zCameraOffset", ed.W.CameraOffsetZ]
      ],
      In = [
        ["useSunPosition", ed.W.UseSunPosition],
        ["dithering", ed.W.Dithering],
        ["infiniteDistance", ed.W.InfiniteDistance]
      ];

    function Zn(UU, pU, aU) {
      const EU = UU;
      let cU = 0,
        XU = 0;
      for (const [dU, HU] of Rn) {
        const UU = EU[dU];
        "number" === typeof UU && Number.isFinite(UU) && (pU.setFloat32(aU + 4 * HU, UU, !0), cU |= 1 << HU)
      }
      for (const [dU, HU, sU] of Fn) {
        const UU = EU[dU];
        Array.isArray(UU) && 3 === UU.length && UU.every((UU => "number" === typeof UU && Number.isFinite(UU))) && (UU.forEach(((UU, EU) => {
          pU.setFloat32(aU + sU + 4 * EU, UU, !0)
        })), cU |= HU)
      }
      Pn.forEach(((UU, XU) => {
        let [dU, HU] = UU;
        const sU = EU[dU];
        "number" === typeof sU && Number.isFinite(sU) && (pU.setFloat32(aU + ed.W.CameraOffsetAt + 4 * XU, sU, !0), cU |= HU)
      }));
      for (const [dU, HU] of In) {
        const UU = EU[dU];
        null !== UU && void 0 !== UU && (cU |= HU, UU && (XU |= HU >>> 14))
      }
      pU.setUint32(aU + ed.W.PresentAt, cU, !0), pU.setUint8(aU + ed.W.FlagsAt, XU)
    }

    function xn(UU, pU, aU) {
      const EU = new Bn({
        writeCmd: UU,
        warn: pU,
        followPack: zn(aU, pU)
      });
      return EU.start(), EU
    }

    function zn(UU, pU) {
      return aU => {
        let EU = () => {};
        const cU = UU((UU => {
          EU(), EU = () => {}, null !== UU ? EU = UU.subscribe((UU => {
            aU(un(UU.pack, null === UU.gameSource ? "player" : "customGame", pU))
          })) : aU(null)
        }));
        return () => {
          cU(), EU()
        }
      }
    }
    class Bn {
      constructor(UU) {
        var pU, aU, EU;
        this.host = UU, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.gM = !1, this.wait = null !== (pU = UU.wait) && void 0 !== pU ? pU : (UU, pU) => {
          setTimeout(pU, UU)
        }, this.loader = new dn({
          loadImage: null !== (aU = UU.loadImage) && void 0 !== aU ? aU : An,
          mG: null !== (EU = UU.mG) && void 0 !== EU ? EU : yA.F,
          sendReady: UU => {
            this.queue.push({
              kind: ed.Qc.SkyImagesReady,
              payload: UU
            })
          },
          onLoadFailed: (pU, aU, EU) => {
            UU.warn(`sky image set ${pU} (${aU}) didn't load: the last sky stays`, EU)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(kA.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((UU => {
          this.write(null !== UU && void 0 !== UU ? UU : {})
        }))
      }
      onEvent(UU) {
        this.loader.onEvent(UU)
      }
      drain() {
        if (0 === this.queue.length) return;
        let UU = 0;
        for (; UU < this.queue.length && this.host.writeCmd(this.queue[UU].kind, 0, this.queue[UU].payload);) UU++;
        UU > 0 && this.queue.splice(0, UU)
      }
      dispose() {
        this.gM = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(UU) {
        if (this.gM) return;
        const pU = Wn(UU);
        if (!(this.written && (aU = this.written, EU = pU, aU.payload.length === EU.payload.length && aU.payload.every(((UU, pU) => UU === EU.payload[pU])) && aU.sets.length === EU.sets.length && aU.sets.every(((UU, pU) => {
            const aU = EU.sets[pU];
            return UU.orientation === aU.orientation && UU.urls.length === aU.urls.length && UU.urls.every(((UU, pU) => UU === aU.urls[pU]))
          }))))) {
          var aU, EU;
          for (const UU of pU.leftOut) this.host.warn(UU, null);
          this.written = pU, this.loader.reset(pU.sets), this.queue = this.queue.filter((UU => UU.kind !== ed.Qc.SkyImagesReady)), this.queue.push({
            kind: ed.Qc.SkyTable,
            payload: pU.payload
          })
        }
      }
    }

    function un(UU, pU, aU) {
      if ("object" !== typeof UU || null === UU) return null;
      const EU = UU.skyBoxes;
      return "object" !== typeof EU || null === EU ? null : "player" === pU ? EU : Object.fromEntries(Object.entries(EU).filter((UU => {
        let [pU, EU] = UU;
        return !!Ln(EU) || (aU(`Ignoring texture pack skybox ${pU}, whose faces are not all data URLs`, null), !1)
      })))
    }
    const Yn = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;

    function Nn(UU) {
      var pU, aU, EU;
      return "string" !== typeof UU ? null : null !== (pU = null === (aU = Yn.exec(UU)) || void 0 === aU || null === (EU = aU.groups) || void 0 === EU ? void 0 : EU.base64) && void 0 !== pU ? pU : null
    }

    function Ln(UU) {
      return "object" === typeof UU && null !== UU && ("earth" === UU.type || Object.entries(UU).every((UU => {
        let [pU, aU] = UU;
        return "type" === pU || ("" === (EU = aU) || null !== Nn(EU));
        var EU
      })))
    }
    var Gn = aU(4784);

    function Sn(UU, pU) {
      return 1e3 / UU >= .85 * pU
    }

    function jn(UU) {
      return null !== UU && UU >= 48
    }

    function en(UU) {
      return 1e3 / (jn(UU) ? UU : 60)
    }
    const Qn = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function tn(UU, pU) {
      let {
        busyMs: aU,
        frameMs: EU
      } = UU;
      if (aU / pU < .9) return null;
      const cU = EU - aU;
      return aU / EU >= .85 || cU < 3 ? "main_saturated" : cU < pU + 2 ? "main_partial" : null
    }

    function Jn(UU, pU) {
      let {
        busyMs: aU,
        frameMs: EU
      } = UU;
      return aU / pU <= .6 || EU - aU >= pU + 6 ? "downstream" : "unclear"
    }

    function yn(UU) {
      let {
        frameMs: pU,
        refreshHz: aU,
        windowRefreshHz: EU,
        slowFrames: cU
      } = UU;
      if (null === pU) return "unknown";
      const XU = jn(aU);
      if (XU && Sn(pU, aU)) return "cap";
      if (!XU && Sn(pU, 48)) return "unknown";
      const dU = en(aU);
      var HU;
      if (XU && aU > 60 && Sn(pU, 60)) return null === cU ? Qn.unclear : Qn[null !== (HU = tn(cU, dU)) && void 0 !== HU ? HU : Jn(cU, dU)];
      if (null === cU) return "unknown";
      const sU = tn(cU, dU);
      if (null !== sU) return sU;
      const hU = XU ? null : null !== aU && void 0 !== aU ? aU : EU;
      return null !== hU && !jn(EU) && Sn(pU, hU) ? "throttled" : Jn(cU, dU)
    }
    var kn = aU(1718),
      gn = aU(2540),
      mn = aU(1784);
    const wn = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };

    function On(UU) {
      const {
        count: pU,
        durationMs: aU,
        scriptMs: EU,
        foregroundMs: cU
      } = UU;
      return cU < 5e3 ? wn : {
        perMin: 6e4 * pU / cU,
        timeShare: Math.min(1, aU / cU),
        scriptShare: Math.min(1, EU / cU)
      }
    }
    class UM {
      constructor() {
        var UU, pU;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (UU = null === (pU = PerformanceObserver.supportedEntryTypes) || void 0 === pU ? void 0 : pU.includes("long-animation-frame")) && void 0 !== UU && UU, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new gn.j
      }
      start(UU) {
        this.supported && (this.worst = kn.thisPageLoadSampled ? new mn.h(UU, (UU => {
          let {
            values: pU,
            context: aU
          } = UU;
          (0, kn.logClientMeasurement)(mn.d, pU, aU)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((UU => {
          this.onEntries(UU.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const UU = performance.now();
          var pU;
          document.hidden ? (this.closeVisibleSpan(UU), this.closeWorstFrameWindow(), null === (pU = this.worst) || void 0 === pU || pU.flush()) : this.visibleSinceMs = UU
        }), {
          capture: !0
        }))
      }
      markFrame(UU) {
        this.blockingFromMs = UU, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      endSpan(UU) {
        this.spanEndMs = UU
      }
      blockersSinceMark() {
        return null === this.blockingSinceMark() ? null : (this.startSums(), this.scripts.blockers(this.blockedMs))
      }
      startSums() {
        this.sumsFromMs !== this.blockingFromMs && (this.sumsFromMs = this.blockingFromMs, this.blockedMs = 0, this.scripts.reset())
      }
      addToSpan(UU) {
        this.startSums();
        const pU = this.blockingFromMs,
          aU = this.spanEndMs > pU ? this.spanEndMs : 1 / 0;
        if (UU.startTime >= aU) return;
        const EU = UU.startTime + UU.duration,
          cU = UU.blockingDuration - Math.max(0, EU - aU);
        this.blockedMs += Math.max(0, Math.min(cU, Math.min(EU, aU) - Math.max(UU.startTime, pU)));
        for (const XU of UU.scripts) this.scripts.add(XU, pU, aU)
      }
      snapshotAndReset() {
        const UU = performance.now();
        this.closeVisibleSpan(UU), this.closeWorstFrameWindow();
        const pU = this.supported ? On(this.totals) : wn;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : UU, pU
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const UU = "inGame" === Hc.e.get("gameState");
        this.worst.closeWindow(UU && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = UU
      }
      onEntries(UU) {
        if (!document.hidden)
          for (const aU of UU) {
            var pU;
            this.totals.count++, this.totals.durationMs += aU.duration, this.totals.scriptMs += (0, mn.s)(aU), null === (pU = this.worst) || void 0 === pU || pU.onEntry(aU), aU.startTime + aU.duration > this.blockingFromMs && (this.blockingMs += aU.blockingDuration, this.addToSpan(aU))
          }
      }
      closeVisibleSpan(UU) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += UU - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var pM = aU(2578);
    const aM = 5e3;

    function EM(UU) {
      return pM.b.indexOf(UU[UU.length - 1]) % 4 === 0
    }
    class cM {
      constructor(UU) {
        this.onProbe = UU, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(UU) {
        if (this.probedVisit = null !== UU && EM(UU) && !(0, Sh.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var pU;
          null === (pU = this.stopWorker) || void 0 === pU || pU.call(this)
        }
      }
      startWorker() {
        let UU;
        const pU = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          UU = new Worker(pU)
        } catch (cU) {
          return URL.revokeObjectURL(pU), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", cU)
        }
        const aU = () => {
            UU.postMessage(!document.hidden)
          },
          EU = () => {
            document.removeEventListener("visibilitychange", aU), UU.terminate(), URL.revokeObjectURL(pU), this.stopWorker === EU && (this.stopWorker = null)
          };
        this.stopWorker = EU, UU.onerror = UU => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", UU.message), EU()
        }, UU.onmessage = aU => {
          if ("number" === typeof aU.data) return URL.revokeObjectURL(pU), void(this.workerClockOffsetMs = aU.data - performance.timeOrigin);
          const [EU, cU] = aU.data;
          UU.postMessage(EU);
          for (let UU = 0; UU < cU.length; UU += 2) {
            const pU = cU[UU + 1];
            this.onProbe(cU[UU] + this.workerClockOffsetMs, pU - this.baselineRoundTripMs(pU))
          }
        }, document.addEventListener("visibilitychange", aU), aU()
      }
      baselineRoundTripMs(UU) {
        const pU = performance.now();
        if (pU >= this.bucketEndsAtMs) {
          const UU = 6,
            aU = Math.min(UU, Math.floor((pU - this.bucketEndsAtMs) / aM) + 1);
          for (let pU = 0; pU < aU; pU++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - UU), this.bucketEndsAtMs = pU + aM
        }
        const aU = this.recentFastestMs.length - 1;
        return this.recentFastestMs[aU] = Math.min(this.recentFastestMs[aU], UU), Math.min(...this.recentFastestMs)
      }
    }
    const XM = 4096;
    class dM {
      constructor() {
        this.spanEndMs = new Float64Array(XM), this.spanCounted = new Uint8Array(XM), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(UU, pU) {
        this.spanCount === XM && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const aU = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[aU] = UU, this.spanCounted[aU] = pU ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < UU - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const EU = this.pending;
        this.pending = this.spare, this.spare = EU;
        for (let cU = 0; cU < EU.length; cU += 2) this.onProbe(EU[cU], EU[cU + 1]);
        EU.length = 0
      }
      onProbe(UU, pU) {
        const aU = this.spanCount;
        if (0 === aU || UU > this.spanEnd(aU - 1)) return this.pending.push(UU, pU), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let EU = aU - 1;
        for (; EU > 0 && this.spanEnd(EU - 1) >= UU;) EU--;
        0 !== EU && 0 !== this.spanCounted[this.spanHead + EU & 4095] && (this.probes.push([this.spanEnd(EU) - this.spanEnd(EU - 1), pU > 1]), this.delaySumMs += pU)
      }
      spanEnd(UU) {
        return this.spanEndMs[this.spanHead + UU & 4095]
      }
      snapshotAndReset(UU, pU) {
        const {
          probes: aU
        } = this, EU = UU && aU.length >= 50, cU = {
          busyShare: EU ? HM(aU) : null,
          meanDelayMs: EU ? this.delaySumMs / aU.length : null,
          slowFrames: EU ? sM(aU, pU) : null
        };
        return aU.length = 0, this.delaySumMs = 0, cU
      }
    }

    function HM(UU) {
      return UU.filter((UU => {
        let [, pU] = UU;
        return pU
      })).length / UU.length
    }

    function sM(UU, pU) {
      const aU = UU.filter((UU => {
          let [aU] = UU;
          return aU >= 1.5 * pU
        })),
        EU = aU.length >= 20 ? aU : UU;
      let cU = 0;
      for (const [dU] of EU) cU += 1 / dU;
      const XU = EU.length / cU;
      return {
        busyMs: HM(EU) * XU,
        frameMs: XU
      }
    }
    class hM {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(UU) {
        var pU;
        UU !== (null !== this.channel) && (null === (pU = this.channel) || void 0 === pU || pU.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, UU && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(UU) {
        this.onRendered = UU
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(UU) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = UU), this.channel.port2.postMessage(null))
      }
      onTask(UU) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(UU), this.busySinceMs < 0 && (this.busySinceMs = UU, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(UU) {
        this.taskUnended = !1, this.inTask && this.closeSpan(UU)
      }
      rendered(UU) {
        var pU;
        this.closeSpan(UU), null === (pU = this.onRendered) || void 0 === pU || pU.call(this, UU)
      }
      onUndrawnFrame(UU, pU) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, UU), this.addBusy(UU, pU)
      }
      onFrameStart(UU, pU) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, UU), this.lastVerdict = this.verdictOf(UU), this.prevStartMs = UU, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = UU, !pU || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(UU, pU) {
        const {
          missed: aU,
          missedMainIdle: EU,
          periodMs: cU
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === UU) return null;
        const XU = UU < 48 || null !== pU && pU > 1.26 * UU;
        return this.periodMs = XU ? 0 : 1e3 / UU, null === this.channel || 0 === cU || 0 === this.periodMs ? null : Math.max(cU / this.periodMs, this.periodMs / cU) <= 1.26 ? {
          missed: aU,
          missedMainIdle: EU
        } : null
      }
      closeSpan(UU) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, UU), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(UU, pU) {
        const aU = Math.max(UU, this.busyUntilMs);
        pU > aU && (this.busyMs += pU - aU, this.busyUntilMs = pU)
      }
      verdictOf(UU) {
        const {
          periodMs: pU,
          prevStartMs: aU
        } = this;
        if (null === this.channel || 0 === pU || aU < 0 || !this.animated) return "frame_unknown";
        const EU = UU - aU;
        return EU < 1.5 * pU ? "frame_on_time" : EU - this.busyMs >= pU ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var DM = aU(1274);
    const vM = {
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

    function AM(UU) {
      let {
        frameLimiter: pU
      } = UU;
      return {
        ...vM,
        frameLimiter: null === pU ? null : "unknown"
      }
    }
    class nM {
      constructor(UU) {
        this.minFrameIntervals = UU, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new hM, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new UM, this.busyShare = new dM, this.busyProbe = new cM(((UU, pU) => {
          this.busyShare.onProbe(UU, pU)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(UU, pU) {
        this.gpuSource = UU, this.longAnimationFrameTracker.start(pU), this.followVisit((0, DM.x)()), this.stopFollowingVisits = (0, DM.t)((UU => {
          this.followVisit(UU)
        }))
      }
      followVisit(UU) {
        this.busyProbe.followVisit(UU), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(UU) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(UU), this.missedFrames.measure(!0)
      }
      stop() {
        var UU;
        null === (UU = this.stopFollowingVisits) || void 0 === UU || UU.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      ZC(UU) {
        this.tickMsSum += UU
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(UU, pU, aU) {
        const EU = null !== pU && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(UU, EU), this.missedFrames.onFrameStart(UU, EU), EU && (this.frameTimeSumMs += pU, this.frameTimeCount++, pU > 50 && (this.framesOver50ms++, pU > 100 && this.framesOver100ms++)), aU && this.foregroundFrames++
      }
      reset() {
        var UU;
        null === (UU = this.gpuSource) || void 0 === UU || UU.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(UU, pU) {
        var aU, EU, cU;
        const XU = this.frameTimeCount >= this.minFrameIntervals,
          dU = XU ? this.frameTimeSumMs / this.frameTimeCount : null,
          HU = UU => XU && this.frameTimeSumMs >= 5e3 ? 6e4 * UU / this.frameTimeSumMs : null,
          sU = this.longAnimationFrameTracker.snapshotAndReset(),
          hU = this.busyShare.snapshotAndReset(this.busyProbe.running, en(UU)),
          DU = null === (aU = this.gpuSource) || void 0 === aU ? void 0 : aU.snapshotAndReset(),
          vU = this.missedFrames.snapshotAndReset(pU, UU),
          AU = {
            frameMs: dU,
            tickMs: XU ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? yn({
              frameMs: dU,
              refreshHz: UU,
              windowRefreshHz: pU,
              slowFrames: hU.slowFrames
            }) : null,
            mainBusyShare: hU.busyShare,
            mainProbeDelayMs: hU.meanDelayMs,
            longAnimationFramesPerMin: sU.perMin,
            longAnimationFrameTimeShare: sU.timeShare,
            longAnimationFrameScriptShare: sU.scriptShare,
            framesOver50msPerMin: HU(this.framesOver50ms),
            framesOver100msPerMin: HU(this.framesOver100ms),
            missedFramesPerMin: null === vU ? null : HU(vU.missed),
            missedFramesMainIdlePerMin: null === vU ? null : HU(vU.missedMainIdle),
            gpuPassMs: null !== (EU = null === DU || void 0 === DU ? void 0 : DU.passMs) && void 0 !== EU ? EU : null,
            gpuSubmitToDoneMs: null !== (cU = null === DU || void 0 === DU ? void 0 : DU.submitToDoneMs) && void 0 !== cU ? cU : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, AU
      }
    }
    class MM {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KM;
        this.onChange = UU, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(UU, pU) {
        -1 === this.firstFrameMs && (this.firstFrameMs = UU - pU), this.framesMs += pU
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(UU, pU, aU, EU) {
        const {
          firstFrameMs: cU,
          framesMs: XU
        } = this, dU = null === aU ? null : aU + .5 * (null !== EU && void 0 !== EU ? EU : 0);
        this.discardWindow(), null === UU || XU < 5e3 || !this.countsTowardChange(UU, pU, dU) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = cU), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(UU, pU, aU) {
        return this.dropped ? UU >= 48 : 30 === UU && null !== pU && pU >= 48 && null !== aU && aU < 12.5
      }
    }

    function KM(UU) {
      sU.n.Ov("refreshRateChange", UU)
    }
    class VM {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new nM(30), this.refreshDrops = new MM
      }
      get started() {
        return null !== this.paused
      }
      start(UU, pU, aU) {
        this.paused = UU, this.limiterTelemetry.start(pU, aU)
      }
      onAnimationFrame(UU) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(UU), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const pU = UU - this.prevAnimationFrameMs;
            if (pU < 1.5 || pU > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(pU, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(UU, pU), this.prevAnimationFrameIntervalMs = pU
          }
          this.prevAnimationFrameMs = UU
        } else this.discardRefreshWindow()
      }
      onFrameStart(UU) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(UU, null, !1), void this.resetRenderTickChain();
        const pU = UU - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(UU, -1 !== this.prevRenderTickBeginMs && pU <= 400 ? pU : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const pU = UU - this.prevRenderTickBeginMs;
          pU >= 1.5 && pU <= 400 && (this.frameIntervalSumMs += pU, this.frameIntervalSumSqMs += pU * pU, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = UU, this.renderTickStartMs = UU
      }
      onFrameEnd(UU) {
        this.onFrameCpu(UU - this.renderTickStartMs)
      }
      onFrameCpu(UU) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, UU >= 0 && UU < 100 ? (this.cpuFrameMsSum += UU, this.cpuFrameMsCount++) : UU >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      ZC(UU) {
        this.isSampling() && this.limiterTelemetry.ZC(UU)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var UU;
        const pU = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let aU = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (aU = bM(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let EU = null,
          cU = null;
        if (this.frameIntervalCount >= 30 && (EU = this.frameIntervalSumMs / this.frameIntervalCount, EU > 0)) {
          const UU = EU * EU,
            pU = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - UU);
          cU = Math.sqrt(pU) / EU
        }
        var XU;
        null !== aU && this.refreshRateVoteCounts.set(aU, (null !== (XU = this.refreshRateVoteCounts.get(aU)) && void 0 !== XU ? XU : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const dU = null === aU ? null : this.latchedRefreshHz;
        let HU = null;
        if (null !== dU && null !== EU && null !== pU) {
          1e3 / EU < .85 * dU && (HU = Math.min(1, Math.max(0, pU / EU)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const sU = this.limiterTelemetry.snapshotAndReset(null !== (UU = this.latchedRefreshHz) && void 0 !== UU ? UU : this.provisionalRefreshHz(), aU);
        return this.refreshDrops.onWindow(aU, this.latchedRefreshHz, pU, sU.tickMs), {
          cpuFrameMs: pU,
          refreshHz: dU,
          cpuBottleneck: HU,
          frameIntervalCv: cU,
          ...sU
        }
      }
      provisionalRefreshHz() {
        let UU = null,
          pU = 2;
        for (const [aU, EU] of this.refreshRateVoteCounts) EU > pU && (UU = aU, pU = EU);
        return UU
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
        let UU = 0;
        for (const aU of this.refreshRateVoteCounts.values()) UU += aU;
        if (UU < 20) return this.latchedRefreshHz;
        let pU = this.latchedRefreshHz;
        for (const [aU, EU] of this.refreshRateVoteCounts) {
          EU >= 5 && EU >= .05 * UU && (null === pU || aU > pU) && (pU = aU)
        }
        return pU
      }
    }

    function bM(UU) {
      const pU = TM(1e3 / UU[Math.max(3, Math.floor(.1 * (UU.length - 1)))]),
        aU = CM(UU),
        EU = TM(1e3 / aU);
      if (EU <= pU) return pU;
      const cU = UU.every((UU => Number.isInteger(UU)));
      return rM(UU, cU ? 1e3 / EU : aU) >= .9 ? EU : pU
    }

    function CM(UU) {
      const pU = 1.1 * UU[3];
      let aU = 4;
      for (; aU < UU.length && UU[aU] <= pU;) aU++;
      return UU[3 + Math.floor((aU - 1 - 3) / 2)]
    }

    function rM(UU, pU) {
      const aU = Math.max(.1 * pU, 1);
      let EU = 0;
      for (const cU of UU) {
        const UU = Math.max(1, Math.round(cU / pU));
        Math.abs(cU - UU * pU) <= aU && EU++
      }
      return EU / UU.length
    }

    function TM(UU) {
      let pU = Gn.d[0],
        aU = Math.abs(UU - pU);
      for (const EU of Gn.d) {
        const cU = Math.abs(UU - EU);
        cU < aU && (pU = EU, aU = cU)
      }
      return pU
    }
    var fM = aU(6551),
      WM = aU(6571);
    class qM {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, Ih.p)(PH.P, (UU => {
          this.onReply((0, Ph.f)(PH.P, UU), performance.now())
        }))
      }
      onFrame(UU, pU) {
        null === this.id ? this.id = UU : UU !== this.id && (this.id = UU, this.sentMs = document.hidden ? null : pU, document.hidden || (this.inFlight.push({
          id: UU,
          sentMs: pU
        }), this.inFlight.length > 8 && this.inFlight.shift()))
      }
      onVisibilityChange() {
        this.sentMs = null, this.inFlight.length = 0
      }
      onReply(UU, pU) {
        var aU, EU;
        if ("number" === typeof UU && UU > (null !== (aU = null === (EU = this.answered) || void 0 === EU ? void 0 : EU.id) && void 0 !== aU ? aU : 0)) {
          const aU = this.inFlight.find((pU => {
            let {
              id: aU
            } = pU;
            return aU === UU
          }));
          this.answered = {
            id: UU,
            roundTripMs: void 0 === aU ? null : Math.round(pU - aU.sentMs)
          }, this.inFlight = this.inFlight.filter((pU => {
            let {
              id: aU
            } = pU;
            return aU > UU
          }))
        }
        UU === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(pU - this.sentMs), (0, yd.j)(this.roundTripMs, pU), this.sentMs = null)
      }
      take() {
        const UU = this.roundTripMs;
        return this.roundTripMs = null, UU
      }
      lastAnswered() {
        return this.answered
      }
      stop() {
        this.stopReplies()
      }
    }
    var lM = aU(40229);
    class RM {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(UU, pU, aU, EU) {
        const cU = UU - this.sampled >>> 0,
          XU = pU - this.timed >>> 0,
          dU = aU - this.frameUs >>> 0,
          HU = this.primed;
        return this.sampled = UU, this.timed = pU, this.frameUs = aU, this.primed = !0, !(!HU || cU > lM.i || XU > lM.i) && (EU && dU <= XU * lM.e && (this.windowTimed += XU, this.windowUs += dU), EU && cU > 0)
      }
      reset() {}
      snapshotAndReset() {
        const UU = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: UU,
          submitToDoneMs: null
        }
      }
    }
    const FM = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class PM {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(UU, pU) {
        const aU = Math.min(4096, this.count + pU);
        this.samples.fill(UU, this.count, aU), this.count = aU
      }
      clear() {
        this.count = 0
      }
      take() {
        const UU = this.count;
        if (this.count = 0, UU < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const pU = this.samples.subarray(0, UU).sort(),
          aU = aU => pU[Math.min(UU - 1, Math.floor(aU * UU))];
        return {
          lagP50Ms: aU(.5),
          lagP90Ms: aU(.9)
        }
      }
    }
    class IM {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(UU) {
        "held" === UU ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const UU = this.held + this.drawn,
          pU = UU >= 60 ? this.held / UU : null;
        return this.clear(), pU
      }
    }
    class ZM {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new PM, this.frames = new IM
      }
      onFrame(UU, pU, aU) {
        const EU = UU.headerWord(ed.mb.Pacing),
          cU = UU.headerWord(ed.mb.PacingLagUs),
          XU = (EU >>> ed.Qb.LagsShift) - (this.word >>> ed.Qb.LagsShift) & ed.Qb.CountMask,
          dU = XU > 0 ? (cU - this.lagUs >>> 0) / XU / 1e3 : 0,
          HU = this.primed && XU <= 64 && dU <= 6e4;
        this.word = EU, this.lagUs = cU, this.primed = !0, pU && this.atDefault() && (HU && XU > 0 && this.lags.add(dU, XU), "paced" === aU ? this.frames.add("held") : "drawn" === aU && this.frames.add("drawn"))
      }
      onPeekHeld(UU) {
        UU && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & ed.Qb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(UU) {
        return UU ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), FM)
      }
    }
    var xM = aU(55282);
    const zM = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class BM {
      constructor(UU) {
        this.source = UU, this.now = {
          results: 0,
          workerMs: 0,
          pA: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          pA: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(UU, pU) {
        if (!this.source(this.now)) return this.beforeMs = -1, zM;
        const {
          now: aU,
          before: EU
        } = this, cU = UU - this.beforeMs, XU = this.beforeMs < 0;
        if (this.before = aU, this.now = EU, this.beforeMs = UU, this.generated ||= aU.results > 0, XU || cU <= 0 || !pU || !this.generated) return zM;
        const dU = UU => 6e4 * UU / cU,
          HU = (0, xM.b)(aU.pA, EU.pA),
          sU = (0, xM.b)(aU.replaced, EU.replaced),
          hU = HU + sU > 0;
        return {
          busyness: Math.min(1, (0, xM.b)(aU.workerMs, EU.workerMs) / cU),
          tasksPerMin: dU((0, xM.b)(aU.results, EU.results)),
          keptPerMin: hU ? dU(HU) : null,
          replacedPerMin: hU ? dU(sU) : null
        }
      }
    }
    const uM = Object.freeze({
      drawsPerFrame: null,
      drawsMaxFrame: null,
      glCallsPerFrame: null,
      bodyItemDrawsPerFrame: null
    });

    function YM(UU, pU) {
      if (UU.queries.sceneDraws() < CU.me.BYTES) return !1;
      const aU = UU.memoryData(UU.scratch(), CU.me.BYTES, 4, "the scene draws");
      return null !== aU && (pU.frames = CU.me.frames(aU, 0), pU.draws = CU.me.draws(aU, 0), pU.drawsMax = CU.me.drawsMax(aU, 0), pU.glCalls = CU.me.glCalls(aU, 0), pU.bodyItemDraws = CU.me.bodyItemDraws(aU, 0), !0)
    }
    class NM {
      constructor(UU, pU) {
        this.source = UU, this.isOn = pU, this.read = {
          frames: 0,
          draws: 0,
          drawsMax: 0,
          glCalls: 0,
          bodyItemDraws: 0
        }, this.sums = {
          frames: 0,
          draws: 0,
          drawsMax: 0,
          glCalls: 0,
          bodyItemDraws: 0
        }, this.asks = 0, this.lastAskMs = -1, this.whole = !1
      }
      drawn(UU) {
        UU - this.lastAskMs < 1e3 || (this.isOn() ? this.ask(UU) : this.lastAskMs = UU)
      }
      snapshot(UU, pU) {
        if (!this.isOn()) return uM;
        const aU = this.ask(UU),
          {
            sums: EU,
            asks: cU,
            whole: XU
          } = this;
        return this.restart(), this.whole = aU, XU && pU && 0 !== EU.frames ? {
          drawsPerFrame: EU.draws / EU.frames,
          drawsMaxFrame: EU.drawsMax,
          glCallsPerFrame: 0 === EU.glCalls ? null : EU.glCalls / EU.frames,
          bodyItemDrawsPerFrame: EU.bodyItemDraws / cU
        } : uM
      }
      cut() {
        this.restart(), this.whole = !1
      }
      restart() {
        this.sums = {
          frames: 0,
          draws: 0,
          drawsMax: 0,
          glCalls: 0,
          bodyItemDraws: 0
        }, this.asks = 0
      }
      ask(UU) {
        this.lastAskMs = UU;
        const {
          read: pU,
          sums: aU
        } = this;
        return this.source(pU) ? (pU.frames > 0 && (aU.frames += pU.frames, aU.draws += pU.draws, aU.drawsMax = Math.max(aU.drawsMax, pU.drawsMax), aU.glCalls += pU.glCalls, aU.bodyItemDraws += pU.bodyItemDraws, this.asks++), !0) : (this.whole = !1, !1)
      }
    }
    var LM = aU(6662),
      GM = aU(45138);
    class SM {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
        this.tracker = UU, this.stalled = pU, this.lastBlockingLinkRead = aU, this.firstDrawn = EU, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new GM.b
      }
      animationFrame() {
        this.gap.animationFrame()
      }
      paced() {
        this.gap.paced()
      }
      peeked(UU) {
        this.gap.ran(UU, "held:peek", UU)
      }
      frameTook(UU, pU, aU, EU, cU) {
        const XU = Math.max(pU, aU, EU, cU),
          dU = XU === cU ? "held:draw" : XU === EU ? "held:prep" : XU === aU ? "held:tick" : "held:net";
        this.gap.ran(UU, dU, XU)
      }
      reset() {
        this.lastDrawnMs = -1, this.gap.pause()
      }
      newGame() {
        this.reset(), this.firstDrawnMs = -1
      }
      drawn(UU) {
        this.endGap(UU, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(UU) {
        this.lastDrawnMs >= 0 && this.endGap(UU, !0, !1), this.reset()
      }
      endGap(UU, pU) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const aU = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          EU = this.lastDrawnMs < 0 ? 0 : UU - this.lastDrawnMs;
        this.lastDrawnMs = UU, pU && this.firstDrawnMs < 0 && (this.firstDrawnMs = UU, this.firstDrawn(UU));
        const cU = !this.stallPending && EU > 5e3,
          XU = this.firstDrawnMs >= 0 && UU - this.firstDrawnMs <= gn.b,
          dU = cU ? this.gap.words(pU, UU, this.lastBlockingLinkRead(UU), XU) : "",
          HU = cU ? this.gap.heldRunMs(pU, UU) : 0,
          sU = cU ? (0, gn.A)(EU, this.gap.heldRun) : "",
          hU = cU ? this.gap.focusWord() : null,
          DU = cU ? (0, gn.H)(UU - this.firstDrawnMs) : "",
          vU = cU ? this.gap.seenTimers(UU) : null;
        this.gap.restart(UU), this.stallPending || (null !== vU ? (this.stallPending = !0, aU.endSpan(UU), setTimeout((() => {
          this.stallPending = !1;
          const UU = aU.blockersSinceMark(),
            pU = null === UU ? sU : (0, gn.s)(EU, UU, HU),
            cU = `${(0,gn.D)(EU)} ${DU} ${pU}${null===hU?"":` ${hU}`}`;
          this.stalled(EU, aU.blockingSinceMark(), `${dU} ${cU}`, vU, UU)
        }), 0)) : aU.markFrame(UU))
      }
      stop() {
        this.gap.stop()
      }
    }
    var iM = aU(55285),
      jM = aU(945),
      eM = aU(2042),
      QM = aU(45330),
      tM = aU(45091);
    const JM = 5e3;
    class yM {
      constructor() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
      add(UU) {
        this.ms += UU, this.frames++, UU > jM.db && this.long++, UU >= jM.eb && this.stalls++
      }
      get isLongEnough() {
        return this.ms >= 1e3
      }
      send(UU, pU) {
        this.isLongEnough && pU((0, jM.Fc)(UU, {
          ms: this.ms,
          frames: this.frames,
          longFrames: this.long,
          stalls: this.stalls
        }), this.ms)
      }
      take(UU) {
        this.ms += UU.ms, this.frames += UU.frames, this.long += UU.long, this.stalls += UU.stalls, UU.reset()
      }
      reset() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
    }
    class kM {
      constructor() {
        this.newer = new yM, this.older = new yM, this.newerEndedMs = -1
      }
      get ms() {
        return this.newer.ms + this.older.ms
      }
      add(UU, pU) {
        this.newer.add(UU), this.newerEndedMs = pU
      }
      release(UU, pU) {
        if (this.newer.ms < 1e3 && pU < this.newerEndedMs + 1e3) return;
        UU.take(this.older);
        const aU = this.older;
        this.older = this.newer, this.newer = aU
      }
      releaseAll(UU) {
        UU.take(this.older), UU.take(this.newer)
      }
      drop() {
        this.newer.reset(), this.older.reset()
      }
    }
    class oM {
      constructor() {
        this.after = new yM, this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
      came(UU) {
        this.lastMs = UU, this.firstSinceDrawnMs = Math.min(this.firstSinceDrawnMs, UU)
      }
      get justCame() {
        return this.firstSinceDrawnMs !== 1 / 0
      }
      drawn() {
        this.lastBeforeDrawnMs = this.lastMs, this.firstSinceDrawnMs = 1 / 0
      }
      msBefore(UU, pU) {
        const aU = (UU + pU) / 2;
        return UU - (this.firstSinceDrawnMs <= aU ? this.firstSinceDrawnMs : this.lastBeforeDrawnMs)
      }
      reset() {
        this.after.reset(), this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
    }
    class gM {
      constructor() {
        this.hits = new oM, this.kills = new oM, this.clear = new yM, this.before = new yM, this.held = new kM, this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0, this.lastStartMs = -1
      }
      hit(UU) {
        this.hits.came(UU), this.foughtNow()
      }
      killed(UU) {
        this.kills.came(UU), this.foughtNow()
      }
      died(UU) {
        this.killed(UU), this.clearFromMs = 1 / 0
      }
      respawned(UU) {
        this.clearFromMs = UU + 2e3
      }
      drawn(UU, pU) {
        pU && this.firstStartMs < 0 && (this.firstStartMs = UU), pU && this.lastStartMs >= 0 && this.count(this.lastStartMs, UU), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = pU ? UU : -1
      }
      cut() {
        this.lastStartMs = -1
      }
      get hasFight() {
        return this.hits.after.isLongEnough || this.kills.after.isLongEnough
      }
      take(UU) {
        const {
          hasFight: pU
        } = this;
        return pU && (this.hits.after.send("fight_after_hit", UU), this.kills.after.send("fight_after_kill", UU), this.held.releaseAll(this.clear), this.clear.send("fight_clear", UU), this.before.send("fight_before", UU), this.before.reset()), this.startOver(), pU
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
      count(UU, pU) {
        const aU = pU - UU;
        if (aU > JM) return;
        const EU = this.hits.msBefore(UU, pU),
          cU = this.kills.msBefore(UU, pU);
        EU < 1e3 && this.hits.after.add(aU), cU < 1e3 && this.kills.after.add(aU);
        this.hits.justCame || this.kills.justCame || Math.min(EU, cU) < 2e3 || UU < this.clearFromMs || (this.held.release(this.fought ? this.clear : this.before, pU), (this.fought ? this.wantsClear() : this.wantsBefore(UU)) && this.held.add(aU, pU))
      }
      wantsClear() {
        return this.clear.ms + this.held.ms < Math.max(this.hits.after.ms, this.kills.after.ms)
      }
      wantsBefore(UU) {
        return UU >= this.firstStartMs + 1e4 && this.before.ms + this.held.ms < 6e4
      }
    }
    const mM = Math.random() < .02,
      wM = {
        begun: 0
      };

    function OM(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wM;
      const aU = new gM;
      let EU = null,
        cU = null;
      const XU = pU => {
          EU ??= (0, eM.d)(), aU[pU](UU.frameNowMs())
        },
        dU = (0, GU.j)((() => {
          XU("hit")
        })),
        HU = (0, Ih.p)(ed.Tc.PlayerKilled, (UU => {
          const pU = (0, Ph.h)(UU);
          (0, Ph.e)(pU) && (0, QM.d)(pU.killerEId) && XU("killed")
        })),
        sU = (0, Ih.p)(ed.Tc.CustomKillfeed, (UU => {
          const pU = (0, Ph.h)(UU);
          if ((0, Ph.e)(pU) && (0, Ph.e)(pU.victim) && (0, Ph.e)(pU.killer)) {
            const {
              killer: UU,
              victim: aU
            } = pU;
            void 0 !== aU.eId && null !== aU.eId && (0, QM.d)(UU.eId) && XU("killed")
          }
        })),
        hU = tM.d.events.localPlayerAliveSet.watch((pU => {
          pU ? aU.respawned(UU.frameNowMs()) : XU("died")
        })),
        DU = () => {
          aU.take(((UU, pU) => {
            null !== cU && (0, es._)({
              milestone: "fight_ms",
              ms: pU,
              value: UU,
              location: cU
            })
          })) && (EU = null, cU = null)
        },
        vU = () => {
          DU(), EU = null
        };
      return {
        drawn: XU => {
          aU.drawn(XU, UU.inGame() && !(0, GU.b)()), aU.hasFight && null !== EU && null === cU && pU.begun < 8 && (cU = EU, pU.begun++, (0, es._)({
            milestone: "fight_ms",
            ms: 0,
            value: jM.bb,
            location: EU
          }))
        },
        cut: () => {
          aU.cut()
        },
        newGame: () => {
          aU.newGame()
        },
        take: DU,
        gameLeft: vU,
        stop: () => {
          vU(), dU(), HU(), sU(), hU()
        }
      }
    }
    class UK {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = UU => {
          this.cancel = null;
          const pU = !0 === UU.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let aU = !1;
          for (; this.steps.length > 0 && (UU.timeRemaining() >= 4 || !aU && pU) && (this.runStep(), aU = !0, (0, Tc.e)()););
          aU && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(UU) {
        this.drain(), this.steps = UU, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (UU) {
          queueMicrotask((() => {
            throw UU
          }))
        }
      }
      runStep() {
        const UU = this.steps,
          pU = UU.shift();
        if (void 0 !== pU) try {
          pU() || this.steps !== UU || UU.unshift(pU)
        } catch (aU) {
          throw this.steps = [], aU
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let UU = !1;
          const pU = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            aU = (0, Tc.i)((pU => {
              UU = !0, this.onIdle(pU)
            }), {
              timeoutMs: pU
            });
          UU || (this.cancel = aU)
        }
      }
      unschedule() {
        var UU;
        null === (UU = this.cancel) || void 0 === UU || UU.call(this), this.cancel = null
      }
    }
    var pK = aU(65),
      aK = aU(2351),
      EK = aU(13921),
      cK = aU(3971);

    function XK(UU, pU, aU, EU) {
      return aU > UU.worstMs && (UU.worstMs = aU, UU.worstVerdict = EU), pU - UU.firstFrameMs > 500
    }
    var dK = aU(1436),
      HK = aU(45120);

    function sK(UU, pU) {
      const aU = (0, dK.M)(pU);
      return null === aU || UU.includes(aU) ? null : "dialog" === aU.kind ? "open_dialog" : "page" === aU.kind && aU.page === ia.t.SHOP ? "open_shop" : "open_menu"
    }

    function hK(UU) {
      let pU = (0, HK.z)(),
        aU = null;
      const EU = (0, HK.D)(((EU, cU) => {
        pU = EU, pU ? UU.opened("open_lock") : ((0, HK.h)() && document.hasFocus() && UU.pressed(cU), null !== aU && (UU.opened(aU), aU = null))
      }));
      let cU = Hc.e.get("menuStack");
      const XU = sU.n.subscribe("appManagerUpdated|menuStack", (EU => {
        const XU = sK(cU, EU);
        cU = EU, null !== XU && (!pU || (0, HK.z)() ? UU.opened(XU) : aU = XU)
      }));
      return () => {
        EU(), sU.n.unsubscribe(XU)
      }
    }

    function DK(UU) {
      return jM.Xb.includes(UU)
    }
    class vK {
      constructor(UU) {
        this.deps = UU, this.controls = [], this.lastOpenMs = -1 / 0
      }
      opened(UU) {
        this.lastOpenMs = UU
      }
      add(UU, pU, aU, EU) {
        DK(UU) && this.controls.push(this.picked(`${UU}:${pU}`, aU, 1, EU))
      }
      drawn(UU, pU, aU) {
        if (!this.controls.some((pU => {
            let {
              atMs: aU
            } = pU;
            return UU >= aU
          }))) return;
        const EU = pU <= JM && this.deps.inGame() && !this.deps.screenUp();
        this.controls = this.controls.flatMap((cU => {
          if (UU < cU.atMs) return [cU];
          if (!EU || cU.atMs - this.lastOpenMs < 5e3) {
            const {
              value: pU,
              fromDrawnFrame: aU,
              picks: EU
            } = cU;
            return EU < 3 ? [this.picked(pU, aU, EU + 1, UU)] : []
          }
          return cU.firstFrameMs < 0 && (cU.firstFrameMs = cU.fromDrawnFrame ? UU - pU : UU), XK(cU, UU, pU, aU) ? (this.deps.report({
            milestone: "open_control_frame",
            ms: cU.worstMs,
            value: `${cU.value}:${cU.worstVerdict}`
          }), []) : [cU]
        }))
      }
      stop() {
        this.controls = []
      }
      picked(UU, pU, aU, EU) {
        return {
          value: UU,
          fromDrawnFrame: pU,
          picks: aU,
          atMs: EU + 5e3 + 6e4 * this.deps.random(),
          firstFrameMs: -1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }
      }
    }
    var AK = aU(1288);
    const nK = new Set(["open_emote_wheel_undrawn", "open_emote_wheel_recent", "open_emote_wheel_idle", "open_third_person"]);

    function MK(UU) {
      return null === UU ? "open_emote_wheel_undrawn" : UU < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
    }

    function KK(UU) {
      let pU = -1 / 0,
        aU = -1 / 0,
        EU = !1,
        cU = 0;
      const XU = aU => {
          (EU || 0 !== (4 & aU.buttons) || aU.altKey) && aU.deltaY > 0 && aU.target instanceof HTMLCanvasElement && aU.timeStamp - pU > UU.maxNotchAgeMs && (pU = aU.timeStamp)
        },
        dU = UU => {
          EU = 0 !== (4 & UU.buttons), "mouseup" !== UU.type && EU && 1 === UU.button && UU.target instanceof HTMLCanvasElement && (aU = UU.timeStamp)
        },
        HU = (0, AK.d)("pointermove", (UU => {
          1 === UU.button && dU(UU)
        }));
      window.addEventListener("wheel", XU, {
        capture: !0,
        passive: !0
      }), window.addEventListener("mousedown", dU, {
        capture: !0,
        passive: !0
      }), window.addEventListener("mouseup", dU, {
        capture: !0,
        passive: !0
      });
      const hU = sU.n.subscribe("cameraZoomSet", (aU => {
        const EU = cU,
          XU = pU;
        cU = aU, pU = -1 / 0, EU > 0 || aU <= 0 || UU.leftFirstPerson(XU)
      }));
      return (0, EK.I)((pU => {
        UU.emoteWheelOpened(MK(pU), aU)
      })), {
        forgetInput: () => {
          pU = -1 / 0, aU = -1 / 0, EU = !1
        },
        stop: () => {
          HU(), window.removeEventListener("wheel", XU, {
            capture: !0
          }), window.removeEventListener("mousedown", dU, {
            capture: !0
          }), window.removeEventListener("mouseup", dU, {
            capture: !0
          }), sU.n.unsubscribe(hU), (0, EK.I)(null)
        }
      }
    }
    const VK = Math.random() < .02,
      bK = 1e3,
      CK = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((UU => pK.m[UU]))),
      rK = new Map;
    class TK {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rK;
        this.deps = UU, this.page = pU, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.controls = void 0, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = UU => {
          if ((0, aK.r)(UU)) return;
          if (this.deps.taskBegan(), UU.target instanceof Element && null !== UU.target.closest(".JoystickZone")) return;
          const pU = UU.target instanceof HTMLCanvasElement;
          "pointerdown" !== UU.type && pU || (this.press = {
            atMs: UU.timeStamp,
            forLockOnly: pU
          })
        }, this.onKeyDown = UU => {
          this.deps.taskBegan(), UU.repeat || (this.press = {
            atMs: UU.timeStamp,
            forLockOnly: CK.has(UU.code)
          })
        }, this.onKeyUp = UU => {
          this.deps.taskBegan(), "Escape" === UU.key && (this.press = {
            atMs: UU.timeStamp,
            forLockOnly: !0
          })
        }, this.controls = new vK(UU)
      }
      listen() {
        const UU = new AbortController,
          {
            signal: pU
          } = UU,
          aU = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [dU, HU] of aU) window.addEventListener(dU, HU, {
          capture: !0,
          passive: !0,
          signal: pU
        });
        const EU = ["pointerlockchange", "fullscreenchange"];
        for (const dU of EU) window.addEventListener(dU, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: pU
        });
        for (const dU of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...EU]) window.addEventListener(dU, this.deps.taskEnded, {
          passive: !0,
          signal: pU
        });
        const cU = hK({
            pressed: UU => {
              this.press = {
                atMs: UU,
                forLockOnly: !1
              }
            },
            opened: UU => {
              this.opened(UU, performance.now())
            }
          }),
          XU = (0, cK.m)((() => {
            (0, cK.d)() && this.opened("open_chat", performance.now())
          }));
        this.emoteWheelAndZoom = KK({
          maxNotchAgeMs: bK,
          emoteWheelOpened: (UU, pU) => {
            this.emoteWheelOpened(UU, pU, performance.now())
          },
          leftFirstPerson: UU => {
            this.leftFirstPerson(UU, performance.now())
          }
        }), this.unlisten = () => {
          var pU;
          UU.abort(), null === (pU = this.emoteWheelAndZoom) || void 0 === pU || pU.stop(), cU(), XU()
        }
      }
      stop() {
        var UU;
        null === (UU = this.unlisten) || void 0 === UU || UU.call(this), this.unlisten = null, this.hidden(), this.controls.stop()
      }
      drawn(UU, pU) {
        const aU = UU - this.lastDrawnMs;
        this.lastDrawnMs = UU, this.drewLast = !0, this.controls.drawn(UU, aU, pU);
        const {
          open: EU,
          ending: cU
        } = this;
        if (null !== cU && (this.ending = null, aU <= JM && this.deps.inGame() && (XK(cU, UU, aU, pU), this.reportWorst(cU))), null !== EU) {
          if (EU.firstFrameMs < 0) {
            if (EU.firstFrameMs = UU, aU > JM || "open_third_person" === EU.moment) return
          } else if (aU > JM || !this.deps.inGame()) return void(this.open = null);
          XK(EU, UU, aU, pU) && (this.reportWorst(EU), this.open = null, this.controls.add(EU.moment, EU.turn, EU.inDrawnFrame, UU))
        }
      }
      reportWorst(UU) {
        this.deps.report({
          milestone: "open_worst_frame",
          ms: UU.worstMs,
          value: `${UU.moment}:${UU.turn}:${UU.worstVerdict}`
        })
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(UU) {
        this.drewLast = !1;
        const {
          open: pU
        } = this;
        if (null === pU || pU.shown || pU.firstFrameMs < 0) return;
        pU.shown = !0;
        const aU = UU - pU.pressMs;
        aU > 5e3 ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: aU,
          value: `${pU.moment}:${pU.turn}`
        })
      }
      hidden() {
        var UU;
        this.open = null, this.ending = null, this.press = null, null === (UU = this.emoteWheelAndZoom) || void 0 === UU || UU.forgetInput(), this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(UU, pU) {
        if (this.controls.opened(pU), !this.deps.inGame()) return;
        const aU = this.countOpen(UU),
          {
            press: EU
          } = this;
        this.open = null, null === EU || pU - EU.atMs > bK || EU.forLockOnly && "open_lock" !== UU || this.watch(UU, aU, EU.atMs) && (this.press = null)
      }
      emoteWheelOpened(UU, pU, aU) {
        var EU, cU;
        if (this.controls.opened(aU), !this.deps.inGame()) return;
        const {
          open: XU
        } = this, dU = Math.max(null !== (EU = null === (cU = this.press) || void 0 === cU ? void 0 : cU.atMs) && void 0 !== EU ? EU : -1 / 0, pU);
        if (null !== XU && nK.has(XU.moment) && XU.pressMs === dU) return;
        const HU = this.countOpen(UU);
        (null === XU || nK.has(XU.moment)) && (this.open = null, aU - dU <= bK && this.watch(UU, HU, dU))
      }
      leftFirstPerson(UU, pU) {
        if (this.controls.opened(pU), !this.deps.inGame()) return;
        const {
          open: aU
        } = this;
        if (null !== aU && nK.has(aU.moment) && (this.ending = aU, this.open = null), pU - UU > bK) return;
        const EU = this.countOpen("open_third_person");
        null === this.open && this.watch("open_third_person", EU, UU)
      }
      countOpen(UU) {
        var pU;
        const aU = null !== (pU = this.page.get(UU)) && void 0 !== pU ? pU : {
          seen: 0,
          timed: 0
        };
        return this.page.set(UU, aU), {
          counts: aU,
          turn: 0 === aU.seen++ ? "turn_first" : "turn_later"
        }
      }
      watch(UU, pU, aU) {
        let {
          counts: EU,
          turn: cU
        } = pU;
        if (EU.timed >= 3) return !1;
        EU.timed++;
        const XU = this.drewLast && this.deps.inFrame() && "open_third_person" !== UU;
        return this.open = {
          moment: UU,
          turn: cU,
          inDrawnFrame: XU,
          pressMs: aU,
          firstFrameMs: XU ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }, !0
      }
    }

    function fK(UU, pU) {
      if (!VK) return null;
      const aU = new TK({
        inGame: () => UU.inGame(),
        inFrame: () => UU.inFrame(),
        screenUp: () => Hc.e.get("menuStack").length > 0 || (0, cK.d)() || (0, EK.b)(),
        random: Math.random,
        taskBegan: () => {
          pU.missedFrames.onTask(performance.now())
        },
        taskEnded: () => {
          pU.missedFrames.onTaskEnd(performance.now())
        },
        report: es._
      });
      return aU.listen(), pU.judgeFrames((UU => {
        aU.rendered(UU)
      })), aU
    }
    var WK = aU(2231),
      qK = aU(1041),
      lK = aU(8662),
      RK = aU(45345);
    const FK = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class PK {
      constructor(UU) {
        this.deps = UU, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = UU.startedHiddenAtMs, this.hiddenFromStart = UU.startedHiddenAtMs >= 0
      }
      visibilityChanged(UU, pU) {
        if (UU) return this.end(pU, !0), this.hiddenAtMs = pU, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const aU = pU - this.hiddenAtMs,
          EU = this.hiddenFromStart,
          cU = EU ? RK.g : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(pU);
        const XU = this.deps.menuOpen(),
          dU = XU && !this.menuSeen;
        this.menuSeen ||= XU, !this.deps.sampled || aU < 1e3 || this.sent >= 5 || (this.show = {
          showMs: pU,
          hiddenMs: aU,
          showIndex: this.shows,
          hideCause: cU,
          startedHidden: EU,
          menuOpen: XU,
          firstMenuShow: dU,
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
      animationFrame(UU) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const pU = this.show;
        if (null !== pU) {
          if (pU.firstRafMs < 0) pU.firstRafMs = UU;
          else {
            const aU = UU - pU.lastRafMs;
            pU.firstGapMs < 0 && (pU.firstGapMs = aU), pU.longestGapMs = Math.max(pU.longestGapMs, aU)
          }
          pU.lastRafMs = UU, UU - pU.showMs >= 2e3 && this.end(UU, !1)
        }
      }
      frameRan(UU, pU) {
        const aU = this.show;
        null !== aU && ("skipped" === pU ? aU.frameSkipped = !0 : (0, lK.e)(pU) && aU.coreRenderUs < 0 && (aU.coreRenderUs = UU.headerWord(ed.mb.RenderUs)))
      }
      stop() {
        var UU, pU;
        null === (UU = this.show) || void 0 === UU || null === (pU = UU.longFrames) || void 0 === pU || pU.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(UU, pU) {
        const aU = this.show;
        if (null === aU) return;
        this.show = null, this.sent++;
        const EU = {
          hidden_ms: Math.round(aU.hiddenMs),
          window_ms: Math.round(UU - aU.showMs),
          show_index: aU.showIndex
        };
        Number.isNaN(aU.hideCause.blurToHideMs) || (EU.blur_to_hide_ms = Math.round(aU.hideCause.blurToHideMs)), Number.isNaN(aU.hideCause.lockLossToHideMs) || (EU.lock_loss_to_hide_ms = Math.round(aU.hideCause.lockLossToHideMs)), aU.firstRafMs >= 0 && (EU.show_to_first_raf_ms = Math.round(Math.max(0, aU.firstRafMs - aU.showMs))), aU.firstGapMs >= 0 && (EU.first_gap_ms = Math.round(aU.firstGapMs), EU.longest_gap_2s_ms = Math.round(aU.longestGapMs)), null !== aU.longFrames && (EU.loaf_blocking_2s_ms = Math.round(aU.longFrames.blockingBetween(aU.showMs, Math.min(UU, aU.showMs + 2e3))), aU.longFrames.stop()), aU.coreRenderUs >= 0 && (EU.core_render_us = aU.coreRenderUs), this.deps.send({
          values: EU,
          context: {
            client: "wasm",
            renderer: FK[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== aU.lossesAtShow),
            frame_skipped: String(aU.frameSkipped),
            menu_open_at_show: String(aU.menuOpen),
            first_menu_show_this_page: String(aU.firstMenuShow),
            in_game: String(aU.inGame),
            rehid: String(pU),
            started_hidden: String(aU.startedHidden),
            hide_reason: aU.hideCause.reason
          }
        })
      }
    }

    function IK() {
      var UU, pU;
      if ("undefined" === typeof PerformanceObserver || null === (UU = null === (pU = PerformanceObserver.supportedEntryTypes) || void 0 === pU ? void 0 : pU.includes("long-animation-frame")) || void 0 === UU || !UU) return null;
      const aU = [],
        EU = UU => {
          aU.push(...UU)
        },
        cU = new PerformanceObserver((UU => {
          EU(UU.getEntries())
        }));
      return cU.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(UU, pU) {
          EU(cU.takeRecords());
          let XU = 0;
          for (const EU of aU) EU.startTime + EU.duration > UU && EU.startTime < pU && (XU += EU.blockingDuration);
          return XU
        },
        stop() {
          cU.disconnect()
        }
      }
    }

    function ZK(UU) {
      const pU = kn.thisPageLoadSampled;
      let aU = 0;
      if (pU && "webgpu" !== UU.backend) {
        UU.canvas.addEventListener("webglcontextlost", (() => {
          aU++
        }))
      }
      const EU = new RK.c,
        cU = new PK({
          sampled: pU,
          backend: UU.backend,
          menuOpen: WK.s,
          inGame: () => UU.inGame(),
          renderLosses: () => aU + qK.D.inPage(),
          startedHiddenAtMs: document.hidden ? performance.now() : -1,
          longFrames: IK,
          hideCauses: EU,
          send: UU => {
            let {
              values: pU,
              context: aU
            } = UU;
            (0, kn.logClientMeasurement)("tab_show_frames", pU, aU)
          }
        });
      return pU && EU.listen(), cU
    }
    var xK = aU(40236),
      zK = aU(45129);
    var BK = aU(6815),
      uK = aU(4782),
      YK = aU(856),
      NK = aU(938),
      LK = aU(993),
      GK = aU(996),
      SK = aU(7650),
      iK = aU(7629),
      jK = aU(823),
      eK = aU(6627),
      QK = aU(8104),
      tK = aU(43220),
      JK = aU(6562),
      yK = aU(43036),
      kK = aU(42973),
      oK = aU(40223);
    const gK = {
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
    class mK {
      constructor(UU) {
        this.update = UU, this.data = {}, this.fields = OK(), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, SK.d)({
          refreshHz: UU.frame.refreshHz,
          msaa: UU.shell.msaa(),
          autoMsaaOff: (0, oK.e)()
        })
      }
      step(UU) {
        const pU = Math.min(this.fields.length, this.next + UU);
        for (; this.next < pU; this.next++) {
          const UU = this.fields[this.next].name;
          this.data[UU] = UV(UU, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let wK = null;

    function OK() {
      return wK ??= (0, uK.f)(), wK
    }

    function UV(UU, pU, aU) {
      var EU, cU, XU, dU, HU;
      const {
        shell: sU,
        frame: hU,
        pacing: DU,
        fps: vU,
        initialFps: AU,
        lightFailures: nU,
        colyseusPing: MU,
        page: KU,
        spotDrawn: VU,
        worn: bU,
        worldgen: CU,
        sceneDraws: rU
      } = pU, {
        canvas: TU
      } = sU;
      let fU;
      if ((0, YK.gc)(UU)) fU = (0, fM.e)(UU);
      else if ((0, fM.h)(UU)) fU = KU[UU];
      else if ((0, SK.e)(UU)) fU = aU[UU];
      else switch (UU) {
        case "fps":
          fU = vU;
          break;
        case "uh":
          fU = AU;
          break;
        case "Sh":
          fU = (0, bn.E)((0, zK.g)().n);
          break;
        case "ih":
          fU = Math.max(TU.width, TU.height);
          break;
        case "jh":
          fU = Math.min(TU.width, TU.height);
          break;
        case "eh":
          fU = navigator.hardwareConcurrency || null;
          break;
        case "Qh":
          fU = (0, Yh.getWebGpuSupported)();
          break;
        case "Jh":
          fU = null === sU.fallbackReason ? null : gK[sU.fallbackReason];
          break;
        case "yh":
          fU = hU.cpuFrameMs;
          break;
        case "kh":
          fU = hU.refreshHz;
          break;
        case "gh":
          fU = hU.cpuBottleneck;
          break;
        case "mh":
          fU = hU.frameIntervalCv;
          break;
        case "wh":
          fU = hU.frameMs;
          break;
        case "Oh":
          fU = hU.tickMs;
          break;
        case "sD":
          fU = hU.mainBusyShare;
          break;
        case "hD":
          fU = hU.mainProbeDelayMs;
          break;
        case "UD":
          fU = hU.longAnimationFramesPerMin;
          break;
        case "pD":
          fU = hU.longAnimationFrameTimeShare;
          break;
        case "aD":
          fU = hU.longAnimationFrameScriptShare;
          break;
        case "ED":
          fU = hU.framesOver50msPerMin;
          break;
        case "cD":
          fU = hU.framesOver100msPerMin;
          break;
        case "XD":
          fU = hU.missedFramesPerMin;
          break;
        case "dD":
          fU = hU.missedFramesMainIdlePerMin;
          break;
        case "DD":
          fU = hU.gpuPassMs;
          break;
        case "vD":
          fU = hU.gpuSubmitToDoneMs;
          break;
        case "AD":
          fU = DU.lagP50Ms;
          break;
        case "nD":
          fU = DU.lagP90Ms;
          break;
        case "MD":
          fU = DU.heldShare;
          break;
        case "PD":
          fU = (0, Gn.h)(nU);
          break;
        case "Gh":
          fU = MU;
          break;
        case "KD":
        case "VD":
        case "bD":
        case "CD":
        case "rD":
        case "TD":
        case "fD":
        case "WD":
        case "qD":
        case "lD":
        case "RD":
        case "uD":
        case "YD":
          fU = null;
          break;
        case "ZD":
          fU = CU.busyness;
          break;
        case "xD":
          fU = CU.tasksPerMin;
          break;
        case "zD":
          fU = CU.keptPerMin;
          break;
        case "BD":
          fU = CU.replacedPerMin;
          break;
        case "ND":
          fU = bU.wearers;
          break;
        case "LD":
          fU = rU.drawsPerFrame;
          break;
        case "GD":
          fU = rU.drawsMaxFrame;
          break;
        case "SD":
          fU = rU.glCallsPerFrame;
          break;
        case "iD":
          fU = rU.bodyItemDrawsPerFrame;
          break;
        case "Xv":
          fU = (0, Yh.getPlatformType)();
          break;
        case "dv":
          fU = (0, Yh.getGpuVendor)();
          break;
        case "Hv":
          fU = yK.d[sU.backend];
          break;
        case "sv":
          fU = (0, jK.c)();
          break;
        case "hv":
          fU = (0, Yh.getOperatingSystem)();
          break;
        case "Dv":
          fU = (0, Yh.getTrafficSource)();
          break;
        case "vv":
          fU = null !== (EU = Hc.e.get("gameEntrySource")) && void 0 !== EU ? EU : NK.g;
          break;
        case "Av":
          fU = null !== (cU = hU.frameLimiter) && void 0 !== cU ? cU : NK.g;
          break;
        case "nv":
          fU = (0, LK.j)();
          break;
        case "Mv":
          fU = null !== (XU = (0, GK.i)()) && void 0 !== XU ? XU : NK.g;
          break;
        case "Kv":
          fU = (0, LK.e)(TU.width, TU.height);
          break;
        case "Vv":
          fU = (0, uK.j)(-(new Date).getTimezoneOffset());
          break;
        case "lv":
          fU = null !== (dU = sU.fallbackReason) && void 0 !== dU ? dU : NK.g;
          break;
        case "Pv":
          fU = "ready";
          break;
        case "Iv":
          fU = (0, Yh.getSoftwareRenderer)();
          break;
        case "Cv":
          fU = (0, eK.b)();
          break;
        case "rv":
          fU = (0, QK.h)().replayState;
          break;
        case "Tv":
          fU = (0, QK.h)().replaySelection;
          break;
        case "fv":
          fU = null !== sU.shaderPackReach() ? "true" : "false";
          break;
        case "Wv":
          fU = tK.shaderPackPage.presetLabel(null !== sU.shaderPackReach());
          break;
        case "qv": {
          const UU = sU.shaderPackImpl();
          fU = null === UU ? "none" : (0, kK.i)(UU, VU);
          break
        }
        case "Zv":
          fU = null !== (HU = sU.shaderPackReach()) && void 0 !== HU && HU.sceneDepth ? "true" : "false";
          break;
        case "xv":
          fU = (0, kK.k)(sU.shaderPackReach());
          break;
        case "zv":
          fU = (0, JK.b)();
          break;
        case "Bv":
          fU = qK.C;
          break;
        case "iv":
          fU = (0, fM.i)();
          break;
        case "jv":
          fU = iK.b;
          break;
        case "ev":
          fU = bU.shownBand;
          break;
        case "Qv":
          fU = bU.nearBand;
          break;
        case "bv": {
          const UU = sU.vG();
          fU = null === UU ? NK.g : String(UU);
          break
        }
        case "Rv":
        case "Fv":
          fU = NK.g;
          break;
        default:
          throw new Error(`Unhandled field name: ${UU}`)
      }
      if (void 0 === fU) throw new Error(`Metric ${UU} has no value`);
      return fU
    }

    function pV(UU) {
      return new aV(UU)
    }
    class aV {
      constructor(UU) {
        var pU, EU, cU, XU;
        this.shell = UU, this.tracker = new VM, this.gpu = new RM, this.pacing = new ZM, this.worldgen = void 0, this.sceneDraws = void 0, this.flushTimer = void 0, this.sending = new UK, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.joinedSinceNone = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new qM, this.covered = !1, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.gameJoinedMs = 0, this.mainStall = new SM(this.tracker, ((UU, pU, aU, EU, cU) => {
          this.shell.mainStalled(UU, pU, aU, EU, cU)
        }), (UU => this.shell.nG(UU)), (UU => {
          this.shell.firstDrawn(UU)
        })), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || this.flush(), this.stopFirstFlushPoll())
        }, this.onVisibility = UU => {
          var pU, aU;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), document.hidden || this.restartFpsSpan(), this.showFrames.visibilityChanged(document.hidden, UU.timeStamp), document.hidden) && (null === (pU = this.opens) || void 0 === pU || pU.hidden(), null === (aU = this.fights) || void 0 === aU || aU.take(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          var UU;
          this.mainStall.unloading(), null === (UU = this.fights) || void 0 === UU || UU.cut()
        }, this.onPageHide = () => {
          var UU;
          null === (UU = this.fights) || void 0 === UU || UU.take(), this.sending.drain()
        }, this.showFrames = ZK(UU), this.opens = fK(UU, this.tracker.limiterTelemetry), this.fights = (pU = UU, mM ? OM(pU) : null), this.worldgen = new BM(UU.readWorldgenCounts), this.sceneDraws = new NM((pU => {
          const aU = UU.coreApi();
          return null !== aU && YM(aU, pU)
        }), (() => "webgl1" !== UU.backend && (0, LM.e)())), (0, xK.f)(UU.backend, UU.canvas, UU.adapterVendor), this.tracker.start((() => !UU.inGame() || this.covered), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), EU = "wasm", cU = () => {
          const {
            n: pU,
            sampleCount: aU
          } = (0, zK.g)();
          return `${UU.backend}, quality steps aim at up to ${BK.d.target.maxFps} fps, pixel n ${pU}, msaa ${aU}`
        }, XU = pU => {
          pU.setLoadCounts(UU.readLoadCounts), this.frameDebug = pU, null !== this.game && pU.joined(!0, this.gameJoinedMs)
        }, (0, ic.m)("frame") && aU.e(44).then((() => aU(66648))).then((UU => {
          let {
            startFrameDebug: pU
          } = UU;
          XU(pU(EU, cU()))
        }), (UU => {
          console.error("[debug:frame] the frame topic didn't load", UU)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(UU) {
        var pU;
        const aU = this.shell.covered();
        aU !== this.covered && this.coverChanged(aU), this.mainStall.animationFrame(), this.showFrames.animationFrame(UU), this.tracker.onAnimationFrame(UU), null === (pU = this.frameDebug) || void 0 === pU || pU.animationFrame()
      }
      coverChanged(UU) {
        var pU, aU;
        UU && (this.mainStall.paused(performance.now()), null === (pU = this.opens) || void 0 === pU || pU.hidden(), null === (aU = this.fights) || void 0 === aU || aU.cut());
        this.sceneDraws.cut(), this.covered = UU, this.tracker.onVisibilityChange(), this.pacedCpuMs = 0, this.restartFpsSpan()
      }
      restartFpsSpan() {
        this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
      }
      lastAnsweredPing() {
        return this.ping.lastAnswered()
      }
      sendsWent(UU, pU, aU) {
        this.ping.onFrame(UU.headerWord(ed.mb.PingSent), pU), this.sendsStartMs = pU, this.sendsEndMs = aU
      }
      frameRan(UU, pU, aU, EU) {
        var cU;
        this.ping.onFrame(UU.headerWord(ed.mb.PingSent), aU);
        const XU = this.tracker;
        this.pacing.onFrame(UU, XU.isSampling(), EU);
        const dU = UU.headerWord(ed.mb.TickUs) / 1e3 + (0, XH.U)();
        var HU;
        (XU.ZC(dU), this.showFrames.frameRan(UU, EU), null !== this.game) && (null === (HU = this.frameDebug) || void 0 === HU || HU.inGame());
        const sU = this.sendsStartMs >= pU ? this.sendsEndMs - this.sendsStartMs : 0,
          hU = Math.max(0, aU - pU - dU - sU);
        if ("drawn" !== EU) {
          var DU, vU;
          if (null === (DU = this.frameDebug) || void 0 === DU || DU.wasmFrame(UU, pU, aU, EU, XU.isSampling(), dU), XU.limiterTelemetry.missedFrames.onUndrawnFrame(pU, aU), null === (vU = this.opens) || void 0 === vU || vU.undrawn(), "paced" === EU) this.pacedCpuMs += hU, this.mainStall.paced();
          else if ("skipped" === EU) {
            var AU;
            this.mainStall.reset(), null === (AU = this.fights) || void 0 === AU || AU.cut()
          }
          return void this.frameTook(UU, aU - pU, dU)
        }
        var nU, MU;
        (this.followGame(), null === (cU = this.frameDebug) || void 0 === cU || cU.wasmFrame(UU, pU, aU, EU, XU.isSampling(), dU), this.mainStall.drawn(pU), this.frameTook(UU, aU - pU, dU), XU.onFrameStart(pU), this.covered) || (null === (nU = this.opens) || void 0 === nU || nU.drawn(pU, XU.limiterTelemetry.missedFrames.verdict), null === (MU = this.fights) || void 0 === MU || MU.drawn(pU));
        this.gpu.onFrame(UU.headerWord(ed.mb.GpuSampled), UU.headerWord(ed.mb.GpuTimed), UU.headerWord(ed.mb.GpuFrameUs), XU.isSampling()) && XU.onGpuSampleStarted(), XU.onFrameCpu(hU + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(pU), this.sceneDraws.drawn(pU)
      }
      frameTook(UU, pU, aU) {
        this.mainStall.frameTook(pU, UU.headerWord(ed.mb.NetDrainUs) / 1e3, aU, UU.headerWord(ed.mb.RenderPrepUs) / 1e3, UU.headerWord(ed.mb.RenderDrawUs) / 1e3)
      }
      peeked(UU, pU) {
        this.mainStall.peeked(pU - UU)
      }
      framePaced() {
        var UU;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (UU = this.frameDebug) || void 0 === UU || UU.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        null === this.shell.joinedGame() && (this.joinedSinceNone = !0), this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var UU, pU, aU;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), null === (UU = this.frameDebug) || void 0 === UU || UU.left(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (pU = this.opens) || void 0 === pU || pU.stop(), null === (aU = this.fights) || void 0 === aU || aU.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const UU = this.shell.joinedGame();
        if (UU !== this.game) {
          var pU;
          const XU = null === this.game;
          if (this.game = UU, null !== UU) {
            var aU;
            const UU = XU || this.joinedSinceNone;
            UU && (this.gameJoinedMs = performance.now()), null === (aU = this.frameDebug) || void 0 === aU || aU.joined(UU)
          } else {
            var EU;
            null === (EU = this.frameDebug) || void 0 === EU || EU.left()
          }
          var cU;
          if (this.joinedSinceNone = !1, this.tracker.snapshotAndReset(), null === (pU = this.fights) || void 0 === pU || pU.gameLeft(), this.pacing.onJoin(), this.sceneDraws.cut(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, XU) this.mainStall.newGame(), null === (cU = this.fights) || void 0 === cU || cU.newGame();
          else this.mainStall.reset()
        }
        return null !== UU
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(UU) {
        if (this.covered) return;
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = UU
        }
        this.fpsFrames++;
        const pU = UU - this.fpsSpanStartMs;
        if (!(pU < WM.c)) {
          if (!document.hidden) {
            const aU = 1e3 * this.fpsFrames / pU;
            this.firstSpanFps ??= aU, this.initialFps = this.firstSpanFps, this.fpsOverTime = aU, (0, yd.g)({
              fps: aU,
              startMs: this.fpsSpanStartMs,
              endMs: UU
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = UU
        }
      }
      flush() {
        this.sending.drain();
        const UU = this.followGame(),
          {
            cpuFrameMs: pU,
            refreshHz: aU,
            cpuBottleneck: EU,
            frameIntervalCv: cU,
            ...XU
          } = this.tracker.snapshotAndReset(),
          dU = this.shell.inGame(),
          HU = dU && this.inGameAtLastFlush,
          sU = HU ? XU : AM(XU),
          hU = this.pacing.snapshotAndReset(HU),
          DU = (0, iM.j)();
        this.inGameAtLastFlush = dU;
        const vU = this.shell.canSend(),
          AU = this.ranSinceFlush && vU,
          nU = this.worldgen.snapshot(performance.now(), AU),
          MU = this.sceneDraws.snapshot(performance.now(), AU && HU && !this.covered);
        this.ranSinceFlush = !document.hidden && vU, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const KU = this.shell.shaderPackSpotFrames(),
          VU = this.spotFramesAtLastFlush,
          bU = null !== KU && null !== VU && KU !== VU && KU > 0;
        if (this.spotFramesAtLastFlush = KU, !UU || !vU) return;
        const CU = !this.hasFlushedSinceConnect;
        this.hasFlushedSinceConnect = !0;
        const rU = performance.now(),
          TU = (0, fM.v)((0, fM.r)(rU), this.unsentPage),
          fU = new mK({
            shell: this.shell,
            frame: {
              cpuFrameMs: pU,
              refreshHz: aU,
              cpuBottleneck: EU,
              frameIntervalCv: cU,
              ...sU
            },
            pacing: hU,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: TU,
            spotDrawn: bU,
            worn: DU,
            worldgen: nU,
            sceneDraws: MU
          }),
          WU = this.game;
        let qU = null,
          lU = !1;
        this.sending.start([() => fU.step(40), () => (qU = EV(fU.data), !0), () => (lU = null !== qU && this.send(WU, TU, qU), !0), () => (lU && (0, fM.p)(fU.data, "wasm", rU), !0)]), (document.hidden || CU) && this.sending.drain()
      }
      send(UU, pU, aU) {
        return this.shell.joinedGame() === UU && this.shell.canSend() ? uX(this.shell.writeCmd, VU.Rd, aU) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Gn.e), !0) : (this.unsentPage = pU, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = pU, !1)
      }
    }

    function EV(UU) {
      const pU = (0, Ga.g)((0, LX.j)(UU)),
        aU = new Uint8Array(CU.qe.BYTES + pU.length);
      return new DataView(aU.buffer).setUint16(0, LX.c.AnalyticsUpdate, !0), aU.set(pU, CU.qe.BYTES), aU
    }
    var cV = aU(1944),
      XV = aU(1179),
      dV = aU(1297),
      HV = aU(871),
      sV = aU(43353),
      hV = aU(8477);
    const DV = new Set(["forward", "backward", "left", "right"].flatMap((UU => pK.m[UU]))),
      vV = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class AV {
      constructor(UU) {
        this.deps = UU, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(UU, pU, aU) {
        const EU = nV(UU, pU);
        !this.reported && null !== EU && this.deps.inTouchLayout() && (this.held.add(EU), this.keys.add(`${UU||"none"}/${pU}`), this.since ??= aU)
      }
      keyUp(UU, pU) {
        const aU = nV(UU, pU);
        null !== aU && this.held.delete(aU), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(UU) {
        if (this.reported || null === this.since) return;
        const pU = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === pU) return void this.releaseAll();
        if (UU - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, pU)), this.padInHold ||= this.deps.padActive(), UU - this.since < 1500) return;
        const aU = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, aU || this.stillHolds++, (aU || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: aU,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (aU ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function nV(UU, pU) {
      if ("" !== UU) return DV.has(UU) ? UU : null;
      const aU = pU.toLowerCase();
      return vV.has(aU) ? aU : null
    }

    function MV(UU) {
      if (null === UU || void 0 === UU || !UU.isCoreRunning || !UU.localPlayerAlive()) return null;
      const pU = UU.api.apiView;
      return Math.hypot(CU.x.localVel(pU, 0, 0), CU.x.localVel(pU, 0, 2))
    }

    function KV() {
      const UU = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((UU => UU ? [UU.id.slice(0, 60)] : []));
      return UU.length > 0 ? UU.join(" | ") : "none"
    }

    function VV(UU) {
      const pU = UU.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, kn.logClientLineFromEveryPage)(pU, {
        ...(0, dV.c)(),
        client: "wasm",
        keys: UU.keys.slice(0, 120),
        holds: String(UU.holds),
        max_speed: UU.maxSpeed.toFixed(2),
        active_device: Hc.e.get("activeInputDevice"),
        pads: KV().slice(0, 160),
        pad_holds: String(UU.padHolds),
        focused: String(document.hasFocus()),
        site: HV.siteUsed,
        mobile: String((0, Yh.isMobile)()),
        sv: (0, jK.c)(),
        android: String((0, XV.e)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, XV.k)(navigator.userAgent))
      })
    }

    function bV(UU) {
      const pU = new AV({
        speed: () => MV(UU()),
        inTouchLayout: () => Hc.e.get("isTouchScreen") && "inGame" === Hc.e.get("gameState") && !(0, WK.s)(),
        joystickPushed: sV.g,
        padActive: cV.m,
        report: VV
      });
      let aU = 0;
      const EU = () => {
          window.clearInterval(aU), aU = 0
        },
        cU = UU => {
          UU.repeat || (0, hV.e)(UU.target) || (pU.keyDown(UU.code, UU.key, performance.now()), pU.timing && 0 === aU && (aU = window.setInterval((() => {
            pU.sample(performance.now()), pU.done ? HU() : pU.timing || EU()
          }), 100)))
        },
        XU = UU => {
          pU.keyUp(UU.code, UU.key)
        },
        dU = () => {
          pU.releaseAll()
        };
      window.addEventListener("keydown", cU, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", XU, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", dU);
      const HU = () => {
        EU(), window.removeEventListener("keydown", cU, {
          capture: !0
        }), window.removeEventListener("keyup", XU, {
          capture: !0
        }), window.removeEventListener("blur", dU)
      };
      return HU
    }
    var CV = aU(10648);
    const rV = (0, VE.n)("Noticeboard"),
      TV = (0, VE.n)("Standing Noticeboard|meta|rot4|lrud");

    function fV(UU) {
      return rV <= UU && UU <= TV
    }
    const WV = new Uint8Array(TV - rV + 1);
    for (let Eb = rV; Eb <= TV; Eb++) WV[Eb - rV] = (0, CV.p)(VE.l[Eb].meta.metaStr);
    const qV = 64,
      lV = qV * qV,
      [RV, FV, PV, IV] = [0, 1, 2, 3];

    function ZV(UU) {
      var pU, aU;
      return "string" === typeof(null === UU || void 0 === UU || null === (pU = UU.persisted) || void 0 === pU || null === (aU = pU.shared) || void 0 === aU ? void 0 : aU.text)
    }

    function xV(UU, pU) {
      let [aU, , EU] = pU;
      const [cU, , XU] = CV.r[UU][FV];
      return aU * cU + EU * XU
    }

    function zV(UU, pU, aU) {
      return aU[1] - pU[1] || xV(UU, pU) - xV(UU, aU)
    }

    function BV(UU, pU, aU, EU, cU) {
      var XU;
      let dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU(pU[0], pU[1], pU[2]);
      if (!(WV[dU - rV] & 1 << aU)) return null;
      const [HU, sU, hU] = CV.r[cU][aU], DU = [pU[0] + HU, pU[1] + sU, pU[2] + hU], vU = UU(DU[0], DU[1], DU[2]), AU = null === (XU = VE.l[vU]) || void 0 === XU ? void 0 : XU.meta;
      return (null === AU || void 0 === AU ? void 0 : AU.rootId) === EU && AU.rot === cU && WV[vU - rV] & 1 << (1 ^ aU) ? DU : null
    }

    function uV(UU, pU, aU, EU) {
      const cU = UU(pU, aU, EU);
      if (!fV(cU)) return null;
      const {
        rootId: XU,
        rot: dU
      } = VE.l[cU].meta, HU = (pU, aU) => {
        let EU = pU,
          cU = 1;
        for (let HU = BV(UU, EU, aU, XU, dU); HU && cU < qV; HU = BV(UU, EU, aU, XU, dU)) EU = HU, cU++;
        return {
          end: EU,
          cells: cU
        }
      }, sU = HU(HU([pU, aU, EU], RV).end, PV).end, hU = HU(sU, FV).cells, [DU, , vU] = CV.r[dU][FV];
      let AU = 1;
      UU: for (; AU < qV; AU++)
        for (let pU = 0; pU < hU; pU++)
          if (!BV(UU, [sU[0] + DU * pU, sU[1] - AU + 1, sU[2] + vU * pU], IV, XU, dU)) break UU;
      return {
        anchor: sU,
        rootId: XU,
        rot: dU,
        width: hU,
        height: AU
      }
    }

    function YV(UU) {
      let {
        anchor: pU,
        rot: aU,
        width: EU,
        height: cU
      } = UU;
      const [XU, , dU] = CV.r[aU][FV], HU = [];
      for (let sU = 0; sU < cU; sU++)
        for (let UU = 0; UU < EU; UU++) HU.push([pU[0] + XU * UU, pU[1] - sU, pU[2] + dU * UU]);
      return HU
    }

    function NV(UU, pU) {
      for (const aU of YV(UU))
        if (ZV(pU(aU[0], aU[1], aU[2]))) return aU;
      return null
    }

    function LV(UU, pU, aU, EU, cU) {
      const XU = UU(aU, EU, cU);
      if (!fV(XU)) return null;
      const {
        rootId: dU,
        rot: HU
      } = VE.l[XU].meta, sU = [
        [aU, EU, cU]
      ], hU = new Set([sU[0].join()]);
      let DU = sU[0],
        vU = null;
      for (let AU = 0; AU < sU.length; AU++) {
        const aU = sU[AU];
        if (zV(HU, aU, DU) < 0 && (DU = aU), ZV(pU(aU[0], aU[1], aU[2]))) {
          const pU = uV(UU, aU[0], aU[1], aU[2]);
          (!vU || zV(HU, pU.anchor, vU.anchor) < 0) && (vU = pU)
        }
        for (let pU = 0; pU < 4 && sU.length < lV; pU++) {
          const EU = BV(UU, aU, pU, dU, HU);
          EU && !hU.has(EU.join()) && (hU.add(EU.join()), sU.push(EU))
        }
      }
      return vU ??= uV(UU, DU[0], DU[1], DU[2]), {
        cells: sU,
        topLeft: DU,
        rect: vU,
        textCell: NV(vU, pU)
      }
    }

    function GV(UU, pU, aU) {
      var EU, cU, XU, dU, HU, sU, hU;
      const DU = LV(UU, pU, aU[0], aU[1], aU[2]),
        vU = DU ? null !== (EU = DU.textCell) && void 0 !== EU ? EU : DU.rect.anchor : aU,
        AU = pU(vU[0], vU[1], vU[2]);
      return {
        pos: [aU[0], aU[1], aU[2]],
        noticeboardSpan: DU && {
          width: DU.rect.width,
          height: DU.rect.height
        },
        text: null !== (cU = null === AU || void 0 === AU || null === (XU = AU.persisted) || void 0 === XU || null === (dU = XU.shared) || void 0 === dU ? void 0 : dU.text) && void 0 !== cU ? cU : "",
        textSize: null !== (HU = null === AU || void 0 === AU || null === (sU = AU.persisted) || void 0 === sU || null === (hU = sU.shared) || void 0 === hU ? void 0 : hU.textSize) && void 0 !== HU ? HU : null
      }
    }

    function SV(UU, pU, aU) {
      const EU = new Map;
      return GV(((UU, aU, EU) => pU.fH(UU, aU, EU)), ((pU, aU, cU) => {
        const XU = `${pU},${aU},${cU}`;
        return EU.has(XU) || EU.set(XU, (0, TX.c)(UU, pU, aU, cU)), EU.get(XU)
      }), aU)
    }

    function iV(UU) {
      if (UU === qs.c) return 0;
      const pU = (0, Ps.e)(UU);
      if (void 0 !== pU && pU <= cH.MAX_BLOCK_ID) return pU;
      const aU = (0, Ps.e)(UU.split("|")[0]);
      if (void 0 !== aU && aU <= cH.MAX_BLOCK_ID && (0, cH.rootMetaDescOf)(aU) === UU) return aU;
      throw new Error(`Invalid block name. You sent ${UU}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function jV(UU) {
      const pU = null !== UU && 0 !== (CU.x.playerFlags(UU.api.apiView, 0) & CU.Wd.CursorAim);
      pU !== (0, HK.u)() && (0, HK.J)(pU, null !== UU)
    }

    function eV(UU) {
      return (0, FH.b)(PH.F, UU)
    }
    var QV = aU(45358);
    const tV = new class {
      constructor(UU) {
        this.importGame = UU, this.loads = new Map, this.loaded = new Map
      }
      load(UU) {
        const pU = (0, dU.Mb)(UU);
        if (!HU.has(pU)) return Promise.resolve(void 0);
        let aU = this.loads.get(pU);
        return aU || (aU = this.importGame(pU).then((UU => {
          const aU = UU.default;
          if ("function" !== typeof aU) throw new Error(`${pU}'s client code has no default-exported factory`);
          return this.loaded.set(pU, aU), aU
        })).catch((UU => {
          throw this.loads.delete(pU), UU
        })), this.loads.set(pU, aU)), aU
      }
      loadedFactory(UU) {
        const pU = (0, dU.Mb)(UU);
        if (!HU.has(pU)) return;
        const aU = this.loaded.get(pU);
        if (!aU) throw new Error(`${pU}'s client code started before it loaded`);
        return aU
      }
    }((UU => aU(55289)(`./${UU}/${UU}Client`)));
    let JV = null,
      yV = null;
    async function kV(UU) {
      JV ??= Promise.all([aU.e(134), aU.e(36)]).then((() => aU(66556))).then((UU => {
        yV = UU.createDefaultClientPlugins
      }), (UU => {
        throw JV = null, UU
      })), await Promise.all([tV.load(UU), JV])
    }

    function oV(UU) {
      UU.load(new VX(Ds, new Ms, void 0, ds.h))
    }
    let gV = !1;
    const mV = new WeakMap;

    function wV(UU) {
      try {
        UU()
      } catch (pU) {
        console.error("[bloxd-wasm-client] a session-end step failed", pU)
      }
    }

    function OV(UU, pU) {
      vs();
      const aU = new lU(pU.core, pU.memory, pU.audio);
      let dU;
      try {
        dU = new Ls(aU, pU.options)
      } catch (KU) {
        return UU.crash(Ss.w, KU), null
      }(0, DU.e)(Gs(aU, dU));
      const HU = new QA({
        running: UU,
        api: aU,
        core: pU.core,
        memory: pU.memory,
        staleOr: pU.staleOr,
        reportFault: pU.reportReplayFault,
        options: pU.options,
        sessionInfo: pU.sessionInfo,
        replayShaderPack: pU.replayShaderPack
      });
      (0, XH.H)();
      const AU = new oH({
        api: aU,
        tables: dU,
        sessionInfo: pU.sessionInfo,
        gameFactory: UU => tV.loadedFactory(UU),
        defaultPlugins: (UU, pU, aU, EU) => {
          if (null === yV) throw new Error("The default plugins started before they loaded");
          return yV(UU, pU, aU, EU)
        },
        serverOptions: pU.options,
        onNetEvent: UU => {
          HU.netEvent(UU), pU.onNetEvent(UU)
        },
        playSound: (UU, aU, EU, cU, XU, dU, HU) => pU.audio.playGame(UU, aU, EU, cU, XU, dU, HU),
        preloadSounds: UU => {
          pU.audio.preload(dX(UU))
        },
        onSessionEnd: () => {
          wV(XU.m), wV(fs), wV((() => {
            cU.d.closeDialog()
          })), wV((() => {
            pU.audio.endSession()
          }))
        },
        beforeWrite: pU.beforeWrite,
        beforeOp: pU.beforeOp,
        cameraScreen: Ts,
        showCameraFacing: Ws,
        reportCameraFault: pU.reportCameraFault,
        onEventOverflow: pU.onEventOverflow,
        screenBandY: hU.h,
        replayEntities: HU.entityHooks,
        hasPackModel: pU.hasPackModel,
        connectionSuspended: pU.connectionSuspended,
        batchUpdates: UU => {
          (0, EU.unstable_batchedUpdates)(UU)
        }
      });
      var nU, MU;
      return AU.attach(UU), mV.set(AU, HU), nU = AU.items, MU = pU.audio, nU.watch((() => {
        const UU = Us(nU);
        UU.length > 0 && (MU.preload(UU.flatMap((UU => HX(UU)))), MU.preload(HX(Nc)))
      })), pU.audio.preload(dX(Xs)), ab(AU), gV || (gV = !0, (0, sU.o)("appManagerUpdated|menuStack", (UU => {
        0 === UU.length && (0, vU.t)().includes(vU.h) && (0, vU.w)(vU.h)
      }))), AU
    }

    function Ub(UU) {
      try {
        UU.closeGame()
      } finally {
        var pU, aU;
        null === (pU = mV.get(UU)) || void 0 === pU || pU.stop(), mV.delete(UU), null === (aU = pb.get(UU)) || void 0 === aU || aU(), pb.delete(UU)
      }
    }
    const pb = new WeakMap;

    function ab(UU) {
      UU.setClientFreeCameraGrant("isDev", !1);
      pb.set(UU, (0, sU.o)("userContextUpdated", (pU => {
        UU.setClientFreeCameraGrant("hasDeveloperRank", pU.playerHasRank("developer"))
      })))
    }
  },
  55245: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => AU,
      e: () => HU
    });
    var EU = aU(10635),
      cU = aU(10610),
      XU = aU(153),
      dU = aU(7017);
    const HU = {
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
      ...sU("White"),
      ...sU("Orange"),
      ...sU("Magenta"),
      ...sU("Light Blue"),
      ...sU("Yellow"),
      ...sU("Lime"),
      ...sU("Pink"),
      ...sU("Gray"),
      ...sU("Light Gray"),
      ...sU("Cyan"),
      ...sU("Purple"),
      ...sU("Blue"),
      ...sU("Brown"),
      ...sU("Green"),
      ...sU("Red"),
      ...sU("Black"),
      ...sU("Draugr"),
      ...sU("Skull"),
      ...sU("Rainbow"),
      ...hU("Sheep"),
      ...hU("Cow"),
      ...hU("Pig"),
      ...hU("Horse"),
      ...hU("Camel"),
      ...hU("Wolf"),
      ...hU("Deer"),
      ...hU("Wildcat"),
      ...DU("Radar"),
      ...DU("Inactive Radar"),
      ...DU("Active Radar"),
      ...vU("Magenta"),
      ...vU("Light Gray"),
      ...vU("Red"),
      ...vU("White"),
      ...vU("Orange"),
      ...vU("Light Blue"),
      ...vU("Yellow"),
      ...vU("Lime"),
      ...vU("Pink"),
      ...vU("Gray"),
      ...vU("Cyan"),
      ...vU("Purple"),
      ...vU("Blue"),
      ...vU("Brown"),
      ...vU("Green"),
      ...vU("Black"),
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
        const UU = "Lunite Auto Miner";
        return {
          [UU]: {
            positions: [{
              block: UU,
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
          [`${UU}|meta|rot2`]: {
            positions: [{
              block: `${UU}|meta|rot2`,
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
          [`${UU}|meta|rot3`]: {
            positions: [{
              block: `${UU}|meta|rot3`,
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
          [`${UU}|meta|rot4`]: {
            positions: [{
              block: `${UU}|meta|rot4`,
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
        const UU = {
            1: UU => ({
              x: 0,
              z: UU
            }),
            2: UU => ({
              x: UU,
              z: 0
            }),
            3: UU => ({
              x: 0,
              z: -UU
            }),
            4: UU => ({
              x: -UU,
              z: 0
            })
          },
          pU = {};
        for (let aU = 1; aU <= 4; aU++) {
          const cU = 1 === aU ? "" : `|meta|rot${aU}`;
          pU[`${EU.e[0].block}${cU}`] = {
            positions: EU.e.map((pU => {
              let {
                block: EU,
                y: XU,
                z: dU
              } = pU;
              return {
                block: `${EU}${cU}`,
                y: XU,
                ...UU[aU](dU)
              }
            }))
          }
        }
        return pU
      }(),
      ... function() {
        const UU = {};
        for (let pU = 1; pU <= EU.m; pU++) {
          const aU = (0, EU.ic)(pU),
            cU = EU.n[pU - 1],
            XU = [{
              block: aU,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const UU of EU.j)
            for (let pU = 1; pU <= cU; pU++) {
              if ("southwest" === UU && 1 === pU) continue;
              const {
                x: aU,
                z: cU
              } = EU.l[UU];
              XU.push({
                block: (0, EU.ec)(UU, pU),
                x: aU,
                y: pU - 1,
                z: cU
              })
            }
          UU[aU] = {
            positions: XU
          }
        }
        return UU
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
        const UU = {};
        cU.g.finish();
        for (const pU in cU.l) {
          const {
            model: aU,
            meta: EU
          } = cU.l[pU];
          if ("door" === aU && !pU.includes("|") && !pU.startsWith("_") && pU === EU.rootName)
            for (let cU = 1; cU <= 4; cU++)
              for (const aU of [!1, !0]) {
                const EU = (0, dU.j)(pU, cU, aU);
                UU[EU] = {
                  positions: [{
                    block: EU,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, dU.j)(`_${pU} Top`, cU, aU),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return UU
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

    function sU(UU) {
      return {
        [`${UU} Banner`]: {
          positions: [{
            block: `${UU} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${UU} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${UU} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${UU} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${UU} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${UU} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${UU} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${UU} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${UU} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${UU} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${UU} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${UU} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${UU} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${UU} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function hU(UU) {
      const pU = (0, XU.Ub)(UU);
      return {
        [pU]: {
          positions: [{
            block: pU,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${pU} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${pU} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${pU} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${pU}|meta|rot2`]: {
          positions: [{
            block: `${pU}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${pU} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${pU} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${pU} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${pU}|meta|rot3`]: {
          positions: [{
            block: `${pU}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${pU} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${pU} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${pU} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${pU}|meta|rot4`]: {
          positions: [{
            block: `${pU}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${pU} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${pU} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${pU} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function DU(UU) {
      const pU = `_${UU} Back`,
        aU = `_${UU} Dish`;
      return {
        [UU]: {
          positions: [{
            block: UU,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: pU,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: aU,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${UU}|meta|rot2`]: {
          positions: [{
            block: `${UU}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${pU}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${aU}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${UU}|meta|rot3`]: {
          positions: [{
            block: `${UU}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${pU}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${aU}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${UU}|meta|rot4`]: {
          positions: [{
            block: `${UU}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${pU}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${aU}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function vU(UU) {
      const pU = `Small ${UU} Pod`;
      return {
        [pU]: {
          positions: [{
            block: pU,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${UU} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${UU} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const nU in HU) {
      for (const UU of HU[nU].positions)
        if (UU.id = cU.l[UU.block].id, nU === UU.block && (0 !== UU.x || 0 !== UU.y || 0 !== UU.z)) throw new Error(`Multiblock "${nU}" has main block "${UU.block}" at non-origin position (${UU.x}, ${UU.y}, ${UU.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      HU[cU.l[nU].id] = HU[nU]
    }
    const AU = {};
    for (const nU in HU)
      for (const {
          block: UU,
          x: pU,
          y: aU,
          z: EU
        }
        of HU[nU].positions) {
        const XU = {
          mainMultiblock: nU,
          compX: pU,
          compY: aU,
          compZ: EU
        };
        AU[UU] = XU, AU[cU.l[UU].id] = XU
      }
  },
  45004: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU,
      i: () => cU
    });
    const EU = ["creative", "useCreativeInventory"];

    function cU(UU) {
      return Boolean(UU("creative")) || Boolean(UU("useCreativeInventory"))
    }
  },
  39933: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      f: () => HU,
      i: () => dU,
      k: () => cU,
      n: () => EU
    });
    const EU = {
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
      cU = "/textures/dayNight/sun.png",
      XU = "/textures/dayNight/moon.png",
      dU = "/textures/dayNight/stars",
      HU = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  46357: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      g: () => XU,
      h: () => HU,
      i: () => dU,
      m: () => hU
    });
    const EU = 64,
      cU = 8e3,
      XU = 20,
      dU = 10,
      HU = 5e3,
      sU = HU + 3e3;

    function hU(UU, pU) {
      const aU = JSON.stringify(pU);
      return 0 === UU.length || UU.length > EU || aU.length > cU ? (console.error(`Not sending game message ${JSON.stringify(UU.slice(0,EU))}: its type must be 1-${EU} characters and its data's JSON at most ${cU} (${aU.length})`), null) : {
        ZH: UU,
        xH: aU
      }
    }
  },
  44992: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      d: () => HU
    });
    var EU = aU(153),
      cU = aU(10695);
    const XU = new Set(cU.l),
      dU = new Map;

    function HU(UU, pU) {
      let aU = dU.get(pU);
      void 0 === aU && (aU = new Map, dU.set(pU, aU));
      let cU = aU.get(UU);
      return void 0 === cU && (cU = `${UU}${(0,EU.s)(pU)}`, aU.set(UU, cU)), cU
    }
  },
  55253: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU
    });
    const EU = {
      Fh: 1,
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
for (const UU in modules) Object.freeze(modules[UU]);