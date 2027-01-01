export const id = 82;
export const ids = [82];
export const modules = {
  54943: (CC, FC, zC) => {
    var IC = {
      "./bedwars/bedwarsClient": [65978, 192, 231, 145, 235, 10],
      "./bridgeBattle/bridgeBattleClient": [66112, 11],
      "./buildAFactory2/buildAFactory2Client": [66118, 105, 104, 106, 101, 232, 12],
      "./carDash/carDashClient": [66171, 106, 13],
      "./classic/classicClient": [66179, 14],
      "./classic/smp2/smp2Client": [66188, 15],
      "./clutch/clutchClient": [66210, 16],
      "./containmentBreach/containmentBreachClient": [66212, 17],
      "./cooking/cookingClient": [66347, 18],
      "./defusal/defusalClient": [66351, 19],
      "./frontline/frontlineClient": [66354, 105, 104, 106, 101, 20],
      "./goalRush/goalRushClient": [66374, 21],
      "./greenville/greenvilleClient": [66377, 181, 22],
      "./hideseek/hideseekClient": [66465, 23],
      "./luckyBedwars/luckyBedwarsClient": [66474, 192, 231, 145, 235, 24],
      "./murderMystery/murderMysteryClient": [66478, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [66480, 26],
      "./oneBlock/oneBlockClient": [66489, 27],
      "./plots/plotsClient": [66512, 232, 28],
      "./pvpCiv/pvpCivClient": [66593, 29],
      "./secretSanta/secretSantaClient": [66596, 30],
      "./shooting/shootingClient": [66613, 231, 145, 31],
      "./skyIslands/skyIslandsClient": [66618, 32],
      "./skyblock/skyblockClient": [66625, 105, 330, 134, 181, 33],
      "./snowballForts/snowballFortsClient": [66697, 231, 34],
      "./tsunami/tsunamiClient": [66704, 35]
    };

    function wC(CC) {
      if (!zC.o(IC, CC)) return Promise.resolve().then((() => {
        var FC = new Error("Cannot find module '" + CC + "'");
        throw FC.code = "MODULE_NOT_FOUND", FC
      }));
      var FC = IC[CC],
        wC = FC[0];
      return Promise.all(FC.slice(1).map(zC.e)).then((() => zC(wC)))
    }
    wC.keys = () => Object.keys(IC), wC.id = 54943, CC.exports = wC
  },
  54935: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      g: () => kC,
      h: () => iC,
      l: () => JC,
      o: () => NC
    });
    var IC = zC(978),
      wC = zC(4795),
      cC = zC(3822),
      gC = zC(450);
    const yC = Object.freeze({
      wearers: null,
      shownBand: IC.j,
      nearBand: IC.j
    });

    function kC() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function GC(CC) {
      for (const FC of wC.s) CC[FC] = 0
    }
    const vC = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let pC = 0,
      nC = 0;

    function MC(CC, FC) {
      var zC, IC;
      const wC = CC[FC];
      return void 0 !== wC && "default" !== (null !== (zC = null === (IC = (0, cC.j)(FC, wC)) || void 0 === IC ? void 0 : IC.cosmeticPack) && void 0 !== zC ? zC : "default")
    }

    function NC(CC, FC, zC, IC) {
      CC.players++, CC.aura += zC ? 1 : 0, CC.pet += IC ? 1 : 0, CC.cape += void 0 !== FC.cape && FC.cape !== gC.e ? 1 : 0, CC.other += MC(FC, "walk") || MC(FC, "hands") ? 1 : 0
    }

    function iC(CC, FC) {
      for (const zC of wC.s) vC[zC] += CC[zC];
      pC += FC, nC++
    }

    function tC(CC, FC, zC) {
      const IC = Math.round(CC),
        wC = FC.findIndex((CC => IC < CC));
      return zC[wC < 0 ? FC.length : wC]
    }

    function JC() {
      if (0 === nC) return yC;
      const CC = {
        wearers: wC.s.map((CC => vC[CC] / nC)),
        shownBand: tC(pC / nC, [1, 4, 12], IC.X),
        nearBand: tC(vC.players / nC, [2, 6, 16], IC.H)
      };
      return GC(vC), pC = 0, nC = 0, CC
    }
  },
  46022: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      h: () => gC
    });
    var IC = zC(156),
      wC = zC(40106);

    function cC(CC, FC) {
      return "pet" === CC || "aura" === CC ? (0, wC.e)(FC, CC) : null
    }

    function gC(CC, FC) {
      var zC, cC, gC;
      return null !== (zC = null !== (cC = (0, IC.b)(CC, FC)) && void 0 !== cC ? cC : null === (gC = (0, wC.i)(FC)) || void 0 === gC ? void 0 : gC.ownInFirstPerson) && void 0 !== zC && zC
    }
  },
  11144: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      g: () => cC
    });
    var IC = zC(11124);
    let wC = {
      open: async () => {
        throw new Error(IC.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function cC(CC) {
      wC = CC
    }

    function gC() {
      return wC
    }
  },
  54923: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      h: () => wC
    });
    const IC = new Map;

    function wC(CC, FC) {
      IC.set(CC, FC)
    }

    function cC(CC) {
      return CC ? IC.get(CC) : void 0
    }
  },
  46016: (CC, FC, zC) => {
    function IC(CC) {
      switch (CC.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    zC.d(FC, {
      c: () => cC,
      g: () => gC,
      i: () => wC,
      k: () => IC
    });
    const wC = 8,
      cC = 4,
      gC = 3
  },
  54931: (CC, FC, zC) => {
    function IC(CC, FC) {
      return FC < 0 || CC < FC ? CC : CC - FC
    }
    zC.d(FC, {
      d: () => IC
    })
  },
  14077: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(29),
      wC = zC(1243),
      cC = zC(119);

    function gC() {
      const CC = IC.b.get("clientEscMenuOptions");
      return IC.b.get("isTouchScreen") || (0, cC.isMobile)() ? (0, wC.u)(CC) : CC.mouseSensitivity
    }
  },
  44695: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      d: () => kC,
      f: () => yC
    });
    var IC = zC(1631),
      wC = zC(44675);
    const cC = new TextDecoder,
      gC = new TextEncoder;

    function yC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const gC = CC.queries.entityName(FC);
      if (gC === wC.Yc) return;
      const yC = CC.memoryData(CC.scratch(), 4 + gC, 4, "entity_name's answer");
      if (!yC) return;
      const kC = yC.getUint32(0, !0),
        GC = cC.decode(new Uint8Array(yC.buffer, yC.byteOffset + 4, gC));
      return (0, IC.d)(GC, zC, kC === wC.ke ? null : kC)
    }

    function kC(CC, FC, zC) {
      const IC = gC.encode(zC);
      if (IC.length > wC.Hb) return !1;
      const cC = CC.memoryView(Uint8Array, CC.scratch(), IC.length, "has_effect's name");
      return !!cC && (cC.set(IC), 1 === CC.queries.hasEffect(FC, IC.length))
    }

    function GC(CC, FC, zC, IC) {
      const gC = CC.queries.blockData(FC, zC, IC);
      if (gC === wC.Yc) return;
      const yC = CC.memoryView(Uint8Array, CC.scratch(), gC, "block_data's answer");
      return yC ? JSON.parse(cC.decode(yC)) : void 0
    }
  },
  39936: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => GC
    });
    var IC = zC(29);
    const wC = 24,
      cC = "farNametags",
      gC = 1e5;

    function yC() {
      const CC = new URLSearchParams(window.location.search).get(cC),
        FC = null === CC || "" === CC ? NaN : Number(CC);
      return Number.isFinite(FC) && FC >= 0 ? Math.min(FC, gC) : null
    }

    function kC() {
      var CC;
      return null === (CC = IC.b.get("showDistantNametags")) || void 0 === CC || CC
    }

    function GC() {
      var CC;
      return null !== (CC = yC()) && void 0 !== CC ? CC : kC() ? 0 : wC
    }
  },
  46013: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      blockIdOf: () => Bt,
      clearWasmCameraScreen: () => Uk,
      creativeItemIds: () => zy.creativeItemIds,
      decodeMapSettings: () => mt,
      drainTextRerasters: () => Ln.b,
      enchantmentPerksOf: () => zy.enchantmentPerksOf,
      endGameHost: () => CJ,
      followCursorAim: () => Xt,
      followMenuPrefs: () => TG,
      loadAudio: () => Kt,
      loadClientGame: () => jt,
      loadTextIcons: () => Ln.d,
      rasterText: () => mn.c,
      readBoardToEdit: () => Tt,
      readDrawCensus: () => Lt.g,
      reloadTextImages: () => Ln.j,
      setTextHost: () => Ln.m,
      setTextLocalPlayer: () => Ln.p,
      showInCreativeInvenOf: () => zy.showInCreativeInvenOf,
      startGameHost: () => ot,
      startShellAnalytics: () => Ct,
      startSkyFeed: () => xM,
      textChanged: () => Ln.s,
      warmText: () => mn.h,
      wasmCameraScreen: () => fk,
      watchTouchWalkKeys: () => tt
    });
    var IC = zC(98),
      wC = (zC(43011), zC(1426)),
      cC = zC(43211),
      gC = zC(169);
    const yC = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var kC = zC(37),
      GC = zC(7219),
      vC = zC(43206),
      pC = zC(1694),
      nC = zC(460),
      MC = zC(175),
      NC = zC(462);
    const iC = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...NC.o.map((CC => `${CC} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...MC.h, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var tC = zC(8707),
      JC = zC(42602),
      fC = zC(44675);
    const UC = fC.Ob / 4,
      SC = fC.u.PlaySound,
      PC = fC.u.SoundReset,
      WC = tC.ob.ReplayFailed,
      VC = tC.ob.RecorderEvent;
    class aC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = CC, this.memory = FC, this.audio = zC, this.serverIds = new Int32Array(256).fill(fC.qd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(fC.B.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new fC.bb(CC, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.zCC(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(CC, FC) {
        const zC = this.eventView();
        return new Uint8Array(zC.buffer, zC.byteOffset + CC, FC)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return fC.B.localId(this.apiView, 0)
      }
      localDeaths() {
        return fC.B.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const CC = this.apiView,
          FC = fC.B.entRenderPtr(CC, 0),
          zC = fC.B.entVisPtr(CC, 0),
          IC = fC.B.entCapacity(CC, 0);
        if (FC !== this.renderPtr || zC !== this.visPtr || IC !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = FC, this.visPtr = zC, this.capacity = IC, this.renderBuffer = this.buffer;
          const CC = this.memoryView(Float32Array, FC, IC * UC, "the render array"),
            wC = this.memoryView(Uint8Array, zC, IC, "the visibility array");
          this.renderCapacity = CC && wC ? IC : 0, this.render = CC && wC ? CC : new Float32Array(0), this.vis = CC && wC ? wC : new Uint8Array(0)
        }
      }
      memoryView(CC, FC, zC, IC) {
        try {
          return (0, JC.p)(CC, this.memory().buffer, FC, zC, IC)
        } catch (wC) {
          return this.keepCorruption(wC), null
        }
      }
      memoryData(CC, FC, zC, IC) {
        try {
          return (0, JC.e)(this.memory().buffer, CC, FC, zC, IC)
        } catch (wC) {
          return this.keepCorruption(wC), null
        }
      }
      scratchData(CC, FC) {
        const zC = this.scratch(),
          IC = this.scratchView;
        return (null === IC || void 0 === IC ? void 0 : IC.buffer) === this.memory().buffer && IC.byteOffset === zC && IC.byteLength >= CC ? IC : (this.scratchView = this.memoryData(zC, CC, 8, FC), this.scratchView)
      }
      reportCorruption(CC) {
        this.keepCorruption(new JC.b(CC))
      }
      keepCorruption(CC) {
        if (!(CC instanceof JC.b)) throw CC;
        this.corruption ??= CC
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(CC, FC, zC) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: IC,
          len: wC
        } = CC;
        this.eventsPtr = IC, this.eventsLen = wC, this.eventsBuffer = null;
        const cC = this.eventView();
        for (let GC = 0; GC < wC;) {
          const CC = cC.getUint32(GC, !0),
            zC = 65535 & CC,
            IC = CC >>> 16,
            wC = GC + tC.lb;
          if (zC === fC.u.EntitySpawned) {
            var gC;
            if (IC !== fC.Tb.BYTES) throw xC(zC, GC, IC);
            const CC = fC.Tb.serverId(cC, wC);
            this.spawned(CC, fC.Tb.index(cC, wC), fC.Tb.kind(cC, wC)), null === (gC = FC.entityAdded) || void 0 === gC || gC.call(FC, CC)
          } else if ((zC === fC.u.ChunkSlot || zC === fC.u.EntityInfoChanged) && !(0, fC.Fe)(zC, cC, wC, IC, FC)) throw xC(zC, GC, IC);
          GC = wC + (0, tC.Ae)(IC)
        }
        try {
          var yC;
          null === (yC = FC.afterPrescan) || void 0 === yC || yC.call(FC), this.throwCorruption(), !zC() && this.dispatch(CC, FC, zC) && (this.throwCorruption(), this.applyListener(), void 0 !== CC.afterWalkMs && (CC.afterWalkMs = performance.now()), FC.afterWalk(CC.kind)), this.throwCorruption()
        } catch (kC) {
          throw kC instanceof JC.b && (this.corruption ??= kC), kC
        } finally {
          zC() || null !== this.corruption || this.applyDespawns(wC, FC)
        }
      }
      applyDespawns(CC, FC) {
        const zC = this.eventView();
        for (let wC = 0; wC < CC;) {
          const CC = zC.getUint32(wC, !0),
            cC = wC + tC.lb;
          if ((65535 & CC) === fC.u.EntityDespawned && CC >>> 16 === fC.Tb.BYTES) {
            const CC = fC.Tb.serverId(zC, cC);
            var IC;
            if (this.despawned(CC, fC.Tb.index(zC, cC))) null === (IC = FC.entityRemoved) || void 0 === IC || IC.call(FC, CC)
          }
          wC = cC + (0, tC.Ae)(CC >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(CC, FC, zC) {
        const {
          len: IC,
          net: wC,
          netOffsets: cC
        } = CC;
        let gC = this.eventView(),
          yC = 0;
        const kC = FC.netBatch;
        for (let aC = 0; aC < IC;) {
          const CC = gC.getUint32(aC, !0),
            HC = 65535 & CC,
            RC = CC >>> 16,
            OC = aC + tC.lb,
            ZC = yC < wC.length && cC[yC] === aC;
          if (ZC && null !== kC && void 0 !== kC && kC.joins(wC[yC])) {
            const CC = yC;
            let GC = OC + (0, tC.Ae)(RC);
            for (yC++; GC < IC && yC < wC.length && cC[yC] === GC && kC.joins(wC[yC]);) GC += tC.lb + (0, tC.Ae)(gC.getUint32(GC, !0) >>> 16), yC++;
            const vC = yC;
            if (kC.run((() => {
                for (let IC = CC; IC < vC && !zC(); IC++) FC.netEvent(wC[IC])
              })), zC()) return !1;
            gC = this.eventView(), aC = GC;
            continue
          }
          let EC = !1;
          if (ZC) FC.netEvent(wC[yC]), yC++, EC = !0;
          else if (HC === tC.ob.LocalPlayerBound) {
            var GC;
            if (RC !== tC.Xb) throw xC(HC, aC, RC);
            null === (GC = FC.localPlayerBound) || void 0 === GC || GC.call(FC, gC.getInt32(OC, !0)), EC = !0
          } else if (HC === tC.ob.LocalHurt) {
            var vC;
            if (RC !== tC.Vb) throw xC(HC, aC, RC);
            null === (vC = FC.localHurt) || void 0 === vC || vC.call(FC, gC.getInt32(OC, !0), gC.getFloat32(OC + 4, !0), gC.getUint32(OC + 8, !0)), EC = !0
          } else if (HC === tC.ob.AttackHit) {
            var pC;
            if (RC !== tC.o) throw xC(HC, aC, RC);
            const CC = gC.getFloat32(OC, !0),
              zC = gC.getFloat32(OC + 4, !0),
              IC = gC.getFloat32(OC + 8, !0),
              wC = gC.getUint32(OC + 12, !0);
            null === (pC = FC.attackHit) || void 0 === pC || pC.call(FC, CC, zC, IC, 0 !== (wC & tC.B.Crit), 0 !== (wC & tC.B.HitSelf))
          } else if (HC === tC.ob.PhysicsType) {
            var nC;
            if (RC !== tC.Bc) throw xC(HC, aC, RC);
            null === (nC = FC.physicsType) || void 0 === nC || nC.call(FC, gC.getUint32(OC, !0), gC.getInt32(OC + 4, !0)), EC = !0
          } else if (HC === tC.ob.VehicleEffect) {
            var MC;
            const CC = bC(gC, OC, RC);
            if (null === CC) throw xC(HC, aC, RC);
            null === (MC = FC.vehicleEffect) || void 0 === MC || MC.call(FC, CC.op, CC.name, CC.icon, CC.level, CC.durationMs), EC = !0
          } else if (HC === tC.ob.ZoomChanged) {
            var NC;
            if (RC !== tC.je) throw xC(HC, aC, RC);
            null === (NC = FC.zoomChanged) || void 0 === NC || NC.call(FC, gC.getFloat32(OC, !0), gC.getUint8(OC + 4)), EC = !0
          } else if (HC === tC.ob.ZoomDisabled) {
            var iC;
            if (0 !== RC) throw xC(HC, aC, RC);
            null === (iC = FC.zoomDisabled) || void 0 === iC || iC.call(FC), EC = !0
          } else if (HC === tC.ob.BhopDisabled) {
            var JC;
            if (0 !== RC) throw xC(HC, aC, RC);
            null === (JC = FC.bhopDisabled) || void 0 === JC || JC.call(FC), EC = !0
          } else if (HC === tC.ob.GameCamera) {
            var UC;
            null === (UC = FC.gameCamera) || void 0 === UC || UC.call(FC, new Uint8Array(gC.buffer, gC.byteOffset + OC, RC).slice()), EC = !0
          } else if (HC === fC.u.ChunkSlot || HC === fC.u.EntityInfoChanged);
          else if (HC >= SC && HC <= PC) {
            if (this.audio && !this.audio.onAudioEvent(HC, gC, OC, RC)) throw xC(HC, aC, RC)
          } else if (HC >= WC && HC <= VC) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(HC, gC, OC, RC)) throw xC(HC, aC, RC);
              EC = !0
            }
          } else if (HC >= fC.Id && HC <= fC.Jd && HC !== tC.ob.EnvLighting) {
            if (!(0, fC.Fe)(HC, gC, OC, RC, FC)) throw xC(HC, aC, RC);
            EC = !0
          }
          if (EC) {
            if (zC()) return !1;
            gC = this.eventView()
          }
          aC = OC + (0, tC.Ae)(RC)
        }
        return !zC()
      }
      applyListener() {
        var CC;
        if (!this.audio) return;
        const FC = fC.B.audioViewPtr(this.apiView, 0),
          zC = this.memory().buffer;
        let IC = this.audioView;
        (null === (CC = IC) || void 0 === CC ? void 0 : CC.buffer) === zC && IC.byteOffset === FC || (IC = (0, JC.e)(zC, FC, fC.E.BYTES, 8, "the audio view"), this.audioView = IC), IC && this.audio.applyListener(IC)
      }
      indexOf(CC) {
        return this.indexById.get("number" === typeof CC ? CC : +CC)
      }
      isLocal(CC) {
        return CC !== fC.qd && CC === fC.B.localId(this.apiView, 0)
      }
      wW(CC) {
        const FC = [0, 0, 0];
        return this.readPosition("number" === typeof CC ? CC : +CC, FC) ? FC : null
      }
      readPosition(CC, FC) {
        const zC = this.apiView;
        if (void 0 !== this.indexById.get(CC) && this.isLocal(CC)) {
          for (let CC = 0; CC < 3; CC++) FC[CC] = fC.B.localPos(zC, 0, CC);
          return !0
        }
        return this.readDrawnPosition(CC, FC)
      }
      readDrawnPosition(CC, FC) {
        const zC = this.apiView,
          IC = this.indexById.get(CC);
        if (void 0 === IC || IC >= this.renderCapacity) return FC[0] = FC[1] = FC[2] = NaN, !1;
        const wC = IC * UC;
        for (let cC = 0; cC < 3; cC++) FC[cC] = this.render[wC + cC] + fC.B.origin(zC, 0, cC);
        return !0
      }
      checkValid(CC) {
        return void 0 !== this.indexOf(CC)
      }
      isAlive(CC) {
        const FC = this.indexOf(CC);
        if (void 0 === FC) return null;
        if (this.ensureViews(), FC >= this.renderCapacity) return null;
        const zC = this.vis[FC];
        return 0 === zC ? null : 0 !== (zC & fC.Ee.Alive)
      }
      getEntityType(CC) {
        const FC = this.indexOf(CC);
        return void 0 === FC ? this.isLocal("number" === typeof CC ? CC : +CC) ? "Player" : null : RC(this.kinds[FC])
      }
      spawned(CC, FC, zC) {
        if (FC >= 1048576) throw new JC.b(`entity ${CC} spawned at index ${FC}`);
        this.ensureIndex(FC), this.serverIds[FC] === CC && null !== this.idStr[FC] || (this.idStr[FC] = String(CC)), this.serverIds[FC] = CC, this.kinds[FC] = zC, this.indexById.set(CC, FC)
      }
      despawned(CC, FC) {
        let zC = !1;
        return this.indexById.get(CC) === FC && (this.indexById.delete(CC), zC = !0), FC < this.serverIds.length && this.serverIds[FC] === CC && (this.serverIds[FC] = fC.qd, this.kinds[FC] = 0, this.idStr[FC] = null), zC
      }
      ensureIndex(CC) {
        const FC = this.serverIds.length;
        if (CC < FC) return;
        let zC = 2 * FC;
        for (; zC <= CC;) zC *= 2;
        const IC = new Int32Array(zC).fill(fC.qd);
        IC.set(this.serverIds), this.serverIds = IC;
        const wC = new Uint16Array(zC);
        wC.set(this.kinds), this.kinds = wC;
        for (let cC = FC; cC < zC; cC++) this.idStr.push(null)
      }
      eventView() {
        const CC = this.memory().buffer;
        return CC !== this.eventsBuffer && (this.eventsBuffer = CC, this.events = new DataView(CC, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const CC = this.memory().buffer;
        this.buffer = CC, this.viewPtr < 0 && (this.viewPtr = this.core.RY()), this.view = new DataView(CC, this.viewPtr, fC.B.BYTES), this.rereadDirectory()
      }
    }

    function HC(CC) {
      return CC >>> fC.e === fC.x.Item
    }

    function RC(CC) {
      var FC, zC;
      const IC = CC & fC.h;
      switch (CC >>> fC.e) {
        case fC.x.Lifeform:
          return null !== (FC = nC.h[IC]) && void 0 !== FC ? FC : null;
        case fC.x.Throwable:
          return null !== (zC = iC[IC]) && void 0 !== zC ? zC : null;
        case fC.x.Mesh:
          return "Mesh";
        case fC.x.Audio:
          return "AudioEntity";
        case fC.x.Item:
          return "Item";
        default:
          return null
      }
    }
    const OC = new TextDecoder;

    function bC(CC, FC, zC) {
      if (zC < tC.Rd.HEAD_BYTES) return null;
      const IC = CC.getUint32(FC, !0),
        wC = CC.getUint32(FC + 20, !0),
        cC = CC.getUint32(FC + 24, !0),
        gC = tC.Rd.HEAD_BYTES + (0, tC.Ae)(wC);
      if (IC !== tC.Rd.UPDATE && IC !== tC.Rd.REMOVE || wC > zC || gC + cC > zC) return null;
      const yC = (zC, IC) => OC.decode(new Uint8Array(CC.buffer, CC.byteOffset + FC + zC, IC)),
        kC = CC.getFloat64(FC + 12, !0);
      return {
        op: IC,
        level: CC.getFloat64(FC + 4, !0),
        durationMs: Number.isNaN(kC) ? null : kC,
        name: yC(tC.Rd.HEAD_BYTES, wC),
        icon: yC(gC, cC)
      }
    }

    function xC(CC, FC, zC) {
      return new JC.b(`event ${CC} at ${FC} of ${zC} bytes`)
    }
    var ZC = zC(43381),
      EC = zC(810),
      QC = zC(44763);

    function DC(CC, FC) {
      return Object.values({
        ...CC,
        ...FC
      }).filter((CC => null !== CC))
    }
    var uC = zC(14480),
      qC = zC(43231),
      dC = zC(2762),
      hC = zC(13803),
      TC = zC(45091),
      BC = zC(2707),
      XC = zC(43134);

    function mC(CC) {
      var FC;
      const zC = "default" === CC.mode ? "movement" : null !== (FC = CC.playerFacing) && void 0 !== FC ? FC : "movement";
      return "cursor" === zC ? {
        facing: zC,
        mouseTurns: null
      } : {
        facing: zC,
        mouseTurns: "default" !== CC.mode && void 0 !== CC.playerLook ? "look" : "view"
      }
    }

    function LC(CC, FC, zC, IC, wC, cC) {
      return cC.OE = 0, cC.uE = 0, cC.pointedAt = void 0, void 0 !== IC ? wC ? (cC.pointedAt = IC, CC) : (0, XC.C)(IC.heading) : wC ? (cC.OE = FC, cC.uE = zC, CC) : (0, XC.C)(CC + FC)
    }
    const lC = ["linear", "easeIn", "easeOut", "easeInOut"],
      eC = ["feet", "eye"],
      sC = ["movement", "camera", "cursor"],
      jC = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function KC(CC, FC) {
      return YC(CC, FC, jC)
    }

    function YC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (CC === FC || Number.isNaN(CC) && Number.isNaN(FC)) return !0;
      if ("object" !== typeof CC || "object" !== typeof FC || null === CC || null === FC || Array.isArray(CC) !== Array.isArray(FC)) return !1;
      const IC = CC,
        wC = FC;
      for (const cC of new Set([...Object.keys(IC), ...Object.keys(wC)]))
        if (!zC.includes(cC) && !YC(IC[cC], wC[cC])) return !1;
      return !0
    }
    const rC = 1e4,
      AC = 10,
      oC = 120,
      CF = 128,
      FF = 5e3,
      zF = 1e4,
      IF = 5e3,
      wF = 200,
      cF = 333,
      gF = 180,
      yF = 64,
      kF = 6e5,
      GF = 64,
      vF = 128,
      pF = 360,
      nF = 90,
      MF = 1e6,
      NF = 1e-6,
      iF = -1,
      tF = 2,
      JF = "#000000";
    var fF = zC(43420);

    function UF(CC, FC, zC, IC) {
      if (!(IC > 0)) return FC;
      const wC = FC > CC ? Math.min(FC, CC + zC / IC) : Math.max(FC, CC - zC / IC);
      return Math.abs(FC - wC) < 1e-9 ? FC : wC
    }
    class SF {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.zW = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: JF,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(CC) {
        !this.isGoingOut() && this.sinceTurnMs < cF ? this.waiting = {
          turn: "out",
          transition: CC
        } : (this.waiting = null, this.startOut(CC))
      }
      fadeIn(CC) {
        this.isGoingOut() ? this.sinceTurnMs < cF ? this.waiting = {
          turn: "in",
          minMs: CC
        } : (this.waiting = null, this.startIn(CC)) : this.waiting = null
      }
      advance(CC) {
        const FC = this.waiting;
        if (null === FC) return this.step(CC);
        const zC = cF - this.sinceTurnMs;
        if (zC > CC) return this.step(CC);
        const IC = this.step(zC);
        return this.waiting = null, "out" === FC.turn ? this.startOut(FC.transition) : this.startIn(FC.minMs), this.step(CC - zC) || IC
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(CC) {
        ("in" === this.phase || null === this.phase && this.clearMs < cF) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = CC.colour), this.outMs = CC.outMs, this.holdMs = CC.holdMs, this.inMs = CC.inMs
      }
      startIn(CC) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(CC, this.inMs)
      }
      step(CC) {
        const FC = this.screen;
        this.sinceTurnMs += CC, null === this.phase && (this.clearMs += CC);
        let zC = !1,
          IC = CC;
        if ("out" === this.phase) {
          const wC = (1 - FC.alpha) * this.outMs;
          if (FC.alpha = UF(FC.alpha, 1, CC, this.outMs), FC.alpha < 1) return !1;
          this.phase = "hold", this.zW = 0, IC = Math.max(0, CC - wC), zC = !0
        }
        let wC = CC;
        if ("hold" === this.phase) {
          this.zW += IC;
          const CC = Math.min(this.zW - this.holdMs, this.sinceTurnMs - cF);
          if (CC < 0 || zC) return zC;
          this.phase = "in", this.sinceTurnMs = CC, wC = CC
        }
        return "in" === this.phase && (FC.alpha = UF(FC.alpha, 0, wC, this.inMs), FC.alpha <= 0 && (this.phase = null, this.clearMs = 0)), zC
      }
    }
    const PF = {
      OE: 0,
      uE: 0
    };

    function WF(CC, FC) {
      return FC[0] = CC[0], FC[1] = CC[1], FC[2] = CC[2], FC
    }

    function VF(CC, FC) {
      return WF(CC.position, FC.position), FC.heading = CC.heading, FC.pitch = CC.pitch, FC.fov = CC.fov, FC
    }

    function aF(CC, FC) {
      return Array.isArray(CC) && CC.length === FC && CC.every(Number.isFinite)
    }

    function HF(CC) {
      return aF(CC.position, 3) && Number.isFinite(CC.heading) && Number.isFinite(CC.pitch) && Number.isFinite(CC.fov)
    }

    function RF(CC, FC, zC, IC, wC) {
      for (let cC = 0; cC < 3; cC++) wC.position[cC] = CC.position[cC] + (FC.position[cC] - CC.position[cC]) * IC;
      return wC.heading = (0, XC.C)(CC.heading + zC * IC), wC.pitch = CC.pitch + (FC.pitch - CC.pitch) * IC, wC.fov = CC.fov + (FC.fov - CC.fov) * IC, wC
    }
    const OF = lC,
      bF = sC,
      xF = eC;

    function ZF(CC, FC, zC, IC) {
      return Number.isFinite(CC) ? Math.min(zC, Math.max(FC, CC)) : IC
    }

    function EF(CC, FC, zC) {
      return void 0 !== CC && Number.isFinite(CC) ? Math.min(zC, Math.max(FC, CC)) : void 0
    }

    function QF(CC) {
      const FC = MF;
      return [Math.min(FC, Math.max(-FC, CC[0])), Math.min(FC, Math.max(-FC, CC[1])), Math.min(FC, Math.max(-FC, CC[2]))]
    }

    function DF(CC) {
      return "string" === typeof CC ? CC : aF(CC, 3) ? QF(CC) : void 0
    }
    const uF = new RegExp("^-[1-9][0-9]*$");

    function qF(CC) {
      return "string" === typeof CC && uF.test(CC)
    }

    function dF(CC) {
      const FC = [];
      if (!Array.isArray(CC)) return FC;
      for (const zC of CC.slice(0, GF)) {
        const CC = DF(zC);
        void 0 === CC || "string" === typeof CC && !qF(CC) || FC.push(CC)
      }
      return FC
    }

    function hF(CC) {
      if (!aF(CC, 3)) return;
      const FC = Math.max(Math.abs(CC[0]), Math.abs(CC[1]), Math.abs(CC[2])),
        zC = Math.hypot(CC[0] / FC, CC[1] / FC, CC[2] / FC);
      return 0 === FC || FC * zC < NF ? void 0 : [CC[0] / FC / zC, CC[1] / FC / zC, CC[2] / FC / zC]
    }

    function TF(CC) {
      if (void 0 !== CC) return "string" === typeof CC ? OF.includes(CC) ? CC : void 0 : aF(CC, 4) ? [ZF(CC[0], 0, 1, 0), ZF(CC[1], iF, tF, 0), ZF(CC[2], 0, 1, 1), ZF(CC[3], iF, tF, 1)] : "linear"
    }

    function BF(CC) {
      if (CC) return {
        maxYaw: ZF(CC.maxYaw, 0, gF, 0),
        maxPitch: ZF(CC.maxPitch, 0, gF, 0),
        returnMs: EF(CC.returnMs, 0, zF)
      }
    }
    const XF = new RegExp("^#[0-9a-fA-F]{6}$");

    function mF(CC) {
      var FC;
      if ("object" !== typeof CC || null === CC) return;
      const zC = IF,
        IC = wF;
      return {
        colour: "string" === typeof CC.colour && XF.test(CC.colour) ? CC.colour : JF,
        outMs: ZF(CC.outMs, IC, zC, IC),
        holdMs: ZF(null !== (FC = CC.holdMs) && void 0 !== FC ? FC : 0, 0, zC, 0),
        inMs: ZF(CC.inMs, IC, zC, IC)
      }
    }

    function LF(CC) {
      return !0 === CC || void 0
    }

    function lF(CC) {
      if ("object" !== typeof CC || null === CC) return !1;
      const FC = CC.lookAt;
      return Number.isFinite(CC.timeMs) && aF(CC.position, 3) && (void 0 === FC || "string" === typeof FC || aF(FC, 3))
    }

    function eF(CC) {
      return {
        ...CC,
        timeMs: ZF(CC.timeMs, 0, kF, 0),
        position: QF(CC.position),
        lookAt: DF(CC.lookAt),
        lookDirection: hF(CC.lookDirection),
        fov: EF(CC.fov, AC, oC),
        easing: TF(CC.easing)
      }
    }

    function sF(CC) {
      const FC = [];
      if (!Array.isArray(CC)) return FC;
      for (const zC of CC.slice(0, yF)) {
        if (!lF(zC)) continue;
        const CC = eF(zC);
        (0 === FC.length || CC.timeMs > FC[FC.length - 1].timeMs) && FC.push(CC)
      }
      return FC
    }

    function jF(CC) {
      if ("object" !== typeof CC || null === CC) return {
        mode: "default"
      };
      const FC = {
          blendInMs: EF(CC.blendInMs, 0, rC),
          blendEasing: TF(CC.blendEasing),
          transition: mF(CC.transition),
          letterbox: LF(CC.letterbox),
          hideHud: LF(CC.hideHud)
        },
        zC = {
          mode: "default",
          ...FC
        };
      if ("default" === CC.mode || "fixed" === CC.mode && !aF(CC.position, 3)) return zC;
      const IC = {
        ...FC,
        fov: EF(CC.fov, AC, oC),
        playerFacing: (wC = CC.playerFacing, bF.includes(wC) ? wC : void 0),
        playerLook: BF(CC.playerLook)
      };
      var wC, cC, gC;
      switch (CC.mode) {
        case "fixed":
          return {
            ...CC, ...IC, position: QF(CC.position), lookAt: DF(CC.lookAt), lookDirection: hF(CC.lookDirection)
          };
        case "follow":
          return {
            ...CC, ...IC, target: "string" === typeof CC.target ? CC.target : void 0, anchor: (gC = CC.anchor, xF.includes(gC) ? gC : void 0), lookAt: DF(CC.lookAt), offset: (cC = CC.offset, Array.isArray(cC) ? [ZF(cC[0], -CF, CF, 0), ZF(cC[1], -CF, CF, 0), ZF(cC[2], -CF, CF, 0)] : [0, 0, 0]), lookDirection: hF(CC.lookDirection), smoothMs: EF(CC.smoothMs, 0, FF)
          };
        case "path":
          return {
            ...CC, ...IC, keyframes: sF(CC.keyframes)
          };
        case "frame":
          return {
            ...CC, ...IC, targets: dF(CC.targets), viewHeading: EF(CC.viewHeading, -pF, pF), viewElevation: EF(CC.viewElevation, 0, nF), padding: EF(CC.padding, 0, vF), closestDistance: EF(CC.closestDistance, 0, vF), furthestDistance: EF(CC.furthestDistance, 0, vF), smoothMs: EF(CC.smoothMs, 0, FF)
          };
        default:
          return zC
      }
    }
    var KF = zC(43428),
      YF = zC(4858);

    function rF(CC, FC) {
      for (let zC = 0; zC < FC.length; zC++) FC[zC] = CC[zC]
    }

    function AF(CC, FC) {
      var zC;
      return null !== (zC = CC.fov) && void 0 !== zC ? zC : FC.getDefaultFov()
    }

    function oF(CC, FC, zC, IC, wC) {
      const cC = 2 / IC,
        gC = Math.exp(-cC * wC);
      for (let yC = 0; yC < CC.length; yC++) {
        const IC = CC[yC] - zC[yC],
          kC = (FC[yC] + cC * IC) * wC;
        CC[yC] = zC[yC] + (IC + kC) * gC, FC[yC] = (FC[yC] - cC * kC) * gC
      }
    }
    class Cz {
      constructor(CC, FC, zC, IC) {
        var wC, cC, gC, yC, kC;
        this.settings = CC, this.Un = FC, this.targets = zC, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Ix = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, XC.C)((0, BC.g)(null !== (wC = CC.viewHeading) && void 0 !== wC ? wC : 0)),
          pitch: (0, XC.n)((0, BC.g)(null !== (cC = CC.viewElevation) && void 0 !== cC ? cC : 45))
        }, this.closestDistance = null !== (gC = CC.closestDistance) && void 0 !== gC ? gC : Math.min(6, null !== (yC = CC.furthestDistance) && void 0 !== yC ? yC : 1 / 0), this.furthestDistance = null !== (kC = CC.furthestDistance) && void 0 !== kC ? kC : Math.max(64, this.closestDistance);
        const GC = (0, XC.m)(this.base.heading, this.base.pitch, this.forward),
          vC = IC.position,
          pC = this.closestDistance;
        this.goal = [vC[0] + GC[0] * pC, vC[1] + GC[1] * pC, vC[2] + GC[2] * pC, pC, this.base.heading, this.base.pitch]
      }
      update(CC, FC, zC) {
        var IC, wC;
        this.placeGoal(null !== (IC = this.settings.fov) && void 0 !== IC ? IC : this.Un.getBaseFov()), this.goal[4] = (0, XC.H)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const cC = null !== (wC = this.settings.smoothMs) && void 0 !== wC ? wC : 400;
        !this.started || cC < 1 ? (rF(this.goal, this.smoothed), this.Ix.fill(0), this.started = !0) : oF(this.smoothed, this.Ix, this.goal, cC, CC), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, XC.n)(this.smoothed[5]), FC.apply(this.angles, zC);
        const gC = (0, XC.m)(zC.heading, zC.pitch, this.forward);
        for (let yC = 0; yC < 3; yC++) zC.position[yC] = this.smoothed[yC] - gC[yC] * this.smoothed[3];
        zC.fov = AF(this.settings, this.Un)
      }
      continueFrom(CC) {
        CC instanceof Cz && (rF(CC.goal, this.goal), rF(CC.smoothed, this.smoothed), rF(CC.Ix, this.Ix), this.framedTargets = CC.framedTargets, this.started = CC.started)
      }
      reset() {
        this.Ix.fill(0), this.started = !1
      }
      placeGoal(CC) {
        var FC;
        let zC = 0;
        for (const GC of this.settings.targets) {
          const CC = this.targets.currentAimPoint(GC);
          CC && WF(CC, this.pointAt(zC++))
        }
        if (zC > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const CC = this.targets.aimPoint(this.Un.localPlayerId);
          CC && WF(CC, this.pointAt(zC++))
        }
        const IC = this.goal;
        if (0 === zC) return void(IC[3] = this.withinDistances(IC[3]));
        for (let GC = 0; GC < 3; GC++) {
          let CC = 1 / 0,
            FC = -1 / 0;
          for (let IC = 0; IC < zC; IC++) CC = Math.min(CC, this.points[IC][GC]), FC = Math.max(FC, this.points[IC][GC]);
          IC[GC] = (CC + FC) / 2
        }
        let wC = 0;
        for (let GC = 0; GC < zC; GC++) {
          const CC = this.points[GC];
          wC = Math.max(wC, Math.hypot(CC[0] - IC[0], CC[1] - IC[1], CC[2] - IC[2]))
        }
        const cC = Math.tan((0, BC.g)(CC) / 2),
          gC = Math.atan(cC * (!0 === this.settings.letterbox ? YF.g : 1)),
          yC = Math.atan(cC * this.Un.getAspectRatio()),
          kC = (wC + (null !== (FC = this.settings.padding) && void 0 !== FC ? FC : 2)) / Math.sin(Math.min(gC, yC));
        IC[3] = this.withinDistances(kC)
      }
      withinDistances(CC) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, CC))
      }
      pointAt(CC) {
        return CC === this.points.length && this.points.push([0, 0, 0]), this.points[CC]
      }
    }
    class Fz {
      constructor(CC) {
        this.limits = CC, this.yawOffset = 0, this.pitchOffset = 0, this.mD = 0, this.pointedAt = null
      }
      continueFrom(CC) {
        this.limits && (this.yawOffset = CC.yawOffset, this.pitchOffset = CC.pitchOffset, this.mD = CC.mD)
      }
      update(CC, FC) {
        const zC = this.limits;
        if (!zC) return;
        const IC = Number.isFinite(FC.OE) ? FC.OE : 0,
          wC = Number.isFinite(FC.uE) ? FC.uE : 0;
        if (FC.pointedAt) this.mD = 0, this.pointedAt = {
          heading: FC.pointedAt.heading,
          pitch: FC.pointedAt.pitch
        };
        else if (0 !== IC || 0 !== wC) this.mD = 0, this.yawOffset += IC, this.pitchOffset += wC;
        else {
          const FC = Math.max(0, this.mD + CC - 200) - Math.max(0, this.mD - 200);
          if (this.mD += CC, void 0 !== zC.returnMs && FC > 0) {
            const CC = zC.returnMs > 0 ? Math.exp(-3 * FC / zC.returnMs) : 0;
            this.yawOffset *= CC, this.pitchOffset *= CC
          }
        }
        this.clampOffsets(zC)
      }
      clampOffsets(CC) {
        if (CC.maxYaw >= 180) this.yawOffset = (0, XC.D)(0, this.yawOffset);
        else {
          const FC = (0, BC.g)(CC.maxYaw);
          this.yawOffset = Math.max(-FC, Math.min(FC, this.yawOffset))
        }
        const FC = (0, BC.g)(CC.maxPitch);
        this.pitchOffset = Math.max(-FC, Math.min(FC, this.pitchOffset))
      }
      apply(CC, FC) {
        this.pointedAt && this.limits && (this.yawOffset = (0, XC.D)(CC.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - CC.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const zC = (0, XC.n)(CC.pitch + this.pitchOffset);
        this.pitchOffset = zC - CC.pitch, FC.heading = (0, XC.C)(CC.heading + this.yawOffset), FC.pitch = zC
      }
      unapply(CC, FC) {
        FC.heading = (0, XC.C)(CC.heading - this.yawOffset), FC.pitch = (0, XC.n)(CC.pitch - this.pitchOffset)
      }
    }
    const zz = 1e-6;

    function Iz(CC) {
      return Math.sqrt(CC[0] * CC[0] + CC[1] * CC[1] + CC[2] * CC[2])
    }

    function wz(CC, FC, zC, IC, wC) {
      const cC = wC * wC,
        gC = cC * wC;
      return (2 * gC - 3 * cC + 1) * CC + (gC - 2 * cC + wC) * FC + (-2 * gC + 3 * cC) * zC + (gC - cC) * IC
    }

    function cz(CC, FC, zC, IC, wC) {
      const cC = wC * wC;
      return (6 * cC - 6 * wC) * CC + (3 * cC - 4 * wC + 1) * FC + (-6 * cC + 6 * wC) * zC + (3 * cC - 2 * wC) * IC
    }

    function gz(CC, FC) {
      const zC = FC[0] - CC[0],
        IC = FC[1] - CC[1],
        wC = FC[2] - CC[2];
      return Math.sqrt(zC * zC + IC * IC + wC * wC)
    }

    function yz(CC, FC) {
      const zC = Iz(CC);
      if (zC > FC) {
        const IC = FC / zC;
        CC[0] *= IC, CC[1] *= IC, CC[2] *= IC
      }
    }

    function kz(CC, FC, zC, IC, wC, cC) {
      for (let gC = 0; gC < 3; gC++) cC[gC] = wC ? CC[gC] * IC : zC[gC] - FC[gC];
      return wC && yz(cC, 3 * gz(FC, zC)), cC
    }

    function Gz(CC, FC, zC, IC) {
      for (let wC = 0; wC < 3; wC++) IC[wC] = 6 * (FC[wC] - CC[wC]) - 2 * zC[wC];
      if (Iz(IC) < zz)
        for (let wC = 0; wC < 3; wC++) IC[wC] = FC[wC] - CC[wC];
      return IC
    }

    function vz(CC, FC) {
      return [2 * FC[0] - CC[0], 2 * FC[1] - CC[1], 2 * FC[2] - CC[2]]
    }

    function pz(CC, FC, zC, IC, wC, cC) {
      if (cC[0] = 0, cC[1] = 0, cC[2] = 0, !CC && !zC) return cC;
      const gC = null !== CC && void 0 !== CC ? CC : vz(null !== zC && void 0 !== zC ? zC : FC, FC),
        yC = null !== zC && void 0 !== zC ? zC : vz(null !== CC && void 0 !== CC ? CC : FC, FC),
        kC = CC ? IC : wC,
        GC = zC ? wC : IC,
        vC = gz(gC, FC),
        pC = gz(FC, yC);
      if (vC < zz || pC < zz) return cC;
      const nC = Math.sqrt(vC),
        MC = Math.sqrt(pC),
        NC = (nC + MC) / (kC + GC);
      for (let iC = 0; iC < 3; iC++) {
        const CC = (FC[iC] - gC[iC]) / nC - (yC[iC] - gC[iC]) / (nC + MC) + (yC[iC] - FC[iC]) / MC;
        cC[iC] = CC * NC
      }
      return cC
    }

    function nz(CC, FC, zC, IC, wC, cC, gC) {
      if (!cC && !gC) return 0;
      const yC = cC ? CC : 2 * FC - zC,
        kC = gC ? zC : 2 * FC - CC,
        GC = cC ? IC : wC,
        vC = gC ? wC : IC,
        pC = (FC - yC) / GC,
        nC = (kC - FC) / vC;
      if (pC * nC <= 0) return 0;
      const MC = (kC - yC) / (GC + vC),
        NC = 3 * Math.min(Math.abs(pC), Math.abs(nC));
      return Math.max(-NC, Math.min(NC, MC))
    }

    function Mz(CC, FC, zC, IC, wC, cC, gC) {
      const {
        u: yC,
        segmentMs: kC
      } = CC;
      if (!CC.curved) return zC + (IC - zC) * yC;
      return wz(zC, nz(FC, zC, IC, CC.beforeMs, kC, cC, !0) * kC, IC, nz(zC, IC, wC, kC, CC.afterMs, !0, gC) * kC, yC)
    }

    function Nz(CC) {
      return Math.abs(CC.pitch) >= XC.e
    }
    class iz {
      constructor(CC, FC, zC, IC, wC) {
        this.nodes = CC, this.prevNodes = zC, this.nextNodes = IC, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = CC.map(((CC, zC) => this.nodeTangent(FC, wC, zC)))
      }
      sample(CC, FC, zC) {
        const {
          index: IC,
          toIndex: wC,
          segmentMs: cC,
          curved: gC
        } = CC, yC = this.fromAngles, kC = this.toAngles, GC = this.nodeAngles(IC, zC.position, FC, yC), vC = this.nodeAngles(wC, zC.position, FC, kC);
        if (cC > 0 && "aim" !== GC && "aim" !== vC && this.liveTangent(CC, yC)) return zC.heading = (0, XC.C)(yC.heading), void(zC.pitch = yC.pitch);
        if ("none" === GC && "none" === vC) return;
        !gC && cC > 0 && ("tangent" === GC && this.liveTangent(CC, yC), "tangent" === vC && this.liveTangent(CC, kC)), "none" === GC ? (0, XC.r)(kC, yC) : "none" === vC && (0, XC.r)(yC, kC);
        const pC = gC && CC.beforeIndex >= 0 && "none" !== this.nodeAngles(CC.beforeIndex, zC.position, FC, this.beforeAngles),
          nC = gC && CC.afterIndex >= 0 && "none" !== this.nodeAngles(CC.afterIndex, zC.position, FC, this.afterAngles),
          MC = (0, XC.H)(yC.heading, kC.heading),
          NC = Mz(CC, pC ? (0, XC.H)(yC.heading, this.beforeAngles.heading) : 0, yC.heading, MC, nC ? (0, XC.H)(MC, this.afterAngles.heading) : 0, pC, nC);
        zC.heading = (0, XC.C)(NC), zC.pitch = (0, XC.n)(Mz(CC, this.beforeAngles.pitch, yC.pitch, kC.pitch, this.afterAngles.pitch, pC, nC))
      }
      nodeAngles(CC, FC, zC, IC) {
        const wC = this.rawNodeAngles(CC, FC, zC, IC);
        return "none" !== wC && Nz(IC) && !this.borrowHeading(this.prevNodes[CC], FC, zC, IC) && this.borrowHeading(this.nextNodes[CC], FC, zC, IC), wC
      }
      borrowHeading(CC, FC, zC, IC) {
        const wC = this.borrowedAngles;
        return !(CC < 0 || "none" === this.rawNodeAngles(CC, FC, zC, wC) || Nz(wC)) && (IC.heading = wC.heading, !0)
      }
      rawNodeAngles(CC, FC, zC, IC) {
        const wC = this.nodes[CC].keyframe;
        if (wC.lookDirection) return (0, XC.u)(wC.lookDirection, IC), "aim";
        if (void 0 !== wC.lookAt) {
          const CC = zC(wC.lookAt);
          if (CC) return (0, XC.y)(FC, CC, IC), "aim"
        }
        const cC = this.tangents[CC];
        return cC ? ((0, XC.r)(cC, IC), "tangent") : "none"
      }
      liveTangent(CC, FC) {
        const zC = this.nodes[CC.index].position,
          IC = this.nodes[CC.toIndex].position,
          wC = this.derivative;
        for (let cC = 0; cC < 3; cC++) wC[cC] = cz(zC[cC], CC.fromTangent[cC], IC[cC], CC.toTangent[cC], CC.u);
        return Iz(wC) > 1e-9 ? ((0, XC.u)(wC, FC), !0) : !(gz(zC, IC) < zz) && ((0, XC.u)(Gz(zC, IC, CC.u < .5 ? CC.toTangent : CC.fromTangent, wC), FC), !0)
      }
      nodeTangent(CC, FC, zC) {
        var IC;
        const wC = CC[zC];
        if (Iz(wC) > 1e-9) return (0, XC.u)(wC, {
          heading: 0,
          pitch: 0
        });
        const cC = null !== (IC = this.restDirectionTo(zC, zC + 1, CC, FC)) && void 0 !== IC ? IC : this.restDirectionTo(zC, zC - 1, CC, FC);
        return cC ? (0, XC.u)(cC, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(CC, FC, zC, IC) {
        const wC = this.nodes[CC],
          cC = this.nodes[FC];
        if (!cC || gz(wC.position, cC.position) < zz) return null;
        const [gC, yC] = FC > CC ? [wC, cC] : [cC, wC], kC = kz(zC[FC], gC.position, yC.position, yC.timeMs - gC.timeMs, IC, [0, 0, 0]);
        return Gz(gC.position, yC.position, kC, [0, 0, 0])
      }
    }

    function tz(CC, FC) {
      if (!CC || !FC) return CC === FC;
      const zC = Iz(CC),
        IC = Iz(FC);
      return Math.hypot(CC[0] / zC - FC[0] / IC, CC[1] / zC - FC[1] / IC, CC[2] / zC - FC[2] / IC) < zz
    }

    function Jz(CC, FC) {
      const zC = CC.lookDirection || FC.lookDirection ? tz(CC.lookDirection, FC.lookDirection) : (IC = CC.lookAt, wC = FC.lookAt, "object" !== typeof IC || "object" !== typeof wC ? IC === wC : gz(IC, wC) < zz);
      var IC, wC;
      return gz(CC.position, FC.position) < zz && CC.fov === FC.fov && zC
    }
    class fz {
      constructor(CC, FC, zC) {
        if (this.smooth = FC, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === CC.length) throw new Error("A camera path needs at least one keyframe");
        for (let gC = 1; gC < CC.length; gC++)
          if (!(CC[gC].timeMs > CC[gC - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = CC.map((CC => {
          var FC;
          return {
            timeMs: CC.timeMs,
            position: [...CC.position],
            keyframe: CC,
            easing: (0, fF.o)(null !== (FC = CC.easing) && void 0 !== FC ? FC : "linear")
          }
        }));
        const IC = this.nodes[0],
          wC = this.nodes[this.nodes.length - 1],
          cC = zC && this.nodes.length > 1;
        cC && !Jz(IC.keyframe, wC.keyframe) && this.nodes.push({
          ...IC,
          timeMs: wC.timeMs + (wC.timeMs - IC.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = cC ? this.nodes[this.nodes.length - 1].timeMs - IC.timeMs : 0, this.prevNodes = this.nodes.map(((CC, FC) => this.neighbour(FC, -1))), this.nextNodes = this.nodes.map(((CC, FC) => this.neighbour(FC, 1))), this.prevGaps = this.prevNodes.map(((CC, FC) => CC >= 0 ? this.gapMs(FC, -1) : 0)), this.nextGaps = this.nextNodes.map(((CC, FC) => CC >= 0 ? this.gapMs(FC, 1) : 0)), this.velocities = this.nodes.map(((CC, FC) => {
          const zC = this.prevNodes[FC],
            IC = this.nextNodes[FC];
          return pz(zC >= 0 ? this.nodes[zC].position : null, CC.position, IC >= 0 ? this.nodes[IC].position : null, this.prevGaps[FC], this.nextGaps[FC], [0, 0, 0])
        })), this.aim = new iz(this.nodes, this.velocities, this.prevNodes, this.nextNodes, FC)
      }
      sample(CC, FC, zC, IC) {
        const wC = this.findSegment(this.pathTime(CC));
        this.samplePosition(wC, IC.position), this.aim.sample(wC, FC, IC);
        const {
          beforeIndex: cC,
          afterIndex: gC
        } = wC;
        IC.fov = Mz(wC, cC >= 0 ? this.fovAt(cC, zC) : 0, this.fovAt(wC.index, zC), this.fovAt(wC.toIndex, zC), gC >= 0 ? this.fovAt(gC, zC) : 0, cC >= 0, gC >= 0)
      }
      pathTime(CC) {
        const FC = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || CC <= FC) return CC;
        const zC = CC - FC;
        return FC + zC - this.loopMs * Math.floor(zC / this.loopMs)
      }
      findSegment(CC) {
        const FC = this.nodes,
          zC = this.segment;
        let IC = zC.index;
        for (CC < FC[IC].timeMs && (IC = 0); IC < FC.length - 2 && FC[IC + 1].timeMs <= CC;) IC++;
        const wC = Math.min(IC + 1, FC.length - 1),
          cC = FC[wC].timeMs - FC[IC].timeMs;
        return zC.index = IC, zC.toIndex = wC, zC.segmentMs = cC, zC.u = cC > 0 ? (0, fF.n)((CC - FC[IC].timeMs) / cC, FC[IC].easing) : 1, zC.curved = this.smooth && cC > 0, zC.beforeIndex = this.prevNodes[IC], zC.afterIndex = this.nextNodes[wC], zC.beforeMs = this.prevGaps[IC], zC.afterMs = this.nextGaps[wC], zC
      }
      samplePosition(CC, FC) {
        const {
          fromTangent: zC,
          toTangent: IC,
          curved: wC
        } = CC, cC = this.nodes[CC.index].position, gC = this.nodes[CC.toIndex].position;
        kz(this.velocities[CC.index], cC, gC, CC.segmentMs, wC, zC), kz(this.velocities[CC.toIndex], cC, gC, CC.segmentMs, wC, IC);
        const yC = CC.u;
        for (let kC = 0; kC < 3; kC++) FC[kC] = wC ? wz(cC[kC], zC[kC], gC[kC], IC[kC], yC) : cC[kC] + (gC[kC] - cC[kC]) * yC
      }
      fovAt(CC, FC) {
        var zC;
        return null !== (zC = this.nodes[CC].keyframe.fov) && void 0 !== zC ? zC : FC
      }
      neighbour(CC, FC) {
        const zC = this.nodes.length - 1,
          IC = CC + FC;
        return IC >= 0 && IC <= zC ? IC : this.loopMs <= 0 || zC < 2 ? -1 : IC < 0 ? zC - 1 : 1
      }
      gapMs(CC, FC) {
        const zC = this.nodes.length - 1;
        if (1 === FC) {
          const FC = CC === zC ? 0 : CC;
          return this.nodes[FC + 1].timeMs - this.nodes[FC].timeMs
        }
        const IC = 0 === CC ? zC : CC;
        return this.nodes[IC].timeMs - this.nodes[IC - 1].timeMs
      }
    }

    function Uz(CC, FC, zC) {
      return null !== zC && Number.isFinite(zC) ? (CC.set(FC, zC), zC) : CC.get(FC)
    }
    class Sz {
      constructor(CC) {
        this.Un = CC, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = FC => CC.getEntityPosition(FC), this.readAimPoint = FC => CC.getEntityAimPoint(FC)
      }
      aimPoint(CC) {
        return "string" !== typeof CC ? aF(CC, 3) ? CC : null : this.resolve(CC, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(CC) {
        const FC = "string" === typeof CC ? this.Un.getEntityAimPoint(CC) : CC;
        return FC && aF(FC, 3) ? FC : null
      }
      feetPosition(CC) {
        return this.resolve(CC, this.readFeet, this.lastFeet)
      }
      heading(CC) {
        const FC = Uz(this.lastHeadings, CC, this.Un.getEntityHeading(CC));
        return void 0 !== FC ? FC : CC === this.Un.localPlayerId ? 0 : this.heading(this.Un.localPlayerId)
      }
      pitch(CC) {
        var FC;
        return null !== (FC = Uz(this.lastPitches, CC, this.Un.getEntityPitch(CC))) && void 0 !== FC ? FC : 0
      }
      lookHeading(CC) {
        var FC;
        return null !== (FC = Uz(this.lastLookHeadings, CC, this.Un.getEntityLookHeading(CC))) && void 0 !== FC ? FC : this.heading(CC)
      }
      resolve(CC, FC, zC) {
        const IC = FC(CC);
        let wC = zC.get(CC);
        return IC && aF(IC, 3) ? (wC || (wC = [0, 0, 0], zC.set(CC, wC)), wC[0] = IC[0], wC[1] = IC[1], wC[2] = IC[2], wC) : wC || (CC === this.Un.localPlayerId ? null : this.resolve(this.Un.localPlayerId, FC, zC))
      }
    }
    const Pz = 20 * Math.PI / 180,
      Wz = Math.cos(Pz);

    function Vz(CC, FC, zC, IC) {
      const wC = CC.raycastTerrain(FC, zC, IC);
      return null !== wC && Number.isFinite(wC) ? Math.min(IC, Math.max(0, wC - .2)) : IC
    }
    class az {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(CC, FC, zC, IC) {
        this.advance(IC);
        const wC = this.slice;
        CC < FC && (CC < this.nearest[wC] || !this.holdsAlong(wC, zC)) && (this.nearest[wC] = CC, this.nearestDir.set(zC, 3 * wC));
        let cC = Math.min(CC, FC);
        for (let kC = 0; kC < 8; kC++) this.nearest[kC] < cC && this.holdsAlong(kC, zC) && (cC = this.nearest[kC]);
        const gC = this.distance,
          yC = gC < 0 || cC <= gC ? cC : cC + (gC - cC) * Math.exp(-IC / 150);
        return FC - yC < .001 ? (this.reset(), FC) : (this.distance = yC, yC)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      yFC(CC) {
        this.distance = CC.distance, this.nearest.set(CC.nearest), this.nearestDir.set(CC.nearestDir), this.slice = CC.slice, this.sliceLeftMs = CC.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(CC, FC) {
        const zC = 3 * CC;
        return FC[0] * this.nearestDir[zC] + FC[1] * this.nearestDir[zC + 1] + FC[2] * this.nearestDir[zC + 2] >= Wz
      }
      advance(CC) {
        if (CC >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= CC; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function Hz(CC) {
      return {
        heading: CC.heading,
        pitch: CC.pitch
      }
    }

    function Rz(CC, FC) {
      Number.isFinite(CC.heading) && Number.isFinite(CC.pitch) || (0, XC.r)(FC, CC)
    }

    function Oz(CC, FC, zC, IC, wC) {
      if (FC) return void(0, XC.u)(FC, wC);
      const cC = IC.aimPoint(zC);
      cC && (0, XC.y)(CC, cC, wC)
    }
    class bz {
      constructor(CC, FC, zC, IC) {
        this.settings = CC, this.Un = FC, this.targets = zC, this.base = void 0, this.base = Hz(IC)
      }
      update(CC, FC, zC) {
        var IC;
        const wC = this.settings;
        WF(wC.position, zC.position), Oz(wC.position, wC.lookDirection, null !== (IC = wC.lookAt) && void 0 !== IC ? IC : this.Un.localPlayerId, this.targets, this.base), FC.apply(this.base, zC), zC.fov = AF(wC, this.Un)
      }
      continueFrom(CC) {
        CC instanceof bz && (0, XC.r)(CC.base, this.base)
      }
      reset(CC) {
        Rz(this.base, CC)
      }
    }
    class xz {
      constructor(CC, FC, zC, IC) {
        this.settings = CC, this.Un = FC, this.targets = zC, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Ix = [0, 0, 0], this.started = !1, this.pull = new az, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new KF.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = Hz(IC), this.goal = [...IC.position]
      }
      update(CC, FC, zC, IC) {
        var wC, cC;
        const gC = this.settings,
          yC = null !== (wC = gC.target) && void 0 !== wC ? wC : this.Un.localPlayerId,
          kC = this.targets.feetPosition(yC),
          GC = "eye" === gC.anchor,
          vC = GC && !gC.lookDirection && void 0 === gC.lookAt;
        this.drag.update(IC);
        let pC = !1;
        var nC, MC;
        kC && (pC = this.foundFeet && gz(this.lastFeet, kC) > 32 + .1 * CC, WF(kC, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (nC = GC ? this.targets.aimPoint(yC) : null) && void 0 !== nC ? nC : kC, yC), vC || this.drag.orbit(this.goal, null !== (MC = this.targets.aimPoint(yC)) && void 0 !== MC ? MC : kC));
        const NC = null !== (cC = gC.smoothMs) && void 0 !== cC ? cC : 0;
        !this.started || NC < 1 || pC ? (WF(this.goal, this.smoothed), this.Ix.fill(0), this.started = !0) : oF(this.smoothed, this.Ix, this.goal, NC, CC), pC && this.pull.reset(), WF(this.smoothed, zC.position);
        const iC = !0 === gC.avoidTerrain ? this.pullIn(yC, CC, zC) : 1;
        let tC = this.goal;
        if ("target" === gC.offsetSpace) tC = zC.position;
        else if (iC < 1) {
          tC = this.aimOrigin;
          for (let CC = 0; CC < 3; CC++) tC[CC] = zC.position[CC] + (this.goal[CC] - this.smoothed[CC]) * iC
        }
        if (vC) {
          const FC = this.targets.lookHeading(yC),
            zC = this.targets.pitch(yC),
            IC = 1 - Math.exp(-CC / 50),
            wC = (0, XC.C)(this.eyeHeading + (0, XC.D)(this.eyeHeading, FC) * IC),
            cC = this.eyePitch + (zC - this.eyePitch) * IC,
            gC = yC !== this.Un.localPlayerId && Number.isFinite(wC) && Number.isFinite(cC) && !pC;
          this.eyeHeading = gC ? wC : (0, XC.C)(FC), this.eyePitch = gC ? cC : zC, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var JC;
          this.eyeHeading = NaN, this.eyePitch = NaN, Oz(tC, gC.lookDirection, null !== (JC = gC.lookAt) && void 0 !== JC ? JC : yC, this.targets, this.base)
        }
        FC.apply(vC && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, zC), zC.fov = AF(gC, this.Un)
      }
      continueFrom(CC) {
        CC instanceof xz && YC(CC.settings.target, this.settings.target) && ((0, XC.r)(CC.base, this.base), WF(CC.goal, this.goal), WF(CC.lastFeet, this.lastFeet), this.foundFeet = CC.foundFeet, WF(CC.smoothed, this.smoothed), WF(CC.Ix, this.Ix), this.started = CC.started, this.eyeHeading = CC.eyeHeading, this.eyePitch = CC.eyePitch, CC.settings.anchor === this.settings.anchor && this.drag.yFC(CC.drag), !0 === CC.settings.avoidTerrain && this.pull.yFC(CC.pull))
      }
      reset(CC) {
        Rz(this.base, CC), this.Ix.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(CC, FC, zC) {
        const IC = this.targets.aimPoint(CC),
          wC = zC.position,
          cC = IC ? gz(IC, wC) : NaN;
        if (!IC || !(cC > 0)) return this.pull.reset(), 1;
        const gC = this.toCamera;
        for (let kC = 0; kC < 3; kC++) gC[kC] = (wC[kC] - IC[kC]) / cC;
        const yC = this.pull.update(Vz(this.Un, IC, gC, cC), cC, gC, FC);
        if (yC >= cC) return 1;
        for (let kC = 0; kC < 3; kC++) wC[kC] = IC[kC] + gC[kC] * yC;
        return yC / cC
      }
      placeGoal(CC, FC) {
        const zC = this.settings.offset;
        let IC = zC[0],
          wC = zC[2];
        if ("target" === this.settings.offsetSpace) {
          const CC = this.targets.heading(FC),
            cC = Math.cos(CC),
            gC = Math.sin(CC);
          IC = zC[0] * cC + zC[2] * gC, wC = -zC[0] * gC + zC[2] * cC
        }
        this.goal[0] = CC[0] + IC, this.goal[1] = CC[1] + zC[1], this.goal[2] = CC[2] + wC
      }
    }
    class Zz {
      constructor(CC, FC, zC, IC) {
        var wC, cC;
        this.settings = CC, this.Un = FC, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = CC.keyframes.length > 0 ? new fz(CC.keyframes, null === (wC = CC.smooth) || void 0 === wC || wC, null !== (cC = CC.loop) && void 0 !== cC && cC) : null, this.base = VF(IC, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = CC => zC.aimPoint(CC)
      }
      update(CC, FC, zC) {
        this.elapsedMs += CC;
        const IC = AF(this.settings, this.Un);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, IC, this.base) : this.base.fov = IC, WF(this.base.position, zC.position), zC.fov = this.base.fov, FC.apply(this.base, zC)
      }
      continueFrom(CC) {
        CC instanceof Zz && YC(CC.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = CC.elapsedMs, VF(CC.base, this.base))
      }
      reset(CC) {
        Rz(this.base, CC), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Ez(CC, FC, zC, IC) {
      switch (CC.mode) {
        case "fixed":
          return new bz(CC, FC, zC, IC);
        case "follow":
          return new xz(CC, FC, zC, IC);
        case "path":
          return new Zz(CC, FC, zC, IC);
        case "frame":
          return new Cz(CC, FC, zC, IC)
      }
    }

    function Qz(CC, FC) {
      return KC(CC, FC)
    }
    class Dz {
      constructor(CC, FC, zC) {
        var IC;
        this.settings = CC, this.Un = FC, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const wC = null !== zC && zC.settings.mode === CC.mode,
          cC = wC ? zC.pose : FC.getDefaultPose();
        this.pose = VF(cC, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = VF(wC ? zC.lastGoodPose : cC, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new Fz(CC.playerLook), this.targets = null !== (IC = null === zC || void 0 === zC ? void 0 : zC.targets) && void 0 !== IC ? IC : new Sz(FC);
        const gC = VF(cC, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        wC && zC.look.unapply(gC, gC), this.mode = Ez(CC, FC, this.targets, gC), wC && (this.look.continueFrom(zC.look), this.mode.continueFrom(zC.mode))
      }
      update(CC, FC) {
        return this.look.update(CC, FC), this.mode.update(CC, this.look, this.pose, FC), HF(this.pose) ? VF(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), VF(this.lastGoodPose, this.pose), this.mode.reset(HF(this.lastGoodPose) ? this.lastGoodPose : this.Un.getDefaultPose())), this.pose
      }
    }

    function uz(CC) {
      return [0, 0, CC[2], CC[3]]
    }
    class qz {
      constructor(CC) {
        this.Un = CC, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new SF, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(CC) {
        const FC = jF(CC);
        if (YC(FC, this.pending ? this.pending.settings : this.settings)) return;
        const zC = Qz(this.settings, FC);
        if (void 0 !== FC.transition && !zC) return this.pending = {
          settings: FC,
          shot: "default" === FC.mode ? null : new Dz(FC, this.Un, null)
        }, void this.fade.fadeOut(FC.transition);
        const IC = null !== this.pending;
        this.pending = null, !IC && zC || this.fade.fadeIn(wF), this.show(FC, !1)
      }
      show(CC, FC) {
        var zC, IC;
        if (YC(CC, this.settings)) return;
        const wC = !FC && Qz(this.settings, CC);
        this.settings = CC;
        const cC = null !== this.blend && this.blend.elapsedMs > 0,
          gC = VF(this.hasOutput ? this.output : this.Un.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === CC.mode ? null : new Dz(CC, this.Un, FC ? null : this.shot), wC) return;
        const yC = FC || !this.shot && !this.hasOutput ? 0 : null !== (zC = CC.blendInMs) && void 0 !== zC ? zC : 0;
        if (yC <= 0) return void(this.blend = null);
        const kC = (0, fF.o)(null !== (IC = CC.blendEasing) && void 0 !== IC ? IC : "easeInOut");
        this.blend = {
          from: gC,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: yC,
          easing: cC ? uz(kC) : kC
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
      update(CC, FC) {
        const zC = Number.isFinite(CC) && CC > 0 ? CC : 0;
        if (this.fade.advance(zC) && null !== this.pending) {
          const {
            settings: CC
          } = this.pending;
          this.pending = null, this.show(CC, !0)
        }
        this.loadingPositions.length = 0;
        const IC = this.pending;
        if (null !== IC && void 0 !== IC && IC.shot) {
          const CC = "path" === IC.settings.mode ? 0 : zC;
          this.noteLoadingPosition(IC.shot.update(CC, PF).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const wC = this.shot ? this.shot.update(zC, FC) : this.Un.getDefaultPose();
        this.shot && this.noteLoadingPosition(wC.position);
        const cC = this.blend;
        if (!cC) return this.writeOutput(wC);
        cC.elapsedMs += zC;
        const gC = Math.min(1, cC.elapsedMs / cC.durationMs);
        if (cC.headingDelta = Number.isFinite(cC.headingDelta) ? (0, XC.H)(cC.headingDelta, wC.heading - cC.from.heading) : (0, XC.D)(cC.from.heading, wC.heading), RF(cC.from, wC, cC.headingDelta, (0, fF.n)(gC, cC.easing), this.mixed), gC >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else cC.fromScripted && this.noteLoadingPosition(cC.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(CC) {
        if (CC.every(Number.isFinite)) {
          const FC = this.loadingPositions;
          FC.push(WF(CC, this.loadingSlots[FC.length]))
        }
      }
      writeOutput(CC) {
        const FC = this.output;
        HF(CC) ? VF(CC, FC) : this.hasOutput || VF(this.Un.getDefaultPose(), FC), FC.pitch = (0, XC.n)(FC.pitch);
        const zC = this.Un.getDefaultFov(),
          IC = Number.isFinite(zC) && zC > 0 && zC < 180,
          wC = IC ? Math.min(AC, zC) : AC,
          cC = IC ? Math.max(oC, zC) : oC;
        return FC.fov = Number.isFinite(FC.fov) ? Math.min(cC, Math.max(wC, FC.fov)) : cC, this.hasOutput = !0, FC
      }
    }
    var dz = zC(44712),
      hz = zC(5074),
      Tz = zC(481);

    function Bz(CC, FC) {
      switch (CC) {
        case Tz.w.next:
          return 1;
        case Tz.w.previous:
          return -1;
        case Tz.w.view:
          return FC.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }

    function Xz(CC, FC, zC, IC) {
      const wC = Bz(CC, FC),
        {
          order: cC
        } = FC;
      if (null === wC || 0 === wC || "follow" !== zC.mode || void 0 === zC.target) return null;
      const gC = (0, Tz.Jc)(cC, zC.target, wC);
      if (null === gC || gC === zC.target) return null;
      const yC = IC(gC);
      if (null === yC) return null;
      const [kC, GC, vC] = yC, pC = cC.includes(zC.target) ? IC(zC.target) : null, nC = null !== pC && Math.hypot(pC[0] - kC, pC[1] - GC, pC[2] - vC) <= Tz.x;
      return {
        ...zC,
        target: gC,
        blendInMs: nC ? Tz.y : 0
      }
    }
    class mz {
      constructor(CC, FC) {
        this.now = CC, this.core = FC, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var CC, FC;
        return null !== (CC = null === (FC = this.predicted) || void 0 === FC ? void 0 : FC.settings) && void 0 !== CC ? CC : null
      }
      serverCamera(CC) {
        const FC = this.afterReset || null === CC || void 0 === CC ? void 0 : CC.switchSeq;
        this.afterReset = !1;
        const zC = "number" === typeof FC && Number.isInteger(FC) && FC >= 0 ? FC : void 0,
          IC = this.serverSeq;
        if (this.serverSeq = zC, void 0 === zC || void 0 !== IC && zC < IC) return this.sent = null !== zC && void 0 !== zC ? zC : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, zC);
        const wC = this.predicted;
        return null === wC || ("follow" !== (null === CC || void 0 === CC ? void 0 : CC.mode) ? (this.drop(), !0) : !(zC < wC.seq) && (this.predicted = null, !0))
      }
      click(CC, FC, zC, IC) {
        var wC, cC;
        if (!FC || null === Bz(CC, FC) || void 0 === this.serverSeq) return null;
        const gC = this.now();
        gC - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = gC;
        const yC = ++this.sent,
          kC = Xz(CC, FC, null !== (wC = null === (cC = this.predicted) || void 0 === cC ? void 0 : cC.settings) && void 0 !== wC ? wC : zC, IC);
        if ("follow" !== (null === kC || void 0 === kC ? void 0 : kC.mode) || void 0 === kC.target) return null;
        this.predicted = {
          seq: yC,
          settings: kC
        };
        const GC = Number(kC.target);
        var vC;
        Number.isInteger(GC) && (null === (vC = this.core) || void 0 === vC || vC.predict(GC, yC));
        return kC
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var CC;
        null !== this.predicted && (this.predicted = null, null === (CC = this.core) || void 0 === CC || CC.clear())
      }
    }

    function Lz(CC) {
      if (!qF(CC)) return null;
      const FC = Number(CC);
      return (0 | FC) === FC ? FC : null
    }
    class lz {
      constructor(CC) {
        this.api = CC, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Fw = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = fC.qd, this.localName = String(fC.qd)
      }
      readView() {
        this.defaultPoseRead = !1, this.Fw = null;
        const CC = this.api.queries.directorView() >= fC.Bb.BYTES ? this.api.scratchData(fC.Bb.BYTES, "the director's view") : null;
        null !== CC && (this.defaultFov = (0, BC.n)(fC.Bb.fov(CC, 0)), this.baseFov = (0, BC.n)(fC.Bb.baseFov(CC, 0)), this.aspect = fC.Bb.aspect(CC, 0), this.bodyHeading = fC.Bb.bodyHeading(CC, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(CC) {
        this.viewHeading = CC
      }
      get localPlayerId() {
        const CC = fC.B.localId(this.api.apiView, 0);
        return CC !== this.localId && (this.localId = CC, this.localName = String(CC)), this.localName
      }
      getEntityPosition(CC) {
        return this.readEntity(CC) ? this.entityFeet : null
      }
      getEntityAimPoint(CC) {
        return this.readEntity(CC) ? this.entityAim : null
      }
      getEntityHeading(CC) {
        const FC = Lz(CC);
        if (null === FC) return null;
        const zC = fC.B.localId(this.api.apiView, 0);
        return FC === zC && zC !== fC.qd ? this.viewHeading : this.readEntity(CC) ? this.entityHeading : null
      }
      getEntityPitch(CC) {
        return this.readEntity(CC) ? this.entityPitch : null
      }
      getEntityLookHeading(CC) {
        return this.readEntity(CC) ? this.entityLookHeading : null
      }
      raycastTerrain(CC, FC, zC) {
        const IC = this.api.queries.cameraSweep(CC[0], CC[1], CC[2], FC[0], FC[1], FC[2], zC);
        return IC < zC - 1e-6 ? IC : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const CC = this.defaultPose;
        CC.fov = this.defaultFov;
        const FC = this.api.queries.directorDefaultPose() >= fC.xb.BYTES ? this.api.scratchData(fC.xb.BYTES, "the director's default pose") : null;
        if (null === FC) return CC;
        for (let zC = 0; zC < 3; zC++) CC.position[zC] = fC.xb.eye(FC, 0, zC);
        return CC.heading = fC.xb.heading(FC, 0), CC.pitch = fC.xb.pitch(FC, 0), CC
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
      readEntity(CC) {
        const FC = Lz(CC);
        if (null === FC) return !1;
        if (FC === this.Fw) return this.entityLive;
        this.Fw = FC;
        const zC = this.api.queries.directorEntity(FC) >= fC.zb.BYTES ? this.api.scratchData(fC.zb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== zC, null === zC) return !1;
        for (let cC = 0; cC < 3; cC++) this.entityFeet[cC] = fC.zb.feet(zC, 0, cC), this.entityAim[cC] = this.entityFeet[cC];
        this.entityAim[1] += fC.zb.eyeHeight(zC, 0), this.entityHeading = fC.zb.heading(zC, 0);
        const IC = fC.zb.pitch(zC, 0);
        this.entityPitch = Number.isNaN(IC) ? null : IC;
        const wC = fC.zb.lookHeading(zC, 0);
        return this.entityLookHeading = Number.isNaN(wC) ? null : wC, !0
      }
    }
    const ez = {
        mode: "default"
      },
      sz = {
        show: () => {},
        clear: () => {}
      };

    function jz() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Kz {
      constructor(CC) {
        this.options = CC, this.Un = void 0, this.director = void 0, this.latest = ez, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          OE: 0,
          uE: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = fC.tb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.wZ = new Int32Array(3 * fC.ie), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * fC.ie), this.switchPrediction = void 0, this.Un = new lz(CC.api), this.director = new qz(this.Un), this.switchPrediction = new mz((() => this.now()), CC.watched)
      }
      settingsChanged(CC) {
        let FC = ez;
        if (CC.length > 0) try {
          FC = (0, dz.b)(CC)
        } catch {}
        this.latest = FC, this.switchPrediction.serverCamera(FC) && (this.pending = FC)
      }
      predictSpectatorSwitch(CC, FC) {
        const zC = this.switchPrediction.click(CC, FC, this.latest, (CC => this.Un.getEntityPosition(CC)));
        null !== zC && (this.pending = zC)
      }
      call(CC, FC, zC, IC, wC, cC) {
        var gC, yC;
        this.holding = !1;
        const kC = this.answeredPose && 0 === (IC & fC.Ab.Held);
        let GC;
        try {
          GC = this.answer(CC, FC, zC, IC, wC, cC), this.threw = !1
        } catch (vC) {
          this.options.reportError(vC);
          GC = !this.threw && this.answeredPose && !kC ? this.sendLastPose() : fC.tb.None, this.threw = !0
        }
        return this.answeredPose = GC !== fC.tb.None, this.holding = this.answeredPose && !kC, null === (gC = (yC = this.options).showFacing) || void 0 === gC || gC.call(yC, this.holding ? this.facing : null), GC
      }
      holdsView() {
        return this.holding
      }
      answer(CC, FC, zC, IC, wC, cC) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Un: gC
        } = this;
        gC.readView();
        if (0 !== (IC & fC.Ab.Held) || gC.setViewHeading((0, XC.C)(gC.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const CC = this.pending;
          this.pending = void 0, this.director.setSettings(CC), this.syncShownSettings()
        }
        this.readLook((0, hz.e)(FC), (0, hz.e)(zC), IC, (0, hz.e)(wC), (0, hz.e)(cC));
        const yC = this.director.update(CC / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !yC) return fC.tb.None;
        const kC = this.lastPose;
        return WF(yC.position, kC.position), kC.heading = (0, XC.C)(yC.heading), kC.pitch = (0, XC.n)(yC.pitch), kC.fovRadians = (0, BC.g)(yC.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return fC.tb.Pose;
        switch (this.facing) {
          case "camera":
            return fC.tb.FaceCamera;
          case "cursor":
            return fC.tb.FaceCursor;
          default:
            return fC.tb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: CC,
          heading: FC,
          pitch: zC,
          fovRadians: IC
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(CC[0], CC[1], CC[2], FC, zC, IC) ? fC.tb.None : this.lastAnswer
      }
      afterFrame(CC) {
        CC ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = ez, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const CC = this.holding;
        this.idle(), this.holding = CC
      }
      idle() {
        var CC, FC, zC;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new qz(this.Un), this.pending = null !== (CC = this.switchPrediction.shown()) && void 0 !== CC ? CC : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (FC = (zC = this.options).showFacing) || void 0 === FC || FC.call(zC, null), this.setCentres(0)
      }
      syncShownSettings() {
        const CC = this.director.getSettings();
        if (CC === this.shownSettings) return;
        this.shownSettings = CC;
        const FC = mC(CC);
        this.facing = FC.facing, this.mouseTurns = FC.mouseTurns
      }
      readLook(CC, FC, zC, IC, wC) {
        const cC = this.look;
        (0, KF.o)(cC);
        const gC = 0 !== (zC & fC.Ab.LookPointed);
        if (null === this.mouseTurns && !gC) return cC.OE = 0, cC.uE = 0, void(cC.pointedAt = void 0);
        let yC;
        gC && (this.pointedAt.heading = IC, this.pointedAt.pitch = wC, yC = this.pointedAt);
        const {
          Un: kC
        } = this;
        kC.setViewHeading(LC(kC.getViewHeading(), CC, FC, yC, "look" === this.mouseTurns, cC))
      }
      writeCentres(CC) {
        const FC = this.next,
          zC = Math.min(CC.length, fC.ie);
        for (let IC = 0; IC < zC; IC++)
          for (let zC = 0; zC < 3; zC++) FC[3 * IC + zC] = Math.floor(CC[IC][zC] / fC.K);
        this.setCentres(zC)
      }
      setCentres(CC) {
        const {
          wZ: FC,
          next: zC
        } = this;
        let IC = CC === this.centresLen;
        for (let wC = 0; IC && wC < 3 * CC; wC++) IC = FC[wC] === zC[wC];
        IC || (FC.fill(0), FC.set(zC.subarray(0, 3 * CC)), this.centresLen = CC, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const CC = this.options.cmd();
        null !== CC && (0, fC.Zf)(CC, 0, this.wZ, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var CC, FC, zC;
        return null !== (CC = null === (FC = (zC = this.options).screen) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : sz
      }
      hidden() {
        var CC;
        return (null !== (CC = this.options.isPageHidden) && void 0 !== CC ? CC : jz)()
      }
      now() {
        var CC, FC, zC;
        return null !== (CC = null === (FC = (zC = this.options).now) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : performance.now()
      }
    }
    var Yz = zC(990);

    function rz(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC) {
      const pC = Yz.j.yn,
        nC = wC - zC;
      let MC = nC * (cC - IC);
      GC.fill(0, 0, MC);
      for (let NC = Math.floor((yC - 1) / pC);
        (NC + 1) * pC > gC; NC--) {
        const iC = NC * pC;
        for (let tC = Math.floor(zC / pC); tC * pC < wC; tC++) {
          const JC = tC * pC,
            fC = Math.max(zC - JC, 0),
            UC = Math.min(wC - JC, pC);
          for (let wC = Math.floor(IC / pC); wC * pC < cC; wC++) {
            const SC = CC(tC, NC, wC);
            if (!SC) continue;
            const PC = wC * pC,
              WC = Math.max(IC - PC, 0),
              VC = Math.min(cC - PC, pC),
              aC = SC.kFC,
              HC = SC.fN,
              RC = HC.data;
            for (let CC = Math.min(yC - 1 - iC, pC - 1); CC >= Math.max(gC - iC, 0); CC--) {
              const wC = aC[CC],
                cC = wC === FC;
              if (cC || 0 !== kC[wC]) {
                for (let FC = fC; FC < UC; FC++)
                  for (let gC = WC; gC < VC; gC++) {
                    const yC = (PC + gC - IC) * nC + JC + FC - zC;
                    if (0 !== GC[yC]) continue;
                    const pC = cC ? RC[HC.index(FC, CC, gC)] : wC;
                    0 !== kC[pC] && (GC[yC] = pC, vC[yC] = iC + CC, MC--)
                  }
                if (0 === MC) return
              }
            }
          }
        }
      }
    }
    var Az = zC(42610);
    const oz = fC.K * fC.K * fC.K,
      CI = Math.log2(fC.K),
      FI = fC.K - 1,
      zI = 65535,
      II = fC.V.BYTES / 4,
      wI = new Uint16Array(oz);

    function cI(CC, FC, zC) {
      return CC * fC.K * fC.K + FC * fC.K + zC
    }
    class gI {
      constructor(CC) {
        this.chunk = CC
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(CC, FC, zC) {
        return cI(CC, FC, zC)
      }
    }
    class yI {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class kI {
      constructor(CC, FC, zC, IC) {
        this.table = CC, this.slot = FC, this.generation = zC, this.epoch = IC, this.fN = new gI(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = wI, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get vFC() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get kFC() {
        const CC = this.gameVoxels(),
          FC = this.layers ??= new Uint16Array(fC.K);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let zC = 0; 0 !== this.staleLayers; zC++) {
          const IC = 1 << zC;
          0 !== (this.staleLayers & IC) && (this.staleLayers &= ~IC, FC[zC] = GI(CC, zC))
        }
        return FC
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const CC = this.voxelData(),
          FC = this.writes;
        if (null === FC || 0 === FC.ids.size) return CC;
        if (FC.from !== CC) {
          const zC = FC.patched ??= new Uint16Array(oz);
          zC.set(CC);
          for (const [CC, IC] of FC.ids) zC[CC] = IC;
          FC.from = CC
        }
        return FC.patched
      }
      written(CC) {
        var FC;
        return null === (FC = this.writes) || void 0 === FC ? void 0 : FC.ids.get(CC)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(CC, FC, zC) {
        const IC = this.writes ??= new yI;
        IC.ids.set(CC, FC), zC && IC.cleared.add(CC), null !== IC.from && (IC.patched[CC] = FC);
        const wC = 1 << (CC >> CI & FI);
        IC.layers |= wC, this.staleLayers |= wC, this.writeCount++
      }
      clearWrites() {
        const CC = this.writes;
        null !== CC && (this.staleLayers |= CC.layers, CC.ids.clear(), CC.cleared.clear(), CC.layers = 0, CC.from = null)
      }
      dataCleared(CC) {
        var FC;
        return !0 === (null === (FC = this.writes) || void 0 === FC ? void 0 : FC.cleared.has(CC))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const CC = this.table.slotWords(),
          FC = this.slot * II;
        if (this.epoch !== this.table.epoch || FC + II > CC.length || 0 === CC[FC + 3] || CC[FC + 2] !== this.generation) return this.data = wI, this.dataPtr = 0, wI;
        this.version = CC[FC + 1];
        const zC = CC[FC + 0],
          IC = CC.buffer;
        return zC === this.dataPtr && IC === this.dataBuffer || (this.dataPtr = zC, this.dataBuffer = IC, this.data = this.table.voxelsAt(IC, zC)), this.data
      }
    }

    function GI(CC, FC) {
      const zC = CC[FC * fC.K];
      for (let IC = 0; IC < fC.K; IC++) {
        const wC = cI(IC, FC, 0);
        for (let FC = 0; FC < fC.K; FC++)
          if (CC[wC + FC] !== zC) return zI
      }
      return zC
    }
    const vI = new Uint32Array(0);

    function pI(CC, FC, zC) {
      return cI(CC & FI, FC & FI, zC & FI)
    }
    class nI {
      constructor(CC, FC) {
        this.memory = CC, this.apiView = FC, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = vI, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = vI, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(CC, FC, zC, IC, wC, cC) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, cC === fC.Y.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (cC !== fC.Y.Stored && cC !== fC.Y.Unloaded) throw new JC.b(`ChunkSlot flags ${cC}`);
        const gC = (0, Az.b)(CC, FC, zC);
        if (gC < 0) return null;
        if (cC === fC.Y.Unloaded) return this.chunks.delete(gC), null;
        const yC = this.chunks.get(gC);
        return (null === yC || void 0 === yC ? void 0 : yC.slot) === IC && yC.generation === wC || this.chunks.set(gC, new kI(this, IC, wC, this.epoch)), void 0 === yC ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const CC = this.apiView(),
          FC = fC.B.chunkSlotsPtr(CC, 0),
          zC = fC.B.chunkSlotsLen(CC, 0);
        FC === this.slotsPtr && zC === this.slotsLen || (this.slotsPtr = FC, this.slotsLen = zC, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const CC = this.apiView(),
          FC = fC.B.walkThroughPtr(CC, 0),
          zC = fC.B.walkThroughLen(CC, 0);
        FC === this.walkPtr && zC === this.walkLen || (this.walkPtr = FC, this.walkLen = zC, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const CC of this.written) CC.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const CC = this.memory().buffer;
        var FC;
        CC !== this.slotsBuffer && (this.slotsBuffer = CC, this.slots = null !== (FC = (0, JC.p)(Uint32Array, CC, this.slotsPtr, this.slotsLen * II, "the chunk directory")) && void 0 !== FC ? FC : vI);
        return this.slots
      }
      voxelsAt(CC, FC) {
        try {
          var zC;
          return null !== (zC = (0, JC.p)(Uint16Array, CC, FC, oz, "a chunk's voxels")) && void 0 !== zC ? zC : wI
        } catch (IC) {
          if (!(IC instanceof JC.b)) throw IC;
          return this.corruption ??= IC, wI
        }
      }
      chunk(CC, FC, zC) {
        var IC;
        return null !== (IC = this.chunks.get((0, Az.b)(CC, FC, zC))) && void 0 !== IC ? IC : null
      }
      isLoaded(CC, FC, zC) {
        return void 0 !== this.chunkAt(Math.floor(CC), Math.floor(FC), Math.floor(zC))
      }
      Vy(CC, FC, zC) {
        var IC;
        const wC = Math.floor(CC),
          cC = Math.floor(FC),
          gC = Math.floor(zC),
          yC = this.chunkAt(wC, cC, gC);
        if (!yC) return 0;
        const kC = pI(wC, cC, gC);
        return null !== (IC = yC.written(kC)) && void 0 !== IC ? IC : yC.voxelData()[kC]
      }
      setOverlay(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const cC = this.chunkAt(CC, FC, zC);
        return !!cC && (cC.hasWrites() || this.written.push(cC), cC.write(pI(CC, FC, zC), IC, wC), !0)
      }
      version(CC, FC, zC) {
        var IC, wC;
        return null !== (IC = null === (wC = this.chunks.get((0, Az.b)(CC, FC, zC))) || void 0 === wC ? void 0 : wC.vFC) && void 0 !== IC ? IC : null
      }
      scan(CC, FC, zC, IC, wC, cC, gC, yC) {
        const kC = fC.K;
        let GC = 0;
        for (let vC = Math.floor(FC / kC); vC * kC < wC; vC++) {
          const pC = vC * kC,
            nC = Math.min(wC - pC, kC);
          for (let wC = Math.floor(CC / kC); wC * kC < IC; wC++) {
            const MC = wC * kC,
              NC = Math.min(IC - MC, kC);
            for (let IC = Math.floor(zC / kC); IC * kC < cC; IC++) {
              const iC = this.chunks.get((0, Az.b)(wC, vC, IC));
              if (!iC) continue;
              const tC = IC * kC,
                JC = Math.max(zC - tC, 0),
                fC = Math.min(cC - tC, kC),
                UC = iC.kFC,
                SC = iC.gameVoxels();
              for (let zC = Math.max(FC - pC, 0); zC < nC; zC++) {
                const FC = UC[zC];
                if (FC === zI || 0 !== gC[FC]) {
                  GC++;
                  for (let FC = Math.max(CC - MC, 0); FC < NC; FC++) {
                    const CC = cI(FC, zC, 0);
                    for (let IC = JC; IC < fC; IC++) {
                      const wC = SC[CC + IC];
                      0 !== gC[wC] && yC.push(MC + FC, pC + zC, tC + IC, wC)
                    }
                  }
                }
              }
            }
          }
        }
        return GC
      }
      columnTops(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        rz(((CC, FC, zC) => {
          var IC;
          return null !== (IC = this.chunks.get((0, Az.b)(CC, FC, zC))) && void 0 !== IC ? IC : null
        }), zI, CC, FC, zC, IC, wC, cC, gC, yC, kC)
      }
      dataCleared(CC, FC, zC) {
        var IC;
        const wC = Math.floor(CC),
          cC = Math.floor(FC),
          gC = Math.floor(zC);
        return !0 === (null === (IC = this.chunkAt(wC, cC, gC)) || void 0 === IC ? void 0 : IC.dataCleared(pI(wC, cC, gC)))
      }
      isWalkThrough(CC) {
        if (!Number.isInteger(CC) || CC < 0 || CC > 65535) return !1;
        const FC = this.walkWords(),
          zC = CC >>> 5;
        return zC < FC.length && 1 === (FC[zC] >>> (31 & CC) & 1)
      }
      walkWords() {
        const CC = this.memory().buffer;
        var FC;
        CC !== this.walkBuffer && (this.walkBuffer = CC, this.walk = null !== (FC = (0, JC.p)(Uint32Array, CC, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== FC ? FC : vI);
        return this.walk
      }
      chunkAt(CC, FC, zC) {
        if ((0 | CC) !== CC || (0 | FC) !== FC || (0 | zC) !== zC) return;
        const IC = (0, Az.b)(CC >> CI, FC >> CI, zC >> CI);
        return IC !== this.lastKey && (this.lastKey = IC, this.lastChunk = this.chunks.get(IC)), this.lastChunk
      }
    }
    var MI = zC(46016),
      NI = zC(54888),
      iI = zC(10683),
      tI = zC(10792);
    const JI = (0, tI.p)("Placed Water", 1),
      fI = (iI.h.Water.id, iI.h.Ice.id, iI.h["River Water"].id, iI.h[JI].id, new Set(tI.t.filter((CC => {
        let {
          family: FC
        } = CC;
        return "water" === FC
      })).flatMap((CC => {
        let {
          source: FC,
          reach: zC
        } = CC;
        return [FC, ...(0, tI.l)(FC, zC), (0, tI.k)(FC)]
      })).map((CC => iI.h[CC].id))), [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
      ]);
    var UI = zC(54894);
    const SI = {
        SG: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(gC.cc.map((CC => [CC, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(gC.cc.map((CC => [CC, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      PI = {
        [ZC.f.WOOD]: {},
        [ZC.f.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [ZC.f.SPEED]: {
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
      WI = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      VI = {
        SG: 2.5,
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
        steering: WI
      },
      aI = {
        ...WI,
        gripStrength: 5,
        turnRate: 2.2
      },
      HI = {
        SG: 3,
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
        steering: aI,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function RI(CC, FC) {
      return {
        ...HI,
        speedMultiplier: FC,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: CC
        },
        horizontalBounciness: 0,
        steering: {
          ...aI,
          turnRate: 1.65
        }
      }
    }
    const OI = {
      [ZC.h.KART]: {},
      [ZC.h.OFF_ROADER]: HI,
      [ZC.h.CAR]: {
        SG: 2.75,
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
          ...WI,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((CC => [CC, .6])))
      },
      [ZC.h.GOLD_MINING_DRILL]: RI("Gold Mining Drill", 5),
      [ZC.h.IRON_MINING_DRILL]: RI("Iron Mining Drill", 4),
      [ZC.h.DIAMOND_MINING_DRILL]: RI("Diamond Mining Drill", 6),
      [ZC.h.MOONSTONE_MINING_DRILL]: RI("Moonstone Mining Drill", 7),
      [ZC.h.ARMORED_CAR]: {
        SG: 4.5,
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
          ...WI,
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

    function bI(CC) {
      return {
        model: "cameraDirection",
        maxSpeed: CC,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const xI = {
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
          activeMovementType: ZC.j.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: bI(13)
      },
      ZI = {
        [ZC.i.WOOD]: {},
        [ZC.i.IRON]: {
          airborneMovement: bI(17)
        },
        [ZC.i.GOLD]: {
          airborneMovement: bI(21)
        },
        [ZC.i.DIAMOND]: {
          airborneMovement: bI(25)
        }
      },
      EI = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...DI("Red"),
        airborneMode: {
          activeMovementType: ZC.j.FLOATING,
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
      QI = {
        [ZC.d.YELLOW]: DI("Yellow"),
        [ZC.d.WHITE]: DI("White"),
        [ZC.d.RED]: DI("Red"),
        [ZC.d.PURPLE]: DI("Purple"),
        [ZC.d.PINK]: DI("Pink"),
        [ZC.d.ORANGE]: DI("Orange"),
        [ZC.d.MAGENTA]: DI("Magenta"),
        [ZC.d.LIME]: DI("Lime"),
        [ZC.d.LIGHT_GRAY]: DI("Light Gray"),
        [ZC.d.LIGHT_BLUE]: DI("Light Blue"),
        [ZC.d.GREEN]: DI("Green"),
        [ZC.d.GRAY]: DI("Gray"),
        [ZC.d.CYAN]: DI("Cyan"),
        [ZC.d.BROWN]: DI("Brown"),
        [ZC.d.BLUE]: DI("Blue"),
        [ZC.d.BLACK]: DI("Black")
      };

    function DI(CC) {
      return {
        effect: {
          name: "Floating",
          icon: `${CC} Balloon`,
          duration: 16e3
        }
      }
    }
    const uI = {
      [ZC.o.ROTATION_1]: {
        fixedHeading: 0
      },
      [ZC.o.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [ZC.o.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [ZC.o.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };

    function qI(CC, FC) {
      var zC;
      return null !== (zC = CC[FC]) && void 0 !== zC ? zC : CC[FC.split("|meta|")[0]]
    }
    new Set(Object.keys(UI.d).map((CC => CC.toLowerCase())));
    var dI = function(CC) {
      return CC[CC.Unset = 0] = "Unset", CC[CC.Off = 1] = "Off", CC[CC.On = 2] = "On", CC
    }(dI || {});
    class hI {
      constructor(CC, FC) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...UI.d,
          ...CC
        };
        const zC = {};
        for (const kC in FC) {
          const CC = Number(kC);
          zC[CC] = {
            ...this.baseSettings,
            ...FC[CC]
          }
        }
        this.tierSettings = {
          ...zC
        };
        const IC = {},
          wC = {};
        for (const kC in this.baseSettings) {
          const CC = this.baseSettings[kC];
          if ("number" !== typeof CC) continue;
          let FC = CC,
            zC = CC;
          for (const IC in this.tierSettings) {
            const CC = this.tierSettings[IC][kC];
            "number" === typeof CC && (CC > zC && (zC = CC), CC < FC && (FC = CC))
          }
          IC[kC] = FC, wC[kC] = zC
        }
        this.minSettings = {
          ...IC
        }, this.maxSettings = {
          ...wC
        };
        const cC = this.buildTierLookups((CC => CC.speedMultiplierByBlock), TI),
          gC = this.buildTierLookups((CC => CC.canAutoStepByBlock), BI);
        this.baseBlockLookups = {
          speedMultiplier: cC.base,
          canAutoStep: gC.base
        };
        const yC = {};
        for (const kC in this.tierSettings) {
          const CC = Number(kC);
          yC[CC] = {
            speedMultiplier: cC.tiers[CC],
            canAutoStep: gC.tiers[CC]
          }
        }
        this.tierBlockLookups = yC
      }
      getAllSettingsForTier(CC) {
        return null === CC ? this.baseSettings : this.tierSettings[CC]
      }
      getBlockLookupsForTier(CC) {
        return null === CC ? this.baseBlockLookups : this.tierBlockLookups[CC]
      }
      getMinSetting(CC) {
        return this.minSettings[CC]
      }
      getMaxSetting(CC) {
        return this.maxSettings[CC]
      }
      buildTierLookups(CC, FC) {
        const zC = CC(this.baseSettings),
          IC = FC(zC),
          wC = {};
        for (const cC in this.tierSettings) {
          const gC = Number(cC),
            yC = CC(this.tierSettings[gC]);
          wC[gC] = yC === zC ? IC : FC(yC)
        }
        return {
          base: IC,
          tiers: wC
        }
      }
    }

    function TI(CC) {
      return (0, gC.hc)(CC) ? null : (0, gC.S)(iI.l, (FC => {
        var zC;
        return null !== (zC = qI(CC, (0, iI.g)(FC))) && void 0 !== zC ? zC : 1
      }), Float64Array)
    }

    function BI(CC) {
      return (0, gC.hc)(CC) ? null : (0, gC.S)(iI.l, (FC => {
        const zC = qI(CC, (0, iI.g)(FC));
        return void 0 === zC ? dI.Unset : zC ? dI.On : dI.Off
      }), Uint8Array)
    }
    const XI = {
      [ZC.k.DEFAULT]: new hI(UI.d, {}),
      [ZC.k.BOAT]: new hI(SI, PI),
      [ZC.k.GLIDER]: new hI(xI, ZI),
      [ZC.k.BALLOON]: new hI(EI, QI),
      [ZC.k.SLEEPING]: new hI({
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
      }, uI),
      [ZC.k.RIDING_MOB]: new hI({
        SG: 1,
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
      [ZC.k.CAR]: new hI(VI, OI),
      [ZC.k.HOVERCRAFT]: new hI({
        SG: .5,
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
    const mI = (0, iI.j)("Water"),
      LI = (0, iI.j)("Lava"),
      lI = ((0, iI.j)("Air"), (0, iI.j)("River Water"), (0, iI.j)(JI), {
        physicsState: {
          type: ZC.k.CAR,
          tier: ZC.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      eI = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function sI(CC, FC, zC) {
      return {
        meshItemName: `INTERNAL_MESH_${CC}`,
        physicsState: {
          type: ZC.k.CAR,
          tier: FC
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
            icon: CC
          },
          ...zC
        }
      }
    }
    const jI = (KI = ZC.k.CAR, YI = ZC.h.OFF_ROADER, XI[KI].getAllSettingsForTier(YI));
    var KI, YI;
    const rI = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: ZC.k.BOAT,
          tier: ZC.f.WOOD
        },
        validBlockIds: [mI, LI],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: ZC.k.BOAT,
          tier: ZC.f.OBSIDIAN
        },
        validBlockIds: [mI, LI],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: ZC.k.BOAT,
          tier: ZC.f.SPEED
        },
        validBlockIds: [mI],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: ZC.k.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...lI,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: ZC.k.CAR,
          tier: ZC.h.OFF_ROADER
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
        ...eI,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: ZC.k.CAR,
          tier: ZC.h.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...eI,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: ZC.k.CAR,
          tier: ZC.h.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...eI,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: ZC.k.CAR,
          tier: ZC.h.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...eI,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: ZC.k.CAR,
          tier: ZC.h.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: ZC.k.CAR,
          tier: ZC.h.ARMORED_CAR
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
          type: ZC.k.CAR,
          tier: ZC.h.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": sI("City Mini", ZC.h.CAR),
      "Muscle Car": sI("Muscle Car", ZC.h.CAR),
      "Police Car": sI("Police Car", ZC.h.CAR),
      "F1 Racer": sI("F1 Racer", ZC.h.KART),
      Truck: sI("Truck", ZC.h.ARMORED_CAR),
      "Monster Truck": sI("Monster Truck", ZC.h.OFF_ROADER),
      "Amphibious Buggy": {
        ...sI("Amphibious Buggy", ZC.h.OFF_ROADER, {
          SG: .5,
          jumpMultiplier: .5 * jI.jumpMultiplier / jI.SG,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...jI.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: sI("Motorcycle", ZC.h.KART)
    };
    Object.values(rI).map((CC => CC.meshItemName));
    const AI = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      oI = {
        "Yellow Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.YELLOW
          }
        },
        "White Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.WHITE
          }
        },
        "Red Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.RED
          }
        },
        "Purple Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.PINK
          }
        },
        "Orange Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.GREEN
          }
        },
        "Gray Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.CYAN
          }
        },
        "Brown Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.BROWN
          }
        },
        "Blue Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.BLUE
          }
        },
        "Black Balloon": {
          ...AI,
          physicsState: {
            type: ZC.k.BALLOON,
            tier: ZC.d.BLACK
          }
        }
      };
    const Cw = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      Fw = {
        "Wood Hang Glider": {
          ...Cw,
          physicsState: {
            type: ZC.k.GLIDER,
            tier: ZC.i.WOOD
          }
        },
        "Iron Hang Glider": {
          ...Cw,
          physicsState: {
            type: ZC.k.GLIDER,
            tier: ZC.i.IRON
          }
        },
        "Gold Hang Glider": {
          ...Cw,
          physicsState: {
            type: ZC.k.GLIDER,
            tier: ZC.i.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...Cw,
          physicsState: {
            type: ZC.k.GLIDER,
            tier: ZC.i.DIAMOND
          }
        }
      };
    const zw = new Set(Object.values(oI).map((CC => CC.physicsState.type))),
      Iw = new Set(Object.values(Fw).map((CC => CC.physicsState.type)));

    function ww(CC) {
      return zw.has(CC) || Iw.has(CC)
    }

    function gw(CC) {
      return CC === ZC.k.DEFAULT || ww(CC)
    }
    var yw = zC(29),
      kw = zC(46022),
      Gw = zC(43123),
      vw = zC(39959),
      pw = zC(46025);
    const nw = {
        now: () => performance.now(),
        after: (CC, FC) => {
          const zC = setTimeout(FC, CC);
          return () => {
            clearTimeout(zC)
          }
        }
      },
      Mw = pw.f / pw.i * 1e3 + 200;
    class Nw {
      constructor(CC, FC, zC) {
        this.send = CC, this.isSuspended = FC, this.clock = zC, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(CC, FC) {
        const zC = (0, pw.m)(CC, FC);
        null !== zC && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(CC)}: 100 are already waiting to be sent`) : (this.held.push({
          message: zC,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(zC))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < pw.f || this.clock.now() - this.sentAt[0] >= Mw
      }
      sendNow(CC) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > pw.f && this.sentAt.shift(), this.send(CC)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= pw.g) return;
        const CC = this.held.map((CC => {
          let {
            message: FC
          } = CC;
          return FC.Dy
        }));
        this.held.length = 0, console.warn(`Dropping ${CC.length} game messages, the oldest held over ${pw.g} ms: ${JSON.stringify(CC)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const CC = this.isSuspended() ? 250 : this.sentAt[0] + Mw - this.clock.now();
        this.cancelFlush = this.clock.after(CC, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const CC = this.held[0];
            this.held.shift(), this.sendNow(CC.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var iw = zC(5182),
      tw = zC.n(iw);
    const Jw = [1, 1, 1];

    function fw(CC) {
      if (!CC) return [...Jw];
      try {
        const [FC, zC, IC] = tw()(CC).rgb().array();
        return [FC / 255, zC / 255, IC / 255]
      } catch (FC) {
        return console.warn(`Invalid groundArrowPath colour "${CC}":`, FC), [...Jw]
      }
    }
    var Uw = zC(8789),
      Sw = zC(1021);
    const Pw = {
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
      Ww = new Map,
      Vw = new WeakMap;

    function aw(CC, FC, zC) {
      var IC;
      const wC = CC,
        cC = wC._webAudio ? null === (IC = wC._soundById(FC)) || void 0 === IC ? void 0 : IC._node : void 0,
        {
          ctx: gC,
          masterGain: yC
        } = Uw.howlerOutput;
      if (!cC || !gC || !yC) return;
      const kC = Vw.get(cC);
      if ((null === kC || void 0 === kC ? void 0 : kC.id) === FC && kC.muffle === zC) return;
      if (kC && Rw(cC, kC), null === zC) return;
      const GC = Ow(gC, yC, zC);
      cC.disconnect(yC), cC.connect(GC);
      const vC = () => {
        const CC = Vw.get(cC);
        (null === CC || void 0 === CC ? void 0 : CC.id) === FC && Rw(cC, CC)
      };
      Vw.set(cC, {
        howl: wC,
        id: FC,
        muffle: zC,
        restore: vC,
        input: GC,
        masterGain: yC
      }), wC.once("stop", vC, FC), wC.loop(FC) || wC.once("end", vC, FC)
    }

    function Hw(CC) {
      (0, Uw.whenAudioOutput)((() => {
        (0, Sw.g)((() => {
          const {
            ctx: FC,
            masterGain: zC
          } = Uw.howlerOutput;
          FC && zC && Ow(FC, zC, CC)
        }))
      }))
    }

    function Rw(CC, FC) {
      let {
        howl: zC,
        id: IC,
        restore: wC,
        input: cC,
        masterGain: gC
      } = FC;
      zC.off("stop", wC, IC), zC.off("end", wC, IC), Vw.delete(CC), CC.disconnect(cC), CC.connect(gC)
    }

    function Ow(CC, FC, zC) {
      const IC = Ww.get(zC);
      if ((null === IC || void 0 === IC ? void 0 : IC.context) === CC) return IC;
      const {
        hz: wC,
        dry: cC,
        wet: gC
      } = Pw[zC], yC = CC.createBiquadFilter();
      yC.type = "lowpass", yC.frequency.value = wC;
      const kC = CC.createGain();
      if (kC.gain.value = cC, yC.connect(kC).connect(FC), gC > 0) {
        const zC = CC.createConvolver();
        zC.buffer = bw(CC);
        const IC = CC.createGain();
        IC.gain.value = gC, yC.connect(zC).connect(IC).connect(FC)
      }
      return Ww.set(zC, yC), yC
    }

    function bw(CC) {
      const FC = Math.round(2.2 * CC.sampleRate),
        zC = CC.createBuffer(2, FC, CC.sampleRate);
      for (let IC = 0; IC < 2; IC++) {
        const CC = zC.getChannelData(IC);
        for (let zC = 0; zC < FC; zC++) CC[zC] = (2 * Math.random() - 1) * (1 - zC / FC) ** 3
      }
      return zC
    }
    var xw = zC(39740);
    const Zw = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Ew = [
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
      Qw = Ew.map((CC => {
        let [FC] = CC;
        return FC
      })),
      Dw = Uint8Array.from(Ew, (CC => {
        let [, FC] = CC;
        return FC
      })),
      uw = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      qw = 8,
      dw = [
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
    var hw = zC(14448),
      Tw = zC(39738),
      Bw = zC(2370),
      Xw = zC(43143);
    const mw = "waterEnter",
      Lw = "waterDive",
      lw = "waterSwim",
      ew = "waterUnder",
      sw = "waterMove",
      jw = "waterBubble",
      Kw = [ew, sw],
      Yw = [mw, Lw, lw, jw, ...Kw];

    function rw(CC, FC, zC) {
      return zC <= 0 ? 0 : CC * zC / Math.max(FC, zC)
    }

    function Aw(CC, FC) {
      const zC = CC.getDurationMs();
      return zC > 0 ? CC.loudness * Math.max(0, 1 - (FC - CC.startMs) / zC) : 0
    }
    class ow {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = CC, this.maxPerGroup = FC, this.voices = []
      }
      admit(CC) {
        if (this.voices = this.voices.filter((CC => CC.isAlive())), null !== CC.group) {
          const FC = this.voices.filter((FC => FC.group === CC.group));
          if (FC.length >= this.maxPerGroup && !this.dropLeastWorth(FC, CC)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, CC)) && (this.voices.push(CC), !0)
      }
      dropLeastWorth(CC, FC) {
        let zC = null,
          IC = 1 / 0;
        for (const wC of CC) {
          if (!wC.canStop()) continue;
          const CC = Aw(wC, FC.startMs);
          CC < IC && (zC = wC, IC = CC)
        }
        return !(!zC || FC.loudness < IC) && (this.voices.splice(this.voices.indexOf(zC), 1), zC.stop(), !0)
      }
    }
    class Cc {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sw.g;
        this.sound = CC, this.onError = FC, this.idle = zC, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = CC => {
          this.cancelIdle = null;
          try {
            if (CC.timeRemaining() >= 1) {
              let CC = this.queue.shift();
              for (; void 0 !== CC && !this.load(CC);) CC = this.queue.shift()
            }
          } catch (FC) {
            this.onError(FC)
          } finally {
            this.schedule()
          }
        }
      }
      preload(CC) {
        const FC = [...CC].sort(((CC, FC) => CC - FC));
        for (const zC of FC) this.asked.has(zC) || (this.asked.add(zC), this.queue.push(zC));
        this.schedule()
      }
      cancel() {
        var CC;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (CC = this.cancelIdle) || void 0 === CC || CC.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(CC) {
        const FC = this.sound(CC, !1),
          zC = this.sound(CC, !0),
          [IC, wC] = "unloaded" === FC.state() && "unloaded" !== zC.state() ? [zC, FC] : [FC, zC],
          cC = this.gen,
          gC = () => {
            try {
              cC === this.gen && "unloaded" === wC.state() && wC.load()
            } catch (CC) {
              this.onError(CC)
            }
          },
          yC = IC.state();
        return "unloaded" === yC ? (IC.once("load", gC), IC.load(), !0) : "unloaded" === wC.state() && ("loading" === yC ? (IC.once("load", gC), !1) : (wC.load(), !0))
      }
    }
    var Fc = zC(44896);

    function zc(CC) {
      let FC = 0,
        zC = Qw.length;
      for (; FC < zC;) {
        const IC = FC + zC >>> 1;
        Qw[IC] < CC ? FC = IC + 1 : zC = IC
      }
      return FC
    }

    function Ic(CC) {
      var FC;
      const zC = zc(CC);
      if ("" === CC || null === (FC = Qw[zC]) || void 0 === FC || !FC.startsWith(CC)) return null;
      if (Qw[zC] === CC) return [zC, 1];
      let IC = zC + 1;
      for (; IC < Qw.length && Qw[IC].startsWith(CC);) IC++;
      return [zC, IC - zC]
    }

    function wc(CC) {
      let [FC, zC] = CC, IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === zC ? FC : FC + Math.floor(IC() * zC)
    }

    function cc(CC) {
      for (const FC of dw)
        if (FC[0] <= CC && CC < FC[0] + FC[1]) return FC;
      return null
    }

    function gc(CC) {
      const FC = [];
      for (const zC of CC) {
        const CC = Ic(zC);
        if (null !== CC)
          for (let zC = CC[0]; zC < CC[0] + CC[1]; zC++) FC.push(zC)
      }
      return FC
    }

    function yc(CC) {
      const FC = [];
      for (let zC = 0; zC < Dw.length; zC++) Dw[zC] === CC && FC.push(zC);
      return FC
    }
    const kc = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Gc = Yz.j.rN * Yz.j.playerEyeToHeightRatio,
      vc = [0, 0, -1, 0, 1, 0],
      pc = Zw.indexOf("note");

    function nc(CC) {
      return CC > 0 && CC < 1 / 0 ? CC : 1
    }

    function Mc(CC) {
      return CC >= 0 ? Math.min(1, CC) : 0
    }
    class Nc {
      constructor(CC, FC, zC, IC, wC) {
        this.group = CC, this.loudness = FC, this.startMs = zC, this.howl = IC, this.host = wC, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const CC = this.host.alive(this.id);
        return CC ? 1e3 * this.howl.duration(this.id) / CC.rate : 0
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

    function ic(CC, FC, zC, IC, wC) {
      if (!("loaded" === CC.state() && 0 === CC._queue.length && Number.isFinite(FC + zC + IC))) return wC();
      CC._pos = [IC, zC, FC];
      try {
        return wC()
      } finally {
        CC._pos = null
      }
    }
    class tc {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          IC = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = CC, this.listener = FC, this.now = zC, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new ow, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: CC => this.aliveVoice(CC),
          started: CC => this.started.has(CC),
          drop: CC => {
            var FC;
            null === (FC = this.live.get(CC)) || void 0 === FC || FC.howl.stop(CC), this.forget(CC)
          }
        }, this.handlers = {
          playSound: (CC, FC, zC, IC, wC, cC, gC, yC, kC) => {
            if (IC >= Qw.length) return;
            const GC = 0 !== (wC & fC.ve.Loop);
            (0, Bw.o)("audio") && Qw[IC].startsWith("water") && (0, Bw.l)("audio", `water: play ${Qw[IC]} volume ${gC.toFixed(2)}${GC?" loop":""}${wC&fC.ve.TwoD?"":" spatial (not the local player's)"}`), wC & fC.ve.TwoD ? this.start(IC, !1, gC, cC, yC, GC, cc(IC)) : this.startSpatial(IC, gC, cC, yC, GC, CC, FC, zC, kC, this.earDistSq(CC, FC, zC), cc(IC))
          },
          soundPos: (CC, FC, zC, IC) => {
            const wC = this.core.get(IC);
            var cC;
            void 0 !== wC && (null === (cC = this.live.get(wC)) || void 0 === cC || cC.howl.pos(zC, FC, CC, wC))
          },
          soundSet: (CC, FC, zC, IC) => {
            const wC = this.core.get(CC),
              cC = void 0 === wC ? void 0 : this.live.get(wC);
            void 0 !== wC && cC && (this.setRel(wC, FC), cC.rate = zC, cC.howl.rate(zC, wC), cC.spatial && cC.howl.pannerAttr({
              refDistance: IC
            }, wC))
          },
          soundFade: (CC, FC, zC, IC) => {
            const wC = this.core.get(CC);
            void 0 !== wC && this.fade(wC, FC, zC, 0 !== (IC & fC.se.StopAfter))
          },
          soundStop: CC => {
            const FC = this.core.get(CC);
            void 0 !== FC && (this.stopSound(FC), this.forget(FC))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Cc(((CC, FC) => this.howl(CC, FC)), (CC => {
          this.errors++, console.error("Audio preload failed", CC)
        }), IC)
      }
      preload(CC) {
        this.loader.preload(CC)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let CC = 0; CC < Qw.length; CC++) {
          if (Tw.e.has(Zw[Dw[CC]])) continue;
          const FC = [];
          for (const zC of [!1, !0]) {
            const IC = Jc(CC, zC),
              wC = this.howls.get(IC);
            void 0 !== wC && "loading" !== wC.state() && FC.push({
              key: IC,
              howl: wC
            })
          }
          if (FC.some((CC => {
              let {
                howl: FC
              } = CC;
              return "loaded" === FC.state()
            })))
            for (const {
                key: CC,
                howl: zC
              }
              of FC) this.howls.delete(CC), "loaded" === zC.state() ? (0, hw.i)(zC) : zC.unload()
        }
      }
      onAudioEvent(CC, FC, zC, IC) {
        if (CC < fC.u.PlaySound || CC > fC.u.SoundReset) return !1;
        try {
          return (0, fC.Fe)(CC, FC, zC, IC, this.handlers)
        } catch (wC) {
          return this.errors++, console.error("Audio event failed", wC), !0
        }
      }
      applyListener(CC) {
        const FC = 0 !== fC.E.underwater(CC, 0);
        FC !== this.underwater && (this.underwater = FC, this.listener.muffle(FC));
        const zC = 0 !== fC.E.waterNear(CC, 0);
        if (zC !== this.waterNear && (this.waterNear = zC, zC)) try {
          for (const CC of gc(Kw)) {
            const FC = this.howl(CC, !1);
            "unloaded" === FC.state() && FC.load()
          }
        } catch (cC) {
          this.errors++, console.error("Audio preload failed", cC)
        }
        const IC = this.nextPose;
        for (let gC = 0; gC < 3; gC++) IC[2 - gC] = fC.E.listener(CC, 0, gC), IC[5 - gC] = fC.E.forward(CC, 0, gC), IC[8 - gC] = fC.E.up(CC, 0, gC);
        0 === IC[3] && 0 === IC[4] && 0 === IC[5] && IC.set(this.posed ? this.pose.subarray(3) : vc, 3);
        for (let gC = 0; gC < 9; gC++)
          if (!Number.isFinite(IC[gC])) return;
        const wC = this.pose;
        if (this.posed) {
          let CC = !0;
          for (let FC = 0; FC < 9 && CC; FC++) CC = IC[FC] === wC[FC];
          if (CC) return
        }
        this.listener.apply(IC) && (wC.set(IC), this.posed = !0)
      }
      playGame(CC, FC, zC, IC, wC, cC, gC) {
        const yC = Ic(CC);
        if (null === yC) return Fc.d;
        const kC = wc(yC),
          GC = yC[1] > 1 ? yC : null;
        if (!zC) {
          const {
            howl: CC,
            id: zC
          } = this.start(kC, !1, FC, 0, 1, gC, GC);
          return this.gameSound(CC, zC, !1)
        }
        const vC = zC[0],
          pC = zC[1] + Gc,
          nC = zC[2];
        if (!Number.isFinite(vC) || !Number.isFinite(pC) || !Number.isFinite(nC)) return Fc.d;
        let MC;
        if (IC) {
          const CC = vC - IC[0],
            FC = pC - IC[1],
            zC = nC - IC[2];
          if (MC = CC * CC + FC * FC + zC * zC, MC > wC * wC) return Fc.d
        } else MC = this.earDistSq(vC, pC, nC);
        const NC = this.startSpatial(kC, FC, 0, 1, gC, vC, pC, nC, cC, MC, GC);
        return NC ? this.gameSound(NC.howl, NC.id, !0) : Fc.d
      }
      setMaster(CC, FC) {
        this.level = Mc(CC);
        const zC = FC ? this.level : 0;
        if (zC !== this.master) {
          this.master = zC;
          for (const [CC, FC] of this.live) fc(FC), FC.gain = FC.rel * this.master, (0, hw.g)(FC.howl, FC.gain, CC)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const CC of [...this.core.values()]) this.stopSound(CC);
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const CC of [...this.live.keys()]) this.stopSound(CC), this.forget(CC);
        this.core.clear()
      }
      gameSound(CC, FC, zC) {
        const IC = {
          stop: () => (this.stopSound(FC), IC),
          fade: (CC, zC, wC) => {
            var cC, gC;
            const yC = this.level > 0 ? zC / this.level : zC > 0 && null !== (cC = null === (gC = this.live.get(FC)) || void 0 === gC ? void 0 : gC.rel) && void 0 !== cC ? cC : 0;
            return this.fade(FC, yC, wC, !1), IC
          },
          rate: zC => {
            const wC = this.live.get(FC);
            return wC && (wC.rate = nc(zC), CC.rate(wC.rate, FC)), IC
          },
          getVolume: () => {
            var CC, zC;
            return (null !== (CC = null === (zC = this.live.get(FC)) || void 0 === zC ? void 0 : zC.rel) && void 0 !== CC ? CC : 0) * this.level
          },
          getRelativeVolume: () => {
            var CC, zC;
            return null !== (CC = null === (zC = this.live.get(FC)) || void 0 === zC ? void 0 : zC.rel) && void 0 !== CC ? CC : 0
          },
          setRelativeVolume: CC => (this.setRel(FC, CC), IC),
          fadeRelativeVolume: (CC, zC) => (this.fade(FC, CC, zC, !1), IC),
          setPannerAttr: wC => {
            if (zC && this.live.has(FC)) {
              const zC = {
                ...kc,
                refDistance: 3
              };
              for (const [CC, FC] of Object.entries(wC)) "number" !== typeof FC && "string" !== typeof FC || (zC[CC] = FC);
              CC.pannerAttr({
                coneOuterAngle: zC.coneOuterAngle
              }, FC), CC.pannerAttr(zC, FC)
            }
            return IC
          },
          setPosition: wC => (zC && this.live.has(FC) && Number.isFinite(wC[0] + wC[1] + wC[2]) && CC.pos(wC[2], wC[1], wC[0], FC), IC),
          setMuffle: zC => (this.live.has(FC) && this.listener.muffleSound(CC, FC, zC), IC)
        };
        return IC
      }
      startSpatial(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC) {
        const pC = this.howl(CC, !0);
        let nC = null;
        if (!wC) {
          if (this.failed.has(pC)) return null;
          const zC = Dw[CC] === pc ? null : (MC = Qw[CC]).replace(/[_\-\s]*\d+$/, "") || MC,
            IC = rw(Mc(FC), Math.sqrt(GC), kC);
          if (nC = new Nc(zC, IC, this.now(), pC, this.voiceHost), !this.voices.admit(nC)) return null
        }
        var MC;
        this.loadOnFirstPlay(pC, vC, !0);
        const NC = ic(pC, cC, gC, yC, (() => this.start(CC, !0, FC, zC, IC, wC, vC)));
        return nC && (nC.id = NC.id, nC.direct = "loaded" === pC.state() && !pC._playLock), pC.pannerAttr({
          coneOuterAngle: 360
        }, NC.id), pC.pannerAttr({
          ...kc,
          refDistance: kC
        }, NC.id), pC.pos(yC, gC, cC, NC.id), !wC && this.posed && (0, Xw.g)() && (0, Xw.f)(Zw[Dw[CC]], Qw[CC], cC - this.pose[2], yC - this.pose[0]), NC
      }
      aliveVoice(CC) {
        const FC = this.live.get(CC);
        if (!FC) return;
        const zC = FC.howl._soundById(CC);
        if (zC && !zC._ended) return FC;
        this.forget(CC)
      }
      earDistSq(CC, FC, zC) {
        if (!this.posed) return 0;
        const IC = CC - this.pose[2],
          wC = FC - this.pose[1],
          cC = zC - this.pose[0];
        return IC * IC + wC * wC + cC * cC
      }
      start(CC, FC, zC, IC, wC, cC, gC) {
        const yC = Mc(zC),
          kC = this.howl(CC, FC);
        this.loadOnFirstPlay(kC, gC, FC);
        const GC = yC * this.master,
          vC = (0, hw.e)(kC, GC);
        return this.live.set(vC, {
          howl: kC,
          rel: yC,
          gain: GC,
          fadeFrom: GC,
          fadeAt: 0,
          fadeMs: 0,
          waitingFadeMs: 0,
          rate: wC,
          handle: IC,
          spatial: FC,
          stopTimer: void 0
        }), 0 !== IC && this.core.set(IC, vC), 1 !== wC && kC.rate(wC, vC), cC && kC.loop(!0, vC), {
          howl: kC,
          id: vC
        }
      }
      loadOnFirstPlay(CC, FC, zC) {
        "unloaded" === CC.state() && (CC.load(), null !== FC && this.loadPick(FC, zC))
      }
      loadPick(CC, FC) {
        let [zC, IC] = CC;
        for (let cC = zC; cC < zC + IC; cC++) {
          var wC;
          const CC = this.howl(cC, FC);
          "unloaded" === CC.state() && "loading" !== (null === (wC = this.howls.get(Jc(cC, !FC))) || void 0 === wC ? void 0 : wC.state()) && CC.load()
        }
      }
      howl(CC, FC) {
        const zC = Jc(CC, FC);
        let IC = this.howls.get(zC);
        if (!IC) {
          const wC = this.createHowl(Qw[CC], FC);
          wC.on("end", (CC => {
            wC.loop(CC) || this.forget(CC)
          })), wC.on("stop", (CC => {
            this.forget(CC)
          })), wC.on("play", (CC => {
            const FC = this.live.get(CC);
            FC && (this.started.add(CC), FC.waitingFadeMs > 0 && this.runFade(FC, CC, FC.fadeFrom, FC.waitingFadeMs))
          })), wC.on("loaderror", (CC => {
            if ("loaded" !== wC.state()) {
              this.failed.add(wC);
              for (const [CC, FC] of this.live) FC.howl === wC && this.forget(CC)
            } else "number" === typeof CC && this.forget(CC)
          })), this.howls.set(zC, wC), IC = wC
        }
        return IC
      }
      setRel(CC, FC) {
        const zC = this.live.get(CC);
        zC && (Uc(zC), fc(zC), zC.rel = Mc(FC), zC.gain = zC.rel * this.master, (0, hw.g)(zC.howl, zC.gain, CC))
      }
      fade(CC, FC, zC, IC) {
        const wC = this.live.get(CC);
        if (!wC) return;
        Uc(wC);
        const {
          howl: cC
        } = wC, gC = wC.waitingFadeMs > 0 ? wC.fadeFrom : this.gainNow(wC);
        wC.rel = Mc(FC), wC.gain = wC.rel * this.master;
        const yC = zC > 0 ? Math.min(zC, 65535) : 0,
          kC = "loaded" !== cC.state() || cC._playLock,
          GC = !this.started.has(CC) && (kC || cC._queue.length > 0),
          vC = 0 === yC || gC === wC.gain || kC && !GC && cC._queue.some((CC => "fade" === CC.event));
        fc(wC), vC ? (0, hw.g)(cC, wC.gain, CC) : GC ? (wC.fadeFrom = gC, wC.waitingFadeMs = yC) : this.runFade(wC, CC, gC, yC), IC && (vC ? this.stopSound(CC) : wC.stopTimer = setTimeout((() => {
          wC.stopTimer = void 0, this.stopSound(CC)
        }), yC))
      }
      stopSound(CC) {
        const FC = this.live.get(CC);
        FC && (FC.waitingFadeMs > 0 && (FC.waitingFadeMs = 0, (0, hw.g)(FC.howl, 0, CC)), FC.howl.stop(CC))
      }
      runFade(CC, FC, zC, IC) {
        CC.waitingFadeMs = 0, CC.fadeFrom = zC, CC.fadeAt = this.now(), CC.fadeMs = IC, CC.howl.fade(zC, CC.gain, IC, FC)
      }
      gainNow(CC) {
        if (CC.fadeMs > 0) {
          const FC = (this.now() - CC.fadeAt) / CC.fadeMs;
          if (FC < 1) return CC.fadeFrom + (CC.gain - CC.fadeFrom) * Math.max(0, FC);
          CC.fadeMs = 0
        }
        return CC.gain
      }
      forget(CC) {
        this.started.delete(CC);
        const FC = this.live.get(CC);
        FC && (Uc(FC), this.live.delete(CC), 0 !== FC.handle && this.core.get(FC.handle) === CC && this.core.delete(FC.handle))
      }
    }

    function Jc(CC, FC) {
      return 2 * CC + (FC ? 1 : 0)
    }

    function fc(CC) {
      CC.fadeMs = 0, CC.waitingFadeMs = 0
    }

    function Uc(CC) {
      void 0 !== CC.stopTimer && (clearTimeout(CC.stopTimer), CC.stopTimer = void 0)
    }
    var Sc = zC(44695);

    function Pc(CC, FC) {
      return FC.set(CC), FC
    }
    class Wc {
      constructor(CC, FC, zC, IC) {
        this.key = CC, this.model = FC, this.host = IC, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.zD = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.zi = !1, this.capacity = Math.max(1, Math.ceil(zC)), this.records = new Float32Array(this.capacity * MI.c), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * fC.Ec.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(IC.cmd())
      }
      setOrigin(CC, FC, zC) {
        this.origin[0] = CC, this.origin[1] = FC, this.origin[2] = zC
      }
      markDirty(CC) {
        !this.zi && CC >= 0 && CC < this.capacity && CC < fC.Ec.Max && this.bZ(CC, CC + 1)
      }
      commit(CC) {
        if (this.zi) return;
        (CC = Math.min(Math.max(Math.floor(CC), 0), this.capacity, fC.Ec.Max)) > this.count && this.bZ(this.count, CC), this.count = CC;
        const {
          origin: FC,
          sentOrigin: zC,
          dirtyList: IC
        } = this, wC = this.zD !== CC, cC = zC[0] !== FC[0] || zC[1] !== FC[1] || zC[2] !== FC[2];
        if (0 === IC.length && !wC && !cC) return;
        const gC = this.host.cmd();
        if (!gC || !this.make(gC)) return;
        const yC = IC.length,
          {
            records: kC,
            tailView: GC
          } = this;
        for (let vC = 0; vC < yC; vC++) {
          const CC = IC[vC],
            FC = CC * MI.c,
            zC = vC * fC.Ec.Bytes,
            wC = 0 !== kC[FC + MI.g] ? fC.Ec.Hidden : 0;
          GC.setUint32(zC, (CC | wC) >>> 0, !0), GC.setFloat32(zC + 4, kC[FC], !0), GC.setFloat32(zC + 8, kC[FC + 1], !0), GC.setFloat32(zC + 12, kC[FC + 2], !0)
        }
        if ((0, fC.gf)(gC, 0, this.key, CC, FC, yC, this.tailOf(yC))) {
          for (let CC = 0; CC < yC; CC++) this.isDirty[IC[CC]] = 0;
          IC.length = 0, this.zD = CC, zC[0] = FC[0], zC[1] = FC[1], zC[2] = FC[2]
        }
      }
      grow(CC) {
        (CC = Math.ceil(CC)) <= this.capacity || this.zi || (this.records = Pc(this.records, new Float32Array(CC * MI.c)), this.isDirty = Pc(this.isDirty, new Uint8Array(CC)), this.tail = new Uint8Array(CC * fC.Ec.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = CC)
      }
      dispose() {
        this.zi || (this.zi = !0, this.host.zi(this, this.made ? this.key : null))
      }
      make(CC) {
        if (!this.made && CC) {
          const {
            item: FC,
            scale: zC,
            yaw: IC
          } = this.model;
          this.made = (0, fC.lf)(CC, 0, this.key, FC, zC, IC)
        }
        return this.made
      }
      tailOf(CC) {
        const FC = CC * fC.Ec.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === FC || (this.tailCut = this.tail.subarray(0, FC)), this.tailCut
      }
      bZ(CC, FC) {
        const {
          dirtyList: zC,
          isDirty: IC
        } = this;
        for (let wC = CC; wC < FC; wC++) 0 === IC[wC] && (IC[wC] = 1, zC.push(wC))
      }
    }
    var Vc = zC(46027);
    const ac = new TextEncoder,
      Hc = new Uint8Array(0),
      Rc = [0, 0, 0];

    function Oc(CC) {
      return NC.j.includes(CC)
    }
    class bc {
      constructor(CC, FC) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: CC,
          serverId: FC,
          owes: CC => {
            this.owing.add(CC)
          },
          settled: (CC, FC) => {
            this.owing.delete(CC), FC && this.live.delete(CC)
          }
        }
      }
      create(CC, FC) {
        return Oc(CC) ? this.add({
          lifeform: nC.h.indexOf(CC)
        }, FC) : null
      }
      createCosmetic(CC, FC) {
        const zC = Vc.COSMETIC_MODEL_KEYS.get(CC);
        return void 0 === zC ? null : this.add({
          attachment: zC
        }, FC)
      }
      add(CC, FC) {
        const zC = new xc(++this.keys, CC, FC, this.host);
        return this.live.add(zC), zC
      }
      disposeAll() {
        for (const CC of [...this.live]) CC.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const CC = this.host.cmd();
        for (const FC of this.owing)
          if (!FC.sync(CC)) return
      }
    }
    class xc {
      constructor(CC, FC, zC, IC) {
        this.key = CC, this.source = FC, this.scale = zC, this.host = IC, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Hc, this.perch = null, this.opacity = 1, this.owed = 1, this.zi = !1, this.sync()
      }
      setPose(CC, FC) {
        this.zi || (this.feet[0] = CC[0], this.feet[1] = CC[1], this.feet[2] = CC[2], this.yaw = FC, this.owed |= 2, this.sync())
      }
      setVisible(CC) {
        this.zi || CC === this.visible || (this.visible = CC, this.owed |= 4, this.sync())
      }
      setClip(CC) {
        this.zi || CC === this.clip || (this.clip = CC, this.clipBytes = null === CC ? Hc : ac.encode(CC), this.owed |= 16, this.sync())
      }
      setPerch(CC) {
        this.zi || (this.perch = CC, this.owed |= 32, this.sync())
      }
      setOpacity(CC) {
        !this.zi && CC !== this.opacity && Number.isFinite(CC) && (this.opacity = CC, this.owed |= 64, this.sync())
      }
      dispose() {
        this.zi || (this.zi = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(CC) ? (this.host.settled(this, this.zi), !0) : (this.host.owes(this), !1)
      }
      write(CC) {
        if (!CC) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, fC.sf)(CC, 0, this.key, this.source.lifeform, this.scale) : (0, fC.Qe)(CC, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: FC,
          perch: zC
        } = this, IC = (2 & FC ? fC.jd.Pose : 0) | (4 & FC ? fC.jd.Visible : 0) | (16 & FC ? fC.jd.Clip : 0) | (32 & FC ? fC.jd.Perch : 0) | (64 & FC ? fC.jd.Opacity : 0);
        if (0 !== IC) {
          var wC, cC;
          if (!(0, fC.rf)(CC, 0, this.key, IC, this.visible ? 1 : 0, zC ? 1 : 0, this.feet, this.yaw, zC ? this.host.serverId(zC.Fw) : 0, null !== (wC = null === zC || void 0 === zC ? void 0 : zC.offset) && void 0 !== wC ? wC : Rc, null !== (cC = null === zC || void 0 === zC ? void 0 : zC.yaw) && void 0 !== cC ? cC : 0, this.opacity, 16 & FC ? this.clipBytes : Hc)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, fC.nf)(CC, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }

    function Zc(CC, FC) {
      const zC = Math.floor(CC.positions.length / 3),
        IC = CC.indices.length,
        wC = zC * (FC ? 5 : 3),
        cC = new Uint8Array(4 * (wC + IC)),
        gC = new DataView(cC.buffer);
      for (let GC = 0; GC < 3 * zC; GC++) gC.setFloat32(4 * GC, CC.positions[GC], !0);
      if (FC) {
        var yC;
        const FC = null !== (yC = CC.uvs) && void 0 !== yC ? yC : [];
        for (let CC = 0; CC < 2 * zC; CC++) {
          var kC;
          gC.setFloat32(4 * (3 * zC + CC), null !== (kC = FC[CC]) && void 0 !== kC ? kC : 0, !0)
        }
      }
      for (let GC = 0; GC < IC; GC++) gC.setUint32(4 * (wC + GC), CC.indices[GC], !0);
      return cC
    }
    var Ec = zC(45067);

    function Qc(CC, FC, zC, IC) {
      return (0, Ec.d)(), (0, fC.ag)(CC, FC, zC, IC)
    }

    function Dc(CC, FC, zC) {
      return (0, Ec.d)(), CC(fC.s.Send, FC, zC)
    }

    function uc(CC, FC, zC, IC) {
      return (0, Ec.d)(), (0, fC.Of)(CC, FC, zC, IC)
    }

    function qc(CC, FC, zC) {
      return (0, Ec.d)(), (0, fC.Ng)(CC, FC, zC)
    }
    var dc = zC(44684),
      hc = zC(45083);
    const Tc = [0, 0, 0],
      Bc = [0, 0, 0],
      Xc = [0, 0, 0],
      mc = [0, 0, 0],
      Lc = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      lc = [0, 0, 0],
      ec = [0, 0],
      sc = [1, 1, 1],
      jc = 1 / 3;

    function Kc(CC) {
      const [FC, zC, IC] = CC[0].pos, wC = [], cC = [], gC = [];
      return CC.forEach(((CC, yC) => {
        let {
          pos: kC,
          way: [GC, vC]
        } = CC;
        const pC = kC[0] - FC + .5,
          nC = kC[1] - zC + .04,
          MC = kC[2] - IC + .5,
          [NC, iC] = [.35 * -vC, .35 * GC],
          [tC, JC] = [yC * jc, (yC + 1) * jc],
          fC = wC.length / 3;
        wC.push(pC - .5 * GC + NC, nC, MC - .5 * vC + iC), wC.push(pC - .5 * GC - NC, nC, MC - .5 * vC - iC), wC.push(pC + .5 * GC + NC, nC, MC + .5 * vC + iC), wC.push(pC + .5 * GC - NC, nC, MC + .5 * vC - iC), cC.push(0, tC, 1, tC, 0, JC, 1, JC), gC.push(fC, fC + 1, fC + 2, fC + 1, fC + 3, fC + 2)
      })), {
        positions: wC,
        uvs: cC,
        indices: gC
      }
    }
    const Yc = NI.e;

    function rc(CC) {
      const FC = NI.b[CC],
        zC = FC && NI.e[FC.mainMultiblock];
      return zC && {
        main: zC,
        x: FC.compX,
        y: FC.compY,
        z: FC.compZ
      }
    }

    function Ac(CC) {
      switch (CC.kind) {
        case void 0:
        case "flatEmissive":
          return CC.onTop ? {
            look: fC.hc.FlatOnTop,
            colour: [...CC.rgb, CC.alpha]
          } : CC.opaque ? {
            look: fC.hc.FlatOpaque,
            colour: [...CC.rgb, 1]
          } : {
            look: fC.hc.Flat,
            colour: [...CC.rgb, CC.alpha]
          };
        case "chevronPath":
          return {
            look: fC.hc.Chevrons, colour: [...fw(CC.colour), CC.alpha]
          };
        case "furnaceFire":
          return {
            look: fC.hc.FurnaceFire, colour: [1, 1, 1, 1]
          }
      }
    }

    function oc(CC) {
      if (null === CC || void 0 === CC) return fC.qd;
      const FC = +CC;
      return Number.isInteger(FC) && FC >= -2147483648 && FC <= 2147483647 && String(FC) === String(CC) ? FC : fC.qd
    }

    function Cg(CC, FC, zC) {
      return (0, fC.lg)(CC, 0, FC, null !== zC && void 0 !== zC ? zC : Number.NaN)
    }
    class Fg {
      constructor(CC) {
        this.deps = CC, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new bc((() => this.deps.cmd()), oc), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * MI.i), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Nw((CC => {
          const FC = this.deps.sendCmd();
          null !== FC && Qc(FC, 0, dc.d.GameCodeMessage, (0, dz.c)((0, dc.C)(CC)))
        }), (() => this.deps.connectionSuspended()), nw), this.poolHost = {
          cmd: () => this.deps.cmd(),
          zi: (CC, FC) => {
            this.livePools.delete(CC), null !== FC && (this.owedFrees.push(FC), this.flushOwed())
          }
        }, this.api = CC.api, this.live = CC.live, this.chunks = CC.chunks, this.items = CC.items, this.tables = CC.tables
      }
      isLocal(CC) {
        return null !== CC && void 0 !== CC && +CC === this.api.localId
      }
      assertLocal(CC, FC) {
        if (!this.isLocal(CC)) throw new Error(`Attempted to ${FC} for a player that is not the local player`)
      }
      wW(CC) {
        const FC = this.api.wW(CC);
        if (!FC) throw new Error(`Entity ${CC} has no replicated position`);
        return FC
      }
      checkValid(CC) {
        return !!this.deps.isSessionLive() && (null === CC || void 0 === CC || this.api.checkValid(CC))
      }
      isAlive(CC) {
        return !1 !== this.api.isAlive(CC)
      }
      getItemStat(CC, FC, zC) {
        return this.isLocal(CC) || null !== CC && "Player" === this.api.getEntityType(CC) ? this.tables.getItemStat(FC, zC) : this.tables.getDefaultItemStat(FC, zC)
      }
      getClientOption(CC, FC) {
        return this.assertLocal(CC, "get a client option"), this.tables.getClientOption(FC)
      }
      openShop(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          zC = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(CC, "open shop"), kC.k.sp("showShopFromServer", {
          toggle: FC,
          UF: zC
        }, !0)
      }
      sendMessage(CC, FC, zC) {
        this.assertLocal(CC, "send a message");
        const IC = "string" === typeof FC ? [{
          str: FC,
          style: zC
        }] : FC;
        kC.k.sp("chat", {
          content: IC
        }, !0)
      }
      getEntityType(CC) {
        return this.api.getEntityType(CC)
      }
      getEntityName(CC) {
        const FC = oc(CC);
        return FC === fC.qd ? void 0 : (0, Sc.f)(this.api, FC)
      }
      hasEffect(CC, FC) {
        const zC = oc(CC);
        return zC !== fC.qd && (0, Sc.d)(this.api, zC, FC)
      }
      getMetaInfo(CC) {
        return this.tables.getMetaInfo(CC)
      }
      getPlayerDbId(CC) {
        return this.assertLocal(CC, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(CC, FC, zC) {
        if (!this.chunks.dataCleared(CC, FC, zC)) return (0, Sc.c)(this.api, CC, FC, zC)
      }
      Ln(CC, FC, zC, IC) {
        this.setBlockId(CC, FC, zC, this.tables.getItemId(IC))
      }
      setOtherEntitySetting(CC, FC, zC, IC) {
        if (!this.isLocal(CC)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(fC.Ed, zC)) throw new Error(`Unknown other-entity setting ${zC}`);
        const wC = fC.Ed[zC],
          cC = oc(FC);
        if (cC === fC.qd || !this.deps.beforeWrite()) return;
        const gC = (0, dz.c)(IC);
        if (gC.length > 16384) throw new Error(`The other-entity setting ${zC}'s value is over 16384 bytes`);
        const yC = this.api.memoryView(Uint8Array, this.api.scratch(), gC.length, "set_other_entity_setting's value");
        yC && (yC.set(gC), this.api.queries.setOtherEntitySetting(cC, wC, gC.length))
      }
      getPositionView(CC) {
        return this.live.position(+CC)
      }
      readDrawnPosition(CC, FC) {
        return this.api.readDrawnPosition(oc(CC), FC)
      }
      getDrawnHeading(CC) {
        const FC = this.drawnEntity(CC);
        if (!FC) return null;
        if (1 === fC.zb.headingIsDrawn(FC, 0)) return fC.zb.heading(FC, 0);
        const zC = this.api.apiView;
        return this.isLocal(CC) && 0 === (fC.B.playerFlags(zC, 0) & fC._d.FreeCam) ? fC.B.heading(zC, 0) : null
      }
      getDrawnEyeHeight(CC) {
        const FC = this.drawnEntity(CC),
          zC = FC ? fC.zb.eyeHeight(FC, 0) : 0;
        return zC > 0 ? zC : null
      }
      getServerOpacity(CC) {
        const FC = this.drawnEntity(CC);
        return FC ? fC.zb.opacity(FC, 0) : 1
      }
      isArmourPartWorn(CC, FC) {
        const zC = this.drawnEntity(CC);
        return null !== zC && 0 !== (fC.zb.armourWorn(zC, 0) & 1 << nC.c.indexOf(FC))
      }
      drawnEntity(CC) {
        const FC = oc(CC);
        return FC === fC.qd || this.api.queries.directorEntity(FC) < fC.zb.BYTES ? null : this.api.scratchData(fC.zb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(CC) {
        const FC = oc(CC);
        return FC !== fC.qd && 1 === this.api.queries.entityDrawn(FC)
      }
      getPlayerIds() {
        return hc.c.ids()
      }
      getPlayerCosmetics(CC) {
        var FC;
        return null !== (FC = (0, hc.e)(CC)) && void 0 !== FC ? FC : null
      }
      getLocalPlayerMovement() {
        const CC = fC.B.playerFlags(this.api.apiView, 0);
        return 0 === (CC & fC._d.Replay) && this.api.readDrawnPosition(this.api.localId, Xc) ? {
          onGround: 0 !== (CC & fC._d.OnGround),
          jumpHeld: 0 !== (CC & fC._d.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !gw(CC = this.deps.localPhysicsType()) && CC !== ZC.k.SLEEPING;
        var CC
      }
      Zq(CC) {
        return this.isLocal(CC) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var CC, FC;
        return "Gun" === (null === (CC = this.aliveHeld()) || void 0 === CC || null === (FC = CC.typeObj) || void 0 === FC ? void 0 : FC.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var CC, FC;
        const zC = (0, Gw.b)(yw.b.get("crosshairGameView"), yw.b.get("crosshairShownOverride"));
        if (null !== zC) return zC;
        const IC = null === (CC = this.aliveHeld()) || void 0 === CC ? void 0 : CC.typeObj,
          wC = "Gun" === (null === IC || void 0 === IC ? void 0 : IC.type),
          cC = wC || !0 === (null === IC || void 0 === IC ? void 0 : IC.showsAimingUi),
          gC = 0 === (fC.B.playerFlags(this.api.apiView, 0) & fC._d.ZoomFirstPerson),
          yC = null !== (FC = this.tables.getClientOption("gunshotOrigin")) && void 0 !== FC ? FC : null;
        return (0, Gw.i)({
          gun: wC,
          aimable: cC
        }, gC, (0, vw.c)(), yC)
      }
      setCrosshairShown(CC) {
        yw.b.set({
          crosshairShownOverride: CC
        })
      }
      getInventoryFreeSlotCount(CC) {
        return this.isLocal(CC) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(CC) {
        return this.isLocal(CC) ? this.items.selectedSlot : null
      }
      getItemSlot(CC, FC) {
        return this.isLocal(CC) ? this.items.slot(FC) : null
      }
      swapInventorySlots(CC, FC) {
        return this.items.swap(CC, FC)
      }
      isPlayerCrouching(CC) {
        if (this.isLocal(CC)) return 0 !== (fC.B.playerFlags(this.api.apiView, 0) & fC._d.Crouching);
        const FC = oc(CC);
        return FC !== fC.qd && 1 === this.api.queries.entityCrouching(FC)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (fC.B.playerFlags(this.api.apiView, 0) & fC._d.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.Aq()
      }
      getActionRay() {
        const CC = this.api.apiView;
        for (let FC = 0; FC < 3; FC++) Lc.origin[FC] = fC.B.pFC(CC, 0, FC), Lc.direction[FC] = fC.B.actionDir(CC, 0, FC);
        return Lc
      }
      canModifyBlockAt(CC, FC, zC) {
        return 1 === this.api.queries.canModify(CC, FC, zC)
      }
      isSolidToPlayerBlockId(CC) {
        return this.tables.isSolidBlockId(CC) && !this.chunks.isWalkThrough(CC)
      }
      blockNameToBlockId(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(CC, FC)
      }
      blockIdToBlockName(CC) {
        return this.tables.nameOfId(CC)
      }
      nFC(CC, FC, zC, IC, wC) {
        return 1 === this.api.queries.terrainBlocked(IC, CC, FC, zC, oc(null !== wC && void 0 !== wC ? wC : null))
      }
      getChunkVersion(CC, FC, zC) {
        return this.chunks.version(CC, FC, zC)
      }
      scanBlocks(CC, FC, zC, IC, wC, cC, gC, yC) {
        return this.chunks.scan(CC, FC, zC, IC, wC, cC, gC, yC)
      }
      readColumnTops(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        this.chunks.columnTops(CC, FC, zC, IC, wC, cC, gC, yC, kC)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(CC, FC, zC) {
        return this.chunks.isLoaded(CC, FC, zC)
      }
      getBlockId(CC, FC, zC) {
        return this.chunks.Vy(CC, FC, zC)
      }
      playSound(CC, FC, zC, IC, wC) {
        let cC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(CC)) return null;
        const gC = this.playSoundFrom(FC, zC, wC, cC);
        return 1 === IC ? gC : gC.rate(IC)
      }
      preloadSounds(CC) {
        var FC, zC;
        null === (FC = (zC = this.deps).preloadSounds) || void 0 === FC || FC.call(zC, CC)
      }
      prepareSoundMuffle(CC) {
        Hw(CC)
      }
      setLavaMuffle(CC) {
        (0, xw.d)(CC)
      }
      playSoundFrom(CC, FC, zC, IC) {
        var wC, cC;
        const gC = this.deps.playSound;
        if (!gC) return Fc.d;
        const yC = null === zC || void 0 === zC ? void 0 : zC.iF,
          kC = null !== (wC = null === zC || void 0 === zC ? void 0 : zC.maxHearDist) && void 0 !== wC ? wC : 15,
          GC = null !== (cC = null === zC || void 0 === zC ? void 0 : zC.refDistance) && void 0 !== cC ? cC : 3;
        let vC = null;
        if (Array.isArray(yC)) Tc[0] = yC[0], Tc[1] = yC[1], Tc[2] = yC[2], vC = Tc;
        else if (void 0 !== yC && null !== yC) {
          const CC = oc(yC);
          if (!this.api.isLocal(CC)) {
            if (!this.api.readPosition(CC, Tc)) return Fc.d;
            vC = Tc
          }
        }
        return gC(CC, FC, vC, vC && this.ear(), kC, GC, IC)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Bc)) Bc[1] += Gc;
        else {
          const CC = this.api.apiView;
          if (0 === fC.B.viewProj(CC, 0, 3) && 0 === fC.B.viewProj(CC, 0, 7) && 0 === fC.B.viewProj(CC, 0, 11)) return null;
          for (let FC = 0; FC < 3; FC++) Bc[FC] = fC.B.eye(CC, 0, FC)
        }
        return Number.isFinite(Bc[0] + Bc[1] + Bc[2]) ? Bc : null
      }
      setBlockId(CC, FC, zC, IC) {
        if (!Number.isInteger(IC) || IC < 0 || IC > 65535) throw new Error(`Invalid block id ${IC}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(CC, FC, zC)) return;
        const wC = Math.floor(CC),
          cC = Math.floor(FC),
          gC = Math.floor(zC),
          yC = this.predictedCells(wC, cC, gC, IC);
        if (1 === this.api.queries.Ln(wC, cC, gC, IC)) {
          for (let CC = 0; CC < yC.length; CC += 5) this.chunks.setOverlay(yC[CC], yC[CC + 1], yC[CC + 2], yC[CC + 3], 1 === yC[CC + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(CC) {
        return (0, kw.h)(yw.b.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, CC)
      }
      createParticles(CC, FC) {
        return this.deps.particles.create(CC, FC)
      }
      playParticleEffect(CC) {
        this.deps.particles.playEffect(CC)
      }
      burstParticlePreset(CC, FC, zC) {
        this.deps.particles.burstPreset(CC, FC, zC)
      }
      createGameMesh(CC, FC, zC) {
        const IC = ++this.meshKeys,
          wC = this.deps.cmd();
        if (!wC) return IC;
        const {
          look: cC,
          colour: gC
        } = Ac(FC), yC = Math.floor(CC.positions.length / 3), kC = Zc(CC, (0, MI.k)(FC));
        return (0, fC.Ye)(wC, 0, IC, cC, gC, zC, yC, CC.indices.length, kC) && this.liveMeshes.add(IC), IC
      }
      setGameMesh(CC, FC) {
        var zC;
        const IC = this.deps.cmd();
        if (!IC) return;
        let wC = 0;
        FC.anchor && (wC |= fC.lc.Anchor, lc[0] = FC.anchor[0], lc[1] = FC.anchor[1], lc[2] = FC.anchor[2]), void 0 !== FC.visible && (wC |= fC.lc.Visible), FC.uvOffset && (wC |= fC.lc.UvOffset, ec[0] = FC.uvOffset[0], ec[1] = FC.uvOffset[1]);
        const cC = null !== (zC = FC.visibility) && void 0 !== zC ? zC : 1;
        void 0 !== FC.visibility && (wC |= fC.lc.Visibility), FC.scale && (wC |= fC.lc.Scale, sc[0] = FC.scale[0], sc[1] = FC.scale[1], sc[2] = FC.scale[2]), 0 !== wC && (0, fC.df)(IC, 0, CC, wC, FC.visible ? 1 : 0, lc, ec, cC, sc)
      }
      disposeGameMesh(CC) {
        const FC = this.deps.cmd();
        FC && !(0, fC.af)(FC, 0, CC) || this.liveMeshes.delete(CC)
      }
      hasPackModel(CC) {
        var FC, zC, IC;
        return null !== (FC = null === (zC = (IC = this.deps).hasPackModel) || void 0 === zC ? void 0 : zC.call(IC, CC)) && void 0 !== FC && FC
      }
      disposeGameOutput() {
        const CC = CC => {
          try {
            CC()
          } catch (FC) {
            console.error("Error freeing client game output", FC)
          }
        };
        for (const FC of [...this.liveMeshes]) CC((() => {
          this.disposeGameMesh(FC)
        }));
        for (const FC of [...this.livePools]) CC((() => {
          FC.dispose()
        }));
        CC((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), CC((() => {
          this.setGroundArrowStyle(null)
        })), CC((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), CC((() => {
          this.setCrosshairShown(null)
        })), CC((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), CC((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(CC, FC) {
        const zC = this.tables.idOf(CC.item);
        if (void 0 === zC) return null;
        const IC = new Wc(++this.poolKeys, {
          item: zC,
          scale: CC.scale,
          yaw: CC.yaw
        }, FC, this.poolHost);
        return this.livePools.add(IC), IC
      }
      createMobModel(CC, FC) {
        return this.mobModels.create(CC, FC)
      }
      createCosmeticModel(CC, FC) {
        return this.mobModels.createCosmetic(CC, FC)
      }
      setRouteChevrons(CC) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !CC || 0 === CC.cells.length) return;
        const FC = `${CC.colour} ${CC.alpha}`;
        FC !== this.routeLook && (this.routeLook = FC, this.routeOffset = 0), this.routeMesh = this.createGameMesh(Kc(CC.cells), {
          kind: "chevronPath",
          colour: CC.colour,
          alpha: CC.alpha
        }, CC.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(CC) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(CC, 250) / 1e3 * 1.2 * jc) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(CC) {
        this.pendingStyle = CC, this.flushOwed()
      }
      setLavaLights(CC, FC) {
        const zC = 4 * Math.max(0, Math.min(FC, MI.i));
        for (let IC = 0; IC < this.pendingLava.length; IC++) this.pendingLava[IC] = IC < zC ? CC[IC] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const CC = this.owedFrees;
        if (0 === CC.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const FC = this.deps.cmd();
        if (!FC) return CC.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let zC = 0;
        for (; zC < CC.length && (0, fC.if)(FC, 0, CC[zC]);) zC++;
        CC.splice(0, zC);
        const IC = this.pendingStyle;
        if (void 0 !== IC) {
          (IC ? (0, fC.pg)(FC, 0, IC.width, IC.alpha, 1, IC.endAtSolidFace ? 1 : 0) : (0, fC.pg)(FC, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const wC = this.pendingFar;
        void 0 !== wC && (0, fC.hg)(FC, 0, null !== wC && void 0 !== wC ? wC : 0, null === wC ? 1 : 0) && (this.pendingFar = void 0);
        const cC = this.pendingTurn;
        void 0 !== cC && (0, fC.Je)(FC, 0, cC.direction, cC.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, fC.vg)(FC, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(CC, FC) {
        const zC = this.deps.cmd(),
          IC = oc(CC);
        zC && IC !== fC.qd && (0, fC.Bg)(zC, 0, IC, FC)
      }
      setFacingTolerance(CC, FC) {
        const zC = this.deps.cmd(),
          IC = oc(CC);
        zC && IC !== fC.qd && Cg(zC, IC, FC)
      }
      forEachEntity(CC) {
        const {
          api: FC
        } = this;
        for (let zC = 0; zC < FC.idStr.length; zC++) {
          const IC = FC.idStr[zC];
          null === IC || HC(FC.kinds[zC]) || CC(IC)
        }
      }
      getEntityInfo(CC) {
        return this.deps.entityInfo.get(CC)
      }
      isEntityInteractable(CC) {
        const FC = oc(CC);
        return FC !== fC.qd && 1 === this.api.queries.entityInteractable(FC)
      }
      isLocalPlayer(CC) {
        return this.isLocal(CC)
      }
      getLineOwner(CC) {
        var FC;
        const zC = null === (FC = this.deps.entityInfo.get(CC)) || void 0 === FC ? void 0 : FC.meshOpts;
        if (!zC) return null;
        try {
          const {
            lineToEId: CC
          } = JSON.parse(zC);
          return null !== CC && void 0 !== CC ? CC : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const CC = this.api.apiView;
        return mc[0] = fC.B.eye(CC, 0, 0), mc[1] = fC.B.eye(CC, 0, 1), mc[2] = fC.B.eye(CC, 0, 2), mc
      }
      getCameraFar() {
        return fC.B.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(CC) {
        null !== CC && (this.farSet = !0), this.pendingFar = CC, this.flushOwed()
      }
      turnCamera(CC, FC) {
        this.writeTurn({
          direction: [CC[0], CC[1], CC[2]],
          ms: FC
        })
      }
      writeTurn(CC) {
        const FC = this.deps.cmd();
        this.pendingTurn = FC && !(0, fC.Je)(FC, 0, CC.direction, CC.ms) ? CC : void 0
      }
      clearPickupDelay(CC) {
        const FC = this.deps.cmd(),
          zC = oc(CC);
        FC && zC !== fC.qd && (0, fC.Ne)(FC, 0, zC)
      }
      sendChat(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const zC = this.deps.sendCmd();
        return null !== zC && Qc(zC, 0, dc.d.Chat, (0, dz.c)((0, dc.q)({
          ty: CC,
          Jy: FC
        })))
      }
      sendMessageToServer(CC, FC) {
        this.gameMessages.push(CC, FC)
      }
      predictedCells(CC, FC, zC, IC) {
        const wC = this.chunks,
          cC = [],
          gC = (CC, FC, zC, IC, wC) => {
            cC.push(CC, FC, zC, IC, this.tables.blockRootId(wC) === this.tables.blockRootId(IC) ? 0 : 1)
          },
          yC = wC.Vy(CC, FC, zC),
          kC = rc(yC);
        if (kC) {
          const [IC, cC, GC] = [CC - kC.x, FC - kC.y, zC - kC.z], vC = Yc[wC.Vy(IC, cC, GC)], pC = null === vC || void 0 === vC ? void 0 : vC.positions.some((CC => CC.id === yC && CC.x === kC.x && CC.y === kC.y && CC.z === kC.z));
          for (const CC of (pC && vC ? vC : kC.main).positions) wC.Vy(IC + CC.x, cC + CC.y, GC + CC.z) === CC.id && gC(IC + CC.x, cC + CC.y, GC + CC.z, 0, CC.id)
        }
        const GC = rc(IC);
        if (GC)
          for (const pC of GC.main.positions) {
            const [IC, cC, yC] = [CC + pC.x - GC.x, FC + pC.y - GC.y, zC + pC.z - GC.z];
            gC(IC, cC, yC, pC.id, wC.Vy(IC, cC, yC))
          } else gC(CC, FC, zC, IC, yC);
        const vC = this.tables;
        if ((0 !== vC.attachedTopOf(yC) || 0 !== vC.attachedTopOf(IC)) && wC.isLoaded(CC, FC + 1, zC)) {
          let kC = wC.Vy(CC, FC + 1, zC);
          for (let IC = 0; IC < cC.length; IC += 5) cC[IC] === CC && cC[IC + 1] === FC + 1 && cC[IC + 2] === zC && (kC = cC[IC + 3]);
          const GC = this.attachedTopWrite(yC, IC, kC);
          void 0 !== GC && gC(CC, FC + 1, zC, GC, kC)
        }
        return cC
      }
      attachedTopWrite(CC, FC, zC) {
        const IC = this.tables,
          wC = IC.attachedTopOf(CC),
          cC = IC.attachedTopOf(FC),
          gC = 0 !== wC && 0 !== zC && IC.blockRootId(zC) === IC.blockRootId(wC);
        return 0 !== wC && 0 !== cC && IC.blockRootId(CC) === IC.blockRootId(FC) ? gC && zC !== cC ? cC : void 0 : 0 === cC || !gC && 0 !== zC ? gC ? 0 : void 0 : cC
      }
    }
    const zg = fC.yc + fC.Bc * fC.Mc.BYTES,
      Ig = 2147483647,
      wg = new TextDecoder,
      cg = new TextEncoder,
      gg = Object.freeze({
        kk: 0,
        Zg: null,
        amountAddedToSlot: 0
      }),
      yg = new Proxy({}, {
        get: () => () => fC.Bd
      });

    function kg(CC) {
      return Number.isInteger(CC) && CC >= 0 && CC <= 65535
    }

    function Gg(CC) {
      return Number.isInteger(CC) && CC >= 0 && CC <= 4294967295
    }
    class vg {
      constructor(CC) {
        this.deps = CC, this.Jg = [0, 0, 0], this.inaccuracy = 0, this.blockScreen = null, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(fC.Bc), this.ids = new Uint16Array(fC.Bc), this.amounts = new Uint16Array(fC.Bc), this.attrRead = new Float64Array(fC.Bc).fill(-1), this.stale = new Uint16Array(fC.Bc), this.staleVersion = new Uint32Array(fC.Bc), this.instances = new Uint32Array(fC.Bc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(CC) {
        var FC;
        return Number.isInteger(CC) && CC >= 0 && CC < this.len && 0 !== this.ids[CC] && null !== (FC = this.facades[CC]) && void 0 !== FC ? FC : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const CC = [];
        for (let FC = 0; FC < Math.min(fC.Nd, this.len); FC++) CC.push(this.slot(FC));
        return CC
      }
      freeSlots() {
        let CC = 0;
        for (let FC = 0; FC < Math.min(fC.Nd - fC.l, this.len); FC++) 0 === this.ids[FC] && CC++;
        return CC
      }
      amountOf(CC) {
        let FC = 0;
        for (let IC = 0; IC < Math.min(fC.Nd, this.len); IC++) {
          const wC = this.slot(IC);
          var zC;
          if ((null === wC || void 0 === wC ? void 0 : wC.name) === CC) FC += null !== (zC = wC.amount) && void 0 !== zC ? zC : 1
        }
        return FC
      }
      instance(CC) {
        var FC;
        return null !== (FC = this.instances[CC]) && void 0 !== FC ? FC : 0
      }
      watch(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      touch() {
        this.version++
      }
      flush(CC) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const zC of [...this.listeners]) try {
            zC()
          } catch (FC) {
            CC(FC)
          }
        }
      }
      chestOpened(CC, FC, zC) {
        this.Jg[0] = CC, this.Jg[1] = FC, this.Jg[2] = zC, this.version++
      }
      refresh() {
        const CC = this.deps.api.apiView,
          FC = fC.B.inventoryViewPtr(CC, 0),
          zC = fC.B.inventoryVersion(CC, 0),
          IC = fC.B.selectedSlot(CC, 0);
        IC !== this.selected && (this.selected = IC, this.version++);
        const wC = fC.B.slotIcon(CC, 0);
        if (wC !== this.slotIconId && (this.slotIconId = wC, this.iconChanged = !0), FC === this.viewPtr && zC === this.viewVersion) return;
        this.viewPtr = FC, this.viewVersion = zC;
        const cC = this.deps.api.memoryData(FC, zg, 4, "the inventory view"),
          gC = cC ? Math.min(cC.getUint32(0, !0), fC.Bc) : 0;
        gC !== this.len && (this.len = gC, this.version++);
        let yC = 0;
        for (let kC = 0; kC < fC.Bc; kC++) {
          const CC = fC.yc + kC * fC.Mc.BYTES,
            FC = null !== cC && kC < gC ? fC.Mc.item(cC, CC) : 0;
          if (0 === FC || null === cC) {
            0 !== this.ids[kC] && (this.ids[kC] = 0, this.attrRead[kC] = -1, this.instances[kC]++, this.version++);
            continue
          }
          const zC = fC.Mc.amount(cC, CC),
            IC = fC.Mc.attrVersion(cC, CC);
          FC === this.ids[kC] && zC === this.amounts[kC] || this.fill(kC, FC, zC), IC !== this.attrRead[kC] && (this.stale[yC] = kC, this.staleVersion[yC] = IC, yC++)
        }
        yC > 0 && this.fetchAttributes(yC)
      }
      fill(CC, FC, zC) {
        const {
          tables: IC
        } = this.deps, wC = FC !== this.ids[CC];
        let cC = this.facades[CC];
        cC || (cC = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[CC] = cC), wC && (cC.name = IC.nameOfId(FC), cC.typeObj = IC.itemType(FC), cC.attributes = {
          customAttributes: {}
        }, this.attrRead[CC] = -1, this.instances[CC]++), cC.amount = 0 === zC ? null : zC, this.ids[CC] = FC, this.amounts[CC] = zC, this.version++
      }
      fetchAttributes(CC) {
        const {
          api: FC,
          onError: zC
        } = this.deps, IC = FC.memoryView(Uint16Array, FC.scratch(), CC, "item_attributes_batch's slots");
        if (!IC) return void this.markRead(CC);
        IC.set(this.stale.subarray(0, CC));
        const wC = FC.queries.itemAttributesBatch(CC),
          cC = 4294967295 === wC ? null : FC.memoryData(FC.scratch(), wC, 4, "item_attributes_batch's answer");
        if (!cC) return void this.markRead(CC);
        const gC = new Uint8Array(cC.buffer, cC.byteOffset, wC);
        for (let kC = 0; kC + 8 <= wC;) {
          const CC = cC.getUint16(kC, !0),
            FC = cC.getUint32(kC + 4, !0),
            IC = gC.subarray(kC + 8, kC + 8 + FC);
          kC += 8 + (0, tC.Ae)(FC);
          const wC = this.facades[CC];
          if (wC && 0 !== this.ids[CC] && 0 !== FC) {
            try {
              wC.attributes = JSON.parse(wg.decode(IC))
            } catch (yC) {
              zC(yC)
            }
            this.version++
          }
        }
        this.markRead(CC)
      }
      markRead(CC) {
        for (let FC = 0; FC < CC; FC++) this.attrRead[this.stale[FC]] = this.staleVersion[FC]
      }
      swap(CC, FC) {
        return kg(CC) && kg(FC) && this.settle(this.queries().invSwap(CC, FC))
      }
      move(CC, FC, zC) {
        return kg(CC) && kg(FC) && Gg(zC) && this.settle(this.queries().invMove(CC, FC, zC))
      }
      quickMove(CC, FC, zC, IC) {
        var wC, cC;
        if (!kg(CC) || !kg(FC) || !kg(zC) || null !== IC && !Gg(IC)) return null;
        const gC = this.queries().invQuickMove(CC, FC, zC, null === IC ? -1 : Math.min(IC, Ig)),
          yC = gC === fC.Bd ? fC.Sb : null !== (wC = null === (cC = this.extras()) || void 0 === cC ? void 0 : cC[1]) && void 0 !== wC ? wC : fC.Sb;
        return this.settle(gC), yC === fC.Sb ? null : yC
      }
      remove(CC, FC, zC) {
        return kg(CC) && Gg(FC) && this.settle(this.queries().invRemove(CC, FC, zC ? 1 : 0))
      }
      selectSlot(CC) {
        return kg(CC) && this.settle(this.queries().selectSlot(CC))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(CC, FC, zC) {
        if (!kg(CC) || !Number.isInteger(FC)) return !1;
        const [IC, wC, cC] = zC;
        return this.settle(this.queries().invEnchant(CC, FC, Math.floor(IC), Math.floor(wC), Math.floor(cC)))
      }
      craft(CC, FC, zC) {
        let IC;
        try {
          IC = this.deps.tables.getItemId(CC)
        } catch {
          return gg
        }
        if (!kg(FC) || null !== zC && (Number.isNaN(zC) || zC < 0)) return gg;
        const wC = null === zC || zC > Ig ? -1 : Math.floor(zC),
          cC = this.queries().craft(IC, FC, wC);
        let gC = gg;
        const yC = cC === fC.Bd ? null : this.extras();
        if (yC) {
          const [CC, FC, zC] = yC;
          gC = {
            kk: CC,
            Zg: FC === fC.Sb ? null : FC,
            amountAddedToSlot: zC
          }
        }
        return this.settle(cC), gC
      }
      salvage(CC, FC, zC) {
        let IC;
        try {
          IC = this.deps.tables.getItemId(FC)
        } catch {
          return !1
        }
        return kg(CC) && Number.isInteger(zC) && this.settle(this.queries().salvage(CC, IC, Math.max(Math.min(zC, Ig), -Ig)))
      }
      craftingView(CC, FC, zC) {
        var IC;
        if (this.stopped) return null;
        const {
          api: wC,
          onError: cC
        } = this.deps, gC = CC ? cg.encode(CC) : null;
        if (null !== gC) {
          if (gC.length > 1024) return cC(new Error(`The crafting station ${CC}'s name is over 1024 bytes`)), null;
          const FC = wC.memoryView(Uint8Array, wC.scratch(), gC.length, "crafting_view's station");
          if (!FC) return null;
          FC.set(gC)
        }
        const yC = kg(FC) && kg(zC),
          kC = wC.queries.craftingView(null !== (IC = null === gC || void 0 === gC ? void 0 : gC.length) && void 0 !== IC ? IC : 0, yC ? FC : 0, yC ? zC : 0);
        return kC < fC.sb.BYTES ? (wC.reportCorruption(`crafting_view's answer of ${kC} bytes`), null) : wC.memoryData(wC.scratch(), kC, 1, "crafting_view's answer")
      }
      queries() {
        var CC, FC;
        return !1 === (null === (CC = (FC = this.deps).beforeOp) || void 0 === CC ? void 0 : CC.call(FC)) ? (this.stopped = !0, yg) : this.deps.api.queries
      }
      extras() {
        const {
          api: CC
        } = this.deps;
        return CC.memoryView(Uint32Array, CC.scratch(), 3, "a sync query's extra words")
      }
      settle(CC) {
        if (CC === fC.yd)(0, Ec.d)();
        else if (CC !== fC.Bd) {
          const FC = this.deps.cmd();
          FC && qc(FC, 0, CC) || this.deps.onError(new Error(`Sync op ${CC}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), CC !== fC.Bd
      }
    }
    const pg = 1 / .6,
      ng = [0, 1, 0],
      Mg = [0, 0, 0],
      Ng = new Uint8Array(0),
      ig = 1.2 * Yz.j.YN,
      tg = new TextEncoder,
      Jg = [0, 0, 0],
      fg = [0, 0, 0],
      Ug = new Map;

    function Sg(CC) {
      let FC = Ug.get(CC);
      return FC || (Ug.size >= 64 && Ug.clear(), FC = tg.encode(`{"emitRate":${CC}}`), Ug.set(CC, FC)), FC
    }

    function Pg(CC) {
      return Number.isFinite(CC) && CC > 0 ? CC : 0
    }

    function Wg(CC, FC) {
      for (let zC = 0; zC < 3; zC++) {
        const IC = Math.abs(FC[zC]);
        Jg[zC] = CC[zC] - IC, fg[zC] = 2 * IC
      }
      return Number.isFinite(Jg[0] + Jg[1] + Jg[2] + fg[0] + fg[1] + fg[2])
    }

    function Vg(CC) {
      var FC, zC, IC;
      const wC = JSON.stringify({
        texture: "string" === typeof CC.texture ? CC.texture : "smokePuff",
        capacity: CC.capacity,
        minLifeTime: CC.minLifeTime,
        maxLifeTime: CC.maxLifeTime,
        minSize: CC.minSize,
        maxSize: CC.maxSize,
        minEmitPower: CC.minEmitPower,
        maxEmitPower: CC.maxEmitPower,
        emitRate: Pg(CC.emitRate),
        gravity: null !== (FC = CC.gravity) && void 0 !== FC ? FC : Mg,
        dir1: null !== (zC = CC.dir1) && void 0 !== zC ? zC : ng,
        dir2: null !== (IC = CC.dir2) && void 0 !== IC ? IC : ng,
        colorGradients: CC.colorGradients,
        blendMode: CC.blendMode,
        shrinkFrom: CC.shrinkFrom
      });
      return tg.encode(wC)
    }

    function ag(CC, FC) {
      return "pos1" === CC || "pos2" === CC ? void 0 : FC
    }

    function Hg(CC, FC, zC) {
      return CC.length > fC.Wd.MaxOpts ? (zC(new Error(`${FC}'s particle opts are over ${fC.Wd.MaxOpts} bytes of JSON`)), null) : CC
    }
    const Rg = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class Og {
      constructor(CC) {
        this.deps = CC, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(CC, FC) {
        var zC;
        const IC = this.sink(),
          wC = null !== (zC = FC.half) && void 0 !== zC ? zC : Mg;
        if (!IC || this.live >= fC.Wd.MaxLiveKeys || this.nextKey > fC.Wd.MaxKey || !Wg(FC.pos, wC)) return Rg;
        const cC = this.nextKey,
          gC = Hg(Vg(CC), "createParticles", this.deps.onError),
          yC = CC.isLocal ? fC.Wd.Local : 0;
        return gC && (0, fC.Ef)(IC, 0, cC, 0, fC.Wd.PresetNone, yC, Jg, fg, gC) ? (this.nextKey++, this.live++, this.started = !0, new bg(this, this.session, cC, CC, wC)) : Rg
      }
      playEffect(CC) {
        const FC = this.sink(),
          {
            pos1: zC,
            pos2: IC
          } = CC;
        if (!FC || !zC || !IC) return;
        for (let cC = 0; cC < 3; cC++) Jg[cC] = Math.min(zC[cC], IC[cC]), fg[cC] = Math.abs(IC[cC] - zC[cC]);
        if (!Number.isFinite(Jg[0] + Jg[1] + Jg[2] + fg[0] + fg[1] + fg[2])) return;
        const wC = Hg(tg.encode(JSON.stringify(CC, ag)), "playParticleEffect", this.deps.onError);
        wC && (0, fC.Af)(FC, 0, 0, fC.Wd.PresetNone, fC.Wd.HasBox, 0, Jg, fg, wC)
      }
      burstPreset(CC, FC, zC) {
        const IC = this.sink(),
          wC = Math.min(Math.floor(zC), fC.Wd.MaxBurst);
        if (!IC || !Object.hasOwn(fC.mc, CC) || !(wC > 0)) return;
        const cC = ig;
        for (let gC = 0; gC < 3; gC++) Jg[gC] = FC[gC] - cC / 2, fg[gC] = cC;
        Number.isFinite(Jg[0] + Jg[1] + Jg[2]) && (0, fC.Af)(IC, 0, 0, fC.mc[CC], fC.Wd.HasBox, wC, Jg, fg, Ng)
      }
      sessionEnded() {
        this.session++;
        const CC = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !CC || (0, fC.Ff)(CC, 0)
      }
      isSession(CC) {
        return CC === this.session
      }
      sinkFor(CC) {
        return this.isSession(CC) ? this.deps.cmd() : null
      }
      stop(CC, FC) {
        const zC = this.sinkFor(CC);
        zC && (0, fC.Hf)(zC, 0, FC) && this.live--
      }
    }
    class bg {
      constructor(CC, FC, zC, IC, wC) {
        this.owner = CC, this.session = FC, this.key = zC, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(wC[0]), Math.abs(wC[1]), Math.abs(wC[2])], this.rate = Pg(IC.emitRate), this.emitted = this.rate > 0;
        const cC = IC.maxLifeTime * pg * 1e3 + 250;
        this.stopDelayMs = cC >= 0 ? Math.min(cC, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(CC, FC) {
        const zC = this.sink();
        if (zC) {
          if (FC)
            for (let CC = 0; CC < 3; CC++) this.half[CC] = Math.abs(FC[CC]);
          Wg(CC, this.half) && (0, fC.Kf)(zC, 0, this.key, fC.Wd.HasBox, Jg, fg, Ng)
        }
      }
      setEmitRate(CC) {
        const FC = this.sink(),
          zC = Pg(CC);
        FC && zC !== this.rate && (0, fC.Kf)(FC, 0, this.key, 0, Mg, Mg, Sg(zC)) && (this.rate = zC, this.emitted ||= zC > 0)
      }
      emit(CC) {
        const FC = this.sink(),
          zC = Math.min(Math.floor(CC), fC.Wd.MaxBurst);
        FC && zC > 0 && (0, fC.Af)(FC, 0, this.key, fC.Wd.PresetNone, 0, zC, Mg, Mg, Ng) && (this.emitted = !0)
      }
      emitPoints(CC, FC, zC) {
        const IC = this.sink(),
          wC = Math.min(Math.floor(zC), fC.Wd.MaxPoints, Math.floor(FC.length / 4));
        if (!IC || !(wC > 0) || !Number.isFinite(CC[0] + CC[1] + CC[2])) return;
        const cC = new Uint8Array(FC.buffer, FC.byteOffset, wC * fC.Wd.PointBytes);
        (0, fC.Cf)(IC, 0, this.key, wC, CC, cC) && (this.emitted = !0)
      }
      setDirections(CC, FC) {
        const zC = this.sink();
        if (!zC || !Number.isFinite(CC[0] + CC[1] + CC[2] + FC[0] + FC[1] + FC[2])) return;
        const IC = tg.encode(JSON.stringify({
          dir1: [CC[0], CC[1], CC[2]],
          dir2: [FC[0], FC[1], FC[2]]
        }));
        (0, fC.Kf)(zC, 0, this.key, 0, Mg, Mg, IC)
      }
      stop() {
        const CC = this.sink();
        this.stopped = !0, CC && (this.emitted ? (this.rate > 0 && (0, fC.Kf)(CC, 0, this.key, 0, Mg, Mg, Sg(0)), setTimeout((() => {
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
    const xg = NC.k,
      Zg = new TextDecoder;

    function Eg(CC, FC) {
      const {
        serverIds: zC,
        kinds: IC
      } = CC;
      let wC = 0;
      for (let cC = 0; cC < zC.length; cC++) {
        const CC = zC[cC];
        if (CC !== fC.qd && !HC(IC[cC])) {
          if (wC === FC.length) {
            const CC = new Int32Array(Math.max(64, 2 * wC));
            CC.set(FC), FC = CC
          }
          FC[wC++] = CC
        }
      }
      return {
        ids: FC,
        count: wC
      }
    }

    function Qg(CC, FC) {
      return CC.length >= FC ? CC : new Int32Array(Math.max(FC, 2 * CC.length))
    }

    function Dg(CC, FC, zC, IC) {
      for (let wC = 0; wC < zC; wC += 4096) {
        const cC = Math.min(4096, zC - wC),
          gC = CC.memoryView(Int32Array, CC.scratch(), cC, "entity_info_batch's ids");
        if (!gC) return !1;
        gC.set(FC.subarray(wC, wC + cC));
        const yC = CC.queries.entityInfoBatch(cC),
          kC = 4294967295 === yC ? null : CC.memoryData(CC.scratch(), yC, 4, "entity_info_batch's records");
        if (!kC) return !1;
        for (let CC = 0; CC + fC.$b.BYTES <= yC;) {
          const FC = fC.$b.len(kC, CC);
          IC(fC.$b.serverId(kC, CC), ug(kC, CC, FC)), CC += fC.$b.BYTES + (0, tC.Ae)(FC)
        }
      }
      return !0
    }

    function ug(CC, FC, zC) {
      var IC, wC, cC;
      const gC = fC.$b.kind(CC, FC),
        yC = 0 === gC ? null : RC(gC);
      if (null === yC) return null;
      const kC = fC.$b.variation(CC, FC),
        GC = fC.$b.pose(CC, FC),
        vC = fC.$b.meta(CC, FC),
        pC = fC.$b.mesh(CC, FC),
        nC = 0 !== (fC.$b.flags(CC, FC) & fC.Xb.HasOpts),
        MC = xg[yC];
      return Object.freeze({
        type: yC,
        variation: kC === fC.vd ? void 0 : null !== (IC = null !== (wC = null === MC || void 0 === MC ? void 0 : MC[kC]) && void 0 !== wC ? wC : null === MC || void 0 === MC ? void 0 : MC[0]) && void 0 !== IC ? IC : "default",
        pose: GC === fC.vc ? void 0 : null !== (cC = fC.Kb[GC]) && void 0 !== cC ? cC : fC.Kb[0],
        metaInfo: vC === fC.vc ? void 0 : fC.fd[vC],
        meshKind: pC === fC.vc ? void 0 : fC.cd[pC],
        meshOpts: nC ? Zg.decode(new Uint8Array(CC.buffer, CC.byteOffset + FC + fC.$b.BYTES, zC)) : void 0
      })
    }
    const qg = 1,
      dg = 2;
    class hg {
      constructor(CC) {
        this.deps = CC, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(CC, FC) {
        this.wanted = FC ? this.wanted | CC : this.wanted & ~CC;
        const zC = 0 !== this.wanted;
        if (zC === this.held) return;
        const IC = this.deps.cmd();
        null !== IC ? (0, fC.Rg)(IC, 0, zC ? 1 : 0) ? (this.held = zC, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Tg {
      constructor(CC) {
        this.deps = CC, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(CC) {
        var FC;
        return this.complete || this.fill(), null !== (FC = this.entries.get("string" === typeof CC ? CC : String(CC))) && void 0 !== FC ? FC : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(CC) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const CC = new Int32Array(2 * this.pending.length);
            CC.set(this.pending), this.pending = CC
          }
          this.pending[this.pendingCount++] = CC
        }
      }
      removed(CC) {
        this.entries.size > 0 && this.entries.delete(String(CC))
      }
      refresh() {
        const CC = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (CC > 0 && this.complete) {
          const {
            api: FC
          } = this.deps;
          let zC = 0;
          const IC = this.ids = Qg(this.ids, CC);
          for (let wC = 0; wC < CC; wC++) {
            const CC = this.pending[wC],
              cC = FC.indexById.get(CC);
            void 0 === cC || HC(FC.kinds[cC]) ? this.entries.delete(String(CC)) : IC[zC++] = CC
          }
          zC > 0 && !this.batch(IC, zC) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(qg, !1)
      }
      fill() {
        const {
          api: CC
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: CC
          } = this.deps, FC = CC.on;
          CC.want(qg, !0), !FC && CC.on && (this.refill = this.midFrame)
        }
        const {
          ids: FC,
          count: zC
        } = Eg(CC, this.ids);
        this.ids = FC, zC > 0 && !this.batch(FC, zC) && (this.refill = !0)
      }
      batch(CC, FC) {
        return Dg(this.deps.api, CC, FC, ((CC, FC) => {
          null === FC ? this.entries.delete(String(CC)) : this.entries.set(String(CC), FC)
        }))
      }
    }
    var Bg = zC(8710);

    function Xg(CC) {
      if ("message" !== CC.type || CC.ty !== Bg.Lc.GameCodeMessage || CC.payloadKind !== tC.Ec.Msgpack) return null;
      const FC = (0, dz.b)(CC.payload);
      if (null === FC || "object" !== typeof FC || "string" !== typeof FC.messageType) throw new Error("GameCodeMessage without a messageType");
      return FC
    }

    function mg(CC) {
      if ("message" !== CC.type || CC.ty !== Bg.Lc.NewClientOptions || CC.payloadKind !== tC.Ec.Msgpack) return null;
      const FC = (0, dz.b)(CC.payload);
      if (null === FC || "object" !== typeof FC || Array.isArray(FC)) throw new Error("NewClientOptions whose body isn't an object of options");
      return FC
    }
    var Lg = zC(830),
      lg = zC(1821),
      eg = zC(43125);

    function sg(CC, FC) {
      const {
        blockScreen: zC
      } = FC;
      if (null === zC) return;
      const [IC, cC, gC] = zC.pos;
      if (!CC.some((CC => {
          let {
            vI: FC
          } = CC;
          return FC[0] === IC && FC[1] === cC && FC[2] === gC
        }))) return;
      FC.blockScreen = null;
      const yC = wC.f.topDialog();
      (null === yC || void 0 === yC ? void 0 : yC.menu) === zC.menu && yC.opt === zC.opt && wC.f.closeDialog()
    }

    function jg(CC, FC, zC, IC) {
      switch (CC) {
        case fC.Qc.Synced:
          kC.k.sp("syncedInvenFromServer");
          break;
        case fC.Qc.ChestOpened:
        case fC.Qc.ChestClosed:
          kC.k.sp("chestToggleFromServer", CC === fC.Qc.ChestOpened, !0);
          break;
        case fC.Qc.ChestRefreshed:
          kC.k.sp("chestRefreshedFromServer");
          break;
        case fC.Qc.EnchantingTable:
          kC.k.sp("enchantingTable", {
            Vy: IC,
            position: zC
          });
          break;
        case fC.Qc.HotbarRequest:
          kC.k.sp("setSelectedInventorySlotI", FC, !0);
          break;
        case fC.Qc.Scrolled:
          kC.k.sp("ScrollInventorySlot", FC);
          break;
        case fC.Qc.NumberKey:
          kC.k.sp("numkeyPressed", FC + 1);
          break;
        case fC.Qc.DropRequested:
          kC.k.sp("DropInvenItem", 0 !== FC);
          break;
        default:
          throw new JC.b(`InventoryEvent of no kind: what ${CC}`)
      }
    }

    function Kg(CC, FC) {
      const zC = FC.getClientOption("cantChangeError"),
        IC = FC.getClientOption(CC ? "cantBuildError" : "cantBreakError"),
        wC = CC ? zC : IC;
      (FC.getClientOption("canChange") || wC || "You cannot modify this block" !== zC) && kC.k.sp("showBottomMessage", {
        message: IC || zC,
        type: "Error"
      })
    }

    function Yg(CC, FC, zC, IC, cC, gC, yC) {
      var GC, vC, pC;
      switch (CC) {
        case fC.ye.ToggleMenu: {
          var nC;
          const CC = null !== (nC = fC.N[FC]) && void 0 !== nC ? nC : null;
          cC.blockScreen = null === CC ? null : {
            pos: zC,
            menu: "inventory",
            opt: CC
          }, wC.f.toggleDialog("inventory", CC);
          break
        }
        case fC.ye.EditBoard:
          kC.k.sp("EditBoard", {
            pos: 0 === FC ? null : zC
          });
          break;
        case fC.ye.EditCodeBlock:
        case fC.ye.ViewCodeBlock:
          kC.k.sp("EditCodeBlock", {
            pos: zC,
            canChangePos: CC === fC.ye.EditCodeBlock,
            source: "code_block"
          });
          break;
        case fC.ye.EditCustomLobbyBlock:
          kC.k.sp("EditCustomLobbyBlock", {
            pos: zC
          });
          break;
        case fC.ye.OpenIronChest:
          cC.blockScreen = {
            pos: zC,
            menu: "ironChestPasskeyInput",
            opt: null
          }, kC.k.sp("OpenIronChest", {
            pos: zC
          });
          break;
        case fC.ye.EditNameTag:
          kC.k.sp("EditNameTag", null !== (GC = null === (vC = cC.held()) || void 0 === vC || null === (pC = vC.attributes.customAttributes) || void 0 === pC ? void 0 : pC.text) && void 0 !== GC ? GC : "");
          break;
        case fC.ye.EditBook: {
          var MC, NC, iC;
          const CC = null === (MC = cC.held()) || void 0 === MC ? void 0 : MC.attributes;
          kC.k.sp("EditBook", {
            pages: (0, Lg.M)(null === CC || void 0 === CC || null === (NC = CC.customAttributes) || void 0 === NC ? void 0 : NC.pages),
            title: null !== (iC = null === CC || void 0 === CC ? void 0 : CC.customDisplayName) && void 0 !== iC ? iC : "Title",
            isPublished: !(null === CC || void 0 === CC || !CC.customDescription)
          });
          break
        }
        case fC.ye.CantChangeBlock:
          0 === FC && (0, lg.f)(), Kg(1 === FC, gC);
          break;
        case fC.ye.MiddleBarStart:
          kC.k.sp("middleScreenBarInitiate", {
            duration: IC,
            lz: 1 === zC[0],
            horizBarRemOffset: FC
          });
          break;
        case fC.ye.MiddleBarStop:
          kC.k.sp("middleScreenBarRemove");
          break;
        case fC.ye.Hitmarker:
          kC.k.sp("localGunHitmarker", {
            gC: 1 === FC
          });
          break;
        case fC.ye.ShotsLeft:
          kC.k.sp("localPlayerNewShotsLeft", IC);
          break;
        case fC.ye.AimingOverlay:
          kC.k.sp("aimingOverlay", 3 === (3 & FC) ? "sniper" : "none");
          break;
        case fC.ye.BottomMessage:
          kC.k.sp("showBottomMessage", JSON.parse(yC()));
          break;
        case fC.ye.Crosshair:
          cC.inaccuracy = (0, hz.e)(IC), (0, eg.d)().crosshairAccuracy(cC.inaccuracy);
          break;
        case fC.ye.ChargeStage:
          break;
        case fC.ye.EmoteWheelClose:
          kC.k.sp("requestEmoteWheelClose");
          break;
        case fC.ye.BlockMined:
          kC.k.sp("localBlockMined");
          break;
        default:
          throw new JC.b(`UiEvent of no kind: what ${CC}`)
      }
    }

    function rg(CC, FC) {
      const zC = new Set;
      let IC = !1;
      for (const wC of CC)
        if (wC.onPlayerAttemptAltAction) {
          if (IC = !0, !wC.altVetoBlocks) return {
            mode: fC.Be.All,
            roots: []
          };
          for (const CC of wC.altVetoBlocks) zC.add(FC.getMetaInfo(CC).rootId)
        } return IC ? zC.size > fC.$c ? {
        mode: fC.Be.All,
        roots: []
      } : {
        mode: fC.Be.Filter,
        roots: [...zC]
      } : {
        mode: fC.Be.Off,
        roots: []
      }
    }

    function Ag(CC, FC) {
      var zC;
      FC || (FC = {});
      const IC = null !== (zC = FC.customAttributes) && void 0 !== zC ? zC : {};
      var wC, cC, gC;
      "Gun" === (null === CC || void 0 === CC ? void 0 : CC.type) && (IC.shotsLeft = null !== (wC = null !== (cC = IC.shotsLeft) && void 0 !== cC ? cC : null === (gC = IC.gunStats) || void 0 === gC ? void 0 : gC.clipSize) && void 0 !== wC ? wC : CC.clipSize);
      if (IC.enchantmentTier && (IC.enchantmentTier = IC.enchantmentTier.toString()), IC.enchantments)
        for (const pC in IC.enchantments) {
          const CC = IC.enchantments[pC];
          if ("number" !== typeof CC) {
            const FC = parseInt(CC);
            isNaN(FC) || FC < 0 ? IC.enchantments[pC] = void 0 : IC.enchantments[pC] = FC > 1e9 ? 1e9 : FC
          }
        }
      if (IC.enchantmentData)
        for (const pC in IC.enchantmentData) {
          const CC = IC.enchantmentData[pC];
          if (!CC) continue;
          if ("object" !== typeof CC) {
            IC.enchantmentData[pC] = void 0;
            continue
          }
          const FC = CC.icon,
            zC = CC.description;
          var yC, kC, GC, vC;
          if ("string" !== typeof FC) IC.enchantmentData[pC].icon = null !== (yC = null === FC || void 0 === FC || null === (kC = FC.toString) || void 0 === kC ? void 0 : kC.call(FC)) && void 0 !== yC ? yC : void 0;
          if ("string" !== typeof zC) IC.enchantmentData[pC].description = null !== (GC = null === zC || void 0 === zC || null === (vC = zC.toString) || void 0 === vC ? void 0 : vC.call(zC)) && void 0 !== GC ? GC : void 0
        }
      return FC.customAttributes = IC, FC
    }
    var og = zC(40048),
      Cy = zC(2794),
      Fy = zC(43204),
      zy = zC(40069),
      Iy = zC(8695);

    function wy(CC, FC) {
      let zC = CC();
      return (0, Iy.w)((() => {
        const IC = CC();
        IC !== zC && (zC = IC, FC(IC))
      }))
    }
    const cy = 10,
      gy = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      yy = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      ky = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function Gy(CC, FC) {
      let zC, IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const cC = () => (zC = (0, Cy.n)(zC, FC()), zC);
      return {
        current: cC,
        watch(FC) {
          const zC = () => {
              FC(cC())
            },
            gC = [CC.watch(zC)];
          return null !== IC && gC.push((0, Cy.o)((CC => {
            CC.some(IC) && zC()
          }))), null !== wC && gC.push(wC(zC)), () => {
            for (const CC of gC) CC()
          }
        }
      }
    }

    function vy(CC) {
      return CC && {
        name: CC.name,
        amount: CC.amount,
        attributes: CC.attributes
      }
    }
    const py = new WeakMap;

    function ny(CC) {
      let FC = py.get(CC);
      return void 0 === FC && (FC = (0, zy.creativeItemIds)().map((FC => ({
        name: CC.nameOfId(FC),
        amount: CC.isStackableId(FC) ? 1 : null,
        attributes: Ag("Gun" === (0, zy.itemTypeOf)(FC) ? {
          type: "Gun",
          clipSize: (0, zy.clipSizeOf)(FC)
        } : void 0)
      }))), py.set(CC, FC)), FC
    }

    function My(CC, FC, zC, IC) {
      const wC = FC => (CC.flush(IC), FC),
        cC = zC => {
          var IC, wC, cC, gC, yC, kC, GC;
          const vC = CC.slot(zC);
          if (!vC) return null;
          const {
            rootName: pC,
            metaStr: nC
          } = FC.getMetaInfo(vC.name);
          return {
            name: vC.name,
            amount: vC.amount,
            attributes: vC.attributes,
            instance: CC.instance(zC),
            displayName: null !== (IC = vC.attributes.customDisplayName) && void 0 !== IC ? IC : FC.getDisplayName(pC),
            requiresAmmo: "RequiresAmmo" === nC,
            clipSize: null !== (wC = null !== (cC = null === (gC = vC.attributes.customAttributes) || void 0 === gC || null === (yC = gC.gunStats) || void 0 === yC ? void 0 : yC.clipSize) && void 0 !== cC ? cC : null === (kC = FC.getGunStats(pC)) || void 0 === kC ? void 0 : kC.clipSize) && void 0 !== wC ? wC : null === (GC = vC.typeObj) || void 0 === GC ? void 0 : GC.clipSize
          }
        },
        gC = Wy(CC, FC);
      return {
        states: {
          inventory: Gy(CC, (() => {
            const zC = CC.length;
            if (0 === zC) return gy;
            const IC = [];
            for (let FC = 0; FC < fC.Nd; FC++) IC.push(vy(CC.slot(FC)));
            const wC = CC.slotIcon,
              cC = IC[CC.selectedSlot];
            0 !== wC && cC && (IC[CC.selectedSlot] = {
              ...cC,
              icon: FC.nameOfId(wC)
            });
            const gC = (0, QC.f)((CC => FC.getClientOption(CC)));
            let yC = [],
              kC = null;
            if (zC > fC.Nd) {
              for (let FC = fC.Nd; FC < zC; FC++) yC.push(vy(CC.slot(FC)));
              kC = {
                type: null,
                pos: [...CC.Jg],
                numSlots: zC - fC.Nd,
                ironChest: null
              }
            } else gC && (yC = ny(FC));
            return {
              player: IC,
              chestOrCreative: yC,
              chest: kC,
              creative: gC,
              selectedSlot: CC.selectedSlot,
              freeSlots: CC.freeSlots()
            }
          }), (0, Cy.i)(...QC.e)),
          hotbar: Gy(CC, (() => {
            if (0 === CC.length) return yy;
            const FC = [];
            for (let CC = 0; CC < cy; CC++) FC.push(cC(CC));
            return {
              items: FC,
              ammo: CC.amountOf("Ammo"),
              selectedSlot: CC.selectedSlot
            }
          }), (0, Cy.h)("DisplayName", "GunStats")),
          crafting: Gy(CC, gC.read, null, gC.watchFocus),
          heldItemAim: Gy(CC, (() => {
            var IC;
            if (!zC()) return ky;
            const wC = null === (IC = CC.held()) || void 0 === IC ? void 0 : IC.typeObj,
              cC = "Gun" === (null === wC || void 0 === wC ? void 0 : wC.type),
              gC = void 0 !== wC && void 0 !== FC.getItemStat(wC.name, "dashImpulse");
            return {
              gun: cC,
              aimable: cC || !0 === (null === wC || void 0 === wC ? void 0 : wC.showsAimingUi),
              chargeName: "Chargeable" === (null === wC || void 0 === wC ? void 0 : wC.type) ? wC.name : null,
              dashName: gC ? wC.name : null
            }
          }), null, (CC => wy(zC, CC)))
        },
        events: {
          hotbarSlotRequested: (0, Cy.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Cy.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, Cy.d)("numkeyPressed"),
          inventoryDropRequested: (0, Cy.d)("DropInvenItem"),
          chestToggled: (0, Cy.d)("chestToggleFromServer"),
          chestRefreshed: (0, Cy.d)("chestRefreshedFromServer", ty),
          inventorySynced: (0, Cy.d)("syncedInvenFromServer", ty),
          enchantingTableOpened: (0, Cy.d)("enchantingTable", (CC => {
            let {
              position: zC,
              Vy: IC
            } = CC;
            return {
              position: [...zC],
              blockName: FC.getMetaInfo(IC).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(FC) {
            CC.selectSlot(FC), CC.flush(IC)
          },
          removeInventoryItem(FC) {
            let {
              slot: zC,
              amount: IC,
              drop: cC
            } = FC;
            return wC(CC.remove(zC, IC, cC))
          },
          swapInventorySlots(FC) {
            let {
              a: zC,
              b: IC
            } = FC;
            return wC(CC.swap(zC, IC))
          },
          moveInventoryItem(FC) {
            let {
              from: zC,
              to: IC,
              amount: cC
            } = FC;
            return wC(CC.move(zC, IC, cC))
          },
          quickMoveInventoryItem(FC) {
            let {
              slot: zC,
              start: IC,
              end: cC,
              amount: gC
            } = FC;
            return wC(CC.quickMove(zC, IC, cC, gC))
          },
          closeChest() {
            CC.closeChest(), CC.flush(IC), kC.k.sp("chestClosedByPlayer")
          },
          focusCrafting(CC) {
            gC.setFocus(CC)
          },
          craftRecipe(FC) {
            let {
              name: zC,
              yk: IC,
              times: cC
            } = FC;
            return wC(CC.craft(zC, IC, cC))
          },
          salvageItem(FC) {
            let {
              slot: zC,
              name: IC,
              amount: cC
            } = FC;
            return wC(CC.salvage(zC, IC, cC))
          },
          enchantItem(FC) {
            let {
              slot: zC,
              level: IC,
              tablePos: wC
            } = FC;
            CC.enchant(zC, IC, wC)
          }
        },
        queries: {
          enchantingOffer(zC) {
            let {
              slot: IC,
              blockName: wC
            } = zC;
            return iy(CC, FC, IC, wC)
          }
        }
      }
    }
    const Ny = Object.freeze({
      perks: [],
      options: []
    });

    function iy(CC, FC, zC, IC) {
      const wC = CC.slot(zC);
      if (!wC || !FC.getClientOption("canCraft") || !(0, og.o)(IC) || (0, og.l)(wC.attributes)) return Ny;
      const cC = (0, zy.enchantmentPerksOf)(FC.getItemId(wC.name));
      if (0 === cC.length) return Ny;
      const gC = [];
      for (let yC = 0; yC < Fy.f; yC++) {
        const {
          commonProb: CC,
          uncommonProb: FC,
          rareProb: zC,
          epicProb: wC,
          legendaryProb: cC,
          level: kC
        } = (0, og.c)(IC, yC);
        gC.push({
          level: kC,
          odds: [CC, FC, zC, wC, cC].map((CC => 100 * CC))
        })
      }
      return {
        perks: [...cC],
        options: gC
      }
    }

    function ty() {
      return null
    }

    function Jy(CC, FC, zC, IC) {
      const wC = [];
      for (let cC = 0; cC < zC; cC++) {
        const zC = CC.getUint16(FC + 2 * cC, !0);
        0 !== zC && wC.push(IC.nameOfId(zC))
      }
      return wC
    }

    function fy(CC, FC) {
      let zC = fC.sb.BYTES;
      const IC = [];
      for (let wC = fC.sb.recipes(CC, 0); wC > 0; wC--) {
        const wC = fC.ib.flags(CC, zC),
          cC = {
            name: FC.nameOfId(fC.ib.item(CC, zC)),
            yk: fC.ib.recipe(CC, zC),
            requires: [],
            produces: fC.ib.produces(CC, zC),
            haveIngredients: 0 !== (wC & fC.gb.HaveIngredients),
            listed: 0 !== (wC & fC.gb.Listed)
          };
        zC = Sy(CC, zC, ((zC, IC, wC) => {
          cC.requires.push({
            items: Jy(CC, IC, zC, FC),
            amt: wC
          })
        })), IC.push(cC)
      }
      return {
        recipes: IC,
        at: zC
      }
    }

    function Uy(CC) {
      let FC = fC.sb.BYTES;
      for (let zC = fC.sb.recipes(CC, 0); zC > 0; zC--) FC = Sy(CC, FC);
      return FC
    }

    function Sy(CC, FC, zC) {
      let IC = fC.ib.requires(CC, FC);
      for (FC += fC.ib.BYTES; IC > 0; IC--) {
        const IC = fC.mb.items(CC, FC);
        null === zC || void 0 === zC || zC(IC, FC + fC.mb.BYTES, fC.mb.amount(CC, FC)), FC += fC.mb.BYTES + 2 * IC
      }
      return FC
    }

    function Py(CC, FC, zC, IC) {
      const wC = null === IC ? fy(CC, FC) : {
          recipes: IC,
          at: Uy(CC)
        },
        {
          recipes: cC
        } = wC;
      let {
        at: gC
      } = wC;
      const yC = fC.sb.flags(CC, 0);
      if (null === zC.recipe || 0 === (yC & fC.ob.Detail)) return {
        focus: zC,
        recipes: cC,
        detail: null
      };
      const kC = {},
        GC = {};
      for (let nC = fC.sb.ingredients(CC, 0); nC > 0; nC--) {
        const zC = fC.fb.item(CC, gC),
          IC = fC.fb.from(CC, gC),
          wC = fC.fb.amount(CC, gC);
        gC += fC.fb.BYTES;
        const cC = IC === fC.L ? null : Jy(CC, gC, IC, FC);
        if (null !== cC && (gC += 2 * IC), 0 === zC) continue;
        const yC = FC.nameOfId(zC);
        kC[yC] = wC, null !== cC && (GC[yC] = cC)
      }
      const {
        name: vC,
        yk: pC
      } = zC.recipe;
      return {
        focus: zC,
        recipes: cC,
        detail: {
          name: vC,
          yk: pC,
          craftAllTimes: fC.sb.craftAllTimes(CC, 0),
          roomForOne: 0 !== (yC & fC.ob.RoomForOne),
          resultStackable: Boolean(FC.getItemStat(vC, "stackable")),
          amounts: kC,
          ingredientsCraftedFrom: GC
        }
      }
    }

    function Wy(CC, FC) {
      let zC = null,
        IC = {
          focus: null,
          recipes: [],
          detail: null
        },
        wC = -1,
        cC = !1;
      const gC = new Set;
      return {
        read() {
          var gC, yC, kC;
          if (null === zC) return null !== IC.focus && (IC = {
            ...IC,
            focus: null
          }), IC;
          const GC = wC === CC.changes;
          if (IC.focus === zC && GC) return IC;
          const vC = GC && cC && (null === (gC = IC.focus) || void 0 === gC ? void 0 : gC.station) === zC.station ? IC.recipes : null;
          if (wC = CC.changes, 0 === CC.length) return IC = {
            focus: zC,
            recipes: [],
            detail: null
          }, IC;
          let pC = 0;
          if (null !== zC.recipe) try {
            pC = FC.getItemId(zC.recipe.name)
          } catch {}
          const nC = CC.craftingView(zC.station, pC, null !== (yC = null === (kC = zC.recipe) || void 0 === kC ? void 0 : kC.yk) && void 0 !== yC ? yC : 0);
          return cC = null !== nC, IC = null === nC ? {
            focus: zC,
            recipes: [],
            detail: null
          } : Py(nC, FC, zC, vC), IC
        },
        setFocus(CC) {
          zC = CC;
          for (const FC of [...gC]) FC()
        },
        watchFocus: CC => (gC.add(CC), () => {
          gC.delete(CC)
        })
      }
    }
    class Vy {
      constructor(CC) {
        this.api = CC, this.positions = new Map, this.targeted = {
          jT: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          Nx: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(CC) {
        let FC = this.positions.get(CC);
        return FC || (this.api.checkValid(CC) || this.api.isLocal(CC) ? (FC = [NaN, NaN, NaN], this.api.readPosition(CC, FC), this.positions.set(CC, FC), FC) : null)
      }
      Aq() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [FC, zC] of this.positions) this.api.readPosition(FC, zC) || this.api.checkValid(FC) || this.api.isLocal(FC) || this.positions.delete(FC);
        const CC = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (fC.B.playerFlags(CC, 0) & fC._d.Breaking) && fC.B.breakingProgress(CC, 0) >= 0, this.isBreaking)
          for (let FC = 0; FC < 3; FC++) this.breaking[FC] = fC.B.breakingPos(CC, 0, FC)
      }
      refreshTarget() {
        const CC = this.api.apiView,
          FC = fC.B.targetBlockId(CC, 0);
        if (this.hasTarget = FC !== fC.rd, this.hasTarget) {
          const zC = this.targeted;
          zC.jT = FC;
          for (let FC = 0; FC < 3; FC++) zC.position[FC] = fC.B.targetBlock(CC, 0, FC), zC.normal[FC] = fC.B.targetNormal(CC, 0, FC), zC.Nx[FC] = fC.B.targetAdjacent(CC, 0, FC)
        }
      }
      despawned(CC) {
        const FC = this.positions.get(CC);
        FC && !this.api.isLocal(CC) && (FC.fill(NaN), this.positions.delete(CC))
      }
    }
    var ay = zC(44718),
      Hy = zC(44700),
      Ry = zC(42852),
      Oy = zC(39748);
    const by = 1,
      xy = 2;
    class Zy {
      constructor() {
        this.game = new Oy.d, this.client = new Oy.d, this.held = 0, this.movesFly = null
      }
      setGame(CC) {
        if (null === CC || "object" !== typeof CC) return !1;
        const {
          key: FC,
          value: zC
        } = CC;
        return "string" === typeof FC && (this.game.setBooleanType(FC, Boolean(zC)), !0)
      }
      setClient(CC, FC) {
        this.client.setBooleanType(CC, FC)
      }
      clearGame() {
        this.game = new Oy.d, this.movesFly = null
      }
      setMovesFly(CC) {
        this.movesFly = CC
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? by : 0) | (this.client._getTotalBooleanVal() ? xy : 0)
      }
      write(CC) {
        const FC = this.perms(),
          {
            movesFly: zC
          } = this;
        if (FC === this.held && null === zC) return !0;
        let IC = fC.cc.Keep;
        return null !== zC && (IC = zC ? fC.cc.On : fC.cc.Off), !(!CC || !(0, fC.Ve)(CC, 0, IC, FC, zC ? 1 : 0)) && (this.held = FC, this.movesFly = null, !0)
      }
    }

    function Ey(CC, FC) {
      return {
        joins: CC => "message" === CC.type && CC.ty === Bg.Lc.NewClientOptions,
        run: zC => {
          const IC = {};
          try {
            CC((() => {
              try {
                zC()
              } catch (CC) {
                IC.threw = !0, IC.error = CC
              }
            }))
          } catch (wC) {
            FC(wC)
          }
          if (IC.threw) throw IC.error
        }
      }
    }
    var Qy = zC(44937);
    class Dy {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = CC, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: GC.c,
          get y() {
            return FC()
          }
        }
      }
      get hasView() {
        const CC = this.api.apiView,
          FC = fC.B.viewProj;
        return 0 !== FC(CC, 0, 3) || 0 !== FC(CC, 0, 7) || 0 !== FC(CC, 0, 11) || 0 !== FC(CC, 0, 15)
      }
      get cameraPosition() {
        const CC = this.api.apiView,
          {
            eye: FC
          } = this;
        for (let zC = 0; zC < 3; zC++) FC[zC] = fC.B.eye(CC, 0, zC);
        return FC
      }
      get cameraDirection() {
        const CC = this.api.apiView,
          FC = fC.B.viewProj,
          zC = FC(CC, 0, 3),
          IC = FC(CC, 0, 7),
          wC = FC(CC, 0, 11),
          cC = Math.hypot(zC, IC, wC),
          {
            forward: gC
          } = this;
        return cC > 0 && (gC[0] = zC / cC, gC[1] = IC / cC, gC[2] = wC / cC), gC
      }
      get cameraHeading() {
        return fC.B.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return fC.B.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return fC.B.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return fC.B.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(CC) {
        return this.screenPos(CC, !0)
      }
      screenPos(CC, FC) {
        this.clip(CC, FC);
        const {
          clipX: zC,
          clipY: IC,
          clipW: wC
        } = this;
        if (wC > 0) {
          const CC = zC / wC * 50,
            FC = -IC / wC * 50;
          return Math.abs(CC) <= this.screenBandPct.x && Math.abs(FC) <= this.screenBandPct.y ? {
            x: 50 + CC,
            y: 50 + FC
          } : this.clampToBand(CC, FC)
        }
        const cC = this.cameraPosition,
          gC = Math.hypot(CC[0] - cC[0], CC[1] - cC[1], CC[2] - cC[2]),
          yC = this.api.apiView,
          kC = fC.B.viewProj,
          GC = gC > 0 ? zC / gC : 0,
          vC = gC > 0 ? -IC / gC : 0,
          pC = Math.hypot(kC(yC, 0, 1), kC(yC, 0, 5), kC(yC, 0, 9)),
          nC = GC / Math.hypot(kC(yC, 0, 0), kC(yC, 0, 4), kC(yC, 0, 8)),
          MC = vC / pC,
          NC = !(Math.abs(nC) >= .001 || Math.abs(MC) >= .001);
        return this.clampToBand(GC, NC ? -(pC || 1) : vC)
      }
      projectDirectionToScreenPos(CC) {
        if (!this.hasView) return;
        const FC = this.cameraPosition,
          zC = this.along;
        for (let IC = 0; IC < 3; IC++) zC[IC] = FC[IC] + 10 * CC[IC];
        return this.screenPos(zC, !1)
      }
      projectWorldPosToViewport(CC) {
        this.clip(CC, !0);
        const {
          clipX: FC,
          clipY: zC,
          clipW: IC
        } = this;
        return IC > 0 ? {
          x: 50 + FC / IC * 50,
          y: 50 - zC / IC * 50
        } : null
      }
      clip(CC, FC) {
        FC && (0, Qy.b)();
        const zC = this.api.apiView,
          IC = CC[0] - fC.B.origin(zC, 0, 0),
          wC = CC[1] - fC.B.origin(zC, 0, 1),
          cC = CC[2] - fC.B.origin(zC, 0, 2),
          gC = fC.B.viewProj;
        this.clipX = gC(zC, 0, 0) * IC + gC(zC, 0, 4) * wC + gC(zC, 0, 8) * cC + gC(zC, 0, 12), this.clipY = gC(zC, 0, 1) * IC + gC(zC, 0, 5) * wC + gC(zC, 0, 9) * cC + gC(zC, 0, 13), this.clipW = gC(zC, 0, 3) * IC + gC(zC, 0, 7) * wC + gC(zC, 0, 11) * cC + gC(zC, 0, 15)
      }
      clampToBand(CC, FC) {
        return (0, GC.f)(CC, FC, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var uy = zC(8724);
    const qy = new TextEncoder,
      dy = new Uint8Array(fC.U * fC.Q);
    class hy {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(CC) {
        this.buttons = CC, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(CC) {
        if (this.held) return;
        const FC = new Uint8Array(fC.U),
          zC = new Uint8Array(fC.U);
        let IC = 0,
          wC = 0;
        for (const {
            id: cC,
            keycode: gC
          }
          of this.buttons) {
          if (IC === fC.U) break;
          const {
            read: CC,
            written: yC
          } = qy.encodeInto(cC, dy.subarray(wC, wC + fC.Q));
          if (CC < cC.length) continue;
          const kC = uy.k[gC];
          FC[IC] = "number" === typeof kC ? kC : 0, zC[IC] = yC, IC++, wC += yC
        }
        this.held = (0, fC.He)(CC, 0, IC, FC, zC, dy.subarray(0, wC))
      }
    }

    function Ty(CC, FC, zC) {
      const IC = qy.encode(FC);
      return IC.length <= fC.Q && uc(CC, 0, zC ? 1 : 0, IC)
    }
    const By = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      Xy = new TextDecoder,
      my = new TextEncoder,
      Ly = new Uint8Array(0),
      ly = [0, 0, 0],
      ey = {
        off: fC.ae.Off,
        key: fC.ae.Key,
        touch: fC.ae.Touch
      };
    class sy {
      constructor(CC) {
        var FC;
        this.options = CC, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new hy, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = ZC.k.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Zy, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = CC => {
          if ((0, JC.i)(CC)) throw CC;
          this.onError(CC)
        }, this.api = CC.api, this.tables = CC.tables, this.onError = null !== (FC = CC.onError) && void 0 !== FC ? FC : CC => {
          console.error("Error in client game callback", CC)
        };
        const zC = CC.batchUpdates;
        this.netBatch = zC ? Ey(zC, this.onError) : void 0, this.renderFrame = new Dy(this.api, CC.screenBandY), this.live = new Vy(this.api), this.chunks = new nI(this.api.memory, (() => this.api.apiView)), this.items = new vg({
          api: this.api,
          tables: CC.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: CC.beforeOp
        });
        const IC = () => this.stopped() ? null : this.cmd,
          wC = () => this.sessionLive;
        this.entityInfoWatch = new hg({
          cmd: IC,
          onError: this.onError
        }), this.entityInfo = new Tg({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: wC
        }), this.particles = new Og({
          cmd: IC,
          isSessionLive: wC,
          onError: this.onError
        }), this.clientApi = new Fg({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: CC.tables,
          cmd: IC,
          sendCmd: () => this.sendCmd(),
          isSessionLive: wC,
          beforeWrite: () => {
            var FC;
            if (this.stopped()) return !1;
            const zC = this.generation;
            return !1 !== (null === (FC = CC.beforeWrite) || void 0 === FC ? void 0 : FC.call(CC)) && zC === this.generation
          },
          playerDbId: () => {
            const CC = this.session;
            if (null === CC) throw new Error("No game session has started, so the local player has no DB id");
            return CC.playerDbId
          },
          playSound: CC.playSound,
          preloadSounds: CC.preloadSounds,
          hasPackModel: CC.hasPackModel,
          connectionSuspended: CC.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Kz({
          api: this.api,
          reportError: FC => {
            var zC;
            this.report(FC), null === (zC = CC.reportCameraFault) || void 0 === zC || zC.call(CC, FC)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: CC.cameraScreen,
          showFacing: CC.showCameraFacing,
          watched: {
            predict: (CC, FC) => {
              this.predictFollowTarget(CC, FC)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= My(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(CC) {
        const FC = this.sessionLive ? this.sendCmd() : null;
        return null !== FC && (zC = FC, IC = 0, wC = CC[0], cC = CC[1], gC = CC[2], (0, Ec.d)(), (0, fC.Pe)(zC, IC, wC, cC, gC));
        var zC, IC, wC, cC, gC
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(CC) {
        const FC = this.liveCmd();
        return null === FC ? (this.pendingZoom = CC, !1) : (this.pendingZoom = null, (0, fC.Jg)(FC, 0, CC, 1))
      }
      yE(CC) {
        const FC = this.stopped() ? null : this.cmd;
        return null !== FC && (0, fC.Eg)(FC, 0, CC ? 1 : 0)
      }
      respawn() {
        const CC = this.sessionLive ? this.sendCmd() : null;
        return null !== CC && (FC = CC, zC = 0, (0, Ec.d)(), (0, fC.Yf)(FC, zC));
        var FC, zC
      }
      bindCustomButtonKeys(CC) {
        this.customButtons.set(CC)
      }
      pressCustomButton(CC, FC) {
        const zC = this.sessionLive ? this.sendCmd() : null;
        return null !== zC && Ty(zC, CC, FC)
      }
      predictSpectatorSwitch(CC, FC) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(CC, FC)
      }
      padMove(CC, FC, zC, IC, wC, cC) {
        const gC = this.liveCmd();
        return null !== gC && (0, fC.wf)(gC, 0, CC, FC, zC, IC, wC, cC)
      }
      thirdPersonFor(CC) {
        const FC = this.liveCmd();
        return null !== FC && (0, fC.Og)(FC, 0, null !== CC && void 0 !== CC ? CC : 1 / 0)
      }
      predictFollowTarget(CC, FC) {
        const zC = this.liveCmd();
        return null !== zC && (0, fC.Mf)(zC, 0, CC, FC, 0)
      }
      clearFollowPrediction() {
        const CC = this.liveCmd();
        return null !== CC && (0, fC.Mf)(CC, 0, 0, 0, 1)
      }
      send(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const IC = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== IC && Qc(IC, zC ? tC.yd : 0, CC, (0, dz.c)(FC))
      }
      socketAttached(CC) {
        this.openSocket = CC, this.socketLeftSinceAttach = !1
      }
      socketDetached(CC) {
        this.openSocket === CC && (this.openSocket = 0)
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
      attach(CC) {
        const FC = () => CC.isStopped;
        this.stopped = FC, this.cmd = CC.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const zC = this.api.apiView;
        this.overflowGen = fC.B.eventOverflowGen(zC, 0), this.resyncOwed = 0 !== fC.B.eventOverflowMask(zC, 0), CC.setGameHost(this), CC.setEventWalker((CC => {
          this.api.walk(CC, this, FC)
        }))
      }
      watchPromptPick(CC) {
        this.promptWatch = CC, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Ky(fC.B.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? fC.Ic.None : fC.B.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : fC.B.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === CC || CC >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, CC, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(CC) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(CC)
      }
      netEvent(CC) {
        "connection" === CC.type ? CC.phase === tC.S.Activated && CC.conn !== this.activeConn && CC.conn > this.closedThrough ? (this.endSession(), this.activeConn = CC.conn, this.endGameGrants(), this.dropGameCamera()) : CC.phase !== tC.S.Left && CC.phase !== tC.S.Closed || CC.conn !== this.activeConn ? CC.phase === tC.S.Resumed && 0 !== this.activeConn && CC.conn > this.closedThrough && (this.activeConn = CC.conn) : this.closeGame() : CC.conn === this.activeConn && 0 !== CC.conn && (CC.ty === Hy.w ? this.gunHit(CC.payload) : CC.ty === Bg.Lc.EditItemCraftingRecipes || CC.ty === Hy.X ? this.items.touch() : (this.serverOptions(CC), this.gameMessage(CC)));
        const FC = this.options.onNetEvent;
        FC && this.guard((() => {
          FC(CC)
        }))
      }
      serverOptions(CC) {
        const FC = this.options.serverOptions,
          zC = FC ? this.decoded(mg, CC) : null;
        if (FC && zC) {
          this.guard((() => {
            FC.applyNewClientOptions(zC)
          }));
          const CC = zC.holdThirdPerson;
          void 0 !== CC && (this.thirdPersonWanted = CC, this.writeOwedThirdPerson())
        }
      }
      gameMessage(CC) {
        let FC = null;
        try {
          FC = Xg(CC)
        } catch (zC) {
          this.sessionLive && this.onError(zC)
        }
        if (FC) {
          const {
            messageType: CC,
            data: zC
          } = FC;
          if ((0, qC.f)(CC)) return void this.guard((() => {
            (0, qC.d)(CC, zC)
          }));
          "freeCamPerms" === CC && this.freeCam.setGame(zC) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (FC => {
            FC.onReceivedMessageFromServer(CC, zC)
          }))
        }
      }
      decoded(CC, FC) {
        try {
          return CC(FC)
        } catch (zC) {
          return this.onError(zC), null
        }
      }
      setClientFreeCameraGrant(CC, FC) {
        this.freeCam.setClient(CC, FC), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(CC) {
        this.freeCam.setMovesFly(CC), this.writeFreeCam()
      }
      setBlockHighlight(CC) {
        this.highlight = CC, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const CC = this.thirdPersonWanted;
        CC !== this.thirdPersonHeld && this.thirdPersonFor(CC ? void 0 : 0) && (this.thirdPersonHeld = CC)
      }
      writeOwedHighlight() {
        const CC = this.liveCmd();
        if (null === CC || !this.highlightOwed) return;
        const FC = this.highlight;
        this.highlightOwed = null === FC ? !(0, fC.ef)(CC, 0, ly, ly, 0) : !(0, fC.ef)(CC, 0, FC.pos, FC.normal, 1)
      }
      localPlayerBound(CC) {
        var FC, zC;
        if (0 === this.activeConn || this.sessionLive && CC === this.boundId) return;
        const IC = this.sessionLive;
        let wC, cC, yC, kC;
        this.endSession(), IC && this.restartGameCamera();
        try {
          var GC;
          this.session = null;
          const CC = this.options.sessionInfo(this.activeConn);
          if (this.session = CC, !CC) return;
          wC = CC.gameNameWithVariation, cC = null !== (GC = (0, gC.xb)(wC)) && void 0 !== GC ? GC : void 0, yC = (0, EC.o)(CC.lobbyName), kC = (0, EC.A)(CC.lobbyName)
        } catch (UC) {
          return void this.onError(UC)
        }
        const vC = {
          localPlayerId: String(CC)
        };
        let pC = {},
          nC = [];
        try {
          var MC, NC;
          pC = null !== (MC = null === (NC = this.options.gameFactory((0, gC.Ab)(wC))) || void 0 === NC ? void 0 : NC(kC, yC, cC, vC)) && void 0 !== MC ? MC : {}
        } catch (UC) {
          this.report(UC)
        }
        try {
          var iC, tC;
          nC = DC(null === (iC = (tC = this.options).defaultPlugins) || void 0 === iC ? void 0 : iC.call(tC, kC, yC, cC, vC), pC.plugins)
        } catch (UC) {
          this.report(UC)
        }
        const JC = [pC, ...nC];
        this.owners = JC, this.tickers = JC.filter((CC => void 0 !== CC.tn)), this.renderers = JC.filter((CC => void 0 !== CC.onAfterRender)), this.receivers = JC.filter((CC => void 0 !== CC.onReceivedMessageFromServer)), this.writeAltVeto(JC), this.writeHooks(JC), this.writePublicLobby(kC), this.writeLocalDbId(null !== (FC = null === (zC = this.session) || void 0 === zC ? void 0 : zC.playerDbId) && void 0 !== FC ? FC : null), this.boundId = CC, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(JC, (CC => {
          var FC;
          null === (FC = CC.onCreate) || void 0 === FC || FC.call(CC, this.clientApi)
        }));
        const fC = this.generation;
        setTimeout((() => {
          if (fC !== this.generation) return;
          (0, QC.f)((CC => this.tables.getClientOption(CC))) && ny(this.tables)
        }), 0)
      }
      chunkSlot(CC, FC, zC, IC, wC, cC) {
        const gC = this.chunks.apply(CC, FC, zC, IC, wC, cC);
        "arrived" === gC ? (0, uC.e)() : "reset" === gC && (0, uC.d)()
      }
      entityAdded(CC) {
        var FC;
        this.entityInfo.stale(CC), null === (FC = this.options.replayEntities) || void 0 === FC || FC.entityAdded(CC)
      }
      entityInfoChanged(CC) {
        var FC;
        this.entityInfo.stale(CC), null === (FC = this.options.replayEntities) || void 0 === FC || FC.entityInfoChanged(CC)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const CC = performance.now();
          this.round(this.tickers, Yy), (0, Iy.c)(performance.now() - CC)
        }
      }
      afterWalk(CC) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const FC = this.options.replayEntities;
        FC && this.guard((() => {
          this.entityInfoWatch.want(dg, FC.wantsWatch), FC.flush(this.entityInfoWatch.on)
        }));
        const zC = this.api.apiView,
          IC = fC.B.frameMs(zC, 0);
        Ry.p.frame(IC, fC.B.heading(zC, 0), fC.B.pitch(zC, 0), Ry.i[CC]);
        const wC = (0, Iy.l)(CC, IC);
        if (null !== wC) {
          const CC = this.renderFrame;
          this.guard((() => {
            (0, eg.d)().turnDamageIndicators(CC.cameraHeading), (0, eg.d)().turnSoundCues(CC.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(wC)
          })), this.round(this.renderers, (FC => {
            FC.onAfterRender(wC, CC)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== wC)
        } catch (gC) {
          this.report(gC)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const cC = this.ticks;
        this.ticks = 0, (0, Iy.h)(cC, CC, wC, this.report)
      }
      entityRemoved(CC) {
        this.live.despawned(CC), this.entityInfo.removed(CC)
      }
      ackEventOverflow() {
        const CC = this.api.apiView,
          FC = fC.B.eventOverflowGen(CC, 0),
          zC = FC - this.overflowGen >>> 0;
        if (0 === zC && !this.resyncOwed) return;
        this.overflowGen = FC;
        const IC = fC.B.eventOverflowMask(CC, 0),
          wC = this.cmd;
        0 === IC || null === wC || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, fC.Ue)(wC, 0, IC);
        const cC = this.options.onEventOverflow;
        0 !== zC && cC && this.guard((() => {
          cC(IC, zC)
        }))
      }
      gameCall(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        if (CC === fC.rc.Director) try {
          return this.scriptedCamera.call(FC, zC, IC, wC, cC, gC)
        } catch (GC) {
          return this.report(GC), fC.tb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return CC === fC.rc.AltVeto ? fC.p.Allow : 0;
        try {
          return this.callGames(CC, FC, zC, IC, wC, cC, gC, yC)
        } catch (GC) {
          throw (0, JC.i)(GC) && (this.fault = GC), GC
        }
      }
      takeFault() {
        const CC = this.fault;
        return this.fault = void 0, CC
      }
      callGames(CC, FC, zC, IC, wC, cC, gC, yC) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: kC
        } = this.options, GC = String(this.boundId);
        switch (CC) {
          case fC.rc.AltVeto:
          case fC.rc.AltAction: {
            const yC = 0 !== gC,
              [vC, pC, nC] = yC ? [FC, zC, IC] : [void 0, void 0, void 0],
              MC = yC ? kC.nameOfId(wC) : "Air",
              NC = Ky(cC);
            if (CC === fC.rc.AltAction) return this.first((CC => {
              var FC;
              return null === (FC = CC.onPlayerAltAction) || void 0 === FC ? void 0 : FC.call(CC, GC, vC, pC, nC, MC, NC)
            })), 0;
            const iC = this.first((CC => {
              var FC;
              return null === (FC = CC.onPlayerAttemptAltAction) || void 0 === FC ? void 0 : FC.call(CC, GC, vC, pC, nC, MC, NC)
            }));
            return "preventAction" === iC ? fC.p.Prevent : "preventPlacement" === iC ? fC.p.PreventPlacement : fC.p.Allow
          }
          case fC.rc.Click: {
            const CC = yC,
              vC = 0 !== (CC & fC._.Alt),
              pC = 0 !== (CC & fC._.HasPos),
              nC = pC ? kC.nameOfId(wC) : "Air",
              [MC, NC, iC] = pC ? [FC, zC, IC] : [null, null, null],
              tC = Ky(cC),
              JC = 0 !== (CC & fC._.Up),
              UC = Ky(gC);
            if (0 === (CC & fC._.AttackOnly) && this.first((CC => {
                var FC, zC;
                return JC ? null === (FC = CC.onPlayerClickUp) || void 0 === FC ? void 0 : FC.call(CC, GC, vC, MC, NC, iC, nC, tC) : null === (zC = CC.onPlayerClick) || void 0 === zC ? void 0 : zC.call(CC, GC, vC, MC, NC, iC, nC, tC)
              })), !JC && !vC && null !== UC) {
              const CC = this.clientApi.getPositionView(UC),
                FC = CC ? [CC[0], CC[1], CC[2]] : [0, 0, 0];
              this.first((CC => {
                var zC;
                return null === (zC = CC.onPlayerAttackEntity) || void 0 === zC ? void 0 : zC.call(CC, GC, UC, FC)
              }))
            }
            return 0
          }
          case fC.rc.ChangeBlock: {
            const CC = kC.nameOfId(wC),
              gC = kC.nameOfId(cC);
            return this.first((wC => {
              var cC;
              return null === (cC = wC.onPlayerChangeBlock) || void 0 === cC ? void 0 : cC.call(wC, GC, FC, zC, IC, CC, gC)
            })), 0
          }
          case fC.rc.DropItem: {
            const CC = kC.nameOfId(FC);
            return this.first((FC => {
              var wC;
              return null === (wC = FC.onPlayerDropItem) || void 0 === wC ? void 0 : wC.call(FC, GC, CC, zC, IC)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${CC}`)), 0
        }
      }
      changeBlockFail(CC, FC, zC, IC, wC, cC, gC) {
        const yC = wC === fC.kd ? null : Xy.decode(this.api.eventBytes(cC, Math.min(wC, gC)));
        this.failures.push({
          vI: [CC, FC, zC],
          pI: IC,
          nI: yC
        })
      }
      changeBlockFailEnd() {
        const CC = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (FC => {
          var zC;
          null === (zC = FC.onChangeBlockFail) || void 0 === zC || zC.call(FC, CC)
        })), this.sp("blockChangeRefused", null), this.sp("EditBoard", {
          pos: null
        }), this.sp("EditCodeBlock", {
          pos: null,
          canChangePos: null
        }), this.guard((() => {
          sg(CC, this.items)
        }))
      }
      inventoryEvent(CC, FC, zC, IC, wC, cC) {
        CC === fC.Qc.ChestOpened ? this.items.chestOpened(zC, IC, wC) : CC !== fC.Qc.Synced && CC !== fC.Qc.ChestClosed && CC !== fC.Qc.ChestRefreshed || this.items.touch(), this.guard((() => {
          jg(CC, FC, [zC, IC, wC], cC)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(CC, FC, zC, IC) {
        this.sp("shotPlayer", {
          playerId: String(CC),
          damage: FC,
          wasCrit: 0 !== IC,
          distance: zC
        })
      }
      localHurt(CC, FC, zC) {
        if (0 === (zC & tC.ac.Watched)) this.sp("closeShopOnDamaged", null);
        else if (!(0, hC.f)()) return;
        this.guard((() => {
          kC.k.sp("damagedByOtherPlayer", {
            kI: null,
            direction: Number.isNaN(FC) ? null : FC,
            JC: CC
          })
        }))
      }
      attackHit(CC, FC, zC, IC, wC) {
        this.guard((() => {
          kC.k.sp("yourAttackHit", {
            gC: IC,
            screenPos: this.renderFrame.projectDirectionToScreenPos([CC, FC, zC]),
            hitSelf: wC
          })
        }))
      }
      physicsType(CC) {
        this.localPhysicsType = CC, this.sp("PlayerPhysicsTypeUpdate", CC)
      }
      vehicleEffect(CC, FC, zC, IC, wC) {
        this.guard((() => {
          CC === tC.Rd.UPDATE ? (0, TC.l)(FC, {
            icon: zC,
            level: IC,
            displayName: null,
            durationMs: wC
          }) : dC.b.remove(FC)
        }))
      }
      zoomChanged(CC) {
        this.zoom = CC, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.sp("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.sp("showBottomMessage", By)
      }
      showZoom() {
        const CC = this.scriptedCamera.holdsView();
        !this.zoomUnshown || CC && this.zoomHeld || (this.zoomUnshown = !1, this.sp("cameraZoomSet", this.zoom)), this.zoomHeld = CC
      }
      gunHit(CC) {
        this.guard((() => {
          const {
            kI: FC,
            GI: zC
          } = (0, ay.e)(Hy.w, CC);
          kC.k.sp("damagedByOtherPlayer", {
            kI: FC,
            direction: zC
          })
        }))
      }
      uiEvent(CC, FC, zC, IC, wC, cC, gC, yC) {
        this.guard((() => {
          Yg(CC, FC, [zC, IC, wC], cC, this.items, this.options.tables, (() => Xy.decode(this.api.eventBytes(gC, yC))))
        }))
      }
      writeAltVeto(CC) {
        const FC = this.cmd;
        if (!FC) return;
        let zC;
        try {
          zC = rg(CC, this.options.tables)
        } catch (wC) {
          this.onError(wC), zC = {
            mode: fC.Be.All,
            roots: []
          }
        }
        if (zC.mode === fC.Be.Off && !this.vetoSet) return;
        const IC = new Uint8Array(new Uint32Array(zC.roots).buffer);
        (0, fC.dg)(FC, 0, zC.mode, zC.roots.length, IC) ? this.vetoSet = zC.mode !== fC.Be.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(CC) {
        const FC = this.cmd;
        if (!FC) return;
        const zC = jy(CC);
        (0 !== zC || this.hooksSet) && ((0, fC.rg)(FC, 0, zC) ? this.hooksSet = 0 !== zC : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const CC = this.cmd;
        CC && !this.stopped() && this.customButtons.write(CC)
      }
      writePromptWatch() {
        const CC = this.cmd,
          FC = this.promptWatch;
        FC !== this.promptWatchSent && CC && !this.stopped() && (0, fC.Tg)(CC, 0, ey[FC]) && (this.promptWatchSent = FC)
      }
      writePublicLobby(CC) {
        const FC = this.cmd;
        FC && CC !== this.writtenPublicLobby && ((0, fC.Hg)(FC, 0, CC ? 1 : 0) ? this.writtenPublicLobby = CC : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(CC) {
        const FC = this.cmd;
        FC && ((0, fC.xg)(FC, 0, null === CC ? 0 : 1, null === CC ? Ly : my.encode(CC)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(CC) {
        const FC = this.generation;
        for (const IC of this.owners) {
          if (FC !== this.generation) break;
          try {
            const FC = CC(IC);
            if (void 0 !== FC) return FC
          } catch (zC) {
            this.report(zC)
          }
        }
      }
      sp(CC, FC) {
        this.guard((() => {
          kC.k.sp(CC, FC)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (CC) {
          this.report(CC)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (CC) {
          this.report(CC)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = ZC.k.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const CC = this.owners;
        let FC;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (IC) {
          FC = IC
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (IC) {
          FC ??= IC
        }
        this.round(CC, ry, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (IC) {
          FC ??= IC
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (IC) {
          FC ??= IC
        }
        const zC = this.options.onSessionEnd;
        if (zC) try {
          zC()
        } catch (IC) {
          this.onError(IC)
        }
        void 0 !== FC && this.report(FC)
      }
      round(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const IC = this.generation;
        for (const cC of CC) {
          if (IC !== this.generation) break;
          try {
            FC(cC)
          } catch (wC) {
            zC ? this.onError(wC) : this.report(wC)
          }
        }
      }
      guard(CC) {
        try {
          CC()
        } catch (FC) {
          this.report(FC)
        }
      }
    }

    function jy(CC) {
      let FC = 0;
      for (const zC of CC) zC.onPlayerAltAction && (FC |= 1 << fC.rc.AltAction), (zC.onPlayerClick || zC.onPlayerClickUp || zC.onPlayerAttackEntity) && (FC |= 1 << fC.rc.Click), zC.onPlayerChangeBlock && (FC |= 1 << fC.rc.ChangeBlock), zC.onPlayerDropItem && (FC |= 1 << fC.rc.DropItem);
      return FC
    }

    function Ky(CC) {
      return CC === fC.nd ? null : String(CC)
    }

    function Yy(CC) {
      CC.tn(tC.Ld)
    }

    function ry(CC) {
      var FC;
      null === (FC = CC.onClose) || void 0 === FC || FC.call(CC)
    }

    function Ay(CC) {
      const FC = [],
        zC = Math.min(cy, CC.length);
      for (let wC = 0; wC < zC; wC++) {
        var IC;
        const zC = null === (IC = CC.slot(wC)) || void 0 === IC ? void 0 : IC.typeObj,
          cC = zC ? (0, zy.gunTypeOf)(zC.id) : void 0;
        void 0 !== cC && FC.push(uw[cC])
      }
      return FC
    }
    const oy = "lavaEnter",
      Ck = "lavaExit",
      Fk = "lavaPop",
      zk = [oy, Ck, Fk];
    const Ik = [...zk, ...Yw];
    var wk = zC(14475),
      ck = zC(39736),
      gk = zC(14459),
      yk = zC(14455);

    function kk(CC) {
      const FC = (0, ck.countDecodesAs)(new Uw.Howl({
          src: [...(0, gk.l)(CC).src],
          pool: 15,
          preload: !1
        }), "sound"),
        zC = FC.load.bind(FC);
      return FC.load = () => (FC._preload = !0, (0, yk.h)(CC), zC()), FC
    }

    function Gk() {
      var CC, FC;
      Uw.Howler.volume();
      const zC = Uw.Howler;
      null === (CC = zC._autoResume) || void 0 === CC || CC.call(zC), null === (FC = zC._autoSuspend) || void 0 === FC || FC.call(zC)
    }

    function vk(CC, FC, zC) {
      const IC = CC.listener;
      if (IC.positionX) pk(IC.positionX, FC, zC, 0), pk(IC.positionY, FC, zC, 1), pk(IC.positionZ, FC, zC, 2), pk(IC.forwardX, FC, zC, 3), pk(IC.forwardY, FC, zC, 4), pk(IC.forwardZ, FC, zC, 5), pk(IC.upX, FC, zC, 6), pk(IC.upY, FC, zC, 7), pk(IC.upZ, FC, zC, 8);
      else {
        let CC = !1;
        for (let IC = 0; IC < 9; IC++) CC ||= FC[IC] !== zC[IC];
        CC && (IC.setPosition(FC[0], FC[1], FC[2]), IC.setOrientation(FC[3], FC[4], FC[5], FC[6], FC[7], FC[8]), zC.set(FC))
      }
    }

    function pk(CC, FC, zC, IC) {
      FC[IC] !== zC[IC] && (CC.value = FC[IC], zC[IC] = FC[IC])
    }
    class nk {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(CC) {
        this.pose.set(CC);
        const FC = Uw.Howler.ctx;
        return !!FC && (FC !== this.watchedCtx && (this.watchedCtx = FC, this.written.fill(Number.NaN), FC.addEventListener("statechange", (() => {
          "running" === FC.state && vk(FC, this.pose, this.written)
        }))), "running" === FC.state && vk(FC, CC, this.written), !0)
      }
      muffle(CC) {
        (0, xw.e)(CC)
      }
      muffleSound(CC, FC, zC) {
        aw(CC, FC, zC)
      }
    }
    var Mk = zC(4851);
    class Nk {
      constructor(CC) {
        this.screen = CC, this.hidesHud = !1
      }
      show(CC, FC) {
        this.screen.setFade(CC.colour, CC.alpha), this.screen.setLetterbox(!0 === FC.letterbox, CC.alpha < 1), this.setHudHidden(!0 === FC.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(CC) {
        this.hidesHud !== CC && (this.hidesHud = CC, yw.b.set({
          isUiHiddenByCamera: CC
        }))
      }
    }
    let ik = null,
      tk = null;

    function Jk() {
      return null === ik && (ik = document.createElement("div"), ik.className = "WasmCameraLayer", ik.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(ik)), ik
    }

    function fk() {
      return tk ??= new Nk(new Mk.h(Jk)), tk
    }

    function Uk() {
      var CC;
      null === (CC = tk) || void 0 === CC || CC.clear(), Sk(null)
    }

    function Sk(CC) {
      yw.b.get("scriptedCameraFacing") !== CC && yw.b.set({
        scriptedCameraFacing: CC
      })
    }
    var Pk = zC(10830),
      Wk = zC(10723),
      Vk = zC(44749),
      ak = zC(45131),
      Hk = zC(7106);

    function Rk(CC, FC) {
      throw new Error(`ClientApi.${CC} is not available yet in the wasm client (${FC})`)
    }
    const Ok = Object.entries(fC.oc).reduce(((CC, FC) => {
      let [zC, IC] = FC;
      return CC[IC] = zC, CC
    }), []);

    function bk(CC, FC) {
      var zC;
      return 0 !== ((null !== (zC = CC.itemFlags[FC]) && void 0 !== zC ? zC : 0) & fC.Tc.Stackable)
    }
    const xk = /^(0|[1-9][0-9]*)$/,
      Zk = {
        displayName: (CC, FC) => (0, zy.displayNameOf)(FC),
        description: (CC, FC) => (0, zy.descriptionOf)(FC),
        type: (CC, FC) => (0, zy.itemTypeOf)(FC),
        clipSize: (CC, FC) => (0, zy.clipSizeOf)(FC),
        armourReduction: (CC, FC) => (0, zy.armourReductionOf)(FC),
        dashImpulse: (CC, FC) => (0, zy.dashImpulseOf)(FC),
        scopeType: (CC, FC) => (0, zy.scopeTypeOf)(FC),
        stackable: bk,
        harvestType: (CC, FC) => Ok[CC.blockHarvestTypes[FC]],
        harvestLevel: (CC, FC) => {
          const zC = CC.blockHarvestLevels[FC];
          return zC === fC.Xc ? void 0 : zC
        },
        harvests: (CC, FC) => {
          var zC;
          const IC = null !== (zC = CC.itemHarvests[FC]) && void 0 !== zC ? zC : 0;
          return 0 !== IC ? Ok[IC] : void 0 === (0, zy.harvestsNullLevelOf)(FC) ? void 0 : null
        },
        level: (CC, FC) => {
          var zC, IC;
          const wC = null !== (zC = CC.itemLevels[FC]) && void 0 !== zC ? zC : fC.Xc;
          return wC !== fC.Xc ? wC : null !== (IC = (0, zy.harvestsNullLevelOf)(FC)) && void 0 !== IC ? IC : void 0
        }
      };

    function Ek(CC, FC, zC) {
      return Dk(new Uint8Array(Math.floor(CC.length / FC)), CC, FC, zC)
    }

    function Qk(CC, FC, zC) {
      return Dk(new Uint16Array(Math.floor(CC.length / FC)), CC, FC, zC)
    }

    function Dk(CC, FC, zC, IC) {
      const wC = new DataView(FC.buffer, FC.byteOffset, FC.byteLength);
      for (let cC = 0; cC < CC.length; cC++) CC[cC] = IC(wC, cC * zC);
      return CC
    }
    class uk {
      constructor(CC, FC) {
        this.options = FC, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = CC => {
          const FC = this.idOf(CC);
          if (void 0 === FC) throw new Error(`No item is named ${CC}, an item's root`);
          return FC
        };
        const zC = FC => {
            const zC = FC();
            return new Uint8Array(CC.memory().buffer, CC.scratch(), zC).slice()
          },
          IC = (new TextDecoder).decode(zC((() => CC.queries.itemNames()))).split("\n"),
          wC = zC((() => CC.queries.blockProps())),
          cC = zC((() => CC.queries.itemProps()));
        this.props = {
          blockFlags: Ek(wC, fC.J.BYTES, fC.J.flags),
          blockHarvestTypes: Ek(wC, fC.J.BYTES, fC.J.harvestType),
          blockHarvestLevels: Ek(wC, fC.J.BYTES, fC.J.harvestLevel),
          blockAttachedTops: Qk(wC, fC.J.BYTES, fC.J.attachedTop),
          itemFlags: Ek(cC, fC.Wc.BYTES, fC.Wc.flags),
          itemHarvests: Ek(cC, fC.Wc.BYTES, fC.Wc.harvests),
          itemLevels: Ek(cC, fC.Wc.BYTES, fC.Wc.level)
        }, (0, Hk.m)(Object.freeze(IC)), (0, ak.f)()
      }
      idOf(CC) {
        if ("number" === typeof CC) return void 0 === (0, Hk.h)(CC) ? void 0 : CC;
        const FC = (0, Hk.e)(CC);
        return void 0 === FC && xk.test(CC) ? void 0 === (0, Hk.h)(+CC) ? void 0 : +CC : FC
      }
      getMetaInfo(CC) {
        if (!CC || CC === Pk.c) return Pk.f;
        const FC = this.idOf(CC);
        if (void 0 === FC) throw new Error(`Item ${CC} not found in registry`);
        return this.metaOf(FC)
      }
      blockRootId(CC) {
        return 0 !== CC && void 0 !== (0, Hk.h)(CC) ? this.metaOf(CC).rootId : CC
      }
      metaOf(CC) {
        return this.metas[CC] ??= (0, Wk.k)((0, Hk.h)(CC), CC, this.rootIdOf, (0, zy.rootMetaDescOf)(CC))
      }
      getItemId(CC) {
        if (!CC || CC === Pk.c) return 0;
        const FC = this.idOf(CC);
        if (void 0 === FC) throw new Error(`Invalid block name. You sent ${CC}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return FC
      }
      getItemName(CC) {
        if (!CC || CC === Pk.c) return Pk.c;
        const FC = this.idOf(CC);
        if (void 0 === FC) throw new Error(`Item ${CC} not found in registry`);
        return (0, Hk.h)(FC)
      }
      blockNameToBlockId(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (CC === Pk.c) return 0;
        let zC = this.idOf(CC);
        if (void 0 === zC || !this.isBlockId(zC)) {
          const FC = CC.indexOf("|"),
            IC = FC > 0 ? (0, Hk.e)(CC.slice(0, FC)) : void 0;
          zC = void 0 !== IC && this.isBlockId(IC) && (0, zy.rootMetaDescOf)(IC) === CC ? IC : void 0
        }
        if (void 0 !== zC) return zC;
        if (!FC) throw new Error(`Invalid block name. You sent ${CC}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(CC) {
        return CC > 0 && CC < this.props.blockFlags.length
      }
      nameOfId(CC) {
        return 0 !== CC && (0, Hk.h)(CC) || Pk.c
      }
      itemType(CC) {
        const FC = CC ? this.idOf(CC) : void 0;
        if (!FC) return null;
        let zC = this.types.get(FC);
        return void 0 === zC && (zC = Object.freeze({
          id: FC,
          name: (0, Hk.h)(FC),
          meta: this.getMetaInfo(FC),
          stackable: bk(this.props, FC),
          type: (0, zy.itemTypeNameOf)(FC),
          clipSize: (0, zy.clipSizeOf)(FC),
          scopeType: (0, zy.scopeTypeOf)(FC),
          showsAimingUi: (0, zy.showsAimingUi)(FC)
        }), this.types.set(FC, zC)), zC
      }
      getItemStat(CC, FC) {
        if (Vk.b.has(FC)) {
          const zC = "minChargeStateToUse" === FC ? this.getMetaInfo(CC).rootName : this.getItemName(CC),
            IC = this.options.get((0, Vk.d)(zC, FC));
          if (null !== IC && void 0 !== IC) return IC
        }
        return this.defaultStat(CC, FC, this.statOf(FC))
      }
      getDisplayName(CC) {
        return this.getItemStat(CC, "displayName")
      }
      getDefaultItemStat(CC, FC) {
        return this.defaultStat(CC, FC, this.statOf(FC))
      }
      statOf(CC) {
        const FC = Zk[CC];
        return void 0 === FC && Rk(`getItemStat("${CC}")`, `a table of the stat: the wasm client answers ${Object.keys(Zk).join(", ")}`), FC
      }
      defaultStat(CC, FC, zC) {
        const IC = this.idOf(CC),
          wC = void 0 === IC ? void 0 : zC(this.props, IC);
        return null !== wC && void 0 !== wC || "displayName" !== FC ? wC : this.getItemName(CC)
      }
      getClientOption(CC) {
        return this.options.get(CC)
      }
      getGunStats(CC) {
        return this.getClientOption(`${CC}GunStats`)
      }
      watchClientOption(CC, FC) {
        return this.options.subscribe(CC, FC)
      }
      isSolidBlockId(CC) {
        var FC;
        return 0 !== ((null !== (FC = this.props.blockFlags[CC]) && void 0 !== FC ? FC : 0) & fC.G.Solid)
      }
      isStackableId(CC) {
        return bk(this.props, CC)
      }
      isFluidBlockId(CC) {
        var FC;
        return 0 !== ((null !== (FC = this.props.blockFlags[CC]) && void 0 !== FC ? FC : 0) & fC.G.Fluid)
      }
      canPlaceOverBlockId(CC) {
        var FC;
        return 0 !== ((null !== (FC = this.props.blockFlags[CC]) && void 0 !== FC ? FC : 0) & fC.G.PlaceOver)
      }
      attachedTopOf(CC) {
        var FC;
        return null !== (FC = this.props.blockAttachedTops[CC]) && void 0 !== FC ? FC : 0
      }
      isDroplessBlockId(CC) {
        return (0, zy.dropsNothing)(CC)
      }
    }

    function qk(CC, FC) {
      const zC = new Map,
        IC = IC => {
          let wC = zC.get(IC);
          if (void 0 === wC) {
            const cC = CC.queries.salvageRecipe(IC),
              gC = new DataView(CC.memory().buffer, CC.scratch(), cC),
              yC = [];
            for (let CC = 0; CC + fC.le.BYTES <= cC; CC += fC.le.BYTES) yC.push(Object.freeze({
              item: FC.nameOfId(fC.le.item(gC, CC)),
              amt: fC.le.amount(gC, CC)
            }));
            wC = 0 === yC.length ? null : Object.freeze(yC), zC.set(IC, wC)
          }
          return wC
        };
      return (CC, zC) => {
        const wC = FC.idOf(CC),
          cC = void 0 === wC ? null : IC(wC);
        if (null === cC || void 0 === zC) return cC;
        const gC = zC <= 0 ? 1 : zC;
        return cC.map((CC => {
          let {
            item: FC,
            amt: zC
          } = CC;
          return {
            item: FC,
            amt: zC * gC
          }
        }))
      }
    }
    var dk = zC(42600),
      hk = zC(1701),
      Tk = zC(39999),
      Bk = zC(11144),
      Xk = zC(11124),
      mk = zC(42990),
      Lk = zC(1310),
      lk = zC(6795),
      ek = zC(43602),
      sk = zC(54900);
    const jk = -1,
      Kk = new Uint8Array(0),
      Yk = new TextEncoder;

    function rk(CC) {
      if (null === CC) return null;
      const FC = Yk.encode(CC);
      return FC.byteLength < tC.Wc ? FC : FC.subarray(0, tC.Wc - 1)
    }

    function Ak(CC) {
      const FC = CC.reduce(((CC, FC) => {
          var zC;
          return CC + Bg.Ob + (null !== (zC = null === FC || void 0 === FC ? void 0 : FC.byteLength) && void 0 !== zC ? zC : 0)
        }), 0),
        zC = new Uint8Array(FC),
        IC = new DataView(zC.buffer);
      let wC = 0;
      for (const gC of CC) {
        var cC;
        IC.setUint16(wC, null !== (cC = null === gC || void 0 === gC ? void 0 : gC.byteLength) && void 0 !== cC ? cC : tC.Wc, !0), wC += Bg.Ob, null !== gC && (zC.set(gC, wC), wC += gC.byteLength)
      }
      return zC
    }

    function CG(CC, FC) {
      const zC = Math.cos(FC);
      return [zC * Math.sin(CC), -Math.sin(FC), zC * Math.cos(CC)]
    }
    class FG {
      constructor(CC) {
        this.deps = CC, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = jk, this.keyframesSettled = !1, this.reloadFrom = jk
      }
      reloadKeyframes() {
        var CC, FC;
        this.keyframesVersion = jk, this.reloadFrom = null !== (CC = null === (FC = this.view()) || void 0 === FC ? void 0 : FC.version) && void 0 !== CC ? CC : jk
      }
      setPlayback(CC) {
        const FC = 1 === this.deps.core.nCC(CC);
        return FC && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = jk, this.reloadFrom = jk), FC
      }
      async open(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const IC = await this.deps.replay.open(CC, FC, zC);
        return "opening" === IC && (this.reloadKeyframes(), this.deps.recorder.prefetch()), IC
      }
      follow(CC) {
        this.deps.replay.follow(CC)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(CC)), FC)
      }
      setSpeed(CC) {
        this.deps.replay.setSpeed(CC)
      }
      setCameraMode(CC) {
        this.deps.replay.setCameraMode(sk.b.indexOf(CC))
      }
      view() {
        var CC;
        const FC = fC.B.replayViewPtr(this.deps.apiView(), 0);
        if (0 === FC) return this.lastView = null, null;
        const zC = new DataView(this.deps.buffer(), FC, fC.fe.BYTES),
          IC = fC.fe.version(zC, 0),
          wC = this.lastView;
        if (null !== wC && wC.version === IC) return wC;
        const cC = fC.fe.markIn(zC, 0),
          gC = {
            version: IC,
            state: fC.fe.state(zC, 0),
            cameraMode: null !== (CC = sk.b[fC.fe.cameraMode(zC, 0)]) && void 0 !== CC ? CC : "recording",
            tn: fC.fe.tn(zC, 0),
            totalTicks: fC.fe.totalTicks(zC, 0),
            speed: fC.fe.speed(zC, 0),
            mark: cC === fC.be ? null : {
              inTick: cC,
              outTick: fC.fe.markOut(zC, 0)
            },
            editVersion: fC.fe.editVersion(zC, 0)
          };
        return this.lastView = gC, gC
      }
      keyframes() {
        const CC = this.view();
        if (null === CC) return [];
        CC.version !== this.reloadFrom && (this.reloadFrom = jk);
        const FC = this.reloadFrom === jk && CC.state !== tC.sd.Cropping && CC.state !== tC.sd.None,
          zC = FC ? CC.editVersion : CC.version;
        if (zC === this.keyframesVersion && FC === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: IC
        } = this.deps, wC = IC.l_(), cC = IC.XN(), gC = [];
        if (0 !== cC && wC > 0) {
          const CC = new DataView(this.deps.buffer(), cC, wC * tC.Lc);
          for (let FC = 0; FC < wC; FC++) {
            const zC = FC * tC.Lc,
              IC = FC => CC.getFloat64(zC + FC, !0);
            gC.push({
              tn: CC.getUint32(zC + tC.Uc, !0),
              position: [IC(tC.Tc), IC(tC.Tc + 8), IC(tC.Tc + 16)],
              direction: [IC(tC.Nc), IC(tC.Nc + 8), IC(tC.Nc + 16)],
              easing: [IC(tC.Pc), IC(tC.Pc + 8), IC(tC.Pc + 16), IC(tC.Pc + 24)]
            })
          }
        }
        return this.keyframesVersion = zC, this.keyframesSettled = FC, this.lastKeyframes = gC, gC
      }
      addKeyframe() {
        const CC = this.deps.apiView(),
          FC = [fC.B.eye(CC, 0, 0), fC.B.eye(CC, 0, 1), fC.B.eye(CC, 0, 2)];
        return this.deps.replay.addKeyframe(FC, CG(fC.B.heading(CC, 0), fC.B.pitch(CC, 0)))
      }
      setKeyframe(CC) {
        return this.deps.replay.setKeyframe(CC.tn, Float64Array.from([...CC.position, ...CC.direction, ...CC.easing]))
      }
      moveKeyframe(CC, FC) {
        return this.deps.replay.moveKeyframe(CC, FC)
      }
      deleteKeyframes(CC, FC) {
        return this.deps.replay.deleteKeyframes(CC, FC)
      }
      setMark(CC) {
        var FC, zC;
        return this.deps.replay.setMark(null !== (FC = null === CC || void 0 === CC ? void 0 : CC.inTick) && void 0 !== FC ? FC : -1, null !== (zC = null === CC || void 0 === CC ? void 0 : CC.outTick) && void 0 !== zC ? zC : -1)
      }
      crop(CC, FC) {
        const zC = this.deps.replay.crop(CC, FC);
        return zC && this.reloadKeyframes(), zC
      }
      save(CC) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(CC)
      }
      recorderControl(CC) {
        this.deps.recorder.control(CC)
      }
      recorderPrefs(CC, FC) {
        this.deps.recorder.prefs(CC, FC)
      }
      recorderOption(CC, FC) {
        const zC = this.deps.cmd();
        return null !== zC && (0, fC.Vf)(zC, 0, CC, null === FC ? Kk : Yk.encode(FC))
      }
      recordFlyingText(CC, FC, zC, IC) {
        const wC = this.deps.cmd(),
          cC = Math.max(0, Math.min(4294967295, Math.round(IC)));
        return null !== wC && (0, fC.Qf)(wC, 0, FC, zC, cC, Yk.encode(CC))
      }
      recordPlayerKilled(CC, FC, zC, IC) {
        const wC = this.deps.cmd();
        return null !== wC && (0, fC.Xf)(wC, 0, CC, FC, Math.max(0, zC), Yk.encode(IC))
      }
      recordKillfeed(CC, FC, zC) {
        var IC, wC;
        const cC = this.deps.cmd(),
          gC = Ak([rk(CC.name), rk(CC.colour), rk(FC.name), rk(FC.colour), rk(zC)]);
        return null !== cC && (0, fC.Sf)(cC, 0, null !== (IC = CC.id) && void 0 !== IC ? IC : fC.qd, null !== (wC = FC.id) && void 0 !== wC ? wC : fC.qd, gC)
      }
      recorderSession(CC, FC) {
        this.deps.recorder.session({
          session: FC,
          lobbyType: CC.lobbyType,
          game: CC.gameNameWithVariation,
          lobby: CC.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.T_()
      }
      filePartDone(CC, FC) {
        this.deps.recorder.filePartDone(CC, FC)
      }
      fileDone(CC) {
        this.deps.recorder.fileDone(CC)
      }
    }
    var zG = zC(2753),
      IG = zC(54907),
      wG = zC(1201);
    class cG {
      constructor(CC, FC) {
        this.capturing = CC, this.maxItems = FC, this.items = [], this.ticks = 0, this.clipTicks = (wG.h + 5) * tC.Md, this.saved = new Map, this.failedNow = null
      }
      add(CC) {
        const {
          clipping: FC,
          recording: zC
        } = this.capturing();
        (FC || zC) && (this.items.push(CC(this.ticks)), zC || (this.items = this.inClip()), this.items.length > 2 * this.maxItems && (this.items = this.items.slice(-this.maxItems)))
      }
      inClip() {
        return this.items.filter((CC => {
          let {
            tn: FC
          } = CC;
          return FC >= this.ticks - this.clipTicks
        }))
      }
      setClipSeconds(CC) {
        this.clipTicks = (CC + 5) * tC.Md
      }
      ran(CC) {
        var FC;
        (this.ticks += CC, null !== this.failedNow) && (null === (FC = this.saved.get(this.failedNow)) || void 0 === FC || FC.pop(), this.failedNow = null)
      }
      started() {
        this.items = []
      }
      took(CC) {
        var FC;
        const zC = CC === tC.md.Clip ? this.inClip() : this.items;
        if (this.items = [], this.failedNow === CC) return void(this.failedNow = null);
        const IC = null !== (FC = this.saved.get(CC)) && void 0 !== FC ? FC : [];
        IC.push({
          items: zC,
          lastTick: this.ticks
        }), this.saved.set(CC, IC)
      }
      takeSaved(CC) {
        var FC, zC;
        return null !== (FC = null === (zC = this.saved.get(CC)) || void 0 === zC ? void 0 : zC.shift()) && void 0 !== FC ? FC : {
          items: [],
          lastTick: 0
        }
      }
      keepOnly(CC) {
        this.items = this.items.filter(CC);
        for (const FC of [...this.saved.values()].flat()) FC.items = FC.items.filter(CC)
      }
      failed(CC, FC) {
        var zC;
        FC ? null === (zC = this.saved.get(CC)) || void 0 === zC || zC.shift() : this.failedNow = CC
      }
      stopped() {
        this.items = [], this.saved.clear(), this.failedNow = null
      }
    }
    class gG {
      constructor(CC) {
        this.capture = void 0, this.included = !1, this.stops = void 0, this.capture = new cG(CC, IG.c), this.stops = [(0, kC.o)("chatLineShown", (CC => {
          this.add(CC)
        })), (0, kC.o)("chatRemoved", (CC => {
          this.capture.keepOnly((FC => {
            let {
              ids: zC
            } = FC;
            return !zC.includes(CC)
          }))
        }))]
      }
      setIncluded(CC) {
        this.included = CC, CC || this.capture.keepOnly((() => !1))
      }
      add(CC) {
        let {
          serverChatMsgId: FC,
          worldCodeLineId: zC,
          content: IC,
          fromPlayer: wC
        } = CC;
        this.included && this.capture.add((CC => ({
          tn: CC,
          ids: [FC, zC],
          segments: (0, IG.e)(IC, zG.d.shown),
          fromPlayer: wC
        })))
      }
      withChat(CC, FC) {
        const {
          items: zC,
          lastTick: IC
        } = this.capture.takeSaved(CC);
        return (0, IG.l)(FC, zC, IC)
      }
      dispose() {
        for (const CC of this.stops) CC()
      }
    }
    var yG = zC(54921);
    class kG {
      constructor(CC) {
        this.capture = void 0, this.stops = void 0, this.capture = new cG(CC, yG.d);
        const FC = (CC, FC) => {
          this.add({
            type: "hit",
            gC: CC,
            screenPos: null !== FC && void 0 !== FC ? FC : null
          })
        };
        this.stops = [(0, kC.o)("localGunHitmarker", (CC => {
          let {
            gC: zC
          } = CC;
          FC(zC, void 0)
        })), (0, kC.o)("yourAttackHit", (CC => {
          let {
            gC: zC,
            screenPos: IC
          } = CC;
          FC(zC, yw.b.get("isTouchScreen") ? IC : void 0)
        })), (0, kC.o)("sendHitmarker", (CC => {
          let {
            gC: zC,
            screenPos: IC
          } = CC;
          FC(zC, IC)
        })), (0, kC.o)("damagedByOtherPlayer", (CC => {
          let {
            direction: FC
          } = CC;
          this.add({
            type: "damage",
            direction: FC
          })
        }))]
      }
      add(CC) {
        this.capture.add((FC => ({
          tn: FC,
          mark: CC
        })))
      }
      withMarks(CC, FC) {
        const {
          items: zC,
          lastTick: IC
        } = this.capture.takeSaved(CC);
        return (0, yG.i)(FC, zC, IC)
      }
      dispose() {
        for (const CC of this.stops) CC()
      }
    }
    const GG = -2147483648;
    class vG {
      constructor(CC) {
        var FC;
        this.deps = CC, this.state = Fy.d, this.recordingSince = null, this.replayModeOn = !0, this.clipTickPending = !1, this.now = void 0, this.marks = new kG((() => this.state)), this.chat = new gG((() => this.state)), this.captures = [this.marks.capture, this.chat.capture], this.heldOptions = new Map, this.now = null !== (FC = CC.now) && void 0 !== FC ? FC : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var CC, FC, zC;
        return null === (CC = null === (FC = (zC = this.deps).live) || void 0 === FC ? void 0 : FC.call(zC)) || void 0 === CC || CC
      }
      activated(CC) {
        var FC, zC;
        this.live && (this.viewerShown(!0 === (null === (FC = (zC = this.deps).viewerOpen) || void 0 === FC ? void 0 : FC.call(zC))), this.deps.client.recorderSession(CC, (0, sk.c)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var CC, FC;
        this.live && (this.state.recording || !0 !== (null === (CC = (FC = this.deps).viewerOpen) || void 0 === CC ? void 0 : CC.call(FC))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(tC.cd.ToggleRecording)) : this.deps.notify(Xk.d.appCantSave) : this.deps.notify(Xk.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(tC.cd.SaveClip) : this.deps.notify(Xk.d.appCantSave) : this.deps.notify(Xk.d.clippingNotOn)
      }
      viewerShown(CC) {
        this.live && this.deps.client.recorderControl(CC ? tC.cd.ViewerOpened : tC.cd.ViewerClosed)
      }
      setReplayMode(CC) {
        CC !== this.replayModeOn && (this.replayModeOn = CC, this.stopWhereOff())
      }
      stopWhereOff() {
        !this.replayModeOn && this.state.recording && this.live && this.deps.client.recorderControl(tC.cd.ToggleRecording)
      }
      setIncludeChat(CC) {
        this.chat.setIncluded(CC)
      }
      setPrefs(CC, FC) {
        for (const zC of this.captures) zC.setClipSeconds(FC);
        if (this.live) {
          const zC = CC && this.replayModeOn && this.deps.canDownload();
          zC && this.releaseOptions(), this.deps.client.recorderPrefs(zC, FC)
        }
      }
      setAllOptions(CC) {
        var FC;
        this.live && (null === (FC = this.heldOptions) || void 0 === FC || FC.clear(), CC.forEach(((CC, FC) => {
          this.sendOption(FC, CC)
        })))
      }
      setOption(CC, FC) {
        this.live && (this.heldOptions ? this.heldOptions.set(CC, FC) : this.sendOption(CC, FC))
      }
      releaseOptions() {
        const CC = this.heldOptions;
        if (CC) {
          this.heldOptions = null;
          for (const [FC, zC] of CC) this.sendOption(FC, zC)
        }
      }
      sendOption(CC, FC) {
        var zC;
        this.deps.client.recorderOption(CC, void 0 === FC || null === FC ? null : null !== (zC = JSON.stringify(FC)) && void 0 !== zC ? zC : null)
      }
      recordFlyingText(CC, FC, zC, IC) {
        this.live && this.deps.client.recordFlyingText(CC, FC, zC, IC)
      }
      recordPlayerKilled(CC, FC, zC, IC) {
        this.live && this.deps.client.recordPlayerKilled(CC, FC, zC, IC)
      }
      recordKillfeed(CC, FC, zC) {
        this.live && this.deps.client.recordKillfeed(CC, FC, zC)
      }
      tn(CC) {
        for (const zC of this.captures) zC.ran(CC);
        let FC = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, FC = {
            ...FC,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const CC = Math.floor((this.now() - this.recordingSince) / 1e3);
          CC !== FC.seconds && (FC = {
            ...FC,
            seconds: CC
          })
        }
        this.set(FC)
      }
      onEvent(CC) {
        var FC, zC;
        const {
          notify: IC
        } = this.deps, wC = Xk.d;
        switch (CC.what) {
          case tC.bd.RecordingStarted:
            this.recordingSince = this.now(), this.captureStarted(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), IC(wC.recordingStarted), this.stopWhereOff();
            break;
          case tC.bd.RecordingStopped:
            this.stopRecording(), this.captured(tC.md.Recording), this.deps.canDownload() && IC(wC.recordingStopped), this.saveState(tC.md.Recording, "saving");
            break;
          case tC.bd.RecordingDiscarded:
            this.stopRecording(), IC(wC.recordingDiscarded);
            break;
          case tC.bd.RecordingTurnedOff:
            this.stopRecording(), IC(wC.recordingTurnedOff);
            break;
          case tC.bd.LimitReached:
            this.deps.canDownload() && IC(wC.limitReached);
            break;
          case tC.bd.ClipSaved:
            this.captured(tC.md.Clip), this.saveState(tC.md.Clip, "saving");
            break;
          case tC.bd.ClipEmpty:
            IC(wC.clipEmpty);
            break;
          case tC.bd.ClippingNotOn:
            IC(wC.clippingNotOn);
            break;
          case tC.bd.Disallowed:
            IC(wC.disallowed);
            break;
          case tC.bd.ClippingOn:
            this.clipTickPending = !0, this.captureStarted(), this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case tC.bd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case tC.bd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case tC.bd.SaveBusy:
            null === (FC = (zC = this.deps).onSaveState) || void 0 === FC || FC.call(zC, CC.kind, "busy"), IC(wC.saveBusy);
            break;
          case tC.bd.CloseViewerFirst:
            IC(wC.closeViewerFirst)
        }
      }
      fileReady(CC, FC) {
        const zC = this.marks.withMarks(CC, this.chat.withChat(CC, FC));
        if (!this.deps.canDownload()) return this.saveState(CC, "failed"), void this.deps.notify(Xk.d.appCantSave);
        this.deps.download(zC), this.saveState(CC, "done"), this.deps.notify(CC === tC.md.Clip ? Xk.d.clipSaved : Xk.d.recordingSaved)
      }
      failed(CC, FC) {
        for (const zC of this.captures) zC.failed(CC, FC);
        this.saveState(CC, "failed"), this.deps.notify(CC === tC.md.Clip ? Xk.d.clipFailed : Xk.d.recordingFailed)
      }
      dispose() {
        this.marks.dispose(), this.chat.dispose()
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1;
        for (const CC of this.captures) CC.stopped();
        this.set(Fy.d)
      }
      captureStarted() {
        for (const CC of this.captures) CC.started()
      }
      captured(CC) {
        for (const FC of this.captures) FC.took(CC)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(CC, FC) {
        var zC, IC;
        null === (zC = (IC = this.deps).onSaveState) || void 0 === zC || zC.call(IC, CC, FC)
      }
      set(CC) {
        CC !== this.state && (this.state = CC, this.deps.onState(CC))
      }
    }
    const pG = new TextDecoder;

    function nG(CC, FC, zC, IC) {
      switch (FC) {
        case tC.pd.Cleared:
          return 0 === IC ? null : void 0;
        case tC.pd.Text:
          return pG.decode(new Uint8Array(CC.buffer, CC.byteOffset + zC, IC));
        case tC.pd.Int:
          return IC === Int32Array.BYTES_PER_ELEMENT ? CC.getInt32(zC, !0) : void 0;
        case tC.pd.Double:
          return IC === Float64Array.BYTES_PER_ELEMENT ? CC.getFloat64(zC, !0) : void 0;
        default:
          return
      }
    }

    function MG(CC, FC, zC, IC) {
      const wC = [];
      for (let cC = 0; cC < IC; cC++) {
        if (FC + Bg.Ob > zC) return null;
        const IC = CC.getUint16(FC, !0);
        if (FC += Bg.Ob, IC !== tC.Wc) {
          if (FC + IC > zC) return null;
          wC.push(pG.decode(new Uint8Array(CC.buffer, CC.byteOffset + FC, IC))), FC += IC
        } else wC.push(null)
      }
      return FC === zC ? wC : null
    }

    function NG(CC, FC, zC, IC, wC, cC, gC) {
      const yC = cC + gC;
      switch (FC) {
        case tC.rd.FlyingText: {
          const gC = MG(CC, cC, yC, 1);
          return null !== gC && null !== gC[0] ? {
            what: FC,
            vF: zC,
            GF: IC,
            angle: wC,
            contentJson: gC[0]
          } : null
        }
        case tC.rd.PlayerKilled: {
          const IC = MG(CC, cC, yC, 3);
          return IC ? {
            what: FC,
            killstreak: zC,
            dead: IC[0],
            killer: IC[1],
            withItem: IC[2]
          } : null
        }
        case tC.rd.Killfeed: {
          const zC = MG(CC, cC, yC, 7);
          return zC ? {
            what: FC,
            killerId: zC[0],
            killerName: zC[1],
            killerColour: zC[2],
            victimId: zC[3],
            victimName: zC[4],
            victimColour: zC[5],
            withItem: zC[6]
          } : null
        }
        default:
          return null
      }
    }

    function iG(CC, FC) {
      let zC = new DataView(new ArrayBuffer(0)),
        IC = !0;
      const wC = {
        replayFailed: (FC, zC, IC) => {
          CC.replayFailed({
            reason: FC,
            code: zC,
            version: IC
          })
        },
        replayOption: (FC, wC, cC, gC) => {
          const yC = nG(zC, wC, cC, gC);
          void 0 !== yC ? CC.replayOption({
            key: FC,
            value: yC
          }) : IC = !1
        },
        replayUiEvent: (FC, wC, cC, gC, yC, kC) => {
          const GC = NG(zC, FC, wC, cC, gC, yC, kC);
          null !== GC ? CC.replayUiEvent(GC) : IC = !1
        },
        replayFilePart: (zC, wC, cC, gC) => {
          const yC = FC();
          cC + gC > yC.byteLength ? IC = !1 : CC.filePart(zC, wC, new Uint8Array(yC, cC, gC).slice())
        },
        replayFileReady: (FC, zC, IC, wC) => {
          CC.fileReady({
            save: FC,
            kind: zC,
            parts: IC,
            bytes: wC
          })
        },
        recorderEvent: (FC, zC, IC) => {
          CC.recorderEvent({
            what: FC,
            kind: zC,
            save: IC
          })
        },
        replayOpened: (FC, IC, wC) => {
          CC.replayOpened(pG.decode(new Uint8Array(zC.buffer, zC.byteOffset + IC, wC)))
        }
      };
      return (CC, FC, cC, gC) => !(CC < tC.ob.ReplayFailed || CC > tC.ob.RecorderEvent) && (zC = FC, IC = !0, (0, fC.Fe)(CC, FC, cC, gC, wC) && IC)
    }

    function tG(CC, FC) {
      return {
        onReplayEvent: iG(CC, FC)
      }
    }

    function JG(CC) {
      let FC = null;
      const zC = iG(CC, (() => {
        if (null === FC) throw new Error("a recorder event read outside recorderEventReader's call");
        return FC.buffer
      }));
      return (CC, IC) => {
        FC = IC;
        try {
          fG(CC, zC)
        } finally {
          FC = null
        }
      }
    }

    function fG(CC, FC) {
      const zC = CC.slice(),
        IC = new DataView(zC.buffer);
      for (let wC = 0; wC < zC.byteLength;) {
        if (wC + tC.lb > zC.byteLength) throw new Error(`the recorder module's events end mid-head at ${wC}`);
        const CC = IC.getUint32(wC, !0),
          cC = 65535 & CC,
          gC = CC >>> 16,
          yC = wC + tC.lb;
        if (yC + gC > zC.byteLength || !FC(cC, IC, yC, gC)) throw new Error(`the recorder module wrote a malformed event ${cC} (${gC} bytes) at ${wC}`);
        wC = yC + (0, tC.Ae)(gC)
      }
    }
    class UG {
      constructor(CC, FC) {
        this.acks = CC, this.handlers = FC, this.parts = new Map
      }
      onPart(CC, FC, zC) {
        let IC = this.parts.get(CC);
        IC || (IC = [], this.parts.set(CC, IC)), IC[FC] = zC, this.acks.filePartDone(CC, FC)
      }
      onReady(CC) {
        var FC;
        const zC = null !== (FC = this.parts.get(CC.save)) && void 0 !== FC ? FC : [];
        this.parts.delete(CC.save);
        const IC = SG(zC, CC.parts, CC.bytes);
        this.acks.fileDone(CC.save), null === IC ? this.handlers.fileIncomplete(CC.save, CC.kind) : this.handlers.fileReady(CC.save, CC.kind, IC)
      }
      onDiscarded(CC) {
        this.parts.delete(CC)
      }
    }

    function SG(CC, FC, zC) {
      if (CC.length !== FC) return null;
      let IC = 0;
      for (let gC = 0; gC < FC; gC++) {
        if (void 0 === CC[gC]) return null;
        IC += CC[gC].byteLength
      }
      if (IC !== zC) return null;
      if (1 === FC) return CC[0];
      const wC = new Uint8Array(zC);
      let cC = 0;
      for (const gC of CC) wC.set(gC, cC), cC += gC.byteLength;
      return wC
    }

    function PG() {
      return zC.e(86).then((() => zC(65870)))
    }
    class WG {
      constructor(CC) {
        var FC;
        this.deps = CC, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: zC
        } = CC;
        this.recorder = new vG({
          client: zC,
          live: () => {
            var CC;
            return !0 !== (null === (CC = this.viewer) || void 0 === CC ? void 0 : CC.inPlayback)
          },
          viewerOpen: CC.viewerOpen,
          notify: CC.notify,
          download: FC => {
            var zC;
            null === (zC = CC.download) || void 0 === zC || zC.call(CC, FC)
          },
          canDownload: null !== (FC = CC.canDownload) && void 0 !== FC ? FC : () => !0,
          onState: CC.onRecorderState,
          onSaveState: CC.onSaveState
        }), this.parts = new UG(zC, {
          fileReady: (CC, FC, zC) => {
            var IC;
            FC === tC.md.Edited ? null === (IC = this.viewer) || void 0 === IC || IC.saveDone(zC) : this.recorder.fileReady(FC, zC)
          },
          fileIncomplete: (CC, FC) => {
            this.saveFailed(FC, !0)
          }
        });
        let IC = !1;
        const wC = {
          replayFailed: CC => {
            var FC;
            null === (FC = this.viewer) || void 0 === FC || FC.onFailed(CC)
          },
          replayOption: FC => {
            var zC;
            null === (zC = CC.onReplayOption) || void 0 === zC || zC.call(CC, FC)
          },
          replayUiEvent: FC => {
            var zC;
            null === (zC = CC.onReplayUiEvent) || void 0 === zC || zC.call(CC, FC)
          },
          filePart: (CC, FC, zC) => {
            this.parts.onPart(CC, FC, zC)
          },
          fileReady: CC => {
            this.parts.onReady(CC)
          },
          replayOpened: FC => {
            var zC;
            null === (zC = CC.onReplayOpened) || void 0 === zC || zC.call(CC, FC)
          },
          recorderEvent: CC => {
            var FC;
            switch (CC.what) {
              case tC.bd.FileDiscarded:
                this.parts.onDiscarded(CC.save), IC = !0;
                break;
              case tC.bd.SaveFailed:
                this.saveFailed(CC.kind, IC), IC = !1;
                break;
              case tC.bd.SaveBusy:
                if (null !== (FC = this.viewer) && void 0 !== FC && FC.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(CC);
                break;
              default:
                this.recorder.onEvent(CC)
            }
          }
        };
        this.sink = tG(wC, CC.buffer), this.recorderEvents = JG(wC)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var CC;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (CC = this.deps.loadViewer) && void 0 !== CC ? CC : PG)().catch((CC => {
          throw this.viewerChunk = null, CC
        })), this.viewerChunk.then((CC => (this.viewer ??= new CC.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var CC, FC;
            null === (CC = (FC = this.deps).onViewerChange) || void 0 === CC || CC.call(FC)
          }
        }), this.viewer))))
      }
      activated(CC) {
        this.recorder.activated(CC)
      }
      afterFrame(CC) {
        try {
          CC > 0 && this.recorder.tn(CC)
        } finally {
          var FC;
          null === (FC = this.viewer) || void 0 === FC || FC.afterFrame()
        }
      }
      end() {
        var CC;
        this.recorder.dispose(), null === (CC = this.viewer) || void 0 === CC || CC.end()
      }
      saveFailed(CC, FC) {
        var zC;
        CC === tC.md.Edited ? null === (zC = this.viewer) || void 0 === zC || zC.saveFailed(!1) : this.recorder.failed(CC, FC)
      }
    }
    var VG = zC(44704),
      aG = zC(44725),
      HG = zC(8717),
      RG = zC(44940);
    class OG {
      constructor(CC) {
        this.deps = CC, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(CC, FC) {
        if (!this.deps.live() || 0 === CC && 0 === FC) return;
        const zC = (0, hz.q)(0, performance.now()),
          IC = this.deps.dragScale();
        (0, RG.f)((() => {
          (0, hz.t)(tC.Mb.MouseDown, 0, 0, 0, zC), (0, hz.t)(tC.Mb.MouseMove, 0, CC * IC, FC * IC, 0), (0, hz.t)(tC.Mb.MouseUp, 0, 0, 0, zC)
        }))
      }
      move(CC) {
        var FC, zC;
        this.analogue[0] = null !== (FC = null === CC || void 0 === CC ? void 0 : CC.x) && void 0 !== FC ? FC : 0, this.analogue[1] = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.y) && void 0 !== zC ? zC : 0, this.send()
      }
      holdVertical(CC, FC) {
        const zC = "freeCamUp" === CC ? fC.fc.Up : fC.fc.Down;
        this.keys = FC ? this.keys | zC : this.keys & ~zC, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const CC = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== CC && !(0, fC.We)(CC, 0, this.analogue, this.keys)
      }
    }
    var bG = zC(7370),
      xG = zC(1243),
      ZG = zC(119),
      EG = zC(14077),
      QG = zC(39936),
      DG = zC(14005),
      uG = zC(6678);

    function qG() {
      const CC = yw.b.get("clientEscMenuOptions"),
        FC = (0, xG.u)(CC);
      return {
        mouse: (0, ZG.isMobile)() ? FC : CC.mouseSensitivity,
        touch: FC,
        fovPercent: (0, xG.o)(CC)
      }
    }

    function dG() {
      const CC = (0, EG.c)(),
        FC = qG().mouse;
      return FC > 0 ? CC / FC : 1
    }

    function hG() {
      const CC = yw.b.get("clientEscMenuOptions");
      return {
        nametagsHidden: yw.b.get("areNametagsHidden"),
        crouchToggle: CC.crouchIsToggle,
        bhopDisabled: CC.disableBunnyHopping,
        disableBobbing: CC.disableBobbing,
        ezTowering: CC.ezTowering,
        ezBridging: CC.ezBridging,
        showChunkBorders: CC.showChunkBorders,
        touchWalk: !(0, DG.f)(),
        edgeGuard: CC.touchEdgeGuard,
        nametagCutDistance: (0, QG.f)(),
        plainOthers: (0, uG.l)()
      }
    }

    function TG(CC) {
      const FC = () => {
        CC.setSoundPrefs(yw.b.get("soundVolume"), yw.b.get("soundOnFromAd"))
      };
      let zC = null;
      const IC = () => {
        const {
          showFog: FC,
          enableLighting: IC,
          fogChunkDistance: wC,
          chunkFadeIn: cC
        } = yw.b.get("clientEscMenuOptions"), gC = {
          showFog: FC,
          lighting: IC,
          fogChunks: wC,
          chunkFade: cC,
          cellLight: (0, bG.g)("cellLight") ? (0, bG.g)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        zC && (0, tC.oe)(zC) === (0, tC.oe)(gC) && zC.fogChunks === wC || (zC = gC, CC.setEnvPrefs(zC))
      };
      let wC = null;
      const cC = () => {
        const FC = hG();
        (0, gC.Zc)(wC, FC) || (wC = FC, CC.setUiPrefs(FC))
      };
      let yC = null;
      const GC = () => {
        const FC = qG();
        (0, gC.Zc)(yC, FC) || (yC = FC, CC.setLookPrefs(FC))
      };
      FC(), IC(), cC(), GC();
      const vC = [(0, kC.o)("appManagerUpdated|soundVolume", FC), (0, kC.o)("appManagerUpdated|soundOnFromAd", FC), (0, kC.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        IC(), cC(), GC()
      })), (0, kC.o)(DG.b, cC), (0, kC.o)("appManagerUpdated|enabledDebugFeatures", IC), (0, kC.o)("appManagerUpdated|areNametagsHidden", cC), (0, kC.o)("appManagerUpdated|showDistantNametags", cC), (0, xG.y)(GC)];
      return () => {
        for (const CC of vC) CC()
      }
    }
    var BG = zC(44909),
      XG = zC(44915);
    var mG = (0, XG.b)("lend"),
      LG = (0, XG.b)("starting"),
      lG = (0, XG.b)("generation"),
      eG = (0, XG.b)("end");
    class sG {
      constructor(CC) {
        this.deps = CC, Object.defineProperty(this, eG, {
          value: jG
        }), Object.defineProperty(this, mG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, lG, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, BG.e)(this, mG)[mG] || (0, BG.e)(this, LG)[LG]
      }
      async start(CC) {
        if (this.active) return "busy";
        const FC = (0, BG.e)(this, lG)[lG];
        (0, BG.e)(this, LG)[LG] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, BG.e)(this, LG)[LG] = !1
        }
        if (FC !== (0, BG.e)(this, lG)[lG]) return "refused";
        const zC = this.deps.beginSave();
        if (!zC) return "refused";
        const IC = Number(BigInt.asUintN(32, CC)),
          wC = Number(BigInt.asUintN(32, CC >> 32n));
        let cC = "refused";
        return this.deps.recorderCall(((CC, FC) => {
          const gC = zC.editState,
            yC = CC.stage(gC.length);
          0 !== yC ? (new Uint8Array(FC.buffer, yC, gC.length).set(gC), CC.tFC(zC.headLen, IC, wC) && (cC = "sealing")) : cC = "tooLarge"
        }), !0), "sealing" !== cC ? (zC.end(), cC) : ((0, BG.e)(this, mG)[mG] = zC, "sealing")
      }
      beforeRecorderStep() {
        const CC = (0, BG.e)(this, mG)[mG];
        if (!CC) return null;
        let FC = -1,
          zC = 0;
        if (!this.deps.recorderCall((CC => {
            FC = CC.JFC(), FC > 0 && (zC = CC.fFC())
          }))) return (0, BG.e)(this, eG)[eG](CC, "stopped");
        if (FC < 0) return (0, BG.e)(this, eG)[eG](CC, "read");
        if (0 === FC) return null;
        const IC = CC.head(zC, FC);
        let wC = !1;
        if (IC && this.deps.recorderCall(((CC, zC) => {
            const cC = CC.stage(FC);
            0 !== cC && (new Uint8Array(zC.buffer, cC, FC).set(IC), wC = !0)
          }), !0), wC) return null;
        const cC = CC.givenUp();
        this.deps.recorderCall((CC => {
          CC.UFC()
        }));
        const gC = (0, BG.e)(this, eG)[eG](CC, cC ? "givenUp" : "stopped");
        return cC && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), gC
      }
      stop() {
        (0, BG.e)(this, lG)[lG]++;
        const CC = (0, BG.e)(this, mG)[mG];
        CC && (this.deps.recorderCall((CC => {
          CC.UFC()
        })), (0, BG.e)(this, eG)[eG](CC, "stopped"))
      }
    }

    function jG(CC, FC) {
      return (0, BG.e)(this, mG)[mG] = null, CC.end(), FC
    }

    function KG(CC, FC) {
      const zC = new Uint8Array(4),
        IC = new DataView(zC.buffer);
      return IC.setUint8(0, CC ? 1 : 0), IC.setUint16(2, Math.max(0, Math.min(65535, Math.round(FC))), !0), zC
    }

    function YG(CC) {
      return new Uint8Array([CC, 0, 0, 0])
    }

    function rG(CC, FC) {
      const zC = new Uint8Array(8),
        IC = new DataView(zC.buffer);
      return IC.setUint32(0, CC, !0), IC.setUint32(4, FC, !0), zC
    }

    function AG(CC) {
      const FC = new Uint8Array(4);
      return new DataView(FC.buffer).setUint32(0, CC, !0), FC
    }

    function oG(CC) {
      const FC = new TextEncoder,
        zC = FC.encode(CC.game).subarray(0, 65535),
        IC = FC.encode(CC.lobby).subarray(0, 65535),
        wC = new Uint8Array(22 + zC.length + 2 + IC.length),
        cC = new DataView(wC.buffer);
      cC.setFloat64(0, CC.unixMs, !0), cC.setBigUint64(8, BigInt.asUintN(64, CC.session), !0), cC.setUint8(16, CC.lobbyType);
      let gC = 20;
      for (const yC of [zC, IC]) cC.setUint16(gC, yC.length, !0), wC.set(yC, gC + 2), gC += 2 + yC.length;
      return wC
    }

    function Cv(CC) {
      return 16777216 + 314572.8 * Math.max(0, CC)
    }
    let Fv = null;
    async function zv(CC) {
      const FC = CC.loadInFlight();
      if (FC && await FC.catch((() => {})), CC.trapped()) return "trapped";
      if (CC.busy() || (zC = CC.memoryBytes(), IC = CC.clipSeconds(), !(zC > Cv(IC) + 33554432))) return "Kp";
      var zC, IC;
      CC.unload();
      let wC = !1;
      try {
        wC = await CC.load()
      } catch {
        wC = !1
      }
      return wC ? "recycled" : CC.trapped() ? "trapped" : CC.zi() ? "zi" : "failed"
    }
    const Iv = "Replay recording couldn't load, so try again.",
      wv = "Replay recording stopped working, so reload the page to record replays again.",
      cv = new Set([tC.cd.ToggleRecording, tC.cd.SaveClip]);
    let gv = 0;
    const yv = new WeakSet;
    var kv = (0, XG.b)("bindings"),
      Gv = (0, XG.b)("module"),
      vv = (0, XG.b)("memory"),
      pv = (0, XG.b)("trapped"),
      nv = (0, XG.b)("busyAtStep"),
      Mv = (0, XG.b)("zi"),
      Nv = (0, XG.b)("recycleDue"),
      iv = (0, XG.b)("loading"),
      tv = (0, XG.b)("generation"),
      Jv = (0, XG.b)("viewDrawn"),
      fv = (0, XG.b)("refusedByGame"),
      Uv = (0, XG.b)("loadedAhead"),
      Sv = (0, XG.b)("clip"),
      Pv = (0, XG.b)("session"),
      Wv = (0, XG.b)("control"),
      Vv = (0, XG.b)("deferred"),
      av = (0, XG.b)("coreU8"),
      Hv = (0, XG.b)("coreU32"),
      Rv = (0, XG.b)("moduleU8"),
      Ov = (0, XG.b)("edited"),
      bv = (0, XG.b)("sendSession"),
      xv = (0, XG.b)("checkNotInEvents"),
      Zv = (0, XG.b)("clipping"),
      Ev = (0, XG.b)("busy"),
      Qv = (0, XG.b)("useHeldClipping"),
      Dv = (0, XG.b)("loadAhead"),
      uv = (0, XG.b)("reportLoad"),
      qv = (0, XG.b)("unloadOvertaken"),
      dv = (0, XG.b)("dropLoadAhead"),
      hv = (0, XG.b)("use"),
      Tv = (0, XG.b)("ensureLoaded"),
      Bv = (0, XG.b)("loadOnce"),
      Xv = (0, XG.b)("recycleAfterStep"),
      mv = (0, XG.b)("settleRecycle"),
      Lv = (0, XG.b)("load"),
      lv = (0, XG.b)("attach"),
      ev = (0, XG.b)("resendHeld"),
      sv = (0, XG.b)("recycle"),
      jv = (0, XG.b)("send"),
      Kv = (0, XG.b)("unload"),
      Yv = (0, XG.b)("moduleGone"),
      rv = (0, XG.b)("dropModule"),
      Av = (0, XG.b)("coreBytes"),
      ov = (0, XG.b)("coreWords"),
      Cp = (0, XG.b)("moduleBytes"),
      Fp = (0, XG.b)("loadFailed"),
      zp = (0, XG.b)("call"),
      Ip = (0, XG.b)("guard"),
      wp = (0, XG.b)("trapOn");
    class cp {
      constructor(CC) {
        this.deps = CC, Object.defineProperty(this, wp, {
          value: qp
        }), Object.defineProperty(this, Ip, {
          value: Dp
        }), Object.defineProperty(this, zp, {
          value: Qp
        }), Object.defineProperty(this, Fp, {
          value: Ep
        }), Object.defineProperty(this, Cp, {
          value: Zp
        }), Object.defineProperty(this, ov, {
          value: xp
        }), Object.defineProperty(this, Av, {
          value: bp
        }), Object.defineProperty(this, rv, {
          value: Op
        }), Object.defineProperty(this, Yv, {
          value: Rp
        }), Object.defineProperty(this, Kv, {
          value: Hp
        }), Object.defineProperty(this, jv, {
          value: ap
        }), Object.defineProperty(this, sv, {
          value: Vp
        }), Object.defineProperty(this, ev, {
          value: Wp
        }), Object.defineProperty(this, lv, {
          value: Pp
        }), Object.defineProperty(this, Lv, {
          value: Sp
        }), Object.defineProperty(this, mv, {
          value: Up
        }), Object.defineProperty(this, Xv, {
          value: fp
        }), Object.defineProperty(this, Bv, {
          value: Jp
        }), Object.defineProperty(this, Tv, {
          value: tp
        }), Object.defineProperty(this, hv, {
          value: ip
        }), Object.defineProperty(this, dv, {
          value: Np
        }), Object.defineProperty(this, qv, {
          value: Mp
        }), Object.defineProperty(this, uv, {
          value: np
        }), Object.defineProperty(this, Dv, {
          value: pp
        }), Object.defineProperty(this, Qv, {
          value: vp
        }), Object.defineProperty(this, Ev, {
          value: Gp
        }), Object.defineProperty(this, Zv, {
          value: kp
        }), Object.defineProperty(this, xv, {
          value: yp
        }), Object.defineProperty(this, bv, {
          value: gp
        }), Object.defineProperty(this, kv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Gv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, nv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Mv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Nv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, iv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tv, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Jv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, fv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Uv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Sv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Pv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Wv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Vv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, av, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ov, {
          writable: !0,
          value: void 0
        }), (0, BG.e)(this, Ov)[Ov] = new sG({
          ensureLoaded: () => (0, BG.e)(this, Tv)[Tv]("edited"),
          recorderCall: (CC, FC) => {
            FC && (0, BG.e)(this, xv)[xv]("an edited save's stage");
            const zC = (0, BG.e)(this, zp)[zp](((FC, zC) => (CC(FC, zC), !0)));
            return null !== zC && void 0 !== zC && zC
          },
          beginSave: CC.beginSave,
          givenUp: CC.givenUp
        })
      }
      get active() {
        return null !== (0, BG.e)(this, Gv)[Gv]
      }
      get trapped() {
        return (0, BG.e)(this, pv)[pv]
      }
      get busy() {
        return (0, BG.e)(this, nv)[nv]
      }
      get loading() {
        return null !== (0, BG.e)(this, iv)[iv]
      }
      prefetch() {
        (0, BG.e)(this, Mv)[Mv] || (0, BG.e)(this, pv)[pv] || (0, BG.e)(this, Gv)[Gv] || (0, BG.e)(this, iv)[iv] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, BG.e)(this, Jv)[Jv] = !0, (0, BG.e)(this, Qv)[Qv]("clip")
      }
      gateOpened() {
        (0, BG.e)(this, fv)[fv] && (0, BG.e)(this, Qv)[Qv]("gate")
      }
      gateClosed() {
        (0, BG.e)(this, dv)[dv]()
      }
      prefs(CC, FC) {
        (0, BG.e)(this, Sv)[Sv] = {
          on: CC,
          seconds: FC
        }, (0, BG.e)(this, jv)[jv](tC.ad.Prefs, KG(CC, FC)), CC || (0, BG.e)(this, dv)[dv](), (0, BG.e)(this, Qv)[Qv]("clip")
      }
      control(CC) {
        const FC = YG(CC);
        if (cv.has(CC)) {
          if (!(0, BG.e)(this, pv)[pv]) return (0, BG.e)(this, Gv)[Gv] ? void(0, BG.e)(this, jv)[jv](tC.ad.Control, FC) : ((0, BG.e)(this, Wv)[Wv] = FC, void(0, BG.e)(this, hv)[hv]("press"));
          this.deps.failed(wv)
        } else(0, BG.e)(this, Mv)[Mv] || this.deps.coreCommand(tC.ad.Control, FC)
      }
      session(CC) {
        (0, BG.e)(this, Pv)[Pv] = CC, (0, BG.e)(this, bv)[bv](CC)
      }
      filePartDone(CC, FC) {
        (0, BG.e)(this, jv)[jv](tC.ad.FilePartDone, rG(CC, FC))
      }
      fileDone(CC) {
        return (0, BG.e)(this, jv)[jv](tC.ad.FileDone, AG(CC)), (0, BG.e)(this, Xv)[Xv]()
      }
      saveEdited(CC) {
        return (0, BG.e)(this, xv)[xv]("saveEdited"), (0, BG.e)(this, Ov)[Ov].start(CC)
      }
      afterFrame() {
        if (!(0, BG.e)(this, Gv)[Gv]) return;
        "read" === (0, BG.e)(this, Ov)[Ov].beforeRecorderStep() && (0, BG.e)(this, Xv)[Xv]();
        const CC = (0, BG.e)(this, Nv)[Nv];
        (0, BG.e)(this, Nv)[Nv] = null;
        const FC = (0, BG.e)(this, Gv)[Gv],
          zC = (0, BG.e)(this, vv)[vv];
        if (!FC || !zC) return void(null === CC || void 0 === CC || CC.resolve((0, BG.e)(this, pv)[pv] ? "trapped" : "Kp"));
        const {
          core: IC
        } = this.deps, wC = IC.q_(2);
        let cC, gC, yC, kC, GC = 0,
          vC = 0;
        if (0 !== wC) {
          var pC, nC;
          const CC = (0, BG.e)(this, ov)[ov]();
          GC = null !== (pC = CC[wC >>> 2]) && void 0 !== pC ? pC : 0, vC = null !== (nC = CC[1 + (wC >>> 2)]) && void 0 !== nC ? nC : 0
        }
        try {
          if (vC > 0) {
            const CC = FC.feed(vC);
            0 !== CC && (0, BG.e)(this, Cp)[Cp](zC).set((0, BG.e)(this, Av)[Av]().subarray(GC, GC + vC), CC)
          }
          cC = FC.step(), gC = FC.aFC(), yC = FC.HFC(), kC = FC.OFC()
        } catch (NC) {
          if (!(0, BG.e)(this, wp)[wp](NC)) throw null === CC || void 0 === CC || CC.resolve("Kp"), NC;
          return void(null === CC || void 0 === CC || CC.resolve("trapped"))
        }
        if (cC > 0) {
          const CC = IC.x_(2, cC);
          0 !== CC && (0, BG.e)(this, Av)[Av]().set((0, BG.e)(this, Cp)[Cp](zC).subarray(gC, gC + cC), CC)
        }
        if (yC > 0) {
          (0, BG.e)(this, Vv)[Vv] = [];
          try {
            this.deps.events(new Uint8Array(zC.buffer, kC, yC), zC)
          } catch (NC) {
            throw null === CC || void 0 === CC || CC.resolve("Kp"), NC
          } finally {
            const CC = (0, BG.e)(this, Vv)[Vv];
            (0, BG.e)(this, Vv)[Vv] = null;
            for (const [FC, zC] of CC)(0, BG.e)(this, jv)[jv](FC, zC)
          }
        }
        const MC = (0, BG.e)(this, Ev)[Ev]();
        if (!(0, BG.e)(this, Zv)[Zv]() && !MC) return (0, BG.e)(this, Kv)[Kv](), void(null === CC || void 0 === CC || CC.resolve("Kp"));
        MC !== (0, BG.e)(this, nv)[nv] && null !== (0, BG.e)(this, Gv)[Gv] && ((0, BG.e)(this, nv)[nv] = MC, this.deps.busyOrModuleChanged()), null === CC || void 0 === CC || CC.resolve((0, BG.e)(this, sv)[sv]())
      }
      dispose() {
        (0, BG.e)(this, Mv)[Mv] = !0, (0, BG.e)(this, Kv)[Kv]()
      }
    }

    function gp(CC) {
      (0, BG.e)(this, jv)[jv](tC.ad.Session, oG({
        ...CC,
        unixMs: this.deps.unixNow()
      }))
    }

    function yp(CC) {
      false
    }

    function kp() {
      var CC, FC;
      return null !== (CC = null === (FC = (0, BG.e)(this, Sv)[Sv]) || void 0 === FC ? void 0 : FC.on) && void 0 !== CC && CC
    }

    function Gp() {
      const CC = (0, BG.e)(this, Gv)[Gv];
      let FC = !0;
      if (CC) try {
        FC = CC.busy()
      } catch (zC) {
        if (!(0, BG.e)(this, wp)[wp](zC)) throw zC
      }
      return FC || (0, BG.e)(this, Ov)[Ov].active
    }

    function vp(CC) {
      (0, BG.e)(this, Zv)[Zv]() && ((0, BG.e)(this, Jv)[Jv] ? (0, BG.e)(this, hv)[hv](CC) : (0, BG.e)(this, Dv)[Dv]())
    }

    function pp() {
      if ((0, BG.e)(this, Uv)[Uv] || (0, BG.e)(this, Mv)[Mv] || (0, BG.e)(this, pv)[pv] || (0, BG.e)(this, Gv)[Gv] || (0, BG.e)(this, iv)[iv] || !this.deps.loadsAhead()) return;
      (0, BG.e)(this, Uv)[Uv] = !0;
      const CC = (0, BG.e)(this, tv)[tv],
        FC = ++gv,
        zC = performance.now();
      this.deps.load().then((IC => {
        (0, BG.e)(this, uv)[uv](IC, "clip", "loading", zC), CC !== (0, BG.e)(this, tv)[tv] && (0, BG.e)(this, qv)[qv](FC)
      }), (CC => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", CC)
      }))
    }

    function np(CC, FC, zC, IC) {
      try {
        const wC = CC.PFC();
        if ("object" !== typeof wC || null === wC || yv.has(wC)) return;
        yv.add(wC), this.deps.loaded(FC, zC, performance.now() - IC)
      } catch (wC) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", wC)
      }
    }

    function Mp(CC) {
      CC === gv && this.deps.unload()
    }

    function Np() {
      !(0, BG.e)(this, Uv)[Uv] || (0, BG.e)(this, Gv)[Gv] || (0, BG.e)(this, iv)[iv] || (0, BG.e)(this, Kv)[Kv]()
    }
    async function ip(CC) {
      if (!(0, BG.e)(this, Mv)[Mv]) return this.deps.allowed() ? void await (0, BG.e)(this, Tv)[Tv](CC) : ((0, BG.e)(this, Wv)[Wv] = null, void((0, BG.e)(this, fv)[fv] = !0));
      (0, BG.e)(this, Wv)[Wv] = null
    }

    function tp(CC) {
      return (0, BG.e)(this, pv)[pv] || (0, BG.e)(this, Mv)[Mv] ? Promise.resolve(!1) : (0, BG.e)(this, Gv)[Gv] ? Promise.resolve(!0) : ((0, BG.e)(this, fv)[fv] = !1, (0, BG.e)(this, iv)[iv] ??= (0, BG.e)(this, Bv)[Bv](CC), (0, BG.e)(this, iv)[iv])
    }
    async function Jp(CC) {
      let FC = !1;
      try {
        return FC = await (0, BG.e)(this, Lv)[Lv](CC), FC
      } finally {
        FC || ((0, BG.e)(this, Wv)[Wv] = null), (0, BG.e)(this, iv)[iv] = null
      }
    }

    function fp() {
      if (!(0, BG.e)(this, Gv)[Gv]) return Promise.resolve((0, BG.e)(this, pv)[pv] ? "trapped" : "Kp");
      if (!(0, BG.e)(this, Nv)[Nv]) {
        let CC = () => {};
        const FC = new Promise((FC => {
          CC = FC
        }));
        (0, BG.e)(this, Nv)[Nv] = {
          promise: FC,
          resolve: CC
        }
      }
      return (0, BG.e)(this, Nv)[Nv].promise
    }

    function Up(CC) {
      const FC = (0, BG.e)(this, Nv)[Nv];
      (0, BG.e)(this, Nv)[Nv] = null, null === FC || void 0 === FC || FC.resolve(CC)
    }
    async function Sp(CC) {
      let FC = (0, BG.e)(this, kv)[kv];
      if (!FC) {
        const zC = (0, BG.e)(this, tv)[tv],
          wC = ++gv,
          cC = (0, BG.e)(this, Jv)[Jv] ? "in_game" : "loading",
          gC = performance.now();
        try {
          FC = await this.deps.load()
        } catch (IC) {
          return zC === (0, BG.e)(this, tv)[tv] && await (0, BG.e)(this, Fp)[Fp](IC), !1
        }
        if ((0, BG.e)(this, uv)[uv](FC, CC, cC, gC), zC !== (0, BG.e)(this, tv)[tv]) return (0, BG.e)(this, qv)[qv](wC), !1;
        const yC = FC,
          kC = (0, BG.e)(this, Ip)[Ip]((() => yC.e_()));
        if (void 0 === kC) return !1;
        const GC = this.deps.core.Y_();
        if (kC !== GC) return await (0, BG.e)(this, Fp)[Fp](new Error(`recorder port version ${kC}, the core's ${GC}`)), !1;
        (0, BG.e)(this, kv)[kv] = FC
      }
      const zC = FC;
      try {
        if (!(0, BG.e)(this, Ip)[Ip]((() => ((0, BG.e)(this, Gv)[Gv] = new zC.VFC, (0, BG.e)(this, vv)[vv] = zC.PFC(), !0)))) return !1;
        (0, BG.e)(this, ev)[ev]();
        const CC = (0, BG.e)(this, Wv)[Wv];
        return (0, BG.e)(this, Wv)[Wv] = null, CC && (0, BG.e)(this, jv)[jv](tC.ad.Control, CC), (0, BG.e)(this, lv)[lv]()
      } catch (IC) {
        return (0, BG.e)(this, Kv)[Kv](), await (0, BG.e)(this, Fp)[Fp](IC), !1
      }
    }

    function Pp() {
      return this.deps.core.Q_(0), 1 === this.deps.core.Q_(1) || ((0, BG.e)(this, Kv)[Kv](), this.deps.failed(Iv), !1)
    }

    function Wp() {
      (0, BG.e)(this, Sv)[Sv] && (0, BG.e)(this, jv)[jv](tC.ad.Prefs, KG((0, BG.e)(this, Sv)[Sv].on, (0, BG.e)(this, Sv)[Sv].seconds)), (0, BG.e)(this, Pv)[Pv] && (0, BG.e)(this, bv)[bv]((0, BG.e)(this, Pv)[Pv])
    }

    function Vp() {
      return CC = {
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var CC, FC;
          return null !== (CC = null === (FC = (0, BG.e)(this, Sv)[Sv]) || void 0 === FC ? void 0 : FC.seconds) && void 0 !== CC ? CC : 0
        },
        trapped: () => (0, BG.e)(this, pv)[pv],
        busy: () => (0, BG.e)(this, Ev)[Ev](),
        loadInFlight: () => (0, BG.e)(this, iv)[iv],
        zi: () => (0, BG.e)(this, Mv)[Mv],
        unload: () => {
          (0, BG.e)(this, Kv)[Kv]()
        },
        load: () => (0, BG.e)(this, Tv)[Tv]("recycle")
      }, Fv ??= zv(CC).finally((() => {
        Fv = null
      })), Fv;
      var CC
    }

    function ap(CC, FC) {
      (0, BG.e)(this, Vv)[Vv] ? (0, BG.e)(this, Vv)[Vv].push([CC, FC]): (0, BG.e)(this, zp)[zp](((zC, IC) => {
        const wC = zC.WFC(FC.length);
        0 !== wC && (new Uint8Array(IC.buffer, wC, FC.length).set(FC), zC.command(CC, FC.length))
      }))
    }

    function Hp() {
      (0, BG.e)(this, tv)[tv]++, (0, BG.e)(this, Uv)[Uv] = !1, (0, BG.e)(this, mv)[mv]("Kp"), (0, BG.e)(this, Ov)[Ov].stop(), this.deps.core.Q_(0), (0, BG.e)(this, rv)[rv](), (0, BG.e)(this, pv)[pv] || ((0, BG.e)(this, kv)[kv] = null, this.deps.unload()), (0, BG.e)(this, Yv)[Yv]()
    }

    function Rp() {
      (0, BG.e)(this, nv)[nv] = !1, this.deps.busyOrModuleChanged()
    }

    function Op() {
      (0, BG.e)(this, zp)[zp]((CC => {
        CC.free()
      })), (0, BG.e)(this, Gv)[Gv] = null, (0, BG.e)(this, vv)[vv] = null, (0, BG.e)(this, Rv)[Rv] = null
    }

    function bp() {
      var CC;
      const FC = this.deps.coreBuffer();
      return (null === (CC = (0, BG.e)(this, av)[av]) || void 0 === CC ? void 0 : CC.buffer) !== FC && ((0, BG.e)(this, av)[av] = new Uint8Array(FC)), (0, BG.e)(this, av)[av]
    }

    function xp() {
      var CC;
      const FC = this.deps.coreBuffer();
      return (null === (CC = (0, BG.e)(this, Hv)[Hv]) || void 0 === CC ? void 0 : CC.buffer) !== FC && ((0, BG.e)(this, Hv)[Hv] = new Uint32Array(FC, 0, FC.byteLength >>> 2)), (0, BG.e)(this, Hv)[Hv]
    }

    function Zp(CC) {
      var FC;
      const zC = CC.buffer;
      return (null === (FC = (0, BG.e)(this, Rv)[Rv]) || void 0 === FC ? void 0 : FC.buffer) !== zC && ((0, BG.e)(this, Rv)[Rv] = new Uint8Array(zC)), (0, BG.e)(this, Rv)[Rv]
    }
    async function Ep(CC) {
      await this.deps.staleOr(CC, (() => {
        this.deps.failed(Iv)
      }))
    }

    function Qp(CC) {
      const FC = (0, BG.e)(this, Gv)[Gv],
        zC = (0, BG.e)(this, vv)[vv];
      if (FC && zC) return (0, BG.e)(this, Ip)[Ip]((() => CC(FC, zC)))
    }

    function Dp(CC) {
      if (!(0, BG.e)(this, pv)[pv]) try {
        return CC()
      } catch (FC) {
        if (!(0, BG.e)(this, wp)[wp](FC)) throw FC;
        return
      }
    }

    function qp(CC) {
      return CC instanceof WebAssembly.RuntimeError && ((0, BG.e)(this, pv)[pv] = !0, (0, BG.e)(this, Gv)[Gv] = null, (0, BG.e)(this, vv)[vv] = null, (0, BG.e)(this, Rv)[Rv] = null, (0, BG.e)(this, kv)[kv] = null, (0, BG.e)(this, Wv)[Wv] = null, (0, BG.e)(this, Yv)[Yv](), (0, BG.e)(this, mv)[mv]("trapped"), this.deps.core.Q_(0), (0, BG.e)(this, Ov)[Ov].stop(), this.deps.crash(this.deps.markTrapped(CC)), this.deps.failed(wv), !0)
    }
    var dp = zC(54923);
    const hp = new Map([
      ["skyblock", () => zC.e(70).then((() => zC(65967)))]
    ]);

    function Tp(CC) {
      const FC = hp.get(CC);
      return FC ? FC().then((() => {
        const FC = (0, dp.e)(CC);
        if (!FC) throw new Error(`${CC}'s replay hook module registered no hook`);
        return FC
      })) : null
    }
    class Bp {
      constructor(CC) {
        this.deps = CC, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(CC) {
        if (this.pending.clear(), CC === this.game && null !== this.hook) return void(this.all = !0);
        const FC = ++this.generation;
        this.game = CC, this.hook = null, this.all = !1;
        const zC = this.deps.loadHook(CC);
        null === zC || void 0 === zC || zC.then((CC => {
          FC === this.generation && (this.hook = CC, this.all = !0)
        }), (CC => {
          FC === this.generation && this.deps.onError(CC)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(CC) {
        null === this.hook || this.all || this.pending.set(CC, !0)
      }
      entityInfoChanged(CC) {
        null === this.hook || this.all || this.pending.has(CC) || this.pending.set(CC, !1)
      }
      flush(CC) {
        const {
          hook: FC
        } = this;
        if (null === FC || !CC || !this.all && 0 === this.pending.size) return;
        const zC = this.deps.cmd();
        if (null === zC) return;
        const {
          api: IC
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: CC,
            count: FC
          } = Eg(IC, this.ids);
          this.ids = CC;
          for (let zC = 0; zC < FC; zC++) this.pending.set(CC[zC], !0)
        }
        const wC = this.ids = Qg(this.ids, this.pending.size);
        let cC = 0;
        for (const GC of this.pending.keys()) wC[cC++] = GC;
        const gC = [],
          yC = Dg(IC, wC, cC, ((CC, FC) => {
            null !== FC && gC.push({
              serverId: CC,
              info: FC,
              spawned: !0 === this.pending.get(CC)
            })
          }));
        if (yC) {
          this.pending.clear();
          for (const {
              serverId: CC,
              info: IC,
              spawned: wC
            }
            of gC) try {
            FC(IC, {
              setFacingTolerance: FC => {
                null === FC && wC || Cg(zC, CC, FC) || this.pending.set(CC, wC)
              }
            })
          } catch (kC) {
            this.deps.onError(kC)
          }
        }
      }
    }
    var Xp = (0, XG.b)("bindings"),
      mp = (0, XG.b)("module"),
      Lp = (0, XG.b)("memory"),
      lp = (0, XG.b)("trapped"),
      ep = (0, XG.b)("generation"),
      sp = (0, XG.b)("loading"),
      jp = (0, XG.b)("lend"),
      Kp = (0, XG.b)("givenUp"),
      Yp = (0, XG.b)("afterSave"),
      rp = (0, XG.b)("opens"),
      Ap = (0, XG.b)("saveAskedAt"),
      op = (0, XG.b)("unload"),
      Cn = (0, XG.b)("dropModule"),
      Fn = (0, XG.b)("loadFailed"),
      zn = (0, XG.b)("saveReadsBody"),
      In = (0, XG.b)("command"),
      wn = (0, XG.b)("call"),
      cn = (0, XG.b)("guard"),
      gn = (0, XG.b)("trapOn");
    class yn {
      constructor(CC) {
        this.deps = CC, Object.defineProperty(this, gn, {
          value: tn
        }), Object.defineProperty(this, cn, {
          value: Nn
        }), Object.defineProperty(this, wn, {
          value: Mn
        }), Object.defineProperty(this, In, {
          value: nn
        }), Object.defineProperty(this, zn, {
          get: pn,
          set: void 0
        }), Object.defineProperty(this, Fn, {
          value: vn
        }), Object.defineProperty(this, Cn, {
          value: Gn
        }), Object.defineProperty(this, op, {
          value: kn
        }), Object.defineProperty(this, Xp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Lp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lp, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ep, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, sp, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, jp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Kp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Yp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rp, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Ap, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, BG.e)(this, mp)[mp] && null === (0, BG.e)(this, Yp)[Yp]
      }
      async open(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, BG.e)(this, lp)[lp]) return tC.id.ModuleTrap;
        let IC = (0, BG.e)(this, Xp)[Xp];
        if (!IC) {
          const CC = (0, BG.e)(this, ep)[ep];
          (0, BG.e)(this, sp)[sp]++;
          try {
            IC = await this.deps.load()
          } catch (cC) {
            return (0, BG.e)(this, sp)[sp]--, CC !== (0, BG.e)(this, ep)[ep] ? "stopped" : (0, BG.e)(this, Fn)[Fn](cC, FC)
          }
          if ((0, BG.e)(this, sp)[sp]--, CC !== (0, BG.e)(this, ep)[ep]) return (0, BG.e)(this, Xp)[Xp] || 0 !== (0, BG.e)(this, sp)[sp] || (0, BG.e)(this, lp)[lp] || this.deps.unload(), "stopped";
          if ((0, BG.e)(this, lp)[lp]) return tC.id.ModuleTrap;
          const zC = IC.e_(),
            wC = this.deps.core.Y_();
          if (zC !== wC) return (0, BG.e)(this, Fn)[Fn](new Error(`replay port version ${zC}, the core's ${wC}`), FC);
          (0, BG.e)(this, Xp)[Xp] = IC
        }
        if (!(0, BG.e)(this, mp)[mp]) {
          const CC = IC;
          if (!(0, BG.e)(this, cn)[cn]((() => {
              (0, BG.e)(this, mp)[mp] = new CC.bFC, (0, BG.e)(this, Lp)[Lp] = CC.ZFC()
            }))) return tC.id.ModuleTrap
        }
        let wC = !1;
        return (0, BG.e)(this, wn)[wn](((FC, IC) => {
          null !== (0, BG.e)(this, Yp)[Yp] && FC.step(0, 0);
          const cC = FC.stage(CC.length);
          0 !== cC && (new Uint8Array(IC.buffer, cC, CC.length).set(CC), FC.open(), null !== zC && FC.EFC(zC), (0, BG.e)(this, Kp)[Kp] = (0, BG.e)(this, jp)[jp], (0, BG.e)(this, Yp)[Yp] = null, (0, BG.e)(this, rp)[rp]++, wC = !0)
        })) ? wC ? "opening" : tC.id.TooLarge : tC.id.ModuleTrap
      }
      beforeFrame(CC) {
        const FC = (0, BG.e)(this, mp)[mp],
          zC = (0, BG.e)(this, Lp)[Lp];
        if (!FC || !zC || null !== (0, BG.e)(this, Yp)[Yp]) return;
        const {
          core: IC
        } = this.deps, wC = IC.L_(CC);
        if (wC < 0) return;
        const cC = Math.floor(wC);
        let gC, yC;
        try {
          gC = FC.step(cC, wC - cC), yC = FC.aFC()
        } catch (GC) {
          return void(0, BG.e)(this, gn)[gn](GC)
        }
        const kC = IC.x_(1, gC);
        if (0 === kC) {
          const CC = (0, BG.e)(this, wn)[wn]((CC => {
            CC.close()
          }));
          if (!CC) return;
          return (0, BG.e)(this, zn)[zn] ? (0, BG.e)(this, Yp)[Yp] = "drop" : (0, BG.e)(this, Cn)[Cn](), void IC.m_(tC.id.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), kC, gC).set(new Uint8Array(zC.buffer, yC, gC))
      }
      follow(CC) {
        (0, BG.e)(this, In)[In]((FC => {
          FC.EFC(CC)
        }))
      }
      play() {
        (0, BG.e)(this, In)[In]((CC => {
          CC.play()
        }))
      }
      pause() {
        (0, BG.e)(this, In)[In]((CC => {
          CC.pause()
        }))
      }
      seek(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, BG.e)(this, In)[In]((zC => {
          zC.seek(CC, FC)
        }))
      }
      setMark(CC, FC) {
        return (0, BG.e)(this, In)[In]((zC => {
          zC.QFC(CC, FC)
        }))
      }
      addKeyframe(CC, FC) {
        return (0, BG.e)(this, In)[In]((zC => {
          zC.DFC(CC[0], CC[1], CC[2], FC[0], FC[1], FC[2])
        }))
      }
      setKeyframe(CC, FC) {
        return (0, BG.e)(this, In)[In]((zC => {
          zC.uFC(CC, FC)
        }))
      }
      moveKeyframe(CC, FC) {
        return (0, BG.e)(this, In)[In]((zC => {
          zC.qFC(CC, FC)
        }))
      }
      deleteKeyframes(CC, FC) {
        return (0, BG.e)(this, In)[In]((zC => {
          zC.dFC(CC, FC)
        }))
      }
      crop(CC, FC) {
        return null === (0, BG.e)(this, jp)[jp] && (0, BG.e)(this, In)[In]((zC => {
          zC.crop(CC, FC)
        }))
      }
      beginSave() {
        const CC = (0, BG.e)(this, Ap)[Ap];
        if ((0, BG.e)(this, Ap)[Ap] = null, null !== CC && CC !== (0, BG.e)(this, rp)[rp]) return null;
        let FC = 0,
          zC = null;
        if ((0, BG.e)(this, wn)[wn](((CC, IC) => {
            FC = CC.save(), 0 !== FC && (zC = new Uint8Array(IC.buffer, CC.hFC(), CC.TFC()).slice())
          })), 0 === FC || !zC) return null;
        const IC = {
          headLen: FC,
          editState: zC,
          givenUp: () => (0, BG.e)(this, Kp)[Kp] === IC,
          head: (CC, FC) => {
            if ((0, BG.e)(this, jp)[jp] !== IC || !(0, BG.e)(this, zn)[zn]) return null;
            let zC = null;
            return (0, BG.e)(this, wn)[wn](((IC, wC) => {
              const cC = IC.BFC();
              0 !== cC && CC >= 0 && FC >= 0 && CC + FC <= cC && (zC = new Uint8Array(wC.buffer, IC.XFC() + CC, FC))
            })), zC
          },
          end: () => {
            if ((0, BG.e)(this, jp)[jp] !== IC) return;
            (0, BG.e)(this, jp)[jp] = null, (0, BG.e)(this, Kp)[Kp] = null, (0, BG.e)(this, wn)[wn]((CC => {
              CC.mFC()
            }));
            const CC = (0, BG.e)(this, Yp)[Yp];
            (0, BG.e)(this, Yp)[Yp] = null, "unload" === CC ? (0, BG.e)(this, op)[op]() : "drop" === CC && (0, BG.e)(this, Cn)[Cn]()
          }
        };
        return (0, BG.e)(this, jp)[jp] = IC, IC
      }
      askSave() {
        (0, BG.e)(this, Ap)[Ap] = (0, BG.e)(this, rp)[rp]
      }
      setSpeed(CC) {
        (0, BG.e)(this, In)[In]((FC => {
          FC.LFC(CC)
        }))
      }
      setCameraMode(CC) {
        (0, BG.e)(this, In)[In]((FC => {
          FC.lFC(CC)
        }))
      }
      close() {
        (0, BG.e)(this, In)[In]((CC => {
          CC.close()
        }))
      }
      stop() {
        (0, BG.e)(this, ep)[ep]++, (0, BG.e)(this, zn)[zn] && ((0, BG.e)(this, wn)[wn]((CC => {
          CC.close()
        })), (0, BG.e)(this, mp)[mp]) ? (0, BG.e)(this, Yp)[Yp] = "unload" : (0, BG.e)(this, op)[op]()
      }
    }

    function kn() {
      (0, BG.e)(this, Cn)[Cn](), (0, BG.e)(this, lp)[lp] || ((0, BG.e)(this, Xp)[Xp] = null, this.deps.unload())
    }

    function Gn() {
      (0, BG.e)(this, wn)[wn]((CC => {
        CC.free()
      })), (0, BG.e)(this, mp)[mp] = null, (0, BG.e)(this, Lp)[Lp] = null
    }
    async function vn(CC, FC) {
      return await this.deps.staleOr(CC, (() => {}), {
        beforeReload: FC
      }) ? "reloading" : tC.id.ModuleLoad
    }

    function pn() {
      return null !== (0, BG.e)(this, jp)[jp] && (0, BG.e)(this, Kp)[Kp] !== (0, BG.e)(this, jp)[jp]
    }

    function nn(CC) {
      return null === (0, BG.e)(this, Yp)[Yp] && (0, BG.e)(this, wn)[wn](CC)
    }

    function Mn(CC) {
      const FC = (0, BG.e)(this, mp)[mp],
        zC = (0, BG.e)(this, Lp)[Lp];
      return !(!FC || !zC) && (0, BG.e)(this, cn)[cn]((() => {
        CC(FC, zC)
      }))
    }

    function Nn(CC) {
      if ((0, BG.e)(this, lp)[lp]) return !1;
      try {
        return CC(), !0
      } catch (FC) {
        return (0, BG.e)(this, gn)[gn](FC), !1
      }
    }

    function tn(CC) {
      if (!(CC instanceof WebAssembly.RuntimeError)) throw CC;
      (0, BG.e)(this, lp)[lp] = !0, (0, BG.e)(this, mp)[mp] = null, (0, BG.e)(this, Lp)[Lp] = null, (0, BG.e)(this, Xp)[Xp] = null, this.deps.crash(this.deps.markTrapped(CC)), this.deps.core.m_(tC.id.ModuleTrap)
    }
    var Jn = zC(10415),
      fn = zC(45106);
    const Un = "[bloxd-wasm-client]";

    function Sn(CC, FC) {
      var zC, IC;
      const wC = Bg.Kb[FC.key];
      if (void 0 === wC) return;
      let cC = null !== (zC = FC.value) && void 0 !== zC ? zC : JSON.parse(JSON.stringify(null !== (IC = Jn.d[wC]) && void 0 !== IC ? IC : null));
      if (null !== FC.value && FC.key < Bg.qc.Environment && "string" === typeof cC) try {
        cC = JSON.parse(cC)
      } catch (gC) {
        return void console.warn(`${Un} a replay's ${wC} isn't JSON`, gC)
      }
      CC.applyNewClientOptions({
        [wC]: cC
      })
    }
    const Pn = String(GG);

    function Wn(CC) {
      return null === CC || CC === Pn ? void 0 : CC
    }

    function Vn(CC) {
      var FC, zC, IC, wC, cC, gC, yC;
      switch (CC.what) {
        case tC.rd.FlyingText: {
          let FC;
          try {
            FC = JSON.parse(CC.contentJson)
          } catch (GC) {
            return void console.warn(`${Un} a replay's flying text isn't JSON`, GC)
          }
          kC.k.sp("forceFlyingMiddleMessage", {
            content: FC,
            GF: CC.GF,
            angle: CC.angle,
            vF: CC.vF
          });
          break
        }
        case tC.rd.PlayerKilled:
          (0, fn.i)({
            kind: "killed",
            body: {
              deadEId: null !== (FC = Wn(CC.dead)) && void 0 !== FC ? FC : "",
              killerEId: Wn(CC.killer),
              withItem: null !== (zC = CC.withItem) && void 0 !== zC ? zC : "",
              killstreak: CC.killstreak
            }
          });
          break;
        case tC.rd.Killfeed:
          (0, fn.i)({
            kind: "custom",
            body: {
              killer: {
                eId: Wn(CC.killerId),
                name: null !== (IC = CC.killerName) && void 0 !== IC ? IC : void 0,
                colour: null !== (wC = CC.killerColour) && void 0 !== wC ? wC : void 0
              },
              victim: {
                eId: Wn(CC.victimId),
                name: null !== (cC = CC.victimName) && void 0 !== cC ? cC : void 0,
                colour: null !== (gC = CC.victimColour) && void 0 !== gC ? gC : void 0
              },
              withItem: null !== (yC = CC.withItem) && void 0 !== yC ? yC : ""
            }
          })
      }
    }
    const an = "[bloxd-wasm-client]";

    function Hn(CC) {
      if (void 0 === CC || null === CC || "" === CC) return null;
      const FC = Number(CC);
      return Number.isInteger(FC) && FC > GG && FC <= 2147483647 ? FC : null
    }

    function Rn(CC) {
      return {
        id: Hn(CC.eId),
        name: "string" === typeof CC.name ? CC.name : null,
        colour: "string" === typeof CC.colour ? CC.colour : null
      }
    }

    function On(CC) {
      const FC = (0, aG.j)(Bg.Lc.PlayerKilled, (FC => {
          var zC, IC;
          const wC = (0, VG.k)(FC);
          if (!(0, VG.c)(wC)) return;
          const {
            deadEId: cC,
            killerEId: gC,
            withItem: yC,
            killstreak: kC
          } = wC;
          CC.recordPlayerKilled(null !== (zC = Hn(cC)) && void 0 !== zC ? zC : GG, null !== (IC = Hn(gC)) && void 0 !== IC ? IC : GG, "number" === typeof kC ? kC : 0, "string" === typeof yC ? yC : "")
        })),
        zC = (0, aG.j)(Bg.Lc.CustomKillfeed, (FC => {
          const zC = (0, VG.k)(FC);
          if (!(0, VG.c)(zC) || !(0, VG.c)(zC.killer) || !(0, VG.c)(zC.victim)) return;
          const {
            killer: IC,
            victim: wC,
            withItem: cC
          } = zC;
          CC.recordKillfeed(Rn(IC), Rn(wC), "string" === typeof cC ? cC : null)
        }));
      return () => {
        FC(), zC()
      }
    }

    function bn(CC, FC) {
      const zC = Bg.Kb,
        IC = zC.map(((zC, IC) => FC.subscribe(zC, (FC => {
          CC.setOption(IC, FC)
        }))));
      return {
        sendAll() {
          CC.setAllOptions(zC.map((CC => FC.get(CC))))
        },
        stop() {
          for (const CC of IC) CC()
        }
      }
    }

    function xn(CC) {
      let FC = null;
      const zC = () => {
        const {
          enableReplayMode: zC,
          enableClipping: IC,
          clipDurationSeconds: wC,
          includeReplayChat: cC
        } = yw.b.get("clientEscMenuOptions"), gC = `${zC}:${IC}:${wC}`;
        gC !== FC && (FC = gC, CC.recorder.setReplayMode(zC), CC.recorder.setPrefs(IC, wC)), CC.recorder.setIncludeChat(cC)
      };
      return zC(), (0, kC.o)("appManagerUpdated|clientEscMenuOptions", zC)
    }

    function Zn(CC) {
      return !0 === CC.get("canRecordReplays")
    }

    function En(CC) {
      return !1 === CC.get("canRecordReplays")
    }
    const Qn = "replayModule",
      Dn = "recorderModule",
      un = 64 << 20;
    async function qn(CC) {
      const FC = await CC.loadViewer();
      return FC.inPlayback || (0, Iy.J)().leaveGame(null), FC
    }

    function dn(CC, FC, zC) {
      return function() {
        return CC.isStopped ? zC : FC(...arguments)
      }
    }
    const hn = {
      open: () => Promise.reject(new Error(Xk.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Tn() {
      return zC.e(92).then((() => zC(65947)))
    }

    function Bn(CC) {
      (0, Xk.h)({
        text: CC,
        type: "Error"
      })
    }
    class Xn {
      constructor(CC) {
        this.deps = CC, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: FC,
          api: IC,
          core: wC
        } = CC, cC = () => CC.memory().buffer, yC = () => FC.isStopped ? null : FC.rings.cmd, kC = dn(FC, ((CC, FC) => wC.x_(CC, FC)), 0), GC = () => wC.Y_();
        let vC = null;
        this.replay = new yn({
          core: {
            L_: dn(FC, (CC => wC.L_(CC)), -1),
            x_: kC,
            Y_: GC,
            m_: dn(FC, (CC => {
              wC.m_(CC)
            }), void 0)
          },
          coreBuffer: cC,
          load: async () => (vC = await zC.e(93).then((() => zC(65956))), vC.loadReplayModule()),
          unload: () => {
            var CC;
            null === (CC = vC) || void 0 === CC || CC.unloadReplayModule()
          },
          markTrapped: CC => vC ? vC.markReplayTrapped(CC) : new Error(String(CC)),
          staleOr: (FC, zC, IC) => CC.staleOr(Qn, FC, zC, IC),
          crash: FC => {
            CC.reportFault(Qn, FC)
          }
        });
        let pC = null;
        const nC = () => {
          var CC, FC;
          return null !== (CC = null === (FC = pC) || void 0 === FC ? void 0 : FC.recorderMemoryBytes()) && void 0 !== CC ? CC : 0
        };
        this.recorder = new cp({
          core: {
            Q_: dn(FC, (CC => wC.Q_(CC)), 0),
            q_: dn(FC, (CC => wC.q_(CC)), 0),
            x_: kC,
            Y_: GC
          },
          coreCommand: (CC, FC) => {
            var zC, IC;
            return null !== (zC = null === (IC = yC()) || void 0 === IC ? void 0 : IC.writeCmd(CC, 0, FC)) && void 0 !== zC && zC
          },
          coreBuffer: cC,
          load: async () => (pC = await Tn(), pC.loadRecorderModule()),
          prefetch: () => {
            Tn().then((CC => CC.prefetchRecorderModule())).catch((CC => {
              console.warn(`${an} the recorder module didn't prefetch, so a save loads it:`, CC)
            }))
          },
          unload: () => {
            var CC;
            null === (CC = pC) || void 0 === CC || CC.unloadRecorderModule()
          },
          markTrapped: CC => pC ? pC.markRecorderTrapped(CC) : new Error(String(CC)),
          memoryBytes: nC,
          staleOr: (FC, zC) => CC.staleOr(Dn, FC, zC),
          crash: FC => {
            CC.reportFault(Dn, FC)
          },
          allowed: () => Zn(CC.options),
          loadsAhead: () => !En(CC.options) && (0, lk.c)(),
          loaded: (CC, FC, zC) => {
            (0, hk.X)({
              cause: CC,
              phase: FC,
              ms: zC
            })
          },
          failed: CC => {
            this.runtime.recorder.stopped(), Bn(CC)
          },
          events: (CC, FC) => {
            this.runtime.recorderEvents(CC, FC)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Bn,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            iC()
          }
        });
        const MC = new FG({
          core: {
            nCC: dn(FC, (CC => wC.nCC(CC)), 0),
            T_: dn(FC, (() => {
              wC.T_()
            }), void 0),
            XN: dn(FC, (() => wC.XN()), 0),
            l_: dn(FC, (() => wC.l_()), 0)
          },
          buffer: cC,
          apiView: () => IC.apiView,
          cmd: yC,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Bp({
          api: IC,
          cmd: yC,
          loadHook: Tp,
          onError: CC => {
            console.warn(`${an} the recorded game's replay hooks:`, CC)
          }
        });
        let NC = null;
        const iC = () => {
            var CC;
            const FC = (0, ek.g)(tC.recorder.current, this.recorder.busy, nC()),
              zC = null !== (CC = null === FC || void 0 === FC ? void 0 : FC.recState) && void 0 !== CC ? CC : null;
            zC !== NC && (NC = zC, (0, Lk.Y)())
          },
          tC = new WG({
            client: MC,
            buffer: cC,
            setHoldDraws: CC => {
              FC.setHoldDraws(CC)
            },
            notify: Xk.h,
            onRecorderState: () => {
              var CC;
              null === (CC = (0, ek.o)()) || void 0 === CC || CC.recorderChanged(), iC()
            },
            onViewerChange: () => {
              var CC;
              null === (CC = (0, ek.o)()) || void 0 === CC || CC.viewerChanged()
            },
            onReplayOption: FC => {
              Sn(CC.options, FC)
            },
            onReplayUiEvent: Vn,
            onReplayOpened: FC => {
              this.entityHooks.opened((0, gC.Ab)(FC)), CC.replayShaderPack(FC)
            },
            meshPending: () => {
              var CC, zC;
              return null !== (CC = null === (zC = FC.lastHeader) || void 0 === zC ? void 0 : zC.renderPending) && void 0 !== CC ? CC : 0
            },
            viewerOpen: mk.b,
            download: CC => {
              (0, Tk.f)(CC)
            },
            canDownload: Tk.e
          });
        this.runtime = tC, IC.replay = tC.sink, (0, ek.B)(tC, {
          memoryBytes: nC,
          busy: () => this.recorder.busy
        });
        const JC = new OG({
          live: () => {
            var CC;
            return !FC.isStopped && !0 === (null === (CC = tC.currentViewer) || void 0 === CC ? void 0 : CC.inPlayback)
          },
          cmd: yC,
          dragScale: dG
        });
        var fC, UC, SC;
        this.freecam = JC, (0, ek.y)(JC), this.recordedOptions = bn(tC.recorder, CC.options), this.stops = [(0, Iy.m)((CC => {
          JC.flush();
          try {
            this.replay.beforeFrame(CC)
          } catch (FC) {
            this.deps.reportFault("replayFrame", FC)
          }
        })), (0, Iy.A)(((CC, FC) => {
          try {
            this.recorder.afterFrame(), FC && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (zC) {
            this.deps.reportFault("recorderFrame", zC)
          }
          try {
            tC.afterFrame(CC)
          } catch (zC) {
            this.deps.reportFault("replayRuntime", zC)
          }
        })), xn(tC), (fC = CC.options, UC = () => {
          this.recorder.gateOpened()
        }, SC = () => {
          this.recorder.gateClosed()
        }, fC.subscribe("canRecordReplays", (() => {
          Zn(fC) ? UC() : En(fC) && SC()
        }))), () => {
          this.recordedOptions.stop()
        }, On(tC.recorder), (0, HG.h)((CC => {
          let {
            action: FC,
            down: zC
          } = CC;
          var IC;
          zC && (null === (IC = (0, ek.o)()) || void 0 === IC || IC.keyDown(FC))
        }))];
        const PC = () => {
          const CC = tC.currentViewer;
          return !0 === (null === CC || void 0 === CC ? void 0 : CC.isOpen) ? CC : null
        };
        (0, Bk.g)({
          open: (CC, FC) => this.open(CC, FC),
          replayKey: () => {
            var CC, FC;
            return null !== (CC = null === (FC = PC()) || void 0 === FC ? void 0 : FC.id) && void 0 !== CC ? CC : null
          },
          maxBytes: un,
          saveRefusal: () => {
            var CC, FC;
            return null !== (CC = null === (FC = PC()) || void 0 === FC ? void 0 : FC.saveRefusal) && void 0 !== CC ? CC : null
          },
          encode: () => {
            var CC, FC;
            return null !== (CC = null === (FC = PC()) || void 0 === FC ? void 0 : FC.save()) && void 0 !== CC ? CC : Promise.resolve(null)
          },
          fileHandle: () => {
            var CC, FC;
            return null !== (CC = null === (FC = tC.currentViewer) || void 0 === FC ? void 0 : FC.fileHandle) && void 0 !== CC ? CC : null
          },
          markSaved: (CC, FC) => {
            var zC;
            null === (zC = tC.currentViewer) || void 0 === zC || zC.markSaved(CC, FC)
          }
        })
      }
      netEvent(CC) {
        if ("connection" === CC.type)
          if (CC.phase === tC.S.Activated) {
            this.activeConn = CC.conn;
            const FC = this.deps.sessionInfo(CC.conn);
            null !== FC && (this.runtime.activated({
              lobbyType: (0, EC.o)(FC.lobbyName),
              gameNameWithVariation: FC.gameNameWithVariation,
              lobbyName: FC.lobbyName
            }), this.recordedOptions.sendAll())
          } else CC.phase !== tC.S.Left && CC.phase !== tC.S.Closed || CC.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const CC of this.stops) CC();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, ek.t)() === this.runtime && (0, ek.B)(null), (0, ek.q)() === this.freecam && (0, ek.y)(null), (0, Bk.g)(hn), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(CC, FC) {
        const {
          running: zC
        } = this.deps;
        if (zC.isStopped) throw new Error(Xk.d.coreStopped.text);
        if (CC.byteLength > un) throw new Error(Xk.d.cantOpen.text);
        const IC = performance.now();
        let wC;
        try {
          wC = await qn(this.runtime)
        } catch (cC) {
          throw console.warn(`${an} the replay viewer didn't load`, cC), new Error(Xk.d.viewerLoadFailed.text)
        }
        if (zC.isStopped) throw new Error(Xk.d.coreStopped.text);
        await wC.open(CC, FC), (0, hk.Z)(performance.now() - IC)
      }
    }
    var mn = zC(42356),
      Ln = zC(42428),
      en = zC(44970),
      sn = zC(45062),
      jn = zC(4229),
      Kn = zC(44995);
    class Yn extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class rn extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${en.d} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function An(CC) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const FC = URL.createObjectURL(new Blob([CC], {
        type: "text/javascript"
      }));
      let zC;
      try {
        zC = new Worker(FC)
      } catch (IC) {
        throw URL.revokeObjectURL(FC), IC
      }
      return {
        worker: zC,
        stop: () => {
          zC.terminate(), URL.revokeObjectURL(FC)
        }
      }
    }
    const CM = new class {
        constructor() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : An;
          this.start = CC, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(CC, FC) {
          return new Promise(((zC, IC) => {
            let wC;
            try {
              var cC;
              wC = null !== (cC = this.running) && void 0 !== cC ? cC : this.started()
            } catch (kC) {
              return void IC(kC)
            }
            const gC = this.nextJob++;
            this.jobs.set(gC, {
              resolve: zC,
              reject: IC
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const yC = CC.slice();
            wC.worker.postMessage({
              job: gC,
              png: yC.buffer,
              maxSide: FC
            }, [yC.buffer])
          }))
        }
        started() {
          const CC = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return CC.worker.onmessage = CC => {
            this.answered(CC.data)
          }, CC.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, CC.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = CC, CC
        }
        answered(CC) {
          const FC = null !== CC && void 0 !== CC ? CC : {},
            zC = "number" === typeof FC.job ? this.jobs.get(FC.job) : void 0;
          if (void 0 === zC) return;
          this.jobs.delete(FC.job);
          const {
            width: IC,
            height: wC,
            texels: cC
          } = FC;
          "number" === typeof IC && "number" === typeof wC && cC instanceof Uint8Array && cC.length === IC * wC && IC > 0 ? zC.resolve({
            texels: cC,
            width: IC,
            height: wC
          }) : zC.reject(new Error("string" === typeof FC.error ? FC.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(CC) {
          const FC = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const zC = [...this.jobs.values()];
          this.jobs.clear();
          for (const IC of zC) IC.reject(null !== CC && void 0 !== CC ? CC : new Error("the R8 texels worker stopped"));
          null === FC || void 0 === FC || FC.stop()
        }
      },
      FM = {
        takes: en.C,
        decode: (CC, FC) => CM.decode(CC, FC),
        register: CC => {
          let {
            texels: FC,
            width: zC,
            height: IC
          } = CC;
          return (0, en.x)(FC, zC, IC)
        }
      },
      zM = new Set;
    async function IM(CC, FC, zC, IC) {
      let wC;
      try {
        wC = await IC.decode(CC, zC)
      } catch (gC) {
        return wM(FC, gC), null
      }
      const cC = IC.register(wC);
      return null === cC ? (wM(FC, new Error("the renderer no longer takes R8 texels")), null) : {
        id: cC,
        width: wC.width,
        height: wC.height
      }
    }

    function wM(CC, FC) {
      const zC = FC instanceof Error ? FC.message : String(FC);
      !zM.has(zC) && zM.size < 4 && (zM.add(zC), console.warn(`skyTexels: ${CC} didn't decode to R8 texels; the stars load as bitmaps`, FC))
    }
    const cM = [1e3, 3e3, 9e3];
    class gM {
      constructor(CC) {
        this.host = CC, this.sets = new Map, this.table = [], this.generation = 0, this.zi = !1
      }
      onEvent(CC) {
        const FC = kM(CC);
        FC && !this.zi && (FC.release !== tC.Fd && this.release(FC.release), FC.want !== tC.Fd && this.want(FC.want))
      }
      reset(CC) {
        if (!this.zi) {
          for (const [CC, FC] of this.sets) "ready" === FC.state && this.releaseAll(FC.distinct), this.sets.delete(CC);
          this.table = CC, this.generation++
        }
      }
      dispose() {
        if (this.zi) return;
        this.zi = !0, this.generation++, this.table = [];
        const CC = [...this.sets.values()];
        this.sets.clear();
        let FC = null;
        for (const IC of CC)
          for (const CC of "ready" === IC.state ? IC.distinct : []) try {
            this.host.lK(CC)
          } catch (zC) {
            FC ??= {
              error: zC
            }
          }
        if (FC) throw FC.error
      }
      isReady(CC) {
        var FC;
        return "ready" === (null === (FC = this.sets.get(CC)) || void 0 === FC ? void 0 : FC.state)
      }
      want(CC) {
        const FC = this.sets.get(CC);
        if ("loading" === (null === FC || void 0 === FC ? void 0 : FC.state)) return FC.wanted = !0, void this.capAnswer(CC, FC);
        if ("ready" === (null === FC || void 0 === FC ? void 0 : FC.state)) return void this.host.sendReady(GM(CC, FC.images, FC.size));
        const zC = this.table[CC];
        if (!zC || 1 !== zC.urls.length && zC.urls.length !== Bg.Gc.CubeFaces) return this.host.sendReady(vM(CC)), void this.host.onLoadFailed(CC, "", new Error(`no image set ${CC}`));
        const IC = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(CC, IC), this.load(CC, zC, IC, this.generation, 0), this.capAnswer(CC, IC)
      }
      capAnswer(CC, FC) {
        this.host.wait(4e3, (() => {
          this.sets.get(CC) === FC && FC.wanted && this.host.sendReady(vM(CC))
        }))
      }
      load(CC, FC, zC, IC, wC) {
        const cC = [...new Set(FC.urls)];
        Promise.allSettled(cC.map((CC => this.host.loadImage(CC, FC)))).then((gC => {
          const yC = gC.flatMap((CC => "fulfilled" === CC.status ? [CC.value] : [])),
            kC = IC === this.generation && this.sets.get(CC) === zC,
            GC = gC.findIndex((CC => "rejected" === CC.status));
          if (!kC || !zC.wanted) return this.zi ? void this.releaseAfterDispose(yC.map(yM)) : (this.releaseAll(yC.map(yM)), void(kC && this.sets.delete(CC)));
          GC < 0 ? this.loaded(CC, FC, cC, yC) : (this.releaseAll(yC.map(yM)), this.host.sendReady(vM(CC)), wC < cM.length ? this.host.wait(cM[wC], (() => {
            IC === this.generation && this.sets.get(CC) === zC && (zC.wanted ? this.load(CC, FC, zC, IC, wC + 1) : this.sets.delete(CC))
          })) : (this.sets.delete(CC), this.host.onLoadFailed(CC, cC[GC], gC[GC].reason)))
        }))
      }
      loaded(CC, FC, zC, IC) {
        const [wC] = IC, cC = [wC.width, wC.height], gC = IC.every((CC => CC.width === cC[0] && CC.height === cC[1])), yC = FC.urls.length === Bg.Gc.CubeFaces;
        if (!gC || cC[0] <= 0 || cC[1] <= 0 || cC[0] > 65535 || cC[1] > 65535 || yC && cC[0] !== cC[1]) {
          this.releaseAll(IC.map(yM)), this.sets.delete(CC), this.host.sendReady(vM(CC));
          const zC = IC.map((CC => `${CC.width}x${CC.height}`));
          return void this.host.onLoadFailed(CC, FC.urls[0], new Error(`set ${CC}'s images can't make its texture: ${zC.join(", ")}`))
        }
        const kC = FC.urls.map((CC => IC[zC.indexOf(CC)].id)),
          GC = IC.map(yM);
        this.sets.set(CC, {
          state: "ready",
          images: kC,
          distinct: GC,
          size: cC
        }), this.host.sendReady(GM(CC, kC, cC))
      }
      release(CC) {
        const FC = this.sets.get(CC);
        "loading" === (null === FC || void 0 === FC ? void 0 : FC.state) ? FC.wanted = !1: "ready" === (null === FC || void 0 === FC ? void 0 : FC.state) && (this.releaseAll(FC.distinct), this.sets.delete(CC))
      }
      releaseAll(CC) {
        for (const FC of CC) this.host.lK(FC)
      }
      releaseAfterDispose(CC) {
        for (const FC of CC) try {
          this.host.lK(FC)
        } catch {}
      }
    }

    function yM(CC) {
      return CC.id
    }

    function kM(CC) {
      if (CC.byteLength !== tC.Bd) return null;
      const FC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      return {
        want: FC.getUint16(0, !0),
        release: FC.getUint16(2, !0)
      }
    }

    function GM(CC, FC, zC) {
      const IC = new Uint8Array(Bg.Gc.SkyImagesReadyBytes),
        wC = new DataView(IC.buffer);
      return wC.setUint16(0, CC, !0), wC.setUint16(2, FC.length, !0), wC.setUint16(4, zC[0], !0), wC.setUint16(6, zC[1], !0), FC.slice(0, Bg.Gc.CubeFaces).forEach(((CC, FC) => {
        wC.setUint32(8 + 4 * FC, CC, !0)
      })), IC
    }

    function vM(CC) {
      const FC = new Uint8Array(Bg.Gc.SkyImagesReadyBytes),
        zC = new DataView(FC.buffer);
      return zC.setUint16(0, CC, !0), zC.setUint16(2, Bg.Gc.Failed, !0), FC
    }
    const pM = new class {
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
      request(CC, FC) {
        let {
          downloads: zC = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((IC, wC) => {
          const cC = {
              resolve: IC,
              reject: wC
            },
            gC = this.byKey.get(CC);
          if (void 0 !== gC) {
            var yC;
            const FC = gC.request,
              IC = zC && (null !== (yC = this.olderByKey.get(CC)) && void 0 !== yC ? yC : 0) >= 1;
            if ("waiting" === gC.state || "running" === gC.state || IC) return gC.request = cC, void(null === FC || void 0 === FC || FC.reject(new Yn));
            gC.request = null, gC.older = !0, this.countOlder(CC, 1), null === FC || void 0 === FC || FC.reject(new Yn)
          }
          const kC = {
            key: CC,
            state: "waiting",
            make: FC,
            request: cC,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(CC, kC), this.waiting.push(kC), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(CC) {
        let FC;
        CC.state = "running", this.inSlots.add(CC), CC.slotTimer = setTimeout((() => {
          CC.slotTimer = null, CC.state = "overdue", this.freeOverdueSlots()
        }), Kn.d), CC.abandonTimer = setTimeout((() => {
          CC.abandonTimer = null, this.leave(CC), CC.state = "abandoned";
          const FC = CC.request;
          CC.request = null, null === FC || void 0 === FC || FC.reject(new rn), this.freeOverdueSlots()
        }), en.d);
        try {
          FC = CC.make()
        } catch (zC) {
          FC = Promise.reject(zC)
        }
        FC.then((FC => {
          this.settle(CC, FC, null)
        }), (FC => {
          this.settle(CC, null, FC)
        }))
      }
      leave(CC) {
        this.inSlots.delete(CC), "hung" === CC.state && this.hung--
      }
      countOlder(CC, FC) {
        var zC;
        const IC = (null !== (zC = this.olderByKey.get(CC)) && void 0 !== zC ? zC : 0) + FC;
        IC > 0 ? this.olderByKey.set(CC, IC) : this.olderByKey.delete(CC)
      }
      freeOverdueSlots() {
        for (const CC of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === CC.state && (this.inSlots.delete(CC), CC.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(CC, FC, zC) {
        for (const cC of [CC.slotTimer, CC.abandonTimer]) null !== cC && clearTimeout(cC);
        CC.slotTimer = null, CC.abandonTimer = null, this.leave(CC), CC.older && this.countOlder(CC.key, -1);
        const IC = this.byKey.get(CC.key);
        IC === CC && this.byKey.delete(CC.key);
        const wC = CC.request;
        if (CC.request = null, null === FC) null === wC || void 0 === wC || wC.reject(zC);
        else if (null !== wC) wC.resolve(FC);
        else if (void 0 !== IC && IC !== CC && null !== IC.request) {
          const zC = IC.request;
          IC.request = null, "waiting" === IC.state && (this.waiting.splice(this.waiting.indexOf(IC), 1), this.byKey.delete(CC.key)), zC.resolve(FC)
        } else FC.close();
        this.freeOverdueSlots()
      }
    };
    async function nM(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FM;
      const {
        orientation: IC
      } = FC;
      let wC, cC;
      try {
        wC = await (0, jn.y)(CC)
      } catch (yC) {
        throw new en.g("fetch", CC, {
          cause: yC
        })
      }
      if (!0 === FC.r8 && "none" === IC && zC.takes()) {
        const FC = await IM(wC, CC, 1024, zC);
        if (null !== FC) return FC
      }
      try {
        cC = await pM.request({}, (() => NM(wC, IC)))
      } catch (yC) {
        throw new en.g("decode", CC, {
          cause: yC
        })
      }
      const gC = wC.byteLength <= cC.width * cC.height * 4 ? wC : null;
      return {
        id: (0, en.v)(cC, null !== gC && void 0 !== gC ? gC : new Uint8Array(0), MM(gC, CC, IC), CC),
        width: cC.width,
        height: cC.height
      }
    }

    function MM(CC, FC, zC) {
      const IC = {};
      return () => pM.request(IC, (async () => NM(null !== CC && void 0 !== CC ? CC : await (0, jn.y)(FC), zC)), {
        downloads: null === CC
      })
    }
    async function NM(CC, FC) {
      const zC = new Blob([CC.slice()]);
      let IC = await createImageBitmap(zC, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: FC
      });
      const wC = 1024 / Math.max(IC.width, IC.height);
      if (wC < 1) {
        const CC = IC;
        try {
          IC = await createImageBitmap(CC, {
            resizeWidth: Math.max(1, Math.round(CC.width * wC)),
            resizeHeight: Math.max(1, Math.round(CC.height * wC)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          CC.close()
        }
      }
      return IC
    }
    var iM = zC(3244),
      tM = zC(39618),
      JM = (zC(1046), zC(6803));
    const fM = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function UM(CC) {
      return CC.map((CC => CC.replace(fM, "/textures/skyBoxes/$1/1024/$2")))
    }
    const SM = iM.e.length,
      PM = new Set([...iM.e, "earth"]);

    function WM(CC) {
      const FC = [],
        zC = [],
        IC = (CC, IC) => {
          if ("custom" === IC.type) {
            zC.push({
              id: CC,
              kind: Bg.Gc.KindCustom,
              set: FC.length,
              earth: null
            });
            const wC = [IC.px, IC.py, IC.pz, IC.nx, IC.ny, IC.nz];
            FC.push({
              urls: UM(wC),
              orientation: "none"
            })
          } else zC.push({
            id: CC,
            kind: Bg.Gc.KindEarth,
            set: 0,
            earth: IC
          })
        };
      iM.e.forEach(((FC, zC) => {
        var wC;
        IC(zC, null !== (wC = VM(CC[FC])) && void 0 !== wC ? wC : tM.j[FC])
      }));
      const wC = VM(CC.earth);
      "earth" === (null === wC || void 0 === wC ? void 0 : wC.type) && IC(SM, wC);
      const cC = new TextEncoder,
        gC = [],
        yC = [];
      for (const [MC, NC] of Object.entries(CC)) {
        const CC = PM.has(MC) ? null : VM(NC);
        if (null === CC) continue;
        const FC = cC.encode(MC);
        FC.length > 255 ? yC.push(`Ignoring texture pack skybox ${MC}, whose name is over 255 bytes`) : gC.length === Bg.Gc.MaxAdded ? yC.push(`Ignoring texture pack skybox ${MC}, past the ${Bg.Gc.MaxAdded} skies a pack can add`) : (gC.push(FC), IC(Bg.Gc.AddedId, CC))
      }
      const kC = FC.length;
      FC.push({
        urls: tM.f.map((CC => tM.g + CC)),
        orientation: "none",
        r8: !0
      }), FC.push({
        urls: [tM.h],
        orientation: "flipY"
      }), FC.push({
        urls: [tM.b],
        orientation: "flipY"
      });
      const GC = Bg.Gc.SkyTableHeaderBytes + zC.length * Bg.Gc.SkyTableEntryBytes,
        vC = new Uint8Array(GC + gC.reduce(((CC, FC) => CC + 1 + FC.length), 0)),
        pC = new DataView(vC.buffer);
      pC.setUint16(0, kC, !0), pC.setUint16(2, kC + 1, !0), pC.setUint16(4, kC + 2, !0), pC.setUint16(6, zC.length, !0), zC.forEach(((CC, FC) => {
        const zC = Bg.Gc.SkyTableHeaderBytes + FC * Bg.Gc.SkyTableEntryBytes;
        pC.setUint16(zC, CC.id, !0), pC.setUint8(zC + 2, CC.kind);
        const IC = zC + 4;
        CC.earth ? bM(CC.earth, pC, IC) : pC.setUint16(IC, CC.set, !0)
      }));
      let nC = GC;
      for (const MC of gC) vC[nC] = MC.length, vC.set(MC, nC + 1), nC += 1 + MC.length;
      return {
        payload: vC,
        sets: FC,
        leftOut: yC
      }
    }

    function VM(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const FC = CC;
      if ("earth" === FC.type) return CC;
      return "custom" === FC.type && ["px", "py", "pz", "nx", "ny", "nz"].every((CC => {
        const zC = FC[CC];
        return "string" === typeof zC && zC.length > 0
      })) ? CC : null
    }
    const aM = [
        ["inclination", Bg.J.Inclination],
        ["turbidity", Bg.J.Turbidity],
        ["luminance", Bg.J.Luminance],
        ["rayleigh", Bg.J.Rayleigh],
        ["mieCoefficient", Bg.J.MieCoefficient],
        ["mieDirectionalG", Bg.J.MieDirectionalG],
        ["distance", Bg.J.Distance],
        ["azimuth", Bg.J.Azimuth]
      ],
      HM = [
        ["sunPosition", Bg.J.SunPosition, Bg.J.SunPositionAt],
        ["up", Bg.J.Up, Bg.J.UpAt],
        ["vertexTint", Bg.J.VertexTint, Bg.J.VertexTintAt]
      ],
      RM = [
        ["xCameraOffset", Bg.J.CameraOffsetX],
        ["yCameraOffset", Bg.J.CameraOffsetY],
        ["zCameraOffset", Bg.J.CameraOffsetZ]
      ],
      OM = [
        ["useSunPosition", Bg.J.UseSunPosition],
        ["dithering", Bg.J.Dithering],
        ["infiniteDistance", Bg.J.InfiniteDistance]
      ];

    function bM(CC, FC, zC) {
      const IC = CC;
      let wC = 0,
        cC = 0;
      for (const [gC, yC] of aM) {
        const CC = IC[gC];
        "number" === typeof CC && Number.isFinite(CC) && (FC.setFloat32(zC + 4 * yC, CC, !0), wC |= 1 << yC)
      }
      for (const [gC, yC, kC] of HM) {
        const CC = IC[gC];
        Array.isArray(CC) && 3 === CC.length && CC.every((CC => "number" === typeof CC && Number.isFinite(CC))) && (CC.forEach(((CC, IC) => {
          FC.setFloat32(zC + kC + 4 * IC, CC, !0)
        })), wC |= yC)
      }
      RM.forEach(((CC, cC) => {
        let [gC, yC] = CC;
        const kC = IC[gC];
        "number" === typeof kC && Number.isFinite(kC) && (FC.setFloat32(zC + Bg.J.CameraOffsetAt + 4 * cC, kC, !0), wC |= yC)
      }));
      for (const [gC, yC] of OM) {
        const CC = IC[gC];
        null !== CC && void 0 !== CC && (wC |= yC, CC && (cC |= yC >>> 14))
      }
      FC.setUint32(zC + Bg.J.PresentAt, wC, !0), FC.setUint8(zC + Bg.J.FlagsAt, cC)
    }

    function xM(CC, FC, zC) {
      const IC = new EM({
        writeCmd: CC,
        warn: FC,
        followPack: ZM(zC, FC)
      });
      return IC.start(), IC
    }

    function ZM(CC, FC) {
      return zC => {
        let IC = () => {};
        const wC = CC((CC => {
          IC(), IC = () => {}, null !== CC ? IC = CC.subscribe((CC => {
            zC(QM(CC.pack, null === CC.gameSource ? "player" : "customGame", FC))
          })) : zC(null)
        }));
        return () => {
          wC(), IC()
        }
      }
    }
    class EM {
      constructor(CC) {
        var FC, zC, IC;
        this.host = CC, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.zi = !1, this.wait = null !== (FC = CC.wait) && void 0 !== FC ? FC : (CC, FC) => {
          setTimeout(FC, CC)
        }, this.loader = new gM({
          loadImage: null !== (zC = CC.loadImage) && void 0 !== zC ? zC : nM,
          lK: null !== (IC = CC.lK) && void 0 !== IC ? IC : en.A,
          sendReady: CC => {
            this.queue.push({
              kind: Bg.Gc.SkyImagesReady,
              payload: CC
            })
          },
          onLoadFailed: (FC, zC, IC) => {
            CC.warn(`sky image set ${FC} (${zC}) didn't load: the last sky stays`, IC)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(sn.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((CC => {
          this.write(null !== CC && void 0 !== CC ? CC : {})
        }))
      }
      onEvent(CC) {
        this.loader.onEvent(CC)
      }
      drain() {
        if (0 === this.queue.length) return;
        let CC = 0;
        for (; CC < this.queue.length && this.host.writeCmd(this.queue[CC].kind, 0, this.queue[CC].payload);) CC++;
        CC > 0 && this.queue.splice(0, CC)
      }
      dispose() {
        this.zi = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(CC) {
        if (this.zi) return;
        const FC = WM(CC);
        if (!(this.written && (zC = this.written, IC = FC, zC.payload.length === IC.payload.length && zC.payload.every(((CC, FC) => CC === IC.payload[FC])) && zC.sets.length === IC.sets.length && zC.sets.every(((CC, FC) => {
            const zC = IC.sets[FC];
            return CC.orientation === zC.orientation && CC.urls.length === zC.urls.length && CC.urls.every(((CC, FC) => CC === zC.urls[FC]))
          }))))) {
          var zC, IC;
          for (const CC of FC.leftOut) this.host.warn(CC, null);
          this.written = FC, this.loader.reset(FC.sets), this.queue = this.queue.filter((CC => CC.kind !== Bg.Gc.SkyImagesReady)), this.queue.push({
            kind: Bg.Gc.SkyTable,
            payload: FC.payload
          })
        }
      }
    }

    function QM(CC, FC, zC) {
      if ("object" !== typeof CC || null === CC) return null;
      const IC = CC.skyBoxes;
      return "object" !== typeof IC || null === IC ? null : "player" === FC ? IC : Object.fromEntries(Object.entries(IC).filter((CC => {
        let [FC, IC] = CC;
        return !!qM(IC) || (zC(`Ignoring texture pack skybox ${FC}, whose faces are not all data URLs`, null), !1)
      })))
    }
    const DM = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;

    function uM(CC) {
      var FC, zC, IC;
      return "string" !== typeof CC ? null : null !== (FC = null === (zC = DM.exec(CC)) || void 0 === zC || null === (IC = zC.groups) || void 0 === IC ? void 0 : IC.base64) && void 0 !== FC ? FC : null
    }

    function qM(CC) {
      return "object" === typeof CC && null !== CC && ("earth" === CC.type || Object.entries(CC).every((CC => {
        let [FC, zC] = CC;
        return "type" === FC || ("" === (IC = zC) || null !== uM(IC));
        var IC
      })))
    }
    var dM = zC(4795);

    function hM(CC, FC) {
      return 1e3 / CC >= .85 * FC
    }

    function TM(CC) {
      return null !== CC && CC >= 48
    }

    function BM(CC) {
      return 1e3 / (TM(CC) ? CC : 60)
    }
    const XM = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function mM(CC, FC) {
      let {
        busyMs: zC,
        frameMs: IC
      } = CC;
      if (zC / FC < .9) return null;
      const wC = IC - zC;
      return zC / IC >= .85 || wC < 3 ? "main_saturated" : wC < FC + 2 ? "main_partial" : null
    }

    function LM(CC, FC) {
      let {
        busyMs: zC,
        frameMs: IC
      } = CC;
      return zC / FC <= .6 || IC - zC >= FC + 6 ? "downstream" : "unclear"
    }

    function lM(CC) {
      let {
        frameMs: FC,
        refreshHz: zC,
        windowRefreshHz: IC,
        slowFrames: wC
      } = CC;
      if (null === FC) return "unknown";
      const cC = TM(zC);
      if (cC && hM(FC, zC)) return "cap";
      if (!cC && hM(FC, 48)) return "unknown";
      const gC = BM(zC);
      var yC;
      if (cC && zC > 60 && hM(FC, 60)) return null === wC ? XM.unclear : XM[null !== (yC = mM(wC, gC)) && void 0 !== yC ? yC : LM(wC, gC)];
      if (null === wC) return "unknown";
      const kC = mM(wC, gC);
      if (null !== kC) return kC;
      const GC = cC ? null : null !== zC && void 0 !== zC ? zC : IC;
      return null !== GC && !TM(IC) && hM(FC, GC) ? "throttled" : LM(wC, gC)
    }
    var eM = zC(1707),
      sM = zC(2525),
      jM = zC(1757);
    const KM = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };

    function YM(CC) {
      const {
        count: FC,
        durationMs: zC,
        scriptMs: IC,
        foregroundMs: wC
      } = CC;
      return wC < 5e3 ? KM : {
        perMin: 6e4 * FC / wC,
        timeShare: Math.min(1, zC / wC),
        scriptShare: Math.min(1, IC / wC)
      }
    }
    class rM {
      constructor() {
        var CC, FC;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (CC = null === (FC = PerformanceObserver.supportedEntryTypes) || void 0 === FC ? void 0 : FC.includes("long-animation-frame")) && void 0 !== CC && CC, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new sM.g
      }
      start(CC) {
        this.supported && (this.worst = eM.thisPageLoadSampled ? new jM.c(CC, (CC => {
          let {
            values: FC,
            context: zC
          } = CC;
          (0, eM.logClientMeasurement)(jM.b, FC, zC)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((CC => {
          this.onEntries(CC.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const CC = performance.now();
          var FC;
          document.hidden ? (this.closeVisibleSpan(CC), this.closeWorstFrameWindow(), null === (FC = this.worst) || void 0 === FC || FC.flush()) : this.visibleSinceMs = CC
        }), {
          capture: !0
        }))
      }
      markFrame(CC) {
        this.blockingFromMs = CC, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      endSpan(CC) {
        this.spanEndMs = CC
      }
      blockersSinceMark() {
        return null === this.blockingSinceMark() ? null : (this.startSums(), this.scripts.blockers(this.blockedMs))
      }
      startSums() {
        this.sumsFromMs !== this.blockingFromMs && (this.sumsFromMs = this.blockingFromMs, this.blockedMs = 0, this.scripts.reset())
      }
      addToSpan(CC) {
        this.startSums();
        const FC = this.blockingFromMs,
          zC = this.spanEndMs > FC ? this.spanEndMs : 1 / 0;
        if (CC.startTime >= zC) return;
        const IC = CC.startTime + CC.duration,
          wC = CC.blockingDuration - Math.max(0, IC - zC);
        this.blockedMs += Math.max(0, Math.min(wC, Math.min(IC, zC) - Math.max(CC.startTime, FC)));
        for (const cC of CC.scripts) this.scripts.add(cC, FC, zC)
      }
      snapshotAndReset() {
        const CC = performance.now();
        this.closeVisibleSpan(CC), this.closeWorstFrameWindow();
        const FC = this.supported ? YM(this.totals) : KM;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : CC, FC
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const CC = "inGame" === yw.b.get("gameState");
        this.worst.closeWindow(CC && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = CC
      }
      onEntries(CC) {
        if (!document.hidden)
          for (const zC of CC) {
            var FC;
            this.totals.count++, this.totals.durationMs += zC.duration, this.totals.scriptMs += (0, jM.k)(zC), null === (FC = this.worst) || void 0 === FC || FC.onEntry(zC), zC.startTime + zC.duration > this.blockingFromMs && (this.blockingMs += zC.blockingDuration, this.addToSpan(zC))
          }
      }
      closeVisibleSpan(CC) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += CC - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var AM = zC(2563);
    const oM = 5e3;

    function CN(CC) {
      return AM.b.indexOf(CC[CC.length - 1]) % 4 === 0
    }
    class FN {
      constructor(CC) {
        this.onProbe = CC, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(CC) {
        if (this.probedVisit = null !== CC && CN(CC) && !(0, uG.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var FC;
          null === (FC = this.stopWorker) || void 0 === FC || FC.call(this)
        }
      }
      startWorker() {
        let CC;
        const FC = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          CC = new Worker(FC)
        } catch (wC) {
          return URL.revokeObjectURL(FC), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", wC)
        }
        const zC = () => {
            CC.postMessage(!document.hidden)
          },
          IC = () => {
            document.removeEventListener("visibilitychange", zC), CC.terminate(), URL.revokeObjectURL(FC), this.stopWorker === IC && (this.stopWorker = null)
          };
        this.stopWorker = IC, CC.onerror = CC => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", CC.message), IC()
        }, CC.onmessage = zC => {
          if ("number" === typeof zC.data) return URL.revokeObjectURL(FC), void(this.workerClockOffsetMs = zC.data - performance.timeOrigin);
          const [IC, wC] = zC.data;
          CC.postMessage(IC);
          for (let CC = 0; CC < wC.length; CC += 2) {
            const FC = wC[CC + 1];
            this.onProbe(wC[CC] + this.workerClockOffsetMs, FC - this.baselineRoundTripMs(FC))
          }
        }, document.addEventListener("visibilitychange", zC), zC()
      }
      baselineRoundTripMs(CC) {
        const FC = performance.now();
        if (FC >= this.bucketEndsAtMs) {
          const CC = 6,
            zC = Math.min(CC, Math.floor((FC - this.bucketEndsAtMs) / oM) + 1);
          for (let FC = 0; FC < zC; FC++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - CC), this.bucketEndsAtMs = FC + oM
        }
        const zC = this.recentFastestMs.length - 1;
        return this.recentFastestMs[zC] = Math.min(this.recentFastestMs[zC], CC), Math.min(...this.recentFastestMs)
      }
    }
    const zN = 4096;
    class IN {
      constructor() {
        this.spanEndMs = new Float64Array(zN), this.spanCounted = new Uint8Array(zN), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(CC, FC) {
        this.spanCount === zN && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const zC = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[zC] = CC, this.spanCounted[zC] = FC ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < CC - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const IC = this.pending;
        this.pending = this.spare, this.spare = IC;
        for (let wC = 0; wC < IC.length; wC += 2) this.onProbe(IC[wC], IC[wC + 1]);
        IC.length = 0
      }
      onProbe(CC, FC) {
        const zC = this.spanCount;
        if (0 === zC || CC > this.spanEnd(zC - 1)) return this.pending.push(CC, FC), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let IC = zC - 1;
        for (; IC > 0 && this.spanEnd(IC - 1) >= CC;) IC--;
        0 !== IC && 0 !== this.spanCounted[this.spanHead + IC & 4095] && (this.probes.push([this.spanEnd(IC) - this.spanEnd(IC - 1), FC > 1]), this.delaySumMs += FC)
      }
      spanEnd(CC) {
        return this.spanEndMs[this.spanHead + CC & 4095]
      }
      snapshotAndReset(CC, FC) {
        const {
          probes: zC
        } = this, IC = CC && zC.length >= 50, wC = {
          busyShare: IC ? wN(zC) : null,
          meanDelayMs: IC ? this.delaySumMs / zC.length : null,
          slowFrames: IC ? cN(zC, FC) : null
        };
        return zC.length = 0, this.delaySumMs = 0, wC
      }
    }

    function wN(CC) {
      return CC.filter((CC => {
        let [, FC] = CC;
        return FC
      })).length / CC.length
    }

    function cN(CC, FC) {
      const zC = CC.filter((CC => {
          let [zC] = CC;
          return zC >= 1.5 * FC
        })),
        IC = zC.length >= 20 ? zC : CC;
      let wC = 0;
      for (const [gC] of IC) wC += 1 / gC;
      const cC = IC.length / wC;
      return {
        busyMs: wN(IC) * cC,
        frameMs: cC
      }
    }
    class gN {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(CC) {
        var FC;
        CC !== (null !== this.channel) && (null === (FC = this.channel) || void 0 === FC || FC.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, CC && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(CC) {
        this.onRendered = CC
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(CC) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = CC), this.channel.port2.postMessage(null))
      }
      onTask(CC) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(CC), this.busySinceMs < 0 && (this.busySinceMs = CC, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(CC) {
        this.taskUnended = !1, this.inTask && this.closeSpan(CC)
      }
      rendered(CC) {
        var FC;
        this.closeSpan(CC), null === (FC = this.onRendered) || void 0 === FC || FC.call(this, CC)
      }
      onUndrawnFrame(CC, FC) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, CC), this.addBusy(CC, FC)
      }
      onFrameStart(CC, FC) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, CC), this.lastVerdict = this.verdictOf(CC), this.prevStartMs = CC, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = CC, !FC || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(CC, FC) {
        const {
          missed: zC,
          missedMainIdle: IC,
          periodMs: wC
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === CC) return null;
        const cC = CC < 48 || null !== FC && FC > 1.26 * CC;
        return this.periodMs = cC ? 0 : 1e3 / CC, null === this.channel || 0 === wC || 0 === this.periodMs ? null : Math.max(wC / this.periodMs, this.periodMs / wC) <= 1.26 ? {
          missed: zC,
          missedMainIdle: IC
        } : null
      }
      closeSpan(CC) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, CC), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(CC, FC) {
        const zC = Math.max(CC, this.busyUntilMs);
        FC > zC && (this.busyMs += FC - zC, this.busyUntilMs = FC)
      }
      verdictOf(CC) {
        const {
          periodMs: FC,
          prevStartMs: zC
        } = this;
        if (null === this.channel || 0 === FC || zC < 0 || !this.animated) return "frame_unknown";
        const IC = CC - zC;
        return IC < 1.5 * FC ? "frame_on_time" : IC - this.busyMs >= FC ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var yN = zC(1312);
    const kN = {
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

    function GN(CC) {
      let {
        frameLimiter: FC
      } = CC;
      return {
        ...kN,
        frameLimiter: null === FC ? null : "unknown"
      }
    }
    class vN {
      constructor(CC) {
        this.minFrameIntervals = CC, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new gN, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new rM, this.busyShare = new IN, this.busyProbe = new FN(((CC, FC) => {
          this.busyShare.onProbe(CC, FC)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(CC, FC) {
        this.gpuSource = CC, this.longAnimationFrameTracker.start(FC), this.followVisit((0, yN.t)()), this.stopFollowingVisits = (0, yN.s)((CC => {
          this.followVisit(CC)
        }))
      }
      followVisit(CC) {
        this.busyProbe.followVisit(CC), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(CC) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(CC), this.missedFrames.measure(!0)
      }
      stop() {
        var CC;
        null === (CC = this.stopFollowingVisits) || void 0 === CC || CC.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      FW(CC) {
        this.tickMsSum += CC
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(CC, FC, zC) {
        const IC = null !== FC && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(CC, IC), this.missedFrames.onFrameStart(CC, IC), IC && (this.frameTimeSumMs += FC, this.frameTimeCount++, FC > 50 && (this.framesOver50ms++, FC > 100 && this.framesOver100ms++)), zC && this.foregroundFrames++
      }
      reset() {
        var CC;
        null === (CC = this.gpuSource) || void 0 === CC || CC.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(CC, FC) {
        var zC, IC, wC;
        const cC = this.frameTimeCount >= this.minFrameIntervals,
          gC = cC ? this.frameTimeSumMs / this.frameTimeCount : null,
          yC = CC => cC && this.frameTimeSumMs >= 5e3 ? 6e4 * CC / this.frameTimeSumMs : null,
          kC = this.longAnimationFrameTracker.snapshotAndReset(),
          GC = this.busyShare.snapshotAndReset(this.busyProbe.running, BM(CC)),
          vC = null === (zC = this.gpuSource) || void 0 === zC ? void 0 : zC.snapshotAndReset(),
          pC = this.missedFrames.snapshotAndReset(FC, CC),
          nC = {
            frameMs: gC,
            tickMs: cC ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? lM({
              frameMs: gC,
              refreshHz: CC,
              windowRefreshHz: FC,
              slowFrames: GC.slowFrames
            }) : null,
            mainBusyShare: GC.busyShare,
            mainProbeDelayMs: GC.meanDelayMs,
            longAnimationFramesPerMin: kC.perMin,
            longAnimationFrameTimeShare: kC.timeShare,
            longAnimationFrameScriptShare: kC.scriptShare,
            framesOver50msPerMin: yC(this.framesOver50ms),
            framesOver100msPerMin: yC(this.framesOver100ms),
            missedFramesPerMin: null === pC ? null : yC(pC.missed),
            missedFramesMainIdlePerMin: null === pC ? null : yC(pC.missedMainIdle),
            gpuPassMs: null !== (IC = null === vC || void 0 === vC ? void 0 : vC.passMs) && void 0 !== IC ? IC : null,
            gpuSubmitToDoneMs: null !== (wC = null === vC || void 0 === vC ? void 0 : vC.submitToDoneMs) && void 0 !== wC ? wC : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, nC
      }
    }
    class pN {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nN;
        this.onChange = CC, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(CC, FC) {
        -1 === this.firstFrameMs && (this.firstFrameMs = CC - FC), this.framesMs += FC
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(CC, FC, zC, IC) {
        const {
          firstFrameMs: wC,
          framesMs: cC
        } = this, gC = null === zC ? null : zC + .5 * (null !== IC && void 0 !== IC ? IC : 0);
        this.discardWindow(), null === CC || cC < 5e3 || !this.countsTowardChange(CC, FC, gC) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = wC), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(CC, FC, zC) {
        return this.dropped ? CC >= 48 : 30 === CC && null !== FC && FC >= 48 && null !== zC && zC < 12.5
      }
    }

    function nN(CC) {
      kC.k.sp("refreshRateChange", CC)
    }
    class MN {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new vN(30), this.refreshDrops = new pN
      }
      get started() {
        return null !== this.paused
      }
      start(CC, FC, zC) {
        this.paused = CC, this.limiterTelemetry.start(FC, zC)
      }
      onAnimationFrame(CC) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(CC), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const FC = CC - this.prevAnimationFrameMs;
            if (FC < 1.5 || FC > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(FC, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(CC, FC), this.prevAnimationFrameIntervalMs = FC
          }
          this.prevAnimationFrameMs = CC
        } else this.discardRefreshWindow()
      }
      onFrameStart(CC) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(CC, null, !1), void this.resetRenderTickChain();
        const FC = CC - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(CC, -1 !== this.prevRenderTickBeginMs && FC <= 400 ? FC : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const FC = CC - this.prevRenderTickBeginMs;
          FC >= 1.5 && FC <= 400 && (this.frameIntervalSumMs += FC, this.frameIntervalSumSqMs += FC * FC, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = CC, this.renderTickStartMs = CC
      }
      onFrameEnd(CC) {
        this.onFrameCpu(CC - this.renderTickStartMs)
      }
      onFrameCpu(CC) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, CC >= 0 && CC < 100 ? (this.cpuFrameMsSum += CC, this.cpuFrameMsCount++) : CC >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      FW(CC) {
        this.isSampling() && this.limiterTelemetry.FW(CC)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var CC;
        const FC = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let zC = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (zC = NN(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let IC = null,
          wC = null;
        if (this.frameIntervalCount >= 30 && (IC = this.frameIntervalSumMs / this.frameIntervalCount, IC > 0)) {
          const CC = IC * IC,
            FC = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - CC);
          wC = Math.sqrt(FC) / IC
        }
        var cC;
        null !== zC && this.refreshRateVoteCounts.set(zC, (null !== (cC = this.refreshRateVoteCounts.get(zC)) && void 0 !== cC ? cC : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const gC = null === zC ? null : this.latchedRefreshHz;
        let yC = null;
        if (null !== gC && null !== IC && null !== FC) {
          1e3 / IC < .85 * gC && (yC = Math.min(1, Math.max(0, FC / IC)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const kC = this.limiterTelemetry.snapshotAndReset(null !== (CC = this.latchedRefreshHz) && void 0 !== CC ? CC : this.provisionalRefreshHz(), zC);
        return this.refreshDrops.onWindow(zC, this.latchedRefreshHz, FC, kC.tickMs), {
          cpuFrameMs: FC,
          refreshHz: gC,
          cpuBottleneck: yC,
          frameIntervalCv: wC,
          ...kC
        }
      }
      provisionalRefreshHz() {
        let CC = null,
          FC = 2;
        for (const [zC, IC] of this.refreshRateVoteCounts) IC > FC && (CC = zC, FC = IC);
        return CC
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
        let CC = 0;
        for (const zC of this.refreshRateVoteCounts.values()) CC += zC;
        if (CC < 20) return this.latchedRefreshHz;
        let FC = this.latchedRefreshHz;
        for (const [zC, IC] of this.refreshRateVoteCounts) {
          IC >= 5 && IC >= .05 * CC && (null === FC || zC > FC) && (FC = zC)
        }
        return FC
      }
    }

    function NN(CC) {
      const FC = JN(1e3 / CC[Math.max(3, Math.floor(.1 * (CC.length - 1)))]),
        zC = iN(CC),
        IC = JN(1e3 / zC);
      if (IC <= FC) return FC;
      const wC = CC.every((CC => Number.isInteger(CC)));
      return tN(CC, wC ? 1e3 / IC : zC) >= .9 ? IC : FC
    }

    function iN(CC) {
      const FC = 1.1 * CC[3];
      let zC = 4;
      for (; zC < CC.length && CC[zC] <= FC;) zC++;
      return CC[3 + Math.floor((zC - 1 - 3) / 2)]
    }

    function tN(CC, FC) {
      const zC = Math.max(.1 * FC, 1);
      let IC = 0;
      for (const wC of CC) {
        const CC = Math.max(1, Math.round(wC / FC));
        Math.abs(wC - CC * FC) <= zC && IC++
      }
      return IC / CC.length
    }

    function JN(CC) {
      let FC = dM.e[0],
        zC = Math.abs(CC - FC);
      for (const IC of dM.e) {
        const wC = Math.abs(CC - IC);
        wC < zC && (FC = IC, zC = wC)
      }
      return FC
    }
    var fN = zC(6540),
      UN = zC(6564);
    class SN {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, aG.j)(Hy.N, (CC => {
          this.onReply((0, VG.g)(Hy.N, CC), performance.now())
        }))
      }
      onFrame(CC, FC) {
        null === this.id ? this.id = CC : CC !== this.id && (this.id = CC, this.sentMs = document.hidden ? null : FC, document.hidden || (this.inFlight.push({
          id: CC,
          sentMs: FC
        }), this.inFlight.length > 8 && this.inFlight.shift()))
      }
      onVisibilityChange() {
        this.sentMs = null, this.inFlight.length = 0
      }
      onReply(CC, FC) {
        var zC, IC;
        if ("number" === typeof CC && CC > (null !== (zC = null === (IC = this.answered) || void 0 === IC ? void 0 : IC.id) && void 0 !== zC ? zC : 0)) {
          const zC = this.inFlight.find((FC => {
            let {
              id: zC
            } = FC;
            return zC === CC
          }));
          this.answered = {
            id: CC,
            roundTripMs: void 0 === zC ? null : Math.round(FC - zC.sentMs)
          }, this.inFlight = this.inFlight.filter((FC => {
            let {
              id: zC
            } = FC;
            return zC > CC
          }))
        }
        CC === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(FC - this.sentMs), (0, lg.k)(this.roundTripMs, FC), this.sentMs = null)
      }
      take() {
        const CC = this.roundTripMs;
        return this.roundTripMs = null, CC
      }
      lastAnswered() {
        return this.answered
      }
      stop() {
        this.stopReplies()
      }
    }
    var PN = zC(39915);
    class WN {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(CC, FC, zC, IC) {
        const wC = CC - this.sampled >>> 0,
          cC = FC - this.timed >>> 0,
          gC = zC - this.frameUs >>> 0,
          yC = this.primed;
        return this.sampled = CC, this.timed = FC, this.frameUs = zC, this.primed = !0, !(!yC || wC > PN.f || cC > PN.f) && (IC && gC <= cC * PN.c && (this.windowTimed += cC, this.windowUs += gC), IC && wC > 0)
      }
      reset() {}
      snapshotAndReset() {
        const CC = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: CC,
          submitToDoneMs: null
        }
      }
    }
    const VN = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class aN {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(CC, FC) {
        const zC = Math.min(4096, this.count + FC);
        this.samples.fill(CC, this.count, zC), this.count = zC
      }
      clear() {
        this.count = 0
      }
      take() {
        const CC = this.count;
        if (this.count = 0, CC < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const FC = this.samples.subarray(0, CC).sort(),
          zC = zC => FC[Math.min(CC - 1, Math.floor(zC * CC))];
        return {
          lagP50Ms: zC(.5),
          lagP90Ms: zC(.9)
        }
      }
    }
    class HN {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(CC) {
        "held" === CC ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const CC = this.held + this.drawn,
          FC = CC >= 60 ? this.held / CC : null;
        return this.clear(), FC
      }
    }
    class RN {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new aN, this.frames = new HN
      }
      onFrame(CC, FC, zC) {
        const IC = CC.headerWord(Bg.bb.Pacing),
          wC = CC.headerWord(Bg.bb.PacingLagUs),
          cC = (IC >>> Bg.ub.LagsShift) - (this.word >>> Bg.ub.LagsShift) & Bg.ub.CountMask,
          gC = cC > 0 ? (wC - this.lagUs >>> 0) / cC / 1e3 : 0,
          yC = this.primed && cC <= 64 && gC <= 6e4;
        this.word = IC, this.lagUs = wC, this.primed = !0, FC && this.atDefault() && (yC && cC > 0 && this.lags.add(gC, cC), "paced" === zC ? this.frames.add("held") : "drawn" === zC && this.frames.add("drawn"))
      }
      onPeekHeld(CC) {
        CC && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & Bg.ub.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(CC) {
        return CC ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), VN)
      }
    }
    var ON = zC(54931);
    const bN = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class xN {
      constructor(CC) {
        this.source = CC, this.now = {
          results: 0,
          workerMs: 0,
          Kp: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          Kp: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(CC, FC) {
        if (!this.source(this.now)) return this.beforeMs = -1, bN;
        const {
          now: zC,
          before: IC
        } = this, wC = CC - this.beforeMs, cC = this.beforeMs < 0;
        if (this.before = zC, this.now = IC, this.beforeMs = CC, this.generated ||= zC.results > 0, cC || wC <= 0 || !FC || !this.generated) return bN;
        const gC = CC => 6e4 * CC / wC,
          yC = (0, ON.d)(zC.Kp, IC.Kp),
          kC = (0, ON.d)(zC.replaced, IC.replaced),
          GC = yC + kC > 0;
        return {
          busyness: Math.min(1, (0, ON.d)(zC.workerMs, IC.workerMs) / wC),
          tasksPerMin: gC((0, ON.d)(zC.results, IC.results)),
          keptPerMin: GC ? gC(yC) : null,
          replacedPerMin: GC ? gC(kC) : null
        }
      }
    }
    const ZN = Object.freeze({
      drawsPerFrame: null,
      drawsMaxFrame: null,
      glCallsPerFrame: null,
      bodyItemDrawsPerFrame: null
    });

    function EN(CC, FC) {
      if (CC.queries.sceneDraws() < fC.ne.BYTES) return !1;
      const zC = CC.memoryData(CC.scratch(), fC.ne.BYTES, 4, "the scene draws");
      return null !== zC && (FC.frames = fC.ne.frames(zC, 0), FC.draws = fC.ne.draws(zC, 0), FC.drawsMax = fC.ne.drawsMax(zC, 0), FC.glCalls = fC.ne.glCalls(zC, 0), FC.bodyItemDraws = fC.ne.bodyItemDraws(zC, 0), !0)
    }
    class QN {
      constructor(CC, FC) {
        this.source = CC, this.isOn = FC, this.read = {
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
      drawn(CC) {
        CC - this.lastAskMs < 1e3 || (this.isOn() ? this.ask(CC) : this.lastAskMs = CC)
      }
      snapshot(CC, FC) {
        if (!this.isOn()) return ZN;
        const zC = this.ask(CC),
          {
            sums: IC,
            asks: wC,
            whole: cC
          } = this;
        return this.restart(), this.whole = zC, cC && FC && 0 !== IC.frames ? {
          drawsPerFrame: IC.draws / IC.frames,
          drawsMaxFrame: IC.drawsMax,
          glCallsPerFrame: 0 === IC.glCalls ? null : IC.glCalls / IC.frames,
          bodyItemDrawsPerFrame: IC.bodyItemDraws / wC
        } : ZN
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
      ask(CC) {
        this.lastAskMs = CC;
        const {
          read: FC,
          sums: zC
        } = this;
        return this.source(FC) ? (FC.frames > 0 && (zC.frames += FC.frames, zC.draws += FC.draws, zC.drawsMax = Math.max(zC.drawsMax, FC.drawsMax), zC.glCalls += FC.glCalls, zC.bodyItemDraws += FC.bodyItemDraws, this.asks++), !0) : (this.whole = !1, !1)
      }
    }
    var DN = zC(6655),
      uN = zC(44901);
    class qN {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
        this.tracker = CC, this.stalled = FC, this.lastBlockingLinkRead = zC, this.firstDrawn = IC, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new uN.d
      }
      animationFrame() {
        this.gap.animationFrame()
      }
      paced() {
        this.gap.paced()
      }
      peeked(CC) {
        this.gap.ran(CC, "held:peek", CC)
      }
      frameTook(CC, FC, zC, IC, wC) {
        const cC = Math.max(FC, zC, IC, wC),
          gC = cC === wC ? "held:draw" : cC === IC ? "held:prep" : cC === zC ? "held:tick" : "held:net";
        this.gap.ran(CC, gC, cC)
      }
      reset() {
        this.lastDrawnMs = -1, this.gap.pause()
      }
      newGame() {
        this.reset(), this.firstDrawnMs = -1
      }
      drawn(CC) {
        this.endGap(CC, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(CC) {
        this.lastDrawnMs >= 0 && this.endGap(CC, !0, !1), this.reset()
      }
      endGap(CC, FC) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const zC = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          IC = this.lastDrawnMs < 0 ? 0 : CC - this.lastDrawnMs;
        this.lastDrawnMs = CC, FC && this.firstDrawnMs < 0 && (this.firstDrawnMs = CC, this.firstDrawn(CC));
        const wC = !this.stallPending && IC > 5e3,
          cC = this.firstDrawnMs >= 0 && CC - this.firstDrawnMs <= sM.b,
          gC = wC ? this.gap.words(FC, CC, this.lastBlockingLinkRead(CC), cC) : "",
          yC = wC ? this.gap.heldRunMs(FC, CC) : 0,
          kC = wC ? (0, sM.t)(IC, this.gap.heldRun) : "",
          GC = wC ? this.gap.focusWord() : null,
          vC = wC ? (0, sM.x)(CC - this.firstDrawnMs) : "",
          pC = wC ? this.gap.seenTimers(CC) : null;
        this.gap.restart(CC), this.stallPending || (null !== pC ? (this.stallPending = !0, zC.endSpan(CC), setTimeout((() => {
          this.stallPending = !1;
          const CC = zC.blockersSinceMark(),
            FC = null === CC ? kC : (0, sM.m)(IC, CC, yC),
            wC = `${(0,sM.v)(IC)} ${vC} ${FC}${null===GC?"":` ${GC}`}`;
          this.stalled(IC, zC.blockingSinceMark(), `${gC} ${wC}`, pC, CC)
        }), 0)) : zC.markFrame(CC))
      }
      stop() {
        this.gap.stop()
      }
    }
    var dN = zC(54935),
      hN = zC(984),
      TN = zC(2033),
      BN = zC(45095),
      XN = zC(44846);
    const mN = 5e3;
    class LN {
      constructor() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
      add(CC) {
        this.ms += CC, this.frames++, CC > hN.bb && this.long++, CC >= hN.eb && this.stalls++
      }
      get isLongEnough() {
        return this.ms >= 1e3
      }
      send(CC, FC) {
        this.isLongEnough && FC((0, hN.Cc)(CC, {
          ms: this.ms,
          frames: this.frames,
          longFrames: this.long,
          stalls: this.stalls
        }), this.ms)
      }
      take(CC) {
        this.ms += CC.ms, this.frames += CC.frames, this.long += CC.long, this.stalls += CC.stalls, CC.reset()
      }
      reset() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
    }
    class lN {
      constructor() {
        this.newer = new LN, this.older = new LN, this.newerEndedMs = -1
      }
      get ms() {
        return this.newer.ms + this.older.ms
      }
      add(CC, FC) {
        this.newer.add(CC), this.newerEndedMs = FC
      }
      release(CC, FC) {
        if (this.newer.ms < 1e3 && FC < this.newerEndedMs + 1e3) return;
        CC.take(this.older);
        const zC = this.older;
        this.older = this.newer, this.newer = zC
      }
      releaseAll(CC) {
        CC.take(this.older), CC.take(this.newer)
      }
      drop() {
        this.newer.reset(), this.older.reset()
      }
    }
    class eN {
      constructor() {
        this.after = new LN, this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
      came(CC) {
        this.lastMs = CC, this.firstSinceDrawnMs = Math.min(this.firstSinceDrawnMs, CC)
      }
      get justCame() {
        return this.firstSinceDrawnMs !== 1 / 0
      }
      drawn() {
        this.lastBeforeDrawnMs = this.lastMs, this.firstSinceDrawnMs = 1 / 0
      }
      msBefore(CC, FC) {
        const zC = (CC + FC) / 2;
        return CC - (this.firstSinceDrawnMs <= zC ? this.firstSinceDrawnMs : this.lastBeforeDrawnMs)
      }
      reset() {
        this.after.reset(), this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
    }
    class sN {
      constructor() {
        this.hits = new eN, this.kills = new eN, this.clear = new LN, this.before = new LN, this.held = new lN, this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0, this.lastStartMs = -1
      }
      hit(CC) {
        this.hits.came(CC), this.foughtNow()
      }
      killed(CC) {
        this.kills.came(CC), this.foughtNow()
      }
      died(CC) {
        this.killed(CC), this.clearFromMs = 1 / 0
      }
      respawned(CC) {
        this.clearFromMs = CC + 2e3
      }
      drawn(CC, FC) {
        FC && this.firstStartMs < 0 && (this.firstStartMs = CC), FC && this.lastStartMs >= 0 && this.count(this.lastStartMs, CC), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = FC ? CC : -1
      }
      cut() {
        this.lastStartMs = -1
      }
      get hasFight() {
        return this.hits.after.isLongEnough || this.kills.after.isLongEnough
      }
      take(CC) {
        const {
          hasFight: FC
        } = this;
        return FC && (this.hits.after.send("fight_after_hit", CC), this.kills.after.send("fight_after_kill", CC), this.held.releaseAll(this.clear), this.clear.send("fight_clear", CC), this.before.send("fight_before", CC), this.before.reset()), this.startOver(), FC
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
      count(CC, FC) {
        const zC = FC - CC;
        if (zC > mN) return;
        const IC = this.hits.msBefore(CC, FC),
          wC = this.kills.msBefore(CC, FC);
        IC < 1e3 && this.hits.after.add(zC), wC < 1e3 && this.kills.after.add(zC);
        this.hits.justCame || this.kills.justCame || Math.min(IC, wC) < 2e3 || CC < this.clearFromMs || (this.held.release(this.fought ? this.clear : this.before, FC), (this.fought ? this.wantsClear() : this.wantsBefore(CC)) && this.held.add(zC, FC))
      }
      wantsClear() {
        return this.clear.ms + this.held.ms < Math.max(this.hits.after.ms, this.kills.after.ms)
      }
      wantsBefore(CC) {
        return CC >= this.firstStartMs + 1e4 && this.before.ms + this.held.ms < 6e4
      }
    }
    const jN = Math.random() < .02,
      KN = {
        begun: 0
      };

    function YN(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KN;
      const zC = new sN;
      let IC = null,
        wC = null;
      const cC = FC => {
          IC ??= (0, TN.c)(), zC[FC](CC.frameNowMs())
        },
        gC = (0, hC.k)((() => {
          cC("hit")
        })),
        yC = (0, aG.j)(Bg.Lc.PlayerKilled, (CC => {
          const FC = (0, VG.k)(CC);
          (0, VG.c)(FC) && (0, BN.d)(FC.killerEId) && cC("killed")
        })),
        kC = (0, aG.j)(Bg.Lc.CustomKillfeed, (CC => {
          const FC = (0, VG.k)(CC);
          if ((0, VG.c)(FC) && (0, VG.c)(FC.victim) && (0, VG.c)(FC.killer)) {
            const {
              killer: CC,
              victim: zC
            } = FC;
            void 0 !== zC.eId && null !== zC.eId && (0, BN.d)(CC.eId) && cC("killed")
          }
        })),
        GC = XN.c.events.localPlayerAliveSet.watch((FC => {
          FC ? zC.respawned(CC.frameNowMs()) : cC("died")
        })),
        vC = () => {
          zC.take(((CC, FC) => {
            null !== wC && (0, hk.$)({
              milestone: "fight_ms",
              ms: FC,
              value: CC,
              location: wC
            })
          })) && (IC = null, wC = null)
        },
        pC = () => {
          vC(), IC = null
        };
      return {
        drawn: cC => {
          zC.drawn(cC, CC.inGame() && !(0, hC.b)()), zC.hasFight && null !== IC && null === wC && FC.begun < 8 && (wC = IC, FC.begun++, (0, hk.$)({
            milestone: "fight_ms",
            ms: 0,
            value: hN.$,
            location: IC
          }))
        },
        cut: () => {
          zC.cut()
        },
        newGame: () => {
          zC.newGame()
        },
        take: vC,
        gameLeft: pC,
        stop: () => {
          pC(), gC(), yC(), kC(), GC()
        }
      }
    }
    class rN {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = CC => {
          this.cancel = null;
          const FC = !0 === CC.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let zC = !1;
          for (; this.steps.length > 0 && (CC.timeRemaining() >= 4 || !zC && FC) && (this.runStep(), zC = !0, (0, Sw.d)()););
          zC && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(CC) {
        this.drain(), this.steps = CC, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (CC) {
          queueMicrotask((() => {
            throw CC
          }))
        }
      }
      runStep() {
        const CC = this.steps,
          FC = CC.shift();
        if (void 0 !== FC) try {
          FC() || this.steps !== CC || CC.unshift(FC)
        } catch (zC) {
          throw this.steps = [], zC
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let CC = !1;
          const FC = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            zC = (0, Sw.g)((FC => {
              CC = !0, this.onIdle(FC)
            }), {
              timeoutMs: FC
            });
          CC || (this.cancel = zC)
        }
      }
      unschedule() {
        var CC;
        null === (CC = this.cancel) || void 0 === CC || CC.call(this), this.cancel = null
      }
    }
    var AN = zC(67),
      oN = zC(2325),
      Ci = zC(13921),
      Fi = zC(3988);

    function zi(CC, FC, zC, IC) {
      return zC > CC.worstMs && (CC.worstMs = zC, CC.worstVerdict = IC), FC - CC.firstFrameMs > 500
    }
    var Ii = zC(1435),
      wi = zC(44868);

    function ci(CC, FC) {
      const zC = (0, Ii.H)(FC);
      return null === zC || CC.includes(zC) ? null : "dialog" === zC.kind ? "open_dialog" : "page" === zC.kind && zC.page === Tz.v.SHOP ? "open_shop" : "open_menu"
    }

    function gi(CC) {
      let FC = (0, wi.G)(),
        zC = null;
      const IC = (0, wi.N)(((IC, wC) => {
        FC = IC, FC ? CC.opened("open_lock") : ((0, wi.h)() && document.hasFocus() && CC.pressed(wC), null !== zC && (CC.opened(zC), zC = null))
      }));
      let wC = yw.b.get("menuStack");
      const cC = kC.k.subscribe("appManagerUpdated|menuStack", (IC => {
        const cC = ci(wC, IC);
        wC = IC, null !== cC && (!FC || (0, wi.G)() ? CC.opened(cC) : zC = cC)
      }));
      return () => {
        IC(), kC.k.unsubscribe(cC)
      }
    }

    function yi(CC) {
      return hN.Sb.includes(CC)
    }
    class ki {
      constructor(CC) {
        this.deps = CC, this.controls = [], this.lastOpenMs = -1 / 0
      }
      opened(CC) {
        this.lastOpenMs = CC
      }
      add(CC, FC, zC, IC) {
        yi(CC) && this.controls.push(this.picked(`${CC}:${FC}`, zC, 1, IC))
      }
      drawn(CC, FC, zC) {
        if (!this.controls.some((FC => {
            let {
              atMs: zC
            } = FC;
            return CC >= zC
          }))) return;
        const IC = FC <= mN && this.deps.inGame() && !this.deps.screenUp();
        this.controls = this.controls.flatMap((wC => {
          if (CC < wC.atMs) return [wC];
          if (!IC || wC.atMs - this.lastOpenMs < 5e3) {
            const {
              value: FC,
              fromDrawnFrame: zC,
              picks: IC
            } = wC;
            return IC < 3 ? [this.picked(FC, zC, IC + 1, CC)] : []
          }
          return wC.firstFrameMs < 0 && (wC.firstFrameMs = wC.fromDrawnFrame ? CC - FC : CC), zi(wC, CC, FC, zC) ? (this.deps.report({
            milestone: "open_control_frame",
            ms: wC.worstMs,
            value: `${wC.value}:${wC.worstVerdict}`
          }), []) : [wC]
        }))
      }
      stop() {
        this.controls = []
      }
      picked(CC, FC, zC, IC) {
        return {
          value: CC,
          fromDrawnFrame: FC,
          picks: zC,
          atMs: IC + 5e3 + 6e4 * this.deps.random(),
          firstFrameMs: -1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }
      }
    }
    var Gi = zC(1321);
    const vi = new Set(["open_emote_wheel_undrawn", "open_emote_wheel_recent", "open_emote_wheel_idle", "open_third_person"]);

    function ni(CC) {
      return null === CC ? "open_emote_wheel_undrawn" : CC < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
    }

    function Mi(CC) {
      let FC = -1 / 0,
        zC = -1 / 0,
        IC = !1,
        wC = 0;
      const cC = zC => {
          (IC || 0 !== (4 & zC.buttons) || zC.altKey) && zC.deltaY > 0 && zC.target instanceof HTMLCanvasElement && zC.timeStamp - FC > CC.maxNotchAgeMs && (FC = zC.timeStamp)
        },
        gC = CC => {
          IC = 0 !== (4 & CC.buttons), "mouseup" !== CC.type && IC && 1 === CC.button && CC.target instanceof HTMLCanvasElement && (zC = CC.timeStamp)
        },
        yC = (0, Gi.c)("pointermove", (CC => {
          1 === CC.button && gC(CC)
        }));
      window.addEventListener("wheel", cC, {
        capture: !0,
        passive: !0
      }), window.addEventListener("mousedown", gC, {
        capture: !0,
        passive: !0
      }), window.addEventListener("mouseup", gC, {
        capture: !0,
        passive: !0
      });
      const GC = kC.k.subscribe("cameraZoomSet", (zC => {
        const IC = wC,
          cC = FC;
        wC = zC, FC = -1 / 0, IC > 0 || zC <= 0 || CC.leftFirstPerson(cC)
      }));
      return (0, Ci.J)((FC => {
        CC.emoteWheelOpened(ni(FC), zC)
      })), {
        forgetInput: () => {
          FC = -1 / 0, zC = -1 / 0, IC = !1
        },
        stop: () => {
          yC(), window.removeEventListener("wheel", cC, {
            capture: !0
          }), window.removeEventListener("mousedown", gC, {
            capture: !0
          }), window.removeEventListener("mouseup", gC, {
            capture: !0
          }), kC.k.unsubscribe(GC), (0, Ci.J)(null)
        }
      }
    }
    const Ni = Math.random() < .02,
      ii = 1e3,
      ti = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((CC => AN.j[CC]))),
      Ji = new Map;
    class fi {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ji;
        this.deps = CC, this.page = FC, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.controls = void 0, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = CC => {
          if ((0, oN.s)(CC)) return;
          if (this.deps.taskBegan(), CC.target instanceof Element && null !== CC.target.closest(".JoystickZone")) return;
          const FC = CC.target instanceof HTMLCanvasElement;
          "pointerdown" !== CC.type && FC || (this.press = {
            atMs: CC.timeStamp,
            forLockOnly: FC
          })
        }, this.onKeyDown = CC => {
          this.deps.taskBegan(), CC.repeat || (this.press = {
            atMs: CC.timeStamp,
            forLockOnly: ti.has(CC.code)
          })
        }, this.onKeyUp = CC => {
          this.deps.taskBegan(), "Escape" === CC.key && (this.press = {
            atMs: CC.timeStamp,
            forLockOnly: !0
          })
        }, this.controls = new ki(CC)
      }
      listen() {
        const CC = new AbortController,
          {
            signal: FC
          } = CC,
          zC = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [gC, yC] of zC) window.addEventListener(gC, yC, {
          capture: !0,
          passive: !0,
          signal: FC
        });
        const IC = ["pointerlockchange", "fullscreenchange"];
        for (const gC of IC) window.addEventListener(gC, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: FC
        });
        for (const gC of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...IC]) window.addEventListener(gC, this.deps.taskEnded, {
          passive: !0,
          signal: FC
        });
        const wC = gi({
            pressed: CC => {
              this.press = {
                atMs: CC,
                forLockOnly: !1
              }
            },
            opened: CC => {
              this.opened(CC, performance.now())
            }
          }),
          cC = (0, Fi.g)((() => {
            (0, Fi.b)() && this.opened("open_chat", performance.now())
          }));
        this.emoteWheelAndZoom = Mi({
          maxNotchAgeMs: ii,
          emoteWheelOpened: (CC, FC) => {
            this.emoteWheelOpened(CC, FC, performance.now())
          },
          leftFirstPerson: CC => {
            this.leftFirstPerson(CC, performance.now())
          }
        }), this.unlisten = () => {
          var FC;
          CC.abort(), null === (FC = this.emoteWheelAndZoom) || void 0 === FC || FC.stop(), wC(), cC()
        }
      }
      stop() {
        var CC;
        null === (CC = this.unlisten) || void 0 === CC || CC.call(this), this.unlisten = null, this.hidden(), this.controls.stop()
      }
      drawn(CC, FC) {
        const zC = CC - this.lastDrawnMs;
        this.lastDrawnMs = CC, this.drewLast = !0, this.controls.drawn(CC, zC, FC);
        const {
          open: IC,
          ending: wC
        } = this;
        if (null !== wC && (this.ending = null, zC <= mN && this.deps.inGame() && (zi(wC, CC, zC, FC), this.reportWorst(wC))), null !== IC) {
          if (IC.firstFrameMs < 0) {
            if (IC.firstFrameMs = CC, zC > mN || "open_third_person" === IC.moment) return
          } else if (zC > mN || !this.deps.inGame()) return void(this.open = null);
          zi(IC, CC, zC, FC) && (this.reportWorst(IC), this.open = null, this.controls.add(IC.moment, IC.turn, IC.inDrawnFrame, CC))
        }
      }
      reportWorst(CC) {
        this.deps.report({
          milestone: "open_worst_frame",
          ms: CC.worstMs,
          value: `${CC.moment}:${CC.turn}:${CC.worstVerdict}`
        })
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(CC) {
        this.drewLast = !1;
        const {
          open: FC
        } = this;
        if (null === FC || FC.shown || FC.firstFrameMs < 0) return;
        FC.shown = !0;
        const zC = CC - FC.pressMs;
        zC > 5e3 ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: zC,
          value: `${FC.moment}:${FC.turn}`
        })
      }
      hidden() {
        var CC;
        this.open = null, this.ending = null, this.press = null, null === (CC = this.emoteWheelAndZoom) || void 0 === CC || CC.forgetInput(), this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(CC, FC) {
        if (this.controls.opened(FC), !this.deps.inGame()) return;
        const zC = this.countOpen(CC),
          {
            press: IC
          } = this;
        this.open = null, null === IC || FC - IC.atMs > ii || IC.forLockOnly && "open_lock" !== CC || this.watch(CC, zC, IC.atMs) && (this.press = null)
      }
      emoteWheelOpened(CC, FC, zC) {
        var IC, wC;
        if (this.controls.opened(zC), !this.deps.inGame()) return;
        const {
          open: cC
        } = this, gC = Math.max(null !== (IC = null === (wC = this.press) || void 0 === wC ? void 0 : wC.atMs) && void 0 !== IC ? IC : -1 / 0, FC);
        if (null !== cC && vi.has(cC.moment) && cC.pressMs === gC) return;
        const yC = this.countOpen(CC);
        (null === cC || vi.has(cC.moment)) && (this.open = null, zC - gC <= ii && this.watch(CC, yC, gC))
      }
      leftFirstPerson(CC, FC) {
        if (this.controls.opened(FC), !this.deps.inGame()) return;
        const {
          open: zC
        } = this;
        if (null !== zC && vi.has(zC.moment) && (this.ending = zC, this.open = null), FC - CC > ii) return;
        const IC = this.countOpen("open_third_person");
        null === this.open && this.watch("open_third_person", IC, CC)
      }
      countOpen(CC) {
        var FC;
        const zC = null !== (FC = this.page.get(CC)) && void 0 !== FC ? FC : {
          seen: 0,
          timed: 0
        };
        return this.page.set(CC, zC), {
          counts: zC,
          turn: 0 === zC.seen++ ? "turn_first" : "turn_later"
        }
      }
      watch(CC, FC, zC) {
        let {
          counts: IC,
          turn: wC
        } = FC;
        if (IC.timed >= 3) return !1;
        IC.timed++;
        const cC = this.drewLast && this.deps.inFrame() && "open_third_person" !== CC;
        return this.open = {
          moment: CC,
          turn: wC,
          inDrawnFrame: cC,
          pressMs: zC,
          firstFrameMs: cC ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }, !0
      }
    }

    function Ui(CC, FC) {
      if (!Ni) return null;
      const zC = new fi({
        inGame: () => CC.inGame(),
        inFrame: () => CC.inFrame(),
        screenUp: () => yw.b.get("menuStack").length > 0 || (0, Fi.b)() || (0, Ci.b)(),
        random: Math.random,
        taskBegan: () => {
          FC.missedFrames.onTask(performance.now())
        },
        taskEnded: () => {
          FC.missedFrames.onTaskEnd(performance.now())
        },
        report: hk.$
      });
      return zC.listen(), FC.judgeFrames((CC => {
        zC.rendered(CC)
      })), zC
    }
    var Si = zC(2229),
      Pi = zC(1080),
      Wi = zC(8702),
      Vi = zC(45104);
    const ai = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Hi {
      constructor(CC) {
        this.deps = CC, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = CC.startedHiddenAtMs, this.hiddenFromStart = CC.startedHiddenAtMs >= 0
      }
      visibilityChanged(CC, FC) {
        if (CC) return this.end(FC, !0), this.hiddenAtMs = FC, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const zC = FC - this.hiddenAtMs,
          IC = this.hiddenFromStart,
          wC = IC ? Vi.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(FC);
        const cC = this.deps.menuOpen(),
          gC = cC && !this.menuSeen;
        this.menuSeen ||= cC, !this.deps.sampled || zC < 1e3 || this.sent >= 5 || (this.show = {
          showMs: FC,
          hiddenMs: zC,
          showIndex: this.shows,
          hideCause: wC,
          startedHidden: IC,
          menuOpen: cC,
          firstMenuShow: gC,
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
      animationFrame(CC) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const FC = this.show;
        if (null !== FC) {
          if (FC.firstRafMs < 0) FC.firstRafMs = CC;
          else {
            const zC = CC - FC.lastRafMs;
            FC.firstGapMs < 0 && (FC.firstGapMs = zC), FC.longestGapMs = Math.max(FC.longestGapMs, zC)
          }
          FC.lastRafMs = CC, CC - FC.showMs >= 2e3 && this.end(CC, !1)
        }
      }
      frameRan(CC, FC) {
        const zC = this.show;
        null !== zC && ("skipped" === FC ? zC.frameSkipped = !0 : (0, Wi.b)(FC) && zC.coreRenderUs < 0 && (zC.coreRenderUs = CC.headerWord(Bg.bb.RenderUs)))
      }
      stop() {
        var CC, FC;
        null === (CC = this.show) || void 0 === CC || null === (FC = CC.longFrames) || void 0 === FC || FC.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(CC, FC) {
        const zC = this.show;
        if (null === zC) return;
        this.show = null, this.sent++;
        const IC = {
          hidden_ms: Math.round(zC.hiddenMs),
          window_ms: Math.round(CC - zC.showMs),
          show_index: zC.showIndex
        };
        Number.isNaN(zC.hideCause.blurToHideMs) || (IC.blur_to_hide_ms = Math.round(zC.hideCause.blurToHideMs)), Number.isNaN(zC.hideCause.lockLossToHideMs) || (IC.lock_loss_to_hide_ms = Math.round(zC.hideCause.lockLossToHideMs)), zC.firstRafMs >= 0 && (IC.show_to_first_raf_ms = Math.round(Math.max(0, zC.firstRafMs - zC.showMs))), zC.firstGapMs >= 0 && (IC.first_gap_ms = Math.round(zC.firstGapMs), IC.longest_gap_2s_ms = Math.round(zC.longestGapMs)), null !== zC.longFrames && (IC.loaf_blocking_2s_ms = Math.round(zC.longFrames.blockingBetween(zC.showMs, Math.min(CC, zC.showMs + 2e3))), zC.longFrames.stop()), zC.coreRenderUs >= 0 && (IC.core_render_us = zC.coreRenderUs), this.deps.send({
          values: IC,
          context: {
            client: "wasm",
            renderer: ai[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== zC.lossesAtShow),
            frame_skipped: String(zC.frameSkipped),
            menu_open_at_show: String(zC.menuOpen),
            first_menu_show_this_page: String(zC.firstMenuShow),
            in_game: String(zC.inGame),
            rehid: String(FC),
            started_hidden: String(zC.startedHidden),
            hide_reason: zC.hideCause.reason
          }
        })
      }
    }

    function Ri() {
      var CC, FC;
      if ("undefined" === typeof PerformanceObserver || null === (CC = null === (FC = PerformanceObserver.supportedEntryTypes) || void 0 === FC ? void 0 : FC.includes("long-animation-frame")) || void 0 === CC || !CC) return null;
      const zC = [],
        IC = CC => {
          zC.push(...CC)
        },
        wC = new PerformanceObserver((CC => {
          IC(CC.getEntries())
        }));
      return wC.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(CC, FC) {
          IC(wC.takeRecords());
          let cC = 0;
          for (const IC of zC) IC.startTime + IC.duration > CC && IC.startTime < FC && (cC += IC.blockingDuration);
          return cC
        },
        stop() {
          wC.disconnect()
        }
      }
    }

    function Oi(CC) {
      const FC = eM.thisPageLoadSampled;
      let zC = 0;
      if (FC && "webgpu" !== CC.backend) {
        CC.canvas.addEventListener("webglcontextlost", (() => {
          zC++
        }))
      }
      const IC = new Vi.d,
        wC = new Hi({
          sampled: FC,
          backend: CC.backend,
          menuOpen: Si.q,
          inGame: () => CC.inGame(),
          renderLosses: () => zC + Pi.G.inPage(),
          startedHiddenAtMs: document.hidden ? performance.now() : -1,
          longFrames: Ri,
          hideCauses: IC,
          send: CC => {
            let {
              values: FC,
              context: zC
            } = CC;
            (0, eM.logClientMeasurement)("tab_show_frames", FC, zC)
          }
        });
      return FC && IC.listen(), wC
    }
    var bi = zC(39923),
      xi = zC(44889);
    var Zi = zC(6809),
      Ei = zC(4793),
      Qi = zC(908),
      Di = zC(978),
      ui = zC(1028),
      qi = zC(1031),
      di = zC(7704),
      Ti = zC(7668),
      Bi = zC(862),
      Xi = zC(6627),
      mi = zC(8116),
      Li = zC(42955),
      li = zC(6556),
      ei = zC(42776),
      si = zC(42703),
      ji = zC(39913);
    const Ki = {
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
    class Yi {
      constructor(CC) {
        this.update = CC, this.data = {}, this.fields = Ai(), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, di.e)({
          refreshHz: CC.frame.refreshHz,
          msaa: CC.shell.msaa(),
          autoMsaaOff: (0, ji.d)()
        })
      }
      step(CC) {
        const FC = Math.min(this.fields.length, this.next + CC);
        for (; this.next < FC; this.next++) {
          const CC = this.fields[this.next].name;
          this.data[CC] = oi(CC, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let ri = null;

    function Ai() {
      return ri ??= (0, Ei.f)(), ri
    }

    function oi(CC, FC, zC) {
      var IC, wC, cC, gC, yC;
      const {
        shell: kC,
        frame: GC,
        pacing: vC,
        fps: pC,
        initialFps: nC,
        lightFailures: MC,
        colyseusPing: NC,
        page: iC,
        spotDrawn: tC,
        worn: JC,
        worldgen: fC,
        sceneDraws: UC
      } = FC, {
        canvas: SC
      } = kC;
      let PC;
      if ((0, Qi.Xb)(CC)) PC = (0, fN.b)(CC);
      else if ((0, fN.d)(CC)) PC = iC[CC];
      else if ((0, di.g)(CC)) PC = zC[CC];
      else switch (CC) {
        case "fps":
          PC = pC;
          break;
        case "bG":
          PC = nC;
          break;
        case "uG":
          PC = (0, JM.A)((0, xi.f)().n);
          break;
        case "qG":
          PC = Math.max(SC.width, SC.height);
          break;
        case "dG":
          PC = Math.min(SC.width, SC.height);
          break;
        case "hG":
          PC = navigator.hardwareConcurrency || null;
          break;
        case "TG":
          PC = (0, ZG.getWebGpuSupported)();
          break;
        case "XG":
          PC = null === kC.fallbackReason ? null : Ki[kC.fallbackReason];
          break;
        case "mG":
          PC = GC.cpuFrameMs;
          break;
        case "LG":
          PC = GC.refreshHz;
          break;
        case "lG":
          PC = GC.cpuBottleneck;
          break;
        case "eG":
          PC = GC.frameIntervalCv;
          break;
        case "sG":
          PC = GC.frameMs;
          break;
        case "jG":
          PC = GC.tickMs;
          break;
        case "zv":
          PC = GC.mainBusyShare;
          break;
        case "Iv":
          PC = GC.mainProbeDelayMs;
          break;
        case "KG":
          PC = GC.longAnimationFramesPerMin;
          break;
        case "YG":
          PC = GC.longAnimationFrameTimeShare;
          break;
        case "rG":
          PC = GC.longAnimationFrameScriptShare;
          break;
        case "AG":
          PC = GC.framesOver50msPerMin;
          break;
        case "oG":
          PC = GC.framesOver100msPerMin;
          break;
        case "Cv":
          PC = GC.missedFramesPerMin;
          break;
        case "Fv":
          PC = GC.missedFramesMainIdlePerMin;
          break;
        case "wv":
          PC = GC.gpuPassMs;
          break;
        case "cv":
          PC = GC.gpuSubmitToDoneMs;
          break;
        case "gv":
          PC = vC.lagP50Ms;
          break;
        case "yv":
          PC = vC.lagP90Ms;
          break;
        case "kv":
          PC = vC.heldShare;
          break;
        case "Sv":
          PC = (0, dM.h)(MC);
          break;
        case "DG":
          PC = NC;
          break;
        case "Gv":
        case "vv":
        case "pv":
        case "nv":
        case "Mv":
        case "Nv":
        case "iv":
        case "tv":
        case "Jv":
        case "fv":
        case "Uv":
        case "Hv":
        case "Rv":
          PC = null;
          break;
        case "Pv":
          PC = fC.busyness;
          break;
        case "Wv":
          PC = fC.tasksPerMin;
          break;
        case "Vv":
          PC = fC.keptPerMin;
          break;
        case "av":
          PC = fC.replacedPerMin;
          break;
        case "Ov":
          PC = JC.wearers;
          break;
        case "bv":
          PC = UC.drawsPerFrame;
          break;
        case "xv":
          PC = UC.drawsMaxFrame;
          break;
        case "Zv":
          PC = UC.glCallsPerFrame;
          break;
        case "Ev":
          PC = UC.bodyItemDrawsPerFrame;
          break;
        case "rv":
          PC = (0, ZG.getPlatformType)();
          break;
        case "Av":
          PC = (0, ZG.getGpuVendor)();
          break;
        case "ov":
          PC = ei.e[kC.backend];
          break;
        case "Cp":
          PC = (0, Bi.d)();
          break;
        case "Fp":
          PC = (0, ZG.getOperatingSystem)();
          break;
        case "zp":
          PC = (0, ZG.getTrafficSource)();
          break;
        case "Ip":
          PC = null !== (IC = yw.b.get("gameEntrySource")) && void 0 !== IC ? IC : Di.j;
          break;
        case "wp":
          PC = null !== (wC = GC.frameLimiter) && void 0 !== wC ? wC : Di.j;
          break;
        case "cp":
          PC = (0, ui.j)();
          break;
        case "gp":
          PC = null !== (cC = (0, qi.e)()) && void 0 !== cC ? cC : Di.j;
          break;
        case "yp":
          PC = (0, ui.e)(SC.width, SC.height);
          break;
        case "kp":
          PC = (0, Ei.g)(-(new Date).getTimezoneOffset());
          break;
        case "Jp":
          PC = null !== (gC = kC.fallbackReason) && void 0 !== gC ? gC : Di.j;
          break;
        case "Sp":
          PC = "ready";
          break;
        case "Pp":
          PC = (0, ZG.getSoftwareRenderer)();
          break;
        case "vp":
          PC = (0, Xi.c)();
          break;
        case "pp":
          PC = (0, mi.f)().replayState;
          break;
        case "np":
          PC = (0, mi.f)().replaySelection;
          break;
        case "Mp":
          PC = null !== kC.shaderPackReach() ? "true" : "false";
          break;
        case "Np":
          PC = Li.shaderPackPage.presetLabel(null !== kC.shaderPackReach());
          break;
        case "tp": {
          const CC = kC.shaderPackImpl();
          PC = null === CC ? "none" : (0, si.i)(CC, tC);
          break
        }
        case "Wp":
          PC = null !== (yC = kC.shaderPackReach()) && void 0 !== yC && yC.sceneDepth ? "true" : "false";
          break;
        case "Vp":
          PC = (0, si.m)(kC.shaderPackReach());
          break;
        case "ap":
          PC = (0, li.c)();
          break;
        case "Hp":
          PC = Pi.C;
          break;
        case "Qp":
          PC = (0, fN.h)();
          break;
        case "Dp":
          PC = Ti.d;
          break;
        case "qp":
          PC = JC.shownBand;
          break;
        case "dp":
          PC = JC.nearBand;
          break;
        case "Gp": {
          const CC = kC.qL();
          PC = null === CC ? Di.j : String(CC);
          break
        }
        case "fp":
        case "Up":
          PC = Di.j;
          break;
        default:
          throw new Error(`Unhandled field name: ${CC}`)
      }
      if (void 0 === PC) throw new Error(`Metric ${CC} has no value`);
      return PC
    }

    function Ct(CC) {
      return new Ft(CC)
    }
    class Ft {
      constructor(CC) {
        var FC, IC, wC, cC;
        this.shell = CC, this.tracker = new MN, this.gpu = new WN, this.pacing = new RN, this.worldgen = void 0, this.sceneDraws = void 0, this.flushTimer = void 0, this.sending = new rN, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.joinedSinceNone = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new SN, this.covered = !1, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.gameJoinedMs = 0, this.mainStall = new qN(this.tracker, ((CC, FC, zC, IC, wC) => {
          this.shell.mainStalled(CC, FC, zC, IC, wC)
        }), (CC => this.shell.dL(CC)), (CC => {
          this.shell.firstDrawn(CC)
        })), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || this.flush(), this.stopFirstFlushPoll())
        }, this.onVisibility = CC => {
          var FC, zC;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), document.hidden || this.restartFpsSpan(), this.showFrames.visibilityChanged(document.hidden, CC.timeStamp), document.hidden) && (null === (FC = this.opens) || void 0 === FC || FC.hidden(), null === (zC = this.fights) || void 0 === zC || zC.take(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          var CC;
          this.mainStall.unloading(), null === (CC = this.fights) || void 0 === CC || CC.cut()
        }, this.onPageHide = () => {
          var CC;
          null === (CC = this.fights) || void 0 === CC || CC.take(), this.sending.drain()
        }, this.showFrames = Oi(CC), this.opens = Ui(CC, this.tracker.limiterTelemetry), this.fights = (FC = CC, jN ? YN(FC) : null), this.worldgen = new xN(CC.readWorldgenCounts), this.sceneDraws = new QN((FC => {
          const zC = CC.coreApi();
          return null !== zC && EN(zC, FC)
        }), (() => "webgl1" !== CC.backend && (0, DN.d)())), (0, bi.k)(CC.backend, CC.canvas, CC.adapterVendor), this.tracker.start((() => !CC.inGame() || this.covered), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), IC = "wasm", wC = () => {
          const {
            n: FC,
            sampleCount: zC
          } = (0, xi.f)();
          return `${CC.backend}, quality steps aim at up to ${Zi.e.target.maxFps} fps, pixel n ${FC}, msaa ${zC}`
        }, cC = FC => {
          FC.setLoadCounts(CC.readLoadCounts), this.frameDebug = FC, null !== this.game && FC.joined(!0, this.gameJoinedMs)
        }, (0, Bw.o)("frame") && zC.e(44).then((() => zC(65975))).then((CC => {
          let {
            startFrameDebug: FC
          } = CC;
          cC(FC(IC, wC()))
        }), (CC => {
          console.error("[debug:frame] the frame topic didn't load", CC)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(CC) {
        var FC;
        const zC = this.shell.covered();
        zC !== this.covered && this.coverChanged(zC), this.mainStall.animationFrame(), this.showFrames.animationFrame(CC), this.tracker.onAnimationFrame(CC), null === (FC = this.frameDebug) || void 0 === FC || FC.animationFrame()
      }
      coverChanged(CC) {
        var FC, zC;
        CC && (this.mainStall.paused(performance.now()), null === (FC = this.opens) || void 0 === FC || FC.hidden(), null === (zC = this.fights) || void 0 === zC || zC.cut());
        this.sceneDraws.cut(), this.covered = CC, this.tracker.onVisibilityChange(), this.pacedCpuMs = 0, this.restartFpsSpan()
      }
      restartFpsSpan() {
        this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
      }
      lastAnsweredPing() {
        return this.ping.lastAnswered()
      }
      sendsWent(CC, FC, zC) {
        this.ping.onFrame(CC.headerWord(Bg.bb.PingSent), FC), this.sendsStartMs = FC, this.sendsEndMs = zC
      }
      frameRan(CC, FC, zC, IC) {
        var wC;
        this.ping.onFrame(CC.headerWord(Bg.bb.PingSent), zC);
        const cC = this.tracker;
        this.pacing.onFrame(CC, cC.isSampling(), IC);
        const gC = CC.headerWord(Bg.bb.TickUs) / 1e3 + (0, Iy.N)();
        var yC;
        (cC.FW(gC), this.showFrames.frameRan(CC, IC), null !== this.game) && (null === (yC = this.frameDebug) || void 0 === yC || yC.inGame());
        const kC = this.sendsStartMs >= FC ? this.sendsEndMs - this.sendsStartMs : 0,
          GC = Math.max(0, zC - FC - gC - kC);
        if ("drawn" !== IC) {
          var vC, pC;
          if (null === (vC = this.frameDebug) || void 0 === vC || vC.wasmFrame(CC, FC, zC, IC, cC.isSampling(), gC), cC.limiterTelemetry.missedFrames.onUndrawnFrame(FC, zC), null === (pC = this.opens) || void 0 === pC || pC.undrawn(), "paced" === IC) this.pacedCpuMs += GC, this.mainStall.paced();
          else if ("skipped" === IC) {
            var nC;
            this.mainStall.reset(), null === (nC = this.fights) || void 0 === nC || nC.cut()
          }
          return void this.frameTook(CC, zC - FC, gC)
        }
        var MC, NC;
        (this.followGame(), null === (wC = this.frameDebug) || void 0 === wC || wC.wasmFrame(CC, FC, zC, IC, cC.isSampling(), gC), this.mainStall.drawn(FC), this.frameTook(CC, zC - FC, gC), cC.onFrameStart(FC), this.covered) || (null === (MC = this.opens) || void 0 === MC || MC.drawn(FC, cC.limiterTelemetry.missedFrames.verdict), null === (NC = this.fights) || void 0 === NC || NC.drawn(FC));
        this.gpu.onFrame(CC.headerWord(Bg.bb.GpuSampled), CC.headerWord(Bg.bb.GpuTimed), CC.headerWord(Bg.bb.GpuFrameUs), cC.isSampling()) && cC.onGpuSampleStarted(), cC.onFrameCpu(GC + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(FC), this.sceneDraws.drawn(FC)
      }
      frameTook(CC, FC, zC) {
        this.mainStall.frameTook(FC, CC.headerWord(Bg.bb.NetDrainUs) / 1e3, zC, CC.headerWord(Bg.bb.RenderPrepUs) / 1e3, CC.headerWord(Bg.bb.RenderDrawUs) / 1e3)
      }
      peeked(CC, FC) {
        this.mainStall.peeked(FC - CC)
      }
      framePaced() {
        var CC;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (CC = this.frameDebug) || void 0 === CC || CC.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        null === this.shell.joinedGame() && (this.joinedSinceNone = !0), this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var CC, FC, zC;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), null === (CC = this.frameDebug) || void 0 === CC || CC.left(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (FC = this.opens) || void 0 === FC || FC.stop(), null === (zC = this.fights) || void 0 === zC || zC.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const CC = this.shell.joinedGame();
        if (CC !== this.game) {
          var FC;
          const cC = null === this.game;
          if (this.game = CC, null !== CC) {
            var zC;
            const CC = cC || this.joinedSinceNone;
            CC && (this.gameJoinedMs = performance.now()), null === (zC = this.frameDebug) || void 0 === zC || zC.joined(CC)
          } else {
            var IC;
            null === (IC = this.frameDebug) || void 0 === IC || IC.left()
          }
          var wC;
          if (this.joinedSinceNone = !1, this.tracker.snapshotAndReset(), null === (FC = this.fights) || void 0 === FC || FC.gameLeft(), this.pacing.onJoin(), this.sceneDraws.cut(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, cC) this.mainStall.newGame(), null === (wC = this.fights) || void 0 === wC || wC.newGame();
          else this.mainStall.reset()
        }
        return null !== CC
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(CC) {
        if (this.covered) return;
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = CC
        }
        this.fpsFrames++;
        const FC = CC - this.fpsSpanStartMs;
        if (!(FC < UN.c)) {
          if (!document.hidden) {
            const zC = 1e3 * this.fpsFrames / FC;
            this.firstSpanFps ??= zC, this.initialFps = this.firstSpanFps, this.fpsOverTime = zC, (0, lg.h)({
              fps: zC,
              startMs: this.fpsSpanStartMs,
              endMs: CC
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = CC
        }
      }
      flush() {
        this.sending.drain();
        const CC = this.followGame(),
          {
            cpuFrameMs: FC,
            refreshHz: zC,
            cpuBottleneck: IC,
            frameIntervalCv: wC,
            ...cC
          } = this.tracker.snapshotAndReset(),
          gC = this.shell.inGame(),
          yC = gC && this.inGameAtLastFlush,
          kC = yC ? cC : GN(cC),
          GC = this.pacing.snapshotAndReset(yC),
          vC = (0, dN.l)();
        this.inGameAtLastFlush = gC;
        const pC = this.shell.canSend(),
          nC = this.ranSinceFlush && pC,
          MC = this.worldgen.snapshot(performance.now(), nC),
          NC = this.sceneDraws.snapshot(performance.now(), nC && yC && !this.covered);
        this.ranSinceFlush = !document.hidden && pC, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const iC = this.shell.shaderPackSpotFrames(),
          tC = this.spotFramesAtLastFlush,
          JC = null !== iC && null !== tC && iC !== tC && iC > 0;
        if (this.spotFramesAtLastFlush = iC, !CC || !pC) return;
        const fC = !this.hasFlushedSinceConnect;
        this.hasFlushedSinceConnect = !0;
        const UC = performance.now(),
          SC = (0, fN.q)((0, fN.m)(UC), this.unsentPage),
          PC = new Yi({
            shell: this.shell,
            frame: {
              cpuFrameMs: FC,
              refreshHz: zC,
              cpuBottleneck: IC,
              frameIntervalCv: wC,
              ...kC
            },
            pacing: GC,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: SC,
            spotDrawn: JC,
            worn: vC,
            worldgen: MC,
            sceneDraws: NC
          }),
          WC = this.game;
        let VC = null,
          aC = !1;
        this.sending.start([() => PC.step(40), () => (VC = zt(PC.data), !0), () => (aC = null !== VC && this.send(WC, SC, VC), !0), () => (aC && (0, fN.l)(PC.data, "wasm", UC), !0)]), (document.hidden || fC) && this.sending.drain()
      }
      send(CC, FC, zC) {
        return this.shell.joinedGame() === CC && this.shell.canSend() ? Dc(this.shell.writeCmd, tC.yd, zC) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, dM.g), !0) : (this.unsentPage = FC, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = FC, !1)
      }
    }

    function zt(CC) {
      const FC = (0, dz.c)((0, dc.j)(CC)),
        zC = new Uint8Array(fC.oe.BYTES + FC.length);
      return new DataView(zC.buffer).setUint16(0, dc.d.AnalyticsUpdate, !0), zC.set(FC, fC.oe.BYTES), zC
    }
    var It = zC(1930),
      wt = zC(1224),
      ct = zC(1324),
      gt = zC(921),
      yt = zC(43086),
      kt = zC(8506);
    const Gt = new Set(["forward", "backward", "left", "right"].flatMap((CC => AN.j[CC]))),
      vt = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class pt {
      constructor(CC) {
        this.deps = CC, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(CC, FC, zC) {
        const IC = nt(CC, FC);
        !this.reported && null !== IC && this.deps.inTouchLayout() && (this.held.add(IC), this.keys.add(`${CC||"none"}/${FC}`), this.since ??= zC)
      }
      keyUp(CC, FC) {
        const zC = nt(CC, FC);
        null !== zC && this.held.delete(zC), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(CC) {
        if (this.reported || null === this.since) return;
        const FC = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === FC) return void this.releaseAll();
        if (CC - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, FC)), this.padInHold ||= this.deps.padActive(), CC - this.since < 1500) return;
        const zC = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, zC || this.stillHolds++, (zC || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: zC,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (zC ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function nt(CC, FC) {
      if ("" !== CC) return Gt.has(CC) ? CC : null;
      const zC = FC.toLowerCase();
      return vt.has(zC) ? zC : null
    }

    function Mt(CC) {
      if (null === CC || void 0 === CC || !CC.isCoreRunning || !CC.localPlayerAlive()) return null;
      const FC = CC.api.apiView;
      return Math.hypot(fC.B.localVel(FC, 0, 0), fC.B.localVel(FC, 0, 2))
    }

    function Nt() {
      const CC = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((CC => CC ? [CC.id.slice(0, 60)] : []));
      return CC.length > 0 ? CC.join(" | ") : "none"
    }

    function it(CC) {
      const FC = CC.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, eM.logClientLineFromEveryPage)(FC, {
        ...(0, ct.c)(),
        client: "wasm",
        keys: CC.keys.slice(0, 120),
        holds: String(CC.holds),
        max_speed: CC.maxSpeed.toFixed(2),
        active_device: yw.b.get("activeInputDevice"),
        pads: Nt().slice(0, 160),
        pad_holds: String(CC.padHolds),
        focused: String(document.hasFocus()),
        site: gt.siteUsed,
        mobile: String((0, ZG.isMobile)()),
        Cp: (0, Bi.d)(),
        android: String((0, wt.b)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, wt.j)(navigator.userAgent))
      })
    }

    function tt(CC) {
      const FC = new pt({
        speed: () => Mt(CC()),
        inTouchLayout: () => yw.b.get("isTouchScreen") && "inGame" === yw.b.get("gameState") && !(0, Si.q)(),
        joystickPushed: yt.h,
        padActive: It.n,
        report: it
      });
      let zC = 0;
      const IC = () => {
          window.clearInterval(zC), zC = 0
        },
        wC = CC => {
          CC.repeat || (0, kt.e)(CC.target) || (FC.keyDown(CC.code, CC.key, performance.now()), FC.timing && 0 === zC && (zC = window.setInterval((() => {
            FC.sample(performance.now()), FC.done ? yC() : FC.timing || IC()
          }), 100)))
        },
        cC = CC => {
          FC.keyUp(CC.code, CC.key)
        },
        gC = () => {
          FC.releaseAll()
        };
      window.addEventListener("keydown", wC, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", cC, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", gC);
      const yC = () => {
        IC(), window.removeEventListener("keydown", wC, {
          capture: !0
        }), window.removeEventListener("keyup", cC, {
          capture: !0
        }), window.removeEventListener("blur", gC)
      };
      return yC
    }
    var Jt = zC(10710);
    const ft = (0, iI.j)("Noticeboard"),
      Ut = (0, iI.j)("Standing Noticeboard|meta|rot4|lrud");

    function St(CC) {
      return ft <= CC && CC <= Ut
    }
    const Pt = new Uint8Array(Ut - ft + 1);
    for (let IJ = ft; IJ <= Ut; IJ++) Pt[IJ - ft] = (0, Jt.t)(iI.h[IJ].meta.metaStr);
    const Wt = 64,
      Vt = Wt * Wt,
      [Ht, Rt, Ot, bt] = [0, 1, 2, 3];

    function xt(CC) {
      var FC, zC;
      return "string" === typeof(null === CC || void 0 === CC || null === (FC = CC.persisted) || void 0 === FC || null === (zC = FC.shared) || void 0 === zC ? void 0 : zC.text)
    }

    function Zt(CC, FC) {
      let [zC, , IC] = FC;
      const [wC, , cC] = Jt.x[CC][Rt];
      return zC * wC + IC * cC
    }

    function Et(CC, FC, zC) {
      return zC[1] - FC[1] || Zt(CC, FC) - Zt(CC, zC)
    }

    function Qt(CC, FC, zC, IC, wC) {
      var cC;
      let gC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC(FC[0], FC[1], FC[2]);
      if (!(Pt[gC - ft] & 1 << zC)) return null;
      const [yC, kC, GC] = Jt.x[wC][zC], vC = [FC[0] + yC, FC[1] + kC, FC[2] + GC], pC = CC(vC[0], vC[1], vC[2]), nC = null === (cC = iI.h[pC]) || void 0 === cC ? void 0 : cC.meta;
      return (null === nC || void 0 === nC ? void 0 : nC.rootId) === IC && nC.rot === wC && Pt[pC - ft] & 1 << (1 ^ zC) ? vC : null
    }

    function Dt(CC, FC, zC, IC) {
      const wC = CC(FC, zC, IC);
      if (!St(wC)) return null;
      const {
        rootId: cC,
        rot: gC
      } = iI.h[wC].meta, yC = (FC, zC) => {
        let IC = FC,
          wC = 1;
        for (let yC = Qt(CC, IC, zC, cC, gC); yC && wC < Wt; yC = Qt(CC, IC, zC, cC, gC)) IC = yC, wC++;
        return {
          end: IC,
          cells: wC
        }
      }, kC = yC(yC([FC, zC, IC], Ht).end, Ot).end, GC = yC(kC, Rt).cells, [vC, , pC] = Jt.x[gC][Rt];
      let nC = 1;
      CC: for (; nC < Wt; nC++)
        for (let FC = 0; FC < GC; FC++)
          if (!Qt(CC, [kC[0] + vC * FC, kC[1] - nC + 1, kC[2] + pC * FC], bt, cC, gC)) break CC;
      return {
        anchor: kC,
        rootId: cC,
        rot: gC,
        width: GC,
        height: nC
      }
    }

    function ut(CC) {
      let {
        anchor: FC,
        rot: zC,
        width: IC,
        height: wC
      } = CC;
      const [cC, , gC] = Jt.x[zC][Rt], yC = [];
      for (let kC = 0; kC < wC; kC++)
        for (let CC = 0; CC < IC; CC++) yC.push([FC[0] + cC * CC, FC[1] - kC, FC[2] + gC * CC]);
      return yC
    }

    function qt(CC, FC) {
      for (const zC of ut(CC))
        if (xt(FC(zC[0], zC[1], zC[2]))) return zC;
      return null
    }

    function dt(CC, FC, zC, IC, wC) {
      const cC = CC(zC, IC, wC);
      if (!St(cC)) return null;
      const {
        rootId: gC,
        rot: yC
      } = iI.h[cC].meta, kC = [
        [zC, IC, wC]
      ], GC = new Set([kC[0].join()]);
      let vC = kC[0],
        pC = null;
      for (let nC = 0; nC < kC.length; nC++) {
        const zC = kC[nC];
        if (Et(yC, zC, vC) < 0 && (vC = zC), xt(FC(zC[0], zC[1], zC[2]))) {
          const FC = Dt(CC, zC[0], zC[1], zC[2]);
          (!pC || Et(yC, FC.anchor, pC.anchor) < 0) && (pC = FC)
        }
        for (let FC = 0; FC < 4 && kC.length < Vt; FC++) {
          const IC = Qt(CC, zC, FC, gC, yC);
          IC && !GC.has(IC.join()) && (GC.add(IC.join()), kC.push(IC))
        }
      }
      return pC ??= Dt(CC, vC[0], vC[1], vC[2]), {
        cells: kC,
        topLeft: vC,
        rect: pC,
        textCell: qt(pC, FC)
      }
    }

    function ht(CC, FC, zC) {
      var IC, wC, cC, gC, yC, kC, GC;
      const vC = dt(CC, FC, zC[0], zC[1], zC[2]),
        pC = vC ? null !== (IC = vC.textCell) && void 0 !== IC ? IC : vC.rect.anchor : zC,
        nC = FC(pC[0], pC[1], pC[2]);
      return {
        pos: [zC[0], zC[1], zC[2]],
        noticeboardSpan: vC && {
          width: vC.rect.width,
          height: vC.rect.height
        },
        text: null !== (wC = null === nC || void 0 === nC || null === (cC = nC.persisted) || void 0 === cC || null === (gC = cC.shared) || void 0 === gC ? void 0 : gC.text) && void 0 !== wC ? wC : "",
        textSize: null !== (yC = null === nC || void 0 === nC || null === (kC = nC.persisted) || void 0 === kC || null === (GC = kC.shared) || void 0 === GC ? void 0 : GC.textSize) && void 0 !== yC ? yC : null
      }
    }

    function Tt(CC, FC, zC) {
      const IC = new Map;
      return ht(((CC, zC, IC) => FC.Vy(CC, zC, IC)), ((FC, zC, wC) => {
        const cC = `${FC},${zC},${wC}`;
        return IC.has(cC) || IC.set(cC, (0, Sc.c)(CC, FC, zC, wC)), IC.get(cC)
      }), zC)
    }

    function Bt(CC) {
      if (CC === Pk.c) return 0;
      const FC = (0, Hk.e)(CC);
      if (void 0 !== FC && FC <= zy.MAX_BLOCK_ID) return FC;
      const zC = (0, Hk.e)(CC.split("|")[0]);
      if (void 0 !== zC && zC <= zy.MAX_BLOCK_ID && (0, zy.rootMetaDescOf)(zC) === CC) return zC;
      throw new Error(`Invalid block name. You sent ${CC}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function Xt(CC) {
      const FC = null !== CC && 0 !== (fC.B.playerFlags(CC.api.apiView, 0) & fC._d.CursorAim);
      FC !== (0, wi.B)() && (0, wi.T)(FC, null !== CC)
    }

    function mt(CC) {
      return (0, ay.e)(Hy.G, CC)
    }
    var Lt = zC(45115);
    const lt = new class {
      constructor(CC) {
        this.importGame = CC, this.loads = new Map, this.loaded = new Map
      }
      load(CC) {
        const FC = (0, gC.Ab)(CC);
        if (!yC.has(FC)) return Promise.resolve(void 0);
        let zC = this.loads.get(FC);
        return zC || (zC = this.importGame(FC).then((CC => {
          const zC = CC.default;
          if ("function" !== typeof zC) throw new Error(`${FC}'s client code has no default-exported factory`);
          return this.loaded.set(FC, zC), zC
        })).catch((CC => {
          throw this.loads.delete(FC), CC
        })), this.loads.set(FC, zC)), zC
      }
      loadedFactory(CC) {
        const FC = (0, gC.Ab)(CC);
        if (!yC.has(FC)) return;
        const zC = this.loaded.get(FC);
        if (!zC) throw new Error(`${FC}'s client code started before it loaded`);
        return zC
      }
    }((CC => zC(54943)(`./${CC}/${CC}Client`)));
    let et = null,
      st = null;
    async function jt(CC) {
      et ??= Promise.all([zC.e(134), zC.e(36)]).then((() => zC(65902))).then((CC => {
        st = CC.createDefaultClientPlugins
      }), (CC => {
        throw et = null, CC
      })), await Promise.all([lt.load(CC), et])
    }

    function Kt(CC) {
      CC.load(new tc(kk, new nk, void 0, wk.k))
    }
    let Yt = !1;
    const rt = new WeakMap;

    function At(CC) {
      try {
        CC()
      } catch (FC) {
        console.error("[bloxd-wasm-client] a session-end step failed", FC)
      }
    }

    function ot(CC, FC) {
      Gk();
      const zC = new aC(FC.core, FC.memory, FC.audio);
      let gC;
      try {
        gC = new uk(zC, FC.options)
      } catch (iC) {
        return CC.crash(dk.u, iC), null
      }(0, vC.g)(qk(zC, gC));
      const yC = new Xn({
        running: CC,
        api: zC,
        core: FC.core,
        memory: FC.memory,
        staleOr: FC.staleOr,
        reportFault: FC.reportReplayFault,
        options: FC.options,
        sessionInfo: FC.sessionInfo,
        replayShaderPack: FC.replayShaderPack
      });
      (0, Iy.D)();
      const nC = new sy({
        api: zC,
        tables: gC,
        sessionInfo: FC.sessionInfo,
        gameFactory: CC => lt.loadedFactory(CC),
        defaultPlugins: (CC, FC, zC, IC) => {
          if (null === st) throw new Error("The default plugins started before they loaded");
          return st(CC, FC, zC, IC)
        },
        serverOptions: FC.options,
        onNetEvent: CC => {
          yC.netEvent(CC), FC.onNetEvent(CC)
        },
        playSound: (CC, zC, IC, wC, cC, gC, yC) => FC.audio.playGame(CC, zC, IC, wC, cC, gC, yC),
        preloadSounds: CC => {
          FC.audio.preload(gc(CC))
        },
        onSessionEnd: () => {
          At(cC.k), At(Uk), At((() => {
            wC.f.closeDialog()
          })), At((() => {
            FC.audio.endSession()
          }))
        },
        beforeWrite: FC.beforeWrite,
        beforeOp: FC.beforeOp,
        cameraScreen: fk,
        showCameraFacing: Sk,
        reportCameraFault: FC.reportCameraFault,
        onEventOverflow: FC.onEventOverflow,
        screenBandY: GC.k,
        replayEntities: yC.entityHooks,
        hasPackModel: FC.hasPackModel,
        connectionSuspended: FC.connectionSuspended,
        batchUpdates: CC => {
          (0, IC.unstable_batchedUpdates)(CC)
        }
      });
      var MC, NC;
      return nC.attach(CC), rt.set(nC, yC), MC = nC.items, NC = FC.audio, MC.watch((() => {
        const CC = Ay(MC);
        CC.length > 0 && (NC.preload(CC.flatMap((CC => yc(CC)))), NC.preload(yc(qw)))
      })), FC.audio.preload(gc(Ik)), zJ(nC), Yt || (Yt = !0, (0, kC.o)("appManagerUpdated|menuStack", (CC => {
        0 === CC.length && (0, pC.s)().includes(pC.e) && (0, pC.t)(pC.e)
      }))), nC
    }

    function CJ(CC) {
      try {
        CC.closeGame()
      } finally {
        var FC, zC;
        null === (FC = rt.get(CC)) || void 0 === FC || FC.stop(), rt.delete(CC), null === (zC = FJ.get(CC)) || void 0 === zC || zC(), FJ.delete(CC)
      }
    }
    const FJ = new WeakMap;

    function zJ(CC) {
      CC.setClientFreeCameraGrant("isDev", !1);
      FJ.set(CC, (0, kC.o)("userContextUpdated", (FC => {
        CC.setClientFreeCameraGrant("hasDeveloperRank", FC.playerHasRank("developer"))
      })))
    }
  },
  54888: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC,
      e: () => yC
    });
    var IC = zC(10704),
      wC = zC(10683),
      cC = zC(169),
      gC = zC(7024);
    const yC = {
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
      ...kC("White"),
      ...kC("Orange"),
      ...kC("Magenta"),
      ...kC("Light Blue"),
      ...kC("Yellow"),
      ...kC("Lime"),
      ...kC("Pink"),
      ...kC("Gray"),
      ...kC("Light Gray"),
      ...kC("Cyan"),
      ...kC("Purple"),
      ...kC("Blue"),
      ...kC("Brown"),
      ...kC("Green"),
      ...kC("Red"),
      ...kC("Black"),
      ...kC("Draugr"),
      ...kC("Skull"),
      ...kC("Rainbow"),
      ...GC("Sheep"),
      ...GC("Cow"),
      ...GC("Pig"),
      ...GC("Horse"),
      ...GC("Camel"),
      ...GC("Wolf"),
      ...GC("Deer"),
      ...GC("Wildcat"),
      ...vC("Radar"),
      ...vC("Inactive Radar"),
      ...vC("Active Radar"),
      ...pC("Magenta"),
      ...pC("Light Gray"),
      ...pC("Red"),
      ...pC("White"),
      ...pC("Orange"),
      ...pC("Light Blue"),
      ...pC("Yellow"),
      ...pC("Lime"),
      ...pC("Pink"),
      ...pC("Gray"),
      ...pC("Cyan"),
      ...pC("Purple"),
      ...pC("Blue"),
      ...pC("Brown"),
      ...pC("Green"),
      ...pC("Black"),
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
        const CC = "Lunite Auto Miner";
        return {
          [CC]: {
            positions: [{
              block: CC,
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
          [`${CC}|meta|rot2`]: {
            positions: [{
              block: `${CC}|meta|rot2`,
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
          [`${CC}|meta|rot3`]: {
            positions: [{
              block: `${CC}|meta|rot3`,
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
          [`${CC}|meta|rot4`]: {
            positions: [{
              block: `${CC}|meta|rot4`,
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
        const CC = {
            1: CC => ({
              x: 0,
              z: CC
            }),
            2: CC => ({
              x: CC,
              z: 0
            }),
            3: CC => ({
              x: 0,
              z: -CC
            }),
            4: CC => ({
              x: -CC,
              z: 0
            })
          },
          FC = {};
        for (let zC = 1; zC <= 4; zC++) {
          const wC = 1 === zC ? "" : `|meta|rot${zC}`;
          FC[`${IC.e[0].block}${wC}`] = {
            positions: IC.e.map((FC => {
              let {
                block: IC,
                y: cC,
                z: gC
              } = FC;
              return {
                block: `${IC}${wC}`,
                y: cC,
                ...CC[zC](gC)
              }
            }))
          }
        }
        return FC
      }(),
      ... function() {
        const CC = {};
        for (let FC = 1; FC <= IC.k; FC++) {
          const zC = (0, IC.lc)(FC),
            wC = IC.o[FC - 1],
            cC = [{
              block: zC,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const CC of IC.h)
            for (let FC = 1; FC <= wC; FC++) {
              if ("southwest" === CC && 1 === FC) continue;
              const {
                x: zC,
                z: wC
              } = IC.i[CC];
              cC.push({
                block: (0, IC.hc)(CC, FC),
                x: zC,
                y: FC - 1,
                z: wC
              })
            }
          CC[zC] = {
            positions: cC
          }
        }
        return CC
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
        const CC = {};
        wC.f.finish();
        for (const FC in wC.h) {
          const {
            model: zC,
            meta: IC
          } = wC.h[FC];
          if ("door" === zC && !FC.includes("|") && !FC.startsWith("_") && FC === IC.rootName)
            for (let wC = 1; wC <= 4; wC++)
              for (const zC of [!1, !0]) {
                const IC = (0, gC.n)(FC, wC, zC);
                CC[IC] = {
                  positions: [{
                    block: IC,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, gC.n)(`_${FC} Top`, wC, zC),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return CC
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

    function kC(CC) {
      return {
        [`${CC} Banner`]: {
          positions: [{
            block: `${CC} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${CC} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${CC} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${CC} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${CC} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${CC} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${CC} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${CC} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${CC} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${CC} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${CC} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${CC} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${CC} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${CC} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function GC(CC) {
      const FC = (0, cC.Fb)(CC);
      return {
        [FC]: {
          positions: [{
            block: FC,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FC} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${FC} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${FC} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${FC}|meta|rot2`]: {
          positions: [{
            block: `${FC}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FC} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${FC} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${FC} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${FC}|meta|rot3`]: {
          positions: [{
            block: `${FC}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FC} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${FC} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${FC} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${FC}|meta|rot4`]: {
          positions: [{
            block: `${FC}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${FC} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${FC} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${FC} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function vC(CC) {
      const FC = `_${CC} Back`,
        zC = `_${CC} Dish`;
      return {
        [CC]: {
          positions: [{
            block: CC,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: FC,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: zC,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${CC}|meta|rot2`]: {
          positions: [{
            block: `${CC}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${FC}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${zC}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${CC}|meta|rot3`]: {
          positions: [{
            block: `${CC}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${FC}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${zC}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${CC}|meta|rot4`]: {
          positions: [{
            block: `${CC}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${FC}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${zC}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function pC(CC) {
      const FC = `Small ${CC} Pod`;
      return {
        [FC]: {
          positions: [{
            block: FC,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${CC} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${CC} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const MC in yC) {
      for (const CC of yC[MC].positions)
        if (CC.id = wC.h[CC.block].id, MC === CC.block && (0 !== CC.x || 0 !== CC.y || 0 !== CC.z)) throw new Error(`Multiblock "${MC}" has main block "${CC.block}" at non-origin position (${CC.x}, ${CC.y}, ${CC.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      yC[wC.h[MC].id] = yC[MC]
    }
    const nC = {};
    for (const MC in yC)
      for (const {
          block: CC,
          x: FC,
          y: zC,
          z: IC
        }
        of yC[MC].positions) {
        const cC = {
          mainMultiblock: MC,
          compX: FC,
          compY: zC,
          compZ: IC
        };
        nC[CC] = cC, nC[wC.h[CC].id] = cC
      }
  },
  44763: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      f: () => wC
    });
    const IC = ["creative", "useCreativeInventory"];

    function wC(CC) {
      return Boolean(CC("creative")) || Boolean(CC("useCreativeInventory"))
    }
  },
  39618: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      f: () => yC,
      g: () => gC,
      h: () => wC,
      j: () => IC
    });
    const IC = {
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
      wC = "/textures/dayNight/sun.png",
      cC = "/textures/dayNight/moon.png",
      gC = "/textures/dayNight/stars",
      yC = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  46025: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => cC,
      g: () => yC,
      i: () => gC,
      m: () => GC
    });
    const IC = 64,
      wC = 8e3,
      cC = 20,
      gC = 10,
      yC = 5e3,
      kC = yC + 3e3;

    function GC(CC, FC) {
      const zC = JSON.stringify(FC);
      return 0 === CC.length || CC.length > IC || zC.length > wC ? (console.error(`Not sending game message ${JSON.stringify(CC.slice(0,IC))}: its type must be 1-${IC} characters and its data's JSON at most ${wC} (${zC.length})`), null) : {
        Dy: CC,
        uy: zC
      }
    }
  },
  44749: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      d: () => yC
    });
    var IC = zC(169),
      wC = zC(10777);
    const cC = new Set(wC.i),
      gC = new Map;

    function yC(CC, FC) {
      let zC = gC.get(FC);
      void 0 === zC && (zC = new Map, gC.set(FC, zC));
      let wC = zC.get(CC);
      return void 0 === wC && (wC = `${CC}${(0,IC.q)(FC)}`, zC.set(CC, wC)), wC
    }
  },
  54894: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC
    });
    const IC = {
      SG: 1,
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
for (const CC in modules) Object.freeze(modules[CC]);