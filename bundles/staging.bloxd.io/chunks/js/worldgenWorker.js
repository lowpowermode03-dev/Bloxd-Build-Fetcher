/*! For license information please see txy4so.worldgenWorker.2954ebb9.chunk.js.LICENSE.txt */
(() => {
  var FF = {
      66094: (FF, LF, yF) => {
        yF.d(LF, {
          e: () => NL
        });
        var EF = yF(66126),
          VF = yF(66109),
          UF = yF(66214);

        function ZF(FF) {
          let LF = 2166136261;
          for (let yF = 0; yF < FF.length; yF++) LF = Math.imul(LF ^ FF.charCodeAt(yF), 16777619);
          return LF
        }

        function pF(FF) {
          return ZF(`${FF}Wasteland`)
        }

        function uF(FF, LF, yF) {
          let EF = Math.imul(FF, 668265261) ^ Math.imul(LF, 374761393) ^ yF;
          return EF = Math.imul(EF ^ EF >>> 15, 2246822507), EF = Math.imul(EF ^ EF >>> 13, 3266489909), EF ^= EF >>> 16, (EF >>> 0) / 4294967296
        }

        function HF(FF, LF, yF, EF) {
          return uF(FF, yF, EF ^ Math.imul(LF, 1540483477))
        }
        const NF = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const rF = .3,
          AF = 528734635,
          CF = {
            dustFlats: .75,
            scorchedMesa: rF,
            shatteredHighlands: rF,
            ruinFields: rF,
            saltFlats: rF,
            survivorGrove: 0
          };

        function JF(FF, LF, yF) {
          return uF(FF, LF, yF ^ AF)
        }

        function GF(FF, LF, yF, EF) {
          return 36 * (1 === EF ? FF : LF) + 2 + Math.floor(32 * uF(FF, LF, yF ^ AF ^ EF))
        }
        var eF = yF(66101),
          bF = yF(66115);
        const vF = 160,
          QF = 10,
          MF = 3 * (Math.ceil(50 / 6) + 1) + 2 + QF,
          wF = .9238795325112867,
          aF = .7071067811865476,
          RF = .3826834323650898,
          qF = [
            [1, 0],
            [wF, RF],
            [aF, aF],
            [RF, wF]
          ].flatMap((FF => {
            let [LF, yF] = FF;
            return [
              [LF, yF],
              [-yF, LF],
              [-LF, -yF],
              [yF, -LF]
            ]
          }));
        let gF = null,
          fF = null,
          tF = 0;

        function XF(FF, LF, yF) {
          ! function(FF) {
            FF !== gF && (gF = FF, fF = (0, eF.h)(FF), tF = pF(FF))
          }(FF);
          const EF = 625341585 ^ tF,
            VF = vF - 2 * MF,
            UF = LF * vF + MF + Math.floor(uF(LF, yF, 1 ^ EF) * VF),
            ZF = yF * vF + MF + Math.floor(uF(LF, yF, 2 ^ EF) * VF),
            HF = Math.round(-8 + fF.getOctaves(UF, ZF)),
            NF = -46 + Math.floor(7 * uF(LF, yF, 3 ^ EF)),
            rF = HF - NF;
          if (rF < 20 || rF > 50) return null;
          const AF = Math.ceil(rF / 6);
          return {
            x: UF,
            z: ZF,
            topY: HF,
            floorY: NF,
            turns: AF,
            pitch: rF / AF,
            radius: 3 * (AF + 1) + 2
          }
        }

        function kF(FF, LF, yF, EF) {
          const VF = XF(FF, LF, yF);
          if (!VF || "saltFlats" !== EF(VF.x, VF.z)) return null;
          const UF = VF.radius + QF + 2;
          for (const [ZF, pF] of qF)
            for (const FF of [UF, UF / 2])
              if ("saltFlats" !== EF(Math.round(VF.x + ZF * FF), Math.round(VF.z + pF * FF))) return null;
          return VF
        }

        function PF(FF, LF, yF, EF) {
          const VF = LF - FF.x,
            UF = yF - FF.z,
            ZF = Math.sqrt(VF * VF + UF * UF);
          if (ZF >= FF.radius + QF) return null;
          if (ZF >= FF.radius) {
            const LF = ZF - FF.radius,
              yF = Math.floor(LF),
              VF = Math.min(Math.max(EF, FF.topY - yF), FF.topY + yF);
            return VF + Math.round((EF - VF) * LF / QF)
          }
          const pF = function(FF, LF) {
              const yF = Math.abs(FF),
                EF = Math.abs(LF);
              if (0 === yF && 0 === EF) return 0;
              const VF = Math.min(yF, EF) / Math.max(yF, EF);
              let UF = VF * (Math.PI / 4 + .273 * (1 - VF)) / (2 * Math.PI);
              return EF > yF && (UF = .25 - UF), FF < 0 && (UF = .5 - UF), LF < 0 ? 1 - UF : UF
            }(VF, UF),
            uF = (FF.radius - ZF) / 3 - pF,
            HF = Math.floor(uF);
          if (HF < 0) return FF.topY;
          if (HF >= FF.turns) return FF.floorY;
          const NF = 3 * (uF - HF) >= 2 ? 1 : 0;
          return Math.round(FF.topY - FF.pitch * (HF + pF)) + NF
        }

        function nF(FF, LF, yF) {
          const EF = FF.radius + QF,
            VF = LF - FF.x,
            UF = yF - FF.z;
          return VF * VF + UF * UF < EF * EF
        }
        const IF = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          DF = ["Chalk", "Sand", "Clay"],
          WF = -40,
          KF = -20,
          cF = .05;
        class mF {
          constructor(FF, LF, yF, EF) {
            this.seed = FF, this.fine = yF, this.lookAt = EF, this.salt = void 0, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0, this.salt = pF(FF);
            const VF = FF => LF[FF].id;
            this.upperBandIds = DF.map(VF), this.bandIds = IF.map(VF), this.copperId = VF("Copper Ore"), this.clayId = VF("Clay"), this.gravelId = VF("Gravel")
          }
          carveGround(FF, LF, yF) {
            const EF = this.cellHole(FF, LF);
            return EF ? PF(EF, FF, LF, yF) : null
          }
          taking(FF, LF) {
            const yF = this.cellHole(FF, LF);
            return yF && nF(yF, FF, LF) ? yF : null
          }
          clearsPrefab(FF, LF, yF, EF, VF) {
            const UF = yF + MF;
            for (let ZF = Math.floor((FF - UF) / vF); ZF <= Math.floor((FF + UF) / vF); ZF++)
              for (let pF = Math.floor((LF - UF) / vF); pF <= Math.floor((LF + UF) / vF); pF++) {
                const UF = this.holeIn(ZF, pF);
                if (UF && VF >= UF.floorY - bF.f && EF <= UF.topY + QF) {
                  const EF = UF.radius + QF + yF;
                  if ((UF.x - FF) ** 2 + (UF.z - LF) ** 2 < EF * EF) return !1
                }
              }
            return !0
          }
          wallBlock(FF, LF, yF, EF) {
            const VF = this.taking(FF, yF);
            if (!VF || EF >= VF.topY) return 0;
            if (LF === EF && LF <= VF.floorY) return this.fine(FF, yF) > .2 ? this.clayId : this.gravelId;
            if (LF >= WF && LF <= KF && HF(FF, LF, yF, 1779033703 ^ this.salt) < cF) return this.copperId;
            const UF = Math.floor((-10 - LF - Math.round(this.fine(FF, yF))) / 3);
            return UF < 0 ? this.upperBandIds[-UF % this.upperBandIds.length] : this.bandIds[Math.min(UF, this.bandIds.length - 1)]
          }
          cellHole(FF, LF) {
            return this.holeIn(Math.floor(FF / vF), Math.floor(LF / vF))
          }
          holeIn(FF, LF) {
            if (FF === this.lastCellX && LF === this.lastCellZ) return this.lastHole;
            const yF = 65536 * FF + LF;
            let EF = this.cells.get(yF);
            return void 0 === EF && (this.cells.size >= 4096 && this.cells.clear(), EF = kF(this.seed, FF, LF, this.lookAt), this.cells.set(yF, EF)), this.lastCellX = FF, this.lastCellZ = LF, this.lastHole = EF, EF
          }
        }
        var hF = yF(66153);
        const zF = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class BF {
          constructor(FF, LF, yF, EF, VF, UF) {
            this.qr = LF, this.chances = VF, this.mound = UF, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = yF.salt ^ ZF(EF), this.sinkholes = yF.sinkholes;
            const pF = LF => FF[LF].id;
            this.ids = {
              deadBush: pF("Dead Bush"),
              rock1: pF("Andesite"),
              rock2: pF("Stone"),
              rock3: pF("Messy Stone"),
              rubble1: pF("Mossy Messy Stone"),
              rubble2: pF("Cracked Stone Bricks"),
              rubble3: pF("Messy Stone"),
              dryCactus: pF("Dry Fat Cactus"),
              bone: pF("Bone Block"),
              grass: pF("Grass"),
              tallGrass: pF("Tall Grass"),
              tallGrassTop: pF("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(FF, LF, yF, EF, VF, UF, ZF) {
            const pF = this.mound(EF, UF);
            if (pF) {
              const uF = ZF + 1 - VF;
              for (let VF = 0; VF < pF.height && uF + VF < this.qr; VF++) uF + VF >= 0 && FF.set(EF - LF, uF + VF, UF - yF, pF.block);
              return
            }
            const HF = uF(EF, UF, this.salt);
            let NF = 0;
            for (const AF of this.order) {
              var rF;
              if (NF += null !== (rF = this.chances[AF]) && void 0 !== rF ? rF : 0, HF < NF) return void(zF.has(AF) && this.sinkholes.taking(EF, UF) || this.place(FF, EF - LF, ZF + 1 - VF, UF - yF, AF, uF(EF, UF, 1540483477 ^ this.salt)))
            }
          }
          place(FF, LF, yF, EF, VF, UF) {
            const ZF = (VF, UF) => {
                yF + VF >= 0 && yF + VF < this.qr && FF.set(LF, yF + VF, EF, UF)
              },
              pF = this.ids;
            if ("rock" === VF) {
              const FF = UF < .5 ? pF.rock1 : UF < .8 ? pF.rock2 : pF.rock3;
              ZF(0, FF), UF < .3 && ZF(1, FF)
            } else "rubble" === VF ? ZF(0, UF < .55 ? pF.rubble1 : UF < .75 ? pF.rubble2 : pF.rubble3) : "dryCactus" === VF ? (ZF(0, pF.dryCactus), UF < .5 && ZF(1, pF.dryCactus)) : "tallGrass" === VF ? (ZF(0, pF.tallGrass), ZF(1, pF.tallGrassTop)) : ZF(0, pF[VF])
          }
        }
        class oF extends hF.m {
          constructor(FF, LF, yF, EF, VF, UF) {
            super(FF, LF, yF, EF, VF, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = UF, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0;
            const ZF = {};
            for (const pF of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) ZF[pF] = LF[pF].id;
            this.ids = ZF, this.lowsoilBlockType = ZF.Dirt
          }
          init() {
            super.init(), this.floraGenerator = new BF(this.blockMetadata, this.qr, this.noise, this.seed, this.floraChances, ((FF, LF) => this.mound(FF, LF)))
          }
          getHeightmapVal(FF, LF) {
            const yF = this.getGroundHeight(FF, LF);
            return this.canyonStrength > 0 ? yF - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(FF, LF) : yF
          }
          carveGround(FF, LF, yF) {
            return this.noise.sinkholes.carveGround(FF, LF, yF)
          }
          allowsPrefab(FF, LF, yF, EF, VF) {
            return this.noise.sinkholes.clearsPrefab(FF, LF, yF, EF, VF)
          }
          getTopsoilBlock(FF, LF, yF) {
            const EF = this.noise.sinkholes.wallBlock(FF, LF, yF, LF);
            return EF || (this.outcropDistance(FF, yF) <= 2 ? function(FF, LF, yF, EF) {
              return HF(FF, LF, yF, EF ^ AF) < .85
            }(FF, LF, yF, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(FF, LF, yF))
          }
          soilTop(FF, LF, yF) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(FF, LF, yF, EF) {
            const VF = this.noise.sinkholes.wallBlock(FF, LF, yF, EF);
            return VF || (LF >= EF - 2 && this.outcropDistance(FF, yF) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(FF, LF, yF, EF))
          }
          soilBelow(FF, LF, yF, EF) {
            return this.copperSeam(FF, LF, yF) || this.lowsoilBlockType
          }
          outcropDistance(FF, LF) {
            const yF = function(FF, LF, yF, EF) {
              const VF = Math.floor(FF / 36),
                UF = Math.floor(LF / 36);
              return JF(VF, UF, yF) >= EF ? 1 / 0 : Math.abs(FF - GF(VF, UF, yF, 1)) + Math.abs(LF - GF(VF, UF, yF, 2))
            }(FF, LF, this.noise.salt, this.outcropChance);
            return yF <= 2 && this.noise.sinkholes.taking(FF, LF) ? 1 / 0 : yF
          }
          mound(FF, LF) {
            const yF = function(FF, LF, yF, EF) {
              return 0 === EF || 1 === EF && uF(FF, LF, yF ^ AF ^ 3) < .5 ? 2 - EF : 0
            }(FF, LF, this.noise.salt, this.outcropDistance(FF, LF));
            return yF > 0 ? {
              block: this.ids["Copper Ore"],
              height: yF
            } : null
          }
          copperSeam(FF, LF, yF) {
            return function(FF, LF, yF, EF, VF) {
              const UF = 1013904242 ^ EF;
              if ((7 & LF) !== (7 & UF) || HF(FF >> 3, LF, yF >> 3, UF) >= .5) return !1;
              const ZF = VF(FF, yF);
              return ZF > .05 && ZF < .95 && HF(FF, LF, yF, UF) < .75
            }(FF, LF, yF, this.noise.salt, ((FF, LF) => this.noise.canyonDepth(FF, LF))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(FF, LF, yF) {
            const EF = this.noise.patch(FF + 900, yF);
            return EF > .45 ? this.ids.Sand : EF < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }

        function sF(FF) {
          return FF < 0 ? 0 : FF > 1 ? 1 : FF
        }
        class SF {
          constructor(FF, LF, yF) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = pF(FF), this.sinkholes = new mF(FF, LF, ((FF, LF) => this.fine(FF, LF)), ((FF, LF) => {
              return EF = yF(FF, LF), Object.hasOwn(NF, EF.key) ? EF.key : null;
              var EF
            })), this.canyon = new VF.j([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${FF}WastelandCanyon`), this.canyonWarp = new VF.j([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${FF}WastelandCanyonWarp`), this.canyonMask = new VF.j([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${FF}WastelandCanyonMask`), this.patchNoise = new VF.j([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${FF}WastelandPatch`), this.fineNoise = new VF.j([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${FF}WastelandFine`)
          }
          canyonDepth(FF, LF) {
            if (FF === this.canyonAtX && LF === this.canyonAtZ) return this.canyonAt;
            let yF = 0;
            const EF = sF(2.5 * (this.canyonMask.getOctaves(FF, LF) + .15));
            if (EF > 0) {
              const VF = Math.abs(this.canyon.getOctaves(FF + this.canyonWarp.getOctaves(FF, LF), LF + this.canyonWarp.getOctaves(FF + 311, LF - 173))),
                UF = .09 * EF;
              if (VF < UF) {
                const FF = sF((UF - VF) / (.45 * UF));
                yF = FF * FF * (3 - 2 * FF)
              }
            }
            return this.canyonAtX = FF, this.canyonAtZ = LF, this.canyonAt = yF, yF
          }
          patch(FF, LF) {
            return this.patchNoise.getOctaves(FF, LF)
          }
          fine(FF, LF) {
            return this.fineNoise.getOctaves(FF, LF)
          }
        }
        var lF = yF(3901),
          OF = yF(698),
          jF = yF(66145),
          YF = yF(66141);
        const xF = "oldWorks";

        function TF(FF) {
          return Uint8Array.from(atob(FF), (FF => FF.charCodeAt(0)))
        }
        let iF = null;

        function dF() {
          return iF ??= function() {
            const FF = new jF.b;
            return FF.set(0, 0, 0, TF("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")), FF.set(0, 1, 0, TF("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new YF.b(xF, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, FF)
          }(), iF
        }
        const FL = 3,
          LL = 6,
          yL = {
            name: xF,
            get schematic() {
              return dF()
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
              qualityDistribution: new lF.f([{
                value: OF.g.UNCOMMON,
                weight: 1
              }, {
                value: OF.g.RARE,
                weight: 2
              }, {
                value: OF.g.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new lF.f([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function EL(FF, LF, yF) {
          return (0, hF.zb)(FF, [{
            prefab: yL,
            frequency: yF
          }, ...hF.i.map((FF => ({
            prefab: FF,
            frequency: LF
          })))])
        }
        class VL extends oF {
          constructor(FF, LF, yF, UF, ZF, pF) {
            super(FF, LF, yF, `${UF}DustFlats`, ZF, pF, EL(EF.p.MEDIUM, 1.25, FL)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = CF.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new VF.j([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${UF}DustFlatsHeight`)
          }
          getGroundHeight(FF, LF) {
            return -2 + this.height.getOctaves(FF, LF)
          }
          soilTop(FF, LF, yF) {
            const EF = this.noise.patch(FF, yF);
            if (EF > .45) return this.ids.Gravel;
            if (EF < -.55) return this.ids.Sand;
            const VF = this.noise.fine(FF, yF);
            return VF > .3 ? this.ids["Messy Dirt"] : VF < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class UL extends oF {
          constructor(FF, LF, yF, EF, UF, ZF) {
            super(FF, LF, yF, `${EF}ScorchedMesa`, UF, ZF), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = CF.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new VF.j([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${EF}ScorchedMesaHeight`);
            const pF = this.ids;
            this.bandPalette = [pF["Orange Baked Clay"], pF["Baked Clay"], pF["Orange Baked Clay"], pF["Brown Baked Clay"], pF["Red Baked Clay"], pF["Orange Baked Clay"], pF["Yellow Baked Clay"], pF["Baked Clay"], pF["Light Gray Baked Clay"], pF["Red Baked Clay"], pF["White Baked Clay"], pF["Brown Baked Clay"]]
          }
          getGroundHeight(FF, LF) {
            const yF = this.height.getOctaves(FF, LF) + 8;
            if (yF <= 6) return .6 * yF;
            const EF = (yF - 6) / 9,
              VF = Math.floor(EF);
            return 3.6 + 9 * (VF + sF((EF - VF - .7) / .3)) * 1.5
          }
          soilTop(FF, LF, yF) {
            return LF >= 12 ? this.ids["Red Sand"] : this.noise.fine(FF, yF) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(FF, LF, yF, EF) {
            return LF >= EF - 1 ? this.ids["Red Sand"] : this.getStrataBlock(FF, LF, yF, EF) || this.lowsoilBlockType
          }
          getStrataBlock(FF, LF, yF, EF) {
            if (LF < -8) return 0;
            const VF = this.noise.patch(.25 * FF, .25 * yF),
              UF = Math.floor((LF + 4 * VF) / 3);
            return function(FF, LF, yF, EF, VF, UF, ZF) {
              const pF = 1541459225 ^ EF;
              return VF > .15 && LF >= ZF - 16 && uF(UF, 1, pF) < .25 && HF(FF, LF, yF, pF) < .06
            }(FF, LF, yF, this.noise.salt, VF, UF, EF) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(uF(UF, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(FF, LF, yF) {
            return this.ids["Red Sand"]
          }
        }
        class ZL extends oF {
          constructor(FF, LF, yF, EF, UF, ZF) {
            super(FF, LF, yF, `${EF}ShatteredHighlands`, UF, ZF), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = CF.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new VF.j([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${EF}HighlandsRidge1`), this.ridge2 = new VF.j([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${EF}HighlandsRidge2`), this.bumps = new VF.j([{
              amplitude: 6,
              frequency: .02
            }], `${EF}HighlandsBumps`)
          }
          getGroundHeight(FF, LF) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(FF, LF)) - Math.abs(this.ridge2.getOctaves(FF, LF))) - 25 + this.bumps.getOctaves(FF, LF)
          }
          soilTop(FF, LF, yF) {
            const EF = this.noise.fine(FF, yF);
            return LF > 58 ? EF > .35 ? this.ids.Gravel : EF < -.4 ? this.ids.Andesite : this.ids.Stone : LF > 36 ? EF > .25 ? this.ids.Gravel : EF < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : EF > .3 ? this.ids["Messy Dirt"] : EF < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(FF, LF, yF, EF) {
            const VF = this.peakSeam(FF, LF, yF);
            return 0 !== VF ? VF : LF > 50 ? this.ids.Stone : LF > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(FF, LF, yF, EF) {
            return this.peakSeam(FF, LF, yF)
          }
          peakSeam(FF, LF, yF) {
            const EF = function(FF, LF, yF, EF) {
              if (LF <= 40 || LF % 3 !== 0) return null;
              const VF = 2600822924 ^ EF,
                UF = uF(LF, 0, VF),
                ZF = UF < .4 ? "Coal Ore" : UF < .7 ? "Iron Ore" : null;
              return null === ZF || HF(FF >> 2, LF, yF >> 2, VF) >= .25 ? null : HF(FF, LF, yF, VF) < .65 ? ZF : null
            }(FF, LF, yF, this.noise.salt);
            return EF ? this.ids[EF] : 0
          }
        }
        class pL extends oF {
          constructor(FF, LF, yF, UF, ZF, pF) {
            super(FF, LF, yF, `${UF}RuinFields`, ZF, pF, EL(EF.p.HIGH, 2.25, LL)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = CF.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new VF.j([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${UF}RuinFieldsHeight`)
          }
          getGroundHeight(FF, LF) {
            return -3 + this.height.getOctaves(FF, LF)
          }
          soilTop(FF, LF, yF) {
            const EF = uF(FF, yF, 461845907 ^ this.noise.salt);
            return EF < .05 ? this.ids["Mossy Messy Stone"] : EF < .08 ? this.ids["Messy Stone"] : EF < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(FF, yF) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class uL extends oF {
          constructor(FF, LF, yF, EF, UF, ZF) {
            super(FF, LF, yF, `${EF}SaltFlats`, UF, ZF), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = CF.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new VF.j([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${EF}SaltFlatsHeight`)
          }
          getGroundHeight(FF, LF) {
            return -8 + this.height.getOctaves(FF, LF)
          }
          soilTop(FF, LF, yF) {
            const EF = this.noise.patch(FF, yF);
            return EF > .5 ? this.ids.Sand : EF < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(FF, LF, yF, EF) {
            return LF >= EF - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(FF, LF, yF, EF) {
            return this.noise.sinkholes.wallBlock(FF, LF, yF, EF)
          }
        }
        class HL extends oF {
          constructor(FF, LF, yF, EF, UF, ZF) {
            super(FF, LF, yF, `${EF}SurvivorGrove`, UF, ZF), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = CF.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new VF.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${EF}SurvivorGroveHeight`)
          }
          getGroundHeight(FF, LF) {
            return -3 + this.height.getOctaves(FF, LF)
          }
          soilTop(FF, LF, yF) {
            return this.noise.fine(FF, yF) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(FF, LF, yF) {
            return this.ids.Dirt
          }
        }
        const NL = {
          buildBiomes: function(FF) {
            let {
              qr: LF,
              blockMetadata: yF,
              worldGenerator: EF,
              seed: VF,
              biomeOpts: ZF,
              biomeAt: pF
            } = FF;
            const uF = [LF, yF, EF, VF, ZF, new SF(VF, yF, pF)],
              HF = {
                dustFlats: new VL(...uF),
                scorchedMesa: new UL(...uF),
                shatteredHighlands: new ZL(...uF),
                ruinFields: new pL(...uF),
                saltFlats: new uL(...uF),
                survivorGrove: new HL(...uF)
              },
              rF = (0, UF.h)(yF);
            return Object.keys(NF).map((FF => ({
              biome: HF[FF],
              frequency: NF[FF],
              altBiome: null,
              ...rF
            })))
          }
        }
      },
      672: (FF, LF, yF) => {
        yF.d(LF, {
          b: () => EF
        });
        class EF {
          constructor(FF, LF) {
            this.keyToValueTable = FF, this.valueToKeyTable = void 0;
            const yF = {};
            for (const EF in this.keyToValueTable) {
              const FF = this.keyToValueTable[EF];
              if (void 0 !== yF[FF]) throw new Error(`Duplicate value found in bi-directional table: ${String(FF)}`);
              yF[FF] = "string" === LF ? EF : Number(EF)
            }
            this.valueToKeyTable = yF
          }
          get(FF) {
            return this.keyToValueTable[FF]
          }
          reverseGet(FF) {
            return this.valueToKeyTable[FF]
          }
        }
      },
      66141: (FF, LF, yF) => {
        yF.d(LF, {
          b: () => VF
        });
        var EF = yF(66145);
        class VF {
          constructor(FF, LF, yF, VF) {
            let UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new EF.b,
              ZF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              pF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              uF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = FF, this.startOffset = LF, this.dimensions = yF, this.rleChunkStorage = VF, this.blockData = UF, this.pasteOffset = ZF, this.lobbyCode = pF, this.disjoint = uF
          }
          getRLEChunk(FF, LF, yF) {
            return this.rleChunkStorage.get(FF, LF, yF)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const FF = [0, 0, 0];
            for (const {
                x: LF,
                y: yF,
                z: EF
              }
              of this.rleChunkStorage) FF[0] = LF, FF[1] = yF, FF[2] = EF, yield FF
          }
        }
      },
      66145: (FF, LF, yF) => {
        yF.d(LF, {
          b: () => EF
        });
        class EF {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(FF, LF, yF, EF) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const VF = 1023 & FF | (1023 & LF) << 10 | (1023 & yF) << 20;
            let UF = EF;
            if (uF(FF) && uF(LF) && uF(yF) || (UF = new HF(FF, LF, yF, EF), this.hasBoxes = !0), Math.abs(FF) < 512 && Math.abs(LF) < 512 && Math.abs(yF) < 512) {
              const FF = this.unbox(this.zeroStorage.get(VF));
              return this.zeroStorage.has(VF) || this.itemCount++, this.zeroStorage.set(VF, UF), FF
            }
            const ZF = FF >> 10 & 1023 | (LF >> 10 & 1023) << 10 | (yF >> 10 & 1023) << 20;
            let pF = this.storage.get(ZF);
            pF || (pF = new Map, this.storage.set(ZF, pF));
            const NF = this.unbox(pF.get(VF));
            return pF.has(VF) || this.itemCount++, pF.set(VF, UF), NF
          }
          get(FF, LF, yF) {
            var EF;
            const VF = 1023 & FF | (1023 & LF) << 10 | (1023 & yF) << 20;
            if (Math.abs(FF) < 512 && Math.abs(LF) < 512 && Math.abs(yF) < 512) return this.unbox(this.zeroStorage.get(VF));
            const UF = FF >> 10 & 1023 | (LF >> 10 & 1023) << 10 | (yF >> 10 & 1023) << 20;
            return this.unbox(null === (EF = this.storage.get(UF)) || void 0 === EF ? void 0 : EF.get(VF))
          }
          remove(FF, LF, yF) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const EF = 1023 & FF | (1023 & LF) << 10 | (1023 & yF) << 20;
            if (Math.abs(FF) < 512 && Math.abs(LF) < 512 && Math.abs(yF) < 512) return void(this.zeroStorage.delete(EF) && this.itemCount--);
            const VF = FF >> 10 & 1023 | (LF >> 10 & 1023) << 10 | (yF >> 10 & 1023) << 20,
              UF = this.storage.get(VF);
            UF && UF.delete(EF) && this.itemCount--
          }
          removeBy(FF) {
            for (const {
                x: LF,
                y: yF,
                z: EF,
                val: VF
              }
              of this.iterate(!0)) {
              FF(LF, yF, EF, VF) && this.remove(LF, yF, EF)
            }
          }
          unbox(FF) {
            return this.hasBoxes && rF(FF) ? FF.val : FF
          }* iterate(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CF;
            const yF = this.mutationCount;
            for (const EF of LF(this.zeroStorage)) {
              if (!this.zeroStorage.has(EF)) continue;
              const LF = this.zeroStorage.get(EF);
              if (this.hasBoxes && rF(LF) ? yield {
                  x: LF.x,
                  y: LF.y,
                  z: LF.z,
                  val: LF.val
                } : yield {
                  x: VF(EF),
                  y: UF(EF),
                  z: ZF(EF),
                  val: LF
                }, !FF && yF !== this.mutationCount) throw new JF
            }
            for (const EF of LF(this.storage)) {
              const VF = this.storage.get(EF);
              if (VF)
                for (const UF of LF(VF)) {
                  if (!VF.has(UF)) continue;
                  const LF = VF.get(UF);
                  if (this.hasBoxes && rF(LF) ? yield {
                      x: LF.x,
                      y: LF.y,
                      z: LF.z,
                      val: LF.val
                    } : yield {
                      x: pF(EF, UF, 0),
                      y: pF(EF, UF, 10),
                      z: pF(EF, UF, 20),
                      val: LF
                    }, !FF && yF !== this.mutationCount) throw new JF
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, AF)
          }
          forEachUnordered(FF) {
            this.zeroStorage.forEach(((LF, yF) => {
              this.hasBoxes && rF(LF) ? FF(LF.x, LF.y, LF.z, LF.val) : FF(VF(yF), UF(yF), ZF(yF), LF)
            })), this.storage.forEach(((LF, yF) => {
              LF.forEach(((LF, EF) => {
                this.hasBoxes && rF(LF) ? FF(LF.x, LF.y, LF.z, LF.val) : FF(pF(yF, EF, 0), pF(yF, EF, 10), pF(yF, EF, 20), LF)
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
            let FF = 0;
            for (const LF of this.storage.values()) FF += LF.size;
            return FF += this.zeroStorage.size, FF
          }
        }

        function VF(FF) {
          return FF << 22 >> 22
        }

        function UF(FF) {
          return FF << 12 >> 22
        }

        function ZF(FF) {
          return FF << 2 >> 22
        }

        function pF(FF, LF, yF) {
          return ((FF >> yF & 1023) << 10 | LF >> yF & 1023) << 12 >> 12
        }

        function uF(FF) {
          return FF << 12 >> 12 === FF && (0 !== FF || 1 / FF > 0)
        }
        class HF {
          constructor(FF, LF, yF, EF) {
            this.x = FF, this.y = LF, this.z = yF, this.val = EF, NF.add(this)
          }
        }
        const NF = new WeakSet;

        function rF(FF) {
          return "object" === typeof FF && null !== FF && NF.has(FF)
        }

        function AF(FF) {
          return Array.from(FF.keys())
        }

        function CF(FF) {
          return Array.from(FF.keys()).sort(((FF, LF) => FF - LF))
        }
        class JF extends Error {
          constructor() {
            super(`${EF.name} has been mutated during iteration`)
          }
        }
      },
      66211: (FF, LF, yF) => {
        yF.d(LF, {
          b: () => EF,
          c: () => ZF
        });
        class EF {
          constructor(FF, LF, yF) {
            var EF;
            this.name = FF, this.max = LF, this.pB = yF, this.head = new pF(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const VF = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), yF);
            null === (EF = VF.unref) || void 0 === EF || EF.call(VF)
          }
          setMax(FF) {
            for (this.max = FF; this.size > FF;) this.drop(this.head.prev)
          }
          partition() {
            return new VF(this)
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
          recordLookup(FF) {
            if (void 0 !== FF) return this.hits++, FF.epoch = this.epoch, this.head.next !== FF && (uF(FF), this.linkFirst(FF)), FF.value;
            this.misses++
          }
          add(FF) {
            this.dropIdleEntriesIfDue(Date.now()), FF.epoch = this.epoch, this.linkFirst(FF), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(FF, LF) {
            uF(FF), this.size--, this.add(LF)
          }
          dropIdleEntriesIfDue(FF) {
            FF - this.epochStartMs >= this.pB && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = FF)
          }
          dropEntriesIdleSince(FF) {
            for (; this.size > 0 && this.head.prev.epoch < FF;) this.drop(this.head.prev)
          }
          drop(FF) {
            uF(FF), FF.entries.delete(FF.key), this.size--
          }
          linkFirst(FF) {
            const LF = this.head.next;
            FF.prev = this.head, FF.next = LF, LF.prev = FF, this.head.next = FF
          }
        }
        class VF {
          constructor(FF) {
            this.partitioner = FF, this.entries = new Map
          }
          get(FF, LF) {
            return this.partitioner.recordLookup(this.entries.get(ZF(FF, LF)))
          }
          set(FF, LF, yF) {
            const EF = ZF(FF, LF),
              VF = new pF(EF, yF, this.entries),
              UF = this.entries.get(EF);
            this.entries.set(EF, VF), void 0 === UF ? this.partitioner.add(VF) : this.partitioner.replace(UF, VF)
          }
        }
        const UF = 2 ** 25;

        function ZF(FF, LF) {
          return FF > -UF && FF < UF && LF > -UF && LF < UF ? FF * (2 * UF) + LF : `${FF}|${LF}`
        }
        class pF {
          constructor(FF, LF, yF) {
            this.key = FF, this.value = LF, this.entries = yF, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function uF(FF) {
          FF.prev.next = FF.next, FF.next.prev = FF.prev
        }
      },
      66148: (FF, LF, yF) => {
        function EF(FF) {
          const LF = atob(FF),
            yF = new Uint8Array(LF.length);
          for (let EF = 0; EF < LF.length; EF++) yF[EF] = LF.charCodeAt(EF);
          return yF
        }
        yF.d(LF, {
          b: () => EF
        })
      },
      66153: (FF, LF, yF) => {
        yF.d(LF, {
          e: () => BF,
          i: () => gF,
          m: () => XF,
          o: () => lF,
          s: () => OF,
          w: () => iF,
          z: () => kF,
          C: () => mF,
          F: () => TF,
          I: () => xF,
          J: () => oF,
          N: () => PF,
          Q: () => KF,
          S: () => nF,
          W: () => zF,
          Y: () => sF,
          ab: () => DF,
          cb: () => hF,
          eb: () => IF,
          ib: () => jF,
          mb: () => YF,
          nb: () => SF,
          rb: () => cF,
          vb: () => WF,
          zb: () => tF
        });
        var EF = yF(66109),
          VF = yF(698),
          UF = yF(66158),
          ZF = yF(66126),
          pF = yF(66141),
          uF = yF(66145),
          HF = yF(66148);

        function NF(FF, LF, yF) {
          const EF = new uF.b;
          for (const UF of yF) {
            const FF = EF.get(UF.chunkX, UF.chunkY, UF.chunkZ);
            if (!(0, VF.J)(FF)) throw new Error(`Duplicate chunk at ${UF.chunkX}, ${UF.chunkY}, ${UF.chunkZ}`);
            EF.set(UF.chunkX, UF.chunkY, UF.chunkZ, UF.rle)
          }
          return new pF.b(FF, {
            x: 0,
            y: 0,
            z: 0
          }, LF, EF)
        }
        const rF = {
          treeJungleLarge1: NF("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }]),
          treeJungleLarge2: NF("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }]),
          treeMapleLarge1: NF("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          treeMapleLarge2: NF("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }]),
          treePalmLarge1: NF("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: NF("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: NF("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: NF("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: NF("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }]),
          treeSpectralLarge2: NF("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }])
        };

        function AF(FF, LF, yF) {
          const EF = new uF.b;
          for (const UF of yF) {
            const FF = EF.get(UF.chunkX, UF.chunkY, UF.chunkZ);
            if (!(0, VF.J)(FF)) throw new Error(`Duplicate chunk at ${UF.chunkX}, ${UF.chunkY}, ${UF.chunkZ}`);
            EF.set(UF.chunkX, UF.chunkY, UF.chunkZ, UF.rle)
          }
          return new pF.b(FF, {
            x: 0,
            y: 0,
            z: 0
          }, LF, EF)
        }
        const CF = {
          rockJungleLarge1: AF("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          rockJungleLarge2: AF("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          rockJungleLarge3: AF("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          rockJungleLarge4: AF("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          rockJungleLarge5: AF("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }]),
          rockJungleLarge6: AF("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          rockSnowLarge1: AF("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }]),
          rockSnowLarge2: AF("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQAAxwOAAH6CQEdAd0MBQABHQIcBAABHQEcAdUMDwABHQYAAd0MAhwEAAMdDwAB3QwHAAIcBAAB3QwBHQHdDBcAAhwFAAHdDBgAAhweAAIcHgACHB4AAR0BHB4AAR0BHB4AAd0MAR0fAAEdHwAB+gmzAgAB3QwFHAHdDAEABxwBAAUcAfoJAQAB1QwEHAHdDAIcAdUMAQAFHAIABxwBAAEdAxwBHQIAAh0DHAEAAR0C1QwBAAUcAgAHHAEAAR0DHAEdAgAB3QwB1QwCHAEdAQAB1QwBHQHdDAEABRwCAAEdBRwBHQEAAd0MAxwB+gkDAAHdDAIcAR0BAALdDAIABRwCAAEdBRwBHQIAAxwFAAIdAd0MBQAFHAIAAd0MBRwB3QwCAAHVDAEcAR0FAAEdAdUMBgAB1QwDHAEdAwAFHAMAAx0FAALdDAYAAR0DHAEdAwAFHAMAAd0MAdUMAd0MDQAB+gkDHAHdDAMABRwEAAHdDA8AAxwEAAUcFAADHAQABRwUAAMcBAAFHBQAAxwEAAHVDAMcAR0UAAEdARwBHQQAAR0DHAEdFAABHQEcAR0EAAHdDAMcAd0MFAAB3QwBHAHdDAUAAxwWAAEcBgADHBYAAdUMBgADHBYAAR0GAAMcFgAB3QwGAAEdAhwdAAIdARwdAAHdDAHVDAEcHgAB3QwBHB8AAR0fAAEdHwAB3QzUAQAFHAIABxwDAAHdDAH6CQIAAd0MCRwBAAUcAgAHHAgAAh0GHAHVDAEABRwCAAccCAACHQYcAdUMAQAFHAIABxwIAALdDAYcAd0MAQABHQMcAR0CAAccCgAGHAIAAR0DHAEdAgAHHAoAAR0BHAEdAhwB1QwCAAHdDAMcAd0MAgAHHAoAAdUMAx0BHAEdAwADHAMABxwKAAHdDAEdAd0MAR0B1QwB3QwDAAMcAwAHHAsAAd0MAQAB3QwBHQQAAxwDAAEdBRwB1QwOAAHdDAQAAxwDAAEdBRwBHRMAAxwDAAHdDAUcAd0MEwADHAQABRwUAAMcBAAFHBQAAR0BHAEdBAAFHBQAAR0BHAEdBAAFHBQAAd0MAR0B3QwEAAUcFQABHQUAAdUMBBwVAAHdDAUAAR0EHBUAAd4MBQAB3QwEHBUAAd4MBgAEHBUAAd4MBgADHAEdHAADHAEdHAABHQEcAdUMAd0MHAABHQEcAR0dAAHdDAHVDAHdDB4AAd0MtgEAAxwDAAccAd0MBwAJHAIAAxwDAAccCAABHQccAR0CAAMcAwAHHAgAAdUMBxwBHQIAAxwDAAccCAAB3QwHHAHdDAIAAR0BHAEdAwAHHAkABhwBHQMAAR0BHAEdAwAHHAkABhwBHQMAAd0MAR0B3QwDAAccCQAFHAEdAd0MBAABHQQABxwJAAHVDAMcAtUMBQAB3QwEAAccCQAB1QwDHAEdAd0MCgAHHAkAAd0MAxwB3QwLAAEdBRwB1QwKAAMcDAABHQUcAR0KAAEdARwBHQwAAd0MBRwB3QwKAAEdAtUMDQAFHAsAAd0MAR0B3QwNAAUcDAAB3QwOAAUcGwAFHBsABRwbAAEdBBwbAAHVDAQcGwAB+gkDHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQAB3QwBHAEdHgABHQHVDB4AAR0B3QweAAH6CXwABxwBAAHdDAYACBwB3QwIAAccCAAHHAEdCQAHHAgABxwBHQkABxwIAAccAd0MCQAHHAgABxwKAAccCAAB1QwFHAEdCgAHHAgAAdUMBRwBHQoABxwIAAHdDAUcAd0MCgAHHAkABRwLAAEdBRwBHQkABRwLAAEdBRwB1QwJAAUcCwAB3QwFHAHdDAkAAR0DHAEdDAAFHAoAAR0DHAHVDAwABRwKAAHdDAMcAd0MDAAFHAsAAxwNAAUcCwAB1QwCHA0ABRwLAAEdAdUMAR0NAAEdBBwLAAHdDAIdDQABHQMcAR0MAALdDA0AAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQEcAdUMHQAB3QwBHQHdDB4AAR0fAAHdDJkBAAH6CQMABhwB1QwCHAQAAd0MBxwB3QwJAAccAR0BHAEdBQAHHAoABxwB3QwCHQUABxwKAAEdBRwBHQEAAR0B3QwFAAccCgAB1QwFHAEdAQAB3QwGAAccCgAB3QwFHAHdDAgABxwLAAUcCQABHQUcAR0LAAUcCQABHQUcAR0LAAUcCQAB3QwFHAHdDAsABRwKAAUcDAAFHAoABRwMAAUcCgAFHAwAAR0DHAHVDAoAAR0DHAHVDAwAAR0DHAEdCgABHQMcAR0MAAHdDAMcAd0MCgAB3QwDHAHdDA0AAxwMAAMcDgADHAwAAR0CHA4AAR0CHAwAAdUMAhwOAAMdDAAB3QwCHA4AAd0MAtUMDQACHA8AAt0MDQABHQEcHgACHR4AAd0MAR0fAAHdDI0CAAscAR0CAAccCwAFHAEdBRwBHQIABxwLAAUcAR0FHAHdDAIABxwLAAEdAxwBHQHdDAUcAwAHHAsAAR0DHAEdAQAFHAMABxwLAAHdDAMcAd0MAQABHQMcAR0DAAEdBRwBHQwAAxwCAAHVDAMcAR0DAAEdBRwBHQwAAxwCAAHdDAMcAd0MAwAB3QwFHAHdDAwAAxwDAAEdARwBHQUABRwNAAHVDAEcAR0DAAMdBQAFHA0AAR0B1QwBHQMAAd0MAR0B3QwFAAUcDQAB3QwBHQHdDAQAAd0MBgABHQQcDgAB3QwMAAEdBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwBHRwAAR0CHAEdHAAB3QwCHAHdDB0AAhweAAIcHgABHQEcHgAB1QwBHB4AAd0MAR0eAAHeDAEdHgAB3gwB+gkeAAHeDKsBAAH6CQIAAd0MDBwBAAccAfoJCwAMHAEAAdUMBRwBHQwAAR0BHAIdBxwBHQEAAR0FHAEdDAABHQEcAh0HHAEdAQAB3QwFHAHdDAwAAd0MAR0C3QwHHAHdDAIABRwOAAHVDAIABxwDAAUcDgAB3QwCAAccAwAFHBEABxwDAAEdBBwRAAccAwABHQQcEQABHQUcAdUMAwAB3QwEHBEAAR0FHAEdBAAEHBEAAd0MBRwB3QwEAAQcEgAFHAUABBwSAAUcBQABHQMcEgAEHAEdBQABHQMcEgAEHAEdBQAB3QwBHQEcAR0SAAQcAd0MBgAB1QwBHAHVDBIAARwB1QwBHAEdBwAB3QwBHAHdDBIAARwBHQHVDAEdCAABHBMAARwB+gkBHQHdDAgAAR0TAAEdAQAB3QwJAAEdEwABHQsAAd0MEwAB+gm6AgABHQscAdUMAQAFHAIAARwKAAEdCxwB1QwBAAHVDAMcAR0CAAEcCgAB3QwBHQocAd0MAQABHQMcAR0CAAEcCwACHQkcAgAB3QwDHAHdDAIAAR0LAAHdDAEdCRwDAAMcAwABHQwAAd0MCRwDAAHVDAEcAdUMAwAB3QwNAAkcAwACHQHVDBEACRwDAAHdDAEdAd0MEQAJHAQAAd0MEgAB1QwHHAEdFwABHQccAdUMFwAB3QwHHAHdDBgABxwZAAccGQAHHBkABxwZAAYcAR0ZAAYcAR0ZAAYcAd0MGQABHQUcGgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }]),
          rockSnowLarge3: AF("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }])
        };

        function JF(FF, LF, yF) {
          const EF = new uF.b;
          for (const UF of yF) {
            const FF = EF.get(UF.chunkX, UF.chunkY, UF.chunkZ);
            if (!(0, VF.J)(FF)) throw new Error(`Duplicate chunk at ${UF.chunkX}, ${UF.chunkY}, ${UF.chunkZ}`);
            EF.set(UF.chunkX, UF.chunkY, UF.chunkZ, UF.rle)
          }
          return new pF.b(FF, {
            x: 0,
            y: 0,
            z: 0
          }, LF, EF)
        }
        const GF = {
          ruinSnowLarge1: JF("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }]),
          ruinSnowLarge2: JF("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }]),
          ruinSnowMedium1: JF("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          ruinSnowMedium2: JF("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }]),
          ruinSnowSmall1: JF("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: JF("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: JF("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: JF("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: JF("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }]),
          ruinStoneLarge2: JF("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }]),
          ruinStoneLarge3: JF("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, HF.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, HF.b)("gIACAA==")
          }]),
          ruinStoneMedium1: JF("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: JF("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          ruinStoneMedium11: JF("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: JF("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          ruinStoneMedium3: JF("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          ruinStoneMedium4: JF("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          ruinStoneMedium5: JF("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          ruinStoneMedium6: JF("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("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")
          }]),
          ruinStoneMedium7: JF("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("JAABZEAAAmSeBwADHAECAhwZAASzBxwAA7MHHQADswcdAAIcASIdAAGBAQEcHgACgQEeAAEcAYEBHgACHP0FAAYcAQIBAAIcFgAFswcGAAGzBxQAAR0EswcbAAEdARwDswccAAEdARwCIgFkAQABZAMAAWQYAAEiARwBHR8AARwBHVkAAoEB3AUAChwBAgEcAgITAAazBwUAArMHEgABHQazBwUAArMHAWQRAAEdARwBswcBAAOzBwUAArMHFAABHQEAAiIBAAFkBAACHBcAARwBAAEcBAABHBoAARwCHQEcAQABgQEBZBwAAh0BgQEfAAGBARYAAR0BHAcAAYEBFQACgQEIAAEc2AEAAYEBHgADFB0AAYEBAQABgQGYAwAIHAEAAgIDAAECEgAHswcFAAKzBxEAAWQHswcGAAGzBwHcAREAAR0CswcCHAKzBwYAAbMHAdsBEwABHAGBAQIdAbMHBgABswcBZBUAArMHAhwFAAGzBxYAAR0DswcBAAIdAgABgQEWAAGzBwIdAgABHQMcAYEBFgABHAEdAbMHBgABgQEWAAGBAQEcAR0GAAGBARUAAoEBAR0BIgYAARwWAAGBAQEcAR0FAAEdFwABHAEUARweAAHkBwEiHwABgQEfAAGBARwAAYEBAiIBgQEbAAGBAQGHAQGBAQIiAYEBGgACFAMAAhQZAAGBAQUAAYEBlgMABhwBAgEcAgABAgEcAQABHAECEQAGswcBLwGzBwUAAd0BAbMHEQAGswcBAAGzBwHbAQQAAd0BAbMHEwABHQGIAQGzBwEdAQABswcB2wEEAAHdAQGzBwHbARMAAYgBAR0CAAKzBwQAAd0BAWQB2wETAAGHAQEdAwABHAEdGQABiAEBHQEAAhwBHQEcAR0YAAGHAQEcAgABzQEBswcBhwECHAEAAR0VAAGHAQEcAwABHAGHARkAAYgBAYEBAwABHQGBARkAAYEBARwDAAEcAYEBGQABgQEBHAMAAR0BiAEDAAEcFQABiAEBIgMAASIBiAEBAAKBARYAAYgBASIDAAKBARkAAYcBBAACgQEZAAGIAQGBAQMAAoEBGQABhwEBIgGBAQEiAQABgQEBiAEYAAGBAQEvAYEBAgABIgGBAQGIARgAARQFAAHPAQFkARS0AwAHHAEAAQIDHAECARwSAAWzBwHNAQGzBxkAAR0BHAOzBwEAAbMHHAABHQGzBwoAAdwBEwAB3QEBswcDAAEdARwFAAHcARMAAd0BAR0EAAIdGQABHQUAAR0ZAAGzBwUAAhwBIgEdFgABHAUAAR0BswcYAAEcBQABHRkAAYEBBQABHBkAAYEBBQABHBkAAYEBBQABIgIAAYEBFgABIgUAARwBAAGBARcAAYEBBQABIgGBARgAAYEBBQABIhgAAYEBAiIDAAGBAQEiGAACgQEDAAMiAYcBFwABFAcAARQXAAGBAQcAAYEBlAMABhwBAgQAAxwSAAazBxsAAR0BHAGzBx4AAd0BAbMHHgAB3QEBswcEAAEdGQAB3QEBswcHAAGzBwEdFgABswcBHAUAARwDHRUAAR0B2wEGAAEcASIBHAGBARQAAR0B2wEGAAIcFgABHQHbAQYAARwXAAEcAdsBBgABswcXAAGBAQHbAQQAAWQBHAEdFwABgQEB2wEEAAFkAQABHRcAAYEBAdsBBgABIgGBARYAAR0HAAEiFwABHQYAAWQBIhcAAiIBgQEEAAIiFwABIgUAAYEBAQABIhYAARQBZAcAAWS0AwAHHAICBBwTAAWzBwIAAd4BGgAB3QEBswcDAAHeARoAAd0BBAAB3gEaAAHdAQGzBwMAAd4BGgAB3QEBHAMAAd4BAgABHAIdFQAB3QEDHAEAAd4BAgABHAEwAQABHRQAAd0BAbMHARwGAAEdAQACgQETAAHdAQEcAbMHBgABHBYAAd0BASIHAAGzBxcAARwHAAEiFgABZAIcBQACHBcAARQBHAEdAwABHAEiARQXAAHeAQUAAmQ4AAHkBx8AAiIFAAFkFwABgQEBIgHbAR0AARQfAAGBAZ0DAAQcAQIBAAIcAQIDHAECFAADswcDAAHRDAHdARoAAdwBBAAB3QEZAAHdAQUAAd0BGQAB3QEFAAHdARkAAd0BBQAB3QEBAAEdAbMHFgAB3QEBHAEAAhwBHQHdAQEdAhwBHRUAAd0BAR0BMAGzBwUAAh0VAAHdAQEdAbMHBgABHQGBAQEdAYEBEwAB3QEBHQEcBgABswcWAAHdAQEcBwABswcWAAHdAQIcBQACHBYAAWQBIgQcAR0DHBYAAWQBgQEB3AEB0QwEAAFkARwXAAEiAdwBAd4BHQABIgHcAQHeAR0AASIB3AEB3gEdAAEiAd4BHQABFL0DAAEcAQICHAECAgABHAIAAhwCAnwAAbMHHwABswcZAAEdBRwBswcZAAGzBwEcBAABHRkAAR0FAAEdARwYAAEcBQABHAGzBwEcAYEBFgABIgUAAbMHGAABZAIcAwABHAGzBxkAAxwCHQIcGQABgQEB2wEEAAEcGQABIgHbAQQAASIZAAEiAdsBHAABZAEAASICgQEBHBoAAWQBhwEBgQEB2wEdAAEUHwABgQGdAwABHAEAAhwBAAECARwBAAIcAQABHAECWwACswceAAEdAbMHHgABHAEdGgABswcDHAEdARwZAAGIAQEdARwCAAEcAR0ZAAGHAQEcAwABHQEcGAABZAGIAQEcAwABHQMcAYEBARwVAAGHAQEcAwABHAGHAQEcGAABhwEDHQIcAYcBGQACgQEBHQGBAQEcAbMHAYgBGQABiAEBHAHkBwEAAeQHAbMHAYcBGQABiAEBIgHkBwEAAeQHASIBgQEZAAGBAQEiA+QHAQABiAEZAAGHAQIiHQABhwEDgQEbAAEUvQMAAhwBAAECBRwBAAIcGAAB3AEBAAKzBwEdGwAB3AEBAAKzBxwAAdwBA7MHHAAB3AEDswccAAHcAQKzBwEdHAAB3AEBHAGzBwEdHAAB3AEBswcBHAEdHAAB3AEBHAEdARwFAAEdFQABZAEABBwCAAMcFgABZAIdARwBAAEcAQABHAEAARwXAAMiAQABHBsAAoEBAR1DAAEcHQABiAEBHBoAAoEBHQABhwECgQEcAAIUHgABgQGeAwADHAICAQACHAECAQACAhcAAbMHAdwBBQACswcXAAGzBwHcAQUAAbMHGAAC3AEFAAGzBxgAAtwBAwABZAEAAbMHGAAC3AEDAAJkAR0YAAHcAQUAAWQBHRgAAdwBBQABZAEdGAAB3AECAAEcAgABHAEdGAAB3AEBAAFkAYEBAgABHQEcGAACZAEiAQACHAEdARwYAAMiAQABHAIAARwZAAGBAQEdBAABgQEfAAGBAR4AAYEBHgABgQE7AAGBAR4AAxQdAAGBAQEAAYEBnwMAAhweAAKzBwMAAbMHGgABswcEAAGzBxoAAbMHAWQDAAGzBxoAAbMHA2QcAAGzBx8AAR0fAAGzBx8AAR0DAAEdGgABHQGBAQMAARwaAAGBAQEdAYEBAh0BHBoAARwBgQECHQEAARwbAAGBAQMAARwfAAGBAdwEAAEcHwABswcfAAGzBx8AAWQeAAHcAR8AAtwBHgAC3AEeAALcAR4AAtwBHgAC3AEdAAPcAR0AA9wBloUBAA==")
          }]),
          ruinStoneMedium8: JF("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: JF("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: JF("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: JF("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: JF("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: JF("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: JF("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: JF("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, HF.b)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var eF = yF(3901);

        function bF(FF, LF, yF) {
          const EF = new uF.b;
          for (const UF of yF) {
            const FF = EF.get(UF.chunkX, UF.chunkY, UF.chunkZ);
            if (!(0, VF.J)(FF)) throw new Error(`Duplicate chunk at ${UF.chunkX}, ${UF.chunkY}, ${UF.chunkZ}`);
            EF.set(UF.chunkX, UF.chunkY, UF.chunkZ, UF.rle)
          }
          return new pF.b(FF, {
            x: 0,
            y: 0,
            z: 0
          }, LF, EF)
        }
        const vF = {
            dungeonDraugrLarge1: bF("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, HF.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, HF.b)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: bF("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, HF.b)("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")
            }]),
            dungeonDraugrSmall1: bF("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, HF.b)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: bF("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, HF.b)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, HF.b)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, HF.b)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, HF.b)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          QF = {
            treeMapleLarge1: {
              schematic: rF.treeMapleLarge1,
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
              schematic: rF.treeMapleLarge2,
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
              schematic: rF.treeSpectralLarge1,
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
              schematic: rF.treeSpectralLarge2,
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
              schematic: rF.treePineLarge1,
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
              schematic: rF.treePineLarge2,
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
              schematic: rF.treeJungleLarge1,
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
              schematic: rF.treeJungleLarge2,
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
              schematic: rF.treePalmLarge1,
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
              schematic: rF.treePalmLarge2,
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
              schematic: CF.rockSnowLarge1,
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
              schematic: CF.rockSnowLarge2,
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
              schematic: CF.rockSnowLarge3,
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
              schematic: CF.rockJungleLarge1,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: CF.rockJungleLarge2,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: CF.rockJungleLarge3,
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
              schematic: CF.rockJungleLarge4,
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
              schematic: CF.rockJungleLarge5,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: CF.rockJungleLarge6,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: GF.ruinSnowSmall1,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new eF.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: GF.ruinSnowSmall2,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new eF.f([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: GF.ruinSnowSmall3,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new eF.f([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: GF.ruinSnowSmall4,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new eF.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: GF.ruinSnowMedium1,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new eF.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: GF.ruinSnowMedium2,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new eF.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: GF.ruinSnowLarge1,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new eF.f([{
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: GF.ruinSnowLarge2,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new eF.f([{
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: GF.ruinStoneSmall1,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: GF.ruinStoneSmall2,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: GF.ruinStoneSmall3,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new eF.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: GF.ruinStoneSmall4,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: GF.ruinStoneSmall5,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: GF.ruinStoneSmall6,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: GF.ruinStoneMedium1,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: GF.ruinStoneMedium2,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new eF.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: GF.ruinStoneMedium3,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new eF.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: GF.ruinStoneMedium4,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: GF.ruinStoneMedium5,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: GF.ruinStoneMedium6,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new eF.f([{
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new eF.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: GF.ruinStoneMedium7,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new eF.f([{
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: GF.ruinStoneMedium8,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new eF.f([{
                  value: VF.g.RARE,
                  weight: 1
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new eF.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: GF.ruinStoneMedium9,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: GF.ruinStoneMedium10,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new eF.f([{
                  value: VF.g.RARE,
                  weight: 1
                }, {
                  value: VF.g.EPIC,
                  weight: 2
                }, {
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: GF.ruinStoneMedium11,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new eF.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: GF.ruinStoneLarge1,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new eF.f([{
                  value: VF.g.RARE,
                  weight: 1
                }, {
                  value: VF.g.EPIC,
                  weight: 2
                }, {
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new eF.f([{
                  value: VF.g.RARE,
                  weight: 1
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new eF.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: GF.ruinStoneLarge2,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new eF.f([{
                  value: VF.g.EPIC,
                  weight: 1
                }, {
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new eF.f([{
                  value: VF.g.RARE,
                  weight: 1
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new eF.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: GF.ruinStoneLarge3,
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
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new eF.f([{
                  value: VF.g.EPIC,
                  weight: 1
                }, {
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new eF.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: vF.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                qy: -15,
                Ry: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new eF.f([{
                  value: VF.g.COMMON,
                  weight: 1
                }, {
                  value: VF.g.UNCOMMON,
                  weight: 2
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new eF.f([{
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
              schematic: vF.dungeonDraugrMedium1,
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
                qy: -40,
                Ry: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new eF.f([{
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
              schematic: vF.dungeonDraugrLarge1,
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
                qy: -60,
                Ry: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new eF.f([{
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }, {
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new eF.f([{
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }, {
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 2
                }, {
                  value: VF.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new eF.f([{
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
                mobTypeDistribution: new eF.f([{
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
              schematic: vF.dungeonMagmaLarge1,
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
                qy: -70,
                Ry: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new eF.f([{
                  value: VF.g.UNCOMMON,
                  weight: 1
                }, {
                  value: VF.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new eF.f([{
                  value: VF.g.EPIC,
                  weight: 2
                }, {
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new eF.f([{
                  value: VF.g.EPIC,
                  weight: 2
                }, {
                  value: VF.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new eF.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new eF.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new eF.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new eF.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          MF = [{
            vy: "ruinStoneSmall1",
            frequency: .15
          }, {
            vy: "ruinStoneSmall2",
            frequency: .15
          }, {
            vy: "ruinStoneSmall3",
            frequency: .15
          }, {
            vy: "ruinStoneSmall4",
            frequency: .15
          }, {
            vy: "ruinStoneMedium1",
            frequency: .15
          }, {
            vy: "ruinStoneSmall5",
            frequency: .15
          }, {
            vy: "ruinStoneSmall6",
            frequency: .15
          }, {
            vy: "ruinStoneMedium2",
            frequency: .15
          }, {
            vy: "ruinStoneMedium3",
            frequency: .15
          }, {
            vy: "ruinStoneMedium4",
            frequency: .15
          }, {
            vy: "ruinStoneMedium5",
            frequency: .15
          }, {
            vy: "ruinStoneMedium6",
            frequency: .15
          }, {
            vy: "ruinStoneMedium7",
            frequency: .15
          }, {
            vy: "ruinStoneMedium8",
            frequency: .15
          }, {
            vy: "ruinStoneMedium9",
            frequency: .15
          }, {
            vy: "ruinStoneMedium10",
            frequency: .15
          }, {
            vy: "ruinStoneMedium11",
            frequency: .15
          }, {
            vy: "ruinStoneLarge1",
            frequency: .15
          }, {
            vy: "ruinStoneLarge2",
            frequency: .15
          }, {
            vy: "ruinStoneLarge3",
            frequency: .15
          }],
          wF = [{
            vy: "treeMapleLarge1",
            frequency: 1
          }, {
            vy: "treeMapleLarge2",
            frequency: 1.5
          }],
          aF = {
            ruins: [{
              vy: "ruinStoneSmall1",
              frequency: .3
            }, {
              vy: "ruinStoneSmall2",
              frequency: .3
            }, {
              vy: "ruinStoneSmall3",
              frequency: .3
            }, {
              vy: "ruinStoneSmall4",
              frequency: .3
            }, {
              vy: "ruinStoneMedium1",
              frequency: .3
            }, {
              vy: "ruinStoneSmall5",
              frequency: .3
            }, {
              vy: "ruinStoneSmall6",
              frequency: .3
            }, {
              vy: "ruinStoneMedium2",
              frequency: .3
            }, {
              vy: "ruinStoneMedium3",
              frequency: .3
            }, {
              vy: "ruinStoneMedium4",
              frequency: .3
            }, {
              vy: "ruinStoneMedium5",
              frequency: .3
            }, {
              vy: "ruinStoneMedium6",
              frequency: .3
            }, {
              vy: "ruinStoneMedium7",
              frequency: .3
            }, {
              vy: "ruinStoneMedium8",
              frequency: .3
            }, {
              vy: "ruinStoneMedium9",
              frequency: .3
            }, {
              vy: "ruinStoneMedium10",
              frequency: .3
            }, {
              vy: "ruinStoneMedium11",
              frequency: .3
            }, {
              vy: "ruinStoneLarge1",
              frequency: .3
            }, {
              vy: "ruinStoneLarge2",
              frequency: .3
            }, {
              vy: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              vy: "treeMapleLarge1",
              frequency: 2
            }, {
              vy: "treeMapleLarge2",
              frequency: 3
            }]
          },
          RF = {
            ruins: aF.ruins,
            trees: [{
              vy: "treePineLarge1",
              frequency: 5
            }, {
              vy: "treePineLarge2",
              frequency: 5
            }]
          },
          qF = [{
            vy: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            vy: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            vy: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            vy: "dungeonMagmaLarge1",
            frequency: 25
          }],
          gF = MF.map((FF => {
            let {
              vy: LF
            } = FF;
            return LF
          }));

        function fF(FF) {
          for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
          return tF(FF, yF.flat().map((FF => {
            let {
              vy: LF,
              frequency: yF
            } = FF;
            return {
              prefab: LF,
              frequency: yF
            }
          })))
        }

        function tF(FF, LF) {
          let yF = 0;
          for (const EF of LF) yF += EF.frequency;
          if (yF > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${yF}`);
          return {
            density: FF,
            frequencyParams: {
              noPrefabFrequency: 100 - yF,
              prefabFrequencies: LF
            }
          }
        }
        class XF {
          constructor(FF, LF, yF, EF, VF) {
            let {
              oreGenerator: UF
            } = VF, pF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.qr = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.qr = FF, this.blockMetadata = LF, this.seed = EF, this.topsoilBlockType = LF["Grass Block"].id, this.lowsoilBlockType = LF.Dirt.id, this.topwaterBlockType = LF.Water.id, this.worldGenerator = yF, this.oreGenerator = UF;
            const uF = Math.ceil(yF.prefabSize / 2),
              HF = {
                [ZF.t.SURFACE]: pF,
                [ZF.t.UNDERGROUND]: fF(ZF.p.MEDIUM, qF)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(ZF.t).filter((FF => Number.isInteger(FF))).map((FF => Number(FF))).map((FF => {
              const LF = HF[FF];
              if (!LF || 0 === LF.frequencyParams.prefabFrequencies.length) return [FF, null];
              const {
                density: EF,
                frequencyParams: VF
              } = LF;
              return [FF, {
                density: EF,
                distribution: new eF.f([...VF.noPrefabFrequency > 0 ? [{
                  weight: VF.noPrefabFrequency,
                  value: null
                }] : [], ...VF.prefabFrequencies.map((FF => {
                  let {
                    prefab: LF,
                    frequency: EF
                  } = FF;
                  const VF = "string" === typeof LF ? {
                      ...QF[LF],
                      name: LF
                    } : LF,
                    UF = VF.name;
                  if ("string" !== typeof LF && Object.hasOwn(QF, UF)) throw new Error(`Prefab definition "${UF}" has a built-in prefab's name`);
                  const ZF = Math.floor(Math.sqrt(VF.clearingRadiusSquared));
                  if (ZF > uF) throw new Error(`Prefab ${UF} has clearing radius ${ZF} which is greater than the world generator's prefab radius ${uF}`);
                  if (VF.groundingRadius > yF.maxPrefabGroundingRadius) throw new Error(`Prefab ${UF} has grounding radius ${VF.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${yF.maxPrefabGroundingRadius}`);
                  if ("centre" !== VF.groundingPoints && 0 === VF.groundingPoints.length) throw new Error(`Prefab ${UF} has no grounding points`);
                  const pF = VF.schematic.dimensions;
                  if (pF.x > yF.prefabSize || pF.y > yF.prefabSize || pF.z > yF.prefabSize) throw new Error(`Prefab ${UF} has dimensions ${JSON.stringify(pF)} which are too large for the world generator's prefab size of ${yF.prefabSize}`);
                  return {
                    weight: EF,
                    value: {
                      ...VF,
                      dimensionX: pF.x,
                      dimensionY: pF.y,
                      dimensionZ: pF.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new UF.c(this.blockMetadata, this.qr, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: VF.x.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: VF.x.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: VF.x.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: VF.x.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: VF.x.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: VF.x.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: VF.x.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: VF.x.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: VF.x.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: VF.x.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: VF.x.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: VF.x.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: VF.x.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: VF.x.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: VF.x.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: FF
              }
              of this.treeChances) this.totalTreeChance += FF
          }
          xzId(FF, LF) {
            return `${FF}|${LF}`
          }
          getHeightmapVal(FF, LF) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(FF, LF)
          }
          carveGround(FF, LF, yF) {
            return null
          }
          getTopsoilBlock(FF, LF, yF) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(FF, LF, yF, EF) {
            return this.lowsoilBlockType
          }
          getStrataBlock(FF, LF, yF, EF) {
            return 0
          }
          getDryBedBlock(FF, LF, yF) {
            return this.getTopsoilBlock(FF, LF, yF)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(FF, LF) {
            const yF = this.prefabDataPerType[FF];
            return null !== yF && yF.density === LF
          }
          canPlaceSurfacePrefab(FF, LF) {
            return !0
          }
          allowsPrefab(FF, LF, yF, EF, VF) {
            return !0
          }
          getRandomPrefab(FF, LF, yF) {
            const EF = this.prefabDataPerType[LF];
            return null === EF || EF.density !== yF ? null : EF.distribution.sample(FF)
          }
        }
        class kF extends XF {
          constructor(FF, LF, yF, VF, UF) {
            super(FF, LF, yF, `${VF}Desert`, UF, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = LF.Sand.id, this.lowsoilBlockType = LF.Sand.id, this._heightmapSimplex = new EF.j([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${VF}DesertBiomeHeightMap`)
          }
        }
        class PF extends kF {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class nF extends kF {
          constructor(FF, LF, yF, UF, pF) {
            super(FF, LF, yF, UF, pF, fF(ZF.p.VERY_HIGH, [{
              vy: "treePalmLarge1",
              frequency: 45
            }, {
              vy: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(VF.d.OASIS), this._heightmapSimplex = new EF.j([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${UF}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(FF, LF) {
            return !(this.worldGenerator.getDistToLakeEdge(FF, LF, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class IF extends kF {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, yF, `${EF}RedDesert`, VF), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = LF["Red Sand"].id, this.lowsoilBlockType = LF["Red Sand"].id
          }
        }
        class DF extends XF {
          constructor(FF, LF, yF, UF, pF) {
            super(FF, LF, yF, `${UF}Plains`, pF, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fF(ZF.p.MEDIUM, MF, wF)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(VF.d.PLAINS), this.topsoilBlockType = LF["Grass Block"].id, this.lowsoilBlockType = LF.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new EF.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${UF}PlainsBiomeHeightMap`)
          }
        }
        class WF extends DF {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class KF extends DF {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, yF, EF, VF, fF(ZF.p.MEDIUM, [{
              vy: "treeMapleLarge1",
              frequency: 6
            }, {
              vy: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class cF extends DF {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, yF, EF, VF, fF(ZF.p.MEDIUM, wF)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = LF.Snow.id, this.topwaterBlockType = LF.Ice.id
          }
        }
        class mF extends XF {
          constructor(FF, LF, yF, VF, UF) {
            super(FF, LF, yF, `${VF}Forest`, UF, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fF(ZF.p.MEDIUM, aF.ruins, aF.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = LF["Grass Block"].id, this.lowsoilBlockType = LF.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new EF.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${VF}ForestBiomeHeightMap`)
          }
        }
        class hF extends mF {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class zF extends mF {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class BF extends mF {
          constructor(FF, LF, yF, EF, UF) {
            super(FF, LF, yF, EF, UF, fF(ZF.p.MEDIUM, aF.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(VF.d.AUTUMN)
          }
        }
        class oF extends mF {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, yF, EF, VF, fF(ZF.p.HIGH, [{
              vy: "treeJungleLarge1",
              frequency: 20
            }, {
              vy: "treeJungleLarge2",
              frequency: 20
            }, {
              vy: "rockJungleLarge1",
              frequency: 8
            }, {
              vy: "rockJungleLarge2",
              frequency: 8
            }, {
              vy: "rockJungleLarge3",
              frequency: 8
            }, {
              vy: "rockJungleLarge4",
              frequency: 8
            }, {
              vy: "rockJungleLarge5",
              frequency: 8
            }, {
              vy: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = LF["Jungle Grass Block"].id
          }
        }
        class sF extends mF {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, yF, EF, VF, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fF(ZF.p.MEDIUM, RF.ruins, RF.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = LF["Pine Grass Block"].id
          }
        }
        class SF extends sF {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, yF, EF, VF), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = LF.Snow.id, this.topwaterBlockType = LF.Ice.id
          }
        }
        class lF extends mF {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, yF, `${EF}Blue`, VF), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class OF extends mF {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, yF, EF, VF, fF(ZF.p.MEDIUM, aF.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class jF extends XF {
          constructor(FF, LF, yF, VF, UF) {
            super(FF, LF, yF, `${VF}RollingHills`, UF), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = LF["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new EF.j([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${VF}RollingHillsBiomeHeightMap`)
          }
        }
        class YF extends XF {
          constructor(FF, LF, yF, VF, UF) {
            super(FF, LF, yF, `${VF}SnowyMountains`, UF), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new EF.j([{
              amplitude: 80,
              frequency: .005
            }], `${VF}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new EF.j([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${VF}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new EF.j([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${VF}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, EF.D)(this.ridgedNoiseOctave1) + (0, EF.D)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(FF, LF) {
            const yF = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(FF, LF)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(FF, LF));
            return this.offsettedHeight + yF + this.nonRidgedNoise.getOctaves(FF, LF)
          }
          getTopsoilBlock(FF, LF, yF) {
            return LF > 80 ? this.blockMetadata.Snow.id : LF > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(FF, LF, yF, EF) {
            return LF > 85 && LF >= EF - 2 ? this.blockMetadata.Snow.id : LF > 57 ? this.blockMetadata.Stone.id : LF > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class xF extends DF {
          constructor(FF, LF, yF, VF, UF) {
            super(FF, LF, yF, VF, UF, fF(ZF.p.HIGH, [{
              vy: "treeSpectralLarge1",
              frequency: 4
            }, {
              vy: "treeSpectralLarge2",
              frequency: 4
            }, {
              vy: "rockSnowLarge1",
              frequency: 18
            }, {
              vy: "rockSnowLarge2",
              frequency: 18
            }, {
              vy: "rockSnowLarge3",
              frequency: 18
            }, {
              vy: "ruinSnowSmall1",
              frequency: 4
            }, {
              vy: "ruinSnowSmall2",
              frequency: 4
            }, {
              vy: "ruinSnowSmall3",
              frequency: 4
            }, {
              vy: "ruinSnowSmall4",
              frequency: 4
            }, {
              vy: "ruinSnowMedium1",
              frequency: 4
            }, {
              vy: "ruinSnowMedium2",
              frequency: 4
            }, {
              vy: "ruinSnowLarge1",
              frequency: 3
            }, {
              vy: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = LF["Packed Snow"].id, this.lowsoilBlockType = LF.Snow.id, this.topwaterBlockType = LF.Ice.id, this._heightmapSimplex = new EF.j([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${VF}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class TF extends mF {
          constructor(FF, LF, yF, VF, UF) {
            super(FF, LF, yF, VF, UF, fF(ZF.p.HIGH, [{
              vy: "treeSpectralLarge1",
              frequency: 8
            }, {
              vy: "treeSpectralLarge2",
              frequency: 8
            }, {
              vy: "rockSnowLarge1",
              frequency: 4
            }, {
              vy: "rockSnowLarge2",
              frequency: 4
            }, {
              vy: "rockSnowLarge3",
              frequency: 4
            }, {
              vy: "ruinSnowSmall1",
              frequency: 6
            }, {
              vy: "ruinSnowSmall2",
              frequency: 6
            }, {
              vy: "ruinSnowSmall3",
              frequency: 6
            }, {
              vy: "ruinSnowSmall4",
              frequency: 6
            }, {
              vy: "ruinSnowMedium1",
              frequency: 4
            }, {
              vy: "ruinSnowMedium2",
              frequency: 4
            }, {
              vy: "ruinSnowLarge1",
              frequency: 3
            }, {
              vy: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = LF["Packed Snow"].id, this.lowsoilBlockType = LF.Snow.id, this.topwaterBlockType = LF.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new EF.j([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${VF}FrozenBadlandsForestHeightMap`)
          }
        }
        class iF extends XF {
          constructor(FF, LF, yF, UF, ZF, pF) {
            super(FF, LF, yF, `${UF}Custom_${pF.xy}_${pF.Ty}`, ZF), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, VF.F)(pF.xy, LF), this.lowsoilBlockType = (0, VF.F)(pF.Ty, LF), this._heightmapSimplex = new EF.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${UF}CustomBiomeHeightMap`)
          }
        }
      },
      66214: (FF, LF, yF) => {
        yF.d(LF, {
          d: () => NF,
          e: () => GF,
          f: () => JF,
          h: () => AF
        });
        var EF = yF(66153),
          VF = yF(66126),
          UF = yF(66109),
          ZF = yF(698),
          pF = yF(66160),
          uF = yF(3901),
          HF = yF(66211);
        class NF {
          constructor(FF, LF, yF, VF, ZF, uF) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.jy = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.qr = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = yF, this.blockMetadata = ZF, this.qr = VF, this.biomePointGen = new pF.d("biome", 150, !1, !0, yF, 3, VF), this.biomeOffsetSimplex = new UF.j([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${yF}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, UF.D)(this.biomeOffsetSimplex)), this.baseBiome = new EF.m(VF, ZF, FF, yF, {
              oreGenerator: LF
            }), this.baseBiome.init(), this.jy = uF, this.anyStrata = uF.some((FF => {
              let {
                biome: LF
              } = FF;
              return LF.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.jy.length);
            for (let EF = 0; EF < this.jy.length; EF++) {
              const FF = this.jy[EF],
                {
                  biome: LF,
                  frequency: yF,
                  altBiome: VF
                } = FF;
              if (this.biomeFrequencies[EF] = yF, null !== VF) {
                if (VF.init(), VF.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${EF}`);
                let FF = !1;
                for (let LF = 0; LF < this.jy.length; LF++)
                  if (this.jy[LF].biome === VF) {
                    FF = !0;
                    break
                  } if (!FF) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${EF}`)
              } else if (LF.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${EF}`);
              this.biomesTotalFrequency += yF, LF.init()
            }
          }
          generate(FF, LF) {
            const [yF, EF] = this.getBiomeOffsets(FF, LF), VF = this.biomePointGen.getKClosestPointsWithWeights(FF + yF, LF + EF, 60), UF = [];
            for (let ZF = 0; ZF < VF.length; ZF++) {
              const FF = VF[ZF],
                {
                  biome: LF,
                  biomeId: yF
                } = this.getBiomeForBiomePoint(FF.pt),
                EF = {
                  weight: FF.weight,
                  biome: LF,
                  biomeId: yF,
                  biomeModifiers: null
                };
              0 === ZF && (EF.biomeModifiers = this.getBiomeModifiersForBiomePoint(FF.pt)), UF.push(EF)
            }
            return UF
          }
          getBiome(FF, LF) {
            const [yF, EF] = this.getBiomeOffsets(FF, LF), VF = this.biomePointGen.getClosestPoint(FF + yF, LF + EF);
            return this.getBiomeForBiomePoint(VF)
          }
          regionMayHaveScatteredLakes(FF, LF) {
            const yF = this.biomePointGen.gridSize;
            if (FF >= this.lastScatteredLakeCellX * yF + this.biomeOffsetBound && FF < (this.lastScatteredLakeCellX + 1) * yF - this.biomeOffsetBound && LF >= this.lastScatteredLakeCellZ * yF + this.biomeOffsetBound && LF < (this.lastScatteredLakeCellZ + 1) * yF - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [EF, VF] = this.getBiomeOffsets(FF, LF), UF = FF + EF, ZF = LF + VF, pF = this.biomePointGen.getCellCoordFromGlobalCoord(UF, ZF), uF = pF[0], HF = pF[1];
            if (uF === this.lastScatteredLakeCellX && HF === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let NF = !1;
            for (const rF of this.biomePointGen.getPointsAroundPoint(UF, ZF))
              if (this.getBiomeForBiomePoint(rF).biome.hasScatteredLakes) {
                NF = !0;
                break
              } return this.lastScatteredLakeCellX = uF, this.lastScatteredLakeCellZ = HF, this.lastScatteredLakeCellResult = NF, NF
          }
          regionMayHaveVeryHighSurfacePrefabs(FF, LF, yF, EF) {
            const UF = this.biomePointGen.gridSize,
              ZF = Math.floor((FF - this.biomeOffsetBound) / UF),
              pF = Math.floor((LF - this.biomeOffsetBound) / UF),
              uF = Math.floor((yF + this.biomeOffsetBound) / UF),
              HF = Math.floor((EF + this.biomeOffsetBound) / UF);
            for (let NF = ZF; NF <= uF; NF++)
              for (let FF = pF; FF <= HF; FF++) {
                const LF = this.biomePointGen.getPointsAroundPoint(NF * UF, FF * UF);
                let yF = this.veryHighSurfacePrefabCells.get(LF);
                if (void 0 === yF) {
                  yF = !1;
                  for (const FF of LF)
                    if (this.getBiomeForBiomePoint(FF).biome.hasPrefabs(VF.t.SURFACE, VF.p.VERY_HIGH)) {
                      yF = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(LF, yF)
                }
                if (yF) return !0
              }
            return !1
          }
          getBiomeOffsets(FF, LF) {
            if (FF === this.lastBiomeOffsetAtX && LF === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const yF = Math.floor(this.biomeOffsetSimplex.getOctaves(FF, LF)),
              EF = Math.floor(this.biomeOffsetSimplex.getOctaves(FF + 500, LF + 860));
            return this.lastBiomeOffsetAtX = FF, this.lastBiomeOffsetAtZ = LF, this.lastBiomeOffsets[0] = yF, this.lastBiomeOffsets[1] = EF, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(FF) {
            if (this.mostRecentlyAccessedBiome && FF[0] === this.mostRecentlyAccessedPtForBiome[0] && FF[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const LF = (0, HF.c)(FF[0], FF[1]);
            let yF = this.biomesByPoint.get(LF);
            return void 0 === yF && (yF = this.pickBiomeForBiomePoint(FF), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(LF, yF)), this.mostRecentlyAccessedBiome = yF, this.mostRecentlyAccessedPtForBiome[0] = FF[0], this.mostRecentlyAccessedPtForBiome[1] = FF[1], yF
          }
          pickBiomeForBiomePoint(FF) {
            const LF = Math.max(Math.abs(FF[0]), Math.abs(FF[1])),
              yF = new uF.g(`${FF[0]}|${FF[1]}|${this.seed}`);
            let EF = CF(this.biomeFrequencies, this.biomesTotalFrequency, yF),
              VF = this.jy[EF].biome;
            if (LF < VF.minDistanceFromOrigin) {
              VF = this.jy[EF].altBiome;
              for (let FF = 0; FF < this.jy.length; FF++)
                if (this.jy[FF].biome === VF) {
                  EF = FF;
                  break
                }
            }
            return {
              biome: VF,
              biomeId: EF
            }
          }
          getBiomeModifiersForBiomePoint(FF) {
            if (this.mostRecentlyAccessedModifier && FF[0] === this.mostRecentlyAccessedModifierPt[0] && FF[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: LF
            } = this.getBiomeForBiomePoint(FF), {
              iy: yF,
              stoneFrequencies: EF,
              stonesTotalFrequency: VF
            } = this.jy[LF], UF = {
              stoneTypeId: yF[CF(EF, VF, new uF.g(`${FF[0]}|${FF[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = UF, this.mostRecentlyAccessedModifierPt[0] = FF[0], this.mostRecentlyAccessedModifierPt[1] = FF[1], UF
          }
          getBiomeInfoForChunkFill(FF, LF, yF) {
            const EF = {
              biomeIds: new UF.f(this.qr, [FF, LF]),
              stoneTypeIds: new UF.f(this.qr, [FF, LF])
            };
            for (let VF = FF; VF < FF + this.qr; VF++)
              for (let FF = LF; FF < LF + this.qr; FF++) EF.biomeIds.set(VF, FF, yF.biomeId(VF, FF)), EF.stoneTypeIds.set(VF, FF, yF.stoneTypeId(VF, FF));
            return EF
          }
          getBiomeFromId(FF) {
            return this.jy[FF].biome
          }
        }

        function rF(FF) {
          let LF = 0;
          const yF = [];
          for (const EF of FF) LF += EF.frequency, yF.push(EF.frequency);
          return {
            iy: FF,
            stoneFrequencies: yF,
            stonesTotalFrequency: LF
          }
        }

        function AF(FF) {
          return rF(function(FF) {
            return [{
              stoneId: FF.Stone.id,
              frequency: 100
            }, {
              stoneId: FF.Andesite.id,
              frequency: 4
            }, {
              stoneId: FF.Diorite.id,
              frequency: 2
            }, {
              stoneId: FF.Granite.id,
              frequency: 1
            }]
          }(FF))
        }

        function CF(FF, LF, yF) {
          const EF = yF.next() * LF;
          let VF = 0,
            UF = 0;
          for (; VF <= EF;) VF += FF[UF], UF++;
          return UF - 1
        }

        function JF(FF) {
          let {
            qr: LF,
            blockMetadata: yF,
            worldGenerator: VF,
            seed: UF,
            biomeOpts: ZF
          } = FF;
          const pF = new EF.z(LF, yF, VF, UF, ZF),
            uF = new EF.N(LF, yF, VF, UF, ZF),
            HF = new EF.S(LF, yF, VF, UF, ZF),
            NF = new EF.eb(LF, yF, VF, UF, ZF),
            rF = new EF.ab(LF, yF, VF, UF, ZF),
            CF = new EF.C(LF, yF, VF, UF, ZF),
            JF = new EF.cb(LF, yF, VF, UF, ZF),
            GF = new EF.W(LF, yF, VF, UF, ZF),
            eF = new EF.Y(LF, yF, VF, UF, ZF),
            bF = new EF.nb(LF, yF, VF, UF, ZF),
            vF = new EF.J(LF, yF, VF, UF, ZF),
            QF = new EF.e(LF, yF, VF, UF, ZF),
            MF = new EF.ib(LF, yF, VF, UF, ZF),
            wF = new EF.mb(LF, yF, VF, UF, ZF),
            aF = new EF.o(LF, yF, VF, UF, ZF),
            RF = new EF.s(LF, yF, VF, UF, ZF),
            qF = new EF.rb(LF, yF, VF, UF, ZF),
            gF = new EF.vb(LF, yF, VF, UF, ZF),
            fF = new EF.Q(LF, yF, VF, UF, ZF),
            tF = new EF.I(LF, yF, VF, UF, ZF),
            XF = new EF.F(LF, yF, VF, UF, ZF),
            kF = AF(yF);
          return [{
            biome: vF,
            frequency: 2,
            altBiome: CF
          }, {
            biome: pF,
            frequency: 23,
            altBiome: null
          }, {
            biome: HF,
            frequency: 8,
            altBiome: null
          }, {
            biome: tF,
            frequency: 2,
            altBiome: rF
          }, {
            biome: uF,
            frequency: 1,
            altBiome: null
          }, {
            biome: NF,
            frequency: 4,
            altBiome: null
          }, {
            biome: vF,
            frequency: 6,
            altBiome: CF
          }, {
            biome: rF,
            frequency: 62,
            altBiome: null
          }, {
            biome: tF,
            frequency: 2,
            altBiome: rF
          }, {
            biome: fF,
            frequency: 4,
            altBiome: null
          }, {
            biome: gF,
            frequency: 2,
            altBiome: null
          }, {
            biome: qF,
            frequency: 4,
            altBiome: null
          }, {
            biome: CF,
            frequency: 16,
            altBiome: null
          }, {
            biome: RF,
            frequency: 4,
            altBiome: null
          }, {
            biome: GF,
            frequency: 6,
            altBiome: null
          }, {
            biome: QF,
            frequency: 6,
            altBiome: null
          }, {
            biome: JF,
            frequency: 24,
            altBiome: null
          }, {
            biome: XF,
            frequency: 2,
            altBiome: CF
          }, {
            biome: RF,
            frequency: 2,
            altBiome: null
          }, {
            biome: vF,
            frequency: 4,
            altBiome: CF
          }, {
            biome: eF,
            frequency: 12,
            altBiome: CF
          }, {
            biome: XF,
            frequency: 2,
            altBiome: CF
          }, {
            biome: bF,
            frequency: 2,
            altBiome: CF
          }, {
            biome: MF,
            frequency: 32,
            altBiome: null
          }, {
            biome: wF,
            frequency: 16,
            altBiome: null
          }, {
            biome: aF,
            frequency: 4,
            altBiome: null
          }].map((FF => ({
            ...FF,
            ...kF
          })))
        }

        function GF(FF, LF) {
          let {
            qr: yF,
            blockMetadata: VF,
            worldGenerator: UF,
            seed: pF,
            biomeOpts: uF
          } = LF;
          if (0 === FF.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return FF.map((FF => {
            const LF = new EF.w(yF, VF, UF, pF, uF, FF),
              HF = FF.iy.map((FF => ({
                stoneId: (0, ZF.F)(FF.blockName, VF),
                frequency: FF.frequency
              })));
            return {
              biome: LF,
              frequency: FF.frequency,
              altBiome: null,
              ...rF(HF)
            }
          }))
        }
      },
      66135: (FF, LF, yF) => {
        yF.d(LF, {
          c: () => bF
        });
        var EF = yF(66126),
          VF = yF(66109),
          UF = yF(2218),
          ZF = yF.n(UF),
          pF = yF(698),
          uF = yF(66074),
          HF = yF.n(uF),
          NF = yF(43365),
          rF = yF(66141),
          AF = yF(66145),
          CF = yF(66148);

        function JF(FF, LF, yF) {
          const EF = new AF.b;
          for (const VF of yF) {
            const FF = EF.get(VF.chunkX, VF.chunkY, VF.chunkZ);
            if (!(0, pF.J)(FF)) throw new Error(`Duplicate chunk at ${VF.chunkX}, ${VF.chunkY}, ${VF.chunkZ}`);
            EF.set(VF.chunkX, VF.chunkY, VF.chunkZ, VF.rle)
          }
          return new rF.b(FF, {
            x: 0,
            y: 0,
            z: 0
          }, LF, EF)
        }
        const GF = {
            platformStone: JF("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, CF.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, CF.b)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, CF.b)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, CF.b)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: JF("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, CF.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, CF.b)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, CF.b)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, CF.b)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          eF = [];
        class bF {
          constructor(FF, LF) {
            this.qr = LF, this.chunkToFixedPointPrefabs = void 0;
            const yF = {},
              EF = LF + QF;
            for (const {
                vy: VF,
                x: UF,
                y: ZF,
                z: pF
              }
              of FF) {
              const FF = GF[VF];
              if (void 0 === FF) throw new Error(`Fixed-point prefab "${VF}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: uF
              } = FF, HF = uF.x, NF = uF.y, rF = uF.z, AF = UF - (HF >> 1), CF = pF - (rF >> 1), JF = AF + HF - 1, eF = CF + rF - 1, bF = {
                schematic: FF,
                bottomLeftX: AF,
                bottomLeftZ: CF,
                floorY: ZF,
                ceilingY: ZF + NF - 1,
                topRightX: JF,
                topRightZ: eF
              }, vF = AF - EF, QF = JF + EF, MF = CF - EF, wF = eF + EF, aF = Math.floor(vF / LF) * LF, RF = Math.floor(MF / LF) * LF;
              for (let EF = aF; EF <= QF; EF += LF)
                for (let FF = RF; FF <= wF; FF += LF) {
                  const LF = this.getKeyForChunk(EF, FF);
                  yF[LF] ??= [], yF[LF].push(bF)
                }
            }
            this.chunkToFixedPointPrefabs = yF
          }
          fixedPointPrefabsForChunk(FF, LF) {
            var yF;
            return null !== (yF = this.chunkToFixedPointPrefabs[this.getKeyForChunk(FF, LF)]) && void 0 !== yF ? yF : eF
          }
          getFixedPointPrefabInfoForChunk(FF, LF) {
            const yF = this.getKeyForChunk(FF, LF),
              UF = this.chunkToFixedPointPrefabs[yF];
            if (void 0 === UF) return {
              decodedFixedPointPrefabsForChunk: [],
              nearestFixedPrefabInfoForChunk: null
            };
            const ZF = [];
            for (const EF of UF) {
              const {
                schematic: FF,
                bottomLeftX: LF,
                bottomLeftZ: yF,
                floorY: VF,
                ceilingY: UF,
                topRightX: pF,
                topRightZ: uF
              } = EF, HF = this.getDecodedPrefabSchematic(FF);
              ZF.push({
                decodedPrefabSchematic: HF,
                bottomLeftX: LF,
                bottomLeftZ: yF,
                floorY: VF,
                ceilingY: UF,
                topRightX: pF,
                topRightZ: uF
              })
            }
            const pF = new vF(UF);
            return {
              decodedFixedPointPrefabsForChunk: ZF,
              nearestFixedPrefabInfoForChunk: VF.r.create(this.qr, [FF, LF], EF.m.NumFields, pF)
            }
          }
          static smoothHeightmapForFixedPointPrefab(FF, LF, yF, VF) {
            if (null === VF) return null;
            const UF = VF.getOrGenerate(FF, LF, EF.m.DistanceToNearestFixedPrefab);
            if (UF > QF) return null;
            let ZF = UF / QF;
            ZF *= ZF;
            const pF = VF.getOrGenerate(FF, LF, EF.m.HeightOfNearestFixedPrefab);
            return Math.floor(yF * ZF + (1 - ZF) * pF)
          }
          static isNearFixedPointPrefab(FF, LF, yF) {
            if (null === yF) return !1;
            return yF.getOrGenerate(FF, LF, EF.m.DistanceToNearestFixedPrefab) <= QF
          }
          static isWithinFixedPointPrefab(FF, LF, yF) {
            if (null === yF) return !1;
            return 0 === yF.getOrGenerate(FF, LF, EF.m.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(FF, LF, yF, EF) {
            const {
              bottomLeftX: VF,
              bottomLeftZ: UF,
              floorY: ZF,
              ceilingY: pF,
              topRightX: uF,
              topRightZ: HF
            } = EF;
            if (FF < VF || uF < FF || LF < ZF || pF < LF || yF < UF || HF < yF) return 0;
            const NF = FF - VF,
              rF = LF - ZF,
              AF = yF - UF;
            return EF.decodedPrefabSchematic.get(NF, rF, AF)
          }
          getKeyForChunk(FF, LF) {
            return `${FF}|${LF}`
          }
          getDecodedPrefabSchematic(FF) {
            const LF = FF.name,
              yF = bF.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(LF);
            if (!(0, pF.J)(yF)) return yF;
            const {
              dimensions: EF
            } = FF, VF = HF()(new Uint16Array(EF.x * EF.y * EF.z), [EF.x, EF.y, EF.z]);
            for (let UF = 0; UF < EF.x; UF += pF.A)
              for (let LF = 0; LF < EF.y; LF += pF.A)
                for (let yF = 0; yF < EF.z; yF += pF.A) {
                  const ZF = HF()(new Uint16Array(pF.A * pF.A * pF.A), [pF.A, pF.A, pF.A]),
                    uF = FF.getRLEChunk((0, pF.N)(UF), (0, pF.N)(LF), (0, pF.N)(yF));
                  NF.decode(uF, ZF.data);
                  const rF = Math.min(pF.A, EF.x - UF),
                    AF = Math.min(pF.A, EF.y - LF),
                    CF = Math.min(pF.A, EF.z - yF);
                  for (let FF = 0; FF < rF; FF++)
                    for (let EF = 0; EF < AF; EF++)
                      for (let pF = 0; pF < CF; pF++) {
                        const uF = ZF.get(FF, EF, pF),
                          HF = UF + FF,
                          NF = LF + EF,
                          rF = yF + pF;
                        VF.set(HF, NF, rF, uF)
                      }
                }
            return bF.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(LF, VF), VF
          }
        }
        bF.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(ZF())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class vF {
          constructor(FF) {
            this.fixedPointPrefabsForChunk = FF
          }
          generateAndSet(FF, LF, yF) {
            let VF = QF + 1,
              UF = 0;
            for (const EF of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: yF,
                bottomLeftZ: ZF,
                topRightX: pF,
                topRightZ: uF
              } = EF, HF = Math.max(yF - FF, 0, FF - pF) + Math.max(ZF - LF, 0, LF - uF);
              HF < VF && (VF = HF, UF = EF.floorY)
            }
            yF.set(FF, LF, EF.m.DistanceToNearestFixedPrefab, VF), yF.set(FF, LF, EF.m.HeightOfNearestFixedPrefab, UF)
          }
        }
        const QF = 12
      },
      66158: (FF, LF, yF) => {
        yF.d(LF, {
          c: () => ZF
        });
        var EF = yF(66109),
          VF = yF(66160),
          UF = yF(3901);
        class ZF {
          constructor(FF, LF, yF, EF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF) {
            let {
              cactusChance: eF,
              maxCactusHeight: bF
            } = JF;
            this.columnRandom = new UF.g(""), this.flowerPatchRandom = new UF.g(""), this.cactusRandom = new UF.g(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.qr = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = FF, this.seed = yF, this.grassChance = EF, this.tallGrassChance = ZF, this.cornChance = pF, this.spectralGrassChance = uF, this.pineGrassChance = HF, this.pineFernChance = NF, this.jungleTallGrassChance = rF, this.catnipChance = AF, this.autumnFernChance = CF, this.cactusChance = eF, this.maxCactusHeight = bF, this.qr = LF, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: GF.dandelionChance,
              insidePatchSpawnChance: GF.defaultFlowerInsidePatchSpawnChance,
              patchRadius: GF.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: GF.poppyChance,
              insidePatchSpawnChance: GF.defaultFlowerInsidePatchSpawnChance,
              patchRadius: GF.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: GF.forgetMeNotChance,
              insidePatchSpawnChance: GF.defaultFlowerInsidePatchSpawnChance,
              patchRadius: GF.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: GF.redTulipChance,
              insidePatchSpawnChance: GF.defaultFlowerInsidePatchSpawnChance,
              patchRadius: GF.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: GF.pinkTulipChance,
              insidePatchSpawnChance: GF.defaultFlowerInsidePatchSpawnChance,
              patchRadius: GF.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: GF.whiteTulipChance,
              insidePatchSpawnChance: GF.defaultFlowerInsidePatchSpawnChance,
              patchRadius: GF.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: GF.orangeTulipChance,
              insidePatchSpawnChance: GF.defaultFlowerInsidePatchSpawnChance,
              patchRadius: GF.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: GF.daisyChance,
              insidePatchSpawnChance: GF.defaultFlowerInsidePatchSpawnChance,
              patchRadius: GF.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: GF.alliumChance,
              insidePatchSpawnChance: GF.defaultFlowerInsidePatchSpawnChance,
              patchRadius: GF.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: GF.shadowRoseChance,
              insidePatchSpawnChance: GF.defaultFlowerInsidePatchSpawnChance,
              patchRadius: GF.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: GF.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: GF.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: GF.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: GF.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: GF.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: GF.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: GF.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: GF.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: GF.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: GF.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: GF.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: GF.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: GF.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: GF.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: GF.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: GF.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: VF
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, VF);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: VF
              }
              of this.flowerInfos) this.totalFlowerPatchChance += VF;
            this.doFlowerGen = null !== GF.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new VF.d("flwrPtch", GF.flowerPatchDistApart, !1, !0, yF, 4, LF)), this.grassId = FF.Grass.id, this.tallGrassId = FF["Tall Grass"].id, this.tallGrassTopId = FF["Tall Grass|Top"].id, this.cornSeedsId = FF["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = FF["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = FF["Spectral Grass"].id, this.pineGrassId = FF["Pine Grass"].id, this.pineFernId = FF["Pine Fern"].id, this.jungleTallGrassId = FF["Jungle Tall Grass"].id, this.jungleTallGrassTopId = FF["Jungle Tall Grass|Top"].id, this.catnipId = FF.Catnip.id, this.autumnFernId = FF["Autumn Fern"].id, this.cactusId = FF.Cactus.id, this.fatCactusId = FF["Fat Cactus"].id
          }
          addBiomeFloraToColumn(FF, LF, yF, VF, UF, ZF, pF) {
            if (pF + 3 >= UF && pF + 1 < UF + this.qr) {
              const uF = this.columnRandom;
              uF.reseed(`${VF}${ZF}${this.seed}flora`);
              const HF = uF.next();
              if (HF < this.grassChance) {
                const EF = pF + 1 - UF;
                0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.grassId)
              } else {
                if (HF < this.grassChance + this.tallGrassChance) {
                  {
                    const EF = pF + 1 - UF;
                    0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.tallGrassId)
                  } {
                    const EF = pF + 2 - UF;
                    0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.tallGrassTopId)
                  }
                  return
                }
                if (HF < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const EF = pF + 1 - UF;
                    0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.cornSeedsId)
                  } {
                    const EF = pF + 2 - UF;
                    0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.cornPlantId)
                  } {
                    const EF = pF + 3 - UF;
                    0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.cornPlantId)
                  }
                  return
                }
                if (HF < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const EF = pF + 1 - UF;
                  0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.spectralGrassId)
                } else if (HF < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const EF = pF + 1 - UF;
                  0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.pineGrassId)
                } else if (HF < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const EF = pF + 1 - UF;
                  0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.pineFernId)
                } else {
                  if (HF < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const EF = pF + 1 - UF;
                      0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.jungleTallGrassId)
                    } {
                      const EF = pF + 2 - UF;
                      0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (HF < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const EF = pF + 1 - UF;
                    0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.catnipId)
                  } else if (HF < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const EF = pF + 1 - UF;
                    0 <= EF && EF < this.qr && FF.set(VF - LF, EF, ZF - yF, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && pF + 1 >= UF) {
                const HF = this.flowerPatchPointGen.getClosestPoint(VF, ZF),
                  NF = (0, EF.F)(HF, VF, ZF);
                if (NF < this.maxPatchRadius) {
                  const EF = this.flowerPatchRandom;
                  EF.reseed(`${HF[0]}${HF[1]}${this.seed}flowerpatch`);
                  const rF = Math.floor(EF.next() * this.totalFlowerPatchChance);
                  let AF = 0,
                    CF = 0;
                  for (; AF <= rF;) AF += this.flowerInfos[CF].patchChance, CF++;
                  const JF = this.flowerInfos[CF - 1];
                  if (NF < JF.patchRadius && uF.next() < JF.insidePatchSpawnChance) {
                    const EF = JF.flower;
                    FF.set(VF - LF, pF + 1 - UF, ZF - yF, this.blockMetadata[EF].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const EF = this.cactusRandom;
              EF.reseed(`${VF}${ZF}${this.seed}cactus`);
              const uF = EF.next();
              if (uF < this.cactusChance) {
                const HF = Math.floor(EF.next() * (this.maxCactusHeight - 1)) + 1,
                  NF = Math.min(pF + HF + 1, UF + this.qr),
                  rF = uF < this.cactusChance * (2 / 3);
                for (let EF = Math.max(pF + 1, UF); EF < NF; EF++) FF.set(VF - LF, EF - UF, ZF - yF, rF ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66101: (FF, LF, yF) => {
        yF.d(LF, {
          c: () => HF,
          f: () => uF,
          h: () => pF
        });
        var EF = yF(66109),
          VF = yF(66126),
          UF = yF(66115),
          ZF = yF(66135);

        function pF(FF) {
          return new EF.j([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${FF}GlobalHeightmapOffset`)
        }
        class uF {
          constructor(FF) {
            this.globalHeightmap = FF
          }
          getNoWaterHeightmapVal(FF, LF, yF) {
            const EF = FF,
              VF = LF;
            let UF = 0;
            for (const {
                biome: pF,
                weight: uF
              }
              of yF) UF += pF.getHeightmapVal(EF, VF) * uF;
            const ZF = this.globalHeightmap.getOctaves(EF, VF);
            return Math.floor(UF) + Math.floor(ZF)
          }
        }
        class HF {
          constructor(FF, LF, yF, EF, VF) {
            this.closestBiomesForChunk = FF, this.nearestFixedPrefabInfoForChunk = LF, this.noWaterHeightmapGenerator = yF, this.heightmapPerturb = EF, this.waterBodyGenerator = VF
          }
          generateAndSet(FF, LF, yF) {
            const EF = this.closestBiomesForChunk.getOrGenerate(FF, LF),
              VF = Math.floor(this.heightmapPerturb.getOctaves(FF, LF)),
              ZF = Math.floor(this.heightmapPerturb.getOctaves(FF + 200, LF + 778)),
              pF = this.waterBodyGenerator.columnMayHaveScatteredLakes(EF, FF, LF),
              uF = this.getWithWaterHeightmapVal(FF + VF, LF + ZF, EF, pF);
            let {
              groundHeight: HF,
              waterHeight: NF,
              cavesAllowedBelowY: rF,
              isLake: AF
            } = uF;
            const CF = EF[0].biome.carveGround(FF, LF, HF);
            null !== CF && (HF = CF, NF = UF.n, rF = CF - UF.f, AF = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(FF, LF, VF, ZF, yF, HF, NF, rF, AF)
          }
          getWithWaterHeightmapVal(FF, LF, yF, EF) {
            const VF = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(FF, LF, yF),
              {
                distFromWater: ZF,
                waterRadius: pF,
                waterHeight: uF,
                waterbedHeight: HF,
                isLake: NF,
                needOutsideWaterDist: rF
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(FF, LF, EF);
            let AF = 0,
              CF = UF.n,
              JF = UF.k,
              GF = 0;
            const eF = pF + rF;
            if (ZF <= eF) {
              const FF = pF + 4,
                LF = uF + 2;
              if (ZF <= pF) {
                let FF = ZF / pF;
                NF ? (FF *= FF * FF, AF = Math.floor(HF + (uF - HF) * FF - 2)) : (FF *= FF, AF = Math.floor(HF + (uF - HF) * FF)), CF = uF, GF = NF ? 1 : 0;
                const LF = yF[0].biome.waterKept;
                LF < 1 && (CF = HF + Math.floor((uF - HF) * LF), AF >= CF && (CF = UF.n, GF = UF.i))
              } else if (ZF <= FF) {
                const yF = (ZF - pF) / (FF - pF);
                AF = uF + Math.ceil((LF - uF) * yF)
              } else {
                const yF = (ZF - FF) / (eF - FF);
                AF = LF + Math.ceil((VF - LF) * yF)
              }
              JF = AF - UF.f
            } else AF = VF;
            return {
              groundHeight: AF,
              waterHeight: CF,
              cavesAllowedBelowY: JF,
              isLake: GF
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(FF, LF, yF, EF, pF, uF, HF, NF, rF) {
            const AF = ZF.c.smoothHeightmapForFixedPointPrefab(Math.round(FF + yF / 4), Math.round(LF + EF / 4), uF, this.nearestFixedPrefabInfoForChunk);
            null !== AF && HF > (uF = AF) && (HF = UF.n, rF = 0), pF.set(FF, LF, VF.i.GroundHeight, uF), pF.set(FF, LF, VF.i.WaterHeight, HF), pF.set(FF, LF, VF.i.CavesAllowedBelowY, NF), pF.set(FF, LF, VF.i.IsLake, rF), this.shouldCurtailCave(FF, LF, null !== AF) && pF.set(FF, LF, VF.i.CavesAllowedBelowY, uF - UF.f)
          }
          shouldCurtailCave(FF, LF, yF) {
            if (yF) return !0;
            const EF = Math.max(Math.abs(FF), Math.abs(LF));
            if (EF < 50) return !0;
            const VF = Math.min(Math.abs((FF - 300) % 1e3), 1e3 - Math.abs((FF - 300) % 1e3)),
              UF = Math.min(Math.abs((LF - 300) % 1e3), 1e3 - Math.abs((LF - 300) % 1e3));
            return EF > 1e4 && Math.max(VF, UF) < 50
          }
        }
      },
      66160: (FF, LF, yF) => {
        yF.d(LF, {
          d: () => NF
        });
        var EF = yF(66109),
          VF = yF(66164),
          UF = yF.n(VF),
          ZF = yF(3901),
          pF = yF(66211),
          uF = yF(66121);
        const HF = new pF.b("point cells", 500, 6e4);
        class NF {
          constructor(FF, LF, yF, EF, VF, UF, ZF) {
            let pF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              NF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              rF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = FF, this.seed = VF, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = HF.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, uF.X)(), console.assert(Number.isInteger(LF)), this.minDist = LF, this.variableDensitySettings = pF, this.customCellGap = rF, this.useJitteredGrid = NF, this.gridSize = Math.floor(Math.sqrt(UF * Math.pow(LF, 2))), NF) {
              const FF = this.gridSize % LF;
              0 !== FF && (this.gridSize += LF - FF)
            } else {
              const FF = this.gridSize % ZF;
              0 !== FF && (this.gridSize += ZF - FF)
            }
            this.useIsPoint = yF, this.useKthClosestPoint = EF
          }
          assertReachableFromChunkCentre(FF, LF) {
            const yF = FF / 2 + LF - 1;
            if (this.gridSize < yF) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${yF} (chunkSize=${FF}, halfBox=${LF}). Points near chunk edges would be missed.`)
          }
          isPoint(FF, LF) {
            const yF = this.getCellCoordFromGlobalCoord(FF, LF),
              {
                pointsSet: EF
              } = this.getCell(yF[0], yF[1]);
            return !!EF.has((0, pF.c)(FF, LF))
          }
          getClosestPoint(FF, LF) {
            const yF = this.getCellCoordFromGlobalCoord(FF, LF),
              VF = this.getCell(yF[0], yF[1]),
              UF = this._getPointsSurroundingCell(yF, VF);
            let ZF = [0, 0],
              pF = 1e4;
            for (const uF of UF) {
              const yF = (0, EF.J)(uF, FF, LF);
              yF < pF && (ZF = uF, pF = yF)
            }
            return ZF
          }
          getKClosestPointsWithWeights(FF, LF, yF) {
            const EF = this.getCellCoordFromGlobalCoord(FF, LF),
              VF = this.getCell(EF[0], EF[1]);
            return this._getPointsSurroundingCell(EF, VF), this._getClosestPointsForGeneratedCell(VF, FF, LF, yF)
          }
          getPointsAroundPoint(FF, LF) {
            const yF = this.getCellCoordFromGlobalCoord(FF, LF),
              EF = this.getCell(yF[0], yF[1]);
            return this._getPointsSurroundingCell(yF, EF)
          }
          _getPointsSurroundingCell(FF, LF) {
            if (!LF.surroundingPoints) {
              const UF = [...LF.points];
              for (let LF = FF[0] - 1; LF <= FF[0] + 1; LF++)
                for (let ZF = FF[1] - 1; ZF <= FF[1] + 1; ZF++) EF = LF, VF = ZF, ((yF = FF)[0] !== EF || yF[1] !== VF) && UF.push(...this.getCell(LF, ZF).points);
              LF.surroundingPoints = UF
            }
            var yF, EF, VF;
            return LF.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(FF, LF, yF, VF) {
            let UF = [0, 0],
              ZF = 1e5;
            for (const HF of FF.surroundingPoints) {
              const FF = (0, EF.J)(HF, LF, yF);
              FF < ZF && (UF = HF, ZF = FF)
            }
            const pF = [{
              pt: UF,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let uF = VF;
            for (let HF = 0; HF < FF.surroundingPoints.length; HF++) {
              const NF = FF.surroundingPoints[HF];
              if (NF[0] === UF[0] && NF[1] === UF[1]) continue;
              const rF = (0, EF.J)(NF, LF, yF) - ZF;
              rF < VF && (pF.push({
                pt: NF,
                distDiffFromFirstPt: rF,
                weight: 0
              }), uF += VF - rF)
            }
            for (const EF of pF) EF.weight = (VF - EF.distDiffFromFirstPt) / uF;
            return pF
          }
          getCellCoordFromGlobalCoord(FF, LF) {
            return this._tempCellCoord[0] = Math.floor(FF / this.gridSize), this._tempCellCoord[1] = Math.floor(LF / this.gridSize), this._tempCellCoord
          }
          getCell(FF, LF) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === FF && this.mostRecentlyAccessedCell.coord[1] === LF) return this.mostRecentlyAccessedCell;
            const yF = this.cachedCells.get(FF, LF);
            if (yF) return this.mostRecentlyAccessedCell = yF, yF;
            const {
              points: EF,
              pointsSet: VF
            } = this.generateRandomPointsForCell(FF, LF), UF = {
              coord: [FF, LF],
              points: EF,
              pointsSet: VF,
              surroundingPoints: null
            };
            return this.cachedCells.set(FF, LF, UF), this.mostRecentlyAccessedCell = UF, UF
          }
          generateRandomPointsForCell(FF, LF) {
            const yF = FF * this.gridSize,
              EF = LF * this.gridSize;
            let VF;
            const uF = this.useJitteredGrid ? null : this.poissonCell(FF, LF, yF, EF),
              HF = null === uF ? null : this.backendPoints(uF, yF, EF);
            if (null !== HF) {
              VF = [];
              for (let FF = 0; FF + 1 < HF.length; FF += 2) VF.push([HF[FF], HF[FF + 1]])
            } else if (null !== uF) {
              const FF = new ZF.g(uF.seed),
                LF = () => FF.next();
              let pF;
              const {
                shapeSize: HF,
                variable: NF
              } = uF;
              pF = null === NF ? new(UF())({
                shape: [HF, HF],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, LF) : new(UF())({
                shape: [HF, HF],
                minDistance: NF.min,
                maxDistance: NF.max,
                tries: 10,
                distanceFunction: FF => NF.sN(FF[0], FF[1])
              }, LF);
              VF = pF.fill().map((FF => [Math.floor(yF + FF[0]), Math.floor(EF + FF[1])]))
            } else {
              const UF = new ZF.g(`${FF}${LF}${this.seed}jitter`);
              VF = [];
              const pF = yF + this.gridSize,
                uF = EF + this.gridSize;
              for (let FF = yF; FF < pF; FF += this.minDist)
                for (let LF = EF; LF < uF; LF += this.minDist) {
                  const yF = FF + Math.floor(UF.next() * this.minDist),
                    EF = LF + Math.floor(UF.next() * this.minDist);
                  VF.push([yF, EF])
                }
            }
            let NF;
            if (this.useIsPoint) {
              NF = new Set;
              for (const FF of VF) NF.add((0, pF.c)(FF[0], FF[1]))
            }
            return {
              pointsSet: NF,
              points: this.useKthClosestPoint ? VF : null
            }
          }
          poissonCell(FF, LF, yF, EF) {
            const VF = `${FF}${LF}${this.seed}pts`,
              UF = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: VF,
              shapeSize: UF,
              variable: null
            };
            const {
              func: ZF,
              min: pF,
              max: uF
            } = this.variableDensitySettings, HF = uF - pF;
            return {
              seed: VF,
              shapeSize: UF,
              variable: {
                min: pF,
                max: uF,
                sN: (FF, LF) => (ZF([FF + yF, LF + EF]) - pF) / HF
              }
            }
          }
          backendPoints(FF, LF, yF) {
            let {
              seed: EF,
              shapeSize: VF,
              variable: UF
            } = FF;
            const ZF = this.backend;
            return null === ZF ? null : null === UF ? ZF.poissonCell(EF, LF, yF, VF, this.minDist) : ZF.poissonCellVariable(EF, LF, yF, VF, UF.min, UF.max, UF.sN)
          }
        }
      },
      66223: (FF, LF, yF) => {
        yF.r(LF), yF.d(LF, {
          WorldGenerator: () => NE
        });
        var EF = yF(66109),
          VF = yF(66160),
          UF = yF(66126),
          ZF = yF(66115),
          pF = yF(43365),
          uF = yF(698),
          HF = yF(3901);
        class NF {
          constructor(FF, LF, yF, EF) {
            this.qr = FF, this.pointsGenerator = LF, this.seed = EF, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * yF / this.qr) + 1
          }
          getChunkCoordFromGlobalCoord(FF, LF) {
            return this.tempChunkCoord[0] = Math.floor(FF / this.qr), this.tempChunkCoord[1] = Math.floor(LF / this.qr), this.tempChunkCoord
          }
          getSurroundingFeatures(FF, LF) {
            const yF = this.getChunkCoordFromGlobalCoord(FF, LF),
              EF = [];
            for (let VF = yF[0] - this.chunkSearchRadius; VF <= yF[0] + this.chunkSearchRadius; VF++)
              for (let FF = yF[1] - this.chunkSearchRadius; FF <= yF[1] + this.chunkSearchRadius; FF++) this.pointsGenerator.isPoint(VF, FF) && EF.push(this.getRandomPointInChunk(VF, FF));
            return EF
          }
          getRandomPointInChunk(FF, LF) {
            const yF = FF * this.qr,
              EF = LF * this.qr,
              VF = new HF.g(`${FF}|${LF}|${this.seed}`);
            return [yF + Math.floor(VF.next() * this.qr), EF + Math.floor(VF.next() * this.qr)]
          }
        }
        var rF = yF(66211),
          AF = yF(66121);
        class CF {
          constructor(FF, LF, yF, EF) {
            this.numCaveTypes = FF, this.caveTypeToBlockIds = LF, this.caveTypePrioritization = yF, this.qr = EF
          }
        }
        class JF extends CF {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, yF, EF), this.data = VF
          }
          getOrGenerate(FF, LF, yF, EF) {
            return this.data.getOrGenerate(FF, LF, yF, EF)
          }
          viewJustInnerChunk() {
            return new GF(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.qr, this.data.viewJustInnerChunk())
          }
        }
        class GF extends CF {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, yF, EF), this.data = VF
          }
          getOrGenerate(FF, LF, yF, EF) {
            return this.data.get(FF, LF, yF, EF)
          }
          int16DataAt(FF, LF) {
            var yF, EF, VF;
            return null !== (yF = null === (EF = (VF = this.data).int16DataAt) || void 0 === EF ? void 0 : EF.call(VF, FF, LF)) && void 0 !== yF ? yF : null
          }
        }

        function eF(FF) {
          const LF = FF.high - FF.low;
          return {
            low: FF.low,
            high: FF.high,
            midpoint: (FF.low + FF.high) / 2,
            width: LF,
            halfWidth: LF / 2
          }
        }
        const bF = new Float64Array(2 * uF.A * uF.A);
        class vF {
          constructor(FF, LF, yF, EF) {
            this.qr = LF, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new RF(FF, LF, yF, EF), this.native = LF === uF.A && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, AF.P)(FF) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(FF, LF, yF, EF) {
            for (let VF = 0; VF < EF.numCaveTypes; VF++) {
              const ZF = EF.getOrGenerate(FF, yF, VF, UF.e.FloorY),
                pF = EF.getOrGenerate(FF, yF, VF, UF.e.CeilingY);
              if (ZF <= LF && LF <= pF) return !0
            }
            return !1
          }
          static addCavesToChunk(FF, LF, yF, EF, VF, pF) {
            const uF = new HF.g(`caveBlocks${LF}|${yF}|${EF}`);
            for (let HF = LF; HF < LF + pF.qr; HF++)
              for (let NF = EF; NF < EF + pF.qr; NF++) {
                const rF = VF.get(HF, NF, UF.i.GroundHeight);
                for (const VF of pF.caveTypePrioritization) {
                  const AF = pF.getOrGenerate(HF, NF, VF, UF.e.FloorY);
                  if (AF === ZF.l) continue;
                  const CF = pF.getOrGenerate(HF, NF, VF, UF.e.CeilingY),
                    JF = Math.min(CF + 1, yF + pF.qr, rF + 1),
                    GF = pF.caveTypeToBlockIds[VF];
                  for (let VF = Math.max(AF, yF); VF < JF; VF++) {
                    const UF = "number" === typeof GF ? GF : GF.sample(uF);
                    FF.set(HF - LF, VF - yF, NF - EF, UF)
                  }
                }
              }
          }
          getCaveHeightmapVals(FF, LF, yF) {
            const VF = null === this.native ? null : vF.nativeChunk(this.native, FF, LF, yF);
            if (null !== VF) return this.getCaveHeightmapValsFromInner(FF, LF, yF, VF);
            const ZF = new MF(this.caveMetadataForChunkCache, yF, this.qr),
              {
                numCaveTypes: pF,
                caveTypeToBlockId: uF,
                caveTypePrioritization: HF
              } = this.caveMetadataForChunkCache,
              NF = EF.b.create(this.qr, [FF, LF], pF, UF.e.NumFields, ZF);
            return new JF(pF, uF, HF, this.qr, NF)
          }
          getCaveHeightmapValsFromInner(FF, LF, yF, VF) {
            const ZF = new MF(this.caveMetadataForChunkCache, yF, this.qr),
              {
                numCaveTypes: pF,
                caveTypeToBlockId: uF,
                caveTypePrioritization: HF
              } = this.caveMetadataForChunkCache,
              NF = null === this.native ? ZF : new QF(this.native, yF, ZF),
              rF = EF.b.fromInner(VF, this.qr, [FF, LF], pF, UF.e.NumFields, NF);
            return new JF(pF, uF, HF, this.qr, rF)
          }
          static nativeChunk(FF, LF, yF, EF) {
            const VF = bF,
              ZF = uF.A * uF.A;
            let pF = 0;
            for (let HF = LF; HF < LF + uF.A; HF++)
              for (let FF = yF; FF < yF + uF.A; FF++) VF[pF] = EF.getOrGenerate(HF, FF, UF.i.GroundHeight), VF[ZF + pF] = EF.getOrGenerate(HF, FF, UF.i.CavesAllowedBelowY), pF++;
            return FF.chunk(LF, yF, VF)
          }
        }
        class QF {
          constructor(FF, LF, yF) {
            this.native = FF, this.heightmapVals = LF, this.js = yF
          }
          generateAndSet(FF, LF, yF) {
            const EF = this.heightmapVals.getOrGenerate(FF, LF, UF.i.GroundHeight),
              VF = this.heightmapVals.getOrGenerate(FF, LF, UF.i.CavesAllowedBelowY),
              ZF = this.native.column(FF, LF, EF, VF);
            if (null !== ZF)
              for (let pF = 0; pF < 16; pF++) yF.set(FF, LF, pF, UF.e.FloorY, ZF[2 * pF]), yF.set(FF, LF, pF, UF.e.CeilingY, ZF[2 * pF + 1]);
            else this.js.generateAndSet(FF, LF, yF)
          }
        }
        class MF {
          constructor(FF, LF, yF) {
            if (this.caveMetadataForChunkCache = FF, this.heightmapVals = LF, this.caveGeneratorsPerChunk = [], yF !== uF.A) throw new Error(`Cave generation is not supported for chunk sizes other than ${uF.A}`)
          }
          generateAndSet(FF, LF, yF) {
            const EF = (0, uF.N)(FF),
              VF = (0, uF.N)(LF);
            this.getOrCreateCaveGeneratorForChunk(EF, VF).generateAndSet(FF, LF, yF)
          }
          getOrCreateCaveGeneratorForChunk(FF, LF) {
            return void 0 === this.caveGeneratorsPerChunk[FF] && (this.caveGeneratorsPerChunk[FF] = []), void 0 === this.caveGeneratorsPerChunk[FF][LF] && (this.caveGeneratorsPerChunk[FF][LF] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(FF, LF, this.heightmapVals)), this.caveGeneratorsPerChunk[FF][LF]
          }
        }
        class wF {
          constructor(FF, LF, yF, EF, VF, UF) {
            this.heightmapVals = FF, this.spaghettiCaveMetadataForChunk = LF, this.pitCaveMetadataForChunk = yF, this.ravineCaveMetadataForChunk = EF, this.sphereCaveMetadataForChunk = VF, this.numCaveTypes = UF
          }
          generateAndSet(FF, LF, yF) {
            this.setDefaultCaves(FF, LF, yF), this.generateAndSetSpaghettiCaves(FF, LF, yF), this.generateAndSetPitCaves(FF, LF, yF), this.generateAndSetRavineCaves(FF, LF, yF), this.generateAndSetSphereCaves(FF, LF, yF), this.removeCavesNearWater(FF, LF, yF)
          }
          setDefaultCaves(FF, LF, yF) {
            for (let EF = 0; EF < this.numCaveTypes; EF++) yF.set(FF, LF, EF, UF.e.FloorY, ZF.l), yF.set(FF, LF, EF, UF.e.CeilingY, ZF.l)
          }
          generateAndSetSpaghettiCaves(FF, LF, yF) {
            for (const EF of this.spaghettiCaveMetadataForChunk) {
              const VF = EF.caveEdgeNoiseGenerator.getOctaves(FF, LF);
              if (VF >= wF.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const pF = EF.caveHeightNoiseGenerator.getOctaves(FF, LF);
              if (pF === ZF.b) continue;
              if (!(EF.caveHeightThreshold.low < pF && pF < EF.caveHeightThreshold.high)) continue;
              let uF;
              {
                let FF = 1 - Math.abs(pF - EF.caveHeightThreshold.midpoint) / EF.caveHeightThreshold.halfWidth;
                FF = Math.min(EF.caveHeightPercentageUpperBound, FF), uF = EF.caveHeightMax * FF
              }
              VF > 0 && (uF *= (wF.SPAGHETTI_CAVE_EDGE_CUTOFF - VF) / wF.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const HF = EF.caveXZPerturbNoiseGenerator.getOctaves(FF, LF),
                NF = EF.caveXZPerturbNoiseGenerator.getOctaves(FF + 980, LF - 370),
                rF = EF.caveYPerturbNoiseGenerator.getOctaves(FF + HF, LF + NF),
                AF = Math.floor(EF.caveCentreY + rF - uF);
              let CF = Math.floor(EF.caveCentreY + rF + uF);
              CF + 1 === this.heightmapVals.getOrGenerate(FF, LF, UF.i.GroundHeight) && CF++, yF.set(FF, LF, EF.caveType, UF.e.FloorY, AF), yF.set(FF, LF, EF.caveType, UF.e.CeilingY, CF)
            }
          }
          generateAndSetPitCaves(FF, LF, yF) {
            for (const EF of this.pitCaveMetadataForChunk) {
              const VF = EF.pitMinX,
                ZF = EF.pitMaxX,
                pF = EF.pitMinZ,
                uF = EF.pitMaxZ;
              if (FF < EF.reachMinX || FF > EF.reachMaxX || LF < EF.reachMinZ || LF > EF.reachMaxZ) continue;
              const HF = FF + EF.pitXZPerturbNoiseGenerator.getOctaves(FF, LF),
                NF = LF + EF.pitXZPerturbNoiseGenerator.getOctaves(FF + 430, LF - 330);
              if (HF < VF || HF > ZF || NF < pF || NF > uF) continue;
              const rF = null === EF.pitHeightPerturbNoiseGenerator,
                AF = EF.pitFloorYPerturbNoiseGenerator.getOctaves(FF, LF),
                CF = rF ? 0 : EF.pitHeightPerturbNoiseGenerator.getOctaves(FF, LF);
              let JF = EF.pitFloorY + AF,
                GF = EF.pitFloorY + EF.pitHeight + CF;
              const eF = 4,
                bF = Math.min(HF - VF, ZF - HF),
                vF = Math.min(NF - pF, uF - NF),
                QF = Math.min(bF, vF);
              if (QF < eF) {
                const yF = 1 - QF / eF;
                JF += (5 + EF.pitMidpointYPerturbNoiseGenerator.getOctaves(FF, LF)) * yF, rF || (GF -= (GF - JF) * yF)
              }
              JF = Math.floor(JF), GF = Math.floor(GF), (rF || GF + 1 === this.heightmapVals.getOrGenerate(FF, LF, UF.i.GroundHeight)) && GF++;
              let MF = EF.caveType;
              null !== EF.wallType && (bF <= .9 || vF <= .9) ? MF = EF.wallType : EF.pitCeilingThickness > 0 && (GF -= EF.pitCeilingThickness, yF.set(FF, LF, EF.ceilingType, UF.e.FloorY, GF), yF.set(FF, LF, EF.ceilingType, UF.e.CeilingY, GF + EF.pitCeilingThickness)), yF.set(FF, LF, MF, UF.e.FloorY, JF), yF.set(FF, LF, MF, UF.e.CeilingY, GF)
            }
          }
          generateAndSetRavineCaves(FF, LF, yF) {
            for (const VF of this.ravineCaveMetadataForChunk) {
              const ZF = VF.ravineCentre,
                pF = VF.ravineWidth,
                uF = VF.ravineLength,
                HF = FF - ZF[0],
                NF = LF - ZF[1];
              if (HF * HF + NF * NF > VF.reachDistanceSquared) continue;
              if (Math.abs(HF * VF.axisNormalX + NF * VF.axisNormalZ) > VF.reachFromAxis) continue;
              const rF = FF + VF.ravineXZPerturbNoiseGenerator.getOctaves(FF, LF),
                AF = LF + VF.ravineXZPerturbNoiseGenerator.getOctaves(FF + 430, LF - 330),
                CF = (0, EF.J)(ZF, rF, AF);
              if (CF > uF) continue;
              const JF = [rF, AF],
                GF = ZF,
                eF = [ZF[0] + VF.ravineDirection[0], ZF[1] + VF.ravineDirection[1]],
                bF = (0, EF.x)(JF, GF, eF),
                vF = pF * (1 - CF / uF);
              if (bF > vF) continue;
              const QF = VF.ravineYPerturbNoiseGenerator.getOctaves(FF, LF);
              let MF = VF.ravineFloorY + QF,
                wF = VF.ravineFloorY + VF.ravineHeight + QF;
              const aF = 3,
                RF = vF - bF;
              if (RF < aF) {
                const FF = 1 - RF / aF;
                MF += VF.ravineHeight * FF
              }
              MF = Math.floor(MF), wF = Math.floor(wF), wF + 1 === this.heightmapVals.getOrGenerate(FF, LF, UF.i.GroundHeight) && wF++, yF.set(FF, LF, VF.caveType, UF.e.FloorY, MF), yF.set(FF, LF, VF.caveType, UF.e.CeilingY, wF)
            }
          }
          generateAndSetSphereCaves(FF, LF, yF) {
            for (const EF of this.sphereCaveMetadataForChunk) {
              const VF = FF - EF.sphereCentreX,
                ZF = LF - EF.sphereCentreZ;
              if (VF * VF + ZF * ZF > EF.reachDistanceSquared) continue;
              const pF = FF + EF.sphereXZPerturbNoiseGenerator.getOctaves(FF, LF),
                uF = LF + EF.sphereXZPerturbNoiseGenerator.getOctaves(FF + 430, LF - 330),
                HF = EF.sphereCentreX - pF,
                NF = EF.sphereCentreZ - uF,
                rF = HF * HF + NF * NF;
              if (rF > EF.sphereRadiusSquared) continue;
              const AF = Math.sqrt(EF.sphereRadiusSquared - rF),
                CF = Math.floor(EF.sphereCentreY - AF);
              let JF = Math.floor(EF.sphereCentreY + AF);
              JF + 1 === this.heightmapVals.getOrGenerate(FF, LF, UF.i.GroundHeight) && JF++, yF.set(FF, LF, EF.caveType, UF.e.FloorY, CF), yF.set(FF, LF, EF.caveType, UF.e.CeilingY, JF)
            }
          }
          removeCavesNearWater(FF, LF, yF) {
            const EF = this.heightmapVals.getOrGenerate(FF, LF, UF.i.CavesAllowedBelowY);
            if (EF !== ZF.k)
              for (let VF = 0; VF < this.numCaveTypes; VF++) {
                if (yF.get(FF, LF, VF, UF.e.CeilingY) <= EF) continue;
                yF.get(FF, LF, VF, UF.e.FloorY) <= EF ? yF.set(FF, LF, VF, UF.e.CeilingY, EF) : (yF.set(FF, LF, VF, UF.e.FloorY, ZF.l), yF.set(FF, LF, VF, UF.e.CeilingY, ZF.l))
              }
          }
        }
        wF.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const aF = new rF.b("cave chunk metadata", 100, 6e4);
        class RF {
          constructor(FF, LF, yF, UF) {
            this.seed = FF, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = aF.partition();
            let ZF = 0;
            const pF = [],
              rF = [];
            {
              const {
                spaghettiCaveMetadata: LF,
                nextCaveType: yF
              } = function(FF, LF) {
                const yF = {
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
                  VF = [...[{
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
                  }].map((FF => ({
                    ...yF,
                    ...FF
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
                  UF = [];
                for (let ZF = 0; ZF < VF.length; ZF++) {
                  const yF = VF[ZF];
                  let pF = 0;
                  for (const FF of yF.caveYPerturbNoiseParams) pF += FF.amplitude;
                  for (let VF = 0; VF < yF.count; VF++) UF.push({
                    caveType: LF++,
                    caveEdgeNoiseGenerator: new EF.j(yF.caveEdgeNoiseParams, `${FF}CaveCutoff${ZF}${VF}`),
                    caveHeightNoiseGenerator: new EF.m(yF.caveHeightNoiseParams, yF.caveHeightNoiseThresholdParams, `${FF}Cave${ZF}${VF}`),
                    caveHeightThreshold: eF(yF.caveHeightNoiseThresholdParams),
                    caveHeightMax: yF.caveHeightMax,
                    caveHeightPercentageUpperBound: yF.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new EF.j(yF.caveXZPerturbNoiseParams, `${FF}CaveHeightPerturb${ZF}${VF}`),
                    caveYPerturbNoiseGenerator: new EF.j(yF.caveYPerturbNoiseParams, `${FF}CaveHeightNoise${ZF}${VF}`),
                    caveCentreY: yF.caveCentreYMin + pF
                  })
                }
                return {
                  spaghettiCaveMetadata: UF,
                  nextCaveType: LF
                }
              }(FF, ZF);
              this.spaghettiCaveMetadata = LF, ZF = yF
            } {
              const {
                pitCaveMetadata: AF,
                nextCaveType: CF
              } = function(FF, LF, yF, UF, ZF, pF, rF) {
                const AF = [{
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
                    fillBlockId: (0, uF.F)(UF, yF),
                    wallBlockIds: new HF.f([{
                      value: yF.Stone.id,
                      weight: 3
                    }, {
                      value: yF["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: yF.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  CF = [];
                for (const uF of AF) {
                  let yF = 0;
                  for (const FF of uF.pitXZPerturbNoiseParams) yF += FF.amplitude;
                  for (let UF = 0; UF < uF.count; UF++) {
                    const UF = CF.length,
                      AF = new EF.j(uF.pitXZPerturbNoiseParams, `${FF}DistPitPerturb${UF}`),
                      JF = `${FF}PitGen${UF}`,
                      GF = new VF.d("cavePit", uF.numChunksBetweenPits, !0, !1, JF, 100, LF),
                      eF = new NF(LF, GF, uF.pitMaxWidth + 2 * yF, JF);
                    console.assert(eF.chunkSearchRadius <= uF.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${eF.chunkSearchRadius} ${uF.numChunksBetweenPits/2}`);
                    const bF = new HF.k(uF.pitMinWidth, uF.pitMaxWidth),
                      vF = new HF.k(uF.pitMinFloorY, uF.pitMaxFloorY),
                      QF = new HF.k(uF.pitMinHeight, uF.pitMaxHeight),
                      MF = new EF.j(uF.pitFloorYPerturbNoiseParams, `${FF}yPitPerturb${UF}`);
                    let wF = null;
                    null !== uF.pitHeightPerturbNoiseParams && (wF = new EF.j(uF.pitHeightPerturbNoiseParams, `${FF}heightPitPerturb${UF}`));
                    const aF = new EF.j(uF.pitMidpointNoiseParams, `${FF}edgesPitPerturb${UF}`),
                      RF = ZF++;
                    pF[RF] = uF.fillBlockId;
                    let qF = null;
                    null !== uF.wallBlockIds && (qF = ZF++, pF[qF] = uF.wallBlockIds);
                    let gF = null,
                      fF = null;
                    null !== uF.ceilingParams && (gF = ZF++, fF = new HF.k(uF.ceilingParams.minThickness, uF.ceilingParams.maxThickness), pF[gF] = uF.ceilingParams.blockIds), void 0 !== uF.priority && (rF[RF] = uF.priority, null !== qF && (rF[qF] = uF.priority), null !== gF && (rF[gF] = uF.priority)), CF.push({
                      caveType: RF,
                      wallType: qF,
                      ceilingType: gF,
                      pitCeilingThicknessDistribution: fF,
                      pitPointGenerator: eF,
                      pitXZPerturbNoiseGenerator: AF,
                      pitWidthDistribution: bF,
                      pitLengthDistribution: bF,
                      pitFloorYDistribution: vF,
                      pitHeightDistribution: QF,
                      pitFloorYPerturbNoiseGenerator: MF,
                      pitHeightPerturbNoiseGenerator: wF,
                      pitMidpointYPerturbNoiseGenerator: aF
                    })
                  }
                }
                return {
                  pitCaveMetadata: CF,
                  nextCaveType: ZF
                }
              }(FF, LF, yF, UF, ZF, pF, rF);
              this.pitCaveMetadata = AF, ZF = CF
            } {
              const {
                ravineCaveMetadata: yF,
                nextCaveType: UF
              } = function(FF, LF, yF) {
                const UF = {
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
                  ZF = [];
                for (let pF = 0; pF < UF.count; pF++) {
                  const uF = UF,
                    rF = new EF.j(uF.ravineXZPerturbNoiseParams, `${FF}DistRavPerturb${pF}`);
                  let AF = 0;
                  for (const FF of uF.ravineXZPerturbNoiseParams) AF += FF.amplitude;
                  const CF = new EF.j(uF.ravineYPerturbNoiseParams, `${FF}yRavinePerturb${pF}`),
                    JF = `${FF}RavineGen${pF}`,
                    GF = new VF.d("caveRav", uF.numChunksBetweenRavines, !0, !1, JF, 100, LF),
                    eF = new NF(LF, GF, Math.max(uF.ravineMaxLength, uF.ravineMaxWidth) + 2 * AF, JF);
                  console.assert(eF.chunkSearchRadius <= uF.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${eF.chunkSearchRadius} ${uF.numChunksBetweenRavines/2}`);
                  const bF = new HF.k(uF.ravineMinWidth, uF.ravineMaxWidth),
                    vF = new HF.k(uF.ravineMinLength, uF.ravineMaxLength),
                    QF = new HF.k(uF.ravineMinFloorY, uF.ravineMaxFloorY, !0),
                    MF = new HF.k(uF.ravineMinHeight, uF.ravineMaxHeight),
                    wF = new HF.m(-1, 1);
                  ZF.push({
                    caveType: yF++,
                    ravinePointGenerator: eF,
                    ravineXZPerturbNoiseGenerator: rF,
                    ravineYPerturbNoiseGenerator: CF,
                    ravineWidthDistribution: bF,
                    ravineLengthDistribution: vF,
                    ravineFloorYDistribution: QF,
                    ravineHeightDistribution: MF,
                    ravineXZDirectionDistribution: wF
                  })
                }
                return {
                  ravineCaveMetadata: ZF,
                  nextCaveType: yF
                }
              }(FF, LF, ZF);
              this.ravineCaveMetadata = yF, ZF = UF
            } {
              const {
                sphereCaveMetadata: yF,
                nextCaveType: UF
              } = function(FF, LF, yF) {
                const UF = {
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
                  ZF = [];
                for (let pF = 0; pF < UF.count; pF++) {
                  const uF = UF,
                    rF = new EF.j(uF.sphereXZPerturbNoiseParams, `${FF}DistSpherePerturb${pF}`);
                  let AF = 0;
                  for (const FF of uF.sphereXZPerturbNoiseParams) AF += FF.amplitude;
                  const CF = `${FF}SphereGen${pF}`,
                    JF = new VF.d("caveSph", uF.numChunksBetweenSpheres, !0, !1, CF, 100, LF),
                    GF = new NF(LF, JF, 2 * (uF.sphereMaxRadius + AF), CF);
                  console.assert(GF.chunkSearchRadius <= uF.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${GF.chunkSearchRadius} ${uF.numChunksBetweenSpheres/2}`);
                  const eF = new HF.k(uF.sphereMinRadius, uF.sphereMaxRadius, !0),
                    bF = new HF.k(uF.sphereMinCentreY, uF.sphereMaxCentreY);
                  ZF.push({
                    caveType: yF,
                    spherePointGenerator: GF,
                    sphereXZPerturbNoiseGenerator: rF,
                    sphereRadiusDistribution: eF,
                    sphereCentreYDistribution: bF
                  })
                }
                return {
                  sphereCaveMetadata: ZF,
                  nextCaveType: yF
                }
              }(FF, LF, ZF);
              this.sphereCaveMetadata = yF, ZF = UF
            }
            this.numCaveTypes = ZF;
            for (let EF = 0; EF < this.numCaveTypes; EF++) void 0 === pF[EF] && (pF[EF] = 0), void 0 === rF[EF] && (rF[EF] = 0);
            this.caveTypeToBlockId = pF, this.caveTypePrioritization = rF.map(((FF, LF) => ({
              caveType: LF,
              priority: FF
            }))).sort(((FF, LF) => FF.priority - LF.priority)).map((FF => {
              let {
                caveType: LF
              } = FF;
              return LF
            }))
          }
          getOrCreateCaveGeneratorForChunk(FF, LF, yF) {
            const EF = this.getOrBuildCaveMetadataForChunk(FF, LF);
            return new wF(yF, EF.spaghettiCaveMetadataForChunk, EF.pitCaveMetadataForChunk, EF.ravineCaveMetadataForChunk, EF.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(FF, LF) {
            const yF = this.perChunkCache.get(FF, LF);
            if (!(0, uF.J)(yF)) return yF;
            const EF = [(0, uF.z)(FF), (0, uF.z)(LF)],
              VF = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(EF),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(EF),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(EF)
              };
            return this.perChunkCache.set(FF, LF, VF), VF
          }
          buildPitCaveMetadataForChunk(FF) {
            const LF = [];
            for (let VF = 0; VF < this.pitCaveMetadata.length; VF++) {
              const UF = this.pitCaveMetadata[VF],
                ZF = UF.pitPointGenerator.getSurroundingFeatures(FF[0], FF[1]);
              for (const FF of ZF) {
                var yF, EF;
                const ZF = FF[0],
                  pF = FF[1],
                  uF = new HF.g(`pit${ZF}|${pF}|${VF}${this.seed}`),
                  NF = UF.pitWidthDistribution.sample(uF) >> 1,
                  rF = UF.pitLengthDistribution.sample(uF) >> 1,
                  AF = ZF - NF,
                  CF = ZF + NF,
                  JF = pF - rF,
                  GF = pF + rF,
                  eF = UF.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  bF = UF.pitFloorYDistribution.sample(uF),
                  vF = UF.pitHeightDistribution.sample(uF),
                  QF = null !== (yF = null === (EF = UF.pitCeilingThicknessDistribution) || void 0 === EF ? void 0 : EF.sample(uF)) && void 0 !== yF ? yF : 0;
                LF.push({
                  caveType: UF.caveType,
                  wallType: UF.wallType,
                  ceilingType: UF.ceilingType,
                  pitCeilingThickness: QF,
                  pitMinX: AF,
                  pitMaxX: CF,
                  pitMinZ: JF,
                  pitMaxZ: GF,
                  reachMinX: AF - eF,
                  reachMaxX: CF + eF,
                  reachMinZ: JF - eF,
                  reachMaxZ: GF + eF,
                  pitFloorY: bF,
                  pitHeight: vF,
                  pitXZPerturbNoiseGenerator: UF.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: UF.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: UF.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: UF.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return LF
          }
          buildRavineCaveMetadataForChunk(FF) {
            const LF = [];
            for (let yF = 0; yF < this.ravineCaveMetadata.length; yF++) {
              const VF = this.ravineCaveMetadata[yF],
                UF = VF.ravinePointGenerator.getSurroundingFeatures(FF[0], FF[1]);
              for (const FF of UF) {
                const UF = FF[0],
                  ZF = FF[1],
                  pF = new HF.g(`rav${UF}|${ZF}|${yF}${this.seed}`),
                  uF = VF.ravineWidthDistribution.sample(pF),
                  NF = VF.ravineLengthDistribution.sample(pF),
                  rF = VF.ravineFloorYDistribution.sample(pF),
                  AF = VF.ravineHeightDistribution.sample(pF),
                  CF = [VF.ravineXZDirectionDistribution.sample(pF), VF.ravineXZDirectionDistribution.sample(pF)];
                (0, EF.I)(CF);
                const JF = Math.SQRT2 * VF.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  GF = NF + JF,
                  eF = Math.hypot(CF[0], CF[1]);
                LF.push({
                  caveType: VF.caveType,
                  ravineCentre: FF,
                  ravineWidth: uF,
                  ravineLength: NF,
                  ravineFloorY: rF,
                  ravineHeight: AF,
                  ravineDirection: CF,
                  reachDistanceSquared: GF * GF,
                  axisNormalX: -CF[1] / eF,
                  axisNormalZ: CF[0] / eF,
                  reachFromAxis: Math.max(uF, 0) + JF,
                  ravineXZPerturbNoiseGenerator: VF.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: VF.ravineYPerturbNoiseGenerator
                })
              }
            }
            return LF
          }
          buildSphereCaveMetadataForChunk(FF) {
            const LF = [];
            for (let yF = 0; yF < this.sphereCaveMetadata.length; yF++) {
              const EF = this.sphereCaveMetadata[yF],
                VF = EF.spherePointGenerator.getSurroundingFeatures(FF[0], FF[1]);
              for (const FF of VF) {
                const VF = FF[0],
                  UF = FF[1],
                  ZF = new HF.g(`sph${VF}|${UF}|${yF}${this.seed}`),
                  pF = EF.sphereRadiusDistribution.sample(ZF),
                  uF = pF * pF,
                  NF = EF.sphereCentreYDistribution.sample(ZF),
                  rF = pF + Math.SQRT2 * EF.sphereXZPerturbNoiseGenerator.maxMagnitude();
                LF.push({
                  caveType: EF.caveType,
                  sphereRadiusSquared: uF,
                  sphereCentreX: VF,
                  sphereCentreY: NF,
                  sphereCentreZ: UF,
                  reachDistanceSquared: rF * rF,
                  sphereXZPerturbNoiseGenerator: EF.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return LF
          }
        }
        var qF = yF(672),
          gF = yF(66145);
        class fF {
          constructor(FF) {
            this.suffixMapping = void 0, this.suffixMapping = Object.fromEntries(Object.entries(FF).map((FF => {
              let [LF, yF] = FF;
              const EF = yF.name;
              return void 0 !== tF[EF] ? [LF, EF] : [LF, EF.split(" ").at(-1)]
            })))
          }
          getPossibleEnchantmentsForItem(FF) {
            var LF;
            return null !== (LF = tF[this.suffixMapping[FF]]) && void 0 !== LF ? LF : []
          }
          chooseRandomEnchantmentAttributes(FF, LF, yF, EF) {
            const VF = [...yF],
              UF = {
                enchantments: {},
                enchantmentTier: LF,
                id: EF
              },
              ZF = XF[LF];
            for (let uF = 0; uF < ZF; uF++) {
              var pF;
              if (0 === VF.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: LF
              } = UF, yF = VF[Math.floor(FF.next() * VF.length)];
              LF[yF] = (null !== (pF = LF[yF]) && void 0 !== pF ? pF : 0) + 1, LF[yF] >= kF && VF.splice(VF.indexOf(yF), 1)
            }
            return UF
          }
        }
        const tF = {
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
          XF = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          kF = 3;
        const PF = [0, 90, 180, 270],
          nF = /^(meta\|rot\d)\|([lrud]+)$/,
          IF = "nesw",
          DF = /^meta\|([nesw]*)\|?(Stacked)?$/,
          WF = ["nx", "px", "ny", "py", "nz", "pz"],
          KF = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          cF = /^meta\|conn\|([a-z_]+)$/;

        function mF(FF, LF, yF) {
          const EF = new Set(FF.split("_").map((FF => {
            const [EF, VF, UF] = KF[WF.indexOf(FF)];
            let [ZF, pF] = [EF, UF];
            yF && ([ZF, pF] = [pF, ZF]);
            for (let yF = 0; yF < LF; yF++)[ZF, pF] = [-pF, ZF];
            return KF.findIndex((FF => FF[0] === ZF && FF[1] === VF && FF[2] === pF))
          })));
          return WF.filter(((FF, LF) => EF.has(LF))).join("_")
        }
        const hF = /(?:^| )Glass Pane$/,
          zF = /^Patterned .+ Glass Pane$/,
          BF = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          oF = /^meta\|arms\|([a-z_]+)$/,
          sF = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };
        const SF = function(FF) {
          const LF = new WeakMap;
          return (yF, EF) => {
            let VF = LF.get(yF);
            return void 0 === VF && (VF = FF(yF, EF), LF.set(yF, VF)), VF
          }
        }((FF => new lF(FF)));
        class lF {
          constructor(FF) {
            this.blockMetadata = FF, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const LF = new Set(Object.keys(FF).map((LF => FF[LF].id)));
            LF.add(0), this.maxBlockId = Math.max(...LF)
          }
          static
          for (FF) {
            return SF(FF)
          }
          getBlockIdMapping(FF, LF) {
            const yF = this.getBlockIdMappingKey(FF, LF);
            let EF = this.blockIdMappings.get(yF);
            return void 0 === EF && PF.includes(FF) && (EF = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, FF, LF), this.blockIdMappings.set(yF, EF)), EF
          }
          turnBlockId(FF, LF, yF) {
            return this.mapBlockId(this.blockMetadata[FF], LF, this.getRotationMapping(LF, yF), yF)
          }
          getBlockIdMappingKey(FF, LF) {
            return `r${FF}|m${Number(LF)}`
          }
          createBlockIdMapping(FF, LF, yF, EF) {
            const VF = new Uint16Array(LF + 1),
              UF = this.getRotationMapping(yF, EF);
            for (const ZF in FF) {
              const LF = FF[ZF];
              VF[LF.id] = this.mapBlockId(LF, yF, UF, EF)
            }
            return VF
          }
          getRotationMapping(FF, LF) {
            const yF = Math.round(FF / 90),
              EF = new Uint8Array(4);
            for (let VF = 0; VF < 4; VF++) EF[VF] = (4 + VF - yF) % 4;
            if (LF) {
              let FF = EF[0];
              EF[0] = EF[1], EF[1] = FF, FF = EF[2], EF[2] = EF[3], EF[3] = FF
            }
            return EF
          }
          mapBlockId(FF, LF, yF, EF) {
            var VF, UF, ZF;
            const {
              blockMetadata: pF
            } = this, uF = Math.round(LF / 90), {
              id: HF,
              meta: NF
            } = FF, {
              rot: rF,
              rootName: AF,
              metaStr: CF
            } = NF;
            let JF;
            const [, GF, eF] = null !== (VF = DF.exec(CF)) && void 0 !== VF ? VF : [], bF = !0 === (null === (UF = pF[AF]) || void 0 === UF ? void 0 : UF.connectedTexture) ? null === (ZF = cF.exec(CF)) || void 0 === ZF ? void 0 : ZF[1] : void 0;
            var vF, QF;
            if (hF.test(AF)) JF = null !== (vF = null === (QF = pF[function(FF, LF, yF, EF) {
              var VF, UF;
              const ZF = null === (VF = oF.exec(LF)) || void 0 === VF ? void 0 : VF[1];
              if (void 0 !== ZF) return `${FF}|meta|arms|${mF(ZF,yF,EF)}`;
              const [, pF = "z", uF] = null !== (UF = BF.exec(LF)) && void 0 !== UF ? UF : [], HF = (Number(EF) + yF) % 2 === 0 ? pF : "x" === pF ? "z" : "x";
              if (zF.test(FF)) return "z" === HF ? FF : `${FF}|meta|x`;
              const NF = null !== uF && void 0 !== uF ? uF : sF[pF],
                rF = "none" === NF ? "" : mF(NF, yF, EF);
              return "z" === HF && rF === sF.z ? FF : `${FF}|meta|${HF}|${""===rF?"none":rF}`
            }(AF, CF, uF, EF)]) || void 0 === QF ? void 0 : QF.id) && void 0 !== vF ? vF : HF;
            else if (void 0 !== bF) {
              var MF, wF;
              JF = null !== (MF = null === (wF = pF[`${AF}|meta|conn|${mF(bF,uF,EF)}`]) || void 0 === wF ? void 0 : wF.id) && void 0 !== MF ? MF : HF
            } else if (void 0 !== GF) {
              var aF, RF;
              JF = null !== (aF = null === (RF = pF[`${AF}|meta|${[IF.split("").filter(((FF,LF)=>GF.split("").some((FF=>{const yF=IF.indexOf(FF);return((EF?3-yF:yF)+uF)%4===LF})))).join(""),eF].filter(Boolean).join("|")}`]) || void 0 === RF ? void 0 : RF.id) && void 0 !== aF ? aF : HF
            } else if (null === rF) JF = HF;
            else {
              var qF, gF, fF;
              const FF = yF[rF - 1] + 1;
              let LF = CF.replace(`rot${rF}`, `rot${FF}`);
              EF && NF.stairsCorner && (LF = LF.replace(/(Left|Right)$/, (FF => "Left" === FF ? "Right" : "Left"))), EF && "Chest" === AF && (LF = LF.replace(/\|(left|right)$/, ((FF, LF) => "left" === LF ? "|right" : "|left"))), EF && "door" === (null === (qF = pF[AF]) || void 0 === qF ? void 0 : qF.model) && (LF = LF.endsWith("|right") ? LF.slice(0, -6) : `${LF}|right`);
              const VF = nF.exec(LF);
              if (EF && null !== VF) {
                const FF = "lrud".split("").filter((FF => VF[2].includes("l" === FF ? "r" : "r" === FF ? "l" : FF)));
                LF = `${VF[1]}|${FF.join("")}`
              }
              const UF = `${AF}|${LF}`;
              if (JF = null !== (gF = null === (fF = pF[UF]) || void 0 === fF ? void 0 : fF.id) && void 0 !== gF ? gF : null, null === JF) {
                const FF = pF[AF];
                JF = FF.rootMetaDesc === UF ? FF.id : HF
              }
            }
            return JF
          }
        }
        var OF = yF(66074),
          jF = yF.n(OF);
        let YF = (FF, LF, yF) => {
            let EF = (2 << Math.log(FF.length - 1) / Math.LN2) - 1,
              VF = -~(1.6 * EF * LF / FF.length);
            return function() {
              let UF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LF,
                ZF = "";
              for (;;) {
                let LF = yF(VF),
                  pF = 0 | VF;
                for (; pF--;)
                  if (ZF += FF[LF[pF] & EF] || "", ZF.length === UF) return ZF
              }
            }
          },
          xF = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var TF = yF(66135),
          iF = yF(66153),
          dF = yF(66214),
          FL = yF(66101);
        let LL = null;
        class yL {
          constructor(FF, LF, yF, UF, ZF, pF, uF, HF) {
            this.biomeSelector = FF, this.noWaterHeightmapGenerator = LF, this.hydrology = yF, this.lakeRadiusNoiseModifier = UF, this.seed = ZF, this.needOutsideWaterDist = uF, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, LL || (LL = new rF.b("scattered lakes", HF ? 4e3 : 500, 6e4)), this.lakes = LL.partition(), this.pointGenerator = new VF.d("oasisLake", this.distApart, !1, !0, `${ZF}oasisLake`, 6, pF), this.lakeRadiusNoiseAmplitude = (0, EF.D)(UF)
          }
          getWaterGenInfo(FF, LF, yF) {
            const VF = this.maxRadius + yF,
              UF = VF * VF;
            let ZF, pF = null,
              uF = 0,
              HF = 0,
              NF = 1e4;
            for (const rF of this.pointGenerator.getPointsAroundPoint(FF, LF)) {
              if ((0, EF.M)(rF, FF, LF) > UF) continue;
              const yF = this.getLakeAtOrigin(rF);
              if (null === yF) continue;
              void 0 === ZF && (ZF = this.lakeRadiusNoiseModifier.getOctaves(FF, LF) + this.lakeRadiusNoiseAmplitude);
              const VF = (0, EF.J)(yF.origin, FF, LF),
                AF = ZF * (yF.radius / this.maxRadius),
                CF = yF.radius - AF,
                JF = VF - CF;
              JF >= NF || (NF = JF, pF = yF, uF = VF, HF = CF)
            }
            return null === pF ? null : {
              distFromWater: uF,
              waterRadius: HF,
              waterHeight: pF.waterHeight,
              waterbedHeight: pF.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(FF) {
            const LF = this.lakes.get(FF[0], FF[1]);
            if (!(0, uF.J)(LF)) return LF.lake;
            const yF = this.buildLake(FF);
            return this.lakes.set(FF[0], FF[1], {
              lake: yF
            }), yF
          }
          buildLake(FF) {
            const LF = this.biomeSelector.generate(FF[0], FF[1]);
            if (!LF[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: yF,
              maxRadius: EF,
              minGapFromHydrologyWater: VF
            } = this, UF = new HF.g(`${FF[0]}|${FF[1]}${this.seed}oasisLake`), ZF = this.hydrology.getHydrologyWaterGenInfo(FF[0], FF[1]), pF = Math.floor(ZF.distFromWater - ZF.waterRadius - VF);
            if (pF < yF) return null;
            const uF = Math.min(yF + Math.floor(UF.next() * (EF - yF + 1)), pF),
              NF = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(FF[0], FF[1], LF) - 7);
            return {
              origin: [FF[0], FF[1]],
              radius: uF,
              waterHeight: NF,
              bedHeight: Math.floor(NF - (4 + .35 * uF))
            }
          }
        }
        class EL {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let VL = null;
        class UL {
          constructor(FF, LF, yF, VF, UF, ZF, pF, uF) {
            this.biomeSelector = FF, this.noWaterHeightmapGenerator = LF, this.needOutsideWaterBodyDist = ZF, this.ty = uF, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, VL || (VL = new rF.b("water cells", pF ? 800 : 60, 6e4)), this.waterBodyInfos = VL.partition();
            const HF = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + ZF + UF;
            this.cellCenterMaxOffset = this.gridSize / 2 - HF, this.seed = yF, this.lakeRadiusNoiseModifier = new EF.j([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${yF}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, EF.D)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new yL(FF, LF, this, this.lakeRadiusNoiseModifier, yF, VF, ZF, pF)
          }
          getInfoNeededForWaterGen(FF, LF) {
            let yF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.ty) return pL(this.needOutsideWaterBodyDist);
            const EF = this.getHydrologyWaterGenInfo(FF, LF);
            if (!yF) return EF;
            const VF = this.scatteredLakes.getWaterGenInfo(FF, LF, this.needOutsideWaterBodyDist);
            return null === VF || ZL(EF) <= ZL(VF) ? EF : VF
          }
          columnMayHaveScatteredLakes(FF, LF, yF) {
            for (const {
                biome: EF
              }
              of FF)
              if (EF.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(LF, yF)
          }
          getDistToScatteredLakeEdge(FF, LF, yF) {
            const EF = this.scatteredLakes.getWaterGenInfo(FF, LF, yF);
            return null === EF ? 1e4 : ZL(EF)
          }
          getHydrologyWaterGenInfo(FF, LF) {
            const yF = [FF, LF],
              VF = this.getWaterInfo(FF, LF, !0);
            let UF = 1e4,
              ZF = 0,
              pF = 0,
              uF = 0,
              HF = 0,
              NF = 0,
              rF = 0;
            if (VF.downhill) {
              const {
                sN: FF,
                fracAlong: LF,
                lineSegmentLength: AF
              } = (0, EF.A)(yF, VF.origin, VF.downhill.origin);
              ZF = Math.floor(FF);
              let CF = VF.incomingFlux;
              if (CF += LF * VF.selfFlux, uF = Math.min(1, CF / this.maxRiverSettings.atFlux), pF = Math.max(1, Math.ceil(uF * this.maxRiverSettings.width)), UF = ZF - pF / 2, NF = VF.originNoWaterHeight + -3, VF.downhill.lakeInfo.hasLake) {
                rF = VF.downhill.lakeInfo.lakeWaterHeight;
                const FF = AF - VF.downhill.lakeInfo.lakeRadius,
                  yF = AF * LF;
                HF = Math.min(1, yF / FF)
              } else rF = VF.downhill.originNoWaterHeight + -3, HF = LF
            }
            for (const AF of VF.uphills) {
              const {
                sN: FF,
                fracAlong: LF,
                lineSegmentLength: CF
              } = (0, EF.A)(yF, AF.origin, VF.origin), JF = Math.floor(FF);
              let GF = AF.incomingFlux;
              GF += LF * AF.selfFlux;
              const eF = Math.min(1, GF / this.maxRiverSettings.atFlux),
                bF = Math.max(1, Math.ceil(eF * this.maxRiverSettings.width)),
                vF = JF - bF / 2;
              if (vF < UF)
                if (UF = vF, ZF = JF, uF = eF, pF = bF, NF = AF.originNoWaterHeight + -3, VF.lakeInfo.hasLake) {
                  rF = VF.lakeInfo.lakeWaterHeight;
                  const FF = CF - VF.lakeInfo.lakeRadius,
                    yF = CF * LF;
                  HF = Math.min(1, yF / FF)
                } else rF = VF.originNoWaterHeight + -3, HF = LF
            }
            if (1e4 !== UF) {
              let yF = 1e4,
                AF = 0;
              if (VF.lakeInfo.hasLake) {
                const UF = VF.lakeInfo;
                let ZF = this.lakeRadiusNoiseModifier.getOctaves(FF, LF);
                ZF += this.lakeRadiusNoiseAmplitude;
                ZF *= UF.lakeRadius / this.lakeSettings.maxRadius, AF = UF.lakeRadius - ZF, yF = (0, EF.J)(VF.origin, FF, LF) - AF
              }
              const CF = Math.floor(rF + (NF - rF) * (1 - HF)),
                JF = CF - (Math.ceil(10 * uF) + 2);
              if (UF < yF) {
                return {
                  distFromWater: ZF,
                  waterRadius: (pF + this.widthOffset) / 2,
                  waterHeight: CF,
                  waterbedHeight: JF,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const yF = (0, EF.J)(VF.origin, FF, LF),
                  UF = VF.lakeInfo;
                return {
                  distFromWater: yF,
                  waterRadius: AF,
                  waterHeight: UF.lakeWaterHeight,
                  waterbedHeight: UF.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return pL(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(FF, LF, yF) {
            const EF = Math.floor(FF / this.gridSize),
              VF = Math.floor(LF / this.gridSize),
              UF = this.getCellInfo(EF, VF);
            if (UF.uphills || this.fillInUphillInfo(EF, VF, UF), UF.downhill || UF.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(UF), UF.lakeInfo.lakeCreationHasBeenAttempted = !0), yF && UF.downhill) {
              const FF = this.getWaterInfo(UF.downhill.origin[0], UF.downhill.origin[1], !1);
              UF.downhill.lakeInfo = FF.lakeInfo
            }
            return UF
          }
          getCellInfo(FF, LF) {
            if (FF === this.lastReadInfo.cellX && LF === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const yF = this.waterBodyInfos.get(FF, LF);
            if (!(0, uF.J)(yF)) return this.lastReadInfo.cellX = FF, this.lastReadInfo.cellZ = LF, this.lastReadInfo.info = yF, yF;
            const EF = this.getCellOrigin(FF, LF),
              VF = this.biomeSelector.generate(EF[0], EF[1]),
              UF = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(EF[0], EF[1], VF),
              ZF = {
                origin: EF,
                originNoWaterHeight: UF,
                downhill: this.getDownhillFromCell(FF, LF, UF),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(EF[0], EF[1]),
                lakeInfo: new EL
              };
            return this.lastReadInfo.cellX = FF, this.lastReadInfo.cellZ = LF, this.lastReadInfo.info = ZF, this.waterBodyInfos.set(FF, LF, ZF), ZF
          }
          fillInUphillInfo(FF, LF, yF) {
            const EF = this.getUphillsFromCell(FF, LF);
            let VF = 0;
            for (const {
                incomingFlux: UF,
                selfFlux: ZF
              }
              of EF) VF += UF + ZF;
            yF.uphills = EF, yF.incomingFlux = VF
          }
          getUphillsFromCell(FF, LF) {
            const yF = [];
            for (let UF = -1; UF <= 1; UF++)
              for (let ZF = -1; ZF <= 1; ZF++) {
                var EF, VF;
                const pF = FF + UF,
                  uF = LF + ZF,
                  HF = Math.abs(UF) + Math.abs(ZF);
                if (2 === HF || 0 === HF) continue;
                const NF = this.getCellInfo(pF, uF);
                (null === (EF = NF.downhill) || void 0 === EF ? void 0 : EF.cell[0]) === FF && (null === (VF = NF.downhill) || void 0 === VF ? void 0 : VF.cell[1]) === LF && (NF.uphills || this.fillInUphillInfo(pF, uF, NF), yF.push({
                  incomingFlux: NF.incomingFlux,
                  selfFlux: NF.selfFlux,
                  origin: NF.origin,
                  originNoWaterHeight: NF.originNoWaterHeight
                }))
              }
            return yF
          }
          getDownhillFromCell(FF, LF, yF) {
            const EF = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new EL
            };
            let VF = -1;
            for (let UF = -1; UF <= 1; UF++)
              for (let ZF = -1; ZF <= 1; ZF++) {
                const pF = FF + UF,
                  uF = LF + ZF,
                  HF = Math.abs(UF) + Math.abs(ZF);
                if (2 === HF || 0 === HF) continue;
                const NF = this.getCellOrigin(pF, uF),
                  rF = this.biomeSelector.generate(NF[0], NF[1]),
                  AF = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(NF[0], NF[1], rF),
                  CF = yF - AF;
                CF > 0 && CF > VF && (VF = CF, EF.cell[0] = pF, EF.cell[1] = uF, EF.origin = NF, EF.originNoWaterHeight = AF)
              }
            return -1 !== VF ? EF : null
          }
          getCellOrigin(FF, LF) {
            const yF = FF * this.gridSize + this.gridSize / 2,
              EF = LF * this.gridSize + this.gridSize / 2,
              VF = new HF.g(`${FF}${LF}${this.seed}riverCell`);
            return [yF + Math.floor(VF.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), EF + Math.floor(VF.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(FF) {
            const LF = FF.lakeInfo,
              yF = FF.incomingFlux + FF.selfFlux;
            if (yF < this.lakeSettings.noLakeFluxCutoff) return;
            LF.hasLake = !0;
            const EF = yF / this.lakeSettings.maxRadiusAtFlux,
              VF = this.lakeSettings.minRadius + Math.ceil(EF * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            LF.lakeRadius = VF, LF.lakeWaterHeight = Math.floor(FF.originNoWaterHeight - 7);
            const UF = 4 + .35 * VF;
            LF.lakeBedHeight = Math.floor(LF.lakeWaterHeight - UF)
          }
          getRainfall(FF, LF) {
            return 100
          }
        }

        function ZL(FF) {
          let {
            distFromWater: LF,
            waterRadius: yF
          } = FF;
          return LF - yF
        }

        function pL(FF) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: FF
          }
        }

        function uL(FF) {
          return "number" === typeof FF ? FF : null
        }

        function HL(FF) {
          for (const LF in FF)
            if (null === uL(FF[LF])) return null;
          return FF
        }

        function NL(FF) {
          if (!(FF instanceof EF.j) || FF.getOctaves !== EF.j.prototype.getOctaves) return null;
          const LF = [],
            yF = [],
            VF = [],
            UF = FF.customOctaves;
          for (let EF = 0; EF < UF.length; EF++) {
            const ZF = uL(UF[EF].amplitude),
              pF = uL(UF[EF].frequency);
            if (null === ZF || null === pF) return null;
            LF.push(`${FF.seed}${EF}`), yF.push(ZF), VF.push(pF)
          }
          return {
            seeds: LF,
            amplitudes: yF,
            frequencies: VF
          }
        }

        function rL(FF) {
          if (FF.constructor !== VF.d || FF.useJitteredGrid || null !== FF.variableDensitySettings || !FF.useKthClosestPoint || "string" !== typeof FF.seed) return null;
          const LF = uL(FF.gridSize - (FF.customCellGap || FF.minDist)),
            yF = uL(FF.gridSize),
            EF = uL(FF.minDist);
          return null === LF || null === yF || null === EF ? null : {
            seed: FF.seed,
            gridSize: yF,
            minDistance: EF,
            shapeSize: LF
          }
        }

        function AL(FF) {
          if (FF.carveGround !== iF.m.prototype.carveGround) return null;
          let LF = null;
          if (FF.getHeightmapVal === iF.m.prototype.getHeightmapVal) {
            const yF = NL(FF._heightmapSimplex);
            LF = null === yF ? null : {
              kind: "octaves",
              octaves: yF
            }
          } else if (FF instanceof iF.mb && FF.getHeightmapVal === iF.mb.prototype.getHeightmapVal) {
            const yF = uL(FF.ridgedNoiseAmplitude),
              EF = NL(FF.ridgedNoiseOctave1),
              VF = NL(FF.ridgedNoiseOctave2),
              UF = NL(FF.nonRidgedNoise);
            null !== yF && null !== EF && null !== VF && null !== UF && (LF = {
              kind: "snowyMountains",
              ridgedAmplitude: yF,
              ridged1: EF,
              ridged2: VF,
              nonRidged: UF
            })
          }
          const yF = uL(FF.offsettedHeight),
            EF = uL(FF.minDistanceFromOrigin),
            VF = uL(FF.waterKept);
          return null === LF || null === yF || null === EF || null === VF ? null : {
            height: LF,
            offsettedHeight: yF,
            hasScatteredLakes: Boolean(FF.hasScatteredLakes),
            minDistanceFromOrigin: EF,
            waterKept: VF
          }
        }

        function CL(FF) {
          const {
            biomeSelector: LF,
            noWaterHeightmapGenerator: yF,
            waterBodyGenerator: EF
          } = FF;
          if (32 !== FF.qr || LF.constructor !== dF.d || 32 !== LF.qr || yF.getNoWaterHeightmapVal !== FL.f.prototype.getNoWaterHeightmapVal || "string" !== typeof LF.seed) return null;
          const VF = [],
            UF = [],
            ZF = [],
            pF = LF.jy;
          for (let eF = 0; eF < pF.length; eF++) {
            const {
              biome: FF,
              altBiome: yF,
              iy: EF,
              stoneFrequencies: uF
            } = pF[eF];
            let HF = VF.indexOf(FF);
            if (-1 === HF) {
              const LF = AL(FF);
              if (null === LF) return null;
              HF = VF.length, VF.push(FF), UF.push(LF)
            }
            let NF = -1;
            if (null !== yF && (NF = pF.findIndex((FF => FF.biome === yF)), -1 === NF)) return null;
            const rF = uL(LF.biomeFrequencies[eF]),
              AF = uL(pF[eF].stonesTotalFrequency),
              CF = EF.map((FF => {
                let {
                  stoneId: LF
                } = FF;
                return uL(LF)
              })),
              JF = uF.map(uL);
            if (null === rF || null === AF || CF.length !== JF.length || [...CF, ...JF].some((FF => null === FF))) return null;
            ZF.push({
              biome: HF,
              frequency: rF,
              altEntry: NF,
              stoneIds: CF,
              stoneFrequencies: JF,
              stonesTotalFrequency: AF
            })
          }
          const uF = rL(LF.biomePointGen),
            HF = NL(LF.biomeOffsetSimplex),
            NF = NL(yF.globalHeightmap),
            rF = NL(FF.heightmapPerturb),
            AF = function(FF) {
              const LF = NL(FF.lakeRadiusNoiseModifier),
                yF = HL({
                  gridSize: FF.gridSize,
                  cellCenterMaxOffset: FF.cellCenterMaxOffset,
                  riverMaxWidth: FF.maxRiverSettings.width,
                  riverMaxWidthAtFlux: FF.maxRiverSettings.atFlux,
                  lakeMinRadius: FF.lakeSettings.minRadius,
                  lakeMaxRadius: FF.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: FF.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: FF.lakeSettings.noLakeFluxCutoff,
                  widthOffset: FF.widthOffset,
                  needOutsideWaterDist: FF.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: FF.lakeRadiusNoiseAmplitude
                });
              if (FF.constructor !== UL || null === LF || "string" !== typeof FF.seed || null === yF) return null;
              const {
                lakeRadiusNoiseAmplitude: EF,
                ...VF
              } = yF;
              return {
                seed: FF.seed,
                ...VF,
                lakeRadiusNoise: LF,
                lakeRadiusNoiseAmplitude: EF
              }
            }(EF),
            CF = function(FF) {
              const LF = rL(FF.pointGenerator),
                yF = NL(FF.lakeRadiusNoiseModifier),
                EF = HL({
                  minRadius: FF.minRadius,
                  maxRadius: FF.maxRadius,
                  minGapFromHydrologyWater: FF.minGapFromHydrologyWater,
                  needOutsideWaterDist: FF.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: FF.lakeRadiusNoiseAmplitude
                });
              if (FF.constructor !== yL || null === LF || null === yF || "string" !== typeof FF.seed || null === EF) return null;
              const {
                lakeRadiusNoiseAmplitude: VF,
                ...UF
              } = EF;
              return {
                seed: FF.seed,
                points: LF,
                ...UF,
                lakeRadiusNoise: yF,
                lakeRadiusNoiseAmplitude: VF
              }
            }(EF.scatteredLakes),
            JF = uL(LF.biomesTotalFrequency),
            GF = uL(LF.biomeOffsetBound);
          return null === uF || null === HF || null === NF || null === rF || null === AF || null === CF || null === JF || null === GF ? null : {
            seed: LF.seed,
            jy: UF,
            entries: ZF,
            biomesTotalFrequency: JF,
            biomePoints: uF,
            biomeOffset: HF,
            biomeOffsetBound: GF,
            globalOffset: NF,
            perturb: rF,
            ty: Boolean(EF.ty),
            water: AF,
            scatteredLakes: CF
          }
        }
        const JL = [0, -1, 0],
          GL = [0, 1, 0],
          eL = [-1, 0, 0],
          bL = [1, 0, 0],
          vL = [0, 0, -1],
          QL = [0, 0, 1];

        function ML(FF, LF) {
          const {
            my: yF,
            Sy: EF,
            shallowClusterY: VF,
            deepClusterY: UF
          } = FF;
          if (void 0 === EF || void 0 === VF || void 0 === UF) return yF;
          return yF + (EF - yF) * Math.max(0, Math.min(1, (VF - LF) / (VF - UF)))
        }

        function wL(FF, LF, yF) {
          const EF = [];
          return yF.Dy && EF.push({
            offset: JL,
            Hp: FF[LF].id
          }), yF.Wy && EF.push({
            offset: eL,
            Hp: FF[`${LF}|meta|rot2|side`].id
          }, {
            offset: bL,
            Hp: FF[`${LF}|meta|rot4|side`].id
          }, {
            offset: vL,
            Hp: FF[`${LF}|meta|rot1|side`].id
          }, {
            offset: QL,
            Hp: FF[`${LF}|meta|rot3|side`].id
          }), yF.Ky && EF.push({
            offset: GL,
            Hp: FF[`${LF}|meta|rot1|top`].id
          }), EF
        }

        function aL(FF, LF) {
          return null === LF ? function(FF) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: wL(FF, "Crystal", {
                Dy: !0,
                Wy: !0,
                Ky: !0
              }),
              clusterBoxSize: 4,
              hy: .8,
              zy: 0,
              my: .12,
              Sy: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: wL(FF, "Glowing Mushroom", {
                Dy: !0,
                Wy: !0,
                Ky: !1
              }),
              clusterBoxSize: 4,
              hy: .7,
              zy: 2,
              my: .58
            }]
          }(FF) : LF.map((LF => function(FF, LF) {
            const yF = LF.By;
            return {
              seedPrefix: LF.blockName,
              anchorOptions: wL(FF, LF.blockName, {
                Dy: LF.Dy,
                Wy: LF.Wy,
                Ky: LF.Ky
              }),
              clusterBoxSize: 4,
              hy: LF.hy,
              zy: LF.zy,
              my: LF.my,
              Sy: null === yF || void 0 === yF ? void 0 : yF.Sy,
              shallowClusterY: null === yF || void 0 === yF ? void 0 : yF.ly,
              deepClusterY: null === yF || void 0 === yF ? void 0 : yF.Oy
            }
          }(FF, LF)))
        }

        function RL(FF, LF, yF, EF, VF) {
          for (let pF = 0; pF < yF.numCaveTypes; pF++) {
            if (EF && 0 !== yF.caveTypeToBlockIds[pF]) continue;
            const uF = yF.getOrGenerate(FF, LF, pF, UF.e.FloorY);
            if (uF === ZF.l) continue;
            gL(VF, uF, yF.getOrGenerate(FF, LF, pF, UF.e.CeilingY))
          }
        }

        function qL(FF, LF, yF, EF) {
          const VF = [];
          return RL(FF, LF, yF, EF, VF), VF
        }

        function gL(FF, LF, yF) {
          let EF = 0;
          for (; EF < FF.length;) {
            const VF = FF[EF];
            if (LF > VF.ceilingY) break;
            yF < VF.floorY ? EF++ : (LF = Math.min(VF.floorY, LF), yF = Math.max(VF.ceilingY, yF), FF.splice(EF, 1))
          }
          FF.splice(EF, 0, {
            floorY: LF,
            ceilingY: yF
          })
        }
        class fL {
          constructor(FF) {
            this.caveHeightmapVals = FF
          }
          generate(FF, LF) {
            return qL(FF, LF, this.caveHeightmapVals, !1)
          }
        }
        class tL {
          constructor(FF, LF, yF, EF) {
            this.caveHeightmapVals = FF, this.heightmapVals = LF, this.surfaceMargin = yF, this.minCaveHeight = EF
          }
          generate(FF, LF) {
            const yF = qL(FF, LF, this.caveHeightmapVals, !0);
            if (0 === yF.length) return yF;
            const EF = this.heightmapVals.getOrGenerate(FF, LF, UF.i.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: VF
              } = this,
              ZF = [];
            for (const UF of yF) {
              const FF = Math.min(UF.ceilingY, EF);
              FF - UF.floorY + 1 < VF || ZF.push(FF === UF.ceilingY ? UF : {
                floorY: UF.floorY,
                ceilingY: FF
              })
            }
            return ZF
          }
        }
        class XL {
          constructor(FF, LF, yF, VF) {
            this.heightmapVals = FF, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new EF.q(new fL(LF)), this.decoratableCavesCache = new EF.q(new tL(LF, FF, yF, VF))
          }
          getAllCaves(FF, LF) {
            return this.allCavesCache.getOrGenerate(FF, LF)
          }
          getGroundHeight(FF, LF) {
            return this.heightmapVals.getOrGenerate(FF, LF, UF.i.GroundHeight)
          }
          getDecoratableCaves(FF, LF) {
            return this.decoratableCavesCache.getOrGenerate(FF, LF)
          }
        }

        function kL(FF, LF, yF, EF) {
          if (LF > EF.getGroundHeight(FF, yF)) return !1;
          const VF = EF.getAllCaves(FF, yF);
          for (const UF of VF)
            if (LF >= UF.floorY && LF <= UF.ceilingY) return !1;
          return !0
        }

        function PL(FF, LF, yF, EF, VF, UF) {
          let ZF = null;
          const pF = [];
          for (const uF of EF) {
            kL(FF + uF.offset[0], LF + uF.offset[1], yF + uF.offset[2], UF) && (uF.offset === JL ? ZF = uF : pF.push(uF))
          }
          return null !== ZF ? ZF : 0 === pF.length ? null : pF[Math.floor(VF * pF.length)]
        }
        class nL {
          constructor(FF, LF, yF) {
            let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.qr = LF, this.seed = yF, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const UF = aL(FF, EF);
            let ZF = 0,
              pF = 0;
            for (const VF of UF) {
              var uF;
              if (!Number.isInteger(VF.clusterBoxSize) || VF.clusterBoxSize < 2 || VF.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${VF.seedPrefix}" has invalid clusterBoxSize (${VF.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const FF = VF.clusterBoxSize >> 1;
              FF > ZF && (ZF = FF), pF += Math.max(VF.my, null !== (uF = VF.Sy) && void 0 !== uF ? uF : VF.my)
            }
            if (pF > 1) throw new Error(`Cave decoration cluster chances sum to ${pF} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new VF.d("caveDeco", 10, !1, !0, yF, 4, LF, null, !0), this.pointsGen.assertReachableFromChunkCentre(LF, ZF), this.configs = UF, this.maxHalfBox = ZF
          }
          getDecorationsForChunkColumn(FF, LF, yF, EF) {
            const VF = [],
              UF = this.qr,
              ZF = FF + UF,
              pF = LF + UF,
              uF = new XL(yF, EF, 4, 3),
              HF = FF + (UF >> 1),
              NF = LF + (UF >> 1),
              rF = this.pointsGen.getPointsAroundPoint(HF, NF),
              AF = this.maxHalfBox;
            for (const CF of rF) {
              const yF = CF[0],
                EF = CF[1];
              yF + AF <= FF || yF - AF >= ZF || EF + AF <= LF || EF - AF >= pF || this.collectClusterPlacements(yF, EF, FF, ZF, LF, pF, uF, VF)
            }
            return VF
          }
          static addCaveDecorationsToChunk(FF, LF, yF, EF, VF, UF) {
            const ZF = yF + VF;
            for (const pF of UF) pF.y >= yF && pF.y < ZF && FF.set(pF.x - LF, pF.y - yF, pF.z - EF, pF.Hp)
          }
          collectClusterPlacements(FF, LF, yF, EF, VF, UF, ZF, pF) {
            const uF = ZF.getDecoratableCaves(FF, LF);
            if (0 === uF.length) return;
            const NF = new HF.g(`${this.seed}|${FF}|${LF}|cluster`),
              rF = NF.next(),
              AF = NF.next(),
              CF = NF.next(),
              JF = uF[Math.floor(rF * uF.length)],
              GF = JF.floorY + Math.floor(AF * (JF.ceilingY - JF.floorY + 1));
            let eF = 0,
              bF = null;
            for (const HF of this.configs)
              if (eF += ML(HF, GF), CF < eF) {
                bF = HF;
                break
              } if (null === bF) return;
            const vF = [];
            if (this.scatterClusterCells(FF, GF, LF, bF, ZF, NF, vF), !(vF.length < bF.zy))
              for (const HF of vF) HF.x >= yF && HF.x < EF && HF.z >= VF && HF.z < UF && pF.push(HF)
          }
          scatterClusterCells(FF, LF, yF, EF, VF, UF, ZF) {
            const {
              clusterBoxSize: pF,
              hy: uF,
              anchorOptions: HF
            } = EF, NF = pF >> 1, rF = FF - NF, AF = LF - NF, CF = yF - NF;
            for (let JF = 0; JF < NF; JF++)
              for (let FF = 0; FF < NF; FF++)
                for (let LF = 0; LF < NF; LF++) {
                  const yF = UF.next(),
                    EF = UF.next(),
                    pF = UF.next();
                  if (yF >= uF) continue;
                  const NF = Math.floor(8 * EF),
                    GF = rF + 2 * JF + (1 & NF),
                    eF = AF + 2 * FF + (NF >> 1 & 1),
                    bF = CF + 2 * LF + (NF >> 2 & 1);
                  if (!IL(GF, eF, bF, VF)) continue;
                  const vF = PL(GF, eF, bF, HF, pF, VF);
                  null !== vF && ZF.push({
                    x: GF,
                    y: eF,
                    z: bF,
                    Hp: vF.Hp
                  })
                }
          }
        }

        function IL(FF, LF, yF, EF) {
          const VF = EF.getDecoratableCaves(FF, yF);
          for (const UF of VF)
            if (LF >= UF.floorY && LF <= UF.ceilingY) return !0;
          return !1
        }
        var DL = yF(66158);
        const WL = [{
          blockName: "Moonstone Ore",
          radius: 2,
          EE: 40,
          Ry: -85,
          qy: -85,
          VE: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          EE: 13,
          Ry: -100,
          qy: -85,
          VE: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          EE: 10,
          Ry: -100,
          qy: -75,
          VE: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          EE: 5,
          Ry: -80,
          qy: 15,
          VE: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          EE: 4,
          Ry: -60,
          qy: 40,
          VE: .5
        }];
        class KL {
          constructor(FF, LF, yF, EF) {
            this.seed = LF, this.qr = yF, this.LE = void 0, this.LE = EF.map((EF => {
              const UF = new VF.d("ore", EF.EE, !1, !0, `${LF}${EF.blockName}`, 20, yF, null, !0);
              return UF.assertReachableFromChunkCentre(yF, EF.radius), {
                Hp: (0, uF.F)(EF.blockName, FF),
                radius: EF.radius,
                EE: EF.EE,
                Ry: EF.Ry,
                qy: EF.qy,
                VE: EF.VE,
                pointGenerator: UF
              }
            }))
          }
          getOreBlocksForChunk(FF, LF) {
            const yF = [],
              VF = new HF.g(`${FF}${LF}${this.seed}oreExists`);
            for (const UF of this.LE) {
              const ZF = UF.pointGenerator.getPointsAroundPoint(FF + this.qr / 2, LF + this.qr / 2),
                pF = FF + this.qr + UF.radius,
                uF = FF - UF.radius - 1,
                NF = LF + this.qr + UF.radius,
                rF = LF - UF.radius - 1;
              for (const AF of ZF) {
                if (AF[0] >= pF || AF[0] <= uF || AF[1] >= NF || AF[1] <= rF) continue;
                const ZF = new HF.g(`${AF[0]}${AF[1]}${this.seed}ore`),
                  CF = Math.floor(ZF.next() * (UF.qy + 1 - UF.Ry)) + UF.Ry,
                  JF = Math.max(FF, AF[0] - UF.radius),
                  GF = Math.min(FF + this.qr - 1, AF[0] + UF.radius),
                  eF = Math.max(LF, AF[1] - UF.radius),
                  bF = Math.min(LF + this.qr - 1, AF[1] + UF.radius);
                for (let FF = JF; FF <= GF; FF++)
                  for (let LF = eF; LF <= bF; LF++) {
                    (0, EF.F)(AF, FF, LF) > UF.radius || (VF.next() >= UF.VE || yF.push(FF, CF, LF, UF.Hp))
                  }
              }
            }
            return new Int32Array(yF)
          }
          addOresToChunk(FF, LF, yF, EF, VF, ZF, pF) {
            const uF = yF + this.qr,
              HF = pF.length;
            for (let NF = 0; NF < HF; NF += 4) {
              const HF = pF[NF + 1];
              if (HF < yF || HF >= uF) continue;
              const rF = pF[NF],
                AF = pF[NF + 2];
              if (HF < ZF.get(rF, AF, UF.i.GroundHeight) - VF) {
                const VF = pF[NF + 3];
                FF.set(rF - LF, HF - yF, AF - EF, VF)
              }
            }
          }
        }
        class cL {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(FF, LF, yF, EF) {
            return this.blocks.push(FF, this.startY + LF, yF, EF), EF
          }
        }
        class mL {
          constructor(FF, LF, yF, EF) {
            this.qr = FF, this.biomeSelector = LF, this.seed = yF, this.random = new HF.g(""), this.lilyPadId = void 0, this.lilyPadId = EF["Lily Pad"].id
          }
          getInfoForChunkColumn(FF, LF, yF, EF, VF, pF) {
            const uF = [],
              HF = [],
              NF = [],
              rF = new cL;
            let AF = 1 / 0,
              CF = -1 / 0,
              JF = !1;
            for (let GF = FF; GF < FF + this.qr; GF++)
              for (let eF = LF; eF < LF + this.qr; eF++) {
                const bF = this.biomeSelector.getBiomeFromId(VF.biomeIds.get(GF, eF)),
                  QF = yF.getOrGenerate(GF, eF, UF.i.GroundHeight),
                  MF = yF.getOrGenerate(GF, eF, UF.i.WaterHeight);
                AF = Math.min(AF, QF), CF = Math.max(CF, QF);
                const wF = GF - FF,
                  aF = eF - LF;
                if (MF !== ZF.n) {
                  JF = !0, QF < MF && uF.push(wF, aF, QF + 1, MF, bF.topwaterBlockType), bF.hasScatteredLakes && 1 === yF.getOrGenerate(GF, eF, UF.i.IsLake) && (this.random.reseed(`${GF}|${eF}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(GF, eF, yF) && NF.push(wF, MF + 1, aF, this.lilyPadId));
                  continue
                }
                let RF = bF.floraGenerator;
                if (bF.hasScatteredLakes && this.isBesideLake(GF, eF, yF) && (this.random.reseed(`${GF}|${eF}|${this.seed}oasisShore`), this.random.next() < .85 && (HF.push(wF, QF, aF), RF = this.biomeSelector.baseBiome.floraGenerator)), !vF.isInCave(GF, QF, eF, EF) && !TF.c.isWithinFixedPointPrefab(GF, eF, pF))
                  for (let yF = QF + 1; yF <= QF + bF.maxFloraHeight; yF += this.qr) rF.startY = yF, RF.addBiomeFloraToColumn(rF, FF, LF, GF, yF, eF, QF)
              }
            return {
              minTerrainHeight: AF,
              maxTerrainHeight: CF,
              hasWater: JF,
              water: new Int32Array(uF),
              banks: new Int32Array(HF),
              flora: new Int32Array(rF.blocks),
              lilyPads: new Int32Array(NF)
            }
          }
          isInsideWater(FF, LF, yF) {
            return yF.getOrGenerate(FF + 1, LF, UF.i.WaterHeight) !== ZF.n && yF.getOrGenerate(FF - 1, LF, UF.i.WaterHeight) !== ZF.n && yF.getOrGenerate(FF, LF + 1, UF.i.WaterHeight) !== ZF.n && yF.getOrGenerate(FF, LF - 1, UF.i.WaterHeight) !== ZF.n
          }
          isBesideLake(FF, LF, yF) {
            return this.isLakeWater(FF + 1, LF, yF) || this.isLakeWater(FF - 1, LF, yF) || this.isLakeWater(FF, LF + 1, yF) || this.isLakeWater(FF, LF - 1, yF)
          }
          isLakeWater(FF, LF, yF) {
            return yF.getOrGenerate(FF, LF, UF.i.WaterHeight) !== ZF.n && 1 === yF.getOrGenerate(FF, LF, UF.i.IsLake)
          }
        }
        const hL = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function zL(FF, LF, yF) {
          return "object" === typeof FF && null !== FF && FF.constructor === LF && yF.every((yF => FF[yF] === LF.prototype[yF]))
        }

        function BL(FF) {
          return 0 | FF
        }

        function oL(FF) {
          const LF = [];
          for (const yF of FF) {
            const FF = uL(yF);
            if (null === FF) return null;
            LF.push(FF)
          }
          return LF
        }

        function sL(FF) {
          if (!zL(FF, VF.d, hL)) return null;
          const LF = FF,
            yF = uL(LF.gridSize),
            EF = uL(LF.minDist);
          return LF.useJitteredGrid && LF.useKthClosestPoint && "string" === typeof LF.seed && null !== yF && null !== EF ? {
            seed: LF.seed,
            gridSize: yF,
            minDistance: EF
          } : null
        }

        function SL(FF) {
          const LF = [];
          for (const rF of FF.anchorOptions) {
            const FF = oL([rF.offset[0], rF.offset[1], rF.offset[2], rF.Hp]);
            if (null === FF) return null;
            const [yF, EF, VF, UF] = FF;
            LF.push({
              offset: [yF, EF, VF],
              Hp: UF,
              below: rF.offset === JL
            })
          }
          const yF = oL([FF.clusterBoxSize, FF.hy, FF.zy, FF.my]);
          if (null === yF) return null;
          const [EF, VF, UF, ZF] = yF, {
            Sy: pF,
            shallowClusterY: uF,
            deepClusterY: HF
          } = FF;
          let NF = null;
          if (void 0 !== pF && void 0 !== uF && void 0 !== HF) {
            const FF = oL([pF, uF, HF]);
            if (null === FF) return null;
            NF = [FF[0], FF[1], FF[2]]
          }
          return {
            anchors: LF,
            clusterBoxSize: EF,
            hy: VF,
            zy: UF,
            my: ZF,
            ramp: NF
          }
        }

        function lL(FF) {
          if (!zL(FF, DL.c, ["addBiomeFloraToColumn"])) return null;
          const LF = FF,
            yF = oL([LF.grassChance, LF.tallGrassChance, LF.cornChance, LF.spectralGrassChance, LF.pineGrassChance, LF.pineFernChance, LF.jungleTallGrassChance, LF.catnipChance, LF.autumnFernChance]),
            EF = oL([LF.cactusChance, LF.maxCactusHeight]),
            UF = function(FF) {
              const LF = uL(FF.totalFlowerPatchChance);
              if (null === LF) return;
              if (!FF.doFlowerGen || !(LF > 0)) return null;
              const yF = FF.flowerPatchPointGen,
                EF = zL(yF, VF.d, hL) ? rL(yF) : null,
                UF = uL(FF.maxPatchRadius);
              if (null === EF || null === UF || !Array.isArray(FF.flowerInfos)) return;
              const ZF = [];
              for (const VF of FF.flowerInfos) {
                var pF, uF;
                const LF = oL([null === VF || void 0 === VF ? void 0 : VF.patchChance, null === VF || void 0 === VF ? void 0 : VF.insidePatchSpawnChance, null === VF || void 0 === VF ? void 0 : VF.patchRadius]),
                  yF = uL(null === (pF = FF.blockMetadata) || void 0 === pF || null === (uF = pF[null === VF || void 0 === VF ? void 0 : VF.flower]) || void 0 === uF ? void 0 : uF.id);
                if (null === LF || null === yF) return;
                const [EF, UF, HF] = LF;
                ZF.push({
                  patchChance: EF,
                  insidePatchSpawnChance: UF,
                  patchRadius: HF,
                  Hp: BL(yF)
                })
              }
              return {
                points: EF,
                flowers: ZF,
                maxPatchRadius: UF,
                totalPatchChance: LF
              }
            }(LF);
          if (32 !== LF.qr || "string" !== typeof LF.seed || null === yF || null === EF || void 0 === UF) return null;
          const ZF = [LF.grassId, LF.tallGrassId, LF.tallGrassTopId, LF.cornSeedsId, LF.cornPlantId, LF.spectralGrassId, LF.pineGrassId, LF.pineFernId, LF.jungleTallGrassId, LF.jungleTallGrassTopId, LF.catnipId, LF.autumnFernId, LF.cactusId, LF.fatCactusId].map(BL);
          return {
            seed: LF.seed,
            chances: yF,
            ids: ZF,
            cactusChance: EF[0],
            maxCactusHeight: EF[1],
            flowers: UF
          }
        }

        function OL(FF) {
          const {
            biomeSelector: LF,
            surfaceGenerator: yF,
            caveDecorationGenerator: EF,
            chunkFiller: VF
          } = FF, UF = VF.oreGenerator;
          if (32 !== FF.qr || !zL(LF, dF.d, ["getBiomeFromId"]) || !zL(yF, mL, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || 32 !== yF.qr || yF.biomeSelector !== LF || "string" !== typeof yF.seed || UF.seed !== yF.seed || EF.seed !== yF.seed) return null;
          const ZF = function(FF) {
              if (!zL(FF, KL, ["getOreBlocksForChunk"]) || 32 !== FF.qr) return null;
              const LF = [];
              for (const yF of FF.LE) {
                const FF = sL(yF.pointGenerator),
                  EF = oL([yF.radius, yF.Ry, yF.qy, yF.VE]);
                if (null === FF || null === EF) return null;
                const [VF, UF, ZF, pF] = EF;
                LF.push({
                  Hp: BL(yF.Hp),
                  radius: VF,
                  Ry: UF,
                  qy: ZF,
                  VE: pF,
                  points: FF
                })
              }
              return LF
            }(UF),
            pF = function(FF, LF) {
              if (!zL(FF, nL, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || 32 !== FF.qr) return null;
              const yF = sL(FF.pointsGen),
                EF = uL(FF.maxHalfBox),
                {
                  numCaveTypes: VF,
                  caveTypeToBlockId: UF
                } = LF.caveMetadataForChunkCache;
              if (null === yF || null === EF || 16 !== VF) return null;
              const ZF = [];
              for (const uF of FF.configs) {
                const FF = SL(uF);
                if (null === FF) return null;
                ZF.push(FF)
              }
              const pF = [];
              for (let uF = 0; uF < 16; uF++) pF.push(0 === UF[uF]);
              return {
                points: yF,
                configs: ZF,
                maxHalfBox: EF,
                air: pF
              }
            }(EF, FF.caveGenerator);
          if (null === ZF || null === pF) return null;
          const uF = [],
            HF = [],
            NF = FF => {
              let LF = uF.indexOf(FF);
              if (-1 === LF) {
                const yF = lL(FF);
                if (null === yF) return -1;
                LF = uF.length, uF.push(FF), HF.push(yF)
              }
              return LF
            },
            rF = [];
          for (const {
              biome: CF
            }
            of LF.jy) {
            const FF = NF(CF.floraGenerator),
              LF = uL(CF.maxFloraHeight);
            if (CF.oreGenerator !== UF || -1 === FF || null === LF) return null;
            rF.push({
              topwaterBlock: BL(CF.topwaterBlockType),
              hasScatteredLakes: Boolean(CF.hasScatteredLakes),
              maxFloraHeight: LF,
              flora: FF
            })
          }
          const AF = NF(LF.baseBiome.floraGenerator);
          return -1 === AF ? null : {
            seed: yF.seed,
            LE: ZF,
            ny: pF,
            floras: HF,
            jy: rF,
            baseFlora: AF,
            lilyPadId: BL(yF.lilyPadId)
          }
        }
        const jL = [0, 90, 180, 270];

        function YL(FF) {
          var LF;
          return null === FF ? null : null !== (LF = uL(FF)) && void 0 !== LF ? LF : void 0
        }

        function xL(FF) {
          if (!zL(FF, HF.f, ["sample"])) return null;
          const LF = FF.distribution;
          if (!Array.isArray(LF) || 0 === LF.length) return null;
          const yF = [],
            EF = [];
          for (const VF of LF) {
            const FF = uL(VF.cumulativeProbability);
            if (null === FF) return null;
            yF.push(FF), EF.push(VF.value)
          }
          return {
            spec: {
              cumulative: yF
            },
            values: EF
          }
        }

        function TL(FF, LF) {
          if (!Array.isArray(FF)) return null;
          const yF = [];
          for (const EF of FF) {
            const FF = uL(EF.localX),
              VF = uL(EF.localY),
              UF = uL(EF.localZ),
              ZF = xL(EF[LF]);
            if (null === FF || null === VF || null === UF || null === ZF) return null;
            yF.push({
              local: [FF, VF, UF],
              sN: ZF.spec
            })
          }
          return yF
        }

        function iL(FF, LF) {
          if (null === FF) return null;
          if ("object" !== typeof FF || void 0 === FF) return;
          const {
            density: yF,
            distribution: EF
          } = FF, VF = uL(yF), UF = xL(EF);
          if (null === VF || null === UF) return;
          const ZF = [];
          for (const pF of UF.values) {
            const FF = null === pF ? -1 : LF(pF);
            if (-2 === FF) return;
            ZF.push(FF)
          }
          return {
            density: VF,
            sN: UF.spec,
            prefabs: ZF
          }
        }

        function dL(FF) {
          var LF, yF, EF;
          const {
            biomeSelector: ZF,
            treeGenerator: pF,
            prefabGenerator: HF
          } = FF, NF = HF, rF = pF;
          if (32 !== FF.qr || 32 !== NF.qr || !zL(FF, NE, ["getDistToLakeEdge"]) || !zL(FF.waterBodyGenerator, UL, ["getDistToScatteredLakeEdge"]) || !zL(HF, Dy, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !zL(ZF, dF.d, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof NF.seed) return null;
          const CF = NF.seed,
            JF = uL(NF.prefabRadius),
            GF = xL(Zy),
            eF = xL(py);
          if (null === JF || null === GF || null === eF || !GF.values.every((FF => jL.includes(FF))) || !eF.values.every((FF => "boolean" === typeof FF))) return null;
          const bF = [],
            vF = NF.prefabCentrePointGeneratorPerDensityPerType;
          for (const VF in vF) {
            const FF = vF[VF];
            for (const LF in FF) {
              const yF = FF[LF];
              if (null === yF) continue;
              const EF = sL(yF);
              if (null === EF) return null;
              bF.push({
                prefabType: Number(VF),
                density: Number(LF),
                points: EF
              })
            }
          }
          const QF = [],
            MF = [],
            wF = FF => {
              let LF = QF.indexOf(FF);
              if (-1 === LF) {
                const yF = "object" === typeof FF && null !== FF ? function(FF) {
                  const LF = [uL(FF.dimensionX), uL(FF.dimensionY), uL(FF.dimensionZ)],
                    yF = uL(FF.groundingRadius),
                    EF = uL(FF.yOffset),
                    VF = uL(FF.clearingRadiusSquared);
                  if (LF.includes(null) || null === yF || null === EF || null === VF) return null;
                  const UF = "centre" === FF.groundingPoints,
                    ZF = [];
                  if (!UF) {
                    if (!Array.isArray(FF.groundingPoints)) return null;
                    for (const LF of FF.groundingPoints) {
                      const FF = uL(LF.localX),
                        yF = uL(LF.localZ);
                      if (null === FF || null === yF) return null;
                      ZF.push([FF, yF])
                    }
                  }
                  const pF = FF.undergroundYInterval;
                  let uF = null;
                  if (null !== pF) {
                    if ("object" !== typeof pF || void 0 === pF) return null;
                    const {
                      Ry: FF,
                      qy: LF
                    } = pF, yF = uL(FF), EF = uL(LF);
                    if (null === yF || null === EF) return null;
                    uF = [yF, EF]
                  }
                  const HF = TL(FF.chestLocations, "qualityDistribution"),
                    NF = TL(FF.spawnerBlockLocations, "mobTypeDistribution");
                  return null === HF || null === NF ? null : {
                    dims: LF,
                    centreGrounding: UF,
                    groundingPoints: ZF,
                    groundingRadius: yF,
                    underground: uF,
                    yOffset: EF,
                    transformations: Boolean(FF.transformationsEnabled),
                    clearingRadiusSq: VF,
                    chests: HF,
                    spawners: NF
                  }
                }(FF) : null;
                if (null === yF) return -2;
                LF = QF.length, QF.push(FF), MF.push(yF)
              }
              return LF
            };
          let aF = !0;
          const RF = zL(pF, ly, ["getTreesForChunk", "getRandTreeInfo"]) && rF.seed === CF ? function(FF) {
              const LF = FF.variableDensitySettings;
              if (!zL(FF, VF.d, [...hL, "isPoint", "poissonCell", "backendPoints"]) || FF.useJitteredGrid || !FF.useIsPoint || null === LF || "string" !== typeof FF.seed) return null;
              const yF = uL(FF.gridSize),
                EF = uL(FF.minDist),
                UF = uL(FF.gridSize - (FF.customCellGap || FF.minDist)),
                ZF = uL(LF.min),
                pF = uL(LF.max);
              return null === yF || null === EF || null === UF || null === ZF || null === pF ? null : {
                cells: {
                  seed: FF.seed,
                  gridSize: yF,
                  minDistance: EF,
                  shapeSize: UF
                },
                min: ZF,
                max: pF
              }
            }(rF.treePointGen) : null,
            qF = uL(rF.maxTreeRadius);
          null !== RF && null !== qF && RF.max > RF.min || (aF = !1);
          const gF = null !== (LF = null === RF || void 0 === RF ? void 0 : RF.max) && void 0 !== LF ? LF : 0,
            fF = function(FF) {
              const LF = uL(FF.minTreeHeight),
                yF = uL(FF.maxTreeHeight);
              if (null === LF || null === yF || "object" !== typeof FF.treeInfos || null === FF.treeInfos) return null;
              const EF = {};
              for (const VF of Object.keys(FF.treeInfos)) {
                const UF = FF.treeInfos[VF],
                  ZF = Number(VF);
                if (void 0 === UF || !Number.isInteger(ZF) || ZF < 0 || ZF > 255) return null;
                const pF = void 0 === UF.minHeight || null === UF.minHeight ? LF : uL(UF.minHeight),
                  uF = void 0 === UF.maxHeight || null === UF.maxHeight ? yF : uL(UF.maxHeight),
                  HF = uL(UF.vineProbability);
                if (null === pF || null === uF || null === HF) return null;
                EF[ZF] = {
                  minHeight: pF,
                  maxHeight: uF,
                  vineProbability: HF
                }
              }
              return EF
            }(rF);
          null === fF && (aF = !1);
          const tF = [];
          for (const {
              biome: VF
            }
            of ZF.jy) {
            if (VF.getRandomPrefab !== iF.m.prototype.getRandomPrefab || VF.hasPrefabs !== iF.m.prototype.hasPrefabs || VF.allowsPrefab !== iF.m.prototype.allowsPrefab) return null;
            let LF = null;
            if (VF.canPlaceSurfacePrefab !== iF.m.prototype.canPlaceSurfacePrefab) {
              const yF = VF;
              if (LF = uL(yF.maxPrefabDistFromLakeEdge), !(VF instanceof iF.S) || VF.canPlaceSurfacePrefab !== iF.S.prototype.canPlaceSurfacePrefab || yF.worldGenerator !== FF || null === LF) return null
            }
            const yF = VF.prefabDataPerType,
              EF = iL(yF[UF.t.SURFACE], wF),
              ZF = iL(yF[UF.t.UNDERGROUND], wF),
              pF = YL(VF.maxSurfacePrefabRelief);
            if (void 0 === EF || void 0 === ZF || void 0 === pF) return null;
            const uF = YL(VF.treeMinDist),
              HF = [];
            let NF = 0;
            if (void 0 !== uF && VF.getTotalTreeChance === iF.m.prototype.getTotalTreeChance && Array.isArray(VF.treeChances)) {
              const FF = uL(VF.getTotalTreeChance());
              NF = null !== FF && void 0 !== FF ? FF : 0;
              for (const LF of VF.treeChances) {
                const FF = uL(LF.treeType),
                  yF = uL(LF.chance);
                if (null === FF || null === yF || null !== fF && void 0 === fF[FF]) {
                  aF = !1;
                  break
                }
                HF.push([FF, yF])
              }
              null === uF || null !== FF && Number.isFinite(FF) && FF > 0 || (aF = !1)
            } else aF = !1;
            tF.push({
              tables: [EF, ZF],
              lakeEdgeMax: LF,
              maxRelief: pF,
              treeMinDist: null !== uF && void 0 !== uF ? uF : null,
              densityDist: (null !== uF && void 0 !== uF ? uF : 0) || gF,
              treeChances: HF,
              totalTreeChance: NF
            })
          }
          return {
            spec: {
              seed: CF,
              prefabRadius: JF,
              mD: bF,
              rotation: GF.spec,
              mirror: eF.spec,
              rotationValues: GF.values,
              mirrorValues: eF.values,
              prefabs: MF,
              jy: tF,
              treePoints: null !== (yF = null === RF || void 0 === RF ? void 0 : RF.cells) && void 0 !== yF ? yF : {
                seed: CF,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (EF = null === RF || void 0 === RF ? void 0 : RF.min) && void 0 !== EF ? EF : 0,
              treeMax: gF,
              maxTreeRadius: null !== qF && void 0 !== qF ? qF : 0,
              treeInfos: Fy(fF),
              fallenLogType: uF.x.FallenLog
            },
            live: {
              prefabs: QF,
              rotationValues: GF.values,
              mirrorValues: eF.values
            },
            stages: AF.B | (aF ? AF.E : 0)
          }
        }

        function Fy(FF) {
          const LF = [];
          if (null === FF) return LF;
          const yF = Math.max(-1, ...Object.keys(FF).map(Number));
          for (let VF = 0; VF <= yF; VF++) {
            var EF;
            LF.push(null !== (EF = FF[VF]) && void 0 !== EF ? EF : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return LF
        }

        function Ly(FF) {
          return JSON.stringify(FF).slice(1, -1)
        }

        function yy(FF) {
          if (!zL(FF, HF.k, ["sample"])) return null;
          const LF = FF.uniformRealDistribution;
          if (!zL(LF, HF.m, ["sample"])) return null;
          const {
            multiplier: yF,
            offset: EF
          } = LF, VF = uL(yF), UF = uL(EF);
          return null !== VF && null !== UF && Number.isFinite(VF) && Number.isFinite(UF) ? {
            multiplier: VF,
            offset: UF
          } : null
        }

        function Ey(FF, LF) {
          if ("object" !== typeof FF || null === FF) return null;
          const {
            name: yF,
            amountDistribution: EF,
            attributesDistribution: VF
          } = FF;
          if ("string" !== typeof yF) return null;
          const UF = null === EF ? null : yy(EF);
          if (null !== EF && null === UF) return null;
          let ZF = null;
          if (null !== VF) {
            if (!zL(VF, Ay, ["sample"])) return null;
            const FF = VF.mobType;
            if ("string" !== typeof FF) return null;
            ZF = Ly(FF)
          }
          const pF = LF.getPossibleEnchantmentsForItem(yF);
          return Array.isArray(pF) && new Set(pF).size === pF.length && pF.every((FF => "string" === typeof FF && ! function(FF) {
            return /^(0|[1-9][0-9]*)$/.test(FF) && Number(FF) < 2 ** 32 - 1
          }(FF))) ? {
            name: Ly(yF),
            amount: UF,
            mob: ZF,
            perks: pF.map(Ly)
          } : null
        }

        function Vy(FF, LF) {
          if (!zL(FF, Cy, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: yF,
            shouldEnchantDistribution: EF,
            enchantmentTier: VF
          } = FF;
          if (!Array.isArray(yF) || !zL(EF, HF.c, ["sample"]) || "string" !== typeof VF) return null;
          const UF = uL(EF.probability),
            ZF = Object.hasOwn(XF, VF) ? uL(XF[VF]) : null;
          if (null === UF || null === ZF) return null;
          const pF = [];
          for (const uF of yF) {
            const FF = yy(uF.numItemsDistribution),
              yF = xL(uF.itemDistribution);
            if (null === FF || null === yF) return null;
            const EF = [];
            for (const VF of yF.values) {
              const FF = Ey(VF, LF);
              if (null === FF) return null;
              EF.push(FF)
            }
            pF.push({
              numItems: FF,
              sN: yF.spec,
              items: EF
            })
          }
          return {
            categories: pF,
            enchantProbability: UF,
            tier: Ly(VF),
            enchantments: ZF
          }
        }

        function Uy() {
          const FF = Ny();
          if (void 0 === FF || !zL(FF, fF, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== kF || ! function() {
              let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YF;
              const LF = [],
                yF = Uint8Array.from({
                  length: 34
                }, ((FF, LF) => 7 * LF + 3)),
                EF = FF(xF, 21, (FF => (LF.push(FF), yF.slice(0, FF))))();
              let VF = "";
              for (let UF = 33; UF >= 13; UF--) VF += xF[63 & yF[UF]];
              return 1 === LF.length && 34 === LF[0] && EF === VF
            }()) return null;
          const LF = [];
          for (const EF of [uF.g.COMMON, uF.g.UNCOMMON, uF.g.RARE, uF.g.EPIC, uF.g.LEGENDARY]) {
            if (EF !== LF.length) return null;
            const yF = Vy(Py[EF], FF);
            if (null === yF) return null;
            LF.push(yF)
          }
          const yF = xL(ry);
          return null !== yF && yF.values.every((FF => "string" === typeof FF)) ? {
            slots: uF.j,
            qualities: LF,
            adjectives: yF.spec,
            adjectiveNames: yF.values.map(Ly),
            alphabet: xF
          } : null
        }
        const Zy = new HF.f([{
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
          py = new HF.f([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let uy, Hy = function(FF) {
          return FF[FF.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", FF
        }({});

        function Ny() {
          return uy
        }
        const ry = new HF.f(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((FF => ({
          value: FF,
          weight: 1
        }))));
        class Ay {
          constructor(FF) {
            this.mobType = FF
          }
          sample(FF) {
            const LF = `${ry.sample(FF)} ${this.mobType}`;
            return {
              customDisplayName: LF,
              customAttributes: {
                mobSettings: {
                  name: LF
                }
              }
            }
          }
        }
        class Cy {
          constructor(FF) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const LF = [];
            for (const EF of FF.itemCategories) {
              const FF = new HF.k(EF.minItems, EF.maxItems + 1),
                VF = [];
              for (const LF of EF.items) {
                var yF;
                const FF = LF.amount ? new HF.k(LF.amount.min, LF.amount.max + 1) : null,
                  EF = null !== (yF = LF.itemAttributesDistribution) && void 0 !== yF ? yF : null;
                VF.push({
                  weight: LF.frequency,
                  value: {
                    name: LF.name,
                    amountDistribution: FF,
                    attributesDistribution: EF
                  }
                })
              }
              const UF = new HF.f(VF);
              LF.push({
                numItemsDistribution: FF,
                itemDistribution: UF
              })
            }
            this.itemCategoryDistributions = LF, this.shouldEnchantDistribution = new HF.c(FF.enchantmentProbability), this.enchantmentTier = FF.enchantmentTier
          }
          sample(FF, LF) {
            const yF = Array(uF.j).fill(null);
            let EF = 0;
            for (const uF of this.itemCategoryDistributions) {
              const HF = uF.numItemsDistribution.sample(FF);
              for (let AF = 0; AF < HF; AF++, EF++) {
                var VF, UF, ZF, pF, NF, rF;
                const HF = uF.itemDistribution.sample(FF),
                  AF = HF.name,
                  CF = null !== (VF = null === (UF = HF.amountDistribution) || void 0 === UF ? void 0 : UF.sample(FF)) && void 0 !== VF ? VF : null,
                  JF = null !== (ZF = null === (pF = HF.attributesDistribution) || void 0 === pF ? void 0 : pF.sample(FF)) && void 0 !== ZF ? ZF : {},
                  GF = null !== (NF = this.getEnchantmentAttributesForItem(FF, LF, AF)) && void 0 !== NF ? NF : {};
                yF[EF] = {
                  name: AF,
                  amount: CF,
                  attributes: {
                    ...JF,
                    customAttributes: {
                      ...null !== (rF = JF.customAttributes) && void 0 !== rF ? rF : {},
                      ...GF
                    }
                  }
                }
              }
            }
            return (0, HF.n)(yF, FF), yF
          }
          getEnchantmentAttributesForItem(FF, LF, yF) {
            if (!this.shouldEnchantDistribution.sample(FF)) return null;
            const EF = uy.getPossibleEnchantmentsForItem(yF);
            return 0 === EF.length ? null : uy.chooseRandomEnchantmentAttributes(FF, this.enchantmentTier, EF, LF())
          }
        }

        function Jy(FF, LF) {
          let yF = 0;
          for (const UF of FF) yF += UF.frequency;
          const EF = LF / yF,
            VF = [];
          for (const UF of FF) VF.push({
            ...UF,
            frequency: UF.frequency * EF
          });
          return VF
        }
        var Gy = function(FF) {
          return FF.WOOD = "Wood", FF.STONE = "Stone", FF.IRON = "Iron", FF.GOLD = "Gold", FF.DIAMOND = "Diamond", FF
        }(Gy || {});
        const ey = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          by = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          vy = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          Qy = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          My = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function wy(FF) {
          return Jy([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], FF)
        }

        function ay(FF) {
          return Jy([...Jy([{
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
          }], 4), ...Jy([{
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
          }], 2), ...Jy([{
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
          }], 1), ...Jy([{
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
          }], 2)], FF)
        }

        function Ry(FF) {
          const LF = {
              min: 2,
              max: 4
            },
            yF = [{
              name: "Carrot",
              frequency: 1,
              amount: LF
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: LF
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: LF
            }];
          return Jy([...Jy([{
            name: "Apple",
            frequency: 1,
            amount: LF
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: LF
          }, {
            name: "Cherry",
            frequency: 1,
            amount: LF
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
            amount: LF
          }, {
            name: "Plum",
            frequency: 1,
            amount: LF
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: LF
          }], 2), ...Jy(yF, 1)], FF)
        }

        function qy(FF) {
          return Jy([{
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
          }], FF)
        }

        function gy(FF) {
          const LF = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            yF = [];
          for (const UF of LF) {
            const FF = [];
            for (const LF of UF) FF.push({
              name: LF,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            yF.push(...Jy(FF, 1))
          }
          const EF = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            VF = [];
          for (const UF of EF) VF.push({
            name: UF,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...Jy(yF, .999 * FF), ...Jy(VF, .001 * FF)]
        }

        function fy(FF, LF) {
          return Jy([{
            name: `${FF} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${FF} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${FF} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${FF} Hoe`,
            frequency: .2,
            amount: null
          }], LF)
        }

        function ty(FF, LF) {
          if (LF < 0 || LF > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${LF}`);
          const yF = [{
              name: "Arrow",
              frequency: 1 - LF,
              amount: {
                min: 15,
                max: 25
              }
            }],
            EF = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            VF = [];
          for (const UF of EF) VF.push({
            name: UF,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return yF.push(...Jy(VF, LF)), Jy(yF, FF)
        }

        function Xy(FF, LF) {
          return Jy([{
            name: `${FF} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${FF} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${FF} Crossbow`,
            frequency: .15,
            amount: null
          }, ...ty(1, {
            [Gy.WOOD]: .05,
            [Gy.STONE]: .1,
            [Gy.IRON]: .3,
            [Gy.GOLD]: .5,
            [Gy.DIAMOND]: .7
          } [FF])], LF)
        }

        function ky(FF, LF) {
          if (FF === Gy.STONE) throw new Error(`${FF} armour is not supported`);
          const yF = [{
              name: `${FF} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${FF} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${FF} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${FF} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${FF} Boots`,
              frequency: 1,
              amount: null
            }],
            EF = [...Xy(FF, 1), ...Jy(yF, 1.5)];
          return Jy(EF, LF)
        }
        const Py = {
          [uF.g.COMMON]: new Cy({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: wy(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ay(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ry(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: qy(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...fy(Gy.WOOD, 1), ...fy(Gy.STONE, 1), ...ky(Gy.WOOD, 1), ...Xy(Gy.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [ey]
            }]
          }),
          [uF.g.UNCOMMON]: new Cy({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: wy(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ay(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ry(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...qy(2), ...gy(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...fy(Gy.STONE, 1), ...fy(Gy.IRON, 1), ...Xy(Gy.STONE, 1), ...ky(Gy.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [ey, by]
            }]
          }),
          [uF.g.RARE]: new Cy({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: wy(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: ay(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ry(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...gy(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...fy(Gy.IRON, 1), ...fy(Gy.GOLD, 1), ...ky(Gy.IRON, 1), ...ky(Gy.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [ey, by, vy, My]
            }]
          }),
          [uF.g.EPIC]: new Cy({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: wy(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: ay(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ry(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...gy(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...fy(Gy.GOLD, 1), ...fy(Gy.DIAMOND, 1), ...ky(Gy.GOLD, 1), ...ky(Gy.DIAMOND, 1), ...Jy([{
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
              items: [vy, Qy, My]
            }]
          }),
          [uF.g.LEGENDARY]: new Cy({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: wy(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...gy(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...fy(Gy.DIAMOND, 1), ...ky(Gy.DIAMOND, 2), ...Jy([{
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
              items: [vy, Qy, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, My]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (ny = 1, Jy([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Ay("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Ay("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Ay("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Ay("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Ay("Spirit Gorilla")
              }], ny))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(FF) {
                return Jy([{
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
                }], FF)
              }(1)
            }]
          })
        };
        var ny;
        class Iy {
          constructor(FF, LF, yF, EF, VF, UF, ZF) {
            this.lootChestBlockId = FF, this.seed = LF, this.x = yF, this.y = EF, this.z = VF, this.chestQuality = UF, this.nativeLoot = ZF, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = Py[UF]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var FF, LF;
            return {
              data: {
                persisted: {
                  chestStr: null !== (FF = null === (LF = this.nativeLoot) || void 0 === LF ? void 0 : LF.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== FF ? FF : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const FF = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              LF = new HF.g(`${FF}|lootChestIds`),
              yF = YF(xF, 21, (FF => Uint8Array.from({
                length: FF
              }, (() => Math.floor(256 * LF.next()))))),
              EF = this.lootChestInventoryDistribution.sample(new HF.g(`${FF}|lootChest`), yF);
            return (0, uF.C)(EF)
          }
        }
        class Dy {
          constructor(FF) {
            this.seed = void 0, this.qr = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: LF,
              qr: yF,
              blockMetadata: EF,
              itemMetadata: ZF,
              prefabSize: pF,
              typeSettings: uF
            } = FF;
            Dy.BLOCK_ID_MAPPINGS || (Dy.BLOCK_ID_MAPPINGS = new lF(EF)), uy || (uy = new fF(ZF)), this.seed = LF, this.qr = yF, this.nativeLoot = AF.t ? (0, AF.S)((() => function(FF) {
              const LF = Uy();
              return null === LF ? null : {
                seed: FF,
                ...LF
              }
            }(LF))) : null, this.invisibleSolidBlockId = EF["Invisible Solid"].id, this.emptySpawnerBlockId = EF["Empty Spawner Block"].id, this.chestToLootChestBlockId = new qF.b({
              [EF.Chest.id]: EF["Loot Chest"].id,
              [EF["Chest|meta|rot2"].id]: EF["Loot Chest|meta|rot2"].id,
              [EF["Chest|meta|rot3"].id]: EF["Loot Chest|meta|rot3"].id,
              [EF["Chest|meta|rot4"].id]: EF["Loot Chest|meta|rot4"].id
            }, "number");
            const HF = {};
            for (const VF of UF.v) HF[VF] = EF[`${VF} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = HF, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[Dy.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(pF / 2);
            const NF = {};
            for (const UF in uF) {
              const FF = Number(UF);
              NF[FF] = {};
              const {
                densitySettings: EF
              } = uF[FF];
              for (const UF in EF) {
                const ZF = Number(UF),
                  pF = EF[ZF];
                let uF = null;
                if (null !== pF) {
                  const EF = Math.ceil(400 / pF.minDistanceBetweenPrefabs);
                  uF = new VF.d(`prefab|${FF}|${ZF}`, pF.minDistanceBetweenPrefabs, !1, !0, LF, EF, yF, null, !0)
                }
                NF[FF][ZF] = uF
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = NF
          }
          static isWithinPrefabClearing(FF, LF, yF) {
            for (const EF of yF) {
              if ((FF - EF.centreX) ** 2 + (LF - EF.centreZ) ** 2 < EF.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(FF, LF) {
            return new HF.g(`${FF}|${LF}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(FF, LF, yF, EF, VF) {
            const UF = [];
            for (const ZF in this.prefabCentrePointGeneratorPerDensityPerType) {
              const pF = Number(ZF),
                uF = this.prefabCentrePointGeneratorPerDensityPerType[pF];
              for (const ZF in uF) {
                const HF = Number(ZF),
                  NF = uF[HF];
                if (null === NF) continue;
                const rF = NF.gridSize;
                for (let ZF = Math.floor(FF / rF); ZF <= Math.floor((yF - 1) / rF); ZF++)
                  for (let uF = Math.floor(LF / rF); uF <= Math.floor((EF - 1) / rF); uF++)
                    for (const [rF, AF] of NF.getCell(ZF, uF).points) {
                      if (rF < FF || rF >= yF || AF < LF || AF >= EF) continue;
                      const ZF = VF.generate(rF, AF)[0].biome.getRandomPrefab(this.prefabRandomAt(rF, AF), pF, HF);
                      null !== ZF && ZF.chestLocations.length > 0 && UF.push({
                        x: rF,
                        z: AF,
                        prefab: ZF
                      })
                    }
              }
            }
            return UF
          }
          getPrefabsForChunk(FF, LF, yF, EF, VF, ZF, pF) {
            const uF = [],
              HF = this.qr >> 1,
              NF = FF - this.prefabRadius,
              rF = FF + this.qr + this.prefabRadius,
              AF = LF - this.prefabRadius,
              CF = LF + this.qr + this.prefabRadius;
            for (const JF in this.prefabCentrePointGeneratorPerDensityPerType) {
              const GF = Number(JF),
                eF = this.prefabCentrePointGeneratorPerDensityPerType[GF];
              for (const JF in eF) {
                const bF = Number(JF),
                  vF = eF[bF];
                if (null === vF) continue;
                if (GF === UF.t.SURFACE && bF === UF.p.VERY_HIGH && !pF.regionMayHaveVeryHighSurfacePrefabs(NF, AF, rF, CF)) continue;
                const QF = vF.getPointsAroundPoint(FF + HF, LF + HF);
                for (const FF of QF) {
                  const LF = FF[0],
                    pF = FF[1];
                  if (LF < NF || LF >= rF || pF < AF || pF >= CF) continue;
                  const HF = EF.biome(LF, pF),
                    JF = this.prefabRandomAt(LF, pF),
                    eF = HF.getRandomPrefab(JF, GF, bF);
                  if (null === eF) continue;
                  if (GF === UF.t.SURFACE && !HF.canPlaceSurfacePrefab(LF, pF)) continue;
                  const vF = eF.transformationsEnabled ? Zy.sample(JF) : 0,
                    QF = !!eF.transformationsEnabled && py.sample(JF),
                    MF = cy(eF, LF, pF, vF, QF),
                    {
                      anchorY: wF,
                      isOnSolidGround: aF
                    } = this.getPrefabGroundingInfo(MF, JF, yF, VF, ZF);
                  if (!aF) continue;
                  if (GF === UF.t.SURFACE && null !== HF.maxSurfacePrefabRelief) {
                    const FF = MF.shouldSwapXZ ? eF.dimensionZ : eF.dimensionX,
                      EF = MF.shouldSwapXZ ? eF.dimensionX : eF.dimensionZ;
                    if (Dy.footprintRelief(LF, pF, FF, EF, yF) > HF.maxSurfacePrefabRelief) continue
                  }
                  const RF = Math.ceil(Math.sqrt(eF.dimensionX * eF.dimensionX + eF.dimensionZ * eF.dimensionZ) / 2);
                  if (!HF.allowsPrefab(LF, pF, RF, wF, wF + eF.dimensionY - 1)) continue;
                  const qF = [];
                  for (const FF of eF.chestLocations) qF.push(FF.qualityDistribution.sample(JF));
                  const gF = [];
                  for (const FF of eF.spawnerBlockLocations) gF.push(FF.mobTypeDistribution.sample(JF));
                  uF.push(this.prefabAtPoint(MF, vF, QF, wF, qF, gF))
                }
              }
            }
            return uF
          }
          prefabAtPoint(FF, LF, yF, EF, VF, UF) {
            const ZF = FF.prefab,
              pF = new gF.b;
            for (let NF = 0; NF < ZF.chestLocations.length; NF++) {
              const LF = ZF.chestLocations[NF],
                yF = hy(FF, LF.localX, LF.localZ),
                UF = zy(FF, LF.localX, LF.localZ),
                uF = EF + LF.localY;
              pF.set(yF, uF, UF, VF[NF])
            }
            const uF = new gF.b;
            for (let NF = 0; NF < ZF.spawnerBlockLocations.length; NF++) {
              const LF = ZF.spawnerBlockLocations[NF],
                yF = hy(FF, LF.localX, LF.localZ),
                VF = zy(FF, LF.localX, LF.localZ),
                pF = EF + LF.localY,
                HF = this.mobTypeToSpawnerBlockId[UF[NF]];
              uF.set(yF, pF, VF, HF)
            }
            let HF = null;
            return (0 !== LF || yF) && (HF = Dy.BLOCK_ID_MAPPINGS.getBlockIdMapping(LF, yF)), {
              ...FF,
              anchorY: EF,
              chestLocationToQuality: pF,
              spawnerBlockLocationToBlockId: uF,
              blockIdMapping: HF,
              decodedPrefabSchematic: this.getDecodedPrefabSchematic(ZF),
              worldBox: my(FF, EF)
            }
          }
          static footprintRelief(FF, LF, yF, EF, VF) {
            let ZF = 1 / 0,
              pF = -1 / 0;
            const uF = yF >> 1,
              HF = EF >> 1;
            for (let NF = -uF; NF <= uF; NF += Math.max(1, uF))
              for (let yF = -HF; yF <= HF; yF += Math.max(1, HF)) {
                const EF = VF.getOrGenerate(FF + NF, LF + yF, UF.i.GroundHeight);
                ZF = Math.min(ZF, EF), pF = Math.max(pF, EF)
              }
            return pF - ZF
          }
          getPrefabGroundingInfo(FF, LF, yF, EF, VF) {
            const UF = FF.prefab,
              ZF = FF.centreX,
              pF = FF.centreZ,
              uF = [];
            if ("centre" === UF.groundingPoints) uF.push([ZF, pF]);
            else
              for (const rF of UF.groundingPoints) {
                const LF = hy(FF, rF.localX, rF.localZ),
                  yF = zy(FF, rF.localX, rF.localZ);
                uF.push([LF, yF])
              }
            let HF;
            const NF = UF.undergroundYInterval;
            if (null !== NF) {
              const {
                Ry: FF,
                qy: yF
              } = NF;
              HF = this.getCaveGroundingInfoFromGroundingPoints(uF, UF.groundingRadius, LF, FF, yF, EF)
            } else HF = this.getSurfaceGroundingInfoFromGroundingPoints(uF, UF.groundingRadius, yF, EF, VF);
            return HF.anchorY += UF.yOffset, HF
          }
          getSurfaceGroundingInfoFromGroundingPoints(FF, LF, yF, EF, VF) {
            let pF = 1e4;
            for (const uF of FF) {
              const FF = uF[0],
                HF = uF[1];
              for (let uF = FF - LF; uF < FF + LF; uF++)
                for (let FF = HF - LF; FF < HF + LF; FF++) {
                  if (yF.getOrGenerate(uF, FF, UF.i.WaterHeight) !== ZF.n) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const LF = yF.getOrGenerate(uF, FF, UF.i.GroundHeight);
                  if (vF.isInCave(uF, LF, FF, EF)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (TF.c.isNearFixedPointPrefab(uF, FF, VF)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  pF = Math.min(pF, LF)
                }
            }
            return {
              anchorY: pF,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(FF, LF, yF, EF, VF, UF) {
            const ZF = [];
            for (const uF of FF) {
              const FF = uF[0],
                yF = uF[1];
              for (let EF = FF - LF; EF < FF + LF; EF++)
                for (let FF = yF - LF; FF < yF + LF; FF++) RL(EF, FF, UF, !1, ZF)
            }

            function pF(FF, LF) {
              return Math.floor(yF.next() * (LF - FF + 1)) + FF
            }
            if (0 === ZF.length) return {
              anchorY: pF(EF, VF),
              isOnSolidGround: !0
            };
            if (function(FF, LF, yF) {
                for (let EF = 0; EF < FF.length; EF++) {
                  const VF = FF[EF];
                  (VF.floorY < LF || VF.floorY > yF) && (FF.splice(EF, 1), EF--)
                }
              }(ZF, EF, VF), 0 === ZF.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: ZF[pF(0, ZF.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          getBlockFromPrefabAtPoint(FF, LF, yF, EF, VF) {
            var UF, ZF;
            let pF = this.getPrefabBlock(FF, LF, yF, EF);
            if (0 === pF) return pF;
            var uF;
            if (pF === this.emptySpawnerBlockId && (pF = null !== (uF = EF.spawnerBlockLocationToBlockId.get(FF, LF, yF)) && void 0 !== uF ? uF : this.defaultSpawnerBlockId), pF < 0) return pF;
            if (pF = null !== (UF = null === (ZF = EF.blockIdMapping) || void 0 === ZF ? void 0 : ZF[pF]) && void 0 !== UF ? UF : pF, void 0 !== this.chestToLootChestBlockId.reverseGet(pF)) {
              var HF;
              const UF = null !== (HF = EF.chestLocationToQuality.get(FF, LF, yF)) && void 0 !== HF ? HF : Dy.DEFAULT_CHEST_QUALITY,
                ZF = new Iy(pF, this.seed, FF, LF, yF, UF, this.nativeLoot);
              VF.set(FF, LF, yF, ZF)
            }
            return pF
          }
          getPrefabBlock(FF, LF, yF, EF) {
            const VF = EF.prefab,
              UF = LF - EF.anchorY;
            if (UF < 0 || UF >= VF.dimensionY) return 0;
            const ZF = function(FF, LF, yF) {
                if (FF.shouldSwapXZ) return Ky(FF, yF);
                return Wy(FF, LF)
              }(EF, FF, yF),
              pF = function(FF, LF, yF) {
                if (FF.shouldSwapXZ) return Wy(FF, LF);
                return Ky(FF, yF)
              }(EF, FF, yF);
            return ZF < 0 || ZF >= VF.dimensionX || pF < 0 || pF >= VF.dimensionZ ? 0 : EF.decodedPrefabSchematic.get(ZF, UF, pF)
          }
          getDecodedPrefabSchematic(FF) {
            const LF = Dy.DECODED_PREFAB_SCHEMATIC_CACHE.get(FF.schematic);
            if (void 0 !== LF) return LF;
            const {
              dimensionX: yF,
              dimensionY: EF,
              dimensionZ: VF
            } = FF, UF = jF()(new Int32Array(yF * EF * VF), [yF, EF, VF]), ZF = new gF.b;
            for (const pF of FF.chestLocations) ZF.set(pF.localX, pF.localY, pF.localZ, !0);
            const HF = new gF.b;
            for (const pF of FF.spawnerBlockLocations) HF.set(pF.localX, pF.localY, pF.localZ, !0);
            for (let NF = 0; NF < yF; NF += uF.A)
              for (let LF = 0; LF < EF; LF += uF.A)
                for (let rF = 0; rF < VF; rF += uF.A) {
                  const AF = jF()(new Uint16Array(uF.A * uF.A * uF.A), [uF.A, uF.A, uF.A]),
                    CF = FF.schematic.getRLEChunk((0, uF.N)(NF), (0, uF.N)(LF), (0, uF.N)(rF));
                  pF.decode(CF, AF.data);
                  const JF = Math.min(uF.A, yF - NF),
                    GF = Math.min(uF.A, EF - LF),
                    eF = Math.min(uF.A, VF - rF);
                  for (let yF = 0; yF < JF; yF++)
                    for (let EF = 0; EF < GF; EF++)
                      for (let VF = 0; VF < eF; VF++) {
                        let pF = AF.get(yF, EF, VF);
                        const uF = NF + yF,
                          CF = LF + EF,
                          JF = rF + VF;
                        if (this.invisibleSolidBlockId === pF) pF = Hy.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === pF) HF.get(uF, CF, JF) || console.error(`Empty spawner block found in prefab ${FF.schematic.name} at (${uF}, ${CF}, ${JF}) with no mob type specified. Defaulting to "${Dy.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const LF = this.chestToLootChestBlockId.get(pF);
                          void 0 !== LF && (ZF.get(uF, CF, JF) || console.error(`Chest found in prefab ${FF.schematic.name} at (${uF}, ${CF}, ${JF}) with no quality specified. Defaulting to "${Dy.DEFAULT_CHEST_QUALITY}" quality.`), pF = LF)
                        }
                        UF.set(uF, CF, JF, pF)
                      }
                }
            return Dy.DECODED_PREFAB_SCHEMATIC_CACHE.set(FF.schematic, UF), UF
          }
        }

        function Wy(FF, LF) {
          let yF = LF - FF.anchorX;
          return null !== FF.xRotationOffset && (yF = FF.xRotationOffset - yF), yF
        }

        function Ky(FF, LF) {
          let yF = LF - FF.anchorZ;
          return null !== FF.zRotationOffset && (yF = FF.zRotationOffset - yF), yF
        }

        function cy(FF, LF, yF, EF, VF) {
          let UF = null,
            ZF = null,
            pF = VF;
          switch (EF) {
            case 0:
              break;
            case 90:
              UF = FF.dimensionX - 1, pF = !pF;
              break;
            case 180:
              UF = FF.dimensionX - 1, ZF = FF.dimensionZ - 1;
              break;
            case 270:
              ZF = FF.dimensionZ - 1, pF = !pF;
              break;
            default:
              console.error(`Invalid prefab rotation: ${EF}`)
          }
          return {
            centreX: LF,
            centreZ: yF,
            anchorX: LF - (FF.dimensionX >> 1),
            anchorZ: yF - (FF.dimensionZ >> 1),
            prefab: FF,
            xRotationOffset: UF,
            zRotationOffset: ZF,
            shouldSwapXZ: pF
          }
        }

        function my(FF, LF) {
          const {
            prefab: yF
          } = FF, EF = yF.dimensionX - 1, VF = yF.dimensionZ - 1, UF = hy(FF, 0, 0), ZF = hy(FF, EF, VF), pF = zy(FF, 0, 0), uF = zy(FF, EF, VF);
          return {
            minX: Math.min(UF, ZF),
            maxX: Math.max(UF, ZF),
            Ry: LF,
            qy: LF + yF.dimensionY - 1,
            minZ: Math.min(pF, uF),
            maxZ: Math.max(pF, uF)
          }
        }

        function hy(FF, LF, yF) {
          return function(FF, LF) {
            null !== FF.xRotationOffset && (LF = FF.xRotationOffset - LF);
            return LF + FF.anchorX
          }(FF, FF.shouldSwapXZ ? yF : LF)
        }

        function zy(FF, LF, yF) {
          return function(FF, LF) {
            null !== FF.zRotationOffset && (LF = FF.zRotationOffset - LF);
            return LF + FF.anchorZ
          }(FF, FF.shouldSwapXZ ? LF : yF)
        }
        Dy.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, Dy.BLOCK_ID_MAPPINGS = void 0, Dy.DEFAULT_MOB_TYPE = "Draugr Zombie", Dy.DEFAULT_CHEST_QUALITY = uF.g.COMMON;
        var By = function(FF) {
            return FF[FF.STANDARD = 0] = "STANDARD", FF[FF.FRILLED = 1] = "FRILLED", FF[FF.TALL = 2] = "TALL", FF[FF.FLAT = 3] = "FLAT", FF[FF.DROOPY = 4] = "DROOPY", FF
          }(By || {}),
          oy = function(FF) {
            return FF[FF.TOP = 0] = "TOP", FF[FF.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", FF[FF.MIDDLE = 2] = "MIDDLE", FF[FF.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", FF[FF.BOTTOM = 4] = "BOTTOM", FF
          }(oy || {}),
          sy = function(FF) {
            return FF[FF.CIRCLE = 0] = "CIRCLE", FF[FF.DIAMOND = 1] = "DIAMOND", FF
          }(sy || {}),
          Sy = function(FF) {
            return FF[FF.ALWAYS = 0] = "ALWAYS", FF[FF.SOMETIMES = 1] = "SOMETIMES", FF[FF.NEVER = 2] = "NEVER", FF
          }(Sy || {});
        class ly {
          static initCanopyGenerationSchemaByShape(FF, LF, yF, EF) {
            return this.initCanopyGenerationSchemaByFunction(yF, ((yF, VF) => {
              const UF = EF === sy.CIRCLE ? Math.sqrt(yF * yF + VF * VF) : Math.max(Math.abs(yF - VF), Math.abs(yF + VF));
              return UF < FF ? Sy.ALWAYS : UF < LF ? Sy.SOMETIMES : Sy.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(FF, LF) {
            const yF = new EF.f(2 * FF + 1, [-FF, -FF]);
            for (let EF = -FF; EF <= FF; EF++)
              for (let VF = -FF; VF <= FF; VF++) {
                const FF = LF(EF, VF);
                yF.set(EF, VF, FF)
              }
            return yF
          }
          constructor(FF, LF, yF, EF, UF) {
            this.qr = yF, this.seed = EF, this.blockMetadata = UF, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const ZF = 1 / 30;
            if (this.treeInfos = {
                [uF.x.Maple]: {
                  trunkBlockId: UF["Maple Log"].id,
                  trunkBaseId: UF["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: UF["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: UF["Fruity Maple Leaves"].id,
                  canopyType: By.STANDARD,
                  vineProbability: ZF
                },
                [uF.x.Pine]: {
                  trunkBlockId: UF["Pine Log"].id,
                  trunkBaseId: UF["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: UF["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: UF["Pine Cone Leaves"].id,
                  canopyType: By.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [uF.x.Plum]: {
                  trunkBlockId: UF["Plum Log"].id,
                  trunkBaseId: UF["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: UF["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: UF["Fruity Plum Leaves"].id,
                  canopyType: By.STANDARD,
                  vineProbability: ZF
                },
                [uF.x.Cedar]: {
                  trunkBlockId: UF["Cedar Log"].id,
                  trunkBaseId: UF["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: UF["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: By.STANDARD,
                  vineProbability: ZF
                },
                [uF.x.Aspen]: {
                  trunkBlockId: UF["Aspen Log"].id,
                  trunkBaseId: UF["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: UF["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: By.FRILLED,
                  vineProbability: ZF,
                  minHeight: 5,
                  maxHeight: 6
                },
                [uF.x.Jungle]: {
                  trunkBlockId: UF["Jungle Log"].id,
                  trunkBaseId: UF["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: UF["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: By.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [uF.x.Palm]: {
                  trunkBlockId: UF["Palm Log"].id,
                  trunkBaseId: UF["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: UF["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: UF["Fruity Palm Leaves"].id,
                  canopyType: By.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [uF.x.AutumnMaple]: {
                  trunkBlockId: UF["Maple Log"].id,
                  trunkBaseId: UF["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: UF["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: By.STANDARD,
                  vineProbability: ZF
                },
                [uF.x.Pear]: {
                  trunkBlockId: UF["Pear Log"].id,
                  trunkBaseId: UF["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: UF["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: UF["Fruity Pear Leaves"].id,
                  canopyType: By.TALL,
                  vineProbability: ZF,
                  minHeight: 3,
                  maxHeight: 5
                },
                [uF.x.Cherry]: {
                  trunkBlockId: UF["Cherry Log"].id,
                  trunkBaseId: UF["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: UF["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: UF["Fruity Cherry Leaves"].id,
                  canopyType: By.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [uF.x.Spectral]: {
                  trunkBlockId: UF["Spectral Log"].id,
                  trunkBaseId: UF["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: UF["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: By.STANDARD,
                  vineProbability: 0
                },
                [uF.x.Mango]: {
                  trunkBlockId: UF["Mango Log"].id,
                  trunkBaseId: UF["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: UF["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: UF["Fruity Mango Leaves"].id,
                  canopyType: By.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [uF.x.AutumnAspen]: {
                  trunkBlockId: UF["Aspen Log"].id,
                  trunkBaseId: UF["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: UF["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: By.FRILLED,
                  vineProbability: ZF,
                  minHeight: 5,
                  maxHeight: 6
                },
                [uF.x.Dead]: {
                  trunkBlockId: UF["Barkless Maple Log"].id,
                  trunkBaseId: UF["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: By.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [uF.x.FallenLog]: {
                  trunkBlockId: UF["Barkless Maple Log"].id,
                  trunkBaseId: UF["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: By.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((FF => UF[FF].id)), this.maxTreeRadius = FF.maxTreeRadius, this.qr <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.qr <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [By.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [oy.TOP]: ly.initCanopyGenerationSchemaByShape(.2, 1.1, 2, sy.CIRCLE),
                  [oy.UPPER_MIDDLE]: null,
                  [oy.MIDDLE]: ly.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, sy.CIRCLE),
                  [oy.LOWER_MIDDLE]: null,
                  [oy.BOTTOM]: ly.initCanopyGenerationSchemaByShape(2.8, 3, 2, sy.CIRCLE)
                }
              },
              [By.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [oy.TOP]: ly.initCanopyGenerationSchemaByShape(.1, .1, 2, sy.CIRCLE),
                  [oy.UPPER_MIDDLE]: ly.initCanopyGenerationSchemaByShape(2, 2, 2, sy.DIAMOND),
                  [oy.MIDDLE]: null,
                  [oy.LOWER_MIDDLE]: ly.initCanopyGenerationSchemaByShape(3, 3, 2, sy.DIAMOND),
                  [oy.BOTTOM]: ly.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, sy.CIRCLE)
                }
              },
              [By.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [oy.TOP]: ly.initCanopyGenerationSchemaByShape(.8, 2, 2, sy.DIAMOND),
                  [oy.UPPER_MIDDLE]: ly.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, sy.CIRCLE),
                  [oy.MIDDLE]: null,
                  [oy.LOWER_MIDDLE]: ly.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, sy.CIRCLE),
                  [oy.BOTTOM]: ly.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, sy.CIRCLE)
                }
              },
              [By.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [oy.TOP]: ly.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, sy.CIRCLE),
                  [oy.UPPER_MIDDLE]: ly.initCanopyGenerationSchemaByFunction(3, ((FF, LF) => {
                    if (Math.sqrt(FF * FF + LF * LF) > 3.2) return Sy.NEVER;
                    const yF = Math.abs(FF),
                      EF = Math.abs(LF);
                    return 1 === yF && 3 === EF || 3 === yF && 1 === EF ? Sy.SOMETIMES : Sy.ALWAYS
                  })),
                  [oy.MIDDLE]: null,
                  [oy.LOWER_MIDDLE]: null,
                  [oy.BOTTOM]: null
                }
              },
              [By.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [oy.TOP]: ly.initCanopyGenerationSchemaByShape(2, 2, 2, sy.CIRCLE),
                  [oy.UPPER_MIDDLE]: ly.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, sy.CIRCLE),
                  [oy.MIDDLE]: null,
                  [oy.LOWER_MIDDLE]: ly.initCanopyGenerationSchemaByFunction(2, ((FF, LF) => 2 === Math.abs(FF) && 2 === Math.abs(LF) ? Sy.SOMETIMES : Sy.ALWAYS)),
                  [oy.BOTTOM]: ly.initCanopyGenerationSchemaByFunction(2, ((FF, LF) => {
                    const yF = Math.abs(FF),
                      EF = Math.abs(LF);
                    return 2 === yF && 2 === EF || 0 === yF && 1 === EF || 1 === yF && 0 === EF ? Sy.ALWAYS : Sy.NEVER
                  }))
                }
              }
            };
            for (const VF in this.canopyInfos) {
              const FF = this.canopyInfos[VF];
              if (FF.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${FF.radius} for canopy type "${VF}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let pF = 1e5,
              HF = 0;
            for (const VF of FF.biomeSelector.jy) VF.biome.treeMinDist && (pF = Math.min(pF, VF.biome.treeMinDist), HF = Math.max(HF, VF.biome.treeMinDist));
            this.treePointGen = new VF.d("tree", 6, !0, !1, EF, 300, yF, {
              func: FF => LF.getBiome(FF[0], FF[1]).biome.treeMinDist || HF,
              min: pF,
              max: HF
            }, !1, 2)
          }
          getTreesForChunk(FF, LF, yF, EF, VF, pF, NF) {
            const rF = [];
            for (let AF = FF - this.maxTreeRadius; AF < FF + this.qr + this.maxTreeRadius; AF++)
              for (let FF = LF - this.maxTreeRadius; FF < LF + this.qr + this.maxTreeRadius; FF++) {
                if (!this.treePointGen.isPoint(AF, FF)) continue;
                const LF = EF.biome(AF, FF);
                if (null !== LF.treeMinDist) {
                  if (LF.getTotalTreeChance() <= 0 && console.error("Biome", LF, "has 0 total tree chance"), yF.getOrGenerate(AF, FF, UF.i.WaterHeight) !== ZF.n) continue;
                  const EF = yF.getOrGenerate(AF, FF, UF.i.GroundHeight);
                  if (vF.isInCave(AF, EF, FF, VF)) continue;
                  if (Dy.isWithinPrefabClearing(AF, FF, pF)) continue;
                  if (TF.c.isNearFixedPointPrefab(AF, FF, NF)) continue;
                  const CF = new HF.g(`${AF}${FF}${this.seed}treeHeight`),
                    JF = ly.getTreeTypeFromBiome(LF, CF);
                  let {
                    height: GF,
                    vineDir: eF
                  } = this.getRandTreeInfo(CF, JF);
                  if (JF === uF.x.FallenLog) {
                    eF = CF.next() < .5 ? 0 : 1;
                    for (let LF = -1; LF < GF - 1; LF++) {
                      if (yF.getOrGenerate(0 === eF ? AF + LF : AF, 0 === eF ? FF : FF + LF, UF.i.GroundHeight) !== EF) {
                        GF = 1;
                        break
                      }
                    }
                  }
                  rF.push({
                    treeX: AF,
                    treeZ: FF,
                    trunkBase: EF + 1,
                    height: GF,
                    vineDir: eF,
                    treeType: JF
                  })
                }
              }
            return rF
          }
          getRandTreeInfo(FF, LF) {
            var yF, EF;
            const VF = this.treeInfos[LF],
              UF = null !== (yF = VF.minHeight) && void 0 !== yF ? yF : this.minTreeHeight,
              ZF = null !== (EF = VF.maxHeight) && void 0 !== EF ? EF : this.maxTreeHeight;
            return {
              height: Math.floor(FF.next() * (ZF - UF)) + UF,
              vineDir: FF.next() < VF.vineProbability ? Math.floor(4 * FF.next()) : -1
            }
          }
          static getTreeTypeFromBiome(FF, LF) {
            const yF = Math.floor(LF.next() * FF.getTotalTreeChance());
            let EF = 0,
              VF = 0;
            for (; EF <= yF;) EF += FF.treeChances[VF].chance, VF++;
            return FF.treeChances[VF - 1].treeType
          }
          addTreesToChunk(FF, LF, yF, EF, VF) {
            for (const UF of VF) {
              const VF = new HF.g(`${UF.treeX}|${UF.treeZ}|${UF.trunkBase}|tree`);
              if (UF.treeType === uF.x.Dead || UF.treeType === uF.x.FallenLog) {
                this.addDeadTreeToChunk(FF, LF, yF, EF, UF, VF);
                continue
              }
              const ZF = this.addTreeCanopyToChunk(FF, LF, yF, EF, UF, VF);
              this.addTreeTrunkToChunk(FF, LF, yF, EF, UF, ZF)
            }
          }
          addDeadTreeToChunk(FF, LF, yF, EF, VF, UF) {
            const ZF = this.deadWoodIds[Math.floor(UF.next() * this.deadWoodIds.length)],
              {
                treeX: pF,
                treeZ: HF,
                trunkBase: NF,
                height: rF
              } = VF,
              AF = (VF, UF, pF) => {
                VF >= LF && VF < LF + this.qr && UF >= yF && UF < yF + this.qr && pF >= EF && pF < EF + this.qr && FF.set(VF - LF, UF - yF, pF - EF, ZF)
              };
            if (VF.treeType === uF.x.FallenLog) {
              if (rF <= 1) return void AF(pF, NF, HF);
              for (let FF = -1; FF < rF - 1; FF++) AF(0 === VF.vineDir ? pF + FF : pF, NF, 0 === VF.vineDir ? HF : HF + FF);
              return
            }
            for (let uF = NF; uF < NF + rF; uF++) AF(pF, uF, HF);
            const CF = rF <= 3 ? 1 : 1 + Math.floor(3 * UF.next()),
              JF = NF + (rF >> 1);
            for (let uF = 0; uF < CF; uF++) {
              const FF = JF + Math.floor(UF.next() * (NF + rF - JF)),
                LF = Math.floor(4 * UF.next()),
                yF = 0 === LF ? 1 : 1 === LF ? -1 : 0,
                EF = 2 === LF ? 1 : 3 === LF ? -1 : 0;
              AF(pF + yF, FF, HF + EF), UF.next() < .5 && AF(pF + 2 * yF, FF + (UF.next() < .6 ? 1 : 0), HF + 2 * EF)
            }
            UF.next() < .35 && AF(pF, NF + rF, HF)
          }
          addTreeCanopyToChunk(FF, LF, yF, EF, VF, UF) {
            const ZF = VF.treeX,
              pF = VF.treeZ,
              uF = VF.trunkBase,
              HF = uF + VF.height - 1,
              NF = this.treeInfos[VF.treeType],
              rF = this.canopyInfos[NF.canopyType],
              AF = uF + VF.height + rF.canopyBottomOffset,
              CF = uF + VF.height + rF.canopyTopOffset,
              JF = Math.max(AF, yF),
              GF = Math.min(CF, yF + this.qr - 1);
            if (GF < JF) return AF;
            const eF = Math.max(ZF - rF.radius, LF),
              bF = Math.min(ZF + rF.radius, LF + this.qr - 1);
            if (eF > bF) return AF;
            const vF = Math.max(pF - rF.radius, EF),
              QF = Math.min(pF + rF.radius, EF + this.qr - 1);
            if (vF > QF) return AF;
            const MF = NF.canopyLeavesId,
              wF = NF.canopyLeavesWithDropId;
            return NF.canopyType === By.FRILLED ? this.addFrilledCanopyToChunk(FF, LF, yF, EF, ZF, pF, eF, bF, vF, QF, HF, MF, wF, JF, GF, CF, rF.canopyLevelToGenerationSchema, UF) : NF.canopyType === By.TALL || NF.canopyType === By.DROOPY ? this.addTallOrDroopyCanopyToChunk(FF, LF, yF, EF, ZF, pF, eF, bF, vF, QF, HF, MF, wF, JF, GF, CF, rF.canopyLevelToGenerationSchema, UF) : NF.canopyType === By.FLAT ? this.addFlatCanopyToChunk(FF, LF, yF, EF, ZF, pF, eF, bF, vF, QF, HF, MF, wF, JF, GF, CF, rF.canopyLevelToGenerationSchema, UF) : this.addStandardCanopyToChunk(FF, LF, yF, EF, ZF, pF, eF, bF, vF, QF, HF, MF, wF, JF, GF, CF, rF.canopyLevelToGenerationSchema, UF), AF
          }
          addStandardCanopyToChunk(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, bF) {
            for (let vF = ZF; vF <= pF; vF++) {
              const ZF = vF - VF;
              for (let VF = CF; VF <= JF; VF++) {
                let pF;
                pF = VF === GF ? oy.TOP : VF === GF - 1 ? oy.MIDDLE : oy.BOTTOM;
                const CF = eF[pF];
                for (let JF = uF; JF <= HF; JF++) {
                  const pF = JF - UF;
                  this.applyCanopyGenerationSchema(FF, LF, yF, EF, vF, VF, JF, NF, rF, AF, ZF, pF, CF, bF)
                }
              }
            }
          }
          addFrilledCanopyToChunk(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, bF) {
            const vF = bF.next() < .7;
            for (let QF = ZF; QF <= pF; QF++) {
              const ZF = QF - VF;
              for (let VF = CF; VF <= JF; VF++) {
                const pF = GF - VF;
                let CF;
                if (0 === pF) CF = oy.TOP;
                else if (2 === pF) {
                  if (!vF) continue;
                  CF = oy.LOWER_MIDDLE
                } else CF = 4 === pF ? oy.BOTTOM : oy.UPPER_MIDDLE;
                const JF = eF[CF];
                for (let GF = uF; GF <= HF; GF++) {
                  const pF = GF - UF;
                  this.applyCanopyGenerationSchema(FF, LF, yF, EF, QF, VF, GF, NF, rF, AF, ZF, pF, JF, bF)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, bF) {
            for (let vF = ZF; vF <= pF; vF++) {
              const ZF = vF - VF;
              for (let VF = CF; VF <= JF; VF++) {
                let pF;
                pF = VF === GF ? oy.TOP : VF === GF - 1 ? oy.UPPER_MIDDLE : VF === GF - 2 ? oy.LOWER_MIDDLE : oy.BOTTOM;
                const CF = eF[pF];
                for (let JF = uF; JF <= HF; JF++) {
                  const pF = JF - UF;
                  this.applyCanopyGenerationSchema(FF, LF, yF, EF, vF, VF, JF, NF, rF, AF, ZF, pF, CF, bF)
                }
              }
            }
          }
          addFlatCanopyToChunk(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, bF) {
            for (let vF = ZF; vF <= pF; vF++) {
              const ZF = vF - VF;
              for (let VF = CF; VF <= JF; VF++) {
                let pF;
                VF === GF ? pF = oy.TOP : VF === GF - 1 && (pF = oy.UPPER_MIDDLE);
                const CF = eF[pF];
                for (let JF = uF; JF <= HF; JF++) {
                  const pF = JF - UF;
                  this.applyCanopyGenerationSchema(FF, LF, yF, EF, vF, VF, JF, NF, rF, AF, ZF, pF, CF, bF)
                }
              }
            }
          }
          applyCanopyGenerationSchema(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF) {
            if (UF <= pF && 0 === NF && 0 === rF) return;
            let JF;
            const GF = AF.get(NF, rF);
            if (GF === Sy.ALWAYS) JF = uF;
            else {
              if (GF === Sy.NEVER) return;
              if (GF !== Sy.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${GF}`);
              if (!(CF.next() < .8)) return;
              JF = uF
            }
            null !== HF && CF.next() < 1 / 15 && (JF = HF), FF.set(VF - LF, UF - yF, ZF - EF, JF)
          }
          addTreeTrunkToChunk(FF, LF, yF, EF, VF, UF) {
            const ZF = LF + this.qr,
              pF = yF + this.qr,
              uF = EF + this.qr,
              HF = VF.treeX,
              NF = VF.trunkBase,
              rF = VF.treeZ,
              AF = this.treeInfos[VF.treeType],
              CF = LF <= HF && HF < ZF && EF <= rF && rF < uF,
              JF = yF <= NF && NF < pF,
              GF = Math.max(NF + 1, yF),
              eF = Math.min(NF + VF.height, pF) - 1;
            if (UF = Math.min(UF, pF), CF) {
              JF && FF.set(HF - LF, NF - yF, rF - EF, AF.trunkBaseId);
              for (let VF = GF; VF <= eF; VF++) FF.set(HF - LF, VF - yF, rF - EF, AF.trunkBlockId)
            }
            const bF = VF.vineDir;
            if (-1 === bF) return;
            let vF, QF = 0,
              MF = 0;
            0 === bF ? (QF = -1, vF = this.blockMetadata["Vines|meta|rot4"].id) : 1 === bF ? (MF = 1, vF = this.blockMetadata.Vines.id) : 2 === bF ? (QF = 1, vF = this.blockMetadata["Vines|meta|rot2"].id) : 3 === bF && (MF = -1, vF = this.blockMetadata["Vines|meta|rot3"].id);
            const wF = HF + QF,
              aF = rF + MF;
            if (!(wF < LF || wF >= ZF || aF < EF || aF >= uF)) {
              JF && FF.set(wF - LF, NF - yF, aF - EF, vF);
              for (let VF = GF; VF < UF; VF++) FF.set(wF - LF, VF - yF, aF - EF, vF)
            }
          }
          getAllBlocksForTree(FF) {
            const LF = this.qr >> 1,
              yF = FF.treeX - LF,
              EF = FF.trunkBase,
              VF = FF.treeZ - LF,
              UF = [],
              ZF = new Oy(UF, yF, EF, VF);
            return this.addTreesToChunk(ZF, yF, EF, VF, [FF]), UF
          }
        }
        class Oy {
          constructor(FF, LF, yF, EF) {
            this.treeBlocks = FF, this.startX = LF, this.startY = yF, this.startZ = EF
          }
          set(FF, LF, yF, EF) {
            this.treeBlocks.push({
              x: FF + this.startX,
              y: LF + this.startY,
              z: yF + this.startZ,
              id: EF
            })
          }
        }
        class jy {
          constructor(FF, LF, yF, EF, UF, ZF, pF, uF) {
            this.prefabGenerator = EF, this.seed = void 0, this.qr = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = pF, this.qr = FF, this.biomeSelector = LF, this.treeGenerator = yF, this.blockMetadata = UF, this.oreGenerator = ZF, this.bedrockId = UF.Bedrock.id, this.stillWaterId = UF.Water.id, this.spanWaterId = uF ? UF["River Water"].id : this.stillWaterId, this.sandId = UF.Sand.id, this.clayId = UF.Clay.id, this.chalkId = UF.Chalk.id, this.grassBlockId = UF["Grass Block"].id, this.dirtId = UF.Dirt.id, this.riverbedFeatureGenerator = new VF.d("clay", 50, !1, !0, pF, 4, FF, null, !0)
          }
          fillChunk(FF, LF, yF, VF, pF, uF, NF, rF, AF, CF, JF, GF, eF) {
            if (yF + this.qr <= ZF.r.bedrockLevel) return {
              specialBlocks: []
            };
            const bF = new gF.b,
              vF = eF.minTerrainHeight,
              QF = eF.maxTerrainHeight,
              MF = eF.hasWater,
              wF = this.nativeFill;
            null !== wF && wF.base(FF, LF, yF, VF, pF, CF, rF, AF, GF, eF) || this.fillBaseJs(FF, LF, yF, VF, pF, rF, AF, CF, GF, eF);
            for (const EF of NF) {
              const UF = EF.worldBox,
                ZF = Math.min(LF + this.qr - 1, UF.maxX),
                pF = Math.min(yF + this.qr - 1, UF.qy),
                uF = Math.min(VF + this.qr - 1, UF.maxZ);
              for (let HF = Math.max(LF, UF.minX); HF <= ZF; HF++)
                for (let ZF = Math.max(yF, UF.Ry); ZF <= pF; ZF++)
                  for (let pF = Math.max(VF, UF.minZ); pF <= uF; pF++) {
                    const UF = this.prefabGenerator.getBlockFromPrefabAtPoint(HF, ZF, pF, EF, bF);
                    0 !== UF && FF.set(HF - LF, ZF - yF, pF - VF, UF === Hy.GUARANTEED_AIR ? 0 : UF)
                  }
            }
            QF + this.treeGenerator.maxTreeHeight >= yF && this.treeGenerator.addTreesToChunk(FF, LF, yF, VF, uF);
            const aF = eF.water;
            for (let EF = 0; EF < aF.length; EF += 5) {
              const LF = aF[EF],
                VF = aF[EF + 1],
                UF = aF[EF + 2] - yF,
                ZF = aF[EF + 3] - yF;
              for (let yF = Math.max(UF, 0); yF < Math.min(ZF, this.qr); yF++) FF.set(LF, yF, VF, this.spanWaterId);
              if (ZF >= 0 && ZF < this.qr) {
                const yF = aF[EF + 4];
                FF.set(LF, ZF, VF, yF === this.stillWaterId ? this.spanWaterId : yF)
              }
            }
            let RF, qF, fF;
            if (this.addSurfaceBlocks(FF, yF, eF.lilyPads), MF && QF >= yF && vF < yF + this.qr)
              for (let gF = LF; gF < LF + this.qr; gF++)
                for (let uF = VF; uF < VF + this.qr; uF++) {
                  const NF = pF.get(gF, uF, UF.i.WaterHeight),
                    rF = pF.get(gF, uF, UF.i.GroundHeight);
                  if (NF !== ZF.n && rF >= yF && rF < yF + this.qr)
                    if (NF === rF) FF.set(gF - LF, rF - yF, uF - VF, this.sandId);
                    else {
                      const UF = this.riverbedFeatureGenerator.getClosestPoint(gF, uF);
                      if ((0, EF.M)(UF, gF, uF) < 100) RF === UF[0] && qF === UF[1] || (RF = UF[0], qF = UF[1], fF = new HF.g(`${this.seed}${RF}${qF}`).next() < .3 ? this.chalkId : this.clayId), FF.set(gF - LF, rF - yF, uF - VF, fF), rF - 1 >= yF && FF.set(gF - LF, rF - 1 - yF, uF - VF, fF), rF - 2 >= yF && FF.set(gF - LF, rF - 2 - yF, uF - VF, fF);
                      else {
                        const EF = CF.biomeIds.get(gF, uF),
                          UF = this.biomeSelector.getBiomeFromId(EF);
                        FF.set(gF - LF, rF - yF, uF - VF, UF.getLowsoilBlockType(gF, rF, uF, rF))
                      }
                    }
                }
            for (const EF of JF)
              for (let UF = LF; UF < LF + this.qr; UF++)
                for (let ZF = yF; ZF < yF + this.qr; ZF++)
                  for (let pF = VF; pF < VF + this.qr; pF++) {
                    const uF = TF.c.getBlockFromFixedPointPrefab(UF, ZF, pF, EF);
                    0 !== uF && FF.set(UF - LF, ZF - yF, pF - VF, uF)
                  }
            const tF = [];
            for (const EF of bF) {
              const UF = EF.val;
              if (FF.get(EF.x - LF, EF.y - yF, EF.z - VF) !== UF.getBlockId()) continue;
              const ZF = UF.generate(),
                pF = [EF.x, EF.y, EF.z];
              tF.push({
                pos: pF,
                ...ZF
              })
            }
            return {
              specialBlocks: tF
            }
          }
          fillBaseJs(FF, LF, yF, EF, VF, pF, uF, HF, NF, rF) {
            const AF = rF.minTerrainHeight,
              CF = rF.maxTerrainHeight;
            if (CF >= yF && AF < yF + this.qr)
              for (let GF = LF; GF < LF + this.qr; GF++)
                for (let pF = EF; pF < EF + this.qr; pF++) {
                  const uF = HF.biomeIds.get(GF, pF),
                    NF = this.biomeSelector.getBiomeFromId(uF),
                    rF = VF.get(GF, pF, UF.i.GroundHeight);
                  if (rF >= yF && rF < yF + this.qr) {
                    const uF = VF.get(GF, pF, UF.i.IsLake) === ZF.i ? NF.getDryBedBlock(GF, rF, pF) : NF.getTopsoilBlock(GF, rF, pF);
                    FF.set(GF - LF, rF - yF, pF - EF, uF)
                  }
                }
            if (CF + 1 >= yF && AF - 4 < yF + this.qr)
              for (let ZF = LF; ZF < LF + this.qr; ZF++)
                for (let pF = EF; pF < EF + this.qr; pF++) {
                  const uF = HF.biomeIds.get(ZF, pF),
                    NF = this.biomeSelector.getBiomeFromId(uF),
                    rF = VF.get(ZF, pF, UF.i.GroundHeight),
                    AF = Math.min(rF, yF + this.qr);
                  for (let VF = Math.max(rF - 4, yF); VF < AF; VF++) FF.set(ZF - LF, VF - yF, pF - EF, NF.getLowsoilBlockType(ZF, VF, pF, rF))
                }
            const JF = rF.banks;
            for (let UF = 0; UF < JF.length; UF += 3) {
              const LF = JF[UF],
                EF = JF[UF + 1] - yF,
                VF = JF[UF + 2];
              for (let yF = Math.max(EF - 4, 0); yF < Math.min(EF, this.qr); yF++) FF.set(LF, yF, VF, this.dirtId);
              EF >= 0 && EF < this.qr && FF.set(LF, EF, VF, this.grassBlockId)
            }
            if (CF - 4 >= yF) {
              const ZF = this.biomeSelector.anyStrata;
              for (let pF = LF; pF < LF + this.qr; pF++)
                for (let uF = EF; uF < EF + this.qr; uF++) {
                  const NF = HF.stoneTypeIds.get(pF, uF),
                    rF = VF.get(pF, uF, UF.i.GroundHeight),
                    AF = Math.min(rF - 4, yF + this.qr),
                    CF = ZF ? this.biomeSelector.getBiomeFromId(HF.biomeIds.get(pF, uF)) : null,
                    JF = null !== CF && CF.strataDepth > 0 ? rF - 4 - CF.strataDepth : AF;
                  for (let VF = yF; VF < AF; VF++) {
                    const UF = VF >= JF ? CF.getStrataBlock(pF, VF, uF, rF) : 0;
                    FF.set(pF - LF, VF - yF, uF - EF, 0 !== UF ? UF : NF)
                  }
                }
            }
            if (CF - 4 >= yF && this.oreGenerator.addOresToChunk(FF, LF, yF, EF, 4, VF, uF), CF >= yF && (vF.addCavesToChunk(FF, LF, yF, EF, VF, pF), nL.addCaveDecorationsToChunk(FF, LF, yF, EF, this.qr, NF)), ZF.r.bedrockLevel >= yF && ZF.r.bedrockLevel < yF + this.qr)
              for (let UF = LF; UF < LF + this.qr; UF++)
                for (let VF = EF; VF < EF + this.qr; VF++) FF.set(UF - LF, ZF.r.bedrockLevel - yF, VF - EF, this.bedrockId);
            this.addSurfaceBlocks(FF, yF, rF.flora)
          }
          addSurfaceBlocks(FF, LF, yF) {
            for (let EF = 0; EF < yF.length; EF += 4) {
              const VF = yF[EF + 1] - LF;
              VF >= 0 && VF < this.qr && FF.set(yF[EF], VF, yF[EF + 2], yF[EF + 3])
            }
          }
        }
        class Yy {
          constructor(FF) {
            this.closest = FF
          }
          biome(FF, LF) {
            return this.closest.getOrGenerate(FF, LF)[0].biome
          }
          biomeId(FF, LF) {
            return this.closest.getOrGenerate(FF, LF)[0].biomeId
          }
          stoneTypeId(FF, LF) {
            return this.closest.getOrGenerate(FF, LF)[0].biomeModifiers.stoneTypeId
          }
        }
        class xy {
          constructor(FF, LF, yF, EF) {
            this.native = FF, this.chunkX = LF, this.chunkZ = yF, this.fixed = EF, this.columns = []
          }
          get(FF, LF) {
            const yF = this.columns[FF] ??= [];
            let EF = yF[LF];
            if (void 0 === EF) {
              const VF = this.native.column(this.chunkX, this.chunkZ, FF, LF, this.fixed);
              EF = null === VF ? null : Float64Array.from(VF), yF[LF] = EF
            }
            return EF
          }
        }
        const Ty = UF.i.NumFields,
          iy = UF.i.NumFields + 1;
        class dy {
          constructor(FF, LF) {
            this.outer = FF, this.makeJs = LF, this.js = null
          }
          generateAndSet(FF, LF, yF) {
            const EF = this.outer.get(FF, LF);
            if (null === EF) return this.js ??= this.makeJs(), void this.js.generateAndSet(FF, LF, yF);
            yF.set(FF, LF, UF.i.GroundHeight, EF[UF.i.GroundHeight]), yF.set(FF, LF, UF.i.WaterHeight, EF[UF.i.WaterHeight]), yF.set(FF, LF, UF.i.CavesAllowedBelowY, EF[UF.i.CavesAllowedBelowY]), yF.set(FF, LF, UF.i.IsLake, EF[UF.i.IsLake])
          }
        }
        class FE {
          constructor(FF, LF, yF, EF, VF, UF, ZF, pF) {
            this.biomeSelector = FF, this.chunkX = LF, this.chunkZ = yF, this.qr = EF, this.biomeIds = VF, this.stoneIds = UF, this.outer = ZF, this.js = pF
          }
          inner(FF, LF) {
            return FF >= this.chunkX && FF < this.chunkX + this.qr && LF >= this.chunkZ && LF < this.chunkZ + this.qr
          }
          biome(FF, LF) {
            if (this.inner(FF, LF)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(FF, LF));
            const yF = this.outer.get(FF, LF);
            return null === yF ? this.js.getOrGenerate(FF, LF)[0].biome : this.biomeSelector.getBiomeFromId(yF[Ty])
          }
          biomeId(FF, LF) {
            if (this.inner(FF, LF)) return this.biomeIds.get(FF, LF);
            const yF = this.outer.get(FF, LF);
            return null === yF ? this.js.getOrGenerate(FF, LF)[0].biomeId : yF[Ty]
          }
          stoneTypeId(FF, LF) {
            if (this.inner(FF, LF)) return this.stoneIds.get(FF, LF);
            const yF = this.outer.get(FF, LF);
            return null === yF ? this.js.getOrGenerate(FF, LF)[0].biomeModifiers.stoneTypeId : yF[iy]
          }
        }
        class LE {
          constructor(FF, LF) {
            this.native = FF, this.parts = LF
          }
          make(FF, LF) {
            const {
              parts: yF
            } = this, VF = yF.fixedPointPrefabTracker.fixedPointPrefabsForChunk(FF, LF);
            if (VF.length > AF.p) return null;
            const ZF = this.native.chunk(FF, LF, VF);
            if (null === ZF) return null;
            const pF = ZF.heightmap.slice(),
              uF = new EF.f(yF.qr, [FF, LF], ZF.biomeIds.slice()),
              HF = new EF.f(yF.qr, [FF, LF], ZF.stoneIds.slice()),
              NF = null === ZF.Xy ? null : ZF.Xy.slice(),
              rF = (this.native.hasSurface ? AF.z : 0) | (null === this.native.placement ? 0 : AF.x & this.native.placement.stages),
              CF = null !== NF && 0 !== rF ? this.native.surface(FF, LF, rF) : null,
              {
                nearestFixedPrefabInfoForChunk: JF,
                decodedFixedPointPrefabsForChunk: GF
              } = yF.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(FF, LF),
              eF = new xy(this.native, FF, LF, VF),
              bF = new EF.q(yF.biomeSelector),
              vF = new dy(eF, (() => yF.heightmapGenerator(bF, JF))),
              QF = EF.r.fromInner(pF, yF.qr, [FF, LF], UF.i.NumFields, vF),
              MF = null === NF ? yF.caveGenerator.getCaveHeightmapVals(FF, LF, QF) : yF.caveGenerator.getCaveHeightmapValsFromInner(FF, LF, QF, NF);
            return {
              mainBiomes: new FE(yF.biomeSelector, FF, LF, yF.qr, uF, HF, eF, bF),
              nearestFixedPrefabInfoForChunk: JF,
              decodedFixedPointPrefabsForChunk: GF,
              heightmapVals: QF,
              caveHeightmapVals: MF,
              biomeInfos: () => ({
                biomeIds: uF,
                stoneTypeIds: HF
              }),
              native: CF
            }
          }
        }
        const yE = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function EE(FF) {
          return 65535 & FF
        }

        function VE(FF) {
          if (!(FF instanceof iF.m)) return null;
          const LF = iF.m.prototype;
          if (yE.every((yF => FF[yF] === LF[yF]))) return {
            snowy: !1,
            topsoil: EE(FF.topsoilBlockType),
            lowsoil: EE(FF.lowsoilBlockType)
          };
          const yF = iF.mb.prototype;
          if (FF.getTopsoilBlock !== yF.getTopsoilBlock || FF.getLowsoilBlockType !== yF.getLowsoilBlockType || FF.getDryBedBlock !== LF.getDryBedBlock || FF.getStrataBlock !== LF.getStrataBlock) return null;
          const EF = [];
          for (const NF of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var VF;
            const LF = null === (VF = FF.blockMetadata) || void 0 === VF ? void 0 : VF[NF];
            if (void 0 === LF || null === LF) return null;
            EF.push(EE(LF.id))
          }
          const [UF, ZF, pF, uF, HF] = EF;
          return {
            snowy: !0,
            snow: UF,
            stone: ZF,
            grass: pF,
            rockyDirt: uF,
            dirt: HF
          }
        }
        class UE {
          constructor(FF, LF) {
            this.backend = FF, this.tables = LF, this.registration = void 0, this.registration = new AF.e(FF, (() => FF.addFill(LF.spec)))
          }
          base(FF, LF, yF, EF, VF, UF, pF, uF, HF, NF) {
            const rF = FF.data;
            if (!(rF instanceof Uint16Array) || 32768 !== rF.length || 0 !== FF.offset || 1024 !== FF.stride[0] || 32 !== FF.stride[1] || 1 !== FF.stride[2] || (0 | LF) !== LF || (0 | yF) !== yF || (0 | EF) !== EF) return !1;
            if (function(FF, LF) {
                return FF > LF.maxTerrainHeight + 1 && !(ZF.r.bedrockLevel >= FF && ZF.r.bedrockLevel < FF + 32)
              }(yF, NF)) return !1;
            const CF = this.backend,
              JF = this.registration.idNow();
            let GF = CF.fillBase(JF, LF, yF, EF);
            if (GF === AF.k) {
              const FF = function(FF, LF, yF, EF, VF, UF, ZF, pF, uF) {
                var HF, NF;
                if (16 !== UF.numCaveTypes || 32 !== UF.qr || UF.caveTypeToBlockIds !== FF.caveTypeToBlockIds || UF.caveTypePrioritization !== FF.caveTypePrioritization || !(ZF instanceof Int32Array) || !(uF.banks instanceof Int32Array) || !(uF.flora instanceof Int32Array)) return null;
                const rF = null !== (HF = null === (NF = EF.int16DataAt) || void 0 === NF ? void 0 : NF.call(EF, LF, yF)) && void 0 !== HF ? HF : null,
                  AF = VF.biomeIds.int16DataAt(LF, yF),
                  CF = VF.stoneTypeIds.int16DataAt(LF, yF),
                  JF = UF.int16DataAt(LF, yF);
                if (null === rF || null === AF || null === CF || null === JF) return null;
                const GF = new Float64Array(4 * pF.length);
                return pF.forEach(((FF, LF) => {
                  GF[4 * LF] = FF.x, GF[4 * LF + 1] = FF.y, GF[4 * LF + 2] = FF.z, GF[4 * LF + 3] = FF.Hp
                })), {
                  heightmap: rF,
                  biomeIds: AF,
                  stoneIds: CF,
                  Xy: JF,
                  LE: ZF,
                  ny: GF,
                  banks: uF.banks,
                  flora: uF.flora,
                  minTerrainHeight: uF.minTerrainHeight,
                  maxTerrainHeight: uF.maxTerrainHeight
                }
              }(this.tables, LF, EF, VF, UF, pF, uF, HF, NF);
              if (null === FF || !CF.fillColumn(JF, LF, EF, FF)) return !1;
              GF = CF.fillBase(JF, LF, yF, EF)
            }
            return GF === AF.i && (rF.set(CF.fillOut()), !0)
          }
        }

        function ZE(FF, LF) {
          var yF;
          return null === (yF = FF.distribution[LF]) || void 0 === yF ? void 0 : yF.value
        }
        const pE = 8,
          uE = 6;
        let HE = null;
        class NE {
          constructor(FF, LF, yF, VF, ZF, pF, uF, HF, NF, CF) {
            var JF, GF, eF, bF, QF, MF, wF, aF, RF;
            if (this.qr = FF, this.hashChunkContents = NF, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, !HE) {
              const FF = ZF ? 1750 : 125;
              HE = new rF.b("chunk columns", FF, 4e4)
            }
            this.chunkColumnInfos = HE.partition(), this.caveGenerator = new vF(VF, FF, LF, null !== (JF = null === uF || void 0 === uF ? void 0 : uF.Xy.Py) && void 0 !== JF ? JF : "Lava");
            const qF = new KL(LF, VF, FF, null !== (GF = null === uF || void 0 === uF ? void 0 : uF.LE) && void 0 !== GF ? GF : [...WL, ...null !== (eF = null === HF || void 0 === HF ? void 0 : HF.NE) && void 0 !== eF ? eF : []]),
              gF = {
                qr: FF,
                blockMetadata: LF,
                worldGenerator: this,
                seed: VF,
                biomeOpts: {
                  oreGenerator: qF
                }
              },
              fF = null !== (bF = null === uF || void 0 === uF ? void 0 : uF.jy) && void 0 !== bF ? bF : null,
              tF = null !== (QF = null === HF || void 0 === HF ? void 0 : HF.buildBiomes) && void 0 !== QF ? QF : null,
              XF = null !== fF ? (0, dF.e)(fF, gF) : null !== tF ? this.buildTerrainBiomes(tF, gF) : (0, dF.f)(gF);
            this.biomeSelector = new dF.d(this, qF, VF, FF, LF, XF), this.treeGenerator = new ly(this, this.biomeSelector, FF, VF, LF), this.fixedPointPrefabTracker = new TF.c(pF, FF), this.prefabGenerator = new Dy({
              seed: VF,
              qr: FF,
              blockMetadata: LF,
              itemMetadata: yF,
              typeSettings: {
                [UF.t.SURFACE]: {
                  densitySettings: {
                    [UF.p.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [UF.p.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [UF.p.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [UF.t.UNDERGROUND]: {
                  densitySettings: {
                    [UF.p.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [UF.p.HIGH]: null,
                    [UF.p.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new FL.f((0, FL.h)(VF)), this.heightmapPerturb = new EF.j([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${VF}HeightmapPerturb`);
            let kF = 0;
            for (const {
                amplitude: EF
              }
              of this.heightmapPerturb.customOctaves) kF += EF;
            this.waterBodyGenerator = new UL(this.biomeSelector, this.noWaterHeightmapGenerator, VF, FF, kF, this.needOutsideWaterDist, ZF, null === (MF = null === uF || void 0 === uF ? void 0 : uF.ty) || void 0 === MF || MF), this.caveDecorationGenerator = new nL(LF, FF, VF, null !== (wF = null === uF || void 0 === uF ? void 0 : uF.Xy.ny) && void 0 !== wF ? wF : null), this.surfaceGenerator = new mL(FF, this.biomeSelector, VF, LF), this.chunkFiller = new jy(FF, this.biomeSelector, this.treeGenerator, this.prefabGenerator, LF, qF, VF, CF), this.terrainParts = {
              qr: FF,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (FF, LF) => this.getClosestBiomesForChunk(FF, LF),
              heightmapGenerator: (FF, LF) => new FL.c(FF, LF, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
            };
            const PF = (0, AF.W)((() => CL(this)), this.caveGenerator.nativeCaves, (() => OL(this)), (() => dL(this)));
            this.nativeColumnTerrain = null === PF ? null : new LE(PF, this.terrainParts), this.nativePlacementLive = null !== (aF = null === PF || void 0 === PF || null === (RF = PF.placement) || void 0 === RF ? void 0 : RF.live) && void 0 !== aF ? aF : null, this.chunkFiller.nativeFill = function(FF) {
              const LF = (0, AF.X)();
              if (!AF.s || null === LF || ! function(FF) {
                  return void 0 !== FF.addFill && void 0 !== FF.fillColumn && void 0 !== FF.fillBase && void 0 !== FF.fillOut
                }(LF)) return null;
              const yF = FF();
              return null === yF ? null : new UE(LF, yF)
            }((() => function(FF) {
              const {
                biomeSelector: LF,
                chunkFiller: yF,
                caveGenerator: EF
              } = FF;
              if (32 !== FF.qr || !zL(yF, jy, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || 32 !== yF.qr || yF.biomeSelector !== LF || !zL(LF, dF.d, ["getBiomeFromId"]) || LF.anyStrata || !zL(yF.oreGenerator, KL, ["addOresToChunk"]) || 32 !== yF.oreGenerator.qr) return null;
              const VF = [];
              for (const CF of LF.jy) {
                const FF = VE(null === CF || void 0 === CF ? void 0 : CF.biome);
                if (null === FF) return null;
                VF.push(FF)
              }
              const {
                numCaveTypes: UF,
                caveTypeToBlockId: ZF,
                caveTypePrioritization: pF
              } = EF.caveMetadataForChunkCache;
              if (16 !== UF || !Array.isArray(ZF) || !Array.isArray(pF)) return null;
              const uF = [];
              for (const CF of pF) {
                if (!Number.isInteger(CF) || CF < 0 || CF >= 16) return null;
                uF.push(CF)
              }
              const HF = [];
              for (let CF = 0; CF < 16; CF++) {
                const FF = ZF[CF];
                if ("number" === typeof FF) HF.push({
                  block: EE(FF)
                });
                else if (uF.includes(CF)) {
                  const LF = xL(FF);
                  if (null === LF) return null;
                  HF.push({
                    sN: LF.spec,
                    values: LF.values.map(EE)
                  })
                } else HF.push({
                  block: 0
                })
              }
              const {
                bedrockId: NF,
                dirtId: rF,
                grassBlockId: AF
              } = yF;
              return {
                spec: {
                  jy: VF,
                  Xy: HF,
                  priority: uF,
                  bedrock: EE(NF),
                  dirt: EE(rF),
                  grass: EE(AF)
                },
                caveTypeToBlockIds: ZF,
                caveTypePrioritization: pF
              }
            }(this)))
          }
          getChunk(FF, LF, yF, EF) {
            try {
              const {
                specialBlocks: VF
              } = this.getChunkInternal(FF, LF, yF, EF);
              return {
                hash: this.hashChunkContents(FF.data, JSON.stringify(VF)),
                specialBlocks: VF
              }
            } catch (VF) {
              return console.log(VF.stack), void console.error(VF.stack)
            }
          }
          getDistToLakeEdge(FF, LF, yF) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(FF, LF, yF)
          }
          getOresForChunkColumn(FF, LF) {
            const yF = this.qr,
              EF = Math.floor(FF / yF) * yF,
              VF = Math.floor(LF / yF) * yF,
              UF = Math.floor(yF / 2);
            return this.getClosestBiomesForChunk(EF, VF).getOrGenerate(EF + UF, VF + UF)[0].biome.oreGenerator.getOreBlocksForChunk(EF, VF)
          }
          buildTerrainBiomes(FF, LF) {
            const yF = FF({
              ...LF,
              biomeAt: (FF, LF) => this.biomeSelector.getBiome(FF, LF).biome
            });
            if (0 === yF.length) throw new Error("A world-gen terrain must build at least one biome");
            const EF = new Map;
            for (const {
                biome: UF
              }
              of yF) {
              var VF;
              if ((null !== (VF = EF.get(UF.key)) && void 0 !== VF ? VF : UF) !== UF) throw new Error(`A world-gen terrain built two biomes keyed "${UF.key}"`);
              EF.set(UF.key, UF)
            }
            return [...yF]
          }
          getPrefabLootChests(FF, LF, yF, EF, VF) {
            const UF = new Map;
            for (const uF of this.prefabGenerator.getLootPrefabCentres(FF, LF, yF, EF, this.biomeSelector)) {
              var ZF;
              if (void 0 !== VF && uF.prefab.name !== VF) continue;
              const FF = `${Math.floor(uF.x/this.qr)}|${Math.floor(uF.z/this.qr)}`,
                LF = null !== (ZF = UF.get(FF)) && void 0 !== ZF ? ZF : [];
              LF.push(uF), UF.set(FF, LF)
            }
            const pF = [];
            for (const uF of UF.values()) {
              const FF = Math.floor(uF[0].x / this.qr) * this.qr,
                LF = Math.floor(uF[0].z / this.qr) * this.qr,
                {
                  mainBiomes: yF,
                  nearestFixedPrefabInfoForChunk: EF,
                  heightmapVals: VF,
                  caveHeightmapVals: UF
                } = this.getColumnTerrain(FF, LF),
                ZF = this.prefabGenerator.getPrefabsForChunk(FF, LF, VF, yF, UF, EF, this.biomeSelector);
              for (const HF of ZF) {
                if (!uF.some((FF => FF.x === HF.centreX && FF.z === HF.centreZ && FF.prefab === HF.prefab))) continue;
                const FF = null !== HF.prefab.undergroundYInterval;
                for (const {
                    x: LF,
                    y: yF,
                    z: EF
                  }
                  of HF.chestLocationToQuality.entries()) pF.push({
                  x: LF,
                  y: yF,
                  z: EF,
                  underground: FF,
                  vy: HF.prefab.name
                })
              }
            }
            return pF
          }
          getChunkInternal(FF, LF, yF, EF) {
            const {
              biomeInfos: VF,
              heightmapVals: UF,
              caveHeightmapVals: ZF,
              treesForChunk: pF,
              chunkPrefabs: uF,
              chunkOres: HF,
              decodedFixedPointPrefabsForChunk: NF,
              caveDecorations: rF,
              surface: AF
            } = this.getInfoForChunkColumn(LF, EF);
            return this.chunkFiller.fillChunk(FF, LF, yF, EF, UF, pF, uF, ZF, HF, VF, NF, rF, AF)
          }
          getInfoForChunkColumn(FF, LF) {
            var yF, EF, VF;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === FF && this.mostRecentlyAccessedChunkColumnPos[1] === LF) return this.mostRecentlyAccessedChunkColumn;
            const UF = this.chunkColumnInfos.get(FF, LF);
            if (UF) return this.mostRecentlyAccessedChunkColumnPos[0] = FF, this.mostRecentlyAccessedChunkColumnPos[1] = LF, this.mostRecentlyAccessedChunkColumn = UF, UF;
            const ZF = this.getColumnTerrain(FF, LF),
              {
                mainBiomes: pF,
                nearestFixedPrefabInfoForChunk: uF,
                decodedFixedPointPrefabsForChunk: HF,
                heightmapVals: NF,
                caveHeightmapVals: rF,
                native: AF
              } = ZF,
              CF = null !== AF && void 0 !== AF && AF.prefabs && null !== this.nativePlacementLive ? function(FF, LF, yF) {
                const EF = [];
                let VF = 0;
                for (; VF < FF.length;) {
                  if (VF + pE > FF.length) return null;
                  const UF = LF.prefabs[FF[VF]],
                    ZF = FF[VF + 6],
                    pF = FF[VF + 7],
                    uF = VF + pE + ZF + pF;
                  if (void 0 === UF || ZF !== UF.chestLocations.length || pF !== UF.spawnerBlockLocations.length || uF > FF.length) return null;
                  const HF = UF.transformationsEnabled ? LF.rotationValues[FF[VF + 3]] : 0,
                    NF = !!UF.transformationsEnabled && LF.mirrorValues[FF[VF + 4]];
                  if (void 0 === HF || void 0 === NF) return null;
                  const rF = [];
                  for (let LF = 0; LF < ZF; LF++) {
                    const yF = ZE(UF.chestLocations[LF].qualityDistribution, FF[VF + pE + LF]);
                    if (void 0 === yF) return null;
                    rF.push(yF)
                  }
                  const AF = [];
                  for (let LF = 0; LF < pF; LF++) {
                    const yF = ZE(UF.spawnerBlockLocations[LF].mobTypeDistribution, FF[VF + pE + ZF + LF]);
                    if (void 0 === yF) return null;
                    AF.push(yF)
                  }
                  const CF = cy(UF, FF[VF + 1], FF[VF + 2], HF, NF);
                  EF.push(yF.prefabAtPoint(CF, HF, NF, FF[VF + 5], rF, AF)), VF = uF
                }
                return EF
              }(AF.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              JF = null !== CF && void 0 !== CF ? CF : this.prefabGenerator.getPrefabsForChunk(FF, LF, NF, pF, rF, uF, this.biomeSelector),
              GF = null !== AF && void 0 !== AF && AF.trees ? function(FF) {
                const LF = [];
                for (let yF = 0; yF + uE <= FF.length; yF += uE) LF.push({
                  treeX: FF[yF],
                  treeZ: FF[yF + 1],
                  trunkBase: FF[yF + 2],
                  height: FF[yF + 3],
                  vineDir: FF[yF + 4],
                  treeType: FF[yF + 5]
                });
                return LF
              }(AF.trees) : this.treeGenerator.getTreesForChunk(FF, LF, NF, pF, rF, JF, uF);
            let eF = null !== (yF = null === AF || void 0 === AF ? void 0 : AF.LE) && void 0 !== yF ? yF : null;
            if (null === eF) {
              eF = pF.biome(FF + Math.floor(this.qr / 2), LF + Math.floor(this.qr / 2)).oreGenerator.getOreBlocksForChunk(FF, LF)
            }
            const bF = null !== (EF = null === AF || void 0 === AF ? void 0 : AF.ny) && void 0 !== EF ? EF : this.caveDecorationGenerator.getDecorationsForChunkColumn(FF, LF, NF, rF),
              vF = ZF.biomeInfos(),
              QF = null !== (VF = null === AF || void 0 === AF ? void 0 : AF.surface) && void 0 !== VF ? VF : this.surfaceGenerator.getInfoForChunkColumn(FF, LF, NF, rF, vF, uF),
              MF = {
                biomeInfos: vF,
                heightmapVals: NF.viewJustInnerChunk(),
                caveHeightmapVals: rF.viewJustInnerChunk(),
                treesForChunk: GF,
                chunkPrefabs: JF,
                chunkOres: eF,
                decodedFixedPointPrefabsForChunk: HF,
                caveDecorations: bF,
                surface: QF
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = FF, this.mostRecentlyAccessedChunkColumnPos[1] = LF, this.mostRecentlyAccessedChunkColumn = MF, this.chunkColumnInfos.set(FF, LF, MF), MF
          }
          getColumnTerrain(FF, LF) {
            var yF, VF;
            return null !== (yF = null === (VF = this.nativeColumnTerrain) || void 0 === VF ? void 0 : VF.make(FF, LF)) && void 0 !== yF ? yF : function(FF, LF, yF) {
              const VF = FF.closestBiomesForChunk(LF, yF),
                {
                  nearestFixedPrefabInfoForChunk: ZF,
                  decodedFixedPointPrefabsForChunk: pF
                } = FF.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(LF, yF),
                uF = FF.heightmapGenerator(VF, ZF),
                HF = EF.r.create(FF.qr, [LF, yF], UF.i.NumFields, uF),
                NF = FF.caveGenerator.getCaveHeightmapVals(LF, yF, HF),
                rF = new Yy(VF);
              return {
                mainBiomes: rF,
                nearestFixedPrefabInfoForChunk: ZF,
                decodedFixedPointPrefabsForChunk: pF,
                heightmapVals: HF,
                caveHeightmapVals: NF,
                biomeInfos: () => FF.biomeSelector.getBiomeInfoForChunkFill(LF, yF, rF),
                native: null
              }
            }(this.terrainParts, FF, LF)
          }
          getClosestBiomesForChunk(FF, LF) {
            return EF.v.create(this.qr, [FF, LF], this.biomeSelector)
          }
        }
      },
      66121: (FF, LF, yF) => {
        yF.d(LF, {
          B: () => uF,
          E: () => HF,
          I: () => UF,
          M: () => VF,
          O: () => ZF,
          P: () => RF,
          S: () => tF,
          U: () => wF,
          W: () => gF,
          X: () => vF,
          Y: () => bF,
          e: () => QF,
          i: () => JF,
          k: () => GF,
          m: () => CF,
          p: () => EF,
          s: () => AF,
          t: () => rF,
          x: () => NF,
          z: () => pF
        });
        const EF = 16,
          VF = 1,
          UF = 2,
          ZF = 4,
          pF = VF | UF | ZF,
          uF = 8,
          HF = 16,
          NF = uF,
          rF = !0,
          AF = !0,
          CF = 0,
          JF = 1,
          GF = 2;
        let eF = null;

        function bF(FF, LF) {
          const yF = eF;
          eF = FF;
          try {
            return LF()
          } finally {
            eF = yF
          }
        }

        function vF() {
          return eF
        }
        class QF {
          constructor(FF, LF) {
            this.backend = FF, this.add = LF, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation && this.register(), this.id
          }
          register() {
            const FF = this.backend.generation;
            this.id = this.add(), this.generation = FF
          }
        }
        class MF {
          constructor(FF, LF, yF, EF, VF) {
            this.backend = FF, this.registration = void 0, this.registration = new QF(FF, (() => void 0 === VF ? FF.addOctaves(LF, yF, EF) : FF.addThreshold(LF, yF, EF, VF.remaining, VF.low, VF.high)))
          }
          getOctaves(FF, LF) {
            return this.backend.octaves(this.registration.idNow(), FF, LF)
          }
        }

        function wF(FF, LF, yF) {
          const EF = eF;
          if (null === EF) return null;
          const VF = LF.map(((LF, yF) => `${FF}${yF}`)),
            UF = LF.map((FF => {
              let {
                amplitude: LF
              } = FF;
              return LF
            })),
            ZF = LF.map((FF => {
              let {
                frequency: LF
              } = FF;
              return LF
            }));
          return new MF(EF, VF, UF, ZF, yF)
        }
        class aF {
          constructor(FF, LF) {
            this.backend = FF, this.registration = void 0, this.registration = new QF(FF, (() => FF.addCaves(LF)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(FF, LF, yF) {
            return this.backend.cavesChunk(this.registration.idNow(), FF, LF, yF)
          }
          column(FF, LF, yF, EF) {
            return this.backend.cavesColumn(this.registration.idNow(), FF, LF, yF, EF)
          }
        }

        function RF(FF) {
          return null === eF ? null : new aF(eF, FF)
        }
        class qF {
          constructor(FF, LF, yF, EF, VF) {
            this.backend = FF, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== EF, this.placement = VF, this.registration = new QF(FF, (() => FF.addTerrain(LF, null === yF ? null : yF.idNow(), EF, null === VF ? null : VF.spec)))
          }
          chunk(FF, LF, yF) {
            return this.backend.terrainChunk(this.registration.idNow(), FF, LF, yF)
          }
          column(FF, LF, yF, EF, VF) {
            return this.backend.terrainColumn(this.registration.idNow(), FF, LF, yF, EF, VF)
          }
          surface(FF, LF, yF) {
            return this.backend.terrainSurface(this.registration.idNow(), FF, LF, yF)
          }
        }

        function gF(FF, LF, yF, EF) {
          const VF = eF;
          if (null === VF) return null;
          const UF = FF();
          return null === UF ? null : new qF(VF, UF, LF, null === LF ? null : yF(), null === LF ? null : EF())
        }
        class fF {
          constructor(FF, LF) {
            this.backend = FF, this.registration = void 0, this.registration = new QF(FF, (() => FF.addLoot(LF)))
          }
          chest(FF, LF, yF, EF) {
            return this.backend.lootChest(this.registration.idNow(), FF, LF, yF, EF)
          }
        }

        function tF(FF) {
          const LF = eF;
          if (null === LF) return null;
          const yF = FF();
          return null === yF ? null : new fF(LF, yF)
        }
      },
      66109: (FF, LF, yF) => {
        yF.d(LF, {
          b: () => BF,
          f: () => fF,
          j: () => qF,
          m: () => gF,
          q: () => nF,
          r: () => cF,
          v: () => PF,
          x: () => wF,
          A: () => MF,
          D: () => RF,
          F: () => eF,
          I: () => aF,
          J: () => QF,
          M: () => vF
        });
        var EF = yF(66074),
          VF = yF.n(EF);
        const UF = .5 * (Math.sqrt(3) - 1),
          ZF = (3 - Math.sqrt(3)) / 6,
          pF = 1 / 3,
          uF = 1 / 6,
          HF = (Math.sqrt(5) - 1) / 4,
          NF = (5 - Math.sqrt(5)) / 20,
          rF = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          AF = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const CF = class {
          constructor() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const LF = "function" == typeof FF ? FF : function(FF) {
              let LF = 0,
                yF = 0,
                EF = 0,
                VF = 1;
              const UF = function() {
                let FF = 4022871197;
                return function(LF) {
                  LF = LF.toString();
                  for (let yF = 0; yF < LF.length; yF++) {
                    FF += LF.charCodeAt(yF);
                    let EF = .02519603282416938 * FF;
                    FF = EF >>> 0, EF -= FF, EF *= FF, FF = EF >>> 0, EF -= FF, FF += 4294967296 * EF
                  }
                  return 2.3283064365386963e-10 * (FF >>> 0)
                }
              }();
              LF = UF(" "), yF = UF(" "), EF = UF(" "), LF -= UF(FF), LF < 0 && (LF += 1);
              yF -= UF(FF), yF < 0 && (yF += 1);
              EF -= UF(FF), EF < 0 && (EF += 1);
              return function() {
                const FF = 2091639 * LF + 2.3283064365386963e-10 * VF;
                return LF = yF, yF = EF, EF = FF - (VF = 0 | FF)
              }
            }(FF);
            this.p = function(FF) {
              const LF = new Uint8Array(256);
              for (let yF = 0; yF < 256; yF++) LF[yF] = yF;
              for (let yF = 0; yF < 255; yF++) {
                const EF = yF + ~~(FF() * (256 - yF)),
                  VF = LF[yF];
                LF[yF] = LF[EF], LF[EF] = VF
              }
              return LF
            }(LF), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let yF = 0; yF < 512; yF++) this.perm[yF] = this.p[255 & yF], this.permMod12[yF] = this.perm[yF] % 12
          }
          noise2D(FF, LF) {
            const yF = this.permMod12,
              EF = this.perm;
            let VF = 0,
              pF = 0,
              uF = 0;
            const HF = (FF + LF) * UF,
              NF = Math.floor(FF + HF),
              AF = Math.floor(LF + HF),
              CF = (NF + AF) * ZF,
              JF = FF - (NF - CF),
              GF = LF - (AF - CF);
            let eF, bF;
            JF > GF ? (eF = 1, bF = 0) : (eF = 0, bF = 1);
            const vF = JF - eF + ZF,
              QF = GF - bF + ZF,
              MF = JF - 1 + 2 * ZF,
              wF = GF - 1 + 2 * ZF,
              aF = 255 & NF,
              RF = 255 & AF;
            let qF = .5 - JF * JF - GF * GF;
            if (qF >= 0) {
              const FF = 3 * yF[aF + EF[RF]];
              qF *= qF, VF = qF * qF * (rF[FF] * JF + rF[FF + 1] * GF)
            }
            let gF = .5 - vF * vF - QF * QF;
            if (gF >= 0) {
              const FF = 3 * yF[aF + eF + EF[RF + bF]];
              gF *= gF, pF = gF * gF * (rF[FF] * vF + rF[FF + 1] * QF)
            }
            let fF = .5 - MF * MF - wF * wF;
            if (fF >= 0) {
              const FF = 3 * yF[aF + 1 + EF[RF + 1]];
              fF *= fF, uF = fF * fF * (rF[FF] * MF + rF[FF + 1] * wF)
            }
            return 70 * (VF + pF + uF)
          }
          noise3D(FF, LF, yF) {
            const EF = this.permMod12,
              VF = this.perm;
            let UF, ZF, HF, NF;
            const AF = (FF + LF + yF) * pF,
              CF = Math.floor(FF + AF),
              JF = Math.floor(LF + AF),
              GF = Math.floor(yF + AF),
              eF = (CF + JF + GF) * uF,
              bF = FF - (CF - eF),
              vF = LF - (JF - eF),
              QF = yF - (GF - eF);
            let MF, wF, aF, RF, qF, gF;
            bF >= vF ? vF >= QF ? (MF = 1, wF = 0, aF = 0, RF = 1, qF = 1, gF = 0) : bF >= QF ? (MF = 1, wF = 0, aF = 0, RF = 1, qF = 0, gF = 1) : (MF = 0, wF = 0, aF = 1, RF = 1, qF = 0, gF = 1) : vF < QF ? (MF = 0, wF = 0, aF = 1, RF = 0, qF = 1, gF = 1) : bF < QF ? (MF = 0, wF = 1, aF = 0, RF = 0, qF = 1, gF = 1) : (MF = 0, wF = 1, aF = 0, RF = 1, qF = 1, gF = 0);
            const fF = bF - MF + uF,
              tF = vF - wF + uF,
              XF = QF - aF + uF,
              kF = bF - RF + 2 * uF,
              PF = vF - qF + 2 * uF,
              nF = QF - gF + 2 * uF,
              IF = bF - 1 + .5,
              DF = vF - 1 + .5,
              WF = QF - 1 + .5,
              KF = 255 & CF,
              cF = 255 & JF,
              mF = 255 & GF;
            let hF = .6 - bF * bF - vF * vF - QF * QF;
            if (hF < 0) UF = 0;
            else {
              const FF = 3 * EF[KF + VF[cF + VF[mF]]];
              hF *= hF, UF = hF * hF * (rF[FF] * bF + rF[FF + 1] * vF + rF[FF + 2] * QF)
            }
            let zF = .6 - fF * fF - tF * tF - XF * XF;
            if (zF < 0) ZF = 0;
            else {
              const FF = 3 * EF[KF + MF + VF[cF + wF + VF[mF + aF]]];
              zF *= zF, ZF = zF * zF * (rF[FF] * fF + rF[FF + 1] * tF + rF[FF + 2] * XF)
            }
            let BF = .6 - kF * kF - PF * PF - nF * nF;
            if (BF < 0) HF = 0;
            else {
              const FF = 3 * EF[KF + RF + VF[cF + qF + VF[mF + gF]]];
              BF *= BF, HF = BF * BF * (rF[FF] * kF + rF[FF + 1] * PF + rF[FF + 2] * nF)
            }
            let oF = .6 - IF * IF - DF * DF - WF * WF;
            if (oF < 0) NF = 0;
            else {
              const FF = 3 * EF[KF + 1 + VF[cF + 1 + VF[mF + 1]]];
              oF *= oF, NF = oF * oF * (rF[FF] * IF + rF[FF + 1] * DF + rF[FF + 2] * WF)
            }
            return 32 * (UF + ZF + HF + NF)
          }
          noise4D(FF, LF, yF, EF) {
            const VF = this.perm;
            let UF, ZF, pF, uF, rF;
            const CF = (FF + LF + yF + EF) * HF,
              JF = Math.floor(FF + CF),
              GF = Math.floor(LF + CF),
              eF = Math.floor(yF + CF),
              bF = Math.floor(EF + CF),
              vF = (JF + GF + eF + bF) * NF,
              QF = FF - (JF - vF),
              MF = LF - (GF - vF),
              wF = yF - (eF - vF),
              aF = EF - (bF - vF);
            let RF = 0,
              qF = 0,
              gF = 0,
              fF = 0;
            QF > MF ? RF++ : qF++, QF > wF ? RF++ : gF++, QF > aF ? RF++ : fF++, MF > wF ? qF++ : gF++, MF > aF ? qF++ : fF++, wF > aF ? gF++ : fF++;
            const tF = RF >= 3 ? 1 : 0,
              XF = qF >= 3 ? 1 : 0,
              kF = gF >= 3 ? 1 : 0,
              PF = fF >= 3 ? 1 : 0,
              nF = RF >= 2 ? 1 : 0,
              IF = qF >= 2 ? 1 : 0,
              DF = gF >= 2 ? 1 : 0,
              WF = fF >= 2 ? 1 : 0,
              KF = RF >= 1 ? 1 : 0,
              cF = qF >= 1 ? 1 : 0,
              mF = gF >= 1 ? 1 : 0,
              hF = fF >= 1 ? 1 : 0,
              zF = QF - tF + NF,
              BF = MF - XF + NF,
              oF = wF - kF + NF,
              sF = aF - PF + NF,
              SF = QF - nF + 2 * NF,
              lF = MF - IF + 2 * NF,
              OF = wF - DF + 2 * NF,
              jF = aF - WF + 2 * NF,
              YF = QF - KF + 3 * NF,
              xF = MF - cF + 3 * NF,
              TF = wF - mF + 3 * NF,
              iF = aF - hF + 3 * NF,
              dF = QF - 1 + 4 * NF,
              FL = MF - 1 + 4 * NF,
              LL = wF - 1 + 4 * NF,
              yL = aF - 1 + 4 * NF,
              EL = 255 & JF,
              VL = 255 & GF,
              UL = 255 & eF,
              ZL = 255 & bF;
            let pL = .6 - QF * QF - MF * MF - wF * wF - aF * aF;
            if (pL < 0) UF = 0;
            else {
              const FF = VF[EL + VF[VL + VF[UL + VF[ZL]]]] % 32 * 4;
              pL *= pL, UF = pL * pL * (AF[FF] * QF + AF[FF + 1] * MF + AF[FF + 2] * wF + AF[FF + 3] * aF)
            }
            let uL = .6 - zF * zF - BF * BF - oF * oF - sF * sF;
            if (uL < 0) ZF = 0;
            else {
              const FF = VF[EL + tF + VF[VL + XF + VF[UL + kF + VF[ZL + PF]]]] % 32 * 4;
              uL *= uL, ZF = uL * uL * (AF[FF] * zF + AF[FF + 1] * BF + AF[FF + 2] * oF + AF[FF + 3] * sF)
            }
            let HL = .6 - SF * SF - lF * lF - OF * OF - jF * jF;
            if (HL < 0) pF = 0;
            else {
              const FF = VF[EL + nF + VF[VL + IF + VF[UL + DF + VF[ZL + WF]]]] % 32 * 4;
              HL *= HL, pF = HL * HL * (AF[FF] * SF + AF[FF + 1] * lF + AF[FF + 2] * OF + AF[FF + 3] * jF)
            }
            let NL = .6 - YF * YF - xF * xF - TF * TF - iF * iF;
            if (NL < 0) uF = 0;
            else {
              const FF = VF[EL + KF + VF[VL + cF + VF[UL + mF + VF[ZL + hF]]]] % 32 * 4;
              NL *= NL, uF = NL * NL * (AF[FF] * YF + AF[FF + 1] * xF + AF[FF + 2] * TF + AF[FF + 3] * iF)
            }
            let rL = .6 - dF * dF - FL * FL - LL * LL - yL * yL;
            if (rL < 0) rF = 0;
            else {
              const FF = VF[EL + 1 + VF[VL + 1 + VF[UL + 1 + VF[ZL + 1]]]] % 32 * 4;
              rL *= rL, rF = rL * rL * (AF[FF] * dF + AF[FF + 1] * FL + AF[FF + 2] * LL + AF[FF + 3] * yL)
            }
            return 27 * (UF + ZF + pF + uF + rF)
          }
        };
        var JF = yF(66115),
          GF = yF(66121);

        function eF(FF, LF, yF) {
          return Math.abs(FF[0] - LF) + Math.abs(FF[1] - yF)
        }

        function bF(FF, LF) {
          const yF = FF[0] - LF[0],
            EF = FF[1] - LF[1];
          return yF * yF + EF * EF
        }

        function vF(FF, LF, yF) {
          const EF = FF[0] - LF,
            VF = FF[1] - yF;
          return EF * EF + VF * VF
        }

        function QF(FF, LF, yF) {
          const EF = FF[0] - LF,
            VF = FF[1] - yF;
          return Math.sqrt(EF * EF + VF * VF)
        }

        function MF(FF, LF, yF) {
          const EF = bF(LF, yF),
            VF = ((FF[0] - LF[0]) * (yF[0] - LF[0]) + (FF[1] - LF[1]) * (yF[1] - LF[1])) / EF;
          let UF, ZF, pF;
          return VF < 0 ? (UF = LF[0], ZF = LF[1], pF = 0) : VF > 1 ? (UF = yF[0], ZF = yF[1], pF = 1) : (UF = LF[0] + VF * (yF[0] - LF[0]), ZF = LF[1] + VF * (yF[1] - LF[1]), pF = VF), {
            sN: QF(FF, UF, ZF),
            fracAlong: pF,
            lineSegmentLength: Math.sqrt(EF)
          }
        }

        function wF(FF, LF, yF) {
          const EF = bF(LF, yF),
            VF = ((FF[0] - LF[0]) * (yF[0] - LF[0]) + (FF[1] - LF[1]) * (yF[1] - LF[1])) / EF;
          return QF(FF, LF[0] + VF * (yF[0] - LF[0]), LF[1] + VF * (yF[1] - LF[1]))
        }

        function aF(FF) {
          if (Math.abs(FF[0]) < 1e-4) FF[0] = 0, FF[1] = 1;
          else {
            const LF = Math.sqrt(FF[0] * FF[0] + FF[1] * FF[1]);
            FF[0] = FF[0] / LF, FF[1] = FF[1] / LF
          }
        }

        function RF(FF) {
          let LF = 0;
          for (const {
              amplitude: yF
            }
            of FF.customOctaves) LF += yF;
          return LF
        }
        class qF {
          constructor(FF, LF) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== LF, "Seed must be defined"), this.customOctaves = FF, this.seed = LF, this.native = (0, GF.U)(LF, FF), null === this.native)
              for (let yF = 0; yF < FF.length; yF++) this._simplexes.push(new CF(`${LF}${yF}`))
          }
          maxMagnitude() {
            let FF = 1;
            for (const {
                amplitude: LF
              }
              of this.customOctaves) FF += Math.abs(LF);
            return FF
          }
          getOctaves(FF, LF) {
            if (null !== this.native) return this.native.getOctaves(FF, LF);
            let yF = 0;
            for (let EF = 0; EF < this.customOctaves.length; EF++) {
              const {
                amplitude: VF,
                frequency: UF
              } = this.customOctaves[EF];
              yF += this._simplexes[EF].noise2D(FF * UF, LF * UF) * VF
            }
            return yF
          }
        }
        class gF {
          constructor(FF, LF, yF) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== yF, "Seed must be defined"), this.customOctaves = FF, this.threshold = LF, this.remainingAmplitudes = new Array(FF.length);
            let EF = 0;
            for (let VF = this.remainingAmplitudes.length - 1; VF >= 0; VF--) EF += this.customOctaves[VF].amplitude, this.remainingAmplitudes[VF] = EF;
            if (this.native = (0, GF.U)(yF, FF, {
                remaining: this.remainingAmplitudes,
                low: LF.low,
                high: LF.high
              }), null === this.native)
              for (let VF = 0; VF < FF.length; VF++) this._simplexes.push(new CF(`${yF}${VF}`))
          }
          getOctaves(FF, LF) {
            if (null !== this.native) return this.native.getOctaves(FF, LF);
            let yF = 0;
            for (let EF = 0; EF < this.customOctaves.length; EF++) {
              if (yF - this.remainingAmplitudes[EF] > this.threshold.high || yF + this.remainingAmplitudes[EF] < this.threshold.low) return JF.b;
              const {
                amplitude: VF,
                frequency: UF
              } = this.customOctaves[EF];
              yF += this._simplexes[EF].noise2D(FF * UF, LF * UF) * VF
            }
            return yF
          }
        }
        class fF {
          constructor(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(FF * FF);
            this.chunkBottomLeft = LF, this.array = void 0, this.array = VF()(yF, [FF, FF])
          }
          set(FF, LF, yF) {
            this.array.set(FF - this.chunkBottomLeft[0], LF - this.chunkBottomLeft[1], yF)
          }
          get(FF, LF) {
            return this.array.get(FF - this.chunkBottomLeft[0], LF - this.chunkBottomLeft[1])
          }
          int16DataAt(FF, LF) {
            return this.chunkBottomLeft[0] === FF && this.chunkBottomLeft[1] === LF ? this.array.data : null
          }
        }
        class tF {
          constructor(FF, LF, yF, EF) {
            let UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(FF * FF * yF * EF);
            if (this.chunkBottomLeft = LF, this.chunkTopRight = void 0, this.array = void 0, UF.length !== FF * FF * yF * EF) throw new Error(`Int16FourDArray data holds ${UF.length} values, not ${FF*FF*yF*EF}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + FF - 1, this.chunkBottomLeft[1] + FF - 1], this.array = VF()(UF, [FF, FF, yF, EF])
          }
          isInBounds(FF, LF) {
            return FF >= this.chunkBottomLeft[0] && FF <= this.chunkTopRight[0] && LF >= this.chunkBottomLeft[1] && LF <= this.chunkTopRight[1]
          }
          set(FF, LF, yF, EF, VF) {
            this.array.set(FF - this.chunkBottomLeft[0], LF - this.chunkBottomLeft[1], yF, EF, VF)
          }
          get(FF, LF, yF, EF) {
            return this.array.get(FF - this.chunkBottomLeft[0], LF - this.chunkBottomLeft[1], yF, EF)
          }
          int16DataAt(FF, LF) {
            return this.chunkBottomLeft[0] === FF && this.chunkBottomLeft[1] === LF ? this.array.data : null
          }
          fill(FF) {
            for (let LF = 0; LF < this.array.shape[0]; LF++)
              for (let yF = 0; yF < this.array.shape[1]; yF++)
                for (let EF = 0; EF < this.array.shape[2]; EF++)
                  for (let VF = 0; VF < this.array.shape[3]; VF++) this.array.set(LF, yF, EF, VF, FF)
          }
        }
        class XF {
          constructor(FF, LF, yF) {
            let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(FF * FF * yF);
            this.chunkBottomLeft = LF, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + FF - 1, this.chunkBottomLeft[1] + FF - 1], this.array = VF()(EF, [FF, FF, yF])
          }
          isInBounds(FF, LF) {
            return FF >= this.chunkBottomLeft[0] && FF <= this.chunkTopRight[0] && LF >= this.chunkBottomLeft[1] && LF <= this.chunkTopRight[1]
          }
          set(FF, LF, yF, EF) {
            this.array.set(FF - this.chunkBottomLeft[0], LF - this.chunkBottomLeft[1], yF, EF)
          }
          get(FF, LF, yF) {
            return this.array.get(FF - this.chunkBottomLeft[0], LF - this.chunkBottomLeft[1], yF)
          }
          int16DataAt(FF, LF) {
            return this.chunkBottomLeft[0] === FF && this.chunkBottomLeft[1] === LF ? this.array.data : null
          }
        }
        class kF {
          constructor(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = LF, this.needOutsideChunkDist = yF, this.chunkTopRight = void 0, this.array = void 0;
            const EF = FF + 2 * yF,
              UF = new Array(EF * EF);
            this.chunkTopRight = [this.chunkBottomLeft[0] + FF - 1, this.chunkBottomLeft[1] + FF - 1], this.array = VF()(UF, [EF, EF])
          }
          isInBounds(FF, LF) {
            return FF >= this.chunkBottomLeft[0] && FF <= this.chunkTopRight[0] && LF >= this.chunkBottomLeft[1] && LF <= this.chunkTopRight[1]
          }
          set(FF, LF, yF) {
            this.array.set(FF - this.chunkBottomLeft[0] + this.needOutsideChunkDist, LF - this.chunkBottomLeft[1] + this.needOutsideChunkDist, yF)
          }
          get(FF, LF) {
            return this.array.get(FF - this.chunkBottomLeft[0] + this.needOutsideChunkDist, LF - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class PF {
          constructor(FF, LF) {
            this.innerContiguousArray = FF, this.generator = LF, this.outerSparseArray = []
          }
          static create(FF, LF, yF) {
            const EF = new kF(FF, LF);
            for (let VF = LF[0]; VF < LF[0] + FF; VF++)
              for (let UF = LF[1]; UF < LF[1] + FF; UF++) {
                const FF = yF.generate(VF, UF);
                EF.set(VF, UF, FF)
              }
            return new PF(EF, yF)
          }
          getOrGenerate(FF, LF) {
            var yF;
            if (this.innerContiguousArray.isInBounds(FF, LF)) return this.innerContiguousArray.get(FF, LF);
            let EF = null === (yF = this.outerSparseArray[FF]) || void 0 === yF ? void 0 : yF[LF];
            return void 0 !== EF || (EF = this.generator.generate(FF, LF), this.outerSparseArray[FF] || (this.outerSparseArray[FF] = []), this.outerSparseArray[FF][LF] = EF), EF
          }
        }
        class nF {
          constructor(FF) {
            this.generator = FF, this.cache = new Map
          }
          getOrGenerate(FF, LF) {
            let yF = this.cache.get(FF);
            if (void 0 !== yF) {
              const FF = yF.get(LF);
              if (void 0 !== FF) return FF
            } else yF = new Map, this.cache.set(FF, yF);
            const EF = this.generator.generate(FF, LF);
            return yF.set(LF, EF), EF
          }
        }
        class IF {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(FF, LF) {
            if (FF !== this.lastX || LF !== this.lastZ) {
              var yF;
              const EF = null === (yF = this.columns[FF]) || void 0 === yF ? void 0 : yF[LF];
              if (void 0 === EF) return;
              this.keep(FF, LF, EF)
            }
            return this.lastColumn
          }
          getOrCreate(FF, LF) {
            return FF === this.lastX && LF === this.lastZ || this.keep(FF, LF, (this.columns[FF] ??= [])[LF] ??= []), this.lastColumn
          }
          keep(FF, LF, yF) {
            this.lastX = FF, this.lastZ = LF, this.lastColumn = yF
          }
        }
        class DF {
          constructor() {
            this.columns = new IF
          }
          get(FF, LF, yF) {
            var EF;
            return null === (EF = this.columns.get(FF, LF)) || void 0 === EF ? void 0 : EF[yF]
          }
          set(FF, LF, yF, EF) {
            this.columns.getOrCreate(FF, LF)[yF] = EF
          }
        }
        class WF {
          constructor(FF, LF) {
            this.outerSparseArray = FF, this.innerContiguousArray = LF
          }
          get(FF, LF, yF) {
            if (this.innerContiguousArray.isInBounds(FF, LF)) return this.innerContiguousArray.get(FF, LF, yF);
            const EF = this.outerSparseArray.get(FF, LF, yF);
            if (void 0 === EF) throw new Error(`Number not found for x=${FF}, z=${LF}, thirdIndex=${yF}`);
            return EF
          }
          int16DataAt(FF, LF) {
            return this.innerContiguousArray.int16DataAt(FF, LF)
          }
        }
        const KF = new class {
          get(FF, LF, yF) {}
        };
        class cF {
          constructor(FF, LF) {
            this.innerContiguousArray = FF, this.generator = LF, this.outerSparseArray = new DF
          }
          static create(FF, LF, yF, EF) {
            const VF = new XF(FF, LF, yF);
            for (let UF = LF[0]; UF < LF[0] + FF; UF++)
              for (let yF = LF[1]; yF < LF[1] + FF; yF++) EF.generateAndSet(UF, yF, VF);
            return new cF(VF, EF)
          }
          static fromInner(FF, LF, yF, EF, VF) {
            return new cF(new XF(LF, yF, EF, FF), VF)
          }
          getOrGenerate(FF, LF, yF) {
            if (this.innerContiguousArray.isInBounds(FF, LF)) return this.innerContiguousArray.get(FF, LF, yF);
            {
              const EF = this.outerSparseArray.get(FF, LF, yF);
              if (void 0 !== EF) return EF
            }
            return this.generator.generateAndSet(FF, LF, this.outerSparseArray), this.outerSparseArray.get(FF, LF, yF)
          }
          viewJustInnerChunk() {
            return new WF(KF, this.innerContiguousArray)
          }
        }
        class mF {
          constructor() {
            this.columns = new IF
          }
          get(FF, LF, yF, EF) {
            var VF, UF;
            return null === (VF = this.columns.get(FF, LF)) || void 0 === VF || null === (UF = VF[yF]) || void 0 === UF ? void 0 : UF[EF]
          }
          set(FF, LF, yF, EF, VF) {
            const UF = this.columns.getOrCreate(FF, LF);
            UF[yF] || (UF[yF] = []), UF[yF][EF] = VF
          }
        }
        class hF {
          constructor(FF, LF) {
            this.outerSparseArray = FF, this.innerContiguousArray = LF
          }
          get(FF, LF, yF, EF) {
            if (this.innerContiguousArray.isInBounds(FF, LF)) return this.innerContiguousArray.get(FF, LF, yF, EF);
            const VF = this.outerSparseArray.get(FF, LF, yF, EF);
            if (void 0 === VF) throw new Error(`Number not found for x=${FF}, z=${LF}, thirdIndex=${yF}, fourthIndex=${EF}`);
            return VF
          }
          int16DataAt(FF, LF) {
            return this.innerContiguousArray.int16DataAt(FF, LF)
          }
        }
        const zF = new class {
          get(FF, LF, yF, EF) {}
        };
        class BF {
          constructor(FF, LF) {
            this.innerContiguousArray = FF, this.generator = LF, this.outerSparseArray = new mF
          }
          static create(FF, LF, yF, EF, VF) {
            const UF = new tF(FF, LF, yF, EF);
            for (let ZF = LF[0]; ZF < LF[0] + FF; ZF++)
              for (let yF = LF[1]; yF < LF[1] + FF; yF++) VF.generateAndSet(ZF, yF, UF);
            return new BF(UF, VF)
          }
          static fromInner(FF, LF, yF, EF, VF, UF) {
            const ZF = new tF(LF, yF, EF, VF, FF);
            return new BF(ZF, UF)
          }
          getOrGenerate(FF, LF, yF, EF) {
            if (this.innerContiguousArray.isInBounds(FF, LF)) return this.innerContiguousArray.get(FF, LF, yF, EF);
            {
              const VF = this.outerSparseArray.get(FF, LF, yF, EF);
              if (void 0 !== VF) return VF
            }
            return this.generator.generateAndSet(FF, LF, this.outerSparseArray), this.outerSparseArray.get(FF, LF, yF, EF)
          }
          viewJustInnerChunk() {
            return new hF(zF, this.innerContiguousArray)
          }
        }
      },
      66115: (FF, LF, yF) => {
        yF.d(LF, {
          b: () => uF,
          f: () => ZF,
          i: () => HF,
          k: () => UF,
          l: () => pF,
          n: () => VF,
          r: () => EF
        });
        const EF = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          VF = -1e4,
          UF = 1e4,
          ZF = 15,
          pF = -1e4,
          uF = -1e4,
          HF = 2
      },
      66126: (FF, LF, yF) => {
        yF.d(LF, {
          e: () => VF,
          i: () => EF,
          m: () => uF,
          p: () => pF,
          t: () => ZF,
          v: () => UF
        });
        let EF = function(FF) {
            return FF[FF.GroundHeight = 0] = "GroundHeight", FF[FF.WaterHeight = 1] = "WaterHeight", FF[FF.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", FF[FF.IsLake = 3] = "IsLake", FF[FF.NumFields = 4] = "NumFields", FF
          }({}),
          VF = function(FF) {
            return FF[FF.FloorY = 0] = "FloorY", FF[FF.CeilingY = 1] = "CeilingY", FF[FF.NumFields = 2] = "NumFields", FF
          }({});
        const UF = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let ZF = function(FF) {
            return FF[FF.SURFACE = 0] = "SURFACE", FF[FF.UNDERGROUND = 1] = "UNDERGROUND", FF
          }({}),
          pF = function(FF) {
            return FF[FF.HIGH = 0] = "HIGH", FF[FF.MEDIUM = 1] = "MEDIUM", FF[FF.VERY_HIGH = 2] = "VERY_HIGH", FF
          }({}),
          uF = function(FF) {
            return FF[FF.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", FF[FF.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", FF[FF.NumFields = 2] = "NumFields", FF
          }({})
      },
      3901: (FF, LF, yF) => {
        yF.d(LF, {
          c: () => uF,
          f: () => UF,
          g: () => EF,
          k: () => pF,
          m: () => ZF,
          n: () => VF
        });
        class EF {
          constructor(FF) {
            this.a = void 0, this.reseed(FF)
          }
          reseed(FF) {
            let LF = 2166136261;
            for (let yF = 0; yF < FF.length; yF++) LF = Math.imul(LF ^ FF.charCodeAt(yF), 16777619);
            this.a = LF
          }
          next() {
            let FF = this.a += 1831565813;
            return FF = Math.imul(FF ^ FF >>> 15, 1 | FF), FF ^= FF + Math.imul(FF ^ FF >>> 7, 61 | FF), ((FF ^ FF >>> 14) >>> 0) / 4294967296
          }
        }

        function VF(FF, LF) {
          for (let yF = 0; yF < FF.length; yF++) {
            const EF = yF + Math.floor(LF.next() * (FF.length - yF));
            [FF[yF], FF[EF]] = [FF[EF], FF[yF]]
          }
          return FF
        }
        class UF {
          constructor(FF) {
            if (this.distribution = void 0, FF.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(FF)}`);
            const LF = new Set;
            let yF = 0;
            for (const VF of FF) {
              const EF = VF.value;
              if (LF.has(EF)) throw new Error(`Values must be unique: ${JSON.stringify(FF)}`);
              LF.add(EF);
              const UF = VF.weight;
              if (UF <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(FF)}`);
              yF += UF
            }
            let EF = 0;
            this.distribution = FF.map((FF => {
              let {
                weight: LF,
                value: VF
              } = FF;
              return EF += LF / yF, {
                cumulativeProbability: EF,
                value: VF
              }
            }))
          }
          sample(FF) {
            const LF = FF.next();
            for (const yF of this.distribution)
              if (LF < yF.cumulativeProbability) return yF.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class ZF {
          constructor(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, FF > LF) throw new Error(`Min must be less than or equal to Max, but Min=${FF} and Max=${LF}`);
            yF ? (this.multiplier = FF - LF, this.offset = LF) : (this.multiplier = LF - FF, this.offset = FF)
          }
          sample(FF) {
            return FF.next() * this.multiplier + this.offset
          }
        }
        class pF {
          constructor(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new ZF(FF, LF, yF), !Number.isInteger(FF) || !Number.isInteger(LF)) throw new Error(`Min and Max must be integers, but Min=${FF} and Max=${LF}`)
          }
          sample(FF) {
            const LF = this.uniformRealDistribution.sample(FF);
            return Math.floor(LF)
          }
        }
        class uF {
          constructor(FF) {
            this.probability = FF
          }
          sample(FF) {
            return FF.next() < this.probability
          }
        }
      },
      698: (FF, LF, yF) => {
        yF.d(LF, {
          A: () => HF,
          C: () => CF,
          F: () => JF,
          J: () => uF,
          N: () => rF,
          d: () => pF,
          g: () => ZF,
          j: () => VF,
          x: () => UF,
          z: () => AF
        });
        var EF = yF(705);
        const VF = 36;
        let UF = function(FF) {
            return FF[FF.Maple = 0] = "Maple", FF[FF.Pine = 1] = "Pine", FF[FF.Plum = 2] = "Plum", FF[FF.Cedar = 4] = "Cedar", FF[FF.Aspen = 5] = "Aspen", FF[FF.Jungle = 6] = "Jungle", FF[FF.Palm = 7] = "Palm", FF[FF.AutumnMaple = 8] = "AutumnMaple", FF[FF.Pear = 9] = "Pear", FF[FF.Cherry = 10] = "Cherry", FF[FF.Spectral = 11] = "Spectral", FF[FF.Mango = 12] = "Mango", FF[FF.AutumnAspen = 13] = "AutumnAspen", FF[FF.Dead = 14] = "Dead", FF[FF.FallenLog = 15] = "FallenLog", FF
          }({}),
          ZF = function(FF) {
            return FF[FF.COMMON = 0] = "COMMON", FF[FF.UNCOMMON = 1] = "UNCOMMON", FF[FF.RARE = 2] = "RARE", FF[FF.EPIC = 3] = "EPIC", FF[FF.LEGENDARY = 4] = "LEGENDARY", FF
          }({}),
          pF = function(FF) {
            return FF[FF.PLAINS = 0] = "PLAINS", FF[FF.AUTUMN = 1] = "AUTUMN", FF[FF.OASIS = 2] = "OASIS", FF
          }({});

        function uF(FF) {
          return void 0 === FF || null === FF
        }
        const HF = 32,
          NF = 0 | Math.log2(HF);

        function rF(FF) {
          return FF >> NF
        }

        function AF(FF) {
          return FF << NF
        }

        function CF(FF) {
          return JSON.stringify(FF)
        }
        CF(new Array(VF).fill(null));
        EF.d, Number(atob("NQ==")), Number(atob("MTM="));

        function JF(FF, LF) {
          if ("Air" === FF) return 0;
          const yF = LF[FF];
          return null === yF || void 0 === yF ? void 0 : yF.id
        }
      },
      705: (FF, LF, yF) => {
        yF.d(LF, {
          d: () => EF
        });
        const EF = 895
      },
      2218: FF => {
        const LF = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          yF = () => LF.now(),
          EF = FF => FF === 1 / 0 || (FF => FF && FF === Math.floor(FF) && FF > 0 && isFinite(FF))(FF);
        class VF {
          constructor() {
            let {
              max: FF = 1 / 0,
              ttl: LF,
              updateAgeOnGet: yF = !1,
              checkAgeOnGet: VF = !1,
              noUpdateTTL: UF = !1,
              dispose: ZF,
              noDisposeOnSet: pF = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== LF && !EF(LF)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!EF(FF)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = LF, this.max = FF, this.updateAgeOnGet = !!yF, this.checkAgeOnGet = !!VF, this.noUpdateTTL = !!UF, this.noDisposeOnSet = !!pF, void 0 !== ZF) {
              if ("function" !== typeof ZF) throw new TypeError("dispose must be function if set");
              this.dispose = ZF
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(FF, LF) {
            if (this.timerExpiration < FF) return;
            this.timer && clearTimeout(this.timer);
            const EF = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const FF in this.expirations) {
                this.setTimer(FF, Math.max(0, FF - yF()));
                break
              }
            }), LF);
            EF.unref && EF.unref(), this.timerExpiration = FF, this.timer = EF
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const FF = this.dispose !== VF.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [LF, yF] of FF) this.dispose(yF, LF, "delete")
          }
          setTTL(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const EF = this.expirationMap.get(FF);
            if (void 0 !== EF) {
              const LF = this.expirations[EF];
              !LF || LF.length <= 1 ? delete this.expirations[EF] : this.expirations[EF] = LF.filter((LF => LF !== FF))
            }
            if (LF !== 1 / 0) {
              const EF = Math.floor(yF() + LF);
              this.expirationMap.set(FF, EF), this.expirations[EF] || (this.expirations[EF] = [], this.setTimer(EF, LF)), this.expirations[EF].push(FF)
            } else this.expirationMap.set(FF, 1 / 0)
          }
          set(FF, LF) {
            let {
              ttl: yF = this.ttl,
              noUpdateTTL: VF = this.noUpdateTTL,
              noDisposeOnSet: UF = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!EF(yF)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(FF)) {
              VF || this.setTTL(FF, yF);
              const EF = this.data.get(FF);
              EF !== LF && (this.data.set(FF, LF), UF || this.dispose(EF, FF, "set"))
            } else this.setTTL(FF, yF), this.data.set(FF, LF);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(FF) {
            return this.data.has(FF)
          }
          getRemainingTTL(FF) {
            const LF = this.expirationMap.get(FF);
            return LF === 1 / 0 ? LF : void 0 !== LF ? Math.max(0, Math.ceil(LF - yF())) : 0
          }
          get(FF) {
            let {
              updateAgeOnGet: LF = this.updateAgeOnGet,
              ttl: yF = this.ttl,
              checkAgeOnGet: EF = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const VF = this.data.get(FF);
            if (!EF || 0 !== this.getRemainingTTL(FF)) return LF && this.setTTL(FF, yF), VF;
            this.delete(FF)
          }
          dispose(FF, LF) {}
          delete(FF) {
            const LF = this.expirationMap.get(FF);
            if (void 0 !== LF) {
              const yF = this.data.get(FF);
              this.data.delete(FF), this.expirationMap.delete(FF);
              const EF = this.expirations[LF];
              return EF && (EF.length <= 1 ? delete this.expirations[LF] : this.expirations[LF] = EF.filter((LF => LF !== FF))), this.dispose(yF, FF, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const FF in this.expirations) {
              const LF = this.expirations[FF];
              if (!(this.size - LF.length >= this.max)) {
                const FF = this.size - this.max,
                  yF = [];
                for (const EF of LF.splice(0, FF)) yF.push([EF, this.data.get(EF)]), this.data.delete(EF), this.expirationMap.delete(EF);
                for (const [LF, EF] of yF) this.dispose(EF, LF, "evict");
                return
              } {
                delete this.expirations[FF];
                const yF = [];
                for (const FF of LF) yF.push([FF, this.data.get(FF)]), this.data.delete(FF), this.expirationMap.delete(FF);
                for (const [FF, LF] of yF) this.dispose(LF, FF, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const FF = Math.ceil(yF());
            for (const LF in this.expirations) {
              if ("Infinity" === LF || LF > FF) return;
              const yF = [...this.expirations[LF] || []],
                EF = [];
              delete this.expirations[LF];
              for (const FF of yF) EF.push([FF, this.data.get(FF)]), this.data.delete(FF), this.expirationMap.delete(FF);
              for (const [FF, LF] of EF) this.dispose(LF, FF, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const FF in this.expirations)
              for (const LF of this.expirations[FF]) yield [LF, this.data.get(LF)]
          }* keys() {
            for (const FF in this.expirations)
              for (const LF of this.expirations[FF]) yield LF
          }* values() {
            for (const FF in this.expirations)
              for (const LF of this.expirations[FF]) yield this.data.get(LF)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        FF.exports = VF
      },
      66082: FF => {
        FF.exports = function(FF) {
          for (var LF = new Array(FF), yF = 0; yF < FF; ++yF) LF[yF] = yF;
          return LF
        }
      },
      66089: FF => {
        function LF(FF) {
          return !!FF.constructor && "function" === typeof FF.constructor.isBuffer && FF.constructor.isBuffer(FF)
        }
        FF.exports = function(FF) {
          return null != FF && (LF(FF) || function(FF) {
            return "function" === typeof FF.readFloatLE && "function" === typeof FF.slice && LF(FF.slice(0, 0))
          }(FF) || !!FF._isBuffer)
        }
      },
      66195: FF => {
        FF.exports = function(FF, LF) {
          LF = LF || 2;
          for (var yF = 2 * (FF = FF || 1) + 1, EF = Math.pow(yF, LF) - 1, VF = new Array(EF), UF = 0; UF < EF; UF++)
            for (var ZF = VF[UF] = new Array(LF), pF = UF < EF / 2 ? UF : UF + 1, uF = 1; uF <= LF; uF++) {
              var HF = pF % Math.pow(yF, uF);
              ZF[uF - 1] = HF / Math.pow(yF, uF - 1) - FF, pF -= HF
            }
          return VF
        }
      },
      66074: (FF, LF, yF) => {
        var EF = yF(66082),
          VF = yF(66089),
          UF = "undefined" !== typeof Float64Array;

        function ZF(FF, LF) {
          return FF[0] - LF[0]
        }

        function pF() {
          var FF, LF = this.stride,
            yF = new Array(LF.length);
          for (FF = 0; FF < yF.length; ++FF) yF[FF] = [Math.abs(LF[FF]), FF];
          yF.sort(ZF);
          var EF = new Array(yF.length);
          for (FF = 0; FF < EF.length; ++FF) EF[FF] = yF[FF][1];
          return EF
        }

        function uF(FF, LF) {
          var yF = ["View", LF, "d", FF].join("");
          LF < 0 && (yF = "View_Nil" + FF);
          var VF = "generic" === FF;
          if (-1 === LF) {
            var UF = "function " + yF + "(a){this.data=a;};var proto=" + yF + ".prototype;proto.dtype='" + FF + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + yF + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + yF + "(a){return new " + yF + "(a);}";
            return new Function(UF)()
          }
          if (0 === LF) {
            UF = "function " + yF + "(a,d) {this.data = a;this.offset = d};var proto=" + yF + ".prototype;proto.dtype='" + FF + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + yF + "_copy() {return new " + yF + "(this.data,this.offset)};proto.pick=function " + yF + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + yF + "_get(){return " + (VF ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + yF + "_set(v){return " + (VF ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + yF + "(a,b,c,d){return new " + yF + "(a,d)}";
            return new Function("TrivialArray", UF)(HF[FF][0])
          }
          UF = ["'use strict'"];
          var ZF = EF(LF),
            uF = ZF.map((function(FF) {
              return "i" + FF
            })),
            NF = "this.offset+" + ZF.map((function(FF) {
              return "this.stride[" + FF + "]*i" + FF
            })).join("+"),
            rF = ZF.map((function(FF) {
              return "b" + FF
            })).join(","),
            AF = ZF.map((function(FF) {
              return "c" + FF
            })).join(",");
          UF.push("function " + yF + "(a," + rF + "," + AF + ",d){this.data=a", "this.shape=[" + rF + "]", "this.stride=[" + AF + "]", "this.offset=d|0}", "var proto=" + yF + ".prototype", "proto.dtype='" + FF + "'", "proto.dimension=" + LF), UF.push("Object.defineProperty(proto,'size',{get:function " + yF + "_size(){return " + ZF.map((function(FF) {
            return "this.shape[" + FF + "]"
          })).join("*"), "}})"), 1 === LF ? UF.push("proto.order=[0]") : (UF.push("Object.defineProperty(proto,'order',{get:"), LF < 4 ? (UF.push("function " + yF + "_order(){"), 2 === LF ? UF.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === LF && UF.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : UF.push("ORDER})")), UF.push("proto.set=function " + yF + "_set(" + uF.join(",") + ",v){"), VF ? UF.push("return this.data.set(" + NF + ",v)}") : UF.push("return this.data[" + NF + "]=v}"), UF.push("proto.get=function " + yF + "_get(" + uF.join(",") + "){"), VF ? UF.push("return this.data.get(" + NF + ")}") : UF.push("return this.data[" + NF + "]}"), UF.push("proto.index=function " + yF + "_index(", uF.join(), "){return " + NF + "}"), UF.push("proto.hi=function " + yF + "_hi(" + uF.join(",") + "){return new " + yF + "(this.data," + ZF.map((function(FF) {
            return ["(typeof i", FF, "!=='number'||i", FF, "<0)?this.shape[", FF, "]:i", FF, "|0"].join("")
          })).join(",") + "," + ZF.map((function(FF) {
            return "this.stride[" + FF + "]"
          })).join(",") + ",this.offset)}");
          var CF = ZF.map((function(FF) {
              return "a" + FF + "=this.shape[" + FF + "]"
            })),
            JF = ZF.map((function(FF) {
              return "c" + FF + "=this.stride[" + FF + "]"
            }));
          UF.push("proto.lo=function " + yF + "_lo(" + uF.join(",") + "){var b=this.offset,d=0," + CF.join(",") + "," + JF.join(","));
          for (var GF = 0; GF < LF; ++GF) UF.push("if(typeof i" + GF + "==='number'&&i" + GF + ">=0){d=i" + GF + "|0;b+=c" + GF + "*d;a" + GF + "-=d}");
          UF.push("return new " + yF + "(this.data," + ZF.map((function(FF) {
            return "a" + FF
          })).join(",") + "," + ZF.map((function(FF) {
            return "c" + FF
          })).join(",") + ",b)}"), UF.push("proto.step=function " + yF + "_step(" + uF.join(",") + "){var " + ZF.map((function(FF) {
            return "a" + FF + "=this.shape[" + FF + "]"
          })).join(",") + "," + ZF.map((function(FF) {
            return "b" + FF + "=this.stride[" + FF + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (GF = 0; GF < LF; ++GF) UF.push("if(typeof i" + GF + "==='number'){d=i" + GF + "|0;if(d<0){c+=b" + GF + "*(a" + GF + "-1);a" + GF + "=ceil(-a" + GF + "/d)}else{a" + GF + "=ceil(a" + GF + "/d)}b" + GF + "*=d}");
          UF.push("return new " + yF + "(this.data," + ZF.map((function(FF) {
            return "a" + FF
          })).join(",") + "," + ZF.map((function(FF) {
            return "b" + FF
          })).join(",") + ",c)}");
          var eF = new Array(LF),
            bF = new Array(LF);
          for (GF = 0; GF < LF; ++GF) eF[GF] = "a[i" + GF + "]", bF[GF] = "b[i" + GF + "]";
          UF.push("proto.transpose=function " + yF + "_transpose(" + uF + "){" + uF.map((function(FF, LF) {
            return FF + "=(" + FF + "===undefined?" + LF + ":" + FF + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + yF + "(this.data," + eF.join(",") + "," + bF.join(",") + ",this.offset)}"), UF.push("proto.pick=function " + yF + "_pick(" + uF + "){var a=[],b=[],c=this.offset");
          for (GF = 0; GF < LF; ++GF) UF.push("if(typeof i" + GF + "==='number'&&i" + GF + ">=0){c=(c+this.stride[" + GF + "]*i" + GF + ")|0}else{a.push(this.shape[" + GF + "]);b.push(this.stride[" + GF + "])}");
          return UF.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), UF.push("return function construct_" + yF + "(data,shape,stride,offset){return new " + yF + "(data," + ZF.map((function(FF) {
            return "shape[" + FF + "]"
          })).join(",") + "," + ZF.map((function(FF) {
            return "stride[" + FF + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", UF.join("\n"))(HF[FF], pF)
        }
        var HF = {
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
        FF.exports = function(FF, LF, yF, EF) {
          if (void 0 === FF) return (0, HF.array[0])([]);
          "number" === typeof FF && (FF = [FF]), void 0 === LF && (LF = [FF.length]);
          var ZF = LF.length;
          if (void 0 === yF) {
            yF = new Array(ZF);
            for (var pF = ZF - 1, NF = 1; pF >= 0; --pF) yF[pF] = NF, NF *= LF[pF]
          }
          if (void 0 === EF) {
            EF = 0;
            for (pF = 0; pF < ZF; ++pF) yF[pF] < 0 && (EF -= (LF[pF] - 1) * yF[pF])
          }
          for (var rF = function(FF) {
              if (VF(FF)) return "buffer";
              if (UF) switch (Object.prototype.toString.call(FF)) {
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
              return Array.isArray(FF) ? "array" : "generic"
            }(FF), AF = HF[rF]; AF.length <= ZF + 1;) AF.push(uF(rF, AF.length - 1));
          return (0, AF[ZF + 1])(FF, LF, yF, EF)
        }
      },
      66167: (FF, LF, yF) => {
        var EF = yF(66175).integer,
          VF = yF(66181),
          UF = yF(66190);

        function ZF(FF, LF) {
          for (var yF = 0, EF = 0; EF < FF.length; EF++) yF += Math.pow(FF[EF] - LF[EF], 2);
          return yF
        }

        function pF(FF, LF) {
          if ("function" === typeof FF.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = FF.shape, this.minDistance = FF.minDistance, this.maxDistance = FF.maxDistance || 2 * FF.minDistance, this.maxTries = Math.ceil(Math.max(1, FF.tries || 30)), this.rng = LF || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = UF(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var yF = 0; yF < this.dimension; yF++) this.gridShape.push(Math.ceil(this.shape[yF] / this.cellSize));
          this.grid = EF(this.gridShape)
        }
        pF.prototype.shape = null, pF.prototype.dimension = null, pF.prototype.minDistance = null, pF.prototype.maxDistance = null, pF.prototype.minDistancePlusEpsilon = null, pF.prototype.squaredMinDistance = null, pF.prototype.deltaDistance = null, pF.prototype.cellSize = null, pF.prototype.maxTries = null, pF.prototype.rng = null, pF.prototype.neighbourhood = null, pF.prototype.currentPoint = null, pF.prototype.processList = null, pF.prototype.samplePoints = null, pF.prototype.gridShape = null, pF.prototype.grid = null, pF.prototype.addRandomPoint = function() {
          for (var FF = new Array(this.dimension), LF = 0; LF < this.dimension; LF++) FF[LF] = this.rng() * this.shape[LF];
          return this.directAddPoint(FF)
        }, pF.prototype.addPoint = function(FF) {
          var LF, yF = !0;
          if (FF.length === this.dimension)
            for (LF = 0; LF < this.dimension && yF; LF++) yF = FF[LF] >= 0 && FF[LF] <= this.shape[LF];
          else yF = !1;
          return yF ? this.directAddPoint(FF) : null
        }, pF.prototype.directAddPoint = function(FF) {
          var LF, yF = 0,
            EF = this.grid.stride;
          for (this.processList.push(FF), this.samplePoints.push(FF), LF = 0; LF < this.dimension; LF++) yF += (FF[LF] / this.cellSize | 0) * EF[LF];
          return this.grid.data[yF] = this.samplePoints.length, FF
        }, pF.prototype.inNeighbourhood = function(FF) {
          var LF, yF, EF, VF, UF = this.dimension,
            pF = this.grid.stride;
          for (LF = 0; LF < this.neighbourhood.length; LF++) {
            for (yF = 0, EF = 0; EF < UF; EF++) {
              if ((VF = (FF[EF] / this.cellSize | 0) + this.neighbourhood[LF][EF]) < 0 || VF >= this.gridShape[EF]) {
                yF = -1;
                break
              }
              yF += VF * pF[EF]
            }
            if (-1 !== yF && 0 !== this.grid.data[yF] && ZF(FF, this.samplePoints[this.grid.data[yF] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, pF.prototype.next = function() {
          for (var FF, LF, yF, EF, UF, ZF, pF; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), EF = this.currentPoint, FF = 0; FF < this.maxTries; FF++) {
              for (ZF = !0, yF = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (LF = this.rng() * Math.PI * 2, UF = [Math.cos(LF), Math.sin(LF)]) : UF = VF(this.dimension, this.rng), pF = 0; ZF && pF < this.dimension; pF++) UF[pF] = EF[pF] + UF[pF] * yF, ZF = UF[pF] >= 0 && UF[pF] < this.shape[pF];
              if (ZF && !this.inNeighbourhood(UF)) return this.directAddPoint(UF)
            }
            FF === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, pF.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, pF.prototype.getAllPoints = function() {
          return this.samplePoints
        }, pF.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, pF.prototype.reset = function() {
          var FF = this.grid.data,
            LF = 0;
          for (LF = 0; LF < FF.length; LF++) FF[LF] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, FF.exports = pF
      },
      66203: (FF, LF, yF) => {
        var EF = yF(66175).array,
          VF = yF(66181),
          UF = yF(66190);

        function ZF(FF, LF) {
          for (var yF = 0, EF = 0; EF < FF.length; EF++) yF += Math.pow(FF[EF] - LF[EF], 2);
          return Math.sqrt(yF)
        }

        function pF(FF, LF) {
          if ("function" !== typeof FF.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = FF.shape, this.minDistance = FF.minDistance, this.maxDistance = FF.maxDistance || 2 * FF.minDistance, this.maxTries = Math.ceil(Math.max(1, FF.tries || 30)), this.distanceFunction = FF.distanceFunction, this.bias = Math.max(0, Math.min(1, FF.bias || 0)), this.rng = LF || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = UF(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var yF = 0; yF < this.dimension; yF++) this.gridShape.push(Math.ceil(this.shape[yF] / this.cellSize));
          this.grid = EF(this.gridShape)
        }
        pF.prototype.shape = null, pF.prototype.dimension = null, pF.prototype.minDistance = null, pF.prototype.maxDistance = null, pF.prototype.minDistancePlusEpsilon = null, pF.prototype.deltaDistance = null, pF.prototype.cellSize = null, pF.prototype.maxTries = null, pF.prototype.distanceFunction = null, pF.prototype.bias = null, pF.prototype.rng = null, pF.prototype.neighbourhood = null, pF.prototype.currentPoint = null, pF.prototype.currentDistance = null, pF.prototype.processList = null, pF.prototype.samplePoints = null, pF.prototype.sampleDistance = null, pF.prototype.gridShape = null, pF.prototype.grid = null, pF.prototype.addRandomPoint = function() {
          for (var FF = new Array(this.dimension), LF = 0; LF < this.dimension; LF++) FF[LF] = this.rng() * this.shape[LF];
          return this.directAddPoint(FF)
        }, pF.prototype.addPoint = function(FF) {
          var LF, yF = !0;
          if (FF.length === this.dimension)
            for (LF = 0; LF < this.dimension && yF; LF++) yF = FF[LF] >= 0 && FF[LF] <= this.shape[LF];
          else yF = !1;
          return yF ? this.directAddPoint(FF) : null
        }, pF.prototype.directAddPoint = function(FF) {
          var LF, yF = 0,
            EF = this.grid.stride,
            VF = this.samplePoints.length;
          for (this.processList.push(VF), this.samplePoints.push(FF), this.sampleDistance.push(this.distanceFunction(FF)), LF = 0; LF < this.dimension; LF++) yF += (FF[LF] / this.cellSize | 0) * EF[LF];
          return this.grid.data[yF].push(VF), FF
        }, pF.prototype.inNeighbourhood = function(FF) {
          var LF, yF, EF, VF, UF, pF, uF = this.dimension,
            HF = this.grid.stride,
            NF = this.distanceFunction(FF);
          for (LF = 0; LF < this.neighbourhood.length; LF++) {
            for (yF = 0, EF = 0; EF < uF; EF++) {
              if ((VF = (FF[EF] / this.cellSize | 0) + this.neighbourhood[LF][EF]) < 0 || VF >= this.gridShape[EF]) {
                yF = -1;
                break
              }
              yF += VF * HF[EF]
            }
            if (-1 !== yF && this.grid.data[yF].length > 0)
              for (var rF = 0; rF < this.grid.data[yF].length; rF++) {
                UF = this.samplePoints[this.grid.data[yF][rF]], pF = this.sampleDistance[this.grid.data[yF][rF]];
                var AF = Math.min(pF, NF),
                  CF = AF + (Math.max(pF, NF) - AF) * this.bias;
                if (ZF(FF, UF) < this.minDistance + this.deltaDistance * CF) return !0
              }
          }
          return !1
        }, pF.prototype.next = function() {
          for (var FF, LF, yF, EF, UF, ZF, pF, uF; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var HF = this.processList.shift();
              this.currentPoint = this.samplePoints[HF], this.currentDistance = this.sampleDistance[HF]
            }
            for (EF = this.currentPoint, UF = this.currentDistance, FF = 0; FF < this.maxTries; FF++) {
              for (pF = !0, yF = this.minDistancePlusEpsilon + this.deltaDistance * (UF + (1 - UF) * this.bias), 2 === this.dimension ? (LF = this.rng() * Math.PI * 2, ZF = [Math.cos(LF), Math.sin(LF)]) : ZF = VF(this.dimension, this.rng), uF = 0; pF && uF < this.dimension; uF++) ZF[uF] = EF[uF] + ZF[uF] * yF, pF = ZF[uF] >= 0 && ZF[uF] < this.shape[uF];
              if (pF && !this.inNeighbourhood(ZF)) return this.directAddPoint(ZF)
            }
            FF === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, pF.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, pF.prototype.getAllPoints = function() {
          return this.samplePoints
        }, pF.prototype.getAllPointsWithDistance = function() {
          var FF, LF = new Array(this.samplePoints.length),
            yF = 0,
            EF = 0;
          for (yF = 0; yF < this.samplePoints.length; yF++) {
            for (FF = new Array(this.dimension + 1), EF = 0; EF < this.dimension; EF++) FF[EF] = this.samplePoints[yF][EF];
            FF[this.dimension] = this.sampleDistance[yF], LF[yF] = FF
          }
          return LF
        }, pF.prototype.reset = function() {
          var FF = this.grid.data,
            LF = 0;
          for (LF = 0; LF < FF.length; LF++) FF[LF] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, FF.exports = pF
      },
      66190: (FF, LF, yF) => {
        var EF = yF(66195);
        var VF = {};
        FF.exports = function(FF) {
          return VF[FF] || (VF[FF] = function(FF) {
            var LF, yF = EF(2, FF),
              VF = [];
            for (yF = yF.filter((function(LF) {
                for (var yF = 0, EF = 0; EF < FF; EF++) yF += Math.pow(Math.max(0, Math.abs(LF[EF]) - 1), 2);
                return yF < FF
              })), LF = 0; LF < FF; LF++) VF.push(0);
            return yF.push(VF), yF.sort((function(LF, yF) {
              var EF, VF = 0,
                UF = 0;
              for (EF = 0; EF < FF; EF++) VF += Math.pow(LF[EF], 2), UF += Math.pow(yF[EF], 2);
              return VF < UF ? -1 : VF > UF ? 1 : 0
            })), yF
          }(FF)), VF[FF]
        }
      },
      66164: (FF, LF, yF) => {
        var EF = yF(66167),
          VF = yF(66203);

        function UF(FF, LF) {
          this.shape = FF.shape, "function" === typeof FF.distanceFunction ? this.implementation = new VF(FF, LF) : this.implementation = new EF(FF, LF)
        }
        UF.prototype.implementation = null, UF.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, UF.prototype.addPoint = function(FF) {
          return this.implementation.addPoint(FF)
        }, UF.prototype.next = function() {
          return this.implementation.next()
        }, UF.prototype.fill = function() {
          return this.implementation.fill()
        }, UF.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, UF.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, UF.prototype.reset = function() {
          this.implementation.reset()
        }, FF.exports = UF
      },
      66181: FF => {
        FF.exports = function(FF, LF) {
          var yF, EF, VF, UF, ZF, pF = new Array(FF),
            uF = Math.floor(FF / 2) << 1,
            HF = 0;
          for (ZF = 0; ZF < uF; ZF += 2) yF = -2 * Math.log(LF()), EF = Math.sqrt(yF), VF = 2 * Math.PI * LF(), HF += yF, pF[ZF] = EF * Math.cos(VF), pF[ZF + 1] = EF * Math.sin(VF);
          if (FF % 2) {
            var NF = Math.sqrt(-2 * Math.log(LF())) * Math.cos(2 * Math.PI * LF());
            pF[FF - 1] = NF, HF += Math.pow(NF, 2)
          }
          for (UF = 1 / Math.sqrt(HF), ZF = 0; ZF < FF; ++ZF) pF[ZF] *= UF;
          return pF
        }
      },
      66175: FF => {
        FF.exports = {
          integer: function(FF) {
            var LF, yF = FF.length,
              EF = 1,
              VF = new Array(yF);
            for (LF = yF; LF > 0; LF--) VF[LF - 1] = EF, EF *= FF[LF - 1];
            return {
              stride: VF,
              data: new Uint32Array(EF)
            }
          },
          array: function(FF) {
            var LF, yF, EF = FF.length,
              VF = 1,
              UF = new Array(EF),
              ZF = [];
            for (LF = EF; LF > 0; LF--) UF[LF - 1] = VF, VF *= FF[LF - 1];
            for (yF = 0; yF < VF; yF++) ZF.push([]);
            return {
              stride: UF,
              data: ZF
            }
          }
        }
      },
      43365: (FF, LF, yF) => {
        var EF = yF(43374);

        function VF(FF) {
          for (var LF, yF, VF = 0, UF = FF.length, ZF = 0; ZF < FF.length;) {
            for (LF = FF[ZF], yF = 0; ZF < UF && FF[ZF] === LF;) ++ZF, ++yF;
            VF += EF.log2(yF) / 7 | 0, VF += EF.log2(LF >>> 0) / 7 | 0, VF += 2
          }
          return VF
        }
        LF.size = VF, LF.encode = function(FF, LF) {
          LF || (LF = new Uint8Array(VF(FF)));
          for (var yF, EF, UF = 0, ZF = LF.length, pF = 0; pF < FF.length;) {
            for (yF = FF[pF], EF = 0; pF < FF.length && FF[pF] === yF;) ++pF, ++EF;
            for (; UF < ZF && EF >= 128;) LF[UF++] = 128 + (127 & EF), EF >>>= 7;
            if (UF >= ZF) throw new Error("RLE buffer overflow");
            for (LF[UF++] = EF, yF >>>= 0; UF < ZF && yF >= 128;) LF[UF++] = 128 + (127 & yF), yF >>>= 7;
            if (UF >= ZF) throw new Error("RLE buffer overflow");
            LF[UF++] = yF
          }
          return LF
        }, LF.decode = function(FF, LF) {
          for (var yF, EF, VF, UF, ZF = LF.length, pF = FF.length, uF = 0, HF = 0; HF < pF;) {
            for (yF = 0, EF = 0; HF < pF && FF[HF] >= 128;) yF += (127 & FF[HF++]) << EF, EF += 7;
            if (yF += FF[HF++] << EF, HF >= pF) throw new Error("RLE buffer underrun");
            if (uF + yF > ZF) throw new Error("Chunk buffer overflow");
            for (VF = 0, EF = 0; HF < pF && FF[HF] >= 128;) VF += (127 & FF[HF++]) << EF, EF += 7;
            if (HF >= pF) throw new Error("RLE buffer underrun");
            for (VF += FF[HF++] << EF, UF = 0; UF < yF; ++UF) LF[uF++] = VF
          }
          return LF
        }
      },
      43374: (FF, LF) => {
        function yF(FF) {
          var LF = 32;
          return (FF &= -FF) && LF--, 65535 & FF && (LF -= 16), 16711935 & FF && (LF -= 8), 252645135 & FF && (LF -= 4), 858993459 & FF && (LF -= 2), 1431655765 & FF && (LF -= 1), LF
        }
        LF.INT_BITS = 32, LF.INT_MAX = 2147483647, LF.INT_MIN = -1 << 31, LF.sign = function(FF) {
          return (FF > 0) - (FF < 0)
        }, LF.abs = function(FF) {
          var LF = FF >> 31;
          return (FF ^ LF) - LF
        }, LF.min = function(FF, LF) {
          return LF ^ (FF ^ LF) & -(FF < LF)
        }, LF.max = function(FF, LF) {
          return FF ^ (FF ^ LF) & -(FF < LF)
        }, LF.isPow2 = function(FF) {
          return !(FF & FF - 1) && !!FF
        }, LF.log2 = function(FF) {
          var LF, yF;
          return LF = (FF > 65535) << 4, LF |= yF = ((FF >>>= LF) > 255) << 3, LF |= yF = ((FF >>>= yF) > 15) << 2, (LF |= yF = ((FF >>>= yF) > 3) << 1) | (FF >>>= yF) >> 1
        }, LF.log10 = function(FF) {
          return FF >= 1e9 ? 9 : FF >= 1e8 ? 8 : FF >= 1e7 ? 7 : FF >= 1e6 ? 6 : FF >= 1e5 ? 5 : FF >= 1e4 ? 4 : FF >= 1e3 ? 3 : FF >= 100 ? 2 : FF >= 10 ? 1 : 0
        }, LF.popCount = function(FF) {
          return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
        }, LF.countTrailingZeros = yF, LF.nextPow2 = function(FF) {
          return FF += 0 === FF, --FF, FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) + 1
        }, LF.prevPow2 = function(FF) {
          return FF |= FF >>> 1, FF |= FF >>> 2, FF |= FF >>> 4, FF |= FF >>> 8, (FF |= FF >>> 16) - (FF >>> 1)
        }, LF.parity = function(FF) {
          return FF ^= FF >>> 16, FF ^= FF >>> 8, FF ^= FF >>> 4, 27030 >>> (FF &= 15) & 1
        };
        var EF = new Array(256);
        ! function(FF) {
          for (var LF = 0; LF < 256; ++LF) {
            var yF = LF,
              EF = LF,
              VF = 7;
            for (yF >>>= 1; yF; yF >>>= 1) EF <<= 1, EF |= 1 & yF, --VF;
            FF[LF] = EF << VF & 255
          }
        }(EF), LF.reverse = function(FF) {
          return EF[255 & FF] << 24 | EF[FF >>> 8 & 255] << 16 | EF[FF >>> 16 & 255] << 8 | EF[FF >>> 24 & 255]
        }, LF.interleave2 = function(FF, LF) {
          return (FF = 1431655765 & ((FF = 858993459 & ((FF = 252645135 & ((FF = 16711935 & ((FF &= 65535) | FF << 8)) | FF << 4)) | FF << 2)) | FF << 1)) | (LF = 1431655765 & ((LF = 858993459 & ((LF = 252645135 & ((LF = 16711935 & ((LF &= 65535) | LF << 8)) | LF << 4)) | LF << 2)) | LF << 1)) << 1
        }, LF.deinterleave2 = function(FF, LF) {
          return (FF = 65535 & ((FF = 16711935 & ((FF = 252645135 & ((FF = 858993459 & ((FF = FF >>> LF & 1431655765) | FF >>> 1)) | FF >>> 2)) | FF >>> 4)) | FF >>> 16)) << 16 >> 16
        }, LF.interleave3 = function(FF, LF, yF) {
          return FF = 1227133513 & ((FF = 3272356035 & ((FF = 251719695 & ((FF = 4278190335 & ((FF &= 1023) | FF << 16)) | FF << 8)) | FF << 4)) | FF << 2), (FF |= (LF = 1227133513 & ((LF = 3272356035 & ((LF = 251719695 & ((LF = 4278190335 & ((LF &= 1023) | LF << 16)) | LF << 8)) | LF << 4)) | LF << 2)) << 1) | (yF = 1227133513 & ((yF = 3272356035 & ((yF = 251719695 & ((yF = 4278190335 & ((yF &= 1023) | yF << 16)) | yF << 8)) | yF << 4)) | yF << 2)) << 2
        }, LF.deinterleave3 = function(FF, LF) {
          return (FF = 1023 & ((FF = 4278190335 & ((FF = 251719695 & ((FF = 3272356035 & ((FF = FF >>> LF & 1227133513) | FF >>> 2)) | FF >>> 4)) | FF >>> 8)) | FF >>> 16)) << 22 >> 22
        }, LF.nextCombination = function(FF) {
          var LF = FF | FF - 1;
          return LF + 1 | (~LF & -~LF) - 1 >>> yF(FF) + 1
        }
      },
      416: FF => {
        function LF(FF) {
          var LF = new Error("Cannot find module '" + FF + "'");
          throw LF.code = "MODULE_NOT_FOUND", LF
        }
        LF.keys = () => [], LF.resolve = LF, LF.id = 416, FF.exports = LF
      }
    },
    LF = {};

  function yF(EF) {
    var VF = LF[EF];
    if (void 0 !== VF) return VF.exports;
    var UF = LF[EF] = {
      exports: {}
    };
    return FF[EF](UF, UF.exports, yF), UF.exports
  }
  yF.m = FF, yF.n = FF => {
    var LF = FF && FF.__esModule ? () => FF.default : () => FF;
    return yF.d(LF, {
      a: LF
    }), LF
  }, yF.d = (FF, LF) => {
    for (var EF in LF) yF.o(LF, EF) && !yF.o(FF, EF) && Object.defineProperty(FF, EF, {
      enumerable: !0,
      get: LF[EF]
    })
  }, yF.f = {}, yF.e = FF => Promise.all(Object.keys(yF.f).reduce(((LF, EF) => (yF.f[EF](FF, LF), LF)), [])), yF.u = FF => "static/js/txy4so." + (95 === FF ? "worldgenTables" : FF) + "." + {
    95: "d6b2e856",
    99: "8115a9f9",
    100: "5ea86983",
    101: "689c87b0",
    102: "deef023b",
    103: "2206fe4a"
  } [FF] + ".chunk.js", yF.miniCssF = FF => {}, yF.o = (FF, LF) => Object.prototype.hasOwnProperty.call(FF, LF), yF.r = FF => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(FF, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(FF, "__esModule", {
      value: !0
    })
  }, yF.j = 96, yF.p = "/", (() => {
    var FF = yF.u,
      LF = yF.e,
      EF = {},
      VF = {};
    yF.u = function(LF) {
      return FF(LF) + (EF.hasOwnProperty(LF) ? "?" + EF[LF] : "")
    }, yF.e = function(UF) {
      return LF(UF).catch((function(LF) {
        var ZF = VF.hasOwnProperty(UF) ? VF[UF] : 4;
        if (ZF < 1) {
          var pF = FF(UF);
          if (LF.message = "Loading chunk " + UF + " failed after 4 retries.\n(" + pF + ")", LF.request = pF, EF[UF] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete VF[UF]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === LF.code) {
            var uF = yF.miniCssF(UF);
            LF.message = LF.message.replace("Loading chunk", "Loading CSS chunk").replace(pF, uF), LF.request = uF, "function" === typeof reportError ? reportError(LF) : console.error(LF);
            var HF = [];
            return yF.f.j(UF, HF), Promise.all(HF)
          }
          throw LF
        }
        return new Promise((function(FF) {
          var LF = 4 - ZF + 1;
          setTimeout((function() {
            var LF = "cache-bust=" + Date.now();
            EF[UF] = LF, VF[UF] = ZF - 1, FF(yF.e(UF))
          }), function(FF) {
            return 500 * Math.pow(2, FF)
          }(LF))
        }))
      }))
    }
  })(), (() => {
    var FF = {
        96: 0
      },
      LF = LF => {
        var EF, VF, UF = LF.ids,
          ZF = LF.modules,
          pF = LF.runtime,
          uF = 0;
        for (EF in ZF) yF.o(ZF, EF) && (yF.m[EF] = ZF[EF]);
        for (pF && pF(yF); uF < UF.length; uF++) VF = UF[uF], yF.o(FF, VF) && FF[VF] && FF[VF][0](), FF[UF[uF]] = 0
      };
    yF.f.j = (EF, VF) => {
      var UF = yF.o(FF, EF) ? FF[EF] : void 0;
      if (0 !== UF)
        if (UF) VF.push(UF[1]);
        else {
          var ZF = import("../../" + yF.u(EF)).then(LF, (LF => {
            throw 0 !== FF[EF] && (FF[EF] = void 0), LF
          }));
          ZF = Promise.race([ZF, new Promise((LF => UF = FF[EF] = [LF]))]);
          VF.push(UF[1] = ZF)
        }
    }
  })();
  var EF = {};

  function VF(FF, LF, yF) {
    LF in FF || Object.defineProperty(FF, LF, {
      value: yF,
      writable: !0,
      configurable: !0
    })
  }

  function UF(FF) {
    const LF = Math.trunc(FF) || 0,
      yF = LF < 0 ? this.length + LF : LF;
    return yF < 0 || yF >= this.length ? void 0 : this[yF]
  }

  function ZF(FF, LF) {
    for (let yF = this.length - 1; yF >= 0; yF--)
      if (FF.call(LF, this[yF], yF, this)) return yF;
    return -1
  }

  function pF(FF, LF) {
    const yF = ZF.call(this, FF, LF);
    return -1 === yF ? void 0 : this[yF]
  }
  yF.r(EF), yF.d(EF, {
    vA: () => rF,
    wA: () => AF,
    sy: () => CF,
    default: () => WL,
    initSync: () => DL,
    HE: () => JF,
    aA: () => GF,
    RA: () => eF,
    qA: () => bF,
    gA: () => vF,
    fA: () => QF,
    tA: () => MF,
    XA: () => wF,
    kA: () => aF,
    nA: () => RF,
    IA: () => qF,
    DA: () => gF,
    WA: () => fF,
    KA: () => tF,
    cA: () => XF,
    mA: () => kF,
    hA: () => PF,
    zA: () => nF,
    oA: () => IF,
    sA: () => DF,
    lA: () => WF,
    OA: () => KF,
    jA: () => cF,
    YA: () => mF,
    xA: () => hF,
    TA: () => zF,
    iA: () => BF,
    dA: () => oF,
    FC: () => sF,
    yC: () => SF,
    UC: () => lF,
    ZC: () => OF,
    pC: () => jF,
    uC: () => YF,
    HC: () => xF,
    rC: () => TF,
    AC: () => iF,
    JC: () => dF,
    eC: () => FL,
    bC: () => LL,
    vC: () => yL
  }), VF(Object, "hasOwn", ((FF, LF) => Object.prototype.hasOwnProperty.call(FF, LF)));
  const uF = Object.getPrototypeOf(Uint8Array.prototype);
  for (const JE of [Array.prototype, uF]) VF(JE, "at", UF), VF(JE, "findLast", pF), VF(JE, "findLastIndex", ZF);
  VF(String.prototype, "at", UF), VF(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var HF = yF(66074),
    NF = yF.n(HF);
  class rF {
    __destroy_into_raw() {
      const FF = this.__wbg_ptr;
      return this.__wbg_ptr = 0, VL.unregister(this), FF
    }
    free() {
      const FF = this.__destroy_into_raw();
      PL.nNJK(FF, 0)
    }
    encode(FF) {
      const LF = wL(FF, PL.XSQ5, PL.yTDF),
        yF = nL;
      PL.x1AR(this.__wbg_ptr, LF, yF)
    }
    qC() {
      return PL.B3tz(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const FF = PL.fJsv();
      return this.__wbg_ptr = FF, VL.register(this, this.__wbg_ptr, this), this
    }
    gC() {
      return PL.Izk4(this.__wbg_ptr) >>> 0
    }
    fC() {
      return PL.rEJo(this.__wbg_ptr) >>> 0
    }
    RC() {
      return PL.ZF0G(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (rF.prototype[Symbol.dispose] = rF.prototype.free);
  class AF {
    __destroy_into_raw() {
      const FF = this.__wbg_ptr;
      return this.__wbg_ptr = 0, UL.unregister(this), FF
    }
    free() {
      const FF = this.__destroy_into_raw();
      PL.nMMD(FF, 0)
    }
    init(FF) {
      return PL.NgV2(this.__wbg_ptr, FF) >>> 0
    }
    XC(FF) {
      return PL.CJXW(this.__wbg_ptr, FF) >>> 0
    }
    constructor(FF) {
      const LF = PL.ahcu(void 0 === (yF = FF) || null === yF ? Number.MAX_SAFE_INTEGER : FF >>> 0);
      var yF;
      return this.__wbg_ptr = LF, UL.register(this, this.__wbg_ptr, this), this
    }
    kC() {
      return PL.Wbtl(this.__wbg_ptr) >>> 0
    }
    PC() {
      return PL.evq9(this.__wbg_ptr) >>> 0
    }
    run(FF) {
      return PL.izKF(this.__wbg_ptr, FF) >>> 0
    }
  }

  function CF(FF, LF) {
    const yF = wL(FF, PL.XSQ5, PL.yTDF),
      EF = nL,
      VF = PL.S3CZ(yF, EF, LF);
    if (VF[1]) throw RL(VF[0])
  }

  function JF() {
    PL.zxZn()
  }

  function GF() {
    return PL.slWm() >>> 0
  }

  function eF(FF) {
    return 0 !== PL.E6bb(FF)
  }

  function bF(FF) {
    return 0 !== PL.nDDi(FF)
  }

  function vF(FF) {
    PL.mJTY(FF)
  }

  function QF() {
    return PL.HBiI() >>> 0
  }

  function MF() {
    return PL.FrvG() >>> 0
  }

  function wF() {
    return 0 !== PL.BxAo()
  }

  function aF() {
    return PL.gS6L() >>> 0
  }

  function RF() {
    let FF, LF;
    try {
      const yF = PL.waZN();
      return FF = yF[0], LF = yF[1], NL(yF[0], yF[1])
    } finally {
      PL.VPMe(FF, LF, 1)
    }
  }

  function qF(FF) {
    PL.czlc(ZL(FF))
  }

  function gF(FF) {
    const LF = vL(FF, PL.XSQ5),
      yF = nL;
    return PL.rewr(LF, yF) >>> 0
  }

  function fF(FF, LF, yF) {
    return PL.JRe5(FF, LF, yF) >>> 0
  }

  function tF() {
    return PL.rnJO() >>> 0
  }

  function XF(FF, LF, yF, EF, VF) {
    return PL.skps(FF, LF, yF, EF, VF) >>> 0
  }

  function kF() {
    return PL.cwRE() >>> 0
  }

  function PF() {
    return PL.XX5N() >>> 0
  }

  function nF(FF) {
    const LF = ML(FF, PL.XSQ5),
      yF = nL;
    return PL.jx7Z(LF, yF) >>> 0
  }

  function IF(FF, LF, yF, EF) {
    return PL.i8n9(FF, LF, yF, EF) >>> 0
  }

  function DF(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF) {
    const CF = vL(EF, PL.XSQ5),
      JF = nL,
      GF = vL(VF, PL.XSQ5),
      eF = nL,
      bF = vL(UF, PL.XSQ5),
      vF = nL,
      QF = vL(ZF, PL.XSQ5),
      MF = nL,
      wF = QL(pF, PL.XSQ5),
      aF = nL,
      RF = ML(uF, PL.XSQ5),
      qF = nL,
      gF = QL(HF, PL.XSQ5),
      fF = nL,
      tF = QL(NF, PL.XSQ5),
      XF = nL;
    return PL.mdWh(FF, LF, yF, CF, JF, GF, eF, bF, vF, QF, MF, wF, aF, RF, qF, gF, fF, tF, XF, rF, AF) >>> 0
  }

  function WF() {
    return PL.uLDM() >>> 0
  }

  function KF(FF, LF) {
    const yF = ML(FF, PL.XSQ5),
      EF = nL,
      VF = vL(LF, PL.XSQ5),
      UF = nL;
    return PL.HyAH(yF, EF, VF, UF) >>> 0
  }

  function cF(FF, LF, yF, EF, VF) {
    return PL.ojKp(FF, LF, yF, EF, VF) >>> 0
  }

  function mF() {
    return PL.GE7A() >>> 0
  }

  function hF(FF, LF, yF, EF) {
    const VF = vL(FF, PL.XSQ5),
      UF = nL,
      ZF = QL(LF, PL.XSQ5),
      pF = nL,
      uF = ML(yF, PL.XSQ5),
      HF = nL,
      NF = ML(EF, PL.XSQ5),
      rF = nL;
    return PL.HOgz(VF, UF, ZF, pF, uF, HF, NF, rF) >>> 0
  }

  function zF(FF, LF, yF, EF, VF, UF, ZF) {
    const pF = vL(FF, PL.XSQ5),
      uF = nL,
      HF = QL(LF, PL.XSQ5),
      NF = nL,
      rF = ML(yF, PL.XSQ5),
      AF = nL,
      CF = ML(EF, PL.XSQ5),
      JF = nL,
      GF = ML(VF, PL.XSQ5),
      eF = nL;
    return PL.qK1K(pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, UF, ZF) >>> 0
  }

  function BF(FF, LF, yF) {
    return PL.mRBb(FF, LF, yF)
  }

  function oF() {
    PL.MZp8()
  }

  function sF(FF, LF, yF, EF, VF) {
    const UF = vL(FF, PL.XSQ5),
      ZF = nL,
      pF = PL.L4Fj(UF, ZF, LF, yF, EF, VF);
    let uF;
    return 0 !== pF[0] && (uF = pL(pF[0], pF[1]).slice(), PL.VPMe(pF[0], 8 * pF[1], 8)), uF
  }

  function SF(FF, LF, yF, EF, VF, UF, ZF) {
    try {
      const pF = vL(FF, PL.XSQ5),
        uF = nL,
        HF = PL.ycj6(pF, uF, LF, yF, EF, VF, UF, function(FF) {
          if (1 == aL) throw new Error("out of js stack");
          return eL[--aL] = FF, aL
        }(ZF));
      let NF;
      return 0 !== HF[0] && (NF = pL(HF[0], HF[1]).slice(), PL.VPMe(HF[0], 8 * HF[1], 8)), NF
    } finally {
      eL[aL++] = void 0
    }
  }

  function lF(FF, LF, yF, EF, VF, UF, ZF) {
    const pF = ML(FF, PL.XSQ5),
      uF = nL,
      HF = vL(LF, PL.XSQ5),
      NF = nL,
      rF = ML(EF, PL.XSQ5),
      AF = nL,
      CF = vL(VF, PL.XSQ5),
      JF = nL,
      GF = ML(UF, PL.XSQ5),
      eF = nL,
      bF = vL(ZF, PL.XSQ5),
      vF = nL;
    return PL.mt7L(pF, uF, HF, NF, yF, rF, AF, CF, JF, GF, eF, bF, vF) >>> 0
  }

  function OF() {
    return PL.qUXA() >>> 0
  }

  function jF() {
    return PL.XwNi() >>> 0
  }

  function YF(FF, LF, yF, EF) {
    return PL.e5zv(FF, LF, yF, EF) >>> 0
  }

  function xF(FF, LF, yF, EF, VF, UF) {
    return PL.DcWG(FF, LF, yF, EF, VF, UF) >>> 0
  }

  function TF() {
    return PL.wT56() >>> 0
  }

  function iF() {
    return PL.GPVm() >>> 0
  }

  function dF() {
    return PL.m67u() >>> 0
  }

  function FL() {
    return PL.S7kS() >>> 0
  }

  function LL(FF, LF, yF, EF) {
    return PL.rdlx(FF, LF, yF, EF) >>> 0
  }

  function yL() {
    return PL.W3dl() >>> 0
  }

  function EL() {
    return {
      __proto__: null,
      Tmkg: {
        __proto__: null,
        wFQL: function(FF, LF) {
          return ZL(Error(NL(FF, LF)))
        },
        qh3G: function(FF, LF) {
          throw new Error(NL(FF, LF))
        },
        M1cx: function(FF, LF, yF, EF) {
          return GL(FF).call(GL(LF), yF, EF)
        },
        umoJ: function(FF) {
          GL(FF).call()
        },
        bZCq: function(FF, LF) {
          console.error(NL(FF, LF))
        },
        XDcz: function(FF) {
          RL(FF)
        }
      }
    }
  }
  Symbol.dispose && (AF.prototype[Symbol.dispose] = AF.prototype.free);
  const VL = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((FF => PL.nNJK(FF, 1))),
    UL = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((FF => PL.nMMD(FF, 1)));

  function ZL(FF) {
    bL === eL.length && eL.push(eL.length + 1);
    const LF = bL;
    return bL = eL[LF], eL[LF] = FF, LF
  }

  function pL(FF, LF) {
    return FF >>>= 0, HL().subarray(FF / 8, FF / 8 + LF)
  }
  let uL = null;

  function HL() {
    return null !== uL && 0 !== uL.byteLength || (uL = new Float64Array(PL.memory.buffer)), uL
  }

  function NL(FF, LF) {
    return function(FF, LF) {
      fL += LF, fL >= gL && (qL = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), qL.decode(), fL = LF);
      return qL.decode(JL().subarray(FF, FF + LF))
    }(FF >>> 0, LF)
  }
  let rL = null;
  let AL = null;
  let CL = null;

  function JL() {
    return null !== CL && 0 !== CL.byteLength || (CL = new Uint8Array(PL.memory.buffer)), CL
  }

  function GL(FF) {
    return eL[FF]
  }
  let eL = new Array(1024).fill(void 0);
  eL.push(void 0, null, !0, !1);
  let bL = eL.length;

  function vL(FF, LF) {
    const yF = LF(2 * FF.length, 2) >>> 0;
    return (null !== rL && 0 !== rL.byteLength || (rL = new Uint16Array(PL.memory.buffer)), rL).set(FF, yF / 2), nL = FF.length, yF
  }

  function QL(FF, LF) {
    const yF = LF(4 * FF.length, 4) >>> 0;
    return (null !== AL && 0 !== AL.byteLength || (AL = new Uint32Array(PL.memory.buffer)), AL).set(FF, yF / 4), nL = FF.length, yF
  }

  function ML(FF, LF) {
    const yF = LF(8 * FF.length, 8) >>> 0;
    return HL().set(FF, yF / 8), nL = FF.length, yF
  }

  function wL(FF, LF, yF) {
    if (void 0 === yF) {
      const yF = tL.encode(FF),
        EF = LF(yF.length, 1) >>> 0;
      return JL().subarray(EF, EF + yF.length).set(yF), nL = yF.length, EF
    }
    let EF = FF.length,
      VF = LF(EF, 1) >>> 0;
    const UF = JL();
    let ZF = 0;
    for (; ZF < EF; ZF++) {
      const LF = FF.charCodeAt(ZF);
      if (LF > 127) break;
      UF[VF + ZF] = LF
    }
    if (ZF !== EF) {
      0 !== ZF && (FF = FF.slice(ZF)), VF = yF(VF, EF, EF = ZF + 3 * FF.length, 1) >>> 0;
      const LF = JL().subarray(VF + ZF, VF + EF);
      ZF += tL.encodeInto(FF, LF).written, VF = yF(VF, EF, ZF, 1) >>> 0
    }
    return nL = ZF, VF
  }
  let aL = 1024;

  function RL(FF) {
    const LF = GL(FF);
    return function(FF) {
      FF < 1028 || (eL[FF] = bL, bL = FF)
    }(FF), LF
  }
  let qL = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  qL.decode();
  const gL = 2146435072;
  let fL = 0;
  const tL = new TextEncoder;
  "encodeInto" in tL || (tL.encodeInto = function(FF, LF) {
    const yF = tL.encode(FF);
    return LF.set(yF), {
      read: FF.length,
      written: yF.length
    }
  });
  let XL, kL, PL, nL = 0;

  function IL(FF, LF) {
    return kL = FF, PL = FF.exports, XL = LF, uL = null, rL = null, AL = null, CL = null, PL.mscn(), PL
  }

  function DL(FF) {
    if (void 0 !== PL) return PL;
    void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
      module: FF
    } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const LF = EL();
    FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
    return IL(new WebAssembly.Instance(FF, LF), FF)
  }
  async function WL(FF) {
    if (void 0 !== PL) return PL;
    void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
      module_or_path: FF
    } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const LF = EL();
    ("string" === typeof FF || "function" === typeof Request && FF instanceof Request || "function" === typeof URL && FF instanceof URL) && (FF = fetch(FF));
    const {
      instance: yF,
      module: EF
    } = await async function(FF, LF) {
      if ("function" === typeof Response && FF instanceof Response) {
        if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(FF, LF)
        } catch (yF) {
          if (! function(FF) {
              switch (FF) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(FF.type) || "application/wasm" === FF.headers.get("Content-Type")) throw yF;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", yF)
        }
        const EF = await FF.arrayBuffer();
        return await WebAssembly.instantiate(EF, LF)
      } {
        const yF = await WebAssembly.instantiate(FF, LF);
        return yF instanceof WebAssembly.Instance ? {
          instance: yF,
          module: FF
        } : yF
      }
    }(await FF, LF);
    return IL(yF, EF)
  }
  class KL extends Error {
    retryable;
    constructor(FF, LF, yF) {
      super(FF, yF), this.retryable = LF
    }
  }
  class cL extends KL {
    linkAlive;
    constructor(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(FF, LF), this.linkAlive = yF
    }
  }
  class mL extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((FF, LF) => LF.toString(16).padStart(2, "0"))), new Set;
  let hL = "unloaded",
    zL = null,
    BL = null,
    oL = !1,
    sL = null,
    SL = null;
  const lL = new Set;
  new Set;
  let OL = null,
    jL = null,
    YL = null,
    xL = !1,
    TL = 0;

  function iL() {
    return "ready" === hL
  }

  function dL() {
    return hL
  }

  function Fy() {
    return null === zL ? "not failed" : `${zL}: ${(FF=BL)instanceof Error?`${FF.name}: ${FF.message}`:String(FF)}`;
    var FF
  }

  function Ly() {
    if (!iL()) throw new Error(`Bloxd wasm is not ready (${dL()}): check isBloxdWasmReady() first`);
    return OL
  }

  function yy() {
    if (!SL) throw new Error("Bloxd wasm has not been instantiated");
    return SL
  }

  function Ey(FF, LF) {
    let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (Vy()) {
      let VF;
      try {
        VF = FF()
      } catch (EF) {
        return Zy(EF, function(FF) {
          return FF instanceof mL ? "integrity" : FF instanceof cL ? "timeout" : FF instanceof KL ? "fetch" : "compile"
        }(EF)), !1
      }
      try {
        Uy(yF, LF, VF, LF.initSync({
          module: VF
        }))
      } catch (EF) {
        Zy(EF, "instantiate")
      }
    }
    return iL()
  }

  function Vy() {
    return "unloaded" === hL && (hL = "loading", !0)
  }

  function Uy(FF, LF, yF, EF) {
    jL = FF, OL = LF, sL = yF, SL = EF.memory;
    const {
      kA: VF
    } = LF;
    TL = "function" === typeof VF ? VF() : 0, hL = "ready",
      function() {
        if (xL) return;
        xL = !0;
        const FF = console.error;
        console.error = function() {
          for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
          const [VF] = yF;
          "string" === typeof VF && VF.startsWith("panicked at") && (YL = VF, function() {
            if (!SL || 0 === TL) return 0;
            const FF = new Uint32Array(SL.buffer, TL, 1),
              LF = FF[0] ?? 0;
            FF[0] = 0
          }()), FF.apply(console, yF)
        }
      }()
  }

  function Zy(FF, LF) {
    hL = "failed", zL = LF, BL = FF, oL = !1, console.error(`Bloxd wasm failed (${LF}):`, FF);
    const yF = [...lL];
    lL.clear();
    for (const EF of yF) py(EF)
  }

  function py(FF) {
    try {
      FF()
    } catch (LF) {
      console.error("A Bloxd wasm failure listener threw:", LF)
    }
  }

  function uy() {
    return function(FF, LF) {
      if (!iL()) throw new Error(`Bloxd wasm is not ready (${dL()}): check isBloxdWasmReady() first`);
      if (OL !== FF) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${LF}`)
    }(EF, "the wasm client's workers' exports"), EF
  }
  const Hy = ["none", "idle", "now"];

  function Ny() {
    const FF = () => Ly();
    return {
      memoryBytes: () => yy().buffer.byteLength,
      reserveUpFront: LF => FF().qA(LF),
      reserveAhead: LF => FF().RA(LF),
      setCeiling: LF => {
        FF().gA(LF)
      },
      lowWater: () => Hy[FF().aA()] ?? "none",
      stats: () => function(FF) {
        const LF = new Uint32Array(yy().buffer, FF, 17),
          yF = FF => LF[FF] ?? 0,
          EF = FF => ({
            upFront: yF(FF),
            ahead: yF(FF + 1),
            onDemandInFrame: yF(FF + 2),
            onDemand: yF(FF + 3)
          });
        return {
          memoryBytes: yF(0),
          initialBytes: yF(1),
          liveBytes: yF(2),
          peakLiveBytes: yF(3),
          headroomBytes: yF(4),
          unusedBytes: yF(5),
          ceilingBytes: yF(6),
          reservesRefused: yF(7),
          grows: EF(8),
          grownBytes: EF(12),
          allocationsRefused: yF(16)
        }
      }(FF().fA()),
      takeBallast: () => FF().tA(),
      takePressure: () => FF().XA()
    }
  }
  var ry = yF(66121),
    Ay = yF(698);
  class Cy {
    constructor(FF, LF, EF, VF, UF, ZF, pF, uF, HF) {
      var NF, rF;
      let AF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        rE: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        rE: CF
      } = AF, {
        WorldGenerator: JF
      } = yF(66223), GF = function(FF, LF, yF) {
        if (null === FF) return null;
        for (const pF of FF.NE) Qy(pF, yF);
        const EF = FF.terrain;
        if (null === EF) return {
          NE: FF.NE,
          buildBiomes: null
        };
        const VF = Object.hasOwn(LF, EF.name) ? LF[EF.name] : void 0;
        if (void 0 === VF) {
          const FF = Object.keys(LF);
          throw new Error(`Custom world-gen terrain "${EF.name}" is not in this generator's catalogue (${FF.length>0?FF.join(", "):"empty"})`)
        }
        const UF = VF(),
          ZF = function(FF, LF) {
            if (!LF.parseOptions) {
              if (null !== FF.uE) throw new Error(`Custom world-gen terrain "${FF.name}" takes no options`);
              return null
            }
            let yF = null;
            if (null !== FF.uE) try {
              yF = JSON.parse(FF.uE)
            } catch (EF) {
              throw new Error(`Custom world-gen terrain "${FF.name}" has invalid optionsJson: ${String(EF)}`, {
                cause: EF
              })
            }
            return LF.parseOptions(yF)
          }(EF, UF);
        return {
          NE: FF.NE,
          buildBiomes: FF => UF.buildBiomes(FF, ZF)
        }
      }(null !== (NF = null === pF || void 0 === pF ? void 0 : pF.UE) && void 0 !== NF ? NF : null, uF, LF);
      this.defaultGenerator = new JF(FF, LF, EF, VF, UF, ZF, null, GF, HF, CF);
      const eF = null !== (rF = null === pF || void 0 === pF ? void 0 : pF.layers) && void 0 !== rF ? rF : [];
      ! function(FF, LF) {
        for (const EF of FF) Jy(EF, LF);
        const yF = [...FF].sort(((FF, LF) => FF.Ry - LF.Ry));
        for (let EF = 1; EF < yF.length; EF++)
          if (yF[EF].Ry < yF[EF - 1].qy) throw new Error(`Custom world-gen layers overlap: [${yF[EF-1].Ry}, ${yF[EF-1].qy}) and [${yF[EF].Ry}, ${yF[EF].qy})`)
      }(eF, LF), this.layerEntries = eF.map((yF => ({
        layer: yF,
        generator: new JF(FF, LF, EF, VF, UF, ZF, yF, null, HF, CF)
      })))
    }
    getChunk(FF, LF, yF, EF) {
      for (const {
          layer: VF,
          generator: UF
        }
        of this.layerEntries)
        if (yF >= VF.Ry && yF < VF.qy) return UF.getChunk(FF, LF, yF - VF.gy, EF);
      return this.defaultGenerator.getChunk(FF, LF, yF, EF)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(FF, LF, yF, EF, VF) {
      return this.defaultGenerator.getPrefabLootChests(FF, LF, yF, EF, VF)
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(FF, LF) {
      return this.defaultGenerator.getOresForChunkColumn(FF, LF)
    }
  }

  function Jy(FF, LF) {
    if (FF.Ry >= FF.qy) throw new Error(`Custom world-gen layer has minY (${FF.Ry}) >= maxY (${FF.qy})`);
    if (FF.Ry % Ay.A !== 0 || FF.qy % Ay.A !== 0 || FF.gy % Ay.A !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${Ay.A}); got minY=${FF.Ry}, maxY=${FF.qy}, groundY=${FF.gy}`);
    if (function(FF, LF) {
        if (void 0 === (0, Ay.F)(FF.Py, LF)) throw new Error(`Custom world-gen caves lavaPitBlock "${FF.Py}" not found in blockMetadata`);
        if (FF.ny)
          for (const yF of FF.ny) Gy(yF, LF)
      }(FF.Xy, LF), 0 === FF.jy.length) throw new Error("Custom world-gen layer must have at least one biome");
    let yF = 0;
    for (const EF of FF.jy) vy(EF, LF), yF += EF.frequency;
    if (yF <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const EF of FF.LE) Qy(EF, LF)
  }

  function Gy(FF, LF) {
    const {
      blockName: yF,
      Dy: EF,
      Wy: VF,
      Ky: UF
    } = FF;
    if (void 0 === (0, Ay.F)(yF, LF)) throw new Error(`Custom world-gen cave decoration blockName "${yF}" not found in blockMetadata`);
    if (!EF && !VF && !UF) throw new Error(`Custom world-gen cave decoration "${yF}" must allow at least one of floor/walls/ceiling anchoring`);
    if (VF)
      for (const ZF of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) ey(yF, ZF, LF);
    if (UF && ey(yF, "meta|rot1|top", LF), by(FF.my, yF, "my"), by(FF.hy, yF, "hy"), !Number.isInteger(FF.zy) || FF.zy < 0) throw new Error(`Custom world-gen cave decoration "${yF}" minPlacements must be a non-negative integer, got ${FF.zy}`);
    if (!(0, Ay.J)(FF.By) && (by(FF.By.Sy, yF, "depthRamp.deepClusterChance"), FF.By.ly <= FF.By.Oy)) throw new Error(`Custom world-gen cave decoration "${yF}" deepY must be strictly smaller than shallowY, but ${FF.By.ly} <= ${FF.By.Oy} `)
  }

  function ey(FF, LF, yF) {
    const EF = `${FF}|${LF}`;
    if (void 0 === (0, Ay.F)(EF, yF)) throw new Error(`Custom world-gen cave decoration "${FF}" is missing directional variant "${EF}" required for wall/ceiling anchoring`)
  }

  function by(FF, LF, yF) {
    if (FF < 0 || FF > 1) throw new Error(`Custom world-gen cave decoration "${LF}" ${yF} must be in [0, 1], got ${FF}`)
  }

  function vy(FF, LF) {
    if (FF.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${FF.frequency}`);
    if (void 0 === (0, Ay.F)(FF.xy, LF)) throw new Error(`Custom world-gen biome topsoilBlock "${FF.xy}" not found in blockMetadata`);
    if (void 0 === (0, Ay.F)(FF.Ty, LF)) throw new Error(`Custom world-gen biome lowsoilBlock "${FF.Ty}" not found in blockMetadata`);
    if (0 === FF.iy.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const yF of FF.iy) {
      if (yF.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${yF.frequency}`);
      if (void 0 === (0, Ay.F)(yF.blockName, LF)) throw new Error(`Custom world-gen biome stoneType blockName "${yF.blockName}" not found in blockMetadata`)
    }
  }

  function Qy(FF, LF) {
    if (void 0 === (0, Ay.F)(FF.blockName, LF)) throw new Error(`Custom world-gen ore blockName "${FF.blockName}" not found in blockMetadata`);
    if (FF.radius < 0) throw new Error(`Custom world-gen ore "${FF.blockName}" radius must be >= 0, got ${FF.radius}`);
    if (FF.EE <= 0) throw new Error(`Custom world-gen ore "${FF.blockName}" minDistBetweenDeposits must be > 0, got ${FF.EE}`);
    if (FF.Ry > FF.qy) throw new Error(`Custom world-gen ore "${FF.blockName}" minY (${FF.Ry}) must be <= maxY (${FF.qy})`);
    if (FF.VE < 0 || FF.VE > 1) throw new Error(`Custom world-gen ore "${FF.blockName}" spawnChance must be in [0, 1], got ${FF.VE}`)
  }
  const My = "buildAFactory2/wasteland",
    wy = {
      blockName: "Uranium Ore",
      radius: 2,
      EE: 10,
      Ry: -98,
      qy: -78,
      VE: .4
    },
    ay = [{
      blockName: "Copper Ore",
      radius: 2,
      EE: 6,
      Ry: -40,
      qy: 20,
      VE: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      EE: 10,
      Ry: -75,
      qy: -55,
      VE: .4
    }],
    Ry = {
      name: My,
      uE: null
    };
  const qy = {
    [My]: () => yF(66094).e
  };
  Math.round(29.999999999999996);
  const gy = 0,
    fy = 1,
    ty = 2,
    Xy = 32;
  const ky = "1336701983750492191";

  function Py() {
    {
      if ("undefined" === typeof window) return !1;
      const FF = window.location.hostname;
      return FF.includes("preprod") || FF.includes(ky)
    }
  }
  const ny = [8, 11, 15, 16, 17, 18, 19],
    Iy = [];
  for (let JE = 0; JE <= 30; JE++) ny.includes(JE) || Iy.push(10 * JE);
  const Dy = Iy;
  Dy.filter((FF => 0 !== FF));
  const Wy = function(FF) {
      if (void 0 === FF || "" === FF) return 0;
      const LF = Number(FF);
      if (!Dy.includes(LF)) throw new Error(`Invalid port offset "${FF}". Must be one of: ${Dy.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return LF
    }("0"),
    Ky = 4500;

  function cy(FF, LF) {
    const yF = {};
    for (const EF of Object.keys(FF)) yF[EF] = FF[EF] + LF;
    return yF
  }
  const my = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    hy = {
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
    zy = {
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
  ! function(FF) {
    const LF = Py() ? my : hy;
    cy(LF, FF), cy(zy, FF)
  }(Wy);
  const By = {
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
  !0 === By.offlineMode && (console.log("Booting in offline mode..."), !1 === By.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), By.useLocalDatabase = !0, !0 === By.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), By.greenlightChecksEnabled = !1, By.useBillingSandbox = !0);
  const oy = 10,
    sy = 3,
    Sy = (By.greenlightChecksEnabled, By.greenlightChecksEnabled, {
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
  const ly = new Set;
  for (const JE in Sy) {
    const FF = Sy[JE].code;
    if (ly.has(FF)) throw new Error(`Duplicate leave code: ${FF}`);
    ly.add(FF)
  }! function() {
    const FF = jy(oy + 1, sy + 1);
    let LF = FF;
    for (; Oy(LF) < FF;) LF++
  }();

  function Oy(FF) {
    return FF - Math.floor(FF / 6)
  }

  function jy(FF, LF) {
    const yF = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && LF >= 2 && FF >= 2.5,
      EF = Math.max(FF, LF);
    let VF = 0;
    for (let UF = -EF; UF <= EF; UF++)
      for (let ZF = -EF; ZF <= EF; ZF++)
        for (let pF = -EF; pF <= EF; pF++) Yy(FF, LF, UF, yF && 1 === Math.abs(ZF) ? 0 : ZF, pF) && VF++;
    return VF
  }

  function Yy(FF, LF, yF, EF, VF) {
    const UF = yF * yF + VF * VF;
    return FF === LF ? UF + EF * EF <= FF * FF : FF > LF ? Math.abs(EF) <= LF && UF + EF * EF <= FF * FF : UF <= FF * FF && UF + EF * EF <= LF * LF
  }
  const xy = 65536;
  ! function(FF) {
    const LF = 6815744 + (yF = FF, Math.floor(33554432 * yF / 6144)) + 135680 * FF;
    var yF;
    Math.ceil((85983232 + LF) / xy)
  }(6144);
  const Ty = 67108864;
  const iy = "the block and item tables did not load";

  function dy(FF, LF, yF) {
    return new FF(yy().buffer, LF, yF)
  }
  class FE {
    type;
    ptr;
    length;
    currentView;
    constructor(FF, LF, yF) {
      this.type = FF, this.ptr = LF, this.length = yF, this.currentView = dy(FF, LF, yF)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = dy(this.type, this.ptr, this.length)), this.currentView
    }
  }
  class LE {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
      for (const EF of LF) this.numbers.push(EF)
    }
    bool(FF) {
      this.numbers.push(FF ? 1 : 0)
    }
    str(FF) {
      this.numbers.push(FF.length);
      for (let LF = 0; LF < FF.length; LF++) this.units.push(FF.charCodeAt(LF))
    }
    octaves(FF) {
      this.numbers.push(FF.seeds.length), FF.seeds.forEach(((LF, yF) => {
        this.str(LF), this.f(FF.amplitudes[yF], FF.frequencies[yF])
      }))
    }
    points(FF) {
      this.str(FF.seed), this.f(FF.gridSize, FF.minDistance, FF.shapeSize)
    }
    jitter(FF) {
      this.str(FF.seed), this.f(FF.gridSize, FF.minDistance)
    }
    sN(FF) {
      this.f(FF.cumulative.length, ...FF.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }

  function yE(FF, LF) {
    const yF = FF.oA;
    let EF = null;
    const VF = FF => {
        throw LF(), new Error(`world-gen fill has no fill ${FF}`)
      },
      UF = FF => {
        try {
          return FF()
        } catch (yF) {
          throw LF(), yF
        }
      };
    return {
      addFill: LF => {
        const yF = function(FF) {
          const LF = new LE;
          LF.f(FF.jy.length);
          for (const yF of FF.jy) "snow" in yF ? (LF.bool(!0), LF.f(yF.snow, yF.stone, yF.grass, yF.rockyDirt, yF.dirt)) : (LF.bool(!1), LF.f(yF.topsoil, yF.lowsoil));
          LF.f(FF.Xy.length);
          for (const yF of FF.Xy) "sN" in yF ? (LF.bool(!0), LF.sN(yF.sN), LF.f(...yF.values)) : (LF.bool(!1), LF.f(yF.block));
          return LF.f(FF.priority.length, ...FF.priority), LF.f(FF.bedrock, FF.dirt, FF.grass), LF.encoded()[0]
        }(LF);
        return UF((() => FF.zA(yF)))
      },
      fillColumn: (LF, yF, EF, ZF) => {
        const pF = UF((() => FF.sA(LF, yF, EF, ZF.heightmap, ZF.biomeIds, ZF.stoneIds, ZF.Xy, ZF.LE, ZF.ny, ZF.banks, ZF.flora, ZF.minTerrainHeight, ZF.maxTerrainHeight)));
        return 3 === pF && VF(LF), pF === ry.i
      },
      fillBase: (FF, EF, UF, ZF) => {
        let pF;
        try {
          pF = yF(FF, EF, UF, ZF)
        } catch (uF) {
          throw LF(), uF
        }
        return pF === ry.i || pF === ry.k || pF === ry.m ? pF : VF(FF)
      },
      fillOut: () => UF((() => (EF ??= new FE(Uint16Array, FF.lA(), 32768), EF.view())))
    }
  }

  function EE(FF, LF) {
    FF.f(LF.multiplier, LF.offset)
  }

  function VE(FF) {
    const LF = new LE;
    return LF.str(FF.seed),
      function(FF, LF) {
        FF.f(LF.slots, LF.qualities.length);
        for (const yF of LF.qualities) {
          FF.f(yF.categories.length);
          for (const LF of yF.categories) {
            EE(FF, LF.numItems), FF.sN(LF.sN), FF.f(LF.items.length);
            for (const yF of LF.items) {
              FF.str(yF.name), FF.bool(null !== yF.amount), null !== yF.amount && EE(FF, yF.amount), FF.bool(null !== yF.mob), null !== yF.mob && FF.str(yF.mob), FF.f(yF.perks.length);
              for (const LF of yF.perks) FF.str(LF)
            }
          }
          FF.f(yF.enchantProbability), FF.str(yF.tier), FF.f(yF.enchantments)
        }
        FF.sN(LF.adjectives), FF.f(LF.adjectiveNames.length);
        for (const yF of LF.adjectiveNames) FF.str(yF);
        FF.str(LF.alphabet)
      }(LF, FF), LF.encoded()
  }
  const UE = new Float64Array(0),
    ZE = new Uint16Array(0);
  const pE = new WeakMap;

  function uE(FF, LF) {
    var yF;
    const EF = FF.iA,
      VF = FF.cA;
    let UF = null;
    const ZF = () => (UF ??= {
        heights: new FE(Float64Array, FF.hA(), 2048),
        chunk: new FE(Int16Array, FF.KA(), 32768),
        column: new FE(Float64Array, FF.mA(), 32)
      }, UF),
      pF = (FF, yF) => {
        if (1 === FF) return !0;
        if (0 === FF) return !1;
        throw LF(), new Error(`world-gen caves has no generator ${yF}`)
      };
    let uF = null;
    const HF = () => (uF ??= {
        fixed: new FE(Float64Array, FF.AC(), 5 * ry.p),
        heightmap: new FE(Int16Array, FF.JC(), 4096),
        biomeIds: new FE(Int16Array, FF.ZC(), 1024),
        stoneIds: new FE(Int16Array, FF.eC(), 1024),
        Xy: new FE(Int16Array, FF.pC(), 32768),
        column: new FE(Float64Array, FF.rC(), 6)
      }, uF),
      NF = (FF, LF) => {
        if (0 === LF.length) return;
        const yF = FF.fixed.view();
        LF.forEach(((FF, LF) => {
          const EF = 5 * LF;
          yF[EF] = FF.bottomLeftX, yF[EF + 1] = FF.bottomLeftZ, yF[EF + 2] = FF.topRightX, yF[EF + 3] = FF.topRightZ, yF[EF + 4] = FF.floorY
        }))
      },
      rF = FF => {
        throw LF(), new Error(`world-gen terrain has no generator ${FF}`)
      },
      AF = (FF, LF) => 1 === FF || 3 === FF || 0 === FF ? FF : rF(LF),
      CF = FF.HC,
      JF = FF.bC;
    let GF = null,
      eF = null;
    const bF = new TextDecoder,
      vF = FF => {
        try {
          return FF()
        } catch (yF) {
          throw LF(), yF
        }
      },
      QF = FF.dA,
      MF = null !== (yF = pE.get(QF)) && void 0 !== yF ? yF : {
        value: 0
      };
    return pE.set(QF, MF), {
      ...yE(FF, LF),
      get generation() {
        return MF.value
      },
      reset: () => {
        MF.value++, vF((() => {
          QF()
        }))
      },
      addOctaves: (LF, yF, EF) => {
        const [VF, UF] = NE(LF);
        return vF((() => FF.xA(VF, UF, Float64Array.from(yF), Float64Array.from(EF))))
      },
      addThreshold: (LF, yF, EF, VF, UF, ZF) => {
        const [pF, uF] = NE(LF);
        return vF((() => FF.TA(pF, uF, Float64Array.from(yF), Float64Array.from(EF), Float64Array.from(VF), UF, ZF)))
      },
      octaves: (FF, yF, VF) => {
        let UF;
        try {
          UF = EF(FF, yF, VF)
        } catch (ZF) {
          throw LF(), ZF
        }
        if (UF !== UF && yF - yF === 0 && VF - VF === 0) throw LF(), new Error(`world-gen noise has no octaves ${FF}`);
        return UF
      },
      poissonCell: (LF, yF, EF, VF, UF) => {
        var ZF;
        const pF = HE(LF);
        return null !== (ZF = vF((() => FF.FC(pF, yF, EF, VF, UF)))) && void 0 !== ZF ? ZF : null
      },
      poissonCellVariable: (LF, yF, EF, VF, UF, ZF, pF) => {
        const uF = HE(LF),
          HF = {
            threw: !1,
            error: void 0
          },
          NF = (FF, LF) => {
            try {
              return pF(FF, LF)
            } catch (yF) {
              return HF.threw = !0, HF.error = yF, NaN
            }
          },
          rF = vF((() => FF.yC(uF, yF, EF, VF, UF, ZF, NF)));
        if (HF.threw) throw HF.error;
        return null !== rF && void 0 !== rF ? rF : null
      },
      addCaves: LF => {
        const yF = HE(LF);
        return vF((() => FF.DA(yF)))
      },
      cavesChunk: (LF, yF, EF, VF) => {
        const UF = vF((() => (ZF().heights.view().set(VF), FF.WA(LF, yF, EF))));
        return pF(UF, LF) ? ZF().chunk.view().slice() : null
      },
      cavesColumn: (FF, yF, EF, UF, uF) => {
        let HF, NF;
        try {
          NF = ZF().column, HF = VF(FF, yF, EF, UF, uF)
        } catch (rF) {
          throw LF(), rF
        }
        return pF(HF, FF) ? NF.view() : null
      },
      addTerrain: (LF, yF, EF, VF) => {
        const [UF, ZF] = function(FF) {
          const LF = new LE;
          LF.str(FF.seed), LF.f(FF.jy.length);
          for (const VF of FF.jy) {
            const {
              height: FF
            } = VF;
            "octaves" === FF.kind ? (LF.f(0), LF.octaves(FF.octaves)) : (LF.f(1, FF.ridgedAmplitude), LF.octaves(FF.ridged1), LF.octaves(FF.ridged2), LF.octaves(FF.nonRidged)), LF.f(VF.offsettedHeight), LF.bool(VF.hasScatteredLakes), LF.f(VF.minDistanceFromOrigin, VF.waterKept)
          }
          LF.f(FF.entries.length);
          for (const VF of FF.entries) LF.f(VF.biome, VF.frequency, VF.altEntry, VF.stoneIds.length, ...VF.stoneIds, ...VF.stoneFrequencies, VF.stonesTotalFrequency);
          LF.f(FF.biomesTotalFrequency), LF.points(FF.biomePoints), LF.octaves(FF.biomeOffset), LF.f(FF.biomeOffsetBound), LF.octaves(FF.globalOffset), LF.octaves(FF.perturb), LF.bool(FF.ty);
          const {
            water: yF
          } = FF;
          LF.str(yF.seed), LF.f(yF.gridSize, yF.cellCenterMaxOffset, yF.riverMaxWidth, yF.riverMaxWidthAtFlux, yF.lakeMinRadius, yF.lakeMaxRadius, yF.lakeMaxRadiusAtFlux, yF.noLakeFluxCutoff, yF.widthOffset, yF.needOutsideWaterDist), LF.octaves(yF.lakeRadiusNoise), LF.f(yF.lakeRadiusNoiseAmplitude);
          const EF = FF.scatteredLakes;
          return LF.str(EF.seed), LF.points(EF.points), LF.f(EF.minRadius, EF.maxRadius, EF.minGapFromHydrologyWater, EF.needOutsideWaterDist), LF.octaves(EF.lakeRadiusNoise), LF.f(EF.lakeRadiusNoiseAmplitude), LF.encoded()
        }(LF), [pF, uF] = null === EF ? [UE, ZE] : function(FF) {
          const LF = new LE;
          LF.str(FF.seed), LF.f(FF.LE.length);
          for (const EF of FF.LE) LF.f(EF.Hp, EF.radius, EF.Ry, EF.qy, EF.VE), LF.jitter(EF.points);
          const {
            ny: yF
          } = FF;
          LF.jitter(yF.points), LF.f(yF.configs.length);
          for (const EF of yF.configs) {
            LF.f(EF.anchors.length);
            for (const FF of EF.anchors) LF.f(...FF.offset, FF.Hp), LF.bool(FF.below);
            LF.f(EF.clusterBoxSize, EF.hy, EF.zy, EF.my), LF.bool(null !== EF.ramp), null !== EF.ramp && LF.f(...EF.ramp)
          }
          LF.f(yF.maxHalfBox, yF.air.length);
          for (const EF of yF.air) LF.bool(EF);
          LF.f(FF.floras.length);
          for (const EF of FF.floras) {
            LF.str(EF.seed), LF.f(...EF.chances, ...EF.ids, EF.cactusChance, EF.maxCactusHeight);
            const {
              flowers: FF
            } = EF;
            if (LF.bool(null !== FF), null !== FF) {
              LF.points(FF.points), LF.f(FF.flowers.length);
              for (const yF of FF.flowers) LF.f(yF.patchChance, yF.insidePatchSpawnChance, yF.patchRadius, yF.Hp);
              LF.f(FF.maxPatchRadius, FF.totalPatchChance)
            }
          }
          LF.f(FF.jy.length);
          for (const EF of FF.jy) LF.f(EF.topwaterBlock), LF.bool(EF.hasScatteredLakes), LF.f(EF.maxFloraHeight, EF.flora);
          return LF.f(FF.baseFlora, FF.lilyPadId), LF.encoded()
        }(EF), [HF, NF] = null === VF ? [UE, ZE] : function(FF) {
          const LF = new LE;
          LF.str(FF.seed), LF.f(FF.prefabRadius, FF.mD.length);
          for (const yF of FF.mD) LF.f(yF.prefabType, yF.density), LF.jitter(yF.points);
          LF.sN(FF.rotation), LF.sN(FF.mirror), LF.f(FF.rotationValues.length, ...FF.rotationValues), LF.f(FF.mirrorValues.length);
          for (const yF of FF.mirrorValues) LF.bool(yF);
          LF.f(FF.prefabs.length);
          for (const yF of FF.prefabs) {
            LF.f(...yF.dims), LF.bool(yF.centreGrounding), LF.f(yF.groundingPoints.length);
            for (const FF of yF.groundingPoints) LF.f(...FF);
            LF.f(yF.groundingRadius), LF.bool(null !== yF.underground), null !== yF.underground && LF.f(...yF.underground), LF.f(yF.yOffset), LF.bool(yF.transformations), LF.f(yF.clearingRadiusSq);
            for (const FF of [yF.chests, yF.spawners]) {
              LF.f(FF.length);
              for (const yF of FF) LF.f(...yF.local), LF.sN(yF.sN)
            }
          }
          LF.f(FF.jy.length);
          for (const yF of FF.jy) {
            for (const FF of yF.tables) LF.bool(null !== FF), null !== FF && (LF.f(FF.density), LF.sN(FF.sN), LF.f(FF.prefabs.length, ...FF.prefabs));
            for (const FF of [yF.lakeEdgeMax, yF.maxRelief, yF.treeMinDist]) LF.bool(null !== FF), null !== FF && LF.f(FF);
            LF.f(yF.densityDist, yF.treeChances.length);
            for (const FF of yF.treeChances) LF.f(...FF);
            LF.f(yF.totalTreeChance)
          }
          LF.points(FF.treePoints), LF.f(FF.treeMin, FF.treeMax, FF.maxTreeRadius, FF.treeInfos.length);
          for (const yF of FF.treeInfos) LF.f(yF.minHeight, yF.maxHeight, yF.vineProbability);
          return LF.f(FF.fallenLogType), LF.encoded()
        }(VF);
        return vF((() => FF.UC(UF, ZF, null !== yF && void 0 !== yF ? yF : 4294967295, pF, uF, HF, NF)))
      },
      terrainChunk: (LF, yF, EF, VF) => {
        const UF = vF(HF),
          ZF = vF((() => (NF(UF, VF), FF.uC(LF, yF, EF, VF.length))));
        return 0 === AF(ZF, LF) ? null : {
          heightmap: UF.heightmap.view(),
          biomeIds: UF.biomeIds.view(),
          stoneIds: UF.stoneIds.view(),
          Xy: 1 === ZF ? UF.Xy.view() : null
        }
      },
      terrainColumn: (FF, yF, EF, VF, UF, ZF) => {
        let pF, uF;
        try {
          const LF = HF();
          uF = LF.column, NF(LF, ZF), pF = CF(FF, yF, EF, VF, UF, ZF.length)
        } catch (rF) {
          throw LF(), rF
        }
        return 1 === AF(pF, FF) ? uF.view() : null
      },
      terrainSurface: (LF, yF, EF, VF) => 1 !== ((FF, LF) => 1 === FF || 0 === FF ? FF : rF(LF))(vF((() => JF(LF, yF, EF, VF))), LF) ? null : vF((() => (GF ??= new FE(Float64Array, FF.vC(), 15), function(FF, LF) {
        const [yF, EF, VF, UF, ZF, pF, uF, HF] = FF, NF = FF[8], rF = FF[9], AF = 1 === FF[10], CF = dy(Int32Array, yF, VF + UF + ZF + pF + uF);
        let JF = 0;
        const GF = FF => {
            const LF = CF.slice(JF, JF + FF);
            return JF += FF, LF
          },
          eF = GF(VF),
          bF = GF(UF),
          vF = GF(ZF),
          QF = GF(pF),
          MF = GF(uF);
        let wF = null;
        if (LF & ry.I) {
          const FF = dy(Float64Array, EF, HF);
          wF = [];
          for (let LF = 0; LF + 3 < FF.length; LF += 4) wF.push({
            x: FF[LF],
            y: FF[LF + 1],
            z: FF[LF + 2],
            Hp: FF[LF + 3]
          })
        }
        const [aF, RF, qF, gF] = FF.subarray(11, 15), fF = 0 === gF ? null : dy(Float64Array, aF, RF + qF);
        return {
          LE: LF & ry.M ? eF : null,
          ny: wF,
          surface: LF & ry.O ? {
            minTerrainHeight: NF,
            maxTerrainHeight: rF,
            hasWater: AF,
            water: bF,
            banks: vF,
            flora: QF,
            lilyPads: MF
          } : null,
          prefabs: null !== fF && gF & ry.B ? fF.slice(0, RF) : null,
          trees: null !== fF && gF & ry.E ? fF.slice(RF, RF + qF) : null
        }
      }(GF.view(), VF)))),
      addLoot: LF => {
        const [yF, EF] = VE(LF);
        return vF((() => FF.OA(yF, EF)))
      },
      lootChest: (yF, EF, VF, UF, ZF) => {
        let pF, uF = null;
        try {
          if (pF = FF.jA(yF, EF, VF, UF, ZF), 1 === pF) {
            eF ??= new FE(Float64Array, FF.YA(), 2);
            const [LF, yF] = eF.view();
            uF = bF.decode(dy(Uint8Array, LF, yF))
          }
        } catch (HF) {
          throw LF(), HF
        }
        if (1 === pF || 0 === pF) return uF;
        throw LF(), new Error(`world-gen loot has no generator ${yF}`)
      }
    }
  }

  function HE(FF) {
    const LF = new Uint16Array(FF.length);
    return rE(FF, LF, 0), LF
  }

  function NE(FF) {
    let LF = 0;
    for (const UF of FF) LF += UF.length;
    const yF = new Uint16Array(LF),
      EF = new Uint32Array(FF.length);
    let VF = 0;
    return FF.forEach(((FF, LF) => {
      VF = rE(FF, yF, VF), EF[LF] = FF.length
    })), [yF, EF]
  }

  function rE(FF, LF, yF) {
    for (let EF = 0; EF < FF.length; EF++) LF[yF + EF] = FF.charCodeAt(EF);
    return yF + FF.length
  }

  function AE(FF) {
    return function(FF) {
      return Ey((() => FF), EF)
    }(FF)
  }
  const CE = globalThis.WorkerGlobalScope;
  if (void 0 !== CE && globalThis instanceof CE) {
    const FF = Promise.all([yF.e(100), yF.e(102), yF.e(101), yF.e(103), yF.e(99), yF.e(95)]).then((() => yF(68026))).then((FF => {
      let {
        worldGenMetadata: LF
      } = FF;
      return LF
    }));
    FF.catch((() => {})),
      function(FF, LF) {
        let {
          initWasm: yF = AE,
          terrains: EF,
          loadTables: VF,
          now: UF,
          loadNoise: ZF = uy
        } = LF, pF = 0, uF = null, HF = null, rF = null, AF = null, CF = new Uint16Array(0), JF = !1, GF = !1;
        const eF = function(FF, LF, yF) {
            let EF = 0,
              VF = -1,
              UF = !1;
            const ZF = () => {
              if (UF) return;
              let ZF;
              EF = 0;
              try {
                ZF = FF.stats()
              } catch (pF) {
                return UF = !0, void yF(pF)
              }
              VF = ZF.memoryBytes, LF(ZF)
            };
            return {
              now: ZF,
              afterJob: () => {
                EF++, (EF >= 64 || FF.memoryBytes() !== VF) && ZF()
              }
            }
          }(Ny(), (LF => {
            FF.postMessage({
              type: "memory",
              stats: LF
            })
          }), (LF => {
            GF = !0, HF = null, FF.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(LF)})`
            })
          })),
          bF = (FF, LF) => {
            if (!HF) throw new Error("no encoder");
            try {
              const yF = HF.RC();
              new Uint16Array(yy().buffer, yF, FF.length).set(FF), HF.encode(LF);
              const EF = function(FF) {
                return String.fromCharCode(...new Uint8Array(yy().buffer, FF.qC(), 32))
              }(HF);
              return JF = !0, EF
            } catch (yF) {
              throw GF = !0, yF
            }
          };
        FF.onmessage = LF => {
          let {
            data: vF
          } = LF;
          switch (vF.type) {
            case "start":
              pF = vF.qr, CF = new Uint16Array(pF * pF * pF),
                function(LF) {
                  if (32 === pF)
                    if (yF(LF)) {
                      try {
                        Ny().setCeiling(Ty)
                      } catch (EF) {
                        return void FF.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(EF)})`
                        })
                      }
                      try {
                        rF = uE(ZF(), (() => {
                          GF = !0
                        }))
                      } catch (EF) {
                        return void FF.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(EF)})`
                        })
                      }
                      try {
                        HF = new(uy().vA)
                      } catch (EF) {
                        return void FF.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(EF)})`
                        })
                      }
                      VF().then((LF => {
                        uF = LF, FF.postMessage({
                          type: "started"
                        }), eF.now()
                      }), (LF => {
                        FF.postMessage({
                          type: "lost",
                          reason: `${iy} (${String(LF)})`
                        })
                      }))
                    } else FF.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${Fy()})`
                    });
                  else FF.postMessage({
                    type: "lost",
                    reason: `chunk size ${pF} is not the encoder's 32`
                  })
                }(vF.module);
              break;
            case "seed": {
              const {
                settings: FF
              } = vF;
              if (AF = null, null === FF) break;
              if (null === uF || null === rF) throw new Error("a map's seed before the worker started");
              try {
                rF.reset();
                const LF = uF;
                AF = (0, ry.Y)(rF, (() => new Cy(pF, LF.blockMetadata, LF.itemMetadata, FF.Gy, !1, FF.ey, FF.Qy, EF, bF, {
                  rE: FF.rE
                })))
              } catch (QF) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", QF)
              }
              break
            }
            case "generate":
              ! function(LF, yF, EF, VF, ZF) {
                if (GF || !HF) return void FF.postMessage({
                  type: "result",
                  ticket: LF,
                  status: ty,
                  workerUs: 0,
                  bytes: ZF,
                  len: 0
                }, [ZF]);
                JF = !1;
                const uF = UF();
                let bF = !1;
                if (AF && rF) {
                  CF.fill(0);
                  const FF = AF;
                  bF = void 0 !== (0, ry.Y)(rF, (() => FF.getChunk(NF()(CF, [pF, pF, pF]), yF, EF, VF)))
                }
                const vF = (QF = uF, MF = UF(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (MF - QF)))));
                var QF, MF;
                let wF = null;
                if (!GF && bF && JF) try {
                  wF = function(FF, LF) {
                    const yF = FF.gC(),
                      EF = Xy + yF,
                      VF = LF.byteLength >= EF ? LF : new ArrayBuffer(EF),
                      UF = yy().buffer,
                      ZF = new Uint8Array(VF, 0, EF);
                    return ZF.set(new Uint8Array(UF, FF.qC(), Xy)), ZF.set(new Uint8Array(UF, FF.fC(), yF), Xy), {
                      bytes: VF,
                      len: EF
                    }
                  }(HF, ZF)
                } catch {
                  GF = !0
                }
                GF ? (HF = null, FF.postMessage({
                  type: "result",
                  ticket: LF,
                  status: ty,
                  workerUs: vF,
                  bytes: ZF,
                  len: 0
                }, [ZF])) : null === wF ? FF.postMessage({
                  type: "result",
                  ticket: LF,
                  status: fy,
                  workerUs: vF,
                  bytes: ZF,
                  len: 0
                }, [ZF]) : wF.bytes === ZF ? FF.postMessage({
                  type: "result",
                  ticket: LF,
                  status: gy,
                  workerUs: vF,
                  bytes: ZF,
                  len: wF.len
                }, [ZF]) : FF.postMessage({
                  type: "result",
                  ticket: LF,
                  status: gy,
                  workerUs: vF,
                  bytes: wF.bytes,
                  len: wF.len,
                  spare: ZF
                }, [wF.bytes, ZF]), GF || eF.afterJob()
              }(vF.ticket, vF.x, vF.y, vF.z, vF.bytes)
          }
        }
      }(globalThis, {
        terrains: qy,
        loadTables: () => FF,
        now: () => performance.now()
      })
  }
})();