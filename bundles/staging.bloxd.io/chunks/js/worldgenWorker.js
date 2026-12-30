/*! For license information please see 49qi7v.worldgenWorker.b1217673.chunk.js.LICENSE.txt */
(() => {
  var KK = {
      66855: (KK, wK, iK) => {
        iK.d(wK, {
          d: () => Vw
        });
        var pK = iK(66953),
          aK = iK(66874),
          AK = iK(66987);

        function XK(KK) {
          let wK = 2166136261;
          for (let iK = 0; iK < KK.length; iK++) wK = Math.imul(wK ^ KK.charCodeAt(iK), 16777619);
          return wK
        }

        function VK(KK, wK, iK) {
          let pK = Math.imul(KK, 668265261) ^ Math.imul(wK, 374761393) ^ iK;
          return pK = Math.imul(pK ^ pK >>> 15, 2246822507), pK = Math.imul(pK ^ pK >>> 13, 3266489909), pK ^= pK >>> 16, (pK >>> 0) / 4294967296
        }

        function rK(KK, wK, iK, pK) {
          return VK(KK, iK, pK ^ Math.imul(wK, 1540483477))
        }
        const QK = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const WK = .3,
          UK = 528734635,
          vK = {
            dustFlats: .75,
            scorchedMesa: WK,
            shatteredHighlands: WK,
            ruinFields: WK,
            saltFlats: WK,
            survivorGrove: 0
          };

        function sK(KK, wK, iK) {
          return VK(KK, wK, iK ^ UK)
        }

        function jK(KK, wK, iK, pK) {
          return 36 * (1 === pK ? KK : wK) + 2 + Math.floor(32 * VK(KK, wK, iK ^ UK ^ pK))
        }
        var tK = iK(66863);
        const RK = 160,
          cK = 10,
          PK = 3 * (Math.ceil(50 / 6) + 1) + 2 + cK,
          uK = .9238795325112867,
          YK = .7071067811865476,
          qK = .3826834323650898,
          gK = [
            [1, 0],
            [uK, qK],
            [YK, YK],
            [qK, uK]
          ].flatMap((KK => {
            let [wK, iK] = KK;
            return [
              [wK, iK],
              [-iK, wK],
              [-wK, -iK],
              [iK, -wK]
            ]
          }));

        function IK(KK, wK, iK) {
          let {
            salt: pK,
            globalHeight: aK
          } = KK;
          const AK = 625341585 ^ pK,
            XK = RK - 2 * PK,
            rK = wK * RK + PK + Math.floor(VK(wK, iK, 1 ^ AK) * XK),
            QK = iK * RK + PK + Math.floor(VK(wK, iK, 2 ^ AK) * XK),
            WK = Math.round(-8 + aK.getOctaves(rK, QK)),
            UK = -46 + Math.floor(7 * VK(wK, iK, 3 ^ AK)),
            vK = WK - UK;
          if (vK < 20 || vK > 50) return null;
          const sK = Math.ceil(vK / 6);
          return {
            x: rK,
            z: QK,
            topY: WK,
            floorY: UK,
            turns: sK,
            pitch: vK / sK,
            radius: 3 * (sK + 1) + 2
          }
        }

        function LK(KK, wK, iK, pK) {
          const aK = IK(KK, wK, iK);
          if (!aK || "saltFlats" !== pK(aK.x, aK.z)) return null;
          const AK = aK.radius + cK + 2;
          for (const [XK, VK] of gK)
            for (const KK of [AK, AK / 2])
              if ("saltFlats" !== pK(Math.round(aK.x + XK * KK), Math.round(aK.z + VK * KK))) return null;
          return aK
        }

        function HK(KK, wK, iK, pK) {
          const aK = wK - KK.x,
            AK = iK - KK.z,
            XK = Math.sqrt(aK * aK + AK * AK);
          if (XK >= KK.radius + cK) return null;
          if (XK >= KK.radius) {
            const wK = XK - KK.radius,
              iK = Math.floor(wK),
              aK = Math.min(Math.max(pK, KK.topY - iK), KK.topY + iK);
            return aK + Math.round((pK - aK) * wK / cK)
          }
          const VK = function(KK, wK) {
              const iK = Math.abs(KK),
                pK = Math.abs(wK);
              if (0 === iK && 0 === pK) return 0;
              const aK = Math.min(iK, pK) / Math.max(iK, pK);
              let AK = aK * (Math.PI / 4 + .273 * (1 - aK)) / (2 * Math.PI);
              return pK > iK && (AK = .25 - AK), KK < 0 && (AK = .5 - AK), wK < 0 ? 1 - AK : AK
            }(aK, AK),
            rK = (KK.radius - XK) / 3 - VK,
            QK = Math.floor(rK);
          if (QK < 0) return KK.topY;
          if (QK >= KK.turns) return KK.floorY;
          const WK = 3 * (rK - QK) >= 2 ? 1 : 0;
          return Math.round(KK.topY - KK.pitch * (QK + VK)) + WK
        }

        function hK(KK, wK, iK) {
          const pK = KK.radius + cK,
            aK = wK - KK.x,
            AK = iK - KK.z;
          return aK * aK + AK * AK < pK * pK
        }
        const NK = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          bK = ["Chalk", "Sand", "Clay"],
          CK = -40,
          DK = -20,
          JK = .05;
        class MK {
          constructor(KK, wK, iK, pK) {
            this.source = KK, this.fine = iK, this.lookAt = pK, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
            const aK = KK => wK[KK].id;
            this.upperBandIds = bK.map(aK), this.bandIds = NK.map(aK), this.copperId = aK("Copper Ore"), this.clayId = aK("Clay"), this.gravelId = aK("Gravel")
          }
          carveGround(KK, wK, iK) {
            const pK = this.cellHole(KK, wK);
            return pK ? HK(pK, KK, wK, iK) : null
          }
          taking(KK, wK) {
            const iK = this.cellHole(KK, wK);
            return iK && hK(iK, KK, wK) ? iK : null
          }
          clearsPrefab(KK, wK, iK, pK, aK) {
            const AK = iK + PK;
            for (let XK = Math.floor((KK - AK) / RK); XK <= Math.floor((KK + AK) / RK); XK++)
              for (let VK = Math.floor((wK - AK) / RK); VK <= Math.floor((wK + AK) / RK); VK++) {
                const AK = this.holeIn(XK, VK);
                if (AK && aK >= AK.floorY - tK.f && pK <= AK.topY + cK) {
                  const pK = AK.radius + cK + iK;
                  if ((AK.x - KK) ** 2 + (AK.z - wK) ** 2 < pK * pK) return !1
                }
              }
            return !0
          }
          wallBlock(KK, wK, iK, pK) {
            const aK = this.taking(KK, iK);
            if (!aK || pK >= aK.topY) return 0;
            if (wK === pK && wK <= aK.floorY) return this.fine(KK, iK) > .2 ? this.clayId : this.gravelId;
            if (wK >= CK && wK <= DK && rK(KK, wK, iK, 1779033703 ^ this.source.salt) < JK) return this.copperId;
            const AK = Math.floor((-10 - wK - Math.round(this.fine(KK, iK))) / 3);
            return AK < 0 ? this.upperBandIds[-AK % this.upperBandIds.length] : this.bandIds[Math.min(AK, this.bandIds.length - 1)]
          }
          cellHole(KK, wK) {
            return this.holeIn(Math.floor(KK / RK), Math.floor(wK / RK))
          }
          holeIn(KK, wK) {
            if (KK === this.lastCellX && wK === this.lastCellZ) return this.lastHole;
            const iK = 65536 * KK + wK;
            let pK = this.cells.get(iK);
            return void 0 === pK && (this.cells.size >= 4096 && this.cells.clear(), pK = LK(this.source, KK, wK, this.lookAt), this.cells.set(iK, pK)), this.lastCellX = KK, this.lastCellZ = wK, this.lastHole = pK, pK
          }
        }
        var OK = iK(66938),
          dK = iK(66867);
        const fK = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class eK {
          constructor(KK, wK, iK, pK, aK, AK) {
            this.TU = wK, this.chances = aK, this.mound = AK, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = iK.salt ^ XK(pK), this.sinkholes = iK.sinkholes;
            const VK = wK => KK[wK].id;
            this.ids = {
              deadBush: VK("Dead Bush"),
              rock1: VK("Andesite"),
              rock2: VK("Stone"),
              rock3: VK("Messy Stone"),
              rubble1: VK("Mossy Messy Stone"),
              rubble2: VK("Cracked Stone Bricks"),
              rubble3: VK("Messy Stone"),
              dryCactus: VK("Dry Fat Cactus"),
              bone: VK("Bone Block"),
              grass: VK("Grass"),
              tallGrass: VK("Tall Grass"),
              tallGrassTop: VK("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(KK, wK, iK, pK, aK, AK, XK) {
            const rK = this.mound(pK, AK);
            if (rK) {
              const VK = XK + 1 - aK;
              for (let aK = 0; aK < rK.height && VK + aK < this.TU; aK++) VK + aK >= 0 && KK.set(pK - wK, VK + aK, AK - iK, rK.block);
              return
            }
            const QK = VK(pK, AK, this.salt);
            let WK = 0;
            for (const vK of dK.e) {
              var UK;
              if (WK += null !== (UK = this.chances[vK]) && void 0 !== UK ? UK : 0, QK < WK) return void(fK.has(vK) && this.sinkholes.taking(pK, AK) || this.place(KK, pK - wK, XK + 1 - aK, AK - iK, vK, VK(pK, AK, 1540483477 ^ this.salt)))
            }
          }
          place(KK, wK, iK, pK, aK, AK) {
            const XK = (aK, AK) => {
                iK + aK >= 0 && iK + aK < this.TU && KK.set(wK, iK + aK, pK, AK)
              },
              VK = this.ids;
            if ("rock" === aK) {
              const KK = AK < .5 ? VK.rock1 : AK < .8 ? VK.rock2 : VK.rock3;
              XK(0, KK), AK < .3 && XK(1, KK)
            } else "rubble" === aK ? XK(0, AK < .55 ? VK.rubble1 : AK < .75 ? VK.rubble2 : VK.rubble3) : "dryCactus" === aK ? (XK(0, VK.dryCactus), AK < .5 && XK(1, VK.dryCactus)) : "tallGrass" === aK ? (XK(0, VK.tallGrass), XK(1, VK.tallGrassTop)) : XK(0, VK[aK])
          }
        }
        class oK extends OK.g {
          constructor(KK, wK, iK, pK, aK, AK) {
            super(KK, wK, iK, pK, aK, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = AK, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0, this.floraSalt = 0;
            const XK = {};
            for (const VK of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) XK[VK] = wK[VK].id;
            this.ids = XK, this.lowsoilBlockType = XK.Dirt
          }
          init() {
            super.init();
            const KK = new eK(this.blockMetadata, this.TU, this.noise, this.seed, this.floraChances, ((KK, wK) => this.mound(KK, wK)));
            this.floraGenerator = KK, this.floraSalt = KK.salt
          }
          wastelandTables() {
            return {
              shared: this.noise.shared,
              look: this.key,
              heights: this.heightNoises(),
              canyonCut: this.canyonStrength * this.canyonDepth,
              outcropChance: this.outcropChance,
              floraSalt: this.floraSalt,
              floraChances: this.floraChances
            }
          }
          getHeightmapVal(KK, wK) {
            const iK = this.getGroundHeight(KK, wK);
            return this.canyonStrength > 0 ? iK - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(KK, wK) : iK
          }
          carveGround(KK, wK, iK) {
            return this.noise.sinkholes.carveGround(KK, wK, iK)
          }
          allowsPrefab(KK, wK, iK, pK, aK) {
            return this.noise.sinkholes.clearsPrefab(KK, wK, iK, pK, aK)
          }
          getTopsoilBlock(KK, wK, iK) {
            const pK = this.noise.sinkholes.wallBlock(KK, wK, iK, wK);
            return pK || (this.outcropDistance(KK, iK) <= 2 ? function(KK, wK, iK, pK) {
              return rK(KK, wK, iK, pK ^ UK) < .85
            }(KK, wK, iK, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(KK, wK, iK))
          }
          soilTop(KK, wK, iK) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(KK, wK, iK, pK) {
            const aK = this.noise.sinkholes.wallBlock(KK, wK, iK, pK);
            return aK || (wK >= pK - 2 && this.outcropDistance(KK, iK) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(KK, wK, iK, pK))
          }
          soilBelow(KK, wK, iK, pK) {
            return this.copperSeam(KK, wK, iK) || this.lowsoilBlockType
          }
          outcropDistance(KK, wK) {
            const iK = function(KK, wK, iK, pK) {
              const aK = Math.floor(KK / 36),
                AK = Math.floor(wK / 36);
              return sK(aK, AK, iK) >= pK ? 1 / 0 : Math.abs(KK - jK(aK, AK, iK, 1)) + Math.abs(wK - jK(aK, AK, iK, 2))
            }(KK, wK, this.noise.salt, this.outcropChance);
            return iK <= 2 && this.noise.sinkholes.taking(KK, wK) ? 1 / 0 : iK
          }
          mound(KK, wK) {
            const iK = function(KK, wK, iK, pK) {
              return 0 === pK || 1 === pK && VK(KK, wK, iK ^ UK ^ 3) < .5 ? 2 - pK : 0
            }(KK, wK, this.noise.salt, this.outcropDistance(KK, wK));
            return iK > 0 ? {
              block: this.ids["Copper Ore"],
              height: iK
            } : null
          }
          copperSeam(KK, wK, iK) {
            return function(KK, wK, iK, pK, aK) {
              const AK = 1013904242 ^ pK;
              if ((7 & wK) !== (7 & AK) || rK(KK >> 3, wK, iK >> 3, AK) >= .5) return !1;
              const XK = aK(KK, iK);
              return XK > .05 && XK < .95 && rK(KK, wK, iK, AK) < .75
            }(KK, wK, iK, this.noise.salt, ((KK, wK) => this.noise.canyonDepth(KK, wK))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(KK, wK, iK) {
            const pK = this.noise.patch(KK + 900, iK);
            return pK > .45 ? this.ids.Sand : pK < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }
        var FK = iK(66977);

        function ZK(KK) {
          return KK < 0 ? 0 : KK > 1 ? 1 : KK
        }
        class xK {
          constructor(KK, wK, iK) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = function(KK) {
              return XK(`${KK}Wasteland`)
            }(KK);
            const pK = (0, FK.i)(KK);
            this.sinkholes = new MK({
              salt: this.salt,
              globalHeight: pK
            }, wK, ((KK, wK) => this.fine(KK, wK)), ((KK, wK) => {
              return pK = iK(KK, wK), Object.hasOwn(QK, pK.key) ? pK.key : null;
              var pK
            })), this.canyon = new aK.i([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${KK}WastelandCanyon`), this.canyonWarp = new aK.i([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${KK}WastelandCanyonWarp`), this.canyonMask = new aK.i([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${KK}WastelandCanyonMask`), this.patchNoise = new aK.i([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${KK}WastelandPatch`), this.fineNoise = new aK.i([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${KK}WastelandFine`), this.shared = {
              salt: this.salt,
              globalHeight: pK,
              canyon: this.canyon,
              canyonWarp: this.canyonWarp,
              canyonMask: this.canyonMask,
              patch: this.patchNoise,
              fine: this.fineNoise
            }
          }
          canyonDepth(KK, wK) {
            if (KK === this.canyonAtX && wK === this.canyonAtZ) return this.canyonAt;
            let iK = 0;
            const pK = ZK(2.5 * (this.canyonMask.getOctaves(KK, wK) + .15));
            if (pK > 0) {
              const aK = Math.abs(this.canyon.getOctaves(KK + this.canyonWarp.getOctaves(KK, wK), wK + this.canyonWarp.getOctaves(KK + 311, wK - 173))),
                AK = .09 * pK;
              if (aK < AK) {
                const KK = ZK((AK - aK) / (.45 * AK));
                iK = KK * KK * (3 - 2 * KK)
              }
            }
            return this.canyonAtX = KK, this.canyonAtZ = wK, this.canyonAt = iK, iK
          }
          patch(KK, wK) {
            return this.patchNoise.getOctaves(KK, wK)
          }
          fine(KK, wK) {
            return this.fineNoise.getOctaves(KK, wK)
          }
        }
        var yK = iK(4752),
          zK = iK(430),
          SK = iK(66961),
          mK = iK(66959);
        const TK = "oldWorks";

        function GK(KK) {
          return Uint8Array.from(atob(KK), (KK => KK.charCodeAt(0)))
        }
        let EK = null;

        function kK() {
          return EK ??= function() {
            const KK = new SK.c;
            return KK.set(0, 0, 0, GK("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")), KK.set(0, 1, 0, GK("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new mK.b(TK, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, KK)
          }(), EK
        }
        const lK = 3,
          nK = 6,
          BK = {
            name: TK,
            get schematic() {
              return kK()
            },
            groundingPoints: [{
              localX: 5,
              localZ: 5
            }, {
              localX: 5,
              localZ: 23
            }, {
              localX: 23,
              localZ: 5
            }, {
              localX: 23,
              localZ: 23
            }],
            groundingRadius: 4,
            clearingRadiusSquared: 324,
            undergroundYInterval: null,
            yOffset: -16,
            transformationsEnabled: !0,
            chestLocations: [{
              localX: 7,
              localY: 2,
              localZ: 18,
              qualityDistribution: new yK.h([{
                value: zK.e.UNCOMMON,
                weight: 1
              }, {
                value: zK.e.RARE,
                weight: 2
              }, {
                value: zK.e.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new yK.h([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function Kw(KK, wK, iK) {
          return (0, OK.hb)(KK, [{
            prefab: BK,
            frequency: iK
          }, ...OK.c.map((KK => ({
            prefab: KK,
            frequency: wK
          })))])
        }
        class ww extends oK {
          constructor(KK, wK, iK, AK, XK, VK) {
            super(KK, wK, iK, `${AK}DustFlats`, XK, VK, Kw(pK.o.MEDIUM, 1.25, lK)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = vK.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new aK.i([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${AK}DustFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(KK, wK) {
            return -2 + this.height.getOctaves(KK, wK)
          }
          soilTop(KK, wK, iK) {
            const pK = this.noise.patch(KK, iK);
            if (pK > .45) return this.ids.Gravel;
            if (pK < -.55) return this.ids.Sand;
            const aK = this.noise.fine(KK, iK);
            return aK > .3 ? this.ids["Messy Dirt"] : aK < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class iw extends oK {
          constructor(KK, wK, iK, pK, AK, XK) {
            super(KK, wK, iK, `${pK}ScorchedMesa`, AK, XK), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = vK.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new aK.i([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${pK}ScorchedMesaHeight`);
            const VK = this.ids;
            this.bandPalette = [VK["Orange Baked Clay"], VK["Baked Clay"], VK["Orange Baked Clay"], VK["Brown Baked Clay"], VK["Red Baked Clay"], VK["Orange Baked Clay"], VK["Yellow Baked Clay"], VK["Baked Clay"], VK["Light Gray Baked Clay"], VK["Red Baked Clay"], VK["White Baked Clay"], VK["Brown Baked Clay"]]
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(KK, wK) {
            const iK = this.height.getOctaves(KK, wK) + 8;
            if (iK <= 6) return .6 * iK;
            const pK = (iK - 6) / 9,
              aK = Math.floor(pK);
            return 3.6 + 9 * (aK + ZK((pK - aK - .7) / .3)) * 1.5
          }
          soilTop(KK, wK, iK) {
            return wK >= 12 ? this.ids["Red Sand"] : this.noise.fine(KK, iK) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(KK, wK, iK, pK) {
            return wK >= pK - 1 ? this.ids["Red Sand"] : this.getStrataBlock(KK, wK, iK, pK) || this.lowsoilBlockType
          }
          getStrataBlock(KK, wK, iK, pK) {
            if (wK < -8) return 0;
            const aK = this.noise.patch(.25 * KK, .25 * iK),
              AK = Math.floor((wK + 4 * aK) / 3);
            return function(KK, wK, iK, pK, aK, AK, XK) {
              const QK = 1541459225 ^ pK;
              return aK > .15 && wK >= XK - 16 && VK(AK, 1, QK) < .25 && rK(KK, wK, iK, QK) < .06
            }(KK, wK, iK, this.noise.salt, aK, AK, pK) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(VK(AK, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(KK, wK, iK) {
            return this.ids["Red Sand"]
          }
        }
        class pw extends oK {
          constructor(KK, wK, iK, pK, AK, XK) {
            super(KK, wK, iK, `${pK}ShatteredHighlands`, AK, XK), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = vK.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new aK.i([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${pK}HighlandsRidge1`), this.ridge2 = new aK.i([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${pK}HighlandsRidge2`), this.bumps = new aK.i([{
              amplitude: 6,
              frequency: .02
            }], `${pK}HighlandsBumps`)
          }
          heightNoises() {
            return [this.ridge1, this.ridge2, this.bumps]
          }
          getGroundHeight(KK, wK) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(KK, wK)) - Math.abs(this.ridge2.getOctaves(KK, wK))) - 25 + this.bumps.getOctaves(KK, wK)
          }
          soilTop(KK, wK, iK) {
            const pK = this.noise.fine(KK, iK);
            return wK > 58 ? pK > .35 ? this.ids.Gravel : pK < -.4 ? this.ids.Andesite : this.ids.Stone : wK > 36 ? pK > .25 ? this.ids.Gravel : pK < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : pK > .3 ? this.ids["Messy Dirt"] : pK < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(KK, wK, iK, pK) {
            const aK = this.peakSeam(KK, wK, iK);
            return 0 !== aK ? aK : wK > 50 ? this.ids.Stone : wK > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(KK, wK, iK, pK) {
            return this.peakSeam(KK, wK, iK)
          }
          peakSeam(KK, wK, iK) {
            const pK = function(KK, wK, iK, pK) {
              if (wK <= 40 || wK % 3 !== 0) return null;
              const aK = 2600822924 ^ pK,
                AK = VK(wK, 0, aK),
                XK = AK < .4 ? "Coal Ore" : AK < .7 ? "Iron Ore" : null;
              return null === XK || rK(KK >> 2, wK, iK >> 2, aK) >= .25 ? null : rK(KK, wK, iK, aK) < .65 ? XK : null
            }(KK, wK, iK, this.noise.salt);
            return pK ? this.ids[pK] : 0
          }
        }
        class aw extends oK {
          constructor(KK, wK, iK, AK, XK, VK) {
            super(KK, wK, iK, `${AK}RuinFields`, XK, VK, Kw(pK.o.HIGH, 2.25, nK)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = vK.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new aK.i([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${AK}RuinFieldsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(KK, wK) {
            return -3 + this.height.getOctaves(KK, wK)
          }
          soilTop(KK, wK, iK) {
            const pK = VK(KK, iK, 461845907 ^ this.noise.salt);
            return pK < .05 ? this.ids["Mossy Messy Stone"] : pK < .08 ? this.ids["Messy Stone"] : pK < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(KK, iK) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class Aw extends oK {
          constructor(KK, wK, iK, pK, AK, XK) {
            super(KK, wK, iK, `${pK}SaltFlats`, AK, XK), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = vK.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new aK.i([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${pK}SaltFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(KK, wK) {
            return -8 + this.height.getOctaves(KK, wK)
          }
          soilTop(KK, wK, iK) {
            const pK = this.noise.patch(KK, iK);
            return pK > .5 ? this.ids.Sand : pK < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(KK, wK, iK, pK) {
            return wK >= pK - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(KK, wK, iK, pK) {
            return this.noise.sinkholes.wallBlock(KK, wK, iK, pK)
          }
        }
        class Xw extends oK {
          constructor(KK, wK, iK, pK, AK, XK) {
            super(KK, wK, iK, `${pK}SurvivorGrove`, AK, XK), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = vK.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new aK.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${pK}SurvivorGroveHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(KK, wK) {
            return -3 + this.height.getOctaves(KK, wK)
          }
          soilTop(KK, wK, iK) {
            return this.noise.fine(KK, iK) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(KK, wK, iK) {
            return this.ids.Dirt
          }
        }
        const Vw = {
          buildBiomes: function(KK) {
            let {
              TU: wK,
              blockMetadata: iK,
              worldGenerator: pK,
              seed: aK,
              biomeOpts: XK,
              biomeAt: VK
            } = KK;
            const rK = [wK, iK, pK, aK, XK, new xK(aK, iK, VK)],
              WK = {
                dustFlats: new ww(...rK),
                scorchedMesa: new iw(...rK),
                shatteredHighlands: new pw(...rK),
                ruinFields: new aw(...rK),
                saltFlats: new Aw(...rK),
                survivorGrove: new Xw(...rK)
              },
              UK = (0, AK.j)(iK);
            return Object.keys(QK).map((KK => ({
              biome: WK[KK],
              frequency: QK[KK],
              altBiome: null,
              ...UK
            })))
          }
        }
      },
      405: (KK, wK, iK) => {
        iK.d(wK, {
          b: () => pK
        });
        class pK {
          constructor(KK, wK) {
            this.keyToValueTable = KK, this.valueToKeyTable = void 0;
            const iK = {};
            for (const pK in this.keyToValueTable) {
              const KK = this.keyToValueTable[pK];
              if (void 0 !== iK[KK]) throw new Error(`Duplicate value found in bi-directional table: ${String(KK)}`);
              iK[KK] = "string" === wK ? pK : Number(pK)
            }
            this.valueToKeyTable = iK
          }
          get(KK) {
            return this.keyToValueTable[KK]
          }
          entries() {
            return Object.keys(this.keyToValueTable).map((KK => {
              const wK = this.keyToValueTable[KK];
              return [this.valueToKeyTable[wK], wK]
            }))
          }
          reverseGet(KK) {
            return this.valueToKeyTable[KK]
          }
        }
      },
      66959: (KK, wK, iK) => {
        iK.d(wK, {
          b: () => aK
        });
        var pK = iK(66961);
        class aK {
          constructor(KK, wK, iK, aK) {
            let AK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new pK.c,
              XK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              VK = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              rK = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = KK, this.startOffset = wK, this.dimensions = iK, this.rleChunkStorage = aK, this.blockData = AK, this.pasteOffset = XK, this.lobbyCode = VK, this.disjoint = rK
          }
          getRLEChunk(KK, wK, iK) {
            return this.rleChunkStorage.get(KK, wK, iK)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const KK = [0, 0, 0];
            for (const {
                x: wK,
                y: iK,
                z: pK
              }
              of this.rleChunkStorage) KK[0] = wK, KK[1] = iK, KK[2] = pK, yield KK
          }
        }
      },
      66961: (KK, wK, iK) => {
        iK.d(wK, {
          c: () => pK
        });
        class pK {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(KK, wK, iK, pK) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const aK = 1023 & KK | (1023 & wK) << 10 | (1023 & iK) << 20;
            let AK = pK;
            if (rK(KK) && rK(wK) && rK(iK) || (AK = new QK(KK, wK, iK, pK), this.hasBoxes = !0), Math.abs(KK) < 512 && Math.abs(wK) < 512 && Math.abs(iK) < 512) {
              const KK = this.unbox(this.zeroStorage.get(aK));
              return this.zeroStorage.has(aK) || this.itemCount++, this.zeroStorage.set(aK, AK), KK
            }
            const XK = KK >> 10 & 1023 | (wK >> 10 & 1023) << 10 | (iK >> 10 & 1023) << 20;
            let VK = this.storage.get(XK);
            VK || (VK = new Map, this.storage.set(XK, VK));
            const WK = this.unbox(VK.get(aK));
            return VK.has(aK) || this.itemCount++, VK.set(aK, AK), WK
          }
          get(KK, wK, iK) {
            var pK;
            const aK = 1023 & KK | (1023 & wK) << 10 | (1023 & iK) << 20;
            if (Math.abs(KK) < 512 && Math.abs(wK) < 512 && Math.abs(iK) < 512) return this.unbox(this.zeroStorage.get(aK));
            const AK = KK >> 10 & 1023 | (wK >> 10 & 1023) << 10 | (iK >> 10 & 1023) << 20;
            return this.unbox(null === (pK = this.storage.get(AK)) || void 0 === pK ? void 0 : pK.get(aK))
          }
          remove(KK, wK, iK) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const pK = 1023 & KK | (1023 & wK) << 10 | (1023 & iK) << 20;
            if (Math.abs(KK) < 512 && Math.abs(wK) < 512 && Math.abs(iK) < 512) return void(this.zeroStorage.delete(pK) && this.itemCount--);
            const aK = KK >> 10 & 1023 | (wK >> 10 & 1023) << 10 | (iK >> 10 & 1023) << 20,
              AK = this.storage.get(aK);
            AK && AK.delete(pK) && this.itemCount--
          }
          removeBy(KK) {
            for (const {
                x: wK,
                y: iK,
                z: pK,
                val: aK
              }
              of this.iterate(!0)) {
              KK(wK, iK, pK, aK) && this.remove(wK, iK, pK)
            }
          }
          unbox(KK) {
            return this.hasBoxes && UK(KK) ? KK.val : KK
          }* iterate(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sK;
            const iK = this.mutationCount;
            for (const pK of wK(this.zeroStorage)) {
              if (!this.zeroStorage.has(pK)) continue;
              const wK = this.zeroStorage.get(pK);
              if (this.hasBoxes && UK(wK) ? yield {
                  x: wK.x,
                  y: wK.y,
                  z: wK.z,
                  val: wK.val
                } : yield {
                  x: aK(pK),
                  y: AK(pK),
                  z: XK(pK),
                  val: wK
                }, !KK && iK !== this.mutationCount) throw new jK
            }
            for (const pK of wK(this.storage)) {
              const aK = this.storage.get(pK);
              if (aK)
                for (const AK of wK(aK)) {
                  if (!aK.has(AK)) continue;
                  const wK = aK.get(AK);
                  if (this.hasBoxes && UK(wK) ? yield {
                      x: wK.x,
                      y: wK.y,
                      z: wK.z,
                      val: wK.val
                    } : yield {
                      x: VK(pK, AK, 0),
                      y: VK(pK, AK, 10),
                      z: VK(pK, AK, 20),
                      val: wK
                    }, !KK && iK !== this.mutationCount) throw new jK
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, vK)
          }
          forEachUnordered(KK) {
            this.zeroStorage.forEach(((wK, iK) => {
              this.hasBoxes && UK(wK) ? KK(wK.x, wK.y, wK.z, wK.val) : KK(aK(iK), AK(iK), XK(iK), wK)
            })), this.storage.forEach(((wK, iK) => {
              wK.forEach(((wK, pK) => {
                this.hasBoxes && UK(wK) ? KK(wK.x, wK.y, wK.z, wK.val) : KK(VK(iK, pK, 0), VK(iK, pK, 10), VK(iK, pK, 20), wK)
              }))
            }))
          } [Symbol.iterator]() {
            return this.iterate(!1)
          }
          clear() {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask, this.storage.clear(), this.zeroStorage.clear(), this.itemCount = 0, this.hasBoxes = !1
          }
          getNumItems() {
            return this.itemCount
          }
          getMutationCount() {
            return this.mutationCount
          }
          getNumItemsVerySlowly() {
            let KK = 0;
            for (const wK of this.storage.values()) KK += wK.size;
            return KK += this.zeroStorage.size, KK
          }
        }

        function aK(KK) {
          return KK << 22 >> 22
        }

        function AK(KK) {
          return KK << 12 >> 22
        }

        function XK(KK) {
          return KK << 2 >> 22
        }

        function VK(KK, wK, iK) {
          return ((KK >> iK & 1023) << 10 | wK >> iK & 1023) << 12 >> 12
        }

        function rK(KK) {
          return KK << 12 >> 12 === KK && (0 !== KK || 1 / KK > 0)
        }
        class QK {
          constructor(KK, wK, iK, pK) {
            this.x = KK, this.y = wK, this.z = iK, this.val = pK, WK.add(this)
          }
        }
        const WK = new WeakSet;

        function UK(KK) {
          return "object" === typeof KK && null !== KK && WK.has(KK)
        }

        function vK(KK) {
          return KK.keys()
        }

        function sK(KK) {
          return Array.from(KK.keys()).sort(((KK, wK) => KK - wK))
        }
        class jK extends Error {
          constructor() {
            super(`${pK.name} has been mutated during iteration`)
          }
        }
      },
      66931: (KK, wK, iK) => {
        iK.d(wK, {
          c: () => pK,
          f: () => XK
        });
        class pK {
          constructor(KK, wK, iK) {
            var pK;
            this.name = KK, this.max = wK, this.uZ = iK, this.head = new VK(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const aK = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), iK);
            null === (pK = aK.unref) || void 0 === pK || pK.call(aK)
          }
          setMax(KK) {
            for (this.max = KK; this.size > KK;) this.drop(this.head.prev)
          }
          partition() {
            return new aK(this)
          }
          stats() {
            return {
              name: this.name,
              size: this.size,
              max: this.max,
              hits: this.hits,
              misses: this.misses
            }
          }
          recordLookup(KK) {
            if (void 0 !== KK) return this.hits++, KK.epoch = this.epoch, this.head.next !== KK && (rK(KK), this.linkFirst(KK)), KK.value;
            this.misses++
          }
          add(KK) {
            this.dropIdleEntriesIfDue(Date.now()), KK.epoch = this.epoch, this.linkFirst(KK), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(KK, wK) {
            rK(KK), this.size--, this.add(wK)
          }
          dropIdleEntriesIfDue(KK) {
            KK - this.epochStartMs >= this.uZ && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = KK)
          }
          dropEntriesIdleSince(KK) {
            for (; this.size > 0 && this.head.prev.epoch < KK;) this.drop(this.head.prev)
          }
          drop(KK) {
            rK(KK), KK.entries.delete(KK.key), this.size--
          }
          linkFirst(KK) {
            const wK = this.head.next;
            KK.prev = this.head, KK.next = wK, wK.prev = KK, this.head.next = KK
          }
        }
        class aK {
          constructor(KK) {
            this.partitioner = KK, this.entries = new Map
          }
          get(KK, wK) {
            return this.partitioner.recordLookup(this.entries.get(XK(KK, wK)))
          }
          set(KK, wK, iK) {
            const pK = XK(KK, wK),
              aK = new VK(pK, iK, this.entries),
              AK = this.entries.get(pK);
            this.entries.set(pK, aK), void 0 === AK ? this.partitioner.add(aK) : this.partitioner.replace(AK, aK)
          }
        }
        const AK = 2 ** 25;

        function XK(KK, wK) {
          return KK > -AK && KK < AK && wK > -AK && wK < AK ? KK * (2 * AK) + wK : `${KK}|${wK}`
        }
        class VK {
          constructor(KK, wK, iK) {
            this.key = KK, this.value = wK, this.entries = iK, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function rK(KK) {
          KK.prev.next = KK.next, KK.next.prev = KK.prev
        }
      },
      66969: (KK, wK, iK) => {
        function pK(KK) {
          const wK = atob(KK),
            iK = new Uint8Array(wK.length);
          for (let pK = 0; pK < wK.length; pK++) iK[pK] = wK.charCodeAt(pK);
          return iK
        }
        iK.d(wK, {
          b: () => pK
        })
      },
      66938: (KK, wK, iK) => {
        iK.d(wK, {
          b: () => xK,
          c: () => HK,
          g: () => bK,
          i: () => mK,
          j: () => TK,
          l: () => nK,
          p: () => CK,
          q: () => oK,
          s: () => lK,
          w: () => kK,
          z: () => yK,
          D: () => DK,
          E: () => fK,
          F: () => JK,
          H: () => ZK,
          K: () => zK,
          M: () => OK,
          O: () => FK,
          R: () => MK,
          U: () => GK,
          Y: () => EK,
          _: () => SK,
          $: () => eK,
          db: () => dK,
          hb: () => NK
        });
        var pK = iK(66874),
          aK = iK(430),
          AK = iK(66946),
          XK = iK(66953),
          VK = iK(66959),
          rK = iK(66961),
          QK = iK(66969);

        function WK(KK, wK, iK) {
          const pK = new rK.c;
          for (const AK of iK) {
            const KK = pK.get(AK.chunkX, AK.chunkY, AK.chunkZ);
            if (!(0, aK.K)(KK)) throw new Error(`Duplicate chunk at ${AK.chunkX}, ${AK.chunkY}, ${AK.chunkZ}`);
            pK.set(AK.chunkX, AK.chunkY, AK.chunkZ, AK.rle)
          }
          return new VK.b(KK, {
            x: 0,
            y: 0,
            z: 0
          }, wK, pK)
        }
        const UK = {
          treeJungleLarge1: WK("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }]),
          treeJungleLarge2: WK("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }]),
          treeMapleLarge1: WK("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("7wMAAdIBGAAB0gEBAAHSAQQAAtIBFQAB0gECAAHSAQMAAdIBAQAB0gEBAAHSARoAAdIBuwYAAdIBHgAC0gEdAAHSAQEAAtIBHQAC0gEFAAHSAQEAAtIBGwAB0gEBAATSARQAAdIBHgAB0gECAAHSAQIAAeMPAwAC0gEVAAHSAQYAAtIBHAAB0gEBAAHSAQIAAdIB1wUAAtIBGwAC0gEhAALSAR0AAtIBBAAC0gEB4w8EAAHSAQ8ABdIBAwAB0gEBAALSARUAAeMPAtIBAeMPAtIBAgAB4w8E0gEBAAHSAREABNIBAQAB4w8BAAHSAQEAAdIBAQAB0gECAAHSARAAAdIBAwAC0gEDAAXSARQAAdIBAgAB0gEDAAHSAQEAAtIBGgAB0gEBAAHjDyEAAdIBtwUAAtIBGwAB0gEBAAHSAQEAAdIBBAAB0gEYAATSAQIAAdIBAgAB0gECAALSARAAAtIBAgAC0gEBAAHSAQQAAdIBAQAC0gENAAHSAQEAA9IBAQAC0gEDAALSAQEABdIBDwAB0gEBAALSAQEAAdIBBAAB4w8C0gECAALSAQEAAdIBDwAC0gEDAALSAQEABNIBAQAB0gEBAAHSAQ0AAdIBAQAD0gEBAAHSAQEABdIBAeMPAdIBAQAB0gESAAHjDwPSAQQABNIBAgAB0gEVAAHSAQIAAtIBAgAC0gEZAALSAQEAAdIBHQAB0gH6BAAB0gEcAAPSAR4AAtIBAwAC0gEYAAHSAQEAAdIBAwAB0gEBAATSAQIAAeMPAQAB0gENAAHSAQIAA9IBAQAC0gECAAHjDwHSAQHjDwMAAdIBDQAB0gEBAAnSAQIAAdIBAQAB0gEBAAPSAQwABNIBAgAB0gEBAALSAQIAA9IBAQAB0gEDAAHSAQwAAdIBAgAC0gEGAAHSAQQAAdIBAgAB0gENAAHSAQEAAdIBBgAC0gEB4w8B0gEBAALSAQIAAdIBDgAC0gEBAAHSAQIAAdIBAQAC0gEBAATSAQEAAdIBFAAB0gECAAHSAQMAAdIBAQAC0gEUAAHSAQQAAdIBAQAB0gEaAAHSAQEAAeMPlwUAAdIBAwAB0gEeAALSAQEAAtIBAgAC0gEWAATSAQEAA9IBBgAB0gEOAAHSAQIABtIBAeMPAdIBAQAB0gEDAALSAQ0AA9IBAwAC0gEBCQHSAQIJAdIBAQAB0gEBAAHSAQIAAdIBDAAE0gEDAAXSAQIAAdIBEQAC0gECAAHSAQcAAtIBAQAB0gEBAALSARAAAtIBAwAB0gEIAALSAQ8AAeMPAtIBCAAB0gEBAAPSAREAAtIBBwAD0gECAAHSAQEAAdIBEgAE0gEFAAHSAQEAAdIBFwAB0gECAALSAQEAAdIBlAUAAtIBHgAB0gEBAAHSAQQAAtIBGAAB0gEBAAHSAQIABNIBEgAD0gECAALSAQIAAdIBAQAB0gEC4w8C0gEQAAHSAQEAA9IBAgAB0gEBAAIJAQAC0gERAATSAQHjDwHSAQEAAtIBAwAB0gEEAALSARMAAtIBBQAB0gEBAAHSAQEABNIBDQAC0gECAAHSAQEAAdIBAgAB0gEGAALSARAAAdIBAgAB4w8IAALSAQHjDwHSARUAAtIBAgAD0gEBAAHSAQEAAdIBAQAB0gEWAAHSAQEABNIBFQAB0gEBAALSAQMAAdIBAwAB0gEUAAHSAQMAAdIBAQAB0gEBAAHjDwEAAdIBGgAB0gHaBAAB0gEFAAHSASMAA9IBDwAB0gEJAAHSAQIAAtIBAQAB0gEOAAHSAQ0AAdIBAQAB0gEBAAHSAQsAAdIBAgAB4w8B0gEEAAHSAQEJAgAB0gECAALSARAAAdIBBAAB0gEFAATSAQEAAdIBAeMPDgAB0gEJAAHSAQEAAeMPBdIBDwAB0gEBAAHSAQYAAtIBBAAC0gEPAAPSAQEAAdIBAeMPAtIBAwAB0gEBAAXSARMAAeMPAgAC0gECAAHSARQAA9IBAwAB0gEEAAPSAQEAAeMPAdIBEAAB0gECAAjSAQIAAdIBEgAD0gEBAAHSAQEAAtIBAQAB0gEZAAHSAQQAAdIBGwAB0gEBAALSAbYEAAPSASgAAdIBAQAC0gERAAHSAQIAAdIBAgACCQEAAdIBAQAC0gECAAHSARYAAgkCAAPSAQHjDwLSAQ4AAdIBAwAB0gEHAAHSAQIAAdIBAgAB0gEMAAHSAQEAAdIBAwAB0gEFAALSAQEAAQkBAATSAQwAAdIBAQAB0gECAALSAQYAAdIBAQABCQTSARAAAdIBBAAB0gEBAAHSAQEAAdIBAeMPAdIBAeMPAdIBEwAB0gEEAAEJCNIBEgAB0gEBAALSAQIAAtIBAQAE0gETAALSAQIAAtIBAQAB0gEEAALSARMAAdIBAQAG0gEXAATSAQIAAdIBGQAD0gEDAAHSAR0AAdIBAgAB0gG2BAAB0gEBAAHSARsAAdIBAQAB0gEBAAHjDwHSAQIAAQkDAAHSARcAAdIBBQAB0gEEAAHjDwLSARIAAdIBCAAB0gECAAHSAQHjDw8AAdIBBQAB0gEGAAHjDwHSAQEAAdIBEwAB4w8EAAHSAQEAAgkD0gEBAAHSARAAAdIBAQAB0gEBAAHSAQIAAeMPAwAC0gEBAALSAQ8AAtIBBAABCQMAAdIBAeMPA9IBEAAB0gECAAHSAQMAAgkEAATSAQ8AAeMPBdIBAgAB0gEBAAHSAQMAA9IBEQAB0gEFAAHSAQIAAdIBAgAC0gERAAHSAQEAAtIBAQAB0gEEAAHSARUABdIBAgAB0gEBAAHSARcAAdIBAQAC0gEGAAHSARcAAtIB4QEAAQmeAgABCRkAAdIBAQAB0gEDAAEJGAAC0gEBCQHSAQQAAdIBAgkWAATSAQMAAdIBFwAB0gECAAHSAQkAAdIBAQAB0gEXAAHSAQUABNIBEgAB0gEIAAEJBNIBEwAE0gEEAAPSAQEAAeMPAdIBEwAB0gEBAAHSAQYAAdIBAQAD0gEQAAHSAQHjDwHSAQIAAQkB0gEB4w8GAAPSAQ8AAtIBAQAB0gEGAAHjDwMAAtIBDgAD0gECAALSAQUAAdIBAQAD0gERAAHSAQEAAdIBBQAB0gEDAAHSARIAAdIBAQAC4w8BAAHSAQQAAdIBFwAB0gEFAAHSAR0AAdIBAQAB0gECAAHSARcAAdIB4QEAAgkeAAIJHgACCR4AAgkeAAIJHgACCR4AAgkeAAIJHgACCR4AAgkbAAIJAQACCRcAAeMPAQAB0gECCQIAAwkXAALSAQEAAdIBAgADCQUAAdIBEgAB0gEDAAHSAQEAAwkZAAHSAQIAAdIBAQkBAAIJBAAC0gEWAAEJAgABCQQAAdIBEQAB0gEDAAHSAQEAAQkBAAHSAQQABdIBDwAB0gECAAHSAQEAAQkBAAHSARkAAtIBAeMPAQABCQQAAdIBGQAB0gEBCQQAAdIBAQAB0gEBAAHSARMAAtIBAQABCQEAAdIBAwAB0gECAAHSAREAAeMPAtIBAQAB0gEBCQIAAdIBFwAB0gEBAAHSAQcAAdIBFwAB0gEEAALSARkAAdIBAwAC0gEBAAHSARsAAtIB3AEABAkcAAQJHQACCR4AAgkeAAIJHgACCR4AAgkdAAMJHQAECRwABAkWAAPSAQMAAwkYAALSAQQAAgkFAAHSAREAA9IBAeMPAwACCR4AAdIBAQkGAAHSARUAAdIBAgABCQHSAQUAAtIBEgAB0gEBAAHSAQIAAQkB0gEEAAHjDxUAAdIBAQAC0gEBCQcAAtIBFAAC0gEDAAHSAQMAAdIBAQAC0gEQAAHSAQEAAtIBBwAB0gEBAALSAREAAtIBBwAF0gEUAALSAQMAAdIBAQAD0gEUAAPSAQHjDwMAAdIBBAAB0gEUAALSAQEAAeMPAQAC0gEBAAHSAQEAAdIBFQAC0gEBAALSAQEAAdIBAQAB0gEZAAHSAQIAAtIB/AEAAQmeAgABCQMAAQkVAAHSAQUAAQkDAAMJFAAC0gEJAAEJA9IBEQAB0gEDAAHSAQcAAdIBAQAB0gE1AAHSAR4AAdIBAQAB4w8BAAHSAQcAAdIBFAAB0gECAAEJAdIBGQAC0gEDAAEJAdIBAQAB0gECAAHSARQAAdIBBAABCQUAAdIBGgAC0gECAAPSARwAAdIBAeMPAtIBFQAB0gEEAAXSARYAAdIBAQAB0gECAAXSARYAAdIBBQAC0gEgAAHSAbkEAAEJHgACCQQAAdIBAQkB0gEYAAHjDwHSAQYAAdIBEgAB0gEBAAHSAQEAAdIBCAAB0gETAALSAQEAAtIBHAAC0gEDAAHSARkAAdIBBgAB0gEXAAHSAQIAAtIBBQAB0gEaAAHjDwIJBAAC0gEVAAHSAQIAAdIBAQkDAAHjDwHSARkAAdIBAwAD0gEVAALSAQEAAdIBAeMPAQAC4w8C0gEYAALSAQIAAdIBAgAB0gEaAAHSAQEAAdIBAeMPIAAB0gHbBAAB0gEBAAPSAQEJAtIBEwAC0gEBAAEJBAAB0gEBAATSARIAAdIBAgABCQcAAdIBEwAB0gECAAHSAQEJHgAB0gEBCRsAA9IBAQAB0gEDAAHSARgAAdIBAeMPAQAB0gEBAAHSAQEAAdIBAQAB0gEBAAHSARQAA9IBCQAB0gEUAAPSAQMAAdIBAQAC0gEbAAHSAQIAAtIBGgAB0gECAAHSARsAAeMPAQAB0gECAALSARsABdIB2AQAAdIBHQAC0gEFAALSAQEAAtIBFAAC0gECAAHSAQIAAdIBAgAB0gEB4w8B0gESAAPSAQEAAdIBAQAD0gECAALSAREABNIBAQkB0gEDAAHSARkAAdIBAQAC0gEaAAHSAQEAAdIBAQAB4w8BAAHjDxwAAtIBAQAB0gEB4w8BAALSARUAAtIBAQAB0gEB4w8EAALSARkAAtIBAQAD0gEBAAHSARgAAtIBAQAB0gEBAAPSARcAAdIBAgAB0gEBAAHSAQEAAdIBHQAB0gEBAAHSATwAAdIBuwQAAdIBAwAB0gEfAAHSAQMAAtIBFAAD0gEEAAXSARIAAdIBAQAF0gEZAAHSAQIABdIBAQAB0gEXAAHSAQHjDwPSARwAAtIBAQAD0gEB4w8B0gEBAAHSARcABNIBBAAC0gEVAALSAQEAAdIBAwAB0gEBAALSARYAA9IBBAAB4w8YAALSAQEAAtIBAQAD0gEBAAHSARYAAdIBAQAB0gEBAAHSASAAAdIBHAAB4w8BAALSAdoEAAHSAR8AAdIBHQAD0gEDAAHSAQHjDwLSARUAAdIBAQAB0gEGAAHSARUAAdIBAwAC0gEDAAHSARcABNIBAQAC0gEDAAHSARQAA9IBAgAB0gECAAHSAQEAA9IBFAAD0gEB4w8C0gEBAAHSAQEAAtIBAQAB0gESAAHSAQQAAdIBAQAB0gEhAAHSAQEAAdIBFwAC0gEBAAHSAQQAAdIBAQAB0gEYAAHSAQIAAdIBAQAB0gEB4w8ZAAHSAQIAAeMP/AQAAdIBHAAC0gECAAHSAQLjDxoAAeMPAdIBAQAE0gEfAAHSARcAAdIBAQAB0gEBAAHSARkAAdIBAeMPBNIBBAAC0gEVAALSAQEAAtIBAQAB0gEBAALSAQEAAeMPAdIBEwAF0gEBAAHSAQIAAeMPAdIBAgAB0gEUAALSAQQAAdIBAQAD0gEVAAHSAQUAAdIBAwAB0gEfAAHjDxcAAdIBAQAB0gEB4w8CAAHSAR4AAdIB+QQAAdIBHgAC0gEBAALSARoAAdIBAQAB0gEBAAHSARwAAeMPAQAB0gEBAAHSARkAAtIBAQAC0gECAAHSARkAAdIBAQAB0gEBAAHSAQYAAdIBEgAG0gEBAAHSAQEAAdIBAQAB0gEBAAHSARMAAtIBAQAB0gEDAALSARcAAdIBBgAB4w8CAALSARoAAdIBAwAC0gEBAAHSARsAAeMPAdIBGgAB0gEEAAHSAbcFAAPSASAAAdIBGgAD0gEBAAHSAQHjDwIAAdIBGAAB0gEBAAHjDwHSAQMAAdIBFgAB0gEEAAPSARgAAtIBAQAB4w8B0gEBAAPSAQIAAtIBFQAC0gEDAALSAQEAAdIBFgAB0gEGAAPSAQEAAtIBFQAB0gGeBgAC0gEdAALSAQIAAdIBAgAB4w8bAAHSAR0AAdIBAeMPAwAC0gEBAAHSARcAAdIBAgAD0gECAALSARkAAdIBAwAB4w8ZAAHSAQYAAdIB2QYAAtIBAQAB0gEdAAHSASAAAdIBHQAB4w8B0gEdAALSAdZDAA==")
          }]),
          treeMapleLarge2: WK("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }]),
          treePalmLarge1: WK("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: WK("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: WK("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: WK("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("qwIAAdABAagNAtABHAAE0AG7BwAD0AEB5A8B0AEB5A8aAAHkDwbQARkABdABuwcABtABFgAL0AEUAAHQAQHkDwPQAQkAAdABsgcABtABAeQPBNABFAAM0AEB5A8C0AEPAAPQAQHkDwLQAQQAAtABAgAF0AEOAAHQAQIAAdABCwAC0AGVAQAC0AEB5A8eAAHQAbwFAAHQAQGoDQTQAQGoDRYAAagNC9ABEwAQ0AEOAAHQAQEKBtABAgAB5A8B0AEB5A8CAAPQAQEKAdABDAAC0AEB5A8B0AEBAAHkDwsAA9ABdQAB0AEdAAXQARwAAeQPAtABuwUACNABFQAF0AEB5A8H0AERAAHQAQEKAeQPDdABAQoB0AEMAAnQAQIAA9ABAwAF0AELAALQAREAAdABdAAB0AEBqA0B0AEcAAXQARsABdABuQUACdABFAAB0AEBCgHQAQHkDwrQAQEKAdABDgAT0AEBqA0LAA7QAQQAA9ABAeQPkgEABdABGwAE0AEYAAPQAQEAA9ABAeQPAwAB5A8C0AG4AQABqA0fAAPQAdkDAArQAREABNABAQoB0AEB5A8E0AEB5A8D0AEBCgPQAQ0AFNABDAAE0AECAAfQAQQABdABcQAB0AEBqA0C0AEbAAfQAQEAAagNFwAG0AEBAAPQAQEKEQAB0AEBCgPQAQHkDwjQAQEKAdABEgAH0AEDAALQAZcBAAPQAQHkDxwABdABAeQPGwAD0AH+AQADCh0AAagNmAEAAdABAQAF0AEBqA0D0AEB5A8C0AEPAArQAQHkDwTQAQHkDwTQAQwAB9ABAeQPCNABAeQPAtABAeQPAdABAagNEAAE0AEB5A8E0AEGAAPQARMAAdABPQAC0AEcAAHQAQHkDwPQAQEAAdABGAAK0AEBChQAAQoM0AERAALQAQEKAtABAuQPBtABAQoC0AESAAPQAQHkDwPQAQQAAtABeAAD0AEaAAHQAQGoDQXQARgACdABAeQPFwAH0AF8AAHQAQHkD30ABQocAAMKfQAC0AEVAAGoDQPQAQHkDwrQAQGoDQLQAQ0ACNABAeQPC9ABCwAC0AEB5A8O0AEC5A8F0AEOAAPQAQIABtABAeQPBQAD0AERAAPQAR4AAtABGwAD0AEBqA0C0AEYAAnQARcAAQoI0AEBCgHQARMAAtABAQoH0AEB5A8BCgLQAREAD9ABAeQPEQAG0AEB5A8D0AEDAAHQAXcAAtABAagNGwAC0AEB5A8D0AEB5A8BqA0WAAzQARUAAeQPCdABeQABqA0D0AEcAAPQAVwABwoaAAUKHAADCgGnDRwAAwodAAMKHAAC0AEBCgHQARQAE9ABCwAN0AEB5A8J0AEJAAnQAQIKAeQPCdABAQAD0AENAALQAQMAAwoB5A8B0AEB5A8B0AEEAATQARIAAagNAQoB0AEeAAEKAdABGQAB5A8B0AEEAALQARcAAagNA9ABBAAD0AETAALQAQHkDwEKBNABAgABCgHkDwEAAdABEQAP0AESAAHkDwrQAQHkDwLQARIAC9ABHAAD0AE+AAHQARwAAuQPBNABFwAL0AEUAAHQAQHkDwEKAtABAeQPBdABAeQPFQAB5A8E0AEB5A8E0AEbAATQAVkAAtABAagNAdABAagNAdABGgAF0AFbAAcKGQAHChoABQobAAUKAdsBGAACvgcFCgHbARkAAagNBQoB2wERAATQAQGoDQTQAQQKCNABCgAF0AEB5A8D0AEB5A8ECgvQAQGoDQYAAdABAgAD0AEC5A8C0AEDCgbQAQHkDwPQAQHkDwLQAQsAA9ABAwAECgPQAQQABdABDAAB0AEEAAIKAeQPHgABCgHQARkAAdABAagNBAAB0AEB5A8B0AEUAAXQAQYAAtABEgAF0AEBCgLQAQMABdABDwAK0AECAAPQAQHkDwPQAQ4AA9ABAeQPBtABAagNBdABAeQPEQAH0AEB5A8C0AEbAATQAR0AAtABHgAD0AEbAATQAQHkDwGoDQHQARUAAagNAeQPAdABAQoC0AEB5A8E0AEB5A8TAALQAQHkDwLQAQHkDwfQARQAC9ABGQAH0AE6AAGoDR0AB9ABGQAH0AEaAAPQATsACQoYAAcKGQAHChkABwoXAAO+BwYKAdsBFwAB3QEHCgHbARAAB9ABAd0BBgoG0AEBqA0KAAfQAQHkDwHdAQYKCtABAeQPCQAF0AEB3QEGCgLQAQHkDwTQAQHkDwTQAQoAA9ABAgAFCgPQAQMAAdABAgAD0AEMAAHQAQIABAoB5A8cAAMKAdABGAAE0AECCgPQAQHkDxQABdABAQACCgIAAagNA9ABEAAH0AECCgHQAQIAAtABAQAD0AENAATQAQHkDwbQAQIAAeQPB9ABDAAL0AEBAAPQAQHkDwPQARAABdABAeQPBNABGwABCgPQARwAAgoC0AEcAAIKAtABGAAE0AEDCgPQAQGoDRQAAdABAuQPAdABAwoB0AEB5A8D0AEB5A8RAAPQAQHkDwLQAQEAAQoB0AEB5A8F0AESAAPQAQHkDwLQAQEKBtABFwAC0AEBCgTQAQHkDxkAAdABAgoD0AEaAAHQAQIKAdABGQAD0AEBAAIKA9ABGAAC0AEDCgIAAdABGgAD0AE7AAkKGAAHCgGnDRgABwoZAAcKFwACvgcGCgHQARkABgoB0AESAAXQAQEAAd0BBAoF0AEBqA0E0AEJAAjQAQHdAQQKDdABBgAC0AEBAALQAQHkDwLQAQHdAQYKCdABAeQPAtABCgAB5A8C0AECAAUKAdABBAAC0AECAAPQAQwAAdABAgAFChsAAagNAwoB0AEXAAXQAQQKAagNAdABEwABqA0D0AEDAAIKBtABEAAF0AEB5A8C0AECCgIAAeQPBNABAagNDAAK0AEBCgGoDQIACNABCwAB0AEB5A8H0AEBCgHQAQIAA9ABAeQPAdABAeQPAtABDwAF0AEBCgXQARYABNABAgoC0AEbAAHQAQIKAtABGQAC0AEDCgPQARgAA9ABAgoCAAHQAQHkDxQABtABAgoG0AERAAfQAQEKBdABAeQPAdABEgAG0AEBCgbQARQABdABAQoF0AEZAAHQAQIKBNABGAAC0AEDCgLQARcAAdABAagNAdABAQACCgIAAQoB0AEWAATQAQEKAdABAgAD0AEXAAHQAQHkDwEKAdABOwAJChgABwoZAAcKGQAGChgAAr4HBQoB0AEaAAUKAtABEgABqA0D0AECAAHdAQEKAdABAwoE0AEB5A8E0AEJAAXQAQHkDwLQAQHdAQUKCNABAeQPA9ABBgAE0AEB5A8D0AEB3QEFCgzQAQsAA9ABAgABCgHQAQHkDwPQAQMAA9ABAgAD0AEMAAHQAQIAA9ABAQocAAHQAQIKGQAD0AEECgTQARMAAtABAeQPAtABAgACCgbQAQ8AAagNA9ABAeQPBNABAgoB0AEB5A8G0AEOAAjQAQIKAgAI0AELAAXQAQHkDwPQAQIKAgABqA0B5A8F0AEB5A8PAAXQAQIKAgAC0AEXAAHkDwLQAQIKAdABAQAB0AEaAAHQAQIKAdABGwAC0AEDCgHQARkAAdABAuQPAgoE0AEUAALQAQHkDwPQAQIKB9ABEAAH0AECCgHkDwbQAREAAdABAeQPBNABAgoD0AEB5A8C0AETAATQAQUKAtABGQAECgGoDQHQARkAAeQPAwoCAAHQARcAA9ABAQACCgIAAtABFgAE0AECCgIAA9ABFwAC0AECCjsACAoYAAG+BwcKGQAGChoABgoZAAK+BwMKHQACCgIAAtABAeQPEQAE0AEEAALQAQIKCdABCQAI0AEB5A8D0AEBCgfQAQHkDwHQAQHkDwLQAQcACNABAQAD0AEBCg3QAQcAAdABAwAD0AEBAAEKAdABAgoDAALQAQYAAdABAeQPDwAB0AEBAAIKHgACChoAAeQPAdABAagNAdABAgoB5A8D0AEUAAXQAQHkDwIKAdABAuQPAtABEQAJ0AEBCgfQAQ4ACtABAQoH0AEB5A8B0AEMAATQAQHkDwXQAQEKAgAF0AEB5A8RAAXQAQIKAgAC0AEXAALQAQEAAgoCAAHQARsAAgodAAHQAQIKHAAC0AECCgHQAQGoDQHQARYAAagNA9ABBAoG0AEQAAXQAQHkDwHQAQIKB9ABEgAF0AECCgXQARUAA9ABBQoB0AEaAAMKAgAB0AEbAAIKGgAD0AEBAAIKAgAB0AEBqA0WAAPQAQQKAeQPAtABGgAD0AE5AAkKGAABvgcGCgGoDRkAAagNBAobAAHcAQMKAr4HGQAC3AEDCh4AAdABGAAB5A8D0AECAAXQAQHkDwbQAQsABdABAeQPEdABCQAL0AEBAAvQAQHkDwkAAdABBQAD0AEEAAPQAQYAAtABDgAB0AE+AAnQARYAAdABAeQPBtABAQAD0AESAALQAQHkDwbQAQHkDwLQAQHkDwEAAdABEAAB0AEB5A8O0AEB5A8B0AEOAArQAQGoDQfQAREABNABBQAB0AEbAAHcAR8AAtwBHgAC3AEeAALcAQLQAQEAAdABFAAC0AEBAAGoDQHQAQEAAtwBAdABAQoC0AEB5A8B0AESAAbQAQLcAQbQARMABdABAtwBAeQPA9ABFgAC0AEBAAEKAtwBAgAB5A8aAAHQAQLcAR4AAtwBGwABqA0B0AEBqA0C0AECAAHQARgAB9ABHQAB0AE6AAcKGgAEvgc+AAS+Bx4AAacNOAAB0AEBqA0B5A8D0AEB5A8G0AEBAAGoDQHQAQ0AFNABDAAJ0AEB5A8CAAvQAQkAAdABBQAD0AEMAALQAU8ABNABAagNA9ABFgAI0AEBAALQARMACNABAuQPAdABAQoB5A8C0AERAAHQAQHkDw/QAQ4AAdABAeQPCtABAgAC0AEB5A8UAAHkDwHQAQQAAdABfAAB5A8CAATQARQAAdABAwAB0AEB5A8C0AEBAATQARIACtABAQoC0AEVAArQARkAAeQPXQAC0AEB5A8B0AEBqA0C0AEbAAXQAVkAAdwBHwAB3AEDvgc+AAS+B1gACdABAagNAdABEgAD0AEBCgbQAQHkDwPQAQEKAuQPAtABCwAF0AEB5A8E0AEBAATQAQEKAtABAuQPA9ABCgAC0AEHAAHQAQcABdABUgAD0AEB5A8B0AEYAAHkDwHQAQHkDwfQARYAAQoK0AETAALQAQEKCNABAQoC0AEQAArQAQHkDwHQAQEABNABEQAD0AEKAAHQAXkAAagNAtABGAAB0AECAAjQARQADNABFgAC0AEB5A8G0AF6AAHkDwLQAR0AA9ABlwIAAQoE0AEBqA0E0AEUAALQAQEKAdABAeQPBdABAeQPAtABAuQPAQoC0AEMABHQAQEAA9ABAeQPCwAD0AEFAAXQAQQABNABcgAH0AEBChYAB9ABAeQPAtABFQABCgLQAQHkDwfQAQEKAdABEQAC0AEBCgrQAQEKAtABEgAC0AEDAAHkDwLQAQMAAtABeQAC0AEcAAHQAQHkDwTQAQHkDxYACtAB1wMACNABFAAO0AEBCgHQAQ4AAtABAQoE0AEB5A8J0AEBCgPQAQoABdABAwAG0AEDAAHQAQHkDwPQAQsAAdABCAAB0AEB5A8HAALQAVQAAeQPAtABAagNGgAI0AEVAAIKDNABEQAD0AEB5A8K0AEBCgHQARMAAdABCAAC0AGXAQAC0AECAAHQARwAA9AB2wMAB9ABFgAB0AECAAPQAQHkDwjQAQ8AAdABAQoO0AECCgHQAQsAAtABAQoC0AECAALQAQHkDwTQAQIAAdABAuQPA9ABCwAB0AEB5A8GAAPQAQYAAdABAeQPAdABcwABqA0B5A8E0AEaAAfQARUABdABAeQPBdABAeQPAtABtwEAAdABIAAB0AHdAwAD0AEB5A8B0AEBqA0ZAAHkDwrQAQGoDRAAC9ABAQAD0AEB5A8OAAHQAQEKCtABAwAF0AEB5A8MAAHQAQHkDwUAAtABAeQPBQAD0AF2AATQARsABdABGwAF0AG7BQAE0AEaAAfQAQHkDwLQARMADdABAeQPAdABDwAM0AECAAXQAbQBAAPQAQHkDx0ABNABuwUABdABGAAL0AEUAAzQARQAAdABAeQPBNABvwEAAdAB3gUAAagNAeQPAtABGwAB0AEB5A8F0AEZAAPQAQHkDwPQARkAAeQPAdABoAcAAdABHgAB0AEB5A8C0AEcAAXQAdEtAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: WK("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }]),
          treeSpectralLarge2: WK("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }])
        };

        function vK(KK, wK, iK) {
          const pK = new rK.c;
          for (const AK of iK) {
            const KK = pK.get(AK.chunkX, AK.chunkY, AK.chunkZ);
            if (!(0, aK.K)(KK)) throw new Error(`Duplicate chunk at ${AK.chunkX}, ${AK.chunkY}, ${AK.chunkZ}`);
            pK.set(AK.chunkX, AK.chunkY, AK.chunkZ, AK.rle)
          }
          return new VK.b(KK, {
            x: 0,
            y: 0,
            z: 0
          }, wK, pK)
        }
        const sK = {
          rockJungleLarge1: vK("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          rockJungleLarge2: vK("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          rockJungleLarge3: vK("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          rockJungleLarge4: vK("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          rockJungleLarge5: vK("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }]),
          rockJungleLarge6: vK("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          rockSnowLarge1: vK("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }]),
          rockSnowLarge2: vK("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }]),
          rockSnowLarge3: vK("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }])
        };

        function jK(KK, wK, iK) {
          const pK = new rK.c;
          for (const AK of iK) {
            const KK = pK.get(AK.chunkX, AK.chunkY, AK.chunkZ);
            if (!(0, aK.K)(KK)) throw new Error(`Duplicate chunk at ${AK.chunkX}, ${AK.chunkY}, ${AK.chunkZ}`);
            pK.set(AK.chunkX, AK.chunkY, AK.chunkZ, AK.rle)
          }
          return new VK.b(KK, {
            x: 0,
            y: 0,
            z: 0
          }, wK, pK)
        }
        const tK = {
          ruinSnowLarge1: jK("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("UgADIhwABSIbAAUiGwABIgH6CQEiAfoJASI7AAEiAQABIgEAASIaAAciGAAJIhYACyIVAAsiFQAKIhYACiIXAAMiAQABIgEAAyIXAAMiAwADIhYABCIDAAMiEwAIIgEAByIQABEiDwARIg8ABd0MByIF3QwVAAUiGwAFIhoAByIZAAgiFgANIg8AEyINABMiDQAB3QwRIgHdDA4AAd0MECIQAAHdDA8iEQAB3QwNIgHdDBYAAyIHAAPdDBIABSIaAAciGAAJIhcACSIXAAEiAfoJBQAB+gkBIjcAASIHAAEiFwACIgUAAiIWAAMiBQADIhUACyIVAAsiFQALIhUAAiIBAAIiAQACIgEAAiIVAAQiAd0MASIB3QwEIhQABSID3QwEIhEACCIBAAHdDAEACCIMAAkiAwAJIgsAFSILABUiCwACIgTdDAkiBN0MAiILAAIiAwAC3QwHIgPdDAEAAd0MAiILAAIiBAAB3QwHIgHdDAQAAiILAAIiBAAB3QwIIgQAAiILAAgiBQAIIgsAByIHAAciCwADIgLdDAsAAigDIgsAAyIOAAQiCwADIg4ABCILAAHdDAMiDAAEIgHdDAwAAd0MAiIFAAQiAgAFIg4AAd0MESIUAAUiBQAB3QwCHQLdDBAAByIFAAH6CQHdDBEACSIWAAsiFQAEIgPdDAQiFQAB+gkJAAH6CVYAASIHAAEiFgADIgUAAyIUAAQiBQAEIhMABCIFAAQiEwACIgEAByIBAAIiEwACIgIABSICAAIiDwAGIgEAByIBAAYiCgAHIgEAAiID3QwCIgEAByIJAAciAQACIgPdDAIiAQAHIgkABiICAAIiA90MAiICAAYiCQAHIgEAByIBAAciCQAIIgEABSIBAAgiCQADIgTdDAYiAQACIgTdDAMiCQADIgTdDAYiAQACIgTdDAMiCQADIgHdDAIAAd0MBiIBAAIiAd0MAgAB3QwDIgkAAyIB3QwCAAHdDAkiAd0MAgAB3QwDIgkACSIFAAkiCQAIIgcACCIJAAMiAt0MDQACKAMiCQADIhEAAyIJAAMiEQADIgkAAyIRAAMiCQADIhAABCIJAAPdDBAAAyIB3QwQAAkiBN0MAR0CHAHVDA8ACSIEAAHdDAMdDgALIgQAAh0B3QwOAAsiBAAC3QwPAAMiAd0MAh0BAAHdDAMiFQABIggAAd0MASI1AAEiCQABIhUAASIJAAEiFAADIgcAAyITAAQiBQAEIhMABCIFAAQiEgAOIhEABCIBAAciAQAEIgwABiICAAciAgAGIggAByICAAIiA90MAiICAAYiCAADIgYAAiID3QwCIgYAAyIHAAIiBwACIgLdDAMiBwACIgcACCIBAAciAQAIIgcAGSIHAAUiAt0MCyIC3QwFIgcABSIC3QwLIgLdDAUiBwAFIgIACyICAAUiBwAFIgIAAyICKAYiAgAFIgcAAd0MCSIFAAkiAd0MCAABIgEABiIHAAYiAQABIgkAAiIC3QwQAAEoAiIJAAIiEwACIgkAAiITAAIiCQACIhMAAiIJAAIiEwACIgkAAiISAAMiDwADIgUcAyIHHA4ACyIHHA0ADSIDHAIdAdUMDQAFIgIdAd0MBSICHAQdDQAEIgHdDAIdAQAB3QwEIgMdAfoJAt0MDQAB+gkEAAIdAwAD3QwBHQHVDAHdDB0AAt0MUQADIgcAAyITAAMiBwADIhMAAyIHAAMiEgACIgEAAiIFAAIiAQACIhEAAiICAAciAgACIgwABiIDAAciAwAFIgcAByIDAAIiAd0MBCIDAAYiBgAHIgMAAiIB3QwEIgMABiIGAAYiBAAHIgQABSIGAAHdDAUiBAAHIgQABSIHAAgiAQAHIgEACCIHAAkiAQAFIgEACSIHABIiAd0MBiIHAAUiAgALIgIABSIHAAUiAgADIgEoByICAAUiBwAB3QwIIgYAASgIIgHdDAgAAiIB3QwFIgcABSIBAAIiCAACIgHdDBQAASIIAAIiFQABIggAAiIVAAEiCAACIhUAASIIAAIiFQABIggAAyITAAIiDQAB3QwNIgYcDQANIgYcDQAFIgIdAdUMBSIFHAEdDQAEIgHdDAIdAt0MBCIEHAEdAdUMDQADIgHdDAEAAh0CAAHdDAMiAxwCHQHdDA0AASIEAAIdAwAB3QwBHQEiAhwCHQHdDBMAAh0EAAHdDAHVDAMdAd0MGwADHQH6CRwAA90MEgABIgkAASIUAAMiBwADIhMAAyIHAAMiEgACIgEAAiIFAAIiAQACIhEAAiIBAAkiAQACIgwAAiIDAAIiAgAHIgIAAiILAAQiAQADIgIAByICAAMiAgACIgYAAyIBAAMiAwABIgEAASIBAAEiAQABIgMAAyIBAAIiBgADIgEABCICAAEiAQADIgEAASICAAQiAQABIgHdDAYAAd0MASICAAQiAgAHIgIABCIBAAEiCAAB3QwBAAYiAQAHIgEAByIJABciCQAEIgHdDA0iAd0MBCIJAAQiAgALIgIABCIJAAQiAgACIgEoAQAEIgEoAiICAAQiCQACIgHdDAUiBwAFIgEAAiIIAAIiAd0MAgAEIgcABCIDAAIiBwACIhUAAiIHAAIiFQACIgcAASIXAAEiBwABIhcAASIHAAIiFQACIgcAAiIVAAIiCgAB+gkB3QwPIgUcDAAGIgIdARwGIgUcDAACIgEAAiICHQHVDAIcAiIBHAIiBRwMAAIiAQACIgHdDAEdAdUMAR0BHAIiARwCIgUcDAAEIgHdDAEAAx0CHAQiBRwMAAQiAgACHQHdDAIcBCIEHAEdDAAB3QwDIgIAAh0BAAIcAyICHAMdAdUMDQAB3QwEAAIdAQABHQQcA9UMAh0B3QwVAAIdAxwCHQPdDBYAAd0MAR0DHALdDBEAAyIGAAHdDAMiEwADIgcAAyITAAEiAQACIgUAAiIBAAEiEgAPIhEAAiIBAAkiAQACIhEAAiICAAciAgACIhEAAiICAAEiAQADIgEAASICAAIiEQADIgEAASIBAAMiAQABIgEAAyIQAAQiAQAHIgEABCIPAAQiAQAHIgEABCIOAAUiAQAHIgEABSIMAAMiAt0MECILAAMiAgALIgIAAyIKAAQiAgACIgEABCIBAAEoAiICAAQiCAADIgEABSIHAAUiAQADIgcAAiIEAAIiCQACIgQAAiIGAAMiFQACIgYAAiIXAAEiBgACIhcAASIGAAIiFwABIgYAAiIXAAEiBgACIhcAASIGAAH6CQXdDAQiBxwEIgUcDAAEIgccBCIFHAsAAiIBAAIiAdUMBhwCIgEcAiIEHAsAAiIBAAIiAh0FHAIiARwCIgQcCwACIgEAAiIB3QwBHQUcAiIBHAIiBBwLAAUiAQAB3QwDHQIcBSIEHAsABCIDAAIdAdUMAxwEIgQcCwAC3QwCIgMAAh0B3QwDHAIiAhwBHQHVDAIdDQAB3QwEAAHVDAEdAQABHQQcAR0B1QwDHQHVDBUAAh0DHAIdAt0MAfoJAd0MDgABIgYAAd0MAR0BHAEiARwC3QwRAAMiBgAB3QwDIhMAAyIHAAMiEwANIhMADSITAAIiAQABIgEAAyIBAAEiAQACIhMABCIBAAMiAQAEIhMABCIBAAMiAQAEIhEAESIOABMiDAADIgEAASICAAciAgABIgEAAyIKAAciAQAHIgEAASIB3QwFIgkAAyIDAAsiAgAEIggAAyIEAAYiAwACIgIABSIHAAIiAwAEIgcABCIDAAIiBgADIgUAASIJAAEiBQACIgYAAiIB+gkWAAEiBQADIhcAASIFAAIiHgACIh4AAiIeAAIiHwAC3QwDHQEcAyIJHAMiBRwIAAL6CQHdDAUiBxwFIgQcCwACIgEcAiIHHAIiARwCIgQcCwACIgEcAiIHHAIiARwCIgQcCgACIgIcAiIHHAIiAhwCIgMcCgADIgEcASIBHAEdBxwBIgEcAyIDHAoAAd0MBCIBHAMdBRwEIgQcCwAFIgHdDAIdBBwFIgIcAh0LAAHdDAIiAwAB3QwHHAIiAhwDHQwAAt0MBAACHQHdDAgcAR0B3QwB+gkVAAccAR0B3QwPAAMiBQACHAMiAR0B1QwBHRAAAyIFAAIcAyIBHQHVDAHdDBAABCIDAAIcBCIC3QwRAA0iFAADIgEAAyIBAAMiFQADIgEAAyIBAAMiEwABIgEAAyIBAAMiAQADIgEAASIPABMiDAAVIgoAFyIIAAQiAd0MCCIBAAsiBwADIgQABSIDAAMiAgAFIgYAAyIHAAHdDAEiCQAFIgYAAiIXAAEiBgACIhcAASIFAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAHdDAIdAdUMAR0DHAEiCxwBIgYcBgAC3QwB+gkB3QwBHAQiCRwEIgQcCgABHAQiCRwEIgQcCgACIgEcAiIJHAIiARwCIgMcCgACIgEcAiIJHAIiARwCIgMcCgACIgIcASIJHAEiAhwCIgMcCgADIgEcASIJHAEiARwDIgMcCgAFIgkcBSIDHAoABSIBHQgcBSIBHAIdCgAF3QwBHQ4cAh0PAAHdDA0cAR0C3QwOAAEiAQACHAH8AwEABBwBIgMcAh0PAAMiAhwBhAQBAAMcAyIB1QwCHQHdDA8ABCIDHAIdBCICHQHdDBAABCIDHAHVDAEdBCIC3QwNAAIiAwADIgMcAt0MAyIDAAIiCwACIgIABCICHAEiAgAEIgIAAiILAAEiAgAFIgEcAyIBAAUiAgABIgsAFSIKABciCAAZIgYACSIB3QwDIgIACyIGAAYiAgABIgEAASIFAAMiAgAFIgYAAiITAAEiAwABIgUAAyIXAAEiBQACIh4AAiIdAAMiHQACIh4AAiIeAAHdDAEiHwABIh0AAt0MBB0XHAUABN0MAdUMAhwBIg0cASIFHAkAAR0BHAMiCxwDIgQcCQAB3QwFIgkcBSIDHAoABSIJHAUiAxwKAAEiAhwCIgkcAiICHAEiAxwKAAEiAhwCIgkcAiICHAEiAxwKAAUiCRwFIgMcCgAFIgkcBSIDHAoABSIJHAUiAhwBHQoAAiID3QwMHAIiARwCHQoAASIB3QwDAAMcAQABgAQIHAEiARwBHQHdDAkAAiIEAAMcAQABiAQGHALVDAIiAd0MCgACIgQAASIHHAEiAhwCHQIiCwACIgMAAyIFHAMiARwC3QwCIgsAAiIDAAMiBRwDIgEcAgACIgsAAiICAAQiBRwEIgIAAiILAAEiAwAEIgEcASIBHAEiARwEIgMAASIJAAMiAwANIgMAAyIHAAMiAwANIgMAAyIHAAMiAwACIgHdDAIiAgAB3QwFIgMAAyIGAAUiAQADIgYABiICAAMiBQAHIgoAAiIDAAMiAd0MASIFAAIiHgACIh0AAyIdAAIiHgACIh4AAiIeAAIiHgACIh4AAiIcAALdDAQdGBwEAAPdDAEdGBwHAAHdDAMcAiINHAIiBBwIAAEdARwEIgscBCIDHAgAAdUMARwEIgscBCIDHAgAAd0MAiIBHAMiCRwDIgEcAiICHAkAAiIBHAMiCRwDIgEcAiICHAkAAiICHAEiCxwBIgIcAiICHAkABiIJHAYiAhwJAAYiCRwGIgIcCQAEIgEdBBwBIgccBCICHAkAAyIB3QwBHQMcASICAAccAyICHQkAAyIBAAHdDAQcAgAHHAMiAtUMCQACIgMADBwCHQIiAt0MCQACIgMADBwC1QwCIgoAAyIDAAwcAt0MAyIJAAMiAgABIgEcASIHHAEiARwBIgIAAyIHAAUiAgADIgIcASIBHAEiAhwDIgIABCIGAAUiAQAJIgEcBSIBAAQiBgAFIgEABSIBHQHVDAEiAd0MBiIBAAQiBgAFIgEABCID3QwCAAHdDAUiAQAEIgUACSIIAAEiA90MASIBAAQiBQAGIhAABCIB3QwEAAMiHQACIh4AAiIeAAIiHgACIh4AASIfAAEiHwABIh8AAiIbAAHdDAIdAdUMAh0ZHAIAAd0MAfoJA90MGRwHABkcBwADHAMiDRwDIgMcBwABHQIcAyINHAMiAxwHAAHVDAEcBCINHAQiAhwHAAHdDAEcAiIBHAIiCxwCIgEcAiICHAgAARwCIgEcAiILHAIiARwCIgIcCAABHAIiARwCIgscAiIBHAIiAhwIAAEcBSILHAUiAhwIAAUiBhwCIgUcBSIBHAkAAyIGHAIAASIGHAMiARwBHQgABCIGHAIABxwEIgEdCAADIgHdDBAcAyIB3QwIAAMiAQAQHAMiCQACIgIABxwBIggcAd0MAiIJAAIiAgAGHAEiCRwBAAIiBwAGIgYcASIIHAUiBQAbIgUADSIBHAEiAR0LIgUAByIBAAEiAd0MAdUMBB0B1QwBHQHdDAEiAd0MByIFAAYiBAAD3QwBHQHVDALdDAEAAd0MAQAB3QwGIgQABiIIAALdDAcABSIEAAIiHgACIh4AAiIdAAIiHgACIh4AAiIeAAIiHgACIh4AAiIcAAHVDAEdAdUMAR0bHAEABN0MAR0aHAUAAR0aHAUAAfoJGhwGAAQcAiIPHAIiAxwGAAMcBCINHAQiAhwGAAEdAhwEIg0cBCICHAYAAR0CHAQiDRwEIgIcBgAB3QwCHAEiARwDIgscAyIBHAEiAhwHAAEdARwBIgEcAiINHAIiARwBIgIcBwABHQIiARwCIgYcASIGHAIiARwCIgEcBwAB3QwEIgYcAgAHHAQiARwIAAQiBhwCAAccBCIBHQgAAyIHHAIACBwDIgEdCAADIgccAgABIgccAyIB3QwIAAIiAQAHHAIAASIIHAIiCQACIgEABxwCAAkcAiIHAAEiAwADIgQcASICAAIiBBwDIgIcBgACIgEAFyIGAAciAd0MBSIBHAEiARwKIgYAAiIB3QwDIgIAAd0MAdUMAiIDHQIcAiIBHQHdDAUiBQADIgEAAiIEAAHdDAHVDAIdAdUMAh0CHAEdAdUMAQAFIgUAAiIJAAPdDAYdAd0MAgAB3QwEIgQAAiIMAAPdDAIdAd0MCwACIgH6CQ8AAt0MDAACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhsAAd0MAtUMHRwBAAH6CQHdDAHVDBwcAwAB1QwcHAMAAd0MHBwEABwcBAAFHAMiDxwDIgIcBAAFHAMiDxwDIgIcBAAFHAMiDxwDIgIcBAABHQMcBSINHAUiARwEAAEdAxwFIg0cBSIBHAQAAd0MAR0CHAQiDxwEIgEcBQACHQEcBCIPHAQiARwFAAHdDAIdASIBHAIiBRwB+gkCAAccAiIBHAEiARwGAAH6CQEdAyIHHAIACBwDIgEcBwAB3QwDIgccAgABIgccAyIBHAgAAiIIHAIACRwCIgEcCAABIgkcAgAKHAEiARwHAAIiAhwCIgIcAfoJAiICAAMiAxwCIgIcAiIFAAoiAQACIgIADCIEAAMiAd0MAyIB3QwDIgEAAiICAAEcBiIBHAQiBAACIgH6CQ0AARwBHQIiBAAB3QwDIgQAAiIOAAIcAR0GAAMiBAACIgkABh0BHAHdDAYAASIB3QwBIgMAAiIKAAHVDAYdDQACIgoAB90MDQACIh4AAiIeAAIiHgACIh4AASIfAAIiHgACIhsAAR0fHAHdDAEdHhwBAAHVDAEdHRwBAAHdDAEdAdUMHBwCAAHdDAEdHBwDAAH6CQUcAiIRHAIiAhwEAAQcAyIRHAMiARwEAAQcBCIPHAQiARwEAAQcBCIPHAQiARwEAAQcBCIPHAQiARwEAAEdAxwEIg8cBCIBHAQAAR0DHAEiARwCIg8cAiIBHAEiARwEAAHdDAEdAhwEIgYcASIIHAQiARwFAAIdARwEIgYcAQAB+gkHHAQiARwFAAHdDAEdARwEIgYcAgAHHAQiARwGAAHdDAEcBCIEHAH6CQEAAYwIAQAHHAQiARwHAAEcBCIEHAEAASIBjAgBAAMiBBwEIgEcBwAJIgEAASIBjAgBAAwiBQALIgEAASIBjAgBAAEcCyIEAAYiAd0MAhwB1QwBHAEiAQABHAGMCAEAAhwCIgQcBCIEAAMiDQADHAHdDAMAAt0MAyIEAAIiDgACHAHVDAYAAd0MAiIDAAMiCQAB1QwGHQHdDAcAAt0MAwACIgoAAd0MBR0B3QwNAAIiCwAF3QwOAAEiHwABIh8AASIfAAEiHgACIh4AAiIeAAHdDAEiHAABHR8cAR0fHAHdDAEdHhwBAAEdAdUMHRwBAAHdDAEdHRwCAAHdDB0cAwABHQUcASITHAEiAhwDAAEdBBwDIhEcAyIBHAMAAd0MBBwDIhEcAyIBHAQABBwDIhEcAyIBHAQABBwDIhEcAyIBHAQABBwDIhEcAyIBHAQAAR0DHAMiERwDIgEcBAABHQIcBCIRHAQiBAAB3QwBHAUiERwEIgUAARwFIgMcCyIDHAQiBQAbIgUAGyIEAAUiAhwGIgIcASICHAYiAhwCIgQABSIB3QwBHALdDBAcAR0CIgMABSIGAAHdDAEdBxwJ3QwDAAQiCAAB3QwFHAIdDAACIgH6CQoAAh0B1QwCHQLdDAwAAiILAAHdDAEdBN0MDQABIh8AASIfAAEiHgACIh4AAiIeAAIiHgACIh4AAiIcACAcAR0fHAIdHhwB3QwB1QweHAEAAd0MHhwCAAEdHRwCAAEdHRwCAAHdDAUcAiITHAIiARwDAAEdBBwDIhEcAyIBHAMAAR0EHAMiERwDIgEcAwAB+gkEHAMiERwDIgEcBAAEHAMiERwDIgEcBAABHQMcAyIRHAMiARwEAAEdARwFIhEcBCIEAAHdDAUiBhwBIgIcASICHAEiBhwDIgUAAiICHAQiARwLIgEcBCICHAUAAiICHBUiAhwFAAIiAxwGIgccBiIDHAQABCIXHAEiAwAFIgIcAd0MAR0SHAIdAwAEIgYAAd0MAx0CHALdDAHVDAbdDAEdA90MAwAEIgcAAt0MAR0CHALdDAEdBt0MAR0GAAMiCgAB3QwBHQHVDALdDAEcBN0MAgABHAYAASINAATdDAEcA90MAwABHAYAASIQAAEdARwB3QwFAAEcAR0FAAEiEAACHQHVDAMdAdUMAx0EAAIiEQAD3QwKAAIiHgACIh4AAiIeAAIiHgACIhwAAR0fHAEdHxwB3QwfHAEAAR0eHAEAAR0eHAEAAd0MHhwCAAEdHRwCAAEdHRwCAAHdDAEdHBwDAAEdBRwBIhMcASICHAMAAd0MBRwBIhMcASICHAQAAR0DHAIiExwCIgEcBAABHQMcAiITHAIiARwEAAH6CQEcBCITHAMiBQAFIhMcAyIFAAIiARwXIgEcBQABIgMcFSICHAQAAiIEHAMiDRwDIgMcBAACIhocAwADIgEcAd0MARwBHQMcAR0B3QwQHAHVDAMAAyIJAAHdDAHVDAodAtUMAR0C3QwDAAMiCgAD3QwCHAcdAdUMARwFAAMiDAAB3QwLHAUAASIOAAHdDAscBQABIg8AAd0MChwFAAEiEAACHQIcAR0DHAIdBAACIhAAAR0I4AwBHQQAAiITAATdDAIAAd0MBAACIh4AAiIeAAIiHgACIhwAAdUMHxwB3QwfHAEAAdUMHhwBAAHVDB4cAQAB3QweHAIAAR0dHAIAAR0dHAIAAfoJAR0cHAMAAR0cHAMAAd0MHBwEABwcBAABHRscBAABHRscBAAB+gkCHAIiFRwCIgUAARwFIhEcBCIFAAgiARwLIgEcBiIFAAIiBBwRIgQcBAACIhocBAACIhocBAACIgIcAd0MAhwB3QwCHALdDAEcAt0MDBwBHQMAAyIMAAEdAdUMCR0D1QwDAAMiDAAB1QwCAAEcAgABHAKjAQEcAf4HAdcDAR0B3QwDAAMiDAABHAIAARwCAAEcAgABHAIAARwEAAEiDgABHAIAARwCAAEcAgABHAIAARwEAAEiDgABHQEcAQABHQIAAR0CAAHVDAH+BwEdARwEAAEiDwABHQEcAR0CAAEdAgABHQEcBQACIhAAAR0B1QwCAAEdAgABHQHVDAEdBAACIhAAAR0I4AwBHQQAAiIRAALdDAIAAd0MAQAD3QwEAAIiHgACIh4AAiIcAAEdHxwB3QwBHR4cAQABHR4cAQAB3QweHAIAAR0dHAIAAR0dHAIAAd0MAdUMHBwDAAEdHBwDAAHdDBwcBAAcHAQAHBwEAAEdGxwEAAEdGxwEAAHdDBscBQABHAQiExwDIgUACCICHAkiAhwGIgUAAiIFHA8iBRwFAAIiGRwEAAIiGhwEAAIiAh0CHAHdDAEcAR0B3QwBswcBHAHdDAEdDBwBHQHVDAQAAiIIAAH/BwoABNAFAQACHQMAAyIXAAH9BwHVDAHdDAMAAyIYAAEcBAACIhkAARwEAAEiDwAB4AwIAAH+BwIcBAABIhAAAeAMAR0CAAEdAgABHQEcBgABIhEAARwCAAEdAgAB1QwBHAUAAiIQAAIdAgABHQIAAx0EAAIiEAABHQjgDAHVDAQAAiIRAAPdDAIAAt0MBgACIh4AAiIcAAHdDAHVDB4cAQAB1QweHAEAAd0MHhwCAAEdHRwCAAEdHRwCAAHdDB0cAwABHRwcAwAB1QwcHAMAAd0MHBwEABwcBAABHRscBAABHRscBAAB3QwBHRocBQABHRocBQAB3QwBHAIiAhwBIg8cASICHAIiBgAaIgUABiIBHA8iARwEIgUAAiIZHAUAAiIHHAGzBxEcBAADIgEdAd0MAxwBHQGzBwHMAQGzBwHdDA0cAh0EAAMiAd4MBQAB/gcB0QwB/AcIAAHPBQEDAS8BzgEBAwHNBQIdAwADIhMABNEFAQABHQHdDAMAAyIYAAEcAd0MAwACIhgAAd4MARwEAAIiDgAB4AwIAAH+BwIcBAABIhAAAeAMCAABHAUAASIRAAEcAgABHQIAAx0FAAEiEQABHAIAAR0CAAEdAdUMAR0EAAIiEAACHQEcAdYDAR0CHAEdAdUMAR0EAAIiEAABHQjgDAEdBAACIg8AAx0BAAQdAQABHQHVDAEdAwAB3QwBIg8AAR0DAAEdAgABHQMAAR0CAAEdHhwBAAEdHhwBAAHdDAEdHRwCAAEdHRwCAAHdDB0cAwABHRwcAwABHRwcAwAB3QwBHRscBAAB1QwbHAQAAd0MGxwFABscBQAbHAUAAR0aHAUAAR0aHAUAAd0MBRwBIgMcAiICHAEiAhwCIgMcASIEHAYAARwZIgYABSICHA0iAhwEIgUAAyIXHAEiBQACIhgcASIEAAMiARwB3QwBHQHdDAMcAbMHARwCHQscAh0BIgQAAyIHAAH9BwoABM4FAQABHQEiBAADIhYAAf8HAR0B3QwDAAQiFwABHAHdDAMAAiIZAAEcBAACIg4AAeAMCAAB/gcCHAQAAiIPAAHgDAEdAgAB1QwCAAEdARwGAAIiEAABHAIAAR0CAAEdARwGAAEiEAABHQHVDAIAAdUMAgABHQLVDAUAASIQAAEdCOAMAR0EAAIiEQAB3QwDAALdDAcAAiIeAAHdDAEiHQABHR4cAQAB3QweHAIAAR0dHAIAAR0dHAIAAd0MHRwDAAHVDBwcAwABHRwcAwAB3QwB1QwbHAQAAdUMGxwEAAHdDBscBQAbHAUAAR0aHAUAAR0aHAUAAd0MGhwGAAocASIBHAMiARwBIgkcBgAEHBMiAxwGAAYiDxwFIgYABCITHAMiBQADIhYcAiIFAAMiARwBHQEcAd0MAR0B3QwBHAHdDAwcAh0CIgQABCIBAAHeDAgAAR0B1QwIHQHVDAEdAdUMASIEAAQiCgABHQIAARwCAAEcAqMBARwB/gcB1wMCHQQABCIKAAEcAgABHAIAARwCAAEcAgABHAHdDAQAAiIMAAEcAgABHAIAARwCAAEcAgABHAQAAiIB+gkMAAHVDAEcAQAB1QwCAAEdAgABHQH+BwEdARwEAAIiDgAB1QwBHAEdAgABHQIAAR0BHAYAAiIPAAIdAgAB1QwCAAMdBQACIg8AAR0I4AwBHQUAAiIQAALdDAEAAt0MCQACIh4AAiIeAAIiHAAB3QweHAIAAR0dHAIAAdUMHRwCAAHdDAHVDBwcAwABHRwcAwAB3QwcHAQAHBwEAAEdGxwEAAEdGxwEAAH6CRscBQAB1QwaHAUAAR0aHAUAAd0MAdUMGRwGAAEdGRwGAAHdDBkcBwADHBMiAxwHAAEcFyIBHAcABCIRHAQiBgADIhQcAdUMAiIGAAMiARwBHQPdDAHVDAEcAd0MDBwB3QwCIgUABCIIAALdDAEdAdUMAh0B1QwEHQHVDAEdAd0MASIEAAUiCgACHAgdARwB3QwBIgQABCILAAscAd0MAR0EAAIiDQALHAEAAd0MBAACIg4AChwGAAIiDgAFHQMcAh0FAAIiDwABHQjgDAEdBQACIhAAA90MAgAC3QwHAAIiHgACIh4AAiIeAAIiHQABHR0cAgAB1QwBHRwcAgAB3QwBHRwcAwAB3QwcHAQAHBwEABwcBAABHRscBAABHRscBAAB3QwBHRocBQABHRocBQAB3QwaHAYAAR0ZHAYAAR0ZHAYAAd0MGRwHABkcBwAEHBEiBBwHAAIcFSICHAcABSIPHAUiBwADIhMcAyIGAAQiARwC3QwBHALdDAIcAd0MCRwB1QwDIgYAAyIC3QwFAAXdDAEdBt0MAR0C3QwBIgUABCILAAHdDAEdAwAD3QwB1QwC3QwBIgUAAyINAAEcBAAC3QwBHAHdDAEAASIEAAMiDgABHAUAAd0MARwCAAEiBAACIgH6CQ0AAdUMARwGAAEcAdUMBgACIg4ABx0B1QwCHQYAAiIeAAIiHgACIh4AAiIeAAIiHgACIhwAAd0MAR0cHAMAAR0cHAMAAd0MHBwEABwcBAAcHAQAAR0bHAQAAR0B1QwaHAQAAd0MAh0ZHAUAAd0MAR0ZHAYAAd0MGRwHAAHVDBgcBwABHRgcBwAB3QwYHAgAFxwBHQgAFxwBHQgAFxwB+gkIAAIcEyICHAkABiILHAYiCAAFIg8cBSIHAAQiERwEIgYABSIB3QwB1QwCKAQdAtUMARwBHQHVDAMdARwEIgYAAyIC3QwBAAEoARwD3QwBHQndDAHVDAQiBQADIgH6CQQAAd0MDAAB3QwBHQEiAd0MAiIFAAIiFAAC3QwIAAIiHgACIh4AAiIeAAEiHgACIh4AAiIeAAIiHgADIhwAAR0cHAMAAh0bHAMAAd0MAR0bHAQAAfoJGxwFAAHVDBocBQABHQHVDBkcBQAB3QwBHRkcBgAB3QwZHAcAGRwHAAEdGBwHAAIdFxwHAAH6CQEdFxwIAAHdDAHVDBUcAdUMCQAB1QwUHAEdAdUMCQAB3QwUHAEdAd0MCgAUHAHdDAsAAhwPIgMcDAATIgEcCgAFIg0cBSIJAAQiDBwCHQEcBCIIAAUiAh0KHAMdBSIGAAYiDB0C3QwB1QwFIgYABSIL3QwCHQIAAd0MBSIGAAUiEAAB3QwEIgUABCIWAAEiBQADIhcAASIFAAIiHgACIh4AAiIeAAIiHgACIh4AAyIXAAEiAwACHRscAwAB3QwBHRscBAAB3QwB1QwaHAUAAR0aHAUAAd0MAR0ZHAYAAR0ZHAYAAd0MAR0YHAcAAdUMGBwHAAHdDBgcCAAB1QwXHAgAAR0B1QwVHAHVDAgAAd0MAR0VHAEdCQAB3QwBHRIcAh0B3QwKAAEdEhwCHQsAAd0MEhwC3QwMABIcDgAEHAkiBRwOABEiARwNABMiDAAEIgEdCRwHIgoABSIB1QwBHQEcAh0CHAMdAiIB3QwFIggABiIB3QwCHQHVDAIdAtUMAh0C3QwBAAYiBwAFIgHdDAEAAd0MAR0C3QwCHQPdDAQABSIHAAUiEAAEIgYAAyIB+gkUAAIiBgACIhcAASIGAAIiFwABIgYAAiIXAAEiBgACIhcAASIGAAIiFwABIgYAAiIWAAIiBgADIhUAAiIEAAEdGxwEAAHdDAEdGhwFAAIdGRwFAAHdDAEdGRwGAAHdDAEdGBwHAAEdGBwHAAHdDAEdFxwIAAEdFhwBHQgAAd0MAR0UHAIdCQABHQHVDBMcAdUMAfoJCQAB3QwB1QwTHAHdDAsAAd0MAR0RHAEdDQACHQ8cAh0NAAHdDAEdDhwCHQHdDA4AAd0MDBwDHQHdDBAADBwCHQH6CREADBwC3QwSAAEcCyISABEiDgAHIgEcCyIMAAYiAx0B1QwBHQHdDAkiCwAGIgMdAt0MAR0B3QwIIgoABSIB3QwBAALdDAEdAwABHQQiAQAEIggABSILAAEiAwAFIgcABCIB+gkRAAMiBwADIhMAAyIHAAMiEwADIgcAAyITAAMiBwADIhMAAyIHAAMiEwADIgcAAyITAAMiBwADIhMAAyIEAAH6CQHVDAEdGRwFAAHdDAEdGRwGAAHdDBkcBwABHRgcBwADHRUcAR0HAAHdDAEdAdUMFRwBHQgAAt0MFRwB3QwKAAEdExwBHQsAAh0RHAIdCwAB3QwB1QwQHAIdAfoJDAAB+gkCHQ4cAR0B3QwOAAHVDAEdAdUMDBwBHQHdDA8AAfoJAd0MAh0KHAIdEgAB3QwBHQgcAh0B1QwB3QwTAAHdDAYcBB0B3QwVAAYcAh0C3QwWAAYcAt0MGAAGHBgACyITAA8iDwAIIgEoCiIMAAkiAgABKAkiCwAIIgUACCILAAMiAfoJCQADIgMAAyIJAAQiCwACIgMAAyIJAAMiEQADIgkAAyIRAAMiCQADIhEAAyIJAAMiEQADIgkAAyIQAAQiCQADIg8ABSIJAAQiDgAFIgcAAR0B1QwYHAYAAtUMGBwGAAH6CQHdDBccAR0IAAIdFRwB1QwIAAIdFBwBHQHdDAgAAt0MAR0THAEdCwACHREcAR0B3QwLAAHdDAHVDBAcAh0NAAHdDA8cAdUMAR0B3QwOAAEdDRwBHQHVDAHdDA8AAx0LHAEdAd0MEAAB3QwB1QwCHQgcAh0B3QwSAAHdDAH6CQIdAdUMBRwDHRUAAd0MAx0DHAIdAt0MFgAB+gkB3QwFHQHdDBoAAd0MAR0B1QwBHQHdDBwAAt0MAfoJOgAHIhcACyITAA8iEAAIIgIoByIPAAYiBAABKAciDgAEIgcAByIOAAIiCgADIgEAAiIOAAEiAd0MDgADIgwAAiIPAAMiDAABIgHdDA4ABCIMAAHdDA4ABSIMAAEiDQAGIgwAAiICAA8iAd0MDAAB3QwSIgMA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }]),
          ruinSnowLarge2: jK("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }]),
          ruinSnowMedium1: jK("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          ruinSnowMedium2: jK("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }]),
          ruinSnowSmall1: jK("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: jK("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: jK("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: jK("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: jK("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }]),
          ruinStoneLarge2: jK("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("lwgAAQIBAAQCGgABIwWzBwEjGQABIwGzBwEcAR0CswcBIxkAASMBhwEBswcBhwEBHQEcASMZAAEjAR0BhwEB5AcCHQEjGQABIwGBAQEdAeQHAbMHAYcBASMZAAEjAYEBAbMHAYEBAhwBIxkAASMCgQEBhwEBHAGHAQEjGQABIwKBAQGzBwGHAQEcASMZAAEjA4EBAYcBARwBIxkAASMDgQEChwEBIxkAASMBgQEBiAECgQEBhwEBIxkAASMBiAEBgQEB5AcCgQEBIxkAASMCgQEB5AcBiAEBgQEBIxkAASMFgQEBIxkAASMFgQEBIxkAASMCgQEBiAEBgQEBiAEBIxkAASMCgQEBhwECgQEBIxkAASMBhwECiAECgQEBIxkAASMDgQEBiAEBgQEBIxkAASMBgQEBiAEB5AcBiAEBAAEjGQABIwGBAQGHAQHkBwGIARsAASMBiAEBhwEBiAEcAAEjAYEBAYgBHgABgQEBhwH9AQAEAgEAAQINAAETBQABEwQAAt4BArMHAoEBA7MHCwABZAETBQABEwHeAQIAA94BAbMHBQABswcIAAFkAgABZAETBQABEwHeAQEABN4BAYcBAhgDEgEcDAABZAETAwABEwEAAd4BAQAE3gEBHAUAAYcBBwABZAYAARMBAAETBAAE3gEBhwEFAAEcBwABZAcAARMFAATeAQGHAQUAARwVAATeAQGHAQEAAxIBAAGHARcAAt4BAYcBBQABHBcAAt4BAYcBBQABHBgAAd4BBgABhwEZAAGHAQIYAxIBhwEZAAGHAQUAAYEBGQABhwEFAAGBARkAAYcBBQABgQEZAAGHAQEAARgCEgEAAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGBAQUAAYEBGQABgQECGAMSAYgBGQABgQECAAGIAQIAAYcBGQABgQEFAAGBARkAAYcBBQABiAEZAAGHAQUAAYEBiQIAAwIBAAMCAQACAgEABAICAAYCBgABIwWzBwEjBbMHASMBhwEGswcEgQEBiAEBswcFAAHdAQEjArMHARwBswcBhwEBIwHkBwIAAd4BAeQHASMBHAGHAQGzBwKHAQGzBwGHAQESBAABswcFAAHdAQEjAbMHARwChwEBHAEjAuQHAQAB3gEB5AcBIwOHAQEcAYcBARwBhwEBAAMSAQABswcFAAHdAQEjAQAEhwEBIwGHAQHkBwEAAd4BARwBIwGBAQEcBYcBBAABGAGHAQYAASMCAAGHAQGIAQGBAQEjAoEBAeQHAd4BAYEBASMBAAGBAQOHAQEcAYcBBQABHAYAASMCAAGIAQKBAQEjA4EBAt4BASMBAAGBAQIcA4cBBQABswcGAAojAt4BASMBgQEBHAKBAQOHAQEAAxIBAAGHAQYAAYEBAQABgQEBAAGIAQEAAYEBAQABgQEDAAEjAoEBAQABgQEDhwEFAAGHARIAASMBgQEBAAKBAQOHAQUAAYcBEgABIwSBAQOHAQESBAABhwESAAEjBYEBAQABhwEBAAMSAQABiAESAAEjBYEBAYcBAYEBBAABEgGBARIAASMEgQEDhwEFAAGIARQAAoEBBIcBBQABgQEVAAKBAQKHAQGBAQEAARgCEgEAAYEBFgADIwGBAQUAAYEBFgABgQEBAAGBAQGHAQUAAYEBGQABhwEBEgQAAYgBAVQYAAGBAQEAAhICAAGHAQFUGAABiAEEAAESAYEBAVQYAAGHAQUAAYgBAVQYAAGIAQUAAYEBARMYAAGBAQEAAhICAAGBARkAAYEBAQACgQECAAGBARkAAYgBBQABgQHKAQAFAgEAAQIBAA4CBgABswcBgQEBswcBgQEBswcCgQEFHQGBAQYCAYEBARIBgQEBrAEBgQEBiAEBswcFAAHdAQEcBQIBgQEFAAGBAQYCARwCAAEjAgABswcFAAHdAQGBAQUCARwFAAGzBwYCAYEBAgABIwIAAbMHBQAB3QEDAAMCAYcBBQABHAYCAYEBAgABIwIAAYcBBQAB3QEDAAMCAYEBBQABgQEGAgGBAQIAASMBAAEYAbMHBQAB3QECAAKBAQEcA4EBBAABgQEGAgGBAQIAASMCAAEcBQAB3QEBIwUAASMGgQEGAgGBAQEAARIBIwESAQAB5AcNAAEjAoEBAgABgQEGAgGBAQIAASMCAAHkBw4AASMEgQEGAgGBAQESAQABIwIAAYEBDwABIwOBAQYCAYEBAgABIwIAAR0QAAEjAoEBBRIBAgGBAQEAARIBzQEBGAEAAYEBEQABIwGIAQIAA6AIAoEBAgABIwIAAYEBEgABgQEFAAGHAQGBAQIAASMBAAESAYEBGAABiAEBgQECAAEjAQABvQcBgQEVAAWBAQEAARIBIwESAQAB5AcZAAGBAQIAASMCAAHkBxkAAYEBARgBAAEjAgABgQEBMxgAAYEBAgABswcCAAGBAQEzGAABiAEBAAESASMBEgEAAYEBATMYAAHkBwIAASMCAAGBAQEzGAAB5AcCAAEjAQABEgGBAQEzGAABiAECAAEjAgABhwEBExgAAYEBAQABEgEjARIBAAHkBwHPARgAAYcBAgABIwGBAQEAAeQHGQABiAECAAHRDAIAAYEBGQABgQEFAAGIARkAAYEBjAEAAQIBAAECAQACAgIAAwIBAAECAQACAgIAAgIBAAUCBgACswcLgQEGAgKBAQGIAQKBAQKzBwYAAbMHBQIBgQEFHQGBAQYCAYEBBQABswcFAAHdAQGHAQUCAbMHBQABHAYCARwFAAGHAQUAAd0BAQAFAgGIAQUAAYgBBgIBgQEFAAEcBQAB3QEBAAHbAQQCARwFAAEcBgIBgQEFAAGHAQUAAd0BAQAB2wEBgQEBHAGIAQEcAoEBBAABgQEGAgGBAQQAARIBhwEFAAHdAQEjAdsBBQABHQGBAQMAAYEBBgIBgQEBAAISARgBAAEdBQAB3QEBiAEB2wEGAAEdAYEBAgABgQEGAgGBAQEYBAABgQEPAAEdAYEBAQABgQEGAgGBAQUAAR0QAAEdAoEBBgIBiAEFAAGBAREAAR0BgQEBEgEYARIBGAESAQIBgQEBAAEYARIBGAEAAYEBFwABoAgCgQEFAAGBARcAAc4BAoEBBQABiAEYAAKBAQQAARIBgQEUAAaBAQEAAxIBAAGBARkAAYEBARIEAAGBARkAAYEBBQABgQEZAAGHAQUAAYEBAVQYAAGBAQIAAhIBAAGBAQFUGAABhwEFAAGBAQFUGAABiAEFAAGHAQFUGAABhwEEAAESAYgBARMYAAGBAQEAAxIBAAGHARkAAYcBAYgBAYEBAYgBAgABgQEZAAGBAQUAAYEBGQABgQGsAQAEAgEAAQIDAAECAwACAgEAAQIFAAECAQABAgcAArMHC4EBBgICgQEBiAEDgQEBswcGAAGzBwUCAYEBBR0BgQEGAgGBAQUAAYcBBgABHQUCAYEBAwAB3AEBAAGzBwYCAYEBBQABhwEGAAGBAQUCAYgBAwAB3AEBAAEdBgIBgQEFAAGHAQYAAYEBBQIBiAEDAAHcAQEAAYgBBgIBgQEFAAGHAQcAAoEBAYgBBIEBAgAB3AEBAAGBAQYCAYEBBQABhwEGAAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }]),
          ruinStoneLarge3: jK("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, QK.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, QK.b)("gIACAA==")
          }]),
          ruinStoneMedium1: jK("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: jK("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          ruinStoneMedium11: jK("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: jK("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          ruinStoneMedium3: jK("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          ruinStoneMedium4: jK("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("NQABZAsAAd4BHwAB3gEfAAHeAQMAAWQbAAHeAQIAAWQcAAHeAQIAAWQcAAHeAZ8GAAECAQACAgEvAwADAgEAAwIBAAICDQAB3QEBiAEBswcBHAGzBwGIAQMAAYgBAbMHARwBswcBiAEBswcBHAGzBwGIAQEdARwBHQGIAQFkCQAB3QEBiAEDAAGBAQMAAYEBAwABiAEDAAGBAQMAAYgBCgAB3QEBgQEDAAGBAQMAAYEBAwABiAEDAAGIAQMAAYEBCgAB3QEBgQEDAAGBAQMAAYEBAwABgQEDAAGBAQMAAYEBCgAB3QEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBCgAB3QEVgQEKAAHdAQFkAgABZJ4GAAICBQACAgMABAIOAASzBwFkAwAB3QEJswcBHQKzBwFkCgAB3AEBHQEAAbMHAWQDAAHdAQEcAQACswcBHQEAArMHAR0BAAEdAWQKAAHdAQHcAQGzBwEAAR0B2wEDAAHdAQEdAQADswcBAAEcArMHAQABswcLAAHdAQEAARwBAAEdAbMHARwBAAEiArMHAQABHAGzBwEcAQACswcBHAEAAbMHCwAB3QEBgQEHHAEEARwBIgEcBCIBBAIcASIBgQEKAAHdAQGBAQJkEQABgQEKAAHdAQFknwYAAgIBAAECBQADAgEABAIBAAECDQABHAOzBwFkAwAB3QEBzgEKswcBHA0AArMHAdsBAwAB3QEBAASzBwEdA7MHAR0BZA4AAR0BswcB2wEDAAHdAQGzBwEdCLMHAWQOAAOzBwEcAQABIguzBw4AARwCBAEcAQQBIgIcAgQCHAIiAgQBHAEEASIMAAGBAQHPAQIAAdEMDwABgQELAAJkoAYAAgIFAAECAQABAgIABQIBAAECCwAEswcB2wEDAAFkDLMHDAABswcBAAEdAdsBAwABZAGzBwEAA7MHAQABHQSzBwFkDAABHAEAAbMHAdsBAwAB3QEBswcBAAEcArMHAQABHASzBw0AAbMHAQABHAGzBwEcAQABIgGzBwEcAQABIgGzBwEiAQAEswcBIgwAAYEBAyIBBAIcASIDHAQiARwBIgEEAhwBgQELAAGBAQFkEgABgQGrBgABAgcAAgIBAAcCAQACAgsAAYgBAbMHARwBswcBiAEDAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEDswcBiAELAAGIAQMAAYgBAwABgQECAAHcAQGIAQHcAQIAAYgBA7MHAYcBCwABgQEDAAGBAQMAAYEBAwABgQEB3AECAAGIAQOzBwGHAQsAAYEBAwABgQEDAAGIAQMAAYEBAwABgQEDswcBgQELAAGGAQGBAQEAAYcBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBASIBHAEiAYYBCwABgQEBhwEBgQEEhwEIgQEChwEDAAGBAbsGAAECAQACAhwABbMHFwAB3AEEAAOzBxgAAdwBBAADswccAAHdAQKzBwEiHAABhwEDIgGBARsAAYcBAwABgQG8BgABAgEAAgIbAAEcA7MHARwcAAHcAQGzBwHbAR0AAdwBAbMHHgAB3AEBswceAAEiAQQBHBwAAYcBAwABgQG7BgAFAhsABbMHAdsBGwADswcB2wEcAAOzBwHbARwAARwBswcBHRwAAYEBARwBIgEcAYcBGwABhwEDAAGBAbsGAAMCHQABhwEDswcBiAEB2wEaAAGHAQOzBwGIAQHbARoAAYcBA7MHAYcBGwABiAEDswcBhwEbAAGGAQIcAQQBhgEbAAGBAQMAAYEBuwYAAgIeAAWzBxwAArMHAR0dAAEcArMHHQABHAGzBwEcHAABgQEDHAGBARsAAYEBAwABgQG8BgABAgEAAgIbAAEcA7MHARwdAAGzBx8AAbMHHwABswceAAEiAhwcAAGBAQMAAYEBuwYAAQIDAAECGAABZAIABLMHAR0bAAFkA7MHHAAB3gECswcBIhwAAd4BA7MHHAABgQECHAEiAYEBGwABgQEDAAGBAbsGAAICAQABAhkAA2QBiAEDswcBiAEZAAJkAYgBA7MHAYEBGgAB3QEBgQEDswcBgQEaAAHdAQGBAQOzBwGBARsAAYYBAwQBhgEbAAGBAQMAAYEBGwABgQEfAAGBAR8AAYcBHwABhwEfAAGHAZcFAAQCAQABAgEABAIBAAECEwABIgGzBwIcCLMHAR0WAAMcBbMHAR0YAAEiARwBIgEcBLMHGgAB3QEBHASzBxwAAhwBBAEcAYEBHwABgQF7AAGHAR8AAYcBlwUAAQIBAAQCAQABAgIAAwITAAEiArMHARwIswcBHBUAAhwHswcZAAEiAhwEswcbAAEiARwDswcBIhwAAxwBIh4AAdEMAQABgQGbAQABhwGZBQABAgEAAQICAAECAQAEAhQAAhwBAAmzBxUAARwBAAEcBbMHAWQBswcYAAEiAbMHARwCswcBIgEAAbMHGgABIgKzBwEcAQABIhwAAxwBIgGBAR8AAYEBewABgQEfAAGBAaAFAAECAgABLhsAAYgBAbMHAWQBswcBiAEbAAGIAQFkAQABZAGIARsAAYcBAWQCAAGIARsAAYcBAWQCAAGBARsAAYEBAYcBAQABgQEBhgEbAAGBAQKHAQFkAYEBGwABgQEDAAFkGwABgQEfAAGBAR8AAYEBHwABgQG/BQABZAIAAmR9AAFkHwABZN8GAAFkzGcA")
          }]),
          ruinStoneMedium5: jK("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          ruinStoneMedium6: jK("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          ruinStoneMedium7: jK("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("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")
          }]),
          ruinStoneMedium8: jK("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: jK("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: jK("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: jK("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: jK("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: jK("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: jK("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: jK("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, QK.b)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var RK = iK(4752);

        function cK(KK, wK, iK) {
          const pK = new rK.c;
          for (const AK of iK) {
            const KK = pK.get(AK.chunkX, AK.chunkY, AK.chunkZ);
            if (!(0, aK.K)(KK)) throw new Error(`Duplicate chunk at ${AK.chunkX}, ${AK.chunkY}, ${AK.chunkZ}`);
            pK.set(AK.chunkX, AK.chunkY, AK.chunkZ, AK.rle)
          }
          return new VK.b(KK, {
            x: 0,
            y: 0,
            z: 0
          }, wK, pK)
        }
        const PK = {
            dungeonDraugrLarge1: cK("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, QK.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, QK.b)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: cK("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, QK.b)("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")
            }]),
            dungeonDraugrSmall1: cK("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, QK.b)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: cK("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, QK.b)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, QK.b)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, QK.b)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, QK.b)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          uK = {
            treeMapleLarge1: {
              schematic: UK.treeMapleLarge1,
              groundingPoints: "centre",
              groundingRadius: 1,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeMapleLarge2: {
              schematic: UK.treeMapleLarge2,
              groundingPoints: "centre",
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeSpectralLarge1: {
              schematic: UK.treeSpectralLarge1,
              groundingPoints: [{
                localX: 23,
                localZ: 22
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeSpectralLarge2: {
              schematic: UK.treeSpectralLarge2,
              groundingPoints: [{
                localX: 23,
                localZ: 12
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePineLarge1: {
              schematic: UK.treePineLarge1,
              groundingPoints: [{
                localX: 13,
                localZ: 14
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePineLarge2: {
              schematic: UK.treePineLarge2,
              groundingPoints: [{
                localX: 13,
                localZ: 12
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeJungleLarge1: {
              schematic: UK.treeJungleLarge1,
              groundingPoints: [{
                localX: 9,
                localZ: 9
              }, {
                localX: 8,
                localZ: 16
              }, {
                localX: 11,
                localZ: 21
              }, {
                localX: 16,
                localZ: 19
              }, {
                localX: 19,
                localZ: 21
              }, {
                localX: 22,
                localZ: 20
              }, {
                localX: 26,
                localZ: 11
              }, {
                localX: 21,
                localZ: 9
              }, {
                localX: 17,
                localZ: 9
              }, {
                localX: 18,
                localZ: 16
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treeJungleLarge2: {
              schematic: UK.treeJungleLarge2,
              groundingPoints: [{
                localX: 8,
                localZ: 6
              }, {
                localX: 8,
                localZ: 13
              }, {
                localX: 7,
                localZ: 16
              }, {
                localX: 7,
                localZ: 20
              }, {
                localX: 13,
                localZ: 20
              }, {
                localX: 20,
                localZ: 20
              }, {
                localX: 19,
                localZ: 12
              }, {
                localX: 19,
                localZ: 10
              }, {
                localX: 18,
                localZ: 4
              }, {
                localX: 14,
                localZ: 6
              }, {
                localX: 13,
                localZ: 14
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePalmLarge1: {
              schematic: UK.treePalmLarge1,
              groundingPoints: "centre",
              groundingRadius: 1,
              clearingRadiusSquared: 64,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            treePalmLarge2: {
              schematic: UK.treePalmLarge2,
              groundingPoints: "centre",
              groundingRadius: 1,
              clearingRadiusSquared: 64,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockSnowLarge1: {
              schematic: sK.rockSnowLarge1,
              groundingPoints: [{
                localX: 3,
                localZ: 10
              }, {
                localX: 9,
                localZ: 4
              }, {
                localX: 14,
                localZ: 10
              }, {
                localX: 8,
                localZ: 16
              }, {
                localX: 4,
                localZ: 23
              }, {
                localX: 6,
                localZ: 29
              }, {
                localX: 11,
                localZ: 32
              }, {
                localX: 18,
                localZ: 32
              }, {
                localX: 31,
                localZ: 31
              }, {
                localX: 29,
                localZ: 24
              }, {
                localX: 31,
                localZ: 15
              }, {
                localX: 32,
                localZ: 4
              }, {
                localX: 26,
                localZ: 7
              }, {
                localX: 22,
                localZ: 6
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockSnowLarge2: {
              schematic: sK.rockSnowLarge2,
              groundingPoints: [{
                localX: 2,
                localZ: 8
              }, {
                localX: 4,
                localZ: 18
              }, {
                localX: 3,
                localZ: 31
              }, {
                localX: 13,
                localZ: 26
              }, {
                localX: 17,
                localZ: 34
              }, {
                localX: 27,
                localZ: 33
              }, {
                localX: 29,
                localZ: 25
              }, {
                localX: 28,
                localZ: 13
              }, {
                localX: 32,
                localZ: 5
              }, {
                localX: 20,
                localZ: 6
              }, {
                localX: 9,
                localZ: 3
              }, {
                localX: 18,
                localZ: 17
              }, {
                localX: 10,
                localZ: 11
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockSnowLarge3: {
              schematic: sK.rockSnowLarge3,
              groundingPoints: [{
                localX: 3,
                localZ: 4
              }, {
                localX: 3,
                localZ: 9
              }, {
                localX: 10,
                localZ: 6
              }, {
                localX: 6,
                localZ: 19
              }, {
                localX: 15,
                localZ: 29
              }, {
                localX: 13,
                localZ: 24
              }, {
                localX: 19,
                localZ: 23
              }, {
                localX: 27,
                localZ: 27
              }, {
                localX: 32,
                localZ: 23
              }, {
                localX: 35,
                localZ: 17
              }, {
                localX: 29,
                localZ: 6
              }, {
                localX: 25,
                localZ: 3
              }, {
                localX: 18,
                localZ: 12
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockJungleLarge1: {
              schematic: sK.rockJungleLarge1,
              groundingPoints: [{
                localX: 7,
                localZ: 5
              }, {
                localX: 7,
                localZ: 21
              }, {
                localX: 20,
                localZ: 5
              }, {
                localX: 20,
                localZ: 21
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 10,
                localY: 4,
                localZ: 22,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: sK.rockJungleLarge2,
              groundingPoints: [{
                localX: 13,
                localZ: 6
              }, {
                localX: 5,
                localZ: 14
              }, {
                localX: 13,
                localZ: 22
              }, {
                localX: 21,
                localZ: 14
              }, {
                localX: 8,
                localZ: 10
              }, {
                localX: 9,
                localZ: 19
              }, {
                localX: 17,
                localZ: 19
              }, {
                localX: 17,
                localZ: 9
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 12,
                localY: 2,
                localZ: 11,
                qualityDistribution: new RK.h([{
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: sK.rockJungleLarge3,
              groundingPoints: [{
                localX: 6,
                localZ: 14
              }, {
                localX: 8,
                localZ: 18
              }, {
                localX: 14,
                localZ: 20
              }, {
                localX: 17,
                localZ: 18
              }, {
                localX: 20,
                localZ: 15
              }, {
                localX: 17,
                localZ: 10
              }, {
                localX: 12,
                localZ: 7
              }, {
                localX: 8,
                localZ: 8
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 256,
              undergroundYInterval: null,
              yOffset: -1,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockJungleLarge4: {
              schematic: sK.rockJungleLarge4,
              groundingPoints: [{
                localX: 8,
                localZ: 7
              }, {
                localX: 8,
                localZ: 18
              }, {
                localX: 20,
                localZ: 19
              }, {
                localX: 17,
                localZ: 11
              }, {
                localX: 7,
                localZ: 12
              }, {
                localX: 12,
                localZ: 20
              }, {
                localX: 21,
                localZ: 18
              }, {
                localX: 12,
                localZ: 6
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: -1,
              transformationsEnabled: !0,
              chestLocations: [],
              spawnerBlockLocations: []
            },
            rockJungleLarge5: {
              schematic: sK.rockJungleLarge5,
              groundingPoints: [{
                localX: 11,
                localZ: 7
              }, {
                localX: 3,
                localZ: 21
              }, {
                localX: 22,
                localZ: 22
              }, {
                localX: 23,
                localZ: 7
              }, {
                localX: 7,
                localZ: 21
              }, {
                localX: 13,
                localZ: 25
              }, {
                localX: 24,
                localZ: 16
              }, {
                localX: 16,
                localZ: 6
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 15,
                localY: 11,
                localZ: 20,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: sK.rockJungleLarge6,
              groundingPoints: [{
                localX: 11,
                localZ: 9
              }, {
                localX: 8,
                localZ: 21
              }, {
                localX: 18,
                localZ: 21
              }, {
                localX: 18,
                localZ: 7
              }, {
                localX: 15,
                localZ: 5
              }, {
                localX: 7,
                localZ: 17
              }, {
                localX: 11,
                localZ: 24
              }, {
                localX: 22,
                localZ: 13
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 324,
              undergroundYInterval: null,
              yOffset: -3,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 8,
                localY: 8,
                localZ: 14,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: tK.ruinSnowSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 0,
                localZ: 4,
                qualityDistribution: new RK.h([{
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new RK.h([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: tK.ruinSnowSmall2,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 11,
                localZ: 3
              }, {
                localX: 11,
                localZ: 11
              }, {
                localX: 3,
                localZ: 11
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 5,
                localY: 6,
                localZ: 8,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new RK.h([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: tK.ruinSnowSmall3,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 9,
                localZ: 3
              }, {
                localX: 9,
                localZ: 8
              }, {
                localX: 3,
                localZ: 8
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 4,
                localY: 3,
                localZ: 3,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new RK.h([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: tK.ruinSnowSmall4,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 7,
                localZ: 3
              }, {
                localX: 7,
                localZ: 8
              }, {
                localX: 3,
                localZ: 8
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 2,
                localZ: 4,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new RK.h([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: tK.ruinSnowMedium1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 8
              }, {
                localX: 2,
                localZ: 14
              }, {
                localX: 2,
                localZ: 20
              }, {
                localX: 2,
                localZ: 26
              }, {
                localX: 10,
                localZ: 2
              }, {
                localX: 10,
                localZ: 8
              }, {
                localX: 10,
                localZ: 14
              }, {
                localX: 10,
                localZ: 20
              }, {
                localX: 10,
                localZ: 26
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 3,
                localY: 4,
                localZ: 5,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new RK.h([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: tK.ruinSnowMedium2,
              groundingPoints: [{
                localX: 5,
                localZ: 5
              }, {
                localX: 5,
                localZ: 11
              }, {
                localX: 21,
                localZ: 4
              }, {
                localX: 21,
                localZ: 12
              }, {
                localX: 28,
                localZ: 11
              }, {
                localX: 28,
                localZ: 4
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 4,
                localY: 6,
                localZ: 12,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new RK.h([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: tK.ruinSnowLarge1,
              groundingPoints: [{
                localX: 13,
                localZ: 7
              }, {
                localX: 7,
                localZ: 19
              }, {
                localX: 9,
                localZ: 29
              }, {
                localX: 16,
                localZ: 33
              }, {
                localX: 26,
                localZ: 28
              }, {
                localX: 31,
                localZ: 19
              }, {
                localX: 27,
                localZ: 9
              }, {
                localX: 17,
                localZ: 5
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 21,
                localY: 19,
                localZ: 14,
                qualityDistribution: new RK.h([{
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new RK.h([{
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: tK.ruinSnowLarge2,
              groundingPoints: [{
                localX: 3,
                localZ: 4
              }, {
                localX: 13,
                localZ: 28
              }, {
                localX: 24,
                localZ: 30
              }, {
                localX: 30,
                localZ: 21
              }, {
                localX: 33,
                localZ: 9
              }, {
                localX: 26,
                localZ: 4
              }, {
                localX: 13,
                localZ: 3
              }, {
                localX: 6,
                localZ: 15
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 18,
                localY: 25,
                localZ: 19,
                qualityDistribution: new RK.h([{
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new RK.h([{
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: tK.ruinStoneSmall1,
              groundingPoints: "centre",
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 9,
                localY: 1,
                localZ: 6,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: tK.ruinStoneSmall2,
              groundingPoints: [{
                localX: 2,
                localZ: 3
              }, {
                localX: 2,
                localZ: 9
              }, {
                localX: 5,
                localZ: 5
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 2,
                localZ: 1,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: tK.ruinStoneSmall3,
              groundingPoints: [{
                localX: 4,
                localZ: 4
              }, {
                localX: 7,
                localZ: 9
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 1,
                localZ: 6,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new RK.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: tK.ruinStoneSmall4,
              groundingPoints: "centre",
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 5,
                localY: 2,
                localZ: 4,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: tK.ruinStoneSmall5,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 2,
                localY: 2,
                localZ: 9,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: tK.ruinStoneSmall6,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 3,
                localY: 6,
                localZ: 7,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: tK.ruinStoneMedium1,
              groundingPoints: [{
                localX: 5,
                localZ: 4
              }, {
                localX: 5,
                localZ: 12
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 10,
                localZ: 13,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: tK.ruinStoneMedium2,
              groundingPoints: [{
                localX: 2,
                localZ: 9
              }, {
                localX: 9,
                localZ: 2
              }, {
                localX: 9,
                localZ: 16
              }, {
                localX: 16,
                localZ: 9
              }],
              groundingRadius: 1,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 12,
                localY: 9,
                localZ: 9,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new RK.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: tK.ruinStoneMedium3,
              groundingPoints: [{
                localX: 4,
                localZ: 5
              }, {
                localX: 8,
                localZ: 5
              }, {
                localX: 4,
                localZ: 25
              }, {
                localX: 12,
                localZ: 25
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 13,
                localY: 10,
                localZ: 25,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new RK.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: tK.ruinStoneMedium4,
              groundingPoints: [{
                localX: 3,
                localZ: 2
              }, {
                localX: 3,
                localZ: 19
              }, {
                localX: 15,
                localZ: 10
              }, {
                localX: 15,
                localZ: 19
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 289,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 3,
                localY: 6,
                localZ: 2,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: tK.ruinStoneMedium5,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 9,
                localY: 13,
                localZ: 10,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: tK.ruinStoneMedium6,
              groundingPoints: [{
                localX: 4,
                localZ: 4
              }, {
                localX: 4,
                localZ: 20
              }, {
                localX: 16,
                localZ: 4
              }, {
                localX: 16,
                localZ: 20
              }, {
                localX: 13,
                localZ: 12
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 324,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 4,
                localY: 5,
                localZ: 3,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new RK.h([{
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new RK.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: tK.ruinStoneMedium7,
              groundingPoints: [{
                localX: 8,
                localZ: 5
              }, {
                localX: 5,
                localZ: 4
              }, {
                localX: 4,
                localZ: 14
              }, {
                localX: 12,
                localZ: 12
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 7,
                localZ: 8,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new RK.h([{
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: tK.ruinStoneMedium8,
              groundingPoints: [{
                localX: 2,
                localZ: 3
              }, {
                localX: 12,
                localZ: 3
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 100,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 7,
                localY: 3,
                localZ: 3,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new RK.h([{
                  value: aK.e.RARE,
                  weight: 1
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new RK.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: tK.ruinStoneMedium9,
              groundingPoints: [{
                localX: 3,
                localZ: 3
              }, {
                localX: 3,
                localZ: 8
              }, {
                localX: 8,
                localZ: 8
              }],
              groundingRadius: 3,
              clearingRadiusSquared: 144,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 7,
                localZ: 2,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: tK.ruinStoneMedium10,
              groundingPoints: [{
                localX: 5,
                localZ: 4
              }, {
                localX: 5,
                localZ: 13
              }, {
                localX: 5,
                localZ: 22
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 5,
                localY: 2,
                localZ: 5,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new RK.h([{
                  value: aK.e.RARE,
                  weight: 1
                }, {
                  value: aK.e.EPIC,
                  weight: 2
                }, {
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: tK.ruinStoneMedium11,
              groundingPoints: [{
                localX: 3,
                localZ: 7
              }, {
                localX: 3,
                localZ: 14
              }, {
                localX: 3,
                localZ: 21
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 1,
                localY: 13,
                localZ: 23,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new RK.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: tK.ruinStoneLarge1,
              groundingPoints: [{
                localX: 6,
                localZ: 6
              }, {
                localX: 6,
                localZ: 19
              }, {
                localX: 19,
                localZ: 6
              }, {
                localX: 19,
                localZ: 19
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 225,
              undergroundYInterval: null,
              yOffset: 0,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 12,
                localY: 2,
                localZ: 12,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new RK.h([{
                  value: aK.e.RARE,
                  weight: 1
                }, {
                  value: aK.e.EPIC,
                  weight: 2
                }, {
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new RK.h([{
                  value: aK.e.RARE,
                  weight: 1
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new RK.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: tK.ruinStoneLarge2,
              groundingPoints: [{
                localX: 6,
                localZ: 7
              }, {
                localX: 4,
                localZ: 26
              }, {
                localX: 27,
                localZ: 31
              }, {
                localX: 26,
                localZ: 13
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 1,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 20,
                localY: 7,
                localZ: 11,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new RK.h([{
                  value: aK.e.EPIC,
                  weight: 1
                }, {
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new RK.h([{
                  value: aK.e.RARE,
                  weight: 1
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new RK.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: tK.ruinStoneLarge3,
              groundingPoints: [{
                localX: 18,
                localZ: 8
              }, {
                localX: 18,
                localZ: 20
              }, {
                localX: 18,
                localZ: 31
              }, {
                localX: 6,
                localZ: 20
              }, {
                localX: 30,
                localZ: 20
              }],
              groundingRadius: 4,
              clearingRadiusSquared: 361,
              undergroundYInterval: null,
              yOffset: 1,
              transformationsEnabled: !1,
              chestLocations: [{
                localX: 18,
                localY: 2,
                localZ: 14,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new RK.h([{
                  value: aK.e.EPIC,
                  weight: 1
                }, {
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: PK.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                Uw: -15,
                Ww: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new RK.h([{
                  value: aK.e.COMMON,
                  weight: 1
                }, {
                  value: aK.e.UNCOMMON,
                  weight: 2
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 2
                }, {
                  value: "Draugr Skeleton",
                  weight: 2
                }, {
                  value: "Cave Golem",
                  weight: 1
                }, {
                  value: "Draugr Huntress",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrMedium1: {
              schematic: PK.dungeonDraugrMedium1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 24
              }, {
                localX: 24,
                localZ: 2
              }, {
                localX: 24,
                localZ: 24
              }, {
                localX: 13,
                localZ: 13
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                Uw: -40,
                Ww: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new RK.h([{
                  value: "Cave Golem",
                  weight: 2
                }, {
                  value: "Draugr Huntress",
                  weight: 2
                }, {
                  value: "Draugr Zombie",
                  weight: 1
                }, {
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrLarge1: {
              schematic: PK.dungeonDraugrLarge1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 37
              }, {
                localX: 18,
                localZ: 2
              }, {
                localX: 18,
                localZ: 37
              }, {
                localX: 10,
                localZ: 20
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                Uw: -60,
                Ww: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new RK.h([{
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }, {
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new RK.h([{
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }, {
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 2
                }, {
                  value: aK.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new RK.h([{
                  value: "Draugr Zombie",
                  weight: 2
                }, {
                  value: "Draugr Skeleton",
                  weight: 2
                }, {
                  value: "Cave Golem",
                  weight: 1
                }, {
                  value: "Draugr Huntress",
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 30,
                mobTypeDistribution: new RK.h([{
                  value: "Cave Golem",
                  weight: 2
                }, {
                  value: "Draugr Huntress",
                  weight: 2
                }, {
                  value: "Draugr Zombie",
                  weight: 1
                }, {
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonMagmaLarge1: {
              schematic: PK.dungeonMagmaLarge1,
              groundingPoints: [{
                localX: 2,
                localZ: 2
              }, {
                localX: 2,
                localZ: 37
              }, {
                localX: 37,
                localZ: 2
              }, {
                localX: 37,
                localZ: 37
              }, {
                localX: 20,
                localZ: 20
              }],
              groundingRadius: 2,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                Uw: -70,
                Ww: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new RK.h([{
                  value: aK.e.UNCOMMON,
                  weight: 1
                }, {
                  value: aK.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new RK.h([{
                  value: aK.e.EPIC,
                  weight: 2
                }, {
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new RK.h([{
                  value: aK.e.EPIC,
                  weight: 2
                }, {
                  value: aK.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new RK.h([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new RK.h([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new RK.h([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new RK.h([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          YK = [{
            Xw: "ruinStoneSmall1",
            frequency: .15
          }, {
            Xw: "ruinStoneSmall2",
            frequency: .15
          }, {
            Xw: "ruinStoneSmall3",
            frequency: .15
          }, {
            Xw: "ruinStoneSmall4",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium1",
            frequency: .15
          }, {
            Xw: "ruinStoneSmall5",
            frequency: .15
          }, {
            Xw: "ruinStoneSmall6",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium2",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium3",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium4",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium5",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium6",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium7",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium8",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium9",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium10",
            frequency: .15
          }, {
            Xw: "ruinStoneMedium11",
            frequency: .15
          }, {
            Xw: "ruinStoneLarge1",
            frequency: .15
          }, {
            Xw: "ruinStoneLarge2",
            frequency: .15
          }, {
            Xw: "ruinStoneLarge3",
            frequency: .15
          }],
          qK = [{
            Xw: "treeMapleLarge1",
            frequency: 1
          }, {
            Xw: "treeMapleLarge2",
            frequency: 1.5
          }],
          gK = {
            ruins: [{
              Xw: "ruinStoneSmall1",
              frequency: .3
            }, {
              Xw: "ruinStoneSmall2",
              frequency: .3
            }, {
              Xw: "ruinStoneSmall3",
              frequency: .3
            }, {
              Xw: "ruinStoneSmall4",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium1",
              frequency: .3
            }, {
              Xw: "ruinStoneSmall5",
              frequency: .3
            }, {
              Xw: "ruinStoneSmall6",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium2",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium3",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium4",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium5",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium6",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium7",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium8",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium9",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium10",
              frequency: .3
            }, {
              Xw: "ruinStoneMedium11",
              frequency: .3
            }, {
              Xw: "ruinStoneLarge1",
              frequency: .3
            }, {
              Xw: "ruinStoneLarge2",
              frequency: .3
            }, {
              Xw: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              Xw: "treeMapleLarge1",
              frequency: 2
            }, {
              Xw: "treeMapleLarge2",
              frequency: 3
            }]
          },
          IK = {
            ruins: gK.ruins,
            trees: [{
              Xw: "treePineLarge1",
              frequency: 5
            }, {
              Xw: "treePineLarge2",
              frequency: 5
            }]
          },
          LK = [{
            Xw: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            Xw: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            Xw: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            Xw: "dungeonMagmaLarge1",
            frequency: 25
          }],
          HK = YK.map((KK => {
            let {
              Xw: wK
            } = KK;
            return wK
          }));

        function hK(KK) {
          for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
          return NK(KK, iK.flat().map((KK => {
            let {
              Xw: wK,
              frequency: iK
            } = KK;
            return {
              prefab: wK,
              frequency: iK
            }
          })))
        }

        function NK(KK, wK) {
          let iK = 0;
          for (const pK of wK) iK += pK.frequency;
          if (iK > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${iK}`);
          return {
            density: KK,
            frequencyParams: {
              noPrefabFrequency: 100 - iK,
              prefabFrequencies: wK
            }
          }
        }
        class bK {
          constructor(KK, wK, iK, pK, aK) {
            let {
              oreGenerator: AK
            } = aK, VK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.TU = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.TU = KK, this.blockMetadata = wK, this.seed = pK, this.topsoilBlockType = wK["Grass Block"].id, this.lowsoilBlockType = wK.Dirt.id, this.topwaterBlockType = wK.Water.id, this.worldGenerator = iK, this.oreGenerator = AK;
            const rK = Math.ceil(iK.prefabSize / 2),
              QK = {
                [XK.q.SURFACE]: VK,
                [XK.q.UNDERGROUND]: hK(XK.o.MEDIUM, LK)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(XK.q).filter((KK => Number.isInteger(KK))).map((KK => Number(KK))).map((KK => {
              const wK = QK[KK];
              if (!wK || 0 === wK.frequencyParams.prefabFrequencies.length) return [KK, null];
              const {
                density: pK,
                frequencyParams: aK
              } = wK;
              return [KK, {
                density: pK,
                distribution: new RK.h([...aK.noPrefabFrequency > 0 ? [{
                  weight: aK.noPrefabFrequency,
                  value: null
                }] : [], ...aK.prefabFrequencies.map((KK => {
                  let {
                    prefab: wK,
                    frequency: pK
                  } = KK;
                  const aK = "string" === typeof wK ? {
                      ...uK[wK],
                      name: wK
                    } : wK,
                    AK = aK.name;
                  if ("string" !== typeof wK && Object.hasOwn(uK, AK)) throw new Error(`Prefab definition "${AK}" has a built-in prefab's name`);
                  const XK = Math.floor(Math.sqrt(aK.clearingRadiusSquared));
                  if (XK > rK) throw new Error(`Prefab ${AK} has clearing radius ${XK} which is greater than the world generator's prefab radius ${rK}`);
                  if (aK.groundingRadius > iK.maxPrefabGroundingRadius) throw new Error(`Prefab ${AK} has grounding radius ${aK.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${iK.maxPrefabGroundingRadius}`);
                  if ("centre" !== aK.groundingPoints && 0 === aK.groundingPoints.length) throw new Error(`Prefab ${AK} has no grounding points`);
                  const VK = aK.schematic.dimensions;
                  if (VK.x > iK.prefabSize || VK.y > iK.prefabSize || VK.z > iK.prefabSize) throw new Error(`Prefab ${AK} has dimensions ${JSON.stringify(VK)} which are too large for the world generator's prefab size of ${iK.prefabSize}`);
                  return {
                    weight: pK,
                    value: {
                      ...aK,
                      dimensionX: VK.x,
                      dimensionY: VK.y,
                      dimensionZ: VK.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new AK.b(this.blockMetadata, this.TU, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
              cactusChance: this.cactusChance,
              maxCactusHeight: this.maxCactusHeight
            }, {
              flowerPatchDistApart: this.flowerPatchDistApart,
              defaultFlowerInsidePatchSpawnChance: this.defaultFlowerInsidePatchSpawnChance,
              defaultFlowerPatchRadius: this.defaultFlowerPatchRadius,
              dandelionChance: this.dandelionChance,
              poppyChance: this.poppyChance,
              forgetMeNotChance: this.forgetMeNotChance,
              redTulipChance: this.redTulipChance,
              pinkTulipChance: this.pinkTulipChance,
              whiteTulipChance: this.whiteTulipChance,
              orangeTulipChance: this.orangeTulipChance,
              daisyChance: this.daisyChance,
              bluebellChance: this.bluebellChance,
              alliumChance: this.alliumChance,
              shadowRoseChance: this.shadowRoseChance,
              fallenMapleLeavesChance: this.fallenMapleLeavesChance,
              fallenCherryLeavesChance: this.fallenCherryLeavesChance,
              melonChance: this.melonChance,
              watermelonChance: this.watermelonChance,
              pumpkinChance: this.pumpkinChance,
              riceChance: this.riceChance,
              cranberryChance: this.cranberryChance,
              redMushroomChance: this.redMushroomChance,
              brownMushroomChance: this.brownMushroomChance,
              fatRedMushroomChance: this.fatRedMushroomChance,
              fatBrownMushroomChance: this.fatBrownMushroomChance,
              cottonChance: this.cottonChance,
              chiliPepperChance: this.chiliPepperChance,
              lavaChiliPepperChance: this.lavaChiliPepperChance,
              fallenPineConeChance: this.fallenPineConeChance
            }), this.treeChances = [{
              treeType: aK.s.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: aK.s.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: aK.s.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: aK.s.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: aK.s.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: aK.s.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: aK.s.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: aK.s.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: aK.s.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: aK.s.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: aK.s.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: aK.s.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: aK.s.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: aK.s.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: aK.s.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: KK
              }
              of this.treeChances) this.totalTreeChance += KK
          }
          xzId(KK, wK) {
            return `${KK}|${wK}`
          }
          getHeightmapVal(KK, wK) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(KK, wK)
          }
          carveGround(KK, wK, iK) {
            return null
          }
          getTopsoilBlock(KK, wK, iK) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(KK, wK, iK, pK) {
            return this.lowsoilBlockType
          }
          getStrataBlock(KK, wK, iK, pK) {
            return 0
          }
          wastelandTables() {
            return null
          }
          getDryBedBlock(KK, wK, iK) {
            return this.getTopsoilBlock(KK, wK, iK)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(KK, wK) {
            const iK = this.prefabDataPerType[KK];
            return null !== iK && iK.density === wK
          }
          canPlaceSurfacePrefab(KK, wK) {
            return !0
          }
          allowsPrefab(KK, wK, iK, pK, aK) {
            return !0
          }
          getRandomPrefab(KK, wK, iK) {
            const pK = this.prefabDataPerType[wK];
            return null === pK || pK.density !== iK ? null : pK.distribution.sample(KK)
          }
        }
        class CK extends bK {
          constructor(KK, wK, iK, aK, AK) {
            super(KK, wK, iK, `${aK}Desert`, AK, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = wK.Sand.id, this.lowsoilBlockType = wK.Sand.id, this._heightmapSimplex = new pK.i([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${aK}DesertBiomeHeightMap`)
          }
        }
        class DK extends CK {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class JK extends CK {
          constructor(KK, wK, iK, AK, VK) {
            super(KK, wK, iK, AK, VK, hK(XK.o.VERY_HIGH, [{
              Xw: "treePalmLarge1",
              frequency: 45
            }, {
              Xw: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(aK.c.OASIS), this._heightmapSimplex = new pK.i([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${AK}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(KK, wK) {
            return !(this.worldGenerator.getDistToLakeEdge(KK, wK, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class MK extends CK {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, iK, `${pK}RedDesert`, aK), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = wK["Red Sand"].id, this.lowsoilBlockType = wK["Red Sand"].id
          }
        }
        class OK extends bK {
          constructor(KK, wK, iK, AK, VK) {
            super(KK, wK, iK, `${AK}Plains`, VK, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hK(XK.o.MEDIUM, YK, qK)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(aK.c.PLAINS), this.topsoilBlockType = wK["Grass Block"].id, this.lowsoilBlockType = wK.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new pK.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${AK}PlainsBiomeHeightMap`)
          }
        }
        class dK extends OK {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class fK extends OK {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, iK, pK, aK, hK(XK.o.MEDIUM, [{
              Xw: "treeMapleLarge1",
              frequency: 6
            }, {
              Xw: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class eK extends OK {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, iK, pK, aK, hK(XK.o.MEDIUM, qK)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = wK.Snow.id, this.topwaterBlockType = wK.Ice.id
          }
        }
        class oK extends bK {
          constructor(KK, wK, iK, aK, AK) {
            super(KK, wK, iK, `${aK}Forest`, AK, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hK(XK.o.MEDIUM, gK.ruins, gK.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = wK["Grass Block"].id, this.lowsoilBlockType = wK.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new pK.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${aK}ForestBiomeHeightMap`)
          }
        }
        class FK extends oK {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class ZK extends oK {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class xK extends oK {
          constructor(KK, wK, iK, pK, AK) {
            super(KK, wK, iK, pK, AK, hK(XK.o.MEDIUM, gK.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(aK.c.AUTUMN)
          }
        }
        class yK extends oK {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, iK, pK, aK, hK(XK.o.HIGH, [{
              Xw: "treeJungleLarge1",
              frequency: 20
            }, {
              Xw: "treeJungleLarge2",
              frequency: 20
            }, {
              Xw: "rockJungleLarge1",
              frequency: 8
            }, {
              Xw: "rockJungleLarge2",
              frequency: 8
            }, {
              Xw: "rockJungleLarge3",
              frequency: 8
            }, {
              Xw: "rockJungleLarge4",
              frequency: 8
            }, {
              Xw: "rockJungleLarge5",
              frequency: 8
            }, {
              Xw: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = wK["Jungle Grass Block"].id
          }
        }
        class zK extends oK {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, iK, pK, aK, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hK(XK.o.MEDIUM, IK.ruins, IK.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = wK["Pine Grass Block"].id
          }
        }
        class SK extends zK {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, iK, pK, aK), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = wK.Snow.id, this.topwaterBlockType = wK.Ice.id
          }
        }
        class mK extends oK {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, iK, `${pK}Blue`, aK), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class TK extends oK {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, iK, pK, aK, hK(XK.o.MEDIUM, gK.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class GK extends bK {
          constructor(KK, wK, iK, aK, AK) {
            super(KK, wK, iK, `${aK}RollingHills`, AK), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = wK["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new pK.i([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${aK}RollingHillsBiomeHeightMap`)
          }
        }
        class EK extends bK {
          constructor(KK, wK, iK, aK, AK) {
            super(KK, wK, iK, `${aK}SnowyMountains`, AK), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new pK.i([{
              amplitude: 80,
              frequency: .005
            }], `${aK}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new pK.i([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${aK}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new pK.i([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${aK}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, pK.D)(this.ridgedNoiseOctave1) + (0, pK.D)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(KK, wK) {
            const iK = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(KK, wK)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(KK, wK));
            return this.offsettedHeight + iK + this.nonRidgedNoise.getOctaves(KK, wK)
          }
          getTopsoilBlock(KK, wK, iK) {
            return wK > 80 ? this.blockMetadata.Snow.id : wK > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(KK, wK, iK, pK) {
            return wK > 85 && wK >= pK - 2 ? this.blockMetadata.Snow.id : wK > 57 ? this.blockMetadata.Stone.id : wK > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class kK extends OK {
          constructor(KK, wK, iK, aK, AK) {
            super(KK, wK, iK, aK, AK, hK(XK.o.HIGH, [{
              Xw: "treeSpectralLarge1",
              frequency: 4
            }, {
              Xw: "treeSpectralLarge2",
              frequency: 4
            }, {
              Xw: "rockSnowLarge1",
              frequency: 18
            }, {
              Xw: "rockSnowLarge2",
              frequency: 18
            }, {
              Xw: "rockSnowLarge3",
              frequency: 18
            }, {
              Xw: "ruinSnowSmall1",
              frequency: 4
            }, {
              Xw: "ruinSnowSmall2",
              frequency: 4
            }, {
              Xw: "ruinSnowSmall3",
              frequency: 4
            }, {
              Xw: "ruinSnowSmall4",
              frequency: 4
            }, {
              Xw: "ruinSnowMedium1",
              frequency: 4
            }, {
              Xw: "ruinSnowMedium2",
              frequency: 4
            }, {
              Xw: "ruinSnowLarge1",
              frequency: 3
            }, {
              Xw: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = wK["Packed Snow"].id, this.lowsoilBlockType = wK.Snow.id, this.topwaterBlockType = wK.Ice.id, this._heightmapSimplex = new pK.i([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${aK}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class lK extends oK {
          constructor(KK, wK, iK, aK, AK) {
            super(KK, wK, iK, aK, AK, hK(XK.o.HIGH, [{
              Xw: "treeSpectralLarge1",
              frequency: 8
            }, {
              Xw: "treeSpectralLarge2",
              frequency: 8
            }, {
              Xw: "rockSnowLarge1",
              frequency: 4
            }, {
              Xw: "rockSnowLarge2",
              frequency: 4
            }, {
              Xw: "rockSnowLarge3",
              frequency: 4
            }, {
              Xw: "ruinSnowSmall1",
              frequency: 6
            }, {
              Xw: "ruinSnowSmall2",
              frequency: 6
            }, {
              Xw: "ruinSnowSmall3",
              frequency: 6
            }, {
              Xw: "ruinSnowSmall4",
              frequency: 6
            }, {
              Xw: "ruinSnowMedium1",
              frequency: 4
            }, {
              Xw: "ruinSnowMedium2",
              frequency: 4
            }, {
              Xw: "ruinSnowLarge1",
              frequency: 3
            }, {
              Xw: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = wK["Packed Snow"].id, this.lowsoilBlockType = wK.Snow.id, this.topwaterBlockType = wK.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new pK.i([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${aK}FrozenBadlandsForestHeightMap`)
          }
        }
        class nK extends bK {
          constructor(KK, wK, iK, AK, XK, VK) {
            super(KK, wK, iK, `${AK}Custom_${VK.fw}_${VK.ew}`, XK), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, aK.G)(VK.fw, wK), this.lowsoilBlockType = (0, aK.G)(VK.ew, wK), this._heightmapSimplex = new pK.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${AK}CustomBiomeHeightMap`)
          }
        }
      },
      66987: (KK, wK, iK) => {
        iK.d(wK, {
          b: () => WK,
          d: () => tK,
          g: () => jK,
          j: () => vK
        });
        var pK = iK(66938),
          aK = iK(66953),
          AK = iK(66874),
          XK = iK(430),
          VK = iK(66871),
          rK = iK(4752),
          QK = iK(66931);
        class WK {
          constructor(KK, wK, iK, aK, XK, rK) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.Ow = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.TU = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = iK, this.blockMetadata = XK, this.TU = aK, this.biomePointGen = new VK.d("biome", 150, !1, !0, iK, 3, aK), this.biomeOffsetSimplex = new AK.i([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${iK}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, AK.D)(this.biomeOffsetSimplex)), this.baseBiome = new pK.g(aK, XK, KK, iK, {
              oreGenerator: wK
            }), this.baseBiome.init(), this.Ow = rK, this.anyStrata = rK.some((KK => {
              let {
                biome: wK
              } = KK;
              return wK.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.Ow.length);
            for (let pK = 0; pK < this.Ow.length; pK++) {
              const KK = this.Ow[pK],
                {
                  biome: wK,
                  frequency: iK,
                  altBiome: aK
                } = KK;
              if (this.biomeFrequencies[pK] = iK, null !== aK) {
                if (aK.init(), aK.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${pK}`);
                let KK = !1;
                for (let wK = 0; wK < this.Ow.length; wK++)
                  if (this.Ow[wK].biome === aK) {
                    KK = !0;
                    break
                  } if (!KK) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${pK}`)
              } else if (wK.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${pK}`);
              this.biomesTotalFrequency += iK, wK.init()
            }
          }
          generate(KK, wK) {
            const [iK, pK] = this.getBiomeOffsets(KK, wK), aK = this.biomePointGen.getKClosestPointsWithWeights(KK + iK, wK + pK, 60), AK = [];
            for (let XK = 0; XK < aK.length; XK++) {
              const KK = aK[XK],
                {
                  biome: wK,
                  biomeId: iK
                } = this.getBiomeForBiomePoint(KK.pt),
                pK = {
                  weight: KK.weight,
                  biome: wK,
                  biomeId: iK,
                  biomeModifiers: null
                };
              0 === XK && (pK.biomeModifiers = this.getBiomeModifiersForBiomePoint(KK.pt)), AK.push(pK)
            }
            return AK
          }
          getBiome(KK, wK) {
            const [iK, pK] = this.getBiomeOffsets(KK, wK), aK = this.biomePointGen.getClosestPoint(KK + iK, wK + pK);
            return this.getBiomeForBiomePoint(aK)
          }
          regionMayHaveScatteredLakes(KK, wK) {
            const iK = this.biomePointGen.gridSize;
            if (KK >= this.lastScatteredLakeCellX * iK + this.biomeOffsetBound && KK < (this.lastScatteredLakeCellX + 1) * iK - this.biomeOffsetBound && wK >= this.lastScatteredLakeCellZ * iK + this.biomeOffsetBound && wK < (this.lastScatteredLakeCellZ + 1) * iK - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [pK, aK] = this.getBiomeOffsets(KK, wK), AK = KK + pK, XK = wK + aK, VK = this.biomePointGen.getCellCoordFromGlobalCoord(AK, XK), rK = VK[0], QK = VK[1];
            if (rK === this.lastScatteredLakeCellX && QK === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let WK = !1;
            for (const UK of this.biomePointGen.getPointsAroundPoint(AK, XK))
              if (this.getBiomeForBiomePoint(UK).biome.hasScatteredLakes) {
                WK = !0;
                break
              } return this.lastScatteredLakeCellX = rK, this.lastScatteredLakeCellZ = QK, this.lastScatteredLakeCellResult = WK, WK
          }
          regionMayHaveVeryHighSurfacePrefabs(KK, wK, iK, pK) {
            const AK = this.biomePointGen.gridSize,
              XK = Math.floor((KK - this.biomeOffsetBound) / AK),
              VK = Math.floor((wK - this.biomeOffsetBound) / AK),
              rK = Math.floor((iK + this.biomeOffsetBound) / AK),
              QK = Math.floor((pK + this.biomeOffsetBound) / AK);
            for (let WK = XK; WK <= rK; WK++)
              for (let KK = VK; KK <= QK; KK++) {
                const wK = this.biomePointGen.getPointsAroundPoint(WK * AK, KK * AK);
                let iK = this.veryHighSurfacePrefabCells.get(wK);
                if (void 0 === iK) {
                  iK = !1;
                  for (const KK of wK)
                    if (this.getBiomeForBiomePoint(KK).biome.hasPrefabs(aK.q.SURFACE, aK.o.VERY_HIGH)) {
                      iK = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(wK, iK)
                }
                if (iK) return !0
              }
            return !1
          }
          getBiomeOffsets(KK, wK) {
            if (KK === this.lastBiomeOffsetAtX && wK === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const iK = Math.floor(this.biomeOffsetSimplex.getOctaves(KK, wK)),
              pK = Math.floor(this.biomeOffsetSimplex.getOctaves(KK + 500, wK + 860));
            return this.lastBiomeOffsetAtX = KK, this.lastBiomeOffsetAtZ = wK, this.lastBiomeOffsets[0] = iK, this.lastBiomeOffsets[1] = pK, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(KK) {
            if (this.mostRecentlyAccessedBiome && KK[0] === this.mostRecentlyAccessedPtForBiome[0] && KK[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const wK = (0, QK.f)(KK[0], KK[1]);
            let iK = this.biomesByPoint.get(wK);
            return void 0 === iK && (iK = this.pickBiomeForBiomePoint(KK), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(wK, iK)), this.mostRecentlyAccessedBiome = iK, this.mostRecentlyAccessedPtForBiome[0] = KK[0], this.mostRecentlyAccessedPtForBiome[1] = KK[1], iK
          }
          pickBiomeForBiomePoint(KK) {
            const wK = Math.max(Math.abs(KK[0]), Math.abs(KK[1])),
              iK = new rK.j(`${KK[0]}|${KK[1]}|${this.seed}`);
            let pK = sK(this.biomeFrequencies, this.biomesTotalFrequency, iK),
              aK = this.Ow[pK].biome;
            if (wK < aK.minDistanceFromOrigin) {
              aK = this.Ow[pK].altBiome;
              for (let KK = 0; KK < this.Ow.length; KK++)
                if (this.Ow[KK].biome === aK) {
                  pK = KK;
                  break
                }
            }
            return {
              biome: aK,
              biomeId: pK
            }
          }
          getBiomeModifiersForBiomePoint(KK) {
            if (this.mostRecentlyAccessedModifier && KK[0] === this.mostRecentlyAccessedModifierPt[0] && KK[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: wK
            } = this.getBiomeForBiomePoint(KK), {
              ow: iK,
              stoneFrequencies: pK,
              stonesTotalFrequency: aK
            } = this.Ow[wK], AK = {
              stoneTypeId: iK[sK(pK, aK, new rK.j(`${KK[0]}|${KK[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = AK, this.mostRecentlyAccessedModifierPt[0] = KK[0], this.mostRecentlyAccessedModifierPt[1] = KK[1], AK
          }
          getBiomeInfoForChunkFill(KK, wK, iK) {
            const pK = {
              biomeIds: new AK.f(this.TU, [KK, wK]),
              stoneTypeIds: new AK.f(this.TU, [KK, wK])
            };
            for (let aK = KK; aK < KK + this.TU; aK++)
              for (let KK = wK; KK < wK + this.TU; KK++) pK.biomeIds.set(aK, KK, iK.biomeId(aK, KK)), pK.stoneTypeIds.set(aK, KK, iK.stoneTypeId(aK, KK));
            return pK
          }
          getBiomeFromId(KK) {
            return this.Ow[KK].biome
          }
        }

        function UK(KK) {
          let wK = 0;
          const iK = [];
          for (const pK of KK) wK += pK.frequency, iK.push(pK.frequency);
          return {
            ow: KK,
            stoneFrequencies: iK,
            stonesTotalFrequency: wK
          }
        }

        function vK(KK) {
          return UK(function(KK) {
            return [{
              stoneId: KK.Stone.id,
              frequency: 100
            }, {
              stoneId: KK.Andesite.id,
              frequency: 4
            }, {
              stoneId: KK.Diorite.id,
              frequency: 2
            }, {
              stoneId: KK.Granite.id,
              frequency: 1
            }]
          }(KK))
        }

        function sK(KK, wK, iK) {
          const pK = iK.next() * wK;
          let aK = 0,
            AK = 0;
          for (; aK <= pK;) aK += KK[AK], AK++;
          return AK - 1
        }

        function jK(KK) {
          let {
            TU: wK,
            blockMetadata: iK,
            worldGenerator: aK,
            seed: AK,
            biomeOpts: XK
          } = KK;
          const VK = new pK.p(wK, iK, aK, AK, XK),
            rK = new pK.D(wK, iK, aK, AK, XK),
            QK = new pK.F(wK, iK, aK, AK, XK),
            WK = new pK.R(wK, iK, aK, AK, XK),
            UK = new pK.M(wK, iK, aK, AK, XK),
            sK = new pK.q(wK, iK, aK, AK, XK),
            jK = new pK.O(wK, iK, aK, AK, XK),
            tK = new pK.H(wK, iK, aK, AK, XK),
            RK = new pK.K(wK, iK, aK, AK, XK),
            cK = new pK._(wK, iK, aK, AK, XK),
            PK = new pK.z(wK, iK, aK, AK, XK),
            uK = new pK.b(wK, iK, aK, AK, XK),
            YK = new pK.U(wK, iK, aK, AK, XK),
            qK = new pK.Y(wK, iK, aK, AK, XK),
            gK = new pK.i(wK, iK, aK, AK, XK),
            IK = new pK.j(wK, iK, aK, AK, XK),
            LK = new pK.$(wK, iK, aK, AK, XK),
            HK = new pK.db(wK, iK, aK, AK, XK),
            hK = new pK.E(wK, iK, aK, AK, XK),
            NK = new pK.w(wK, iK, aK, AK, XK),
            bK = new pK.s(wK, iK, aK, AK, XK),
            CK = vK(iK);
          return [{
            biome: PK,
            frequency: 2,
            altBiome: sK
          }, {
            biome: VK,
            frequency: 23,
            altBiome: null
          }, {
            biome: QK,
            frequency: 8,
            altBiome: null
          }, {
            biome: NK,
            frequency: 2,
            altBiome: UK
          }, {
            biome: rK,
            frequency: 1,
            altBiome: null
          }, {
            biome: WK,
            frequency: 4,
            altBiome: null
          }, {
            biome: PK,
            frequency: 6,
            altBiome: sK
          }, {
            biome: UK,
            frequency: 62,
            altBiome: null
          }, {
            biome: NK,
            frequency: 2,
            altBiome: UK
          }, {
            biome: hK,
            frequency: 4,
            altBiome: null
          }, {
            biome: HK,
            frequency: 2,
            altBiome: null
          }, {
            biome: LK,
            frequency: 4,
            altBiome: null
          }, {
            biome: sK,
            frequency: 16,
            altBiome: null
          }, {
            biome: IK,
            frequency: 4,
            altBiome: null
          }, {
            biome: tK,
            frequency: 6,
            altBiome: null
          }, {
            biome: uK,
            frequency: 6,
            altBiome: null
          }, {
            biome: jK,
            frequency: 24,
            altBiome: null
          }, {
            biome: bK,
            frequency: 2,
            altBiome: sK
          }, {
            biome: IK,
            frequency: 2,
            altBiome: null
          }, {
            biome: PK,
            frequency: 4,
            altBiome: sK
          }, {
            biome: RK,
            frequency: 12,
            altBiome: sK
          }, {
            biome: bK,
            frequency: 2,
            altBiome: sK
          }, {
            biome: cK,
            frequency: 2,
            altBiome: sK
          }, {
            biome: YK,
            frequency: 32,
            altBiome: null
          }, {
            biome: qK,
            frequency: 16,
            altBiome: null
          }, {
            biome: gK,
            frequency: 4,
            altBiome: null
          }].map((KK => ({
            ...KK,
            ...CK
          })))
        }

        function tK(KK, wK) {
          let {
            TU: iK,
            blockMetadata: aK,
            worldGenerator: AK,
            seed: VK,
            biomeOpts: rK
          } = wK;
          if (0 === KK.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return KK.map((KK => {
            const wK = new pK.l(iK, aK, AK, VK, rK, KK),
              QK = KK.ow.map((KK => ({
                stoneId: (0, XK.G)(KK.blockName, aK),
                frequency: KK.frequency
              })));
            return {
              biome: wK,
              frequency: KK.frequency,
              altBiome: null,
              ...UK(QK)
            }
          }))
        }
      },
      66981: (KK, wK, iK) => {
        iK.d(wK, {
          e: () => cK
        });
        var pK = iK(66953),
          aK = iK(66874),
          AK = iK(2255),
          XK = iK.n(AK),
          VK = iK(430),
          rK = iK(66838),
          QK = iK.n(rK),
          WK = iK(43714),
          UK = iK(66959),
          vK = iK(66961),
          sK = iK(66969);

        function jK(KK, wK, iK) {
          const pK = new vK.c;
          for (const aK of iK) {
            const KK = pK.get(aK.chunkX, aK.chunkY, aK.chunkZ);
            if (!(0, VK.K)(KK)) throw new Error(`Duplicate chunk at ${aK.chunkX}, ${aK.chunkY}, ${aK.chunkZ}`);
            pK.set(aK.chunkX, aK.chunkY, aK.chunkZ, aK.rle)
          }
          return new UK.b(KK, {
            x: 0,
            y: 0,
            z: 0
          }, wK, pK)
        }
        const tK = {
            platformStone: jK("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, sK.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, sK.b)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, sK.b)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, sK.b)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: jK("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, sK.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, sK.b)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, sK.b)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, sK.b)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          RK = [];
        class cK {
          constructor(KK, wK) {
            this.TU = wK, this.chunkToFixedPointPrefabs = void 0;
            const iK = {},
              pK = wK + uK;
            for (const {
                Xw: aK,
                x: AK,
                y: XK,
                z: VK
              }
              of KK) {
              const KK = tK[aK];
              if (void 0 === KK) throw new Error(`Fixed-point prefab "${aK}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: rK
              } = KK, QK = rK.x, WK = rK.y, UK = rK.z, vK = AK - (QK >> 1), sK = VK - (UK >> 1), jK = vK + QK - 1, RK = sK + UK - 1, cK = {
                schematic: KK,
                bottomLeftX: vK,
                bottomLeftZ: sK,
                floorY: XK,
                ceilingY: XK + WK - 1,
                topRightX: jK,
                topRightZ: RK
              }, PK = vK - pK, uK = jK + pK, YK = sK - pK, qK = RK + pK, gK = Math.floor(PK / wK) * wK, IK = Math.floor(YK / wK) * wK;
              for (let pK = gK; pK <= uK; pK += wK)
                for (let KK = IK; KK <= qK; KK += wK) {
                  const wK = this.getKeyForChunk(pK, KK);
                  iK[wK] ??= [], iK[wK].push(cK)
                }
            }
            this.chunkToFixedPointPrefabs = iK
          }
          fixedPointPrefabsForChunk(KK, wK) {
            var iK;
            return null !== (iK = this.chunkToFixedPointPrefabs[this.getKeyForChunk(KK, wK)]) && void 0 !== iK ? iK : RK
          }
          getFixedPointPrefabInfoForChunk(KK, wK) {
            const iK = this.getKeyForChunk(KK, wK),
              AK = this.chunkToFixedPointPrefabs[iK];
            if (void 0 === AK) return {
              fixedPointPrefabsForChunk: RK,
              nearestFixedPrefabInfoForChunk: null
            };
            const XK = new PK(AK);
            return {
              fixedPointPrefabsForChunk: AK,
              nearestFixedPrefabInfoForChunk: aK.r.create(this.TU, [KK, wK], pK.l.NumFields, XK)
            }
          }
          static smoothHeightmapForFixedPointPrefab(KK, wK, iK, aK) {
            if (null === aK) return null;
            const AK = aK.getOrGenerate(KK, wK, pK.l.DistanceToNearestFixedPrefab);
            if (AK > uK) return null;
            let XK = AK / uK;
            XK *= XK;
            const VK = aK.getOrGenerate(KK, wK, pK.l.HeightOfNearestFixedPrefab);
            return Math.floor(iK * XK + (1 - XK) * VK)
          }
          static isNearFixedPointPrefab(KK, wK, iK) {
            if (null === iK) return !1;
            return iK.getOrGenerate(KK, wK, pK.l.DistanceToNearestFixedPrefab) <= uK
          }
          static isWithinFixedPointPrefab(KK, wK, iK) {
            if (null === iK) return !1;
            return 0 === iK.getOrGenerate(KK, wK, pK.l.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(KK, wK, iK, pK, aK) {
            const {
              bottomLeftX: AK,
              bottomLeftZ: XK,
              floorY: VK,
              ceilingY: rK,
              topRightX: QK,
              topRightZ: WK
            } = pK;
            if (KK < AK || QK < KK || wK < VK || rK < wK || iK < XK || WK < iK) return 0;
            const UK = KK - AK,
              vK = wK - VK,
              sK = iK - XK;
            return aK.get(UK, vK, sK)
          }
          getKeyForChunk(KK, wK) {
            return `${KK}|${wK}`
          }
          static getDecodedPrefabSchematic(KK) {
            const wK = KK.name,
              iK = cK.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(wK);
            if (!(0, VK.K)(iK)) return iK;
            const {
              dimensions: pK
            } = KK, aK = QK()(new Uint16Array(pK.x * pK.y * pK.z), [pK.x, pK.y, pK.z]);
            for (let AK = 0; AK < pK.x; AK += VK.y)
              for (let wK = 0; wK < pK.y; wK += VK.y)
                for (let iK = 0; iK < pK.z; iK += VK.y) {
                  const XK = QK()(new Uint16Array(VK.y * VK.y * VK.y), [VK.y, VK.y, VK.y]),
                    rK = KK.getRLEChunk((0, VK.S)(AK), (0, VK.S)(wK), (0, VK.S)(iK));
                  WK.decode(rK, XK.data);
                  const UK = Math.min(VK.y, pK.x - AK),
                    vK = Math.min(VK.y, pK.y - wK),
                    sK = Math.min(VK.y, pK.z - iK);
                  for (let KK = 0; KK < UK; KK++)
                    for (let pK = 0; pK < vK; pK++)
                      for (let VK = 0; VK < sK; VK++) {
                        const rK = XK.get(KK, pK, VK),
                          QK = AK + KK,
                          WK = wK + pK,
                          UK = iK + VK;
                        aK.set(QK, WK, UK, rK)
                      }
                }
            return cK.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(wK, aK), aK
          }
        }
        cK.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(XK())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class PK {
          constructor(KK) {
            this.fixedPointPrefabsForChunk = KK
          }
          generateAndSet(KK, wK, iK) {
            let aK = uK + 1,
              AK = 0;
            for (const pK of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: iK,
                bottomLeftZ: XK,
                topRightX: VK,
                topRightZ: rK
              } = pK, QK = Math.max(iK - KK, 0, KK - VK) + Math.max(XK - wK, 0, wK - rK);
              QK < aK && (aK = QK, AK = pK.floorY)
            }
            iK.set(KK, wK, pK.l.DistanceToNearestFixedPrefab, aK), iK.set(KK, wK, pK.l.HeightOfNearestFixedPrefab, AK)
          }
        }
        const uK = 12
      },
      66946: (KK, wK, iK) => {
        iK.d(wK, {
          b: () => XK
        });
        var pK = iK(66874),
          aK = iK(66871),
          AK = iK(4752);
        class XK {
          constructor(KK, wK, iK, pK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK) {
            let {
              cactusChance: RK,
              maxCactusHeight: cK
            } = jK;
            this.columnRandom = new AK.j(""), this.flowerPatchRandom = new AK.j(""), this.cactusRandom = new AK.j(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.TU = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = KK, this.seed = iK, this.grassChance = pK, this.tallGrassChance = XK, this.cornChance = VK, this.spectralGrassChance = rK, this.pineGrassChance = QK, this.pineFernChance = WK, this.jungleTallGrassChance = UK, this.catnipChance = vK, this.autumnFernChance = sK, this.cactusChance = RK, this.maxCactusHeight = cK, this.TU = wK, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: tK.dandelionChance,
              insidePatchSpawnChance: tK.defaultFlowerInsidePatchSpawnChance,
              patchRadius: tK.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: tK.poppyChance,
              insidePatchSpawnChance: tK.defaultFlowerInsidePatchSpawnChance,
              patchRadius: tK.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: tK.forgetMeNotChance,
              insidePatchSpawnChance: tK.defaultFlowerInsidePatchSpawnChance,
              patchRadius: tK.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: tK.redTulipChance,
              insidePatchSpawnChance: tK.defaultFlowerInsidePatchSpawnChance,
              patchRadius: tK.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: tK.pinkTulipChance,
              insidePatchSpawnChance: tK.defaultFlowerInsidePatchSpawnChance,
              patchRadius: tK.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: tK.whiteTulipChance,
              insidePatchSpawnChance: tK.defaultFlowerInsidePatchSpawnChance,
              patchRadius: tK.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: tK.orangeTulipChance,
              insidePatchSpawnChance: tK.defaultFlowerInsidePatchSpawnChance,
              patchRadius: tK.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: tK.daisyChance,
              insidePatchSpawnChance: tK.defaultFlowerInsidePatchSpawnChance,
              patchRadius: tK.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: tK.alliumChance,
              insidePatchSpawnChance: tK.defaultFlowerInsidePatchSpawnChance,
              patchRadius: tK.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: tK.shadowRoseChance,
              insidePatchSpawnChance: tK.defaultFlowerInsidePatchSpawnChance,
              patchRadius: tK.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: tK.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: tK.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: tK.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: tK.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: tK.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: tK.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: tK.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: tK.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: tK.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: tK.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: tK.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: tK.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: tK.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: tK.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: tK.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: tK.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: aK
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, aK);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: aK
              }
              of this.flowerInfos) this.totalFlowerPatchChance += aK;
            this.doFlowerGen = null !== tK.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new aK.d("flwrPtch", tK.flowerPatchDistApart, !1, !0, iK, 4, wK)), this.grassId = KK.Grass.id, this.tallGrassId = KK["Tall Grass"].id, this.tallGrassTopId = KK["Tall Grass|Top"].id, this.cornSeedsId = KK["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = KK["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = KK["Spectral Grass"].id, this.pineGrassId = KK["Pine Grass"].id, this.pineFernId = KK["Pine Fern"].id, this.jungleTallGrassId = KK["Jungle Tall Grass"].id, this.jungleTallGrassTopId = KK["Jungle Tall Grass|Top"].id, this.catnipId = KK.Catnip.id, this.autumnFernId = KK["Autumn Fern"].id, this.cactusId = KK.Cactus.id, this.fatCactusId = KK["Fat Cactus"].id
          }
          addBiomeFloraToColumn(KK, wK, iK, aK, AK, XK, VK) {
            if (VK + 3 >= AK && VK + 1 < AK + this.TU) {
              const rK = this.columnRandom;
              rK.reseed(`${aK}${XK}${this.seed}flora`);
              const QK = rK.next();
              if (QK < this.grassChance) {
                const pK = VK + 1 - AK;
                0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.grassId)
              } else {
                if (QK < this.grassChance + this.tallGrassChance) {
                  {
                    const pK = VK + 1 - AK;
                    0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.tallGrassId)
                  } {
                    const pK = VK + 2 - AK;
                    0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.tallGrassTopId)
                  }
                  return
                }
                if (QK < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const pK = VK + 1 - AK;
                    0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.cornSeedsId)
                  } {
                    const pK = VK + 2 - AK;
                    0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.cornPlantId)
                  } {
                    const pK = VK + 3 - AK;
                    0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.cornPlantId)
                  }
                  return
                }
                if (QK < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const pK = VK + 1 - AK;
                  0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.spectralGrassId)
                } else if (QK < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const pK = VK + 1 - AK;
                  0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.pineGrassId)
                } else if (QK < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const pK = VK + 1 - AK;
                  0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.pineFernId)
                } else {
                  if (QK < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const pK = VK + 1 - AK;
                      0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.jungleTallGrassId)
                    } {
                      const pK = VK + 2 - AK;
                      0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (QK < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const pK = VK + 1 - AK;
                    0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.catnipId)
                  } else if (QK < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const pK = VK + 1 - AK;
                    0 <= pK && pK < this.TU && KK.set(aK - wK, pK, XK - iK, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && VK + 1 >= AK) {
                const QK = this.flowerPatchPointGen.getClosestPoint(aK, XK),
                  WK = (0, pK.F)(QK, aK, XK);
                if (WK < this.maxPatchRadius) {
                  const pK = this.flowerPatchRandom;
                  pK.reseed(`${QK[0]}${QK[1]}${this.seed}flowerpatch`);
                  const UK = Math.floor(pK.next() * this.totalFlowerPatchChance);
                  let vK = 0,
                    sK = 0;
                  for (; vK <= UK;) vK += this.flowerInfos[sK].patchChance, sK++;
                  const jK = this.flowerInfos[sK - 1];
                  if (WK < jK.patchRadius && rK.next() < jK.insidePatchSpawnChance) {
                    const pK = jK.flower;
                    KK.set(aK - wK, VK + 1 - AK, XK - iK, this.blockMetadata[pK].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const pK = this.cactusRandom;
              pK.reseed(`${aK}${XK}${this.seed}cactus`);
              const rK = pK.next();
              if (rK < this.cactusChance) {
                const QK = Math.floor(pK.next() * (this.maxCactusHeight - 1)) + 1,
                  WK = Math.min(VK + QK + 1, AK + this.TU),
                  UK = rK < this.cactusChance * (2 / 3);
                for (let pK = Math.max(VK + 1, AK); pK < WK; pK++) KK.set(aK - wK, pK - AK, XK - iK, UK ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66977: (KK, wK, iK) => {
        iK.d(wK, {
          d: () => WK,
          f: () => QK,
          i: () => rK
        });
        var pK = iK(66874),
          aK = iK(66953),
          AK = iK(66863),
          XK = iK(66981),
          VK = iK(66983);

        function rK(KK) {
          return new pK.i([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${KK}GlobalHeightmapOffset`)
        }
        class QK {
          constructor(KK) {
            this.globalHeightmap = KK
          }
          getNoWaterHeightmapVal(KK, wK, iK) {
            const pK = KK,
              aK = wK;
            let AK = 0;
            for (const {
                biome: VK,
                weight: rK
              }
              of iK) AK += VK.getHeightmapVal(pK, aK) * rK;
            const XK = this.globalHeightmap.getOctaves(pK, aK);
            return Math.floor(AK) + Math.floor(XK)
          }
        }
        class WK {
          constructor(KK, wK, iK, pK, aK, AK) {
            this.closestBiomesForChunk = KK, this.nearestFixedPrefabInfoForChunk = wK, this.noWaterHeightmapGenerator = iK, this.heightmapPerturb = pK, this.waterBodyGenerator = aK, this.caveFree = AK
          }
          generateAndSet(KK, wK, iK) {
            const pK = this.closestBiomesForChunk.getOrGenerate(KK, wK),
              aK = Math.floor(this.heightmapPerturb.getOctaves(KK, wK)),
              XK = Math.floor(this.heightmapPerturb.getOctaves(KK + 200, wK + 778)),
              VK = this.waterBodyGenerator.columnMayHaveScatteredLakes(pK, KK, wK),
              rK = this.getWithWaterHeightmapVal(KK + aK, wK + XK, pK, VK);
            let {
              groundHeight: QK,
              waterHeight: WK,
              cavesAllowedBelowY: UK,
              isLake: vK
            } = rK;
            const sK = pK[0].biome.carveGround(KK, wK, QK);
            null !== sK && (QK = sK, WK = AK.p, UK = sK - AK.f, vK = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(KK, wK, aK, XK, iK, QK, WK, UK, vK)
          }
          getWithWaterHeightmapVal(KK, wK, iK, pK) {
            const aK = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(KK, wK, iK),
              {
                distFromWater: XK,
                waterRadius: VK,
                waterHeight: rK,
                waterbedHeight: QK,
                isLake: WK,
                needOutsideWaterDist: UK
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(KK, wK, pK);
            let vK = 0,
              sK = AK.p,
              jK = AK.j,
              tK = 0;
            const RK = VK + UK;
            if (XK <= RK) {
              const KK = VK + 4,
                wK = rK + 2;
              if (XK <= VK) {
                let KK = XK / VK;
                WK ? (KK *= KK * KK, vK = Math.floor(QK + (rK - QK) * KK - 2)) : (KK *= KK, vK = Math.floor(QK + (rK - QK) * KK)), sK = rK, tK = WK ? 1 : 0;
                const wK = iK[0].biome.waterKept;
                wK < 1 && (sK = QK + Math.floor((rK - QK) * wK), vK >= sK && (sK = AK.p, tK = AK.g))
              } else if (XK <= KK) {
                const iK = (XK - VK) / (KK - VK);
                vK = rK + Math.ceil((wK - rK) * iK)
              } else {
                const iK = (XK - KK) / (RK - KK);
                vK = wK + Math.ceil((aK - wK) * iK)
              }
              jK = vK - AK.f
            } else vK = aK;
            return {
              groundHeight: vK,
              waterHeight: sK,
              cavesAllowedBelowY: jK,
              isLake: tK
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(KK, wK, iK, pK, VK, rK, QK, WK, UK) {
            const vK = XK.e.smoothHeightmapForFixedPointPrefab(Math.round(KK + iK / 4), Math.round(wK + pK / 4), rK, this.nearestFixedPrefabInfoForChunk);
            null !== vK && QK > (rK = vK) && (QK = AK.p, UK = 0), VK.set(KK, wK, aK.h.GroundHeight, rK), VK.set(KK, wK, aK.h.WaterHeight, QK), VK.set(KK, wK, aK.h.CavesAllowedBelowY, WK), VK.set(KK, wK, aK.h.IsLake, UK), this.shouldCurtailCave(KK, wK, null !== vK) && VK.set(KK, wK, aK.h.CavesAllowedBelowY, rK - AK.f)
          }
          shouldCurtailCave(KK, wK, iK) {
            return iK || (0, VK.g)(this.caveFree, KK, wK)
          }
        }
      },
      66871: (KK, wK, iK) => {
        iK.d(wK, {
          d: () => WK
        });
        var pK = iK(66874),
          aK = iK(66891),
          AK = iK.n(aK),
          XK = iK(4752),
          VK = iK(66931),
          rK = iK(66882);
        const QK = new VK.c("point cells", 500, 6e4);
        class WK {
          constructor(KK, wK, iK, pK, aK, AK, XK) {
            let VK = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              WK = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              UK = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = KK, this.seed = aK, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = QK.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, rK.jb)(), console.assert(Number.isInteger(wK)), this.minDist = wK, this.variableDensitySettings = VK, this.customCellGap = UK, this.useJitteredGrid = WK, this.gridSize = Math.floor(Math.sqrt(AK * Math.pow(wK, 2))), WK) {
              const KK = this.gridSize % wK;
              0 !== KK && (this.gridSize += wK - KK)
            } else {
              const KK = this.gridSize % XK;
              0 !== KK && (this.gridSize += XK - KK)
            }
            this.useIsPoint = iK, this.useKthClosestPoint = pK
          }
          assertReachableFromChunkCentre(KK, wK) {
            const iK = KK / 2 + wK - 1;
            if (this.gridSize < iK) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${iK} (chunkSize=${KK}, halfBox=${wK}). Points near chunk edges would be missed.`)
          }
          isPoint(KK, wK) {
            const iK = this.getCellCoordFromGlobalCoord(KK, wK),
              {
                pointsSet: pK
              } = this.getCell(iK[0], iK[1]);
            return !!pK.has((0, VK.f)(KK, wK))
          }
          getClosestPoint(KK, wK) {
            const iK = this.getCellCoordFromGlobalCoord(KK, wK),
              aK = this.getCell(iK[0], iK[1]),
              AK = this._getPointsSurroundingCell(iK, aK);
            let XK = [0, 0],
              VK = 1e4;
            for (const rK of AK) {
              const iK = (0, pK.H)(rK, KK, wK);
              iK < VK && (XK = rK, VK = iK)
            }
            return XK
          }
          getKClosestPointsWithWeights(KK, wK, iK) {
            const pK = this.getCellCoordFromGlobalCoord(KK, wK),
              aK = this.getCell(pK[0], pK[1]);
            return this._getPointsSurroundingCell(pK, aK), this._getClosestPointsForGeneratedCell(aK, KK, wK, iK)
          }
          getPointsAroundPoint(KK, wK) {
            const iK = this.getCellCoordFromGlobalCoord(KK, wK),
              pK = this.getCell(iK[0], iK[1]);
            return this._getPointsSurroundingCell(iK, pK)
          }
          _getPointsSurroundingCell(KK, wK) {
            if (!wK.surroundingPoints) {
              const AK = [...wK.points];
              for (let wK = KK[0] - 1; wK <= KK[0] + 1; wK++)
                for (let XK = KK[1] - 1; XK <= KK[1] + 1; XK++) pK = wK, aK = XK, ((iK = KK)[0] !== pK || iK[1] !== aK) && AK.push(...this.getCell(wK, XK).points);
              wK.surroundingPoints = AK
            }
            var iK, pK, aK;
            return wK.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(KK, wK, iK, aK) {
            let AK = [0, 0],
              XK = 1e5;
            for (const QK of KK.surroundingPoints) {
              const KK = (0, pK.H)(QK, wK, iK);
              KK < XK && (AK = QK, XK = KK)
            }
            const VK = [{
              pt: AK,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let rK = aK;
            for (let QK = 0; QK < KK.surroundingPoints.length; QK++) {
              const WK = KK.surroundingPoints[QK];
              if (WK[0] === AK[0] && WK[1] === AK[1]) continue;
              const UK = (0, pK.H)(WK, wK, iK) - XK;
              UK < aK && (VK.push({
                pt: WK,
                distDiffFromFirstPt: UK,
                weight: 0
              }), rK += aK - UK)
            }
            for (const pK of VK) pK.weight = (aK - pK.distDiffFromFirstPt) / rK;
            return VK
          }
          getCellCoordFromGlobalCoord(KK, wK) {
            return this._tempCellCoord[0] = Math.floor(KK / this.gridSize), this._tempCellCoord[1] = Math.floor(wK / this.gridSize), this._tempCellCoord
          }
          getCell(KK, wK) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === KK && this.mostRecentlyAccessedCell.coord[1] === wK) return this.mostRecentlyAccessedCell;
            const iK = this.cachedCells.get(KK, wK);
            if (iK) return this.mostRecentlyAccessedCell = iK, iK;
            const {
              points: pK,
              pointsSet: aK
            } = this.generateRandomPointsForCell(KK, wK), AK = {
              coord: [KK, wK],
              points: pK,
              pointsSet: aK,
              surroundingPoints: null
            };
            return this.cachedCells.set(KK, wK, AK), this.mostRecentlyAccessedCell = AK, AK
          }
          generateRandomPointsForCell(KK, wK) {
            const iK = KK * this.gridSize,
              pK = wK * this.gridSize;
            let aK;
            const rK = this.useJitteredGrid ? null : this.poissonCell(KK, wK, iK, pK),
              QK = null === rK ? null : this.backendPoints(rK, iK, pK);
            if (null !== QK) {
              aK = [];
              for (let KK = 0; KK + 1 < QK.length; KK += 2) aK.push([QK[KK], QK[KK + 1]])
            } else if (null !== rK) {
              const KK = new XK.j(rK.seed),
                wK = () => KK.next();
              let VK;
              const {
                shapeSize: QK,
                variable: WK
              } = rK;
              VK = null === WK ? new(AK())({
                shape: [QK, QK],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, wK) : new(AK())({
                shape: [QK, QK],
                minDistance: WK.min,
                maxDistance: WK.max,
                tries: 10,
                distanceFunction: KK => WK.DV(KK[0], KK[1])
              }, wK);
              aK = VK.fill().map((KK => [Math.floor(iK + KK[0]), Math.floor(pK + KK[1])]))
            } else {
              const AK = new XK.j(`${KK}${wK}${this.seed}jitter`);
              aK = [];
              const VK = iK + this.gridSize,
                rK = pK + this.gridSize;
              for (let KK = iK; KK < VK; KK += this.minDist)
                for (let wK = pK; wK < rK; wK += this.minDist) {
                  const iK = KK + Math.floor(AK.next() * this.minDist),
                    pK = wK + Math.floor(AK.next() * this.minDist);
                  aK.push([iK, pK])
                }
            }
            let WK;
            if (this.useIsPoint) {
              WK = new Set;
              for (const KK of aK) WK.add((0, VK.f)(KK[0], KK[1]))
            }
            return {
              pointsSet: WK,
              points: this.useKthClosestPoint ? aK : null
            }
          }
          poissonCell(KK, wK, iK, pK) {
            const aK = `${KK}${wK}${this.seed}pts`,
              AK = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: aK,
              shapeSize: AK,
              variable: null
            };
            const {
              func: XK,
              min: VK,
              max: rK
            } = this.variableDensitySettings, QK = rK - VK;
            return {
              seed: aK,
              shapeSize: AK,
              variable: {
                min: VK,
                max: rK,
                DV: (KK, wK) => (XK([KK + iK, wK + pK]) - VK) / QK
              }
            }
          }
          backendPoints(KK, wK, iK) {
            let {
              seed: pK,
              shapeSize: aK,
              variable: AK
            } = KK;
            const XK = this.backend;
            return null === XK ? null : null === AK ? XK.poissonCell(pK, wK, iK, aK, this.minDist) : XK.poissonCellVariable(pK, wK, iK, aK, AK.min, AK.max, AK.DV)
          }
        }
      },
      66996: (KK, wK, iK) => {
        iK.r(wK), iK.d(wK, {
          WorldGenerator: () => Dp
        });
        var pK = iK(66874),
          aK = iK(66871),
          AK = iK(66953),
          XK = iK(66863),
          VK = iK(43714),
          rK = iK(430),
          QK = iK(4752);
        class WK {
          constructor(KK, wK, iK, pK) {
            this.TU = KK, this.pointsGenerator = wK, this.seed = pK, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * iK / this.TU) + 1
          }
          getChunkCoordFromGlobalCoord(KK, wK) {
            return this.tempChunkCoord[0] = Math.floor(KK / this.TU), this.tempChunkCoord[1] = Math.floor(wK / this.TU), this.tempChunkCoord
          }
          getSurroundingFeatures(KK, wK) {
            const iK = this.getChunkCoordFromGlobalCoord(KK, wK),
              pK = [];
            for (let aK = iK[0] - this.chunkSearchRadius; aK <= iK[0] + this.chunkSearchRadius; aK++)
              for (let KK = iK[1] - this.chunkSearchRadius; KK <= iK[1] + this.chunkSearchRadius; KK++) this.pointsGenerator.isPoint(aK, KK) && pK.push(this.getRandomPointInChunk(aK, KK));
            return pK
          }
          getRandomPointInChunk(KK, wK) {
            const iK = KK * this.TU,
              pK = wK * this.TU,
              aK = new QK.j(`${KK}|${wK}|${this.seed}`);
            return [iK + Math.floor(aK.next() * this.TU), pK + Math.floor(aK.next() * this.TU)]
          }
        }
        var UK = iK(66931),
          vK = iK(66882);
        class sK {
          constructor(KK, wK, iK, pK) {
            this.numCaveTypes = KK, this.caveTypeToBlockIds = wK, this.caveTypePrioritization = iK, this.TU = pK
          }
        }
        class jK extends sK {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, iK, pK), this.data = aK
          }
          getOrGenerate(KK, wK, iK, pK) {
            return this.data.getOrGenerate(KK, wK, iK, pK)
          }
          viewJustInnerChunk() {
            return new tK(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.TU, this.data.viewJustInnerChunk())
          }
        }
        class tK extends sK {
          constructor(KK, wK, iK, pK, aK) {
            super(KK, wK, iK, pK), this.data = aK
          }
          getOrGenerate(KK, wK, iK, pK) {
            return this.data.get(KK, wK, iK, pK)
          }
          int16DataAt(KK, wK) {
            var iK, pK, aK;
            return null !== (iK = null === (pK = (aK = this.data).int16DataAt) || void 0 === pK ? void 0 : pK.call(aK, KK, wK)) && void 0 !== iK ? iK : null
          }
        }

        function RK(KK) {
          const wK = KK.high - KK.low;
          return {
            low: KK.low,
            high: KK.high,
            midpoint: (KK.low + KK.high) / 2,
            width: wK,
            halfWidth: wK / 2
          }
        }
        const cK = new Float64Array(2 * rK.y * rK.y);
        class PK {
          constructor(KK, wK, iK, pK) {
            this.TU = wK, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new IK(KK, wK, iK, pK), this.native = wK === rK.y && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, vK._)(KK) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(KK, wK, iK, pK) {
            for (let aK = 0; aK < pK.numCaveTypes; aK++) {
              const XK = pK.getOrGenerate(KK, iK, aK, AK.e.FloorY),
                VK = pK.getOrGenerate(KK, iK, aK, AK.e.CeilingY);
              if (XK <= wK && wK <= VK) return !0
            }
            return !1
          }
          static addCavesToChunk(KK, wK, iK, pK, aK, VK) {
            const rK = new QK.j(`caveBlocks${wK}|${iK}|${pK}`);
            for (let QK = wK; QK < wK + VK.TU; QK++)
              for (let WK = pK; WK < pK + VK.TU; WK++) {
                const UK = aK.get(QK, WK, AK.h.GroundHeight);
                for (const aK of VK.caveTypePrioritization) {
                  const vK = VK.getOrGenerate(QK, WK, aK, AK.e.FloorY);
                  if (vK === XK.l) continue;
                  const sK = VK.getOrGenerate(QK, WK, aK, AK.e.CeilingY),
                    jK = Math.min(sK + 1, iK + VK.TU, UK + 1),
                    tK = VK.caveTypeToBlockIds[aK];
                  for (let aK = Math.max(vK, iK); aK < jK; aK++) {
                    const AK = "number" === typeof tK ? tK : tK.sample(rK);
                    KK.set(QK - wK, aK - iK, WK - pK, AK)
                  }
                }
              }
          }
          getCaveHeightmapVals(KK, wK, iK) {
            const aK = null === this.native ? null : PK.nativeChunk(this.native, KK, wK, iK);
            if (null !== aK) return this.getCaveHeightmapValsFromInner(KK, wK, iK, aK);
            const XK = new YK(this.caveMetadataForChunkCache, iK, this.TU),
              {
                numCaveTypes: VK,
                caveTypeToBlockId: rK,
                caveTypePrioritization: QK
              } = this.caveMetadataForChunkCache,
              WK = pK.b.create(this.TU, [KK, wK], VK, AK.e.NumFields, XK);
            return new jK(VK, rK, QK, this.TU, WK)
          }
          getCaveHeightmapValsFromInner(KK, wK, iK, aK) {
            const XK = new YK(this.caveMetadataForChunkCache, iK, this.TU),
              {
                numCaveTypes: VK,
                caveTypeToBlockId: rK,
                caveTypePrioritization: QK
              } = this.caveMetadataForChunkCache,
              WK = null === this.native ? XK : new uK(this.native, iK, XK),
              UK = pK.b.fromInner(aK, this.TU, [KK, wK], VK, AK.e.NumFields, WK);
            return new jK(VK, rK, QK, this.TU, UK)
          }
          static nativeChunk(KK, wK, iK, pK) {
            const aK = cK,
              XK = rK.y * rK.y;
            let VK = 0;
            for (let QK = wK; QK < wK + rK.y; QK++)
              for (let KK = iK; KK < iK + rK.y; KK++) aK[VK] = pK.getOrGenerate(QK, KK, AK.h.GroundHeight), aK[XK + VK] = pK.getOrGenerate(QK, KK, AK.h.CavesAllowedBelowY), VK++;
            return KK.chunk(wK, iK, aK)
          }
        }
        class uK {
          constructor(KK, wK, iK) {
            this.native = KK, this.heightmapVals = wK, this.js = iK
          }
          generateAndSet(KK, wK, iK) {
            const pK = this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight),
              aK = this.heightmapVals.getOrGenerate(KK, wK, AK.h.CavesAllowedBelowY),
              XK = this.native.column(KK, wK, pK, aK);
            if (null !== XK)
              for (let VK = 0; VK < 16; VK++) iK.set(KK, wK, VK, AK.e.FloorY, XK[2 * VK]), iK.set(KK, wK, VK, AK.e.CeilingY, XK[2 * VK + 1]);
            else this.js.generateAndSet(KK, wK, iK)
          }
        }
        class YK {
          constructor(KK, wK, iK) {
            if (this.caveMetadataForChunkCache = KK, this.heightmapVals = wK, this.caveGeneratorsPerChunk = [], iK !== rK.y) throw new Error(`Cave generation is not supported for chunk sizes other than ${rK.y}`)
          }
          generateAndSet(KK, wK, iK) {
            const pK = (0, rK.S)(KK),
              aK = (0, rK.S)(wK);
            this.getOrCreateCaveGeneratorForChunk(pK, aK).generateAndSet(KK, wK, iK)
          }
          getOrCreateCaveGeneratorForChunk(KK, wK) {
            return void 0 === this.caveGeneratorsPerChunk[KK] && (this.caveGeneratorsPerChunk[KK] = []), void 0 === this.caveGeneratorsPerChunk[KK][wK] && (this.caveGeneratorsPerChunk[KK][wK] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(KK, wK, this.heightmapVals)), this.caveGeneratorsPerChunk[KK][wK]
          }
        }
        class qK {
          constructor(KK, wK, iK, pK, aK, AK) {
            this.heightmapVals = KK, this.spaghettiCaveMetadataForChunk = wK, this.pitCaveMetadataForChunk = iK, this.ravineCaveMetadataForChunk = pK, this.sphereCaveMetadataForChunk = aK, this.numCaveTypes = AK
          }
          generateAndSet(KK, wK, iK) {
            this.setDefaultCaves(KK, wK, iK), this.generateAndSetSpaghettiCaves(KK, wK, iK), this.generateAndSetPitCaves(KK, wK, iK), this.generateAndSetRavineCaves(KK, wK, iK), this.generateAndSetSphereCaves(KK, wK, iK), this.removeCavesNearWater(KK, wK, iK)
          }
          setDefaultCaves(KK, wK, iK) {
            for (let pK = 0; pK < this.numCaveTypes; pK++) iK.set(KK, wK, pK, AK.e.FloorY, XK.l), iK.set(KK, wK, pK, AK.e.CeilingY, XK.l)
          }
          generateAndSetSpaghettiCaves(KK, wK, iK) {
            for (const pK of this.spaghettiCaveMetadataForChunk) {
              const aK = pK.caveEdgeNoiseGenerator.getOctaves(KK, wK);
              if (aK >= qK.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const VK = pK.caveHeightNoiseGenerator.getOctaves(KK, wK);
              if (VK === XK.d) continue;
              if (!(pK.caveHeightThreshold.low < VK && VK < pK.caveHeightThreshold.high)) continue;
              let rK;
              {
                let KK = 1 - Math.abs(VK - pK.caveHeightThreshold.midpoint) / pK.caveHeightThreshold.halfWidth;
                KK = Math.min(pK.caveHeightPercentageUpperBound, KK), rK = pK.caveHeightMax * KK
              }
              aK > 0 && (rK *= (qK.SPAGHETTI_CAVE_EDGE_CUTOFF - aK) / qK.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const QK = pK.caveXZPerturbNoiseGenerator.getOctaves(KK, wK),
                WK = pK.caveXZPerturbNoiseGenerator.getOctaves(KK + 980, wK - 370),
                UK = pK.caveYPerturbNoiseGenerator.getOctaves(KK + QK, wK + WK),
                vK = Math.floor(pK.caveCentreY + UK - rK);
              let sK = Math.floor(pK.caveCentreY + UK + rK);
              sK + 1 === this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight) && sK++, iK.set(KK, wK, pK.caveType, AK.e.FloorY, vK), iK.set(KK, wK, pK.caveType, AK.e.CeilingY, sK)
            }
          }
          generateAndSetPitCaves(KK, wK, iK) {
            for (const pK of this.pitCaveMetadataForChunk) {
              const aK = pK.pitMinX,
                XK = pK.pitMaxX,
                VK = pK.pitMinZ,
                rK = pK.pitMaxZ;
              if (KK < pK.reachMinX || KK > pK.reachMaxX || wK < pK.reachMinZ || wK > pK.reachMaxZ) continue;
              const QK = KK + pK.pitXZPerturbNoiseGenerator.getOctaves(KK, wK),
                WK = wK + pK.pitXZPerturbNoiseGenerator.getOctaves(KK + 430, wK - 330);
              if (QK < aK || QK > XK || WK < VK || WK > rK) continue;
              const UK = null === pK.pitHeightPerturbNoiseGenerator,
                vK = pK.pitFloorYPerturbNoiseGenerator.getOctaves(KK, wK),
                sK = UK ? 0 : pK.pitHeightPerturbNoiseGenerator.getOctaves(KK, wK);
              let jK = pK.pitFloorY + vK,
                tK = pK.pitFloorY + pK.pitHeight + sK;
              const RK = 4,
                cK = Math.min(QK - aK, XK - QK),
                PK = Math.min(WK - VK, rK - WK),
                uK = Math.min(cK, PK);
              if (uK < RK) {
                const iK = 1 - uK / RK;
                jK += (5 + pK.pitMidpointYPerturbNoiseGenerator.getOctaves(KK, wK)) * iK, UK || (tK -= (tK - jK) * iK)
              }
              jK = Math.floor(jK), tK = Math.floor(tK), (UK || tK + 1 === this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight)) && tK++;
              let YK = pK.caveType;
              null !== pK.wallType && (cK <= .9 || PK <= .9) ? YK = pK.wallType : pK.pitCeilingThickness > 0 && (tK -= pK.pitCeilingThickness, iK.set(KK, wK, pK.ceilingType, AK.e.FloorY, tK), iK.set(KK, wK, pK.ceilingType, AK.e.CeilingY, tK + pK.pitCeilingThickness)), iK.set(KK, wK, YK, AK.e.FloorY, jK), iK.set(KK, wK, YK, AK.e.CeilingY, tK)
            }
          }
          generateAndSetRavineCaves(KK, wK, iK) {
            for (const aK of this.ravineCaveMetadataForChunk) {
              const XK = aK.ravineCentre,
                VK = aK.ravineWidth,
                rK = aK.ravineLength,
                QK = KK - XK[0],
                WK = wK - XK[1];
              if (QK * QK + WK * WK > aK.reachDistanceSquared) continue;
              if (Math.abs(QK * aK.axisNormalX + WK * aK.axisNormalZ) > aK.reachFromAxis) continue;
              const UK = KK + aK.ravineXZPerturbNoiseGenerator.getOctaves(KK, wK),
                vK = wK + aK.ravineXZPerturbNoiseGenerator.getOctaves(KK + 430, wK - 330),
                sK = (0, pK.H)(XK, UK, vK);
              if (sK > rK) continue;
              const jK = [UK, vK],
                tK = XK,
                RK = [XK[0] + aK.ravineDirection[0], XK[1] + aK.ravineDirection[1]],
                cK = (0, pK.x)(jK, tK, RK),
                PK = VK * (1 - sK / rK);
              if (cK > PK) continue;
              const uK = aK.ravineYPerturbNoiseGenerator.getOctaves(KK, wK);
              let YK = aK.ravineFloorY + uK,
                qK = aK.ravineFloorY + aK.ravineHeight + uK;
              const gK = 3,
                IK = PK - cK;
              if (IK < gK) {
                const KK = 1 - IK / gK;
                YK += aK.ravineHeight * KK
              }
              YK = Math.floor(YK), qK = Math.floor(qK), qK + 1 === this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight) && qK++, iK.set(KK, wK, aK.caveType, AK.e.FloorY, YK), iK.set(KK, wK, aK.caveType, AK.e.CeilingY, qK)
            }
          }
          generateAndSetSphereCaves(KK, wK, iK) {
            for (const pK of this.sphereCaveMetadataForChunk) {
              const aK = KK - pK.sphereCentreX,
                XK = wK - pK.sphereCentreZ;
              if (aK * aK + XK * XK > pK.reachDistanceSquared) continue;
              const VK = KK + pK.sphereXZPerturbNoiseGenerator.getOctaves(KK, wK),
                rK = wK + pK.sphereXZPerturbNoiseGenerator.getOctaves(KK + 430, wK - 330),
                QK = pK.sphereCentreX - VK,
                WK = pK.sphereCentreZ - rK,
                UK = QK * QK + WK * WK;
              if (UK > pK.sphereRadiusSquared) continue;
              const vK = Math.sqrt(pK.sphereRadiusSquared - UK),
                sK = Math.floor(pK.sphereCentreY - vK);
              let jK = Math.floor(pK.sphereCentreY + vK);
              jK + 1 === this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight) && jK++, iK.set(KK, wK, pK.caveType, AK.e.FloorY, sK), iK.set(KK, wK, pK.caveType, AK.e.CeilingY, jK)
            }
          }
          removeCavesNearWater(KK, wK, iK) {
            const pK = this.heightmapVals.getOrGenerate(KK, wK, AK.h.CavesAllowedBelowY);
            if (pK !== XK.j)
              for (let aK = 0; aK < this.numCaveTypes; aK++) {
                if (iK.get(KK, wK, aK, AK.e.CeilingY) <= pK) continue;
                iK.get(KK, wK, aK, AK.e.FloorY) <= pK ? iK.set(KK, wK, aK, AK.e.CeilingY, pK) : (iK.set(KK, wK, aK, AK.e.FloorY, XK.l), iK.set(KK, wK, aK, AK.e.CeilingY, XK.l))
              }
          }
        }
        qK.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const gK = new UK.c("cave chunk metadata", 100, 6e4);
        class IK {
          constructor(KK, wK, iK, AK) {
            this.seed = KK, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = gK.partition();
            let XK = 0;
            const VK = [],
              UK = [];
            {
              const {
                spaghettiCaveMetadata: wK,
                nextCaveType: iK
              } = function(KK, wK) {
                const iK = {
                    caveEdgeNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 210
                    }],
                    caveHeightNoiseParams: [{
                      amplitude: 1.5,
                      frequency: 1 / 300
                    }, {
                      amplitude: .5,
                      frequency: 1 / 150
                    }, {
                      amplitude: .3,
                      frequency: 1 / 90
                    }, {
                      amplitude: .03,
                      frequency: .1
                    }],
                    caveHeightNoiseThresholdParams: {
                      low: -.1,
                      high: .1
                    },
                    caveXZPerturbNoiseParams: [{
                      amplitude: 2,
                      frequency: 1 / 18
                    }, {
                      amplitude: 4,
                      frequency: 1 / 40
                    }],
                    caveYPerturbNoiseParams: [{
                      amplitude: 25,
                      frequency: 1 / 330
                    }, {
                      amplitude: 12,
                      frequency: 1 / 240
                    }],
                    caveHeightMax: 9,
                    caveHeightPercentageUpperBound: .5
                  },
                  aK = [...[{
                    caveCentreYMin: -15,
                    count: 1
                  }, {
                    caveCentreYMin: -35,
                    count: 1
                  }, {
                    caveCentreYMin: -55,
                    count: 2
                  }, {
                    caveCentreYMin: -75,
                    count: 1
                  }, {
                    caveCentreYMin: -99,
                    count: 1
                  }].map((KK => ({
                    ...iK,
                    ...KK
                  }))), {
                    count: 2,
                    caveEdgeNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 210
                    }],
                    caveHeightNoiseParams: [{
                      amplitude: 1.5,
                      frequency: 1 / 300
                    }, {
                      amplitude: .5,
                      frequency: 1 / 150
                    }, {
                      amplitude: .3,
                      frequency: 1 / 90
                    }, {
                      amplitude: .03,
                      frequency: .1
                    }],
                    caveHeightNoiseThresholdParams: {
                      low: -.1,
                      high: .1
                    },
                    caveXZPerturbNoiseParams: [{
                      amplitude: 2,
                      frequency: 1 / 18
                    }, {
                      amplitude: 4,
                      frequency: 1 / 40
                    }],
                    caveYPerturbNoiseParams: [{
                      amplitude: 18,
                      frequency: 1 / 210
                    }, {
                      amplitude: 6,
                      frequency: 1 / 160
                    }],
                    caveHeightMax: 9,
                    caveHeightPercentageUpperBound: .5,
                    caveCentreYMin: -98
                  }, {
                    count: 2,
                    caveEdgeNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 310
                    }],
                    caveHeightNoiseParams: [{
                      amplitude: .3,
                      frequency: 1 / 90
                    }, {
                      amplitude: .03,
                      frequency: .1
                    }],
                    caveHeightNoiseThresholdParams: {
                      low: -.06,
                      high: .06
                    },
                    caveXZPerturbNoiseParams: [{
                      amplitude: 2,
                      frequency: 1 / 30
                    }],
                    caveYPerturbNoiseParams: [{
                      amplitude: 40,
                      frequency: 1 / 300
                    }, {
                      amplitude: 15,
                      frequency: 1 / 210
                    }],
                    caveHeightMax: 12,
                    caveHeightPercentageUpperBound: .5,
                    caveCentreYMin: -98
                  }],
                  AK = [];
                for (let XK = 0; XK < aK.length; XK++) {
                  const iK = aK[XK];
                  let VK = 0;
                  for (const KK of iK.caveYPerturbNoiseParams) VK += KK.amplitude;
                  for (let aK = 0; aK < iK.count; aK++) AK.push({
                    caveType: wK++,
                    caveEdgeNoiseGenerator: new pK.i(iK.caveEdgeNoiseParams, `${KK}CaveCutoff${XK}${aK}`),
                    caveHeightNoiseGenerator: new pK.m(iK.caveHeightNoiseParams, iK.caveHeightNoiseThresholdParams, `${KK}Cave${XK}${aK}`),
                    caveHeightThreshold: RK(iK.caveHeightNoiseThresholdParams),
                    caveHeightMax: iK.caveHeightMax,
                    caveHeightPercentageUpperBound: iK.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new pK.i(iK.caveXZPerturbNoiseParams, `${KK}CaveHeightPerturb${XK}${aK}`),
                    caveYPerturbNoiseGenerator: new pK.i(iK.caveYPerturbNoiseParams, `${KK}CaveHeightNoise${XK}${aK}`),
                    caveCentreY: iK.caveCentreYMin + VK
                  })
                }
                return {
                  spaghettiCaveMetadata: AK,
                  nextCaveType: wK
                }
              }(KK, XK);
              this.spaghettiCaveMetadata = wK, XK = iK
            } {
              const {
                pitCaveMetadata: vK,
                nextCaveType: sK
              } = function(KK, wK, iK, AK, XK, VK, UK) {
                const vK = [{
                    count: 1,
                    pitXZPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 8
                    }, {
                      amplitude: 3,
                      frequency: .05
                    }, {
                      amplitude: 10,
                      frequency: .01
                    }, {
                      amplitude: 29,
                      frequency: .002
                    }],
                    pitFloorYPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: .1
                    }, {
                      amplitude: 3,
                      frequency: .02
                    }],
                    pitHeightPerturbNoiseParams: [{
                      amplitude: 3,
                      frequency: .1
                    }, {
                      amplitude: 10,
                      frequency: .02
                    }],
                    pitMidpointNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 3
                    }, {
                      amplitude: 2,
                      frequency: 1 / 7
                    }, {
                      amplitude: 2,
                      frequency: 1 / 15
                    }],
                    pitMinWidth: 15,
                    pitMaxWidth: 40,
                    pitMinFloorY: -99,
                    pitMaxFloorY: -25,
                    pitMinHeight: 25,
                    pitMaxHeight: 45,
                    fillBlockId: 0,
                    wallBlockIds: null,
                    ceilingParams: null,
                    numChunksBetweenPits: 5
                  }, {
                    count: 1,
                    priority: -1,
                    pitXZPerturbNoiseParams: [{
                      amplitude: 10,
                      frequency: .01
                    }],
                    pitFloorYPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: .1
                    }, {
                      amplitude: 3,
                      frequency: .02
                    }],
                    pitHeightPerturbNoiseParams: null,
                    pitMidpointNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 3
                    }, {
                      amplitude: 2,
                      frequency: 1 / 7
                    }, {
                      amplitude: 2,
                      frequency: 1 / 15
                    }],
                    pitMinWidth: 10,
                    pitMaxWidth: 15,
                    pitMinFloorY: -99,
                    pitMaxFloorY: -10,
                    pitMinHeight: 7,
                    pitMaxHeight: 15,
                    fillBlockId: (0, rK.G)(AK, iK),
                    wallBlockIds: new QK.h([{
                      value: iK.Stone.id,
                      weight: 3
                    }, {
                      value: iK["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: iK.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  sK = [];
                for (const rK of vK) {
                  let iK = 0;
                  for (const KK of rK.pitXZPerturbNoiseParams) iK += KK.amplitude;
                  for (let AK = 0; AK < rK.count; AK++) {
                    const AK = sK.length,
                      vK = new pK.i(rK.pitXZPerturbNoiseParams, `${KK}DistPitPerturb${AK}`),
                      jK = `${KK}PitGen${AK}`,
                      tK = new aK.d("cavePit", rK.numChunksBetweenPits, !0, !1, jK, 100, wK),
                      RK = new WK(wK, tK, rK.pitMaxWidth + 2 * iK, jK);
                    console.assert(RK.chunkSearchRadius <= rK.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${RK.chunkSearchRadius} ${rK.numChunksBetweenPits/2}`);
                    const cK = new QK.n(rK.pitMinWidth, rK.pitMaxWidth),
                      PK = new QK.n(rK.pitMinFloorY, rK.pitMaxFloorY),
                      uK = new QK.n(rK.pitMinHeight, rK.pitMaxHeight),
                      YK = new pK.i(rK.pitFloorYPerturbNoiseParams, `${KK}yPitPerturb${AK}`);
                    let qK = null;
                    null !== rK.pitHeightPerturbNoiseParams && (qK = new pK.i(rK.pitHeightPerturbNoiseParams, `${KK}heightPitPerturb${AK}`));
                    const gK = new pK.i(rK.pitMidpointNoiseParams, `${KK}edgesPitPerturb${AK}`),
                      IK = XK++;
                    VK[IK] = rK.fillBlockId;
                    let LK = null;
                    null !== rK.wallBlockIds && (LK = XK++, VK[LK] = rK.wallBlockIds);
                    let HK = null,
                      hK = null;
                    null !== rK.ceilingParams && (HK = XK++, hK = new QK.n(rK.ceilingParams.minThickness, rK.ceilingParams.maxThickness), VK[HK] = rK.ceilingParams.blockIds), void 0 !== rK.priority && (UK[IK] = rK.priority, null !== LK && (UK[LK] = rK.priority), null !== HK && (UK[HK] = rK.priority)), sK.push({
                      caveType: IK,
                      wallType: LK,
                      ceilingType: HK,
                      pitCeilingThicknessDistribution: hK,
                      pitPointGenerator: RK,
                      pitXZPerturbNoiseGenerator: vK,
                      pitWidthDistribution: cK,
                      pitLengthDistribution: cK,
                      pitFloorYDistribution: PK,
                      pitHeightDistribution: uK,
                      pitFloorYPerturbNoiseGenerator: YK,
                      pitHeightPerturbNoiseGenerator: qK,
                      pitMidpointYPerturbNoiseGenerator: gK
                    })
                  }
                }
                return {
                  pitCaveMetadata: sK,
                  nextCaveType: XK
                }
              }(KK, wK, iK, AK, XK, VK, UK);
              this.pitCaveMetadata = vK, XK = sK
            } {
              const {
                ravineCaveMetadata: iK,
                nextCaveType: AK
              } = function(KK, wK, iK) {
                const AK = {
                    count: 2,
                    ravineXZPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 8
                    }, {
                      amplitude: 3,
                      frequency: .05
                    }, {
                      amplitude: 10,
                      frequency: .01
                    }, {
                      amplitude: 30,
                      frequency: .002
                    }],
                    ravineYPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: .1
                    }, {
                      amplitude: 3,
                      frequency: .02
                    }],
                    ravineMinWidth: 10,
                    ravineMaxWidth: 15,
                    ravineMinLength: 50,
                    ravineMaxLength: 90,
                    ravineMinFloorY: -99,
                    ravineMaxFloorY: -5,
                    ravineMinHeight: 25,
                    ravineMaxHeight: 45,
                    numChunksBetweenRavines: 7
                  },
                  XK = [];
                for (let VK = 0; VK < AK.count; VK++) {
                  const rK = AK,
                    UK = new pK.i(rK.ravineXZPerturbNoiseParams, `${KK}DistRavPerturb${VK}`);
                  let vK = 0;
                  for (const KK of rK.ravineXZPerturbNoiseParams) vK += KK.amplitude;
                  const sK = new pK.i(rK.ravineYPerturbNoiseParams, `${KK}yRavinePerturb${VK}`),
                    jK = `${KK}RavineGen${VK}`,
                    tK = new aK.d("caveRav", rK.numChunksBetweenRavines, !0, !1, jK, 100, wK),
                    RK = new WK(wK, tK, Math.max(rK.ravineMaxLength, rK.ravineMaxWidth) + 2 * vK, jK);
                  console.assert(RK.chunkSearchRadius <= rK.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${RK.chunkSearchRadius} ${rK.numChunksBetweenRavines/2}`);
                  const cK = new QK.n(rK.ravineMinWidth, rK.ravineMaxWidth),
                    PK = new QK.n(rK.ravineMinLength, rK.ravineMaxLength),
                    uK = new QK.n(rK.ravineMinFloorY, rK.ravineMaxFloorY, !0),
                    YK = new QK.n(rK.ravineMinHeight, rK.ravineMaxHeight),
                    qK = new QK.r(-1, 1);
                  XK.push({
                    caveType: iK++,
                    ravinePointGenerator: RK,
                    ravineXZPerturbNoiseGenerator: UK,
                    ravineYPerturbNoiseGenerator: sK,
                    ravineWidthDistribution: cK,
                    ravineLengthDistribution: PK,
                    ravineFloorYDistribution: uK,
                    ravineHeightDistribution: YK,
                    ravineXZDirectionDistribution: qK
                  })
                }
                return {
                  ravineCaveMetadata: XK,
                  nextCaveType: iK
                }
              }(KK, wK, XK);
              this.ravineCaveMetadata = iK, XK = AK
            } {
              const {
                sphereCaveMetadata: iK,
                nextCaveType: AK
              } = function(KK, wK, iK) {
                const AK = {
                    count: 1,
                    sphereXZPerturbNoiseParams: [{
                      amplitude: 1,
                      frequency: 1 / 8
                    }, {
                      amplitude: 3,
                      frequency: .05
                    }],
                    sphereMinRadius: 6,
                    sphereMaxRadius: 20,
                    sphereMinCentreY: -79,
                    sphereMaxCentreY: 10,
                    numChunksBetweenSpheres: 4
                  },
                  XK = [];
                for (let VK = 0; VK < AK.count; VK++) {
                  const rK = AK,
                    UK = new pK.i(rK.sphereXZPerturbNoiseParams, `${KK}DistSpherePerturb${VK}`);
                  let vK = 0;
                  for (const KK of rK.sphereXZPerturbNoiseParams) vK += KK.amplitude;
                  const sK = `${KK}SphereGen${VK}`,
                    jK = new aK.d("caveSph", rK.numChunksBetweenSpheres, !0, !1, sK, 100, wK),
                    tK = new WK(wK, jK, 2 * (rK.sphereMaxRadius + vK), sK);
                  console.assert(tK.chunkSearchRadius <= rK.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${tK.chunkSearchRadius} ${rK.numChunksBetweenSpheres/2}`);
                  const RK = new QK.n(rK.sphereMinRadius, rK.sphereMaxRadius, !0),
                    cK = new QK.n(rK.sphereMinCentreY, rK.sphereMaxCentreY);
                  XK.push({
                    caveType: iK,
                    spherePointGenerator: tK,
                    sphereXZPerturbNoiseGenerator: UK,
                    sphereRadiusDistribution: RK,
                    sphereCentreYDistribution: cK
                  })
                }
                return {
                  sphereCaveMetadata: XK,
                  nextCaveType: iK
                }
              }(KK, wK, XK);
              this.sphereCaveMetadata = iK, XK = AK
            }
            this.numCaveTypes = XK;
            for (let pK = 0; pK < this.numCaveTypes; pK++) void 0 === VK[pK] && (VK[pK] = 0), void 0 === UK[pK] && (UK[pK] = 0);
            this.caveTypeToBlockId = VK, this.caveTypePrioritization = UK.map(((KK, wK) => ({
              caveType: wK,
              priority: KK
            }))).sort(((KK, wK) => KK.priority - wK.priority)).map((KK => {
              let {
                caveType: wK
              } = KK;
              return wK
            }))
          }
          getOrCreateCaveGeneratorForChunk(KK, wK, iK) {
            const pK = this.getOrBuildCaveMetadataForChunk(KK, wK);
            return new qK(iK, pK.spaghettiCaveMetadataForChunk, pK.pitCaveMetadataForChunk, pK.ravineCaveMetadataForChunk, pK.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(KK, wK) {
            const iK = this.perChunkCache.get(KK, wK);
            if (!(0, rK.K)(iK)) return iK;
            const pK = [(0, rK.w)(KK), (0, rK.w)(wK)],
              aK = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(pK),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(pK),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(pK)
              };
            return this.perChunkCache.set(KK, wK, aK), aK
          }
          buildPitCaveMetadataForChunk(KK) {
            const wK = [];
            for (let aK = 0; aK < this.pitCaveMetadata.length; aK++) {
              const AK = this.pitCaveMetadata[aK],
                XK = AK.pitPointGenerator.getSurroundingFeatures(KK[0], KK[1]);
              for (const KK of XK) {
                var iK, pK;
                const XK = KK[0],
                  VK = KK[1],
                  rK = new QK.j(`pit${XK}|${VK}|${aK}${this.seed}`),
                  WK = AK.pitWidthDistribution.sample(rK) >> 1,
                  UK = AK.pitLengthDistribution.sample(rK) >> 1,
                  vK = XK - WK,
                  sK = XK + WK,
                  jK = VK - UK,
                  tK = VK + UK,
                  RK = AK.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  cK = AK.pitFloorYDistribution.sample(rK),
                  PK = AK.pitHeightDistribution.sample(rK),
                  uK = null !== (iK = null === (pK = AK.pitCeilingThicknessDistribution) || void 0 === pK ? void 0 : pK.sample(rK)) && void 0 !== iK ? iK : 0;
                wK.push({
                  caveType: AK.caveType,
                  wallType: AK.wallType,
                  ceilingType: AK.ceilingType,
                  pitCeilingThickness: uK,
                  pitMinX: vK,
                  pitMaxX: sK,
                  pitMinZ: jK,
                  pitMaxZ: tK,
                  reachMinX: vK - RK,
                  reachMaxX: sK + RK,
                  reachMinZ: jK - RK,
                  reachMaxZ: tK + RK,
                  pitFloorY: cK,
                  pitHeight: PK,
                  pitXZPerturbNoiseGenerator: AK.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: AK.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: AK.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: AK.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return wK
          }
          buildRavineCaveMetadataForChunk(KK) {
            const wK = [];
            for (let iK = 0; iK < this.ravineCaveMetadata.length; iK++) {
              const aK = this.ravineCaveMetadata[iK],
                AK = aK.ravinePointGenerator.getSurroundingFeatures(KK[0], KK[1]);
              for (const KK of AK) {
                const AK = KK[0],
                  XK = KK[1],
                  VK = new QK.j(`rav${AK}|${XK}|${iK}${this.seed}`),
                  rK = aK.ravineWidthDistribution.sample(VK),
                  WK = aK.ravineLengthDistribution.sample(VK),
                  UK = aK.ravineFloorYDistribution.sample(VK),
                  vK = aK.ravineHeightDistribution.sample(VK),
                  sK = [aK.ravineXZDirectionDistribution.sample(VK), aK.ravineXZDirectionDistribution.sample(VK)];
                (0, pK.G)(sK);
                const jK = Math.SQRT2 * aK.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  tK = WK + jK,
                  RK = Math.hypot(sK[0], sK[1]);
                wK.push({
                  caveType: aK.caveType,
                  ravineCentre: KK,
                  ravineWidth: rK,
                  ravineLength: WK,
                  ravineFloorY: UK,
                  ravineHeight: vK,
                  ravineDirection: sK,
                  reachDistanceSquared: tK * tK,
                  axisNormalX: -sK[1] / RK,
                  axisNormalZ: sK[0] / RK,
                  reachFromAxis: Math.max(rK, 0) + jK,
                  ravineXZPerturbNoiseGenerator: aK.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: aK.ravineYPerturbNoiseGenerator
                })
              }
            }
            return wK
          }
          buildSphereCaveMetadataForChunk(KK) {
            const wK = [];
            for (let iK = 0; iK < this.sphereCaveMetadata.length; iK++) {
              const pK = this.sphereCaveMetadata[iK],
                aK = pK.spherePointGenerator.getSurroundingFeatures(KK[0], KK[1]);
              for (const KK of aK) {
                const aK = KK[0],
                  AK = KK[1],
                  XK = new QK.j(`sph${aK}|${AK}|${iK}${this.seed}`),
                  VK = pK.sphereRadiusDistribution.sample(XK),
                  rK = VK * VK,
                  WK = pK.sphereCentreYDistribution.sample(XK),
                  UK = VK + Math.SQRT2 * pK.sphereXZPerturbNoiseGenerator.maxMagnitude();
                wK.push({
                  caveType: pK.caveType,
                  sphereRadiusSquared: rK,
                  sphereCentreX: aK,
                  sphereCentreY: WK,
                  sphereCentreZ: AK,
                  reachDistanceSquared: UK * UK,
                  sphereXZPerturbNoiseGenerator: pK.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return wK
          }
        }
        var LK = iK(405),
          HK = iK(66961);
        class hK {
          constructor(KK) {
            this.itemMetadata = KK
          }
          getPossibleEnchantmentsForItem(KK) {
            var wK, iK;
            if (!Object.hasOwn(this.itemMetadata, KK)) return [];
            const pK = this.itemMetadata[KK].name;
            return null !== (wK = null !== (iK = NK[pK]) && void 0 !== iK ? iK : NK[pK.slice(pK.lastIndexOf(" ") + 1)]) && void 0 !== wK ? wK : []
          }
          chooseRandomEnchantmentAttributes(KK, wK, iK, pK) {
            const aK = [...iK],
              AK = {
                enchantments: {},
                enchantmentTier: wK,
                id: pK
              },
              XK = bK[wK];
            for (let rK = 0; rK < XK; rK++) {
              var VK;
              if (0 === aK.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: wK
              } = AK, iK = aK[Math.floor(KK.next() * aK.length)];
              wK[iK] = (null !== (VK = wK[iK]) && void 0 !== VK ? VK : 0) + 1, wK[iK] >= CK && aK.splice(aK.indexOf(iK), 1)
            }
            return AK
          }
        }
        const NK = {
            Sword: ["Damage", "Attack Speed", "Critical Damage"],
            Spear: ["Damage", "Attack Speed", "Critical Damage"],
            Dagger: ["Damage", "Attack Speed", "Critical Damage"],
            Mace: ["Damage", "Attack Speed", "Critical Damage"],
            Whip: ["Damage", "Attack Speed", "Critical Damage"],
            Helmet: ["Protection", "Health", "Health Regen"],
            Chestplate: ["Protection", "Health", "Health Regen"],
            Leggings: ["Protection", "Health", "Health Regen"],
            Boots: ["Protection", "Health", "Health Regen"],
            Gauntlets: ["Protection", "Health", "Health Regen"],
            Bow: ["Arrow Speed", "Arrow Damage", "Quick Charge"],
            Crossbow: ["Arrow Speed", "Arrow Damage", "Quick Charge"],
            Pickaxe: ["Break Speed", "Momentum", "Mining Yield", "Mining Aura"],
            Spade: ["Break Speed", "Momentum", "Digging Aura"],
            Axe: ["Break Speed", "Momentum", "Lumber Aura"],
            Hoe: ["Break Speed", "Momentum", "Farming Yield", "Farming Aura"],
            Glider: ["Firecracker Cooldown", "Firecracker Boost", "Gliding Speed"],
            "Knight Sword": ["Damage", "Attack Speed", "Critical Damage", "Horizontal Knockback"],
            "Moonstone Pickaxe": ["Break Speed", "Momentum"],
            Stick: ["Horizontal Knockback", "Vertical Knockback", "Damage"],
            "Fur Chestplate": ["Protection", "Health", "Health Regen", "Knockback Resist"],
            "Spiked Boots": ["Protection", "Health", "Health Regen", "Stomp Damage"]
          },
          bK = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          CK = 3;
        const DK = [0, 90, 180, 270],
          JK = /^(meta\|rot\d)\|([lrud]+)$/,
          MK = "nesw",
          OK = /^meta\|([nesw]*)\|?(Stacked)?$/,
          dK = ["nx", "px", "ny", "py", "nz", "pz"],
          fK = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          eK = /^meta\|conn\|([a-z_]+)$/;

        function oK(KK, wK, iK) {
          const pK = new Set(KK.split("_").map((KK => {
            const [pK, aK, AK] = fK[dK.indexOf(KK)];
            let [XK, VK] = [pK, AK];
            iK && ([XK, VK] = [VK, XK]);
            for (let iK = 0; iK < wK; iK++)[XK, VK] = [-VK, XK];
            return fK.findIndex((KK => KK[0] === XK && KK[1] === aK && KK[2] === VK))
          })));
          return dK.filter(((KK, wK) => pK.has(wK))).join("_")
        }
        const FK = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          ZK = /(?:^| )Glass Pane$/,
          xK = /^Patterned .+ Glass Pane$/,
          yK = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          zK = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          SK = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function mK(KK) {
          const wK = KK.split("_").filter((KK => !KK.endsWith("y")));
          return 2 !== wK.length ? void 0 : wK[0][0] === wK[1][0] ? "z" : "x"
        }
        const TK = function(KK) {
          const wK = new WeakMap;
          return (iK, pK) => {
            let aK = wK.get(iK);
            return void 0 === aK && (aK = KK(iK, pK), wK.set(iK, aK)), aK
          }
        }((KK => new GK(KK)));
        class GK {
          constructor(KK) {
            this.blockMetadata = KK, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const wK = new Set(Object.keys(KK).map((wK => KK[wK].id)));
            wK.add(0), this.maxBlockId = Math.max(...wK)
          }
          static
          for (KK) {
            return TK(KK)
          }
          getBlockIdMapping(KK, wK) {
            const iK = this.getBlockIdMappingKey(KK, wK);
            let pK = this.blockIdMappings.get(iK);
            return void 0 === pK && DK.includes(KK) && (pK = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, KK, wK), this.blockIdMappings.set(iK, pK)), pK
          }
          turnBlockId(KK, wK, iK) {
            return this.mapBlockId(this.blockMetadata[KK], wK, this.getRotationMapping(wK, iK), iK)
          }
          getBlockIdMappingKey(KK, wK) {
            return `r${KK}|m${Number(wK)}`
          }
          createBlockIdMapping(KK, wK, iK, pK) {
            const aK = new Uint16Array(wK + 1),
              AK = this.getRotationMapping(iK, pK);
            for (const XK in KK) {
              const wK = KK[XK];
              aK[wK.id] = this.mapBlockId(wK, iK, AK, pK)
            }
            return aK
          }
          getRotationMapping(KK, wK) {
            const iK = Math.round(KK / 90),
              pK = new Uint8Array(4);
            for (let aK = 0; aK < 4; aK++) pK[aK] = (4 + aK - iK) % 4;
            if (wK) {
              let KK = pK[0];
              pK[0] = pK[1], pK[1] = KK, KK = pK[2], pK[2] = pK[3], pK[3] = KK
            }
            return pK
          }
          mapBlockId(KK, wK, iK, pK) {
            var aK, AK, XK, VK;
            const {
              blockMetadata: rK
            } = this, QK = Math.round(wK / 90), {
              id: WK,
              meta: UK
            } = KK, {
              rot: vK,
              rootName: sK,
              metaStr: jK
            } = UK;
            let tK;
            const [, RK, cK] = null !== (aK = OK.exec(jK)) && void 0 !== aK ? aK : [], PK = !0 === (null === (AK = rK[sK]) || void 0 === AK ? void 0 : AK.connectedTexture) ? null === (XK = eK.exec(jK)) || void 0 === XK ? void 0 : XK[1] : void 0, uK = !0 === (null === (VK = rK[sK]) || void 0 === VK ? void 0 : VK.connectedTexture) ? FK.exec(jK) : null;
            if (null !== uK) {
              var YK, qK, gK;
              const [, KK, aK] = uK, AK = `${sK}|${KK}`, XK = rK[sK], VK = null !== (YK = rK[AK]) && void 0 !== YK ? YK : XK.rootMetaDesc === AK ? XK : void 0, UK = void 0 === VK ? void 0 : rK[this.mapBlockId(VK, wK, iK, pK)], vK = null === UK || void 0 === UK ? void 0 : UK.name;
              tK = null !== (qK = null === (gK = rK[`${void 0===vK||vK.includes("|meta|")?vK:`${vK}|meta|rot1`}|conn|${oK(aK,QK,pK)}`]) || void 0 === gK ? void 0 : gK.id) && void 0 !== qK ? qK : WK
            } else if (ZK.test(sK)) {
              var IK, LK;
              tK = null !== (IK = null === (LK = rK[function(KK, wK, iK, pK) {
                var aK, AK;
                const XK = KK => (Number(pK) + iK) % 2 === 0 ? KK : "x" === KK ? "z" : "x",
                  [, VK, rK] = null !== (aK = zK.exec(wK)) && void 0 !== aK ? aK : [];
                if (void 0 !== VK) {
                  const wK = oK(VK, iK, pK),
                    aK = null !== rK && void 0 !== rK ? rK : mK(VK),
                    AK = aK && XK(aK);
                  return `${KK}|meta|arms|${wK}${AK===mK(wK)?"":`|${AK}`}`
                }
                const [, QK = "z", WK] = null !== (AK = yK.exec(wK)) && void 0 !== AK ? AK : [], UK = XK(QK);
                if (xK.test(KK)) return "z" === UK ? KK : `${KK}|meta|x`;
                const vK = null !== WK && void 0 !== WK ? WK : SK[QK],
                  sK = "none" === vK ? "" : oK(vK, iK, pK);
                return "z" === UK && sK === SK.z ? KK : `${KK}|meta|${UK}|${""===sK?"none":sK}`
              }(sK, jK, QK, pK)]) || void 0 === LK ? void 0 : LK.id) && void 0 !== IK ? IK : WK
            } else if (void 0 !== PK) {
              var HK, hK;
              tK = null !== (HK = null === (hK = rK[`${sK}|meta|conn|${oK(PK,QK,pK)}`]) || void 0 === hK ? void 0 : hK.id) && void 0 !== HK ? HK : WK
            } else if (void 0 !== RK) {
              var NK, bK;
              tK = null !== (NK = null === (bK = rK[`${sK}|meta|${[MK.split("").filter(((KK,wK)=>RK.split("").some((KK=>{const iK=MK.indexOf(KK);return((pK?3-iK:iK)+QK)%4===wK})))).join(""),cK].filter(Boolean).join("|")}`]) || void 0 === bK ? void 0 : bK.id) && void 0 !== NK ? NK : WK
            } else if (null === vK) tK = WK;
            else {
              var CK, DK, dK;
              const KK = iK[vK - 1] + 1;
              let wK = jK.replace(`rot${vK}`, `rot${KK}`);
              pK && UK.stairsCorner && (wK = wK.replace(/(Left|Right)$/, (KK => "Left" === KK ? "Right" : "Left"))), pK && "Chest" === sK && (wK = wK.replace(/\|(left|right)$/, ((KK, wK) => "left" === wK ? "|right" : "|left"))), pK && "door" === (null === (CK = rK[sK]) || void 0 === CK ? void 0 : CK.model) && (wK = wK.endsWith("|right") ? wK.slice(0, -6) : `${wK}|right`);
              const aK = JK.exec(wK);
              if (pK && null !== aK) {
                const KK = "lrud".split("").filter((KK => aK[2].includes("l" === KK ? "r" : "r" === KK ? "l" : KK)));
                wK = `${aK[1]}|${KK.join("")}`
              }
              const AK = `${sK}|${wK}`;
              if (tK = null !== (DK = null === (dK = rK[AK]) || void 0 === dK ? void 0 : dK.id) && void 0 !== DK ? DK : null, null === tK) {
                const KK = rK[sK];
                tK = KK.rootMetaDesc === AK ? KK.id : WK
              }
            }
            return tK
          }
        }
        var EK = iK(66838),
          kK = iK.n(EK);
        let lK = (KK, wK, iK) => {
            let pK = (2 << Math.log(KK.length - 1) / Math.LN2) - 1,
              aK = -~(1.6 * pK * wK / KK.length);
            return function() {
              let AK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wK,
                XK = "";
              for (;;) {
                let wK = iK(aK),
                  VK = 0 | aK;
                for (; VK--;)
                  if (XK += KK[wK[VK] & pK] || "", XK.length === AK) return XK
              }
            }
          },
          nK = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var BK = iK(66981),
          Kw = iK(66869),
          ww = iK(66987);
        const iw = [0, -1, 0],
          pw = [0, 1, 0],
          aw = [-1, 0, 0],
          Aw = [1, 0, 0],
          Xw = [0, 0, -1],
          Vw = [0, 0, 1];

        function rw(KK, wK) {
          const {
            Hw: iK,
            Dw: pK,
            shallowClusterY: aK,
            deepClusterY: AK
          } = KK;
          if (void 0 === pK || void 0 === aK || void 0 === AK) return iK;
          return iK + (pK - iK) * Math.max(0, Math.min(1, (aK - wK) / (aK - AK)))
        }

        function Qw(KK, wK, iK) {
          const pK = [];
          return iK.gw && pK.push({
            offset: iw,
            jr: KK[wK].id
          }), iK.Iw && pK.push({
            offset: aw,
            jr: KK[`${wK}|meta|rot2|side`].id
          }, {
            offset: Aw,
            jr: KK[`${wK}|meta|rot4|side`].id
          }, {
            offset: Xw,
            jr: KK[`${wK}|meta|rot1|side`].id
          }, {
            offset: Vw,
            jr: KK[`${wK}|meta|rot3|side`].id
          }), iK.Lw && pK.push({
            offset: pw,
            jr: KK[`${wK}|meta|rot1|top`].id
          }), pK
        }

        function Ww(KK, wK) {
          return null === wK ? function(KK) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: Qw(KK, "Crystal", {
                gw: !0,
                Iw: !0,
                Lw: !0
              }),
              clusterBoxSize: 4,
              hw: .8,
              Nw: 0,
              Hw: .12,
              Dw: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: Qw(KK, "Glowing Mushroom", {
                gw: !0,
                Iw: !0,
                Lw: !1
              }),
              clusterBoxSize: 4,
              hw: .7,
              Nw: 2,
              Hw: .58
            }]
          }(KK) : wK.map((wK => function(KK, wK) {
            const iK = wK.bw;
            return {
              seedPrefix: wK.blockName,
              anchorOptions: Qw(KK, wK.blockName, {
                gw: wK.gw,
                Iw: wK.Iw,
                Lw: wK.Lw
              }),
              clusterBoxSize: 4,
              hw: wK.hw,
              Nw: wK.Nw,
              Hw: wK.Hw,
              Dw: null === iK || void 0 === iK ? void 0 : iK.Dw,
              shallowClusterY: null === iK || void 0 === iK ? void 0 : iK.Jw,
              deepClusterY: null === iK || void 0 === iK ? void 0 : iK.Mw
            }
          }(KK, wK)))
        }

        function Uw(KK, wK, iK, pK, aK) {
          for (let VK = 0; VK < iK.numCaveTypes; VK++) {
            if (pK && 0 !== iK.caveTypeToBlockIds[VK]) continue;
            const rK = iK.getOrGenerate(KK, wK, VK, AK.e.FloorY);
            if (rK === XK.l) continue;
            sw(aK, rK, iK.getOrGenerate(KK, wK, VK, AK.e.CeilingY))
          }
        }

        function vw(KK, wK, iK, pK) {
          const aK = [];
          return Uw(KK, wK, iK, pK, aK), aK
        }

        function sw(KK, wK, iK) {
          let pK = 0;
          for (; pK < KK.length;) {
            const aK = KK[pK];
            if (wK > aK.ceilingY) break;
            iK < aK.floorY ? pK++ : (wK = Math.min(aK.floorY, wK), iK = Math.max(aK.ceilingY, iK), KK.splice(pK, 1))
          }
          KK.splice(pK, 0, {
            floorY: wK,
            ceilingY: iK
          })
        }
        class jw {
          constructor(KK) {
            this.caveHeightmapVals = KK
          }
          generate(KK, wK) {
            return vw(KK, wK, this.caveHeightmapVals, !1)
          }
        }
        class tw {
          constructor(KK, wK, iK, pK) {
            this.caveHeightmapVals = KK, this.heightmapVals = wK, this.surfaceMargin = iK, this.minCaveHeight = pK
          }
          generate(KK, wK) {
            const iK = vw(KK, wK, this.caveHeightmapVals, !0);
            if (0 === iK.length) return iK;
            const pK = this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: aK
              } = this,
              XK = [];
            for (const AK of iK) {
              const KK = Math.min(AK.ceilingY, pK);
              KK - AK.floorY + 1 < aK || XK.push(KK === AK.ceilingY ? AK : {
                floorY: AK.floorY,
                ceilingY: KK
              })
            }
            return XK
          }
        }
        class Rw {
          constructor(KK, wK, iK, aK) {
            this.heightmapVals = KK, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new pK.p(new jw(wK)), this.decoratableCavesCache = new pK.p(new tw(wK, KK, iK, aK))
          }
          getAllCaves(KK, wK) {
            return this.allCavesCache.getOrGenerate(KK, wK)
          }
          getGroundHeight(KK, wK) {
            return this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight)
          }
          getDecoratableCaves(KK, wK) {
            return this.decoratableCavesCache.getOrGenerate(KK, wK)
          }
        }

        function Pw(KK, wK, iK, pK) {
          if (wK > pK.getGroundHeight(KK, iK)) return !1;
          const aK = pK.getAllCaves(KK, iK);
          for (const AK of aK)
            if (wK >= AK.floorY && wK <= AK.ceilingY) return !1;
          return !0
        }

        function uw(KK, wK, iK, pK, aK, AK) {
          let XK = null;
          const VK = [];
          for (const rK of pK) {
            Pw(KK + rK.offset[0], wK + rK.offset[1], iK + rK.offset[2], AK) && (rK.offset === iw ? XK = rK : VK.push(rK))
          }
          return null !== XK ? XK : 0 === VK.length ? null : VK[Math.floor(aK * VK.length)]
        }
        class Yw {
          constructor(KK, wK, iK) {
            let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.TU = wK, this.seed = iK, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const AK = Ww(KK, pK);
            let XK = 0,
              VK = 0;
            for (const aK of AK) {
              var rK;
              if (!Number.isInteger(aK.clusterBoxSize) || aK.clusterBoxSize < 2 || aK.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${aK.seedPrefix}" has invalid clusterBoxSize (${aK.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const KK = aK.clusterBoxSize >> 1;
              KK > XK && (XK = KK), VK += Math.max(aK.Hw, null !== (rK = aK.Dw) && void 0 !== rK ? rK : aK.Hw)
            }
            if (VK > 1) throw new Error(`Cave decoration cluster chances sum to ${VK} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new aK.d("caveDeco", 10, !1, !0, iK, 4, wK, null, !0), this.pointsGen.assertReachableFromChunkCentre(wK, XK), this.configs = AK, this.maxHalfBox = XK
          }
          getDecorationsForChunkColumn(KK, wK, iK, pK) {
            const aK = [],
              AK = this.TU,
              XK = KK + AK,
              VK = wK + AK,
              rK = new Rw(iK, pK, 4, 3),
              QK = KK + (AK >> 1),
              WK = wK + (AK >> 1),
              UK = this.pointsGen.getPointsAroundPoint(QK, WK),
              vK = this.maxHalfBox;
            for (const sK of UK) {
              const iK = sK[0],
                pK = sK[1];
              iK + vK <= KK || iK - vK >= XK || pK + vK <= wK || pK - vK >= VK || this.collectClusterPlacements(iK, pK, KK, XK, wK, VK, rK, aK)
            }
            return aK
          }
          static addCaveDecorationsToChunk(KK, wK, iK, pK, aK, AK) {
            const XK = iK + aK;
            for (const VK of AK) VK.y >= iK && VK.y < XK && KK.set(VK.x - wK, VK.y - iK, VK.z - pK, VK.jr)
          }
          collectClusterPlacements(KK, wK, iK, pK, aK, AK, XK, VK) {
            const rK = XK.getDecoratableCaves(KK, wK);
            if (0 === rK.length) return;
            const WK = new QK.j(`${this.seed}|${KK}|${wK}|cluster`),
              UK = WK.next(),
              vK = WK.next(),
              sK = WK.next(),
              jK = rK[Math.floor(UK * rK.length)],
              tK = jK.floorY + Math.floor(vK * (jK.ceilingY - jK.floorY + 1));
            let RK = 0,
              cK = null;
            for (const QK of this.configs)
              if (RK += rw(QK, tK), sK < RK) {
                cK = QK;
                break
              } if (null === cK) return;
            const PK = [];
            if (this.scatterClusterCells(KK, tK, wK, cK, XK, WK, PK), !(PK.length < cK.Nw))
              for (const QK of PK) QK.x >= iK && QK.x < pK && QK.z >= aK && QK.z < AK && VK.push(QK)
          }
          scatterClusterCells(KK, wK, iK, pK, aK, AK, XK) {
            const {
              clusterBoxSize: VK,
              hw: rK,
              anchorOptions: QK
            } = pK, WK = VK >> 1, UK = KK - WK, vK = wK - WK, sK = iK - WK;
            for (let jK = 0; jK < WK; jK++)
              for (let KK = 0; KK < WK; KK++)
                for (let wK = 0; wK < WK; wK++) {
                  const iK = AK.next(),
                    pK = AK.next(),
                    VK = AK.next();
                  if (iK >= rK) continue;
                  const WK = Math.floor(8 * pK),
                    tK = UK + 2 * jK + (1 & WK),
                    RK = vK + 2 * KK + (WK >> 1 & 1),
                    cK = sK + 2 * wK + (WK >> 2 & 1);
                  if (!qw(tK, RK, cK, aK)) continue;
                  const PK = uw(tK, RK, cK, QK, VK, aK);
                  null !== PK && XK.push({
                    x: tK,
                    y: RK,
                    z: cK,
                    jr: PK.jr
                  })
                }
          }
        }

        function qw(KK, wK, iK, pK) {
          const aK = pK.getDecoratableCaves(KK, iK);
          for (const AK of aK)
            if (wK >= AK.floorY && wK <= AK.ceilingY) return !0;
          return !1
        }
        var gw = iK(66946),
          Iw = iK(66867);
        const Lw = [{
          blockName: "Moonstone Ore",
          radius: 2,
          yw: 40,
          Ww: -85,
          Uw: -85,
          zw: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          yw: 13,
          Ww: -100,
          Uw: -85,
          zw: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          yw: 10,
          Ww: -100,
          Uw: -75,
          zw: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          yw: 5,
          Ww: -80,
          Uw: 15,
          zw: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          yw: 4,
          Ww: -60,
          Uw: 40,
          zw: .5
        }];
        class Hw {
          constructor(KK, wK, iK, pK) {
            this.seed = wK, this.TU = iK, this.Zw = void 0, this.Zw = pK.map((pK => {
              const AK = new aK.d("ore", pK.yw, !1, !0, `${wK}${pK.blockName}`, 20, iK, null, !0);
              return AK.assertReachableFromChunkCentre(iK, pK.radius), {
                jr: (0, rK.G)(pK.blockName, KK),
                radius: pK.radius,
                yw: pK.yw,
                Ww: pK.Ww,
                Uw: pK.Uw,
                zw: pK.zw,
                pointGenerator: AK
              }
            }))
          }
          getOreBlocksForChunk(KK, wK) {
            const iK = [],
              aK = new QK.j(`${KK}${wK}${this.seed}oreExists`);
            for (const AK of this.Zw) {
              const XK = AK.pointGenerator.getPointsAroundPoint(KK + this.TU / 2, wK + this.TU / 2),
                VK = KK + this.TU + AK.radius,
                rK = KK - AK.radius - 1,
                WK = wK + this.TU + AK.radius,
                UK = wK - AK.radius - 1;
              for (const vK of XK) {
                if (vK[0] >= VK || vK[0] <= rK || vK[1] >= WK || vK[1] <= UK) continue;
                const XK = new QK.j(`${vK[0]}${vK[1]}${this.seed}ore`),
                  sK = Math.floor(XK.next() * (AK.Uw + 1 - AK.Ww)) + AK.Ww,
                  jK = Math.max(KK, vK[0] - AK.radius),
                  tK = Math.min(KK + this.TU - 1, vK[0] + AK.radius),
                  RK = Math.max(wK, vK[1] - AK.radius),
                  cK = Math.min(wK + this.TU - 1, vK[1] + AK.radius);
                for (let KK = jK; KK <= tK; KK++)
                  for (let wK = RK; wK <= cK; wK++) {
                    (0, pK.F)(vK, KK, wK) > AK.radius || (aK.next() >= AK.zw || iK.push(KK, sK, wK, AK.jr))
                  }
              }
            }
            return new Int32Array(iK)
          }
          addOresToChunk(KK, wK, iK, pK, aK, XK, VK) {
            const rK = iK + this.TU,
              QK = VK.length;
            for (let WK = 0; WK < QK; WK += 4) {
              const QK = VK[WK + 1];
              if (QK < iK || QK >= rK) continue;
              const UK = VK[WK],
                vK = VK[WK + 2];
              if (QK < XK.get(UK, vK, AK.h.GroundHeight) - aK) {
                const aK = VK[WK + 3];
                KK.set(UK - wK, QK - iK, vK - pK, aK)
              }
            }
          }
        }
        class hw {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(KK, wK, iK, pK) {
            return this.blocks.push(KK, this.startY + wK, iK, pK), pK
          }
        }
        class Nw {
          constructor(KK, wK, iK, pK) {
            this.TU = KK, this.biomeSelector = wK, this.seed = iK, this.random = new QK.j(""), this.lilyPadId = void 0, this.lilyPadId = pK["Lily Pad"].id
          }
          getInfoForChunkColumn(KK, wK, iK, pK, aK, VK) {
            const rK = [],
              QK = [],
              WK = [],
              UK = new hw;
            let vK = 1 / 0,
              sK = -1 / 0,
              jK = !1;
            for (let tK = KK; tK < KK + this.TU; tK++)
              for (let RK = wK; RK < wK + this.TU; RK++) {
                const cK = this.biomeSelector.getBiomeFromId(aK.biomeIds.get(tK, RK)),
                  uK = iK.getOrGenerate(tK, RK, AK.h.GroundHeight),
                  YK = iK.getOrGenerate(tK, RK, AK.h.WaterHeight);
                vK = Math.min(vK, uK), sK = Math.max(sK, uK);
                const qK = tK - KK,
                  gK = RK - wK;
                if (YK !== XK.p) {
                  jK = !0, uK < YK && rK.push(qK, gK, uK + 1, YK, cK.topwaterBlockType), cK.hasScatteredLakes && 1 === iK.getOrGenerate(tK, RK, AK.h.IsLake) && (this.random.reseed(`${tK}|${RK}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(tK, RK, iK) && WK.push(qK, YK + 1, gK, this.lilyPadId));
                  continue
                }
                let IK = cK.floraGenerator;
                if (cK.hasScatteredLakes && this.isBesideLake(tK, RK, iK) && (this.random.reseed(`${tK}|${RK}|${this.seed}oasisShore`), this.random.next() < .85 && (QK.push(qK, uK, gK), IK = this.biomeSelector.baseBiome.floraGenerator)), !PK.isInCave(tK, uK, RK, pK) && !BK.e.isWithinFixedPointPrefab(tK, RK, VK))
                  for (let iK = uK + 1; iK <= uK + cK.maxFloraHeight; iK += this.TU) UK.startY = iK, IK.addBiomeFloraToColumn(UK, KK, wK, tK, iK, RK, uK)
              }
            return {
              minTerrainHeight: vK,
              maxTerrainHeight: sK,
              hasWater: jK,
              water: new Int32Array(rK),
              banks: new Int32Array(QK),
              flora: new Int32Array(UK.blocks),
              lilyPads: new Int32Array(WK)
            }
          }
          static hasFloraAt(KK, wK, iK, pK) {
            let {
              flora: aK
            } = KK;
            for (let AK = 0; AK < aK.length; AK += 4)
              if (aK[AK] === wK && aK[AK + 2] === iK && pK.has(aK[AK + 3])) return !0;
            return !1
          }
          isInsideWater(KK, wK, iK) {
            return iK.getOrGenerate(KK + 1, wK, AK.h.WaterHeight) !== XK.p && iK.getOrGenerate(KK - 1, wK, AK.h.WaterHeight) !== XK.p && iK.getOrGenerate(KK, wK + 1, AK.h.WaterHeight) !== XK.p && iK.getOrGenerate(KK, wK - 1, AK.h.WaterHeight) !== XK.p
          }
          isBesideLake(KK, wK, iK) {
            return this.isLakeWater(KK + 1, wK, iK) || this.isLakeWater(KK - 1, wK, iK) || this.isLakeWater(KK, wK + 1, iK) || this.isLakeWater(KK, wK - 1, iK)
          }
          isLakeWater(KK, wK, iK) {
            return iK.getOrGenerate(KK, wK, AK.h.WaterHeight) !== XK.p && 1 === iK.getOrGenerate(KK, wK, AK.h.IsLake)
          }
        }
        const bw = 32,
          Cw = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function Dw(KK) {
          return 65535 & KK
        }

        function Jw(KK, wK, iK) {
          return "object" === typeof KK && null !== KK && KK.constructor === wK && iK.every((iK => KK[iK] === wK.prototype[iK]))
        }

        function Mw(KK) {
          return 0 | KK
        }

        function Ow(KK) {
          const wK = [];
          for (const iK of KK) {
            const KK = (0, Kw.d)(iK);
            if (null === KK) return null;
            wK.push(KK)
          }
          return wK
        }

        function dw(KK) {
          if (!Jw(KK, aK.d, Cw)) return null;
          const wK = KK,
            iK = (0, Kw.d)(wK.gridSize),
            pK = (0, Kw.d)(wK.minDist);
          return wK.useJitteredGrid && wK.useKthClosestPoint && "string" === typeof wK.seed && null !== iK && null !== pK ? {
            seed: wK.seed,
            gridSize: iK,
            minDistance: pK
          } : null
        }

        function fw(KK) {
          const wK = [];
          for (const UK of KK.anchorOptions) {
            const KK = Ow([UK.offset[0], UK.offset[1], UK.offset[2], UK.jr]);
            if (null === KK) return null;
            const [iK, pK, aK, AK] = KK;
            wK.push({
              offset: [iK, pK, aK],
              jr: AK,
              below: UK.offset === iw
            })
          }
          const iK = Ow([KK.clusterBoxSize, KK.hw, KK.Nw, KK.Hw]);
          if (null === iK) return null;
          const [pK, aK, AK, XK] = iK, {
            Dw: VK,
            shallowClusterY: rK,
            deepClusterY: QK
          } = KK;
          let WK = null;
          if (void 0 !== VK && void 0 !== rK && void 0 !== QK) {
            const KK = Ow([VK, rK, QK]);
            if (null === KK) return null;
            WK = [KK[0], KK[1], KK[2]]
          }
          return {
            anchors: wK,
            clusterBoxSize: pK,
            hw: aK,
            Nw: AK,
            Hw: XK,
            ramp: WK
          }
        }

        function ew(KK) {
          if (!Jw(KK, gw.b, ["addBiomeFloraToColumn"])) return null;
          const wK = KK,
            iK = Ow([wK.grassChance, wK.tallGrassChance, wK.cornChance, wK.spectralGrassChance, wK.pineGrassChance, wK.pineFernChance, wK.jungleTallGrassChance, wK.catnipChance, wK.autumnFernChance]),
            pK = Ow([wK.cactusChance, wK.maxCactusHeight]),
            AK = function(KK) {
              const wK = (0, Kw.d)(KK.totalFlowerPatchChance);
              if (null === wK) return;
              if (!KK.doFlowerGen || !(wK > 0)) return null;
              const iK = KK.flowerPatchPointGen,
                pK = Jw(iK, aK.d, Cw) ? (0, Kw.h)(iK) : null,
                AK = (0, Kw.d)(KK.maxPatchRadius);
              if (null === pK || null === AK || !Array.isArray(KK.flowerInfos)) return;
              const XK = [];
              for (const aK of KK.flowerInfos) {
                var VK, rK;
                const wK = Ow([null === aK || void 0 === aK ? void 0 : aK.patchChance, null === aK || void 0 === aK ? void 0 : aK.insidePatchSpawnChance, null === aK || void 0 === aK ? void 0 : aK.patchRadius]),
                  iK = (0, Kw.d)(null === (VK = KK.blockMetadata) || void 0 === VK || null === (rK = VK[null === aK || void 0 === aK ? void 0 : aK.flower]) || void 0 === rK ? void 0 : rK.id);
                if (null === wK || null === iK) return;
                const [pK, AK, QK] = wK;
                XK.push({
                  patchChance: pK,
                  insidePatchSpawnChance: AK,
                  patchRadius: QK,
                  jr: Mw(iK)
                })
              }
              return {
                points: pK,
                flowers: XK,
                maxPatchRadius: AK,
                totalPatchChance: wK
              }
            }(wK);
          if (wK.TU !== bw || "string" !== typeof wK.seed || null === iK || null === pK || void 0 === AK) return null;
          const XK = [wK.grassId, wK.tallGrassId, wK.tallGrassTopId, wK.cornSeedsId, wK.cornPlantId, wK.spectralGrassId, wK.pineGrassId, wK.pineFernId, wK.jungleTallGrassId, wK.jungleTallGrassTopId, wK.catnipId, wK.autumnFernId, wK.cactusId, wK.fatCactusId].map(Mw);
          return {
            seed: wK.seed,
            chances: iK,
            ids: XK,
            cactusChance: pK[0],
            maxCactusHeight: pK[1],
            flowers: AK
          }
        }

        function ow(KK) {
          const {
            biomeSelector: wK,
            surfaceGenerator: iK,
            caveDecorationGenerator: pK,
            chunkFiller: aK
          } = KK, AK = aK.oreGenerator;
          if (KK.TU !== bw || !Jw(wK, ww.b, ["getBiomeFromId"]) || !Jw(iK, Nw, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || iK.TU !== bw || iK.biomeSelector !== wK || "string" !== typeof iK.seed || AK.seed !== iK.seed || pK.seed !== iK.seed) return null;
          const XK = function(KK) {
              if (!Jw(KK, Hw, ["getOreBlocksForChunk"]) || KK.TU !== bw) return null;
              const wK = [];
              for (const iK of KK.Zw) {
                const KK = dw(iK.pointGenerator),
                  pK = Ow([iK.radius, iK.Ww, iK.Uw, iK.zw]);
                if (null === KK || null === pK) return null;
                const [aK, AK, XK, VK] = pK;
                wK.push({
                  jr: Mw(iK.jr),
                  radius: aK,
                  Ww: AK,
                  Uw: XK,
                  zw: VK,
                  points: KK
                })
              }
              return wK
            }(AK),
            VK = function(KK, wK) {
              if (!Jw(KK, Yw, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || KK.TU !== bw) return null;
              const iK = dw(KK.pointsGen),
                pK = (0, Kw.d)(KK.maxHalfBox),
                {
                  numCaveTypes: aK,
                  caveTypeToBlockId: AK
                } = wK.caveMetadataForChunkCache;
              if (null === iK || null === pK || 16 !== aK) return null;
              const XK = [];
              for (const rK of KK.configs) {
                const KK = fw(rK);
                if (null === KK) return null;
                XK.push(KK)
              }
              const VK = [];
              for (let rK = 0; rK < 16; rK++) VK.push(0 === AK[rK]);
              return {
                points: iK,
                configs: XK,
                maxHalfBox: pK,
                air: VK
              }
            }(pK, KK.caveGenerator);
          if (null === XK || null === VK) return null;
          const rK = [],
            QK = [],
            WK = KK => {
              let wK = rK.indexOf(KK);
              if (-1 === wK) {
                const iK = ew(KK);
                if (null === iK) return -1;
                wK = rK.length, rK.push(KK), QK.push(iK)
              }
              return wK
            },
            UK = WK(wK.baseBiome.floraGenerator);
          if (-1 === UK) return null;
          const vK = [];
          for (const {
              biome: sK
            }
            of wK.Ow) {
            const KK = sK.wastelandTables(),
              wK = null === KK ? WK(sK.floraGenerator) : (0, Iw.j)(KK),
              iK = (0, Kw.d)(sK.maxFloraHeight);
            if (sK.oreGenerator !== AK || -1 === wK || null === wK || null === iK) return null;
            vK.push({
              topwaterBlock: Mw(sK.topwaterBlockType),
              hasScatteredLakes: Boolean(sK.hasScatteredLakes),
              maxFloraHeight: iK,
              flora: wK
            })
          }
          return {
            seed: iK.seed,
            Zw: XK,
            Yw: VK,
            floras: QK,
            Ow: vK,
            baseFlora: UK,
            lilyPadId: Mw(iK.lilyPadId)
          }
        }
        var Fw = iK(66938);
        let Zw = null;
        class xw {
          constructor(KK, wK, iK, AK, XK, VK, rK, QK) {
            this.biomeSelector = KK, this.noWaterHeightmapGenerator = wK, this.hydrology = iK, this.lakeRadiusNoiseModifier = AK, this.seed = XK, this.needOutsideWaterDist = rK, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, Zw || (Zw = new UK.c("scattered lakes", QK ? 4e3 : 500, 6e4)), this.lakes = Zw.partition(), this.pointGenerator = new aK.d("oasisLake", this.distApart, !1, !0, `${XK}oasisLake`, 6, VK), this.lakeRadiusNoiseAmplitude = (0, pK.D)(AK)
          }
          getWaterGenInfo(KK, wK, iK) {
            const aK = this.maxRadius + iK,
              AK = aK * aK;
            let XK, VK = null,
              rK = 0,
              QK = 0,
              WK = 1e4;
            for (const UK of this.pointGenerator.getPointsAroundPoint(KK, wK)) {
              if ((0, pK.I)(UK, KK, wK) > AK) continue;
              const iK = this.getLakeAtOrigin(UK);
              if (null === iK) continue;
              void 0 === XK && (XK = this.lakeRadiusNoiseModifier.getOctaves(KK, wK) + this.lakeRadiusNoiseAmplitude);
              const aK = (0, pK.H)(iK.origin, KK, wK),
                vK = XK * (iK.radius / this.maxRadius),
                sK = iK.radius - vK,
                jK = aK - sK;
              jK >= WK || (WK = jK, VK = iK, rK = aK, QK = sK)
            }
            return null === VK ? null : {
              distFromWater: rK,
              waterRadius: QK,
              waterHeight: VK.waterHeight,
              waterbedHeight: VK.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(KK) {
            const wK = this.lakes.get(KK[0], KK[1]);
            if (!(0, rK.K)(wK)) return wK.lake;
            const iK = this.buildLake(KK);
            return this.lakes.set(KK[0], KK[1], {
              lake: iK
            }), iK
          }
          buildLake(KK) {
            const wK = this.biomeSelector.generate(KK[0], KK[1]);
            if (!wK[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: iK,
              maxRadius: pK,
              minGapFromHydrologyWater: aK
            } = this, AK = new QK.j(`${KK[0]}|${KK[1]}${this.seed}oasisLake`), XK = this.hydrology.getHydrologyWaterGenInfo(KK[0], KK[1]), VK = Math.floor(XK.distFromWater - XK.waterRadius - aK);
            if (VK < iK) return null;
            const rK = Math.min(iK + Math.floor(AK.next() * (pK - iK + 1)), VK),
              WK = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(KK[0], KK[1], wK) - 7);
            return {
              origin: [KK[0], KK[1]],
              radius: rK,
              waterHeight: WK,
              bedHeight: Math.floor(WK - (4 + .35 * rK))
            }
          }
        }
        class yw {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let zw = null;
        class Sw {
          constructor(KK, wK, iK, aK, AK, XK, VK, rK) {
            this.biomeSelector = KK, this.noWaterHeightmapGenerator = wK, this.needOutsideWaterBodyDist = XK, this.tw = rK, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
              width: 23,
              atFlux: 800
            }, this.lakeSettings = {
              minRadius: 15,
              maxRadius: 60,
              maxRadiusAtFlux: 1700,
              noLakeFluxCutoff: 50
            }, this.widthOffset = 2, this.seed = void 0, this.lakeRadiusNoiseModifier = void 0, this.lakeRadiusNoiseAmplitude = void 0, this.lastReadInfo = {
              cellX: NaN,
              cellZ: NaN,
              info: null
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, zw || (zw = new UK.c("water cells", VK ? 800 : 60, 6e4)), this.waterBodyInfos = zw.partition();
            const QK = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + XK + AK;
            this.cellCenterMaxOffset = this.gridSize / 2 - QK, this.seed = iK, this.lakeRadiusNoiseModifier = new pK.i([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${iK}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, pK.D)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new xw(KK, wK, this, this.lakeRadiusNoiseModifier, iK, aK, XK, VK)
          }
          getInfoNeededForWaterGen(KK, wK) {
            let iK = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.tw) return Tw(this.needOutsideWaterBodyDist);
            const pK = this.getHydrologyWaterGenInfo(KK, wK);
            if (!iK) return pK;
            const aK = this.scatteredLakes.getWaterGenInfo(KK, wK, this.needOutsideWaterBodyDist);
            return null === aK || mw(pK) <= mw(aK) ? pK : aK
          }
          columnMayHaveScatteredLakes(KK, wK, iK) {
            for (const {
                biome: pK
              }
              of KK)
              if (pK.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(wK, iK)
          }
          getDistToScatteredLakeEdge(KK, wK, iK) {
            const pK = this.scatteredLakes.getWaterGenInfo(KK, wK, iK);
            return null === pK ? 1e4 : mw(pK)
          }
          getHydrologyWaterGenInfo(KK, wK) {
            const iK = [KK, wK],
              aK = this.getWaterInfo(KK, wK, !0);
            let AK = 1e4,
              XK = 0,
              VK = 0,
              rK = 0,
              QK = 0,
              WK = 0,
              UK = 0;
            if (aK.downhill) {
              const {
                DV: KK,
                fracAlong: wK,
                lineSegmentLength: vK
              } = (0, pK.z)(iK, aK.origin, aK.downhill.origin);
              XK = Math.floor(KK);
              let sK = aK.incomingFlux;
              if (sK += wK * aK.selfFlux, rK = Math.min(1, sK / this.maxRiverSettings.atFlux), VK = Math.max(1, Math.ceil(rK * this.maxRiverSettings.width)), AK = XK - VK / 2, WK = aK.originNoWaterHeight + -3, aK.downhill.lakeInfo.hasLake) {
                UK = aK.downhill.lakeInfo.lakeWaterHeight;
                const KK = vK - aK.downhill.lakeInfo.lakeRadius,
                  iK = vK * wK;
                QK = Math.min(1, iK / KK)
              } else UK = aK.downhill.originNoWaterHeight + -3, QK = wK
            }
            for (const vK of aK.uphills) {
              const {
                DV: KK,
                fracAlong: wK,
                lineSegmentLength: sK
              } = (0, pK.z)(iK, vK.origin, aK.origin), jK = Math.floor(KK);
              let tK = vK.incomingFlux;
              tK += wK * vK.selfFlux;
              const RK = Math.min(1, tK / this.maxRiverSettings.atFlux),
                cK = Math.max(1, Math.ceil(RK * this.maxRiverSettings.width)),
                PK = jK - cK / 2;
              if (PK < AK)
                if (AK = PK, XK = jK, rK = RK, VK = cK, WK = vK.originNoWaterHeight + -3, aK.lakeInfo.hasLake) {
                  UK = aK.lakeInfo.lakeWaterHeight;
                  const KK = sK - aK.lakeInfo.lakeRadius,
                    iK = sK * wK;
                  QK = Math.min(1, iK / KK)
                } else UK = aK.originNoWaterHeight + -3, QK = wK
            }
            if (1e4 !== AK) {
              let iK = 1e4,
                vK = 0;
              if (aK.lakeInfo.hasLake) {
                const AK = aK.lakeInfo;
                let XK = this.lakeRadiusNoiseModifier.getOctaves(KK, wK);
                XK += this.lakeRadiusNoiseAmplitude;
                XK *= AK.lakeRadius / this.lakeSettings.maxRadius, vK = AK.lakeRadius - XK, iK = (0, pK.H)(aK.origin, KK, wK) - vK
              }
              const sK = Math.floor(UK + (WK - UK) * (1 - QK)),
                jK = sK - (Math.ceil(10 * rK) + 2);
              if (AK < iK) {
                return {
                  distFromWater: XK,
                  waterRadius: (VK + this.widthOffset) / 2,
                  waterHeight: sK,
                  waterbedHeight: jK,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const iK = (0, pK.H)(aK.origin, KK, wK),
                  AK = aK.lakeInfo;
                return {
                  distFromWater: iK,
                  waterRadius: vK,
                  waterHeight: AK.lakeWaterHeight,
                  waterbedHeight: AK.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return Tw(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(KK, wK, iK) {
            const pK = Math.floor(KK / this.gridSize),
              aK = Math.floor(wK / this.gridSize),
              AK = this.getCellInfo(pK, aK);
            if (AK.uphills || this.fillInUphillInfo(pK, aK, AK), AK.downhill || AK.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(AK), AK.lakeInfo.lakeCreationHasBeenAttempted = !0), iK && AK.downhill) {
              const KK = this.getWaterInfo(AK.downhill.origin[0], AK.downhill.origin[1], !1);
              AK.downhill.lakeInfo = KK.lakeInfo
            }
            return AK
          }
          getCellInfo(KK, wK) {
            if (KK === this.lastReadInfo.cellX && wK === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const iK = this.waterBodyInfos.get(KK, wK);
            if (!(0, rK.K)(iK)) return this.lastReadInfo.cellX = KK, this.lastReadInfo.cellZ = wK, this.lastReadInfo.info = iK, iK;
            const pK = this.getCellOrigin(KK, wK),
              aK = this.biomeSelector.generate(pK[0], pK[1]),
              AK = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(pK[0], pK[1], aK),
              XK = {
                origin: pK,
                originNoWaterHeight: AK,
                downhill: this.getDownhillFromCell(KK, wK, AK),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(pK[0], pK[1]),
                lakeInfo: new yw
              };
            return this.lastReadInfo.cellX = KK, this.lastReadInfo.cellZ = wK, this.lastReadInfo.info = XK, this.waterBodyInfos.set(KK, wK, XK), XK
          }
          fillInUphillInfo(KK, wK, iK) {
            const pK = this.getUphillsFromCell(KK, wK);
            let aK = 0;
            for (const {
                incomingFlux: AK,
                selfFlux: XK
              }
              of pK) aK += AK + XK;
            iK.uphills = pK, iK.incomingFlux = aK
          }
          getUphillsFromCell(KK, wK) {
            const iK = [];
            for (let AK = -1; AK <= 1; AK++)
              for (let XK = -1; XK <= 1; XK++) {
                var pK, aK;
                const VK = KK + AK,
                  rK = wK + XK,
                  QK = Math.abs(AK) + Math.abs(XK);
                if (2 === QK || 0 === QK) continue;
                const WK = this.getCellInfo(VK, rK);
                (null === (pK = WK.downhill) || void 0 === pK ? void 0 : pK.cell[0]) === KK && (null === (aK = WK.downhill) || void 0 === aK ? void 0 : aK.cell[1]) === wK && (WK.uphills || this.fillInUphillInfo(VK, rK, WK), iK.push({
                  incomingFlux: WK.incomingFlux,
                  selfFlux: WK.selfFlux,
                  origin: WK.origin,
                  originNoWaterHeight: WK.originNoWaterHeight
                }))
              }
            return iK
          }
          getDownhillFromCell(KK, wK, iK) {
            const pK = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new yw
            };
            let aK = -1;
            for (let AK = -1; AK <= 1; AK++)
              for (let XK = -1; XK <= 1; XK++) {
                const VK = KK + AK,
                  rK = wK + XK,
                  QK = Math.abs(AK) + Math.abs(XK);
                if (2 === QK || 0 === QK) continue;
                const WK = this.getCellOrigin(VK, rK),
                  UK = this.biomeSelector.generate(WK[0], WK[1]),
                  vK = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(WK[0], WK[1], UK),
                  sK = iK - vK;
                sK > 0 && sK > aK && (aK = sK, pK.cell[0] = VK, pK.cell[1] = rK, pK.origin = WK, pK.originNoWaterHeight = vK)
              }
            return -1 !== aK ? pK : null
          }
          getCellOrigin(KK, wK) {
            const iK = KK * this.gridSize + this.gridSize / 2,
              pK = wK * this.gridSize + this.gridSize / 2,
              aK = new QK.j(`${KK}${wK}${this.seed}riverCell`);
            return [iK + Math.floor(aK.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), pK + Math.floor(aK.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(KK) {
            const wK = KK.lakeInfo,
              iK = KK.incomingFlux + KK.selfFlux;
            if (iK < this.lakeSettings.noLakeFluxCutoff) return;
            wK.hasLake = !0;
            const pK = iK / this.lakeSettings.maxRadiusAtFlux,
              aK = this.lakeSettings.minRadius + Math.ceil(pK * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            wK.lakeRadius = aK, wK.lakeWaterHeight = Math.floor(KK.originNoWaterHeight - 7);
            const AK = 4 + .35 * aK;
            wK.lakeBedHeight = Math.floor(wK.lakeWaterHeight - AK)
          }
          getRainfall(KK, wK) {
            return 100
          }
        }

        function mw(KK) {
          let {
            distFromWater: wK,
            waterRadius: iK
          } = KK;
          return wK - iK
        }

        function Tw(KK) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: KK
          }
        }
        const Gw = [0, 90, 180, 270];

        function Ew(KK) {
          var wK;
          return null === KK ? null : null !== (wK = (0, Kw.d)(KK)) && void 0 !== wK ? wK : void 0
        }

        function kw(KK) {
          if (!Jw(KK, QK.h, ["sample"])) return null;
          const wK = KK.distribution;
          if (!Array.isArray(wK) || 0 === wK.length) return null;
          const iK = [],
            pK = [];
          for (const aK of wK) {
            const KK = (0, Kw.d)(aK.cumulativeProbability);
            if (null === KK) return null;
            iK.push(KK), pK.push(aK.value)
          }
          return {
            spec: {
              cumulative: iK
            },
            values: pK
          }
        }

        function lw(KK, wK) {
          if (!Array.isArray(KK)) return null;
          const iK = [];
          for (const pK of KK) {
            const KK = (0, Kw.d)(pK.localX),
              aK = (0, Kw.d)(pK.localY),
              AK = (0, Kw.d)(pK.localZ),
              XK = kw(pK[wK]);
            if (null === KK || null === aK || null === AK || null === XK) return null;
            iK.push({
              local: [KK, aK, AK],
              DV: XK.spec
            })
          }
          return iK
        }

        function nw(KK, wK) {
          if (null === KK) return null;
          if ("object" !== typeof KK || void 0 === KK) return;
          const {
            density: iK,
            distribution: pK
          } = KK, aK = (0, Kw.d)(iK), AK = kw(pK);
          if (null === aK || null === AK) return;
          const XK = [];
          for (const VK of AK.values) {
            const KK = null === VK ? -1 : wK(VK);
            if (-2 === KK) return;
            XK.push(KK)
          }
          return {
            density: aK,
            DV: AK.spec,
            prefabs: XK
          }
        }

        function Bw(KK) {
          var wK, iK, pK;
          const {
            biomeSelector: XK,
            treeGenerator: VK,
            prefabGenerator: QK
          } = KK, WK = QK, UK = VK;
          if (32 !== KK.TU || 32 !== WK.TU || !Jw(KK, Dp, ["getDistToLakeEdge"]) || !Jw(KK.waterBodyGenerator, Sw, ["getDistToScatteredLakeEdge"]) || !Jw(QK, fi, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !Jw(XK, ww.b, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof WK.seed) return null;
          const sK = WK.seed,
            jK = (0, Kw.d)(WK.prefabRadius),
            tK = kw(Vi),
            RK = kw(ri);
          if (null === jK || null === tK || null === RK || !tK.values.every((KK => Gw.includes(KK))) || !RK.values.every((KK => "boolean" === typeof KK))) return null;
          const cK = [],
            PK = WK.prefabCentrePointGeneratorPerDensityPerType;
          for (const aK in PK) {
            const KK = PK[aK];
            for (const wK in KK) {
              const iK = KK[wK];
              if (null === iK) continue;
              const pK = dw(iK);
              if (null === pK) return null;
              cK.push({
                prefabType: Number(aK),
                density: Number(wK),
                points: pK
              })
            }
          }
          const uK = [],
            YK = [],
            qK = KK => {
              let wK = uK.indexOf(KK);
              if (-1 === wK) {
                const iK = "object" === typeof KK && null !== KK ? function(KK) {
                  const wK = [(0, Kw.d)(KK.dimensionX), (0, Kw.d)(KK.dimensionY), (0, Kw.d)(KK.dimensionZ)],
                    iK = (0, Kw.d)(KK.groundingRadius),
                    pK = (0, Kw.d)(KK.yOffset),
                    aK = (0, Kw.d)(KK.clearingRadiusSquared);
                  if (wK.includes(null) || null === iK || null === pK || null === aK) return null;
                  const AK = "centre" === KK.groundingPoints,
                    XK = [];
                  if (!AK) {
                    if (!Array.isArray(KK.groundingPoints)) return null;
                    for (const wK of KK.groundingPoints) {
                      const KK = (0, Kw.d)(wK.localX),
                        iK = (0, Kw.d)(wK.localZ);
                      if (null === KK || null === iK) return null;
                      XK.push([KK, iK])
                    }
                  }
                  const VK = KK.undergroundYInterval;
                  let rK = null;
                  if (null !== VK) {
                    if ("object" !== typeof VK || void 0 === VK) return null;
                    const {
                      Ww: KK,
                      Uw: wK
                    } = VK, iK = (0, Kw.d)(KK), pK = (0, Kw.d)(wK);
                    if (null === iK || null === pK) return null;
                    rK = [iK, pK]
                  }
                  const QK = lw(KK.chestLocations, "qualityDistribution"),
                    WK = lw(KK.spawnerBlockLocations, "mobTypeDistribution");
                  return null === QK || null === WK ? null : {
                    dims: wK,
                    centreGrounding: AK,
                    groundingPoints: XK,
                    groundingRadius: iK,
                    underground: rK,
                    yOffset: pK,
                    transformations: Boolean(KK.transformationsEnabled),
                    clearingRadiusSq: aK,
                    chests: QK,
                    spawners: WK
                  }
                }(KK) : null;
                if (null === iK) return -2;
                wK = uK.length, uK.push(KK), YK.push(iK)
              }
              return wK
            };
          let gK = !0;
          const IK = Jw(VK, Gi, ["getTreesForChunk", "getRandTreeInfo"]) && UK.seed === sK ? function(KK) {
              const wK = KK.variableDensitySettings;
              if (!Jw(KK, aK.d, [...Cw, "isPoint", "poissonCell", "backendPoints"]) || KK.useJitteredGrid || !KK.useIsPoint || null === wK || "string" !== typeof KK.seed) return null;
              const iK = (0, Kw.d)(KK.gridSize),
                pK = (0, Kw.d)(KK.minDist),
                AK = (0, Kw.d)(KK.gridSize - (KK.customCellGap || KK.minDist)),
                XK = (0, Kw.d)(wK.min),
                VK = (0, Kw.d)(wK.max);
              return null === iK || null === pK || null === AK || null === XK || null === VK ? null : {
                cells: {
                  seed: KK.seed,
                  gridSize: iK,
                  minDistance: pK,
                  shapeSize: AK
                },
                min: XK,
                max: VK
              }
            }(UK.treePointGen) : null,
            LK = (0, Kw.d)(UK.maxTreeRadius);
          null !== IK && null !== LK || (gK = !1);
          const HK = null !== (wK = null === IK || void 0 === IK ? void 0 : IK.max) && void 0 !== wK ? wK : 0,
            hK = function(KK) {
              const wK = (0, Kw.d)(KK.minTreeHeight),
                iK = (0, Kw.d)(KK.maxTreeHeight);
              if (null === wK || null === iK || "object" !== typeof KK.treeInfos || null === KK.treeInfos) return null;
              const pK = {};
              for (const aK of Object.keys(KK.treeInfos)) {
                const AK = KK.treeInfos[aK],
                  XK = Number(aK);
                if (void 0 === AK || !Number.isInteger(XK) || XK < 0 || XK > 255) return null;
                const VK = void 0 === AK.minHeight || null === AK.minHeight ? wK : (0, Kw.d)(AK.minHeight),
                  rK = void 0 === AK.maxHeight || null === AK.maxHeight ? iK : (0, Kw.d)(AK.maxHeight),
                  QK = (0, Kw.d)(AK.vineProbability);
                if (null === VK || null === rK || null === QK) return null;
                pK[XK] = {
                  minHeight: VK,
                  maxHeight: rK,
                  vineProbability: QK
                }
              }
              return pK
            }(UK);
          null === hK && (gK = !1);
          const NK = [];
          for (const {
              biome: aK
            }
            of XK.Ow) {
            const wK = (0, Iw.h)(aK);
            if (aK.getRandomPrefab !== Fw.g.prototype.getRandomPrefab || aK.hasPrefabs !== Fw.g.prototype.hasPrefabs || !wK && aK.allowsPrefab !== Fw.g.prototype.allowsPrefab) return null;
            let iK = null;
            if (aK.canPlaceSurfacePrefab !== Fw.g.prototype.canPlaceSurfacePrefab) {
              const wK = aK;
              if (iK = (0, Kw.d)(wK.maxPrefabDistFromLakeEdge), !(aK instanceof Fw.F) || aK.canPlaceSurfacePrefab !== Fw.F.prototype.canPlaceSurfacePrefab || wK.worldGenerator !== KK || null === iK) return null
            }
            const pK = aK.prefabDataPerType,
              XK = nw(pK[AK.q.SURFACE], qK),
              VK = nw(pK[AK.q.UNDERGROUND], qK),
              rK = Ew(aK.maxSurfacePrefabRelief);
            if (void 0 === XK || void 0 === VK || void 0 === rK) return null;
            const QK = Ew(aK.treeMinDist),
              WK = [];
            let UK = 0;
            if (void 0 !== QK && aK.getTotalTreeChance === Fw.g.prototype.getTotalTreeChance && Array.isArray(aK.treeChances)) {
              const KK = (0, Kw.d)(aK.getTotalTreeChance());
              UK = null !== KK && void 0 !== KK ? KK : 0;
              for (const wK of aK.treeChances) {
                const KK = (0, Kw.d)(wK.treeType),
                  iK = (0, Kw.d)(wK.chance);
                if (null === KK || null === iK || null !== hK && void 0 === hK[KK]) {
                  gK = !1;
                  break
                }
                WK.push([KK, iK])
              }
              null === QK || null !== KK && Number.isFinite(KK) && KK > 0 || (gK = !1)
            } else gK = !1;
            NK.push({
              tables: [XK, VK],
              lakeEdgeMax: iK,
              maxRelief: rK,
              clearsSinkholes: wK,
              treeMinDist: null !== QK && void 0 !== QK ? QK : null,
              densityDist: (null !== QK && void 0 !== QK ? QK : 0) || HK,
              treeChances: WK,
              totalTreeChance: UK
            })
          }
          const bK = {
              seed: sK,
              prefabRadius: jK,
              PD: cK,
              rotation: tK.spec,
              mirror: RK.spec,
              rotationValues: tK.values,
              mirrorValues: RK.values,
              prefabs: YK,
              Ow: NK,
              treePoints: null !== (iK = null === IK || void 0 === IK ? void 0 : IK.cells) && void 0 !== iK ? iK : {
                seed: sK,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (pK = null === IK || void 0 === IK ? void 0 : IK.min) && void 0 !== pK ? pK : 0,
              treeMax: HK,
              maxTreeRadius: null !== LK && void 0 !== LK ? LK : 0,
              treeInfos: Ki(hK),
              fallenLogType: rK.s.FallenLog
            },
            CK = {
              prefabs: uK,
              rotationValues: tK.values,
              mirrorValues: RK.values
            };
          return !NK.some((KK => {
            let {
              treeMinDist: wK
            } = KK;
            return null !== wK
          })) || null === IK || IK.max > IK.min || (gK = !1), {
            spec: bK,
            live: CK,
            stages: vK.M | (gK ? vK.P : 0)
          }
        }

        function Ki(KK) {
          const wK = [];
          if (null === KK) return wK;
          const iK = Math.max(-1, ...Object.keys(KK).map(Number));
          for (let aK = 0; aK <= iK; aK++) {
            var pK;
            wK.push(null !== (pK = KK[aK]) && void 0 !== pK ? pK : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return wK
        }

        function wi(KK) {
          return JSON.stringify(KK).slice(1, -1)
        }

        function ii(KK) {
          if (!Jw(KK, QK.n, ["sample"])) return null;
          const wK = KK.uniformRealDistribution;
          if (!Jw(wK, QK.r, ["sample"])) return null;
          const {
            multiplier: iK,
            offset: pK
          } = wK, aK = (0, Kw.d)(iK), AK = (0, Kw.d)(pK);
          return null !== aK && null !== AK && Number.isFinite(aK) && Number.isFinite(AK) ? {
            multiplier: aK,
            offset: AK
          } : null
        }

        function ai(KK, wK) {
          if ("object" !== typeof KK || null === KK) return null;
          const {
            name: iK,
            amountDistribution: pK,
            attributesDistribution: aK
          } = KK;
          if ("string" !== typeof iK) return null;
          const AK = null === pK ? null : ii(pK);
          if (null !== pK && null === AK) return null;
          let XK = null;
          if (null !== aK) {
            if (!Jw(aK, si, ["sample"])) return null;
            const KK = aK.mobType;
            if ("string" !== typeof KK) return null;
            XK = wi(KK)
          }
          const VK = wK.getPossibleEnchantmentsForItem(iK);
          return Array.isArray(VK) && new Set(VK).size === VK.length && VK.every((KK => "string" === typeof KK && ! function(KK) {
            return /^(0|[1-9][0-9]*)$/.test(KK) && Number(KK) < 2 ** 32 - 1
          }(KK))) ? {
            name: wi(iK),
            amount: AK,
            mob: XK,
            perks: VK.map(wi)
          } : null
        }

        function Ai(KK, wK) {
          if (!Jw(KK, ji, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: iK,
            shouldEnchantDistribution: pK,
            enchantmentTier: aK
          } = KK;
          if (!Array.isArray(iK) || !Jw(pK, QK.e, ["sample"]) || "string" !== typeof aK) return null;
          const AK = (0, Kw.d)(pK.probability),
            XK = Object.hasOwn(bK, aK) ? (0, Kw.d)(bK[aK]) : null;
          if (null === AK || null === XK) return null;
          const VK = [];
          for (const rK of iK) {
            const KK = ii(rK.numItemsDistribution),
              iK = kw(rK.itemDistribution);
            if (null === KK || null === iK) return null;
            const pK = [];
            for (const aK of iK.values) {
              const KK = ai(aK, wK);
              if (null === KK) return null;
              pK.push(KK)
            }
            VK.push({
              numItems: KK,
              DV: iK.spec,
              items: pK
            })
          }
          return {
            categories: VK,
            enchantProbability: AK,
            tier: wi(aK),
            enchantments: XK
          }
        }

        function Xi() {
          const KK = Ui();
          if (void 0 === KK || !Jw(KK, hK, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== CK || ! function() {
              let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lK;
              const wK = [],
                iK = Uint8Array.from({
                  length: 34
                }, ((KK, wK) => 7 * wK + 3)),
                pK = KK(nK, 21, (KK => (wK.push(KK), iK.slice(0, KK))))();
              let aK = "";
              for (let AK = 33; AK >= 13; AK--) aK += nK[63 & iK[AK]];
              return 1 === wK.length && 34 === wK[0] && pK === aK
            }()) return null;
          const wK = [];
          for (const pK of [rK.e.COMMON, rK.e.UNCOMMON, rK.e.RARE, rK.e.EPIC, rK.e.LEGENDARY]) {
            if (pK !== wK.length) return null;
            const iK = Ai(Mi[pK], KK);
            if (null === iK) return null;
            wK.push(iK)
          }
          const iK = kw(vi);
          return null !== iK && iK.values.every((KK => "string" === typeof KK)) ? {
            slots: rK.h,
            qualities: wK,
            adjectives: iK.spec,
            adjectiveNames: iK.values.map(wi),
            alphabet: nK
          } : null
        }
        const Vi = new QK.h([{
            value: 0,
            weight: 1
          }, {
            value: 90,
            weight: 1
          }, {
            value: 180,
            weight: 1
          }, {
            value: 270,
            weight: 1
          }]),
          ri = new QK.h([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let Qi, Wi = function(KK) {
          return KK[KK.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", KK
        }({});

        function Ui() {
          return Qi
        }
        const vi = new QK.h(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((KK => ({
          value: KK,
          weight: 1
        }))));
        class si {
          constructor(KK) {
            this.mobType = KK
          }
          sample(KK) {
            const wK = `${vi.sample(KK)} ${this.mobType}`;
            return {
              customDisplayName: wK,
              customAttributes: {
                mobSettings: {
                  name: wK
                }
              }
            }
          }
        }
        class ji {
          constructor(KK) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const wK = [];
            for (const pK of KK.itemCategories) {
              const KK = new QK.n(pK.minItems, pK.maxItems + 1),
                aK = [];
              for (const wK of pK.items) {
                var iK;
                const KK = wK.amount ? new QK.n(wK.amount.min, wK.amount.max + 1) : null,
                  pK = null !== (iK = wK.itemAttributesDistribution) && void 0 !== iK ? iK : null;
                aK.push({
                  weight: wK.frequency,
                  value: {
                    name: wK.name,
                    amountDistribution: KK,
                    attributesDistribution: pK
                  }
                })
              }
              const AK = new QK.h(aK);
              wK.push({
                numItemsDistribution: KK,
                itemDistribution: AK
              })
            }
            this.itemCategoryDistributions = wK, this.shouldEnchantDistribution = new QK.e(KK.enchantmentProbability), this.enchantmentTier = KK.enchantmentTier
          }
          sample(KK, wK) {
            const iK = Array(rK.h).fill(null);
            let pK = 0;
            for (const rK of this.itemCategoryDistributions) {
              const QK = rK.numItemsDistribution.sample(KK);
              for (let vK = 0; vK < QK; vK++, pK++) {
                var aK, AK, XK, VK, WK, UK;
                const QK = rK.itemDistribution.sample(KK),
                  vK = QK.name,
                  sK = null !== (aK = null === (AK = QK.amountDistribution) || void 0 === AK ? void 0 : AK.sample(KK)) && void 0 !== aK ? aK : null,
                  jK = null !== (XK = null === (VK = QK.attributesDistribution) || void 0 === VK ? void 0 : VK.sample(KK)) && void 0 !== XK ? XK : {},
                  tK = null !== (WK = this.getEnchantmentAttributesForItem(KK, wK, vK)) && void 0 !== WK ? WK : {};
                iK[pK] = {
                  name: vK,
                  amount: sK,
                  attributes: {
                    ...jK,
                    customAttributes: {
                      ...null !== (UK = jK.customAttributes) && void 0 !== UK ? UK : {},
                      ...tK
                    }
                  }
                }
              }
            }
            return (0, QK.v)(iK, KK), iK
          }
          getEnchantmentAttributesForItem(KK, wK, iK) {
            if (!this.shouldEnchantDistribution.sample(KK)) return null;
            const pK = Qi.getPossibleEnchantmentsForItem(iK);
            return 0 === pK.length ? null : Qi.chooseRandomEnchantmentAttributes(KK, this.enchantmentTier, pK, wK())
          }
        }

        function ti(KK, wK) {
          let iK = 0;
          for (const AK of KK) iK += AK.frequency;
          const pK = wK / iK,
            aK = [];
          for (const AK of KK) aK.push({
            ...AK,
            frequency: AK.frequency * pK
          });
          return aK
        }
        var Ri = function(KK) {
          return KK.WOOD = "Wood", KK.STONE = "Stone", KK.IRON = "Iron", KK.GOLD = "Gold", KK.DIAMOND = "Diamond", KK
        }(Ri || {});
        const ci = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          Pi = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          ui = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          Yi = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          qi = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function gi(KK) {
          return ti([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], KK)
        }

        function Ii(KK) {
          return ti([...ti([{
            name: "Wheat",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Wheat Seeds",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Bone Meal",
            frequency: 1,
            amount: {
              min: 4,
              max: 9
            }
          }], 4), ...ti([{
            name: "Leather",
            frequency: 2,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Rotten Flesh",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          }, {
            name: "Rotten Brain",
            frequency: 1,
            amount: {
              min: 1,
              max: 3
            }
          }], 2), ...ti([{
            name: "Firecracker",
            frequency: 1,
            amount: {
              min: 10,
              max: 20
            }
          }, {
            name: "Firecracker Pebble",
            frequency: 1,
            amount: {
              min: 10,
              max: 20
            }
          }, {
            name: "Net",
            frequency: 2,
            amount: {
              min: 4,
              max: 9
            }
          }], 1), ...ti([{
            name: "Saddle",
            frequency: 4,
            amount: null
          }, {
            name: "Mob Catcher",
            frequency: 4,
            amount: null
          }, {
            name: "Name Tag",
            frequency: 2,
            amount: null
          }, {
            name: "Bucket",
            frequency: 1,
            amount: null
          }, {
            name: "Chaos Potion",
            frequency: 1,
            amount: null
          }], 2)], KK)
        }

        function Li(KK) {
          const wK = {
              min: 2,
              max: 4
            },
            iK = [{
              name: "Carrot",
              frequency: 1,
              amount: wK
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: wK
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: wK
            }];
          return ti([...ti([{
            name: "Apple",
            frequency: 1,
            amount: wK
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: wK
          }, {
            name: "Cherry",
            frequency: 1,
            amount: wK
          }, {
            name: "Bowl of Cranberries",
            frequency: 1,
            amount: null
          }, {
            name: "Mushroom Soup",
            frequency: 1,
            amount: null
          }, {
            name: "Pear",
            frequency: 1,
            amount: wK
          }, {
            name: "Plum",
            frequency: 1,
            amount: wK
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: wK
          }], 2), ...ti(iK, 1)], KK)
        }

        function Hi(KK) {
          return ti([{
            name: "Stone",
            frequency: 1,
            amount: {
              min: 40,
              max: 80
            }
          }, {
            name: "Maple Log",
            frequency: 1,
            amount: {
              min: 10,
              max: 20
            }
          }, {
            name: "Bricks",
            frequency: .5,
            amount: {
              min: 15,
              max: 40
            }
          }, {
            name: "Chalk",
            frequency: .5,
            amount: {
              min: 15,
              max: 40
            }
          }], KK)
        }

        function Ni(KK) {
          const wK = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            iK = [];
          for (const AK of wK) {
            const KK = [];
            for (const wK of AK) KK.push({
              name: wK,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            iK.push(...ti(KK, 1))
          }
          const pK = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            aK = [];
          for (const AK of pK) aK.push({
            name: AK,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...ti(iK, .999 * KK), ...ti(aK, .001 * KK)]
        }

        function bi(KK, wK) {
          return ti([{
            name: `${KK} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${KK} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${KK} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${KK} Hoe`,
            frequency: .2,
            amount: null
          }], wK)
        }

        function Ci(KK, wK) {
          if (wK < 0 || wK > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${wK}`);
          const iK = [{
              name: "Arrow",
              frequency: 1 - wK,
              amount: {
                min: 15,
                max: 25
              }
            }],
            pK = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            aK = [];
          for (const AK of pK) aK.push({
            name: AK,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return iK.push(...ti(aK, wK)), ti(iK, KK)
        }

        function Di(KK, wK) {
          return ti([{
            name: `${KK} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${KK} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${KK} Crossbow`,
            frequency: .15,
            amount: null
          }, ...Ci(1, {
            [Ri.WOOD]: .05,
            [Ri.STONE]: .1,
            [Ri.IRON]: .3,
            [Ri.GOLD]: .5,
            [Ri.DIAMOND]: .7
          } [KK])], wK)
        }

        function Ji(KK, wK) {
          if (KK === Ri.STONE) throw new Error(`${KK} armour is not supported`);
          const iK = [{
              name: `${KK} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${KK} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${KK} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${KK} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${KK} Boots`,
              frequency: 1,
              amount: null
            }],
            pK = [...Di(KK, 1), ...ti(iK, 1.5)];
          return ti(pK, wK)
        }
        const Mi = {
          [rK.e.COMMON]: new ji({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: gi(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ii(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Li(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: Hi(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...bi(Ri.WOOD, 1), ...bi(Ri.STONE, 1), ...Ji(Ri.WOOD, 1), ...Di(Ri.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [ci]
            }]
          }),
          [rK.e.UNCOMMON]: new ji({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: gi(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ii(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Li(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...Hi(2), ...Ni(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...bi(Ri.STONE, 1), ...bi(Ri.IRON, 1), ...Di(Ri.STONE, 1), ...Ji(Ri.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [ci, Pi]
            }]
          }),
          [rK.e.RARE]: new ji({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: gi(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ii(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Li(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...Ni(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...bi(Ri.IRON, 1), ...bi(Ri.GOLD, 1), ...Ji(Ri.IRON, 1), ...Ji(Ri.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [ci, Pi, ui, qi]
            }]
          }),
          [rK.e.EPIC]: new ji({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: gi(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: Ii(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Li(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...Ni(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...bi(Ri.GOLD, 1), ...bi(Ri.DIAMOND, 1), ...Ji(Ri.GOLD, 1), ...Ji(Ri.DIAMOND, 1), ...ti([{
                name: "Fur Chestplate",
                frequency: 1,
                amount: null
              }, {
                name: "Spiked Boots",
                frequency: 1,
                amount: null
              }], 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [ui, Yi, qi]
            }]
          }),
          [rK.e.LEGENDARY]: new ji({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: gi(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...Ni(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...bi(Ri.DIAMOND, 1), ...Ji(Ri.DIAMOND, 2), ...ti([{
                name: "Knight Sword",
                frequency: 2,
                amount: null
              }, {
                name: "Golem Pickaxe",
                frequency: 2,
                amount: null
              }, {
                name: "Moonstone Pickaxe",
                frequency: 2,
                amount: null
              }, {
                name: "Moonstone Axe",
                frequency: 1,
                amount: null
              }, {
                name: "Fur Chestplate",
                frequency: 1,
                amount: null
              }, {
                name: "Spiked Boots",
                frequency: 1,
                amount: null
              }], 1)]
            }, {
              minItems: 4,
              maxItems: 5,
              items: [ui, Yi, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, qi]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (Oi = 1, ti([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new si("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new si("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new si("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new si("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new si("Spirit Gorilla")
              }], Oi))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(KK) {
                return ti([{
                  name: "Moonstone Explosive",
                  frequency: 2,
                  amount: {
                    min: 2,
                    max: 4
                  }
                }, {
                  name: "Fireball",
                  frequency: 1,
                  amount: {
                    min: 4,
                    max: 9
                  }
                }, {
                  name: "Iceball",
                  frequency: 1,
                  amount: {
                    min: 4,
                    max: 9
                  }
                }, {
                  name: "Bouncy Bomb",
                  frequency: 1,
                  amount: {
                    min: 4,
                    max: 9
                  }
                }], KK)
              }(1)
            }]
          })
        };
        var Oi;
        class di {
          constructor(KK, wK, iK, pK, aK, AK, XK) {
            this.lootChestBlockId = KK, this.seed = wK, this.x = iK, this.y = pK, this.z = aK, this.chestQuality = AK, this.nativeLoot = XK, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = Mi[AK]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var KK, wK;
            return {
              data: {
                persisted: {
                  chestStr: null !== (KK = null === (wK = this.nativeLoot) || void 0 === wK ? void 0 : wK.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== KK ? KK : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const KK = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              wK = new QK.j(`${KK}|lootChestIds`),
              iK = lK(nK, 21, (KK => Uint8Array.from({
                length: KK
              }, (() => Math.floor(256 * wK.next()))))),
              pK = this.lootChestInventoryDistribution.sample(new QK.j(`${KK}|lootChest`), iK);
            return (0, rK.C)(pK)
          }
        }
        class fi {
          constructor(KK) {
            this.seed = void 0, this.TU = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: wK,
              TU: iK,
              blockMetadata: pK,
              itemMetadata: XK,
              prefabSize: VK,
              typeSettings: rK
            } = KK;
            fi.BLOCK_ID_MAPPINGS || (fi.BLOCK_ID_MAPPINGS = new GK(pK)), Qi || (Qi = new hK(XK)), this.seed = wK, this.TU = iK, this.nativeLoot = vK.C ? (0, vK.cb)((() => function(KK) {
              const wK = Xi();
              return null === wK ? null : {
                seed: KK,
                ...wK
              }
            }(wK))) : null, this.invisibleSolidBlockId = pK["Invisible Solid"].id, this.emptySpawnerBlockId = pK["Empty Spawner Block"].id, this.chestToLootChestBlockId = new LK.b({
              [pK.Chest.id]: pK["Loot Chest"].id,
              [pK["Chest|meta|rot2"].id]: pK["Loot Chest|meta|rot2"].id,
              [pK["Chest|meta|rot3"].id]: pK["Loot Chest|meta|rot3"].id,
              [pK["Chest|meta|rot4"].id]: pK["Loot Chest|meta|rot4"].id
            }, "number");
            const QK = {};
            for (const aK of AK.r) QK[aK] = pK[`${aK} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = QK, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[fi.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(VK / 2);
            const WK = {};
            for (const AK in rK) {
              const KK = Number(AK);
              WK[KK] = {};
              const {
                densitySettings: pK
              } = rK[KK];
              for (const AK in pK) {
                const XK = Number(AK),
                  VK = pK[XK];
                let rK = null;
                if (null !== VK) {
                  const pK = Math.ceil(400 / VK.minDistanceBetweenPrefabs);
                  rK = new aK.d(`prefab|${KK}|${XK}`, VK.minDistanceBetweenPrefabs, !1, !0, wK, pK, iK, null, !0)
                }
                WK[KK][XK] = rK
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = WK
          }
          static isWithinPrefabClearing(KK, wK, iK) {
            for (const pK of iK) {
              if ((KK - pK.centreX) ** 2 + (wK - pK.centreZ) ** 2 < pK.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(KK, wK) {
            return new QK.j(`${KK}|${wK}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(KK, wK, iK, pK, aK) {
            const AK = [];
            for (const XK in this.prefabCentrePointGeneratorPerDensityPerType) {
              const VK = Number(XK),
                rK = this.prefabCentrePointGeneratorPerDensityPerType[VK];
              for (const XK in rK) {
                const QK = Number(XK),
                  WK = rK[QK];
                if (null === WK) continue;
                const UK = WK.gridSize;
                for (let XK = Math.floor(KK / UK); XK <= Math.floor((iK - 1) / UK); XK++)
                  for (let rK = Math.floor(wK / UK); rK <= Math.floor((pK - 1) / UK); rK++)
                    for (const [UK, vK] of WK.getCell(XK, rK).points) {
                      if (UK < KK || UK >= iK || vK < wK || vK >= pK) continue;
                      const XK = aK.generate(UK, vK)[0].biome.getRandomPrefab(this.prefabRandomAt(UK, vK), VK, QK);
                      null !== XK && XK.chestLocations.length > 0 && AK.push({
                        x: UK,
                        z: vK,
                        prefab: XK
                      })
                    }
              }
            }
            return AK
          }
          getPrefabsForChunk(KK, wK, iK, pK, aK, XK, VK) {
            const rK = [],
              QK = this.TU >> 1,
              WK = KK - this.prefabRadius,
              UK = KK + this.TU + this.prefabRadius,
              vK = wK - this.prefabRadius,
              sK = wK + this.TU + this.prefabRadius;
            for (const jK in this.prefabCentrePointGeneratorPerDensityPerType) {
              const tK = Number(jK),
                RK = this.prefabCentrePointGeneratorPerDensityPerType[tK];
              for (const jK in RK) {
                const cK = Number(jK),
                  PK = RK[cK];
                if (null === PK) continue;
                if (tK === AK.q.SURFACE && cK === AK.o.VERY_HIGH && !VK.regionMayHaveVeryHighSurfacePrefabs(WK, vK, UK, sK)) continue;
                const uK = PK.getPointsAroundPoint(KK + QK, wK + QK);
                for (const KK of uK) {
                  const wK = KK[0],
                    VK = KK[1];
                  if (wK < WK || wK >= UK || VK < vK || VK >= sK) continue;
                  const QK = pK.biome(wK, VK),
                    jK = this.prefabRandomAt(wK, VK),
                    RK = QK.getRandomPrefab(jK, tK, cK);
                  if (null === RK) continue;
                  if (tK === AK.q.SURFACE && !QK.canPlaceSurfacePrefab(wK, VK)) continue;
                  const PK = RK.transformationsEnabled ? Vi.sample(jK) : 0,
                    uK = !!RK.transformationsEnabled && ri.sample(jK),
                    YK = Fi(RK, wK, VK, PK, uK),
                    {
                      anchorY: qK,
                      isOnSolidGround: gK
                    } = this.getPrefabGroundingInfo(YK, jK, iK, aK, XK);
                  if (!gK) continue;
                  if (tK === AK.q.SURFACE && null !== QK.maxSurfacePrefabRelief) {
                    const KK = YK.shouldSwapXZ ? RK.dimensionZ : RK.dimensionX,
                      pK = YK.shouldSwapXZ ? RK.dimensionX : RK.dimensionZ;
                    if (fi.footprintRelief(wK, VK, KK, pK, iK) > QK.maxSurfacePrefabRelief) continue
                  }
                  const IK = Math.ceil(Math.sqrt(RK.dimensionX * RK.dimensionX + RK.dimensionZ * RK.dimensionZ) / 2);
                  if (!QK.allowsPrefab(wK, VK, IK, qK, qK + RK.dimensionY - 1)) continue;
                  const LK = [];
                  for (const KK of RK.chestLocations) LK.push(KK.qualityDistribution.sample(jK));
                  const HK = [];
                  for (const KK of RK.spawnerBlockLocations) HK.push(KK.mobTypeDistribution.sample(jK));
                  rK.push(this.prefabAtPoint(YK, PK, uK, qK, LK, HK))
                }
              }
            }
            return rK
          }
          prefabAtPoint(KK, wK, iK, pK, aK, AK) {
            const XK = KK.prefab,
              VK = new HK.c;
            for (let WK = 0; WK < XK.chestLocations.length; WK++) {
              const wK = XK.chestLocations[WK],
                iK = xi(KK, wK.localX, wK.localZ),
                AK = yi(KK, wK.localX, wK.localZ),
                rK = pK + wK.localY;
              VK.set(iK, rK, AK, aK[WK])
            }
            const rK = new HK.c;
            for (let WK = 0; WK < XK.spawnerBlockLocations.length; WK++) {
              const wK = XK.spawnerBlockLocations[WK],
                iK = xi(KK, wK.localX, wK.localZ),
                aK = yi(KK, wK.localX, wK.localZ),
                VK = pK + wK.localY,
                QK = this.mobTypeToSpawnerBlockId[AK[WK]];
              rK.set(iK, VK, aK, QK)
            }
            let QK = null;
            return (0 !== wK || iK) && (QK = fi.BLOCK_ID_MAPPINGS.getBlockIdMapping(wK, iK)), {
              ...KK,
              anchorY: pK,
              chestLocationToQuality: VK,
              spawnerBlockLocationToBlockId: rK,
              blockIdMapping: QK,
              worldBox: Zi(KK, pK)
            }
          }
          static footprintRelief(KK, wK, iK, pK, aK) {
            let XK = 1 / 0,
              VK = -1 / 0;
            const rK = iK >> 1,
              QK = pK >> 1;
            for (let WK = -rK; WK <= rK; WK += Math.max(1, rK))
              for (let iK = -QK; iK <= QK; iK += Math.max(1, QK)) {
                const pK = aK.getOrGenerate(KK + WK, wK + iK, AK.h.GroundHeight);
                XK = Math.min(XK, pK), VK = Math.max(VK, pK)
              }
            return VK - XK
          }
          getPrefabGroundingInfo(KK, wK, iK, pK, aK) {
            const AK = KK.prefab,
              XK = KK.centreX,
              VK = KK.centreZ,
              rK = [];
            if ("centre" === AK.groundingPoints) rK.push([XK, VK]);
            else
              for (const UK of AK.groundingPoints) {
                const wK = xi(KK, UK.localX, UK.localZ),
                  iK = yi(KK, UK.localX, UK.localZ);
                rK.push([wK, iK])
              }
            let QK;
            const WK = AK.undergroundYInterval;
            if (null !== WK) {
              const {
                Ww: KK,
                Uw: iK
              } = WK;
              QK = this.getCaveGroundingInfoFromGroundingPoints(rK, AK.groundingRadius, wK, KK, iK, pK)
            } else QK = this.getSurfaceGroundingInfoFromGroundingPoints(rK, AK.groundingRadius, iK, pK, aK);
            return QK.anchorY += AK.yOffset, QK
          }
          getSurfaceGroundingInfoFromGroundingPoints(KK, wK, iK, pK, aK) {
            let VK = 1e4;
            for (const rK of KK) {
              const KK = rK[0],
                QK = rK[1];
              for (let rK = KK - wK; rK < KK + wK; rK++)
                for (let KK = QK - wK; KK < QK + wK; KK++) {
                  if (iK.getOrGenerate(rK, KK, AK.h.WaterHeight) !== XK.p) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const wK = iK.getOrGenerate(rK, KK, AK.h.GroundHeight);
                  if (PK.isInCave(rK, wK, KK, pK)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (BK.e.isNearFixedPointPrefab(rK, KK, aK)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  VK = Math.min(VK, wK)
                }
            }
            return {
              anchorY: VK,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(KK, wK, iK, pK, aK, AK) {
            const XK = [];
            for (const rK of KK) {
              const KK = rK[0],
                iK = rK[1];
              for (let pK = KK - wK; pK < KK + wK; pK++)
                for (let KK = iK - wK; KK < iK + wK; KK++) Uw(pK, KK, AK, !1, XK)
            }

            function VK(KK, wK) {
              return Math.floor(iK.next() * (wK - KK + 1)) + KK
            }
            if (0 === XK.length) return {
              anchorY: VK(pK, aK),
              isOnSolidGround: !0
            };
            if (function(KK, wK, iK) {
                for (let pK = 0; pK < KK.length; pK++) {
                  const aK = KK[pK];
                  (aK.floorY < wK || aK.floorY > iK) && (KK.splice(pK, 1), pK--)
                }
              }(XK, pK, aK), 0 === XK.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: XK[VK(0, XK.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          specialBlockIds() {
            return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
          }
          isLootChest(KK) {
            return void 0 !== this.chestToLootChestBlockId.reverseGet(KK)
          }
          lootChestData(KK, wK, iK, pK) {
            return new di(0, this.seed, KK, wK, iK, pK, this.nativeLoot).generate()
          }
          getBlockFromPrefabAtPoint(KK, wK, iK, pK, aK, AK) {
            var XK, VK;
            let rK = this.getPrefabBlock(KK, wK, iK, pK, aK);
            if (0 === rK) return rK;
            var QK;
            if (rK === this.emptySpawnerBlockId && (rK = null !== (QK = pK.spawnerBlockLocationToBlockId.get(KK, wK, iK)) && void 0 !== QK ? QK : this.defaultSpawnerBlockId), rK < 0) return rK;
            if (rK = null !== (XK = null === (VK = pK.blockIdMapping) || void 0 === VK ? void 0 : VK[rK]) && void 0 !== XK ? XK : rK, this.isLootChest(rK)) {
              var WK;
              const aK = null !== (WK = pK.chestLocationToQuality.get(KK, wK, iK)) && void 0 !== WK ? WK : fi.DEFAULT_CHEST_QUALITY,
                XK = new di(rK, this.seed, KK, wK, iK, aK, this.nativeLoot);
              AK.set(KK, wK, iK, XK)
            }
            return rK
          }
          getPrefabBlock(KK, wK, iK, pK, aK) {
            const AK = pK.prefab,
              XK = wK - pK.anchorY;
            if (XK < 0 || XK >= AK.dimensionY) return 0;
            const VK = function(KK, wK, iK) {
                if (KK.shouldSwapXZ) return oi(KK, iK);
                return ei(KK, wK)
              }(pK, KK, iK),
              rK = function(KK, wK, iK) {
                if (KK.shouldSwapXZ) return ei(KK, wK);
                return oi(KK, iK)
              }(pK, KK, iK);
            return VK < 0 || VK >= AK.dimensionX || rK < 0 || rK >= AK.dimensionZ ? 0 : aK.get(VK, XK, rK)
          }
          getDecodedPrefabSchematic(KK) {
            const wK = fi.DECODED_PREFAB_SCHEMATIC_CACHE.get(KK.schematic);
            if (void 0 !== wK) return wK;
            const {
              dimensionX: iK,
              dimensionY: pK,
              dimensionZ: aK
            } = KK, AK = kK()(new Int32Array(iK * pK * aK), [iK, pK, aK]), XK = new HK.c;
            for (const VK of KK.chestLocations) XK.set(VK.localX, VK.localY, VK.localZ, !0);
            const QK = new HK.c;
            for (const VK of KK.spawnerBlockLocations) QK.set(VK.localX, VK.localY, VK.localZ, !0);
            for (let WK = 0; WK < iK; WK += rK.y)
              for (let wK = 0; wK < pK; wK += rK.y)
                for (let UK = 0; UK < aK; UK += rK.y) {
                  const vK = kK()(new Uint16Array(rK.y * rK.y * rK.y), [rK.y, rK.y, rK.y]),
                    sK = KK.schematic.getRLEChunk((0, rK.S)(WK), (0, rK.S)(wK), (0, rK.S)(UK));
                  VK.decode(sK, vK.data);
                  const jK = Math.min(rK.y, iK - WK),
                    tK = Math.min(rK.y, pK - wK),
                    RK = Math.min(rK.y, aK - UK);
                  for (let iK = 0; iK < jK; iK++)
                    for (let pK = 0; pK < tK; pK++)
                      for (let aK = 0; aK < RK; aK++) {
                        let VK = vK.get(iK, pK, aK);
                        const rK = WK + iK,
                          sK = wK + pK,
                          jK = UK + aK;
                        if (this.invisibleSolidBlockId === VK) VK = Wi.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === VK) QK.get(rK, sK, jK) || console.error(`Empty spawner block found in prefab ${KK.schematic.name} at (${rK}, ${sK}, ${jK}) with no mob type specified. Defaulting to "${fi.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const wK = this.chestToLootChestBlockId.get(VK);
                          void 0 !== wK && (XK.get(rK, sK, jK) || console.error(`Chest found in prefab ${KK.schematic.name} at (${rK}, ${sK}, ${jK}) with no quality specified. Defaulting to "${fi.DEFAULT_CHEST_QUALITY}" quality.`), VK = wK)
                        }
                        AK.set(rK, sK, jK, VK)
                      }
                }
            return fi.DECODED_PREFAB_SCHEMATIC_CACHE.set(KK.schematic, AK), AK
          }
        }

        function ei(KK, wK) {
          let iK = wK - KK.anchorX;
          return null !== KK.xRotationOffset && (iK = KK.xRotationOffset - iK), iK
        }

        function oi(KK, wK) {
          let iK = wK - KK.anchorZ;
          return null !== KK.zRotationOffset && (iK = KK.zRotationOffset - iK), iK
        }

        function Fi(KK, wK, iK, pK, aK) {
          let AK = null,
            XK = null,
            VK = aK;
          switch (pK) {
            case 0:
              break;
            case 90:
              AK = KK.dimensionX - 1, VK = !VK;
              break;
            case 180:
              AK = KK.dimensionX - 1, XK = KK.dimensionZ - 1;
              break;
            case 270:
              XK = KK.dimensionZ - 1, VK = !VK;
              break;
            default:
              console.error(`Invalid prefab rotation: ${pK}`)
          }
          return {
            centreX: wK,
            centreZ: iK,
            anchorX: wK - (KK.dimensionX >> 1),
            anchorZ: iK - (KK.dimensionZ >> 1),
            prefab: KK,
            xRotationOffset: AK,
            zRotationOffset: XK,
            shouldSwapXZ: VK
          }
        }

        function Zi(KK, wK) {
          const {
            prefab: iK
          } = KK, pK = iK.dimensionX - 1, aK = iK.dimensionZ - 1, AK = xi(KK, 0, 0), XK = xi(KK, pK, aK), VK = yi(KK, 0, 0), rK = yi(KK, pK, aK);
          return {
            minX: Math.min(AK, XK),
            maxX: Math.max(AK, XK),
            Ww: wK,
            Uw: wK + iK.dimensionY - 1,
            minZ: Math.min(VK, rK),
            maxZ: Math.max(VK, rK)
          }
        }

        function xi(KK, wK, iK) {
          return function(KK, wK) {
            null !== KK.xRotationOffset && (wK = KK.xRotationOffset - wK);
            return wK + KK.anchorX
          }(KK, KK.shouldSwapXZ ? iK : wK)
        }

        function yi(KK, wK, iK) {
          return function(KK, wK) {
            null !== KK.zRotationOffset && (wK = KK.zRotationOffset - wK);
            return wK + KK.anchorZ
          }(KK, KK.shouldSwapXZ ? wK : iK)
        }
        fi.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, fi.BLOCK_ID_MAPPINGS = void 0, fi.DEFAULT_MOB_TYPE = "Draugr Zombie", fi.DEFAULT_CHEST_QUALITY = rK.e.COMMON;
        var zi = function(KK) {
            return KK[KK.STANDARD = 0] = "STANDARD", KK[KK.FRILLED = 1] = "FRILLED", KK[KK.TALL = 2] = "TALL", KK[KK.FLAT = 3] = "FLAT", KK[KK.DROOPY = 4] = "DROOPY", KK
          }(zi || {}),
          Si = function(KK) {
            return KK[KK.TOP = 0] = "TOP", KK[KK.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", KK[KK.MIDDLE = 2] = "MIDDLE", KK[KK.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", KK[KK.BOTTOM = 4] = "BOTTOM", KK
          }(Si || {}),
          mi = function(KK) {
            return KK[KK.CIRCLE = 0] = "CIRCLE", KK[KK.DIAMOND = 1] = "DIAMOND", KK
          }(mi || {}),
          Ti = function(KK) {
            return KK[KK.ALWAYS = 0] = "ALWAYS", KK[KK.SOMETIMES = 1] = "SOMETIMES", KK[KK.NEVER = 2] = "NEVER", KK
          }(Ti || {});
        class Gi {
          static initCanopyGenerationSchemaByShape(KK, wK, iK, pK) {
            return this.initCanopyGenerationSchemaByFunction(iK, ((iK, aK) => {
              const AK = pK === mi.CIRCLE ? Math.sqrt(iK * iK + aK * aK) : Math.max(Math.abs(iK - aK), Math.abs(iK + aK));
              return AK < KK ? Ti.ALWAYS : AK < wK ? Ti.SOMETIMES : Ti.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(KK, wK) {
            const iK = new pK.f(2 * KK + 1, [-KK, -KK]);
            for (let pK = -KK; pK <= KK; pK++)
              for (let aK = -KK; aK <= KK; aK++) {
                const KK = wK(pK, aK);
                iK.set(pK, aK, KK)
              }
            return iK
          }
          constructor(KK, wK, iK, pK, AK) {
            this.TU = iK, this.seed = pK, this.blockMetadata = AK, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const XK = 1 / 30;
            if (this.treeInfos = {
                [rK.s.Maple]: {
                  trunkBlockId: AK["Maple Log"].id,
                  trunkBaseId: AK["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: AK["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: AK["Fruity Maple Leaves"].id,
                  canopyType: zi.STANDARD,
                  vineProbability: XK
                },
                [rK.s.Pine]: {
                  trunkBlockId: AK["Pine Log"].id,
                  trunkBaseId: AK["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: AK["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: AK["Pine Cone Leaves"].id,
                  canopyType: zi.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [rK.s.Plum]: {
                  trunkBlockId: AK["Plum Log"].id,
                  trunkBaseId: AK["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: AK["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: AK["Fruity Plum Leaves"].id,
                  canopyType: zi.STANDARD,
                  vineProbability: XK
                },
                [rK.s.Cedar]: {
                  trunkBlockId: AK["Cedar Log"].id,
                  trunkBaseId: AK["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: AK["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: zi.STANDARD,
                  vineProbability: XK
                },
                [rK.s.Aspen]: {
                  trunkBlockId: AK["Aspen Log"].id,
                  trunkBaseId: AK["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: AK["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: zi.FRILLED,
                  vineProbability: XK,
                  minHeight: 5,
                  maxHeight: 6
                },
                [rK.s.Jungle]: {
                  trunkBlockId: AK["Jungle Log"].id,
                  trunkBaseId: AK["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: AK["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: zi.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [rK.s.Palm]: {
                  trunkBlockId: AK["Palm Log"].id,
                  trunkBaseId: AK["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: AK["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: AK["Fruity Palm Leaves"].id,
                  canopyType: zi.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [rK.s.AutumnMaple]: {
                  trunkBlockId: AK["Maple Log"].id,
                  trunkBaseId: AK["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: AK["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: zi.STANDARD,
                  vineProbability: XK
                },
                [rK.s.Pear]: {
                  trunkBlockId: AK["Pear Log"].id,
                  trunkBaseId: AK["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: AK["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: AK["Fruity Pear Leaves"].id,
                  canopyType: zi.TALL,
                  vineProbability: XK,
                  minHeight: 3,
                  maxHeight: 5
                },
                [rK.s.Cherry]: {
                  trunkBlockId: AK["Cherry Log"].id,
                  trunkBaseId: AK["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: AK["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: AK["Fruity Cherry Leaves"].id,
                  canopyType: zi.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [rK.s.Spectral]: {
                  trunkBlockId: AK["Spectral Log"].id,
                  trunkBaseId: AK["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: AK["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: zi.STANDARD,
                  vineProbability: 0
                },
                [rK.s.Mango]: {
                  trunkBlockId: AK["Mango Log"].id,
                  trunkBaseId: AK["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: AK["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: AK["Fruity Mango Leaves"].id,
                  canopyType: zi.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [rK.s.AutumnAspen]: {
                  trunkBlockId: AK["Aspen Log"].id,
                  trunkBaseId: AK["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: AK["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: zi.FRILLED,
                  vineProbability: XK,
                  minHeight: 5,
                  maxHeight: 6
                },
                [rK.s.Dead]: {
                  trunkBlockId: AK["Barkless Maple Log"].id,
                  trunkBaseId: AK["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: zi.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [rK.s.FallenLog]: {
                  trunkBlockId: AK["Barkless Maple Log"].id,
                  trunkBaseId: AK["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: zi.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((KK => AK[KK].id)), this.maxTreeRadius = KK.maxTreeRadius, this.TU <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.TU <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [zi.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [Si.TOP]: Gi.initCanopyGenerationSchemaByShape(.2, 1.1, 2, mi.CIRCLE),
                  [Si.UPPER_MIDDLE]: null,
                  [Si.MIDDLE]: Gi.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, mi.CIRCLE),
                  [Si.LOWER_MIDDLE]: null,
                  [Si.BOTTOM]: Gi.initCanopyGenerationSchemaByShape(2.8, 3, 2, mi.CIRCLE)
                }
              },
              [zi.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [Si.TOP]: Gi.initCanopyGenerationSchemaByShape(.1, .1, 2, mi.CIRCLE),
                  [Si.UPPER_MIDDLE]: Gi.initCanopyGenerationSchemaByShape(2, 2, 2, mi.DIAMOND),
                  [Si.MIDDLE]: null,
                  [Si.LOWER_MIDDLE]: Gi.initCanopyGenerationSchemaByShape(3, 3, 2, mi.DIAMOND),
                  [Si.BOTTOM]: Gi.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, mi.CIRCLE)
                }
              },
              [zi.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [Si.TOP]: Gi.initCanopyGenerationSchemaByShape(.8, 2, 2, mi.DIAMOND),
                  [Si.UPPER_MIDDLE]: Gi.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, mi.CIRCLE),
                  [Si.MIDDLE]: null,
                  [Si.LOWER_MIDDLE]: Gi.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, mi.CIRCLE),
                  [Si.BOTTOM]: Gi.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, mi.CIRCLE)
                }
              },
              [zi.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [Si.TOP]: Gi.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, mi.CIRCLE),
                  [Si.UPPER_MIDDLE]: Gi.initCanopyGenerationSchemaByFunction(3, ((KK, wK) => {
                    if (Math.sqrt(KK * KK + wK * wK) > 3.2) return Ti.NEVER;
                    const iK = Math.abs(KK),
                      pK = Math.abs(wK);
                    return 1 === iK && 3 === pK || 3 === iK && 1 === pK ? Ti.SOMETIMES : Ti.ALWAYS
                  })),
                  [Si.MIDDLE]: null,
                  [Si.LOWER_MIDDLE]: null,
                  [Si.BOTTOM]: null
                }
              },
              [zi.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [Si.TOP]: Gi.initCanopyGenerationSchemaByShape(2, 2, 2, mi.CIRCLE),
                  [Si.UPPER_MIDDLE]: Gi.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, mi.CIRCLE),
                  [Si.MIDDLE]: null,
                  [Si.LOWER_MIDDLE]: Gi.initCanopyGenerationSchemaByFunction(2, ((KK, wK) => 2 === Math.abs(KK) && 2 === Math.abs(wK) ? Ti.SOMETIMES : Ti.ALWAYS)),
                  [Si.BOTTOM]: Gi.initCanopyGenerationSchemaByFunction(2, ((KK, wK) => {
                    const iK = Math.abs(KK),
                      pK = Math.abs(wK);
                    return 2 === iK && 2 === pK || 0 === iK && 1 === pK || 1 === iK && 0 === pK ? Ti.ALWAYS : Ti.NEVER
                  }))
                }
              }
            };
            for (const aK in this.canopyInfos) {
              const KK = this.canopyInfos[aK];
              if (KK.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${KK.radius} for canopy type "${aK}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let VK = 1e5,
              QK = 0;
            for (const aK of KK.biomeSelector.Ow) aK.biome.treeMinDist && (VK = Math.min(VK, aK.biome.treeMinDist), QK = Math.max(QK, aK.biome.treeMinDist));
            this.treePointGen = new aK.d("tree", 6, !0, !1, pK, 300, iK, {
              func: KK => wK.getBiome(KK[0], KK[1]).biome.treeMinDist || QK,
              min: VK,
              max: QK
            }, !1, 2)
          }
          getTreesForChunk(KK, wK, iK, pK, aK, VK, WK) {
            const UK = [];
            for (let vK = KK - this.maxTreeRadius; vK < KK + this.TU + this.maxTreeRadius; vK++)
              for (let KK = wK - this.maxTreeRadius; KK < wK + this.TU + this.maxTreeRadius; KK++) {
                if (!this.treePointGen.isPoint(vK, KK)) continue;
                const wK = pK.biome(vK, KK);
                if (null !== wK.treeMinDist) {
                  if (wK.getTotalTreeChance() <= 0 && console.error("Biome", wK, "has 0 total tree chance"), iK.getOrGenerate(vK, KK, AK.h.WaterHeight) !== XK.p) continue;
                  const pK = iK.getOrGenerate(vK, KK, AK.h.GroundHeight);
                  if (PK.isInCave(vK, pK, KK, aK)) continue;
                  if (fi.isWithinPrefabClearing(vK, KK, VK)) continue;
                  if (BK.e.isNearFixedPointPrefab(vK, KK, WK)) continue;
                  const sK = new QK.j(`${vK}${KK}${this.seed}treeHeight`),
                    jK = Gi.getTreeTypeFromBiome(wK, sK);
                  let {
                    height: tK,
                    vineDir: RK
                  } = this.getRandTreeInfo(sK, jK);
                  if (jK === rK.s.FallenLog) {
                    RK = sK.next() < .5 ? 0 : 1;
                    for (let wK = -1; wK < tK - 1; wK++) {
                      if (iK.getOrGenerate(0 === RK ? vK + wK : vK, 0 === RK ? KK : KK + wK, AK.h.GroundHeight) !== pK) {
                        tK = 1;
                        break
                      }
                    }
                  }
                  UK.push({
                    treeX: vK,
                    treeZ: KK,
                    trunkBase: pK + 1,
                    height: tK,
                    vineDir: RK,
                    treeType: jK
                  })
                }
              }
            return UK
          }
          getRandTreeInfo(KK, wK) {
            var iK, pK;
            const aK = this.treeInfos[wK],
              AK = null !== (iK = aK.minHeight) && void 0 !== iK ? iK : this.minTreeHeight,
              XK = null !== (pK = aK.maxHeight) && void 0 !== pK ? pK : this.maxTreeHeight;
            return {
              height: Math.floor(KK.next() * (XK - AK)) + AK,
              vineDir: KK.next() < aK.vineProbability ? Math.floor(4 * KK.next()) : -1
            }
          }
          static getTreeTypeFromBiome(KK, wK) {
            const iK = Math.floor(wK.next() * KK.getTotalTreeChance());
            let pK = 0,
              aK = 0;
            for (; pK <= iK;) pK += KK.treeChances[aK].chance, aK++;
            return KK.treeChances[aK - 1].treeType
          }
          addTreesToChunk(KK, wK, iK, pK, aK) {
            for (const AK of aK) {
              const aK = new QK.j(`${AK.treeX}|${AK.treeZ}|${AK.trunkBase}|tree`);
              if (AK.treeType === rK.s.Dead || AK.treeType === rK.s.FallenLog) {
                this.addDeadTreeToChunk(KK, wK, iK, pK, AK, aK);
                continue
              }
              const XK = this.addTreeCanopyToChunk(KK, wK, iK, pK, AK, aK);
              this.addTreeTrunkToChunk(KK, wK, iK, pK, AK, XK)
            }
          }
          addDeadTreeToChunk(KK, wK, iK, pK, aK, AK) {
            const XK = this.deadWoodIds[Math.floor(AK.next() * this.deadWoodIds.length)],
              {
                treeX: VK,
                treeZ: QK,
                trunkBase: WK,
                height: UK
              } = aK,
              vK = (aK, AK, VK) => {
                aK >= wK && aK < wK + this.TU && AK >= iK && AK < iK + this.TU && VK >= pK && VK < pK + this.TU && KK.set(aK - wK, AK - iK, VK - pK, XK)
              };
            if (aK.treeType === rK.s.FallenLog) {
              if (UK <= 1) return void vK(VK, WK, QK);
              for (let KK = -1; KK < UK - 1; KK++) vK(0 === aK.vineDir ? VK + KK : VK, WK, 0 === aK.vineDir ? QK : QK + KK);
              return
            }
            for (let rK = WK; rK < WK + UK; rK++) vK(VK, rK, QK);
            const sK = UK <= 3 ? 1 : 1 + Math.floor(3 * AK.next()),
              jK = WK + (UK >> 1);
            for (let rK = 0; rK < sK; rK++) {
              const KK = jK + Math.floor(AK.next() * (WK + UK - jK)),
                wK = Math.floor(4 * AK.next()),
                iK = 0 === wK ? 1 : 1 === wK ? -1 : 0,
                pK = 2 === wK ? 1 : 3 === wK ? -1 : 0;
              vK(VK + iK, KK, QK + pK), AK.next() < .5 && vK(VK + 2 * iK, KK + (AK.next() < .6 ? 1 : 0), QK + 2 * pK)
            }
            AK.next() < .35 && vK(VK, WK + UK, QK)
          }
          addTreeCanopyToChunk(KK, wK, iK, pK, aK, AK) {
            const XK = aK.treeX,
              VK = aK.treeZ,
              rK = aK.trunkBase,
              QK = rK + aK.height - 1,
              WK = this.treeInfos[aK.treeType],
              UK = this.canopyInfos[WK.canopyType],
              vK = rK + aK.height + UK.canopyBottomOffset,
              sK = rK + aK.height + UK.canopyTopOffset,
              jK = Math.max(vK, iK),
              tK = Math.min(sK, iK + this.TU - 1);
            if (tK < jK) return vK;
            const RK = Math.max(XK - UK.radius, wK),
              cK = Math.min(XK + UK.radius, wK + this.TU - 1);
            if (RK > cK) return vK;
            const PK = Math.max(VK - UK.radius, pK),
              uK = Math.min(VK + UK.radius, pK + this.TU - 1);
            if (PK > uK) return vK;
            const YK = WK.canopyLeavesId,
              qK = WK.canopyLeavesWithDropId;
            return WK.canopyType === zi.FRILLED ? this.addFrilledCanopyToChunk(KK, wK, iK, pK, XK, VK, RK, cK, PK, uK, QK, YK, qK, jK, tK, sK, UK.canopyLevelToGenerationSchema, AK) : WK.canopyType === zi.TALL || WK.canopyType === zi.DROOPY ? this.addTallOrDroopyCanopyToChunk(KK, wK, iK, pK, XK, VK, RK, cK, PK, uK, QK, YK, qK, jK, tK, sK, UK.canopyLevelToGenerationSchema, AK) : WK.canopyType === zi.FLAT ? this.addFlatCanopyToChunk(KK, wK, iK, pK, XK, VK, RK, cK, PK, uK, QK, YK, qK, jK, tK, sK, UK.canopyLevelToGenerationSchema, AK) : this.addStandardCanopyToChunk(KK, wK, iK, pK, XK, VK, RK, cK, PK, uK, QK, YK, qK, jK, tK, sK, UK.canopyLevelToGenerationSchema, AK), vK
          }
          addStandardCanopyToChunk(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, cK) {
            for (let PK = XK; PK <= VK; PK++) {
              const XK = PK - aK;
              for (let aK = sK; aK <= jK; aK++) {
                let VK;
                VK = aK === tK ? Si.TOP : aK === tK - 1 ? Si.MIDDLE : Si.BOTTOM;
                const sK = RK[VK];
                for (let jK = rK; jK <= QK; jK++) {
                  const VK = jK - AK;
                  this.applyCanopyGenerationSchema(KK, wK, iK, pK, PK, aK, jK, WK, UK, vK, XK, VK, sK, cK)
                }
              }
            }
          }
          addFrilledCanopyToChunk(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, cK) {
            const PK = cK.next() < .7;
            for (let uK = XK; uK <= VK; uK++) {
              const XK = uK - aK;
              for (let aK = sK; aK <= jK; aK++) {
                const VK = tK - aK;
                let sK;
                if (0 === VK) sK = Si.TOP;
                else if (2 === VK) {
                  if (!PK) continue;
                  sK = Si.LOWER_MIDDLE
                } else sK = 4 === VK ? Si.BOTTOM : Si.UPPER_MIDDLE;
                const jK = RK[sK];
                for (let tK = rK; tK <= QK; tK++) {
                  const VK = tK - AK;
                  this.applyCanopyGenerationSchema(KK, wK, iK, pK, uK, aK, tK, WK, UK, vK, XK, VK, jK, cK)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, cK) {
            for (let PK = XK; PK <= VK; PK++) {
              const XK = PK - aK;
              for (let aK = sK; aK <= jK; aK++) {
                let VK;
                VK = aK === tK ? Si.TOP : aK === tK - 1 ? Si.UPPER_MIDDLE : aK === tK - 2 ? Si.LOWER_MIDDLE : Si.BOTTOM;
                const sK = RK[VK];
                for (let jK = rK; jK <= QK; jK++) {
                  const VK = jK - AK;
                  this.applyCanopyGenerationSchema(KK, wK, iK, pK, PK, aK, jK, WK, UK, vK, XK, VK, sK, cK)
                }
              }
            }
          }
          addFlatCanopyToChunk(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, cK) {
            for (let PK = XK; PK <= VK; PK++) {
              const XK = PK - aK;
              for (let aK = sK; aK <= jK; aK++) {
                let VK;
                aK === tK ? VK = Si.TOP : aK === tK - 1 && (VK = Si.UPPER_MIDDLE);
                const sK = RK[VK];
                for (let jK = rK; jK <= QK; jK++) {
                  const VK = jK - AK;
                  this.applyCanopyGenerationSchema(KK, wK, iK, pK, PK, aK, jK, WK, UK, vK, XK, VK, sK, cK)
                }
              }
            }
          }
          applyCanopyGenerationSchema(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, sK) {
            if (AK <= VK && 0 === WK && 0 === UK) return;
            let jK;
            const tK = vK.get(WK, UK);
            if (tK === Ti.ALWAYS) jK = rK;
            else {
              if (tK === Ti.NEVER) return;
              if (tK !== Ti.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${tK}`);
              if (!(sK.next() < .8)) return;
              jK = rK
            }
            null !== QK && sK.next() < 1 / 15 && (jK = QK), KK.set(aK - wK, AK - iK, XK - pK, jK)
          }
          addTreeTrunkToChunk(KK, wK, iK, pK, aK, AK) {
            const XK = wK + this.TU,
              VK = iK + this.TU,
              rK = pK + this.TU,
              QK = aK.treeX,
              WK = aK.trunkBase,
              UK = aK.treeZ,
              vK = this.treeInfos[aK.treeType],
              sK = wK <= QK && QK < XK && pK <= UK && UK < rK,
              jK = iK <= WK && WK < VK,
              tK = Math.max(WK + 1, iK),
              RK = Math.min(WK + aK.height, VK) - 1;
            if (AK = Math.min(AK, VK), sK) {
              jK && KK.set(QK - wK, WK - iK, UK - pK, vK.trunkBaseId);
              for (let aK = tK; aK <= RK; aK++) KK.set(QK - wK, aK - iK, UK - pK, vK.trunkBlockId)
            }
            const cK = aK.vineDir;
            if (-1 === cK) return;
            let PK, uK = 0,
              YK = 0;
            0 === cK ? (uK = -1, PK = this.blockMetadata["Vines|meta|rot4"].id) : 1 === cK ? (YK = 1, PK = this.blockMetadata.Vines.id) : 2 === cK ? (uK = 1, PK = this.blockMetadata["Vines|meta|rot2"].id) : 3 === cK && (YK = -1, PK = this.blockMetadata["Vines|meta|rot3"].id);
            const qK = QK + uK,
              gK = UK + YK;
            if (!(qK < wK || qK >= XK || gK < pK || gK >= rK)) {
              jK && KK.set(qK - wK, WK - iK, gK - pK, PK);
              for (let aK = tK; aK < AK; aK++) KK.set(qK - wK, aK - iK, gK - pK, PK)
            }
          }
          getAllBlocksForTree(KK) {
            const wK = this.TU >> 1,
              iK = KK.treeX - wK,
              pK = KK.trunkBase,
              aK = KK.treeZ - wK,
              AK = [],
              XK = new Ei(AK, iK, pK, aK);
            return this.addTreesToChunk(XK, iK, pK, aK, [KK]), AK
          }
        }
        class Ei {
          constructor(KK, wK, iK, pK) {
            this.treeBlocks = KK, this.startX = wK, this.startY = iK, this.startZ = pK
          }
          set(KK, wK, iK, pK) {
            this.treeBlocks.push({
              x: KK + this.startX,
              y: wK + this.startY,
              z: iK + this.startZ,
              id: pK
            })
          }
        }
        class ki {
          constructor(KK, wK, iK, pK, AK, XK, VK, rK) {
            this.prefabGenerator = pK, this.seed = void 0, this.TU = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = VK, this.TU = KK, this.biomeSelector = wK, this.treeGenerator = iK, this.blockMetadata = AK, this.oreGenerator = XK, this.bedrockId = AK.Bedrock.id, this.stillWaterId = AK.Water.id, this.spanWaterId = rK ? AK["River Water"].id : this.stillWaterId, this.sandId = AK.Sand.id, this.clayId = AK.Clay.id, this.chalkId = AK.Chalk.id, this.grassBlockId = AK["Grass Block"].id, this.dirtId = AK.Dirt.id, this.riverbedFeatureGenerator = new aK.d("clay", 50, !1, !0, VK, 4, KK, null, !0)
          }
          fillChunk(KK, wK, iK, pK, aK) {
            var AK, VK;
            if (iK + this.TU <= XK.s.bedrockLevel) return {
              specialBlocks: []
            };
            const rK = null !== (AK = null === (VK = this.nativeFill) || void 0 === VK ? void 0 : VK.fill(KK, wK, iK, pK, aK)) && void 0 !== AK ? AK : "none";
            if ("object" === typeof rK) return {
              specialBlocks: rK
            };
            "none" === rK && this.fillBaseJs(KK, wK, iK, pK, aK);
            const QK = new HK.c;
            this.fillPrefabsJs(KK, wK, iK, pK, aK.chunkPrefabs, QK), this.fillOverlaysJs(KK, wK, iK, pK, aK), this.fillFixedPointPrefabsJs(KK, wK, iK, pK, aK.fixedPointPrefabsForChunk);
            const WK = [];
            for (const XK of QK) {
              const aK = XK.val;
              if (KK.get(XK.x - wK, XK.y - iK, XK.z - pK) !== aK.getBlockId()) continue;
              const AK = aK.generate(),
                VK = [XK.x, XK.y, XK.z];
              WK.push({
                pos: VK,
                ...AK
              })
            }
            return {
              specialBlocks: WK
            }
          }
          fillBaseJs(KK, wK, iK, pK, aK) {
            const {
              heightmapVals: VK,
              caveHeightmapVals: rK,
              chunkOres: QK,
              biomeInfos: WK,
              caveDecorations: UK,
              surface: vK
            } = aK, sK = vK.minTerrainHeight, jK = vK.maxTerrainHeight;
            if (jK >= iK && sK < iK + this.TU)
              for (let RK = wK; RK < wK + this.TU; RK++)
                for (let aK = pK; aK < pK + this.TU; aK++) {
                  const rK = WK.biomeIds.get(RK, aK),
                    QK = this.biomeSelector.getBiomeFromId(rK),
                    UK = VK.get(RK, aK, AK.h.GroundHeight);
                  if (UK >= iK && UK < iK + this.TU) {
                    const rK = VK.get(RK, aK, AK.h.IsLake) === XK.g ? QK.getDryBedBlock(RK, UK, aK) : QK.getTopsoilBlock(RK, UK, aK);
                    KK.set(RK - wK, UK - iK, aK - pK, rK)
                  }
                }
            if (jK + 1 >= iK && sK - 4 < iK + this.TU)
              for (let XK = wK; XK < wK + this.TU; XK++)
                for (let aK = pK; aK < pK + this.TU; aK++) {
                  const rK = WK.biomeIds.get(XK, aK),
                    QK = this.biomeSelector.getBiomeFromId(rK),
                    UK = VK.get(XK, aK, AK.h.GroundHeight),
                    vK = Math.min(UK, iK + this.TU);
                  for (let AK = Math.max(UK - 4, iK); AK < vK; AK++) KK.set(XK - wK, AK - iK, aK - pK, QK.getLowsoilBlockType(XK, AK, aK, UK))
                }
            const tK = vK.banks;
            for (let AK = 0; AK < tK.length; AK += 3) {
              const wK = tK[AK],
                pK = tK[AK + 1] - iK,
                aK = tK[AK + 2];
              for (let iK = Math.max(pK - 4, 0); iK < Math.min(pK, this.TU); iK++) KK.set(wK, iK, aK, this.dirtId);
              pK >= 0 && pK < this.TU && KK.set(wK, pK, aK, this.grassBlockId)
            }
            if (jK - 4 >= iK) {
              const aK = this.biomeSelector.anyStrata;
              for (let XK = wK; XK < wK + this.TU; XK++)
                for (let rK = pK; rK < pK + this.TU; rK++) {
                  const QK = WK.stoneTypeIds.get(XK, rK),
                    UK = VK.get(XK, rK, AK.h.GroundHeight),
                    vK = Math.min(UK - 4, iK + this.TU),
                    sK = aK ? this.biomeSelector.getBiomeFromId(WK.biomeIds.get(XK, rK)) : null,
                    jK = null !== sK && sK.strataDepth > 0 ? UK - 4 - sK.strataDepth : vK;
                  for (let aK = iK; aK < vK; aK++) {
                    const AK = aK >= jK ? sK.getStrataBlock(XK, aK, rK, UK) : 0;
                    KK.set(XK - wK, aK - iK, rK - pK, 0 !== AK ? AK : QK)
                  }
                }
            }
            if (jK - 4 >= iK && this.oreGenerator.addOresToChunk(KK, wK, iK, pK, 4, VK, QK), jK >= iK && (PK.addCavesToChunk(KK, wK, iK, pK, VK, rK), Yw.addCaveDecorationsToChunk(KK, wK, iK, pK, this.TU, UK)), XK.s.bedrockLevel >= iK && XK.s.bedrockLevel < iK + this.TU)
              for (let AK = wK; AK < wK + this.TU; AK++)
                for (let aK = pK; aK < pK + this.TU; aK++) KK.set(AK - wK, XK.s.bedrockLevel - iK, aK - pK, this.bedrockId);
            this.addSurfaceBlocks(KK, iK, vK.flora)
          }
          fillPrefabsJs(KK, wK, iK, pK, aK, AK) {
            for (const XK of aK) {
              const aK = XK.worldBox,
                VK = Math.min(wK + this.TU - 1, aK.maxX),
                rK = Math.min(iK + this.TU - 1, aK.Uw),
                QK = Math.min(pK + this.TU - 1, aK.maxZ),
                WK = this.prefabGenerator.getDecodedPrefabSchematic(XK.prefab);
              for (let UK = Math.max(wK, aK.minX); UK <= VK; UK++)
                for (let VK = Math.max(iK, aK.Ww); VK <= rK; VK++)
                  for (let rK = Math.max(pK, aK.minZ); rK <= QK; rK++) {
                    const aK = this.prefabGenerator.getBlockFromPrefabAtPoint(UK, VK, rK, XK, WK, AK);
                    0 !== aK && KK.set(UK - wK, VK - iK, rK - pK, aK === Wi.GUARANTEED_AIR ? 0 : aK)
                  }
            }
          }
          fillOverlaysJs(KK, wK, iK, aK, VK) {
            const {
              heightmapVals: rK,
              treesForChunk: WK,
              biomeInfos: UK,
              surface: vK
            } = VK, sK = vK.minTerrainHeight, jK = vK.maxTerrainHeight, tK = vK.hasWater;
            jK + this.treeGenerator.maxTreeHeight >= iK && this.treeGenerator.addTreesToChunk(KK, wK, iK, aK, WK);
            const RK = vK.water;
            for (let pK = 0; pK < RK.length; pK += 5) {
              const wK = RK[pK],
                aK = RK[pK + 1],
                AK = RK[pK + 2] - iK,
                XK = RK[pK + 3] - iK;
              for (let iK = Math.max(AK, 0); iK < Math.min(XK, this.TU); iK++) KK.set(wK, iK, aK, this.spanWaterId);
              if (XK >= 0 && XK < this.TU) {
                const iK = RK[pK + 4];
                KK.set(wK, XK, aK, iK === this.stillWaterId ? this.spanWaterId : iK)
              }
            }
            let cK, PK, uK;
            if (this.addSurfaceBlocks(KK, iK, vK.lilyPads), tK && jK >= iK && sK < iK + this.TU)
              for (let YK = wK; YK < wK + this.TU; YK++)
                for (let VK = aK; VK < aK + this.TU; VK++) {
                  const WK = rK.get(YK, VK, AK.h.WaterHeight),
                    vK = rK.get(YK, VK, AK.h.GroundHeight);
                  if (WK !== XK.p && vK >= iK && vK < iK + this.TU)
                    if (WK === vK) KK.set(YK - wK, vK - iK, VK - aK, this.sandId);
                    else {
                      const AK = this.riverbedFeatureGenerator.getClosestPoint(YK, VK);
                      if ((0, pK.I)(AK, YK, VK) < 100) cK === AK[0] && PK === AK[1] || (cK = AK[0], PK = AK[1], uK = new QK.j(`${this.seed}${cK}${PK}`).next() < .3 ? this.chalkId : this.clayId), KK.set(YK - wK, vK - iK, VK - aK, uK), vK - 1 >= iK && KK.set(YK - wK, vK - 1 - iK, VK - aK, uK), vK - 2 >= iK && KK.set(YK - wK, vK - 2 - iK, VK - aK, uK);
                      else {
                        const pK = UK.biomeIds.get(YK, VK),
                          AK = this.biomeSelector.getBiomeFromId(pK);
                        KK.set(YK - wK, vK - iK, VK - aK, AK.getLowsoilBlockType(YK, vK, VK, vK))
                      }
                    }
                }
          }
          fillFixedPointPrefabsJs(KK, wK, iK, pK, aK) {
            for (const AK of aK) {
              const aK = BK.e.getDecodedPrefabSchematic(AK.schematic);
              for (let XK = wK; XK < wK + this.TU; XK++)
                for (let VK = iK; VK < iK + this.TU; VK++)
                  for (let rK = pK; rK < pK + this.TU; rK++) {
                    const QK = BK.e.getBlockFromFixedPointPrefab(XK, VK, rK, AK, aK);
                    0 !== QK && KK.set(XK - wK, VK - iK, rK - pK, QK)
                  }
            }
          }
          addSurfaceBlocks(KK, wK, iK) {
            for (let pK = 0; pK < iK.length; pK += 4) {
              const aK = iK[pK + 1] - wK;
              aK >= 0 && aK < this.TU && KK.set(iK[pK], aK, iK[pK + 2], iK[pK + 3])
            }
          }
        }
        var li = iK(66977);
        class ni {
          constructor(KK) {
            this.closest = KK
          }
          biome(KK, wK) {
            return this.closest.getOrGenerate(KK, wK)[0].biome
          }
          biomeId(KK, wK) {
            return this.closest.getOrGenerate(KK, wK)[0].biomeId
          }
          stoneTypeId(KK, wK) {
            return this.closest.getOrGenerate(KK, wK)[0].biomeModifiers.stoneTypeId
          }
        }
        class Bi {
          constructor(KK, wK, iK, pK, aK) {
            this.native = KK, this.chunkX = wK, this.chunkZ = iK, this.fixed = pK, this.caveFree = aK, this.columns = []
          }
          get(KK, wK) {
            const iK = this.columns[KK] ??= [];
            let pK = iK[wK];
            if (void 0 === pK) {
              const aK = this.native.column(this.chunkX, this.chunkZ, KK, wK, this.fixed, this.caveFree);
              pK = null === aK ? null : Float64Array.from(aK), iK[wK] = pK
            }
            return pK
          }
        }
        const Kp = AK.h.NumFields,
          wp = AK.h.NumFields + 1;
        class ip {
          constructor(KK, wK) {
            this.outer = KK, this.makeJs = wK, this.js = null
          }
          generateAndSet(KK, wK, iK) {
            const pK = this.outer.get(KK, wK);
            if (null === pK) return this.js ??= this.makeJs(), void this.js.generateAndSet(KK, wK, iK);
            iK.set(KK, wK, AK.h.GroundHeight, pK[AK.h.GroundHeight]), iK.set(KK, wK, AK.h.WaterHeight, pK[AK.h.WaterHeight]), iK.set(KK, wK, AK.h.CavesAllowedBelowY, pK[AK.h.CavesAllowedBelowY]), iK.set(KK, wK, AK.h.IsLake, pK[AK.h.IsLake])
          }
        }
        class pp {
          constructor(KK, wK, iK, pK, aK, AK, XK, VK) {
            this.biomeSelector = KK, this.chunkX = wK, this.chunkZ = iK, this.TU = pK, this.biomeIds = aK, this.stoneIds = AK, this.outer = XK, this.js = VK
          }
          inner(KK, wK) {
            return KK >= this.chunkX && KK < this.chunkX + this.TU && wK >= this.chunkZ && wK < this.chunkZ + this.TU
          }
          biome(KK, wK) {
            if (this.inner(KK, wK)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(KK, wK));
            const iK = this.outer.get(KK, wK);
            return null === iK ? this.js.getOrGenerate(KK, wK)[0].biome : this.biomeSelector.getBiomeFromId(iK[Kp])
          }
          biomeId(KK, wK) {
            if (this.inner(KK, wK)) return this.biomeIds.get(KK, wK);
            const iK = this.outer.get(KK, wK);
            return null === iK ? this.js.getOrGenerate(KK, wK)[0].biomeId : iK[Kp]
          }
          stoneTypeId(KK, wK) {
            if (this.inner(KK, wK)) return this.stoneIds.get(KK, wK);
            const iK = this.outer.get(KK, wK);
            return null === iK ? this.js.getOrGenerate(KK, wK)[0].biomeModifiers.stoneTypeId : iK[wp]
          }
        }
        class ap {
          constructor(KK, wK) {
            this.native = KK, this.parts = wK
          }
          make(KK, wK) {
            const {
              parts: iK
            } = this, aK = iK.fixedPointPrefabTracker.fixedPointPrefabsForChunk(KK, wK);
            if (aK.length > vK.y) return null;
            const XK = iK.caveFreeCentre(KK, wK),
              VK = this.native.chunk(KK, wK, aK, XK);
            if (null === VK) return null;
            const rK = VK.heightmap.slice(),
              QK = new pK.f(iK.TU, [KK, wK], VK.biomeIds.slice()),
              WK = new pK.f(iK.TU, [KK, wK], VK.stoneIds.slice()),
              UK = null === VK.Rw ? null : VK.Rw.slice(),
              sK = (this.native.hasSurface ? vK.I : 0) | (null === this.native.placement ? 0 : vK.G & this.native.placement.stages),
              jK = null !== UK && 0 !== sK ? this.native.surface(KK, wK, sK) : null,
              {
                nearestFixedPrefabInfoForChunk: tK,
                fixedPointPrefabsForChunk: RK
              } = iK.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(KK, wK),
              cK = new Bi(this.native, KK, wK, aK, XK),
              PK = new pK.p(iK.biomeSelector),
              uK = new ip(cK, (() => iK.heightmapGenerator(PK, tK, XK))),
              YK = pK.r.fromInner(rK, iK.TU, [KK, wK], AK.h.NumFields, uK),
              qK = null === UK ? iK.caveGenerator.getCaveHeightmapVals(KK, wK, YK) : iK.caveGenerator.getCaveHeightmapValsFromInner(KK, wK, YK, UK);
            return {
              mainBiomes: new pp(iK.biomeSelector, KK, wK, iK.TU, QK, WK, cK, PK),
              nearestFixedPrefabInfoForChunk: tK,
              fixedPointPrefabsForChunk: RK,
              heightmapVals: YK,
              caveHeightmapVals: qK,
              biomeInfos: () => ({
                biomeIds: QK,
                stoneTypeIds: WK
              }),
              native: jK
            }
          }
        }

        function Ap(KK) {
          for (const wK in KK)
            if (null === (0, Kw.d)(KK[wK])) return null;
          return KK
        }

        function Xp(KK, wK) {
          if (null === wK && KK.carveGround !== Fw.g.prototype.carveGround) return null;
          let iK = null;
          if (null !== wK) {
            const pK = (0, Iw.i)(KK, wK);
            iK = null === pK ? null : {
              kind: "wasteland",
              tables: pK
            }
          } else if (KK.getHeightmapVal === Fw.g.prototype.getHeightmapVal) {
            const wK = (0, Kw.g)(KK._heightmapSimplex);
            iK = null === wK ? null : {
              kind: "octaves",
              octaves: wK
            }
          } else if (KK instanceof Fw.Y && KK.getHeightmapVal === Fw.Y.prototype.getHeightmapVal) {
            const wK = (0, Kw.d)(KK.ridgedNoiseAmplitude),
              pK = (0, Kw.g)(KK.ridgedNoiseOctave1),
              aK = (0, Kw.g)(KK.ridgedNoiseOctave2),
              AK = (0, Kw.g)(KK.nonRidgedNoise);
            null !== wK && null !== pK && null !== aK && null !== AK && (iK = {
              kind: "snowyMountains",
              ridgedAmplitude: wK,
              ridged1: pK,
              ridged2: aK,
              nonRidged: AK
            })
          }
          const pK = (0, Kw.d)(KK.offsettedHeight),
            aK = (0, Kw.d)(KK.minDistanceFromOrigin),
            AK = (0, Kw.d)(KK.waterKept);
          return null === iK || null === pK || null === aK || null === AK ? null : {
            height: iK,
            offsettedHeight: pK,
            hasScatteredLakes: Boolean(KK.hasScatteredLakes),
            minDistanceFromOrigin: aK,
            waterKept: AK
          }
        }

        function Vp(KK) {
          const {
            biomeSelector: wK,
            noWaterHeightmapGenerator: iK,
            waterBodyGenerator: pK
          } = KK;
          if (32 !== KK.TU || wK.constructor !== ww.b || 32 !== wK.TU || iK.getNoWaterHeightmapVal !== li.f.prototype.getNoWaterHeightmapVal || "string" !== typeof wK.seed) return null;
          const aK = [],
            AK = [],
            XK = [];
          let VK = null;
          const rK = wK.Ow;
          for (let PK = 0; PK < rK.length; PK++) {
            const {
              biome: KK,
              altBiome: iK,
              ow: pK,
              stoneFrequencies: QK
            } = rK[PK];
            let WK = aK.indexOf(KK);
            if (-1 === WK) {
              const wK = KK.wastelandTables(),
                iK = Xp(KK, wK);
              if (null === iK) return null;
              if (null !== wK) {
                if (null !== VK && VK !== wK.shared) return null;
                VK = wK.shared
              }
              WK = aK.length, aK.push(KK), AK.push(iK)
            }
            let UK = -1;
            if (null !== iK && (UK = rK.findIndex((KK => KK.biome === iK)), -1 === UK)) return null;
            const vK = (0, Kw.d)(wK.biomeFrequencies[PK]),
              sK = (0, Kw.d)(rK[PK].stonesTotalFrequency),
              jK = pK.map((KK => {
                let {
                  stoneId: wK
                } = KK;
                return (0, Kw.d)(wK)
              })),
              tK = QK.map(Kw.d);
            if (null === vK || null === sK || jK.length !== tK.length || [...jK, ...tK].some((KK => null === KK))) return null;
            XK.push({
              biome: WK,
              frequency: vK,
              altEntry: UK,
              stoneIds: jK,
              stoneFrequencies: tK,
              stonesTotalFrequency: sK
            })
          }
          const QK = null === VK ? null : (0, Iw.l)(VK, wK.blockMetadata),
            WK = (0, Kw.h)(wK.biomePointGen),
            UK = (0, Kw.g)(wK.biomeOffsetSimplex),
            vK = (0, Kw.g)(iK.globalHeightmap),
            sK = (0, Kw.g)(KK.heightmapPerturb),
            jK = function(KK) {
              const wK = (0, Kw.g)(KK.lakeRadiusNoiseModifier),
                iK = Ap({
                  gridSize: KK.gridSize,
                  cellCenterMaxOffset: KK.cellCenterMaxOffset,
                  riverMaxWidth: KK.maxRiverSettings.width,
                  riverMaxWidthAtFlux: KK.maxRiverSettings.atFlux,
                  lakeMinRadius: KK.lakeSettings.minRadius,
                  lakeMaxRadius: KK.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: KK.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: KK.lakeSettings.noLakeFluxCutoff,
                  widthOffset: KK.widthOffset,
                  needOutsideWaterDist: KK.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: KK.lakeRadiusNoiseAmplitude
                });
              if (KK.constructor !== Sw || null === wK || "string" !== typeof KK.seed || null === iK) return null;
              const {
                lakeRadiusNoiseAmplitude: pK,
                ...aK
              } = iK;
              return {
                seed: KK.seed,
                ...aK,
                lakeRadiusNoise: wK,
                lakeRadiusNoiseAmplitude: pK
              }
            }(pK),
            tK = function(KK) {
              const wK = (0, Kw.h)(KK.pointGenerator),
                iK = (0, Kw.g)(KK.lakeRadiusNoiseModifier),
                pK = Ap({
                  minRadius: KK.minRadius,
                  maxRadius: KK.maxRadius,
                  minGapFromHydrologyWater: KK.minGapFromHydrologyWater,
                  needOutsideWaterDist: KK.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: KK.lakeRadiusNoiseAmplitude
                });
              if (KK.constructor !== xw || null === wK || null === iK || "string" !== typeof KK.seed || null === pK) return null;
              const {
                lakeRadiusNoiseAmplitude: aK,
                ...AK
              } = pK;
              return {
                seed: KK.seed,
                points: wK,
                ...AK,
                lakeRadiusNoise: iK,
                lakeRadiusNoiseAmplitude: aK
              }
            }(pK.scatteredLakes),
            RK = (0, Kw.d)(wK.biomesTotalFrequency),
            cK = (0, Kw.d)(wK.biomeOffsetBound);
          return null === WK || null === UK || null === vK || null === sK || null === jK || null === tK || null === RK || null === cK || null !== VK && null === QK ? null : {
            seed: wK.seed,
            Ow: AK,
            entries: XK,
            biomesTotalFrequency: RK,
            biomePoints: WK,
            biomeOffset: UK,
            biomeOffsetBound: cK,
            globalOffset: vK,
            perturb: sK,
            tw: Boolean(pK.tw),
            water: jK,
            scatteredLakes: tK,
            wasteland: QK
          }
        }
        const rp = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
          Qp = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];

        function Wp(KK) {
          const {
            seed: wK,
            spanWaterId: iK,
            stillWaterId: pK,
            sandId: aK,
            clayId: AK,
            chalkId: XK
          } = KK, VK = function(KK) {
            const wK = KK;
            if (!Jw(KK, Gi, Qp) || wK.TU !== bw || !Array.isArray(wK.deadWoodIds)) return null;
            const iK = [];
            for (let XK = 0; XK < 5; XK++) {
              const KK = wK.canopyInfos[XK];
              if (void 0 === KK) return null;
              const {
                canopyBottomOffset: aK,
                canopyTopOffset: AK,
                radius: VK,
                canopyLevelToGenerationSchema: rK
              } = KK;
              if (![VK, aK, AK].every(Number.isInteger)) return null;
              const QK = [];
              for (let wK = 0; wK < 5; wK++) {
                var pK;
                const KK = null !== (pK = rK[wK]) && void 0 !== pK ? pK : null,
                  iK = [];
                if (null !== KK)
                  for (let wK = -VK; wK <= VK; wK++)
                    for (let pK = -VK; pK <= VK; pK++) iK.push(KK.get(wK, pK));
                QK.push(null === KK ? null : iK)
              }
              iK.push({
                bottomOffset: aK,
                topOffset: AK,
                radius: VK,
                levels: QK
              })
            }
            const aK = [];
            for (const XK of Object.keys(wK.treeInfos)) {
              const {
                trunkBlockId: KK,
                trunkBaseId: pK,
                canopyLeavesId: AK,
                canopyLeavesWithDropId: VK,
                canopyType: rK
              } = wK.treeInfos[XK], QK = Number(XK);
              if (!Number.isInteger(QK) || QK < 0 || QK > 255 || !iK[rK] || void 0 === VK) return null;
              for (; aK.length <= QK;) aK.push(null);
              aK[QK] = {
                trunk: Dw(KK),
                trunkBase: Dw(pK),
                leaves: Dw(AK),
                leavesWithDrop: null === VK ? null : Dw(VK),
                canopy: rK
              }
            }
            const AK = [];
            for (const XK of rp) {
              const KK = wK.blockMetadata[XK];
              if (void 0 === KK || null === KK) return null;
              AK.push(Dw(KK.id))
            }
            return {
              maxHeight: KK.maxTreeHeight,
              types: aK,
              canopies: iK,
              dead: rK.s.Dead,
              fallenLog: rK.s.FallenLog,
              deadWoods: wK.deadWoodIds.map(Dw),
              vines: AK
            }
          }(KK.treeGenerator), QK = dw(KK.riverbedFeatureGenerator);
          return null !== VK && null !== QK && Jw(KK, ki, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && Jw(KK.prefabGenerator, fi, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof wK && (0 | pK) === pK ? {
            trees: VK,
            seed: wK,
            riverbed: QK,
            spanWater: Dw(iK),
            stillWater: pK,
            sand: Dw(aK),
            clay: Dw(AK),
            chalk: Dw(XK)
          } : null
        }
        const Up = new WeakMap;

        function vp(KK, wK, iK) {
          let pK = Up.get(KK);
          void 0 === pK && (pK = new WeakMap, Up.set(KK, pK));
          let aK = pK.get(iK);
          return void 0 === aK && (aK = new vK.c(KK, (() => {
            const KK = function(KK) {
                const {
                  dimensions: wK
                } = KK, iK = [], pK = [];
                let aK = 0;
                for (let XK = 0; XK < wK.x; XK += rK.y)
                  for (let AK = 0; AK < wK.y; AK += rK.y)
                    for (let VK = 0; VK < wK.z; VK += rK.y) {
                      const wK = KK.getRLEChunk((0, rK.S)(XK), (0, rK.S)(AK), (0, rK.S)(VK));
                      if (!(wK instanceof Uint8Array)) return null;
                      iK.push(wK), aK += wK.length, pK.push(aK)
                    }
                const AK = new Uint8Array(aK);
                return iK.forEach(((KK, wK) => {
                  AK.set(KK, pK[wK] - KK.length)
                })), {
                  bytes: AK,
                  ends: Uint32Array.from(pK)
                }
              }(iK),
              {
                x: pK,
                y: aK,
                z: AK
              } = iK.dimensions;
            return null === KK ? -1 : wK.addSchematic(pK, aK, AK, KK.bytes, KK.ends)
          })), pK.set(iK, aK)), aK.idNow()
        }
        const sp = new Uint16Array(0),
          jp = "fixed",
          tp = new WeakMap;

        function Rp(KK, wK) {
          let iK = tp.get(KK);
          void 0 === iK && (iK = new Map, tp.set(KK, iK));
          const pK = wK.join();
          let aK = iK.get(pK);
          return void 0 === aK && (aK = new WeakMap, iK.set(pK, aK)), aK
        }
        class cp {
          constructor(KK, wK, iK) {
            var pK;
            this.methods = wK, this.prefabGenerator = iK, this.shared = null, this.backend = void 0, this.backend = null !== (pK = KK.prefabOwner) && void 0 !== pK ? pK : KK
          }
          lookIndex(KK, wK) {
            if (null === this.shared) {
              const KK = Uint16Array.from(this.prefabGenerator.specialBlockIds());
              this.shared = {
                special: KK,
                looks: Rp(this.backend, KK)
              }
            }
            const {
              shared: iK
            } = this;
            let pK = iK.looks.get(KK);
            void 0 === pK && (pK = new Map, iK.looks.set(KK, pK));
            let aK = pK.get(wK);
            if (void 0 === aK) {
              const {
                backend: AK,
                methods: XK
              } = this, VK = wK === jp ? sp : iK.special, rK = wK === jp || null === wK ? sp : wK;
              aK = new vK.c(AK, (() => {
                const wK = vp(AK, XK, KK);
                return -1 === wK ? -1 : XK.addLook(wK, VK, rK)
              })), pK.set(wK, aK)
            }
            return aK.idNow()
          }
          columnValues(KK, wK, iK, pK) {
            const aK = [],
              AK = (iK, pK, aK, AK) => iK < KK + bw && pK >= KK && aK < wK + bw && AK >= wK;
            for (const VK of iK) {
              const {
                prefab: KK,
                worldBox: wK,
                blockIdMapping: iK,
                chestLocationToQuality: pK,
                spawnerBlockLocationToBlockId: XK
              } = VK;
              if (!AK(wK.minX, wK.maxX, wK.minZ, wK.maxZ)) continue;
              const {
                x: rK,
                y: QK,
                z: WK
              } = KK.schematic.dimensions, UK = this.lookIndex(KK.schematic, iK);
              if (-1 === UK || rK !== KK.dimensionX || QK !== KK.dimensionY || WK !== KK.dimensionZ) return null;
              const vK = (VK.shouldSwapXZ ? 1 : 0) | (null === VK.xRotationOffset ? 0 : 2) | (null === VK.zRotationOffset ? 0 : 4);
              aK.push(UK, wK.minX, wK.Ww, wK.minZ, vK, pK.getNumItems(), XK.getNumItems()), pK.forEachUnordered(((KK, wK, iK, pK) => {
                aK.push(KK, wK, iK, pK)
              }));
              let sK = !1;
              if (XK.forEachUnordered(((KK, wK, pK, AK) => {
                  var XK;
                  const VK = null !== (XK = null === iK || void 0 === iK ? void 0 : iK[AK]) && void 0 !== XK ? XK : AK;
                  sK ||= this.prefabGenerator.isLootChest(VK), aK.push(KK, wK, pK, VK)
                })), sK) return null
            }
            for (const {
                schematic: VK,
                bottomLeftX: rK,
                bottomLeftZ: QK,
                floorY: WK,
                topRightX: UK,
                topRightZ: vK
              }
              of pK) {
              if (!AK(rK, UK, QK, vK)) continue;
              const KK = this.lookIndex(VK, jp);
              if (-1 === KK) return null;
              aK.push(KK, rK, WK, QK, 8, 0, 0)
            }
            const XK = Int32Array.from(aK);
            return XK.every(((KK, wK) => KK === aK[wK])) ? XK : null
          }
        }
        const Pp = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function Yp(KK) {
          if (!(KK instanceof Fw.g)) return null;
          if ((0, Iw.h)(KK)) return {
            wasteland: !0
          };
          const wK = Fw.g.prototype;
          if (Pp.every((iK => KK[iK] === wK[iK]))) return {
            snowy: !1,
            topsoil: Dw(KK.topsoilBlockType),
            lowsoil: Dw(KK.lowsoilBlockType)
          };
          const iK = Fw.Y.prototype;
          if (KK.getTopsoilBlock !== iK.getTopsoilBlock || KK.getLowsoilBlockType !== iK.getLowsoilBlockType || KK.getDryBedBlock !== wK.getDryBedBlock || KK.getStrataBlock !== wK.getStrataBlock) return null;
          const pK = [];
          for (const WK of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var aK;
            const wK = null === (aK = KK.blockMetadata) || void 0 === aK ? void 0 : aK[WK];
            if (void 0 === wK || null === wK) return null;
            pK.push(Dw(wK.id))
          }
          const [AK, XK, VK, rK, QK] = pK;
          return {
            snowy: !0,
            snow: AK,
            stone: XK,
            grass: VK,
            rockyDirt: rK,
            dirt: QK
          }
        }

        function qp(KK, wK, iK) {
          return (0 | KK) === KK && (0 | wK) === wK && (0 | iK) === iK
        }
        class gp {
          constructor(KK, wK, iK, pK, aK) {
            this.methods = wK, this.tables = iK, this.prefabGenerator = pK, this.caveFreeCentre = aK, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === iK.spec.overlays ? null : new cp(KK, wK, pK), this.isWasteland = iK.spec.Ow.some((KK => "wasteland" in KK)), this.registration = new vK.c(KK, (() => wK.addFill(iK.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          get isWhole() {
            return null !== this.prefabs
          }
          prefabValues(KK, wK, iK, pK) {
            var aK, AK;
            return null !== (aK = null === (AK = this.prefabs) || void 0 === AK ? void 0 : AK.columnValues(KK, wK, iK, pK)) && void 0 !== aK ? aK : null
          }
          out() {
            return this.methods.fillOut()
          }
          fill(KK, wK, iK, pK, aK) {
            var AK;
            const XK = KK.data;
            if (this.isWasteland || !(XK instanceof Uint16Array) || 32768 !== XK.length || 0 !== KK.offset || 1024 !== KK.stride[0] || 32 !== KK.stride[1] || 1 !== KK.stride[2] || !qp(wK, iK, pK)) return "none";
            const {
              methods: VK
            } = this, rK = this.registration.idNow(), QK = this.caveFreeCentre(wK, pK);
            let WK = VK.fillChunk(rK, wK, iK, pK, QK);
            if (WK === vK.u) {
              const KK = this.prefabValues(wK, pK, aK.chunkPrefabs, aK.fixedPointPrefabsForChunk),
                AK = function(KK, wK, iK, pK, aK) {
                  var AK, XK;
                  const {
                    heightmapVals: VK,
                    biomeInfos: rK,
                    caveHeightmapVals: QK,
                    chunkOres: WK,
                    caveDecorations: UK,
                    surface: vK,
                    treesForChunk: sK
                  } = pK;
                  if (16 !== QK.numCaveTypes || QK.TU !== bw || QK.caveTypeToBlockIds !== KK.caveTypeToBlockIds || QK.caveTypePrioritization !== KK.caveTypePrioritization || !(WK instanceof Int32Array) || !(vK.banks instanceof Int32Array) || !(vK.flora instanceof Int32Array) || !(vK.water instanceof Int32Array) || !(vK.lilyPads instanceof Int32Array)) return null;
                  const jK = null !== (AK = null === (XK = VK.int16DataAt) || void 0 === XK ? void 0 : XK.call(VK, wK, iK)) && void 0 !== AK ? AK : null,
                    tK = rK.biomeIds.int16DataAt(wK, iK),
                    RK = rK.stoneTypeIds.int16DataAt(wK, iK),
                    cK = QK.int16DataAt(wK, iK);
                  if (null === jK || null === tK || null === RK || null === cK) return null;
                  const PK = new Float64Array(4 * UK.length);
                  UK.forEach(((KK, wK) => {
                    PK[4 * wK] = KK.x, PK[4 * wK + 1] = KK.y, PK[4 * wK + 2] = KK.z, PK[4 * wK + 3] = KK.jr
                  }));
                  const uK = null === aK ? [] : sK,
                    YK = new Int32Array(6 * uK.length);
                  let qK = 0;
                  for (const {
                      treeX: gK,
                      treeZ: IK,
                      trunkBase: LK,
                      height: HK,
                      vineDir: hK,
                      treeType: NK
                    }
                    of uK)
                    for (const KK of [gK, IK, LK, HK, hK, NK])
                      if (YK[qK] = KK, YK[qK++] !== KK) return null;
                  return {
                    heightmap: jK,
                    biomeIds: tK,
                    stoneIds: RK,
                    Rw: cK,
                    Zw: WK,
                    Yw: PK,
                    banks: vK.banks,
                    flora: vK.flora,
                    trees: YK,
                    water: vK.water,
                    lilyPads: vK.lilyPads,
                    hasWater: vK.hasWater,
                    prefabs: aK,
                    minTerrainHeight: vK.minTerrainHeight,
                    maxTerrainHeight: vK.maxTerrainHeight
                  }
                }(this.tables, wK, pK, aK, KK);
              if (null === AK || !VK.fillColumn(rK, wK, pK, QK, AK)) return "none";
              WK = VK.fillChunk(rK, wK, iK, pK, QK)
            }
            if (WK === vK.g) return [];
            const UK = WK === vK.m ? "base" : null !== (AK = this.specialBlocksOf(WK)) && void 0 !== AK ? AK : "none";
            return "none" !== UK && XK.set(VK.fillOut()), UK
          }
          specialBlocksOf(KK) {
            return KK === vK.g ? [] : (KK & vK.k) === vK.q ? this.lootChests(KK >> vK.p) : null
          }
          lootChests(KK) {
            if (0 === KK) return [];
            const wK = this.methods.fillChests(KK).slice();
            return Array.from({
              length: KK
            }, ((KK, iK) => {
              const [pK, aK, AK, XK] = wK.subarray(4 * iK);
              return {
                pos: [pK, aK, AK],
                ...this.prefabGenerator.lootChestData(pK, aK, AK, XK)
              }
            }))
          }
        }

        function Ip(KK, wK, iK) {
          const pK = [];
          let aK = 0;
          for (; aK < KK.length;) {
            if (aK + Hp > KK.length) return null;
            const AK = wK.prefabs[KK[aK]],
              XK = KK[aK + 6],
              VK = KK[aK + 7],
              rK = aK + Hp + XK + VK;
            if (void 0 === AK || XK !== AK.chestLocations.length || VK !== AK.spawnerBlockLocations.length || rK > KK.length) return null;
            const QK = AK.transformationsEnabled ? wK.rotationValues[KK[aK + 3]] : 0,
              WK = !!AK.transformationsEnabled && wK.mirrorValues[KK[aK + 4]];
            if (void 0 === QK || void 0 === WK) return null;
            const UK = [];
            for (let wK = 0; wK < XK; wK++) {
              const iK = Lp(AK.chestLocations[wK].qualityDistribution, KK[aK + Hp + wK]);
              if (void 0 === iK) return null;
              UK.push(iK)
            }
            const vK = [];
            for (let wK = 0; wK < VK; wK++) {
              const iK = Lp(AK.spawnerBlockLocations[wK].mobTypeDistribution, KK[aK + Hp + XK + wK]);
              if (void 0 === iK) return null;
              vK.push(iK)
            }
            const sK = Fi(AK, KK[aK + 1], KK[aK + 2], QK, WK);
            pK.push(iK.prefabAtPoint(sK, QK, WK, KK[aK + 5], UK, vK)), aK = rK
          }
          return pK
        }

        function Lp(KK, wK) {
          var iK;
          return null === (iK = KK.distribution[wK]) || void 0 === iK ? void 0 : iK.value
        }
        const Hp = 8,
          hp = 6;
        class Np {
          constructor(KK, wK, iK, pK, aK, AK) {
            this.methods = KK, this.terrain = wK, this.fill = iK, this.parts = pK, this.live = aK, this.prefabGenerator = AK
          }
          make(KK, wK, iK) {
            if (!qp(KK, wK, iK)) return null;
            const {
              methods: pK,
              parts: aK
            } = this, AK = aK.fixedPointPrefabTracker.fixedPointPrefabsForChunk(KK, iK);
            if (AK.length > vK.y) return null;
            const XK = this.fill.idNow();
            let VK = pK.makeChunk(this.terrain.idNow(), XK, KK, wK, iK, AK, aK.caveFreeCentre(KK, iK));
            if (VK === vK.e) {
              const aK = Ip(pK.chunkPrefabs(), this.live, this.prefabGenerator),
                rK = null === aK ? null : this.fill.prefabValues(KK, iK, aK, AK);
              if (null === rK) return null;
              VK = pK.finishChunk(XK, KK, wK, iK, rK)
            }
            const rK = this.fill.specialBlocksOf(VK);
            return null === rK ? null : {
              blocks: this.fill.out(),
              specialBlocks: rK
            }
          }
        }
        var bp = iK(66983);
        let Cp = null;
        class Dp {
          constructor(KK, wK, iK, aK, XK, VK, rK, QK, WK, sK, jK) {
            var tK, RK, cK, uK, YK, qK, gK, IK, LK;
            if (this.TU = KK, this.hashChunkContents = WK, this.kw = jK, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, this.nativeChunks = void 0, this.cactusIds = void 0, !Cp) {
              const KK = XK ? 1750 : 125;
              Cp = new UK.c("chunk columns", KK, 4e4)
            }
            this.chunkColumnInfos = Cp.partition(), this.cactusIds = new Set([wK.Cactus.id, wK["Fat Cactus"].id]), this.caveGenerator = new PK(aK, KK, wK, null !== (tK = null === rK || void 0 === rK ? void 0 : rK.Rw.uw) && void 0 !== tK ? tK : "Lava");
            const HK = new Hw(wK, aK, KK, null !== (RK = null === rK || void 0 === rK ? void 0 : rK.Zw) && void 0 !== RK ? RK : [...Lw, ...null !== (cK = null === QK || void 0 === QK ? void 0 : QK.Ew) && void 0 !== cK ? cK : []]),
              hK = {
                TU: KK,
                blockMetadata: wK,
                worldGenerator: this,
                seed: aK,
                biomeOpts: {
                  oreGenerator: HK
                }
              },
              NK = null !== (uK = null === rK || void 0 === rK ? void 0 : rK.Ow) && void 0 !== uK ? uK : null,
              bK = null !== (YK = null === QK || void 0 === QK ? void 0 : QK.buildBiomes) && void 0 !== YK ? YK : null,
              CK = null !== NK ? (0, ww.d)(NK, hK) : null !== bK ? this.buildTerrainBiomes(bK, hK) : (0, ww.g)(hK);
            this.biomeSelector = new ww.b(this, HK, aK, KK, wK, CK), this.treeGenerator = new Gi(this, this.biomeSelector, KK, aK, wK), this.fixedPointPrefabTracker = new BK.e(VK, KK), this.prefabGenerator = new fi({
              seed: aK,
              TU: KK,
              blockMetadata: wK,
              itemMetadata: iK,
              typeSettings: {
                [AK.q.SURFACE]: {
                  densitySettings: {
                    [AK.o.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [AK.o.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [AK.o.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [AK.q.UNDERGROUND]: {
                  densitySettings: {
                    [AK.o.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [AK.o.HIGH]: null,
                    [AK.o.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new li.f((0, li.i)(aK)), this.heightmapPerturb = new pK.i([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${aK}HeightmapPerturb`);
            let DK = 0;
            for (const {
                amplitude: pK
              }
              of this.heightmapPerturb.customOctaves) DK += pK;
            this.waterBodyGenerator = new Sw(this.biomeSelector, this.noWaterHeightmapGenerator, aK, KK, DK, this.needOutsideWaterDist, XK, null === (qK = null === rK || void 0 === rK ? void 0 : rK.tw) || void 0 === qK || qK), this.caveDecorationGenerator = new Yw(wK, KK, aK, null !== (gK = null === rK || void 0 === rK ? void 0 : rK.Rw.Yw) && void 0 !== gK ? gK : null), this.surfaceGenerator = new Nw(KK, this.biomeSelector, aK, wK), this.chunkFiller = new ki(KK, this.biomeSelector, this.treeGenerator, this.prefabGenerator, wK, HK, aK, sK), this.terrainParts = {
              TU: KK,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (KK, wK) => this.getClosestBiomesForChunk(KK, wK),
              heightmapGenerator: (KK, wK, iK) => new li.d(KK, wK, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, iK),
              caveFreeCentre: (wK, iK) => (0, bp.c)(wK, iK, KK, this.kw)
            };
            const JK = (0, vK.gb)((() => Vp(this)), this.caveGenerator.nativeCaves, (() => ow(this)), (() => Bw(this)));
            this.nativeColumnTerrain = null === JK ? null : new ap(JK, this.terrainParts), this.nativePlacementLive = null !== (IK = null === JK || void 0 === JK || null === (LK = JK.placement) || void 0 === LK ? void 0 : LK.live) && void 0 !== IK ? IK : null, this.chunkFiller.nativeFill = function(KK, wK, iK) {
              const pK = (0, vK.jb)(),
                aK = null === pK || void 0 === pK ? void 0 : pK.fill;
              if (!vK.z || void 0 === aK) return null;
              const AK = KK();
              return null === AK ? null : new gp(pK, aK, AK, wK, iK)
            }((() => function(KK) {
              const {
                biomeSelector: wK,
                chunkFiller: iK,
                caveGenerator: pK
              } = KK;
              if (KK.TU !== bw || !Jw(iK, ki, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || iK.TU !== bw || iK.biomeSelector !== wK || !Jw(wK, ww.b, ["getBiomeFromId"]) || !Jw(iK.oreGenerator, Hw, ["addOresToChunk"]) || iK.oreGenerator.TU !== bw) return null;
              const aK = [];
              for (const sK of wK.Ow) {
                const KK = Yp(null === sK || void 0 === sK ? void 0 : sK.biome);
                if (null === KK) return null;
                if (sK.biome.strataDepth > 0 && !("wasteland" in KK)) return null;
                aK.push(KK)
              }
              const {
                numCaveTypes: AK,
                caveTypeToBlockId: XK,
                caveTypePrioritization: VK
              } = pK.caveMetadataForChunkCache;
              if (16 !== AK || !Array.isArray(XK) || !Array.isArray(VK)) return null;
              const rK = [];
              for (const sK of VK) {
                if (!Number.isInteger(sK) || sK < 0 || sK >= 16) return null;
                rK.push(sK)
              }
              const QK = [];
              for (let sK = 0; sK < 16; sK++) {
                const KK = XK[sK];
                if ("number" === typeof KK) QK.push({
                  block: Dw(KK)
                });
                else if (rK.includes(sK)) {
                  const wK = kw(KK);
                  if (null === wK) return null;
                  QK.push({
                    DV: wK.spec,
                    values: wK.values.map(Dw)
                  })
                } else QK.push({
                  block: 0
                })
              }
              const {
                bedrockId: WK,
                dirtId: UK,
                grassBlockId: vK
              } = iK;
              return {
                spec: {
                  Ow: aK,
                  Rw: QK,
                  priority: rK,
                  bedrock: Dw(WK),
                  dirt: Dw(UK),
                  grass: Dw(vK),
                  overlays: Wp(iK)
                },
                caveTypeToBlockIds: XK,
                caveTypePrioritization: VK
              }
            }(this)), this.prefabGenerator, this.terrainParts.caveFreeCentre), this.nativeChunks = function(KK, wK, iK, pK) {
              var aK, AK;
              const XK = null === (aK = (0, vK.jb)()) || void 0 === aK ? void 0 : aK.chunk,
                VK = null !== (AK = null === KK || void 0 === KK ? void 0 : KK.placement) && void 0 !== AK ? AK : null;
              return void 0 !== XK && null !== KK && KK.hasSurface && null !== VK && (VK.stages & vK.G) === vK.G && null !== wK && wK.isWhole ? new Np(XK, KK, wK, iK, VK.live, pK) : null
            }(JK, this.chunkFiller.nativeFill, this.terrainParts, this.prefabGenerator)
          }
          setCaveFreeStarts(KK) {
            this.kw = KK, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Cp.partition()
          }
          getChunk(KK, wK, iK, pK) {
            try {
              var aK;
              const {
                blocks: AK,
                specialBlocks: XK
              } = null !== (aK = this.nativeChunk(wK, iK, pK)) && void 0 !== aK ? aK : {
                blocks: KK.data,
                ...this.getChunkInternal(KK, wK, iK, pK)
              };
              return {
                hash: this.hashChunkContents(AK, JSON.stringify(XK)),
                specialBlocks: XK
              }
            } catch (AK) {
              return console.log(AK.stack), void console.error(AK.stack)
            }
          }
          getDistToLakeEdge(KK, wK, iK) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(KK, wK, iK)
          }
          getOresForChunkColumn(KK, wK) {
            const iK = this.TU,
              pK = Math.floor(KK / iK) * iK,
              aK = Math.floor(wK / iK) * iK,
              AK = Math.floor(iK / 2);
            return this.getClosestBiomesForChunk(pK, aK).getOrGenerate(pK + AK, aK + AK)[0].biome.oreGenerator.getOreBlocksForChunk(pK, aK)
          }
          getGroundColumn(KK, wK) {
            const iK = Math.floor(KK / this.TU) * this.TU,
              pK = Math.floor(wK / this.TU) * this.TU,
              {
                heightmapVals: aK,
                caveHeightmapVals: XK,
                treesForChunk: VK,
                chunkPrefabs: rK,
                surface: QK
              } = this.getInfoForChunkColumn(iK, pK),
              WK = aK.get(KK, wK, AK.h.GroundHeight);
            return {
              jw: WK,
              hasWater: aK.get(KK, wK, AK.h.WaterHeight) > WK,
              hasCaveOpening: PK.isInCave(KK, WK, wK, XK),
              isOccupied: VK.some((iK => {
                let {
                  treeX: pK,
                  treeZ: aK
                } = iK;
                return pK === KK && aK === wK
              })) || rK.some((iK => {
                let {
                  worldBox: pK
                } = iK;
                return pK.minX <= KK && KK <= pK.maxX && pK.minZ <= wK && wK <= pK.maxZ && pK.Uw > WK
              })) || Nw.hasFloraAt(QK, KK - iK, wK - pK, this.cactusIds)
            }
          }
          buildTerrainBiomes(KK, wK) {
            const iK = KK({
              ...wK,
              biomeAt: (KK, wK) => this.biomeSelector.getBiome(KK, wK).biome
            });
            if (0 === iK.length) throw new Error("A world-gen terrain must build at least one biome");
            const pK = new Map;
            for (const {
                biome: AK
              }
              of iK) {
              var aK;
              if ((null !== (aK = pK.get(AK.key)) && void 0 !== aK ? aK : AK) !== AK) throw new Error(`A world-gen terrain built two biomes keyed "${AK.key}"`);
              pK.set(AK.key, AK)
            }
            return [...iK]
          }
          getPrefabLootChests(KK, wK, iK, pK, aK) {
            const AK = new Map;
            for (const rK of this.prefabGenerator.getLootPrefabCentres(KK, wK, iK, pK, this.biomeSelector)) {
              var XK;
              if (void 0 !== aK && rK.prefab.name !== aK) continue;
              const KK = `${Math.floor(rK.x/this.TU)}|${Math.floor(rK.z/this.TU)}`,
                wK = null !== (XK = AK.get(KK)) && void 0 !== XK ? XK : [];
              wK.push(rK), AK.set(KK, wK)
            }
            const VK = [];
            for (const rK of AK.values()) {
              const KK = Math.floor(rK[0].x / this.TU) * this.TU,
                wK = Math.floor(rK[0].z / this.TU) * this.TU,
                {
                  mainBiomes: iK,
                  nearestFixedPrefabInfoForChunk: pK,
                  heightmapVals: aK,
                  caveHeightmapVals: AK
                } = this.getColumnTerrain(KK, wK),
                XK = this.prefabGenerator.getPrefabsForChunk(KK, wK, aK, iK, AK, pK, this.biomeSelector);
              for (const QK of XK) {
                if (!rK.some((KK => KK.x === QK.centreX && KK.z === QK.centreZ && KK.prefab === QK.prefab))) continue;
                const KK = null !== QK.prefab.undergroundYInterval;
                for (const {
                    x: wK,
                    y: iK,
                    z: pK
                  }
                  of QK.chestLocationToQuality.entries()) VK.push({
                  x: wK,
                  y: iK,
                  z: pK,
                  underground: KK,
                  Xw: QK.prefab.name
                })
              }
            }
            return VK
          }
          nativeChunk(KK, wK, iK) {
            return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(KK, iK) ? null : this.nativeChunks.make(KK, wK, iK)
          }
          getChunkInternal(KK, wK, iK, pK) {
            return this.chunkFiller.fillChunk(KK, wK, iK, pK, this.getInfoForChunkColumn(wK, pK))
          }
          getInfoForChunkColumn(KK, wK) {
            var iK, pK, aK;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === KK && this.mostRecentlyAccessedChunkColumnPos[1] === wK) return this.mostRecentlyAccessedChunkColumn;
            const AK = this.chunkColumnInfos.get(KK, wK);
            if (AK) return this.mostRecentlyAccessedChunkColumnPos[0] = KK, this.mostRecentlyAccessedChunkColumnPos[1] = wK, this.mostRecentlyAccessedChunkColumn = AK, AK;
            const XK = this.getColumnTerrain(KK, wK),
              {
                mainBiomes: VK,
                nearestFixedPrefabInfoForChunk: rK,
                fixedPointPrefabsForChunk: QK,
                heightmapVals: WK,
                caveHeightmapVals: UK,
                native: vK
              } = XK,
              sK = null !== vK && void 0 !== vK && vK.prefabs && null !== this.nativePlacementLive ? Ip(vK.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              jK = null !== sK && void 0 !== sK ? sK : this.prefabGenerator.getPrefabsForChunk(KK, wK, WK, VK, UK, rK, this.biomeSelector),
              tK = null !== vK && void 0 !== vK && vK.trees ? function(KK) {
                const wK = [];
                for (let iK = 0; iK + hp <= KK.length; iK += hp) wK.push({
                  treeX: KK[iK],
                  treeZ: KK[iK + 1],
                  trunkBase: KK[iK + 2],
                  height: KK[iK + 3],
                  vineDir: KK[iK + 4],
                  treeType: KK[iK + 5]
                });
                return wK
              }(vK.trees) : this.treeGenerator.getTreesForChunk(KK, wK, WK, VK, UK, jK, rK);
            let RK = null !== (iK = null === vK || void 0 === vK ? void 0 : vK.Zw) && void 0 !== iK ? iK : null;
            if (null === RK) {
              RK = VK.biome(KK + Math.floor(this.TU / 2), wK + Math.floor(this.TU / 2)).oreGenerator.getOreBlocksForChunk(KK, wK)
            }
            const cK = null !== (pK = null === vK || void 0 === vK ? void 0 : vK.Yw) && void 0 !== pK ? pK : this.caveDecorationGenerator.getDecorationsForChunkColumn(KK, wK, WK, UK),
              PK = XK.biomeInfos(),
              uK = null !== (aK = null === vK || void 0 === vK ? void 0 : vK.surface) && void 0 !== aK ? aK : this.surfaceGenerator.getInfoForChunkColumn(KK, wK, WK, UK, PK, rK),
              YK = {
                biomeInfos: PK,
                heightmapVals: WK.viewJustInnerChunk(),
                caveHeightmapVals: UK.viewJustInnerChunk(),
                treesForChunk: tK,
                chunkPrefabs: jK,
                chunkOres: RK,
                fixedPointPrefabsForChunk: QK,
                caveDecorations: cK,
                surface: uK
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = KK, this.mostRecentlyAccessedChunkColumnPos[1] = wK, this.mostRecentlyAccessedChunkColumn = YK, this.chunkColumnInfos.set(KK, wK, YK), YK
          }
          getColumnTerrain(KK, wK) {
            var iK, aK;
            return null !== (iK = null === (aK = this.nativeColumnTerrain) || void 0 === aK ? void 0 : aK.make(KK, wK)) && void 0 !== iK ? iK : function(KK, wK, iK) {
              const aK = KK.closestBiomesForChunk(wK, iK),
                {
                  nearestFixedPrefabInfoForChunk: XK,
                  fixedPointPrefabsForChunk: VK
                } = KK.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(wK, iK),
                rK = KK.heightmapGenerator(aK, XK, KK.caveFreeCentre(wK, iK)),
                QK = pK.r.create(KK.TU, [wK, iK], AK.h.NumFields, rK),
                WK = KK.caveGenerator.getCaveHeightmapVals(wK, iK, QK),
                UK = new ni(aK);
              return {
                mainBiomes: UK,
                nearestFixedPrefabInfoForChunk: XK,
                fixedPointPrefabsForChunk: VK,
                heightmapVals: QK,
                caveHeightmapVals: WK,
                biomeInfos: () => KK.biomeSelector.getBiomeInfoForChunkFill(wK, iK, UK),
                native: null
              }
            }(this.terrainParts, KK, wK)
          }
          getClosestBiomesForChunk(KK, wK) {
            return pK.u.create(this.TU, [KK, wK], this.biomeSelector)
          }
        }
      },
      66983: (KK, wK, iK) => {
        iK.d(wK, {
          c: () => XK,
          g: () => VK
        });
        const pK = 50,
          aK = {
            x: 0,
            z: 0
          };

        function AK(KK) {
          return 1e3 * Math.round((KK - 300) / 1e3) + 300
        }

        function XK(KK, wK, iK, pK) {
          const XK = KK + iK / 2,
            VK = wK + iK / 2,
            rK = Math.max(Math.abs(XK), Math.abs(VK));
          if (null === pK) {
            if (rK < 5e3) return aK;
            const KK = AK(XK),
              wK = AK(VK);
            return Math.max(Math.abs(KK), Math.abs(wK)) > 1e4 ? {
              x: KK,
              z: wK
            } : null
          }
          let QK = aK,
            WK = rK;
          for (const aK of pK) {
            const KK = Math.max(Math.abs(aK.x - XK), Math.abs(aK.z - VK));
            KK < WK && (QK = aK, WK = KK)
          }
          return QK
        }

        function VK(KK, wK, iK) {
          return null !== KK && Math.abs(wK - KK.x) < pK && Math.abs(iK - KK.z) < pK
        }
      },
      66869: (KK, wK, iK) => {
        iK.d(wK, {
          d: () => AK,
          g: () => XK,
          h: () => VK
        });
        var pK = iK(66871),
          aK = iK(66874);

        function AK(KK) {
          return "number" === typeof KK ? KK : null
        }

        function XK(KK) {
          if (!(KK instanceof aK.i) || KK.getOctaves !== aK.i.prototype.getOctaves) return null;
          const wK = [],
            iK = [],
            pK = [],
            XK = KK.customOctaves;
          for (let aK = 0; aK < XK.length; aK++) {
            const VK = AK(XK[aK].amplitude),
              rK = AK(XK[aK].frequency);
            if (null === VK || null === rK) return null;
            wK.push(`${KK.seed}${aK}`), iK.push(VK), pK.push(rK)
          }
          return {
            seeds: wK,
            amplitudes: iK,
            frequencies: pK
          }
        }

        function VK(KK) {
          if (KK.constructor !== pK.d || KK.useJitteredGrid || null !== KK.variableDensitySettings || !KK.useKthClosestPoint || "string" !== typeof KK.seed) return null;
          const wK = AK(KK.gridSize - (KK.customCellGap || KK.minDist)),
            iK = AK(KK.gridSize),
            aK = AK(KK.minDist);
          return null === wK || null === iK || null === aK ? null : {
            seed: KK.seed,
            gridSize: iK,
            minDistance: aK,
            shapeSize: wK
          }
        }
      },
      66867: (KK, wK, iK) => {
        iK.d(wK, {
          e: () => XK,
          h: () => QK,
          i: () => UK,
          j: () => vK,
          l: () => sK
        });
        var pK = iK(66869);
        const aK = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
          AK = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore", "Dead Bush", "Dry Fat Cactus", "Bone Block", "Grass", "Tall Grass", "Tall Grass|Top"],
          XK = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
          VK = 65535;

        function rK(KK) {
          return Number.isInteger(KK) && KK >= 0 && KK <= VK
        }

        function QK(KK) {
          return null !== KK.wastelandTables()
        }

        function WK(KK) {
          const wK = [];
          for (const iK of KK) {
            const KK = (0, pK.g)(iK);
            if (null === KK) return null;
            wK.push(KK)
          }
          return wK
        }

        function UK(KK, wK) {
          const iK = aK.indexOf(wK.look),
            AK = WK(wK.heights),
            {
              lowsoilBlockType: XK,
              strataDepth: VK
            } = KK,
            QK = (0, pK.d)(wK.canyonCut),
            UK = (0, pK.d)(wK.outcropChance);
          return -1 !== iK && null !== AK && null !== QK && null !== UK && rK(XK) && rK(VK) ? {
            look: iK,
            heights: AK,
            canyonCut: QK,
            outcropChance: UK,
            lowsoil: XK,
            strataDepth: VK
          } : null
        }

        function vK(KK) {
          let {
            floraSalt: wK,
            floraChances: iK,
            outcropChance: aK
          } = KK;
          const AK = XK.map((KK => {
            var wK;
            return null !== (wK = iK[KK]) && void 0 !== wK ? wK : 0
          }));
          return [wK, aK, ...AK].map(pK.d).includes(null) ? null : {
            salt: 0 | wK,
            chances: AK,
            outcropChance: aK
          }
        }

        function sK(KK, wK) {
          const iK = WK([KK.globalHeight, KK.canyon, KK.canyonWarp, KK.canyonMask, KK.patch, KK.fine]),
            aK = AK.map((KK => {
              var iK;
              return null === (iK = wK[KK]) || void 0 === iK ? void 0 : iK.id
            }));
          if (null === (0, pK.d)(KK.salt) || null === iK || !aK.every(rK)) return null;
          const [XK, VK, QK, UK, vK, sK] = iK;
          return {
            salt: 0 | KK.salt,
            globalHeight: XK,
            canyon: VK,
            canyonWarp: QK,
            canyonMask: UK,
            patch: vK,
            fine: sK,
            blocks: aK
          }
        }
      },
      66882: (KK, wK, iK) => {
        iK.d(wK, {
          C: () => UK,
          G: () => WK,
          I: () => VK,
          M: () => rK,
          P: () => QK,
          R: () => AK,
          S: () => aK,
          W: () => XK,
          _: () => NK,
          c: () => IK,
          cb: () => JK,
          db: () => HK,
          e: () => cK,
          g: () => tK,
          gb: () => CK,
          jb: () => gK,
          k: () => uK,
          m: () => RK,
          mb: () => qK,
          p: () => PK,
          q: () => sK,
          u: () => jK,
          y: () => pK,
          z: () => vK
        });
        const pK = 16,
          aK = 1,
          AK = 2,
          XK = 4,
          VK = aK | AK | XK,
          rK = 8,
          QK = 16,
          WK = rK | QK,
          UK = !0,
          vK = !0,
          sK = 1,
          jK = 2,
          tK = 4,
          RK = 5,
          cK = 6,
          PK = 8,
          uK = (1 << PK) - 1;
        let YK = null;

        function qK(KK, wK) {
          const iK = YK;
          YK = KK;
          try {
            return wK()
          } finally {
            YK = iK
          }
        }

        function gK() {
          return YK
        }
        class IK {
          constructor(KK, wK) {
            this.backend = KK, this.add = wK, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation.value && this.register(), this.id
          }
          register() {
            const KK = this.backend.generation.value;
            this.id = this.add(), this.generation = KK
          }
        }
        class LK {
          constructor(KK, wK, iK, pK, aK) {
            this.backend = KK, this.registration = void 0, this.registration = new IK(KK, (() => void 0 === aK ? KK.addOctaves(wK, iK, pK) : KK.addThreshold(wK, iK, pK, aK.remaining, aK.low, aK.high)))
          }
          getOctaves(KK, wK) {
            return this.backend.octaves(this.registration.idNow(), KK, wK)
          }
        }

        function HK(KK, wK, iK) {
          const pK = YK;
          if (null === pK) return null;
          const aK = wK.map(((wK, iK) => `${KK}${iK}`)),
            AK = wK.map((KK => {
              let {
                amplitude: wK
              } = KK;
              return wK
            })),
            XK = wK.map((KK => {
              let {
                frequency: wK
              } = KK;
              return wK
            }));
          return new LK(pK, aK, AK, XK, iK)
        }
        class hK {
          constructor(KK, wK) {
            this.backend = KK, this.registration = void 0, this.registration = new IK(KK, (() => KK.addCaves(wK)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(KK, wK, iK) {
            return this.backend.cavesChunk(this.registration.idNow(), KK, wK, iK)
          }
          column(KK, wK, iK, pK) {
            return this.backend.cavesColumn(this.registration.idNow(), KK, wK, iK, pK)
          }
        }

        function NK(KK) {
          return null === YK ? null : new hK(YK, KK)
        }
        class bK {
          constructor(KK, wK, iK, pK, aK) {
            this.backend = KK, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== pK, this.placement = aK, this.registration = new IK(KK, (() => KK.addTerrain(wK, null === iK ? null : iK.idNow(), pK, null === aK ? null : aK.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(KK, wK, iK, pK) {
            return this.backend.terrainChunk(this.registration.idNow(), KK, wK, iK, pK)
          }
          column(KK, wK, iK, pK, aK, AK) {
            return this.backend.terrainColumn(this.registration.idNow(), KK, wK, iK, pK, aK, AK)
          }
          surface(KK, wK, iK) {
            return this.backend.terrainSurface(this.registration.idNow(), KK, wK, iK)
          }
        }

        function CK(KK, wK, iK, pK) {
          const aK = YK;
          if (null === aK) return null;
          const AK = KK();
          return null === AK ? null : new bK(aK, AK, wK, null === wK ? null : iK(), null === wK ? null : pK())
        }
        class DK {
          constructor(KK, wK) {
            this.backend = KK, this.registration = void 0, this.registration = new IK(KK, (() => KK.addLoot(wK)))
          }
          chest(KK, wK, iK, pK) {
            return this.backend.lootChest(this.registration.idNow(), KK, wK, iK, pK)
          }
        }

        function JK(KK) {
          const wK = YK;
          if (null === wK) return null;
          const iK = KK();
          return null === iK ? null : new DK(wK, iK)
        }
      },
      66874: (KK, wK, iK) => {
        iK.d(wK, {
          b: () => xK,
          f: () => hK,
          i: () => LK,
          m: () => HK,
          p: () => JK,
          r: () => eK,
          u: () => DK,
          x: () => qK,
          z: () => YK,
          D: () => IK,
          F: () => RK,
          G: () => gK,
          H: () => uK,
          I: () => PK
        });
        var pK = iK(66838),
          aK = iK.n(pK);
        const AK = .5 * (Math.sqrt(3) - 1),
          XK = (3 - Math.sqrt(3)) / 6,
          VK = 1 / 3,
          rK = 1 / 6,
          QK = (Math.sqrt(5) - 1) / 4,
          WK = (5 - Math.sqrt(5)) / 20,
          UK = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          vK = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const sK = class {
          constructor() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const wK = "function" == typeof KK ? KK : function(KK) {
              let wK = 0,
                iK = 0,
                pK = 0,
                aK = 1;
              const AK = function() {
                let KK = 4022871197;
                return function(wK) {
                  wK = wK.toString();
                  for (let iK = 0; iK < wK.length; iK++) {
                    KK += wK.charCodeAt(iK);
                    let pK = .02519603282416938 * KK;
                    KK = pK >>> 0, pK -= KK, pK *= KK, KK = pK >>> 0, pK -= KK, KK += 4294967296 * pK
                  }
                  return 2.3283064365386963e-10 * (KK >>> 0)
                }
              }();
              wK = AK(" "), iK = AK(" "), pK = AK(" "), wK -= AK(KK), wK < 0 && (wK += 1);
              iK -= AK(KK), iK < 0 && (iK += 1);
              pK -= AK(KK), pK < 0 && (pK += 1);
              return function() {
                const KK = 2091639 * wK + 2.3283064365386963e-10 * aK;
                return wK = iK, iK = pK, pK = KK - (aK = 0 | KK)
              }
            }(KK);
            this.p = function(KK) {
              const wK = new Uint8Array(256);
              for (let iK = 0; iK < 256; iK++) wK[iK] = iK;
              for (let iK = 0; iK < 255; iK++) {
                const pK = iK + ~~(KK() * (256 - iK)),
                  aK = wK[iK];
                wK[iK] = wK[pK], wK[pK] = aK
              }
              return wK
            }(wK), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let iK = 0; iK < 512; iK++) this.perm[iK] = this.p[255 & iK], this.permMod12[iK] = this.perm[iK] % 12
          }
          noise2D(KK, wK) {
            const iK = this.permMod12,
              pK = this.perm;
            let aK = 0,
              VK = 0,
              rK = 0;
            const QK = (KK + wK) * AK,
              WK = Math.floor(KK + QK),
              vK = Math.floor(wK + QK),
              sK = (WK + vK) * XK,
              jK = KK - (WK - sK),
              tK = wK - (vK - sK);
            let RK, cK;
            jK > tK ? (RK = 1, cK = 0) : (RK = 0, cK = 1);
            const PK = jK - RK + XK,
              uK = tK - cK + XK,
              YK = jK - 1 + 2 * XK,
              qK = tK - 1 + 2 * XK,
              gK = 255 & WK,
              IK = 255 & vK;
            let LK = .5 - jK * jK - tK * tK;
            if (LK >= 0) {
              const KK = 3 * iK[gK + pK[IK]];
              LK *= LK, aK = LK * LK * (UK[KK] * jK + UK[KK + 1] * tK)
            }
            let HK = .5 - PK * PK - uK * uK;
            if (HK >= 0) {
              const KK = 3 * iK[gK + RK + pK[IK + cK]];
              HK *= HK, VK = HK * HK * (UK[KK] * PK + UK[KK + 1] * uK)
            }
            let hK = .5 - YK * YK - qK * qK;
            if (hK >= 0) {
              const KK = 3 * iK[gK + 1 + pK[IK + 1]];
              hK *= hK, rK = hK * hK * (UK[KK] * YK + UK[KK + 1] * qK)
            }
            return 70 * (aK + VK + rK)
          }
          noise3D(KK, wK, iK) {
            const pK = this.permMod12,
              aK = this.perm;
            let AK, XK, QK, WK;
            const vK = (KK + wK + iK) * VK,
              sK = Math.floor(KK + vK),
              jK = Math.floor(wK + vK),
              tK = Math.floor(iK + vK),
              RK = (sK + jK + tK) * rK,
              cK = KK - (sK - RK),
              PK = wK - (jK - RK),
              uK = iK - (tK - RK);
            let YK, qK, gK, IK, LK, HK;
            cK >= PK ? PK >= uK ? (YK = 1, qK = 0, gK = 0, IK = 1, LK = 1, HK = 0) : cK >= uK ? (YK = 1, qK = 0, gK = 0, IK = 1, LK = 0, HK = 1) : (YK = 0, qK = 0, gK = 1, IK = 1, LK = 0, HK = 1) : PK < uK ? (YK = 0, qK = 0, gK = 1, IK = 0, LK = 1, HK = 1) : cK < uK ? (YK = 0, qK = 1, gK = 0, IK = 0, LK = 1, HK = 1) : (YK = 0, qK = 1, gK = 0, IK = 1, LK = 1, HK = 0);
            const hK = cK - YK + rK,
              NK = PK - qK + rK,
              bK = uK - gK + rK,
              CK = cK - IK + 2 * rK,
              DK = PK - LK + 2 * rK,
              JK = uK - HK + 2 * rK,
              MK = cK - 1 + .5,
              OK = PK - 1 + .5,
              dK = uK - 1 + .5,
              fK = 255 & sK,
              eK = 255 & jK,
              oK = 255 & tK;
            let FK = .6 - cK * cK - PK * PK - uK * uK;
            if (FK < 0) AK = 0;
            else {
              const KK = 3 * pK[fK + aK[eK + aK[oK]]];
              FK *= FK, AK = FK * FK * (UK[KK] * cK + UK[KK + 1] * PK + UK[KK + 2] * uK)
            }
            let ZK = .6 - hK * hK - NK * NK - bK * bK;
            if (ZK < 0) XK = 0;
            else {
              const KK = 3 * pK[fK + YK + aK[eK + qK + aK[oK + gK]]];
              ZK *= ZK, XK = ZK * ZK * (UK[KK] * hK + UK[KK + 1] * NK + UK[KK + 2] * bK)
            }
            let xK = .6 - CK * CK - DK * DK - JK * JK;
            if (xK < 0) QK = 0;
            else {
              const KK = 3 * pK[fK + IK + aK[eK + LK + aK[oK + HK]]];
              xK *= xK, QK = xK * xK * (UK[KK] * CK + UK[KK + 1] * DK + UK[KK + 2] * JK)
            }
            let yK = .6 - MK * MK - OK * OK - dK * dK;
            if (yK < 0) WK = 0;
            else {
              const KK = 3 * pK[fK + 1 + aK[eK + 1 + aK[oK + 1]]];
              yK *= yK, WK = yK * yK * (UK[KK] * MK + UK[KK + 1] * OK + UK[KK + 2] * dK)
            }
            return 32 * (AK + XK + QK + WK)
          }
          noise4D(KK, wK, iK, pK) {
            const aK = this.perm;
            let AK, XK, VK, rK, UK;
            const sK = (KK + wK + iK + pK) * QK,
              jK = Math.floor(KK + sK),
              tK = Math.floor(wK + sK),
              RK = Math.floor(iK + sK),
              cK = Math.floor(pK + sK),
              PK = (jK + tK + RK + cK) * WK,
              uK = KK - (jK - PK),
              YK = wK - (tK - PK),
              qK = iK - (RK - PK),
              gK = pK - (cK - PK);
            let IK = 0,
              LK = 0,
              HK = 0,
              hK = 0;
            uK > YK ? IK++ : LK++, uK > qK ? IK++ : HK++, uK > gK ? IK++ : hK++, YK > qK ? LK++ : HK++, YK > gK ? LK++ : hK++, qK > gK ? HK++ : hK++;
            const NK = IK >= 3 ? 1 : 0,
              bK = LK >= 3 ? 1 : 0,
              CK = HK >= 3 ? 1 : 0,
              DK = hK >= 3 ? 1 : 0,
              JK = IK >= 2 ? 1 : 0,
              MK = LK >= 2 ? 1 : 0,
              OK = HK >= 2 ? 1 : 0,
              dK = hK >= 2 ? 1 : 0,
              fK = IK >= 1 ? 1 : 0,
              eK = LK >= 1 ? 1 : 0,
              oK = HK >= 1 ? 1 : 0,
              FK = hK >= 1 ? 1 : 0,
              ZK = uK - NK + WK,
              xK = YK - bK + WK,
              yK = qK - CK + WK,
              zK = gK - DK + WK,
              SK = uK - JK + 2 * WK,
              mK = YK - MK + 2 * WK,
              TK = qK - OK + 2 * WK,
              GK = gK - dK + 2 * WK,
              EK = uK - fK + 3 * WK,
              kK = YK - eK + 3 * WK,
              lK = qK - oK + 3 * WK,
              nK = gK - FK + 3 * WK,
              BK = uK - 1 + 4 * WK,
              Kw = YK - 1 + 4 * WK,
              ww = qK - 1 + 4 * WK,
              iw = gK - 1 + 4 * WK,
              pw = 255 & jK,
              aw = 255 & tK,
              Aw = 255 & RK,
              Xw = 255 & cK;
            let Vw = .6 - uK * uK - YK * YK - qK * qK - gK * gK;
            if (Vw < 0) AK = 0;
            else {
              const KK = aK[pw + aK[aw + aK[Aw + aK[Xw]]]] % 32 * 4;
              Vw *= Vw, AK = Vw * Vw * (vK[KK] * uK + vK[KK + 1] * YK + vK[KK + 2] * qK + vK[KK + 3] * gK)
            }
            let rw = .6 - ZK * ZK - xK * xK - yK * yK - zK * zK;
            if (rw < 0) XK = 0;
            else {
              const KK = aK[pw + NK + aK[aw + bK + aK[Aw + CK + aK[Xw + DK]]]] % 32 * 4;
              rw *= rw, XK = rw * rw * (vK[KK] * ZK + vK[KK + 1] * xK + vK[KK + 2] * yK + vK[KK + 3] * zK)
            }
            let Qw = .6 - SK * SK - mK * mK - TK * TK - GK * GK;
            if (Qw < 0) VK = 0;
            else {
              const KK = aK[pw + JK + aK[aw + MK + aK[Aw + OK + aK[Xw + dK]]]] % 32 * 4;
              Qw *= Qw, VK = Qw * Qw * (vK[KK] * SK + vK[KK + 1] * mK + vK[KK + 2] * TK + vK[KK + 3] * GK)
            }
            let Ww = .6 - EK * EK - kK * kK - lK * lK - nK * nK;
            if (Ww < 0) rK = 0;
            else {
              const KK = aK[pw + fK + aK[aw + eK + aK[Aw + oK + aK[Xw + FK]]]] % 32 * 4;
              Ww *= Ww, rK = Ww * Ww * (vK[KK] * EK + vK[KK + 1] * kK + vK[KK + 2] * lK + vK[KK + 3] * nK)
            }
            let Uw = .6 - BK * BK - Kw * Kw - ww * ww - iw * iw;
            if (Uw < 0) UK = 0;
            else {
              const KK = aK[pw + 1 + aK[aw + 1 + aK[Aw + 1 + aK[Xw + 1]]]] % 32 * 4;
              Uw *= Uw, UK = Uw * Uw * (vK[KK] * BK + vK[KK + 1] * Kw + vK[KK + 2] * ww + vK[KK + 3] * iw)
            }
            return 27 * (AK + XK + VK + rK + UK)
          }
        };
        var jK = iK(66863),
          tK = iK(66882);

        function RK(KK, wK, iK) {
          return Math.abs(KK[0] - wK) + Math.abs(KK[1] - iK)
        }

        function cK(KK, wK) {
          const iK = KK[0] - wK[0],
            pK = KK[1] - wK[1];
          return iK * iK + pK * pK
        }

        function PK(KK, wK, iK) {
          const pK = KK[0] - wK,
            aK = KK[1] - iK;
          return pK * pK + aK * aK
        }

        function uK(KK, wK, iK) {
          const pK = KK[0] - wK,
            aK = KK[1] - iK;
          return Math.sqrt(pK * pK + aK * aK)
        }

        function YK(KK, wK, iK) {
          const pK = cK(wK, iK),
            aK = ((KK[0] - wK[0]) * (iK[0] - wK[0]) + (KK[1] - wK[1]) * (iK[1] - wK[1])) / pK;
          let AK, XK, VK;
          return aK < 0 ? (AK = wK[0], XK = wK[1], VK = 0) : aK > 1 ? (AK = iK[0], XK = iK[1], VK = 1) : (AK = wK[0] + aK * (iK[0] - wK[0]), XK = wK[1] + aK * (iK[1] - wK[1]), VK = aK), {
            DV: uK(KK, AK, XK),
            fracAlong: VK,
            lineSegmentLength: Math.sqrt(pK)
          }
        }

        function qK(KK, wK, iK) {
          const pK = cK(wK, iK),
            aK = ((KK[0] - wK[0]) * (iK[0] - wK[0]) + (KK[1] - wK[1]) * (iK[1] - wK[1])) / pK;
          return uK(KK, wK[0] + aK * (iK[0] - wK[0]), wK[1] + aK * (iK[1] - wK[1]))
        }

        function gK(KK) {
          if (Math.abs(KK[0]) < 1e-4) KK[0] = 0, KK[1] = 1;
          else {
            const wK = Math.sqrt(KK[0] * KK[0] + KK[1] * KK[1]);
            KK[0] = KK[0] / wK, KK[1] = KK[1] / wK
          }
        }

        function IK(KK) {
          let wK = 0;
          for (const {
              amplitude: iK
            }
            of KK.customOctaves) wK += iK;
          return wK
        }
        class LK {
          constructor(KK, wK) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== wK, "Seed must be defined"), this.customOctaves = KK, this.seed = wK, this.native = (0, tK.db)(wK, KK), null === this.native)
              for (let iK = 0; iK < KK.length; iK++) this._simplexes.push(new sK(`${wK}${iK}`))
          }
          maxMagnitude() {
            let KK = 1;
            for (const {
                amplitude: wK
              }
              of this.customOctaves) KK += Math.abs(wK);
            return KK
          }
          getOctaves(KK, wK) {
            if (null !== this.native) return this.native.getOctaves(KK, wK);
            let iK = 0;
            for (let pK = 0; pK < this.customOctaves.length; pK++) {
              const {
                amplitude: aK,
                frequency: AK
              } = this.customOctaves[pK];
              iK += this._simplexes[pK].noise2D(KK * AK, wK * AK) * aK
            }
            return iK
          }
        }
        class HK {
          constructor(KK, wK, iK) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== iK, "Seed must be defined"), this.customOctaves = KK, this.threshold = wK, this.remainingAmplitudes = new Array(KK.length);
            let pK = 0;
            for (let aK = this.remainingAmplitudes.length - 1; aK >= 0; aK--) pK += this.customOctaves[aK].amplitude, this.remainingAmplitudes[aK] = pK;
            if (this.native = (0, tK.db)(iK, KK, {
                remaining: this.remainingAmplitudes,
                low: wK.low,
                high: wK.high
              }), null === this.native)
              for (let aK = 0; aK < KK.length; aK++) this._simplexes.push(new sK(`${iK}${aK}`))
          }
          getOctaves(KK, wK) {
            if (null !== this.native) return this.native.getOctaves(KK, wK);
            let iK = 0;
            for (let pK = 0; pK < this.customOctaves.length; pK++) {
              if (iK - this.remainingAmplitudes[pK] > this.threshold.high || iK + this.remainingAmplitudes[pK] < this.threshold.low) return jK.d;
              const {
                amplitude: aK,
                frequency: AK
              } = this.customOctaves[pK];
              iK += this._simplexes[pK].noise2D(KK * AK, wK * AK) * aK
            }
            return iK
          }
        }
        class hK {
          constructor(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(KK * KK);
            this.chunkBottomLeft = wK, this.array = void 0, this.array = aK()(iK, [KK, KK])
          }
          set(KK, wK, iK) {
            this.array.set(KK - this.chunkBottomLeft[0], wK - this.chunkBottomLeft[1], iK)
          }
          get(KK, wK) {
            return this.array.get(KK - this.chunkBottomLeft[0], wK - this.chunkBottomLeft[1])
          }
          int16DataAt(KK, wK) {
            return this.chunkBottomLeft[0] === KK && this.chunkBottomLeft[1] === wK ? this.array.data : null
          }
        }
        class NK {
          constructor(KK, wK, iK, pK) {
            let AK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(KK * KK * iK * pK);
            if (this.chunkBottomLeft = wK, this.chunkTopRight = void 0, this.array = void 0, AK.length !== KK * KK * iK * pK) throw new Error(`Int16FourDArray data holds ${AK.length} values, not ${KK*KK*iK*pK}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + KK - 1, this.chunkBottomLeft[1] + KK - 1], this.array = aK()(AK, [KK, KK, iK, pK])
          }
          isInBounds(KK, wK) {
            return KK >= this.chunkBottomLeft[0] && KK <= this.chunkTopRight[0] && wK >= this.chunkBottomLeft[1] && wK <= this.chunkTopRight[1]
          }
          set(KK, wK, iK, pK, aK) {
            this.array.set(KK - this.chunkBottomLeft[0], wK - this.chunkBottomLeft[1], iK, pK, aK)
          }
          get(KK, wK, iK, pK) {
            return this.array.get(KK - this.chunkBottomLeft[0], wK - this.chunkBottomLeft[1], iK, pK)
          }
          int16DataAt(KK, wK) {
            return this.chunkBottomLeft[0] === KK && this.chunkBottomLeft[1] === wK ? this.array.data : null
          }
          fill(KK) {
            for (let wK = 0; wK < this.array.shape[0]; wK++)
              for (let iK = 0; iK < this.array.shape[1]; iK++)
                for (let pK = 0; pK < this.array.shape[2]; pK++)
                  for (let aK = 0; aK < this.array.shape[3]; aK++) this.array.set(wK, iK, pK, aK, KK)
          }
        }
        class bK {
          constructor(KK, wK, iK) {
            let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(KK * KK * iK);
            this.chunkBottomLeft = wK, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + KK - 1, this.chunkBottomLeft[1] + KK - 1], this.array = aK()(pK, [KK, KK, iK])
          }
          isInBounds(KK, wK) {
            return KK >= this.chunkBottomLeft[0] && KK <= this.chunkTopRight[0] && wK >= this.chunkBottomLeft[1] && wK <= this.chunkTopRight[1]
          }
          set(KK, wK, iK, pK) {
            this.array.set(KK - this.chunkBottomLeft[0], wK - this.chunkBottomLeft[1], iK, pK)
          }
          get(KK, wK, iK) {
            return this.array.get(KK - this.chunkBottomLeft[0], wK - this.chunkBottomLeft[1], iK)
          }
          int16DataAt(KK, wK) {
            return this.chunkBottomLeft[0] === KK && this.chunkBottomLeft[1] === wK ? this.array.data : null
          }
        }
        class CK {
          constructor(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = wK, this.needOutsideChunkDist = iK, this.chunkTopRight = void 0, this.array = void 0;
            const pK = KK + 2 * iK,
              AK = new Array(pK * pK);
            this.chunkTopRight = [this.chunkBottomLeft[0] + KK - 1, this.chunkBottomLeft[1] + KK - 1], this.array = aK()(AK, [pK, pK])
          }
          isInBounds(KK, wK) {
            return KK >= this.chunkBottomLeft[0] && KK <= this.chunkTopRight[0] && wK >= this.chunkBottomLeft[1] && wK <= this.chunkTopRight[1]
          }
          set(KK, wK, iK) {
            this.array.set(KK - this.chunkBottomLeft[0] + this.needOutsideChunkDist, wK - this.chunkBottomLeft[1] + this.needOutsideChunkDist, iK)
          }
          get(KK, wK) {
            return this.array.get(KK - this.chunkBottomLeft[0] + this.needOutsideChunkDist, wK - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class DK {
          constructor(KK, wK) {
            this.innerContiguousArray = KK, this.generator = wK, this.outerSparseArray = []
          }
          static create(KK, wK, iK) {
            const pK = new CK(KK, wK);
            for (let aK = wK[0]; aK < wK[0] + KK; aK++)
              for (let AK = wK[1]; AK < wK[1] + KK; AK++) {
                const KK = iK.generate(aK, AK);
                pK.set(aK, AK, KK)
              }
            return new DK(pK, iK)
          }
          getOrGenerate(KK, wK) {
            var iK;
            if (this.innerContiguousArray.isInBounds(KK, wK)) return this.innerContiguousArray.get(KK, wK);
            let pK = null === (iK = this.outerSparseArray[KK]) || void 0 === iK ? void 0 : iK[wK];
            return void 0 !== pK || (pK = this.generator.generate(KK, wK), this.outerSparseArray[KK] || (this.outerSparseArray[KK] = []), this.outerSparseArray[KK][wK] = pK), pK
          }
        }
        class JK {
          constructor(KK) {
            this.generator = KK, this.cache = new Map
          }
          getOrGenerate(KK, wK) {
            let iK = this.cache.get(KK);
            if (void 0 !== iK) {
              const KK = iK.get(wK);
              if (void 0 !== KK) return KK
            } else iK = new Map, this.cache.set(KK, iK);
            const pK = this.generator.generate(KK, wK);
            return iK.set(wK, pK), pK
          }
        }
        class MK {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(KK, wK) {
            if (KK !== this.lastX || wK !== this.lastZ) {
              var iK;
              const pK = null === (iK = this.columns[KK]) || void 0 === iK ? void 0 : iK[wK];
              if (void 0 === pK) return;
              this.keep(KK, wK, pK)
            }
            return this.lastColumn
          }
          getOrCreate(KK, wK) {
            return KK === this.lastX && wK === this.lastZ || this.keep(KK, wK, (this.columns[KK] ??= [])[wK] ??= []), this.lastColumn
          }
          keep(KK, wK, iK) {
            this.lastX = KK, this.lastZ = wK, this.lastColumn = iK
          }
        }
        class OK {
          constructor() {
            this.columns = new MK
          }
          get(KK, wK, iK) {
            var pK;
            return null === (pK = this.columns.get(KK, wK)) || void 0 === pK ? void 0 : pK[iK]
          }
          set(KK, wK, iK, pK) {
            this.columns.getOrCreate(KK, wK)[iK] = pK
          }
        }
        class dK {
          constructor(KK, wK) {
            this.outerSparseArray = KK, this.innerContiguousArray = wK
          }
          get(KK, wK, iK) {
            if (this.innerContiguousArray.isInBounds(KK, wK)) return this.innerContiguousArray.get(KK, wK, iK);
            const pK = this.outerSparseArray.get(KK, wK, iK);
            if (void 0 === pK) throw new Error(`Number not found for x=${KK}, z=${wK}, thirdIndex=${iK}`);
            return pK
          }
          int16DataAt(KK, wK) {
            return this.innerContiguousArray.int16DataAt(KK, wK)
          }
        }
        const fK = new class {
          get(KK, wK, iK) {}
        };
        class eK {
          constructor(KK, wK) {
            this.innerContiguousArray = KK, this.generator = wK, this.outerSparseArray = new OK
          }
          static create(KK, wK, iK, pK) {
            const aK = new bK(KK, wK, iK);
            for (let AK = wK[0]; AK < wK[0] + KK; AK++)
              for (let iK = wK[1]; iK < wK[1] + KK; iK++) pK.generateAndSet(AK, iK, aK);
            return new eK(aK, pK)
          }
          static fromInner(KK, wK, iK, pK, aK) {
            return new eK(new bK(wK, iK, pK, KK), aK)
          }
          getOrGenerate(KK, wK, iK) {
            if (this.innerContiguousArray.isInBounds(KK, wK)) return this.innerContiguousArray.get(KK, wK, iK);
            {
              const pK = this.outerSparseArray.get(KK, wK, iK);
              if (void 0 !== pK) return pK
            }
            return this.generator.generateAndSet(KK, wK, this.outerSparseArray), this.outerSparseArray.get(KK, wK, iK)
          }
          viewJustInnerChunk() {
            return new dK(fK, this.innerContiguousArray)
          }
        }
        class oK {
          constructor() {
            this.columns = new MK
          }
          get(KK, wK, iK, pK) {
            var aK, AK;
            return null === (aK = this.columns.get(KK, wK)) || void 0 === aK || null === (AK = aK[iK]) || void 0 === AK ? void 0 : AK[pK]
          }
          set(KK, wK, iK, pK, aK) {
            const AK = this.columns.getOrCreate(KK, wK);
            AK[iK] || (AK[iK] = []), AK[iK][pK] = aK
          }
        }
        class FK {
          constructor(KK, wK) {
            this.outerSparseArray = KK, this.innerContiguousArray = wK
          }
          get(KK, wK, iK, pK) {
            if (this.innerContiguousArray.isInBounds(KK, wK)) return this.innerContiguousArray.get(KK, wK, iK, pK);
            const aK = this.outerSparseArray.get(KK, wK, iK, pK);
            if (void 0 === aK) throw new Error(`Number not found for x=${KK}, z=${wK}, thirdIndex=${iK}, fourthIndex=${pK}`);
            return aK
          }
          int16DataAt(KK, wK) {
            return this.innerContiguousArray.int16DataAt(KK, wK)
          }
        }
        const ZK = new class {
          get(KK, wK, iK, pK) {}
        };
        class xK {
          constructor(KK, wK) {
            this.innerContiguousArray = KK, this.generator = wK, this.outerSparseArray = new oK
          }
          static create(KK, wK, iK, pK, aK) {
            const AK = new NK(KK, wK, iK, pK);
            for (let XK = wK[0]; XK < wK[0] + KK; XK++)
              for (let iK = wK[1]; iK < wK[1] + KK; iK++) aK.generateAndSet(XK, iK, AK);
            return new xK(AK, aK)
          }
          static fromInner(KK, wK, iK, pK, aK, AK) {
            const XK = new NK(wK, iK, pK, aK, KK);
            return new xK(XK, AK)
          }
          getOrGenerate(KK, wK, iK, pK) {
            if (this.innerContiguousArray.isInBounds(KK, wK)) return this.innerContiguousArray.get(KK, wK, iK, pK);
            {
              const aK = this.outerSparseArray.get(KK, wK, iK, pK);
              if (void 0 !== aK) return aK
            }
            return this.generator.generateAndSet(KK, wK, this.outerSparseArray), this.outerSparseArray.get(KK, wK, iK, pK)
          }
          viewJustInnerChunk() {
            return new FK(ZK, this.innerContiguousArray)
          }
        }
      },
      66863: (KK, wK, iK) => {
        iK.d(wK, {
          d: () => rK,
          f: () => XK,
          g: () => QK,
          j: () => AK,
          l: () => VK,
          p: () => aK,
          s: () => pK
        });
        const pK = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          aK = -1e4,
          AK = 1e4,
          XK = 15,
          VK = -1e4,
          rK = -1e4,
          QK = 2
      },
      66953: (KK, wK, iK) => {
        iK.d(wK, {
          e: () => aK,
          h: () => pK,
          l: () => rK,
          o: () => VK,
          q: () => XK,
          r: () => AK
        });
        let pK = function(KK) {
            return KK[KK.GroundHeight = 0] = "GroundHeight", KK[KK.WaterHeight = 1] = "WaterHeight", KK[KK.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", KK[KK.IsLake = 3] = "IsLake", KK[KK.NumFields = 4] = "NumFields", KK
          }({}),
          aK = function(KK) {
            return KK[KK.FloorY = 0] = "FloorY", KK[KK.CeilingY = 1] = "CeilingY", KK[KK.NumFields = 2] = "NumFields", KK
          }({});
        const AK = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let XK = function(KK) {
            return KK[KK.SURFACE = 0] = "SURFACE", KK[KK.UNDERGROUND = 1] = "UNDERGROUND", KK
          }({}),
          VK = function(KK) {
            return KK[KK.HIGH = 0] = "HIGH", KK[KK.MEDIUM = 1] = "MEDIUM", KK[KK.VERY_HIGH = 2] = "VERY_HIGH", KK
          }({}),
          rK = function(KK) {
            return KK[KK.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", KK[KK.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", KK[KK.NumFields = 2] = "NumFields", KK
          }({})
      },
      4752: (KK, wK, iK) => {
        iK.d(wK, {
          e: () => rK,
          h: () => AK,
          j: () => pK,
          n: () => VK,
          r: () => XK,
          v: () => aK
        });
        class pK {
          constructor(KK) {
            this.a = void 0, this.reseed(KK)
          }
          reseed(KK) {
            let wK = 2166136261;
            for (let iK = 0; iK < KK.length; iK++) wK = Math.imul(wK ^ KK.charCodeAt(iK), 16777619);
            this.a = wK
          }
          next() {
            let KK = this.a += 1831565813;
            return KK = Math.imul(KK ^ KK >>> 15, 1 | KK), KK ^= KK + Math.imul(KK ^ KK >>> 7, 61 | KK), ((KK ^ KK >>> 14) >>> 0) / 4294967296
          }
        }

        function aK(KK, wK) {
          for (let iK = 0; iK < KK.length; iK++) {
            const pK = iK + Math.floor(wK.next() * (KK.length - iK));
            [KK[iK], KK[pK]] = [KK[pK], KK[iK]]
          }
          return KK
        }
        class AK {
          constructor(KK) {
            if (this.distribution = void 0, KK.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(KK)}`);
            const wK = new Set;
            let iK = 0;
            for (const aK of KK) {
              const pK = aK.value;
              if (wK.has(pK)) throw new Error(`Values must be unique: ${JSON.stringify(KK)}`);
              wK.add(pK);
              const AK = aK.weight;
              if (AK <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(KK)}`);
              iK += AK
            }
            let pK = 0;
            this.distribution = KK.map((KK => {
              let {
                weight: wK,
                value: aK
              } = KK;
              return pK += wK / iK, {
                cumulativeProbability: pK,
                value: aK
              }
            }))
          }
          sample(KK) {
            const wK = KK.next();
            for (const iK of this.distribution)
              if (wK < iK.cumulativeProbability) return iK.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class XK {
          constructor(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, KK > wK) throw new Error(`Min must be less than or equal to Max, but Min=${KK} and Max=${wK}`);
            iK ? (this.multiplier = KK - wK, this.offset = wK) : (this.multiplier = wK - KK, this.offset = KK)
          }
          sample(KK) {
            return KK.next() * this.multiplier + this.offset
          }
        }
        class VK {
          constructor(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new XK(KK, wK, iK), !Number.isInteger(KK) || !Number.isInteger(wK)) throw new Error(`Min and Max must be integers, but Min=${KK} and Max=${wK}`)
          }
          sample(KK) {
            const wK = this.uniformRealDistribution.sample(KK);
            return Math.floor(wK)
          }
        }
        class rK {
          constructor(KK) {
            this.probability = KK
          }
          sample(KK) {
            return KK.next() < this.probability
          }
        }
      },
      430: (KK, wK, iK) => {
        iK.d(wK, {
          C: () => jK,
          G: () => tK,
          I: () => rK,
          K: () => QK,
          S: () => vK,
          c: () => VK,
          e: () => XK,
          h: () => aK,
          s: () => AK,
          w: () => sK,
          y: () => WK
        });
        var pK = iK(432);
        const aK = 36;
        let AK = function(KK) {
            return KK[KK.Maple = 0] = "Maple", KK[KK.Pine = 1] = "Pine", KK[KK.Plum = 2] = "Plum", KK[KK.Cedar = 4] = "Cedar", KK[KK.Aspen = 5] = "Aspen", KK[KK.Jungle = 6] = "Jungle", KK[KK.Palm = 7] = "Palm", KK[KK.AutumnMaple = 8] = "AutumnMaple", KK[KK.Pear = 9] = "Pear", KK[KK.Cherry = 10] = "Cherry", KK[KK.Spectral = 11] = "Spectral", KK[KK.Mango = 12] = "Mango", KK[KK.AutumnAspen = 13] = "AutumnAspen", KK[KK.Dead = 14] = "Dead", KK[KK.FallenLog = 15] = "FallenLog", KK
          }({}),
          XK = function(KK) {
            return KK[KK.COMMON = 0] = "COMMON", KK[KK.UNCOMMON = 1] = "UNCOMMON", KK[KK.RARE = 2] = "RARE", KK[KK.EPIC = 3] = "EPIC", KK[KK.LEGENDARY = 4] = "LEGENDARY", KK
          }({}),
          VK = function(KK) {
            return KK[KK.PLAINS = 0] = "PLAINS", KK[KK.AUTUMN = 1] = "AUTUMN", KK[KK.OASIS = 2] = "OASIS", KK
          }({});

        function rK(KK) {
          return Boolean(KK.treeMinDist && KK.treeMinDist <= 10 && !KK.spectralTreeChance && !KK.pineTreeChance && !KK.jungleTreeChance && !KK.autumnMapleTreeChance)
        }

        function QK(KK) {
          return void 0 === KK || null === KK
        }
        const WK = 32,
          UK = 0 | Math.log2(WK);

        function vK(KK) {
          return KK >> UK
        }

        function sK(KK) {
          return KK << UK
        }

        function jK(KK) {
          return JSON.stringify(KK)
        }
        jK(new Array(aK).fill(null));
        pK.b, Number(atob("NQ==")), Number(atob("MTM="));

        function tK(KK, wK) {
          if ("Air" === KK) return 0;
          const iK = wK[KK];
          return null === iK || void 0 === iK ? void 0 : iK.id
        }
      },
      432: (KK, wK, iK) => {
        iK.d(wK, {
          b: () => pK
        });
        const pK = 899
      },
      2255: KK => {
        const wK = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          iK = () => wK.now(),
          pK = KK => KK === 1 / 0 || (KK => KK && KK === Math.floor(KK) && KK > 0 && isFinite(KK))(KK);
        class aK {
          constructor() {
            let {
              max: KK = 1 / 0,
              ttl: wK,
              updateAgeOnGet: iK = !1,
              checkAgeOnGet: aK = !1,
              noUpdateTTL: AK = !1,
              dispose: XK,
              noDisposeOnSet: VK = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== wK && !pK(wK)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!pK(KK)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = wK, this.max = KK, this.updateAgeOnGet = !!iK, this.checkAgeOnGet = !!aK, this.noUpdateTTL = !!AK, this.noDisposeOnSet = !!VK, void 0 !== XK) {
              if ("function" !== typeof XK) throw new TypeError("dispose must be function if set");
              this.dispose = XK
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(KK, wK) {
            if (this.timerExpiration < KK) return;
            this.timer && clearTimeout(this.timer);
            const pK = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const KK in this.expirations) {
                this.setTimer(KK, Math.max(0, KK - iK()));
                break
              }
            }), wK);
            pK.unref && pK.unref(), this.timerExpiration = KK, this.timer = pK
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const KK = this.dispose !== aK.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [wK, iK] of KK) this.dispose(iK, wK, "delete")
          }
          setTTL(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const pK = this.expirationMap.get(KK);
            if (void 0 !== pK) {
              const wK = this.expirations[pK];
              !wK || wK.length <= 1 ? delete this.expirations[pK] : this.expirations[pK] = wK.filter((wK => wK !== KK))
            }
            if (wK !== 1 / 0) {
              const pK = Math.floor(iK() + wK);
              this.expirationMap.set(KK, pK), this.expirations[pK] || (this.expirations[pK] = [], this.setTimer(pK, wK)), this.expirations[pK].push(KK)
            } else this.expirationMap.set(KK, 1 / 0)
          }
          set(KK, wK) {
            let {
              ttl: iK = this.ttl,
              noUpdateTTL: aK = this.noUpdateTTL,
              noDisposeOnSet: AK = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!pK(iK)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(KK)) {
              aK || this.setTTL(KK, iK);
              const pK = this.data.get(KK);
              pK !== wK && (this.data.set(KK, wK), AK || this.dispose(pK, KK, "set"))
            } else this.setTTL(KK, iK), this.data.set(KK, wK);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(KK) {
            return this.data.has(KK)
          }
          getRemainingTTL(KK) {
            const wK = this.expirationMap.get(KK);
            return wK === 1 / 0 ? wK : void 0 !== wK ? Math.max(0, Math.ceil(wK - iK())) : 0
          }
          get(KK) {
            let {
              updateAgeOnGet: wK = this.updateAgeOnGet,
              ttl: iK = this.ttl,
              checkAgeOnGet: pK = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const aK = this.data.get(KK);
            if (!pK || 0 !== this.getRemainingTTL(KK)) return wK && this.setTTL(KK, iK), aK;
            this.delete(KK)
          }
          dispose(KK, wK) {}
          delete(KK) {
            const wK = this.expirationMap.get(KK);
            if (void 0 !== wK) {
              const iK = this.data.get(KK);
              this.data.delete(KK), this.expirationMap.delete(KK);
              const pK = this.expirations[wK];
              return pK && (pK.length <= 1 ? delete this.expirations[wK] : this.expirations[wK] = pK.filter((wK => wK !== KK))), this.dispose(iK, KK, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const KK in this.expirations) {
              const wK = this.expirations[KK];
              if (!(this.size - wK.length >= this.max)) {
                const KK = this.size - this.max,
                  iK = [];
                for (const pK of wK.splice(0, KK)) iK.push([pK, this.data.get(pK)]), this.data.delete(pK), this.expirationMap.delete(pK);
                for (const [wK, pK] of iK) this.dispose(pK, wK, "evict");
                return
              } {
                delete this.expirations[KK];
                const iK = [];
                for (const KK of wK) iK.push([KK, this.data.get(KK)]), this.data.delete(KK), this.expirationMap.delete(KK);
                for (const [KK, wK] of iK) this.dispose(wK, KK, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const KK = Math.ceil(iK());
            for (const wK in this.expirations) {
              if ("Infinity" === wK || wK > KK) return;
              const iK = [...this.expirations[wK] || []],
                pK = [];
              delete this.expirations[wK];
              for (const KK of iK) pK.push([KK, this.data.get(KK)]), this.data.delete(KK), this.expirationMap.delete(KK);
              for (const [KK, wK] of pK) this.dispose(wK, KK, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const KK in this.expirations)
              for (const wK of this.expirations[KK]) yield [wK, this.data.get(wK)]
          }* keys() {
            for (const KK in this.expirations)
              for (const wK of this.expirations[KK]) yield wK
          }* values() {
            for (const KK in this.expirations)
              for (const wK of this.expirations[KK]) yield this.data.get(wK)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        KK.exports = aK
      },
      66844: KK => {
        KK.exports = function(KK) {
          for (var wK = new Array(KK), iK = 0; iK < KK; ++iK) wK[iK] = iK;
          return wK
        }
      },
      66847: KK => {
        function wK(KK) {
          return !!KK.constructor && "function" === typeof KK.constructor.isBuffer && KK.constructor.isBuffer(KK)
        }
        KK.exports = function(KK) {
          return null != KK && (wK(KK) || function(KK) {
            return "function" === typeof KK.readFloatLE && "function" === typeof KK.slice && wK(KK.slice(0, 0))
          }(KK) || !!KK._isBuffer)
        }
      },
      66918: KK => {
        KK.exports = function(KK, wK) {
          wK = wK || 2;
          for (var iK = 2 * (KK = KK || 1) + 1, pK = Math.pow(iK, wK) - 1, aK = new Array(pK), AK = 0; AK < pK; AK++)
            for (var XK = aK[AK] = new Array(wK), VK = AK < pK / 2 ? AK : AK + 1, rK = 1; rK <= wK; rK++) {
              var QK = VK % Math.pow(iK, rK);
              XK[rK - 1] = QK / Math.pow(iK, rK - 1) - KK, VK -= QK
            }
          return aK
        }
      },
      66838: (KK, wK, iK) => {
        var pK = iK(66844),
          aK = iK(66847),
          AK = "undefined" !== typeof Float64Array;

        function XK(KK, wK) {
          return KK[0] - wK[0]
        }

        function VK() {
          var KK, wK = this.stride,
            iK = new Array(wK.length);
          for (KK = 0; KK < iK.length; ++KK) iK[KK] = [Math.abs(wK[KK]), KK];
          iK.sort(XK);
          var pK = new Array(iK.length);
          for (KK = 0; KK < pK.length; ++KK) pK[KK] = iK[KK][1];
          return pK
        }

        function rK(KK, wK) {
          var iK = ["View", wK, "d", KK].join("");
          wK < 0 && (iK = "View_Nil" + KK);
          var aK = "generic" === KK;
          if (-1 === wK) {
            var AK = "function " + iK + "(a){this.data=a;};var proto=" + iK + ".prototype;proto.dtype='" + KK + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + iK + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + iK + "(a){return new " + iK + "(a);}";
            return new Function(AK)()
          }
          if (0 === wK) {
            AK = "function " + iK + "(a,d) {this.data = a;this.offset = d};var proto=" + iK + ".prototype;proto.dtype='" + KK + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + iK + "_copy() {return new " + iK + "(this.data,this.offset)};proto.pick=function " + iK + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + iK + "_get(){return " + (aK ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + iK + "_set(v){return " + (aK ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + iK + "(a,b,c,d){return new " + iK + "(a,d)}";
            return new Function("TrivialArray", AK)(QK[KK][0])
          }
          AK = ["'use strict'"];
          var XK = pK(wK),
            rK = XK.map((function(KK) {
              return "i" + KK
            })),
            WK = "this.offset+" + XK.map((function(KK) {
              return "this.stride[" + KK + "]*i" + KK
            })).join("+"),
            UK = XK.map((function(KK) {
              return "b" + KK
            })).join(","),
            vK = XK.map((function(KK) {
              return "c" + KK
            })).join(",");
          AK.push("function " + iK + "(a," + UK + "," + vK + ",d){this.data=a", "this.shape=[" + UK + "]", "this.stride=[" + vK + "]", "this.offset=d|0}", "var proto=" + iK + ".prototype", "proto.dtype='" + KK + "'", "proto.dimension=" + wK), AK.push("Object.defineProperty(proto,'size',{get:function " + iK + "_size(){return " + XK.map((function(KK) {
            return "this.shape[" + KK + "]"
          })).join("*"), "}})"), 1 === wK ? AK.push("proto.order=[0]") : (AK.push("Object.defineProperty(proto,'order',{get:"), wK < 4 ? (AK.push("function " + iK + "_order(){"), 2 === wK ? AK.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === wK && AK.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : AK.push("ORDER})")), AK.push("proto.set=function " + iK + "_set(" + rK.join(",") + ",v){"), aK ? AK.push("return this.data.set(" + WK + ",v)}") : AK.push("return this.data[" + WK + "]=v}"), AK.push("proto.get=function " + iK + "_get(" + rK.join(",") + "){"), aK ? AK.push("return this.data.get(" + WK + ")}") : AK.push("return this.data[" + WK + "]}"), AK.push("proto.index=function " + iK + "_index(", rK.join(), "){return " + WK + "}"), AK.push("proto.hi=function " + iK + "_hi(" + rK.join(",") + "){return new " + iK + "(this.data," + XK.map((function(KK) {
            return ["(typeof i", KK, "!=='number'||i", KK, "<0)?this.shape[", KK, "]:i", KK, "|0"].join("")
          })).join(",") + "," + XK.map((function(KK) {
            return "this.stride[" + KK + "]"
          })).join(",") + ",this.offset)}");
          var sK = XK.map((function(KK) {
              return "a" + KK + "=this.shape[" + KK + "]"
            })),
            jK = XK.map((function(KK) {
              return "c" + KK + "=this.stride[" + KK + "]"
            }));
          AK.push("proto.lo=function " + iK + "_lo(" + rK.join(",") + "){var b=this.offset,d=0," + sK.join(",") + "," + jK.join(","));
          for (var tK = 0; tK < wK; ++tK) AK.push("if(typeof i" + tK + "==='number'&&i" + tK + ">=0){d=i" + tK + "|0;b+=c" + tK + "*d;a" + tK + "-=d}");
          AK.push("return new " + iK + "(this.data," + XK.map((function(KK) {
            return "a" + KK
          })).join(",") + "," + XK.map((function(KK) {
            return "c" + KK
          })).join(",") + ",b)}"), AK.push("proto.step=function " + iK + "_step(" + rK.join(",") + "){var " + XK.map((function(KK) {
            return "a" + KK + "=this.shape[" + KK + "]"
          })).join(",") + "," + XK.map((function(KK) {
            return "b" + KK + "=this.stride[" + KK + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (tK = 0; tK < wK; ++tK) AK.push("if(typeof i" + tK + "==='number'){d=i" + tK + "|0;if(d<0){c+=b" + tK + "*(a" + tK + "-1);a" + tK + "=ceil(-a" + tK + "/d)}else{a" + tK + "=ceil(a" + tK + "/d)}b" + tK + "*=d}");
          AK.push("return new " + iK + "(this.data," + XK.map((function(KK) {
            return "a" + KK
          })).join(",") + "," + XK.map((function(KK) {
            return "b" + KK
          })).join(",") + ",c)}");
          var RK = new Array(wK),
            cK = new Array(wK);
          for (tK = 0; tK < wK; ++tK) RK[tK] = "a[i" + tK + "]", cK[tK] = "b[i" + tK + "]";
          AK.push("proto.transpose=function " + iK + "_transpose(" + rK + "){" + rK.map((function(KK, wK) {
            return KK + "=(" + KK + "===undefined?" + wK + ":" + KK + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + iK + "(this.data," + RK.join(",") + "," + cK.join(",") + ",this.offset)}"), AK.push("proto.pick=function " + iK + "_pick(" + rK + "){var a=[],b=[],c=this.offset");
          for (tK = 0; tK < wK; ++tK) AK.push("if(typeof i" + tK + "==='number'&&i" + tK + ">=0){c=(c+this.stride[" + tK + "]*i" + tK + ")|0}else{a.push(this.shape[" + tK + "]);b.push(this.stride[" + tK + "])}");
          return AK.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), AK.push("return function construct_" + iK + "(data,shape,stride,offset){return new " + iK + "(data," + XK.map((function(KK) {
            return "shape[" + KK + "]"
          })).join(",") + "," + XK.map((function(KK) {
            return "stride[" + KK + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", AK.join("\n"))(QK[KK], VK)
        }
        var QK = {
          float32: [],
          float64: [],
          int8: [],
          int16: [],
          int32: [],
          uint8: [],
          uint16: [],
          uint32: [],
          array: [],
          uint8_clamped: [],
          bigint64: [],
          biguint64: [],
          buffer: [],
          generic: []
        };
        KK.exports = function(KK, wK, iK, pK) {
          if (void 0 === KK) return (0, QK.array[0])([]);
          "number" === typeof KK && (KK = [KK]), void 0 === wK && (wK = [KK.length]);
          var XK = wK.length;
          if (void 0 === iK) {
            iK = new Array(XK);
            for (var VK = XK - 1, WK = 1; VK >= 0; --VK) iK[VK] = WK, WK *= wK[VK]
          }
          if (void 0 === pK) {
            pK = 0;
            for (VK = 0; VK < XK; ++VK) iK[VK] < 0 && (pK -= (wK[VK] - 1) * iK[VK])
          }
          for (var UK = function(KK) {
              if (aK(KK)) return "buffer";
              if (AK) switch (Object.prototype.toString.call(KK)) {
                case "[object Float64Array]":
                  return "float64";
                case "[object Float32Array]":
                  return "float32";
                case "[object Int8Array]":
                  return "int8";
                case "[object Int16Array]":
                  return "int16";
                case "[object Int32Array]":
                  return "int32";
                case "[object Uint8Array]":
                  return "uint8";
                case "[object Uint16Array]":
                  return "uint16";
                case "[object Uint32Array]":
                  return "uint32";
                case "[object Uint8ClampedArray]":
                  return "uint8_clamped";
                case "[object BigInt64Array]":
                  return "bigint64";
                case "[object BigUint64Array]":
                  return "biguint64"
              }
              return Array.isArray(KK) ? "array" : "generic"
            }(KK), vK = QK[UK]; vK.length <= XK + 1;) vK.push(rK(UK, vK.length - 1));
          return (0, vK[XK + 1])(KK, wK, iK, pK)
        }
      },
      66897: (KK, wK, iK) => {
        var pK = iK(66900).integer,
          aK = iK(66907),
          AK = iK(66915);

        function XK(KK, wK) {
          for (var iK = 0, pK = 0; pK < KK.length; pK++) iK += Math.pow(KK[pK] - wK[pK], 2);
          return iK
        }

        function VK(KK, wK) {
          if ("function" === typeof KK.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = KK.shape, this.minDistance = KK.minDistance, this.maxDistance = KK.maxDistance || 2 * KK.minDistance, this.maxTries = Math.ceil(Math.max(1, KK.tries || 30)), this.rng = wK || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = AK(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var iK = 0; iK < this.dimension; iK++) this.gridShape.push(Math.ceil(this.shape[iK] / this.cellSize));
          this.grid = pK(this.gridShape)
        }
        VK.prototype.shape = null, VK.prototype.dimension = null, VK.prototype.minDistance = null, VK.prototype.maxDistance = null, VK.prototype.minDistancePlusEpsilon = null, VK.prototype.squaredMinDistance = null, VK.prototype.deltaDistance = null, VK.prototype.cellSize = null, VK.prototype.maxTries = null, VK.prototype.rng = null, VK.prototype.neighbourhood = null, VK.prototype.currentPoint = null, VK.prototype.processList = null, VK.prototype.samplePoints = null, VK.prototype.gridShape = null, VK.prototype.grid = null, VK.prototype.addRandomPoint = function() {
          for (var KK = new Array(this.dimension), wK = 0; wK < this.dimension; wK++) KK[wK] = this.rng() * this.shape[wK];
          return this.directAddPoint(KK)
        }, VK.prototype.addPoint = function(KK) {
          var wK, iK = !0;
          if (KK.length === this.dimension)
            for (wK = 0; wK < this.dimension && iK; wK++) iK = KK[wK] >= 0 && KK[wK] <= this.shape[wK];
          else iK = !1;
          return iK ? this.directAddPoint(KK) : null
        }, VK.prototype.directAddPoint = function(KK) {
          var wK, iK = 0,
            pK = this.grid.stride;
          for (this.processList.push(KK), this.samplePoints.push(KK), wK = 0; wK < this.dimension; wK++) iK += (KK[wK] / this.cellSize | 0) * pK[wK];
          return this.grid.data[iK] = this.samplePoints.length, KK
        }, VK.prototype.inNeighbourhood = function(KK) {
          var wK, iK, pK, aK, AK = this.dimension,
            VK = this.grid.stride;
          for (wK = 0; wK < this.neighbourhood.length; wK++) {
            for (iK = 0, pK = 0; pK < AK; pK++) {
              if ((aK = (KK[pK] / this.cellSize | 0) + this.neighbourhood[wK][pK]) < 0 || aK >= this.gridShape[pK]) {
                iK = -1;
                break
              }
              iK += aK * VK[pK]
            }
            if (-1 !== iK && 0 !== this.grid.data[iK] && XK(KK, this.samplePoints[this.grid.data[iK] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, VK.prototype.next = function() {
          for (var KK, wK, iK, pK, AK, XK, VK; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), pK = this.currentPoint, KK = 0; KK < this.maxTries; KK++) {
              for (XK = !0, iK = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (wK = this.rng() * Math.PI * 2, AK = [Math.cos(wK), Math.sin(wK)]) : AK = aK(this.dimension, this.rng), VK = 0; XK && VK < this.dimension; VK++) AK[VK] = pK[VK] + AK[VK] * iK, XK = AK[VK] >= 0 && AK[VK] < this.shape[VK];
              if (XK && !this.inNeighbourhood(AK)) return this.directAddPoint(AK)
            }
            KK === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, VK.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, VK.prototype.getAllPoints = function() {
          return this.samplePoints
        }, VK.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, VK.prototype.reset = function() {
          var KK = this.grid.data,
            wK = 0;
          for (wK = 0; wK < KK.length; wK++) KK[wK] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, KK.exports = VK
      },
      66926: (KK, wK, iK) => {
        var pK = iK(66900).array,
          aK = iK(66907),
          AK = iK(66915);

        function XK(KK, wK) {
          for (var iK = 0, pK = 0; pK < KK.length; pK++) iK += Math.pow(KK[pK] - wK[pK], 2);
          return Math.sqrt(iK)
        }

        function VK(KK, wK) {
          if ("function" !== typeof KK.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = KK.shape, this.minDistance = KK.minDistance, this.maxDistance = KK.maxDistance || 2 * KK.minDistance, this.maxTries = Math.ceil(Math.max(1, KK.tries || 30)), this.distanceFunction = KK.distanceFunction, this.bias = Math.max(0, Math.min(1, KK.bias || 0)), this.rng = wK || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = AK(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var iK = 0; iK < this.dimension; iK++) this.gridShape.push(Math.ceil(this.shape[iK] / this.cellSize));
          this.grid = pK(this.gridShape)
        }
        VK.prototype.shape = null, VK.prototype.dimension = null, VK.prototype.minDistance = null, VK.prototype.maxDistance = null, VK.prototype.minDistancePlusEpsilon = null, VK.prototype.deltaDistance = null, VK.prototype.cellSize = null, VK.prototype.maxTries = null, VK.prototype.distanceFunction = null, VK.prototype.bias = null, VK.prototype.rng = null, VK.prototype.neighbourhood = null, VK.prototype.currentPoint = null, VK.prototype.currentDistance = null, VK.prototype.processList = null, VK.prototype.samplePoints = null, VK.prototype.sampleDistance = null, VK.prototype.gridShape = null, VK.prototype.grid = null, VK.prototype.addRandomPoint = function() {
          for (var KK = new Array(this.dimension), wK = 0; wK < this.dimension; wK++) KK[wK] = this.rng() * this.shape[wK];
          return this.directAddPoint(KK)
        }, VK.prototype.addPoint = function(KK) {
          var wK, iK = !0;
          if (KK.length === this.dimension)
            for (wK = 0; wK < this.dimension && iK; wK++) iK = KK[wK] >= 0 && KK[wK] <= this.shape[wK];
          else iK = !1;
          return iK ? this.directAddPoint(KK) : null
        }, VK.prototype.directAddPoint = function(KK) {
          var wK, iK = 0,
            pK = this.grid.stride,
            aK = this.samplePoints.length;
          for (this.processList.push(aK), this.samplePoints.push(KK), this.sampleDistance.push(this.distanceFunction(KK)), wK = 0; wK < this.dimension; wK++) iK += (KK[wK] / this.cellSize | 0) * pK[wK];
          return this.grid.data[iK].push(aK), KK
        }, VK.prototype.inNeighbourhood = function(KK) {
          var wK, iK, pK, aK, AK, VK, rK = this.dimension,
            QK = this.grid.stride,
            WK = this.distanceFunction(KK);
          for (wK = 0; wK < this.neighbourhood.length; wK++) {
            for (iK = 0, pK = 0; pK < rK; pK++) {
              if ((aK = (KK[pK] / this.cellSize | 0) + this.neighbourhood[wK][pK]) < 0 || aK >= this.gridShape[pK]) {
                iK = -1;
                break
              }
              iK += aK * QK[pK]
            }
            if (-1 !== iK && this.grid.data[iK].length > 0)
              for (var UK = 0; UK < this.grid.data[iK].length; UK++) {
                AK = this.samplePoints[this.grid.data[iK][UK]], VK = this.sampleDistance[this.grid.data[iK][UK]];
                var vK = Math.min(VK, WK),
                  sK = vK + (Math.max(VK, WK) - vK) * this.bias;
                if (XK(KK, AK) < this.minDistance + this.deltaDistance * sK) return !0
              }
          }
          return !1
        }, VK.prototype.next = function() {
          for (var KK, wK, iK, pK, AK, XK, VK, rK; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var QK = this.processList.shift();
              this.currentPoint = this.samplePoints[QK], this.currentDistance = this.sampleDistance[QK]
            }
            for (pK = this.currentPoint, AK = this.currentDistance, KK = 0; KK < this.maxTries; KK++) {
              for (VK = !0, iK = this.minDistancePlusEpsilon + this.deltaDistance * (AK + (1 - AK) * this.bias), 2 === this.dimension ? (wK = this.rng() * Math.PI * 2, XK = [Math.cos(wK), Math.sin(wK)]) : XK = aK(this.dimension, this.rng), rK = 0; VK && rK < this.dimension; rK++) XK[rK] = pK[rK] + XK[rK] * iK, VK = XK[rK] >= 0 && XK[rK] < this.shape[rK];
              if (VK && !this.inNeighbourhood(XK)) return this.directAddPoint(XK)
            }
            KK === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, VK.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, VK.prototype.getAllPoints = function() {
          return this.samplePoints
        }, VK.prototype.getAllPointsWithDistance = function() {
          var KK, wK = new Array(this.samplePoints.length),
            iK = 0,
            pK = 0;
          for (iK = 0; iK < this.samplePoints.length; iK++) {
            for (KK = new Array(this.dimension + 1), pK = 0; pK < this.dimension; pK++) KK[pK] = this.samplePoints[iK][pK];
            KK[this.dimension] = this.sampleDistance[iK], wK[iK] = KK
          }
          return wK
        }, VK.prototype.reset = function() {
          var KK = this.grid.data,
            wK = 0;
          for (wK = 0; wK < KK.length; wK++) KK[wK] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, KK.exports = VK
      },
      66915: (KK, wK, iK) => {
        var pK = iK(66918);
        var aK = {};
        KK.exports = function(KK) {
          return aK[KK] || (aK[KK] = function(KK) {
            var wK, iK = pK(2, KK),
              aK = [];
            for (iK = iK.filter((function(wK) {
                for (var iK = 0, pK = 0; pK < KK; pK++) iK += Math.pow(Math.max(0, Math.abs(wK[pK]) - 1), 2);
                return iK < KK
              })), wK = 0; wK < KK; wK++) aK.push(0);
            return iK.push(aK), iK.sort((function(wK, iK) {
              var pK, aK = 0,
                AK = 0;
              for (pK = 0; pK < KK; pK++) aK += Math.pow(wK[pK], 2), AK += Math.pow(iK[pK], 2);
              return aK < AK ? -1 : aK > AK ? 1 : 0
            })), iK
          }(KK)), aK[KK]
        }
      },
      66891: (KK, wK, iK) => {
        var pK = iK(66897),
          aK = iK(66926);

        function AK(KK, wK) {
          this.shape = KK.shape, "function" === typeof KK.distanceFunction ? this.implementation = new aK(KK, wK) : this.implementation = new pK(KK, wK)
        }
        AK.prototype.implementation = null, AK.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, AK.prototype.addPoint = function(KK) {
          return this.implementation.addPoint(KK)
        }, AK.prototype.next = function() {
          return this.implementation.next()
        }, AK.prototype.fill = function() {
          return this.implementation.fill()
        }, AK.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, AK.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, AK.prototype.reset = function() {
          this.implementation.reset()
        }, KK.exports = AK
      },
      66907: KK => {
        KK.exports = function(KK, wK) {
          var iK, pK, aK, AK, XK, VK = new Array(KK),
            rK = Math.floor(KK / 2) << 1,
            QK = 0;
          for (XK = 0; XK < rK; XK += 2) iK = -2 * Math.log(wK()), pK = Math.sqrt(iK), aK = 2 * Math.PI * wK(), QK += iK, VK[XK] = pK * Math.cos(aK), VK[XK + 1] = pK * Math.sin(aK);
          if (KK % 2) {
            var WK = Math.sqrt(-2 * Math.log(wK())) * Math.cos(2 * Math.PI * wK());
            VK[KK - 1] = WK, QK += Math.pow(WK, 2)
          }
          for (AK = 1 / Math.sqrt(QK), XK = 0; XK < KK; ++XK) VK[XK] *= AK;
          return VK
        }
      },
      66900: KK => {
        KK.exports = {
          integer: function(KK) {
            var wK, iK = KK.length,
              pK = 1,
              aK = new Array(iK);
            for (wK = iK; wK > 0; wK--) aK[wK - 1] = pK, pK *= KK[wK - 1];
            return {
              stride: aK,
              data: new Uint32Array(pK)
            }
          },
          array: function(KK) {
            var wK, iK, pK = KK.length,
              aK = 1,
              AK = new Array(pK),
              XK = [];
            for (wK = pK; wK > 0; wK--) AK[wK - 1] = aK, aK *= KK[wK - 1];
            for (iK = 0; iK < aK; iK++) XK.push([]);
            return {
              stride: AK,
              data: XK
            }
          }
        }
      },
      43714: (KK, wK, iK) => {
        var pK = iK(43721);

        function aK(KK) {
          for (var wK, iK, aK = 0, AK = KK.length, XK = 0; XK < KK.length;) {
            for (wK = KK[XK], iK = 0; XK < AK && KK[XK] === wK;) ++XK, ++iK;
            aK += pK.log2(iK) / 7 | 0, aK += pK.log2(wK >>> 0) / 7 | 0, aK += 2
          }
          return aK
        }
        wK.size = aK, wK.encode = function(KK, wK) {
          wK || (wK = new Uint8Array(aK(KK)));
          for (var iK, pK, AK = 0, XK = wK.length, VK = 0; VK < KK.length;) {
            for (iK = KK[VK], pK = 0; VK < KK.length && KK[VK] === iK;) ++VK, ++pK;
            for (; AK < XK && pK >= 128;) wK[AK++] = 128 + (127 & pK), pK >>>= 7;
            if (AK >= XK) throw new Error("RLE buffer overflow");
            for (wK[AK++] = pK, iK >>>= 0; AK < XK && iK >= 128;) wK[AK++] = 128 + (127 & iK), iK >>>= 7;
            if (AK >= XK) throw new Error("RLE buffer overflow");
            wK[AK++] = iK
          }
          return wK
        }, wK.decode = function(KK, wK) {
          for (var iK, pK, aK, AK, XK = wK.length, VK = KK.length, rK = 0, QK = 0; QK < VK;) {
            for (iK = 0, pK = 0; QK < VK && KK[QK] >= 128;) iK += (127 & KK[QK++]) << pK, pK += 7;
            if (iK += KK[QK++] << pK, QK >= VK) throw new Error("RLE buffer underrun");
            if (rK + iK > XK) throw new Error("Chunk buffer overflow");
            for (aK = 0, pK = 0; QK < VK && KK[QK] >= 128;) aK += (127 & KK[QK++]) << pK, pK += 7;
            if (QK >= VK) throw new Error("RLE buffer underrun");
            for (aK += KK[QK++] << pK, AK = 0; AK < iK; ++AK) wK[rK++] = aK
          }
          return wK
        }
      },
      43721: (KK, wK) => {
        function iK(KK) {
          var wK = 32;
          return (KK &= -KK) && wK--, 65535 & KK && (wK -= 16), 16711935 & KK && (wK -= 8), 252645135 & KK && (wK -= 4), 858993459 & KK && (wK -= 2), 1431655765 & KK && (wK -= 1), wK
        }
        wK.INT_BITS = 32, wK.INT_MAX = 2147483647, wK.INT_MIN = -1 << 31, wK.sign = function(KK) {
          return (KK > 0) - (KK < 0)
        }, wK.abs = function(KK) {
          var wK = KK >> 31;
          return (KK ^ wK) - wK
        }, wK.min = function(KK, wK) {
          return wK ^ (KK ^ wK) & -(KK < wK)
        }, wK.max = function(KK, wK) {
          return KK ^ (KK ^ wK) & -(KK < wK)
        }, wK.isPow2 = function(KK) {
          return !(KK & KK - 1) && !!KK
        }, wK.log2 = function(KK) {
          var wK, iK;
          return wK = (KK > 65535) << 4, wK |= iK = ((KK >>>= wK) > 255) << 3, wK |= iK = ((KK >>>= iK) > 15) << 2, (wK |= iK = ((KK >>>= iK) > 3) << 1) | (KK >>>= iK) >> 1
        }, wK.log10 = function(KK) {
          return KK >= 1e9 ? 9 : KK >= 1e8 ? 8 : KK >= 1e7 ? 7 : KK >= 1e6 ? 6 : KK >= 1e5 ? 5 : KK >= 1e4 ? 4 : KK >= 1e3 ? 3 : KK >= 100 ? 2 : KK >= 10 ? 1 : 0
        }, wK.popCount = function(KK) {
          return 16843009 * ((KK = (858993459 & (KK -= KK >>> 1 & 1431655765)) + (KK >>> 2 & 858993459)) + (KK >>> 4) & 252645135) >>> 24
        }, wK.countTrailingZeros = iK, wK.nextPow2 = function(KK) {
          return KK += 0 === KK, --KK, KK |= KK >>> 1, KK |= KK >>> 2, KK |= KK >>> 4, KK |= KK >>> 8, (KK |= KK >>> 16) + 1
        }, wK.prevPow2 = function(KK) {
          return KK |= KK >>> 1, KK |= KK >>> 2, KK |= KK >>> 4, KK |= KK >>> 8, (KK |= KK >>> 16) - (KK >>> 1)
        }, wK.parity = function(KK) {
          return KK ^= KK >>> 16, KK ^= KK >>> 8, KK ^= KK >>> 4, 27030 >>> (KK &= 15) & 1
        };
        var pK = new Array(256);
        ! function(KK) {
          for (var wK = 0; wK < 256; ++wK) {
            var iK = wK,
              pK = wK,
              aK = 7;
            for (iK >>>= 1; iK; iK >>>= 1) pK <<= 1, pK |= 1 & iK, --aK;
            KK[wK] = pK << aK & 255
          }
        }(pK), wK.reverse = function(KK) {
          return pK[255 & KK] << 24 | pK[KK >>> 8 & 255] << 16 | pK[KK >>> 16 & 255] << 8 | pK[KK >>> 24 & 255]
        }, wK.interleave2 = function(KK, wK) {
          return (KK = 1431655765 & ((KK = 858993459 & ((KK = 252645135 & ((KK = 16711935 & ((KK &= 65535) | KK << 8)) | KK << 4)) | KK << 2)) | KK << 1)) | (wK = 1431655765 & ((wK = 858993459 & ((wK = 252645135 & ((wK = 16711935 & ((wK &= 65535) | wK << 8)) | wK << 4)) | wK << 2)) | wK << 1)) << 1
        }, wK.deinterleave2 = function(KK, wK) {
          return (KK = 65535 & ((KK = 16711935 & ((KK = 252645135 & ((KK = 858993459 & ((KK = KK >>> wK & 1431655765) | KK >>> 1)) | KK >>> 2)) | KK >>> 4)) | KK >>> 16)) << 16 >> 16
        }, wK.interleave3 = function(KK, wK, iK) {
          return KK = 1227133513 & ((KK = 3272356035 & ((KK = 251719695 & ((KK = 4278190335 & ((KK &= 1023) | KK << 16)) | KK << 8)) | KK << 4)) | KK << 2), (KK |= (wK = 1227133513 & ((wK = 3272356035 & ((wK = 251719695 & ((wK = 4278190335 & ((wK &= 1023) | wK << 16)) | wK << 8)) | wK << 4)) | wK << 2)) << 1) | (iK = 1227133513 & ((iK = 3272356035 & ((iK = 251719695 & ((iK = 4278190335 & ((iK &= 1023) | iK << 16)) | iK << 8)) | iK << 4)) | iK << 2)) << 2
        }, wK.deinterleave3 = function(KK, wK) {
          return (KK = 1023 & ((KK = 4278190335 & ((KK = 251719695 & ((KK = 3272356035 & ((KK = KK >>> wK & 1227133513) | KK >>> 2)) | KK >>> 4)) | KK >>> 8)) | KK >>> 16)) << 22 >> 22
        }, wK.nextCombination = function(KK) {
          var wK = KK | KK - 1;
          return wK + 1 | (~wK & -~wK) - 1 >>> iK(KK) + 1
        }
      },
      702: KK => {
        function wK(KK) {
          var wK = new Error("Cannot find module '" + KK + "'");
          throw wK.code = "MODULE_NOT_FOUND", wK
        }
        wK.keys = () => [], wK.resolve = wK, wK.id = 702, KK.exports = wK
      }
    },
    wK = {};

  function iK(pK) {
    var aK = wK[pK];
    if (void 0 !== aK) return aK.exports;
    var AK = wK[pK] = {
      exports: {}
    };
    return KK[pK](AK, AK.exports, iK), AK.exports
  }
  iK.m = KK, iK.n = KK => {
    var wK = KK && KK.__esModule ? () => KK.default : () => KK;
    return iK.d(wK, {
      a: wK
    }), wK
  }, iK.d = (KK, wK) => {
    for (var pK in wK) iK.o(wK, pK) && !iK.o(KK, pK) && Object.defineProperty(KK, pK, {
      enumerable: !0,
      get: wK[pK]
    })
  }, iK.f = {}, iK.e = KK => Promise.all(Object.keys(iK.f).reduce(((wK, pK) => (iK.f[pK](KK, wK), wK)), [])), iK.u = KK => "static/js/49qi7v." + (97 === KK ? "worldgenTables" : KK) + "." + {
    97: "8f461538",
    101: "6f263a49",
    102: "4fba2b5f",
    103: "9bd688a8",
    104: "0eac2e15",
    105: "6b44a886"
  } [KK] + ".chunk.js", iK.miniCssF = KK => {}, iK.o = (KK, wK) => Object.prototype.hasOwnProperty.call(KK, wK), iK.r = KK => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(KK, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(KK, "__esModule", {
      value: !0
    })
  }, iK.j = 98, iK.p = "/", (() => {
    var KK = iK.u,
      wK = iK.e,
      pK = {},
      aK = {};
    iK.u = function(wK) {
      return KK(wK) + (pK.hasOwnProperty(wK) ? "?" + pK[wK] : "")
    }, iK.e = function(AK) {
      return wK(AK).catch((function(wK) {
        var XK = aK.hasOwnProperty(AK) ? aK[AK] : 4;
        if (XK < 1) {
          var VK = KK(AK);
          if (wK.message = "Loading chunk " + AK + " failed after 4 retries.\n(" + VK + ")", wK.request = VK, pK[AK] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete aK[AK]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === wK.code) {
            var rK = iK.miniCssF(AK);
            wK.message = wK.message.replace("Loading chunk", "Loading CSS chunk").replace(VK, rK), wK.request = rK, "function" === typeof reportError ? reportError(wK) : console.error(wK);
            var QK = [];
            return iK.f.j(AK, QK), Promise.all(QK)
          }
          throw wK
        }
        return new Promise((function(KK) {
          var wK = 4 - XK + 1;
          setTimeout((function() {
            var wK = "cache-bust=" + Date.now();
            pK[AK] = wK, aK[AK] = XK - 1, KK(iK.e(AK))
          }), function(KK) {
            return 500 * Math.pow(2, KK)
          }(wK))
        }))
      }))
    }
  })(), (() => {
    var KK = {
        98: 0
      },
      wK = wK => {
        var pK, aK, AK = wK.ids,
          XK = wK.modules,
          VK = wK.runtime,
          rK = 0;
        for (pK in XK) iK.o(XK, pK) && (iK.m[pK] = XK[pK]);
        for (VK && VK(iK); rK < AK.length; rK++) aK = AK[rK], iK.o(KK, aK) && KK[aK] && KK[aK][0](), KK[AK[rK]] = 0
      };
    iK.f.j = (pK, aK) => {
      var AK = iK.o(KK, pK) ? KK[pK] : void 0;
      if (0 !== AK)
        if (AK) aK.push(AK[1]);
        else {
          var XK = import("../../" + iK.u(pK)).then(wK, (wK => {
            throw 0 !== KK[pK] && (KK[pK] = void 0), wK
          }));
          XK = Promise.race([XK, new Promise((wK => AK = KK[pK] = [wK]))]);
          aK.push(AK[1] = XK)
        }
    }
  })();
  var pK = {};

  function aK(KK, wK, iK) {
    wK in KK || Object.defineProperty(KK, wK, {
      value: iK,
      writable: !0,
      configurable: !0
    })
  }

  function AK(KK) {
    const wK = Math.trunc(KK) || 0,
      iK = wK < 0 ? this.length + wK : wK;
    return iK < 0 || iK >= this.length ? void 0 : this[iK]
  }

  function XK(KK, wK) {
    for (let iK = this.length - 1; iK >= 0; iK--)
      if (KK.call(wK, this[iK], iK, this)) return iK;
    return -1
  }

  function VK(KK, wK) {
    const iK = XK.call(this, KK, wK);
    return -1 === iK ? void 0 : this[iK]
  }
  iK.r(pK), iK.d(pK, {
    dv: () => vK,
    fv: () => sK,
    ev: () => lw,
    fi: () => jK,
    default: () => kw,
    initSync: () => Ew,
    op: () => tK,
    ov: () => RK,
    Fv: () => cK,
    Zv: () => PK,
    xv: () => uK,
    yv: () => YK,
    zv: () => qK,
    Sv: () => gK,
    mv: () => IK,
    Tv: () => LK,
    Gv: () => HK,
    Ev: () => hK,
    kv: () => NK,
    lv: () => bK,
    nv: () => CK,
    Bv: () => DK,
    Ks: () => JK,
    ws: () => MK,
    ps: () => OK,
    Xs: () => dK,
    Vs: () => fK,
    Qs: () => eK,
    Ws: () => oK,
    Us: () => FK,
    ss: () => ZK,
    Rs: () => xK,
    Ps: () => yK,
    Ys: () => zK,
    qs: () => SK,
    gs: () => mK,
    Is: () => TK,
    Ls: () => GK,
    Hs: () => EK,
    hs: () => kK,
    Ns: () => lK,
    bs: () => nK,
    Cs: () => BK,
    Ds: () => Kw,
    Ms: () => ww,
    Os: () => iw,
    ds: () => pw,
    fs: () => aw,
    es: () => Aw,
    os: () => Xw,
    Fs: () => Vw,
    Zs: () => rw,
    xs: () => Qw,
    ys: () => Ww,
    zs: () => Uw,
    Ss: () => vw
  }), aK(Object, "hasOwn", ((KK, wK) => Object.prototype.hasOwnProperty.call(KK, wK)));
  const rK = Object.getPrototypeOf(Uint8Array.prototype);
  for (const Ka of [Array.prototype, rK]) aK(Ka, "at", AK), aK(Ka, "findLast", VK), aK(Ka, "findLastIndex", XK);
  aK(String.prototype, "at", AK), aK(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var QK = iK(66838),
    WK = iK.n(QK);

  function UK(KK, wK, iK) {
    const pK = function(KK) {
      return KK instanceof WebAssembly.RuntimeError ? /unreachable/i.test(KK.message) ? "unreachable" : /out of bounds/i.test(KK.message) ? "out_of_bounds" : "runtime_error" : (KK instanceof RangeError || KK instanceof Error && "InternalError" === KK.name) && /call stack|recursion/i.test(KK.message) ? "stack_overflow" : "js_error"
    }(KK);
    if ("unreachable" !== pK) return {
      kind: pK,
      panic: null,
      refusedBytes: 0
    };
    const aK = wK(),
      AK = iK();
    return {
      kind: pK,
      panic: AK > 0 ? null : aK,
      refusedBytes: AK
    }
  }
  class vK {
    __destroy_into_raw() {
      this.__wbg_generation !== jw && Rw("dv");
      const KK = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Pw.unregister(this), KK
    }
    free() {
      if (this.__wbg_generation !== jw) return void(this.__wbg_ptr = 0);
      const KK = this.__destroy_into_raw();
      mw.qoqJ(KK, 0)
    }
    encode(KK) {
      this.__wbg_generation !== jw && Rw("dv");
      const wK = fw(KK, mw.fa7q, mw.cf8s),
        iK = Tw;
      mw.S8WP(this.__wbg_ptr, wK, iK)
    }
    ks(KK) {
      this.__wbg_generation !== jw && Rw("dv");
      const wK = fw(KK, mw.fa7q, mw.cf8s),
        iK = Tw;
      mw.JAD4(this.__wbg_ptr, wK, iK)
    }
    ls() {
      this.__wbg_generation !== jw && Rw("dv");
      return mw.s0EM(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const KK = mw.Q6FR();
      return this.__wbg_ptr = KK, this.__wbg_generation = jw, Pw.register(this, this.__wbg_ptr, this), this
    }
    ns() {
      this.__wbg_generation !== jw && Rw("dv");
      return mw.hXOr(this.__wbg_ptr) >>> 0
    }
    Bs() {
      this.__wbg_generation !== jw && Rw("dv");
      return mw.Jmby(this.__wbg_ptr) >>> 0
    }
    Es() {
      this.__wbg_generation !== jw && Rw("dv");
      return mw.C7qa(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (vK.prototype[Symbol.dispose] = vK.prototype.free);
  class sK {
    __destroy_into_raw() {
      this.__wbg_generation !== jw && Rw("fv");
      const KK = this.__wbg_ptr;
      return this.__wbg_ptr = 0, uw.unregister(this), KK
    }
    free() {
      if (this.__wbg_generation !== jw) return void(this.__wbg_ptr = 0);
      const KK = this.__destroy_into_raw();
      mw.KAcJ(KK, 0)
    }
    init(KK) {
      this.__wbg_generation !== jw && Rw("fv");
      return mw.ycDZ(this.__wbg_ptr, KK) >>> 0
    }
    Kj(KK) {
      this.__wbg_generation !== jw && Rw("fv");
      return mw.gxsR(this.__wbg_ptr, KK) >>> 0
    }
    constructor(KK) {
      const wK = mw.QUJE(void 0 === (iK = KK) || null === iK ? Number.MAX_SAFE_INTEGER : KK >>> 0);
      var iK;
      return this.__wbg_ptr = wK, this.__wbg_generation = jw, uw.register(this, this.__wbg_ptr, this), this
    }
    wj() {
      this.__wbg_generation !== jw && Rw("fv");
      return mw.kkmj(this.__wbg_ptr) >>> 0
    }
    ij() {
      this.__wbg_generation !== jw && Rw("fv");
      return mw.xOza(this.__wbg_ptr) >>> 0
    }
    run(KK) {
      this.__wbg_generation !== jw && Rw("fv");
      return mw.wUlk(this.__wbg_ptr, KK) >>> 0
    }
  }

  function jK(KK, wK) {
    const iK = fw(KK, mw.fa7q, mw.cf8s),
      pK = Tw,
      aK = mw.uDWY(iK, pK, wK);
    if (aK[1]) throw ow(aK[0])
  }

  function tK() {
    mw.fDhX()
  }

  function RK() {
    return mw.k3VO() >>> 0
  }

  function cK(KK) {
    return 0 !== mw.ZIEv(KK)
  }

  function PK(KK) {
    return 0 !== mw.J4k5(KK)
  }

  function uK(KK) {
    mw.loiW(KK)
  }

  function YK() {
    return mw.MiGg() >>> 0
  }

  function qK() {
    return mw.Z0zl() >>> 0
  }

  function gK() {
    return 0 !== mw.yXAm()
  }

  function IK() {
    return mw.ClYc() >>> 0
  }

  function LK() {
    let KK, wK;
    try {
      const iK = mw.upZy();
      return KK = iK[0], wK = iK[1], Lw(iK[0], iK[1])
    } finally {
      mw.TKNG(KK, wK, 1)
    }
  }

  function HK(KK) {
    mw.rlrU(Yw(KK))
  }

  function hK(KK) {
    const wK = Mw(KK, mw.fa7q),
      iK = Tw;
    return mw.iukc(wK, iK) >>> 0
  }

  function NK(KK, wK, iK) {
    return mw.FmvY(KK, wK, iK) >>> 0
  }

  function bK() {
    return mw.RgE8() >>> 0
  }

  function CK(KK, wK, iK, pK, aK) {
    return mw.pffh(KK, wK, iK, pK, aK) >>> 0
  }

  function DK() {
    return mw.p8B0() >>> 0
  }

  function JK() {
    return mw.YTg4() >>> 0
  }

  function MK(KK, wK, iK, pK, aK) {
    const AK = Ow(aK, mw.fa7q),
      XK = Tw;
    return mw.wXsc(KK, wK, iK, pK, AK, XK) >>> 0
  }

  function OK(KK, wK, iK, pK, aK, AK, XK, VK) {
    return mw.br3T(KK, wK, iK, pK, aK, AK, XK, VK) >>> 0
  }

  function dK() {
    return mw.JiwH() >>> 0
  }

  function fK() {
    return mw.v8eK() >>> 0
  }

  function eK(KK, wK) {
    const iK = dw(KK, mw.fa7q),
      pK = Tw,
      aK = Mw(wK, mw.fa7q),
      AK = Tw;
    return mw.qeua(iK, pK, aK, AK) >>> 0
  }

  function oK() {
    return mw.bdqX() >>> 0
  }

  function FK(KK, wK, iK, pK, aK, AK) {
    return mw.nCBH(KK, wK, iK, pK, aK, AK) >>> 0
  }

  function ZK(KK, wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, cK, PK, uK, YK) {
    const qK = Mw(pK, mw.fa7q),
      gK = Tw,
      IK = Mw(aK, mw.fa7q),
      LK = Tw,
      HK = Mw(AK, mw.fa7q),
      hK = Tw,
      NK = Mw(XK, mw.fa7q),
      bK = Tw,
      CK = Ow(VK, mw.fa7q),
      DK = Tw,
      JK = dw(rK, mw.fa7q),
      MK = Tw,
      OK = Ow(QK, mw.fa7q),
      dK = Tw,
      fK = Ow(WK, mw.fa7q),
      eK = Tw,
      oK = Ow(UK, mw.fa7q),
      FK = Tw,
      ZK = Ow(vK, mw.fa7q),
      xK = Tw,
      yK = Ow(sK, mw.fa7q),
      zK = Tw,
      SK = Ow(tK, mw.fa7q),
      mK = Tw;
    return mw.aO9b(KK, wK, iK, qK, gK, IK, LK, HK, hK, NK, bK, CK, DK, JK, MK, OK, dK, fK, eK, oK, FK, ZK, xK, yK, zK, jK, SK, mK, RK, cK, PK, uK, YK) >>> 0
  }

  function xK(KK, wK, iK) {
    const pK = Mw(wK, mw.fa7q),
      aK = Tw,
      AK = Mw(iK, mw.fa7q),
      XK = Tw;
    return mw.yQZJ(KK, pK, aK, AK, XK)
  }

  function yK() {
    return mw.g4hR() >>> 0
  }

  function zK(KK, wK, iK, pK, aK) {
    const AK = function(KK, wK) {
        const iK = wK(1 * KK.length, 1) >>> 0;
        return bw().set(KK, iK / 1), Tw = KK.length, iK
      }(pK, mw.fa7q),
      XK = Tw,
      VK = Ow(aK, mw.fa7q),
      rK = Tw;
    return mw.uXCQ(KK, wK, iK, AK, XK, VK, rK)
  }

  function SK(KK, wK, iK, pK, aK) {
    const AK = Ow(KK, mw.fa7q),
      XK = Tw,
      VK = Ow(wK, mw.fa7q),
      rK = Tw,
      QK = Ow(iK, mw.fa7q),
      WK = Tw,
      UK = Ow(pK, mw.fa7q),
      vK = Tw,
      sK = Ow(aK, mw.fa7q),
      jK = Tw;
    mw.uWw9(AK, XK, VK, rK, QK, WK, UK, vK, sK, jK)
  }

  function mK(KK, wK, iK, pK) {
    mw.bRXR(KK, wK, iK, pK)
  }

  function TK(KK, wK) {
    const iK = dw(KK, mw.fa7q),
      pK = Tw,
      aK = Mw(wK, mw.fa7q),
      AK = Tw;
    return mw.iVD6(iK, pK, aK, AK) >>> 0
  }

  function GK(KK, wK, iK, pK, aK) {
    return mw.WsUY(KK, wK, iK, pK, aK) >>> 0
  }

  function EK() {
    return mw.zMxu() >>> 0
  }

  function kK(KK, wK, iK, pK) {
    const aK = Mw(KK, mw.fa7q),
      AK = Tw,
      XK = Ow(wK, mw.fa7q),
      VK = Tw,
      rK = dw(iK, mw.fa7q),
      QK = Tw,
      WK = dw(pK, mw.fa7q),
      UK = Tw;
    return mw.Dvt0(aK, AK, XK, VK, rK, QK, WK, UK) >>> 0
  }

  function lK(KK, wK, iK, pK, aK, AK, XK) {
    const VK = Mw(KK, mw.fa7q),
      rK = Tw,
      QK = Ow(wK, mw.fa7q),
      WK = Tw,
      UK = dw(iK, mw.fa7q),
      vK = Tw,
      sK = dw(pK, mw.fa7q),
      jK = Tw,
      tK = dw(aK, mw.fa7q),
      RK = Tw;
    return mw.GdaL(VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, AK, XK) >>> 0
  }

  function nK(KK, wK, iK) {
    return mw.giok(KK, wK, iK)
  }

  function BK() {
    mw.hb0E()
  }

  function Kw(KK, wK, iK, pK, aK) {
    const AK = Mw(KK, mw.fa7q),
      XK = Tw,
      VK = mw.esNJ(AK, XK, wK, iK, pK, aK);
    let rK;
    return 0 !== VK[0] && (rK = qw(VK[0], VK[1]).slice(), mw.TKNG(VK[0], 8 * VK[1], 8)), rK
  }

  function ww(KK, wK, iK, pK, aK, AK, XK) {
    try {
      const VK = Mw(KK, mw.fa7q),
        rK = Tw,
        QK = mw.zgAB(VK, rK, wK, iK, pK, aK, AK, function(KK) {
          if (1 == ew) throw new Error("out of js stack");
          return Dw[--ew] = KK, ew
        }(XK));
      let WK;
      return 0 !== QK[0] && (WK = qw(QK[0], QK[1]).slice(), mw.TKNG(QK[0], 8 * QK[1], 8)), WK
    } finally {
      Dw[ew++] = void 0
    }
  }

  function iw(KK, wK, iK, pK, aK, AK, XK) {
    const VK = dw(KK, mw.fa7q),
      rK = Tw,
      QK = Mw(wK, mw.fa7q),
      WK = Tw,
      UK = dw(pK, mw.fa7q),
      vK = Tw,
      sK = Mw(aK, mw.fa7q),
      jK = Tw,
      tK = dw(AK, mw.fa7q),
      RK = Tw,
      cK = Mw(XK, mw.fa7q),
      PK = Tw;
    return mw.DUbj(VK, rK, QK, WK, iK, UK, vK, sK, jK, tK, RK, cK, PK) >>> 0
  }

  function pw() {
    return mw.Dp9q() >>> 0
  }

  function aw() {
    return mw.y9j1() >>> 0
  }

  function Aw(KK, wK, iK, pK, aK, AK) {
    return mw.jrft(KK, wK, iK, pK, aK, AK) >>> 0
  }

  function Xw(KK, wK, iK, pK, aK, AK, XK, VK) {
    return mw.R1sR(KK, wK, iK, pK, aK, AK, XK, VK) >>> 0
  }

  function Vw() {
    return mw.rXQR() >>> 0
  }

  function rw() {
    return mw.UoOL() >>> 0
  }

  function Qw() {
    return mw.aDSb() >>> 0
  }

  function Ww() {
    return mw.glQp() >>> 0
  }

  function Uw(KK, wK, iK, pK) {
    return mw.fzb8(KK, wK, iK, pK) >>> 0
  }

  function vw() {
    return mw.XcwH() >>> 0
  }

  function sw() {
    return {
      __proto__: null,
      KhIH: {
        __proto__: null,
        dV9b: function(KK, wK) {
          return Yw(Error(Lw(KK, wK)))
        },
        l6Pf: function(KK, wK) {
          throw new Error(Lw(KK, wK))
        },
        xSPP: function(KK, wK, iK, pK) {
          return Cw(KK).call(Cw(wK), iK, pK)
        },
        WOLN: function(KK) {
          Cw(KK).call()
        },
        gc5v: function(KK, wK) {
          console.error(Lw(KK, wK))
        },
        h36V: function(KK) {
          ow(KK)
        }
      }
    }
  }
  Symbol.dispose && (sK.prototype[Symbol.dispose] = sK.prototype.free);
  let jw = 0;

  function tw(KK) {
    if ("undefined" === typeof FinalizationRegistry) return {
      register: () => {},
      unregister: () => {}
    };
    const wK = jw;
    return new FinalizationRegistry((iK => {
      wK === jw && void 0 !== mw && KK(iK)
    }))
  }

  function Rw(KK) {
    throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${KK} was used after its instance was recycled (__wbg_reset)`)
  }
  let Pw = tw((KK => mw.qoqJ(KK, 1))),
    uw = tw((KK => mw.KAcJ(KK, 1)));

  function Yw(KK) {
    Jw === Dw.length && Dw.push(Dw.length + 1);
    const wK = Jw;
    return Jw = Dw[wK], Dw[wK] = KK, wK
  }

  function qw(KK, wK) {
    return KK >>>= 0, Iw().subarray(KK / 8, KK / 8 + wK)
  }
  let gw = null;

  function Iw() {
    return null !== gw && 0 !== gw.byteLength || (gw = new Float64Array(mw.memory.buffer)), gw
  }

  function Lw(KK, wK) {
    return function(KK, wK) {
      xw += wK, xw >= Zw && (Fw = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), Fw.decode(), xw = wK);
      return Fw.decode(bw().subarray(KK, KK + wK))
    }(KK >>> 0, wK)
  }
  let Hw = null;
  let hw = null;
  let Nw = null;

  function bw() {
    return null !== Nw && 0 !== Nw.byteLength || (Nw = new Uint8Array(mw.memory.buffer)), Nw
  }

  function Cw(KK) {
    return Dw[KK]
  }
  let Dw = new Array(1024).fill(void 0);
  Dw.push(void 0, null, !0, !1);
  let Jw = Dw.length;

  function Mw(KK, wK) {
    const iK = wK(2 * KK.length, 2) >>> 0;
    return (null !== Hw && 0 !== Hw.byteLength || (Hw = new Uint16Array(mw.memory.buffer)), Hw).set(KK, iK / 2), Tw = KK.length, iK
  }

  function Ow(KK, wK) {
    const iK = wK(4 * KK.length, 4) >>> 0;
    return (null !== hw && 0 !== hw.byteLength || (hw = new Uint32Array(mw.memory.buffer)), hw).set(KK, iK / 4), Tw = KK.length, iK
  }

  function dw(KK, wK) {
    const iK = wK(8 * KK.length, 8) >>> 0;
    return Iw().set(KK, iK / 8), Tw = KK.length, iK
  }

  function fw(KK, wK, iK) {
    if (void 0 === iK) {
      const iK = yw.encode(KK),
        pK = wK(iK.length, 1) >>> 0;
      return bw().subarray(pK, pK + iK.length).set(iK), Tw = iK.length, pK
    }
    let pK = KK.length,
      aK = wK(pK, 1) >>> 0;
    const AK = bw();
    let XK = 0;
    for (; XK < pK; XK++) {
      const wK = KK.charCodeAt(XK);
      if (wK > 127) break;
      AK[aK + XK] = wK
    }
    if (XK !== pK) {
      0 !== XK && (KK = KK.slice(XK)), aK = iK(aK, pK, pK = XK + 3 * KK.length, 1) >>> 0;
      const wK = bw().subarray(aK + XK, aK + pK);
      XK += yw.encodeInto(KK, wK).written, aK = iK(aK, pK, XK, 1) >>> 0
    }
    return Tw = XK, aK
  }
  let ew = 1024;

  function ow(KK) {
    const wK = Cw(KK);
    return function(KK) {
      KK < 1028 || (Dw[KK] = Jw, Jw = KK)
    }(KK), wK
  }
  let Fw = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  Fw.decode();
  const Zw = 2146435072;
  let xw = 0;
  const yw = new TextEncoder;
  "encodeInto" in yw || (yw.encodeInto = function(KK, wK) {
    const iK = yw.encode(KK);
    return wK.set(iK), {
      read: KK.length,
      written: iK.length
    }
  });
  let zw, Sw, mw, Tw = 0;

  function Gw(KK, wK) {
    return Sw = KK, mw = KK.exports, zw = wK, gw = null, Hw = null, hw = null, Nw = null, mw.vWjs(), mw
  }

  function Ew(KK) {
    if (void 0 !== mw) return mw;
    void 0 !== KK && (Object.getPrototypeOf(KK) === Object.prototype ? ({
      module: KK
    } = KK) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const wK = sw();
    KK instanceof WebAssembly.Module || (KK = new WebAssembly.Module(KK));
    return Gw(new WebAssembly.Instance(KK, wK), KK)
  }
  async function kw(KK) {
    if (void 0 !== mw) return mw;
    void 0 !== KK && (Object.getPrototypeOf(KK) === Object.prototype ? ({
      module_or_path: KK
    } = KK) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const wK = sw();
    ("string" === typeof KK || "function" === typeof Request && KK instanceof Request || "function" === typeof URL && KK instanceof URL) && (KK = fetch(KK));
    const {
      instance: iK,
      module: pK
    } = await async function(KK, wK) {
      if ("function" === typeof Response && KK instanceof Response) {
        if (!KK.ok) throw new Error(`failed to fetch Wasm: ${KK.status} ${KK.statusText} fetching '${KK.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(KK, wK)
        } catch (iK) {
          if (! function(KK) {
              switch (KK) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(KK.type) || "application/wasm" === KK.headers.get("Content-Type")) throw iK;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", iK)
        }
        const pK = await KK.arrayBuffer();
        return await WebAssembly.instantiate(pK, wK)
      } {
        const iK = await WebAssembly.instantiate(KK, wK);
        return iK instanceof WebAssembly.Instance ? {
          instance: iK,
          module: KK
        } : iK
      }
    }(await KK, wK);
    return Gw(iK, pK)
  }

  function lw() {
    mw = void 0, Sw = void 0, gw = null, Hw = null, hw = null, Nw = null, Dw = new Array(1024).fill(void 0), Dw.push(void 0, null, !0, !1), Jw = Dw.length, jw++, Pw = tw((KK => mw.qoqJ(KK, 1))), uw = tw((KK => mw.KAcJ(KK, 1)))
  }
  class nw extends Error {
    retryable;
    constructor(KK, wK, iK) {
      super(KK, iK), this.retryable = wK
    }
  }
  class Bw extends nw {
    linkAlive;
    constructor(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(KK, wK), this.linkAlive = iK
    }
  }
  class Ki extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((KK, wK) => wK.toString(16).padStart(2, "0"))), new Set;
  let wi = "unloaded",
    ii = null,
    ai = null,
    Ai = !1,
    Xi = null,
    Vi = null;
  const ri = new Set;
  new Set;
  let Qi = null,
    Wi = null,
    Ui = null,
    vi = !1,
    si = 0;

  function ji() {
    return "ready" === wi
  }

  function ti() {
    return wi
  }

  function Ri() {
    return null === ii ? "not failed" : `${ii}: ${(KK=ai)instanceof Error?`${KK.name}: ${KK.message}`:String(KK)}`;
    var KK
  }

  function ci() {
    if (!ji()) throw new Error(`Bloxd wasm is not ready (${ti()}): check isBloxdWasmReady() first`);
    return Qi
  }

  function Pi() {
    return Ui
  }

  function ui() {
    if (!Vi || 0 === si) return 0;
    const KK = new Uint32Array(Vi.buffer, si, 1),
      wK = KK[0] ?? 0;
    return KK[0] = 0, wK
  }

  function Yi() {
    if (!Vi) throw new Error("Bloxd wasm has not been instantiated");
    return Vi
  }

  function qi(KK, wK) {
    let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (gi()) {
      let aK;
      try {
        aK = KK()
      } catch (pK) {
        return Li(pK, function(KK) {
          return KK instanceof Ki ? "integrity" : KK instanceof Bw ? "timeout" : KK instanceof nw ? "fetch" : "compile"
        }(pK)), !1
      }
      try {
        Ii(iK, wK, aK, wK.initSync({
          module: aK
        }))
      } catch (pK) {
        Li(pK, "instantiate")
      }
    }
    return ji()
  }

  function gi() {
    return "unloaded" === wi && (wi = "loading", !0)
  }

  function Ii(KK, wK, iK, pK) {
    Wi = KK, Qi = wK, Xi = iK, Vi = pK.memory;
    const {
      mv: aK
    } = wK;
    si = "function" === typeof aK ? aK() : 0, wi = "ready",
      function() {
        if (vi) return;
        vi = !0;
        const KK = console.error;
        console.error = function() {
          for (var wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
          const [aK] = iK;
          "string" === typeof aK && aK.startsWith("panicked at") && (Ui = aK, ui()), KK.apply(console, iK)
        }
      }()
  }

  function Li(KK, wK) {
    wi = "failed", ii = wK, ai = KK, Ai = !1, console.error(`Bloxd wasm failed (${wK}):`, KK);
    const iK = [...ri];
    ri.clear();
    for (const pK of iK) Hi(pK)
  }

  function Hi(KK) {
    try {
      KK()
    } catch (wK) {
      console.error("A Bloxd wasm failure listener threw:", wK)
    }
  }

  function Ni() {
    return function(KK, wK) {
      if (!ji()) throw new Error(`Bloxd wasm is not ready (${ti()}): check isBloxdWasmReady() first`);
      if (Qi !== KK) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${wK}`)
    }(pK, "the workers' module's exports"), pK
  }
  const bi = ["none", "idle", "now"];

  function Ci() {
    const KK = () => ci();
    return {
      memoryBytes: () => Yi().buffer.byteLength,
      reserveUpFront: wK => KK().Zv(wK),
      reserveAhead: wK => KK().Fv(wK),
      setCeiling: wK => {
        KK().xv(wK)
      },
      lowWater: () => bi[KK().ov()] ?? "none",
      stats: () => function(KK) {
        const wK = new Uint32Array(Yi().buffer, KK, 17),
          iK = KK => wK[KK] ?? 0,
          pK = KK => ({
            upFront: iK(KK),
            ahead: iK(KK + 1),
            onDemandInFrame: iK(KK + 2),
            onDemand: iK(KK + 3)
          });
        return {
          memoryBytes: iK(0),
          initialBytes: iK(1),
          liveBytes: iK(2),
          peakLiveBytes: iK(3),
          headroomBytes: iK(4),
          unusedBytes: iK(5),
          ceilingBytes: iK(6),
          reservesRefused: iK(7),
          grows: pK(8),
          grownBytes: pK(12),
          allocationsRefused: iK(16)
        }
      }(KK().yv()),
      takeBallast: () => KK().zv(),
      takePressure: () => KK().Sv()
    }
  }

  function Di(KK, wK, iK) {
    return new KK(Yi().buffer, wK, iK)
  }
  class Ji {
    type;
    ptr;
    length;
    currentView;
    constructor(KK, wK, iK) {
      this.type = KK, this.ptr = wK, this.length = iK, this.currentView = Di(KK, wK, iK)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = Di(this.type, this.ptr, this.length)), this.currentView
    }
  }
  var Mi = iK(66882),
    Oi = iK(430);
  const di = {
      searchRadius: 150,
      sampleStep: 4,
      minForestDist: 8,
      maxForestDist: 16,
      surroundingsRadius: 60,
      minForestShare: .4,
      minOpenShare: .4,
      buildRadius: 28,
      minBuildShare: .45,
      maxGroundChecks: 12,
      groundCheckSpacing: 16
    },
    fi = new Set(["plains", "meadowPlains", "snowyPlains", "tallGrassPlains", "desert", "manyCactusDesert", "oasis", "redDesert"]);
  var ei = function(KK) {
    return KK[KK.Other = 0] = "Other", KK[KK.Forest = 1] = "Forest", KK[KK.Open = 2] = "Open", KK
  }(ei || {});

  function oi(KK) {
    return (0, Oi.I)(KK) ? ei.Forest : fi.has(KK.key) ? ei.Open : ei.Other
  }
  const Fi = Math.ceil((di.searchRadius + di.surroundingsRadius) / di.sampleStep),
    Zi = 2 * Fi + 1;

  function xi(KK) {
    const wK = Math.floor(KK / di.sampleStep),
      iK = [];
    for (let pK = -wK; pK <= wK; pK++)
      for (let aK = -wK; aK <= wK; aK++) {
        const wK = Math.hypot(pK, aK) * di.sampleStep;
        wK <= KK && iK.push({
          i: pK,
          k: aK,
          DV: wK
        })
      }
    return iK.sort(((KK, wK) => KK.DV - wK.DV))
  }

  function yi(KK) {
    return Int32Array.from(KK, (KK => {
      let {
        i: wK,
        k: iK
      } = KK;
      return wK * Zi + iK
    }))
  }
  let zi = null;

  function Si() {
    return zi ??= function() {
      const KK = xi(di.maxForestDist);
      return {
        search: xi(di.searchRadius),
        surroundings: yi(xi(di.surroundingsRadius)),
        build: yi(xi(di.buildRadius)),
        nearForest: yi(KK),
        firstFarEnough: KK.findIndex((KK => {
          let {
            DV: wK
          } = KK;
          return wK >= di.minForestDist
        }))
      }
    }(), zi
  }
  class mi {
    constructor(KK, wK, iK) {
      this.biomeAt = KK, this.pointX = wK, this.pointZ = iK, this.lands = new Uint8Array(Zi * Zi).fill(255), this.offsets = Si()
    }
    isOpenBesideForest(KK, wK) {
      const iK = Ti(KK, wK);
      if (this.landAt(iK) !== ei.Open) return !1;
      const {
        nearForest: pK,
        firstFarEnough: aK
      } = this.offsets;
      for (let AK = 0; AK < pK.length; AK++)
        if (this.landAt(iK + pK[AK]) === ei.Forest) return AK >= aK;
      return !1
    }* hasEnoughOfBothSteps(KK, wK) {
      const iK = Ti(KK, wK),
        {
          surroundings: pK
        } = this.offsets;
      let aK = 0,
        AK = 0;
      for (let XK = 0; XK < pK.length; XK++) {
        XK % 64 === 0 && (yield);
        const KK = this.landAt(iK + pK[XK]);
        KK === ei.Forest ? aK++ : KK === ei.Open && AK++
      }
      return aK / pK.length >= di.minForestShare && AK / pK.length >= di.minOpenShare
    }* hasRoomToBuildSteps(KK, wK, iK) {
      const pK = Ti(KK, wK),
        {
          build: aK
        } = this.offsets;
      let AK = 0;
      for (let XK = 0; XK < aK.length; XK++) this.landAt(pK + aK[XK]) === ei.Open && (yield, iK(this.worldX(pK + aK[XK]), this.worldZ(pK + aK[XK])) && AK++);
      return AK / aK.length >= di.minBuildShare
    }
    landAt(KK) {
      return 255 === this.lands[KK] && (this.lands[KK] = oi(this.biomeAt(this.worldX(KK), this.worldZ(KK)))), this.lands[KK]
    }
    worldX(KK) {
      return this.pointX + (Math.floor(KK / Zi) - Fi) * di.sampleStep
    }
    worldZ(KK) {
      return this.pointZ + (KK % Zi - Fi) * di.sampleStep
    }
  }

  function Ti(KK, wK) {
    return (KK + Fi) * Zi + wK + Fi
  }

  function* Gi(KK, wK, iK) {
    if (!(yield* function*(KK, wK, iK) {
        const pK = di.searchRadius + di.surroundingsRadius;
        let aK = !1,
          AK = !1;
        for (let XK = -pK; XK <= pK; XK += 30) {
          yield;
          for (let VK = -pK; VK <= pK; VK += 30) {
            const pK = oi(KK(wK + XK, iK + VK));
            if (aK ||= pK === ei.Forest, AK ||= pK === ei.Open, aK && AK) return !0
          }
        }
        return !1
      }(KK, wK, iK))) return null;
    const pK = new mi(KK, wK, iK);
    return yield* function*(KK, wK) {
      const {
        sampleStep: iK,
        groundCheckSpacing: pK,
        maxGroundChecks: aK
      } = di, {
        search: AK
      } = Si(), XK = [];
      for (let VK = 0; VK < AK.length; VK++) {
        VK % 8 === 0 && (yield);
        const rK = AK[VK];
        if (KK.isOpenBesideForest(rK.i, rK.k) && (yield* KK.hasEnoughOfBothSteps(rK.i, rK.k)) && !XK.some((KK => {
            let {
              i: wK,
              k: aK
            } = KK;
            return Math.hypot(rK.i - wK, rK.k - aK) * iK < pK
          }))) {
          if (yield* wK(rK.i, rK.k)) return [KK.pointX + rK.i * iK, KK.pointZ + rK.k * iK];
          if (XK.push(rK), XK.length >= aK) return null
        }
      }
      return null
    }(pK, ((KK, wK) => pK.hasRoomToBuildSteps(KK, wK, (() => !0))))
  }
  var Ei = function(KK) {
    return KK[KK.Water = 1] = "Water", KK[KK.CaveOpening = 2] = "CaveOpening", KK[KK.Occupied = 4] = "Occupied", KK
  }(Ei || {});
  class ki {
    constructor(KK, wK, pK, aK, AK, XK, VK, rK, QK) {
      var WK, UK, vK;
      let sK = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        nw: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        nw: jK
      } = sK, tK = null !== (WK = null === VK || void 0 === VK ? void 0 : VK.kw) && void 0 !== WK ? WK : null, {
        WorldGenerator: RK
      } = iK(66996), cK = function(KK, wK, iK) {
        if (null === KK) return null;
        for (const VK of KK.Ew) ip(VK, iK);
        const pK = KK.terrain;
        if (null === pK) return {
          Ew: KK.Ew,
          buildBiomes: null
        };
        const aK = Object.hasOwn(wK, pK.name) ? wK[pK.name] : void 0;
        if (void 0 === aK) {
          const KK = Object.keys(wK);
          throw new Error(`Custom world-gen terrain "${pK.name}" is not in this generator's catalogue (${KK.length>0?KK.join(", "):"empty"})`)
        }
        const AK = aK(),
          XK = function(KK, wK) {
            if (!wK.parseOptions) {
              if (null !== KK.Gw) throw new Error(`Custom world-gen terrain "${KK.name}" takes no options`);
              return null
            }
            let iK = null;
            if (null !== KK.Gw) try {
              iK = JSON.parse(KK.Gw)
            } catch (pK) {
              throw new Error(`Custom world-gen terrain "${KK.name}" has invalid optionsJson: ${String(pK)}`, {
                cause: pK
              })
            }
            return wK.parseOptions(iK)
          }(pK, AK);
        return {
          Ew: KK.Ew,
          buildBiomes: KK => AK.buildBiomes(KK, XK)
        }
      }(null !== (UK = null === VK || void 0 === VK ? void 0 : VK.Sw) && void 0 !== UK ? UK : null, rK, wK);
      this.defaultGenerator = new RK(KK, wK, pK, aK, AK, XK, null, cK, QK, jK, tK);
      const PK = null !== (vK = null === VK || void 0 === VK ? void 0 : VK.layers) && void 0 !== vK ? vK : [];
      ! function(KK, wK) {
        for (const pK of KK) li(pK, wK);
        const iK = [...KK].sort(((KK, wK) => KK.Ww - wK.Ww));
        for (let pK = 1; pK < iK.length; pK++)
          if (iK[pK].Ww < iK[pK - 1].Uw) throw new Error(`Custom world-gen layers overlap: [${iK[pK-1].Ww}, ${iK[pK-1].Uw}) and [${iK[pK].Ww}, ${iK[pK].Uw})`)
      }(PK, wK), this.layerEntries = PK.map((iK => ({
        layer: iK,
        generator: new RK(KK, wK, pK, aK, AK, XK, iK, null, QK, jK, tK)
      })))
    }
    getChunk(KK, wK, iK, pK) {
      for (const {
          layer: aK,
          generator: AK
        }
        of this.layerEntries)
        if (iK >= aK.Ww && iK < aK.Uw) return AK.getChunk(KK, wK, iK - aK.jw, pK);
      return this.defaultGenerator.getChunk(KK, wK, iK, pK)
    }
    setCaveFreeStarts(KK) {
      this.defaultGenerator.setCaveFreeStarts(KK);
      for (const {
          generator: wK
        }
        of this.layerEntries) wK.setCaveFreeStarts(KK)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(KK, wK, iK, pK, aK) {
      return this.defaultGenerator.getPrefabLootChests(KK, wK, iK, pK, aK)
    }
    getGroundColumn(KK, wK) {
      return this.defaultGenerator.getGroundColumn(KK, wK)
    }
    getGroundColumns(KK, wK) {
      return function(KK) {
        const wK = new Int16Array(Oi.y * Oi.y * 2);
        let iK = 0;
        for (let pK = 0; pK < Oi.y; pK++)
          for (let aK = 0; aK < Oi.y; aK++) {
            const {
              jw: AK,
              hasWater: XK,
              hasCaveOpening: VK,
              isOccupied: rK
            } = KK(pK, aK);
            wK[iK++] = AK, wK[iK++] = (XK ? Ei.Water : 0) | (VK ? Ei.CaveOpening : 0) | (rK ? Ei.Occupied : 0)
          }
        return wK
      }(((iK, pK) => this.getGroundColumn(KK + iK, wK + pK)))
    }
    getBiomeForestEdge(KK, wK) {
      const iK = Gi(((KK, wK) => this.getBiomeSelector().getBiome(KK, wK).biome), KK, wK);
      for (;;) {
        const KK = iK.next();
        if (!0 === KK.done) return KK.value
      }
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(KK, wK) {
      return this.defaultGenerator.getOresForChunkColumn(KK, wK)
    }
  }

  function li(KK, wK) {
    if (KK.Ww >= KK.Uw) throw new Error(`Custom world-gen layer has minY (${KK.Ww}) >= maxY (${KK.Uw})`);
    if (KK.Ww % Oi.y !== 0 || KK.Uw % Oi.y !== 0 || KK.jw % Oi.y !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${Oi.y}); got minY=${KK.Ww}, maxY=${KK.Uw}, groundY=${KK.jw}`);
    if (function(KK, wK) {
        if (void 0 === (0, Oi.G)(KK.uw, wK)) throw new Error(`Custom world-gen caves lavaPitBlock "${KK.uw}" not found in blockMetadata`);
        if (KK.Yw)
          for (const iK of KK.Yw) ni(iK, wK)
      }(KK.Rw, wK), 0 === KK.Ow.length) throw new Error("Custom world-gen layer must have at least one biome");
    let iK = 0;
    for (const pK of KK.Ow) wp(pK, wK), iK += pK.frequency;
    if (iK <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const pK of KK.Zw) ip(pK, wK)
  }

  function ni(KK, wK) {
    const {
      blockName: iK,
      gw: pK,
      Iw: aK,
      Lw: AK
    } = KK;
    if (void 0 === (0, Oi.G)(iK, wK)) throw new Error(`Custom world-gen cave decoration blockName "${iK}" not found in blockMetadata`);
    if (!pK && !aK && !AK) throw new Error(`Custom world-gen cave decoration "${iK}" must allow at least one of floor/walls/ceiling anchoring`);
    if (aK)
      for (const XK of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) Bi(iK, XK, wK);
    if (AK && Bi(iK, "meta|rot1|top", wK), Kp(KK.Hw, iK, "Hw"), Kp(KK.hw, iK, "hw"), !Number.isInteger(KK.Nw) || KK.Nw < 0) throw new Error(`Custom world-gen cave decoration "${iK}" minPlacements must be a non-negative integer, got ${KK.Nw}`);
    if (!(0, Oi.K)(KK.bw) && (Kp(KK.bw.Dw, iK, "depthRamp.deepClusterChance"), KK.bw.Jw <= KK.bw.Mw)) throw new Error(`Custom world-gen cave decoration "${iK}" deepY must be strictly smaller than shallowY, but ${KK.bw.Jw} <= ${KK.bw.Mw} `)
  }

  function Bi(KK, wK, iK) {
    const pK = `${KK}|${wK}`;
    if (void 0 === (0, Oi.G)(pK, iK)) throw new Error(`Custom world-gen cave decoration "${KK}" is missing directional variant "${pK}" required for wall/ceiling anchoring`)
  }

  function Kp(KK, wK, iK) {
    if (KK < 0 || KK > 1) throw new Error(`Custom world-gen cave decoration "${wK}" ${iK} must be in [0, 1], got ${KK}`)
  }

  function wp(KK, wK) {
    if (KK.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${KK.frequency}`);
    if (void 0 === (0, Oi.G)(KK.fw, wK)) throw new Error(`Custom world-gen biome topsoilBlock "${KK.fw}" not found in blockMetadata`);
    if (void 0 === (0, Oi.G)(KK.ew, wK)) throw new Error(`Custom world-gen biome lowsoilBlock "${KK.ew}" not found in blockMetadata`);
    if (0 === KK.ow.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const iK of KK.ow) {
      if (iK.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${iK.frequency}`);
      if (void 0 === (0, Oi.G)(iK.blockName, wK)) throw new Error(`Custom world-gen biome stoneType blockName "${iK.blockName}" not found in blockMetadata`)
    }
  }

  function ip(KK, wK) {
    if (void 0 === (0, Oi.G)(KK.blockName, wK)) throw new Error(`Custom world-gen ore blockName "${KK.blockName}" not found in blockMetadata`);
    if (KK.radius < 0) throw new Error(`Custom world-gen ore "${KK.blockName}" radius must be >= 0, got ${KK.radius}`);
    if (KK.yw <= 0) throw new Error(`Custom world-gen ore "${KK.blockName}" minDistBetweenDeposits must be > 0, got ${KK.yw}`);
    if (KK.Ww > KK.Uw) throw new Error(`Custom world-gen ore "${KK.blockName}" minY (${KK.Ww}) must be <= maxY (${KK.Uw})`);
    if (KK.zw < 0 || KK.zw > 1) throw new Error(`Custom world-gen ore "${KK.blockName}" spawnChance must be in [0, 1], got ${KK.zw}`)
  }
  class pp {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
      for (const pK of wK) this.numbers.push(pK)
    }
    bool(KK) {
      this.numbers.push(KK ? 1 : 0)
    }
    opt(KK) {
      this.bool(null !== KK), null !== KK && this.f(KK)
    }
    str(KK) {
      this.numbers.push(KK.length);
      for (let wK = 0; wK < KK.length; wK++) this.units.push(KK.charCodeAt(wK))
    }
    octaves(KK) {
      this.numbers.push(KK.seeds.length), KK.seeds.forEach(((wK, iK) => {
        this.str(wK), this.f(KK.amplitudes[iK], KK.frequencies[iK])
      }))
    }
    points(KK) {
      this.str(KK.seed), this.f(KK.gridSize, KK.minDistance, KK.shapeSize)
    }
    jitter(KK) {
      this.str(KK.seed), this.f(KK.gridSize, KK.minDistance)
    }
    DV(KK) {
      this.f(KK.cumulative.length, ...KK.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }
  const ap = new Int32Array(0);

  function Ap(KK, wK) {
    const iK = new Error(wK);
    throw KK(iK), iK
  }

  function Xp(KK) {
    return wK => {
      try {
        return wK()
      } catch (iK) {
        throw KK(iK), iK
      }
    }
  }

  function Vp(KK, wK, iK) {
    let {
      wasmView: pK,
      WasmBufferView: aK
    } = wK;
    const AK = KK.Us;
    let XK = null;
    const VK = KK => Ap(iK, `world-gen fill has no fill ${KK}`),
      rK = Xp(iK);
    return {
      addFill: wK => {
        const [iK, pK] = function(KK) {
          const wK = new pp;
          wK.f(KK.Ow.length);
          for (const iK of KK.Ow) "wasteland" in iK ? wK.f(2) : "snow" in iK ? wK.f(1, iK.snow, iK.stone, iK.grass, iK.rockyDirt, iK.dirt) : wK.f(0, iK.topsoil, iK.lowsoil);
          wK.f(KK.Rw.length);
          for (const iK of KK.Rw) "DV" in iK ? (wK.bool(!0), wK.DV(iK.DV), wK.f(...iK.values)) : (wK.bool(!1), wK.f(iK.block));
          return wK.f(KK.priority.length, ...KK.priority), wK.f(KK.bedrock, KK.dirt, KK.grass), wK.bool(null !== KK.overlays), null !== KK.overlays && function(KK, wK) {
            const {
              trees: iK
            } = wK;
            KK.f(iK.maxHeight, iK.types.length);
            for (const pK of iK.types) KK.bool(null !== pK), null !== pK && (KK.f(pK.trunk, pK.trunkBase, pK.leaves), KK.bool(null !== pK.leavesWithDrop), null !== pK.leavesWithDrop && KK.f(pK.leavesWithDrop), KK.f(pK.canopy));
            for (const {
                bottomOffset: pK,
                topOffset: aK,
                radius: AK,
                levels: XK
              }
              of iK.canopies) {
              KK.f(pK, aK, AK);
              for (const wK of XK) KK.bool(null !== wK), null !== wK && KK.f(wK.length, ...wK)
            }
            KK.f(iK.dead, iK.fallenLog, iK.deadWoods.length, ...iK.deadWoods, ...iK.vines), KK.str(wK.seed), KK.jitter(wK.riverbed), KK.f(wK.spanWater, wK.stillWater, wK.sand, wK.clay, wK.chalk)
          }(wK, KK.overlays), wK.encoded()
        }(wK);
        return rK((() => KK.Qs(iK, pK)))
      },
      addSchematic: (wK, iK, pK, aK, AK) => rK((() => KK.Ys(wK, iK, pK, aK, AK))),
      addLook: (wK, iK, pK) => rK((() => KK.Rs(wK, iK, pK))),
      fillColumn: (wK, iK, pK, aK, AK) => {
        const XK = rK((() => {
          var XK, VK, rK;
          return KK.ss(wK, iK, pK, AK.heightmap, AK.biomeIds, AK.stoneIds, AK.Rw, AK.Zw, AK.Yw, AK.banks, AK.flora, AK.trees, AK.water, AK.lilyPads, AK.hasWater, null !== (XK = AK.prefabs) && void 0 !== XK ? XK : ap, null !== AK.prefabs, AK.minTerrainHeight, AK.maxTerrainHeight, null !== (VK = null === aK || void 0 === aK ? void 0 : aK.x) && void 0 !== VK ? VK : NaN, null !== (rK = null === aK || void 0 === aK ? void 0 : aK.z) && void 0 !== rK ? rK : NaN)
        }));
        return 3 === XK && VK(wK), XK === Mi.q
      },
      fillChunk: (KK, wK, pK, aK, XK) => {
        let rK;
        try {
          var QK, WK;
          rK = AK(KK, wK, pK, aK, null !== (QK = null === XK || void 0 === XK ? void 0 : XK.x) && void 0 !== QK ? QK : NaN, null !== (WK = null === XK || void 0 === XK ? void 0 : XK.z) && void 0 !== WK ? WK : NaN)
        } catch (UK) {
          throw iK(UK), UK
        }
        return 3 === rK ? VK(KK) : rK
      },
      fillOut: () => rK((() => (XK ??= new aK(Uint16Array, KK.Ps(), 32768), XK.view()))),
      fillChests: wK => rK((() => pK(Int32Array, KK.Ws(), 4 * wK)))
    }
  }

  function rp(KK, wK, iK, pK) {
    let {
      wasmView: aK
    } = wK;
    const AK = Xp(iK),
      XK = (KK, wK) => 3 === KK ? Ap(iK, `world-gen has no ${wK}`) : KK;
    return {
      makeChunk: (wK, iK, aK, VK, rK, QK, WK) => {
        const UK = AK((() => {
          var AK, XK;
          return 0 !== QK.length && pK(QK), KK.ps(wK, iK, aK, VK, rK, QK.length, null !== (AK = null === WK || void 0 === WK ? void 0 : WK.x) && void 0 !== AK ? AK : NaN, null !== (XK = null === WK || void 0 === WK ? void 0 : WK.z) && void 0 !== XK ? XK : NaN)
        }));
        return XK(UK, `terrain ${wK} or fill ${iK}`)
      },
      chunkPrefabs: () => AK((() => aK(Float64Array, KK.Vs(), KK.Xs()).slice())),
      finishChunk: (wK, iK, pK, aK, VK) => {
        const rK = AK((() => KK.ws(wK, iK, pK, aK, VK)));
        return XK(rK, `fill ${wK}`)
      }
    }
  }

  function Qp(KK, wK) {
    KK.f(wK.multiplier, wK.offset)
  }

  function Wp(KK) {
    const wK = new pp;
    return wK.str(KK.seed),
      function(KK, wK) {
        KK.f(wK.slots, wK.qualities.length);
        for (const iK of wK.qualities) {
          KK.f(iK.categories.length);
          for (const wK of iK.categories) {
            Qp(KK, wK.numItems), KK.DV(wK.DV), KK.f(wK.items.length);
            for (const iK of wK.items) {
              KK.str(iK.name), KK.bool(null !== iK.amount), null !== iK.amount && Qp(KK, iK.amount), KK.bool(null !== iK.mob), null !== iK.mob && KK.str(iK.mob), KK.f(iK.perks.length);
              for (const wK of iK.perks) KK.str(wK)
            }
          }
          KK.f(iK.enchantProbability), KK.str(iK.tier), KK.f(iK.enchantments)
        }
        KK.DV(wK.adjectives), KK.f(wK.adjectiveNames.length);
        for (const iK of wK.adjectiveNames) KK.str(iK);
        KK.str(wK.alphabet)
      }(wK, KK), wK.encoded()
  }
  const Up = new Float64Array(0),
    vp = new Uint16Array(0);
  const sp = new WeakMap;

  function jp(KK, wK, iK) {
    var pK;
    const {
      wasmView: aK,
      WasmBufferView: AK
    } = wK, XK = KK.bs, VK = KK.nv;
    let rK = null;
    const QK = () => (rK ??= {
        heights: new AK(Float64Array, KK.Ks(), 2048),
        chunk: new AK(Int16Array, KK.lv(), 32768),
        column: new AK(Float64Array, KK.Bv(), 32)
      }, rK),
      WK = (KK, wK) => 1 === KK || 0 !== KK && Ap(iK, `world-gen caves has no generator ${wK}`);
    let UK = null;
    const vK = () => (UK ??= {
        fixed: new AK(Float64Array, KK.Zs(), 5 * Mi.y),
        heightmap: new AK(Int16Array, KK.xs(), 4096),
        biomeIds: new AK(Int16Array, KK.ds(), 1024),
        stoneIds: new AK(Int16Array, KK.ys(), 1024),
        Rw: new AK(Int16Array, KK.fs(), 32768),
        column: new AK(Float64Array, KK.Fs(), 6)
      }, UK),
      sK = (KK, wK) => {
        if (0 === wK.length) return;
        const iK = KK.fixed.view();
        wK.forEach(((KK, wK) => {
          const pK = 5 * wK;
          iK[pK] = KK.bottomLeftX, iK[pK + 1] = KK.bottomLeftZ, iK[pK + 2] = KK.topRightX, iK[pK + 3] = KK.topRightZ, iK[pK + 4] = KK.floorY
        }))
      },
      jK = KK => Ap(iK, `world-gen terrain has no generator ${KK}`),
      tK = (KK, wK) => 1 === KK || 3 === KK || 0 === KK ? KK : jK(wK),
      RK = KK.os,
      cK = KK.zs;
    let PK = null,
      uK = null;
    const YK = new TextDecoder,
      qK = Xp(iK),
      gK = KK.Cs,
      IK = null !== (pK = sp.get(gK)) && void 0 !== pK ? pK : {
        value: 0
      };
    return sp.set(gK, IK), {
      fill: Vp(KK, wK, iK),
      chunk: rp(KK, wK, iK, (KK => {
        sK(vK(), KK)
      })),
      generation: IK,
      reset: () => {
        IK.value++, qK((() => {
          gK()
        }))
      },
      addOctaves: (wK, iK, pK) => {
        const [aK, AK] = Rp(wK);
        return qK((() => KK.hs(aK, AK, Float64Array.from(iK), Float64Array.from(pK))))
      },
      addThreshold: (wK, iK, pK, aK, AK, XK) => {
        const [VK, rK] = Rp(wK);
        return qK((() => KK.Ns(VK, rK, Float64Array.from(iK), Float64Array.from(pK), Float64Array.from(aK), AK, XK)))
      },
      octaves: (KK, wK, pK) => {
        let aK;
        try {
          aK = XK(KK, wK, pK)
        } catch (AK) {
          throw iK(AK), AK
        }
        return aK !== aK && wK - wK === 0 && pK - pK === 0 ? Ap(iK, `world-gen noise has no octaves ${KK}`) : aK
      },
      poissonCell: (wK, iK, pK, aK, AK) => {
        var XK;
        const VK = tp(wK);
        return null !== (XK = qK((() => KK.Ds(VK, iK, pK, aK, AK)))) && void 0 !== XK ? XK : null
      },
      poissonCellVariable: (wK, iK, pK, aK, AK, XK, VK) => {
        const rK = tp(wK),
          QK = {
            threw: !1,
            error: void 0
          },
          WK = (KK, wK) => {
            try {
              return VK(KK, wK)
            } catch (iK) {
              return QK.threw = !0, QK.error = iK, NaN
            }
          },
          UK = qK((() => KK.Ms(rK, iK, pK, aK, AK, XK, WK)));
        if (QK.threw) throw QK.error;
        return null !== UK && void 0 !== UK ? UK : null
      },
      addCaves: wK => {
        const iK = tp(wK);
        return qK((() => KK.Ev(iK)))
      },
      cavesChunk: (wK, iK, pK, aK) => {
        const AK = qK((() => (QK().heights.view().set(aK), KK.kv(wK, iK, pK))));
        return WK(AK, wK) ? QK().chunk.view().slice() : null
      },
      cavesColumn: (KK, wK, pK, aK, AK) => {
        let XK, rK;
        try {
          rK = QK().column, XK = VK(KK, wK, pK, aK, AK)
        } catch (UK) {
          throw iK(UK), UK
        }
        return WK(XK, KK) ? rK.view() : null
      },
      addTerrain: (wK, iK, pK, aK) => {
        const [AK, XK] = function(KK) {
          const wK = new pp;
          wK.str(KK.seed), wK.f(KK.Ow.length);
          for (const AK of KK.Ow) {
            const {
              height: KK
            } = AK;
            if ("octaves" === KK.kind) wK.f(0), wK.octaves(KK.octaves);
            else if ("wasteland" === KK.kind) {
              const {
                tables: iK
              } = KK;
              wK.f(2, iK.look, iK.heights.length);
              for (const KK of iK.heights) wK.octaves(KK);
              wK.f(iK.canyonCut, iK.outcropChance, iK.lowsoil, iK.strataDepth)
            } else wK.f(1, KK.ridgedAmplitude), wK.octaves(KK.ridged1), wK.octaves(KK.ridged2), wK.octaves(KK.nonRidged);
            wK.f(AK.offsettedHeight), wK.bool(AK.hasScatteredLakes), wK.f(AK.minDistanceFromOrigin, AK.waterKept)
          }
          wK.f(KK.entries.length);
          for (const AK of KK.entries) wK.f(AK.biome, AK.frequency, AK.altEntry, AK.stoneIds.length, ...AK.stoneIds, ...AK.stoneFrequencies, AK.stonesTotalFrequency);
          wK.f(KK.biomesTotalFrequency), wK.points(KK.biomePoints), wK.octaves(KK.biomeOffset), wK.f(KK.biomeOffsetBound), wK.octaves(KK.globalOffset), wK.octaves(KK.perturb), wK.bool(KK.tw);
          const {
            water: iK
          } = KK;
          wK.str(iK.seed), wK.f(iK.gridSize, iK.cellCenterMaxOffset, iK.riverMaxWidth, iK.riverMaxWidthAtFlux, iK.lakeMinRadius, iK.lakeMaxRadius, iK.lakeMaxRadiusAtFlux, iK.noLakeFluxCutoff, iK.widthOffset, iK.needOutsideWaterDist), wK.octaves(iK.lakeRadiusNoise), wK.f(iK.lakeRadiusNoiseAmplitude);
          const pK = KK.scatteredLakes;
          wK.str(pK.seed), wK.points(pK.points), wK.f(pK.minRadius, pK.maxRadius, pK.minGapFromHydrologyWater, pK.needOutsideWaterDist), wK.octaves(pK.lakeRadiusNoise), wK.f(pK.lakeRadiusNoiseAmplitude);
          const {
            wasteland: aK
          } = KK;
          if (wK.bool(null !== aK), null !== aK) {
            wK.f(aK.salt);
            for (const KK of [aK.globalHeight, aK.canyon, aK.canyonWarp, aK.canyonMask, aK.patch, aK.fine]) wK.octaves(KK);
            wK.f(...aK.blocks)
          }
          return wK.encoded()
        }(wK), [VK, rK] = null === pK ? [Up, vp] : function(KK) {
          const wK = new pp;
          wK.str(KK.seed), wK.f(KK.Zw.length);
          for (const pK of KK.Zw) wK.f(pK.jr, pK.radius, pK.Ww, pK.Uw, pK.zw), wK.jitter(pK.points);
          const {
            Yw: iK
          } = KK;
          wK.jitter(iK.points), wK.f(iK.configs.length);
          for (const pK of iK.configs) {
            wK.f(pK.anchors.length);
            for (const KK of pK.anchors) wK.f(...KK.offset, KK.jr), wK.bool(KK.below);
            wK.f(pK.clusterBoxSize, pK.hw, pK.Nw, pK.Hw), wK.bool(null !== pK.ramp), null !== pK.ramp && wK.f(...pK.ramp)
          }
          wK.f(iK.maxHalfBox, iK.air.length);
          for (const pK of iK.air) wK.bool(pK);
          wK.f(KK.floras.length);
          for (const pK of KK.floras) {
            wK.str(pK.seed), wK.f(...pK.chances, ...pK.ids, pK.cactusChance, pK.maxCactusHeight);
            const {
              flowers: KK
            } = pK;
            if (wK.bool(null !== KK), null !== KK) {
              wK.points(KK.points), wK.f(KK.flowers.length);
              for (const iK of KK.flowers) wK.f(iK.patchChance, iK.insidePatchSpawnChance, iK.patchRadius, iK.jr);
              wK.f(KK.maxPatchRadius, KK.totalPatchChance)
            }
          }
          wK.f(KK.Ow.length);
          for (const pK of KK.Ow) {
            wK.f(pK.topwaterBlock), wK.bool(pK.hasScatteredLakes), wK.f(pK.maxFloraHeight);
            const {
              flora: KK
            } = pK;
            wK.bool("number" !== typeof KK), "number" === typeof KK ? wK.f(KK) : wK.f(KK.salt, ...KK.chances, KK.outcropChance)
          }
          return wK.f(KK.baseFlora, KK.lilyPadId), wK.encoded()
        }(pK), [QK, WK] = null === aK ? [Up, vp] : function(KK) {
          const wK = new pp;
          wK.str(KK.seed), wK.f(KK.prefabRadius, KK.PD.length);
          for (const iK of KK.PD) wK.f(iK.prefabType, iK.density), wK.jitter(iK.points);
          wK.DV(KK.rotation), wK.DV(KK.mirror), wK.f(KK.rotationValues.length, ...KK.rotationValues), wK.f(KK.mirrorValues.length);
          for (const iK of KK.mirrorValues) wK.bool(iK);
          wK.f(KK.prefabs.length);
          for (const iK of KK.prefabs) {
            wK.f(...iK.dims), wK.bool(iK.centreGrounding), wK.f(iK.groundingPoints.length);
            for (const KK of iK.groundingPoints) wK.f(...KK);
            wK.f(iK.groundingRadius), wK.bool(null !== iK.underground), null !== iK.underground && wK.f(...iK.underground), wK.f(iK.yOffset), wK.bool(iK.transformations), wK.f(iK.clearingRadiusSq);
            for (const KK of [iK.chests, iK.spawners]) {
              wK.f(KK.length);
              for (const iK of KK) wK.f(...iK.local), wK.DV(iK.DV)
            }
          }
          wK.f(KK.Ow.length);
          for (const iK of KK.Ow) {
            for (const KK of iK.tables) wK.bool(null !== KK), null !== KK && (wK.f(KK.density), wK.DV(KK.DV), wK.f(KK.prefabs.length, ...KK.prefabs));
            wK.opt(iK.lakeEdgeMax), wK.opt(iK.maxRelief), wK.bool(iK.clearsSinkholes), wK.opt(iK.treeMinDist), wK.f(iK.densityDist, iK.treeChances.length);
            for (const KK of iK.treeChances) wK.f(...KK);
            wK.f(iK.totalTreeChance)
          }
          wK.points(KK.treePoints), wK.f(KK.treeMin, KK.treeMax, KK.maxTreeRadius, KK.treeInfos.length);
          for (const iK of KK.treeInfos) wK.f(iK.minHeight, iK.maxHeight, iK.vineProbability);
          return wK.f(KK.fallenLogType), wK.encoded()
        }(aK);
        return qK((() => KK.Os(AK, XK, null !== iK && void 0 !== iK ? iK : 4294967295, VK, rK, QK, WK)))
      },
      terrainChunk: (wK, iK, pK, aK, AK) => {
        const XK = qK(vK),
          VK = qK((() => {
            var VK, rK;
            return sK(XK, aK), KK.es(wK, iK, pK, aK.length, null !== (VK = null === AK || void 0 === AK ? void 0 : AK.x) && void 0 !== VK ? VK : NaN, null !== (rK = null === AK || void 0 === AK ? void 0 : AK.z) && void 0 !== rK ? rK : NaN)
          }));
        return 0 === tK(VK, wK) ? null : {
          heightmap: XK.heightmap.view(),
          biomeIds: XK.biomeIds.view(),
          stoneIds: XK.stoneIds.view(),
          Rw: 1 === VK ? XK.Rw.view() : null
        }
      },
      terrainColumn: (KK, wK, pK, aK, AK, XK, VK) => {
        let rK, QK;
        try {
          var WK, UK;
          const iK = vK();
          QK = iK.column, sK(iK, XK), rK = RK(KK, wK, pK, aK, AK, XK.length, null !== (WK = null === VK || void 0 === VK ? void 0 : VK.x) && void 0 !== WK ? WK : NaN, null !== (UK = null === VK || void 0 === VK ? void 0 : VK.z) && void 0 !== UK ? UK : NaN)
        } catch (jK) {
          throw iK(jK), jK
        }
        return 1 === tK(rK, KK) ? QK.view() : null
      },
      terrainSurface: (wK, iK, pK, XK) => 1 !== ((KK, wK) => 1 === KK || 0 === KK ? KK : jK(wK))(qK((() => cK(wK, iK, pK, XK))), wK) ? null : qK((() => (PK ??= new AK(Float64Array, KK.Ss(), 15), function(KK, wK, iK) {
        const [pK, aK, AK, XK, VK, rK, QK, WK] = wK, UK = wK[8], vK = wK[9], sK = 1 === wK[10], jK = KK(Int32Array, pK, AK + XK + VK + rK + QK);
        let tK = 0;
        const RK = KK => {
            const wK = jK.slice(tK, tK + KK);
            return tK += KK, wK
          },
          cK = RK(AK),
          PK = RK(XK),
          uK = RK(VK),
          YK = RK(rK),
          qK = RK(QK);
        let gK = null;
        if (iK & Mi.R) {
          const wK = KK(Float64Array, aK, WK);
          gK = [];
          for (let KK = 0; KK + 3 < wK.length; KK += 4) gK.push({
            x: wK[KK],
            y: wK[KK + 1],
            z: wK[KK + 2],
            jr: wK[KK + 3]
          })
        }
        const [IK, LK, HK, hK] = wK.subarray(11, 15), NK = 0 === hK ? null : KK(Float64Array, IK, LK + HK);
        return {
          Zw: iK & Mi.S ? cK : null,
          Yw: gK,
          surface: iK & Mi.W ? {
            minTerrainHeight: UK,
            maxTerrainHeight: vK,
            hasWater: sK,
            water: PK,
            banks: uK,
            flora: YK,
            lilyPads: qK
          } : null,
          prefabs: null !== NK && hK & Mi.M ? NK.slice(0, LK) : null,
          trees: null !== NK && hK & Mi.P ? NK.slice(LK, LK + HK) : null
        }
      }(aK, PK.view(), XK)))),
      addLoot: wK => {
        const [iK, pK] = Wp(wK);
        return qK((() => KK.Is(iK, pK)))
      },
      lootChest: (wK, pK, XK, VK, rK) => {
        let QK, WK = null;
        try {
          if (QK = KK.Ls(wK, pK, XK, VK, rK), 1 === QK) {
            uK ??= new AK(Float64Array, KK.Hs(), 2);
            const [wK, iK] = uK.view();
            WK = YK.decode(aK(Uint8Array, wK, iK))
          }
        } catch (UK) {
          throw iK(UK), UK
        }
        return 1 === QK || 0 === QK ? WK : Ap(iK, `world-gen loot has no generator ${wK}`)
      }
    }
  }

  function tp(KK) {
    const wK = new Uint16Array(KK.length);
    return cp(KK, wK, 0), wK
  }

  function Rp(KK) {
    let wK = 0;
    for (const AK of KK) wK += AK.length;
    const iK = new Uint16Array(wK),
      pK = new Uint32Array(KK.length);
    let aK = 0;
    return KK.forEach(((KK, wK) => {
      aK = cp(KK, iK, aK), pK[wK] = KK.length
    })), [iK, pK]
  }

  function cp(KK, wK, iK) {
    for (let pK = 0; pK < KK.length; pK++) wK[iK + pK] = KK.charCodeAt(pK);
    return iK + KK.length
  }
  const Pp = "buildAFactory2/wasteland",
    Yp = {
      blockName: "Uranium Ore",
      radius: 2,
      yw: 10,
      Ww: -98,
      Uw: -78,
      zw: .4
    },
    qp = [{
      blockName: "Copper Ore",
      radius: 2,
      yw: 6,
      Ww: -40,
      Uw: 20,
      zw: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      yw: 10,
      Ww: -75,
      Uw: -55,
      zw: .4
    }],
    gp = {
      name: Pp,
      Gw: null
    };
  const Ip = {
    [Pp]: () => iK(66855).d
  };
  Math.round(29.999999999999996);
  const Lp = 0,
    Hp = 1,
    hp = 2,
    Np = 32;
  const bp = "1336701983750492191";

  function Cp() {
    {
      if ("undefined" === typeof window) return !1;
      const KK = window.location.hostname;
      return KK.includes("preprod") || KK.includes(bp)
    }
  }
  const Dp = [8, 11, 15, 16, 17, 18, 19],
    Jp = [];
  for (let Ka = 0; Ka <= 30; Ka++) Dp.includes(Ka) || Jp.push(10 * Ka);
  const Mp = Jp;
  Mp.filter((KK => 0 !== KK));
  const Op = function(KK) {
      if (void 0 === KK || "" === KK) return 0;
      const wK = Number(KK);
      if (!Mp.includes(wK)) throw new Error(`Invalid port offset "${KK}". Must be one of: ${Mp.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return wK
    }("0"),
    dp = 4500;

  function fp(KK, wK) {
    const iK = {};
    for (const pK of Object.keys(KK)) iK[pK] = KK[pK] + wK;
    return iK
  }
  const ep = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    op = {
      1: 6585,
      2: 6586,
      3: 6587,
      4: 6588,
      5: 6589,
      6: 6590,
      7: 6591,
      8: 6592,
      9: 6593,
      10: 6594,
      11: 6595,
      12: 6596,
      13: 6597,
      14: 6598,
      15: 6599,
      16: 6600,
      17: 6601,
      18: 6602,
      19: 6603,
      20: 6604,
      21: 6605,
      22: 6606,
      23: 6607,
      24: 6608,
      25: 6609,
      26: 6610,
      27: 6611,
      28: 6612,
      29: 6613
    },
    Fp = {
      1: 5585,
      2: 5586,
      3: 5587,
      4: 5588,
      5: 5589,
      6: 5590,
      7: 5591,
      8: 5592,
      9: 5593,
      10: 5594,
      11: 5595,
      12: 5596,
      13: 5597,
      14: 5598,
      15: 5599,
      16: 5600,
      17: 5601,
      18: 5602,
      19: 5603,
      20: 5604,
      21: 5605,
      22: 5606,
      23: 5607,
      24: 5608,
      25: 5609,
      26: 5610,
      27: 5611,
      28: 5612,
      29: 5613
    };
  ! function(KK) {
    const wK = Cp() ? ep : op;
    fp(wK, KK), fp(Fp, KK)
  }(Op);
  const Zp = {
    localGameName: null,
    devOnlyGameNames: ["testGym", "schematicTester"],
    allowDuplicateIds: !1,
    useLocalDatabase: !1,
    useBillingSandbox: !1,
    useBillingTestProjects: !1,
    useFakeAppStores: !1,
    greenlightChecksEnabled: !0,
    offlineMode: !1,
    useYoutubeApi: !1,
    localDomain: "localhost",
    useAdsInDev: !1,
    sessionReplayEnabled: !1,
    msnDevPublicKey: null,
    msnDevSignatureMaxAgeSeconds: null,
    seasonPassStartedInDev: !0,
    localXpBoost: void 0,
    localCountry: null,
    teamRaceInDev: null,
    devlinkRoute: !0
  };
  !0 === Zp.offlineMode && (console.log("Booting in offline mode..."), !1 === Zp.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), Zp.useLocalDatabase = !0, !0 === Zp.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), Zp.greenlightChecksEnabled = !1, Zp.useBillingSandbox = !0);
  const xp = 10,
    yp = 3,
    zp = (Zp.greenlightChecksEnabled, Zp.greenlightChecksEnabled, {
      serverDisconnected: {
        code: 4e3,
        text: "The server is restarting or there are problems with your internet.",
        canReconnect: !0
      },
      inactivity: {
        code: 4001,
        text: "Kicked for inactivity.",
        canReconnect: !0
      },
      invalidOnjoinArgs: {
        code: 4002,
        text: "This is a bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
        canReconnect: !1
      },
      outdatedVersion: {
        code: 4004,
        text: "Running outdated client version\nRefresh your page",
        canReconnect: !1
      },
      wrongLobbyGame: {
        code: 4005,
        text: "Invalid lobby game. This is a bug, please report it on discord.",
        canReconnect: !1
      },
      lobbyDoesntExist: {
        code: 4006,
        text: "Invalid lobby. This is a bug, please report it on discord.",
        canReconnect: !1
      },
      invalidOnJoinArgs3: {
        code: 4007,
        text: "Broken lobby? This is a bug, pls report on discord.",
        canReconnect: !1
      },
      gameOrPluginKick: {
        code: 4008,
        text: "",
        canReconnect: !1
      },
      invalidOnJoinArgs7: {
        code: 4009,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (7).\n",
        canReconnect: !1
      },
      loadDbValsError: {
        code: 4010,
        text: "Error occured loading database values in onAuth. This is a bug, pls report on discord.",
        canReconnect: !0
      },
      noNameError: {
        code: 4011,
        text: "Account does not have saved name. Try rejoining. If this keeps happening, pls report on discord.",
        canReconnect: !0
      },
      roomDisposedEarlyError: {
        code: 4012,
        text: "Error: Room was disposed at start of onAuth called. If this happens repeatedly, pls report on discord.",
        canReconnect: !0
      },
      duplicateLobbyNameError: {
        code: 4013,
        text: "Error: Server created two rooms with same lobby name. If this happens repeatedly, pls report on discord.",
        canReconnect: !0
      },
      idBanned: {
        code: 4014,
        text: "",
        canReconnect: !1
      },
      onJoinError: {
        code: 4015,
        text: "Error during onJoin. This is a bug, pls report on discord.",
        canReconnect: !0
      },
      serverShuttingDownError: {
        code: 4016,
        text: "Error: Server is in the middle of the shutdown process. If this happens repeatedly, pls report on discord.",
        canReconnect: !1
      },
      invalidOnjoinArgs4: {
        code: 4017,
        text: "Bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
        canReconnect: !1
      },
      clientLeftDuringAuth: {
        code: 4018,
        text: "Client left during onAuth.\nThis is a bug, please report on discord.\n",
        canReconnect: !0
      },
      invalidOnJoinArgs5: {
        code: 4019,
        text: "This is a bug in bloxd.\nIssue: onjoin arguments are invalid.\n",
        canReconnect: !1
      },
      VpnIp: {
        code: 4020,
        text: "Your network's IP is listed as a proxy or VPN.\nIf you use one, turn it off and refresh the page.\n",
        canReconnect: !1
      },
      cannotJoinTwice: {
        code: 4022,
        text: "Your account is already playing.",
        canReconnect: !1
      },
      banned: {
        code: 4023,
        text: "",
        canReconnect: !1
      },
      wrongLobbyVariation: {
        code: 4024,
        text: "Invalid lobby variation. This is a bug, please report it on discord.",
        canReconnect: !1
      },
      loadProxyTypeError: {
        code: 4025,
        text: "Error occured loading proxy type in onAuth. This is a bug, pls report on discord.",
        canReconnect: !0
      },
      loadRecaptchaError: {
        code: 4026,
        text: "Error occured loading recaptcha values in onAuth. This is a bug, pls report on discord.",
        canReconnect: !1
      },
      socialPlayerAttemptJoinError: {
        code: 4027,
        text: "Error occured during social playerAttemptJoin in onAuth.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
        canReconnect: !1
      },
      socialPlayerAttemptJoinFail: {
        code: 4028,
        text: "Social playerAttemptJoin failed.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
        canReconnect: !1
      },
      roomDisposedLateError: {
        code: 4029,
        text: "Error: Room was disposed at end of onAuth called. If this happens repeatedly, pls report on discord.",
        canReconnect: !0
      },
      failedConnectionArgs: {
        code: 4030,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !0
      },
      failedConnectionArgs2: {
        code: 4031,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 2.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !0
      },
      invalidOnJoinArgs6: {
        code: 4032,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (6).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs8: {
        code: 4033,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (8).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs9: {
        code: 4034,
        text: "Bloxd is (probably) updating.\nPlease refresh your page and try again in a few minutes.\nIf this keeps happening, please report on discord.",
        canReconnect: !1
      },
      kickedDuringOnAuth: {
        code: 4035,
        text: "You were kicked before joining the game.\nYour account is likely playing in another tab or location.\nPlease report on discord if this keeps happening.",
        canReconnect: !1
      },
      tooManyRoomsInCreation: {
        code: 4036,
        text: "Lobby creation failed.\nToo many rooms in creation.\nPlease report on discord if this keeps happening.",
        canReconnect: !0
      },
      pluginOnPlayerAuthFailed: {
        code: 4037,
        text: "You were kicked before joining the game.\nThis is likely a bug in game-plugin code.\nPlease report on discord if this keeps happening.",
        canReconnect: !1
      },
      gameOnPlayerAuthFailed: {
        code: 4038,
        text: "You were kicked before joining the game.\nThis is likely a bug in game code.\nPlease report on discord if this keeps happening.",
        canReconnect: !1
      },
      onCreateDbPromisesFail: {
        code: 4039,
        text: "Lobby creation failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
        canReconnect: !0
      },
      onAuthDbPromisesFail: {
        code: 4040,
        text: "Player auth failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
        canReconnect: !0
      },
      unknownOnCreateError: {
        code: 4041,
        text: "Unknown error during onCreate.\nThis is a bug, please report on discord.",
        canReconnect: !0
      },
      errorGettingGame: {
        code: 4042,
        text: "Error getting game.\nThis is a bug, please report on discord.",
        canReconnect: !1
      },
      malformedPacket: {
        code: 4043,
        text: "Malformed packet.\nThis is a bug, please report on discord.",
        canReconnect: !1
      },
      failedConnectionArgs3: {
        code: 4044,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 3.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      invalidOnJoinArgs10: {
        code: 4045,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (10).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs11: {
        code: 4046,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (11).\n",
        canReconnect: !1
      },
      invalidOnJoinArgs12: {
        code: 4047,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (12).\n",
        canReconnect: !1
      },
      failedConnectionArgs4: {
        code: 4048,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 4.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      failedConnectionArgs5: {
        code: 4049,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 5.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      gameOrPluginOnPlayerAuthRejected: {
        code: 4050,
        text: "",
        canReconnect: !1
      },
      failedDownloadPlayerSchematic: {
        code: 4052,
        text: "The schematic failed to download. The schematic may have been deleted or there was an error in the download process.\nIf you believe this is a bug, please report on discord.",
        canReconnect: !1
      },
      schematicNotPublished: {
        code: 4053,
        text: "The game you're trying to join isn't available to play.",
        canReconnect: !1
      },
      invalidCustomGame: {
        code: 4054,
        text: "Invalid custom game.\nIf you believe this is a bug, please report on discord.",
        canReconnect: !1
      },
      lobbyIsFull: {
        code: 4055,
        text: "Lobby is full",
        canReconnect: !1
      },
      customGameUpdated: {
        code: 4056,
        text: "This custom game has been updated.",
        canReconnect: !0
      },
      customGameNoLongerPlayable: {
        code: 4057,
        text: "The game has been unpublished and is no longer playable.\nIf you believe this is a bug, please report on discord.",
        canReconnect: !1
      },
      tooManyRequests: {
        code: 4058,
        text: "We have received too many requests.\nPlease try rejoining.",
        canReconnect: !0
      },
      lobbyCantBeCreated: {
        code: 4059,
        text: "Lobby cannot be created. This is a bug, please report it on discord.",
        canReconnect: !0
      },
      inactivityCode2: {
        code: 4060,
        text: "Kicked for inactivity. Code 2",
        canReconnect: !1
      },
      inactivityCode3: {
        code: 4061,
        text: "Kicked for inactivity. Code 3",
        canReconnect: !1
      },
      missingIp: {
        code: 4062,
        text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 6.\nPlease report on discord if this repeatedly happens.",
        canReconnect: !1
      },
      schematicBanned: {
        code: 4063,
        text: "The game you're trying to join has been banned.",
        canReconnect: !1
      },
      adminClosedLobby: {
        code: 4064,
        text: "Lobby has been closed by Bloxd admin.",
        canReconnect: !1
      },
      unknownOnAuthError: {
        code: 4065,
        text: "Unknown error during onAuth. This is a bug, please report on discord.",
        canReconnect: !0
      },
      invalidOnJoinArgs2: {
        code: 4066,
        text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (2).\n",
        canReconnect: !1
      },
      roomOutOfMemory: {
        code: 4067,
        text: "Lobby has run out of memory.",
        canReconnect: !0
      },
      webSocketRateLimit: {
        code: 4068,
        text: "We have received too many requests.\nPlease try rejoining."
      },
      kickedBeforeJoinFinished: {
        code: 4069,
        text: "You were kicked from the game.",
        canReconnect: !1
      },
      worldCodeTimeout: {
        code: 4070,
        text: "This world's custom code has an error and stopped responding.",
        canReconnect: !0
      },
      roomWorkerCrashed: {
        code: 4071,
        text: "This lobby stopped unexpectedly.",
        canReconnect: !0
      },
      serverRoomLimitReached: {
        code: 4072,
        text: "This server has no space for a new lobby. Please try rejoining.",
        canReconnect: !0
      },
      serverUpdating: {
        code: 4073,
        text: "Bloxd is updating.",
        canReconnect: !0
      },
      wasmClientNotAllowed: {
        code: 4074,
        text: "This server can't run this version of Bloxd yet. Please try again later.",
        canReconnect: !1
      },
      missingLobbyVariation: {
        code: 4075,
        text: "Pick a mode first, e.g. /play/bedwars_solo",
        canReconnect: !1
      },
      customGameTakenDown: {
        code: 4076,
        text: "This game was removed by moderators.",
        canReconnect: !1
      },
      accountPendingDeletion: {
        code: 4077,
        text: "This account is being deleted.\nRefresh the page to restore it.",
        canReconnect: !1
      },
      reviewLobbyEmpty: {
        code: 4078,
        text: "No one is in this lobby to review.",
        canReconnect: !1
      },
      discordActivityGuestUnconfirmed: {
        code: 4079,
        text: "Couldn't confirm you're in this Discord Activity.\nSign in with Discord, or relaunch the Activity.",
        canReconnect: !1
      },
      socialUnreachable: {
        code: 4080,
        text: "Couldn't reach our servers.\nPlease try again.",
        canReconnect: !0
      }
    });
  atob("I0lW");
  const Sp = new Set;
  for (const Ka in zp) {
    const KK = zp[Ka].code;
    if (Sp.has(KK)) throw new Error(`Duplicate leave code: ${KK}`);
    Sp.add(KK)
  }! function() {
    const KK = Tp(xp + 1, yp + 1);
    let wK = KK;
    for (; mp(wK) < KK;) wK++
  }();

  function mp(KK) {
    return KK - Math.floor(KK / 6)
  }

  function Tp(KK, wK) {
    const iK = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && wK >= 2 && KK >= 2.5,
      pK = Math.max(KK, wK);
    let aK = 0;
    for (let AK = -pK; AK <= pK; AK++)
      for (let XK = -pK; XK <= pK; XK++)
        for (let VK = -pK; VK <= pK; VK++) Gp(KK, wK, AK, iK && 1 === Math.abs(XK) ? 0 : XK, VK) && aK++;
    return aK
  }

  function Gp(KK, wK, iK, pK, aK) {
    const AK = iK * iK + aK * aK;
    return KK === wK ? AK + pK * pK <= KK * KK : KK > wK ? Math.abs(pK) <= wK && AK + pK * pK <= KK * KK : AK <= KK * KK && AK + pK * pK <= wK * wK
  }
  const Ep = 65536;
  ! function(KK) {
    const wK = 6815744 + (iK = KK, Math.floor(33554432 * iK / 6144)) + 135680 * KK;
    var iK;
    Math.ceil((85983232 + wK) / Ep)
  }(6144);
  const kp = 67108864;
  const lp = "the block and item tables did not load";

  function np(KK) {
    return function(KK) {
      return qi((() => KK), pK)
    }(KK)
  }
  const Bp = globalThis.WorkerGlobalScope;
  if (void 0 !== Bp && globalThis instanceof Bp) {
    const KK = Promise.all([iK.e(102), iK.e(104), iK.e(103), iK.e(105), iK.e(101), iK.e(97)]).then((() => iK(68714))).then((KK => {
      let {
        worldGenMetadata: wK
      } = KK;
      return wK
    }));
    KK.catch((() => {})),
      function(KK, wK) {
        let {
          initWasm: iK = np,
          terrains: pK,
          loadTables: aK,
          now: AK,
          loadNoise: XK = Ni
        } = wK, VK = 0, rK = null, QK = null, vK = null, sK = null, jK = new Uint16Array(0), tK = !1, RK = null;
        const cK = KK => (RK ??= function(KK) {
            return {
              ...UK(KK, Pi, ui),
              memoryBytes: Yi().buffer.byteLength
            }
          }(KK), RK),
          PK = function(KK, wK, iK) {
            let pK = 0,
              aK = -1,
              AK = !1;
            const XK = () => {
              if (AK) return;
              let XK;
              pK = 0;
              try {
                XK = KK.stats()
              } catch (VK) {
                return AK = !0, void iK(VK)
              }
              aK = XK.memoryBytes, wK(XK)
            };
            return {
              now: XK,
              afterJob: () => {
                pK++, (pK >= 64 || KK.memoryBytes() !== aK) && XK()
              }
            }
          }(Ci(), (wK => {
            KK.postMessage({
              type: "memory",
              stats: wK
            })
          }), (wK => {
            QK = null, KK.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(wK)})`,
              trap: cK(wK)
            })
          })),
          uK = (KK, wK) => {
            if (!QK) throw new Error("no encoder");
            try {
              var iK, pK;
              if (KK !== jK && KK === (null === (iK = vK) || void 0 === iK || null === (pK = iK.fill) || void 0 === pK ? void 0 : pK.fillOut())) QK.ks(wK);
              else {
                const iK = QK.Es();
                new Uint16Array(Yi().buffer, iK, KK.length).set(KK), QK.encode(wK)
              }
              const aK = function(KK) {
                return String.fromCharCode(...new Uint8Array(Yi().buffer, KK.ls(), 32))
              }(QK);
              return tK = !0, aK
            } catch (aK) {
              throw cK(aK), aK
            }
          };
        KK.onmessage = wK => {
          let {
            data: UK
          } = wK;
          switch (UK.type) {
            case "start":
              VK = UK.TU, jK = new Uint16Array(VK * VK * VK),
                function(wK) {
                  if (32 === VK)
                    if (iK(wK)) {
                      try {
                        Ci().setCeiling(kp)
                      } catch (pK) {
                        return void KK.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(pK)})`
                        })
                      }
                      try {
                        vK = jp(XK(), {
                          wasmView: Di,
                          WasmBufferView: Ji
                        }, cK)
                      } catch (pK) {
                        return void KK.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(pK)})`
                        })
                      }
                      try {
                        QK = new(Ni().dv)
                      } catch (pK) {
                        return void KK.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(pK)})`
                        })
                      }
                      aK().then((wK => {
                        rK = wK, KK.postMessage({
                          type: "started"
                        }), PK.now()
                      }), (wK => {
                        KK.postMessage({
                          type: "lost",
                          reason: `${lp} (${String(wK)})`
                        })
                      }))
                    } else KK.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${Ri()})`
                    });
                  else KK.postMessage({
                    type: "lost",
                    reason: `chunk size ${VK} is not the encoder's 32`
                  })
                }(UK.module);
              break;
            case "seed": {
              const {
                settings: KK
              } = UK;
              if (sK = null, null === KK) break;
              if (null === rK || null === vK) throw new Error("a map's seed before the worker started");
              try {
                vK.reset();
                const wK = rK;
                sK = (0, Mi.mb)(vK, (() => new ki(VK, wK.blockMetadata, wK.itemMetadata, KK.aw, !1, KK.Aw, KK.Vw, pK, uK, {
                  nw: KK.nw
                })))
              } catch (YK) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", YK)
              }
              break
            }
            case "generate":
              ! function(wK, iK, pK, aK, XK) {
                var rK;
                if (null !== RK || !QK) return void KK.postMessage({
                  type: "result",
                  ticket: wK,
                  status: hp,
                  workerUs: 0,
                  bytes: XK,
                  len: 0,
                  trap: null !== (rK = RK) && void 0 !== rK ? rK : cK(new Error("no encoder"))
                }, [XK]);
                tK = !1;
                const UK = AK();
                let uK = !1;
                if (sK && vK) {
                  jK.fill(0);
                  const KK = sK;
                  uK = void 0 !== (0, Mi.mb)(vK, (() => KK.getChunk(WK()(jK, [VK, VK, VK]), iK, pK, aK)))
                }
                const qK = (gK = UK, IK = AK(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (IK - gK)))));
                var gK, IK;
                let LK = null;
                if (null === RK && uK && tK) try {
                  LK = function(KK, wK) {
                    const iK = KK.ns(),
                      pK = Np + iK,
                      aK = wK.byteLength >= pK ? wK : new ArrayBuffer(pK),
                      AK = Yi().buffer,
                      XK = new Uint8Array(aK, 0, pK);
                    return XK.set(new Uint8Array(AK, KK.ls(), Np)), XK.set(new Uint8Array(AK, KK.Bs(), iK), Np), {
                      bytes: aK,
                      len: pK
                    }
                  }(QK, XK)
                } catch (YK) {
                  cK(YK)
                }
                null !== RK ? (QK = null, KK.postMessage({
                  type: "result",
                  ticket: wK,
                  status: hp,
                  workerUs: qK,
                  bytes: XK,
                  len: 0,
                  trap: RK
                }, [XK])) : null === LK ? KK.postMessage({
                  type: "result",
                  ticket: wK,
                  status: Hp,
                  workerUs: qK,
                  bytes: XK,
                  len: 0
                }, [XK]) : LK.bytes === XK ? KK.postMessage({
                  type: "result",
                  ticket: wK,
                  status: Lp,
                  workerUs: qK,
                  bytes: XK,
                  len: LK.len
                }, [XK]) : KK.postMessage({
                  type: "result",
                  ticket: wK,
                  status: Lp,
                  workerUs: qK,
                  bytes: LK.bytes,
                  len: LK.len,
                  spare: XK
                }, [LK.bytes, XK]), null === RK && PK.afterJob()
              }(UK.ticket, UK.x, UK.y, UK.z, UK.bytes)
          }
        }
      }(globalThis, {
        terrains: Ip,
        loadTables: () => KK,
        now: () => performance.now()
      })
  }
})();