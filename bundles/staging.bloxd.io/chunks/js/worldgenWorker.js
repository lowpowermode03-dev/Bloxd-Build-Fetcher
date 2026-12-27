/*! For license information please see vulf6.worldgenWorker.a441d607.chunk.js.LICENSE.txt */
(() => {
  var ZZ = {
      66868: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          d: () => gf
        });
        var aZ = QZ(66898),
          sZ = QZ(66880),
          GZ = QZ(66989);

        function pZ(ZZ) {
          let fZ = 2166136261;
          for (let QZ = 0; QZ < ZZ.length; QZ++) fZ = Math.imul(fZ ^ ZZ.charCodeAt(QZ), 16777619);
          return fZ
        }

        function yZ(ZZ) {
          return pZ(`${ZZ}Wasteland`)
        }

        function rZ(ZZ, fZ, QZ) {
          let aZ = Math.imul(ZZ, 668265261) ^ Math.imul(fZ, 374761393) ^ QZ;
          return aZ = Math.imul(aZ ^ aZ >>> 15, 2246822507), aZ = Math.imul(aZ ^ aZ >>> 13, 3266489909), aZ ^= aZ >>> 16, (aZ >>> 0) / 4294967296
        }

        function NZ(ZZ, fZ, QZ, aZ) {
          return rZ(ZZ, QZ, aZ ^ Math.imul(fZ, 1540483477))
        }
        const gZ = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const IZ = .3,
          CZ = 528734635,
          KZ = {
            dustFlats: .75,
            scorchedMesa: IZ,
            shatteredHighlands: IZ,
            ruinFields: IZ,
            saltFlats: IZ,
            survivorGrove: 0
          };

        function vZ(ZZ, fZ, QZ) {
          return rZ(ZZ, fZ, QZ ^ CZ)
        }

        function uZ(ZZ, fZ, QZ, aZ) {
          return 36 * (1 === aZ ? ZZ : fZ) + 2 + Math.floor(32 * rZ(ZZ, fZ, QZ ^ CZ ^ aZ))
        }
        var qZ = QZ(66875),
          zZ = QZ(66884);
        const hZ = 160,
          oZ = 10,
          nZ = 3 * (Math.ceil(50 / 6) + 1) + 2 + oZ,
          JZ = .9238795325112867,
          cZ = .7071067811865476,
          bZ = .3826834323650898,
          AZ = [
            [1, 0],
            [JZ, bZ],
            [cZ, cZ],
            [bZ, JZ]
          ].flatMap((ZZ => {
            let [fZ, QZ] = ZZ;
            return [
              [fZ, QZ],
              [-QZ, fZ],
              [-fZ, -QZ],
              [QZ, -fZ]
            ]
          }));
        let WZ = null,
          SZ = null,
          LZ = 0;

        function eZ(ZZ, fZ, QZ) {
          ! function(ZZ) {
            ZZ !== WZ && (WZ = ZZ, SZ = (0, qZ.i)(ZZ), LZ = yZ(ZZ))
          }(ZZ);
          const aZ = 625341585 ^ LZ,
            sZ = hZ - 2 * nZ,
            GZ = fZ * hZ + nZ + Math.floor(rZ(fZ, QZ, 1 ^ aZ) * sZ),
            pZ = QZ * hZ + nZ + Math.floor(rZ(fZ, QZ, 2 ^ aZ) * sZ),
            NZ = Math.round(-8 + SZ.getOctaves(GZ, pZ)),
            gZ = -46 + Math.floor(7 * rZ(fZ, QZ, 3 ^ aZ)),
            IZ = NZ - gZ;
          if (IZ < 20 || IZ > 50) return null;
          const CZ = Math.ceil(IZ / 6);
          return {
            x: GZ,
            z: pZ,
            topY: NZ,
            floorY: gZ,
            turns: CZ,
            pitch: IZ / CZ,
            radius: 3 * (CZ + 1) + 2
          }
        }

        function MZ(ZZ, fZ, QZ, aZ) {
          const sZ = eZ(ZZ, fZ, QZ);
          if (!sZ || "saltFlats" !== aZ(sZ.x, sZ.z)) return null;
          const GZ = sZ.radius + oZ + 2;
          for (const [pZ, yZ] of AZ)
            for (const ZZ of [GZ, GZ / 2])
              if ("saltFlats" !== aZ(Math.round(sZ.x + pZ * ZZ), Math.round(sZ.z + yZ * ZZ))) return null;
          return sZ
        }

        function XZ(ZZ, fZ, QZ, aZ) {
          const sZ = fZ - ZZ.x,
            GZ = QZ - ZZ.z,
            pZ = Math.sqrt(sZ * sZ + GZ * GZ);
          if (pZ >= ZZ.radius + oZ) return null;
          if (pZ >= ZZ.radius) {
            const fZ = pZ - ZZ.radius,
              QZ = Math.floor(fZ),
              sZ = Math.min(Math.max(aZ, ZZ.topY - QZ), ZZ.topY + QZ);
            return sZ + Math.round((aZ - sZ) * fZ / oZ)
          }
          const yZ = function(ZZ, fZ) {
              const QZ = Math.abs(ZZ),
                aZ = Math.abs(fZ);
              if (0 === QZ && 0 === aZ) return 0;
              const sZ = Math.min(QZ, aZ) / Math.max(QZ, aZ);
              let GZ = sZ * (Math.PI / 4 + .273 * (1 - sZ)) / (2 * Math.PI);
              return aZ > QZ && (GZ = .25 - GZ), ZZ < 0 && (GZ = .5 - GZ), fZ < 0 ? 1 - GZ : GZ
            }(sZ, GZ),
            rZ = (ZZ.radius - pZ) / 3 - yZ,
            NZ = Math.floor(rZ);
          if (NZ < 0) return ZZ.topY;
          if (NZ >= ZZ.turns) return ZZ.floorY;
          const gZ = 3 * (rZ - NZ) >= 2 ? 1 : 0;
          return Math.round(ZZ.topY - ZZ.pitch * (NZ + yZ)) + gZ
        }

        function dZ(ZZ, fZ, QZ) {
          const aZ = ZZ.radius + oZ,
            sZ = fZ - ZZ.x,
            GZ = QZ - ZZ.z;
          return sZ * sZ + GZ * GZ < aZ * aZ
        }
        const EZ = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          tZ = ["Chalk", "Sand", "Clay"],
          iZ = -40,
          HZ = -20,
          PZ = .05;
        class UZ {
          constructor(ZZ, fZ, QZ, aZ) {
            this.seed = ZZ, this.fine = QZ, this.lookAt = aZ, this.salt = void 0, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0, this.salt = yZ(ZZ);
            const sZ = ZZ => fZ[ZZ].id;
            this.upperBandIds = tZ.map(sZ), this.bandIds = EZ.map(sZ), this.copperId = sZ("Copper Ore"), this.clayId = sZ("Clay"), this.gravelId = sZ("Gravel")
          }
          carveGround(ZZ, fZ, QZ) {
            const aZ = this.cellHole(ZZ, fZ);
            return aZ ? XZ(aZ, ZZ, fZ, QZ) : null
          }
          taking(ZZ, fZ) {
            const QZ = this.cellHole(ZZ, fZ);
            return QZ && dZ(QZ, ZZ, fZ) ? QZ : null
          }
          clearsPrefab(ZZ, fZ, QZ, aZ, sZ) {
            const GZ = QZ + nZ;
            for (let pZ = Math.floor((ZZ - GZ) / hZ); pZ <= Math.floor((ZZ + GZ) / hZ); pZ++)
              for (let yZ = Math.floor((fZ - GZ) / hZ); yZ <= Math.floor((fZ + GZ) / hZ); yZ++) {
                const GZ = this.holeIn(pZ, yZ);
                if (GZ && sZ >= GZ.floorY - zZ.f && aZ <= GZ.topY + oZ) {
                  const aZ = GZ.radius + oZ + QZ;
                  if ((GZ.x - ZZ) ** 2 + (GZ.z - fZ) ** 2 < aZ * aZ) return !1
                }
              }
            return !0
          }
          wallBlock(ZZ, fZ, QZ, aZ) {
            const sZ = this.taking(ZZ, QZ);
            if (!sZ || aZ >= sZ.topY) return 0;
            if (fZ === aZ && fZ <= sZ.floorY) return this.fine(ZZ, QZ) > .2 ? this.clayId : this.gravelId;
            if (fZ >= iZ && fZ <= HZ && NZ(ZZ, fZ, QZ, 1779033703 ^ this.salt) < PZ) return this.copperId;
            const GZ = Math.floor((-10 - fZ - Math.round(this.fine(ZZ, QZ))) / 3);
            return GZ < 0 ? this.upperBandIds[-GZ % this.upperBandIds.length] : this.bandIds[Math.min(GZ, this.bandIds.length - 1)]
          }
          cellHole(ZZ, fZ) {
            return this.holeIn(Math.floor(ZZ / hZ), Math.floor(fZ / hZ))
          }
          holeIn(ZZ, fZ) {
            if (ZZ === this.lastCellX && fZ === this.lastCellZ) return this.lastHole;
            const QZ = 65536 * ZZ + fZ;
            let aZ = this.cells.get(QZ);
            return void 0 === aZ && (this.cells.size >= 4096 && this.cells.clear(), aZ = MZ(this.seed, ZZ, fZ, this.lookAt), this.cells.set(QZ, aZ)), this.lastCellX = ZZ, this.lastCellZ = fZ, this.lastHole = aZ, aZ
          }
        }
        var kZ = QZ(66918);
        const VZ = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class DZ {
          constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
            this.IC = fZ, this.chances = sZ, this.mound = GZ, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = QZ.salt ^ pZ(aZ), this.sinkholes = QZ.sinkholes;
            const yZ = fZ => ZZ[fZ].id;
            this.ids = {
              deadBush: yZ("Dead Bush"),
              rock1: yZ("Andesite"),
              rock2: yZ("Stone"),
              rock3: yZ("Messy Stone"),
              rubble1: yZ("Mossy Messy Stone"),
              rubble2: yZ("Cracked Stone Bricks"),
              rubble3: yZ("Messy Stone"),
              dryCactus: yZ("Dry Fat Cactus"),
              bone: yZ("Bone Block"),
              grass: yZ("Grass"),
              tallGrass: yZ("Tall Grass"),
              tallGrassTop: yZ("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
            const yZ = this.mound(aZ, GZ);
            if (yZ) {
              const rZ = pZ + 1 - sZ;
              for (let sZ = 0; sZ < yZ.height && rZ + sZ < this.IC; sZ++) rZ + sZ >= 0 && ZZ.set(aZ - fZ, rZ + sZ, GZ - QZ, yZ.block);
              return
            }
            const NZ = rZ(aZ, GZ, this.salt);
            let gZ = 0;
            for (const CZ of this.order) {
              var IZ;
              if (gZ += null !== (IZ = this.chances[CZ]) && void 0 !== IZ ? IZ : 0, NZ < gZ) return void(VZ.has(CZ) && this.sinkholes.taking(aZ, GZ) || this.place(ZZ, aZ - fZ, pZ + 1 - sZ, GZ - QZ, CZ, rZ(aZ, GZ, 1540483477 ^ this.salt)))
            }
          }
          place(ZZ, fZ, QZ, aZ, sZ, GZ) {
            const pZ = (sZ, GZ) => {
                QZ + sZ >= 0 && QZ + sZ < this.IC && ZZ.set(fZ, QZ + sZ, aZ, GZ)
              },
              yZ = this.ids;
            if ("rock" === sZ) {
              const ZZ = GZ < .5 ? yZ.rock1 : GZ < .8 ? yZ.rock2 : yZ.rock3;
              pZ(0, ZZ), GZ < .3 && pZ(1, ZZ)
            } else "rubble" === sZ ? pZ(0, GZ < .55 ? yZ.rubble1 : GZ < .75 ? yZ.rubble2 : yZ.rubble3) : "dryCactus" === sZ ? (pZ(0, yZ.dryCactus), GZ < .5 && pZ(1, yZ.dryCactus)) : "tallGrass" === sZ ? (pZ(0, yZ.tallGrass), pZ(1, yZ.tallGrassTop)) : pZ(0, yZ[sZ])
          }
        }
        class YZ extends kZ.g {
          constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
            super(ZZ, fZ, QZ, aZ, sZ, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = GZ, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0;
            const pZ = {};
            for (const yZ of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) pZ[yZ] = fZ[yZ].id;
            this.ids = pZ, this.lowsoilBlockType = pZ.Dirt
          }
          init() {
            super.init(), this.floraGenerator = new DZ(this.blockMetadata, this.IC, this.noise, this.seed, this.floraChances, ((ZZ, fZ) => this.mound(ZZ, fZ)))
          }
          getHeightmapVal(ZZ, fZ) {
            const QZ = this.getGroundHeight(ZZ, fZ);
            return this.canyonStrength > 0 ? QZ - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(ZZ, fZ) : QZ
          }
          carveGround(ZZ, fZ, QZ) {
            return this.noise.sinkholes.carveGround(ZZ, fZ, QZ)
          }
          allowsPrefab(ZZ, fZ, QZ, aZ, sZ) {
            return this.noise.sinkholes.clearsPrefab(ZZ, fZ, QZ, aZ, sZ)
          }
          getTopsoilBlock(ZZ, fZ, QZ) {
            const aZ = this.noise.sinkholes.wallBlock(ZZ, fZ, QZ, fZ);
            return aZ || (this.outcropDistance(ZZ, QZ) <= 2 ? function(ZZ, fZ, QZ, aZ) {
              return NZ(ZZ, fZ, QZ, aZ ^ CZ) < .85
            }(ZZ, fZ, QZ, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(ZZ, fZ, QZ))
          }
          soilTop(ZZ, fZ, QZ) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(ZZ, fZ, QZ, aZ) {
            const sZ = this.noise.sinkholes.wallBlock(ZZ, fZ, QZ, aZ);
            return sZ || (fZ >= aZ - 2 && this.outcropDistance(ZZ, QZ) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(ZZ, fZ, QZ, aZ))
          }
          soilBelow(ZZ, fZ, QZ, aZ) {
            return this.copperSeam(ZZ, fZ, QZ) || this.lowsoilBlockType
          }
          outcropDistance(ZZ, fZ) {
            const QZ = function(ZZ, fZ, QZ, aZ) {
              const sZ = Math.floor(ZZ / 36),
                GZ = Math.floor(fZ / 36);
              return vZ(sZ, GZ, QZ) >= aZ ? 1 / 0 : Math.abs(ZZ - uZ(sZ, GZ, QZ, 1)) + Math.abs(fZ - uZ(sZ, GZ, QZ, 2))
            }(ZZ, fZ, this.noise.salt, this.outcropChance);
            return QZ <= 2 && this.noise.sinkholes.taking(ZZ, fZ) ? 1 / 0 : QZ
          }
          mound(ZZ, fZ) {
            const QZ = function(ZZ, fZ, QZ, aZ) {
              return 0 === aZ || 1 === aZ && rZ(ZZ, fZ, QZ ^ CZ ^ 3) < .5 ? 2 - aZ : 0
            }(ZZ, fZ, this.noise.salt, this.outcropDistance(ZZ, fZ));
            return QZ > 0 ? {
              block: this.ids["Copper Ore"],
              height: QZ
            } : null
          }
          copperSeam(ZZ, fZ, QZ) {
            return function(ZZ, fZ, QZ, aZ, sZ) {
              const GZ = 1013904242 ^ aZ;
              if ((7 & fZ) !== (7 & GZ) || NZ(ZZ >> 3, fZ, QZ >> 3, GZ) >= .5) return !1;
              const pZ = sZ(ZZ, QZ);
              return pZ > .05 && pZ < .95 && NZ(ZZ, fZ, QZ, GZ) < .75
            }(ZZ, fZ, QZ, this.noise.salt, ((ZZ, fZ) => this.noise.canyonDepth(ZZ, fZ))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(ZZ, fZ, QZ) {
            const aZ = this.noise.patch(ZZ + 900, QZ);
            return aZ > .45 ? this.ids.Sand : aZ < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }

        function OZ(ZZ) {
          return ZZ < 0 ? 0 : ZZ > 1 ? 1 : ZZ
        }
        class FZ {
          constructor(ZZ, fZ, QZ) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = yZ(ZZ), this.sinkholes = new UZ(ZZ, fZ, ((ZZ, fZ) => this.fine(ZZ, fZ)), ((ZZ, fZ) => {
              return aZ = QZ(ZZ, fZ), Object.hasOwn(gZ, aZ.key) ? aZ.key : null;
              var aZ
            })), this.canyon = new sZ.i([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${ZZ}WastelandCanyon`), this.canyonWarp = new sZ.i([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${ZZ}WastelandCanyonWarp`), this.canyonMask = new sZ.i([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${ZZ}WastelandCanyonMask`), this.patchNoise = new sZ.i([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${ZZ}WastelandPatch`), this.fineNoise = new sZ.i([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${ZZ}WastelandFine`)
          }
          canyonDepth(ZZ, fZ) {
            if (ZZ === this.canyonAtX && fZ === this.canyonAtZ) return this.canyonAt;
            let QZ = 0;
            const aZ = OZ(2.5 * (this.canyonMask.getOctaves(ZZ, fZ) + .15));
            if (aZ > 0) {
              const sZ = Math.abs(this.canyon.getOctaves(ZZ + this.canyonWarp.getOctaves(ZZ, fZ), fZ + this.canyonWarp.getOctaves(ZZ + 311, fZ - 173))),
                GZ = .09 * aZ;
              if (sZ < GZ) {
                const ZZ = OZ((GZ - sZ) / (.45 * GZ));
                QZ = ZZ * ZZ * (3 - 2 * ZZ)
              }
            }
            return this.canyonAtX = ZZ, this.canyonAtZ = fZ, this.canyonAt = QZ, QZ
          }
          patch(ZZ, fZ) {
            return this.patchNoise.getOctaves(ZZ, fZ)
          }
          fine(ZZ, fZ) {
            return this.fineNoise.getOctaves(ZZ, fZ)
          }
        }
        var TZ = QZ(4004),
          RZ = QZ(472),
          mZ = QZ(66910),
          lZ = QZ(66906);
        const xZ = "oldWorks";

        function wZ(ZZ) {
          return Uint8Array.from(atob(ZZ), (ZZ => ZZ.charCodeAt(0)))
        }
        let jZ = null;

        function BZ() {
          return jZ ??= function() {
            const ZZ = new mZ.b;
            return ZZ.set(0, 0, 0, wZ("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")), ZZ.set(0, 1, 0, wZ("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new lZ.e(xZ, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, ZZ)
          }(), jZ
        }
        const Zf = 3,
          ff = 6,
          Qf = {
            name: xZ,
            get schematic() {
              return BZ()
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
              qualityDistribution: new TZ.e([{
                value: RZ.f.UNCOMMON,
                weight: 1
              }, {
                value: RZ.f.RARE,
                weight: 2
              }, {
                value: RZ.f.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new TZ.e([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function af(ZZ, fZ, QZ) {
          return (0, kZ.kb)(ZZ, [{
            prefab: Qf,
            frequency: QZ
          }, ...kZ.c.map((ZZ => ({
            prefab: ZZ,
            frequency: fZ
          })))])
        }
        class sf extends YZ {
          constructor(ZZ, fZ, QZ, GZ, pZ, yZ) {
            super(ZZ, fZ, QZ, `${GZ}DustFlats`, pZ, yZ, af(aZ.j.MEDIUM, 1.25, Zf)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = KZ.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new sZ.i([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${GZ}DustFlatsHeight`)
          }
          getGroundHeight(ZZ, fZ) {
            return -2 + this.height.getOctaves(ZZ, fZ)
          }
          soilTop(ZZ, fZ, QZ) {
            const aZ = this.noise.patch(ZZ, QZ);
            if (aZ > .45) return this.ids.Gravel;
            if (aZ < -.55) return this.ids.Sand;
            const sZ = this.noise.fine(ZZ, QZ);
            return sZ > .3 ? this.ids["Messy Dirt"] : sZ < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class Gf extends YZ {
          constructor(ZZ, fZ, QZ, aZ, GZ, pZ) {
            super(ZZ, fZ, QZ, `${aZ}ScorchedMesa`, GZ, pZ), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = KZ.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new sZ.i([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${aZ}ScorchedMesaHeight`);
            const yZ = this.ids;
            this.bandPalette = [yZ["Orange Baked Clay"], yZ["Baked Clay"], yZ["Orange Baked Clay"], yZ["Brown Baked Clay"], yZ["Red Baked Clay"], yZ["Orange Baked Clay"], yZ["Yellow Baked Clay"], yZ["Baked Clay"], yZ["Light Gray Baked Clay"], yZ["Red Baked Clay"], yZ["White Baked Clay"], yZ["Brown Baked Clay"]]
          }
          getGroundHeight(ZZ, fZ) {
            const QZ = this.height.getOctaves(ZZ, fZ) + 8;
            if (QZ <= 6) return .6 * QZ;
            const aZ = (QZ - 6) / 9,
              sZ = Math.floor(aZ);
            return 3.6 + 9 * (sZ + OZ((aZ - sZ - .7) / .3)) * 1.5
          }
          soilTop(ZZ, fZ, QZ) {
            return fZ >= 12 ? this.ids["Red Sand"] : this.noise.fine(ZZ, QZ) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(ZZ, fZ, QZ, aZ) {
            return fZ >= aZ - 1 ? this.ids["Red Sand"] : this.getStrataBlock(ZZ, fZ, QZ, aZ) || this.lowsoilBlockType
          }
          getStrataBlock(ZZ, fZ, QZ, aZ) {
            if (fZ < -8) return 0;
            const sZ = this.noise.patch(.25 * ZZ, .25 * QZ),
              GZ = Math.floor((fZ + 4 * sZ) / 3);
            return function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
              const yZ = 1541459225 ^ aZ;
              return sZ > .15 && fZ >= pZ - 16 && rZ(GZ, 1, yZ) < .25 && NZ(ZZ, fZ, QZ, yZ) < .06
            }(ZZ, fZ, QZ, this.noise.salt, sZ, GZ, aZ) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(rZ(GZ, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(ZZ, fZ, QZ) {
            return this.ids["Red Sand"]
          }
        }
        class pf extends YZ {
          constructor(ZZ, fZ, QZ, aZ, GZ, pZ) {
            super(ZZ, fZ, QZ, `${aZ}ShatteredHighlands`, GZ, pZ), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = KZ.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new sZ.i([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${aZ}HighlandsRidge1`), this.ridge2 = new sZ.i([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${aZ}HighlandsRidge2`), this.bumps = new sZ.i([{
              amplitude: 6,
              frequency: .02
            }], `${aZ}HighlandsBumps`)
          }
          getGroundHeight(ZZ, fZ) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(ZZ, fZ)) - Math.abs(this.ridge2.getOctaves(ZZ, fZ))) - 25 + this.bumps.getOctaves(ZZ, fZ)
          }
          soilTop(ZZ, fZ, QZ) {
            const aZ = this.noise.fine(ZZ, QZ);
            return fZ > 58 ? aZ > .35 ? this.ids.Gravel : aZ < -.4 ? this.ids.Andesite : this.ids.Stone : fZ > 36 ? aZ > .25 ? this.ids.Gravel : aZ < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : aZ > .3 ? this.ids["Messy Dirt"] : aZ < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(ZZ, fZ, QZ, aZ) {
            const sZ = this.peakSeam(ZZ, fZ, QZ);
            return 0 !== sZ ? sZ : fZ > 50 ? this.ids.Stone : fZ > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(ZZ, fZ, QZ, aZ) {
            return this.peakSeam(ZZ, fZ, QZ)
          }
          peakSeam(ZZ, fZ, QZ) {
            const aZ = function(ZZ, fZ, QZ, aZ) {
              if (fZ <= 40 || fZ % 3 !== 0) return null;
              const sZ = 2600822924 ^ aZ,
                GZ = rZ(fZ, 0, sZ),
                pZ = GZ < .4 ? "Coal Ore" : GZ < .7 ? "Iron Ore" : null;
              return null === pZ || NZ(ZZ >> 2, fZ, QZ >> 2, sZ) >= .25 ? null : NZ(ZZ, fZ, QZ, sZ) < .65 ? pZ : null
            }(ZZ, fZ, QZ, this.noise.salt);
            return aZ ? this.ids[aZ] : 0
          }
        }
        class yf extends YZ {
          constructor(ZZ, fZ, QZ, GZ, pZ, yZ) {
            super(ZZ, fZ, QZ, `${GZ}RuinFields`, pZ, yZ, af(aZ.j.HIGH, 2.25, ff)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = KZ.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new sZ.i([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${GZ}RuinFieldsHeight`)
          }
          getGroundHeight(ZZ, fZ) {
            return -3 + this.height.getOctaves(ZZ, fZ)
          }
          soilTop(ZZ, fZ, QZ) {
            const aZ = rZ(ZZ, QZ, 461845907 ^ this.noise.salt);
            return aZ < .05 ? this.ids["Mossy Messy Stone"] : aZ < .08 ? this.ids["Messy Stone"] : aZ < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(ZZ, QZ) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class rf extends YZ {
          constructor(ZZ, fZ, QZ, aZ, GZ, pZ) {
            super(ZZ, fZ, QZ, `${aZ}SaltFlats`, GZ, pZ), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = KZ.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new sZ.i([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${aZ}SaltFlatsHeight`)
          }
          getGroundHeight(ZZ, fZ) {
            return -8 + this.height.getOctaves(ZZ, fZ)
          }
          soilTop(ZZ, fZ, QZ) {
            const aZ = this.noise.patch(ZZ, QZ);
            return aZ > .5 ? this.ids.Sand : aZ < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(ZZ, fZ, QZ, aZ) {
            return fZ >= aZ - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(ZZ, fZ, QZ, aZ) {
            return this.noise.sinkholes.wallBlock(ZZ, fZ, QZ, aZ)
          }
        }
        class Nf extends YZ {
          constructor(ZZ, fZ, QZ, aZ, GZ, pZ) {
            super(ZZ, fZ, QZ, `${aZ}SurvivorGrove`, GZ, pZ), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = KZ.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new sZ.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${aZ}SurvivorGroveHeight`)
          }
          getGroundHeight(ZZ, fZ) {
            return -3 + this.height.getOctaves(ZZ, fZ)
          }
          soilTop(ZZ, fZ, QZ) {
            return this.noise.fine(ZZ, QZ) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(ZZ, fZ, QZ) {
            return this.ids.Dirt
          }
        }
        const gf = {
          buildBiomes: function(ZZ) {
            let {
              IC: fZ,
              blockMetadata: QZ,
              worldGenerator: aZ,
              seed: sZ,
              biomeOpts: pZ,
              biomeAt: yZ
            } = ZZ;
            const rZ = [fZ, QZ, aZ, sZ, pZ, new FZ(sZ, QZ, yZ)],
              NZ = {
                dustFlats: new sf(...rZ),
                scorchedMesa: new Gf(...rZ),
                shatteredHighlands: new pf(...rZ),
                ruinFields: new yf(...rZ),
                saltFlats: new rf(...rZ),
                survivorGrove: new Nf(...rZ)
              },
              IZ = (0, GZ.j)(QZ);
            return Object.keys(gZ).map((ZZ => ({
              biome: NZ[ZZ],
              frequency: gZ[ZZ],
              altBiome: null,
              ...IZ
            })))
          }
        }
      },
      444: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          c: () => aZ
        });
        class aZ {
          constructor(ZZ, fZ) {
            this.keyToValueTable = ZZ, this.valueToKeyTable = void 0;
            const QZ = {};
            for (const aZ in this.keyToValueTable) {
              const ZZ = this.keyToValueTable[aZ];
              if (void 0 !== QZ[ZZ]) throw new Error(`Duplicate value found in bi-directional table: ${String(ZZ)}`);
              QZ[ZZ] = "string" === fZ ? aZ : Number(aZ)
            }
            this.valueToKeyTable = QZ
          }
          get(ZZ) {
            return this.keyToValueTable[ZZ]
          }
          reverseGet(ZZ) {
            return this.valueToKeyTable[ZZ]
          }
        }
      },
      66906: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          e: () => sZ
        });
        var aZ = QZ(66910);
        class sZ {
          constructor(ZZ, fZ, QZ, sZ) {
            let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new aZ.b,
              pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              yZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              rZ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = ZZ, this.startOffset = fZ, this.dimensions = QZ, this.rleChunkStorage = sZ, this.blockData = GZ, this.pasteOffset = pZ, this.lobbyCode = yZ, this.disjoint = rZ
          }
          getRLEChunk(ZZ, fZ, QZ) {
            return this.rleChunkStorage.get(ZZ, fZ, QZ)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const ZZ = [0, 0, 0];
            for (const {
                x: fZ,
                y: QZ,
                z: aZ
              }
              of this.rleChunkStorage) ZZ[0] = fZ, ZZ[1] = QZ, ZZ[2] = aZ, yield ZZ
          }
        }
      },
      66910: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          b: () => aZ
        });
        class aZ {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(ZZ, fZ, QZ, aZ) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const sZ = 1023 & ZZ | (1023 & fZ) << 10 | (1023 & QZ) << 20;
            let GZ = aZ;
            if (rZ(ZZ) && rZ(fZ) && rZ(QZ) || (GZ = new NZ(ZZ, fZ, QZ, aZ), this.hasBoxes = !0), Math.abs(ZZ) < 512 && Math.abs(fZ) < 512 && Math.abs(QZ) < 512) {
              const ZZ = this.unbox(this.zeroStorage.get(sZ));
              return this.zeroStorage.has(sZ) || this.itemCount++, this.zeroStorage.set(sZ, GZ), ZZ
            }
            const pZ = ZZ >> 10 & 1023 | (fZ >> 10 & 1023) << 10 | (QZ >> 10 & 1023) << 20;
            let yZ = this.storage.get(pZ);
            yZ || (yZ = new Map, this.storage.set(pZ, yZ));
            const gZ = this.unbox(yZ.get(sZ));
            return yZ.has(sZ) || this.itemCount++, yZ.set(sZ, GZ), gZ
          }
          get(ZZ, fZ, QZ) {
            var aZ;
            const sZ = 1023 & ZZ | (1023 & fZ) << 10 | (1023 & QZ) << 20;
            if (Math.abs(ZZ) < 512 && Math.abs(fZ) < 512 && Math.abs(QZ) < 512) return this.unbox(this.zeroStorage.get(sZ));
            const GZ = ZZ >> 10 & 1023 | (fZ >> 10 & 1023) << 10 | (QZ >> 10 & 1023) << 20;
            return this.unbox(null === (aZ = this.storage.get(GZ)) || void 0 === aZ ? void 0 : aZ.get(sZ))
          }
          remove(ZZ, fZ, QZ) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const aZ = 1023 & ZZ | (1023 & fZ) << 10 | (1023 & QZ) << 20;
            if (Math.abs(ZZ) < 512 && Math.abs(fZ) < 512 && Math.abs(QZ) < 512) return void(this.zeroStorage.delete(aZ) && this.itemCount--);
            const sZ = ZZ >> 10 & 1023 | (fZ >> 10 & 1023) << 10 | (QZ >> 10 & 1023) << 20,
              GZ = this.storage.get(sZ);
            GZ && GZ.delete(aZ) && this.itemCount--
          }
          removeBy(ZZ) {
            for (const {
                x: fZ,
                y: QZ,
                z: aZ,
                val: sZ
              }
              of this.iterate(!0)) {
              ZZ(fZ, QZ, aZ, sZ) && this.remove(fZ, QZ, aZ)
            }
          }
          unbox(ZZ) {
            return this.hasBoxes && IZ(ZZ) ? ZZ.val : ZZ
          }* iterate(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KZ;
            const QZ = this.mutationCount;
            for (const aZ of fZ(this.zeroStorage)) {
              if (!this.zeroStorage.has(aZ)) continue;
              const fZ = this.zeroStorage.get(aZ);
              if (this.hasBoxes && IZ(fZ) ? yield {
                  x: fZ.x,
                  y: fZ.y,
                  z: fZ.z,
                  val: fZ.val
                } : yield {
                  x: sZ(aZ),
                  y: GZ(aZ),
                  z: pZ(aZ),
                  val: fZ
                }, !ZZ && QZ !== this.mutationCount) throw new vZ
            }
            for (const aZ of fZ(this.storage)) {
              const sZ = this.storage.get(aZ);
              if (sZ)
                for (const GZ of fZ(sZ)) {
                  if (!sZ.has(GZ)) continue;
                  const fZ = sZ.get(GZ);
                  if (this.hasBoxes && IZ(fZ) ? yield {
                      x: fZ.x,
                      y: fZ.y,
                      z: fZ.z,
                      val: fZ.val
                    } : yield {
                      x: yZ(aZ, GZ, 0),
                      y: yZ(aZ, GZ, 10),
                      z: yZ(aZ, GZ, 20),
                      val: fZ
                    }, !ZZ && QZ !== this.mutationCount) throw new vZ
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, CZ)
          }
          forEachUnordered(ZZ) {
            this.zeroStorage.forEach(((fZ, QZ) => {
              this.hasBoxes && IZ(fZ) ? ZZ(fZ.x, fZ.y, fZ.z, fZ.val) : ZZ(sZ(QZ), GZ(QZ), pZ(QZ), fZ)
            })), this.storage.forEach(((fZ, QZ) => {
              fZ.forEach(((fZ, aZ) => {
                this.hasBoxes && IZ(fZ) ? ZZ(fZ.x, fZ.y, fZ.z, fZ.val) : ZZ(yZ(QZ, aZ, 0), yZ(QZ, aZ, 10), yZ(QZ, aZ, 20), fZ)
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
            let ZZ = 0;
            for (const fZ of this.storage.values()) ZZ += fZ.size;
            return ZZ += this.zeroStorage.size, ZZ
          }
        }

        function sZ(ZZ) {
          return ZZ << 22 >> 22
        }

        function GZ(ZZ) {
          return ZZ << 12 >> 22
        }

        function pZ(ZZ) {
          return ZZ << 2 >> 22
        }

        function yZ(ZZ, fZ, QZ) {
          return ((ZZ >> QZ & 1023) << 10 | fZ >> QZ & 1023) << 12 >> 12
        }

        function rZ(ZZ) {
          return ZZ << 12 >> 12 === ZZ && (0 !== ZZ || 1 / ZZ > 0)
        }
        class NZ {
          constructor(ZZ, fZ, QZ, aZ) {
            this.x = ZZ, this.y = fZ, this.z = QZ, this.val = aZ, gZ.add(this)
          }
        }
        const gZ = new WeakSet;

        function IZ(ZZ) {
          return "object" === typeof ZZ && null !== ZZ && gZ.has(ZZ)
        }

        function CZ(ZZ) {
          return ZZ.keys()
        }

        function KZ(ZZ) {
          return Array.from(ZZ.keys()).sort(((ZZ, fZ) => ZZ - fZ))
        }
        class vZ extends Error {
          constructor() {
            super(`${aZ.name} has been mutated during iteration`)
          }
        }
      },
      66980: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          d: () => aZ,
          f: () => pZ
        });
        class aZ {
          constructor(ZZ, fZ, QZ) {
            var aZ;
            this.name = ZZ, this.max = fZ, this.jV = QZ, this.head = new yZ(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const sZ = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), QZ);
            null === (aZ = sZ.unref) || void 0 === aZ || aZ.call(sZ)
          }
          setMax(ZZ) {
            for (this.max = ZZ; this.size > ZZ;) this.drop(this.head.prev)
          }
          partition() {
            return new sZ(this)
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
          recordLookup(ZZ) {
            if (void 0 !== ZZ) return this.hits++, ZZ.epoch = this.epoch, this.head.next !== ZZ && (rZ(ZZ), this.linkFirst(ZZ)), ZZ.value;
            this.misses++
          }
          add(ZZ) {
            this.dropIdleEntriesIfDue(Date.now()), ZZ.epoch = this.epoch, this.linkFirst(ZZ), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(ZZ, fZ) {
            rZ(ZZ), this.size--, this.add(fZ)
          }
          dropIdleEntriesIfDue(ZZ) {
            ZZ - this.epochStartMs >= this.jV && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = ZZ)
          }
          dropEntriesIdleSince(ZZ) {
            for (; this.size > 0 && this.head.prev.epoch < ZZ;) this.drop(this.head.prev)
          }
          drop(ZZ) {
            rZ(ZZ), ZZ.entries.delete(ZZ.key), this.size--
          }
          linkFirst(ZZ) {
            const fZ = this.head.next;
            ZZ.prev = this.head, ZZ.next = fZ, fZ.prev = ZZ, this.head.next = ZZ
          }
        }
        class sZ {
          constructor(ZZ) {
            this.partitioner = ZZ, this.entries = new Map
          }
          get(ZZ, fZ) {
            return this.partitioner.recordLookup(this.entries.get(pZ(ZZ, fZ)))
          }
          set(ZZ, fZ, QZ) {
            const aZ = pZ(ZZ, fZ),
              sZ = new yZ(aZ, QZ, this.entries),
              GZ = this.entries.get(aZ);
            this.entries.set(aZ, sZ), void 0 === GZ ? this.partitioner.add(sZ) : this.partitioner.replace(GZ, sZ)
          }
        }
        const GZ = 2 ** 25;

        function pZ(ZZ, fZ) {
          return ZZ > -GZ && ZZ < GZ && fZ > -GZ && fZ < GZ ? ZZ * (2 * GZ) + fZ : `${ZZ}|${fZ}`
        }
        class yZ {
          constructor(ZZ, fZ, QZ) {
            this.key = ZZ, this.value = fZ, this.entries = QZ, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function rZ(ZZ) {
          ZZ.prev.next = ZZ.next, ZZ.next.prev = ZZ.prev
        }
      },
      66916: (ZZ, fZ, QZ) => {
        function aZ(ZZ) {
          const fZ = atob(ZZ),
            QZ = new Uint8Array(fZ.length);
          for (let aZ = 0; aZ < fZ.length; aZ++) QZ[aZ] = fZ.charCodeAt(aZ);
          return QZ
        }
        QZ.d(fZ, {
          b: () => aZ
        })
      },
      66918: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          b: () => DZ,
          c: () => WZ,
          g: () => eZ,
          k: () => TZ,
          o: () => RZ,
          r: () => jZ,
          v: () => MZ,
          z: () => UZ,
          B: () => wZ,
          F: () => xZ,
          J: () => YZ,
          K: () => XZ,
          O: () => HZ,
          Q: () => dZ,
          U: () => VZ,
          V: () => OZ,
          X: () => tZ,
          Y: () => kZ,
          _: () => EZ,
          bb: () => mZ,
          db: () => lZ,
          eb: () => FZ,
          fb: () => PZ,
          gb: () => iZ,
          kb: () => LZ
        });
        var aZ = QZ(66880),
          sZ = QZ(472),
          GZ = QZ(66923),
          pZ = QZ(66898),
          yZ = QZ(66906),
          rZ = QZ(66910),
          NZ = QZ(66916);

        function gZ(ZZ, fZ, QZ) {
          const aZ = new rZ.b;
          for (const GZ of QZ) {
            const ZZ = aZ.get(GZ.chunkX, GZ.chunkY, GZ.chunkZ);
            if (!(0, sZ.I)(ZZ)) throw new Error(`Duplicate chunk at ${GZ.chunkX}, ${GZ.chunkY}, ${GZ.chunkZ}`);
            aZ.set(GZ.chunkX, GZ.chunkY, GZ.chunkZ, GZ.rle)
          }
          return new yZ.e(ZZ, {
            x: 0,
            y: 0,
            z: 0
          }, fZ, aZ)
        }
        const IZ = {
          treeJungleLarge1: gZ("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          treeJungleLarge2: gZ("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("lAQAAdMBHAAB0wEBAAPTARoABtMB2QIAA9MBHQAG0wGTAwAB0wEeAALTAR4AAtMBKAAB4A8bAAHTAQMAAeAPBQAB0wEVAAXTAQQAAtMBFQAC0wEBAAbTARoABtMB2QIABNMBGwAI0wEaAALTAQIAAdMB0QIAAtMBHQAG0wEaAAbTARsABNMBYwAE0wEFAALTARUACtMBFgAK0wEWAAnTAbcCAArTARYACtMBFwAH0wHQAgAB0wEDAAHTARoAA9MBAQAD0wEZAAPTAQEAA9MBCQAB4A8PAAPTAQIAAtMBCQAB4A8fAAHgDx8AAeAPGQAC0wEEAAHgDwIAAdMBFQAE0wEDAATTARUAC9MBFQAL0wGTAgAM0wEUAAzTARQADNMBFQAB0wEBAAnTAVwAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDxoAAeAPBAAB4A8XAAHTAQIAAeAPBAAB4A8RAALTAQIAA9MBAgAB4A8EAAHgDw8ABNMBAgAD0wECAAHgDwQAAeAPDwAE0wECAAEOAtMBAgAB4A8EAAHgDw8AA9MBAwAC0wEDAAHgDwQAAeAPGgAB4A8EAAHgDxoAAeAPBAAB4A8ZAAPTAQMAAeAPAdMBGAAE0wECAAHgDwHTAQEAAtMBFAAG0wEBAAHgDwHTAQEAAtMBFAAD0wEEAAHgDwMAAdMBGwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDxUAD9MBEAAR0wEPAAzTAQEOBNMBEAAB0wECAAHTAQEACdMBGwABDvYBAAHgDxkAAdMBBQAB4A8BAAHTARcABNMBAQAE0wEXAATTAQEABNMBFwAE0wEBAAIOAtMBFwAC0wEBAAHTAQEAAtMBZAAD0wEBAALTARoABtMBAwAB0wEVAAfTAQMAAdMBFAAD0wEIAAHTAZEBAAHgDx8AAeAPHwAB4A8fAAvTARQAENMBEAAL0wEBDgXTAQ8AEdMBEAAQ0wEMAAEYCwABDrcBAAHgDx8AAeAPGwAB4A8DAAHgDxsAAeAPAwAB4A8ZAAPTAQEABNMBGAAI0wEYAAHTAQIOAdMBAg4bAAHTAQEAA9MBZAAB0wEEAAHTARgAAdMBAQAH0wECAALTARMACdMBAgAD0wESAAPTAQcAA9MB2AEAAtMBFwAL0wETABHTAQ4ADNMBAg4F0wENABPTARAAENMBDAABDgYAARgDAAEYAwACGI4CAAHTAR4AAtMBAwAB0wEaAAPTAQEAA9MBGQAC0wEDDh0AAdMBawAF0wEXAATTAQEOB9MBFAAD0wEBDgjTARMABdMBAwAF0wHXAQAC0wEXAATTAQIABdMBEwAE0wEBDgXTAQEOBtMBDgAL0wECDgbTAQ0AE9MBDgAS0wENAAEOARgFAAEYAgABDgMAAQ4eAAIOHgABGNABAAHTAR4AAtMBHgAC0wEDAALTARoAAtMBAQACDgoAAeAPEwAB0wELAAHgDx8AAeAPHwAB4A8dAAXTAQEAAdMBFgAD0wEBDgPTAQEOA9MBFQAH0wECDgLTARUABdMBAQAF0wHTAQAB0wECAAEOGQAD0wEBDgIAAg4D0wETAAbTAQIAAtMBAQ4G0wEPAArTAQIOBtMBDgAS0wEOAArTAQMABdMBDgACDgQAAQ4BAAIOFwABDikAAg4eAAEO0gEAAdMBHgAD0wEBAAEOAdMBGwAC0wEBAAEOHwAB0wFoAAIOAtMBGgAC0wEFDgLTARcABtMBAQ4C0wEXAAnTAbcBAAEOHQABDgEAAQ4ZAAPTAQIOAQABDgLTARUABtMBAgAG0wEBAAPTAQ4ACtMBAw4F0wEOAA3TAQIOA9MBDgAI0wEFAAXTARUAAg4YAAIOBAABGBoAAQ4nAAEOARjVAQABDgEAAQ4bAALTAQIOAdMBGwAE0wFgAAHgDx8AAeAPBgADDgHTARUAAeAPBgAEDgHTARQAAeAPBgAE0wEBDhQAAeAPBwAE0wEUAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8DAAEOGwAB4A8CAAIOGwAB4A8cAAbTAQIAAtMBBQAD0wEOAArTAQEAAdMBAQAF0wENAAnTAQQAAdMBAg4D0wEPAAPTAQEAA9MBBwAD0wESAAQOGgABDgQAAQ4aAAEYAQ4lAAIOHgABDpkBAAEOHgADDhwAAw4B0wGFAQABDiAAAg4eAAQOGwAC0wEDDvgBAAIOOAAF0wEDAAHTAQUAA9MBDgAH0wEDAALTAQMAA9MBDgAE0wEBDgPTAQgAAtMBEAAC0wEBAALTAQkAAtMBEQAHDgMAAhgBDhEAARgGDhoAAw4CAAHgDx8AAeAPHwAB4A8CDh0AAeAPHwAB4A8fAAHgDx8AAeAPHAACDgEAAeAPGwADDgEAAeAPGgADDgIAAeAPHwAB4A8fAAHgDx8AAeAPAQABDh0AAeAPAQADDhsAAeAPAgADDhoAAeAPBAABDhoAAeAPHwAB4A8fAAHgDx8AAeAPAQABDh0AAeAPAQABDh0AAeAPAQABDh0AAeAPAQABDh0AAeAPAg4dAAHgDwIOGAAC0wEDAAHgDwEAAQ4VAAXTAQMAAeAPBgAB0wEBAALTAQ4AA9MBBAAB4A8HAAPTAQ4AA9MBAQ4F0wEHAALTAQ4AA9MBDQAC0wENAAEYAgAIDgIAAg4SAAIOAQAHDgEAAg4XAAQOHAABGAMOHQABDgEYAg4cAAEOARgBDh0AAg4eAAIOHgACDh4AAw4dAAMOGwABDgIAAg4eAAIOHgADDh4AAw4dAAQOHAAFDhsAAw4dAAMOHQADDh4AAg4eAAIOHgACDh4AAg4eAAIOHQAEDh0AAw4XAAHTAQYAAQ4B0wEUAALTAQIOCAAE0wEBAALTAQ4AAdMBAg4JAAbTAQ8AAQ4C0wEDAAHTAQUAAdMBAQAD0wEPAAPTAQwAAtMBCwABGAIOAwAHDhoABQ4CAAEOARgXAAUOGwAFDhsABA4BAAHgDxsAAg4BGAEAAeAPGwABGAEOARgBAAHgDxsAARgCDgEAAeAPGwADDgEAAeAPGwADDgEAAeAPHAACDgEAAeAPHAADDgHgDxwAAw4B4A8FAAHgDxYAAw4B4A8FAAHgDxcAAg4B4A8FAAHgDxcAAg4B4A8FAAHgDxcAAg4B4A8FAAHgDxcAAg4B4A8FAAHgDxcAAg4B4A8FAAHgDxcAAw4FAAHgDwwABNMBCAACDgUAAeAPDQAD0wEIAAIOBQAB4A8YAAIOBQAB4A8YAAIOBQAB4A8YAAEOBgAB4A8WAAMOAgABDgMAAeAPFwABDgMAAg4CAAHgDxIAAtMBAQ4HAAEOAtMBAeAPEQAC0wEBDgHTAQcABtMBDQAD0wEBDgLTAQUACNMBDAAB0wEBAAXTAQUACNMBEAAD0wEHAAbTAREABw4ZAAYOAQABDgEYGQAEDhwAAw4bAAIOAQABDqECAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPEwAB0wECAAHTAQYAAg4B4A8SAAfTAQMABA4SAAfTARoAAdMBAgAD0wGDAQACDh0AAw4EAAHTAQEAAQ4UAALTAQIOBQABDgHTAQIOEQAF0wEEAALTAQEAAdMBAQABDgPTAQwAB9MBAQAB0wECAATTAQEABNMBDAAJ0wECAAnTAQ4ABtMBBgAG0wERAAYOGwADDgEAAw4aAAEOAgABGAIOFwACDh8AAQ75AgAB4A8fAAHgDx8AAeAPBtMBGAAB0wEBAATTAQYOEwAE0wECDgHTAQEOGQAB0wEBAATTAaEBAALTAQEOHAAD0wEBDgMAAtMBAgAB0wERAAfTAQMAAtMBAQ4C0wEBDgPTAQ0AB9MBAQAB0wEBAAnTAQ0ACdMBAQAJ0wEOAAfTAQUABNMBFQABGAIOAgACDh4AAg41AAIO2wMABtMBGAAB0wECAATTAQQOFAAC0wECAALTAQIOA9MBFQAC0wECAAXTAX8AAtMBCAAB0wEVAALTAQgAAtMBEwAC0wECDgcAA9MBDwAH0wEBAAHTAQEAAdMBAQ4BAAbTAQ0AB9MBAQAL0wENABPTAQ0ACNMBBQAD0wENAAEOARgBDgQAAw4BGAMAAw4RAAEYAQ4LAAEOEwADDh8AARiLAQAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPEwAB4A8LAAHgDxMAAeAPBAAB0wEGAAHgDxEACNMBBgAB4A8RAATTAQIOAtMBBgAB4A8NAALTAQMAAtMBAQ4D0wEBDgYAAeAPDQAC0wEDAAfTAQYAAeAPHwAB4A8fAAHgDx8AAeAPFQAC0wEIAAHgDxUAAtMBCAAD0wERAAMOAtMBAwAB0wECAATTARAAAdMBAg4D0wEBAAPTAQEOBtMBDwAR0wEPABHTAQ8ABtMBBQAE0wEUAAEYAQABDgQAAg4CGNYDAAHgDx8AAeAPHwAB4A8aAAjTARgABNMBAQ4D0wEVAALTAQIAAtMBAg4C0wEBDhUAAtMBBQAE0wGbAQAC0wEJAAPTAREAAg4B0wEFAAfTARAAAdMBAg4C0wECAArTAQ8ACdMBAQ4H0wEPABHTARAABtMBAgAG0wESAAIOAwABDgYAAQ4BGDUAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPAQAB0wEYAAXTAQHgDwEAAdMBFgAH0wEB4A8BAAHTARUABtMBAg4B4A8BAAIOFQAB0wEGAAHgDwEAAtMBHAAB4A8fAAHgDx8AAeAPHwAB4A8dAAPTARoABdMBBQAH0wEPAALTAQIOAdMBBAAI0wEPAArTAQEOBtMBDwAB0wEBAA/TAREABtMBAQAH0wEXAAEYBwABDgEY7wIAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDwYAAdMBGAAF0wEBAALTARYAB9MBAQAC0wEWAATTAQEOAtMBAQAC0wEBDgHTARQAAtMBBgAE0wG6AQAB0wEFAAPTARQAA9MBAQAD0wEBAAbTAREACdMBAQ4F0wERAA/TARIADtMBsAQAAtMBHgAI0wEYAAnTAQIAAdMBEwAM0wEUAATTAQQAAdMBAQAB0wEBDrwBAAHTARoAAdMBAQAB0wEBAAPTAQEABdMBFQAL0wEUAAzTARUAC9MB8QQAAtMBAQAF0wEBAATTARIADtMBFQAC0wECAATTAQIOAtMBtwEAA9MBHAAK0wEWAAvTARcACdMBFwAJ0wH8AgAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDxgABNMBAQAD0wEXAAnTAQEAAdMBFAAI0wECDgEAAdMBuwEAA9MBGAAJ0wEXAALTAQEACNMBFgAK0wEYAALTAQEAAdMBAQAC0wH+BAAB0wEXAAbTAQIAAdMBFwAF0wECAALTAboBAAHTAQEAAdMBHwAD0wEbAAbTARgAAdMBAQAG0wEaAAHTAZMwAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          treeMapleLarge1: gZ("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          treeMapleLarge2: gZ("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          treePalmLarge1: gZ("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: gZ("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: gZ("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: gZ("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: gZ("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          treeSpectralLarge2: gZ("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }])
        };

        function CZ(ZZ, fZ, QZ) {
          const aZ = new rZ.b;
          for (const GZ of QZ) {
            const ZZ = aZ.get(GZ.chunkX, GZ.chunkY, GZ.chunkZ);
            if (!(0, sZ.I)(ZZ)) throw new Error(`Duplicate chunk at ${GZ.chunkX}, ${GZ.chunkY}, ${GZ.chunkZ}`);
            aZ.set(GZ.chunkX, GZ.chunkY, GZ.chunkZ, GZ.rle)
          }
          return new yZ.e(ZZ, {
            x: 0,
            y: 0,
            z: 0
          }, fZ, aZ)
        }
        const KZ = {
          rockJungleLarge1: CZ("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          rockJungleLarge2: CZ("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          rockJungleLarge3: CZ("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          rockJungleLarge4: CZ("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          rockJungleLarge5: CZ("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          rockJungleLarge6: CZ("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          rockSnowLarge1: CZ("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          rockSnowLarge2: CZ("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          rockSnowLarge3: CZ("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }])
        };

        function vZ(ZZ, fZ, QZ) {
          const aZ = new rZ.b;
          for (const GZ of QZ) {
            const ZZ = aZ.get(GZ.chunkX, GZ.chunkY, GZ.chunkZ);
            if (!(0, sZ.I)(ZZ)) throw new Error(`Duplicate chunk at ${GZ.chunkX}, ${GZ.chunkY}, ${GZ.chunkZ}`);
            aZ.set(GZ.chunkX, GZ.chunkY, GZ.chunkZ, GZ.rle)
          }
          return new yZ.e(ZZ, {
            x: 0,
            y: 0,
            z: 0
          }, fZ, aZ)
        }
        const uZ = {
          ruinSnowLarge1: vZ("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          ruinSnowLarge2: vZ("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          ruinSnowMedium1: vZ("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          ruinSnowMedium2: vZ("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          ruinSnowSmall1: vZ("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: vZ("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: vZ("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: vZ("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: vZ("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          ruinStoneLarge2: vZ("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          ruinStoneLarge3: vZ("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, NZ.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, NZ.b)("gIACAA==")
          }]),
          ruinStoneMedium1: vZ("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: vZ("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          ruinStoneMedium11: vZ("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: vZ("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          ruinStoneMedium3: vZ("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          ruinStoneMedium4: vZ("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          ruinStoneMedium5: vZ("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          ruinStoneMedium6: vZ("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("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")
          }]),
          ruinStoneMedium7: vZ("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("JAABZEAAAmSeBwADHAECAhwZAASzBxwAA7MHHQADswcdAAIcASIdAAGBAQEcHgACgQEeAAEcAYEBHgACHP0FAAYcAQIBAAIcFgAFswcGAAGzBxQAAR0EswcbAAEdARwDswccAAEdARwCIgFkAQABZAMAAWQYAAEiARwBHR8AARwBHVkAAoEB3AUAChwBAgEcAgITAAazBwUAArMHEgABHQazBwUAArMHAWQRAAEdARwBswcBAAOzBwUAArMHFAABHQEAAiIBAAFkBAACHBcAARwBAAEcBAABHBoAARwCHQEcAQABgQEBZBwAAh0BgQEfAAGBARYAAR0BHAcAAYEBFQACgQEIAAEc2AEAAYEBHgADFB0AAYEBAQABgQGYAwAIHAEAAgIDAAECEgAHswcFAAKzBxEAAWQHswcGAAGzBwHcAREAAR0CswcCHAKzBwYAAbMHAdsBEwABHAGBAQIdAbMHBgABswcBZBUAArMHAhwFAAGzBxYAAR0DswcBAAIdAgABgQEWAAGzBwIdAgABHQMcAYEBFgABHAEdAbMHBgABgQEWAAGBAQEcAR0GAAGBARUAAoEBAR0BIgYAARwWAAGBAQEcAR0FAAEdFwABHAEUARweAAHkBwEiHwABgQEfAAGBARwAAYEBAiIBgQEbAAGBAQGHAQGBAQIiAYEBGgACFAMAAhQZAAGBAQUAAYEBlgMABhwBAgEcAgABAgEcAQABHAECEQAGswcBLwGzBwUAAd0BAbMHEQAGswcBAAGzBwHbAQQAAd0BAbMHEwABHQGIAQGzBwEdAQABswcB2wEEAAHdAQGzBwHbARMAAYgBAR0CAAKzBwQAAd0BAWQB2wETAAGHAQEdAwABHAEdGQABiAEBHQEAAhwBHQEcAR0YAAGHAQEcAgABzQEBswcBhwECHAEAAR0VAAGHAQEcAwABHAGHARkAAYgBAYEBAwABHQGBARkAAYEBARwDAAEcAYEBGQABgQEBHAMAAR0BiAEDAAEcFQABiAEBIgMAASIBiAEBAAKBARYAAYgBASIDAAKBARkAAYcBBAACgQEZAAGIAQGBAQMAAoEBGQABhwEBIgGBAQEiAQABgQEBiAEYAAGBAQEvAYEBAgABIgGBAQGIARgAARQFAAHPAQFkARS0AwAHHAEAAQIDHAECARwSAAWzBwHNAQGzBxkAAR0BHAOzBwEAAbMHHAABHQGzBwoAAdwBEwAB3QEBswcDAAEdARwFAAHcARMAAd0BAR0EAAIdGQABHQUAAR0ZAAGzBwUAAhwBIgEdFgABHAUAAR0BswcYAAEcBQABHRkAAYEBBQABHBkAAYEBBQABHBkAAYEBBQABIgIAAYEBFgABIgUAARwBAAGBARcAAYEBBQABIgGBARgAAYEBBQABIhgAAYEBAiIDAAGBAQEiGAACgQEDAAMiAYcBFwABFAcAARQXAAGBAQcAAYEBlAMABhwBAgQAAxwSAAazBxsAAR0BHAGzBx4AAd0BAbMHHgAB3QEBswcEAAEdGQAB3QEBswcHAAGzBwEdFgABswcBHAUAARwDHRUAAR0B2wEGAAEcASIBHAGBARQAAR0B2wEGAAIcFgABHQHbAQYAARwXAAEcAdsBBgABswcXAAGBAQHbAQQAAWQBHAEdFwABgQEB2wEEAAFkAQABHRcAAYEBAdsBBgABIgGBARYAAR0HAAEiFwABHQYAAWQBIhcAAiIBgQEEAAIiFwABIgUAAYEBAQABIhYAARQBZAcAAWS0AwAHHAICBBwTAAWzBwIAAd4BGgAB3QEBswcDAAHeARoAAd0BBAAB3gEaAAHdAQGzBwMAAd4BGgAB3QEBHAMAAd4BAgABHAIdFQAB3QEDHAEAAd4BAgABHAEwAQABHRQAAd0BAbMHARwGAAEdAQACgQETAAHdAQEcAbMHBgABHBYAAd0BASIHAAGzBxcAARwHAAEiFgABZAIcBQACHBcAARQBHAEdAwABHAEiARQXAAHeAQUAAmQ4AAHkBx8AAiIFAAFkFwABgQEBIgHbAR0AARQfAAGBAZ0DAAQcAQIBAAIcAQIDHAECFAADswcDAAHRDAHdARoAAdwBBAAB3QEZAAHdAQUAAd0BGQAB3QEFAAHdARkAAd0BBQAB3QEBAAEdAbMHFgAB3QEBHAEAAhwBHQHdAQEdAhwBHRUAAd0BAR0BMAGzBwUAAh0VAAHdAQEdAbMHBgABHQGBAQEdAYEBEwAB3QEBHQEcBgABswcWAAHdAQEcBwABswcWAAHdAQIcBQACHBYAAWQBIgQcAR0DHBYAAWQBgQEB3AEB0QwEAAFkARwXAAEiAdwBAd4BHQABIgHcAQHeAR0AASIB3AEB3gEdAAEiAd4BHQABFL0DAAEcAQICHAECAgABHAIAAhwCAnwAAbMHHwABswcZAAEdBRwBswcZAAGzBwEcBAABHRkAAR0FAAEdARwYAAEcBQABHAGzBwEcAYEBFgABIgUAAbMHGAABZAIcAwABHAGzBxkAAxwCHQIcGQABgQEB2wEEAAEcGQABIgHbAQQAASIZAAEiAdsBHAABZAEAASICgQEBHBoAAWQBhwEBgQEB2wEdAAEUHwABgQGdAwABHAEAAhwBAAECARwBAAIcAQABHAECWwACswceAAEdAbMHHgABHAEdGgABswcDHAEdARwZAAGIAQEdARwCAAEcAR0ZAAGHAQEcAwABHQEcGAABZAGIAQEcAwABHQMcAYEBARwVAAGHAQEcAwABHAGHAQEcGAABhwEDHQIcAYcBGQACgQEBHQGBAQEcAbMHAYgBGQABiAEBHAHkBwEAAeQHAbMHAYcBGQABiAEBIgHkBwEAAeQHASIBgQEZAAGBAQEiA+QHAQABiAEZAAGHAQIiHQABhwEDgQEbAAEUvQMAAhwBAAECBRwBAAIcGAAB3AEBAAKzBwEdGwAB3AEBAAKzBxwAAdwBA7MHHAAB3AEDswccAAHcAQKzBwEdHAAB3AEBHAGzBwEdHAAB3AEBswcBHAEdHAAB3AEBHAEdARwFAAEdFQABZAEABBwCAAMcFgABZAIdARwBAAEcAQABHAEAARwXAAMiAQABHBsAAoEBAR1DAAEcHQABiAEBHBoAAoEBHQABhwECgQEcAAIUHgABgQGeAwADHAICAQACHAECAQACAhcAAbMHAdwBBQACswcXAAGzBwHcAQUAAbMHGAAC3AEFAAGzBxgAAtwBAwABZAEAAbMHGAAC3AEDAAJkAR0YAAHcAQUAAWQBHRgAAdwBBQABZAEdGAAB3AECAAEcAgABHAEdGAAB3AEBAAFkAYEBAgABHQEcGAACZAEiAQACHAEdARwYAAMiAQABHAIAARwZAAGBAQEdBAABgQEfAAGBAR4AAYEBHgABgQE7AAGBAR4AAxQdAAGBAQEAAYEBnwMAAhweAAKzBwMAAbMHGgABswcEAAGzBxoAAbMHAWQDAAGzBxoAAbMHA2QcAAGzBx8AAR0fAAGzBx8AAR0DAAEdGgABHQGBAQMAARwaAAGBAQEdAYEBAh0BHBoAARwBgQECHQEAARwbAAGBAQMAARwfAAGBAdwEAAEcHwABswcfAAGzBx8AAWQeAAHcAR8AAtwBHgAC3AEeAALcAR4AAtwBHgAC3AEdAAPcAR0AA9wBloUBAA==")
          }]),
          ruinStoneMedium8: vZ("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: vZ("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: vZ("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: vZ("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: vZ("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: vZ("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: vZ("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: vZ("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, NZ.b)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var qZ = QZ(4004);

        function zZ(ZZ, fZ, QZ) {
          const aZ = new rZ.b;
          for (const GZ of QZ) {
            const ZZ = aZ.get(GZ.chunkX, GZ.chunkY, GZ.chunkZ);
            if (!(0, sZ.I)(ZZ)) throw new Error(`Duplicate chunk at ${GZ.chunkX}, ${GZ.chunkY}, ${GZ.chunkZ}`);
            aZ.set(GZ.chunkX, GZ.chunkY, GZ.chunkZ, GZ.rle)
          }
          return new yZ.e(ZZ, {
            x: 0,
            y: 0,
            z: 0
          }, fZ, aZ)
        }
        const hZ = {
            dungeonDraugrLarge1: zZ("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, NZ.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, NZ.b)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: zZ("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, NZ.b)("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")
            }]),
            dungeonDraugrSmall1: zZ("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, NZ.b)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: zZ("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, NZ.b)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, NZ.b)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, NZ.b)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, NZ.b)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          oZ = {
            treeMapleLarge1: {
              schematic: IZ.treeMapleLarge1,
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
              schematic: IZ.treeMapleLarge2,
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
              schematic: IZ.treeSpectralLarge1,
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
              schematic: IZ.treeSpectralLarge2,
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
              schematic: IZ.treePineLarge1,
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
              schematic: IZ.treePineLarge2,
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
              schematic: IZ.treeJungleLarge1,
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
              schematic: IZ.treeJungleLarge2,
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
              schematic: IZ.treePalmLarge1,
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
              schematic: IZ.treePalmLarge2,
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
              schematic: KZ.rockSnowLarge1,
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
              schematic: KZ.rockSnowLarge2,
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
              schematic: KZ.rockSnowLarge3,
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
              schematic: KZ.rockJungleLarge1,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: KZ.rockJungleLarge2,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: KZ.rockJungleLarge3,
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
              schematic: KZ.rockJungleLarge4,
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
              schematic: KZ.rockJungleLarge5,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: KZ.rockJungleLarge6,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: uZ.ruinSnowSmall1,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new qZ.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: uZ.ruinSnowSmall2,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new qZ.e([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: uZ.ruinSnowSmall3,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new qZ.e([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: uZ.ruinSnowSmall4,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new qZ.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: uZ.ruinSnowMedium1,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new qZ.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: uZ.ruinSnowMedium2,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new qZ.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: uZ.ruinSnowLarge1,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: uZ.ruinSnowLarge2,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: uZ.ruinStoneSmall1,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: uZ.ruinStoneSmall2,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: uZ.ruinStoneSmall3,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new qZ.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: uZ.ruinStoneSmall4,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: uZ.ruinStoneSmall5,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: uZ.ruinStoneSmall6,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: uZ.ruinStoneMedium1,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: uZ.ruinStoneMedium2,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new qZ.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: uZ.ruinStoneMedium3,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new qZ.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: uZ.ruinStoneMedium4,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: uZ.ruinStoneMedium5,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: uZ.ruinStoneMedium6,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new qZ.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: uZ.ruinStoneMedium7,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: uZ.ruinStoneMedium8,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.RARE,
                  weight: 1
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new qZ.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: uZ.ruinStoneMedium9,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: uZ.ruinStoneMedium10,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.RARE,
                  weight: 1
                }, {
                  value: sZ.f.EPIC,
                  weight: 2
                }, {
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: uZ.ruinStoneMedium11,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new qZ.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: uZ.ruinStoneLarge1,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.RARE,
                  weight: 1
                }, {
                  value: sZ.f.EPIC,
                  weight: 2
                }, {
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.RARE,
                  weight: 1
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new qZ.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: uZ.ruinStoneLarge2,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.EPIC,
                  weight: 1
                }, {
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.RARE,
                  weight: 1
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new qZ.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: uZ.ruinStoneLarge3,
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
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.EPIC,
                  weight: 1
                }, {
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new qZ.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: hZ.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                Da: -15,
                Va: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.COMMON,
                  weight: 1
                }, {
                  value: sZ.f.UNCOMMON,
                  weight: 2
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new qZ.e([{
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
              schematic: hZ.dungeonDraugrMedium1,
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
                Da: -40,
                Va: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new qZ.e([{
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
              schematic: hZ.dungeonDraugrLarge1,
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
                Da: -60,
                Va: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }, {
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }, {
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 2
                }, {
                  value: sZ.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new qZ.e([{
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
                mobTypeDistribution: new qZ.e([{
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
              schematic: hZ.dungeonMagmaLarge1,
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
                Da: -70,
                Va: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.UNCOMMON,
                  weight: 1
                }, {
                  value: sZ.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.EPIC,
                  weight: 2
                }, {
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new qZ.e([{
                  value: sZ.f.EPIC,
                  weight: 2
                }, {
                  value: sZ.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new qZ.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new qZ.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new qZ.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new qZ.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          nZ = [{
            Ha: "ruinStoneSmall1",
            frequency: .15
          }, {
            Ha: "ruinStoneSmall2",
            frequency: .15
          }, {
            Ha: "ruinStoneSmall3",
            frequency: .15
          }, {
            Ha: "ruinStoneSmall4",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium1",
            frequency: .15
          }, {
            Ha: "ruinStoneSmall5",
            frequency: .15
          }, {
            Ha: "ruinStoneSmall6",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium2",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium3",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium4",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium5",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium6",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium7",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium8",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium9",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium10",
            frequency: .15
          }, {
            Ha: "ruinStoneMedium11",
            frequency: .15
          }, {
            Ha: "ruinStoneLarge1",
            frequency: .15
          }, {
            Ha: "ruinStoneLarge2",
            frequency: .15
          }, {
            Ha: "ruinStoneLarge3",
            frequency: .15
          }],
          JZ = [{
            Ha: "treeMapleLarge1",
            frequency: 1
          }, {
            Ha: "treeMapleLarge2",
            frequency: 1.5
          }],
          cZ = {
            ruins: [{
              Ha: "ruinStoneSmall1",
              frequency: .3
            }, {
              Ha: "ruinStoneSmall2",
              frequency: .3
            }, {
              Ha: "ruinStoneSmall3",
              frequency: .3
            }, {
              Ha: "ruinStoneSmall4",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium1",
              frequency: .3
            }, {
              Ha: "ruinStoneSmall5",
              frequency: .3
            }, {
              Ha: "ruinStoneSmall6",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium2",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium3",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium4",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium5",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium6",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium7",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium8",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium9",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium10",
              frequency: .3
            }, {
              Ha: "ruinStoneMedium11",
              frequency: .3
            }, {
              Ha: "ruinStoneLarge1",
              frequency: .3
            }, {
              Ha: "ruinStoneLarge2",
              frequency: .3
            }, {
              Ha: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              Ha: "treeMapleLarge1",
              frequency: 2
            }, {
              Ha: "treeMapleLarge2",
              frequency: 3
            }]
          },
          bZ = {
            ruins: cZ.ruins,
            trees: [{
              Ha: "treePineLarge1",
              frequency: 5
            }, {
              Ha: "treePineLarge2",
              frequency: 5
            }]
          },
          AZ = [{
            Ha: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            Ha: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            Ha: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            Ha: "dungeonMagmaLarge1",
            frequency: 25
          }],
          WZ = nZ.map((ZZ => {
            let {
              Ha: fZ
            } = ZZ;
            return fZ
          }));

        function SZ(ZZ) {
          for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
          return LZ(ZZ, QZ.flat().map((ZZ => {
            let {
              Ha: fZ,
              frequency: QZ
            } = ZZ;
            return {
              prefab: fZ,
              frequency: QZ
            }
          })))
        }

        function LZ(ZZ, fZ) {
          let QZ = 0;
          for (const aZ of fZ) QZ += aZ.frequency;
          if (QZ > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${QZ}`);
          return {
            density: ZZ,
            frequencyParams: {
              noPrefabFrequency: 100 - QZ,
              prefabFrequencies: fZ
            }
          }
        }
        class eZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            let {
              oreGenerator: GZ
            } = sZ, yZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.IC = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.IC = ZZ, this.blockMetadata = fZ, this.seed = aZ, this.topsoilBlockType = fZ["Grass Block"].id, this.lowsoilBlockType = fZ.Dirt.id, this.topwaterBlockType = fZ.Water.id, this.worldGenerator = QZ, this.oreGenerator = GZ;
            const rZ = Math.ceil(QZ.prefabSize / 2),
              NZ = {
                [pZ.m.SURFACE]: yZ,
                [pZ.m.UNDERGROUND]: SZ(pZ.j.MEDIUM, AZ)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(pZ.m).filter((ZZ => Number.isInteger(ZZ))).map((ZZ => Number(ZZ))).map((ZZ => {
              const fZ = NZ[ZZ];
              if (!fZ || 0 === fZ.frequencyParams.prefabFrequencies.length) return [ZZ, null];
              const {
                density: aZ,
                frequencyParams: sZ
              } = fZ;
              return [ZZ, {
                density: aZ,
                distribution: new qZ.e([...sZ.noPrefabFrequency > 0 ? [{
                  weight: sZ.noPrefabFrequency,
                  value: null
                }] : [], ...sZ.prefabFrequencies.map((ZZ => {
                  let {
                    prefab: fZ,
                    frequency: aZ
                  } = ZZ;
                  const sZ = "string" === typeof fZ ? {
                      ...oZ[fZ],
                      name: fZ
                    } : fZ,
                    GZ = sZ.name;
                  if ("string" !== typeof fZ && Object.hasOwn(oZ, GZ)) throw new Error(`Prefab definition "${GZ}" has a built-in prefab's name`);
                  const pZ = Math.floor(Math.sqrt(sZ.clearingRadiusSquared));
                  if (pZ > rZ) throw new Error(`Prefab ${GZ} has clearing radius ${pZ} which is greater than the world generator's prefab radius ${rZ}`);
                  if (sZ.groundingRadius > QZ.maxPrefabGroundingRadius) throw new Error(`Prefab ${GZ} has grounding radius ${sZ.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${QZ.maxPrefabGroundingRadius}`);
                  if ("centre" !== sZ.groundingPoints && 0 === sZ.groundingPoints.length) throw new Error(`Prefab ${GZ} has no grounding points`);
                  const yZ = sZ.schematic.dimensions;
                  if (yZ.x > QZ.prefabSize || yZ.y > QZ.prefabSize || yZ.z > QZ.prefabSize) throw new Error(`Prefab ${GZ} has dimensions ${JSON.stringify(yZ)} which are too large for the world generator's prefab size of ${QZ.prefabSize}`);
                  return {
                    weight: aZ,
                    value: {
                      ...sZ,
                      dimensionX: yZ.x,
                      dimensionY: yZ.y,
                      dimensionZ: yZ.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new GZ.d(this.blockMetadata, this.IC, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: sZ.w.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: sZ.w.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: sZ.w.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: sZ.w.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: sZ.w.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: sZ.w.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: sZ.w.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: sZ.w.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: sZ.w.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: sZ.w.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: sZ.w.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: sZ.w.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: sZ.w.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: sZ.w.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: sZ.w.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: ZZ
              }
              of this.treeChances) this.totalTreeChance += ZZ
          }
          xzId(ZZ, fZ) {
            return `${ZZ}|${fZ}`
          }
          getHeightmapVal(ZZ, fZ) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(ZZ, fZ)
          }
          carveGround(ZZ, fZ, QZ) {
            return null
          }
          getTopsoilBlock(ZZ, fZ, QZ) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(ZZ, fZ, QZ, aZ) {
            return this.lowsoilBlockType
          }
          getStrataBlock(ZZ, fZ, QZ, aZ) {
            return 0
          }
          getDryBedBlock(ZZ, fZ, QZ) {
            return this.getTopsoilBlock(ZZ, fZ, QZ)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(ZZ, fZ) {
            const QZ = this.prefabDataPerType[ZZ];
            return null !== QZ && QZ.density === fZ
          }
          canPlaceSurfacePrefab(ZZ, fZ) {
            return !0
          }
          allowsPrefab(ZZ, fZ, QZ, aZ, sZ) {
            return !0
          }
          getRandomPrefab(ZZ, fZ, QZ) {
            const aZ = this.prefabDataPerType[fZ];
            return null === aZ || aZ.density !== QZ ? null : aZ.distribution.sample(ZZ)
          }
        }
        class MZ extends eZ {
          constructor(ZZ, fZ, QZ, sZ, GZ) {
            super(ZZ, fZ, QZ, `${sZ}Desert`, GZ, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = fZ.Sand.id, this.lowsoilBlockType = fZ.Sand.id, this._heightmapSimplex = new aZ.i([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${sZ}DesertBiomeHeightMap`)
          }
        }
        class XZ extends MZ {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class dZ extends MZ {
          constructor(ZZ, fZ, QZ, GZ, yZ) {
            super(ZZ, fZ, QZ, GZ, yZ, SZ(pZ.j.VERY_HIGH, [{
              Ha: "treePalmLarge1",
              frequency: 45
            }, {
              Ha: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(sZ.e.OASIS), this._heightmapSimplex = new aZ.i([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${GZ}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(ZZ, fZ) {
            return !(this.worldGenerator.getDistToLakeEdge(ZZ, fZ, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class EZ extends MZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, QZ, `${aZ}RedDesert`, sZ), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = fZ["Red Sand"].id, this.lowsoilBlockType = fZ["Red Sand"].id
          }
        }
        class tZ extends eZ {
          constructor(ZZ, fZ, QZ, GZ, yZ) {
            super(ZZ, fZ, QZ, `${GZ}Plains`, yZ, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SZ(pZ.j.MEDIUM, nZ, JZ)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(sZ.e.PLAINS), this.topsoilBlockType = fZ["Grass Block"].id, this.lowsoilBlockType = fZ.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new aZ.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${GZ}PlainsBiomeHeightMap`)
          }
        }
        class iZ extends tZ {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class HZ extends tZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, QZ, aZ, sZ, SZ(pZ.j.MEDIUM, [{
              Ha: "treeMapleLarge1",
              frequency: 6
            }, {
              Ha: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class PZ extends tZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, QZ, aZ, sZ, SZ(pZ.j.MEDIUM, JZ)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = fZ.Snow.id, this.topwaterBlockType = fZ.Ice.id
          }
        }
        class UZ extends eZ {
          constructor(ZZ, fZ, QZ, sZ, GZ) {
            super(ZZ, fZ, QZ, `${sZ}Forest`, GZ, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SZ(pZ.j.MEDIUM, cZ.ruins, cZ.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = fZ["Grass Block"].id, this.lowsoilBlockType = fZ.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new aZ.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${sZ}ForestBiomeHeightMap`)
          }
        }
        class kZ extends UZ {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class VZ extends UZ {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class DZ extends UZ {
          constructor(ZZ, fZ, QZ, aZ, GZ) {
            super(ZZ, fZ, QZ, aZ, GZ, SZ(pZ.j.MEDIUM, cZ.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(sZ.e.AUTUMN)
          }
        }
        class YZ extends UZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, QZ, aZ, sZ, SZ(pZ.j.HIGH, [{
              Ha: "treeJungleLarge1",
              frequency: 20
            }, {
              Ha: "treeJungleLarge2",
              frequency: 20
            }, {
              Ha: "rockJungleLarge1",
              frequency: 8
            }, {
              Ha: "rockJungleLarge2",
              frequency: 8
            }, {
              Ha: "rockJungleLarge3",
              frequency: 8
            }, {
              Ha: "rockJungleLarge4",
              frequency: 8
            }, {
              Ha: "rockJungleLarge5",
              frequency: 8
            }, {
              Ha: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = fZ["Jungle Grass Block"].id
          }
        }
        class OZ extends UZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, QZ, aZ, sZ, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SZ(pZ.j.MEDIUM, bZ.ruins, bZ.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = fZ["Pine Grass Block"].id
          }
        }
        class FZ extends OZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, QZ, aZ, sZ), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = fZ.Snow.id, this.topwaterBlockType = fZ.Ice.id
          }
        }
        class TZ extends UZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, QZ, `${aZ}Blue`, sZ), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class RZ extends UZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, QZ, aZ, sZ, SZ(pZ.j.MEDIUM, cZ.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class mZ extends eZ {
          constructor(ZZ, fZ, QZ, sZ, GZ) {
            super(ZZ, fZ, QZ, `${sZ}RollingHills`, GZ), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = fZ["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new aZ.i([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${sZ}RollingHillsBiomeHeightMap`)
          }
        }
        class lZ extends eZ {
          constructor(ZZ, fZ, QZ, sZ, GZ) {
            super(ZZ, fZ, QZ, `${sZ}SnowyMountains`, GZ), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new aZ.i([{
              amplitude: 80,
              frequency: .005
            }], `${sZ}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new aZ.i([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${sZ}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new aZ.i([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${sZ}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, aZ.D)(this.ridgedNoiseOctave1) + (0, aZ.D)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(ZZ, fZ) {
            const QZ = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(ZZ, fZ)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(ZZ, fZ));
            return this.offsettedHeight + QZ + this.nonRidgedNoise.getOctaves(ZZ, fZ)
          }
          getTopsoilBlock(ZZ, fZ, QZ) {
            return fZ > 80 ? this.blockMetadata.Snow.id : fZ > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(ZZ, fZ, QZ, aZ) {
            return fZ > 85 && fZ >= aZ - 2 ? this.blockMetadata.Snow.id : fZ > 57 ? this.blockMetadata.Stone.id : fZ > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class xZ extends tZ {
          constructor(ZZ, fZ, QZ, sZ, GZ) {
            super(ZZ, fZ, QZ, sZ, GZ, SZ(pZ.j.HIGH, [{
              Ha: "treeSpectralLarge1",
              frequency: 4
            }, {
              Ha: "treeSpectralLarge2",
              frequency: 4
            }, {
              Ha: "rockSnowLarge1",
              frequency: 18
            }, {
              Ha: "rockSnowLarge2",
              frequency: 18
            }, {
              Ha: "rockSnowLarge3",
              frequency: 18
            }, {
              Ha: "ruinSnowSmall1",
              frequency: 4
            }, {
              Ha: "ruinSnowSmall2",
              frequency: 4
            }, {
              Ha: "ruinSnowSmall3",
              frequency: 4
            }, {
              Ha: "ruinSnowSmall4",
              frequency: 4
            }, {
              Ha: "ruinSnowMedium1",
              frequency: 4
            }, {
              Ha: "ruinSnowMedium2",
              frequency: 4
            }, {
              Ha: "ruinSnowLarge1",
              frequency: 3
            }, {
              Ha: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = fZ["Packed Snow"].id, this.lowsoilBlockType = fZ.Snow.id, this.topwaterBlockType = fZ.Ice.id, this._heightmapSimplex = new aZ.i([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${sZ}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class wZ extends UZ {
          constructor(ZZ, fZ, QZ, sZ, GZ) {
            super(ZZ, fZ, QZ, sZ, GZ, SZ(pZ.j.HIGH, [{
              Ha: "treeSpectralLarge1",
              frequency: 8
            }, {
              Ha: "treeSpectralLarge2",
              frequency: 8
            }, {
              Ha: "rockSnowLarge1",
              frequency: 4
            }, {
              Ha: "rockSnowLarge2",
              frequency: 4
            }, {
              Ha: "rockSnowLarge3",
              frequency: 4
            }, {
              Ha: "ruinSnowSmall1",
              frequency: 6
            }, {
              Ha: "ruinSnowSmall2",
              frequency: 6
            }, {
              Ha: "ruinSnowSmall3",
              frequency: 6
            }, {
              Ha: "ruinSnowSmall4",
              frequency: 6
            }, {
              Ha: "ruinSnowMedium1",
              frequency: 4
            }, {
              Ha: "ruinSnowMedium2",
              frequency: 4
            }, {
              Ha: "ruinSnowLarge1",
              frequency: 3
            }, {
              Ha: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = fZ["Packed Snow"].id, this.lowsoilBlockType = fZ.Snow.id, this.topwaterBlockType = fZ.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new aZ.i([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${sZ}FrozenBadlandsForestHeightMap`)
          }
        }
        class jZ extends eZ {
          constructor(ZZ, fZ, QZ, GZ, pZ, yZ) {
            super(ZZ, fZ, QZ, `${GZ}Custom_${yZ.Is}_${yZ.Cs}`, pZ), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, sZ.E)(yZ.Is, fZ), this.lowsoilBlockType = (0, sZ.E)(yZ.Cs, fZ), this._heightmapSimplex = new aZ.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${GZ}CustomBiomeHeightMap`)
          }
        }
      },
      66989: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          e: () => gZ,
          g: () => uZ,
          i: () => vZ,
          j: () => CZ
        });
        var aZ = QZ(66918),
          sZ = QZ(66898),
          GZ = QZ(66880),
          pZ = QZ(472),
          yZ = QZ(66927),
          rZ = QZ(4004),
          NZ = QZ(66980);
        class gZ {
          constructor(ZZ, fZ, QZ, sZ, pZ, rZ) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.Ns = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.IC = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = QZ, this.blockMetadata = pZ, this.IC = sZ, this.biomePointGen = new yZ.b("biome", 150, !1, !0, QZ, 3, sZ), this.biomeOffsetSimplex = new GZ.i([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${QZ}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, GZ.D)(this.biomeOffsetSimplex)), this.baseBiome = new aZ.g(sZ, pZ, ZZ, QZ, {
              oreGenerator: fZ
            }), this.baseBiome.init(), this.Ns = rZ, this.anyStrata = rZ.some((ZZ => {
              let {
                biome: fZ
              } = ZZ;
              return fZ.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.Ns.length);
            for (let aZ = 0; aZ < this.Ns.length; aZ++) {
              const ZZ = this.Ns[aZ],
                {
                  biome: fZ,
                  frequency: QZ,
                  altBiome: sZ
                } = ZZ;
              if (this.biomeFrequencies[aZ] = QZ, null !== sZ) {
                if (sZ.init(), sZ.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${aZ}`);
                let ZZ = !1;
                for (let fZ = 0; fZ < this.Ns.length; fZ++)
                  if (this.Ns[fZ].biome === sZ) {
                    ZZ = !0;
                    break
                  } if (!ZZ) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${aZ}`)
              } else if (fZ.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${aZ}`);
              this.biomesTotalFrequency += QZ, fZ.init()
            }
          }
          generate(ZZ, fZ) {
            const [QZ, aZ] = this.getBiomeOffsets(ZZ, fZ), sZ = this.biomePointGen.getKClosestPointsWithWeights(ZZ + QZ, fZ + aZ, 60), GZ = [];
            for (let pZ = 0; pZ < sZ.length; pZ++) {
              const ZZ = sZ[pZ],
                {
                  biome: fZ,
                  biomeId: QZ
                } = this.getBiomeForBiomePoint(ZZ.pt),
                aZ = {
                  weight: ZZ.weight,
                  biome: fZ,
                  biomeId: QZ,
                  biomeModifiers: null
                };
              0 === pZ && (aZ.biomeModifiers = this.getBiomeModifiersForBiomePoint(ZZ.pt)), GZ.push(aZ)
            }
            return GZ
          }
          getBiome(ZZ, fZ) {
            const [QZ, aZ] = this.getBiomeOffsets(ZZ, fZ), sZ = this.biomePointGen.getClosestPoint(ZZ + QZ, fZ + aZ);
            return this.getBiomeForBiomePoint(sZ)
          }
          regionMayHaveScatteredLakes(ZZ, fZ) {
            const QZ = this.biomePointGen.gridSize;
            if (ZZ >= this.lastScatteredLakeCellX * QZ + this.biomeOffsetBound && ZZ < (this.lastScatteredLakeCellX + 1) * QZ - this.biomeOffsetBound && fZ >= this.lastScatteredLakeCellZ * QZ + this.biomeOffsetBound && fZ < (this.lastScatteredLakeCellZ + 1) * QZ - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [aZ, sZ] = this.getBiomeOffsets(ZZ, fZ), GZ = ZZ + aZ, pZ = fZ + sZ, yZ = this.biomePointGen.getCellCoordFromGlobalCoord(GZ, pZ), rZ = yZ[0], NZ = yZ[1];
            if (rZ === this.lastScatteredLakeCellX && NZ === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let gZ = !1;
            for (const IZ of this.biomePointGen.getPointsAroundPoint(GZ, pZ))
              if (this.getBiomeForBiomePoint(IZ).biome.hasScatteredLakes) {
                gZ = !0;
                break
              } return this.lastScatteredLakeCellX = rZ, this.lastScatteredLakeCellZ = NZ, this.lastScatteredLakeCellResult = gZ, gZ
          }
          regionMayHaveVeryHighSurfacePrefabs(ZZ, fZ, QZ, aZ) {
            const GZ = this.biomePointGen.gridSize,
              pZ = Math.floor((ZZ - this.biomeOffsetBound) / GZ),
              yZ = Math.floor((fZ - this.biomeOffsetBound) / GZ),
              rZ = Math.floor((QZ + this.biomeOffsetBound) / GZ),
              NZ = Math.floor((aZ + this.biomeOffsetBound) / GZ);
            for (let gZ = pZ; gZ <= rZ; gZ++)
              for (let ZZ = yZ; ZZ <= NZ; ZZ++) {
                const fZ = this.biomePointGen.getPointsAroundPoint(gZ * GZ, ZZ * GZ);
                let QZ = this.veryHighSurfacePrefabCells.get(fZ);
                if (void 0 === QZ) {
                  QZ = !1;
                  for (const ZZ of fZ)
                    if (this.getBiomeForBiomePoint(ZZ).biome.hasPrefabs(sZ.m.SURFACE, sZ.j.VERY_HIGH)) {
                      QZ = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(fZ, QZ)
                }
                if (QZ) return !0
              }
            return !1
          }
          getBiomeOffsets(ZZ, fZ) {
            if (ZZ === this.lastBiomeOffsetAtX && fZ === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const QZ = Math.floor(this.biomeOffsetSimplex.getOctaves(ZZ, fZ)),
              aZ = Math.floor(this.biomeOffsetSimplex.getOctaves(ZZ + 500, fZ + 860));
            return this.lastBiomeOffsetAtX = ZZ, this.lastBiomeOffsetAtZ = fZ, this.lastBiomeOffsets[0] = QZ, this.lastBiomeOffsets[1] = aZ, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(ZZ) {
            if (this.mostRecentlyAccessedBiome && ZZ[0] === this.mostRecentlyAccessedPtForBiome[0] && ZZ[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const fZ = (0, NZ.f)(ZZ[0], ZZ[1]);
            let QZ = this.biomesByPoint.get(fZ);
            return void 0 === QZ && (QZ = this.pickBiomeForBiomePoint(ZZ), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(fZ, QZ)), this.mostRecentlyAccessedBiome = QZ, this.mostRecentlyAccessedPtForBiome[0] = ZZ[0], this.mostRecentlyAccessedPtForBiome[1] = ZZ[1], QZ
          }
          pickBiomeForBiomePoint(ZZ) {
            const fZ = Math.max(Math.abs(ZZ[0]), Math.abs(ZZ[1])),
              QZ = new rZ.g(`${ZZ[0]}|${ZZ[1]}|${this.seed}`);
            let aZ = KZ(this.biomeFrequencies, this.biomesTotalFrequency, QZ),
              sZ = this.Ns[aZ].biome;
            if (fZ < sZ.minDistanceFromOrigin) {
              sZ = this.Ns[aZ].altBiome;
              for (let ZZ = 0; ZZ < this.Ns.length; ZZ++)
                if (this.Ns[ZZ].biome === sZ) {
                  aZ = ZZ;
                  break
                }
            }
            return {
              biome: sZ,
              biomeId: aZ
            }
          }
          getBiomeModifiersForBiomePoint(ZZ) {
            if (this.mostRecentlyAccessedModifier && ZZ[0] === this.mostRecentlyAccessedModifierPt[0] && ZZ[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: fZ
            } = this.getBiomeForBiomePoint(ZZ), {
              Ks: QZ,
              stoneFrequencies: aZ,
              stonesTotalFrequency: sZ
            } = this.Ns[fZ], GZ = {
              stoneTypeId: QZ[KZ(aZ, sZ, new rZ.g(`${ZZ[0]}|${ZZ[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = GZ, this.mostRecentlyAccessedModifierPt[0] = ZZ[0], this.mostRecentlyAccessedModifierPt[1] = ZZ[1], GZ
          }
          getBiomeInfoForChunkFill(ZZ, fZ, QZ) {
            const aZ = {
              biomeIds: new GZ.f(this.IC, [ZZ, fZ]),
              stoneTypeIds: new GZ.f(this.IC, [ZZ, fZ])
            };
            for (let sZ = ZZ; sZ < ZZ + this.IC; sZ++)
              for (let ZZ = fZ; ZZ < fZ + this.IC; ZZ++) aZ.biomeIds.set(sZ, ZZ, QZ.biomeId(sZ, ZZ)), aZ.stoneTypeIds.set(sZ, ZZ, QZ.stoneTypeId(sZ, ZZ));
            return aZ
          }
          getBiomeFromId(ZZ) {
            return this.Ns[ZZ].biome
          }
        }

        function IZ(ZZ) {
          let fZ = 0;
          const QZ = [];
          for (const aZ of ZZ) fZ += aZ.frequency, QZ.push(aZ.frequency);
          return {
            Ks: ZZ,
            stoneFrequencies: QZ,
            stonesTotalFrequency: fZ
          }
        }

        function CZ(ZZ) {
          return IZ(function(ZZ) {
            return [{
              stoneId: ZZ.Stone.id,
              frequency: 100
            }, {
              stoneId: ZZ.Andesite.id,
              frequency: 4
            }, {
              stoneId: ZZ.Diorite.id,
              frequency: 2
            }, {
              stoneId: ZZ.Granite.id,
              frequency: 1
            }]
          }(ZZ))
        }

        function KZ(ZZ, fZ, QZ) {
          const aZ = QZ.next() * fZ;
          let sZ = 0,
            GZ = 0;
          for (; sZ <= aZ;) sZ += ZZ[GZ], GZ++;
          return GZ - 1
        }

        function vZ(ZZ) {
          let {
            IC: fZ,
            blockMetadata: QZ,
            worldGenerator: sZ,
            seed: GZ,
            biomeOpts: pZ
          } = ZZ;
          const yZ = new aZ.v(fZ, QZ, sZ, GZ, pZ),
            rZ = new aZ.K(fZ, QZ, sZ, GZ, pZ),
            NZ = new aZ.Q(fZ, QZ, sZ, GZ, pZ),
            gZ = new aZ._(fZ, QZ, sZ, GZ, pZ),
            IZ = new aZ.X(fZ, QZ, sZ, GZ, pZ),
            KZ = new aZ.z(fZ, QZ, sZ, GZ, pZ),
            vZ = new aZ.Y(fZ, QZ, sZ, GZ, pZ),
            uZ = new aZ.U(fZ, QZ, sZ, GZ, pZ),
            qZ = new aZ.V(fZ, QZ, sZ, GZ, pZ),
            zZ = new aZ.eb(fZ, QZ, sZ, GZ, pZ),
            hZ = new aZ.J(fZ, QZ, sZ, GZ, pZ),
            oZ = new aZ.b(fZ, QZ, sZ, GZ, pZ),
            nZ = new aZ.bb(fZ, QZ, sZ, GZ, pZ),
            JZ = new aZ.db(fZ, QZ, sZ, GZ, pZ),
            cZ = new aZ.k(fZ, QZ, sZ, GZ, pZ),
            bZ = new aZ.o(fZ, QZ, sZ, GZ, pZ),
            AZ = new aZ.fb(fZ, QZ, sZ, GZ, pZ),
            WZ = new aZ.gb(fZ, QZ, sZ, GZ, pZ),
            SZ = new aZ.O(fZ, QZ, sZ, GZ, pZ),
            LZ = new aZ.F(fZ, QZ, sZ, GZ, pZ),
            eZ = new aZ.B(fZ, QZ, sZ, GZ, pZ),
            MZ = CZ(QZ);
          return [{
            biome: hZ,
            frequency: 2,
            altBiome: KZ
          }, {
            biome: yZ,
            frequency: 23,
            altBiome: null
          }, {
            biome: NZ,
            frequency: 8,
            altBiome: null
          }, {
            biome: LZ,
            frequency: 2,
            altBiome: IZ
          }, {
            biome: rZ,
            frequency: 1,
            altBiome: null
          }, {
            biome: gZ,
            frequency: 4,
            altBiome: null
          }, {
            biome: hZ,
            frequency: 6,
            altBiome: KZ
          }, {
            biome: IZ,
            frequency: 62,
            altBiome: null
          }, {
            biome: LZ,
            frequency: 2,
            altBiome: IZ
          }, {
            biome: SZ,
            frequency: 4,
            altBiome: null
          }, {
            biome: WZ,
            frequency: 2,
            altBiome: null
          }, {
            biome: AZ,
            frequency: 4,
            altBiome: null
          }, {
            biome: KZ,
            frequency: 16,
            altBiome: null
          }, {
            biome: bZ,
            frequency: 4,
            altBiome: null
          }, {
            biome: uZ,
            frequency: 6,
            altBiome: null
          }, {
            biome: oZ,
            frequency: 6,
            altBiome: null
          }, {
            biome: vZ,
            frequency: 24,
            altBiome: null
          }, {
            biome: eZ,
            frequency: 2,
            altBiome: KZ
          }, {
            biome: bZ,
            frequency: 2,
            altBiome: null
          }, {
            biome: hZ,
            frequency: 4,
            altBiome: KZ
          }, {
            biome: qZ,
            frequency: 12,
            altBiome: KZ
          }, {
            biome: eZ,
            frequency: 2,
            altBiome: KZ
          }, {
            biome: zZ,
            frequency: 2,
            altBiome: KZ
          }, {
            biome: nZ,
            frequency: 32,
            altBiome: null
          }, {
            biome: JZ,
            frequency: 16,
            altBiome: null
          }, {
            biome: cZ,
            frequency: 4,
            altBiome: null
          }].map((ZZ => ({
            ...ZZ,
            ...MZ
          })))
        }

        function uZ(ZZ, fZ) {
          let {
            IC: QZ,
            blockMetadata: sZ,
            worldGenerator: GZ,
            seed: yZ,
            biomeOpts: rZ
          } = fZ;
          if (0 === ZZ.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return ZZ.map((ZZ => {
            const fZ = new aZ.r(QZ, sZ, GZ, yZ, rZ, ZZ),
              NZ = ZZ.Ks.map((ZZ => ({
                stoneId: (0, pZ.E)(ZZ.blockName, sZ),
                frequency: ZZ.frequency
              })));
            return {
              biome: fZ,
              frequency: ZZ.frequency,
              altBiome: null,
              ...IZ(NZ)
            }
          }))
        }
      },
      66902: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          b: () => zZ
        });
        var aZ = QZ(66898),
          sZ = QZ(66880),
          GZ = QZ(2174),
          pZ = QZ.n(GZ),
          yZ = QZ(472),
          rZ = QZ(66852),
          NZ = QZ.n(rZ),
          gZ = QZ(43789),
          IZ = QZ(66906),
          CZ = QZ(66910),
          KZ = QZ(66916);

        function vZ(ZZ, fZ, QZ) {
          const aZ = new CZ.b;
          for (const sZ of QZ) {
            const ZZ = aZ.get(sZ.chunkX, sZ.chunkY, sZ.chunkZ);
            if (!(0, yZ.I)(ZZ)) throw new Error(`Duplicate chunk at ${sZ.chunkX}, ${sZ.chunkY}, ${sZ.chunkZ}`);
            aZ.set(sZ.chunkX, sZ.chunkY, sZ.chunkZ, sZ.rle)
          }
          return new IZ.e(ZZ, {
            x: 0,
            y: 0,
            z: 0
          }, fZ, aZ)
        }
        const uZ = {
            platformStone: vZ("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, KZ.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, KZ.b)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, KZ.b)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, KZ.b)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: vZ("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, KZ.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, KZ.b)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, KZ.b)("AQQfAgEAAQQeAgIAAR0EHBUABBwDAAMcFwADHAQAAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx0AAYgBBIEBHAABzRcBgQEBzRccAASBAQGIARwAAc0XAYEBAc0XHAAFgQGZAgABBB8CAQABBB4CAgABHQQcFQAEHAMAAxwXAAMcBAAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHQABHQSBARwAAc0XAYEBAc0XHAAFgQEcAAHNFwGBAQHNFxwABYEBmQIAAQQfAgEAAQQeAgIABBwBHRUABBwDAAMcFwACHAEdBAAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHQABiAEEgQEbAAWBARsABYEBHAABzRcBgQEBzRccAAWBAZkCAAEEHwIBAAEEBQICHwEdAwIBHQwfBgICAAGIAQOBAQGIARUABBwCAAEdBIEBGwAFHx0AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx8AAe8PHwAB7w8fAAHvDx0ABR8bAAWBARsABYEBHAABzRcBgQEBzRcdAAHNFwGBAQHNFx0AAc0XAYEBAc0XHAAEgQEBiAGZAgABBB8CAQABBAUCBAQCAgwEAR8GAgEAAZYBBYEBGwABiAEEgQEbAAEfA4EBAR8cAAMcHQADHB0AAR0CHB4AAhwdAAEdAhwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAHNFwGBAQHNFx0AAc0XAYEBAc0XHQABzRcBgQEBzRccAAWBARsABIEBAYgBGwADgQEBiAEBHZkCAAEEHwIBAAEEBQIEBAICDAQBHwYCAgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAAc0XAYEBAc0XHAAFgQHZAgABBB8CAQABBAUCBAQCAgwEBB8DAgIABYEBCQABlgERAASBAQGIARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwcAAEfAxwBHxwAAc0XAYEBAc0XHQABzRcBgQEBzRcdAAHNFwGBAQHNFxwAAYgBBIEB2QIAAQQfAgEAAQQFAgQEAgIPBAEfAwICAASBAQGIARsAAYgBAoEBAYgBAR0bAAUfmwMABR8bAAOBAQGIAQEdGwABiAEDgQEBiAEbAAEdBIEBGwABHQGIAQOBAdkCAAEEHwIBAAoEAgIPBAEfAwISAAGZAQMAApYBqAcAAQQfAgEACgQCAg8EAR8DAsAHAAEEHwIBAAoEAgIPBAEfAwIQAAGZAa8HAAIEHgICAAkEAgIPBAEfAwIFAAEzAxMBGQgAAZkBEgABMwMAARkbAAEzAwABGRsAATMDAAEZAbsQGgAFMwHHELUGAAIEHgICAAQEAwIBBAMCDwQBHwMCBAABlgEBNQGsEAIAARMNAAGeAQ0AATUBrBAeAAE1HwABNQQAAesQGgAFNQH3ELUGAAIEHgICAAQEAwIBBAMCDwQBHwMCBQABMwMAARMMAAGeAQ4AATMfAAEzHwABMwQAAbsQGgAFMwHHELUGAAIEHgICAAQEAwIBBAMCDwQBHwMCBQABNQMAARMbAAE1HwABNR8AATUEAAHrEBoABTUB9xC1BgACBB4CAgAEBAMCAQQDAg8EAR8DAgUAATMDAAETGwABMx8AATMfAAEzBAABuxAaAAUzAccQtQYAAQQfAgEABQQDAgEEAwIPBAEfAwIFAAE1AwABEwgAAZYBEgABNR8AATUfAAE1BAAB6xAaAAU1AfcQtQYAAQQfAgEABQQDAgEEAwIPBAEdAwIFAAEzAawQAgABExsAATMfAAEzHwABMwQAAbsQGgAFMwHHELUGAAEEHwIBAAoEAwIOBAQCAwABrBABAAE1AxMBGRsAATUDAAEZGwABNQMAARkbAAE1AwABGQHrEBoABTUB9xC1BgABBB8CAQAKBBUCAwABrBC8BwABBB8CAQALBBQCBQACrBAeAAKsEJkHAAEEHwIBABsEAR0DAgQAA6wQHgACrBCZBwABBB8CAQAbBAEfAwIEAAKsELoHAAEEHwIBABsEAR8DAg0AAZcBsgcAAQQfAgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, KZ.b)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          qZ = [];
        class zZ {
          constructor(ZZ, fZ) {
            this.IC = fZ, this.chunkToFixedPointPrefabs = void 0;
            const QZ = {},
              aZ = fZ + oZ;
            for (const {
                Ha: sZ,
                x: GZ,
                y: pZ,
                z: yZ
              }
              of ZZ) {
              const ZZ = uZ[sZ];
              if (void 0 === ZZ) throw new Error(`Fixed-point prefab "${sZ}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: rZ
              } = ZZ, NZ = rZ.x, gZ = rZ.y, IZ = rZ.z, CZ = GZ - (NZ >> 1), KZ = yZ - (IZ >> 1), vZ = CZ + NZ - 1, qZ = KZ + IZ - 1, zZ = {
                schematic: ZZ,
                bottomLeftX: CZ,
                bottomLeftZ: KZ,
                floorY: pZ,
                ceilingY: pZ + gZ - 1,
                topRightX: vZ,
                topRightZ: qZ
              }, hZ = CZ - aZ, oZ = vZ + aZ, nZ = KZ - aZ, JZ = qZ + aZ, cZ = Math.floor(hZ / fZ) * fZ, bZ = Math.floor(nZ / fZ) * fZ;
              for (let aZ = cZ; aZ <= oZ; aZ += fZ)
                for (let ZZ = bZ; ZZ <= JZ; ZZ += fZ) {
                  const fZ = this.getKeyForChunk(aZ, ZZ);
                  QZ[fZ] ??= [], QZ[fZ].push(zZ)
                }
            }
            this.chunkToFixedPointPrefabs = QZ
          }
          fixedPointPrefabsForChunk(ZZ, fZ) {
            var QZ;
            return null !== (QZ = this.chunkToFixedPointPrefabs[this.getKeyForChunk(ZZ, fZ)]) && void 0 !== QZ ? QZ : qZ
          }
          getFixedPointPrefabInfoForChunk(ZZ, fZ) {
            const QZ = this.getKeyForChunk(ZZ, fZ),
              GZ = this.chunkToFixedPointPrefabs[QZ];
            if (void 0 === GZ) return {
              decodedFixedPointPrefabsForChunk: [],
              nearestFixedPrefabInfoForChunk: null
            };
            const pZ = [];
            for (const aZ of GZ) {
              const {
                schematic: ZZ,
                bottomLeftX: fZ,
                bottomLeftZ: QZ,
                floorY: sZ,
                ceilingY: GZ,
                topRightX: yZ,
                topRightZ: rZ
              } = aZ, NZ = this.getDecodedPrefabSchematic(ZZ);
              pZ.push({
                decodedPrefabSchematic: NZ,
                bottomLeftX: fZ,
                bottomLeftZ: QZ,
                floorY: sZ,
                ceilingY: GZ,
                topRightX: yZ,
                topRightZ: rZ
              })
            }
            const yZ = new hZ(GZ);
            return {
              decodedFixedPointPrefabsForChunk: pZ,
              nearestFixedPrefabInfoForChunk: sZ.r.create(this.IC, [ZZ, fZ], aZ.f.NumFields, yZ)
            }
          }
          static smoothHeightmapForFixedPointPrefab(ZZ, fZ, QZ, sZ) {
            if (null === sZ) return null;
            const GZ = sZ.getOrGenerate(ZZ, fZ, aZ.f.DistanceToNearestFixedPrefab);
            if (GZ > oZ) return null;
            let pZ = GZ / oZ;
            pZ *= pZ;
            const yZ = sZ.getOrGenerate(ZZ, fZ, aZ.f.HeightOfNearestFixedPrefab);
            return Math.floor(QZ * pZ + (1 - pZ) * yZ)
          }
          static isNearFixedPointPrefab(ZZ, fZ, QZ) {
            if (null === QZ) return !1;
            return QZ.getOrGenerate(ZZ, fZ, aZ.f.DistanceToNearestFixedPrefab) <= oZ
          }
          static isWithinFixedPointPrefab(ZZ, fZ, QZ) {
            if (null === QZ) return !1;
            return 0 === QZ.getOrGenerate(ZZ, fZ, aZ.f.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(ZZ, fZ, QZ, aZ) {
            const {
              bottomLeftX: sZ,
              bottomLeftZ: GZ,
              floorY: pZ,
              ceilingY: yZ,
              topRightX: rZ,
              topRightZ: NZ
            } = aZ;
            if (ZZ < sZ || rZ < ZZ || fZ < pZ || yZ < fZ || QZ < GZ || NZ < QZ) return 0;
            const gZ = ZZ - sZ,
              IZ = fZ - pZ,
              CZ = QZ - GZ;
            return aZ.decodedPrefabSchematic.get(gZ, IZ, CZ)
          }
          getKeyForChunk(ZZ, fZ) {
            return `${ZZ}|${fZ}`
          }
          getDecodedPrefabSchematic(ZZ) {
            const fZ = ZZ.name,
              QZ = zZ.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(fZ);
            if (!(0, yZ.I)(QZ)) return QZ;
            const {
              dimensions: aZ
            } = ZZ, sZ = NZ()(new Uint16Array(aZ.x * aZ.y * aZ.z), [aZ.x, aZ.y, aZ.z]);
            for (let GZ = 0; GZ < aZ.x; GZ += yZ.z)
              for (let fZ = 0; fZ < aZ.y; fZ += yZ.z)
                for (let QZ = 0; QZ < aZ.z; QZ += yZ.z) {
                  const pZ = NZ()(new Uint16Array(yZ.z * yZ.z * yZ.z), [yZ.z, yZ.z, yZ.z]),
                    rZ = ZZ.getRLEChunk((0, yZ.O)(GZ), (0, yZ.O)(fZ), (0, yZ.O)(QZ));
                  gZ.decode(rZ, pZ.data);
                  const IZ = Math.min(yZ.z, aZ.x - GZ),
                    CZ = Math.min(yZ.z, aZ.y - fZ),
                    KZ = Math.min(yZ.z, aZ.z - QZ);
                  for (let ZZ = 0; ZZ < IZ; ZZ++)
                    for (let aZ = 0; aZ < CZ; aZ++)
                      for (let yZ = 0; yZ < KZ; yZ++) {
                        const rZ = pZ.get(ZZ, aZ, yZ),
                          NZ = GZ + ZZ,
                          gZ = fZ + aZ,
                          IZ = QZ + yZ;
                        sZ.set(NZ, gZ, IZ, rZ)
                      }
                }
            return zZ.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(fZ, sZ), sZ
          }
        }
        zZ.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(pZ())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class hZ {
          constructor(ZZ) {
            this.fixedPointPrefabsForChunk = ZZ
          }
          generateAndSet(ZZ, fZ, QZ) {
            let sZ = oZ + 1,
              GZ = 0;
            for (const aZ of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: QZ,
                bottomLeftZ: pZ,
                topRightX: yZ,
                topRightZ: rZ
              } = aZ, NZ = Math.max(QZ - ZZ, 0, ZZ - yZ) + Math.max(pZ - fZ, 0, fZ - rZ);
              NZ < sZ && (sZ = NZ, GZ = aZ.floorY)
            }
            QZ.set(ZZ, fZ, aZ.f.DistanceToNearestFixedPrefab, sZ), QZ.set(ZZ, fZ, aZ.f.HeightOfNearestFixedPrefab, GZ)
          }
        }
        const oZ = 12
      },
      66923: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          d: () => pZ
        });
        var aZ = QZ(66880),
          sZ = QZ(66927),
          GZ = QZ(4004);
        class pZ {
          constructor(ZZ, fZ, QZ, aZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ) {
            let {
              cactusChance: qZ,
              maxCactusHeight: zZ
            } = vZ;
            this.columnRandom = new GZ.g(""), this.flowerPatchRandom = new GZ.g(""), this.cactusRandom = new GZ.g(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.IC = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = ZZ, this.seed = QZ, this.grassChance = aZ, this.tallGrassChance = pZ, this.cornChance = yZ, this.spectralGrassChance = rZ, this.pineGrassChance = NZ, this.pineFernChance = gZ, this.jungleTallGrassChance = IZ, this.catnipChance = CZ, this.autumnFernChance = KZ, this.cactusChance = qZ, this.maxCactusHeight = zZ, this.IC = fZ, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: uZ.dandelionChance,
              insidePatchSpawnChance: uZ.defaultFlowerInsidePatchSpawnChance,
              patchRadius: uZ.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: uZ.poppyChance,
              insidePatchSpawnChance: uZ.defaultFlowerInsidePatchSpawnChance,
              patchRadius: uZ.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: uZ.forgetMeNotChance,
              insidePatchSpawnChance: uZ.defaultFlowerInsidePatchSpawnChance,
              patchRadius: uZ.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: uZ.redTulipChance,
              insidePatchSpawnChance: uZ.defaultFlowerInsidePatchSpawnChance,
              patchRadius: uZ.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: uZ.pinkTulipChance,
              insidePatchSpawnChance: uZ.defaultFlowerInsidePatchSpawnChance,
              patchRadius: uZ.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: uZ.whiteTulipChance,
              insidePatchSpawnChance: uZ.defaultFlowerInsidePatchSpawnChance,
              patchRadius: uZ.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: uZ.orangeTulipChance,
              insidePatchSpawnChance: uZ.defaultFlowerInsidePatchSpawnChance,
              patchRadius: uZ.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: uZ.daisyChance,
              insidePatchSpawnChance: uZ.defaultFlowerInsidePatchSpawnChance,
              patchRadius: uZ.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: uZ.alliumChance,
              insidePatchSpawnChance: uZ.defaultFlowerInsidePatchSpawnChance,
              patchRadius: uZ.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: uZ.shadowRoseChance,
              insidePatchSpawnChance: uZ.defaultFlowerInsidePatchSpawnChance,
              patchRadius: uZ.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: uZ.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: uZ.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: uZ.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: uZ.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: uZ.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: uZ.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: uZ.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: uZ.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: uZ.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: uZ.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: uZ.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: uZ.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: uZ.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: uZ.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: uZ.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: uZ.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: sZ
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, sZ);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: sZ
              }
              of this.flowerInfos) this.totalFlowerPatchChance += sZ;
            this.doFlowerGen = null !== uZ.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new sZ.b("flwrPtch", uZ.flowerPatchDistApart, !1, !0, QZ, 4, fZ)), this.grassId = ZZ.Grass.id, this.tallGrassId = ZZ["Tall Grass"].id, this.tallGrassTopId = ZZ["Tall Grass|Top"].id, this.cornSeedsId = ZZ["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = ZZ["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = ZZ["Spectral Grass"].id, this.pineGrassId = ZZ["Pine Grass"].id, this.pineFernId = ZZ["Pine Fern"].id, this.jungleTallGrassId = ZZ["Jungle Tall Grass"].id, this.jungleTallGrassTopId = ZZ["Jungle Tall Grass|Top"].id, this.catnipId = ZZ.Catnip.id, this.autumnFernId = ZZ["Autumn Fern"].id, this.cactusId = ZZ.Cactus.id, this.fatCactusId = ZZ["Fat Cactus"].id
          }
          addBiomeFloraToColumn(ZZ, fZ, QZ, sZ, GZ, pZ, yZ) {
            if (yZ + 3 >= GZ && yZ + 1 < GZ + this.IC) {
              const rZ = this.columnRandom;
              rZ.reseed(`${sZ}${pZ}${this.seed}flora`);
              const NZ = rZ.next();
              if (NZ < this.grassChance) {
                const aZ = yZ + 1 - GZ;
                0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.grassId)
              } else {
                if (NZ < this.grassChance + this.tallGrassChance) {
                  {
                    const aZ = yZ + 1 - GZ;
                    0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.tallGrassId)
                  } {
                    const aZ = yZ + 2 - GZ;
                    0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.tallGrassTopId)
                  }
                  return
                }
                if (NZ < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const aZ = yZ + 1 - GZ;
                    0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.cornSeedsId)
                  } {
                    const aZ = yZ + 2 - GZ;
                    0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.cornPlantId)
                  } {
                    const aZ = yZ + 3 - GZ;
                    0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.cornPlantId)
                  }
                  return
                }
                if (NZ < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const aZ = yZ + 1 - GZ;
                  0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.spectralGrassId)
                } else if (NZ < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const aZ = yZ + 1 - GZ;
                  0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.pineGrassId)
                } else if (NZ < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const aZ = yZ + 1 - GZ;
                  0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.pineFernId)
                } else {
                  if (NZ < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const aZ = yZ + 1 - GZ;
                      0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.jungleTallGrassId)
                    } {
                      const aZ = yZ + 2 - GZ;
                      0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (NZ < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const aZ = yZ + 1 - GZ;
                    0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.catnipId)
                  } else if (NZ < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const aZ = yZ + 1 - GZ;
                    0 <= aZ && aZ < this.IC && ZZ.set(sZ - fZ, aZ, pZ - QZ, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && yZ + 1 >= GZ) {
                const NZ = this.flowerPatchPointGen.getClosestPoint(sZ, pZ),
                  gZ = (0, aZ.E)(NZ, sZ, pZ);
                if (gZ < this.maxPatchRadius) {
                  const aZ = this.flowerPatchRandom;
                  aZ.reseed(`${NZ[0]}${NZ[1]}${this.seed}flowerpatch`);
                  const IZ = Math.floor(aZ.next() * this.totalFlowerPatchChance);
                  let CZ = 0,
                    KZ = 0;
                  for (; CZ <= IZ;) CZ += this.flowerInfos[KZ].patchChance, KZ++;
                  const vZ = this.flowerInfos[KZ - 1];
                  if (gZ < vZ.patchRadius && rZ.next() < vZ.insidePatchSpawnChance) {
                    const aZ = vZ.flower;
                    ZZ.set(sZ - fZ, yZ + 1 - GZ, pZ - QZ, this.blockMetadata[aZ].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const aZ = this.cactusRandom;
              aZ.reseed(`${sZ}${pZ}${this.seed}cactus`);
              const rZ = aZ.next();
              if (rZ < this.cactusChance) {
                const NZ = Math.floor(aZ.next() * (this.maxCactusHeight - 1)) + 1,
                  gZ = Math.min(yZ + NZ + 1, GZ + this.IC),
                  IZ = rZ < this.cactusChance * (2 / 3);
                for (let aZ = Math.max(yZ + 1, GZ); aZ < gZ; aZ++) ZZ.set(sZ - fZ, aZ - GZ, pZ - QZ, IZ ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66875: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          e: () => NZ,
          h: () => rZ,
          i: () => yZ
        });
        var aZ = QZ(66880),
          sZ = QZ(66898),
          GZ = QZ(66884),
          pZ = QZ(66902);

        function yZ(ZZ) {
          return new aZ.i([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${ZZ}GlobalHeightmapOffset`)
        }
        class rZ {
          constructor(ZZ) {
            this.globalHeightmap = ZZ
          }
          getNoWaterHeightmapVal(ZZ, fZ, QZ) {
            const aZ = ZZ,
              sZ = fZ;
            let GZ = 0;
            for (const {
                biome: yZ,
                weight: rZ
              }
              of QZ) GZ += yZ.getHeightmapVal(aZ, sZ) * rZ;
            const pZ = this.globalHeightmap.getOctaves(aZ, sZ);
            return Math.floor(GZ) + Math.floor(pZ)
          }
        }
        class NZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            this.closestBiomesForChunk = ZZ, this.nearestFixedPrefabInfoForChunk = fZ, this.noWaterHeightmapGenerator = QZ, this.heightmapPerturb = aZ, this.waterBodyGenerator = sZ
          }
          generateAndSet(ZZ, fZ, QZ) {
            const aZ = this.closestBiomesForChunk.getOrGenerate(ZZ, fZ),
              sZ = Math.floor(this.heightmapPerturb.getOctaves(ZZ, fZ)),
              pZ = Math.floor(this.heightmapPerturb.getOctaves(ZZ + 200, fZ + 778)),
              yZ = this.waterBodyGenerator.columnMayHaveScatteredLakes(aZ, ZZ, fZ),
              rZ = this.getWithWaterHeightmapVal(ZZ + sZ, fZ + pZ, aZ, yZ);
            let {
              groundHeight: NZ,
              waterHeight: gZ,
              cavesAllowedBelowY: IZ,
              isLake: CZ
            } = rZ;
            const KZ = aZ[0].biome.carveGround(ZZ, fZ, NZ);
            null !== KZ && (NZ = KZ, gZ = GZ.t, IZ = KZ - GZ.f, CZ = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(ZZ, fZ, sZ, pZ, QZ, NZ, gZ, IZ, CZ)
          }
          getWithWaterHeightmapVal(ZZ, fZ, QZ, aZ) {
            const sZ = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(ZZ, fZ, QZ),
              {
                distFromWater: pZ,
                waterRadius: yZ,
                waterHeight: rZ,
                waterbedHeight: NZ,
                isLake: gZ,
                needOutsideWaterDist: IZ
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(ZZ, fZ, aZ);
            let CZ = 0,
              KZ = GZ.t,
              vZ = GZ.n,
              uZ = 0;
            const qZ = yZ + IZ;
            if (pZ <= qZ) {
              const ZZ = yZ + 4,
                fZ = rZ + 2;
              if (pZ <= yZ) {
                let ZZ = pZ / yZ;
                gZ ? (ZZ *= ZZ * ZZ, CZ = Math.floor(NZ + (rZ - NZ) * ZZ - 2)) : (ZZ *= ZZ, CZ = Math.floor(NZ + (rZ - NZ) * ZZ)), KZ = rZ, uZ = gZ ? 1 : 0;
                const fZ = QZ[0].biome.waterKept;
                fZ < 1 && (KZ = NZ + Math.floor((rZ - NZ) * fZ), CZ >= KZ && (KZ = GZ.t, uZ = GZ.j))
              } else if (pZ <= ZZ) {
                const QZ = (pZ - yZ) / (ZZ - yZ);
                CZ = rZ + Math.ceil((fZ - rZ) * QZ)
              } else {
                const QZ = (pZ - ZZ) / (qZ - ZZ);
                CZ = fZ + Math.ceil((sZ - fZ) * QZ)
              }
              vZ = CZ - GZ.f
            } else CZ = sZ;
            return {
              groundHeight: CZ,
              waterHeight: KZ,
              cavesAllowedBelowY: vZ,
              isLake: uZ
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(ZZ, fZ, QZ, aZ, yZ, rZ, NZ, gZ, IZ) {
            const CZ = pZ.b.smoothHeightmapForFixedPointPrefab(Math.round(ZZ + QZ / 4), Math.round(fZ + aZ / 4), rZ, this.nearestFixedPrefabInfoForChunk);
            null !== CZ && NZ > (rZ = CZ) && (NZ = GZ.t, IZ = 0), yZ.set(ZZ, fZ, sZ.d.GroundHeight, rZ), yZ.set(ZZ, fZ, sZ.d.WaterHeight, NZ), yZ.set(ZZ, fZ, sZ.d.CavesAllowedBelowY, gZ), yZ.set(ZZ, fZ, sZ.d.IsLake, IZ), this.shouldCurtailCave(ZZ, fZ, null !== CZ) && yZ.set(ZZ, fZ, sZ.d.CavesAllowedBelowY, rZ - GZ.f)
          }
          shouldCurtailCave(ZZ, fZ, QZ) {
            if (QZ) return !0;
            const aZ = Math.max(Math.abs(ZZ), Math.abs(fZ));
            if (aZ < 50) return !0;
            const sZ = Math.min(Math.abs((ZZ - 300) % 1e3), 1e3 - Math.abs((ZZ - 300) % 1e3)),
              GZ = Math.min(Math.abs((fZ - 300) % 1e3), 1e3 - Math.abs((fZ - 300) % 1e3));
            return aZ > 1e4 && Math.max(sZ, GZ) < 50
          }
        }
      },
      66927: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          b: () => gZ
        });
        var aZ = QZ(66880),
          sZ = QZ(66933),
          GZ = QZ.n(sZ),
          pZ = QZ(4004),
          yZ = QZ(66980),
          rZ = QZ(66892);
        const NZ = new yZ.d("point cells", 500, 6e4);
        class gZ {
          constructor(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
            let yZ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              gZ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              IZ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = ZZ, this.seed = sZ, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = NZ.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, rZ._)(), console.assert(Number.isInteger(fZ)), this.minDist = fZ, this.variableDensitySettings = yZ, this.customCellGap = IZ, this.useJitteredGrid = gZ, this.gridSize = Math.floor(Math.sqrt(GZ * Math.pow(fZ, 2))), gZ) {
              const ZZ = this.gridSize % fZ;
              0 !== ZZ && (this.gridSize += fZ - ZZ)
            } else {
              const ZZ = this.gridSize % pZ;
              0 !== ZZ && (this.gridSize += pZ - ZZ)
            }
            this.useIsPoint = QZ, this.useKthClosestPoint = aZ
          }
          assertReachableFromChunkCentre(ZZ, fZ) {
            const QZ = ZZ / 2 + fZ - 1;
            if (this.gridSize < QZ) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${QZ} (chunkSize=${ZZ}, halfBox=${fZ}). Points near chunk edges would be missed.`)
          }
          isPoint(ZZ, fZ) {
            const QZ = this.getCellCoordFromGlobalCoord(ZZ, fZ),
              {
                pointsSet: aZ
              } = this.getCell(QZ[0], QZ[1]);
            return !!aZ.has((0, yZ.f)(ZZ, fZ))
          }
          getClosestPoint(ZZ, fZ) {
            const QZ = this.getCellCoordFromGlobalCoord(ZZ, fZ),
              sZ = this.getCell(QZ[0], QZ[1]),
              GZ = this._getPointsSurroundingCell(QZ, sZ);
            let pZ = [0, 0],
              yZ = 1e4;
            for (const rZ of GZ) {
              const QZ = (0, aZ.J)(rZ, ZZ, fZ);
              QZ < yZ && (pZ = rZ, yZ = QZ)
            }
            return pZ
          }
          getKClosestPointsWithWeights(ZZ, fZ, QZ) {
            const aZ = this.getCellCoordFromGlobalCoord(ZZ, fZ),
              sZ = this.getCell(aZ[0], aZ[1]);
            return this._getPointsSurroundingCell(aZ, sZ), this._getClosestPointsForGeneratedCell(sZ, ZZ, fZ, QZ)
          }
          getPointsAroundPoint(ZZ, fZ) {
            const QZ = this.getCellCoordFromGlobalCoord(ZZ, fZ),
              aZ = this.getCell(QZ[0], QZ[1]);
            return this._getPointsSurroundingCell(QZ, aZ)
          }
          _getPointsSurroundingCell(ZZ, fZ) {
            if (!fZ.surroundingPoints) {
              const GZ = [...fZ.points];
              for (let fZ = ZZ[0] - 1; fZ <= ZZ[0] + 1; fZ++)
                for (let pZ = ZZ[1] - 1; pZ <= ZZ[1] + 1; pZ++) aZ = fZ, sZ = pZ, ((QZ = ZZ)[0] !== aZ || QZ[1] !== sZ) && GZ.push(...this.getCell(fZ, pZ).points);
              fZ.surroundingPoints = GZ
            }
            var QZ, aZ, sZ;
            return fZ.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(ZZ, fZ, QZ, sZ) {
            let GZ = [0, 0],
              pZ = 1e5;
            for (const NZ of ZZ.surroundingPoints) {
              const ZZ = (0, aZ.J)(NZ, fZ, QZ);
              ZZ < pZ && (GZ = NZ, pZ = ZZ)
            }
            const yZ = [{
              pt: GZ,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let rZ = sZ;
            for (let NZ = 0; NZ < ZZ.surroundingPoints.length; NZ++) {
              const gZ = ZZ.surroundingPoints[NZ];
              if (gZ[0] === GZ[0] && gZ[1] === GZ[1]) continue;
              const IZ = (0, aZ.J)(gZ, fZ, QZ) - pZ;
              IZ < sZ && (yZ.push({
                pt: gZ,
                distDiffFromFirstPt: IZ,
                weight: 0
              }), rZ += sZ - IZ)
            }
            for (const aZ of yZ) aZ.weight = (sZ - aZ.distDiffFromFirstPt) / rZ;
            return yZ
          }
          getCellCoordFromGlobalCoord(ZZ, fZ) {
            return this._tempCellCoord[0] = Math.floor(ZZ / this.gridSize), this._tempCellCoord[1] = Math.floor(fZ / this.gridSize), this._tempCellCoord
          }
          getCell(ZZ, fZ) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === ZZ && this.mostRecentlyAccessedCell.coord[1] === fZ) return this.mostRecentlyAccessedCell;
            const QZ = this.cachedCells.get(ZZ, fZ);
            if (QZ) return this.mostRecentlyAccessedCell = QZ, QZ;
            const {
              points: aZ,
              pointsSet: sZ
            } = this.generateRandomPointsForCell(ZZ, fZ), GZ = {
              coord: [ZZ, fZ],
              points: aZ,
              pointsSet: sZ,
              surroundingPoints: null
            };
            return this.cachedCells.set(ZZ, fZ, GZ), this.mostRecentlyAccessedCell = GZ, GZ
          }
          generateRandomPointsForCell(ZZ, fZ) {
            const QZ = ZZ * this.gridSize,
              aZ = fZ * this.gridSize;
            let sZ;
            const rZ = this.useJitteredGrid ? null : this.poissonCell(ZZ, fZ, QZ, aZ),
              NZ = null === rZ ? null : this.backendPoints(rZ, QZ, aZ);
            if (null !== NZ) {
              sZ = [];
              for (let ZZ = 0; ZZ + 1 < NZ.length; ZZ += 2) sZ.push([NZ[ZZ], NZ[ZZ + 1]])
            } else if (null !== rZ) {
              const ZZ = new pZ.g(rZ.seed),
                fZ = () => ZZ.next();
              let yZ;
              const {
                shapeSize: NZ,
                variable: gZ
              } = rZ;
              yZ = null === gZ ? new(GZ())({
                shape: [NZ, NZ],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, fZ) : new(GZ())({
                shape: [NZ, NZ],
                minDistance: gZ.min,
                maxDistance: gZ.max,
                tries: 10,
                distanceFunction: ZZ => gZ.lg(ZZ[0], ZZ[1])
              }, fZ);
              sZ = yZ.fill().map((ZZ => [Math.floor(QZ + ZZ[0]), Math.floor(aZ + ZZ[1])]))
            } else {
              const GZ = new pZ.g(`${ZZ}${fZ}${this.seed}jitter`);
              sZ = [];
              const yZ = QZ + this.gridSize,
                rZ = aZ + this.gridSize;
              for (let ZZ = QZ; ZZ < yZ; ZZ += this.minDist)
                for (let fZ = aZ; fZ < rZ; fZ += this.minDist) {
                  const QZ = ZZ + Math.floor(GZ.next() * this.minDist),
                    aZ = fZ + Math.floor(GZ.next() * this.minDist);
                  sZ.push([QZ, aZ])
                }
            }
            let gZ;
            if (this.useIsPoint) {
              gZ = new Set;
              for (const ZZ of sZ) gZ.add((0, yZ.f)(ZZ[0], ZZ[1]))
            }
            return {
              pointsSet: gZ,
              points: this.useKthClosestPoint ? sZ : null
            }
          }
          poissonCell(ZZ, fZ, QZ, aZ) {
            const sZ = `${ZZ}${fZ}${this.seed}pts`,
              GZ = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: sZ,
              shapeSize: GZ,
              variable: null
            };
            const {
              func: pZ,
              min: yZ,
              max: rZ
            } = this.variableDensitySettings, NZ = rZ - yZ;
            return {
              seed: sZ,
              shapeSize: GZ,
              variable: {
                min: yZ,
                max: rZ,
                lg: (ZZ, fZ) => (pZ([ZZ + QZ, fZ + aZ]) - yZ) / NZ
              }
            }
          }
          backendPoints(ZZ, fZ, QZ) {
            let {
              seed: aZ,
              shapeSize: sZ,
              variable: GZ
            } = ZZ;
            const pZ = this.backend;
            return null === pZ ? null : null === GZ ? pZ.poissonCell(aZ, fZ, QZ, sZ, this.minDist) : pZ.poissonCellVariable(aZ, fZ, QZ, sZ, GZ.min, GZ.max, GZ.lg)
          }
        }
      },
      66991: (ZZ, fZ, QZ) => {
        QZ.r(fZ), QZ.d(fZ, {
          WorldGenerator: () => va
        });
        var aZ = QZ(66880),
          sZ = QZ(66927),
          GZ = QZ(66898),
          pZ = QZ(66884),
          yZ = QZ(43789),
          rZ = QZ(472),
          NZ = QZ(4004);
        class gZ {
          constructor(ZZ, fZ, QZ, aZ) {
            this.IC = ZZ, this.pointsGenerator = fZ, this.seed = aZ, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * QZ / this.IC) + 1
          }
          getChunkCoordFromGlobalCoord(ZZ, fZ) {
            return this.tempChunkCoord[0] = Math.floor(ZZ / this.IC), this.tempChunkCoord[1] = Math.floor(fZ / this.IC), this.tempChunkCoord
          }
          getSurroundingFeatures(ZZ, fZ) {
            const QZ = this.getChunkCoordFromGlobalCoord(ZZ, fZ),
              aZ = [];
            for (let sZ = QZ[0] - this.chunkSearchRadius; sZ <= QZ[0] + this.chunkSearchRadius; sZ++)
              for (let ZZ = QZ[1] - this.chunkSearchRadius; ZZ <= QZ[1] + this.chunkSearchRadius; ZZ++) this.pointsGenerator.isPoint(sZ, ZZ) && aZ.push(this.getRandomPointInChunk(sZ, ZZ));
            return aZ
          }
          getRandomPointInChunk(ZZ, fZ) {
            const QZ = ZZ * this.IC,
              aZ = fZ * this.IC,
              sZ = new NZ.g(`${ZZ}|${fZ}|${this.seed}`);
            return [QZ + Math.floor(sZ.next() * this.IC), aZ + Math.floor(sZ.next() * this.IC)]
          }
        }
        var IZ = QZ(66980),
          CZ = QZ(66892);
        class KZ {
          constructor(ZZ, fZ, QZ, aZ) {
            this.numCaveTypes = ZZ, this.caveTypeToBlockIds = fZ, this.caveTypePrioritization = QZ, this.IC = aZ
          }
        }
        class vZ extends KZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, QZ, aZ), this.data = sZ
          }
          getOrGenerate(ZZ, fZ, QZ, aZ) {
            return this.data.getOrGenerate(ZZ, fZ, QZ, aZ)
          }
          viewJustInnerChunk() {
            return new uZ(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.IC, this.data.viewJustInnerChunk())
          }
        }
        class uZ extends KZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, QZ, aZ), this.data = sZ
          }
          getOrGenerate(ZZ, fZ, QZ, aZ) {
            return this.data.get(ZZ, fZ, QZ, aZ)
          }
          int16DataAt(ZZ, fZ) {
            var QZ, aZ, sZ;
            return null !== (QZ = null === (aZ = (sZ = this.data).int16DataAt) || void 0 === aZ ? void 0 : aZ.call(sZ, ZZ, fZ)) && void 0 !== QZ ? QZ : null
          }
        }

        function qZ(ZZ) {
          const fZ = ZZ.high - ZZ.low;
          return {
            low: ZZ.low,
            high: ZZ.high,
            midpoint: (ZZ.low + ZZ.high) / 2,
            width: fZ,
            halfWidth: fZ / 2
          }
        }
        const zZ = new Float64Array(2 * rZ.z * rZ.z);
        class hZ {
          constructor(ZZ, fZ, QZ, aZ) {
            this.IC = fZ, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new bZ(ZZ, fZ, QZ, aZ), this.native = fZ === rZ.z && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, CZ.P)(ZZ) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(ZZ, fZ, QZ, aZ) {
            for (let sZ = 0; sZ < aZ.numCaveTypes; sZ++) {
              const pZ = aZ.getOrGenerate(ZZ, QZ, sZ, GZ.b.FloorY),
                yZ = aZ.getOrGenerate(ZZ, QZ, sZ, GZ.b.CeilingY);
              if (pZ <= fZ && fZ <= yZ) return !0
            }
            return !1
          }
          static addCavesToChunk(ZZ, fZ, QZ, aZ, sZ, yZ) {
            const rZ = new NZ.g(`caveBlocks${fZ}|${QZ}|${aZ}`);
            for (let NZ = fZ; NZ < fZ + yZ.IC; NZ++)
              for (let gZ = aZ; gZ < aZ + yZ.IC; gZ++) {
                const IZ = sZ.get(NZ, gZ, GZ.d.GroundHeight);
                for (const sZ of yZ.caveTypePrioritization) {
                  const CZ = yZ.getOrGenerate(NZ, gZ, sZ, GZ.b.FloorY);
                  if (CZ === pZ.p) continue;
                  const KZ = yZ.getOrGenerate(NZ, gZ, sZ, GZ.b.CeilingY),
                    vZ = Math.min(KZ + 1, QZ + yZ.IC, IZ + 1),
                    uZ = yZ.caveTypeToBlockIds[sZ];
                  for (let sZ = Math.max(CZ, QZ); sZ < vZ; sZ++) {
                    const GZ = "number" === typeof uZ ? uZ : uZ.sample(rZ);
                    ZZ.set(NZ - fZ, sZ - QZ, gZ - aZ, GZ)
                  }
                }
              }
          }
          getCaveHeightmapVals(ZZ, fZ, QZ) {
            const sZ = null === this.native ? null : hZ.nativeChunk(this.native, ZZ, fZ, QZ);
            if (null !== sZ) return this.getCaveHeightmapValsFromInner(ZZ, fZ, QZ, sZ);
            const pZ = new nZ(this.caveMetadataForChunkCache, QZ, this.IC),
              {
                numCaveTypes: yZ,
                caveTypeToBlockId: rZ,
                caveTypePrioritization: NZ
              } = this.caveMetadataForChunkCache,
              gZ = aZ.c.create(this.IC, [ZZ, fZ], yZ, GZ.b.NumFields, pZ);
            return new vZ(yZ, rZ, NZ, this.IC, gZ)
          }
          getCaveHeightmapValsFromInner(ZZ, fZ, QZ, sZ) {
            const pZ = new nZ(this.caveMetadataForChunkCache, QZ, this.IC),
              {
                numCaveTypes: yZ,
                caveTypeToBlockId: rZ,
                caveTypePrioritization: NZ
              } = this.caveMetadataForChunkCache,
              gZ = null === this.native ? pZ : new oZ(this.native, QZ, pZ),
              IZ = aZ.c.fromInner(sZ, this.IC, [ZZ, fZ], yZ, GZ.b.NumFields, gZ);
            return new vZ(yZ, rZ, NZ, this.IC, IZ)
          }
          static nativeChunk(ZZ, fZ, QZ, aZ) {
            const sZ = zZ,
              pZ = rZ.z * rZ.z;
            let yZ = 0;
            for (let NZ = fZ; NZ < fZ + rZ.z; NZ++)
              for (let ZZ = QZ; ZZ < QZ + rZ.z; ZZ++) sZ[yZ] = aZ.getOrGenerate(NZ, ZZ, GZ.d.GroundHeight), sZ[pZ + yZ] = aZ.getOrGenerate(NZ, ZZ, GZ.d.CavesAllowedBelowY), yZ++;
            return ZZ.chunk(fZ, QZ, sZ)
          }
        }
        class oZ {
          constructor(ZZ, fZ, QZ) {
            this.native = ZZ, this.heightmapVals = fZ, this.js = QZ
          }
          generateAndSet(ZZ, fZ, QZ) {
            const aZ = this.heightmapVals.getOrGenerate(ZZ, fZ, GZ.d.GroundHeight),
              sZ = this.heightmapVals.getOrGenerate(ZZ, fZ, GZ.d.CavesAllowedBelowY),
              pZ = this.native.column(ZZ, fZ, aZ, sZ);
            if (null !== pZ)
              for (let yZ = 0; yZ < 16; yZ++) QZ.set(ZZ, fZ, yZ, GZ.b.FloorY, pZ[2 * yZ]), QZ.set(ZZ, fZ, yZ, GZ.b.CeilingY, pZ[2 * yZ + 1]);
            else this.js.generateAndSet(ZZ, fZ, QZ)
          }
        }
        class nZ {
          constructor(ZZ, fZ, QZ) {
            if (this.caveMetadataForChunkCache = ZZ, this.heightmapVals = fZ, this.caveGeneratorsPerChunk = [], QZ !== rZ.z) throw new Error(`Cave generation is not supported for chunk sizes other than ${rZ.z}`)
          }
          generateAndSet(ZZ, fZ, QZ) {
            const aZ = (0, rZ.O)(ZZ),
              sZ = (0, rZ.O)(fZ);
            this.getOrCreateCaveGeneratorForChunk(aZ, sZ).generateAndSet(ZZ, fZ, QZ)
          }
          getOrCreateCaveGeneratorForChunk(ZZ, fZ) {
            return void 0 === this.caveGeneratorsPerChunk[ZZ] && (this.caveGeneratorsPerChunk[ZZ] = []), void 0 === this.caveGeneratorsPerChunk[ZZ][fZ] && (this.caveGeneratorsPerChunk[ZZ][fZ] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(ZZ, fZ, this.heightmapVals)), this.caveGeneratorsPerChunk[ZZ][fZ]
          }
        }
        class JZ {
          constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
            this.heightmapVals = ZZ, this.spaghettiCaveMetadataForChunk = fZ, this.pitCaveMetadataForChunk = QZ, this.ravineCaveMetadataForChunk = aZ, this.sphereCaveMetadataForChunk = sZ, this.numCaveTypes = GZ
          }
          generateAndSet(ZZ, fZ, QZ) {
            this.setDefaultCaves(ZZ, fZ, QZ), this.generateAndSetSpaghettiCaves(ZZ, fZ, QZ), this.generateAndSetPitCaves(ZZ, fZ, QZ), this.generateAndSetRavineCaves(ZZ, fZ, QZ), this.generateAndSetSphereCaves(ZZ, fZ, QZ), this.removeCavesNearWater(ZZ, fZ, QZ)
          }
          setDefaultCaves(ZZ, fZ, QZ) {
            for (let aZ = 0; aZ < this.numCaveTypes; aZ++) QZ.set(ZZ, fZ, aZ, GZ.b.FloorY, pZ.p), QZ.set(ZZ, fZ, aZ, GZ.b.CeilingY, pZ.p)
          }
          generateAndSetSpaghettiCaves(ZZ, fZ, QZ) {
            for (const aZ of this.spaghettiCaveMetadataForChunk) {
              const sZ = aZ.caveEdgeNoiseGenerator.getOctaves(ZZ, fZ);
              if (sZ >= JZ.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const yZ = aZ.caveHeightNoiseGenerator.getOctaves(ZZ, fZ);
              if (yZ === pZ.b) continue;
              if (!(aZ.caveHeightThreshold.low < yZ && yZ < aZ.caveHeightThreshold.high)) continue;
              let rZ;
              {
                let ZZ = 1 - Math.abs(yZ - aZ.caveHeightThreshold.midpoint) / aZ.caveHeightThreshold.halfWidth;
                ZZ = Math.min(aZ.caveHeightPercentageUpperBound, ZZ), rZ = aZ.caveHeightMax * ZZ
              }
              sZ > 0 && (rZ *= (JZ.SPAGHETTI_CAVE_EDGE_CUTOFF - sZ) / JZ.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const NZ = aZ.caveXZPerturbNoiseGenerator.getOctaves(ZZ, fZ),
                gZ = aZ.caveXZPerturbNoiseGenerator.getOctaves(ZZ + 980, fZ - 370),
                IZ = aZ.caveYPerturbNoiseGenerator.getOctaves(ZZ + NZ, fZ + gZ),
                CZ = Math.floor(aZ.caveCentreY + IZ - rZ);
              let KZ = Math.floor(aZ.caveCentreY + IZ + rZ);
              KZ + 1 === this.heightmapVals.getOrGenerate(ZZ, fZ, GZ.d.GroundHeight) && KZ++, QZ.set(ZZ, fZ, aZ.caveType, GZ.b.FloorY, CZ), QZ.set(ZZ, fZ, aZ.caveType, GZ.b.CeilingY, KZ)
            }
          }
          generateAndSetPitCaves(ZZ, fZ, QZ) {
            for (const aZ of this.pitCaveMetadataForChunk) {
              const sZ = aZ.pitMinX,
                pZ = aZ.pitMaxX,
                yZ = aZ.pitMinZ,
                rZ = aZ.pitMaxZ;
              if (ZZ < aZ.reachMinX || ZZ > aZ.reachMaxX || fZ < aZ.reachMinZ || fZ > aZ.reachMaxZ) continue;
              const NZ = ZZ + aZ.pitXZPerturbNoiseGenerator.getOctaves(ZZ, fZ),
                gZ = fZ + aZ.pitXZPerturbNoiseGenerator.getOctaves(ZZ + 430, fZ - 330);
              if (NZ < sZ || NZ > pZ || gZ < yZ || gZ > rZ) continue;
              const IZ = null === aZ.pitHeightPerturbNoiseGenerator,
                CZ = aZ.pitFloorYPerturbNoiseGenerator.getOctaves(ZZ, fZ),
                KZ = IZ ? 0 : aZ.pitHeightPerturbNoiseGenerator.getOctaves(ZZ, fZ);
              let vZ = aZ.pitFloorY + CZ,
                uZ = aZ.pitFloorY + aZ.pitHeight + KZ;
              const qZ = 4,
                zZ = Math.min(NZ - sZ, pZ - NZ),
                hZ = Math.min(gZ - yZ, rZ - gZ),
                oZ = Math.min(zZ, hZ);
              if (oZ < qZ) {
                const QZ = 1 - oZ / qZ;
                vZ += (5 + aZ.pitMidpointYPerturbNoiseGenerator.getOctaves(ZZ, fZ)) * QZ, IZ || (uZ -= (uZ - vZ) * QZ)
              }
              vZ = Math.floor(vZ), uZ = Math.floor(uZ), (IZ || uZ + 1 === this.heightmapVals.getOrGenerate(ZZ, fZ, GZ.d.GroundHeight)) && uZ++;
              let nZ = aZ.caveType;
              null !== aZ.wallType && (zZ <= .9 || hZ <= .9) ? nZ = aZ.wallType : aZ.pitCeilingThickness > 0 && (uZ -= aZ.pitCeilingThickness, QZ.set(ZZ, fZ, aZ.ceilingType, GZ.b.FloorY, uZ), QZ.set(ZZ, fZ, aZ.ceilingType, GZ.b.CeilingY, uZ + aZ.pitCeilingThickness)), QZ.set(ZZ, fZ, nZ, GZ.b.FloorY, vZ), QZ.set(ZZ, fZ, nZ, GZ.b.CeilingY, uZ)
            }
          }
          generateAndSetRavineCaves(ZZ, fZ, QZ) {
            for (const sZ of this.ravineCaveMetadataForChunk) {
              const pZ = sZ.ravineCentre,
                yZ = sZ.ravineWidth,
                rZ = sZ.ravineLength,
                NZ = ZZ - pZ[0],
                gZ = fZ - pZ[1];
              if (NZ * NZ + gZ * gZ > sZ.reachDistanceSquared) continue;
              if (Math.abs(NZ * sZ.axisNormalX + gZ * sZ.axisNormalZ) > sZ.reachFromAxis) continue;
              const IZ = ZZ + sZ.ravineXZPerturbNoiseGenerator.getOctaves(ZZ, fZ),
                CZ = fZ + sZ.ravineXZPerturbNoiseGenerator.getOctaves(ZZ + 430, fZ - 330),
                KZ = (0, aZ.J)(pZ, IZ, CZ);
              if (KZ > rZ) continue;
              const vZ = [IZ, CZ],
                uZ = pZ,
                qZ = [pZ[0] + sZ.ravineDirection[0], pZ[1] + sZ.ravineDirection[1]],
                zZ = (0, aZ.y)(vZ, uZ, qZ),
                hZ = yZ * (1 - KZ / rZ);
              if (zZ > hZ) continue;
              const oZ = sZ.ravineYPerturbNoiseGenerator.getOctaves(ZZ, fZ);
              let nZ = sZ.ravineFloorY + oZ,
                JZ = sZ.ravineFloorY + sZ.ravineHeight + oZ;
              const cZ = 3,
                bZ = hZ - zZ;
              if (bZ < cZ) {
                const ZZ = 1 - bZ / cZ;
                nZ += sZ.ravineHeight * ZZ
              }
              nZ = Math.floor(nZ), JZ = Math.floor(JZ), JZ + 1 === this.heightmapVals.getOrGenerate(ZZ, fZ, GZ.d.GroundHeight) && JZ++, QZ.set(ZZ, fZ, sZ.caveType, GZ.b.FloorY, nZ), QZ.set(ZZ, fZ, sZ.caveType, GZ.b.CeilingY, JZ)
            }
          }
          generateAndSetSphereCaves(ZZ, fZ, QZ) {
            for (const aZ of this.sphereCaveMetadataForChunk) {
              const sZ = ZZ - aZ.sphereCentreX,
                pZ = fZ - aZ.sphereCentreZ;
              if (sZ * sZ + pZ * pZ > aZ.reachDistanceSquared) continue;
              const yZ = ZZ + aZ.sphereXZPerturbNoiseGenerator.getOctaves(ZZ, fZ),
                rZ = fZ + aZ.sphereXZPerturbNoiseGenerator.getOctaves(ZZ + 430, fZ - 330),
                NZ = aZ.sphereCentreX - yZ,
                gZ = aZ.sphereCentreZ - rZ,
                IZ = NZ * NZ + gZ * gZ;
              if (IZ > aZ.sphereRadiusSquared) continue;
              const CZ = Math.sqrt(aZ.sphereRadiusSquared - IZ),
                KZ = Math.floor(aZ.sphereCentreY - CZ);
              let vZ = Math.floor(aZ.sphereCentreY + CZ);
              vZ + 1 === this.heightmapVals.getOrGenerate(ZZ, fZ, GZ.d.GroundHeight) && vZ++, QZ.set(ZZ, fZ, aZ.caveType, GZ.b.FloorY, KZ), QZ.set(ZZ, fZ, aZ.caveType, GZ.b.CeilingY, vZ)
            }
          }
          removeCavesNearWater(ZZ, fZ, QZ) {
            const aZ = this.heightmapVals.getOrGenerate(ZZ, fZ, GZ.d.CavesAllowedBelowY);
            if (aZ !== pZ.n)
              for (let sZ = 0; sZ < this.numCaveTypes; sZ++) {
                if (QZ.get(ZZ, fZ, sZ, GZ.b.CeilingY) <= aZ) continue;
                QZ.get(ZZ, fZ, sZ, GZ.b.FloorY) <= aZ ? QZ.set(ZZ, fZ, sZ, GZ.b.CeilingY, aZ) : (QZ.set(ZZ, fZ, sZ, GZ.b.FloorY, pZ.p), QZ.set(ZZ, fZ, sZ, GZ.b.CeilingY, pZ.p))
              }
          }
        }
        JZ.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const cZ = new IZ.d("cave chunk metadata", 100, 6e4);
        class bZ {
          constructor(ZZ, fZ, QZ, GZ) {
            this.seed = ZZ, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = cZ.partition();
            let pZ = 0;
            const yZ = [],
              IZ = [];
            {
              const {
                spaghettiCaveMetadata: fZ,
                nextCaveType: QZ
              } = function(ZZ, fZ) {
                const QZ = {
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
                  sZ = [...[{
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
                  }].map((ZZ => ({
                    ...QZ,
                    ...ZZ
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
                  GZ = [];
                for (let pZ = 0; pZ < sZ.length; pZ++) {
                  const QZ = sZ[pZ];
                  let yZ = 0;
                  for (const ZZ of QZ.caveYPerturbNoiseParams) yZ += ZZ.amplitude;
                  for (let sZ = 0; sZ < QZ.count; sZ++) GZ.push({
                    caveType: fZ++,
                    caveEdgeNoiseGenerator: new aZ.i(QZ.caveEdgeNoiseParams, `${ZZ}CaveCutoff${pZ}${sZ}`),
                    caveHeightNoiseGenerator: new aZ.j(QZ.caveHeightNoiseParams, QZ.caveHeightNoiseThresholdParams, `${ZZ}Cave${pZ}${sZ}`),
                    caveHeightThreshold: qZ(QZ.caveHeightNoiseThresholdParams),
                    caveHeightMax: QZ.caveHeightMax,
                    caveHeightPercentageUpperBound: QZ.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new aZ.i(QZ.caveXZPerturbNoiseParams, `${ZZ}CaveHeightPerturb${pZ}${sZ}`),
                    caveYPerturbNoiseGenerator: new aZ.i(QZ.caveYPerturbNoiseParams, `${ZZ}CaveHeightNoise${pZ}${sZ}`),
                    caveCentreY: QZ.caveCentreYMin + yZ
                  })
                }
                return {
                  spaghettiCaveMetadata: GZ,
                  nextCaveType: fZ
                }
              }(ZZ, pZ);
              this.spaghettiCaveMetadata = fZ, pZ = QZ
            } {
              const {
                pitCaveMetadata: CZ,
                nextCaveType: KZ
              } = function(ZZ, fZ, QZ, GZ, pZ, yZ, IZ) {
                const CZ = [{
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
                    fillBlockId: (0, rZ.E)(GZ, QZ),
                    wallBlockIds: new NZ.e([{
                      value: QZ.Stone.id,
                      weight: 3
                    }, {
                      value: QZ["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: QZ.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  KZ = [];
                for (const rZ of CZ) {
                  let QZ = 0;
                  for (const ZZ of rZ.pitXZPerturbNoiseParams) QZ += ZZ.amplitude;
                  for (let GZ = 0; GZ < rZ.count; GZ++) {
                    const GZ = KZ.length,
                      CZ = new aZ.i(rZ.pitXZPerturbNoiseParams, `${ZZ}DistPitPerturb${GZ}`),
                      vZ = `${ZZ}PitGen${GZ}`,
                      uZ = new sZ.b("cavePit", rZ.numChunksBetweenPits, !0, !1, vZ, 100, fZ),
                      qZ = new gZ(fZ, uZ, rZ.pitMaxWidth + 2 * QZ, vZ);
                    console.assert(qZ.chunkSearchRadius <= rZ.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${qZ.chunkSearchRadius} ${rZ.numChunksBetweenPits/2}`);
                    const zZ = new NZ.k(rZ.pitMinWidth, rZ.pitMaxWidth),
                      hZ = new NZ.k(rZ.pitMinFloorY, rZ.pitMaxFloorY),
                      oZ = new NZ.k(rZ.pitMinHeight, rZ.pitMaxHeight),
                      nZ = new aZ.i(rZ.pitFloorYPerturbNoiseParams, `${ZZ}yPitPerturb${GZ}`);
                    let JZ = null;
                    null !== rZ.pitHeightPerturbNoiseParams && (JZ = new aZ.i(rZ.pitHeightPerturbNoiseParams, `${ZZ}heightPitPerturb${GZ}`));
                    const cZ = new aZ.i(rZ.pitMidpointNoiseParams, `${ZZ}edgesPitPerturb${GZ}`),
                      bZ = pZ++;
                    yZ[bZ] = rZ.fillBlockId;
                    let AZ = null;
                    null !== rZ.wallBlockIds && (AZ = pZ++, yZ[AZ] = rZ.wallBlockIds);
                    let WZ = null,
                      SZ = null;
                    null !== rZ.ceilingParams && (WZ = pZ++, SZ = new NZ.k(rZ.ceilingParams.minThickness, rZ.ceilingParams.maxThickness), yZ[WZ] = rZ.ceilingParams.blockIds), void 0 !== rZ.priority && (IZ[bZ] = rZ.priority, null !== AZ && (IZ[AZ] = rZ.priority), null !== WZ && (IZ[WZ] = rZ.priority)), KZ.push({
                      caveType: bZ,
                      wallType: AZ,
                      ceilingType: WZ,
                      pitCeilingThicknessDistribution: SZ,
                      pitPointGenerator: qZ,
                      pitXZPerturbNoiseGenerator: CZ,
                      pitWidthDistribution: zZ,
                      pitLengthDistribution: zZ,
                      pitFloorYDistribution: hZ,
                      pitHeightDistribution: oZ,
                      pitFloorYPerturbNoiseGenerator: nZ,
                      pitHeightPerturbNoiseGenerator: JZ,
                      pitMidpointYPerturbNoiseGenerator: cZ
                    })
                  }
                }
                return {
                  pitCaveMetadata: KZ,
                  nextCaveType: pZ
                }
              }(ZZ, fZ, QZ, GZ, pZ, yZ, IZ);
              this.pitCaveMetadata = CZ, pZ = KZ
            } {
              const {
                ravineCaveMetadata: QZ,
                nextCaveType: GZ
              } = function(ZZ, fZ, QZ) {
                const GZ = {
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
                  pZ = [];
                for (let yZ = 0; yZ < GZ.count; yZ++) {
                  const rZ = GZ,
                    IZ = new aZ.i(rZ.ravineXZPerturbNoiseParams, `${ZZ}DistRavPerturb${yZ}`);
                  let CZ = 0;
                  for (const ZZ of rZ.ravineXZPerturbNoiseParams) CZ += ZZ.amplitude;
                  const KZ = new aZ.i(rZ.ravineYPerturbNoiseParams, `${ZZ}yRavinePerturb${yZ}`),
                    vZ = `${ZZ}RavineGen${yZ}`,
                    uZ = new sZ.b("caveRav", rZ.numChunksBetweenRavines, !0, !1, vZ, 100, fZ),
                    qZ = new gZ(fZ, uZ, Math.max(rZ.ravineMaxLength, rZ.ravineMaxWidth) + 2 * CZ, vZ);
                  console.assert(qZ.chunkSearchRadius <= rZ.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${qZ.chunkSearchRadius} ${rZ.numChunksBetweenRavines/2}`);
                  const zZ = new NZ.k(rZ.ravineMinWidth, rZ.ravineMaxWidth),
                    hZ = new NZ.k(rZ.ravineMinLength, rZ.ravineMaxLength),
                    oZ = new NZ.k(rZ.ravineMinFloorY, rZ.ravineMaxFloorY, !0),
                    nZ = new NZ.k(rZ.ravineMinHeight, rZ.ravineMaxHeight),
                    JZ = new NZ.o(-1, 1);
                  pZ.push({
                    caveType: QZ++,
                    ravinePointGenerator: qZ,
                    ravineXZPerturbNoiseGenerator: IZ,
                    ravineYPerturbNoiseGenerator: KZ,
                    ravineWidthDistribution: zZ,
                    ravineLengthDistribution: hZ,
                    ravineFloorYDistribution: oZ,
                    ravineHeightDistribution: nZ,
                    ravineXZDirectionDistribution: JZ
                  })
                }
                return {
                  ravineCaveMetadata: pZ,
                  nextCaveType: QZ
                }
              }(ZZ, fZ, pZ);
              this.ravineCaveMetadata = QZ, pZ = GZ
            } {
              const {
                sphereCaveMetadata: QZ,
                nextCaveType: GZ
              } = function(ZZ, fZ, QZ) {
                const GZ = {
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
                  pZ = [];
                for (let yZ = 0; yZ < GZ.count; yZ++) {
                  const rZ = GZ,
                    IZ = new aZ.i(rZ.sphereXZPerturbNoiseParams, `${ZZ}DistSpherePerturb${yZ}`);
                  let CZ = 0;
                  for (const ZZ of rZ.sphereXZPerturbNoiseParams) CZ += ZZ.amplitude;
                  const KZ = `${ZZ}SphereGen${yZ}`,
                    vZ = new sZ.b("caveSph", rZ.numChunksBetweenSpheres, !0, !1, KZ, 100, fZ),
                    uZ = new gZ(fZ, vZ, 2 * (rZ.sphereMaxRadius + CZ), KZ);
                  console.assert(uZ.chunkSearchRadius <= rZ.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${uZ.chunkSearchRadius} ${rZ.numChunksBetweenSpheres/2}`);
                  const qZ = new NZ.k(rZ.sphereMinRadius, rZ.sphereMaxRadius, !0),
                    zZ = new NZ.k(rZ.sphereMinCentreY, rZ.sphereMaxCentreY);
                  pZ.push({
                    caveType: QZ,
                    spherePointGenerator: uZ,
                    sphereXZPerturbNoiseGenerator: IZ,
                    sphereRadiusDistribution: qZ,
                    sphereCentreYDistribution: zZ
                  })
                }
                return {
                  sphereCaveMetadata: pZ,
                  nextCaveType: QZ
                }
              }(ZZ, fZ, pZ);
              this.sphereCaveMetadata = QZ, pZ = GZ
            }
            this.numCaveTypes = pZ;
            for (let aZ = 0; aZ < this.numCaveTypes; aZ++) void 0 === yZ[aZ] && (yZ[aZ] = 0), void 0 === IZ[aZ] && (IZ[aZ] = 0);
            this.caveTypeToBlockId = yZ, this.caveTypePrioritization = IZ.map(((ZZ, fZ) => ({
              caveType: fZ,
              priority: ZZ
            }))).sort(((ZZ, fZ) => ZZ.priority - fZ.priority)).map((ZZ => {
              let {
                caveType: fZ
              } = ZZ;
              return fZ
            }))
          }
          getOrCreateCaveGeneratorForChunk(ZZ, fZ, QZ) {
            const aZ = this.getOrBuildCaveMetadataForChunk(ZZ, fZ);
            return new JZ(QZ, aZ.spaghettiCaveMetadataForChunk, aZ.pitCaveMetadataForChunk, aZ.ravineCaveMetadataForChunk, aZ.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(ZZ, fZ) {
            const QZ = this.perChunkCache.get(ZZ, fZ);
            if (!(0, rZ.I)(QZ)) return QZ;
            const aZ = [(0, rZ.y)(ZZ), (0, rZ.y)(fZ)],
              sZ = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(aZ),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(aZ),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(aZ)
              };
            return this.perChunkCache.set(ZZ, fZ, sZ), sZ
          }
          buildPitCaveMetadataForChunk(ZZ) {
            const fZ = [];
            for (let sZ = 0; sZ < this.pitCaveMetadata.length; sZ++) {
              const GZ = this.pitCaveMetadata[sZ],
                pZ = GZ.pitPointGenerator.getSurroundingFeatures(ZZ[0], ZZ[1]);
              for (const ZZ of pZ) {
                var QZ, aZ;
                const pZ = ZZ[0],
                  yZ = ZZ[1],
                  rZ = new NZ.g(`pit${pZ}|${yZ}|${sZ}${this.seed}`),
                  gZ = GZ.pitWidthDistribution.sample(rZ) >> 1,
                  IZ = GZ.pitLengthDistribution.sample(rZ) >> 1,
                  CZ = pZ - gZ,
                  KZ = pZ + gZ,
                  vZ = yZ - IZ,
                  uZ = yZ + IZ,
                  qZ = GZ.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  zZ = GZ.pitFloorYDistribution.sample(rZ),
                  hZ = GZ.pitHeightDistribution.sample(rZ),
                  oZ = null !== (QZ = null === (aZ = GZ.pitCeilingThicknessDistribution) || void 0 === aZ ? void 0 : aZ.sample(rZ)) && void 0 !== QZ ? QZ : 0;
                fZ.push({
                  caveType: GZ.caveType,
                  wallType: GZ.wallType,
                  ceilingType: GZ.ceilingType,
                  pitCeilingThickness: oZ,
                  pitMinX: CZ,
                  pitMaxX: KZ,
                  pitMinZ: vZ,
                  pitMaxZ: uZ,
                  reachMinX: CZ - qZ,
                  reachMaxX: KZ + qZ,
                  reachMinZ: vZ - qZ,
                  reachMaxZ: uZ + qZ,
                  pitFloorY: zZ,
                  pitHeight: hZ,
                  pitXZPerturbNoiseGenerator: GZ.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: GZ.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: GZ.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: GZ.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return fZ
          }
          buildRavineCaveMetadataForChunk(ZZ) {
            const fZ = [];
            for (let QZ = 0; QZ < this.ravineCaveMetadata.length; QZ++) {
              const sZ = this.ravineCaveMetadata[QZ],
                GZ = sZ.ravinePointGenerator.getSurroundingFeatures(ZZ[0], ZZ[1]);
              for (const ZZ of GZ) {
                const GZ = ZZ[0],
                  pZ = ZZ[1],
                  yZ = new NZ.g(`rav${GZ}|${pZ}|${QZ}${this.seed}`),
                  rZ = sZ.ravineWidthDistribution.sample(yZ),
                  gZ = sZ.ravineLengthDistribution.sample(yZ),
                  IZ = sZ.ravineFloorYDistribution.sample(yZ),
                  CZ = sZ.ravineHeightDistribution.sample(yZ),
                  KZ = [sZ.ravineXZDirectionDistribution.sample(yZ), sZ.ravineXZDirectionDistribution.sample(yZ)];
                (0, aZ.G)(KZ);
                const vZ = Math.SQRT2 * sZ.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  uZ = gZ + vZ,
                  qZ = Math.hypot(KZ[0], KZ[1]);
                fZ.push({
                  caveType: sZ.caveType,
                  ravineCentre: ZZ,
                  ravineWidth: rZ,
                  ravineLength: gZ,
                  ravineFloorY: IZ,
                  ravineHeight: CZ,
                  ravineDirection: KZ,
                  reachDistanceSquared: uZ * uZ,
                  axisNormalX: -KZ[1] / qZ,
                  axisNormalZ: KZ[0] / qZ,
                  reachFromAxis: Math.max(rZ, 0) + vZ,
                  ravineXZPerturbNoiseGenerator: sZ.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: sZ.ravineYPerturbNoiseGenerator
                })
              }
            }
            return fZ
          }
          buildSphereCaveMetadataForChunk(ZZ) {
            const fZ = [];
            for (let QZ = 0; QZ < this.sphereCaveMetadata.length; QZ++) {
              const aZ = this.sphereCaveMetadata[QZ],
                sZ = aZ.spherePointGenerator.getSurroundingFeatures(ZZ[0], ZZ[1]);
              for (const ZZ of sZ) {
                const sZ = ZZ[0],
                  GZ = ZZ[1],
                  pZ = new NZ.g(`sph${sZ}|${GZ}|${QZ}${this.seed}`),
                  yZ = aZ.sphereRadiusDistribution.sample(pZ),
                  rZ = yZ * yZ,
                  gZ = aZ.sphereCentreYDistribution.sample(pZ),
                  IZ = yZ + Math.SQRT2 * aZ.sphereXZPerturbNoiseGenerator.maxMagnitude();
                fZ.push({
                  caveType: aZ.caveType,
                  sphereRadiusSquared: rZ,
                  sphereCentreX: sZ,
                  sphereCentreY: gZ,
                  sphereCentreZ: GZ,
                  reachDistanceSquared: IZ * IZ,
                  sphereXZPerturbNoiseGenerator: aZ.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return fZ
          }
        }
        var AZ = QZ(444),
          WZ = QZ(66910);
        class SZ {
          constructor(ZZ) {
            this.itemMetadata = ZZ
          }
          getPossibleEnchantmentsForItem(ZZ) {
            var fZ, QZ;
            if (!Object.hasOwn(this.itemMetadata, ZZ)) return [];
            const aZ = this.itemMetadata[ZZ].name;
            return null !== (fZ = null !== (QZ = LZ[aZ]) && void 0 !== QZ ? QZ : LZ[aZ.slice(aZ.lastIndexOf(" ") + 1)]) && void 0 !== fZ ? fZ : []
          }
          chooseRandomEnchantmentAttributes(ZZ, fZ, QZ, aZ) {
            const sZ = [...QZ],
              GZ = {
                enchantments: {},
                enchantmentTier: fZ,
                id: aZ
              },
              pZ = eZ[fZ];
            for (let rZ = 0; rZ < pZ; rZ++) {
              var yZ;
              if (0 === sZ.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: fZ
              } = GZ, QZ = sZ[Math.floor(ZZ.next() * sZ.length)];
              fZ[QZ] = (null !== (yZ = fZ[QZ]) && void 0 !== yZ ? yZ : 0) + 1, fZ[QZ] >= MZ && sZ.splice(sZ.indexOf(QZ), 1)
            }
            return GZ
          }
        }
        const LZ = {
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
          eZ = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          MZ = 3;
        const XZ = [0, 90, 180, 270],
          dZ = /^(meta\|rot\d)\|([lrud]+)$/,
          EZ = "nesw",
          tZ = /^meta\|([nesw]*)\|?(Stacked)?$/,
          iZ = ["nx", "px", "ny", "py", "nz", "pz"],
          HZ = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          PZ = /^meta\|conn\|([a-z_]+)$/;

        function UZ(ZZ, fZ, QZ) {
          const aZ = new Set(ZZ.split("_").map((ZZ => {
            const [aZ, sZ, GZ] = HZ[iZ.indexOf(ZZ)];
            let [pZ, yZ] = [aZ, GZ];
            QZ && ([pZ, yZ] = [yZ, pZ]);
            for (let QZ = 0; QZ < fZ; QZ++)[pZ, yZ] = [-yZ, pZ];
            return HZ.findIndex((ZZ => ZZ[0] === pZ && ZZ[1] === sZ && ZZ[2] === yZ))
          })));
          return iZ.filter(((ZZ, fZ) => aZ.has(fZ))).join("_")
        }
        const kZ = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          VZ = /(?:^| )Glass Pane$/,
          DZ = /^Patterned .+ Glass Pane$/,
          YZ = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          OZ = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          FZ = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function TZ(ZZ) {
          const fZ = ZZ.split("_").filter((ZZ => !ZZ.endsWith("y")));
          return 2 !== fZ.length ? void 0 : fZ[0][0] === fZ[1][0] ? "z" : "x"
        }
        const RZ = function(ZZ) {
          const fZ = new WeakMap;
          return (QZ, aZ) => {
            let sZ = fZ.get(QZ);
            return void 0 === sZ && (sZ = ZZ(QZ, aZ), fZ.set(QZ, sZ)), sZ
          }
        }((ZZ => new mZ(ZZ)));
        class mZ {
          constructor(ZZ) {
            this.blockMetadata = ZZ, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const fZ = new Set(Object.keys(ZZ).map((fZ => ZZ[fZ].id)));
            fZ.add(0), this.maxBlockId = Math.max(...fZ)
          }
          static
          for (ZZ) {
            return RZ(ZZ)
          }
          getBlockIdMapping(ZZ, fZ) {
            const QZ = this.getBlockIdMappingKey(ZZ, fZ);
            let aZ = this.blockIdMappings.get(QZ);
            return void 0 === aZ && XZ.includes(ZZ) && (aZ = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ZZ, fZ), this.blockIdMappings.set(QZ, aZ)), aZ
          }
          turnBlockId(ZZ, fZ, QZ) {
            return this.mapBlockId(this.blockMetadata[ZZ], fZ, this.getRotationMapping(fZ, QZ), QZ)
          }
          getBlockIdMappingKey(ZZ, fZ) {
            return `r${ZZ}|m${Number(fZ)}`
          }
          createBlockIdMapping(ZZ, fZ, QZ, aZ) {
            const sZ = new Uint16Array(fZ + 1),
              GZ = this.getRotationMapping(QZ, aZ);
            for (const pZ in ZZ) {
              const fZ = ZZ[pZ];
              sZ[fZ.id] = this.mapBlockId(fZ, QZ, GZ, aZ)
            }
            return sZ
          }
          getRotationMapping(ZZ, fZ) {
            const QZ = Math.round(ZZ / 90),
              aZ = new Uint8Array(4);
            for (let sZ = 0; sZ < 4; sZ++) aZ[sZ] = (4 + sZ - QZ) % 4;
            if (fZ) {
              let ZZ = aZ[0];
              aZ[0] = aZ[1], aZ[1] = ZZ, ZZ = aZ[2], aZ[2] = aZ[3], aZ[3] = ZZ
            }
            return aZ
          }
          mapBlockId(ZZ, fZ, QZ, aZ) {
            var sZ, GZ, pZ, yZ;
            const {
              blockMetadata: rZ
            } = this, NZ = Math.round(fZ / 90), {
              id: gZ,
              meta: IZ
            } = ZZ, {
              rot: CZ,
              rootName: KZ,
              metaStr: vZ
            } = IZ;
            let uZ;
            const [, qZ, zZ] = null !== (sZ = tZ.exec(vZ)) && void 0 !== sZ ? sZ : [], hZ = !0 === (null === (GZ = rZ[KZ]) || void 0 === GZ ? void 0 : GZ.connectedTexture) ? null === (pZ = PZ.exec(vZ)) || void 0 === pZ ? void 0 : pZ[1] : void 0, oZ = !0 === (null === (yZ = rZ[KZ]) || void 0 === yZ ? void 0 : yZ.connectedTexture) ? kZ.exec(vZ) : null;
            if (null !== oZ) {
              var nZ, JZ, cZ;
              const [, ZZ, sZ] = oZ, GZ = `${KZ}|${ZZ}`, pZ = rZ[KZ], yZ = null !== (nZ = rZ[GZ]) && void 0 !== nZ ? nZ : pZ.rootMetaDesc === GZ ? pZ : void 0, IZ = void 0 === yZ ? void 0 : rZ[this.mapBlockId(yZ, fZ, QZ, aZ)], CZ = null === IZ || void 0 === IZ ? void 0 : IZ.name;
              uZ = null !== (JZ = null === (cZ = rZ[`${void 0===CZ||CZ.includes("|meta|")?CZ:`${CZ}|meta|rot1`}|conn|${UZ(sZ,NZ,aZ)}`]) || void 0 === cZ ? void 0 : cZ.id) && void 0 !== JZ ? JZ : gZ
            } else if (VZ.test(KZ)) {
              var bZ, AZ;
              uZ = null !== (bZ = null === (AZ = rZ[function(ZZ, fZ, QZ, aZ) {
                var sZ, GZ;
                const pZ = ZZ => (Number(aZ) + QZ) % 2 === 0 ? ZZ : "x" === ZZ ? "z" : "x",
                  [, yZ, rZ] = null !== (sZ = OZ.exec(fZ)) && void 0 !== sZ ? sZ : [];
                if (void 0 !== yZ) {
                  const fZ = UZ(yZ, QZ, aZ),
                    sZ = null !== rZ && void 0 !== rZ ? rZ : TZ(yZ),
                    GZ = sZ && pZ(sZ);
                  return `${ZZ}|meta|arms|${fZ}${GZ===TZ(fZ)?"":`|${GZ}`}`
                }
                const [, NZ = "z", gZ] = null !== (GZ = YZ.exec(fZ)) && void 0 !== GZ ? GZ : [], IZ = pZ(NZ);
                if (DZ.test(ZZ)) return "z" === IZ ? ZZ : `${ZZ}|meta|x`;
                const CZ = null !== gZ && void 0 !== gZ ? gZ : FZ[NZ],
                  KZ = "none" === CZ ? "" : UZ(CZ, QZ, aZ);
                return "z" === IZ && KZ === FZ.z ? ZZ : `${ZZ}|meta|${IZ}|${""===KZ?"none":KZ}`
              }(KZ, vZ, NZ, aZ)]) || void 0 === AZ ? void 0 : AZ.id) && void 0 !== bZ ? bZ : gZ
            } else if (void 0 !== hZ) {
              var WZ, SZ;
              uZ = null !== (WZ = null === (SZ = rZ[`${KZ}|meta|conn|${UZ(hZ,NZ,aZ)}`]) || void 0 === SZ ? void 0 : SZ.id) && void 0 !== WZ ? WZ : gZ
            } else if (void 0 !== qZ) {
              var LZ, eZ;
              uZ = null !== (LZ = null === (eZ = rZ[`${KZ}|meta|${[EZ.split("").filter(((ZZ,fZ)=>qZ.split("").some((ZZ=>{const QZ=EZ.indexOf(ZZ);return((aZ?3-QZ:QZ)+NZ)%4===fZ})))).join(""),zZ].filter(Boolean).join("|")}`]) || void 0 === eZ ? void 0 : eZ.id) && void 0 !== LZ ? LZ : gZ
            } else if (null === CZ) uZ = gZ;
            else {
              var MZ, XZ, iZ;
              const ZZ = QZ[CZ - 1] + 1;
              let fZ = vZ.replace(`rot${CZ}`, `rot${ZZ}`);
              aZ && IZ.stairsCorner && (fZ = fZ.replace(/(Left|Right)$/, (ZZ => "Left" === ZZ ? "Right" : "Left"))), aZ && "Chest" === KZ && (fZ = fZ.replace(/\|(left|right)$/, ((ZZ, fZ) => "left" === fZ ? "|right" : "|left"))), aZ && "door" === (null === (MZ = rZ[KZ]) || void 0 === MZ ? void 0 : MZ.model) && (fZ = fZ.endsWith("|right") ? fZ.slice(0, -6) : `${fZ}|right`);
              const sZ = dZ.exec(fZ);
              if (aZ && null !== sZ) {
                const ZZ = "lrud".split("").filter((ZZ => sZ[2].includes("l" === ZZ ? "r" : "r" === ZZ ? "l" : ZZ)));
                fZ = `${sZ[1]}|${ZZ.join("")}`
              }
              const GZ = `${KZ}|${fZ}`;
              if (uZ = null !== (XZ = null === (iZ = rZ[GZ]) || void 0 === iZ ? void 0 : iZ.id) && void 0 !== XZ ? XZ : null, null === uZ) {
                const ZZ = rZ[KZ];
                uZ = ZZ.rootMetaDesc === GZ ? ZZ.id : gZ
              }
            }
            return uZ
          }
        }
        var lZ = QZ(66852),
          xZ = QZ.n(lZ);
        let wZ = (ZZ, fZ, QZ) => {
            let aZ = (2 << Math.log(ZZ.length - 1) / Math.LN2) - 1,
              sZ = -~(1.6 * aZ * fZ / ZZ.length);
            return function() {
              let GZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fZ,
                pZ = "";
              for (;;) {
                let fZ = QZ(sZ),
                  yZ = 0 | sZ;
                for (; yZ--;)
                  if (pZ += ZZ[fZ[yZ] & aZ] || "", pZ.length === GZ) return pZ
              }
            }
          },
          jZ = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var BZ = QZ(66902),
          Zf = QZ(66918),
          ff = QZ(66989),
          Qf = QZ(66875);
        let af = null;
        class sf {
          constructor(ZZ, fZ, QZ, GZ, pZ, yZ, rZ, NZ) {
            this.biomeSelector = ZZ, this.noWaterHeightmapGenerator = fZ, this.hydrology = QZ, this.lakeRadiusNoiseModifier = GZ, this.seed = pZ, this.needOutsideWaterDist = rZ, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, af || (af = new IZ.d("scattered lakes", NZ ? 4e3 : 500, 6e4)), this.lakes = af.partition(), this.pointGenerator = new sZ.b("oasisLake", this.distApart, !1, !0, `${pZ}oasisLake`, 6, yZ), this.lakeRadiusNoiseAmplitude = (0, aZ.D)(GZ)
          }
          getWaterGenInfo(ZZ, fZ, QZ) {
            const sZ = this.maxRadius + QZ,
              GZ = sZ * sZ;
            let pZ, yZ = null,
              rZ = 0,
              NZ = 0,
              gZ = 1e4;
            for (const IZ of this.pointGenerator.getPointsAroundPoint(ZZ, fZ)) {
              if ((0, aZ.L)(IZ, ZZ, fZ) > GZ) continue;
              const QZ = this.getLakeAtOrigin(IZ);
              if (null === QZ) continue;
              void 0 === pZ && (pZ = this.lakeRadiusNoiseModifier.getOctaves(ZZ, fZ) + this.lakeRadiusNoiseAmplitude);
              const sZ = (0, aZ.J)(QZ.origin, ZZ, fZ),
                CZ = pZ * (QZ.radius / this.maxRadius),
                KZ = QZ.radius - CZ,
                vZ = sZ - KZ;
              vZ >= gZ || (gZ = vZ, yZ = QZ, rZ = sZ, NZ = KZ)
            }
            return null === yZ ? null : {
              distFromWater: rZ,
              waterRadius: NZ,
              waterHeight: yZ.waterHeight,
              waterbedHeight: yZ.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(ZZ) {
            const fZ = this.lakes.get(ZZ[0], ZZ[1]);
            if (!(0, rZ.I)(fZ)) return fZ.lake;
            const QZ = this.buildLake(ZZ);
            return this.lakes.set(ZZ[0], ZZ[1], {
              lake: QZ
            }), QZ
          }
          buildLake(ZZ) {
            const fZ = this.biomeSelector.generate(ZZ[0], ZZ[1]);
            if (!fZ[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: QZ,
              maxRadius: aZ,
              minGapFromHydrologyWater: sZ
            } = this, GZ = new NZ.g(`${ZZ[0]}|${ZZ[1]}${this.seed}oasisLake`), pZ = this.hydrology.getHydrologyWaterGenInfo(ZZ[0], ZZ[1]), yZ = Math.floor(pZ.distFromWater - pZ.waterRadius - sZ);
            if (yZ < QZ) return null;
            const rZ = Math.min(QZ + Math.floor(GZ.next() * (aZ - QZ + 1)), yZ),
              gZ = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(ZZ[0], ZZ[1], fZ) - 7);
            return {
              origin: [ZZ[0], ZZ[1]],
              radius: rZ,
              waterHeight: gZ,
              bedHeight: Math.floor(gZ - (4 + .35 * rZ))
            }
          }
        }
        class Gf {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let pf = null;
        class yf {
          constructor(ZZ, fZ, QZ, sZ, GZ, pZ, yZ, rZ) {
            this.biomeSelector = ZZ, this.noWaterHeightmapGenerator = fZ, this.needOutsideWaterBodyDist = pZ, this.Oa = rZ, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, pf || (pf = new IZ.d("water cells", yZ ? 800 : 60, 6e4)), this.waterBodyInfos = pf.partition();
            const NZ = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + pZ + GZ;
            this.cellCenterMaxOffset = this.gridSize / 2 - NZ, this.seed = QZ, this.lakeRadiusNoiseModifier = new aZ.i([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${QZ}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, aZ.D)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new sf(ZZ, fZ, this, this.lakeRadiusNoiseModifier, QZ, sZ, pZ, yZ)
          }
          getInfoNeededForWaterGen(ZZ, fZ) {
            let QZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.Oa) return Nf(this.needOutsideWaterBodyDist);
            const aZ = this.getHydrologyWaterGenInfo(ZZ, fZ);
            if (!QZ) return aZ;
            const sZ = this.scatteredLakes.getWaterGenInfo(ZZ, fZ, this.needOutsideWaterBodyDist);
            return null === sZ || rf(aZ) <= rf(sZ) ? aZ : sZ
          }
          columnMayHaveScatteredLakes(ZZ, fZ, QZ) {
            for (const {
                biome: aZ
              }
              of ZZ)
              if (aZ.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(fZ, QZ)
          }
          getDistToScatteredLakeEdge(ZZ, fZ, QZ) {
            const aZ = this.scatteredLakes.getWaterGenInfo(ZZ, fZ, QZ);
            return null === aZ ? 1e4 : rf(aZ)
          }
          getHydrologyWaterGenInfo(ZZ, fZ) {
            const QZ = [ZZ, fZ],
              sZ = this.getWaterInfo(ZZ, fZ, !0);
            let GZ = 1e4,
              pZ = 0,
              yZ = 0,
              rZ = 0,
              NZ = 0,
              gZ = 0,
              IZ = 0;
            if (sZ.downhill) {
              const {
                lg: ZZ,
                fracAlong: fZ,
                lineSegmentLength: CZ
              } = (0, aZ.A)(QZ, sZ.origin, sZ.downhill.origin);
              pZ = Math.floor(ZZ);
              let KZ = sZ.incomingFlux;
              if (KZ += fZ * sZ.selfFlux, rZ = Math.min(1, KZ / this.maxRiverSettings.atFlux), yZ = Math.max(1, Math.ceil(rZ * this.maxRiverSettings.width)), GZ = pZ - yZ / 2, gZ = sZ.originNoWaterHeight + -3, sZ.downhill.lakeInfo.hasLake) {
                IZ = sZ.downhill.lakeInfo.lakeWaterHeight;
                const ZZ = CZ - sZ.downhill.lakeInfo.lakeRadius,
                  QZ = CZ * fZ;
                NZ = Math.min(1, QZ / ZZ)
              } else IZ = sZ.downhill.originNoWaterHeight + -3, NZ = fZ
            }
            for (const CZ of sZ.uphills) {
              const {
                lg: ZZ,
                fracAlong: fZ,
                lineSegmentLength: KZ
              } = (0, aZ.A)(QZ, CZ.origin, sZ.origin), vZ = Math.floor(ZZ);
              let uZ = CZ.incomingFlux;
              uZ += fZ * CZ.selfFlux;
              const qZ = Math.min(1, uZ / this.maxRiverSettings.atFlux),
                zZ = Math.max(1, Math.ceil(qZ * this.maxRiverSettings.width)),
                hZ = vZ - zZ / 2;
              if (hZ < GZ)
                if (GZ = hZ, pZ = vZ, rZ = qZ, yZ = zZ, gZ = CZ.originNoWaterHeight + -3, sZ.lakeInfo.hasLake) {
                  IZ = sZ.lakeInfo.lakeWaterHeight;
                  const ZZ = KZ - sZ.lakeInfo.lakeRadius,
                    QZ = KZ * fZ;
                  NZ = Math.min(1, QZ / ZZ)
                } else IZ = sZ.originNoWaterHeight + -3, NZ = fZ
            }
            if (1e4 !== GZ) {
              let QZ = 1e4,
                CZ = 0;
              if (sZ.lakeInfo.hasLake) {
                const GZ = sZ.lakeInfo;
                let pZ = this.lakeRadiusNoiseModifier.getOctaves(ZZ, fZ);
                pZ += this.lakeRadiusNoiseAmplitude;
                pZ *= GZ.lakeRadius / this.lakeSettings.maxRadius, CZ = GZ.lakeRadius - pZ, QZ = (0, aZ.J)(sZ.origin, ZZ, fZ) - CZ
              }
              const KZ = Math.floor(IZ + (gZ - IZ) * (1 - NZ)),
                vZ = KZ - (Math.ceil(10 * rZ) + 2);
              if (GZ < QZ) {
                return {
                  distFromWater: pZ,
                  waterRadius: (yZ + this.widthOffset) / 2,
                  waterHeight: KZ,
                  waterbedHeight: vZ,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const QZ = (0, aZ.J)(sZ.origin, ZZ, fZ),
                  GZ = sZ.lakeInfo;
                return {
                  distFromWater: QZ,
                  waterRadius: CZ,
                  waterHeight: GZ.lakeWaterHeight,
                  waterbedHeight: GZ.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return Nf(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(ZZ, fZ, QZ) {
            const aZ = Math.floor(ZZ / this.gridSize),
              sZ = Math.floor(fZ / this.gridSize),
              GZ = this.getCellInfo(aZ, sZ);
            if (GZ.uphills || this.fillInUphillInfo(aZ, sZ, GZ), GZ.downhill || GZ.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(GZ), GZ.lakeInfo.lakeCreationHasBeenAttempted = !0), QZ && GZ.downhill) {
              const ZZ = this.getWaterInfo(GZ.downhill.origin[0], GZ.downhill.origin[1], !1);
              GZ.downhill.lakeInfo = ZZ.lakeInfo
            }
            return GZ
          }
          getCellInfo(ZZ, fZ) {
            if (ZZ === this.lastReadInfo.cellX && fZ === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const QZ = this.waterBodyInfos.get(ZZ, fZ);
            if (!(0, rZ.I)(QZ)) return this.lastReadInfo.cellX = ZZ, this.lastReadInfo.cellZ = fZ, this.lastReadInfo.info = QZ, QZ;
            const aZ = this.getCellOrigin(ZZ, fZ),
              sZ = this.biomeSelector.generate(aZ[0], aZ[1]),
              GZ = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(aZ[0], aZ[1], sZ),
              pZ = {
                origin: aZ,
                originNoWaterHeight: GZ,
                downhill: this.getDownhillFromCell(ZZ, fZ, GZ),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(aZ[0], aZ[1]),
                lakeInfo: new Gf
              };
            return this.lastReadInfo.cellX = ZZ, this.lastReadInfo.cellZ = fZ, this.lastReadInfo.info = pZ, this.waterBodyInfos.set(ZZ, fZ, pZ), pZ
          }
          fillInUphillInfo(ZZ, fZ, QZ) {
            const aZ = this.getUphillsFromCell(ZZ, fZ);
            let sZ = 0;
            for (const {
                incomingFlux: GZ,
                selfFlux: pZ
              }
              of aZ) sZ += GZ + pZ;
            QZ.uphills = aZ, QZ.incomingFlux = sZ
          }
          getUphillsFromCell(ZZ, fZ) {
            const QZ = [];
            for (let GZ = -1; GZ <= 1; GZ++)
              for (let pZ = -1; pZ <= 1; pZ++) {
                var aZ, sZ;
                const yZ = ZZ + GZ,
                  rZ = fZ + pZ,
                  NZ = Math.abs(GZ) + Math.abs(pZ);
                if (2 === NZ || 0 === NZ) continue;
                const gZ = this.getCellInfo(yZ, rZ);
                (null === (aZ = gZ.downhill) || void 0 === aZ ? void 0 : aZ.cell[0]) === ZZ && (null === (sZ = gZ.downhill) || void 0 === sZ ? void 0 : sZ.cell[1]) === fZ && (gZ.uphills || this.fillInUphillInfo(yZ, rZ, gZ), QZ.push({
                  incomingFlux: gZ.incomingFlux,
                  selfFlux: gZ.selfFlux,
                  origin: gZ.origin,
                  originNoWaterHeight: gZ.originNoWaterHeight
                }))
              }
            return QZ
          }
          getDownhillFromCell(ZZ, fZ, QZ) {
            const aZ = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new Gf
            };
            let sZ = -1;
            for (let GZ = -1; GZ <= 1; GZ++)
              for (let pZ = -1; pZ <= 1; pZ++) {
                const yZ = ZZ + GZ,
                  rZ = fZ + pZ,
                  NZ = Math.abs(GZ) + Math.abs(pZ);
                if (2 === NZ || 0 === NZ) continue;
                const gZ = this.getCellOrigin(yZ, rZ),
                  IZ = this.biomeSelector.generate(gZ[0], gZ[1]),
                  CZ = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(gZ[0], gZ[1], IZ),
                  KZ = QZ - CZ;
                KZ > 0 && KZ > sZ && (sZ = KZ, aZ.cell[0] = yZ, aZ.cell[1] = rZ, aZ.origin = gZ, aZ.originNoWaterHeight = CZ)
              }
            return -1 !== sZ ? aZ : null
          }
          getCellOrigin(ZZ, fZ) {
            const QZ = ZZ * this.gridSize + this.gridSize / 2,
              aZ = fZ * this.gridSize + this.gridSize / 2,
              sZ = new NZ.g(`${ZZ}${fZ}${this.seed}riverCell`);
            return [QZ + Math.floor(sZ.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), aZ + Math.floor(sZ.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(ZZ) {
            const fZ = ZZ.lakeInfo,
              QZ = ZZ.incomingFlux + ZZ.selfFlux;
            if (QZ < this.lakeSettings.noLakeFluxCutoff) return;
            fZ.hasLake = !0;
            const aZ = QZ / this.lakeSettings.maxRadiusAtFlux,
              sZ = this.lakeSettings.minRadius + Math.ceil(aZ * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            fZ.lakeRadius = sZ, fZ.lakeWaterHeight = Math.floor(ZZ.originNoWaterHeight - 7);
            const GZ = 4 + .35 * sZ;
            fZ.lakeBedHeight = Math.floor(fZ.lakeWaterHeight - GZ)
          }
          getRainfall(ZZ, fZ) {
            return 100
          }
        }

        function rf(ZZ) {
          let {
            distFromWater: fZ,
            waterRadius: QZ
          } = ZZ;
          return fZ - QZ
        }

        function Nf(ZZ) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: ZZ
          }
        }

        function gf(ZZ) {
          return "number" === typeof ZZ ? ZZ : null
        }

        function If(ZZ) {
          for (const fZ in ZZ)
            if (null === gf(ZZ[fZ])) return null;
          return ZZ
        }

        function Cf(ZZ) {
          if (!(ZZ instanceof aZ.i) || ZZ.getOctaves !== aZ.i.prototype.getOctaves) return null;
          const fZ = [],
            QZ = [],
            sZ = [],
            GZ = ZZ.customOctaves;
          for (let aZ = 0; aZ < GZ.length; aZ++) {
            const pZ = gf(GZ[aZ].amplitude),
              yZ = gf(GZ[aZ].frequency);
            if (null === pZ || null === yZ) return null;
            fZ.push(`${ZZ.seed}${aZ}`), QZ.push(pZ), sZ.push(yZ)
          }
          return {
            seeds: fZ,
            amplitudes: QZ,
            frequencies: sZ
          }
        }

        function Kf(ZZ) {
          if (ZZ.constructor !== sZ.b || ZZ.useJitteredGrid || null !== ZZ.variableDensitySettings || !ZZ.useKthClosestPoint || "string" !== typeof ZZ.seed) return null;
          const fZ = gf(ZZ.gridSize - (ZZ.customCellGap || ZZ.minDist)),
            QZ = gf(ZZ.gridSize),
            aZ = gf(ZZ.minDist);
          return null === fZ || null === QZ || null === aZ ? null : {
            seed: ZZ.seed,
            gridSize: QZ,
            minDistance: aZ,
            shapeSize: fZ
          }
        }

        function vf(ZZ) {
          if (ZZ.carveGround !== Zf.g.prototype.carveGround) return null;
          let fZ = null;
          if (ZZ.getHeightmapVal === Zf.g.prototype.getHeightmapVal) {
            const QZ = Cf(ZZ._heightmapSimplex);
            fZ = null === QZ ? null : {
              kind: "octaves",
              octaves: QZ
            }
          } else if (ZZ instanceof Zf.db && ZZ.getHeightmapVal === Zf.db.prototype.getHeightmapVal) {
            const QZ = gf(ZZ.ridgedNoiseAmplitude),
              aZ = Cf(ZZ.ridgedNoiseOctave1),
              sZ = Cf(ZZ.ridgedNoiseOctave2),
              GZ = Cf(ZZ.nonRidgedNoise);
            null !== QZ && null !== aZ && null !== sZ && null !== GZ && (fZ = {
              kind: "snowyMountains",
              ridgedAmplitude: QZ,
              ridged1: aZ,
              ridged2: sZ,
              nonRidged: GZ
            })
          }
          const QZ = gf(ZZ.offsettedHeight),
            aZ = gf(ZZ.minDistanceFromOrigin),
            sZ = gf(ZZ.waterKept);
          return null === fZ || null === QZ || null === aZ || null === sZ ? null : {
            height: fZ,
            offsettedHeight: QZ,
            hasScatteredLakes: Boolean(ZZ.hasScatteredLakes),
            minDistanceFromOrigin: aZ,
            waterKept: sZ
          }
        }

        function uf(ZZ) {
          const {
            biomeSelector: fZ,
            noWaterHeightmapGenerator: QZ,
            waterBodyGenerator: aZ
          } = ZZ;
          if (32 !== ZZ.IC || fZ.constructor !== ff.e || 32 !== fZ.IC || QZ.getNoWaterHeightmapVal !== Qf.h.prototype.getNoWaterHeightmapVal || "string" !== typeof fZ.seed) return null;
          const sZ = [],
            GZ = [],
            pZ = [],
            yZ = fZ.Ns;
          for (let qZ = 0; qZ < yZ.length; qZ++) {
            const {
              biome: ZZ,
              altBiome: QZ,
              Ks: aZ,
              stoneFrequencies: rZ
            } = yZ[qZ];
            let NZ = sZ.indexOf(ZZ);
            if (-1 === NZ) {
              const fZ = vf(ZZ);
              if (null === fZ) return null;
              NZ = sZ.length, sZ.push(ZZ), GZ.push(fZ)
            }
            let gZ = -1;
            if (null !== QZ && (gZ = yZ.findIndex((ZZ => ZZ.biome === QZ)), -1 === gZ)) return null;
            const IZ = gf(fZ.biomeFrequencies[qZ]),
              CZ = gf(yZ[qZ].stonesTotalFrequency),
              KZ = aZ.map((ZZ => {
                let {
                  stoneId: fZ
                } = ZZ;
                return gf(fZ)
              })),
              vZ = rZ.map(gf);
            if (null === IZ || null === CZ || KZ.length !== vZ.length || [...KZ, ...vZ].some((ZZ => null === ZZ))) return null;
            pZ.push({
              biome: NZ,
              frequency: IZ,
              altEntry: gZ,
              stoneIds: KZ,
              stoneFrequencies: vZ,
              stonesTotalFrequency: CZ
            })
          }
          const rZ = Kf(fZ.biomePointGen),
            NZ = Cf(fZ.biomeOffsetSimplex),
            gZ = Cf(QZ.globalHeightmap),
            IZ = Cf(ZZ.heightmapPerturb),
            CZ = function(ZZ) {
              const fZ = Cf(ZZ.lakeRadiusNoiseModifier),
                QZ = If({
                  gridSize: ZZ.gridSize,
                  cellCenterMaxOffset: ZZ.cellCenterMaxOffset,
                  riverMaxWidth: ZZ.maxRiverSettings.width,
                  riverMaxWidthAtFlux: ZZ.maxRiverSettings.atFlux,
                  lakeMinRadius: ZZ.lakeSettings.minRadius,
                  lakeMaxRadius: ZZ.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: ZZ.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: ZZ.lakeSettings.noLakeFluxCutoff,
                  widthOffset: ZZ.widthOffset,
                  needOutsideWaterDist: ZZ.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: ZZ.lakeRadiusNoiseAmplitude
                });
              if (ZZ.constructor !== yf || null === fZ || "string" !== typeof ZZ.seed || null === QZ) return null;
              const {
                lakeRadiusNoiseAmplitude: aZ,
                ...sZ
              } = QZ;
              return {
                seed: ZZ.seed,
                ...sZ,
                lakeRadiusNoise: fZ,
                lakeRadiusNoiseAmplitude: aZ
              }
            }(aZ),
            KZ = function(ZZ) {
              const fZ = Kf(ZZ.pointGenerator),
                QZ = Cf(ZZ.lakeRadiusNoiseModifier),
                aZ = If({
                  minRadius: ZZ.minRadius,
                  maxRadius: ZZ.maxRadius,
                  minGapFromHydrologyWater: ZZ.minGapFromHydrologyWater,
                  needOutsideWaterDist: ZZ.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: ZZ.lakeRadiusNoiseAmplitude
                });
              if (ZZ.constructor !== sf || null === fZ || null === QZ || "string" !== typeof ZZ.seed || null === aZ) return null;
              const {
                lakeRadiusNoiseAmplitude: sZ,
                ...GZ
              } = aZ;
              return {
                seed: ZZ.seed,
                points: fZ,
                ...GZ,
                lakeRadiusNoise: QZ,
                lakeRadiusNoiseAmplitude: sZ
              }
            }(aZ.scatteredLakes),
            vZ = gf(fZ.biomesTotalFrequency),
            uZ = gf(fZ.biomeOffsetBound);
          return null === rZ || null === NZ || null === gZ || null === IZ || null === CZ || null === KZ || null === vZ || null === uZ ? null : {
            seed: fZ.seed,
            Ns: GZ,
            entries: pZ,
            biomesTotalFrequency: vZ,
            biomePoints: rZ,
            biomeOffset: NZ,
            biomeOffsetBound: uZ,
            globalOffset: gZ,
            perturb: IZ,
            Oa: Boolean(aZ.Oa),
            water: CZ,
            scatteredLakes: KZ
          }
        }
        const qf = [0, -1, 0],
          zf = [0, 1, 0],
          hf = [-1, 0, 0],
          of = [1, 0, 0],
          nf = [0, 0, -1],
          Jf = [0, 0, 1];

        function bf(ZZ, fZ) {
          const {
            Ba: QZ,
            ps: aZ,
            shallowClusterY: sZ,
            deepClusterY: GZ
          } = ZZ;
          if (void 0 === aZ || void 0 === sZ || void 0 === GZ) return QZ;
          return QZ + (aZ - QZ) * Math.max(0, Math.min(1, (sZ - fZ) / (sZ - GZ)))
        }

        function Af(ZZ, fZ, QZ) {
          const aZ = [];
          return QZ.xa && aZ.push({
            offset: qf,
            ZI: ZZ[fZ].id
          }), QZ.wa && aZ.push({
            offset: hf,
            ZI: ZZ[`${fZ}|meta|rot2|side`].id
          }, {
            offset: of,
            ZI: ZZ[`${fZ}|meta|rot4|side`].id
          }, {
            offset: nf,
            ZI: ZZ[`${fZ}|meta|rot1|side`].id
          }, {
            offset: Jf,
            ZI: ZZ[`${fZ}|meta|rot3|side`].id
          }), QZ.ja && aZ.push({
            offset: zf,
            ZI: ZZ[`${fZ}|meta|rot1|top`].id
          }), aZ
        }

        function Wf(ZZ, fZ) {
          return null === fZ ? function(ZZ) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: Af(ZZ, "Crystal", {
                xa: !0,
                wa: !0,
                ja: !0
              }),
              clusterBoxSize: 4,
              Zs: .8,
              Qs: 0,
              Ba: .12,
              ps: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: Af(ZZ, "Glowing Mushroom", {
                xa: !0,
                wa: !0,
                ja: !1
              }),
              clusterBoxSize: 4,
              Zs: .7,
              Qs: 2,
              Ba: .58
            }]
          }(ZZ) : fZ.map((fZ => function(ZZ, fZ) {
            const QZ = fZ.ss;
            return {
              seedPrefix: fZ.blockName,
              anchorOptions: Af(ZZ, fZ.blockName, {
                xa: fZ.xa,
                wa: fZ.wa,
                ja: fZ.ja
              }),
              clusterBoxSize: 4,
              Zs: fZ.Zs,
              Qs: fZ.Qs,
              Ba: fZ.Ba,
              ps: null === QZ || void 0 === QZ ? void 0 : QZ.ps,
              shallowClusterY: null === QZ || void 0 === QZ ? void 0 : QZ.ys,
              deepClusterY: null === QZ || void 0 === QZ ? void 0 : QZ.rs
            }
          }(ZZ, fZ)))
        }

        function Sf(ZZ, fZ, QZ, aZ, sZ) {
          for (let yZ = 0; yZ < QZ.numCaveTypes; yZ++) {
            if (aZ && 0 !== QZ.caveTypeToBlockIds[yZ]) continue;
            const rZ = QZ.getOrGenerate(ZZ, fZ, yZ, GZ.b.FloorY);
            if (rZ === pZ.p) continue;
            ef(sZ, rZ, QZ.getOrGenerate(ZZ, fZ, yZ, GZ.b.CeilingY))
          }
        }

        function Lf(ZZ, fZ, QZ, aZ) {
          const sZ = [];
          return Sf(ZZ, fZ, QZ, aZ, sZ), sZ
        }

        function ef(ZZ, fZ, QZ) {
          let aZ = 0;
          for (; aZ < ZZ.length;) {
            const sZ = ZZ[aZ];
            if (fZ > sZ.ceilingY) break;
            QZ < sZ.floorY ? aZ++ : (fZ = Math.min(sZ.floorY, fZ), QZ = Math.max(sZ.ceilingY, QZ), ZZ.splice(aZ, 1))
          }
          ZZ.splice(aZ, 0, {
            floorY: fZ,
            ceilingY: QZ
          })
        }
        class Mf {
          constructor(ZZ) {
            this.caveHeightmapVals = ZZ
          }
          generate(ZZ, fZ) {
            return Lf(ZZ, fZ, this.caveHeightmapVals, !1)
          }
        }
        class Xf {
          constructor(ZZ, fZ, QZ, aZ) {
            this.caveHeightmapVals = ZZ, this.heightmapVals = fZ, this.surfaceMargin = QZ, this.minCaveHeight = aZ
          }
          generate(ZZ, fZ) {
            const QZ = Lf(ZZ, fZ, this.caveHeightmapVals, !0);
            if (0 === QZ.length) return QZ;
            const aZ = this.heightmapVals.getOrGenerate(ZZ, fZ, GZ.d.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: sZ
              } = this,
              pZ = [];
            for (const GZ of QZ) {
              const ZZ = Math.min(GZ.ceilingY, aZ);
              ZZ - GZ.floorY + 1 < sZ || pZ.push(ZZ === GZ.ceilingY ? GZ : {
                floorY: GZ.floorY,
                ceilingY: ZZ
              })
            }
            return pZ
          }
        }
        class df {
          constructor(ZZ, fZ, QZ, sZ) {
            this.heightmapVals = ZZ, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new aZ.n(new Mf(fZ)), this.decoratableCavesCache = new aZ.n(new Xf(fZ, ZZ, QZ, sZ))
          }
          getAllCaves(ZZ, fZ) {
            return this.allCavesCache.getOrGenerate(ZZ, fZ)
          }
          getGroundHeight(ZZ, fZ) {
            return this.heightmapVals.getOrGenerate(ZZ, fZ, GZ.d.GroundHeight)
          }
          getDecoratableCaves(ZZ, fZ) {
            return this.decoratableCavesCache.getOrGenerate(ZZ, fZ)
          }
        }

        function Ef(ZZ, fZ, QZ, aZ) {
          if (fZ > aZ.getGroundHeight(ZZ, QZ)) return !1;
          const sZ = aZ.getAllCaves(ZZ, QZ);
          for (const GZ of sZ)
            if (fZ >= GZ.floorY && fZ <= GZ.ceilingY) return !1;
          return !0
        }

        function tf(ZZ, fZ, QZ, aZ, sZ, GZ) {
          let pZ = null;
          const yZ = [];
          for (const rZ of aZ) {
            Ef(ZZ + rZ.offset[0], fZ + rZ.offset[1], QZ + rZ.offset[2], GZ) && (rZ.offset === qf ? pZ = rZ : yZ.push(rZ))
          }
          return null !== pZ ? pZ : 0 === yZ.length ? null : yZ[Math.floor(sZ * yZ.length)]
        }
        class Hf {
          constructor(ZZ, fZ, QZ) {
            let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.IC = fZ, this.seed = QZ, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const GZ = Wf(ZZ, aZ);
            let pZ = 0,
              yZ = 0;
            for (const sZ of GZ) {
              var rZ;
              if (!Number.isInteger(sZ.clusterBoxSize) || sZ.clusterBoxSize < 2 || sZ.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${sZ.seedPrefix}" has invalid clusterBoxSize (${sZ.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const ZZ = sZ.clusterBoxSize >> 1;
              ZZ > pZ && (pZ = ZZ), yZ += Math.max(sZ.Ba, null !== (rZ = sZ.ps) && void 0 !== rZ ? rZ : sZ.Ba)
            }
            if (yZ > 1) throw new Error(`Cave decoration cluster chances sum to ${yZ} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new sZ.b("caveDeco", 10, !1, !0, QZ, 4, fZ, null, !0), this.pointsGen.assertReachableFromChunkCentre(fZ, pZ), this.configs = GZ, this.maxHalfBox = pZ
          }
          getDecorationsForChunkColumn(ZZ, fZ, QZ, aZ) {
            const sZ = [],
              GZ = this.IC,
              pZ = ZZ + GZ,
              yZ = fZ + GZ,
              rZ = new df(QZ, aZ, 4, 3),
              NZ = ZZ + (GZ >> 1),
              gZ = fZ + (GZ >> 1),
              IZ = this.pointsGen.getPointsAroundPoint(NZ, gZ),
              CZ = this.maxHalfBox;
            for (const KZ of IZ) {
              const QZ = KZ[0],
                aZ = KZ[1];
              QZ + CZ <= ZZ || QZ - CZ >= pZ || aZ + CZ <= fZ || aZ - CZ >= yZ || this.collectClusterPlacements(QZ, aZ, ZZ, pZ, fZ, yZ, rZ, sZ)
            }
            return sZ
          }
          static addCaveDecorationsToChunk(ZZ, fZ, QZ, aZ, sZ, GZ) {
            const pZ = QZ + sZ;
            for (const yZ of GZ) yZ.y >= QZ && yZ.y < pZ && ZZ.set(yZ.x - fZ, yZ.y - QZ, yZ.z - aZ, yZ.ZI)
          }
          collectClusterPlacements(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
            const rZ = pZ.getDecoratableCaves(ZZ, fZ);
            if (0 === rZ.length) return;
            const gZ = new NZ.g(`${this.seed}|${ZZ}|${fZ}|cluster`),
              IZ = gZ.next(),
              CZ = gZ.next(),
              KZ = gZ.next(),
              vZ = rZ[Math.floor(IZ * rZ.length)],
              uZ = vZ.floorY + Math.floor(CZ * (vZ.ceilingY - vZ.floorY + 1));
            let qZ = 0,
              zZ = null;
            for (const NZ of this.configs)
              if (qZ += bf(NZ, uZ), KZ < qZ) {
                zZ = NZ;
                break
              } if (null === zZ) return;
            const hZ = [];
            if (this.scatterClusterCells(ZZ, uZ, fZ, zZ, pZ, gZ, hZ), !(hZ.length < zZ.Qs))
              for (const NZ of hZ) NZ.x >= QZ && NZ.x < aZ && NZ.z >= sZ && NZ.z < GZ && yZ.push(NZ)
          }
          scatterClusterCells(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
            const {
              clusterBoxSize: yZ,
              Zs: rZ,
              anchorOptions: NZ
            } = aZ, gZ = yZ >> 1, IZ = ZZ - gZ, CZ = fZ - gZ, KZ = QZ - gZ;
            for (let vZ = 0; vZ < gZ; vZ++)
              for (let ZZ = 0; ZZ < gZ; ZZ++)
                for (let fZ = 0; fZ < gZ; fZ++) {
                  const QZ = GZ.next(),
                    aZ = GZ.next(),
                    yZ = GZ.next();
                  if (QZ >= rZ) continue;
                  const gZ = Math.floor(8 * aZ),
                    uZ = IZ + 2 * vZ + (1 & gZ),
                    qZ = CZ + 2 * ZZ + (gZ >> 1 & 1),
                    zZ = KZ + 2 * fZ + (gZ >> 2 & 1);
                  if (!Pf(uZ, qZ, zZ, sZ)) continue;
                  const hZ = tf(uZ, qZ, zZ, NZ, yZ, sZ);
                  null !== hZ && pZ.push({
                    x: uZ,
                    y: qZ,
                    z: zZ,
                    ZI: hZ.ZI
                  })
                }
          }
        }

        function Pf(ZZ, fZ, QZ, aZ) {
          const sZ = aZ.getDecoratableCaves(ZZ, QZ);
          for (const GZ of sZ)
            if (fZ >= GZ.floorY && fZ <= GZ.ceilingY) return !0;
          return !1
        }
        var Uf = QZ(66923);
        const kf = [{
          blockName: "Moonstone Ore",
          radius: 2,
          hs: 40,
          Va: -85,
          Da: -85,
          os: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          hs: 13,
          Va: -100,
          Da: -85,
          os: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          hs: 10,
          Va: -100,
          Da: -75,
          os: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          hs: 5,
          Va: -80,
          Da: 15,
          os: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          hs: 4,
          Va: -60,
          Da: 40,
          os: .5
        }];
        class Vf {
          constructor(ZZ, fZ, QZ, aZ) {
            this.seed = fZ, this.IC = QZ, this.qs = void 0, this.qs = aZ.map((aZ => {
              const GZ = new sZ.b("ore", aZ.hs, !1, !0, `${fZ}${aZ.blockName}`, 20, QZ, null, !0);
              return GZ.assertReachableFromChunkCentre(QZ, aZ.radius), {
                ZI: (0, rZ.E)(aZ.blockName, ZZ),
                radius: aZ.radius,
                hs: aZ.hs,
                Va: aZ.Va,
                Da: aZ.Da,
                os: aZ.os,
                pointGenerator: GZ
              }
            }))
          }
          getOreBlocksForChunk(ZZ, fZ) {
            const QZ = [],
              sZ = new NZ.g(`${ZZ}${fZ}${this.seed}oreExists`);
            for (const GZ of this.qs) {
              const pZ = GZ.pointGenerator.getPointsAroundPoint(ZZ + this.IC / 2, fZ + this.IC / 2),
                yZ = ZZ + this.IC + GZ.radius,
                rZ = ZZ - GZ.radius - 1,
                gZ = fZ + this.IC + GZ.radius,
                IZ = fZ - GZ.radius - 1;
              for (const CZ of pZ) {
                if (CZ[0] >= yZ || CZ[0] <= rZ || CZ[1] >= gZ || CZ[1] <= IZ) continue;
                const pZ = new NZ.g(`${CZ[0]}${CZ[1]}${this.seed}ore`),
                  KZ = Math.floor(pZ.next() * (GZ.Da + 1 - GZ.Va)) + GZ.Va,
                  vZ = Math.max(ZZ, CZ[0] - GZ.radius),
                  uZ = Math.min(ZZ + this.IC - 1, CZ[0] + GZ.radius),
                  qZ = Math.max(fZ, CZ[1] - GZ.radius),
                  zZ = Math.min(fZ + this.IC - 1, CZ[1] + GZ.radius);
                for (let ZZ = vZ; ZZ <= uZ; ZZ++)
                  for (let fZ = qZ; fZ <= zZ; fZ++) {
                    (0, aZ.E)(CZ, ZZ, fZ) > GZ.radius || (sZ.next() >= GZ.os || QZ.push(ZZ, KZ, fZ, GZ.ZI))
                  }
              }
            }
            return new Int32Array(QZ)
          }
          addOresToChunk(ZZ, fZ, QZ, aZ, sZ, pZ, yZ) {
            const rZ = QZ + this.IC,
              NZ = yZ.length;
            for (let gZ = 0; gZ < NZ; gZ += 4) {
              const NZ = yZ[gZ + 1];
              if (NZ < QZ || NZ >= rZ) continue;
              const IZ = yZ[gZ],
                CZ = yZ[gZ + 2];
              if (NZ < pZ.get(IZ, CZ, GZ.d.GroundHeight) - sZ) {
                const sZ = yZ[gZ + 3];
                ZZ.set(IZ - fZ, NZ - QZ, CZ - aZ, sZ)
              }
            }
          }
        }
        class Df {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(ZZ, fZ, QZ, aZ) {
            return this.blocks.push(ZZ, this.startY + fZ, QZ, aZ), aZ
          }
        }
        class Yf {
          constructor(ZZ, fZ, QZ, aZ) {
            this.IC = ZZ, this.biomeSelector = fZ, this.seed = QZ, this.random = new NZ.g(""), this.lilyPadId = void 0, this.lilyPadId = aZ["Lily Pad"].id
          }
          getInfoForChunkColumn(ZZ, fZ, QZ, aZ, sZ, yZ) {
            const rZ = [],
              NZ = [],
              gZ = [],
              IZ = new Df;
            let CZ = 1 / 0,
              KZ = -1 / 0,
              vZ = !1;
            for (let uZ = ZZ; uZ < ZZ + this.IC; uZ++)
              for (let qZ = fZ; qZ < fZ + this.IC; qZ++) {
                const zZ = this.biomeSelector.getBiomeFromId(sZ.biomeIds.get(uZ, qZ)),
                  oZ = QZ.getOrGenerate(uZ, qZ, GZ.d.GroundHeight),
                  nZ = QZ.getOrGenerate(uZ, qZ, GZ.d.WaterHeight);
                CZ = Math.min(CZ, oZ), KZ = Math.max(KZ, oZ);
                const JZ = uZ - ZZ,
                  cZ = qZ - fZ;
                if (nZ !== pZ.t) {
                  vZ = !0, oZ < nZ && rZ.push(JZ, cZ, oZ + 1, nZ, zZ.topwaterBlockType), zZ.hasScatteredLakes && 1 === QZ.getOrGenerate(uZ, qZ, GZ.d.IsLake) && (this.random.reseed(`${uZ}|${qZ}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(uZ, qZ, QZ) && gZ.push(JZ, nZ + 1, cZ, this.lilyPadId));
                  continue
                }
                let bZ = zZ.floraGenerator;
                if (zZ.hasScatteredLakes && this.isBesideLake(uZ, qZ, QZ) && (this.random.reseed(`${uZ}|${qZ}|${this.seed}oasisShore`), this.random.next() < .85 && (NZ.push(JZ, oZ, cZ), bZ = this.biomeSelector.baseBiome.floraGenerator)), !hZ.isInCave(uZ, oZ, qZ, aZ) && !BZ.b.isWithinFixedPointPrefab(uZ, qZ, yZ))
                  for (let QZ = oZ + 1; QZ <= oZ + zZ.maxFloraHeight; QZ += this.IC) IZ.startY = QZ, bZ.addBiomeFloraToColumn(IZ, ZZ, fZ, uZ, QZ, qZ, oZ)
              }
            return {
              minTerrainHeight: CZ,
              maxTerrainHeight: KZ,
              hasWater: vZ,
              water: new Int32Array(rZ),
              banks: new Int32Array(NZ),
              flora: new Int32Array(IZ.blocks),
              lilyPads: new Int32Array(gZ)
            }
          }
          static hasFloraAt(ZZ, fZ, QZ, aZ) {
            let {
              flora: sZ
            } = ZZ;
            for (let GZ = 0; GZ < sZ.length; GZ += 4)
              if (sZ[GZ] === fZ && sZ[GZ + 2] === QZ && aZ.has(sZ[GZ + 3])) return !0;
            return !1
          }
          isInsideWater(ZZ, fZ, QZ) {
            return QZ.getOrGenerate(ZZ + 1, fZ, GZ.d.WaterHeight) !== pZ.t && QZ.getOrGenerate(ZZ - 1, fZ, GZ.d.WaterHeight) !== pZ.t && QZ.getOrGenerate(ZZ, fZ + 1, GZ.d.WaterHeight) !== pZ.t && QZ.getOrGenerate(ZZ, fZ - 1, GZ.d.WaterHeight) !== pZ.t
          }
          isBesideLake(ZZ, fZ, QZ) {
            return this.isLakeWater(ZZ + 1, fZ, QZ) || this.isLakeWater(ZZ - 1, fZ, QZ) || this.isLakeWater(ZZ, fZ + 1, QZ) || this.isLakeWater(ZZ, fZ - 1, QZ)
          }
          isLakeWater(ZZ, fZ, QZ) {
            return QZ.getOrGenerate(ZZ, fZ, GZ.d.WaterHeight) !== pZ.t && 1 === QZ.getOrGenerate(ZZ, fZ, GZ.d.IsLake)
          }
        }
        const Of = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function Ff(ZZ, fZ, QZ) {
          return "object" === typeof ZZ && null !== ZZ && ZZ.constructor === fZ && QZ.every((QZ => ZZ[QZ] === fZ.prototype[QZ]))
        }

        function Tf(ZZ) {
          return 0 | ZZ
        }

        function Rf(ZZ) {
          const fZ = [];
          for (const QZ of ZZ) {
            const ZZ = gf(QZ);
            if (null === ZZ) return null;
            fZ.push(ZZ)
          }
          return fZ
        }

        function mf(ZZ) {
          if (!Ff(ZZ, sZ.b, Of)) return null;
          const fZ = ZZ,
            QZ = gf(fZ.gridSize),
            aZ = gf(fZ.minDist);
          return fZ.useJitteredGrid && fZ.useKthClosestPoint && "string" === typeof fZ.seed && null !== QZ && null !== aZ ? {
            seed: fZ.seed,
            gridSize: QZ,
            minDistance: aZ
          } : null
        }

        function lf(ZZ) {
          const fZ = [];
          for (const IZ of ZZ.anchorOptions) {
            const ZZ = Rf([IZ.offset[0], IZ.offset[1], IZ.offset[2], IZ.ZI]);
            if (null === ZZ) return null;
            const [QZ, aZ, sZ, GZ] = ZZ;
            fZ.push({
              offset: [QZ, aZ, sZ],
              ZI: GZ,
              below: IZ.offset === qf
            })
          }
          const QZ = Rf([ZZ.clusterBoxSize, ZZ.Zs, ZZ.Qs, ZZ.Ba]);
          if (null === QZ) return null;
          const [aZ, sZ, GZ, pZ] = QZ, {
            ps: yZ,
            shallowClusterY: rZ,
            deepClusterY: NZ
          } = ZZ;
          let gZ = null;
          if (void 0 !== yZ && void 0 !== rZ && void 0 !== NZ) {
            const ZZ = Rf([yZ, rZ, NZ]);
            if (null === ZZ) return null;
            gZ = [ZZ[0], ZZ[1], ZZ[2]]
          }
          return {
            anchors: fZ,
            clusterBoxSize: aZ,
            Zs: sZ,
            Qs: GZ,
            Ba: pZ,
            ramp: gZ
          }
        }

        function xf(ZZ) {
          if (!Ff(ZZ, Uf.d, ["addBiomeFloraToColumn"])) return null;
          const fZ = ZZ,
            QZ = Rf([fZ.grassChance, fZ.tallGrassChance, fZ.cornChance, fZ.spectralGrassChance, fZ.pineGrassChance, fZ.pineFernChance, fZ.jungleTallGrassChance, fZ.catnipChance, fZ.autumnFernChance]),
            aZ = Rf([fZ.cactusChance, fZ.maxCactusHeight]),
            GZ = function(ZZ) {
              const fZ = gf(ZZ.totalFlowerPatchChance);
              if (null === fZ) return;
              if (!ZZ.doFlowerGen || !(fZ > 0)) return null;
              const QZ = ZZ.flowerPatchPointGen,
                aZ = Ff(QZ, sZ.b, Of) ? Kf(QZ) : null,
                GZ = gf(ZZ.maxPatchRadius);
              if (null === aZ || null === GZ || !Array.isArray(ZZ.flowerInfos)) return;
              const pZ = [];
              for (const sZ of ZZ.flowerInfos) {
                var yZ, rZ;
                const fZ = Rf([null === sZ || void 0 === sZ ? void 0 : sZ.patchChance, null === sZ || void 0 === sZ ? void 0 : sZ.insidePatchSpawnChance, null === sZ || void 0 === sZ ? void 0 : sZ.patchRadius]),
                  QZ = gf(null === (yZ = ZZ.blockMetadata) || void 0 === yZ || null === (rZ = yZ[null === sZ || void 0 === sZ ? void 0 : sZ.flower]) || void 0 === rZ ? void 0 : rZ.id);
                if (null === fZ || null === QZ) return;
                const [aZ, GZ, NZ] = fZ;
                pZ.push({
                  patchChance: aZ,
                  insidePatchSpawnChance: GZ,
                  patchRadius: NZ,
                  ZI: Tf(QZ)
                })
              }
              return {
                points: aZ,
                flowers: pZ,
                maxPatchRadius: GZ,
                totalPatchChance: fZ
              }
            }(fZ);
          if (32 !== fZ.IC || "string" !== typeof fZ.seed || null === QZ || null === aZ || void 0 === GZ) return null;
          const pZ = [fZ.grassId, fZ.tallGrassId, fZ.tallGrassTopId, fZ.cornSeedsId, fZ.cornPlantId, fZ.spectralGrassId, fZ.pineGrassId, fZ.pineFernId, fZ.jungleTallGrassId, fZ.jungleTallGrassTopId, fZ.catnipId, fZ.autumnFernId, fZ.cactusId, fZ.fatCactusId].map(Tf);
          return {
            seed: fZ.seed,
            chances: QZ,
            ids: pZ,
            cactusChance: aZ[0],
            maxCactusHeight: aZ[1],
            flowers: GZ
          }
        }

        function wf(ZZ) {
          const {
            biomeSelector: fZ,
            surfaceGenerator: QZ,
            caveDecorationGenerator: aZ,
            chunkFiller: sZ
          } = ZZ, GZ = sZ.oreGenerator;
          if (32 !== ZZ.IC || !Ff(fZ, ff.e, ["getBiomeFromId"]) || !Ff(QZ, Yf, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || 32 !== QZ.IC || QZ.biomeSelector !== fZ || "string" !== typeof QZ.seed || GZ.seed !== QZ.seed || aZ.seed !== QZ.seed) return null;
          const pZ = function(ZZ) {
              if (!Ff(ZZ, Vf, ["getOreBlocksForChunk"]) || 32 !== ZZ.IC) return null;
              const fZ = [];
              for (const QZ of ZZ.qs) {
                const ZZ = mf(QZ.pointGenerator),
                  aZ = Rf([QZ.radius, QZ.Va, QZ.Da, QZ.os]);
                if (null === ZZ || null === aZ) return null;
                const [sZ, GZ, pZ, yZ] = aZ;
                fZ.push({
                  ZI: Tf(QZ.ZI),
                  radius: sZ,
                  Va: GZ,
                  Da: pZ,
                  os: yZ,
                  points: ZZ
                })
              }
              return fZ
            }(GZ),
            yZ = function(ZZ, fZ) {
              if (!Ff(ZZ, Hf, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || 32 !== ZZ.IC) return null;
              const QZ = mf(ZZ.pointsGen),
                aZ = gf(ZZ.maxHalfBox),
                {
                  numCaveTypes: sZ,
                  caveTypeToBlockId: GZ
                } = fZ.caveMetadataForChunkCache;
              if (null === QZ || null === aZ || 16 !== sZ) return null;
              const pZ = [];
              for (const rZ of ZZ.configs) {
                const ZZ = lf(rZ);
                if (null === ZZ) return null;
                pZ.push(ZZ)
              }
              const yZ = [];
              for (let rZ = 0; rZ < 16; rZ++) yZ.push(0 === GZ[rZ]);
              return {
                points: QZ,
                configs: pZ,
                maxHalfBox: aZ,
                air: yZ
              }
            }(aZ, ZZ.caveGenerator);
          if (null === pZ || null === yZ) return null;
          const rZ = [],
            NZ = [],
            gZ = ZZ => {
              let fZ = rZ.indexOf(ZZ);
              if (-1 === fZ) {
                const QZ = xf(ZZ);
                if (null === QZ) return -1;
                fZ = rZ.length, rZ.push(ZZ), NZ.push(QZ)
              }
              return fZ
            },
            IZ = [];
          for (const {
              biome: KZ
            }
            of fZ.Ns) {
            const ZZ = gZ(KZ.floraGenerator),
              fZ = gf(KZ.maxFloraHeight);
            if (KZ.oreGenerator !== GZ || -1 === ZZ || null === fZ) return null;
            IZ.push({
              topwaterBlock: Tf(KZ.topwaterBlockType),
              hasScatteredLakes: Boolean(KZ.hasScatteredLakes),
              maxFloraHeight: fZ,
              flora: ZZ
            })
          }
          const CZ = gZ(fZ.baseBiome.floraGenerator);
          return -1 === CZ ? null : {
            seed: QZ.seed,
            qs: pZ,
            ma: yZ,
            floras: NZ,
            Ns: IZ,
            baseFlora: CZ,
            lilyPadId: Tf(QZ.lilyPadId)
          }
        }
        const jf = [0, 90, 180, 270];

        function Bf(ZZ) {
          var fZ;
          return null === ZZ ? null : null !== (fZ = gf(ZZ)) && void 0 !== fZ ? fZ : void 0
        }

        function ZQ(ZZ) {
          if (!Ff(ZZ, NZ.e, ["sample"])) return null;
          const fZ = ZZ.distribution;
          if (!Array.isArray(fZ) || 0 === fZ.length) return null;
          const QZ = [],
            aZ = [];
          for (const sZ of fZ) {
            const ZZ = gf(sZ.cumulativeProbability);
            if (null === ZZ) return null;
            QZ.push(ZZ), aZ.push(sZ.value)
          }
          return {
            spec: {
              cumulative: QZ
            },
            values: aZ
          }
        }

        function fQ(ZZ, fZ) {
          if (!Array.isArray(ZZ)) return null;
          const QZ = [];
          for (const aZ of ZZ) {
            const ZZ = gf(aZ.localX),
              sZ = gf(aZ.localY),
              GZ = gf(aZ.localZ),
              pZ = ZQ(aZ[fZ]);
            if (null === ZZ || null === sZ || null === GZ || null === pZ) return null;
            QZ.push({
              local: [ZZ, sZ, GZ],
              lg: pZ.spec
            })
          }
          return QZ
        }

        function QQ(ZZ, fZ) {
          if (null === ZZ) return null;
          if ("object" !== typeof ZZ || void 0 === ZZ) return;
          const {
            density: QZ,
            distribution: aZ
          } = ZZ, sZ = gf(QZ), GZ = ZQ(aZ);
          if (null === sZ || null === GZ) return;
          const pZ = [];
          for (const yZ of GZ.values) {
            const ZZ = null === yZ ? -1 : fZ(yZ);
            if (-2 === ZZ) return;
            pZ.push(ZZ)
          }
          return {
            density: sZ,
            lg: GZ.spec,
            prefabs: pZ
          }
        }

        function aQ(ZZ) {
          var fZ, QZ, aZ;
          const {
            biomeSelector: pZ,
            treeGenerator: yZ,
            prefabGenerator: NZ
          } = ZZ, gZ = NZ, IZ = yZ;
          if (32 !== ZZ.IC || 32 !== gZ.IC || !Ff(ZZ, va, ["getDistToLakeEdge"]) || !Ff(ZZ.waterBodyGenerator, yf, ["getDistToScatteredLakeEdge"]) || !Ff(NZ, UQ, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !Ff(pZ, ff.e, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof gZ.seed) return null;
          const KZ = gZ.seed,
            vZ = gf(gZ.prefabRadius),
            uZ = ZQ(gQ),
            qZ = ZQ(IQ);
          if (null === vZ || null === uZ || null === qZ || !uZ.values.every((ZZ => jf.includes(ZZ))) || !qZ.values.every((ZZ => "boolean" === typeof ZZ))) return null;
          const zZ = [],
            hZ = gZ.prefabCentrePointGeneratorPerDensityPerType;
          for (const sZ in hZ) {
            const ZZ = hZ[sZ];
            for (const fZ in ZZ) {
              const QZ = ZZ[fZ];
              if (null === QZ) continue;
              const aZ = mf(QZ);
              if (null === aZ) return null;
              zZ.push({
                prefabType: Number(sZ),
                density: Number(fZ),
                points: aZ
              })
            }
          }
          const oZ = [],
            nZ = [],
            JZ = ZZ => {
              let fZ = oZ.indexOf(ZZ);
              if (-1 === fZ) {
                const QZ = "object" === typeof ZZ && null !== ZZ ? function(ZZ) {
                  const fZ = [gf(ZZ.dimensionX), gf(ZZ.dimensionY), gf(ZZ.dimensionZ)],
                    QZ = gf(ZZ.groundingRadius),
                    aZ = gf(ZZ.yOffset),
                    sZ = gf(ZZ.clearingRadiusSquared);
                  if (fZ.includes(null) || null === QZ || null === aZ || null === sZ) return null;
                  const GZ = "centre" === ZZ.groundingPoints,
                    pZ = [];
                  if (!GZ) {
                    if (!Array.isArray(ZZ.groundingPoints)) return null;
                    for (const fZ of ZZ.groundingPoints) {
                      const ZZ = gf(fZ.localX),
                        QZ = gf(fZ.localZ);
                      if (null === ZZ || null === QZ) return null;
                      pZ.push([ZZ, QZ])
                    }
                  }
                  const yZ = ZZ.undergroundYInterval;
                  let rZ = null;
                  if (null !== yZ) {
                    if ("object" !== typeof yZ || void 0 === yZ) return null;
                    const {
                      Va: ZZ,
                      Da: fZ
                    } = yZ, QZ = gf(ZZ), aZ = gf(fZ);
                    if (null === QZ || null === aZ) return null;
                    rZ = [QZ, aZ]
                  }
                  const NZ = fQ(ZZ.chestLocations, "qualityDistribution"),
                    gZ = fQ(ZZ.spawnerBlockLocations, "mobTypeDistribution");
                  return null === NZ || null === gZ ? null : {
                    dims: fZ,
                    centreGrounding: GZ,
                    groundingPoints: pZ,
                    groundingRadius: QZ,
                    underground: rZ,
                    yOffset: aZ,
                    transformations: Boolean(ZZ.transformationsEnabled),
                    clearingRadiusSq: sZ,
                    chests: NZ,
                    spawners: gZ
                  }
                }(ZZ) : null;
                if (null === QZ) return -2;
                fZ = oZ.length, oZ.push(ZZ), nZ.push(QZ)
              }
              return fZ
            };
          let cZ = !0;
          const bZ = Ff(yZ, xQ, ["getTreesForChunk", "getRandTreeInfo"]) && IZ.seed === KZ ? function(ZZ) {
              const fZ = ZZ.variableDensitySettings;
              if (!Ff(ZZ, sZ.b, [...Of, "isPoint", "poissonCell", "backendPoints"]) || ZZ.useJitteredGrid || !ZZ.useIsPoint || null === fZ || "string" !== typeof ZZ.seed) return null;
              const QZ = gf(ZZ.gridSize),
                aZ = gf(ZZ.minDist),
                GZ = gf(ZZ.gridSize - (ZZ.customCellGap || ZZ.minDist)),
                pZ = gf(fZ.min),
                yZ = gf(fZ.max);
              return null === QZ || null === aZ || null === GZ || null === pZ || null === yZ ? null : {
                cells: {
                  seed: ZZ.seed,
                  gridSize: QZ,
                  minDistance: aZ,
                  shapeSize: GZ
                },
                min: pZ,
                max: yZ
              }
            }(IZ.treePointGen) : null,
            AZ = gf(IZ.maxTreeRadius);
          null !== bZ && null !== AZ && bZ.max > bZ.min || (cZ = !1);
          const WZ = null !== (fZ = null === bZ || void 0 === bZ ? void 0 : bZ.max) && void 0 !== fZ ? fZ : 0,
            SZ = function(ZZ) {
              const fZ = gf(ZZ.minTreeHeight),
                QZ = gf(ZZ.maxTreeHeight);
              if (null === fZ || null === QZ || "object" !== typeof ZZ.treeInfos || null === ZZ.treeInfos) return null;
              const aZ = {};
              for (const sZ of Object.keys(ZZ.treeInfos)) {
                const GZ = ZZ.treeInfos[sZ],
                  pZ = Number(sZ);
                if (void 0 === GZ || !Number.isInteger(pZ) || pZ < 0 || pZ > 255) return null;
                const yZ = void 0 === GZ.minHeight || null === GZ.minHeight ? fZ : gf(GZ.minHeight),
                  rZ = void 0 === GZ.maxHeight || null === GZ.maxHeight ? QZ : gf(GZ.maxHeight),
                  NZ = gf(GZ.vineProbability);
                if (null === yZ || null === rZ || null === NZ) return null;
                aZ[pZ] = {
                  minHeight: yZ,
                  maxHeight: rZ,
                  vineProbability: NZ
                }
              }
              return aZ
            }(IZ);
          null === SZ && (cZ = !1);
          const LZ = [];
          for (const {
              biome: sZ
            }
            of pZ.Ns) {
            if (sZ.getRandomPrefab !== Zf.g.prototype.getRandomPrefab || sZ.hasPrefabs !== Zf.g.prototype.hasPrefabs || sZ.allowsPrefab !== Zf.g.prototype.allowsPrefab) return null;
            let fZ = null;
            if (sZ.canPlaceSurfacePrefab !== Zf.g.prototype.canPlaceSurfacePrefab) {
              const QZ = sZ;
              if (fZ = gf(QZ.maxPrefabDistFromLakeEdge), !(sZ instanceof Zf.Q) || sZ.canPlaceSurfacePrefab !== Zf.Q.prototype.canPlaceSurfacePrefab || QZ.worldGenerator !== ZZ || null === fZ) return null
            }
            const QZ = sZ.prefabDataPerType,
              aZ = QQ(QZ[GZ.m.SURFACE], JZ),
              pZ = QQ(QZ[GZ.m.UNDERGROUND], JZ),
              yZ = Bf(sZ.maxSurfacePrefabRelief);
            if (void 0 === aZ || void 0 === pZ || void 0 === yZ) return null;
            const rZ = Bf(sZ.treeMinDist),
              NZ = [];
            let gZ = 0;
            if (void 0 !== rZ && sZ.getTotalTreeChance === Zf.g.prototype.getTotalTreeChance && Array.isArray(sZ.treeChances)) {
              const ZZ = gf(sZ.getTotalTreeChance());
              gZ = null !== ZZ && void 0 !== ZZ ? ZZ : 0;
              for (const fZ of sZ.treeChances) {
                const ZZ = gf(fZ.treeType),
                  QZ = gf(fZ.chance);
                if (null === ZZ || null === QZ || null !== SZ && void 0 === SZ[ZZ]) {
                  cZ = !1;
                  break
                }
                NZ.push([ZZ, QZ])
              }
              null === rZ || null !== ZZ && Number.isFinite(ZZ) && ZZ > 0 || (cZ = !1)
            } else cZ = !1;
            LZ.push({
              tables: [aZ, pZ],
              lakeEdgeMax: fZ,
              maxRelief: yZ,
              treeMinDist: null !== rZ && void 0 !== rZ ? rZ : null,
              densityDist: (null !== rZ && void 0 !== rZ ? rZ : 0) || WZ,
              treeChances: NZ,
              totalTreeChance: gZ
            })
          }
          return {
            spec: {
              seed: KZ,
              prefabRadius: vZ,
              RP: zZ,
              rotation: uZ.spec,
              mirror: qZ.spec,
              rotationValues: uZ.values,
              mirrorValues: qZ.values,
              prefabs: nZ,
              Ns: LZ,
              treePoints: null !== (QZ = null === bZ || void 0 === bZ ? void 0 : bZ.cells) && void 0 !== QZ ? QZ : {
                seed: KZ,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (aZ = null === bZ || void 0 === bZ ? void 0 : bZ.min) && void 0 !== aZ ? aZ : 0,
              treeMax: WZ,
              maxTreeRadius: null !== AZ && void 0 !== AZ ? AZ : 0,
              treeInfos: sQ(SZ),
              fallenLogType: rZ.w.FallenLog
            },
            live: {
              prefabs: oZ,
              rotationValues: uZ.values,
              mirrorValues: qZ.values
            },
            stages: CZ.D | (cZ ? CZ.G : 0)
          }
        }

        function sQ(ZZ) {
          const fZ = [];
          if (null === ZZ) return fZ;
          const QZ = Math.max(-1, ...Object.keys(ZZ).map(Number));
          for (let sZ = 0; sZ <= QZ; sZ++) {
            var aZ;
            fZ.push(null !== (aZ = ZZ[sZ]) && void 0 !== aZ ? aZ : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return fZ
        }

        function GQ(ZZ) {
          return JSON.stringify(ZZ).slice(1, -1)
        }

        function pQ(ZZ) {
          if (!Ff(ZZ, NZ.k, ["sample"])) return null;
          const fZ = ZZ.uniformRealDistribution;
          if (!Ff(fZ, NZ.o, ["sample"])) return null;
          const {
            multiplier: QZ,
            offset: aZ
          } = fZ, sZ = gf(QZ), GZ = gf(aZ);
          return null !== sZ && null !== GZ && Number.isFinite(sZ) && Number.isFinite(GZ) ? {
            multiplier: sZ,
            offset: GZ
          } : null
        }

        function yQ(ZZ, fZ) {
          if ("object" !== typeof ZZ || null === ZZ) return null;
          const {
            name: QZ,
            amountDistribution: aZ,
            attributesDistribution: sZ
          } = ZZ;
          if ("string" !== typeof QZ) return null;
          const GZ = null === aZ ? null : pQ(aZ);
          if (null !== aZ && null === GZ) return null;
          let pZ = null;
          if (null !== sZ) {
            if (!Ff(sZ, qQ, ["sample"])) return null;
            const ZZ = sZ.mobType;
            if ("string" !== typeof ZZ) return null;
            pZ = GQ(ZZ)
          }
          const yZ = fZ.getPossibleEnchantmentsForItem(QZ);
          return Array.isArray(yZ) && new Set(yZ).size === yZ.length && yZ.every((ZZ => "string" === typeof ZZ && ! function(ZZ) {
            return /^(0|[1-9][0-9]*)$/.test(ZZ) && Number(ZZ) < 2 ** 32 - 1
          }(ZZ))) ? {
            name: GQ(QZ),
            amount: GZ,
            mob: pZ,
            perks: yZ.map(GQ)
          } : null
        }

        function rQ(ZZ, fZ) {
          if (!Ff(ZZ, zQ, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: QZ,
            shouldEnchantDistribution: aZ,
            enchantmentTier: sZ
          } = ZZ;
          if (!Array.isArray(QZ) || !Ff(aZ, NZ.b, ["sample"]) || "string" !== typeof sZ) return null;
          const GZ = gf(aZ.probability),
            pZ = Object.hasOwn(eZ, sZ) ? gf(eZ[sZ]) : null;
          if (null === GZ || null === pZ) return null;
          const yZ = [];
          for (const rZ of QZ) {
            const ZZ = pQ(rZ.numItemsDistribution),
              QZ = ZQ(rZ.itemDistribution);
            if (null === ZZ || null === QZ) return null;
            const aZ = [];
            for (const sZ of QZ.values) {
              const ZZ = yQ(sZ, fZ);
              if (null === ZZ) return null;
              aZ.push(ZZ)
            }
            yZ.push({
              numItems: ZZ,
              lg: QZ.spec,
              items: aZ
            })
          }
          return {
            categories: yZ,
            enchantProbability: GZ,
            tier: GQ(sZ),
            enchantments: pZ
          }
        }

        function NQ() {
          const ZZ = vQ();
          if (void 0 === ZZ || !Ff(ZZ, SZ, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== MZ || ! function() {
              let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wZ;
              const fZ = [],
                QZ = Uint8Array.from({
                  length: 34
                }, ((ZZ, fZ) => 7 * fZ + 3)),
                aZ = ZZ(jZ, 21, (ZZ => (fZ.push(ZZ), QZ.slice(0, ZZ))))();
              let sZ = "";
              for (let GZ = 33; GZ >= 13; GZ--) sZ += jZ[63 & QZ[GZ]];
              return 1 === fZ.length && 34 === fZ[0] && aZ === sZ
            }()) return null;
          const fZ = [];
          for (const aZ of [rZ.f.COMMON, rZ.f.UNCOMMON, rZ.f.RARE, rZ.f.EPIC, rZ.f.LEGENDARY]) {
            if (aZ !== fZ.length) return null;
            const QZ = rQ(iQ[aZ], ZZ);
            if (null === QZ) return null;
            fZ.push(QZ)
          }
          const QZ = ZQ(uQ);
          return null !== QZ && QZ.values.every((ZZ => "string" === typeof ZZ)) ? {
            slots: rZ.i,
            qualities: fZ,
            adjectives: QZ.spec,
            adjectiveNames: QZ.values.map(GQ),
            alphabet: jZ
          } : null
        }
        const gQ = new NZ.e([{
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
          IQ = new NZ.e([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let CQ, KQ = function(ZZ) {
          return ZZ[ZZ.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", ZZ
        }({});

        function vQ() {
          return CQ
        }
        const uQ = new NZ.e(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((ZZ => ({
          value: ZZ,
          weight: 1
        }))));
        class qQ {
          constructor(ZZ) {
            this.mobType = ZZ
          }
          sample(ZZ) {
            const fZ = `${uQ.sample(ZZ)} ${this.mobType}`;
            return {
              customDisplayName: fZ,
              customAttributes: {
                mobSettings: {
                  name: fZ
                }
              }
            }
          }
        }
        class zQ {
          constructor(ZZ) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const fZ = [];
            for (const aZ of ZZ.itemCategories) {
              const ZZ = new NZ.k(aZ.minItems, aZ.maxItems + 1),
                sZ = [];
              for (const fZ of aZ.items) {
                var QZ;
                const ZZ = fZ.amount ? new NZ.k(fZ.amount.min, fZ.amount.max + 1) : null,
                  aZ = null !== (QZ = fZ.itemAttributesDistribution) && void 0 !== QZ ? QZ : null;
                sZ.push({
                  weight: fZ.frequency,
                  value: {
                    name: fZ.name,
                    amountDistribution: ZZ,
                    attributesDistribution: aZ
                  }
                })
              }
              const GZ = new NZ.e(sZ);
              fZ.push({
                numItemsDistribution: ZZ,
                itemDistribution: GZ
              })
            }
            this.itemCategoryDistributions = fZ, this.shouldEnchantDistribution = new NZ.b(ZZ.enchantmentProbability), this.enchantmentTier = ZZ.enchantmentTier
          }
          sample(ZZ, fZ) {
            const QZ = Array(rZ.i).fill(null);
            let aZ = 0;
            for (const rZ of this.itemCategoryDistributions) {
              const NZ = rZ.numItemsDistribution.sample(ZZ);
              for (let CZ = 0; CZ < NZ; CZ++, aZ++) {
                var sZ, GZ, pZ, yZ, gZ, IZ;
                const NZ = rZ.itemDistribution.sample(ZZ),
                  CZ = NZ.name,
                  KZ = null !== (sZ = null === (GZ = NZ.amountDistribution) || void 0 === GZ ? void 0 : GZ.sample(ZZ)) && void 0 !== sZ ? sZ : null,
                  vZ = null !== (pZ = null === (yZ = NZ.attributesDistribution) || void 0 === yZ ? void 0 : yZ.sample(ZZ)) && void 0 !== pZ ? pZ : {},
                  uZ = null !== (gZ = this.getEnchantmentAttributesForItem(ZZ, fZ, CZ)) && void 0 !== gZ ? gZ : {};
                QZ[aZ] = {
                  name: CZ,
                  amount: KZ,
                  attributes: {
                    ...vZ,
                    customAttributes: {
                      ...null !== (IZ = vZ.customAttributes) && void 0 !== IZ ? IZ : {},
                      ...uZ
                    }
                  }
                }
              }
            }
            return (0, NZ.p)(QZ, ZZ), QZ
          }
          getEnchantmentAttributesForItem(ZZ, fZ, QZ) {
            if (!this.shouldEnchantDistribution.sample(ZZ)) return null;
            const aZ = CQ.getPossibleEnchantmentsForItem(QZ);
            return 0 === aZ.length ? null : CQ.chooseRandomEnchantmentAttributes(ZZ, this.enchantmentTier, aZ, fZ())
          }
        }

        function hQ(ZZ, fZ) {
          let QZ = 0;
          for (const GZ of ZZ) QZ += GZ.frequency;
          const aZ = fZ / QZ,
            sZ = [];
          for (const GZ of ZZ) sZ.push({
            ...GZ,
            frequency: GZ.frequency * aZ
          });
          return sZ
        }
        var oQ = function(ZZ) {
          return ZZ.WOOD = "Wood", ZZ.STONE = "Stone", ZZ.IRON = "Iron", ZZ.GOLD = "Gold", ZZ.DIAMOND = "Diamond", ZZ
        }(oQ || {});
        const nQ = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          JQ = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          cQ = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          bQ = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          AQ = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function WQ(ZZ) {
          return hQ([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], ZZ)
        }

        function SQ(ZZ) {
          return hQ([...hQ([{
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
          }], 4), ...hQ([{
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
          }], 2), ...hQ([{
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
          }], 1), ...hQ([{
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
          }], 2)], ZZ)
        }

        function LQ(ZZ) {
          const fZ = {
              min: 2,
              max: 4
            },
            QZ = [{
              name: "Carrot",
              frequency: 1,
              amount: fZ
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: fZ
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: fZ
            }];
          return hQ([...hQ([{
            name: "Apple",
            frequency: 1,
            amount: fZ
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: fZ
          }, {
            name: "Cherry",
            frequency: 1,
            amount: fZ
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
            amount: fZ
          }, {
            name: "Plum",
            frequency: 1,
            amount: fZ
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: fZ
          }], 2), ...hQ(QZ, 1)], ZZ)
        }

        function eQ(ZZ) {
          return hQ([{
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
          }], ZZ)
        }

        function MQ(ZZ) {
          const fZ = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            QZ = [];
          for (const GZ of fZ) {
            const ZZ = [];
            for (const fZ of GZ) ZZ.push({
              name: fZ,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            QZ.push(...hQ(ZZ, 1))
          }
          const aZ = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            sZ = [];
          for (const GZ of aZ) sZ.push({
            name: GZ,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...hQ(QZ, .999 * ZZ), ...hQ(sZ, .001 * ZZ)]
        }

        function XQ(ZZ, fZ) {
          return hQ([{
            name: `${ZZ} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${ZZ} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${ZZ} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${ZZ} Hoe`,
            frequency: .2,
            amount: null
          }], fZ)
        }

        function dQ(ZZ, fZ) {
          if (fZ < 0 || fZ > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${fZ}`);
          const QZ = [{
              name: "Arrow",
              frequency: 1 - fZ,
              amount: {
                min: 15,
                max: 25
              }
            }],
            aZ = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            sZ = [];
          for (const GZ of aZ) sZ.push({
            name: GZ,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return QZ.push(...hQ(sZ, fZ)), hQ(QZ, ZZ)
        }

        function EQ(ZZ, fZ) {
          return hQ([{
            name: `${ZZ} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${ZZ} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${ZZ} Crossbow`,
            frequency: .15,
            amount: null
          }, ...dQ(1, {
            [oQ.WOOD]: .05,
            [oQ.STONE]: .1,
            [oQ.IRON]: .3,
            [oQ.GOLD]: .5,
            [oQ.DIAMOND]: .7
          } [ZZ])], fZ)
        }

        function tQ(ZZ, fZ) {
          if (ZZ === oQ.STONE) throw new Error(`${ZZ} armour is not supported`);
          const QZ = [{
              name: `${ZZ} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${ZZ} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${ZZ} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${ZZ} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${ZZ} Boots`,
              frequency: 1,
              amount: null
            }],
            aZ = [...EQ(ZZ, 1), ...hQ(QZ, 1.5)];
          return hQ(aZ, fZ)
        }
        const iQ = {
          [rZ.f.COMMON]: new zQ({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: WQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: SQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: LQ(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: eQ(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...XQ(oQ.WOOD, 1), ...XQ(oQ.STONE, 1), ...tQ(oQ.WOOD, 1), ...EQ(oQ.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [nQ]
            }]
          }),
          [rZ.f.UNCOMMON]: new zQ({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: WQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: SQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: LQ(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...eQ(2), ...MQ(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...XQ(oQ.STONE, 1), ...XQ(oQ.IRON, 1), ...EQ(oQ.STONE, 1), ...tQ(oQ.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [nQ, JQ]
            }]
          }),
          [rZ.f.RARE]: new zQ({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: WQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: SQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: LQ(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...MQ(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...XQ(oQ.IRON, 1), ...XQ(oQ.GOLD, 1), ...tQ(oQ.IRON, 1), ...tQ(oQ.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [nQ, JQ, cQ, AQ]
            }]
          }),
          [rZ.f.EPIC]: new zQ({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: WQ(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: SQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: LQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...MQ(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...XQ(oQ.GOLD, 1), ...XQ(oQ.DIAMOND, 1), ...tQ(oQ.GOLD, 1), ...tQ(oQ.DIAMOND, 1), ...hQ([{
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
              items: [cQ, bQ, AQ]
            }]
          }),
          [rZ.f.LEGENDARY]: new zQ({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: WQ(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...MQ(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...XQ(oQ.DIAMOND, 1), ...tQ(oQ.DIAMOND, 2), ...hQ([{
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
              items: [cQ, bQ, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, AQ]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (HQ = 1, hQ([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new qQ("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new qQ("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new qQ("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new qQ("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new qQ("Spirit Gorilla")
              }], HQ))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(ZZ) {
                return hQ([{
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
                }], ZZ)
              }(1)
            }]
          })
        };
        var HQ;
        class PQ {
          constructor(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
            this.lootChestBlockId = ZZ, this.seed = fZ, this.x = QZ, this.y = aZ, this.z = sZ, this.chestQuality = GZ, this.nativeLoot = pZ, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = iQ[GZ]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var ZZ, fZ;
            return {
              data: {
                persisted: {
                  chestStr: null !== (ZZ = null === (fZ = this.nativeLoot) || void 0 === fZ ? void 0 : fZ.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== ZZ ? ZZ : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const ZZ = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              fZ = new NZ.g(`${ZZ}|lootChestIds`),
              QZ = wZ(jZ, 21, (ZZ => Uint8Array.from({
                length: ZZ
              }, (() => Math.floor(256 * fZ.next()))))),
              aZ = this.lootChestInventoryDistribution.sample(new NZ.g(`${ZZ}|lootChest`), QZ);
            return (0, rZ.A)(aZ)
          }
        }
        class UQ {
          constructor(ZZ) {
            this.seed = void 0, this.IC = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: fZ,
              IC: QZ,
              blockMetadata: aZ,
              itemMetadata: pZ,
              prefabSize: yZ,
              typeSettings: rZ
            } = ZZ;
            UQ.BLOCK_ID_MAPPINGS || (UQ.BLOCK_ID_MAPPINGS = new mZ(aZ)), CQ || (CQ = new SZ(pZ)), this.seed = fZ, this.IC = QZ, this.nativeLoot = CZ.t ? (0, CZ.Q)((() => function(ZZ) {
              const fZ = NQ();
              return null === fZ ? null : {
                seed: ZZ,
                ...fZ
              }
            }(fZ))) : null, this.invisibleSolidBlockId = aZ["Invisible Solid"].id, this.emptySpawnerBlockId = aZ["Empty Spawner Block"].id, this.chestToLootChestBlockId = new AZ.c({
              [aZ.Chest.id]: aZ["Loot Chest"].id,
              [aZ["Chest|meta|rot2"].id]: aZ["Loot Chest|meta|rot2"].id,
              [aZ["Chest|meta|rot3"].id]: aZ["Loot Chest|meta|rot3"].id,
              [aZ["Chest|meta|rot4"].id]: aZ["Loot Chest|meta|rot4"].id
            }, "number");
            const NZ = {};
            for (const sZ of GZ.o) NZ[sZ] = aZ[`${sZ} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = NZ, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[UQ.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(yZ / 2);
            const gZ = {};
            for (const GZ in rZ) {
              const ZZ = Number(GZ);
              gZ[ZZ] = {};
              const {
                densitySettings: aZ
              } = rZ[ZZ];
              for (const GZ in aZ) {
                const pZ = Number(GZ),
                  yZ = aZ[pZ];
                let rZ = null;
                if (null !== yZ) {
                  const aZ = Math.ceil(400 / yZ.minDistanceBetweenPrefabs);
                  rZ = new sZ.b(`prefab|${ZZ}|${pZ}`, yZ.minDistanceBetweenPrefabs, !1, !0, fZ, aZ, QZ, null, !0)
                }
                gZ[ZZ][pZ] = rZ
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = gZ
          }
          static isWithinPrefabClearing(ZZ, fZ, QZ) {
            for (const aZ of QZ) {
              if ((ZZ - aZ.centreX) ** 2 + (fZ - aZ.centreZ) ** 2 < aZ.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(ZZ, fZ) {
            return new NZ.g(`${ZZ}|${fZ}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(ZZ, fZ, QZ, aZ, sZ) {
            const GZ = [];
            for (const pZ in this.prefabCentrePointGeneratorPerDensityPerType) {
              const yZ = Number(pZ),
                rZ = this.prefabCentrePointGeneratorPerDensityPerType[yZ];
              for (const pZ in rZ) {
                const NZ = Number(pZ),
                  gZ = rZ[NZ];
                if (null === gZ) continue;
                const IZ = gZ.gridSize;
                for (let pZ = Math.floor(ZZ / IZ); pZ <= Math.floor((QZ - 1) / IZ); pZ++)
                  for (let rZ = Math.floor(fZ / IZ); rZ <= Math.floor((aZ - 1) / IZ); rZ++)
                    for (const [IZ, CZ] of gZ.getCell(pZ, rZ).points) {
                      if (IZ < ZZ || IZ >= QZ || CZ < fZ || CZ >= aZ) continue;
                      const pZ = sZ.generate(IZ, CZ)[0].biome.getRandomPrefab(this.prefabRandomAt(IZ, CZ), yZ, NZ);
                      null !== pZ && pZ.chestLocations.length > 0 && GZ.push({
                        x: IZ,
                        z: CZ,
                        prefab: pZ
                      })
                    }
              }
            }
            return GZ
          }
          getPrefabsForChunk(ZZ, fZ, QZ, aZ, sZ, pZ, yZ) {
            const rZ = [],
              NZ = this.IC >> 1,
              gZ = ZZ - this.prefabRadius,
              IZ = ZZ + this.IC + this.prefabRadius,
              CZ = fZ - this.prefabRadius,
              KZ = fZ + this.IC + this.prefabRadius;
            for (const vZ in this.prefabCentrePointGeneratorPerDensityPerType) {
              const uZ = Number(vZ),
                qZ = this.prefabCentrePointGeneratorPerDensityPerType[uZ];
              for (const vZ in qZ) {
                const zZ = Number(vZ),
                  hZ = qZ[zZ];
                if (null === hZ) continue;
                if (uZ === GZ.m.SURFACE && zZ === GZ.j.VERY_HIGH && !yZ.regionMayHaveVeryHighSurfacePrefabs(gZ, CZ, IZ, KZ)) continue;
                const oZ = hZ.getPointsAroundPoint(ZZ + NZ, fZ + NZ);
                for (const ZZ of oZ) {
                  const fZ = ZZ[0],
                    yZ = ZZ[1];
                  if (fZ < gZ || fZ >= IZ || yZ < CZ || yZ >= KZ) continue;
                  const NZ = aZ.biome(fZ, yZ),
                    vZ = this.prefabRandomAt(fZ, yZ),
                    qZ = NZ.getRandomPrefab(vZ, uZ, zZ);
                  if (null === qZ) continue;
                  if (uZ === GZ.m.SURFACE && !NZ.canPlaceSurfacePrefab(fZ, yZ)) continue;
                  const hZ = qZ.transformationsEnabled ? gQ.sample(vZ) : 0,
                    oZ = !!qZ.transformationsEnabled && IQ.sample(vZ),
                    nZ = DQ(qZ, fZ, yZ, hZ, oZ),
                    {
                      anchorY: JZ,
                      isOnSolidGround: cZ
                    } = this.getPrefabGroundingInfo(nZ, vZ, QZ, sZ, pZ);
                  if (!cZ) continue;
                  if (uZ === GZ.m.SURFACE && null !== NZ.maxSurfacePrefabRelief) {
                    const ZZ = nZ.shouldSwapXZ ? qZ.dimensionZ : qZ.dimensionX,
                      aZ = nZ.shouldSwapXZ ? qZ.dimensionX : qZ.dimensionZ;
                    if (UQ.footprintRelief(fZ, yZ, ZZ, aZ, QZ) > NZ.maxSurfacePrefabRelief) continue
                  }
                  const bZ = Math.ceil(Math.sqrt(qZ.dimensionX * qZ.dimensionX + qZ.dimensionZ * qZ.dimensionZ) / 2);
                  if (!NZ.allowsPrefab(fZ, yZ, bZ, JZ, JZ + qZ.dimensionY - 1)) continue;
                  const AZ = [];
                  for (const ZZ of qZ.chestLocations) AZ.push(ZZ.qualityDistribution.sample(vZ));
                  const WZ = [];
                  for (const ZZ of qZ.spawnerBlockLocations) WZ.push(ZZ.mobTypeDistribution.sample(vZ));
                  rZ.push(this.prefabAtPoint(nZ, hZ, oZ, JZ, AZ, WZ))
                }
              }
            }
            return rZ
          }
          prefabAtPoint(ZZ, fZ, QZ, aZ, sZ, GZ) {
            const pZ = ZZ.prefab,
              yZ = new WZ.b;
            for (let gZ = 0; gZ < pZ.chestLocations.length; gZ++) {
              const fZ = pZ.chestLocations[gZ],
                QZ = OQ(ZZ, fZ.localX, fZ.localZ),
                GZ = FQ(ZZ, fZ.localX, fZ.localZ),
                rZ = aZ + fZ.localY;
              yZ.set(QZ, rZ, GZ, sZ[gZ])
            }
            const rZ = new WZ.b;
            for (let gZ = 0; gZ < pZ.spawnerBlockLocations.length; gZ++) {
              const fZ = pZ.spawnerBlockLocations[gZ],
                QZ = OQ(ZZ, fZ.localX, fZ.localZ),
                sZ = FQ(ZZ, fZ.localX, fZ.localZ),
                yZ = aZ + fZ.localY,
                NZ = this.mobTypeToSpawnerBlockId[GZ[gZ]];
              rZ.set(QZ, yZ, sZ, NZ)
            }
            let NZ = null;
            return (0 !== fZ || QZ) && (NZ = UQ.BLOCK_ID_MAPPINGS.getBlockIdMapping(fZ, QZ)), {
              ...ZZ,
              anchorY: aZ,
              chestLocationToQuality: yZ,
              spawnerBlockLocationToBlockId: rZ,
              blockIdMapping: NZ,
              decodedPrefabSchematic: this.getDecodedPrefabSchematic(pZ),
              worldBox: YQ(ZZ, aZ)
            }
          }
          static footprintRelief(ZZ, fZ, QZ, aZ, sZ) {
            let pZ = 1 / 0,
              yZ = -1 / 0;
            const rZ = QZ >> 1,
              NZ = aZ >> 1;
            for (let gZ = -rZ; gZ <= rZ; gZ += Math.max(1, rZ))
              for (let QZ = -NZ; QZ <= NZ; QZ += Math.max(1, NZ)) {
                const aZ = sZ.getOrGenerate(ZZ + gZ, fZ + QZ, GZ.d.GroundHeight);
                pZ = Math.min(pZ, aZ), yZ = Math.max(yZ, aZ)
              }
            return yZ - pZ
          }
          getPrefabGroundingInfo(ZZ, fZ, QZ, aZ, sZ) {
            const GZ = ZZ.prefab,
              pZ = ZZ.centreX,
              yZ = ZZ.centreZ,
              rZ = [];
            if ("centre" === GZ.groundingPoints) rZ.push([pZ, yZ]);
            else
              for (const IZ of GZ.groundingPoints) {
                const fZ = OQ(ZZ, IZ.localX, IZ.localZ),
                  QZ = FQ(ZZ, IZ.localX, IZ.localZ);
                rZ.push([fZ, QZ])
              }
            let NZ;
            const gZ = GZ.undergroundYInterval;
            if (null !== gZ) {
              const {
                Va: ZZ,
                Da: QZ
              } = gZ;
              NZ = this.getCaveGroundingInfoFromGroundingPoints(rZ, GZ.groundingRadius, fZ, ZZ, QZ, aZ)
            } else NZ = this.getSurfaceGroundingInfoFromGroundingPoints(rZ, GZ.groundingRadius, QZ, aZ, sZ);
            return NZ.anchorY += GZ.yOffset, NZ
          }
          getSurfaceGroundingInfoFromGroundingPoints(ZZ, fZ, QZ, aZ, sZ) {
            let yZ = 1e4;
            for (const rZ of ZZ) {
              const ZZ = rZ[0],
                NZ = rZ[1];
              for (let rZ = ZZ - fZ; rZ < ZZ + fZ; rZ++)
                for (let ZZ = NZ - fZ; ZZ < NZ + fZ; ZZ++) {
                  if (QZ.getOrGenerate(rZ, ZZ, GZ.d.WaterHeight) !== pZ.t) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const fZ = QZ.getOrGenerate(rZ, ZZ, GZ.d.GroundHeight);
                  if (hZ.isInCave(rZ, fZ, ZZ, aZ)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (BZ.b.isNearFixedPointPrefab(rZ, ZZ, sZ)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  yZ = Math.min(yZ, fZ)
                }
            }
            return {
              anchorY: yZ,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(ZZ, fZ, QZ, aZ, sZ, GZ) {
            const pZ = [];
            for (const rZ of ZZ) {
              const ZZ = rZ[0],
                QZ = rZ[1];
              for (let aZ = ZZ - fZ; aZ < ZZ + fZ; aZ++)
                for (let ZZ = QZ - fZ; ZZ < QZ + fZ; ZZ++) Sf(aZ, ZZ, GZ, !1, pZ)
            }

            function yZ(ZZ, fZ) {
              return Math.floor(QZ.next() * (fZ - ZZ + 1)) + ZZ
            }
            if (0 === pZ.length) return {
              anchorY: yZ(aZ, sZ),
              isOnSolidGround: !0
            };
            if (function(ZZ, fZ, QZ) {
                for (let aZ = 0; aZ < ZZ.length; aZ++) {
                  const sZ = ZZ[aZ];
                  (sZ.floorY < fZ || sZ.floorY > QZ) && (ZZ.splice(aZ, 1), aZ--)
                }
              }(pZ, aZ, sZ), 0 === pZ.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: pZ[yZ(0, pZ.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          getBlockFromPrefabAtPoint(ZZ, fZ, QZ, aZ, sZ) {
            var GZ, pZ;
            let yZ = this.getPrefabBlock(ZZ, fZ, QZ, aZ);
            if (0 === yZ) return yZ;
            var rZ;
            if (yZ === this.emptySpawnerBlockId && (yZ = null !== (rZ = aZ.spawnerBlockLocationToBlockId.get(ZZ, fZ, QZ)) && void 0 !== rZ ? rZ : this.defaultSpawnerBlockId), yZ < 0) return yZ;
            if (yZ = null !== (GZ = null === (pZ = aZ.blockIdMapping) || void 0 === pZ ? void 0 : pZ[yZ]) && void 0 !== GZ ? GZ : yZ, void 0 !== this.chestToLootChestBlockId.reverseGet(yZ)) {
              var NZ;
              const GZ = null !== (NZ = aZ.chestLocationToQuality.get(ZZ, fZ, QZ)) && void 0 !== NZ ? NZ : UQ.DEFAULT_CHEST_QUALITY,
                pZ = new PQ(yZ, this.seed, ZZ, fZ, QZ, GZ, this.nativeLoot);
              sZ.set(ZZ, fZ, QZ, pZ)
            }
            return yZ
          }
          getPrefabBlock(ZZ, fZ, QZ, aZ) {
            const sZ = aZ.prefab,
              GZ = fZ - aZ.anchorY;
            if (GZ < 0 || GZ >= sZ.dimensionY) return 0;
            const pZ = function(ZZ, fZ, QZ) {
                if (ZZ.shouldSwapXZ) return VQ(ZZ, QZ);
                return kQ(ZZ, fZ)
              }(aZ, ZZ, QZ),
              yZ = function(ZZ, fZ, QZ) {
                if (ZZ.shouldSwapXZ) return kQ(ZZ, fZ);
                return VQ(ZZ, QZ)
              }(aZ, ZZ, QZ);
            return pZ < 0 || pZ >= sZ.dimensionX || yZ < 0 || yZ >= sZ.dimensionZ ? 0 : aZ.decodedPrefabSchematic.get(pZ, GZ, yZ)
          }
          getDecodedPrefabSchematic(ZZ) {
            const fZ = UQ.DECODED_PREFAB_SCHEMATIC_CACHE.get(ZZ.schematic);
            if (void 0 !== fZ) return fZ;
            const {
              dimensionX: QZ,
              dimensionY: aZ,
              dimensionZ: sZ
            } = ZZ, GZ = xZ()(new Int32Array(QZ * aZ * sZ), [QZ, aZ, sZ]), pZ = new WZ.b;
            for (const yZ of ZZ.chestLocations) pZ.set(yZ.localX, yZ.localY, yZ.localZ, !0);
            const NZ = new WZ.b;
            for (const yZ of ZZ.spawnerBlockLocations) NZ.set(yZ.localX, yZ.localY, yZ.localZ, !0);
            for (let gZ = 0; gZ < QZ; gZ += rZ.z)
              for (let fZ = 0; fZ < aZ; fZ += rZ.z)
                for (let IZ = 0; IZ < sZ; IZ += rZ.z) {
                  const CZ = xZ()(new Uint16Array(rZ.z * rZ.z * rZ.z), [rZ.z, rZ.z, rZ.z]),
                    KZ = ZZ.schematic.getRLEChunk((0, rZ.O)(gZ), (0, rZ.O)(fZ), (0, rZ.O)(IZ));
                  yZ.decode(KZ, CZ.data);
                  const vZ = Math.min(rZ.z, QZ - gZ),
                    uZ = Math.min(rZ.z, aZ - fZ),
                    qZ = Math.min(rZ.z, sZ - IZ);
                  for (let QZ = 0; QZ < vZ; QZ++)
                    for (let aZ = 0; aZ < uZ; aZ++)
                      for (let sZ = 0; sZ < qZ; sZ++) {
                        let yZ = CZ.get(QZ, aZ, sZ);
                        const rZ = gZ + QZ,
                          KZ = fZ + aZ,
                          vZ = IZ + sZ;
                        if (this.invisibleSolidBlockId === yZ) yZ = KQ.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === yZ) NZ.get(rZ, KZ, vZ) || console.error(`Empty spawner block found in prefab ${ZZ.schematic.name} at (${rZ}, ${KZ}, ${vZ}) with no mob type specified. Defaulting to "${UQ.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const fZ = this.chestToLootChestBlockId.get(yZ);
                          void 0 !== fZ && (pZ.get(rZ, KZ, vZ) || console.error(`Chest found in prefab ${ZZ.schematic.name} at (${rZ}, ${KZ}, ${vZ}) with no quality specified. Defaulting to "${UQ.DEFAULT_CHEST_QUALITY}" quality.`), yZ = fZ)
                        }
                        GZ.set(rZ, KZ, vZ, yZ)
                      }
                }
            return UQ.DECODED_PREFAB_SCHEMATIC_CACHE.set(ZZ.schematic, GZ), GZ
          }
        }

        function kQ(ZZ, fZ) {
          let QZ = fZ - ZZ.anchorX;
          return null !== ZZ.xRotationOffset && (QZ = ZZ.xRotationOffset - QZ), QZ
        }

        function VQ(ZZ, fZ) {
          let QZ = fZ - ZZ.anchorZ;
          return null !== ZZ.zRotationOffset && (QZ = ZZ.zRotationOffset - QZ), QZ
        }

        function DQ(ZZ, fZ, QZ, aZ, sZ) {
          let GZ = null,
            pZ = null,
            yZ = sZ;
          switch (aZ) {
            case 0:
              break;
            case 90:
              GZ = ZZ.dimensionX - 1, yZ = !yZ;
              break;
            case 180:
              GZ = ZZ.dimensionX - 1, pZ = ZZ.dimensionZ - 1;
              break;
            case 270:
              pZ = ZZ.dimensionZ - 1, yZ = !yZ;
              break;
            default:
              console.error(`Invalid prefab rotation: ${aZ}`)
          }
          return {
            centreX: fZ,
            centreZ: QZ,
            anchorX: fZ - (ZZ.dimensionX >> 1),
            anchorZ: QZ - (ZZ.dimensionZ >> 1),
            prefab: ZZ,
            xRotationOffset: GZ,
            zRotationOffset: pZ,
            shouldSwapXZ: yZ
          }
        }

        function YQ(ZZ, fZ) {
          const {
            prefab: QZ
          } = ZZ, aZ = QZ.dimensionX - 1, sZ = QZ.dimensionZ - 1, GZ = OQ(ZZ, 0, 0), pZ = OQ(ZZ, aZ, sZ), yZ = FQ(ZZ, 0, 0), rZ = FQ(ZZ, aZ, sZ);
          return {
            minX: Math.min(GZ, pZ),
            maxX: Math.max(GZ, pZ),
            Va: fZ,
            Da: fZ + QZ.dimensionY - 1,
            minZ: Math.min(yZ, rZ),
            maxZ: Math.max(yZ, rZ)
          }
        }

        function OQ(ZZ, fZ, QZ) {
          return function(ZZ, fZ) {
            null !== ZZ.xRotationOffset && (fZ = ZZ.xRotationOffset - fZ);
            return fZ + ZZ.anchorX
          }(ZZ, ZZ.shouldSwapXZ ? QZ : fZ)
        }

        function FQ(ZZ, fZ, QZ) {
          return function(ZZ, fZ) {
            null !== ZZ.zRotationOffset && (fZ = ZZ.zRotationOffset - fZ);
            return fZ + ZZ.anchorZ
          }(ZZ, ZZ.shouldSwapXZ ? fZ : QZ)
        }
        UQ.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, UQ.BLOCK_ID_MAPPINGS = void 0, UQ.DEFAULT_MOB_TYPE = "Draugr Zombie", UQ.DEFAULT_CHEST_QUALITY = rZ.f.COMMON;
        var TQ = function(ZZ) {
            return ZZ[ZZ.STANDARD = 0] = "STANDARD", ZZ[ZZ.FRILLED = 1] = "FRILLED", ZZ[ZZ.TALL = 2] = "TALL", ZZ[ZZ.FLAT = 3] = "FLAT", ZZ[ZZ.DROOPY = 4] = "DROOPY", ZZ
          }(TQ || {}),
          RQ = function(ZZ) {
            return ZZ[ZZ.TOP = 0] = "TOP", ZZ[ZZ.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", ZZ[ZZ.MIDDLE = 2] = "MIDDLE", ZZ[ZZ.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", ZZ[ZZ.BOTTOM = 4] = "BOTTOM", ZZ
          }(RQ || {}),
          mQ = function(ZZ) {
            return ZZ[ZZ.CIRCLE = 0] = "CIRCLE", ZZ[ZZ.DIAMOND = 1] = "DIAMOND", ZZ
          }(mQ || {}),
          lQ = function(ZZ) {
            return ZZ[ZZ.ALWAYS = 0] = "ALWAYS", ZZ[ZZ.SOMETIMES = 1] = "SOMETIMES", ZZ[ZZ.NEVER = 2] = "NEVER", ZZ
          }(lQ || {});
        class xQ {
          static initCanopyGenerationSchemaByShape(ZZ, fZ, QZ, aZ) {
            return this.initCanopyGenerationSchemaByFunction(QZ, ((QZ, sZ) => {
              const GZ = aZ === mQ.CIRCLE ? Math.sqrt(QZ * QZ + sZ * sZ) : Math.max(Math.abs(QZ - sZ), Math.abs(QZ + sZ));
              return GZ < ZZ ? lQ.ALWAYS : GZ < fZ ? lQ.SOMETIMES : lQ.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(ZZ, fZ) {
            const QZ = new aZ.f(2 * ZZ + 1, [-ZZ, -ZZ]);
            for (let aZ = -ZZ; aZ <= ZZ; aZ++)
              for (let sZ = -ZZ; sZ <= ZZ; sZ++) {
                const ZZ = fZ(aZ, sZ);
                QZ.set(aZ, sZ, ZZ)
              }
            return QZ
          }
          constructor(ZZ, fZ, QZ, aZ, GZ) {
            this.IC = QZ, this.seed = aZ, this.blockMetadata = GZ, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const pZ = 1 / 30;
            if (this.treeInfos = {
                [rZ.w.Maple]: {
                  trunkBlockId: GZ["Maple Log"].id,
                  trunkBaseId: GZ["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: GZ["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: GZ["Fruity Maple Leaves"].id,
                  canopyType: TQ.STANDARD,
                  vineProbability: pZ
                },
                [rZ.w.Pine]: {
                  trunkBlockId: GZ["Pine Log"].id,
                  trunkBaseId: GZ["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: GZ["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: GZ["Pine Cone Leaves"].id,
                  canopyType: TQ.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [rZ.w.Plum]: {
                  trunkBlockId: GZ["Plum Log"].id,
                  trunkBaseId: GZ["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: GZ["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: GZ["Fruity Plum Leaves"].id,
                  canopyType: TQ.STANDARD,
                  vineProbability: pZ
                },
                [rZ.w.Cedar]: {
                  trunkBlockId: GZ["Cedar Log"].id,
                  trunkBaseId: GZ["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: GZ["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: TQ.STANDARD,
                  vineProbability: pZ
                },
                [rZ.w.Aspen]: {
                  trunkBlockId: GZ["Aspen Log"].id,
                  trunkBaseId: GZ["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: GZ["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: TQ.FRILLED,
                  vineProbability: pZ,
                  minHeight: 5,
                  maxHeight: 6
                },
                [rZ.w.Jungle]: {
                  trunkBlockId: GZ["Jungle Log"].id,
                  trunkBaseId: GZ["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: GZ["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: TQ.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [rZ.w.Palm]: {
                  trunkBlockId: GZ["Palm Log"].id,
                  trunkBaseId: GZ["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: GZ["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: GZ["Fruity Palm Leaves"].id,
                  canopyType: TQ.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [rZ.w.AutumnMaple]: {
                  trunkBlockId: GZ["Maple Log"].id,
                  trunkBaseId: GZ["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: GZ["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: TQ.STANDARD,
                  vineProbability: pZ
                },
                [rZ.w.Pear]: {
                  trunkBlockId: GZ["Pear Log"].id,
                  trunkBaseId: GZ["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: GZ["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: GZ["Fruity Pear Leaves"].id,
                  canopyType: TQ.TALL,
                  vineProbability: pZ,
                  minHeight: 3,
                  maxHeight: 5
                },
                [rZ.w.Cherry]: {
                  trunkBlockId: GZ["Cherry Log"].id,
                  trunkBaseId: GZ["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: GZ["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: GZ["Fruity Cherry Leaves"].id,
                  canopyType: TQ.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [rZ.w.Spectral]: {
                  trunkBlockId: GZ["Spectral Log"].id,
                  trunkBaseId: GZ["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: GZ["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: TQ.STANDARD,
                  vineProbability: 0
                },
                [rZ.w.Mango]: {
                  trunkBlockId: GZ["Mango Log"].id,
                  trunkBaseId: GZ["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: GZ["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: GZ["Fruity Mango Leaves"].id,
                  canopyType: TQ.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [rZ.w.AutumnAspen]: {
                  trunkBlockId: GZ["Aspen Log"].id,
                  trunkBaseId: GZ["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: GZ["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: TQ.FRILLED,
                  vineProbability: pZ,
                  minHeight: 5,
                  maxHeight: 6
                },
                [rZ.w.Dead]: {
                  trunkBlockId: GZ["Barkless Maple Log"].id,
                  trunkBaseId: GZ["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: TQ.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [rZ.w.FallenLog]: {
                  trunkBlockId: GZ["Barkless Maple Log"].id,
                  trunkBaseId: GZ["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: TQ.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((ZZ => GZ[ZZ].id)), this.maxTreeRadius = ZZ.maxTreeRadius, this.IC <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.IC <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [TQ.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [RQ.TOP]: xQ.initCanopyGenerationSchemaByShape(.2, 1.1, 2, mQ.CIRCLE),
                  [RQ.UPPER_MIDDLE]: null,
                  [RQ.MIDDLE]: xQ.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, mQ.CIRCLE),
                  [RQ.LOWER_MIDDLE]: null,
                  [RQ.BOTTOM]: xQ.initCanopyGenerationSchemaByShape(2.8, 3, 2, mQ.CIRCLE)
                }
              },
              [TQ.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [RQ.TOP]: xQ.initCanopyGenerationSchemaByShape(.1, .1, 2, mQ.CIRCLE),
                  [RQ.UPPER_MIDDLE]: xQ.initCanopyGenerationSchemaByShape(2, 2, 2, mQ.DIAMOND),
                  [RQ.MIDDLE]: null,
                  [RQ.LOWER_MIDDLE]: xQ.initCanopyGenerationSchemaByShape(3, 3, 2, mQ.DIAMOND),
                  [RQ.BOTTOM]: xQ.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, mQ.CIRCLE)
                }
              },
              [TQ.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [RQ.TOP]: xQ.initCanopyGenerationSchemaByShape(.8, 2, 2, mQ.DIAMOND),
                  [RQ.UPPER_MIDDLE]: xQ.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, mQ.CIRCLE),
                  [RQ.MIDDLE]: null,
                  [RQ.LOWER_MIDDLE]: xQ.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, mQ.CIRCLE),
                  [RQ.BOTTOM]: xQ.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, mQ.CIRCLE)
                }
              },
              [TQ.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [RQ.TOP]: xQ.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, mQ.CIRCLE),
                  [RQ.UPPER_MIDDLE]: xQ.initCanopyGenerationSchemaByFunction(3, ((ZZ, fZ) => {
                    if (Math.sqrt(ZZ * ZZ + fZ * fZ) > 3.2) return lQ.NEVER;
                    const QZ = Math.abs(ZZ),
                      aZ = Math.abs(fZ);
                    return 1 === QZ && 3 === aZ || 3 === QZ && 1 === aZ ? lQ.SOMETIMES : lQ.ALWAYS
                  })),
                  [RQ.MIDDLE]: null,
                  [RQ.LOWER_MIDDLE]: null,
                  [RQ.BOTTOM]: null
                }
              },
              [TQ.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [RQ.TOP]: xQ.initCanopyGenerationSchemaByShape(2, 2, 2, mQ.CIRCLE),
                  [RQ.UPPER_MIDDLE]: xQ.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, mQ.CIRCLE),
                  [RQ.MIDDLE]: null,
                  [RQ.LOWER_MIDDLE]: xQ.initCanopyGenerationSchemaByFunction(2, ((ZZ, fZ) => 2 === Math.abs(ZZ) && 2 === Math.abs(fZ) ? lQ.SOMETIMES : lQ.ALWAYS)),
                  [RQ.BOTTOM]: xQ.initCanopyGenerationSchemaByFunction(2, ((ZZ, fZ) => {
                    const QZ = Math.abs(ZZ),
                      aZ = Math.abs(fZ);
                    return 2 === QZ && 2 === aZ || 0 === QZ && 1 === aZ || 1 === QZ && 0 === aZ ? lQ.ALWAYS : lQ.NEVER
                  }))
                }
              }
            };
            for (const sZ in this.canopyInfos) {
              const ZZ = this.canopyInfos[sZ];
              if (ZZ.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${ZZ.radius} for canopy type "${sZ}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let yZ = 1e5,
              NZ = 0;
            for (const sZ of ZZ.biomeSelector.Ns) sZ.biome.treeMinDist && (yZ = Math.min(yZ, sZ.biome.treeMinDist), NZ = Math.max(NZ, sZ.biome.treeMinDist));
            this.treePointGen = new sZ.b("tree", 6, !0, !1, aZ, 300, QZ, {
              func: ZZ => fZ.getBiome(ZZ[0], ZZ[1]).biome.treeMinDist || NZ,
              min: yZ,
              max: NZ
            }, !1, 2)
          }
          getTreesForChunk(ZZ, fZ, QZ, aZ, sZ, yZ, gZ) {
            const IZ = [];
            for (let CZ = ZZ - this.maxTreeRadius; CZ < ZZ + this.IC + this.maxTreeRadius; CZ++)
              for (let ZZ = fZ - this.maxTreeRadius; ZZ < fZ + this.IC + this.maxTreeRadius; ZZ++) {
                if (!this.treePointGen.isPoint(CZ, ZZ)) continue;
                const fZ = aZ.biome(CZ, ZZ);
                if (null !== fZ.treeMinDist) {
                  if (fZ.getTotalTreeChance() <= 0 && console.error("Biome", fZ, "has 0 total tree chance"), QZ.getOrGenerate(CZ, ZZ, GZ.d.WaterHeight) !== pZ.t) continue;
                  const aZ = QZ.getOrGenerate(CZ, ZZ, GZ.d.GroundHeight);
                  if (hZ.isInCave(CZ, aZ, ZZ, sZ)) continue;
                  if (UQ.isWithinPrefabClearing(CZ, ZZ, yZ)) continue;
                  if (BZ.b.isNearFixedPointPrefab(CZ, ZZ, gZ)) continue;
                  const KZ = new NZ.g(`${CZ}${ZZ}${this.seed}treeHeight`),
                    vZ = xQ.getTreeTypeFromBiome(fZ, KZ);
                  let {
                    height: uZ,
                    vineDir: qZ
                  } = this.getRandTreeInfo(KZ, vZ);
                  if (vZ === rZ.w.FallenLog) {
                    qZ = KZ.next() < .5 ? 0 : 1;
                    for (let fZ = -1; fZ < uZ - 1; fZ++) {
                      if (QZ.getOrGenerate(0 === qZ ? CZ + fZ : CZ, 0 === qZ ? ZZ : ZZ + fZ, GZ.d.GroundHeight) !== aZ) {
                        uZ = 1;
                        break
                      }
                    }
                  }
                  IZ.push({
                    treeX: CZ,
                    treeZ: ZZ,
                    trunkBase: aZ + 1,
                    height: uZ,
                    vineDir: qZ,
                    treeType: vZ
                  })
                }
              }
            return IZ
          }
          getRandTreeInfo(ZZ, fZ) {
            var QZ, aZ;
            const sZ = this.treeInfos[fZ],
              GZ = null !== (QZ = sZ.minHeight) && void 0 !== QZ ? QZ : this.minTreeHeight,
              pZ = null !== (aZ = sZ.maxHeight) && void 0 !== aZ ? aZ : this.maxTreeHeight;
            return {
              height: Math.floor(ZZ.next() * (pZ - GZ)) + GZ,
              vineDir: ZZ.next() < sZ.vineProbability ? Math.floor(4 * ZZ.next()) : -1
            }
          }
          static getTreeTypeFromBiome(ZZ, fZ) {
            const QZ = Math.floor(fZ.next() * ZZ.getTotalTreeChance());
            let aZ = 0,
              sZ = 0;
            for (; aZ <= QZ;) aZ += ZZ.treeChances[sZ].chance, sZ++;
            return ZZ.treeChances[sZ - 1].treeType
          }
          addTreesToChunk(ZZ, fZ, QZ, aZ, sZ) {
            for (const GZ of sZ) {
              const sZ = new NZ.g(`${GZ.treeX}|${GZ.treeZ}|${GZ.trunkBase}|tree`);
              if (GZ.treeType === rZ.w.Dead || GZ.treeType === rZ.w.FallenLog) {
                this.addDeadTreeToChunk(ZZ, fZ, QZ, aZ, GZ, sZ);
                continue
              }
              const pZ = this.addTreeCanopyToChunk(ZZ, fZ, QZ, aZ, GZ, sZ);
              this.addTreeTrunkToChunk(ZZ, fZ, QZ, aZ, GZ, pZ)
            }
          }
          addDeadTreeToChunk(ZZ, fZ, QZ, aZ, sZ, GZ) {
            const pZ = this.deadWoodIds[Math.floor(GZ.next() * this.deadWoodIds.length)],
              {
                treeX: yZ,
                treeZ: NZ,
                trunkBase: gZ,
                height: IZ
              } = sZ,
              CZ = (sZ, GZ, yZ) => {
                sZ >= fZ && sZ < fZ + this.IC && GZ >= QZ && GZ < QZ + this.IC && yZ >= aZ && yZ < aZ + this.IC && ZZ.set(sZ - fZ, GZ - QZ, yZ - aZ, pZ)
              };
            if (sZ.treeType === rZ.w.FallenLog) {
              if (IZ <= 1) return void CZ(yZ, gZ, NZ);
              for (let ZZ = -1; ZZ < IZ - 1; ZZ++) CZ(0 === sZ.vineDir ? yZ + ZZ : yZ, gZ, 0 === sZ.vineDir ? NZ : NZ + ZZ);
              return
            }
            for (let rZ = gZ; rZ < gZ + IZ; rZ++) CZ(yZ, rZ, NZ);
            const KZ = IZ <= 3 ? 1 : 1 + Math.floor(3 * GZ.next()),
              vZ = gZ + (IZ >> 1);
            for (let rZ = 0; rZ < KZ; rZ++) {
              const ZZ = vZ + Math.floor(GZ.next() * (gZ + IZ - vZ)),
                fZ = Math.floor(4 * GZ.next()),
                QZ = 0 === fZ ? 1 : 1 === fZ ? -1 : 0,
                aZ = 2 === fZ ? 1 : 3 === fZ ? -1 : 0;
              CZ(yZ + QZ, ZZ, NZ + aZ), GZ.next() < .5 && CZ(yZ + 2 * QZ, ZZ + (GZ.next() < .6 ? 1 : 0), NZ + 2 * aZ)
            }
            GZ.next() < .35 && CZ(yZ, gZ + IZ, NZ)
          }
          addTreeCanopyToChunk(ZZ, fZ, QZ, aZ, sZ, GZ) {
            const pZ = sZ.treeX,
              yZ = sZ.treeZ,
              rZ = sZ.trunkBase,
              NZ = rZ + sZ.height - 1,
              gZ = this.treeInfos[sZ.treeType],
              IZ = this.canopyInfos[gZ.canopyType],
              CZ = rZ + sZ.height + IZ.canopyBottomOffset,
              KZ = rZ + sZ.height + IZ.canopyTopOffset,
              vZ = Math.max(CZ, QZ),
              uZ = Math.min(KZ, QZ + this.IC - 1);
            if (uZ < vZ) return CZ;
            const qZ = Math.max(pZ - IZ.radius, fZ),
              zZ = Math.min(pZ + IZ.radius, fZ + this.IC - 1);
            if (qZ > zZ) return CZ;
            const hZ = Math.max(yZ - IZ.radius, aZ),
              oZ = Math.min(yZ + IZ.radius, aZ + this.IC - 1);
            if (hZ > oZ) return CZ;
            const nZ = gZ.canopyLeavesId,
              JZ = gZ.canopyLeavesWithDropId;
            return gZ.canopyType === TQ.FRILLED ? this.addFrilledCanopyToChunk(ZZ, fZ, QZ, aZ, pZ, yZ, qZ, zZ, hZ, oZ, NZ, nZ, JZ, vZ, uZ, KZ, IZ.canopyLevelToGenerationSchema, GZ) : gZ.canopyType === TQ.TALL || gZ.canopyType === TQ.DROOPY ? this.addTallOrDroopyCanopyToChunk(ZZ, fZ, QZ, aZ, pZ, yZ, qZ, zZ, hZ, oZ, NZ, nZ, JZ, vZ, uZ, KZ, IZ.canopyLevelToGenerationSchema, GZ) : gZ.canopyType === TQ.FLAT ? this.addFlatCanopyToChunk(ZZ, fZ, QZ, aZ, pZ, yZ, qZ, zZ, hZ, oZ, NZ, nZ, JZ, vZ, uZ, KZ, IZ.canopyLevelToGenerationSchema, GZ) : this.addStandardCanopyToChunk(ZZ, fZ, QZ, aZ, pZ, yZ, qZ, zZ, hZ, oZ, NZ, nZ, JZ, vZ, uZ, KZ, IZ.canopyLevelToGenerationSchema, GZ), CZ
          }
          addStandardCanopyToChunk(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ) {
            for (let hZ = pZ; hZ <= yZ; hZ++) {
              const pZ = hZ - sZ;
              for (let sZ = KZ; sZ <= vZ; sZ++) {
                let yZ;
                yZ = sZ === uZ ? RQ.TOP : sZ === uZ - 1 ? RQ.MIDDLE : RQ.BOTTOM;
                const KZ = qZ[yZ];
                for (let vZ = rZ; vZ <= NZ; vZ++) {
                  const yZ = vZ - GZ;
                  this.applyCanopyGenerationSchema(ZZ, fZ, QZ, aZ, hZ, sZ, vZ, gZ, IZ, CZ, pZ, yZ, KZ, zZ)
                }
              }
            }
          }
          addFrilledCanopyToChunk(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ) {
            const hZ = zZ.next() < .7;
            for (let oZ = pZ; oZ <= yZ; oZ++) {
              const pZ = oZ - sZ;
              for (let sZ = KZ; sZ <= vZ; sZ++) {
                const yZ = uZ - sZ;
                let KZ;
                if (0 === yZ) KZ = RQ.TOP;
                else if (2 === yZ) {
                  if (!hZ) continue;
                  KZ = RQ.LOWER_MIDDLE
                } else KZ = 4 === yZ ? RQ.BOTTOM : RQ.UPPER_MIDDLE;
                const vZ = qZ[KZ];
                for (let uZ = rZ; uZ <= NZ; uZ++) {
                  const yZ = uZ - GZ;
                  this.applyCanopyGenerationSchema(ZZ, fZ, QZ, aZ, oZ, sZ, uZ, gZ, IZ, CZ, pZ, yZ, vZ, zZ)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ) {
            for (let hZ = pZ; hZ <= yZ; hZ++) {
              const pZ = hZ - sZ;
              for (let sZ = KZ; sZ <= vZ; sZ++) {
                let yZ;
                yZ = sZ === uZ ? RQ.TOP : sZ === uZ - 1 ? RQ.UPPER_MIDDLE : sZ === uZ - 2 ? RQ.LOWER_MIDDLE : RQ.BOTTOM;
                const KZ = qZ[yZ];
                for (let vZ = rZ; vZ <= NZ; vZ++) {
                  const yZ = vZ - GZ;
                  this.applyCanopyGenerationSchema(ZZ, fZ, QZ, aZ, hZ, sZ, vZ, gZ, IZ, CZ, pZ, yZ, KZ, zZ)
                }
              }
            }
          }
          addFlatCanopyToChunk(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ) {
            for (let hZ = pZ; hZ <= yZ; hZ++) {
              const pZ = hZ - sZ;
              for (let sZ = KZ; sZ <= vZ; sZ++) {
                let yZ;
                sZ === uZ ? yZ = RQ.TOP : sZ === uZ - 1 && (yZ = RQ.UPPER_MIDDLE);
                const KZ = qZ[yZ];
                for (let vZ = rZ; vZ <= NZ; vZ++) {
                  const yZ = vZ - GZ;
                  this.applyCanopyGenerationSchema(ZZ, fZ, QZ, aZ, hZ, sZ, vZ, gZ, IZ, CZ, pZ, yZ, KZ, zZ)
                }
              }
            }
          }
          applyCanopyGenerationSchema(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ) {
            if (GZ <= yZ && 0 === gZ && 0 === IZ) return;
            let vZ;
            const uZ = CZ.get(gZ, IZ);
            if (uZ === lQ.ALWAYS) vZ = rZ;
            else {
              if (uZ === lQ.NEVER) return;
              if (uZ !== lQ.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${uZ}`);
              if (!(KZ.next() < .8)) return;
              vZ = rZ
            }
            null !== NZ && KZ.next() < 1 / 15 && (vZ = NZ), ZZ.set(sZ - fZ, GZ - QZ, pZ - aZ, vZ)
          }
          addTreeTrunkToChunk(ZZ, fZ, QZ, aZ, sZ, GZ) {
            const pZ = fZ + this.IC,
              yZ = QZ + this.IC,
              rZ = aZ + this.IC,
              NZ = sZ.treeX,
              gZ = sZ.trunkBase,
              IZ = sZ.treeZ,
              CZ = this.treeInfos[sZ.treeType],
              KZ = fZ <= NZ && NZ < pZ && aZ <= IZ && IZ < rZ,
              vZ = QZ <= gZ && gZ < yZ,
              uZ = Math.max(gZ + 1, QZ),
              qZ = Math.min(gZ + sZ.height, yZ) - 1;
            if (GZ = Math.min(GZ, yZ), KZ) {
              vZ && ZZ.set(NZ - fZ, gZ - QZ, IZ - aZ, CZ.trunkBaseId);
              for (let sZ = uZ; sZ <= qZ; sZ++) ZZ.set(NZ - fZ, sZ - QZ, IZ - aZ, CZ.trunkBlockId)
            }
            const zZ = sZ.vineDir;
            if (-1 === zZ) return;
            let hZ, oZ = 0,
              nZ = 0;
            0 === zZ ? (oZ = -1, hZ = this.blockMetadata["Vines|meta|rot4"].id) : 1 === zZ ? (nZ = 1, hZ = this.blockMetadata.Vines.id) : 2 === zZ ? (oZ = 1, hZ = this.blockMetadata["Vines|meta|rot2"].id) : 3 === zZ && (nZ = -1, hZ = this.blockMetadata["Vines|meta|rot3"].id);
            const JZ = NZ + oZ,
              cZ = IZ + nZ;
            if (!(JZ < fZ || JZ >= pZ || cZ < aZ || cZ >= rZ)) {
              vZ && ZZ.set(JZ - fZ, gZ - QZ, cZ - aZ, hZ);
              for (let sZ = uZ; sZ < GZ; sZ++) ZZ.set(JZ - fZ, sZ - QZ, cZ - aZ, hZ)
            }
          }
          getAllBlocksForTree(ZZ) {
            const fZ = this.IC >> 1,
              QZ = ZZ.treeX - fZ,
              aZ = ZZ.trunkBase,
              sZ = ZZ.treeZ - fZ,
              GZ = [],
              pZ = new wQ(GZ, QZ, aZ, sZ);
            return this.addTreesToChunk(pZ, QZ, aZ, sZ, [ZZ]), GZ
          }
        }
        class wQ {
          constructor(ZZ, fZ, QZ, aZ) {
            this.treeBlocks = ZZ, this.startX = fZ, this.startY = QZ, this.startZ = aZ
          }
          set(ZZ, fZ, QZ, aZ) {
            this.treeBlocks.push({
              x: ZZ + this.startX,
              y: fZ + this.startY,
              z: QZ + this.startZ,
              id: aZ
            })
          }
        }
        class jQ {
          constructor(ZZ, fZ, QZ, aZ, GZ, pZ, yZ, rZ) {
            this.prefabGenerator = aZ, this.seed = void 0, this.IC = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = yZ, this.IC = ZZ, this.biomeSelector = fZ, this.treeGenerator = QZ, this.blockMetadata = GZ, this.oreGenerator = pZ, this.bedrockId = GZ.Bedrock.id, this.stillWaterId = GZ.Water.id, this.spanWaterId = rZ ? GZ["River Water"].id : this.stillWaterId, this.sandId = GZ.Sand.id, this.clayId = GZ.Clay.id, this.chalkId = GZ.Chalk.id, this.grassBlockId = GZ["Grass Block"].id, this.dirtId = GZ.Dirt.id, this.riverbedFeatureGenerator = new sZ.b("clay", 50, !1, !0, yZ, 4, ZZ, null, !0)
          }
          fillChunk(ZZ, fZ, QZ, sZ, yZ, rZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ) {
            if (QZ + this.IC <= pZ.u.bedrockLevel) return {
              specialBlocks: []
            };
            const zZ = new WZ.b,
              hZ = qZ.minTerrainHeight,
              oZ = qZ.maxTerrainHeight,
              nZ = qZ.hasWater,
              JZ = this.nativeFill;
            null !== JZ && JZ.base(ZZ, fZ, QZ, sZ, yZ, KZ, IZ, CZ, uZ, qZ) || this.fillBaseJs(ZZ, fZ, QZ, sZ, yZ, IZ, CZ, KZ, uZ, qZ);
            for (const aZ of gZ) {
              const GZ = aZ.worldBox,
                pZ = Math.min(fZ + this.IC - 1, GZ.maxX),
                yZ = Math.min(QZ + this.IC - 1, GZ.Da),
                rZ = Math.min(sZ + this.IC - 1, GZ.maxZ);
              for (let NZ = Math.max(fZ, GZ.minX); NZ <= pZ; NZ++)
                for (let pZ = Math.max(QZ, GZ.Va); pZ <= yZ; pZ++)
                  for (let yZ = Math.max(sZ, GZ.minZ); yZ <= rZ; yZ++) {
                    const GZ = this.prefabGenerator.getBlockFromPrefabAtPoint(NZ, pZ, yZ, aZ, zZ);
                    0 !== GZ && ZZ.set(NZ - fZ, pZ - QZ, yZ - sZ, GZ === KQ.GUARANTEED_AIR ? 0 : GZ)
                  }
            }
            oZ + this.treeGenerator.maxTreeHeight >= QZ && this.treeGenerator.addTreesToChunk(ZZ, fZ, QZ, sZ, rZ);
            const cZ = qZ.water;
            for (let aZ = 0; aZ < cZ.length; aZ += 5) {
              const fZ = cZ[aZ],
                sZ = cZ[aZ + 1],
                GZ = cZ[aZ + 2] - QZ,
                pZ = cZ[aZ + 3] - QZ;
              for (let QZ = Math.max(GZ, 0); QZ < Math.min(pZ, this.IC); QZ++) ZZ.set(fZ, QZ, sZ, this.spanWaterId);
              if (pZ >= 0 && pZ < this.IC) {
                const QZ = cZ[aZ + 4];
                ZZ.set(fZ, pZ, sZ, QZ === this.stillWaterId ? this.spanWaterId : QZ)
              }
            }
            let bZ, AZ, SZ;
            if (this.addSurfaceBlocks(ZZ, QZ, qZ.lilyPads), nZ && oZ >= QZ && hZ < QZ + this.IC)
              for (let WZ = fZ; WZ < fZ + this.IC; WZ++)
                for (let rZ = sZ; rZ < sZ + this.IC; rZ++) {
                  const gZ = yZ.get(WZ, rZ, GZ.d.WaterHeight),
                    IZ = yZ.get(WZ, rZ, GZ.d.GroundHeight);
                  if (gZ !== pZ.t && IZ >= QZ && IZ < QZ + this.IC)
                    if (gZ === IZ) ZZ.set(WZ - fZ, IZ - QZ, rZ - sZ, this.sandId);
                    else {
                      const GZ = this.riverbedFeatureGenerator.getClosestPoint(WZ, rZ);
                      if ((0, aZ.L)(GZ, WZ, rZ) < 100) bZ === GZ[0] && AZ === GZ[1] || (bZ = GZ[0], AZ = GZ[1], SZ = new NZ.g(`${this.seed}${bZ}${AZ}`).next() < .3 ? this.chalkId : this.clayId), ZZ.set(WZ - fZ, IZ - QZ, rZ - sZ, SZ), IZ - 1 >= QZ && ZZ.set(WZ - fZ, IZ - 1 - QZ, rZ - sZ, SZ), IZ - 2 >= QZ && ZZ.set(WZ - fZ, IZ - 2 - QZ, rZ - sZ, SZ);
                      else {
                        const aZ = KZ.biomeIds.get(WZ, rZ),
                          GZ = this.biomeSelector.getBiomeFromId(aZ);
                        ZZ.set(WZ - fZ, IZ - QZ, rZ - sZ, GZ.getLowsoilBlockType(WZ, IZ, rZ, IZ))
                      }
                    }
                }
            for (const aZ of vZ)
              for (let GZ = fZ; GZ < fZ + this.IC; GZ++)
                for (let pZ = QZ; pZ < QZ + this.IC; pZ++)
                  for (let yZ = sZ; yZ < sZ + this.IC; yZ++) {
                    const rZ = BZ.b.getBlockFromFixedPointPrefab(GZ, pZ, yZ, aZ);
                    0 !== rZ && ZZ.set(GZ - fZ, pZ - QZ, yZ - sZ, rZ)
                  }
            const LZ = [];
            for (const aZ of zZ) {
              const GZ = aZ.val;
              if (ZZ.get(aZ.x - fZ, aZ.y - QZ, aZ.z - sZ) !== GZ.getBlockId()) continue;
              const pZ = GZ.generate(),
                yZ = [aZ.x, aZ.y, aZ.z];
              LZ.push({
                pos: yZ,
                ...pZ
              })
            }
            return {
              specialBlocks: LZ
            }
          }
          fillBaseJs(ZZ, fZ, QZ, aZ, sZ, yZ, rZ, NZ, gZ, IZ) {
            const CZ = IZ.minTerrainHeight,
              KZ = IZ.maxTerrainHeight;
            if (KZ >= QZ && CZ < QZ + this.IC)
              for (let uZ = fZ; uZ < fZ + this.IC; uZ++)
                for (let yZ = aZ; yZ < aZ + this.IC; yZ++) {
                  const rZ = NZ.biomeIds.get(uZ, yZ),
                    gZ = this.biomeSelector.getBiomeFromId(rZ),
                    IZ = sZ.get(uZ, yZ, GZ.d.GroundHeight);
                  if (IZ >= QZ && IZ < QZ + this.IC) {
                    const rZ = sZ.get(uZ, yZ, GZ.d.IsLake) === pZ.j ? gZ.getDryBedBlock(uZ, IZ, yZ) : gZ.getTopsoilBlock(uZ, IZ, yZ);
                    ZZ.set(uZ - fZ, IZ - QZ, yZ - aZ, rZ)
                  }
                }
            if (KZ + 1 >= QZ && CZ - 4 < QZ + this.IC)
              for (let pZ = fZ; pZ < fZ + this.IC; pZ++)
                for (let yZ = aZ; yZ < aZ + this.IC; yZ++) {
                  const rZ = NZ.biomeIds.get(pZ, yZ),
                    gZ = this.biomeSelector.getBiomeFromId(rZ),
                    IZ = sZ.get(pZ, yZ, GZ.d.GroundHeight),
                    CZ = Math.min(IZ, QZ + this.IC);
                  for (let sZ = Math.max(IZ - 4, QZ); sZ < CZ; sZ++) ZZ.set(pZ - fZ, sZ - QZ, yZ - aZ, gZ.getLowsoilBlockType(pZ, sZ, yZ, IZ))
                }
            const vZ = IZ.banks;
            for (let GZ = 0; GZ < vZ.length; GZ += 3) {
              const fZ = vZ[GZ],
                aZ = vZ[GZ + 1] - QZ,
                sZ = vZ[GZ + 2];
              for (let QZ = Math.max(aZ - 4, 0); QZ < Math.min(aZ, this.IC); QZ++) ZZ.set(fZ, QZ, sZ, this.dirtId);
              aZ >= 0 && aZ < this.IC && ZZ.set(fZ, aZ, sZ, this.grassBlockId)
            }
            if (KZ - 4 >= QZ) {
              const pZ = this.biomeSelector.anyStrata;
              for (let yZ = fZ; yZ < fZ + this.IC; yZ++)
                for (let rZ = aZ; rZ < aZ + this.IC; rZ++) {
                  const gZ = NZ.stoneTypeIds.get(yZ, rZ),
                    IZ = sZ.get(yZ, rZ, GZ.d.GroundHeight),
                    CZ = Math.min(IZ - 4, QZ + this.IC),
                    KZ = pZ ? this.biomeSelector.getBiomeFromId(NZ.biomeIds.get(yZ, rZ)) : null,
                    vZ = null !== KZ && KZ.strataDepth > 0 ? IZ - 4 - KZ.strataDepth : CZ;
                  for (let sZ = QZ; sZ < CZ; sZ++) {
                    const GZ = sZ >= vZ ? KZ.getStrataBlock(yZ, sZ, rZ, IZ) : 0;
                    ZZ.set(yZ - fZ, sZ - QZ, rZ - aZ, 0 !== GZ ? GZ : gZ)
                  }
                }
            }
            if (KZ - 4 >= QZ && this.oreGenerator.addOresToChunk(ZZ, fZ, QZ, aZ, 4, sZ, rZ), KZ >= QZ && (hZ.addCavesToChunk(ZZ, fZ, QZ, aZ, sZ, yZ), Hf.addCaveDecorationsToChunk(ZZ, fZ, QZ, aZ, this.IC, gZ)), pZ.u.bedrockLevel >= QZ && pZ.u.bedrockLevel < QZ + this.IC)
              for (let GZ = fZ; GZ < fZ + this.IC; GZ++)
                for (let sZ = aZ; sZ < aZ + this.IC; sZ++) ZZ.set(GZ - fZ, pZ.u.bedrockLevel - QZ, sZ - aZ, this.bedrockId);
            this.addSurfaceBlocks(ZZ, QZ, IZ.flora)
          }
          addSurfaceBlocks(ZZ, fZ, QZ) {
            for (let aZ = 0; aZ < QZ.length; aZ += 4) {
              const sZ = QZ[aZ + 1] - fZ;
              sZ >= 0 && sZ < this.IC && ZZ.set(QZ[aZ], sZ, QZ[aZ + 2], QZ[aZ + 3])
            }
          }
        }
        class BQ {
          constructor(ZZ) {
            this.closest = ZZ
          }
          biome(ZZ, fZ) {
            return this.closest.getOrGenerate(ZZ, fZ)[0].biome
          }
          biomeId(ZZ, fZ) {
            return this.closest.getOrGenerate(ZZ, fZ)[0].biomeId
          }
          stoneTypeId(ZZ, fZ) {
            return this.closest.getOrGenerate(ZZ, fZ)[0].biomeModifiers.stoneTypeId
          }
        }
        class Za {
          constructor(ZZ, fZ, QZ, aZ) {
            this.native = ZZ, this.chunkX = fZ, this.chunkZ = QZ, this.fixed = aZ, this.columns = []
          }
          get(ZZ, fZ) {
            const QZ = this.columns[ZZ] ??= [];
            let aZ = QZ[fZ];
            if (void 0 === aZ) {
              const sZ = this.native.column(this.chunkX, this.chunkZ, ZZ, fZ, this.fixed);
              aZ = null === sZ ? null : Float64Array.from(sZ), QZ[fZ] = aZ
            }
            return aZ
          }
        }
        const fa = GZ.d.NumFields,
          Qa = GZ.d.NumFields + 1;
        class aa {
          constructor(ZZ, fZ) {
            this.outer = ZZ, this.makeJs = fZ, this.js = null
          }
          generateAndSet(ZZ, fZ, QZ) {
            const aZ = this.outer.get(ZZ, fZ);
            if (null === aZ) return this.js ??= this.makeJs(), void this.js.generateAndSet(ZZ, fZ, QZ);
            QZ.set(ZZ, fZ, GZ.d.GroundHeight, aZ[GZ.d.GroundHeight]), QZ.set(ZZ, fZ, GZ.d.WaterHeight, aZ[GZ.d.WaterHeight]), QZ.set(ZZ, fZ, GZ.d.CavesAllowedBelowY, aZ[GZ.d.CavesAllowedBelowY]), QZ.set(ZZ, fZ, GZ.d.IsLake, aZ[GZ.d.IsLake])
          }
        }
        class sa {
          constructor(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
            this.biomeSelector = ZZ, this.chunkX = fZ, this.chunkZ = QZ, this.IC = aZ, this.biomeIds = sZ, this.stoneIds = GZ, this.outer = pZ, this.js = yZ
          }
          inner(ZZ, fZ) {
            return ZZ >= this.chunkX && ZZ < this.chunkX + this.IC && fZ >= this.chunkZ && fZ < this.chunkZ + this.IC
          }
          biome(ZZ, fZ) {
            if (this.inner(ZZ, fZ)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(ZZ, fZ));
            const QZ = this.outer.get(ZZ, fZ);
            return null === QZ ? this.js.getOrGenerate(ZZ, fZ)[0].biome : this.biomeSelector.getBiomeFromId(QZ[fa])
          }
          biomeId(ZZ, fZ) {
            if (this.inner(ZZ, fZ)) return this.biomeIds.get(ZZ, fZ);
            const QZ = this.outer.get(ZZ, fZ);
            return null === QZ ? this.js.getOrGenerate(ZZ, fZ)[0].biomeId : QZ[fa]
          }
          stoneTypeId(ZZ, fZ) {
            if (this.inner(ZZ, fZ)) return this.stoneIds.get(ZZ, fZ);
            const QZ = this.outer.get(ZZ, fZ);
            return null === QZ ? this.js.getOrGenerate(ZZ, fZ)[0].biomeModifiers.stoneTypeId : QZ[Qa]
          }
        }
        class Ga {
          constructor(ZZ, fZ) {
            this.native = ZZ, this.parts = fZ
          }
          make(ZZ, fZ) {
            const {
              parts: QZ
            } = this, sZ = QZ.fixedPointPrefabTracker.fixedPointPrefabsForChunk(ZZ, fZ);
            if (sZ.length > CZ.m) return null;
            const pZ = this.native.chunk(ZZ, fZ, sZ);
            if (null === pZ) return null;
            const yZ = pZ.heightmap.slice(),
              rZ = new aZ.f(QZ.IC, [ZZ, fZ], pZ.biomeIds.slice()),
              NZ = new aZ.f(QZ.IC, [ZZ, fZ], pZ.stoneIds.slice()),
              gZ = null === pZ.Fa ? null : pZ.Fa.slice(),
              IZ = (this.native.hasSurface ? CZ.A : 0) | (null === this.native.placement ? 0 : CZ.x & this.native.placement.stages),
              KZ = null !== gZ && 0 !== IZ ? this.native.surface(ZZ, fZ, IZ) : null,
              {
                nearestFixedPrefabInfoForChunk: vZ,
                decodedFixedPointPrefabsForChunk: uZ
              } = QZ.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(ZZ, fZ),
              qZ = new Za(this.native, ZZ, fZ, sZ),
              zZ = new aZ.n(QZ.biomeSelector),
              hZ = new aa(qZ, (() => QZ.heightmapGenerator(zZ, vZ))),
              oZ = aZ.r.fromInner(yZ, QZ.IC, [ZZ, fZ], GZ.d.NumFields, hZ),
              nZ = null === gZ ? QZ.caveGenerator.getCaveHeightmapVals(ZZ, fZ, oZ) : QZ.caveGenerator.getCaveHeightmapValsFromInner(ZZ, fZ, oZ, gZ);
            return {
              mainBiomes: new sa(QZ.biomeSelector, ZZ, fZ, QZ.IC, rZ, NZ, qZ, zZ),
              nearestFixedPrefabInfoForChunk: vZ,
              decodedFixedPointPrefabsForChunk: uZ,
              heightmapVals: oZ,
              caveHeightmapVals: nZ,
              biomeInfos: () => ({
                biomeIds: rZ,
                stoneTypeIds: NZ
              }),
              native: KZ
            }
          }
        }
        const pa = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function ya(ZZ) {
          return 65535 & ZZ
        }

        function ra(ZZ) {
          if (!(ZZ instanceof Zf.g)) return null;
          const fZ = Zf.g.prototype;
          if (pa.every((QZ => ZZ[QZ] === fZ[QZ]))) return {
            snowy: !1,
            topsoil: ya(ZZ.topsoilBlockType),
            lowsoil: ya(ZZ.lowsoilBlockType)
          };
          const QZ = Zf.db.prototype;
          if (ZZ.getTopsoilBlock !== QZ.getTopsoilBlock || ZZ.getLowsoilBlockType !== QZ.getLowsoilBlockType || ZZ.getDryBedBlock !== fZ.getDryBedBlock || ZZ.getStrataBlock !== fZ.getStrataBlock) return null;
          const aZ = [];
          for (const gZ of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var sZ;
            const fZ = null === (sZ = ZZ.blockMetadata) || void 0 === sZ ? void 0 : sZ[gZ];
            if (void 0 === fZ || null === fZ) return null;
            aZ.push(ya(fZ.id))
          }
          const [GZ, pZ, yZ, rZ, NZ] = aZ;
          return {
            snowy: !0,
            snow: GZ,
            stone: pZ,
            grass: yZ,
            rockyDirt: rZ,
            dirt: NZ
          }
        }
        class Na {
          constructor(ZZ, fZ) {
            this.backend = ZZ, this.tables = fZ, this.registration = void 0, this.registration = new CZ.b(ZZ, (() => ZZ.addFill(fZ.spec)))
          }
          base(ZZ, fZ, QZ, aZ, sZ, GZ, yZ, rZ, NZ, gZ) {
            const IZ = ZZ.data;
            if (!(IZ instanceof Uint16Array) || 32768 !== IZ.length || 0 !== ZZ.offset || 1024 !== ZZ.stride[0] || 32 !== ZZ.stride[1] || 1 !== ZZ.stride[2] || (0 | fZ) !== fZ || (0 | QZ) !== QZ || (0 | aZ) !== aZ) return !1;
            if (function(ZZ, fZ) {
                return ZZ > fZ.maxTerrainHeight + 1 && !(pZ.u.bedrockLevel >= ZZ && pZ.u.bedrockLevel < ZZ + 32)
              }(QZ, gZ)) return !1;
            const KZ = this.backend,
              vZ = this.registration.idNow();
            let uZ = KZ.fillBase(vZ, fZ, QZ, aZ);
            if (uZ === CZ.f) {
              const ZZ = function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
                var NZ, gZ;
                if (16 !== GZ.numCaveTypes || 32 !== GZ.IC || GZ.caveTypeToBlockIds !== ZZ.caveTypeToBlockIds || GZ.caveTypePrioritization !== ZZ.caveTypePrioritization || !(pZ instanceof Int32Array) || !(rZ.banks instanceof Int32Array) || !(rZ.flora instanceof Int32Array)) return null;
                const IZ = null !== (NZ = null === (gZ = aZ.int16DataAt) || void 0 === gZ ? void 0 : gZ.call(aZ, fZ, QZ)) && void 0 !== NZ ? NZ : null,
                  CZ = sZ.biomeIds.int16DataAt(fZ, QZ),
                  KZ = sZ.stoneTypeIds.int16DataAt(fZ, QZ),
                  vZ = GZ.int16DataAt(fZ, QZ);
                if (null === IZ || null === CZ || null === KZ || null === vZ) return null;
                const uZ = new Float64Array(4 * yZ.length);
                return yZ.forEach(((ZZ, fZ) => {
                  uZ[4 * fZ] = ZZ.x, uZ[4 * fZ + 1] = ZZ.y, uZ[4 * fZ + 2] = ZZ.z, uZ[4 * fZ + 3] = ZZ.ZI
                })), {
                  heightmap: IZ,
                  biomeIds: CZ,
                  stoneIds: KZ,
                  Fa: vZ,
                  qs: pZ,
                  ma: uZ,
                  banks: rZ.banks,
                  flora: rZ.flora,
                  minTerrainHeight: rZ.minTerrainHeight,
                  maxTerrainHeight: rZ.maxTerrainHeight
                }
              }(this.tables, fZ, aZ, sZ, GZ, yZ, rZ, NZ, gZ);
              if (null === ZZ || !KZ.fillColumn(vZ, fZ, aZ, ZZ)) return !1;
              uZ = KZ.fillBase(vZ, fZ, QZ, aZ)
            }
            return uZ === CZ.c && (IZ.set(KZ.fillOut()), !0)
          }
        }

        function ga(ZZ, fZ) {
          var QZ;
          return null === (QZ = ZZ.distribution[fZ]) || void 0 === QZ ? void 0 : QZ.value
        }
        const Ia = 8,
          Ca = 6;
        let Ka = null;
        class va {
          constructor(ZZ, fZ, QZ, sZ, pZ, yZ, rZ, NZ, gZ, KZ) {
            var vZ, uZ, qZ, zZ, oZ, nZ, JZ, cZ, bZ;
            if (this.IC = ZZ, this.hashChunkContents = gZ, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, this.cactusIds = void 0, !Ka) {
              const ZZ = pZ ? 1750 : 125;
              Ka = new IZ.d("chunk columns", ZZ, 4e4)
            }
            this.chunkColumnInfos = Ka.partition(), this.cactusIds = new Set([fZ.Cactus.id, fZ["Fat Cactus"].id]), this.caveGenerator = new hZ(sZ, ZZ, fZ, null !== (vZ = null === rZ || void 0 === rZ ? void 0 : rZ.Fa.Ra) && void 0 !== vZ ? vZ : "Lava");
            const AZ = new Vf(fZ, sZ, ZZ, null !== (uZ = null === rZ || void 0 === rZ ? void 0 : rZ.qs) && void 0 !== uZ ? uZ : [...kf, ...null !== (qZ = null === NZ || void 0 === NZ ? void 0 : NZ.Ls) && void 0 !== qZ ? qZ : []]),
              WZ = {
                IC: ZZ,
                blockMetadata: fZ,
                worldGenerator: this,
                seed: sZ,
                biomeOpts: {
                  oreGenerator: AZ
                }
              },
              SZ = null !== (zZ = null === rZ || void 0 === rZ ? void 0 : rZ.Ns) && void 0 !== zZ ? zZ : null,
              LZ = null !== (oZ = null === NZ || void 0 === NZ ? void 0 : NZ.buildBiomes) && void 0 !== oZ ? oZ : null,
              eZ = null !== SZ ? (0, ff.g)(SZ, WZ) : null !== LZ ? this.buildTerrainBiomes(LZ, WZ) : (0, ff.i)(WZ);
            this.biomeSelector = new ff.e(this, AZ, sZ, ZZ, fZ, eZ), this.treeGenerator = new xQ(this, this.biomeSelector, ZZ, sZ, fZ), this.fixedPointPrefabTracker = new BZ.b(yZ, ZZ), this.prefabGenerator = new UQ({
              seed: sZ,
              IC: ZZ,
              blockMetadata: fZ,
              itemMetadata: QZ,
              typeSettings: {
                [GZ.m.SURFACE]: {
                  densitySettings: {
                    [GZ.j.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [GZ.j.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [GZ.j.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [GZ.m.UNDERGROUND]: {
                  densitySettings: {
                    [GZ.j.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [GZ.j.HIGH]: null,
                    [GZ.j.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new Qf.h((0, Qf.i)(sZ)), this.heightmapPerturb = new aZ.i([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${sZ}HeightmapPerturb`);
            let MZ = 0;
            for (const {
                amplitude: aZ
              }
              of this.heightmapPerturb.customOctaves) MZ += aZ;
            this.waterBodyGenerator = new yf(this.biomeSelector, this.noWaterHeightmapGenerator, sZ, ZZ, MZ, this.needOutsideWaterDist, pZ, null === (nZ = null === rZ || void 0 === rZ ? void 0 : rZ.Oa) || void 0 === nZ || nZ), this.caveDecorationGenerator = new Hf(fZ, ZZ, sZ, null !== (JZ = null === rZ || void 0 === rZ ? void 0 : rZ.Fa.ma) && void 0 !== JZ ? JZ : null), this.surfaceGenerator = new Yf(ZZ, this.biomeSelector, sZ, fZ), this.chunkFiller = new jQ(ZZ, this.biomeSelector, this.treeGenerator, this.prefabGenerator, fZ, AZ, sZ, KZ), this.terrainParts = {
              IC: ZZ,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (ZZ, fZ) => this.getClosestBiomesForChunk(ZZ, fZ),
              heightmapGenerator: (ZZ, fZ) => new Qf.e(ZZ, fZ, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
            };
            const XZ = (0, CZ.W)((() => uf(this)), this.caveGenerator.nativeCaves, (() => wf(this)), (() => aQ(this)));
            this.nativeColumnTerrain = null === XZ ? null : new Ga(XZ, this.terrainParts), this.nativePlacementLive = null !== (cZ = null === XZ || void 0 === XZ || null === (bZ = XZ.placement) || void 0 === bZ ? void 0 : bZ.live) && void 0 !== cZ ? cZ : null, this.chunkFiller.nativeFill = function(ZZ) {
              const fZ = (0, CZ._)();
              if (!CZ.q || null === fZ || ! function(ZZ) {
                  return void 0 !== ZZ.addFill && void 0 !== ZZ.fillColumn && void 0 !== ZZ.fillBase && void 0 !== ZZ.fillOut
                }(fZ)) return null;
              const QZ = ZZ();
              return null === QZ ? null : new Na(fZ, QZ)
            }((() => function(ZZ) {
              const {
                biomeSelector: fZ,
                chunkFiller: QZ,
                caveGenerator: aZ
              } = ZZ;
              if (32 !== ZZ.IC || !Ff(QZ, jQ, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || 32 !== QZ.IC || QZ.biomeSelector !== fZ || !Ff(fZ, ff.e, ["getBiomeFromId"]) || fZ.anyStrata || !Ff(QZ.oreGenerator, Vf, ["addOresToChunk"]) || 32 !== QZ.oreGenerator.IC) return null;
              const sZ = [];
              for (const KZ of fZ.Ns) {
                const ZZ = ra(null === KZ || void 0 === KZ ? void 0 : KZ.biome);
                if (null === ZZ) return null;
                sZ.push(ZZ)
              }
              const {
                numCaveTypes: GZ,
                caveTypeToBlockId: pZ,
                caveTypePrioritization: yZ
              } = aZ.caveMetadataForChunkCache;
              if (16 !== GZ || !Array.isArray(pZ) || !Array.isArray(yZ)) return null;
              const rZ = [];
              for (const KZ of yZ) {
                if (!Number.isInteger(KZ) || KZ < 0 || KZ >= 16) return null;
                rZ.push(KZ)
              }
              const NZ = [];
              for (let KZ = 0; KZ < 16; KZ++) {
                const ZZ = pZ[KZ];
                if ("number" === typeof ZZ) NZ.push({
                  block: ya(ZZ)
                });
                else if (rZ.includes(KZ)) {
                  const fZ = ZQ(ZZ);
                  if (null === fZ) return null;
                  NZ.push({
                    lg: fZ.spec,
                    values: fZ.values.map(ya)
                  })
                } else NZ.push({
                  block: 0
                })
              }
              const {
                bedrockId: gZ,
                dirtId: IZ,
                grassBlockId: CZ
              } = QZ;
              return {
                spec: {
                  Ns: sZ,
                  Fa: NZ,
                  priority: rZ,
                  bedrock: ya(gZ),
                  dirt: ya(IZ),
                  grass: ya(CZ)
                },
                caveTypeToBlockIds: pZ,
                caveTypePrioritization: yZ
              }
            }(this)))
          }
          getChunk(ZZ, fZ, QZ, aZ) {
            try {
              const {
                specialBlocks: sZ
              } = this.getChunkInternal(ZZ, fZ, QZ, aZ);
              return {
                hash: this.hashChunkContents(ZZ.data, JSON.stringify(sZ)),
                specialBlocks: sZ
              }
            } catch (sZ) {
              return console.log(sZ.stack), void console.error(sZ.stack)
            }
          }
          getDistToLakeEdge(ZZ, fZ, QZ) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(ZZ, fZ, QZ)
          }
          getOresForChunkColumn(ZZ, fZ) {
            const QZ = this.IC,
              aZ = Math.floor(ZZ / QZ) * QZ,
              sZ = Math.floor(fZ / QZ) * QZ,
              GZ = Math.floor(QZ / 2);
            return this.getClosestBiomesForChunk(aZ, sZ).getOrGenerate(aZ + GZ, sZ + GZ)[0].biome.oreGenerator.getOreBlocksForChunk(aZ, sZ)
          }
          getGroundColumn(ZZ, fZ) {
            const QZ = Math.floor(ZZ / this.IC) * this.IC,
              aZ = Math.floor(fZ / this.IC) * this.IC,
              {
                heightmapVals: sZ,
                caveHeightmapVals: pZ,
                treesForChunk: yZ,
                chunkPrefabs: rZ,
                surface: NZ
              } = this.getInfoForChunkColumn(QZ, aZ),
              gZ = sZ.get(ZZ, fZ, GZ.d.GroundHeight);
            return {
              Ya: gZ,
              hasWater: sZ.get(ZZ, fZ, GZ.d.WaterHeight) > gZ,
              hasCaveOpening: hZ.isInCave(ZZ, gZ, fZ, pZ),
              isOccupied: yZ.some((QZ => {
                let {
                  treeX: aZ,
                  treeZ: sZ
                } = QZ;
                return aZ === ZZ && sZ === fZ
              })) || rZ.some((QZ => {
                let {
                  worldBox: aZ
                } = QZ;
                return aZ.minX <= ZZ && ZZ <= aZ.maxX && aZ.minZ <= fZ && fZ <= aZ.maxZ && aZ.Da > gZ
              })) || Yf.hasFloraAt(NZ, ZZ - QZ, fZ - aZ, this.cactusIds)
            }
          }
          buildTerrainBiomes(ZZ, fZ) {
            const QZ = ZZ({
              ...fZ,
              biomeAt: (ZZ, fZ) => this.biomeSelector.getBiome(ZZ, fZ).biome
            });
            if (0 === QZ.length) throw new Error("A world-gen terrain must build at least one biome");
            const aZ = new Map;
            for (const {
                biome: GZ
              }
              of QZ) {
              var sZ;
              if ((null !== (sZ = aZ.get(GZ.key)) && void 0 !== sZ ? sZ : GZ) !== GZ) throw new Error(`A world-gen terrain built two biomes keyed "${GZ.key}"`);
              aZ.set(GZ.key, GZ)
            }
            return [...QZ]
          }
          getPrefabLootChests(ZZ, fZ, QZ, aZ, sZ) {
            const GZ = new Map;
            for (const rZ of this.prefabGenerator.getLootPrefabCentres(ZZ, fZ, QZ, aZ, this.biomeSelector)) {
              var pZ;
              if (void 0 !== sZ && rZ.prefab.name !== sZ) continue;
              const ZZ = `${Math.floor(rZ.x/this.IC)}|${Math.floor(rZ.z/this.IC)}`,
                fZ = null !== (pZ = GZ.get(ZZ)) && void 0 !== pZ ? pZ : [];
              fZ.push(rZ), GZ.set(ZZ, fZ)
            }
            const yZ = [];
            for (const rZ of GZ.values()) {
              const ZZ = Math.floor(rZ[0].x / this.IC) * this.IC,
                fZ = Math.floor(rZ[0].z / this.IC) * this.IC,
                {
                  mainBiomes: QZ,
                  nearestFixedPrefabInfoForChunk: aZ,
                  heightmapVals: sZ,
                  caveHeightmapVals: GZ
                } = this.getColumnTerrain(ZZ, fZ),
                pZ = this.prefabGenerator.getPrefabsForChunk(ZZ, fZ, sZ, QZ, GZ, aZ, this.biomeSelector);
              for (const NZ of pZ) {
                if (!rZ.some((ZZ => ZZ.x === NZ.centreX && ZZ.z === NZ.centreZ && ZZ.prefab === NZ.prefab))) continue;
                const ZZ = null !== NZ.prefab.undergroundYInterval;
                for (const {
                    x: fZ,
                    y: QZ,
                    z: aZ
                  }
                  of NZ.chestLocationToQuality.entries()) yZ.push({
                  x: fZ,
                  y: QZ,
                  z: aZ,
                  underground: ZZ,
                  Ha: NZ.prefab.name
                })
              }
            }
            return yZ
          }
          getChunkInternal(ZZ, fZ, QZ, aZ) {
            const {
              biomeInfos: sZ,
              heightmapVals: GZ,
              caveHeightmapVals: pZ,
              treesForChunk: yZ,
              chunkPrefabs: rZ,
              chunkOres: NZ,
              decodedFixedPointPrefabsForChunk: gZ,
              caveDecorations: IZ,
              surface: CZ
            } = this.getInfoForChunkColumn(fZ, aZ);
            return this.chunkFiller.fillChunk(ZZ, fZ, QZ, aZ, GZ, yZ, rZ, pZ, NZ, sZ, gZ, IZ, CZ)
          }
          getInfoForChunkColumn(ZZ, fZ) {
            var QZ, aZ, sZ;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === ZZ && this.mostRecentlyAccessedChunkColumnPos[1] === fZ) return this.mostRecentlyAccessedChunkColumn;
            const GZ = this.chunkColumnInfos.get(ZZ, fZ);
            if (GZ) return this.mostRecentlyAccessedChunkColumnPos[0] = ZZ, this.mostRecentlyAccessedChunkColumnPos[1] = fZ, this.mostRecentlyAccessedChunkColumn = GZ, GZ;
            const pZ = this.getColumnTerrain(ZZ, fZ),
              {
                mainBiomes: yZ,
                nearestFixedPrefabInfoForChunk: rZ,
                decodedFixedPointPrefabsForChunk: NZ,
                heightmapVals: gZ,
                caveHeightmapVals: IZ,
                native: CZ
              } = pZ,
              KZ = null !== CZ && void 0 !== CZ && CZ.prefabs && null !== this.nativePlacementLive ? function(ZZ, fZ, QZ) {
                const aZ = [];
                let sZ = 0;
                for (; sZ < ZZ.length;) {
                  if (sZ + Ia > ZZ.length) return null;
                  const GZ = fZ.prefabs[ZZ[sZ]],
                    pZ = ZZ[sZ + 6],
                    yZ = ZZ[sZ + 7],
                    rZ = sZ + Ia + pZ + yZ;
                  if (void 0 === GZ || pZ !== GZ.chestLocations.length || yZ !== GZ.spawnerBlockLocations.length || rZ > ZZ.length) return null;
                  const NZ = GZ.transformationsEnabled ? fZ.rotationValues[ZZ[sZ + 3]] : 0,
                    gZ = !!GZ.transformationsEnabled && fZ.mirrorValues[ZZ[sZ + 4]];
                  if (void 0 === NZ || void 0 === gZ) return null;
                  const IZ = [];
                  for (let fZ = 0; fZ < pZ; fZ++) {
                    const QZ = ga(GZ.chestLocations[fZ].qualityDistribution, ZZ[sZ + Ia + fZ]);
                    if (void 0 === QZ) return null;
                    IZ.push(QZ)
                  }
                  const CZ = [];
                  for (let fZ = 0; fZ < yZ; fZ++) {
                    const QZ = ga(GZ.spawnerBlockLocations[fZ].mobTypeDistribution, ZZ[sZ + Ia + pZ + fZ]);
                    if (void 0 === QZ) return null;
                    CZ.push(QZ)
                  }
                  const KZ = DQ(GZ, ZZ[sZ + 1], ZZ[sZ + 2], NZ, gZ);
                  aZ.push(QZ.prefabAtPoint(KZ, NZ, gZ, ZZ[sZ + 5], IZ, CZ)), sZ = rZ
                }
                return aZ
              }(CZ.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              vZ = null !== KZ && void 0 !== KZ ? KZ : this.prefabGenerator.getPrefabsForChunk(ZZ, fZ, gZ, yZ, IZ, rZ, this.biomeSelector),
              uZ = null !== CZ && void 0 !== CZ && CZ.trees ? function(ZZ) {
                const fZ = [];
                for (let QZ = 0; QZ + Ca <= ZZ.length; QZ += Ca) fZ.push({
                  treeX: ZZ[QZ],
                  treeZ: ZZ[QZ + 1],
                  trunkBase: ZZ[QZ + 2],
                  height: ZZ[QZ + 3],
                  vineDir: ZZ[QZ + 4],
                  treeType: ZZ[QZ + 5]
                });
                return fZ
              }(CZ.trees) : this.treeGenerator.getTreesForChunk(ZZ, fZ, gZ, yZ, IZ, vZ, rZ);
            let qZ = null !== (QZ = null === CZ || void 0 === CZ ? void 0 : CZ.qs) && void 0 !== QZ ? QZ : null;
            if (null === qZ) {
              qZ = yZ.biome(ZZ + Math.floor(this.IC / 2), fZ + Math.floor(this.IC / 2)).oreGenerator.getOreBlocksForChunk(ZZ, fZ)
            }
            const zZ = null !== (aZ = null === CZ || void 0 === CZ ? void 0 : CZ.ma) && void 0 !== aZ ? aZ : this.caveDecorationGenerator.getDecorationsForChunkColumn(ZZ, fZ, gZ, IZ),
              hZ = pZ.biomeInfos(),
              oZ = null !== (sZ = null === CZ || void 0 === CZ ? void 0 : CZ.surface) && void 0 !== sZ ? sZ : this.surfaceGenerator.getInfoForChunkColumn(ZZ, fZ, gZ, IZ, hZ, rZ),
              nZ = {
                biomeInfos: hZ,
                heightmapVals: gZ.viewJustInnerChunk(),
                caveHeightmapVals: IZ.viewJustInnerChunk(),
                treesForChunk: uZ,
                chunkPrefabs: vZ,
                chunkOres: qZ,
                decodedFixedPointPrefabsForChunk: NZ,
                caveDecorations: zZ,
                surface: oZ
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = ZZ, this.mostRecentlyAccessedChunkColumnPos[1] = fZ, this.mostRecentlyAccessedChunkColumn = nZ, this.chunkColumnInfos.set(ZZ, fZ, nZ), nZ
          }
          getColumnTerrain(ZZ, fZ) {
            var QZ, sZ;
            return null !== (QZ = null === (sZ = this.nativeColumnTerrain) || void 0 === sZ ? void 0 : sZ.make(ZZ, fZ)) && void 0 !== QZ ? QZ : function(ZZ, fZ, QZ) {
              const sZ = ZZ.closestBiomesForChunk(fZ, QZ),
                {
                  nearestFixedPrefabInfoForChunk: pZ,
                  decodedFixedPointPrefabsForChunk: yZ
                } = ZZ.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(fZ, QZ),
                rZ = ZZ.heightmapGenerator(sZ, pZ),
                NZ = aZ.r.create(ZZ.IC, [fZ, QZ], GZ.d.NumFields, rZ),
                gZ = ZZ.caveGenerator.getCaveHeightmapVals(fZ, QZ, NZ),
                IZ = new BQ(sZ);
              return {
                mainBiomes: IZ,
                nearestFixedPrefabInfoForChunk: pZ,
                decodedFixedPointPrefabsForChunk: yZ,
                heightmapVals: NZ,
                caveHeightmapVals: gZ,
                biomeInfos: () => ZZ.biomeSelector.getBiomeInfoForChunkFill(fZ, QZ, IZ),
                native: null
              }
            }(this.terrainParts, ZZ, fZ)
          }
          getClosestBiomesForChunk(ZZ, fZ) {
            return aZ.v.create(this.IC, [ZZ, fZ], this.biomeSelector)
          }
        }
      },
      66892: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          A: () => yZ,
          D: () => rZ,
          G: () => NZ,
          J: () => GZ,
          M: () => sZ,
          O: () => pZ,
          P: () => bZ,
          Q: () => LZ,
          U: () => JZ,
          W: () => WZ,
          _: () => hZ,
          b: () => oZ,
          c: () => vZ,
          cb: () => zZ,
          f: () => uZ,
          i: () => KZ,
          m: () => aZ,
          q: () => CZ,
          t: () => IZ,
          x: () => gZ
        });
        const aZ = 16,
          sZ = 1,
          GZ = 2,
          pZ = 4,
          yZ = sZ | GZ | pZ,
          rZ = 8,
          NZ = 16,
          gZ = rZ,
          IZ = !0,
          CZ = !0,
          KZ = 0,
          vZ = 1,
          uZ = 2;
        let qZ = null;

        function zZ(ZZ, fZ) {
          const QZ = qZ;
          qZ = ZZ;
          try {
            return fZ()
          } finally {
            qZ = QZ
          }
        }

        function hZ() {
          return qZ
        }
        class oZ {
          constructor(ZZ, fZ) {
            this.backend = ZZ, this.add = fZ, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation && this.register(), this.id
          }
          register() {
            const ZZ = this.backend.generation;
            this.id = this.add(), this.generation = ZZ
          }
        }
        class nZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            this.backend = ZZ, this.registration = void 0, this.registration = new oZ(ZZ, (() => void 0 === sZ ? ZZ.addOctaves(fZ, QZ, aZ) : ZZ.addThreshold(fZ, QZ, aZ, sZ.remaining, sZ.low, sZ.high)))
          }
          getOctaves(ZZ, fZ) {
            return this.backend.octaves(this.registration.idNow(), ZZ, fZ)
          }
        }

        function JZ(ZZ, fZ, QZ) {
          const aZ = qZ;
          if (null === aZ) return null;
          const sZ = fZ.map(((fZ, QZ) => `${ZZ}${QZ}`)),
            GZ = fZ.map((ZZ => {
              let {
                amplitude: fZ
              } = ZZ;
              return fZ
            })),
            pZ = fZ.map((ZZ => {
              let {
                frequency: fZ
              } = ZZ;
              return fZ
            }));
          return new nZ(aZ, sZ, GZ, pZ, QZ)
        }
        class cZ {
          constructor(ZZ, fZ) {
            this.backend = ZZ, this.registration = void 0, this.registration = new oZ(ZZ, (() => ZZ.addCaves(fZ)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(ZZ, fZ, QZ) {
            return this.backend.cavesChunk(this.registration.idNow(), ZZ, fZ, QZ)
          }
          column(ZZ, fZ, QZ, aZ) {
            return this.backend.cavesColumn(this.registration.idNow(), ZZ, fZ, QZ, aZ)
          }
        }

        function bZ(ZZ) {
          return null === qZ ? null : new cZ(qZ, ZZ)
        }
        class AZ {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            this.backend = ZZ, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== aZ, this.placement = sZ, this.registration = new oZ(ZZ, (() => ZZ.addTerrain(fZ, null === QZ ? null : QZ.idNow(), aZ, null === sZ ? null : sZ.spec)))
          }
          chunk(ZZ, fZ, QZ) {
            return this.backend.terrainChunk(this.registration.idNow(), ZZ, fZ, QZ)
          }
          column(ZZ, fZ, QZ, aZ, sZ) {
            return this.backend.terrainColumn(this.registration.idNow(), ZZ, fZ, QZ, aZ, sZ)
          }
          surface(ZZ, fZ, QZ) {
            return this.backend.terrainSurface(this.registration.idNow(), ZZ, fZ, QZ)
          }
        }

        function WZ(ZZ, fZ, QZ, aZ) {
          const sZ = qZ;
          if (null === sZ) return null;
          const GZ = ZZ();
          return null === GZ ? null : new AZ(sZ, GZ, fZ, null === fZ ? null : QZ(), null === fZ ? null : aZ())
        }
        class SZ {
          constructor(ZZ, fZ) {
            this.backend = ZZ, this.registration = void 0, this.registration = new oZ(ZZ, (() => ZZ.addLoot(fZ)))
          }
          chest(ZZ, fZ, QZ, aZ) {
            return this.backend.lootChest(this.registration.idNow(), ZZ, fZ, QZ, aZ)
          }
        }

        function LZ(ZZ) {
          const fZ = qZ;
          if (null === fZ) return null;
          const QZ = ZZ();
          return null === QZ ? null : new SZ(fZ, QZ)
        }
      },
      66880: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          c: () => DZ,
          f: () => SZ,
          i: () => AZ,
          j: () => WZ,
          n: () => dZ,
          r: () => PZ,
          v: () => XZ,
          y: () => JZ,
          A: () => nZ,
          D: () => bZ,
          E: () => qZ,
          G: () => cZ,
          J: () => oZ,
          L: () => hZ
        });
        var aZ = QZ(66852),
          sZ = QZ.n(aZ);
        const GZ = .5 * (Math.sqrt(3) - 1),
          pZ = (3 - Math.sqrt(3)) / 6,
          yZ = 1 / 3,
          rZ = 1 / 6,
          NZ = (Math.sqrt(5) - 1) / 4,
          gZ = (5 - Math.sqrt(5)) / 20,
          IZ = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          CZ = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const KZ = class {
          constructor() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const fZ = "function" == typeof ZZ ? ZZ : function(ZZ) {
              let fZ = 0,
                QZ = 0,
                aZ = 0,
                sZ = 1;
              const GZ = function() {
                let ZZ = 4022871197;
                return function(fZ) {
                  fZ = fZ.toString();
                  for (let QZ = 0; QZ < fZ.length; QZ++) {
                    ZZ += fZ.charCodeAt(QZ);
                    let aZ = .02519603282416938 * ZZ;
                    ZZ = aZ >>> 0, aZ -= ZZ, aZ *= ZZ, ZZ = aZ >>> 0, aZ -= ZZ, ZZ += 4294967296 * aZ
                  }
                  return 2.3283064365386963e-10 * (ZZ >>> 0)
                }
              }();
              fZ = GZ(" "), QZ = GZ(" "), aZ = GZ(" "), fZ -= GZ(ZZ), fZ < 0 && (fZ += 1);
              QZ -= GZ(ZZ), QZ < 0 && (QZ += 1);
              aZ -= GZ(ZZ), aZ < 0 && (aZ += 1);
              return function() {
                const ZZ = 2091639 * fZ + 2.3283064365386963e-10 * sZ;
                return fZ = QZ, QZ = aZ, aZ = ZZ - (sZ = 0 | ZZ)
              }
            }(ZZ);
            this.p = function(ZZ) {
              const fZ = new Uint8Array(256);
              for (let QZ = 0; QZ < 256; QZ++) fZ[QZ] = QZ;
              for (let QZ = 0; QZ < 255; QZ++) {
                const aZ = QZ + ~~(ZZ() * (256 - QZ)),
                  sZ = fZ[QZ];
                fZ[QZ] = fZ[aZ], fZ[aZ] = sZ
              }
              return fZ
            }(fZ), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let QZ = 0; QZ < 512; QZ++) this.perm[QZ] = this.p[255 & QZ], this.permMod12[QZ] = this.perm[QZ] % 12
          }
          noise2D(ZZ, fZ) {
            const QZ = this.permMod12,
              aZ = this.perm;
            let sZ = 0,
              yZ = 0,
              rZ = 0;
            const NZ = (ZZ + fZ) * GZ,
              gZ = Math.floor(ZZ + NZ),
              CZ = Math.floor(fZ + NZ),
              KZ = (gZ + CZ) * pZ,
              vZ = ZZ - (gZ - KZ),
              uZ = fZ - (CZ - KZ);
            let qZ, zZ;
            vZ > uZ ? (qZ = 1, zZ = 0) : (qZ = 0, zZ = 1);
            const hZ = vZ - qZ + pZ,
              oZ = uZ - zZ + pZ,
              nZ = vZ - 1 + 2 * pZ,
              JZ = uZ - 1 + 2 * pZ,
              cZ = 255 & gZ,
              bZ = 255 & CZ;
            let AZ = .5 - vZ * vZ - uZ * uZ;
            if (AZ >= 0) {
              const ZZ = 3 * QZ[cZ + aZ[bZ]];
              AZ *= AZ, sZ = AZ * AZ * (IZ[ZZ] * vZ + IZ[ZZ + 1] * uZ)
            }
            let WZ = .5 - hZ * hZ - oZ * oZ;
            if (WZ >= 0) {
              const ZZ = 3 * QZ[cZ + qZ + aZ[bZ + zZ]];
              WZ *= WZ, yZ = WZ * WZ * (IZ[ZZ] * hZ + IZ[ZZ + 1] * oZ)
            }
            let SZ = .5 - nZ * nZ - JZ * JZ;
            if (SZ >= 0) {
              const ZZ = 3 * QZ[cZ + 1 + aZ[bZ + 1]];
              SZ *= SZ, rZ = SZ * SZ * (IZ[ZZ] * nZ + IZ[ZZ + 1] * JZ)
            }
            return 70 * (sZ + yZ + rZ)
          }
          noise3D(ZZ, fZ, QZ) {
            const aZ = this.permMod12,
              sZ = this.perm;
            let GZ, pZ, NZ, gZ;
            const CZ = (ZZ + fZ + QZ) * yZ,
              KZ = Math.floor(ZZ + CZ),
              vZ = Math.floor(fZ + CZ),
              uZ = Math.floor(QZ + CZ),
              qZ = (KZ + vZ + uZ) * rZ,
              zZ = ZZ - (KZ - qZ),
              hZ = fZ - (vZ - qZ),
              oZ = QZ - (uZ - qZ);
            let nZ, JZ, cZ, bZ, AZ, WZ;
            zZ >= hZ ? hZ >= oZ ? (nZ = 1, JZ = 0, cZ = 0, bZ = 1, AZ = 1, WZ = 0) : zZ >= oZ ? (nZ = 1, JZ = 0, cZ = 0, bZ = 1, AZ = 0, WZ = 1) : (nZ = 0, JZ = 0, cZ = 1, bZ = 1, AZ = 0, WZ = 1) : hZ < oZ ? (nZ = 0, JZ = 0, cZ = 1, bZ = 0, AZ = 1, WZ = 1) : zZ < oZ ? (nZ = 0, JZ = 1, cZ = 0, bZ = 0, AZ = 1, WZ = 1) : (nZ = 0, JZ = 1, cZ = 0, bZ = 1, AZ = 1, WZ = 0);
            const SZ = zZ - nZ + rZ,
              LZ = hZ - JZ + rZ,
              eZ = oZ - cZ + rZ,
              MZ = zZ - bZ + 2 * rZ,
              XZ = hZ - AZ + 2 * rZ,
              dZ = oZ - WZ + 2 * rZ,
              EZ = zZ - 1 + .5,
              tZ = hZ - 1 + .5,
              iZ = oZ - 1 + .5,
              HZ = 255 & KZ,
              PZ = 255 & vZ,
              UZ = 255 & uZ;
            let kZ = .6 - zZ * zZ - hZ * hZ - oZ * oZ;
            if (kZ < 0) GZ = 0;
            else {
              const ZZ = 3 * aZ[HZ + sZ[PZ + sZ[UZ]]];
              kZ *= kZ, GZ = kZ * kZ * (IZ[ZZ] * zZ + IZ[ZZ + 1] * hZ + IZ[ZZ + 2] * oZ)
            }
            let VZ = .6 - SZ * SZ - LZ * LZ - eZ * eZ;
            if (VZ < 0) pZ = 0;
            else {
              const ZZ = 3 * aZ[HZ + nZ + sZ[PZ + JZ + sZ[UZ + cZ]]];
              VZ *= VZ, pZ = VZ * VZ * (IZ[ZZ] * SZ + IZ[ZZ + 1] * LZ + IZ[ZZ + 2] * eZ)
            }
            let DZ = .6 - MZ * MZ - XZ * XZ - dZ * dZ;
            if (DZ < 0) NZ = 0;
            else {
              const ZZ = 3 * aZ[HZ + bZ + sZ[PZ + AZ + sZ[UZ + WZ]]];
              DZ *= DZ, NZ = DZ * DZ * (IZ[ZZ] * MZ + IZ[ZZ + 1] * XZ + IZ[ZZ + 2] * dZ)
            }
            let YZ = .6 - EZ * EZ - tZ * tZ - iZ * iZ;
            if (YZ < 0) gZ = 0;
            else {
              const ZZ = 3 * aZ[HZ + 1 + sZ[PZ + 1 + sZ[UZ + 1]]];
              YZ *= YZ, gZ = YZ * YZ * (IZ[ZZ] * EZ + IZ[ZZ + 1] * tZ + IZ[ZZ + 2] * iZ)
            }
            return 32 * (GZ + pZ + NZ + gZ)
          }
          noise4D(ZZ, fZ, QZ, aZ) {
            const sZ = this.perm;
            let GZ, pZ, yZ, rZ, IZ;
            const KZ = (ZZ + fZ + QZ + aZ) * NZ,
              vZ = Math.floor(ZZ + KZ),
              uZ = Math.floor(fZ + KZ),
              qZ = Math.floor(QZ + KZ),
              zZ = Math.floor(aZ + KZ),
              hZ = (vZ + uZ + qZ + zZ) * gZ,
              oZ = ZZ - (vZ - hZ),
              nZ = fZ - (uZ - hZ),
              JZ = QZ - (qZ - hZ),
              cZ = aZ - (zZ - hZ);
            let bZ = 0,
              AZ = 0,
              WZ = 0,
              SZ = 0;
            oZ > nZ ? bZ++ : AZ++, oZ > JZ ? bZ++ : WZ++, oZ > cZ ? bZ++ : SZ++, nZ > JZ ? AZ++ : WZ++, nZ > cZ ? AZ++ : SZ++, JZ > cZ ? WZ++ : SZ++;
            const LZ = bZ >= 3 ? 1 : 0,
              eZ = AZ >= 3 ? 1 : 0,
              MZ = WZ >= 3 ? 1 : 0,
              XZ = SZ >= 3 ? 1 : 0,
              dZ = bZ >= 2 ? 1 : 0,
              EZ = AZ >= 2 ? 1 : 0,
              tZ = WZ >= 2 ? 1 : 0,
              iZ = SZ >= 2 ? 1 : 0,
              HZ = bZ >= 1 ? 1 : 0,
              PZ = AZ >= 1 ? 1 : 0,
              UZ = WZ >= 1 ? 1 : 0,
              kZ = SZ >= 1 ? 1 : 0,
              VZ = oZ - LZ + gZ,
              DZ = nZ - eZ + gZ,
              YZ = JZ - MZ + gZ,
              OZ = cZ - XZ + gZ,
              FZ = oZ - dZ + 2 * gZ,
              TZ = nZ - EZ + 2 * gZ,
              RZ = JZ - tZ + 2 * gZ,
              mZ = cZ - iZ + 2 * gZ,
              lZ = oZ - HZ + 3 * gZ,
              xZ = nZ - PZ + 3 * gZ,
              wZ = JZ - UZ + 3 * gZ,
              jZ = cZ - kZ + 3 * gZ,
              BZ = oZ - 1 + 4 * gZ,
              Zf = nZ - 1 + 4 * gZ,
              ff = JZ - 1 + 4 * gZ,
              Qf = cZ - 1 + 4 * gZ,
              af = 255 & vZ,
              sf = 255 & uZ,
              Gf = 255 & qZ,
              pf = 255 & zZ;
            let yf = .6 - oZ * oZ - nZ * nZ - JZ * JZ - cZ * cZ;
            if (yf < 0) GZ = 0;
            else {
              const ZZ = sZ[af + sZ[sf + sZ[Gf + sZ[pf]]]] % 32 * 4;
              yf *= yf, GZ = yf * yf * (CZ[ZZ] * oZ + CZ[ZZ + 1] * nZ + CZ[ZZ + 2] * JZ + CZ[ZZ + 3] * cZ)
            }
            let rf = .6 - VZ * VZ - DZ * DZ - YZ * YZ - OZ * OZ;
            if (rf < 0) pZ = 0;
            else {
              const ZZ = sZ[af + LZ + sZ[sf + eZ + sZ[Gf + MZ + sZ[pf + XZ]]]] % 32 * 4;
              rf *= rf, pZ = rf * rf * (CZ[ZZ] * VZ + CZ[ZZ + 1] * DZ + CZ[ZZ + 2] * YZ + CZ[ZZ + 3] * OZ)
            }
            let Nf = .6 - FZ * FZ - TZ * TZ - RZ * RZ - mZ * mZ;
            if (Nf < 0) yZ = 0;
            else {
              const ZZ = sZ[af + dZ + sZ[sf + EZ + sZ[Gf + tZ + sZ[pf + iZ]]]] % 32 * 4;
              Nf *= Nf, yZ = Nf * Nf * (CZ[ZZ] * FZ + CZ[ZZ + 1] * TZ + CZ[ZZ + 2] * RZ + CZ[ZZ + 3] * mZ)
            }
            let gf = .6 - lZ * lZ - xZ * xZ - wZ * wZ - jZ * jZ;
            if (gf < 0) rZ = 0;
            else {
              const ZZ = sZ[af + HZ + sZ[sf + PZ + sZ[Gf + UZ + sZ[pf + kZ]]]] % 32 * 4;
              gf *= gf, rZ = gf * gf * (CZ[ZZ] * lZ + CZ[ZZ + 1] * xZ + CZ[ZZ + 2] * wZ + CZ[ZZ + 3] * jZ)
            }
            let If = .6 - BZ * BZ - Zf * Zf - ff * ff - Qf * Qf;
            if (If < 0) IZ = 0;
            else {
              const ZZ = sZ[af + 1 + sZ[sf + 1 + sZ[Gf + 1 + sZ[pf + 1]]]] % 32 * 4;
              If *= If, IZ = If * If * (CZ[ZZ] * BZ + CZ[ZZ + 1] * Zf + CZ[ZZ + 2] * ff + CZ[ZZ + 3] * Qf)
            }
            return 27 * (GZ + pZ + yZ + rZ + IZ)
          }
        };
        var vZ = QZ(66884),
          uZ = QZ(66892);

        function qZ(ZZ, fZ, QZ) {
          return Math.abs(ZZ[0] - fZ) + Math.abs(ZZ[1] - QZ)
        }

        function zZ(ZZ, fZ) {
          const QZ = ZZ[0] - fZ[0],
            aZ = ZZ[1] - fZ[1];
          return QZ * QZ + aZ * aZ
        }

        function hZ(ZZ, fZ, QZ) {
          const aZ = ZZ[0] - fZ,
            sZ = ZZ[1] - QZ;
          return aZ * aZ + sZ * sZ
        }

        function oZ(ZZ, fZ, QZ) {
          const aZ = ZZ[0] - fZ,
            sZ = ZZ[1] - QZ;
          return Math.sqrt(aZ * aZ + sZ * sZ)
        }

        function nZ(ZZ, fZ, QZ) {
          const aZ = zZ(fZ, QZ),
            sZ = ((ZZ[0] - fZ[0]) * (QZ[0] - fZ[0]) + (ZZ[1] - fZ[1]) * (QZ[1] - fZ[1])) / aZ;
          let GZ, pZ, yZ;
          return sZ < 0 ? (GZ = fZ[0], pZ = fZ[1], yZ = 0) : sZ > 1 ? (GZ = QZ[0], pZ = QZ[1], yZ = 1) : (GZ = fZ[0] + sZ * (QZ[0] - fZ[0]), pZ = fZ[1] + sZ * (QZ[1] - fZ[1]), yZ = sZ), {
            lg: oZ(ZZ, GZ, pZ),
            fracAlong: yZ,
            lineSegmentLength: Math.sqrt(aZ)
          }
        }

        function JZ(ZZ, fZ, QZ) {
          const aZ = zZ(fZ, QZ),
            sZ = ((ZZ[0] - fZ[0]) * (QZ[0] - fZ[0]) + (ZZ[1] - fZ[1]) * (QZ[1] - fZ[1])) / aZ;
          return oZ(ZZ, fZ[0] + sZ * (QZ[0] - fZ[0]), fZ[1] + sZ * (QZ[1] - fZ[1]))
        }

        function cZ(ZZ) {
          if (Math.abs(ZZ[0]) < 1e-4) ZZ[0] = 0, ZZ[1] = 1;
          else {
            const fZ = Math.sqrt(ZZ[0] * ZZ[0] + ZZ[1] * ZZ[1]);
            ZZ[0] = ZZ[0] / fZ, ZZ[1] = ZZ[1] / fZ
          }
        }

        function bZ(ZZ) {
          let fZ = 0;
          for (const {
              amplitude: QZ
            }
            of ZZ.customOctaves) fZ += QZ;
          return fZ
        }
        class AZ {
          constructor(ZZ, fZ) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== fZ, "Seed must be defined"), this.customOctaves = ZZ, this.seed = fZ, this.native = (0, uZ.U)(fZ, ZZ), null === this.native)
              for (let QZ = 0; QZ < ZZ.length; QZ++) this._simplexes.push(new KZ(`${fZ}${QZ}`))
          }
          maxMagnitude() {
            let ZZ = 1;
            for (const {
                amplitude: fZ
              }
              of this.customOctaves) ZZ += Math.abs(fZ);
            return ZZ
          }
          getOctaves(ZZ, fZ) {
            if (null !== this.native) return this.native.getOctaves(ZZ, fZ);
            let QZ = 0;
            for (let aZ = 0; aZ < this.customOctaves.length; aZ++) {
              const {
                amplitude: sZ,
                frequency: GZ
              } = this.customOctaves[aZ];
              QZ += this._simplexes[aZ].noise2D(ZZ * GZ, fZ * GZ) * sZ
            }
            return QZ
          }
        }
        class WZ {
          constructor(ZZ, fZ, QZ) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== QZ, "Seed must be defined"), this.customOctaves = ZZ, this.threshold = fZ, this.remainingAmplitudes = new Array(ZZ.length);
            let aZ = 0;
            for (let sZ = this.remainingAmplitudes.length - 1; sZ >= 0; sZ--) aZ += this.customOctaves[sZ].amplitude, this.remainingAmplitudes[sZ] = aZ;
            if (this.native = (0, uZ.U)(QZ, ZZ, {
                remaining: this.remainingAmplitudes,
                low: fZ.low,
                high: fZ.high
              }), null === this.native)
              for (let sZ = 0; sZ < ZZ.length; sZ++) this._simplexes.push(new KZ(`${QZ}${sZ}`))
          }
          getOctaves(ZZ, fZ) {
            if (null !== this.native) return this.native.getOctaves(ZZ, fZ);
            let QZ = 0;
            for (let aZ = 0; aZ < this.customOctaves.length; aZ++) {
              if (QZ - this.remainingAmplitudes[aZ] > this.threshold.high || QZ + this.remainingAmplitudes[aZ] < this.threshold.low) return vZ.b;
              const {
                amplitude: sZ,
                frequency: GZ
              } = this.customOctaves[aZ];
              QZ += this._simplexes[aZ].noise2D(ZZ * GZ, fZ * GZ) * sZ
            }
            return QZ
          }
        }
        class SZ {
          constructor(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(ZZ * ZZ);
            this.chunkBottomLeft = fZ, this.array = void 0, this.array = sZ()(QZ, [ZZ, ZZ])
          }
          set(ZZ, fZ, QZ) {
            this.array.set(ZZ - this.chunkBottomLeft[0], fZ - this.chunkBottomLeft[1], QZ)
          }
          get(ZZ, fZ) {
            return this.array.get(ZZ - this.chunkBottomLeft[0], fZ - this.chunkBottomLeft[1])
          }
          int16DataAt(ZZ, fZ) {
            return this.chunkBottomLeft[0] === ZZ && this.chunkBottomLeft[1] === fZ ? this.array.data : null
          }
        }
        class LZ {
          constructor(ZZ, fZ, QZ, aZ) {
            let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(ZZ * ZZ * QZ * aZ);
            if (this.chunkBottomLeft = fZ, this.chunkTopRight = void 0, this.array = void 0, GZ.length !== ZZ * ZZ * QZ * aZ) throw new Error(`Int16FourDArray data holds ${GZ.length} values, not ${ZZ*ZZ*QZ*aZ}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + ZZ - 1, this.chunkBottomLeft[1] + ZZ - 1], this.array = sZ()(GZ, [ZZ, ZZ, QZ, aZ])
          }
          isInBounds(ZZ, fZ) {
            return ZZ >= this.chunkBottomLeft[0] && ZZ <= this.chunkTopRight[0] && fZ >= this.chunkBottomLeft[1] && fZ <= this.chunkTopRight[1]
          }
          set(ZZ, fZ, QZ, aZ, sZ) {
            this.array.set(ZZ - this.chunkBottomLeft[0], fZ - this.chunkBottomLeft[1], QZ, aZ, sZ)
          }
          get(ZZ, fZ, QZ, aZ) {
            return this.array.get(ZZ - this.chunkBottomLeft[0], fZ - this.chunkBottomLeft[1], QZ, aZ)
          }
          int16DataAt(ZZ, fZ) {
            return this.chunkBottomLeft[0] === ZZ && this.chunkBottomLeft[1] === fZ ? this.array.data : null
          }
          fill(ZZ) {
            for (let fZ = 0; fZ < this.array.shape[0]; fZ++)
              for (let QZ = 0; QZ < this.array.shape[1]; QZ++)
                for (let aZ = 0; aZ < this.array.shape[2]; aZ++)
                  for (let sZ = 0; sZ < this.array.shape[3]; sZ++) this.array.set(fZ, QZ, aZ, sZ, ZZ)
          }
        }
        class eZ {
          constructor(ZZ, fZ, QZ) {
            let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(ZZ * ZZ * QZ);
            this.chunkBottomLeft = fZ, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + ZZ - 1, this.chunkBottomLeft[1] + ZZ - 1], this.array = sZ()(aZ, [ZZ, ZZ, QZ])
          }
          isInBounds(ZZ, fZ) {
            return ZZ >= this.chunkBottomLeft[0] && ZZ <= this.chunkTopRight[0] && fZ >= this.chunkBottomLeft[1] && fZ <= this.chunkTopRight[1]
          }
          set(ZZ, fZ, QZ, aZ) {
            this.array.set(ZZ - this.chunkBottomLeft[0], fZ - this.chunkBottomLeft[1], QZ, aZ)
          }
          get(ZZ, fZ, QZ) {
            return this.array.get(ZZ - this.chunkBottomLeft[0], fZ - this.chunkBottomLeft[1], QZ)
          }
          int16DataAt(ZZ, fZ) {
            return this.chunkBottomLeft[0] === ZZ && this.chunkBottomLeft[1] === fZ ? this.array.data : null
          }
        }
        class MZ {
          constructor(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = fZ, this.needOutsideChunkDist = QZ, this.chunkTopRight = void 0, this.array = void 0;
            const aZ = ZZ + 2 * QZ,
              GZ = new Array(aZ * aZ);
            this.chunkTopRight = [this.chunkBottomLeft[0] + ZZ - 1, this.chunkBottomLeft[1] + ZZ - 1], this.array = sZ()(GZ, [aZ, aZ])
          }
          isInBounds(ZZ, fZ) {
            return ZZ >= this.chunkBottomLeft[0] && ZZ <= this.chunkTopRight[0] && fZ >= this.chunkBottomLeft[1] && fZ <= this.chunkTopRight[1]
          }
          set(ZZ, fZ, QZ) {
            this.array.set(ZZ - this.chunkBottomLeft[0] + this.needOutsideChunkDist, fZ - this.chunkBottomLeft[1] + this.needOutsideChunkDist, QZ)
          }
          get(ZZ, fZ) {
            return this.array.get(ZZ - this.chunkBottomLeft[0] + this.needOutsideChunkDist, fZ - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class XZ {
          constructor(ZZ, fZ) {
            this.innerContiguousArray = ZZ, this.generator = fZ, this.outerSparseArray = []
          }
          static create(ZZ, fZ, QZ) {
            const aZ = new MZ(ZZ, fZ);
            for (let sZ = fZ[0]; sZ < fZ[0] + ZZ; sZ++)
              for (let GZ = fZ[1]; GZ < fZ[1] + ZZ; GZ++) {
                const ZZ = QZ.generate(sZ, GZ);
                aZ.set(sZ, GZ, ZZ)
              }
            return new XZ(aZ, QZ)
          }
          getOrGenerate(ZZ, fZ) {
            var QZ;
            if (this.innerContiguousArray.isInBounds(ZZ, fZ)) return this.innerContiguousArray.get(ZZ, fZ);
            let aZ = null === (QZ = this.outerSparseArray[ZZ]) || void 0 === QZ ? void 0 : QZ[fZ];
            return void 0 !== aZ || (aZ = this.generator.generate(ZZ, fZ), this.outerSparseArray[ZZ] || (this.outerSparseArray[ZZ] = []), this.outerSparseArray[ZZ][fZ] = aZ), aZ
          }
        }
        class dZ {
          constructor(ZZ) {
            this.generator = ZZ, this.cache = new Map
          }
          getOrGenerate(ZZ, fZ) {
            let QZ = this.cache.get(ZZ);
            if (void 0 !== QZ) {
              const ZZ = QZ.get(fZ);
              if (void 0 !== ZZ) return ZZ
            } else QZ = new Map, this.cache.set(ZZ, QZ);
            const aZ = this.generator.generate(ZZ, fZ);
            return QZ.set(fZ, aZ), aZ
          }
        }
        class EZ {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(ZZ, fZ) {
            if (ZZ !== this.lastX || fZ !== this.lastZ) {
              var QZ;
              const aZ = null === (QZ = this.columns[ZZ]) || void 0 === QZ ? void 0 : QZ[fZ];
              if (void 0 === aZ) return;
              this.keep(ZZ, fZ, aZ)
            }
            return this.lastColumn
          }
          getOrCreate(ZZ, fZ) {
            return ZZ === this.lastX && fZ === this.lastZ || this.keep(ZZ, fZ, (this.columns[ZZ] ??= [])[fZ] ??= []), this.lastColumn
          }
          keep(ZZ, fZ, QZ) {
            this.lastX = ZZ, this.lastZ = fZ, this.lastColumn = QZ
          }
        }
        class tZ {
          constructor() {
            this.columns = new EZ
          }
          get(ZZ, fZ, QZ) {
            var aZ;
            return null === (aZ = this.columns.get(ZZ, fZ)) || void 0 === aZ ? void 0 : aZ[QZ]
          }
          set(ZZ, fZ, QZ, aZ) {
            this.columns.getOrCreate(ZZ, fZ)[QZ] = aZ
          }
        }
        class iZ {
          constructor(ZZ, fZ) {
            this.outerSparseArray = ZZ, this.innerContiguousArray = fZ
          }
          get(ZZ, fZ, QZ) {
            if (this.innerContiguousArray.isInBounds(ZZ, fZ)) return this.innerContiguousArray.get(ZZ, fZ, QZ);
            const aZ = this.outerSparseArray.get(ZZ, fZ, QZ);
            if (void 0 === aZ) throw new Error(`Number not found for x=${ZZ}, z=${fZ}, thirdIndex=${QZ}`);
            return aZ
          }
          int16DataAt(ZZ, fZ) {
            return this.innerContiguousArray.int16DataAt(ZZ, fZ)
          }
        }
        const HZ = new class {
          get(ZZ, fZ, QZ) {}
        };
        class PZ {
          constructor(ZZ, fZ) {
            this.innerContiguousArray = ZZ, this.generator = fZ, this.outerSparseArray = new tZ
          }
          static create(ZZ, fZ, QZ, aZ) {
            const sZ = new eZ(ZZ, fZ, QZ);
            for (let GZ = fZ[0]; GZ < fZ[0] + ZZ; GZ++)
              for (let QZ = fZ[1]; QZ < fZ[1] + ZZ; QZ++) aZ.generateAndSet(GZ, QZ, sZ);
            return new PZ(sZ, aZ)
          }
          static fromInner(ZZ, fZ, QZ, aZ, sZ) {
            return new PZ(new eZ(fZ, QZ, aZ, ZZ), sZ)
          }
          getOrGenerate(ZZ, fZ, QZ) {
            if (this.innerContiguousArray.isInBounds(ZZ, fZ)) return this.innerContiguousArray.get(ZZ, fZ, QZ);
            {
              const aZ = this.outerSparseArray.get(ZZ, fZ, QZ);
              if (void 0 !== aZ) return aZ
            }
            return this.generator.generateAndSet(ZZ, fZ, this.outerSparseArray), this.outerSparseArray.get(ZZ, fZ, QZ)
          }
          viewJustInnerChunk() {
            return new iZ(HZ, this.innerContiguousArray)
          }
        }
        class UZ {
          constructor() {
            this.columns = new EZ
          }
          get(ZZ, fZ, QZ, aZ) {
            var sZ, GZ;
            return null === (sZ = this.columns.get(ZZ, fZ)) || void 0 === sZ || null === (GZ = sZ[QZ]) || void 0 === GZ ? void 0 : GZ[aZ]
          }
          set(ZZ, fZ, QZ, aZ, sZ) {
            const GZ = this.columns.getOrCreate(ZZ, fZ);
            GZ[QZ] || (GZ[QZ] = []), GZ[QZ][aZ] = sZ
          }
        }
        class kZ {
          constructor(ZZ, fZ) {
            this.outerSparseArray = ZZ, this.innerContiguousArray = fZ
          }
          get(ZZ, fZ, QZ, aZ) {
            if (this.innerContiguousArray.isInBounds(ZZ, fZ)) return this.innerContiguousArray.get(ZZ, fZ, QZ, aZ);
            const sZ = this.outerSparseArray.get(ZZ, fZ, QZ, aZ);
            if (void 0 === sZ) throw new Error(`Number not found for x=${ZZ}, z=${fZ}, thirdIndex=${QZ}, fourthIndex=${aZ}`);
            return sZ
          }
          int16DataAt(ZZ, fZ) {
            return this.innerContiguousArray.int16DataAt(ZZ, fZ)
          }
        }
        const VZ = new class {
          get(ZZ, fZ, QZ, aZ) {}
        };
        class DZ {
          constructor(ZZ, fZ) {
            this.innerContiguousArray = ZZ, this.generator = fZ, this.outerSparseArray = new UZ
          }
          static create(ZZ, fZ, QZ, aZ, sZ) {
            const GZ = new LZ(ZZ, fZ, QZ, aZ);
            for (let pZ = fZ[0]; pZ < fZ[0] + ZZ; pZ++)
              for (let QZ = fZ[1]; QZ < fZ[1] + ZZ; QZ++) sZ.generateAndSet(pZ, QZ, GZ);
            return new DZ(GZ, sZ)
          }
          static fromInner(ZZ, fZ, QZ, aZ, sZ, GZ) {
            const pZ = new LZ(fZ, QZ, aZ, sZ, ZZ);
            return new DZ(pZ, GZ)
          }
          getOrGenerate(ZZ, fZ, QZ, aZ) {
            if (this.innerContiguousArray.isInBounds(ZZ, fZ)) return this.innerContiguousArray.get(ZZ, fZ, QZ, aZ);
            {
              const sZ = this.outerSparseArray.get(ZZ, fZ, QZ, aZ);
              if (void 0 !== sZ) return sZ
            }
            return this.generator.generateAndSet(ZZ, fZ, this.outerSparseArray), this.outerSparseArray.get(ZZ, fZ, QZ, aZ)
          }
          viewJustInnerChunk() {
            return new kZ(VZ, this.innerContiguousArray)
          }
        }
      },
      66884: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          b: () => rZ,
          f: () => pZ,
          j: () => NZ,
          n: () => GZ,
          p: () => yZ,
          t: () => sZ,
          u: () => aZ
        });
        const aZ = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          sZ = -1e4,
          GZ = 1e4,
          pZ = 15,
          yZ = -1e4,
          rZ = -1e4,
          NZ = 2
      },
      66898: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          b: () => sZ,
          d: () => aZ,
          f: () => rZ,
          j: () => yZ,
          m: () => pZ,
          o: () => GZ
        });
        let aZ = function(ZZ) {
            return ZZ[ZZ.GroundHeight = 0] = "GroundHeight", ZZ[ZZ.WaterHeight = 1] = "WaterHeight", ZZ[ZZ.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", ZZ[ZZ.IsLake = 3] = "IsLake", ZZ[ZZ.NumFields = 4] = "NumFields", ZZ
          }({}),
          sZ = function(ZZ) {
            return ZZ[ZZ.FloorY = 0] = "FloorY", ZZ[ZZ.CeilingY = 1] = "CeilingY", ZZ[ZZ.NumFields = 2] = "NumFields", ZZ
          }({});
        const GZ = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let pZ = function(ZZ) {
            return ZZ[ZZ.SURFACE = 0] = "SURFACE", ZZ[ZZ.UNDERGROUND = 1] = "UNDERGROUND", ZZ
          }({}),
          yZ = function(ZZ) {
            return ZZ[ZZ.HIGH = 0] = "HIGH", ZZ[ZZ.MEDIUM = 1] = "MEDIUM", ZZ[ZZ.VERY_HIGH = 2] = "VERY_HIGH", ZZ
          }({}),
          rZ = function(ZZ) {
            return ZZ[ZZ.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", ZZ[ZZ.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", ZZ[ZZ.NumFields = 2] = "NumFields", ZZ
          }({})
      },
      4004: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          b: () => rZ,
          e: () => GZ,
          g: () => aZ,
          k: () => yZ,
          o: () => pZ,
          p: () => sZ
        });
        class aZ {
          constructor(ZZ) {
            this.a = void 0, this.reseed(ZZ)
          }
          reseed(ZZ) {
            let fZ = 2166136261;
            for (let QZ = 0; QZ < ZZ.length; QZ++) fZ = Math.imul(fZ ^ ZZ.charCodeAt(QZ), 16777619);
            this.a = fZ
          }
          next() {
            let ZZ = this.a += 1831565813;
            return ZZ = Math.imul(ZZ ^ ZZ >>> 15, 1 | ZZ), ZZ ^= ZZ + Math.imul(ZZ ^ ZZ >>> 7, 61 | ZZ), ((ZZ ^ ZZ >>> 14) >>> 0) / 4294967296
          }
        }

        function sZ(ZZ, fZ) {
          for (let QZ = 0; QZ < ZZ.length; QZ++) {
            const aZ = QZ + Math.floor(fZ.next() * (ZZ.length - QZ));
            [ZZ[QZ], ZZ[aZ]] = [ZZ[aZ], ZZ[QZ]]
          }
          return ZZ
        }
        class GZ {
          constructor(ZZ) {
            if (this.distribution = void 0, ZZ.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(ZZ)}`);
            const fZ = new Set;
            let QZ = 0;
            for (const sZ of ZZ) {
              const aZ = sZ.value;
              if (fZ.has(aZ)) throw new Error(`Values must be unique: ${JSON.stringify(ZZ)}`);
              fZ.add(aZ);
              const GZ = sZ.weight;
              if (GZ <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(ZZ)}`);
              QZ += GZ
            }
            let aZ = 0;
            this.distribution = ZZ.map((ZZ => {
              let {
                weight: fZ,
                value: sZ
              } = ZZ;
              return aZ += fZ / QZ, {
                cumulativeProbability: aZ,
                value: sZ
              }
            }))
          }
          sample(ZZ) {
            const fZ = ZZ.next();
            for (const QZ of this.distribution)
              if (fZ < QZ.cumulativeProbability) return QZ.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class pZ {
          constructor(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, ZZ > fZ) throw new Error(`Min must be less than or equal to Max, but Min=${ZZ} and Max=${fZ}`);
            QZ ? (this.multiplier = ZZ - fZ, this.offset = fZ) : (this.multiplier = fZ - ZZ, this.offset = ZZ)
          }
          sample(ZZ) {
            return ZZ.next() * this.multiplier + this.offset
          }
        }
        class yZ {
          constructor(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new pZ(ZZ, fZ, QZ), !Number.isInteger(ZZ) || !Number.isInteger(fZ)) throw new Error(`Min and Max must be integers, but Min=${ZZ} and Max=${fZ}`)
          }
          sample(ZZ) {
            const fZ = this.uniformRealDistribution.sample(ZZ);
            return Math.floor(fZ)
          }
        }
        class rZ {
          constructor(ZZ) {
            this.probability = ZZ
          }
          sample(ZZ) {
            return ZZ.next() < this.probability
          }
        }
      },
      472: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          A: () => KZ,
          E: () => vZ,
          I: () => rZ,
          O: () => IZ,
          e: () => yZ,
          f: () => pZ,
          i: () => sZ,
          w: () => GZ,
          y: () => CZ,
          z: () => NZ
        });
        var aZ = QZ(475);
        const sZ = 36;
        let GZ = function(ZZ) {
            return ZZ[ZZ.Maple = 0] = "Maple", ZZ[ZZ.Pine = 1] = "Pine", ZZ[ZZ.Plum = 2] = "Plum", ZZ[ZZ.Cedar = 4] = "Cedar", ZZ[ZZ.Aspen = 5] = "Aspen", ZZ[ZZ.Jungle = 6] = "Jungle", ZZ[ZZ.Palm = 7] = "Palm", ZZ[ZZ.AutumnMaple = 8] = "AutumnMaple", ZZ[ZZ.Pear = 9] = "Pear", ZZ[ZZ.Cherry = 10] = "Cherry", ZZ[ZZ.Spectral = 11] = "Spectral", ZZ[ZZ.Mango = 12] = "Mango", ZZ[ZZ.AutumnAspen = 13] = "AutumnAspen", ZZ[ZZ.Dead = 14] = "Dead", ZZ[ZZ.FallenLog = 15] = "FallenLog", ZZ
          }({}),
          pZ = function(ZZ) {
            return ZZ[ZZ.COMMON = 0] = "COMMON", ZZ[ZZ.UNCOMMON = 1] = "UNCOMMON", ZZ[ZZ.RARE = 2] = "RARE", ZZ[ZZ.EPIC = 3] = "EPIC", ZZ[ZZ.LEGENDARY = 4] = "LEGENDARY", ZZ
          }({}),
          yZ = function(ZZ) {
            return ZZ[ZZ.PLAINS = 0] = "PLAINS", ZZ[ZZ.AUTUMN = 1] = "AUTUMN", ZZ[ZZ.OASIS = 2] = "OASIS", ZZ
          }({});

        function rZ(ZZ) {
          return void 0 === ZZ || null === ZZ
        }
        const NZ = 32,
          gZ = 0 | Math.log2(NZ);

        function IZ(ZZ) {
          return ZZ >> gZ
        }

        function CZ(ZZ) {
          return ZZ << gZ
        }

        function KZ(ZZ) {
          return JSON.stringify(ZZ)
        }
        KZ(new Array(sZ).fill(null));
        aZ.d, Number(atob("NQ==")), Number(atob("MTM="));

        function vZ(ZZ, fZ) {
          if ("Air" === ZZ) return 0;
          const QZ = fZ[ZZ];
          return null === QZ || void 0 === QZ ? void 0 : QZ.id
        }
      },
      475: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          d: () => aZ
        });
        const aZ = 898
      },
      2174: ZZ => {
        const fZ = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          QZ = () => fZ.now(),
          aZ = ZZ => ZZ === 1 / 0 || (ZZ => ZZ && ZZ === Math.floor(ZZ) && ZZ > 0 && isFinite(ZZ))(ZZ);
        class sZ {
          constructor() {
            let {
              max: ZZ = 1 / 0,
              ttl: fZ,
              updateAgeOnGet: QZ = !1,
              checkAgeOnGet: sZ = !1,
              noUpdateTTL: GZ = !1,
              dispose: pZ,
              noDisposeOnSet: yZ = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== fZ && !aZ(fZ)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!aZ(ZZ)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = fZ, this.max = ZZ, this.updateAgeOnGet = !!QZ, this.checkAgeOnGet = !!sZ, this.noUpdateTTL = !!GZ, this.noDisposeOnSet = !!yZ, void 0 !== pZ) {
              if ("function" !== typeof pZ) throw new TypeError("dispose must be function if set");
              this.dispose = pZ
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(ZZ, fZ) {
            if (this.timerExpiration < ZZ) return;
            this.timer && clearTimeout(this.timer);
            const aZ = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const ZZ in this.expirations) {
                this.setTimer(ZZ, Math.max(0, ZZ - QZ()));
                break
              }
            }), fZ);
            aZ.unref && aZ.unref(), this.timerExpiration = ZZ, this.timer = aZ
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const ZZ = this.dispose !== sZ.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [fZ, QZ] of ZZ) this.dispose(QZ, fZ, "delete")
          }
          setTTL(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const aZ = this.expirationMap.get(ZZ);
            if (void 0 !== aZ) {
              const fZ = this.expirations[aZ];
              !fZ || fZ.length <= 1 ? delete this.expirations[aZ] : this.expirations[aZ] = fZ.filter((fZ => fZ !== ZZ))
            }
            if (fZ !== 1 / 0) {
              const aZ = Math.floor(QZ() + fZ);
              this.expirationMap.set(ZZ, aZ), this.expirations[aZ] || (this.expirations[aZ] = [], this.setTimer(aZ, fZ)), this.expirations[aZ].push(ZZ)
            } else this.expirationMap.set(ZZ, 1 / 0)
          }
          set(ZZ, fZ) {
            let {
              ttl: QZ = this.ttl,
              noUpdateTTL: sZ = this.noUpdateTTL,
              noDisposeOnSet: GZ = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!aZ(QZ)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(ZZ)) {
              sZ || this.setTTL(ZZ, QZ);
              const aZ = this.data.get(ZZ);
              aZ !== fZ && (this.data.set(ZZ, fZ), GZ || this.dispose(aZ, ZZ, "set"))
            } else this.setTTL(ZZ, QZ), this.data.set(ZZ, fZ);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(ZZ) {
            return this.data.has(ZZ)
          }
          getRemainingTTL(ZZ) {
            const fZ = this.expirationMap.get(ZZ);
            return fZ === 1 / 0 ? fZ : void 0 !== fZ ? Math.max(0, Math.ceil(fZ - QZ())) : 0
          }
          get(ZZ) {
            let {
              updateAgeOnGet: fZ = this.updateAgeOnGet,
              ttl: QZ = this.ttl,
              checkAgeOnGet: aZ = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const sZ = this.data.get(ZZ);
            if (!aZ || 0 !== this.getRemainingTTL(ZZ)) return fZ && this.setTTL(ZZ, QZ), sZ;
            this.delete(ZZ)
          }
          dispose(ZZ, fZ) {}
          delete(ZZ) {
            const fZ = this.expirationMap.get(ZZ);
            if (void 0 !== fZ) {
              const QZ = this.data.get(ZZ);
              this.data.delete(ZZ), this.expirationMap.delete(ZZ);
              const aZ = this.expirations[fZ];
              return aZ && (aZ.length <= 1 ? delete this.expirations[fZ] : this.expirations[fZ] = aZ.filter((fZ => fZ !== ZZ))), this.dispose(QZ, ZZ, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const ZZ in this.expirations) {
              const fZ = this.expirations[ZZ];
              if (!(this.size - fZ.length >= this.max)) {
                const ZZ = this.size - this.max,
                  QZ = [];
                for (const aZ of fZ.splice(0, ZZ)) QZ.push([aZ, this.data.get(aZ)]), this.data.delete(aZ), this.expirationMap.delete(aZ);
                for (const [fZ, aZ] of QZ) this.dispose(aZ, fZ, "evict");
                return
              } {
                delete this.expirations[ZZ];
                const QZ = [];
                for (const ZZ of fZ) QZ.push([ZZ, this.data.get(ZZ)]), this.data.delete(ZZ), this.expirationMap.delete(ZZ);
                for (const [ZZ, fZ] of QZ) this.dispose(fZ, ZZ, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const ZZ = Math.ceil(QZ());
            for (const fZ in this.expirations) {
              if ("Infinity" === fZ || fZ > ZZ) return;
              const QZ = [...this.expirations[fZ] || []],
                aZ = [];
              delete this.expirations[fZ];
              for (const ZZ of QZ) aZ.push([ZZ, this.data.get(ZZ)]), this.data.delete(ZZ), this.expirationMap.delete(ZZ);
              for (const [ZZ, fZ] of aZ) this.dispose(fZ, ZZ, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const ZZ in this.expirations)
              for (const fZ of this.expirations[ZZ]) yield [fZ, this.data.get(fZ)]
          }* keys() {
            for (const ZZ in this.expirations)
              for (const fZ of this.expirations[ZZ]) yield fZ
          }* values() {
            for (const ZZ in this.expirations)
              for (const fZ of this.expirations[ZZ]) yield this.data.get(fZ)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        ZZ.exports = sZ
      },
      66858: ZZ => {
        ZZ.exports = function(ZZ) {
          for (var fZ = new Array(ZZ), QZ = 0; QZ < ZZ; ++QZ) fZ[QZ] = QZ;
          return fZ
        }
      },
      66864: ZZ => {
        function fZ(ZZ) {
          return !!ZZ.constructor && "function" === typeof ZZ.constructor.isBuffer && ZZ.constructor.isBuffer(ZZ)
        }
        ZZ.exports = function(ZZ) {
          return null != ZZ && (fZ(ZZ) || function(ZZ) {
            return "function" === typeof ZZ.readFloatLE && "function" === typeof ZZ.slice && fZ(ZZ.slice(0, 0))
          }(ZZ) || !!ZZ._isBuffer)
        }
      },
      66967: ZZ => {
        ZZ.exports = function(ZZ, fZ) {
          fZ = fZ || 2;
          for (var QZ = 2 * (ZZ = ZZ || 1) + 1, aZ = Math.pow(QZ, fZ) - 1, sZ = new Array(aZ), GZ = 0; GZ < aZ; GZ++)
            for (var pZ = sZ[GZ] = new Array(fZ), yZ = GZ < aZ / 2 ? GZ : GZ + 1, rZ = 1; rZ <= fZ; rZ++) {
              var NZ = yZ % Math.pow(QZ, rZ);
              pZ[rZ - 1] = NZ / Math.pow(QZ, rZ - 1) - ZZ, yZ -= NZ
            }
          return sZ
        }
      },
      66852: (ZZ, fZ, QZ) => {
        var aZ = QZ(66858),
          sZ = QZ(66864),
          GZ = "undefined" !== typeof Float64Array;

        function pZ(ZZ, fZ) {
          return ZZ[0] - fZ[0]
        }

        function yZ() {
          var ZZ, fZ = this.stride,
            QZ = new Array(fZ.length);
          for (ZZ = 0; ZZ < QZ.length; ++ZZ) QZ[ZZ] = [Math.abs(fZ[ZZ]), ZZ];
          QZ.sort(pZ);
          var aZ = new Array(QZ.length);
          for (ZZ = 0; ZZ < aZ.length; ++ZZ) aZ[ZZ] = QZ[ZZ][1];
          return aZ
        }

        function rZ(ZZ, fZ) {
          var QZ = ["View", fZ, "d", ZZ].join("");
          fZ < 0 && (QZ = "View_Nil" + ZZ);
          var sZ = "generic" === ZZ;
          if (-1 === fZ) {
            var GZ = "function " + QZ + "(a){this.data=a;};var proto=" + QZ + ".prototype;proto.dtype='" + ZZ + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + QZ + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + QZ + "(a){return new " + QZ + "(a);}";
            return new Function(GZ)()
          }
          if (0 === fZ) {
            GZ = "function " + QZ + "(a,d) {this.data = a;this.offset = d};var proto=" + QZ + ".prototype;proto.dtype='" + ZZ + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + QZ + "_copy() {return new " + QZ + "(this.data,this.offset)};proto.pick=function " + QZ + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + QZ + "_get(){return " + (sZ ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + QZ + "_set(v){return " + (sZ ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + QZ + "(a,b,c,d){return new " + QZ + "(a,d)}";
            return new Function("TrivialArray", GZ)(NZ[ZZ][0])
          }
          GZ = ["'use strict'"];
          var pZ = aZ(fZ),
            rZ = pZ.map((function(ZZ) {
              return "i" + ZZ
            })),
            gZ = "this.offset+" + pZ.map((function(ZZ) {
              return "this.stride[" + ZZ + "]*i" + ZZ
            })).join("+"),
            IZ = pZ.map((function(ZZ) {
              return "b" + ZZ
            })).join(","),
            CZ = pZ.map((function(ZZ) {
              return "c" + ZZ
            })).join(",");
          GZ.push("function " + QZ + "(a," + IZ + "," + CZ + ",d){this.data=a", "this.shape=[" + IZ + "]", "this.stride=[" + CZ + "]", "this.offset=d|0}", "var proto=" + QZ + ".prototype", "proto.dtype='" + ZZ + "'", "proto.dimension=" + fZ), GZ.push("Object.defineProperty(proto,'size',{get:function " + QZ + "_size(){return " + pZ.map((function(ZZ) {
            return "this.shape[" + ZZ + "]"
          })).join("*"), "}})"), 1 === fZ ? GZ.push("proto.order=[0]") : (GZ.push("Object.defineProperty(proto,'order',{get:"), fZ < 4 ? (GZ.push("function " + QZ + "_order(){"), 2 === fZ ? GZ.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === fZ && GZ.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : GZ.push("ORDER})")), GZ.push("proto.set=function " + QZ + "_set(" + rZ.join(",") + ",v){"), sZ ? GZ.push("return this.data.set(" + gZ + ",v)}") : GZ.push("return this.data[" + gZ + "]=v}"), GZ.push("proto.get=function " + QZ + "_get(" + rZ.join(",") + "){"), sZ ? GZ.push("return this.data.get(" + gZ + ")}") : GZ.push("return this.data[" + gZ + "]}"), GZ.push("proto.index=function " + QZ + "_index(", rZ.join(), "){return " + gZ + "}"), GZ.push("proto.hi=function " + QZ + "_hi(" + rZ.join(",") + "){return new " + QZ + "(this.data," + pZ.map((function(ZZ) {
            return ["(typeof i", ZZ, "!=='number'||i", ZZ, "<0)?this.shape[", ZZ, "]:i", ZZ, "|0"].join("")
          })).join(",") + "," + pZ.map((function(ZZ) {
            return "this.stride[" + ZZ + "]"
          })).join(",") + ",this.offset)}");
          var KZ = pZ.map((function(ZZ) {
              return "a" + ZZ + "=this.shape[" + ZZ + "]"
            })),
            vZ = pZ.map((function(ZZ) {
              return "c" + ZZ + "=this.stride[" + ZZ + "]"
            }));
          GZ.push("proto.lo=function " + QZ + "_lo(" + rZ.join(",") + "){var b=this.offset,d=0," + KZ.join(",") + "," + vZ.join(","));
          for (var uZ = 0; uZ < fZ; ++uZ) GZ.push("if(typeof i" + uZ + "==='number'&&i" + uZ + ">=0){d=i" + uZ + "|0;b+=c" + uZ + "*d;a" + uZ + "-=d}");
          GZ.push("return new " + QZ + "(this.data," + pZ.map((function(ZZ) {
            return "a" + ZZ
          })).join(",") + "," + pZ.map((function(ZZ) {
            return "c" + ZZ
          })).join(",") + ",b)}"), GZ.push("proto.step=function " + QZ + "_step(" + rZ.join(",") + "){var " + pZ.map((function(ZZ) {
            return "a" + ZZ + "=this.shape[" + ZZ + "]"
          })).join(",") + "," + pZ.map((function(ZZ) {
            return "b" + ZZ + "=this.stride[" + ZZ + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (uZ = 0; uZ < fZ; ++uZ) GZ.push("if(typeof i" + uZ + "==='number'){d=i" + uZ + "|0;if(d<0){c+=b" + uZ + "*(a" + uZ + "-1);a" + uZ + "=ceil(-a" + uZ + "/d)}else{a" + uZ + "=ceil(a" + uZ + "/d)}b" + uZ + "*=d}");
          GZ.push("return new " + QZ + "(this.data," + pZ.map((function(ZZ) {
            return "a" + ZZ
          })).join(",") + "," + pZ.map((function(ZZ) {
            return "b" + ZZ
          })).join(",") + ",c)}");
          var qZ = new Array(fZ),
            zZ = new Array(fZ);
          for (uZ = 0; uZ < fZ; ++uZ) qZ[uZ] = "a[i" + uZ + "]", zZ[uZ] = "b[i" + uZ + "]";
          GZ.push("proto.transpose=function " + QZ + "_transpose(" + rZ + "){" + rZ.map((function(ZZ, fZ) {
            return ZZ + "=(" + ZZ + "===undefined?" + fZ + ":" + ZZ + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + QZ + "(this.data," + qZ.join(",") + "," + zZ.join(",") + ",this.offset)}"), GZ.push("proto.pick=function " + QZ + "_pick(" + rZ + "){var a=[],b=[],c=this.offset");
          for (uZ = 0; uZ < fZ; ++uZ) GZ.push("if(typeof i" + uZ + "==='number'&&i" + uZ + ">=0){c=(c+this.stride[" + uZ + "]*i" + uZ + ")|0}else{a.push(this.shape[" + uZ + "]);b.push(this.stride[" + uZ + "])}");
          return GZ.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), GZ.push("return function construct_" + QZ + "(data,shape,stride,offset){return new " + QZ + "(data," + pZ.map((function(ZZ) {
            return "shape[" + ZZ + "]"
          })).join(",") + "," + pZ.map((function(ZZ) {
            return "stride[" + ZZ + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", GZ.join("\n"))(NZ[ZZ], yZ)
        }
        var NZ = {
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
        ZZ.exports = function(ZZ, fZ, QZ, aZ) {
          if (void 0 === ZZ) return (0, NZ.array[0])([]);
          "number" === typeof ZZ && (ZZ = [ZZ]), void 0 === fZ && (fZ = [ZZ.length]);
          var pZ = fZ.length;
          if (void 0 === QZ) {
            QZ = new Array(pZ);
            for (var yZ = pZ - 1, gZ = 1; yZ >= 0; --yZ) QZ[yZ] = gZ, gZ *= fZ[yZ]
          }
          if (void 0 === aZ) {
            aZ = 0;
            for (yZ = 0; yZ < pZ; ++yZ) QZ[yZ] < 0 && (aZ -= (fZ[yZ] - 1) * QZ[yZ])
          }
          for (var IZ = function(ZZ) {
              if (sZ(ZZ)) return "buffer";
              if (GZ) switch (Object.prototype.toString.call(ZZ)) {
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
              return Array.isArray(ZZ) ? "array" : "generic"
            }(ZZ), CZ = NZ[IZ]; CZ.length <= pZ + 1;) CZ.push(rZ(IZ, CZ.length - 1));
          return (0, CZ[pZ + 1])(ZZ, fZ, QZ, aZ)
        }
      },
      66941: (ZZ, fZ, QZ) => {
        var aZ = QZ(66950).integer,
          sZ = QZ(66958),
          GZ = QZ(66963);

        function pZ(ZZ, fZ) {
          for (var QZ = 0, aZ = 0; aZ < ZZ.length; aZ++) QZ += Math.pow(ZZ[aZ] - fZ[aZ], 2);
          return QZ
        }

        function yZ(ZZ, fZ) {
          if ("function" === typeof ZZ.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = ZZ.shape, this.minDistance = ZZ.minDistance, this.maxDistance = ZZ.maxDistance || 2 * ZZ.minDistance, this.maxTries = Math.ceil(Math.max(1, ZZ.tries || 30)), this.rng = fZ || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = GZ(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var QZ = 0; QZ < this.dimension; QZ++) this.gridShape.push(Math.ceil(this.shape[QZ] / this.cellSize));
          this.grid = aZ(this.gridShape)
        }
        yZ.prototype.shape = null, yZ.prototype.dimension = null, yZ.prototype.minDistance = null, yZ.prototype.maxDistance = null, yZ.prototype.minDistancePlusEpsilon = null, yZ.prototype.squaredMinDistance = null, yZ.prototype.deltaDistance = null, yZ.prototype.cellSize = null, yZ.prototype.maxTries = null, yZ.prototype.rng = null, yZ.prototype.neighbourhood = null, yZ.prototype.currentPoint = null, yZ.prototype.processList = null, yZ.prototype.samplePoints = null, yZ.prototype.gridShape = null, yZ.prototype.grid = null, yZ.prototype.addRandomPoint = function() {
          for (var ZZ = new Array(this.dimension), fZ = 0; fZ < this.dimension; fZ++) ZZ[fZ] = this.rng() * this.shape[fZ];
          return this.directAddPoint(ZZ)
        }, yZ.prototype.addPoint = function(ZZ) {
          var fZ, QZ = !0;
          if (ZZ.length === this.dimension)
            for (fZ = 0; fZ < this.dimension && QZ; fZ++) QZ = ZZ[fZ] >= 0 && ZZ[fZ] <= this.shape[fZ];
          else QZ = !1;
          return QZ ? this.directAddPoint(ZZ) : null
        }, yZ.prototype.directAddPoint = function(ZZ) {
          var fZ, QZ = 0,
            aZ = this.grid.stride;
          for (this.processList.push(ZZ), this.samplePoints.push(ZZ), fZ = 0; fZ < this.dimension; fZ++) QZ += (ZZ[fZ] / this.cellSize | 0) * aZ[fZ];
          return this.grid.data[QZ] = this.samplePoints.length, ZZ
        }, yZ.prototype.inNeighbourhood = function(ZZ) {
          var fZ, QZ, aZ, sZ, GZ = this.dimension,
            yZ = this.grid.stride;
          for (fZ = 0; fZ < this.neighbourhood.length; fZ++) {
            for (QZ = 0, aZ = 0; aZ < GZ; aZ++) {
              if ((sZ = (ZZ[aZ] / this.cellSize | 0) + this.neighbourhood[fZ][aZ]) < 0 || sZ >= this.gridShape[aZ]) {
                QZ = -1;
                break
              }
              QZ += sZ * yZ[aZ]
            }
            if (-1 !== QZ && 0 !== this.grid.data[QZ] && pZ(ZZ, this.samplePoints[this.grid.data[QZ] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, yZ.prototype.next = function() {
          for (var ZZ, fZ, QZ, aZ, GZ, pZ, yZ; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), aZ = this.currentPoint, ZZ = 0; ZZ < this.maxTries; ZZ++) {
              for (pZ = !0, QZ = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (fZ = this.rng() * Math.PI * 2, GZ = [Math.cos(fZ), Math.sin(fZ)]) : GZ = sZ(this.dimension, this.rng), yZ = 0; pZ && yZ < this.dimension; yZ++) GZ[yZ] = aZ[yZ] + GZ[yZ] * QZ, pZ = GZ[yZ] >= 0 && GZ[yZ] < this.shape[yZ];
              if (pZ && !this.inNeighbourhood(GZ)) return this.directAddPoint(GZ)
            }
            ZZ === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, yZ.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, yZ.prototype.getAllPoints = function() {
          return this.samplePoints
        }, yZ.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, yZ.prototype.reset = function() {
          var ZZ = this.grid.data,
            fZ = 0;
          for (fZ = 0; fZ < ZZ.length; fZ++) ZZ[fZ] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, ZZ.exports = yZ
      },
      66973: (ZZ, fZ, QZ) => {
        var aZ = QZ(66950).array,
          sZ = QZ(66958),
          GZ = QZ(66963);

        function pZ(ZZ, fZ) {
          for (var QZ = 0, aZ = 0; aZ < ZZ.length; aZ++) QZ += Math.pow(ZZ[aZ] - fZ[aZ], 2);
          return Math.sqrt(QZ)
        }

        function yZ(ZZ, fZ) {
          if ("function" !== typeof ZZ.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = ZZ.shape, this.minDistance = ZZ.minDistance, this.maxDistance = ZZ.maxDistance || 2 * ZZ.minDistance, this.maxTries = Math.ceil(Math.max(1, ZZ.tries || 30)), this.distanceFunction = ZZ.distanceFunction, this.bias = Math.max(0, Math.min(1, ZZ.bias || 0)), this.rng = fZ || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = GZ(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var QZ = 0; QZ < this.dimension; QZ++) this.gridShape.push(Math.ceil(this.shape[QZ] / this.cellSize));
          this.grid = aZ(this.gridShape)
        }
        yZ.prototype.shape = null, yZ.prototype.dimension = null, yZ.prototype.minDistance = null, yZ.prototype.maxDistance = null, yZ.prototype.minDistancePlusEpsilon = null, yZ.prototype.deltaDistance = null, yZ.prototype.cellSize = null, yZ.prototype.maxTries = null, yZ.prototype.distanceFunction = null, yZ.prototype.bias = null, yZ.prototype.rng = null, yZ.prototype.neighbourhood = null, yZ.prototype.currentPoint = null, yZ.prototype.currentDistance = null, yZ.prototype.processList = null, yZ.prototype.samplePoints = null, yZ.prototype.sampleDistance = null, yZ.prototype.gridShape = null, yZ.prototype.grid = null, yZ.prototype.addRandomPoint = function() {
          for (var ZZ = new Array(this.dimension), fZ = 0; fZ < this.dimension; fZ++) ZZ[fZ] = this.rng() * this.shape[fZ];
          return this.directAddPoint(ZZ)
        }, yZ.prototype.addPoint = function(ZZ) {
          var fZ, QZ = !0;
          if (ZZ.length === this.dimension)
            for (fZ = 0; fZ < this.dimension && QZ; fZ++) QZ = ZZ[fZ] >= 0 && ZZ[fZ] <= this.shape[fZ];
          else QZ = !1;
          return QZ ? this.directAddPoint(ZZ) : null
        }, yZ.prototype.directAddPoint = function(ZZ) {
          var fZ, QZ = 0,
            aZ = this.grid.stride,
            sZ = this.samplePoints.length;
          for (this.processList.push(sZ), this.samplePoints.push(ZZ), this.sampleDistance.push(this.distanceFunction(ZZ)), fZ = 0; fZ < this.dimension; fZ++) QZ += (ZZ[fZ] / this.cellSize | 0) * aZ[fZ];
          return this.grid.data[QZ].push(sZ), ZZ
        }, yZ.prototype.inNeighbourhood = function(ZZ) {
          var fZ, QZ, aZ, sZ, GZ, yZ, rZ = this.dimension,
            NZ = this.grid.stride,
            gZ = this.distanceFunction(ZZ);
          for (fZ = 0; fZ < this.neighbourhood.length; fZ++) {
            for (QZ = 0, aZ = 0; aZ < rZ; aZ++) {
              if ((sZ = (ZZ[aZ] / this.cellSize | 0) + this.neighbourhood[fZ][aZ]) < 0 || sZ >= this.gridShape[aZ]) {
                QZ = -1;
                break
              }
              QZ += sZ * NZ[aZ]
            }
            if (-1 !== QZ && this.grid.data[QZ].length > 0)
              for (var IZ = 0; IZ < this.grid.data[QZ].length; IZ++) {
                GZ = this.samplePoints[this.grid.data[QZ][IZ]], yZ = this.sampleDistance[this.grid.data[QZ][IZ]];
                var CZ = Math.min(yZ, gZ),
                  KZ = CZ + (Math.max(yZ, gZ) - CZ) * this.bias;
                if (pZ(ZZ, GZ) < this.minDistance + this.deltaDistance * KZ) return !0
              }
          }
          return !1
        }, yZ.prototype.next = function() {
          for (var ZZ, fZ, QZ, aZ, GZ, pZ, yZ, rZ; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var NZ = this.processList.shift();
              this.currentPoint = this.samplePoints[NZ], this.currentDistance = this.sampleDistance[NZ]
            }
            for (aZ = this.currentPoint, GZ = this.currentDistance, ZZ = 0; ZZ < this.maxTries; ZZ++) {
              for (yZ = !0, QZ = this.minDistancePlusEpsilon + this.deltaDistance * (GZ + (1 - GZ) * this.bias), 2 === this.dimension ? (fZ = this.rng() * Math.PI * 2, pZ = [Math.cos(fZ), Math.sin(fZ)]) : pZ = sZ(this.dimension, this.rng), rZ = 0; yZ && rZ < this.dimension; rZ++) pZ[rZ] = aZ[rZ] + pZ[rZ] * QZ, yZ = pZ[rZ] >= 0 && pZ[rZ] < this.shape[rZ];
              if (yZ && !this.inNeighbourhood(pZ)) return this.directAddPoint(pZ)
            }
            ZZ === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, yZ.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, yZ.prototype.getAllPoints = function() {
          return this.samplePoints
        }, yZ.prototype.getAllPointsWithDistance = function() {
          var ZZ, fZ = new Array(this.samplePoints.length),
            QZ = 0,
            aZ = 0;
          for (QZ = 0; QZ < this.samplePoints.length; QZ++) {
            for (ZZ = new Array(this.dimension + 1), aZ = 0; aZ < this.dimension; aZ++) ZZ[aZ] = this.samplePoints[QZ][aZ];
            ZZ[this.dimension] = this.sampleDistance[QZ], fZ[QZ] = ZZ
          }
          return fZ
        }, yZ.prototype.reset = function() {
          var ZZ = this.grid.data,
            fZ = 0;
          for (fZ = 0; fZ < ZZ.length; fZ++) ZZ[fZ] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, ZZ.exports = yZ
      },
      66963: (ZZ, fZ, QZ) => {
        var aZ = QZ(66967);
        var sZ = {};
        ZZ.exports = function(ZZ) {
          return sZ[ZZ] || (sZ[ZZ] = function(ZZ) {
            var fZ, QZ = aZ(2, ZZ),
              sZ = [];
            for (QZ = QZ.filter((function(fZ) {
                for (var QZ = 0, aZ = 0; aZ < ZZ; aZ++) QZ += Math.pow(Math.max(0, Math.abs(fZ[aZ]) - 1), 2);
                return QZ < ZZ
              })), fZ = 0; fZ < ZZ; fZ++) sZ.push(0);
            return QZ.push(sZ), QZ.sort((function(fZ, QZ) {
              var aZ, sZ = 0,
                GZ = 0;
              for (aZ = 0; aZ < ZZ; aZ++) sZ += Math.pow(fZ[aZ], 2), GZ += Math.pow(QZ[aZ], 2);
              return sZ < GZ ? -1 : sZ > GZ ? 1 : 0
            })), QZ
          }(ZZ)), sZ[ZZ]
        }
      },
      66933: (ZZ, fZ, QZ) => {
        var aZ = QZ(66941),
          sZ = QZ(66973);

        function GZ(ZZ, fZ) {
          this.shape = ZZ.shape, "function" === typeof ZZ.distanceFunction ? this.implementation = new sZ(ZZ, fZ) : this.implementation = new aZ(ZZ, fZ)
        }
        GZ.prototype.implementation = null, GZ.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, GZ.prototype.addPoint = function(ZZ) {
          return this.implementation.addPoint(ZZ)
        }, GZ.prototype.next = function() {
          return this.implementation.next()
        }, GZ.prototype.fill = function() {
          return this.implementation.fill()
        }, GZ.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, GZ.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, GZ.prototype.reset = function() {
          this.implementation.reset()
        }, ZZ.exports = GZ
      },
      66958: ZZ => {
        ZZ.exports = function(ZZ, fZ) {
          var QZ, aZ, sZ, GZ, pZ, yZ = new Array(ZZ),
            rZ = Math.floor(ZZ / 2) << 1,
            NZ = 0;
          for (pZ = 0; pZ < rZ; pZ += 2) QZ = -2 * Math.log(fZ()), aZ = Math.sqrt(QZ), sZ = 2 * Math.PI * fZ(), NZ += QZ, yZ[pZ] = aZ * Math.cos(sZ), yZ[pZ + 1] = aZ * Math.sin(sZ);
          if (ZZ % 2) {
            var gZ = Math.sqrt(-2 * Math.log(fZ())) * Math.cos(2 * Math.PI * fZ());
            yZ[ZZ - 1] = gZ, NZ += Math.pow(gZ, 2)
          }
          for (GZ = 1 / Math.sqrt(NZ), pZ = 0; pZ < ZZ; ++pZ) yZ[pZ] *= GZ;
          return yZ
        }
      },
      66950: ZZ => {
        ZZ.exports = {
          integer: function(ZZ) {
            var fZ, QZ = ZZ.length,
              aZ = 1,
              sZ = new Array(QZ);
            for (fZ = QZ; fZ > 0; fZ--) sZ[fZ - 1] = aZ, aZ *= ZZ[fZ - 1];
            return {
              stride: sZ,
              data: new Uint32Array(aZ)
            }
          },
          array: function(ZZ) {
            var fZ, QZ, aZ = ZZ.length,
              sZ = 1,
              GZ = new Array(aZ),
              pZ = [];
            for (fZ = aZ; fZ > 0; fZ--) GZ[fZ - 1] = sZ, sZ *= ZZ[fZ - 1];
            for (QZ = 0; QZ < sZ; QZ++) pZ.push([]);
            return {
              stride: GZ,
              data: pZ
            }
          }
        }
      },
      43789: (ZZ, fZ, QZ) => {
        var aZ = QZ(43794);

        function sZ(ZZ) {
          for (var fZ, QZ, sZ = 0, GZ = ZZ.length, pZ = 0; pZ < ZZ.length;) {
            for (fZ = ZZ[pZ], QZ = 0; pZ < GZ && ZZ[pZ] === fZ;) ++pZ, ++QZ;
            sZ += aZ.log2(QZ) / 7 | 0, sZ += aZ.log2(fZ >>> 0) / 7 | 0, sZ += 2
          }
          return sZ
        }
        fZ.size = sZ, fZ.encode = function(ZZ, fZ) {
          fZ || (fZ = new Uint8Array(sZ(ZZ)));
          for (var QZ, aZ, GZ = 0, pZ = fZ.length, yZ = 0; yZ < ZZ.length;) {
            for (QZ = ZZ[yZ], aZ = 0; yZ < ZZ.length && ZZ[yZ] === QZ;) ++yZ, ++aZ;
            for (; GZ < pZ && aZ >= 128;) fZ[GZ++] = 128 + (127 & aZ), aZ >>>= 7;
            if (GZ >= pZ) throw new Error("RLE buffer overflow");
            for (fZ[GZ++] = aZ, QZ >>>= 0; GZ < pZ && QZ >= 128;) fZ[GZ++] = 128 + (127 & QZ), QZ >>>= 7;
            if (GZ >= pZ) throw new Error("RLE buffer overflow");
            fZ[GZ++] = QZ
          }
          return fZ
        }, fZ.decode = function(ZZ, fZ) {
          for (var QZ, aZ, sZ, GZ, pZ = fZ.length, yZ = ZZ.length, rZ = 0, NZ = 0; NZ < yZ;) {
            for (QZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) QZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
            if (QZ += ZZ[NZ++] << aZ, NZ >= yZ) throw new Error("RLE buffer underrun");
            if (rZ + QZ > pZ) throw new Error("Chunk buffer overflow");
            for (sZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) sZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
            if (NZ >= yZ) throw new Error("RLE buffer underrun");
            for (sZ += ZZ[NZ++] << aZ, GZ = 0; GZ < QZ; ++GZ) fZ[rZ++] = sZ
          }
          return fZ
        }
      },
      43794: (ZZ, fZ) => {
        function QZ(ZZ) {
          var fZ = 32;
          return (ZZ &= -ZZ) && fZ--, 65535 & ZZ && (fZ -= 16), 16711935 & ZZ && (fZ -= 8), 252645135 & ZZ && (fZ -= 4), 858993459 & ZZ && (fZ -= 2), 1431655765 & ZZ && (fZ -= 1), fZ
        }
        fZ.INT_BITS = 32, fZ.INT_MAX = 2147483647, fZ.INT_MIN = -1 << 31, fZ.sign = function(ZZ) {
          return (ZZ > 0) - (ZZ < 0)
        }, fZ.abs = function(ZZ) {
          var fZ = ZZ >> 31;
          return (ZZ ^ fZ) - fZ
        }, fZ.min = function(ZZ, fZ) {
          return fZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
        }, fZ.max = function(ZZ, fZ) {
          return ZZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
        }, fZ.isPow2 = function(ZZ) {
          return !(ZZ & ZZ - 1) && !!ZZ
        }, fZ.log2 = function(ZZ) {
          var fZ, QZ;
          return fZ = (ZZ > 65535) << 4, fZ |= QZ = ((ZZ >>>= fZ) > 255) << 3, fZ |= QZ = ((ZZ >>>= QZ) > 15) << 2, (fZ |= QZ = ((ZZ >>>= QZ) > 3) << 1) | (ZZ >>>= QZ) >> 1
        }, fZ.log10 = function(ZZ) {
          return ZZ >= 1e9 ? 9 : ZZ >= 1e8 ? 8 : ZZ >= 1e7 ? 7 : ZZ >= 1e6 ? 6 : ZZ >= 1e5 ? 5 : ZZ >= 1e4 ? 4 : ZZ >= 1e3 ? 3 : ZZ >= 100 ? 2 : ZZ >= 10 ? 1 : 0
        }, fZ.popCount = function(ZZ) {
          return 16843009 * ((ZZ = (858993459 & (ZZ -= ZZ >>> 1 & 1431655765)) + (ZZ >>> 2 & 858993459)) + (ZZ >>> 4) & 252645135) >>> 24
        }, fZ.countTrailingZeros = QZ, fZ.nextPow2 = function(ZZ) {
          return ZZ += 0 === ZZ, --ZZ, ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) + 1
        }, fZ.prevPow2 = function(ZZ) {
          return ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) - (ZZ >>> 1)
        }, fZ.parity = function(ZZ) {
          return ZZ ^= ZZ >>> 16, ZZ ^= ZZ >>> 8, ZZ ^= ZZ >>> 4, 27030 >>> (ZZ &= 15) & 1
        };
        var aZ = new Array(256);
        ! function(ZZ) {
          for (var fZ = 0; fZ < 256; ++fZ) {
            var QZ = fZ,
              aZ = fZ,
              sZ = 7;
            for (QZ >>>= 1; QZ; QZ >>>= 1) aZ <<= 1, aZ |= 1 & QZ, --sZ;
            ZZ[fZ] = aZ << sZ & 255
          }
        }(aZ), fZ.reverse = function(ZZ) {
          return aZ[255 & ZZ] << 24 | aZ[ZZ >>> 8 & 255] << 16 | aZ[ZZ >>> 16 & 255] << 8 | aZ[ZZ >>> 24 & 255]
        }, fZ.interleave2 = function(ZZ, fZ) {
          return (ZZ = 1431655765 & ((ZZ = 858993459 & ((ZZ = 252645135 & ((ZZ = 16711935 & ((ZZ &= 65535) | ZZ << 8)) | ZZ << 4)) | ZZ << 2)) | ZZ << 1)) | (fZ = 1431655765 & ((fZ = 858993459 & ((fZ = 252645135 & ((fZ = 16711935 & ((fZ &= 65535) | fZ << 8)) | fZ << 4)) | fZ << 2)) | fZ << 1)) << 1
        }, fZ.deinterleave2 = function(ZZ, fZ) {
          return (ZZ = 65535 & ((ZZ = 16711935 & ((ZZ = 252645135 & ((ZZ = 858993459 & ((ZZ = ZZ >>> fZ & 1431655765) | ZZ >>> 1)) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 16)) << 16 >> 16
        }, fZ.interleave3 = function(ZZ, fZ, QZ) {
          return ZZ = 1227133513 & ((ZZ = 3272356035 & ((ZZ = 251719695 & ((ZZ = 4278190335 & ((ZZ &= 1023) | ZZ << 16)) | ZZ << 8)) | ZZ << 4)) | ZZ << 2), (ZZ |= (fZ = 1227133513 & ((fZ = 3272356035 & ((fZ = 251719695 & ((fZ = 4278190335 & ((fZ &= 1023) | fZ << 16)) | fZ << 8)) | fZ << 4)) | fZ << 2)) << 1) | (QZ = 1227133513 & ((QZ = 3272356035 & ((QZ = 251719695 & ((QZ = 4278190335 & ((QZ &= 1023) | QZ << 16)) | QZ << 8)) | QZ << 4)) | QZ << 2)) << 2
        }, fZ.deinterleave3 = function(ZZ, fZ) {
          return (ZZ = 1023 & ((ZZ = 4278190335 & ((ZZ = 251719695 & ((ZZ = 3272356035 & ((ZZ = ZZ >>> fZ & 1227133513) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 8)) | ZZ >>> 16)) << 22 >> 22
        }, fZ.nextCombination = function(ZZ) {
          var fZ = ZZ | ZZ - 1;
          return fZ + 1 | (~fZ & -~fZ) - 1 >>> QZ(ZZ) + 1
        }
      },
      744: ZZ => {
        function fZ(ZZ) {
          var fZ = new Error("Cannot find module '" + ZZ + "'");
          throw fZ.code = "MODULE_NOT_FOUND", fZ
        }
        fZ.keys = () => [], fZ.resolve = fZ, fZ.id = 744, ZZ.exports = fZ
      }
    },
    fZ = {};

  function QZ(aZ) {
    var sZ = fZ[aZ];
    if (void 0 !== sZ) return sZ.exports;
    var GZ = fZ[aZ] = {
      exports: {}
    };
    return ZZ[aZ](GZ, GZ.exports, QZ), GZ.exports
  }
  QZ.m = ZZ, QZ.n = ZZ => {
    var fZ = ZZ && ZZ.__esModule ? () => ZZ.default : () => ZZ;
    return QZ.d(fZ, {
      a: fZ
    }), fZ
  }, QZ.d = (ZZ, fZ) => {
    for (var aZ in fZ) QZ.o(fZ, aZ) && !QZ.o(ZZ, aZ) && Object.defineProperty(ZZ, aZ, {
      enumerable: !0,
      get: fZ[aZ]
    })
  }, QZ.f = {}, QZ.e = ZZ => Promise.all(Object.keys(QZ.f).reduce(((fZ, aZ) => (QZ.f[aZ](ZZ, fZ), fZ)), [])), QZ.u = ZZ => "static/js/vulf6." + (96 === ZZ ? "worldgenTables" : ZZ) + "." + {
    96: "fd42d580",
    100: "17fbcb60",
    101: "6a9d96f2",
    102: "4cb3cbe5",
    103: "e56f6df6",
    104: "15ba9b5b"
  } [ZZ] + ".chunk.js", QZ.miniCssF = ZZ => {}, QZ.o = (ZZ, fZ) => Object.prototype.hasOwnProperty.call(ZZ, fZ), QZ.r = ZZ => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(ZZ, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(ZZ, "__esModule", {
      value: !0
    })
  }, QZ.j = 97, QZ.p = "/", (() => {
    var ZZ = QZ.u,
      fZ = QZ.e,
      aZ = {},
      sZ = {};
    QZ.u = function(fZ) {
      return ZZ(fZ) + (aZ.hasOwnProperty(fZ) ? "?" + aZ[fZ] : "")
    }, QZ.e = function(GZ) {
      return fZ(GZ).catch((function(fZ) {
        var pZ = sZ.hasOwnProperty(GZ) ? sZ[GZ] : 4;
        if (pZ < 1) {
          var yZ = ZZ(GZ);
          if (fZ.message = "Loading chunk " + GZ + " failed after 4 retries.\n(" + yZ + ")", fZ.request = yZ, aZ[GZ] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete sZ[GZ]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === fZ.code) {
            var rZ = QZ.miniCssF(GZ);
            fZ.message = fZ.message.replace("Loading chunk", "Loading CSS chunk").replace(yZ, rZ), fZ.request = rZ, "function" === typeof reportError ? reportError(fZ) : console.error(fZ);
            var NZ = [];
            return QZ.f.j(GZ, NZ), Promise.all(NZ)
          }
          throw fZ
        }
        return new Promise((function(ZZ) {
          var fZ = 4 - pZ + 1;
          setTimeout((function() {
            var fZ = "cache-bust=" + Date.now();
            aZ[GZ] = fZ, sZ[GZ] = pZ - 1, ZZ(QZ.e(GZ))
          }), function(ZZ) {
            return 500 * Math.pow(2, ZZ)
          }(fZ))
        }))
      }))
    }
  })(), (() => {
    var ZZ = {
        97: 0
      },
      fZ = fZ => {
        var aZ, sZ, GZ = fZ.ids,
          pZ = fZ.modules,
          yZ = fZ.runtime,
          rZ = 0;
        for (aZ in pZ) QZ.o(pZ, aZ) && (QZ.m[aZ] = pZ[aZ]);
        for (yZ && yZ(QZ); rZ < GZ.length; rZ++) sZ = GZ[rZ], QZ.o(ZZ, sZ) && ZZ[sZ] && ZZ[sZ][0](), ZZ[GZ[rZ]] = 0
      };
    QZ.f.j = (aZ, sZ) => {
      var GZ = QZ.o(ZZ, aZ) ? ZZ[aZ] : void 0;
      if (0 !== GZ)
        if (GZ) sZ.push(GZ[1]);
        else {
          var pZ = import("../../" + QZ.u(aZ)).then(fZ, (fZ => {
            throw 0 !== ZZ[aZ] && (ZZ[aZ] = void 0), fZ
          }));
          pZ = Promise.race([pZ, new Promise((fZ => GZ = ZZ[aZ] = [fZ]))]);
          sZ.push(GZ[1] = pZ)
        }
    }
  })();
  var aZ = {};

  function sZ(ZZ, fZ, QZ) {
    fZ in ZZ || Object.defineProperty(ZZ, fZ, {
      value: QZ,
      writable: !0,
      configurable: !0
    })
  }

  function GZ(ZZ) {
    const fZ = Math.trunc(ZZ) || 0,
      QZ = fZ < 0 ? this.length + fZ : fZ;
    return QZ < 0 || QZ >= this.length ? void 0 : this[QZ]
  }

  function pZ(ZZ, fZ) {
    for (let QZ = this.length - 1; QZ >= 0; QZ--)
      if (ZZ.call(fZ, this[QZ], QZ, this)) return QZ;
    return -1
  }

  function yZ(ZZ, fZ) {
    const QZ = pZ.call(this, ZZ, fZ);
    return -1 === QZ ? void 0 : this[QZ]
  }
  QZ.r(aZ), QZ.d(aZ, {
    OC: () => CZ,
    FC: () => KZ,
    xf: () => vZ,
    default: () => Uf,
    initSync: () => Pf,
    XQ: () => uZ,
    RC: () => qZ,
    mC: () => zZ,
    lC: () => hZ,
    xC: () => oZ,
    wC: () => nZ,
    jC: () => JZ,
    BC: () => cZ,
    ZK: () => bZ,
    fK: () => AZ,
    QK: () => WZ,
    aK: () => SZ,
    sK: () => LZ,
    GK: () => eZ,
    pK: () => MZ,
    yK: () => XZ,
    rK: () => dZ,
    NK: () => EZ,
    gK: () => tZ,
    IK: () => iZ,
    KK: () => HZ,
    vK: () => PZ,
    uK: () => UZ,
    qK: () => kZ,
    zK: () => VZ,
    hK: () => DZ,
    oK: () => YZ,
    nK: () => OZ,
    JK: () => FZ,
    cK: () => TZ,
    bK: () => RZ,
    AK: () => mZ,
    WK: () => lZ,
    eK: () => xZ,
    XK: () => wZ,
    dK: () => jZ,
    EK: () => BZ,
    tK: () => Zf,
    iK: () => ff,
    UK: () => Qf,
    kK: () => af
  }), sZ(Object, "hasOwn", ((ZZ, fZ) => Object.prototype.hasOwnProperty.call(ZZ, fZ)));
  const rZ = Object.getPrototypeOf(Uint8Array.prototype);
  for (const Ja of [Array.prototype, rZ]) sZ(Ja, "at", GZ), sZ(Ja, "findLast", yZ), sZ(Ja, "findLastIndex", pZ);
  sZ(String.prototype, "at", GZ), sZ(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var NZ = QZ(66852),
    gZ = QZ.n(NZ);

  function IZ(ZZ, fZ, QZ) {
    const aZ = function(ZZ) {
      return ZZ instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ZZ.message) ? "unreachable" : /out of bounds/i.test(ZZ.message) ? "out_of_bounds" : "runtime_error" : (ZZ instanceof RangeError || ZZ instanceof Error && "InternalError" === ZZ.name) && /call stack|recursion/i.test(ZZ.message) ? "stack_overflow" : "js_error"
    }(ZZ);
    if ("unreachable" !== aZ) return {
      kind: aZ,
      panic: null,
      refusedBytes: 0
    };
    const sZ = fZ(),
      GZ = QZ();
    return {
      kind: aZ,
      panic: GZ > 0 ? null : sZ,
      refusedBytes: GZ
    }
  }
  class CZ {
    __destroy_into_raw() {
      const ZZ = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Gf.unregister(this), ZZ
    }
    free() {
      const ZZ = this.__destroy_into_raw();
      Ef.bqLr(ZZ, 0)
    }
    encode(ZZ) {
      const fZ = bf(ZZ, Ef.nsvk, Ef.EAEt),
        QZ = tf;
      Ef.kjnH(this.__wbg_ptr, fZ, QZ)
    }
    lK() {
      return Ef.D5eF(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const ZZ = Ef.dCfK();
      return this.__wbg_ptr = ZZ, Gf.register(this, this.__wbg_ptr, this), this
    }
    xK() {
      return Ef.KsCF(this.__wbg_ptr) >>> 0
    }
    wK() {
      return Ef.ANRK(this.__wbg_ptr) >>> 0
    }
    mK() {
      return Ef.Ihsb(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (CZ.prototype[Symbol.dispose] = CZ.prototype.free);
  class KZ {
    __destroy_into_raw() {
      const ZZ = this.__wbg_ptr;
      return this.__wbg_ptr = 0, pf.unregister(this), ZZ
    }
    free() {
      const ZZ = this.__destroy_into_raw();
      Ef.VpN8(ZZ, 0)
    }
    init(ZZ) {
      return Ef.jJDx(this.__wbg_ptr, ZZ) >>> 0
    }
    jK(ZZ) {
      return Ef.Covc(this.__wbg_ptr, ZZ) >>> 0
    }
    constructor(ZZ) {
      const fZ = Ef.hMvO(void 0 === (QZ = ZZ) || null === QZ ? Number.MAX_SAFE_INTEGER : ZZ >>> 0);
      var QZ;
      return this.__wbg_ptr = fZ, pf.register(this, this.__wbg_ptr, this), this
    }
    BK() {
      return Ef.zJ31(this.__wbg_ptr) >>> 0
    }
    Zv() {
      return Ef.b9q6(this.__wbg_ptr) >>> 0
    }
    run(ZZ) {
      return Ef.zxeV(this.__wbg_ptr, ZZ) >>> 0
    }
  }

  function vZ(ZZ, fZ) {
    const QZ = bf(ZZ, Ef.nsvk, Ef.EAEt),
      aZ = tf,
      sZ = Ef.u4dp(QZ, aZ, fZ);
    if (sZ[1]) throw Wf(sZ[0])
  }

  function uZ() {
    Ef.q7Ay()
  }

  function qZ() {
    return Ef.QGS9() >>> 0
  }

  function zZ(ZZ) {
    return 0 !== Ef.lxtp(ZZ)
  }

  function hZ(ZZ) {
    return 0 !== Ef.sWF1(ZZ)
  }

  function oZ(ZZ) {
    Ef.TQZT(ZZ)
  }

  function nZ() {
    return Ef.wQQ6() >>> 0
  }

  function JZ() {
    return Ef.oizF() >>> 0
  }

  function cZ() {
    return 0 !== Ef.CQz5()
  }

  function bZ() {
    return Ef.eVFr() >>> 0
  }

  function AZ() {
    let ZZ, fZ;
    try {
      const QZ = Ef.SGgz();
      return ZZ = QZ[0], fZ = QZ[1], If(QZ[0], QZ[1])
    } finally {
      Ef.vKXq(ZZ, fZ, 1)
    }
  }

  function WZ(ZZ) {
    Ef.GPLN(yf(ZZ))
  }

  function SZ(ZZ) {
    const fZ = of(ZZ, Ef.nsvk),
      QZ = tf;
    return Ef.p72a(fZ, QZ) >>> 0
  }

  function LZ(ZZ, fZ, QZ) {
    return Ef.J8Wy(ZZ, fZ, QZ) >>> 0
  }

  function eZ() {
    return Ef.OGEf() >>> 0
  }

  function MZ(ZZ, fZ, QZ, aZ, sZ) {
    return Ef.oLgk(ZZ, fZ, QZ, aZ, sZ) >>> 0
  }

  function XZ() {
    return Ef.Rj6k() >>> 0
  }

  function dZ() {
    return Ef.EvJy() >>> 0
  }

  function EZ(ZZ) {
    const fZ = Jf(ZZ, Ef.nsvk),
      QZ = tf;
    return Ef.CgwM(fZ, QZ) >>> 0
  }

  function tZ(ZZ, fZ, QZ, aZ) {
    return Ef.UL2t(ZZ, fZ, QZ, aZ) >>> 0
  }

  function iZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ) {
    const KZ = of(aZ, Ef.nsvk),
      vZ = tf,
      uZ = of(sZ, Ef.nsvk),
      qZ = tf,
      zZ = of(GZ, Ef.nsvk),
      hZ = tf,
      oZ = of(pZ, Ef.nsvk),
      nZ = tf,
      JZ = nf(yZ, Ef.nsvk),
      cZ = tf,
      bZ = Jf(rZ, Ef.nsvk),
      AZ = tf,
      WZ = nf(NZ, Ef.nsvk),
      SZ = tf,
      LZ = nf(gZ, Ef.nsvk),
      eZ = tf;
    return Ef.IneA(ZZ, fZ, QZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ, IZ, CZ) >>> 0
  }

  function HZ() {
    return Ef.VEqE() >>> 0
  }

  function PZ(ZZ, fZ) {
    const QZ = Jf(ZZ, Ef.nsvk),
      aZ = tf,
      sZ = of(fZ, Ef.nsvk),
      GZ = tf;
    return Ef.zMWg(QZ, aZ, sZ, GZ) >>> 0
  }

  function UZ(ZZ, fZ, QZ, aZ, sZ) {
    return Ef.eNGa(ZZ, fZ, QZ, aZ, sZ) >>> 0
  }

  function kZ() {
    return Ef.quvB() >>> 0
  }

  function VZ(ZZ, fZ, QZ, aZ) {
    const sZ = of(ZZ, Ef.nsvk),
      GZ = tf,
      pZ = nf(fZ, Ef.nsvk),
      yZ = tf,
      rZ = Jf(QZ, Ef.nsvk),
      NZ = tf,
      gZ = Jf(aZ, Ef.nsvk),
      IZ = tf;
    return Ef.pIz6(sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ) >>> 0
  }

  function DZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
    const yZ = of(ZZ, Ef.nsvk),
      rZ = tf,
      NZ = nf(fZ, Ef.nsvk),
      gZ = tf,
      IZ = Jf(QZ, Ef.nsvk),
      CZ = tf,
      KZ = Jf(aZ, Ef.nsvk),
      vZ = tf,
      uZ = Jf(sZ, Ef.nsvk),
      qZ = tf;
    return Ef.mGwV(yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, GZ, pZ) >>> 0
  }

  function YZ(ZZ, fZ, QZ) {
    return Ef.dtRw(ZZ, fZ, QZ)
  }

  function OZ() {
    Ef.nElm()
  }

  function FZ(ZZ, fZ, QZ, aZ, sZ) {
    const GZ = of(ZZ, Ef.nsvk),
      pZ = tf,
      yZ = Ef.CYsz(GZ, pZ, fZ, QZ, aZ, sZ);
    let rZ;
    return 0 !== yZ[0] && (rZ = rf(yZ[0], yZ[1]).slice(), Ef.vKXq(yZ[0], 8 * yZ[1], 8)), rZ
  }

  function TZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
    try {
      const yZ = of(ZZ, Ef.nsvk),
        rZ = tf,
        NZ = Ef.DzqK(yZ, rZ, fZ, QZ, aZ, sZ, GZ, function(ZZ) {
          if (1 == Af) throw new Error("out of js stack");
          return zf[--Af] = ZZ, Af
        }(pZ));
      let gZ;
      return 0 !== NZ[0] && (gZ = rf(NZ[0], NZ[1]).slice(), Ef.vKXq(NZ[0], 8 * NZ[1], 8)), gZ
    } finally {
      zf[Af++] = void 0
    }
  }

  function RZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
    const yZ = Jf(ZZ, Ef.nsvk),
      rZ = tf,
      NZ = of(fZ, Ef.nsvk),
      gZ = tf,
      IZ = Jf(aZ, Ef.nsvk),
      CZ = tf,
      KZ = of(sZ, Ef.nsvk),
      vZ = tf,
      uZ = Jf(GZ, Ef.nsvk),
      qZ = tf,
      zZ = of(pZ, Ef.nsvk),
      hZ = tf;
    return Ef.cvug(yZ, rZ, NZ, gZ, QZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ) >>> 0
  }

  function mZ() {
    return Ef.d8hM() >>> 0
  }

  function lZ() {
    return Ef.EDJ5() >>> 0
  }

  function xZ(ZZ, fZ, QZ, aZ) {
    return Ef.Z9zh(ZZ, fZ, QZ, aZ) >>> 0
  }

  function wZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
    return Ef.sLqN(ZZ, fZ, QZ, aZ, sZ, GZ) >>> 0
  }

  function jZ() {
    return Ef.LiJW() >>> 0
  }

  function BZ() {
    return Ef.XiIz() >>> 0
  }

  function Zf() {
    return Ef.MUtS() >>> 0
  }

  function ff() {
    return Ef.qZsn() >>> 0
  }

  function Qf(ZZ, fZ, QZ, aZ) {
    return Ef.TMnN(ZZ, fZ, QZ, aZ) >>> 0
  }

  function af() {
    return Ef.eQ2N() >>> 0
  }

  function sf() {
    return {
      __proto__: null,
      RSIe: {
        __proto__: null,
        OFsA: function(ZZ, fZ) {
          return yf(Error(If(ZZ, fZ)))
        },
        StRg: function(ZZ, fZ) {
          throw new Error(If(ZZ, fZ))
        },
        AOs4: function(ZZ, fZ, QZ, aZ) {
          return qf(ZZ).call(qf(fZ), QZ, aZ)
        },
        NQPL: function(ZZ) {
          qf(ZZ).call()
        },
        Skzl: function(ZZ, fZ) {
          console.error(If(ZZ, fZ))
        },
        aUOy: function(ZZ) {
          Wf(ZZ)
        }
      }
    }
  }
  Symbol.dispose && (KZ.prototype[Symbol.dispose] = KZ.prototype.free);
  const Gf = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ZZ => Ef.bqLr(ZZ, 1))),
    pf = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ZZ => Ef.VpN8(ZZ, 1)));

  function yf(ZZ) {
    hf === zf.length && zf.push(zf.length + 1);
    const fZ = hf;
    return hf = zf[fZ], zf[fZ] = ZZ, fZ
  }

  function rf(ZZ, fZ) {
    return ZZ >>>= 0, gf().subarray(ZZ / 8, ZZ / 8 + fZ)
  }
  let Nf = null;

  function gf() {
    return null !== Nf && 0 !== Nf.byteLength || (Nf = new Float64Array(Ef.memory.buffer)), Nf
  }

  function If(ZZ, fZ) {
    return function(ZZ, fZ) {
      ef += fZ, ef >= Lf && (Sf = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), Sf.decode(), ef = fZ);
      return Sf.decode(uf().subarray(ZZ, ZZ + fZ))
    }(ZZ >>> 0, fZ)
  }
  let Cf = null;
  let Kf = null;
  let vf = null;

  function uf() {
    return null !== vf && 0 !== vf.byteLength || (vf = new Uint8Array(Ef.memory.buffer)), vf
  }

  function qf(ZZ) {
    return zf[ZZ]
  }
  let zf = new Array(1024).fill(void 0);
  zf.push(void 0, null, !0, !1);
  let hf = zf.length;

  function of(ZZ, fZ) {
    const QZ = fZ(2 * ZZ.length, 2) >>> 0;
    return (null !== Cf && 0 !== Cf.byteLength || (Cf = new Uint16Array(Ef.memory.buffer)), Cf).set(ZZ, QZ / 2), tf = ZZ.length, QZ
  }

  function nf(ZZ, fZ) {
    const QZ = fZ(4 * ZZ.length, 4) >>> 0;
    return (null !== Kf && 0 !== Kf.byteLength || (Kf = new Uint32Array(Ef.memory.buffer)), Kf).set(ZZ, QZ / 4), tf = ZZ.length, QZ
  }

  function Jf(ZZ, fZ) {
    const QZ = fZ(8 * ZZ.length, 8) >>> 0;
    return gf().set(ZZ, QZ / 8), tf = ZZ.length, QZ
  }

  function bf(ZZ, fZ, QZ) {
    if (void 0 === QZ) {
      const QZ = Mf.encode(ZZ),
        aZ = fZ(QZ.length, 1) >>> 0;
      return uf().subarray(aZ, aZ + QZ.length).set(QZ), tf = QZ.length, aZ
    }
    let aZ = ZZ.length,
      sZ = fZ(aZ, 1) >>> 0;
    const GZ = uf();
    let pZ = 0;
    for (; pZ < aZ; pZ++) {
      const fZ = ZZ.charCodeAt(pZ);
      if (fZ > 127) break;
      GZ[sZ + pZ] = fZ
    }
    if (pZ !== aZ) {
      0 !== pZ && (ZZ = ZZ.slice(pZ)), sZ = QZ(sZ, aZ, aZ = pZ + 3 * ZZ.length, 1) >>> 0;
      const fZ = uf().subarray(sZ + pZ, sZ + aZ);
      pZ += Mf.encodeInto(ZZ, fZ).written, sZ = QZ(sZ, aZ, pZ, 1) >>> 0
    }
    return tf = pZ, sZ
  }
  let Af = 1024;

  function Wf(ZZ) {
    const fZ = qf(ZZ);
    return function(ZZ) {
      ZZ < 1028 || (zf[ZZ] = hf, hf = ZZ)
    }(ZZ), fZ
  }
  let Sf = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  Sf.decode();
  const Lf = 2146435072;
  let ef = 0;
  const Mf = new TextEncoder;
  "encodeInto" in Mf || (Mf.encodeInto = function(ZZ, fZ) {
    const QZ = Mf.encode(ZZ);
    return fZ.set(QZ), {
      read: ZZ.length,
      written: QZ.length
    }
  });
  let Xf, df, Ef, tf = 0;

  function Hf(ZZ, fZ) {
    return df = ZZ, Ef = ZZ.exports, Xf = fZ, Nf = null, Cf = null, Kf = null, vf = null, Ef.GFY2(), Ef
  }

  function Pf(ZZ) {
    if (void 0 !== Ef) return Ef;
    void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
      module: ZZ
    } = ZZ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const fZ = sf();
    ZZ instanceof WebAssembly.Module || (ZZ = new WebAssembly.Module(ZZ));
    return Hf(new WebAssembly.Instance(ZZ, fZ), ZZ)
  }
  async function Uf(ZZ) {
    if (void 0 !== Ef) return Ef;
    void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
      module_or_path: ZZ
    } = ZZ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const fZ = sf();
    ("string" === typeof ZZ || "function" === typeof Request && ZZ instanceof Request || "function" === typeof URL && ZZ instanceof URL) && (ZZ = fetch(ZZ));
    const {
      instance: QZ,
      module: aZ
    } = await async function(ZZ, fZ) {
      if ("function" === typeof Response && ZZ instanceof Response) {
        if (!ZZ.ok) throw new Error(`failed to fetch Wasm: ${ZZ.status} ${ZZ.statusText} fetching '${ZZ.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(ZZ, fZ)
        } catch (QZ) {
          if (! function(ZZ) {
              switch (ZZ) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(ZZ.type) || "application/wasm" === ZZ.headers.get("Content-Type")) throw QZ;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", QZ)
        }
        const aZ = await ZZ.arrayBuffer();
        return await WebAssembly.instantiate(aZ, fZ)
      } {
        const QZ = await WebAssembly.instantiate(ZZ, fZ);
        return QZ instanceof WebAssembly.Instance ? {
          instance: QZ,
          module: ZZ
        } : QZ
      }
    }(await ZZ, fZ);
    return Hf(QZ, aZ)
  }
  class kf extends Error {
    retryable;
    constructor(ZZ, fZ, QZ) {
      super(ZZ, QZ), this.retryable = fZ
    }
  }
  class Vf extends kf {
    linkAlive;
    constructor(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(ZZ, fZ), this.linkAlive = QZ
    }
  }
  class Df extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((ZZ, fZ) => fZ.toString(16).padStart(2, "0"))), new Set;
  let Yf = "unloaded",
    Of = null,
    Ff = null,
    Tf = !1,
    Rf = null,
    mf = null;
  const lf = new Set;
  new Set;
  let xf = null,
    wf = null,
    jf = null,
    Bf = !1,
    ZQ = 0;

  function fQ() {
    return "ready" === Yf
  }

  function QQ() {
    return Yf
  }

  function aQ() {
    return null === Of ? "not failed" : `${Of}: ${(ZZ=Ff)instanceof Error?`${ZZ.name}: ${ZZ.message}`:String(ZZ)}`;
    var ZZ
  }

  function sQ() {
    if (!fQ()) throw new Error(`Bloxd wasm is not ready (${QQ()}): check isBloxdWasmReady() first`);
    return xf
  }

  function GQ() {
    return jf
  }

  function pQ() {
    if (!mf || 0 === ZQ) return 0;
    const ZZ = new Uint32Array(mf.buffer, ZQ, 1),
      fZ = ZZ[0] ?? 0;
    return ZZ[0] = 0, fZ
  }

  function yQ() {
    if (!mf) throw new Error("Bloxd wasm has not been instantiated");
    return mf
  }

  function rQ(ZZ, fZ) {
    let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (NQ()) {
      let sZ;
      try {
        sZ = ZZ()
      } catch (aZ) {
        return IQ(aZ, function(ZZ) {
          return ZZ instanceof Df ? "integrity" : ZZ instanceof Vf ? "timeout" : ZZ instanceof kf ? "fetch" : "compile"
        }(aZ)), !1
      }
      try {
        gQ(QZ, fZ, sZ, fZ.initSync({
          module: sZ
        }))
      } catch (aZ) {
        IQ(aZ, "instantiate")
      }
    }
    return fQ()
  }

  function NQ() {
    return "unloaded" === Yf && (Yf = "loading", !0)
  }

  function gQ(ZZ, fZ, QZ, aZ) {
    wf = ZZ, xf = fZ, Rf = QZ, mf = aZ.memory;
    const {
      ZK: sZ
    } = fZ;
    ZQ = "function" === typeof sZ ? sZ() : 0, Yf = "ready",
      function() {
        if (Bf) return;
        Bf = !0;
        const ZZ = console.error;
        console.error = function() {
          for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
          const [sZ] = QZ;
          "string" === typeof sZ && sZ.startsWith("panicked at") && (jf = sZ, pQ()), ZZ.apply(console, QZ)
        }
      }()
  }

  function IQ(ZZ, fZ) {
    Yf = "failed", Of = fZ, Ff = ZZ, Tf = !1, console.error(`Bloxd wasm failed (${fZ}):`, ZZ);
    const QZ = [...lf];
    lf.clear();
    for (const aZ of QZ) CQ(aZ)
  }

  function CQ(ZZ) {
    try {
      ZZ()
    } catch (fZ) {
      console.error("A Bloxd wasm failure listener threw:", fZ)
    }
  }

  function KQ() {
    return function(ZZ, fZ) {
      if (!fQ()) throw new Error(`Bloxd wasm is not ready (${QQ()}): check isBloxdWasmReady() first`);
      if (xf !== ZZ) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${fZ}`)
    }(aZ, "the wasm client's workers' exports"), aZ
  }
  const vQ = ["none", "idle", "now"];

  function uQ() {
    const ZZ = () => sQ();
    return {
      memoryBytes: () => yQ().buffer.byteLength,
      reserveUpFront: fZ => ZZ().lC(fZ),
      reserveAhead: fZ => ZZ().mC(fZ),
      setCeiling: fZ => {
        ZZ().xC(fZ)
      },
      lowWater: () => vQ[ZZ().RC()] ?? "none",
      stats: () => function(ZZ) {
        const fZ = new Uint32Array(yQ().buffer, ZZ, 17),
          QZ = ZZ => fZ[ZZ] ?? 0,
          aZ = ZZ => ({
            upFront: QZ(ZZ),
            ahead: QZ(ZZ + 1),
            onDemandInFrame: QZ(ZZ + 2),
            onDemand: QZ(ZZ + 3)
          });
        return {
          memoryBytes: QZ(0),
          initialBytes: QZ(1),
          liveBytes: QZ(2),
          peakLiveBytes: QZ(3),
          headroomBytes: QZ(4),
          unusedBytes: QZ(5),
          ceilingBytes: QZ(6),
          reservesRefused: QZ(7),
          grows: aZ(8),
          grownBytes: aZ(12),
          allocationsRefused: QZ(16)
        }
      }(ZZ().wC()),
      takeBallast: () => ZZ().jC(),
      takePressure: () => ZZ().BC()
    }
  }
  var qQ = QZ(66892),
    zQ = QZ(472),
    hQ = function(ZZ) {
      return ZZ[ZZ.Water = 1] = "Water", ZZ[ZZ.CaveOpening = 2] = "CaveOpening", ZZ[ZZ.Occupied = 4] = "Occupied", ZZ
    }(hQ || {});
  class oQ {
    constructor(ZZ, fZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ) {
      var gZ, IZ;
      let CZ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        es: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        es: KZ
      } = CZ, {
        WorldGenerator: vZ
      } = QZ(66991), uZ = function(ZZ, fZ, QZ) {
        if (null === ZZ) return null;
        for (const yZ of ZZ.Ls) WQ(yZ, QZ);
        const aZ = ZZ.terrain;
        if (null === aZ) return {
          Ls: ZZ.Ls,
          buildBiomes: null
        };
        const sZ = Object.hasOwn(fZ, aZ.name) ? fZ[aZ.name] : void 0;
        if (void 0 === sZ) {
          const ZZ = Object.keys(fZ);
          throw new Error(`Custom world-gen terrain "${aZ.name}" is not in this generator's catalogue (${ZZ.length>0?ZZ.join(", "):"empty"})`)
        }
        const GZ = sZ(),
          pZ = function(ZZ, fZ) {
            if (!fZ.parseOptions) {
              if (null !== ZZ.Ss) throw new Error(`Custom world-gen terrain "${ZZ.name}" takes no options`);
              return null
            }
            let QZ = null;
            if (null !== ZZ.Ss) try {
              QZ = JSON.parse(ZZ.Ss)
            } catch (aZ) {
              throw new Error(`Custom world-gen terrain "${ZZ.name}" has invalid optionsJson: ${String(aZ)}`, {
                cause: aZ
              })
            }
            return fZ.parseOptions(QZ)
          }(aZ, GZ);
        return {
          Ls: ZZ.Ls,
          buildBiomes: ZZ => GZ.buildBiomes(ZZ, pZ)
        }
      }(null !== (gZ = null === yZ || void 0 === yZ ? void 0 : yZ.cs) && void 0 !== gZ ? gZ : null, rZ, fZ);
      this.defaultGenerator = new vZ(ZZ, fZ, aZ, sZ, GZ, pZ, null, uZ, NZ, KZ);
      const qZ = null !== (IZ = null === yZ || void 0 === yZ ? void 0 : yZ.layers) && void 0 !== IZ ? IZ : [];
      ! function(ZZ, fZ) {
        for (const aZ of ZZ) nQ(aZ, fZ);
        const QZ = [...ZZ].sort(((ZZ, fZ) => ZZ.Va - fZ.Va));
        for (let aZ = 1; aZ < QZ.length; aZ++)
          if (QZ[aZ].Va < QZ[aZ - 1].Da) throw new Error(`Custom world-gen layers overlap: [${QZ[aZ-1].Va}, ${QZ[aZ-1].Da}) and [${QZ[aZ].Va}, ${QZ[aZ].Da})`)
      }(qZ, fZ), this.layerEntries = qZ.map((QZ => ({
        layer: QZ,
        generator: new vZ(ZZ, fZ, aZ, sZ, GZ, pZ, QZ, null, NZ, KZ)
      })))
    }
    getChunk(ZZ, fZ, QZ, aZ) {
      for (const {
          layer: sZ,
          generator: GZ
        }
        of this.layerEntries)
        if (QZ >= sZ.Va && QZ < sZ.Da) return GZ.getChunk(ZZ, fZ, QZ - sZ.Ya, aZ);
      return this.defaultGenerator.getChunk(ZZ, fZ, QZ, aZ)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(ZZ, fZ, QZ, aZ, sZ) {
      return this.defaultGenerator.getPrefabLootChests(ZZ, fZ, QZ, aZ, sZ)
    }
    getGroundColumn(ZZ, fZ) {
      return this.defaultGenerator.getGroundColumn(ZZ, fZ)
    }
    getGroundColumns(ZZ, fZ) {
      return function(ZZ) {
        const fZ = new Int16Array(zQ.z * zQ.z * 2);
        let QZ = 0;
        for (let aZ = 0; aZ < zQ.z; aZ++)
          for (let sZ = 0; sZ < zQ.z; sZ++) {
            const {
              Ya: GZ,
              hasWater: pZ,
              hasCaveOpening: yZ,
              isOccupied: rZ
            } = ZZ(aZ, sZ);
            fZ[QZ++] = GZ, fZ[QZ++] = (pZ ? hQ.Water : 0) | (yZ ? hQ.CaveOpening : 0) | (rZ ? hQ.Occupied : 0)
          }
        return fZ
      }(((QZ, aZ) => this.getGroundColumn(ZZ + QZ, fZ + aZ)))
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(ZZ, fZ) {
      return this.defaultGenerator.getOresForChunkColumn(ZZ, fZ)
    }
  }

  function nQ(ZZ, fZ) {
    if (ZZ.Va >= ZZ.Da) throw new Error(`Custom world-gen layer has minY (${ZZ.Va}) >= maxY (${ZZ.Da})`);
    if (ZZ.Va % zQ.z !== 0 || ZZ.Da % zQ.z !== 0 || ZZ.Ya % zQ.z !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${zQ.z}); got minY=${ZZ.Va}, maxY=${ZZ.Da}, groundY=${ZZ.Ya}`);
    if (function(ZZ, fZ) {
        if (void 0 === (0, zQ.E)(ZZ.Ra, fZ)) throw new Error(`Custom world-gen caves lavaPitBlock "${ZZ.Ra}" not found in blockMetadata`);
        if (ZZ.ma)
          for (const QZ of ZZ.ma) JQ(QZ, fZ)
      }(ZZ.Fa, fZ), 0 === ZZ.Ns.length) throw new Error("Custom world-gen layer must have at least one biome");
    let QZ = 0;
    for (const aZ of ZZ.Ns) AQ(aZ, fZ), QZ += aZ.frequency;
    if (QZ <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const aZ of ZZ.qs) WQ(aZ, fZ)
  }

  function JQ(ZZ, fZ) {
    const {
      blockName: QZ,
      xa: aZ,
      wa: sZ,
      ja: GZ
    } = ZZ;
    if (void 0 === (0, zQ.E)(QZ, fZ)) throw new Error(`Custom world-gen cave decoration blockName "${QZ}" not found in blockMetadata`);
    if (!aZ && !sZ && !GZ) throw new Error(`Custom world-gen cave decoration "${QZ}" must allow at least one of floor/walls/ceiling anchoring`);
    if (sZ)
      for (const pZ of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) cQ(QZ, pZ, fZ);
    if (GZ && cQ(QZ, "meta|rot1|top", fZ), bQ(ZZ.Ba, QZ, "Ba"), bQ(ZZ.Zs, QZ, "Zs"), !Number.isInteger(ZZ.Qs) || ZZ.Qs < 0) throw new Error(`Custom world-gen cave decoration "${QZ}" minPlacements must be a non-negative integer, got ${ZZ.Qs}`);
    if (!(0, zQ.I)(ZZ.ss) && (bQ(ZZ.ss.ps, QZ, "depthRamp.deepClusterChance"), ZZ.ss.ys <= ZZ.ss.rs)) throw new Error(`Custom world-gen cave decoration "${QZ}" deepY must be strictly smaller than shallowY, but ${ZZ.ss.ys} <= ${ZZ.ss.rs} `)
  }

  function cQ(ZZ, fZ, QZ) {
    const aZ = `${ZZ}|${fZ}`;
    if (void 0 === (0, zQ.E)(aZ, QZ)) throw new Error(`Custom world-gen cave decoration "${ZZ}" is missing directional variant "${aZ}" required for wall/ceiling anchoring`)
  }

  function bQ(ZZ, fZ, QZ) {
    if (ZZ < 0 || ZZ > 1) throw new Error(`Custom world-gen cave decoration "${fZ}" ${QZ} must be in [0, 1], got ${ZZ}`)
  }

  function AQ(ZZ, fZ) {
    if (ZZ.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${ZZ.frequency}`);
    if (void 0 === (0, zQ.E)(ZZ.Is, fZ)) throw new Error(`Custom world-gen biome topsoilBlock "${ZZ.Is}" not found in blockMetadata`);
    if (void 0 === (0, zQ.E)(ZZ.Cs, fZ)) throw new Error(`Custom world-gen biome lowsoilBlock "${ZZ.Cs}" not found in blockMetadata`);
    if (0 === ZZ.Ks.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const QZ of ZZ.Ks) {
      if (QZ.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${QZ.frequency}`);
      if (void 0 === (0, zQ.E)(QZ.blockName, fZ)) throw new Error(`Custom world-gen biome stoneType blockName "${QZ.blockName}" not found in blockMetadata`)
    }
  }

  function WQ(ZZ, fZ) {
    if (void 0 === (0, zQ.E)(ZZ.blockName, fZ)) throw new Error(`Custom world-gen ore blockName "${ZZ.blockName}" not found in blockMetadata`);
    if (ZZ.radius < 0) throw new Error(`Custom world-gen ore "${ZZ.blockName}" radius must be >= 0, got ${ZZ.radius}`);
    if (ZZ.hs <= 0) throw new Error(`Custom world-gen ore "${ZZ.blockName}" minDistBetweenDeposits must be > 0, got ${ZZ.hs}`);
    if (ZZ.Va > ZZ.Da) throw new Error(`Custom world-gen ore "${ZZ.blockName}" minY (${ZZ.Va}) must be <= maxY (${ZZ.Da})`);
    if (ZZ.os < 0 || ZZ.os > 1) throw new Error(`Custom world-gen ore "${ZZ.blockName}" spawnChance must be in [0, 1], got ${ZZ.os}`)
  }
  const SQ = "buildAFactory2/wasteland",
    LQ = {
      blockName: "Uranium Ore",
      radius: 2,
      hs: 10,
      Va: -98,
      Da: -78,
      os: .4
    },
    eQ = [{
      blockName: "Copper Ore",
      radius: 2,
      hs: 6,
      Va: -40,
      Da: 20,
      os: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      hs: 10,
      Va: -75,
      Da: -55,
      os: .4
    }],
    MQ = {
      name: SQ,
      Ss: null
    };
  const XQ = {
    [SQ]: () => QZ(66868).d
  };
  Math.round(29.999999999999996);
  const dQ = 0,
    EQ = 1,
    tQ = 2,
    iQ = 32;
  const HQ = "1336701983750492191";

  function PQ() {
    {
      if ("undefined" === typeof window) return !1;
      const ZZ = window.location.hostname;
      return ZZ.includes("preprod") || ZZ.includes(HQ)
    }
  }
  const UQ = [8, 11, 15, 16, 17, 18, 19],
    kQ = [];
  for (let Ja = 0; Ja <= 30; Ja++) UQ.includes(Ja) || kQ.push(10 * Ja);
  const VQ = kQ;
  VQ.filter((ZZ => 0 !== ZZ));
  const DQ = function(ZZ) {
      if (void 0 === ZZ || "" === ZZ) return 0;
      const fZ = Number(ZZ);
      if (!VQ.includes(fZ)) throw new Error(`Invalid port offset "${ZZ}". Must be one of: ${VQ.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return fZ
    }("0"),
    YQ = 4500;

  function OQ(ZZ, fZ) {
    const QZ = {};
    for (const aZ of Object.keys(ZZ)) QZ[aZ] = ZZ[aZ] + fZ;
    return QZ
  }
  const FQ = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    TQ = {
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
    RQ = {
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
  ! function(ZZ) {
    const fZ = PQ() ? FQ : TQ;
    OQ(fZ, ZZ), OQ(RQ, ZZ)
  }(DQ);
  const mQ = {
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
  !0 === mQ.offlineMode && (console.log("Booting in offline mode..."), !1 === mQ.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), mQ.useLocalDatabase = !0, !0 === mQ.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), mQ.greenlightChecksEnabled = !1, mQ.useBillingSandbox = !0);
  const lQ = 10,
    xQ = 3,
    wQ = (mQ.greenlightChecksEnabled, mQ.greenlightChecksEnabled, {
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
  const jQ = new Set;
  for (const Ja in wQ) {
    const ZZ = wQ[Ja].code;
    if (jQ.has(ZZ)) throw new Error(`Duplicate leave code: ${ZZ}`);
    jQ.add(ZZ)
  }! function() {
    const ZZ = Za(lQ + 1, xQ + 1);
    let fZ = ZZ;
    for (; BQ(fZ) < ZZ;) fZ++
  }();

  function BQ(ZZ) {
    return ZZ - Math.floor(ZZ / 6)
  }

  function Za(ZZ, fZ) {
    const QZ = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && fZ >= 2 && ZZ >= 2.5,
      aZ = Math.max(ZZ, fZ);
    let sZ = 0;
    for (let GZ = -aZ; GZ <= aZ; GZ++)
      for (let pZ = -aZ; pZ <= aZ; pZ++)
        for (let yZ = -aZ; yZ <= aZ; yZ++) fa(ZZ, fZ, GZ, QZ && 1 === Math.abs(pZ) ? 0 : pZ, yZ) && sZ++;
    return sZ
  }

  function fa(ZZ, fZ, QZ, aZ, sZ) {
    const GZ = QZ * QZ + sZ * sZ;
    return ZZ === fZ ? GZ + aZ * aZ <= ZZ * ZZ : ZZ > fZ ? Math.abs(aZ) <= fZ && GZ + aZ * aZ <= ZZ * ZZ : GZ <= ZZ * ZZ && GZ + aZ * aZ <= fZ * fZ
  }
  const Qa = 65536;
  ! function(ZZ) {
    const fZ = 6815744 + (QZ = ZZ, Math.floor(33554432 * QZ / 6144)) + 135680 * ZZ;
    var QZ;
    Math.ceil((85983232 + fZ) / Qa)
  }(6144);
  const aa = 67108864;
  const sa = "the block and item tables did not load";

  function Ga(ZZ, fZ, QZ) {
    return new ZZ(yQ().buffer, fZ, QZ)
  }
  class pa {
    type;
    ptr;
    length;
    currentView;
    constructor(ZZ, fZ, QZ) {
      this.type = ZZ, this.ptr = fZ, this.length = QZ, this.currentView = Ga(ZZ, fZ, QZ)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = Ga(this.type, this.ptr, this.length)), this.currentView
    }
  }
  class ya {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
      for (const aZ of fZ) this.numbers.push(aZ)
    }
    bool(ZZ) {
      this.numbers.push(ZZ ? 1 : 0)
    }
    str(ZZ) {
      this.numbers.push(ZZ.length);
      for (let fZ = 0; fZ < ZZ.length; fZ++) this.units.push(ZZ.charCodeAt(fZ))
    }
    octaves(ZZ) {
      this.numbers.push(ZZ.seeds.length), ZZ.seeds.forEach(((fZ, QZ) => {
        this.str(fZ), this.f(ZZ.amplitudes[QZ], ZZ.frequencies[QZ])
      }))
    }
    points(ZZ) {
      this.str(ZZ.seed), this.f(ZZ.gridSize, ZZ.minDistance, ZZ.shapeSize)
    }
    jitter(ZZ) {
      this.str(ZZ.seed), this.f(ZZ.gridSize, ZZ.minDistance)
    }
    lg(ZZ) {
      this.f(ZZ.cumulative.length, ...ZZ.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }

  function ra(ZZ, fZ) {
    const QZ = new Error(fZ);
    throw ZZ(QZ), QZ
  }

  function Na(ZZ, fZ) {
    const QZ = ZZ.gK;
    let aZ = null;
    const sZ = ZZ => ra(fZ, `world-gen fill has no fill ${ZZ}`),
      GZ = ZZ => {
        try {
          return ZZ()
        } catch (QZ) {
          throw fZ(QZ), QZ
        }
      };
    return {
      addFill: fZ => {
        const QZ = function(ZZ) {
          const fZ = new ya;
          fZ.f(ZZ.Ns.length);
          for (const QZ of ZZ.Ns) "snow" in QZ ? (fZ.bool(!0), fZ.f(QZ.snow, QZ.stone, QZ.grass, QZ.rockyDirt, QZ.dirt)) : (fZ.bool(!1), fZ.f(QZ.topsoil, QZ.lowsoil));
          fZ.f(ZZ.Fa.length);
          for (const QZ of ZZ.Fa) "lg" in QZ ? (fZ.bool(!0), fZ.lg(QZ.lg), fZ.f(...QZ.values)) : (fZ.bool(!1), fZ.f(QZ.block));
          return fZ.f(ZZ.priority.length, ...ZZ.priority), fZ.f(ZZ.bedrock, ZZ.dirt, ZZ.grass), fZ.encoded()[0]
        }(fZ);
        return GZ((() => ZZ.NK(QZ)))
      },
      fillColumn: (fZ, QZ, aZ, pZ) => {
        const yZ = GZ((() => ZZ.IK(fZ, QZ, aZ, pZ.heightmap, pZ.biomeIds, pZ.stoneIds, pZ.Fa, pZ.qs, pZ.ma, pZ.banks, pZ.flora, pZ.minTerrainHeight, pZ.maxTerrainHeight)));
        return 3 === yZ && sZ(fZ), yZ === qQ.c
      },
      fillBase: (ZZ, aZ, GZ, pZ) => {
        let yZ;
        try {
          yZ = QZ(ZZ, aZ, GZ, pZ)
        } catch (rZ) {
          throw fZ(rZ), rZ
        }
        return yZ === qQ.c || yZ === qQ.f || yZ === qQ.i ? yZ : sZ(ZZ)
      },
      fillOut: () => GZ((() => (aZ ??= new pa(Uint16Array, ZZ.KK(), 32768), aZ.view())))
    }
  }

  function ga(ZZ, fZ) {
    ZZ.f(fZ.multiplier, fZ.offset)
  }

  function Ia(ZZ) {
    const fZ = new ya;
    return fZ.str(ZZ.seed),
      function(ZZ, fZ) {
        ZZ.f(fZ.slots, fZ.qualities.length);
        for (const QZ of fZ.qualities) {
          ZZ.f(QZ.categories.length);
          for (const fZ of QZ.categories) {
            ga(ZZ, fZ.numItems), ZZ.lg(fZ.lg), ZZ.f(fZ.items.length);
            for (const QZ of fZ.items) {
              ZZ.str(QZ.name), ZZ.bool(null !== QZ.amount), null !== QZ.amount && ga(ZZ, QZ.amount), ZZ.bool(null !== QZ.mob), null !== QZ.mob && ZZ.str(QZ.mob), ZZ.f(QZ.perks.length);
              for (const fZ of QZ.perks) ZZ.str(fZ)
            }
          }
          ZZ.f(QZ.enchantProbability), ZZ.str(QZ.tier), ZZ.f(QZ.enchantments)
        }
        ZZ.lg(fZ.adjectives), ZZ.f(fZ.adjectiveNames.length);
        for (const QZ of fZ.adjectiveNames) ZZ.str(QZ);
        ZZ.str(fZ.alphabet)
      }(fZ, ZZ), fZ.encoded()
  }
  const Ca = new Float64Array(0),
    Ka = new Uint16Array(0);
  const va = new WeakMap;

  function ua(ZZ, fZ) {
    var QZ;
    const aZ = ZZ.oK,
      sZ = ZZ.pK;
    let GZ = null;
    const pZ = () => (GZ ??= {
        heights: new pa(Float64Array, ZZ.rK(), 2048),
        chunk: new pa(Int16Array, ZZ.GK(), 32768),
        column: new pa(Float64Array, ZZ.yK(), 32)
      }, GZ),
      yZ = (ZZ, QZ) => 1 === ZZ || 0 !== ZZ && ra(fZ, `world-gen caves has no generator ${QZ}`);
    let rZ = null;
    const NZ = () => (rZ ??= {
        fixed: new pa(Float64Array, ZZ.EK(), 5 * qQ.m),
        heightmap: new pa(Int16Array, ZZ.tK(), 4096),
        biomeIds: new pa(Int16Array, ZZ.AK(), 1024),
        stoneIds: new pa(Int16Array, ZZ.iK(), 1024),
        Fa: new pa(Int16Array, ZZ.WK(), 32768),
        column: new pa(Float64Array, ZZ.dK(), 6)
      }, rZ),
      gZ = (ZZ, fZ) => {
        if (0 === fZ.length) return;
        const QZ = ZZ.fixed.view();
        fZ.forEach(((ZZ, fZ) => {
          const aZ = 5 * fZ;
          QZ[aZ] = ZZ.bottomLeftX, QZ[aZ + 1] = ZZ.bottomLeftZ, QZ[aZ + 2] = ZZ.topRightX, QZ[aZ + 3] = ZZ.topRightZ, QZ[aZ + 4] = ZZ.floorY
        }))
      },
      IZ = ZZ => ra(fZ, `world-gen terrain has no generator ${ZZ}`),
      CZ = (ZZ, fZ) => 1 === ZZ || 3 === ZZ || 0 === ZZ ? ZZ : IZ(fZ),
      KZ = ZZ.XK,
      vZ = ZZ.UK;
    let uZ = null,
      qZ = null;
    const zZ = new TextDecoder,
      hZ = ZZ => {
        try {
          return ZZ()
        } catch (QZ) {
          throw fZ(QZ), QZ
        }
      },
      oZ = ZZ.nK,
      nZ = null !== (QZ = va.get(oZ)) && void 0 !== QZ ? QZ : {
        value: 0
      };
    return va.set(oZ, nZ), {
      ...Na(ZZ, fZ),
      get generation() {
        return nZ.value
      },
      reset: () => {
        nZ.value++, hZ((() => {
          oZ()
        }))
      },
      addOctaves: (fZ, QZ, aZ) => {
        const [sZ, GZ] = za(fZ);
        return hZ((() => ZZ.zK(sZ, GZ, Float64Array.from(QZ), Float64Array.from(aZ))))
      },
      addThreshold: (fZ, QZ, aZ, sZ, GZ, pZ) => {
        const [yZ, rZ] = za(fZ);
        return hZ((() => ZZ.hK(yZ, rZ, Float64Array.from(QZ), Float64Array.from(aZ), Float64Array.from(sZ), GZ, pZ)))
      },
      octaves: (ZZ, QZ, sZ) => {
        let GZ;
        try {
          GZ = aZ(ZZ, QZ, sZ)
        } catch (pZ) {
          throw fZ(pZ), pZ
        }
        return GZ !== GZ && QZ - QZ === 0 && sZ - sZ === 0 ? ra(fZ, `world-gen noise has no octaves ${ZZ}`) : GZ
      },
      poissonCell: (fZ, QZ, aZ, sZ, GZ) => {
        var pZ;
        const yZ = qa(fZ);
        return null !== (pZ = hZ((() => ZZ.JK(yZ, QZ, aZ, sZ, GZ)))) && void 0 !== pZ ? pZ : null
      },
      poissonCellVariable: (fZ, QZ, aZ, sZ, GZ, pZ, yZ) => {
        const rZ = qa(fZ),
          NZ = {
            threw: !1,
            error: void 0
          },
          gZ = (ZZ, fZ) => {
            try {
              return yZ(ZZ, fZ)
            } catch (QZ) {
              return NZ.threw = !0, NZ.error = QZ, NaN
            }
          },
          IZ = hZ((() => ZZ.cK(rZ, QZ, aZ, sZ, GZ, pZ, gZ)));
        if (NZ.threw) throw NZ.error;
        return null !== IZ && void 0 !== IZ ? IZ : null
      },
      addCaves: fZ => {
        const QZ = qa(fZ);
        return hZ((() => ZZ.aK(QZ)))
      },
      cavesChunk: (fZ, QZ, aZ, sZ) => {
        const GZ = hZ((() => (pZ().heights.view().set(sZ), ZZ.sK(fZ, QZ, aZ))));
        return yZ(GZ, fZ) ? pZ().chunk.view().slice() : null
      },
      cavesColumn: (ZZ, QZ, aZ, GZ, rZ) => {
        let NZ, gZ;
        try {
          gZ = pZ().column, NZ = sZ(ZZ, QZ, aZ, GZ, rZ)
        } catch (IZ) {
          throw fZ(IZ), IZ
        }
        return yZ(NZ, ZZ) ? gZ.view() : null
      },
      addTerrain: (fZ, QZ, aZ, sZ) => {
        const [GZ, pZ] = function(ZZ) {
          const fZ = new ya;
          fZ.str(ZZ.seed), fZ.f(ZZ.Ns.length);
          for (const sZ of ZZ.Ns) {
            const {
              height: ZZ
            } = sZ;
            "octaves" === ZZ.kind ? (fZ.f(0), fZ.octaves(ZZ.octaves)) : (fZ.f(1, ZZ.ridgedAmplitude), fZ.octaves(ZZ.ridged1), fZ.octaves(ZZ.ridged2), fZ.octaves(ZZ.nonRidged)), fZ.f(sZ.offsettedHeight), fZ.bool(sZ.hasScatteredLakes), fZ.f(sZ.minDistanceFromOrigin, sZ.waterKept)
          }
          fZ.f(ZZ.entries.length);
          for (const sZ of ZZ.entries) fZ.f(sZ.biome, sZ.frequency, sZ.altEntry, sZ.stoneIds.length, ...sZ.stoneIds, ...sZ.stoneFrequencies, sZ.stonesTotalFrequency);
          fZ.f(ZZ.biomesTotalFrequency), fZ.points(ZZ.biomePoints), fZ.octaves(ZZ.biomeOffset), fZ.f(ZZ.biomeOffsetBound), fZ.octaves(ZZ.globalOffset), fZ.octaves(ZZ.perturb), fZ.bool(ZZ.Oa);
          const {
            water: QZ
          } = ZZ;
          fZ.str(QZ.seed), fZ.f(QZ.gridSize, QZ.cellCenterMaxOffset, QZ.riverMaxWidth, QZ.riverMaxWidthAtFlux, QZ.lakeMinRadius, QZ.lakeMaxRadius, QZ.lakeMaxRadiusAtFlux, QZ.noLakeFluxCutoff, QZ.widthOffset, QZ.needOutsideWaterDist), fZ.octaves(QZ.lakeRadiusNoise), fZ.f(QZ.lakeRadiusNoiseAmplitude);
          const aZ = ZZ.scatteredLakes;
          return fZ.str(aZ.seed), fZ.points(aZ.points), fZ.f(aZ.minRadius, aZ.maxRadius, aZ.minGapFromHydrologyWater, aZ.needOutsideWaterDist), fZ.octaves(aZ.lakeRadiusNoise), fZ.f(aZ.lakeRadiusNoiseAmplitude), fZ.encoded()
        }(fZ), [yZ, rZ] = null === aZ ? [Ca, Ka] : function(ZZ) {
          const fZ = new ya;
          fZ.str(ZZ.seed), fZ.f(ZZ.qs.length);
          for (const aZ of ZZ.qs) fZ.f(aZ.ZI, aZ.radius, aZ.Va, aZ.Da, aZ.os), fZ.jitter(aZ.points);
          const {
            ma: QZ
          } = ZZ;
          fZ.jitter(QZ.points), fZ.f(QZ.configs.length);
          for (const aZ of QZ.configs) {
            fZ.f(aZ.anchors.length);
            for (const ZZ of aZ.anchors) fZ.f(...ZZ.offset, ZZ.ZI), fZ.bool(ZZ.below);
            fZ.f(aZ.clusterBoxSize, aZ.Zs, aZ.Qs, aZ.Ba), fZ.bool(null !== aZ.ramp), null !== aZ.ramp && fZ.f(...aZ.ramp)
          }
          fZ.f(QZ.maxHalfBox, QZ.air.length);
          for (const aZ of QZ.air) fZ.bool(aZ);
          fZ.f(ZZ.floras.length);
          for (const aZ of ZZ.floras) {
            fZ.str(aZ.seed), fZ.f(...aZ.chances, ...aZ.ids, aZ.cactusChance, aZ.maxCactusHeight);
            const {
              flowers: ZZ
            } = aZ;
            if (fZ.bool(null !== ZZ), null !== ZZ) {
              fZ.points(ZZ.points), fZ.f(ZZ.flowers.length);
              for (const QZ of ZZ.flowers) fZ.f(QZ.patchChance, QZ.insidePatchSpawnChance, QZ.patchRadius, QZ.ZI);
              fZ.f(ZZ.maxPatchRadius, ZZ.totalPatchChance)
            }
          }
          fZ.f(ZZ.Ns.length);
          for (const aZ of ZZ.Ns) fZ.f(aZ.topwaterBlock), fZ.bool(aZ.hasScatteredLakes), fZ.f(aZ.maxFloraHeight, aZ.flora);
          return fZ.f(ZZ.baseFlora, ZZ.lilyPadId), fZ.encoded()
        }(aZ), [NZ, gZ] = null === sZ ? [Ca, Ka] : function(ZZ) {
          const fZ = new ya;
          fZ.str(ZZ.seed), fZ.f(ZZ.prefabRadius, ZZ.RP.length);
          for (const QZ of ZZ.RP) fZ.f(QZ.prefabType, QZ.density), fZ.jitter(QZ.points);
          fZ.lg(ZZ.rotation), fZ.lg(ZZ.mirror), fZ.f(ZZ.rotationValues.length, ...ZZ.rotationValues), fZ.f(ZZ.mirrorValues.length);
          for (const QZ of ZZ.mirrorValues) fZ.bool(QZ);
          fZ.f(ZZ.prefabs.length);
          for (const QZ of ZZ.prefabs) {
            fZ.f(...QZ.dims), fZ.bool(QZ.centreGrounding), fZ.f(QZ.groundingPoints.length);
            for (const ZZ of QZ.groundingPoints) fZ.f(...ZZ);
            fZ.f(QZ.groundingRadius), fZ.bool(null !== QZ.underground), null !== QZ.underground && fZ.f(...QZ.underground), fZ.f(QZ.yOffset), fZ.bool(QZ.transformations), fZ.f(QZ.clearingRadiusSq);
            for (const ZZ of [QZ.chests, QZ.spawners]) {
              fZ.f(ZZ.length);
              for (const QZ of ZZ) fZ.f(...QZ.local), fZ.lg(QZ.lg)
            }
          }
          fZ.f(ZZ.Ns.length);
          for (const QZ of ZZ.Ns) {
            for (const ZZ of QZ.tables) fZ.bool(null !== ZZ), null !== ZZ && (fZ.f(ZZ.density), fZ.lg(ZZ.lg), fZ.f(ZZ.prefabs.length, ...ZZ.prefabs));
            for (const ZZ of [QZ.lakeEdgeMax, QZ.maxRelief, QZ.treeMinDist]) fZ.bool(null !== ZZ), null !== ZZ && fZ.f(ZZ);
            fZ.f(QZ.densityDist, QZ.treeChances.length);
            for (const ZZ of QZ.treeChances) fZ.f(...ZZ);
            fZ.f(QZ.totalTreeChance)
          }
          fZ.points(ZZ.treePoints), fZ.f(ZZ.treeMin, ZZ.treeMax, ZZ.maxTreeRadius, ZZ.treeInfos.length);
          for (const QZ of ZZ.treeInfos) fZ.f(QZ.minHeight, QZ.maxHeight, QZ.vineProbability);
          return fZ.f(ZZ.fallenLogType), fZ.encoded()
        }(sZ);
        return hZ((() => ZZ.bK(GZ, pZ, null !== QZ && void 0 !== QZ ? QZ : 4294967295, yZ, rZ, NZ, gZ)))
      },
      terrainChunk: (fZ, QZ, aZ, sZ) => {
        const GZ = hZ(NZ),
          pZ = hZ((() => (gZ(GZ, sZ), ZZ.eK(fZ, QZ, aZ, sZ.length))));
        return 0 === CZ(pZ, fZ) ? null : {
          heightmap: GZ.heightmap.view(),
          biomeIds: GZ.biomeIds.view(),
          stoneIds: GZ.stoneIds.view(),
          Fa: 1 === pZ ? GZ.Fa.view() : null
        }
      },
      terrainColumn: (ZZ, QZ, aZ, sZ, GZ, pZ) => {
        let yZ, rZ;
        try {
          const fZ = NZ();
          rZ = fZ.column, gZ(fZ, pZ), yZ = KZ(ZZ, QZ, aZ, sZ, GZ, pZ.length)
        } catch (IZ) {
          throw fZ(IZ), IZ
        }
        return 1 === CZ(yZ, ZZ) ? rZ.view() : null
      },
      terrainSurface: (fZ, QZ, aZ, sZ) => 1 !== ((ZZ, fZ) => 1 === ZZ || 0 === ZZ ? ZZ : IZ(fZ))(hZ((() => vZ(fZ, QZ, aZ, sZ))), fZ) ? null : hZ((() => (uZ ??= new pa(Float64Array, ZZ.kK(), 15), function(ZZ, fZ) {
        const [QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ] = ZZ, gZ = ZZ[8], IZ = ZZ[9], CZ = 1 === ZZ[10], KZ = Ga(Int32Array, QZ, sZ + GZ + pZ + yZ + rZ);
        let vZ = 0;
        const uZ = ZZ => {
            const fZ = KZ.slice(vZ, vZ + ZZ);
            return vZ += ZZ, fZ
          },
          qZ = uZ(sZ),
          zZ = uZ(GZ),
          hZ = uZ(pZ),
          oZ = uZ(yZ),
          nZ = uZ(rZ);
        let JZ = null;
        if (fZ & qQ.J) {
          const ZZ = Ga(Float64Array, aZ, NZ);
          JZ = [];
          for (let fZ = 0; fZ + 3 < ZZ.length; fZ += 4) JZ.push({
            x: ZZ[fZ],
            y: ZZ[fZ + 1],
            z: ZZ[fZ + 2],
            ZI: ZZ[fZ + 3]
          })
        }
        const [cZ, bZ, AZ, WZ] = ZZ.subarray(11, 15), SZ = 0 === WZ ? null : Ga(Float64Array, cZ, bZ + AZ);
        return {
          qs: fZ & qQ.M ? qZ : null,
          ma: JZ,
          surface: fZ & qQ.O ? {
            minTerrainHeight: gZ,
            maxTerrainHeight: IZ,
            hasWater: CZ,
            water: zZ,
            banks: hZ,
            flora: oZ,
            lilyPads: nZ
          } : null,
          prefabs: null !== SZ && WZ & qQ.D ? SZ.slice(0, bZ) : null,
          trees: null !== SZ && WZ & qQ.G ? SZ.slice(bZ, bZ + AZ) : null
        }
      }(uZ.view(), sZ)))),
      addLoot: fZ => {
        const [QZ, aZ] = Ia(fZ);
        return hZ((() => ZZ.vK(QZ, aZ)))
      },
      lootChest: (QZ, aZ, sZ, GZ, pZ) => {
        let yZ, rZ = null;
        try {
          if (yZ = ZZ.uK(QZ, aZ, sZ, GZ, pZ), 1 === yZ) {
            qZ ??= new pa(Float64Array, ZZ.qK(), 2);
            const [fZ, QZ] = qZ.view();
            rZ = zZ.decode(Ga(Uint8Array, fZ, QZ))
          }
        } catch (NZ) {
          throw fZ(NZ), NZ
        }
        return 1 === yZ || 0 === yZ ? rZ : ra(fZ, `world-gen loot has no generator ${QZ}`)
      }
    }
  }

  function qa(ZZ) {
    const fZ = new Uint16Array(ZZ.length);
    return ha(ZZ, fZ, 0), fZ
  }

  function za(ZZ) {
    let fZ = 0;
    for (const GZ of ZZ) fZ += GZ.length;
    const QZ = new Uint16Array(fZ),
      aZ = new Uint32Array(ZZ.length);
    let sZ = 0;
    return ZZ.forEach(((ZZ, fZ) => {
      sZ = ha(ZZ, QZ, sZ), aZ[fZ] = ZZ.length
    })), [QZ, aZ]
  }

  function ha(ZZ, fZ, QZ) {
    for (let aZ = 0; aZ < ZZ.length; aZ++) fZ[QZ + aZ] = ZZ.charCodeAt(aZ);
    return QZ + ZZ.length
  }

  function oa(ZZ) {
    return function(ZZ) {
      return rQ((() => ZZ), aZ)
    }(ZZ)
  }
  const na = globalThis.WorkerGlobalScope;
  if (void 0 !== na && globalThis instanceof na) {
    const ZZ = Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(96)]).then((() => QZ(68820))).then((ZZ => {
      let {
        worldGenMetadata: fZ
      } = ZZ;
      return fZ
    }));
    ZZ.catch((() => {})),
      function(ZZ, fZ) {
        let {
          initWasm: QZ = oa,
          terrains: aZ,
          loadTables: sZ,
          now: GZ,
          loadNoise: pZ = KQ
        } = fZ, yZ = 0, rZ = null, NZ = null, CZ = null, KZ = null, vZ = new Uint16Array(0), uZ = !1, qZ = null;
        const zZ = ZZ => (qZ ??= function(ZZ) {
            return {
              ...IZ(ZZ, GQ, pQ),
              memoryBytes: yQ().buffer.byteLength
            }
          }(ZZ), qZ),
          hZ = function(ZZ, fZ, QZ) {
            let aZ = 0,
              sZ = -1,
              GZ = !1;
            const pZ = () => {
              if (GZ) return;
              let pZ;
              aZ = 0;
              try {
                pZ = ZZ.stats()
              } catch (yZ) {
                return GZ = !0, void QZ(yZ)
              }
              sZ = pZ.memoryBytes, fZ(pZ)
            };
            return {
              now: pZ,
              afterJob: () => {
                aZ++, (aZ >= 64 || ZZ.memoryBytes() !== sZ) && pZ()
              }
            }
          }(uQ(), (fZ => {
            ZZ.postMessage({
              type: "memory",
              stats: fZ
            })
          }), (fZ => {
            NZ = null, ZZ.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(fZ)})`,
              trap: zZ(fZ)
            })
          })),
          oZ = (ZZ, fZ) => {
            if (!NZ) throw new Error("no encoder");
            try {
              const QZ = NZ.mK();
              new Uint16Array(yQ().buffer, QZ, ZZ.length).set(ZZ), NZ.encode(fZ);
              const aZ = function(ZZ) {
                return String.fromCharCode(...new Uint8Array(yQ().buffer, ZZ.lK(), 32))
              }(NZ);
              return uZ = !0, aZ
            } catch (QZ) {
              throw zZ(QZ), QZ
            }
          };
        ZZ.onmessage = fZ => {
          let {
            data: IZ
          } = fZ;
          switch (IZ.type) {
            case "start":
              yZ = IZ.IC, vZ = new Uint16Array(yZ * yZ * yZ),
                function(fZ) {
                  if (32 === yZ)
                    if (QZ(fZ)) {
                      try {
                        uQ().setCeiling(aa)
                      } catch (aZ) {
                        return void ZZ.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(aZ)})`
                        })
                      }
                      try {
                        CZ = ua(pZ(), zZ)
                      } catch (aZ) {
                        return void ZZ.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(aZ)})`
                        })
                      }
                      try {
                        NZ = new(KQ().OC)
                      } catch (aZ) {
                        return void ZZ.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(aZ)})`
                        })
                      }
                      sZ().then((fZ => {
                        rZ = fZ, ZZ.postMessage({
                          type: "started"
                        }), hZ.now()
                      }), (fZ => {
                        ZZ.postMessage({
                          type: "lost",
                          reason: `${sa} (${String(fZ)})`
                        })
                      }))
                    } else ZZ.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${aQ()})`
                    });
                  else ZZ.postMessage({
                    type: "lost",
                    reason: `chunk size ${yZ} is not the encoder's 32`
                  })
                }(IZ.module);
              break;
            case "seed": {
              const {
                settings: ZZ
              } = IZ;
              if (KZ = null, null === ZZ) break;
              if (null === rZ || null === CZ) throw new Error("a map's seed before the worker started");
              try {
                CZ.reset();
                const fZ = rZ;
                KZ = (0, qQ.cb)(CZ, (() => new oQ(yZ, fZ.blockMetadata, fZ.itemMetadata, ZZ.ta, !1, ZZ.ia, ZZ.Pa, aZ, oZ, {
                  es: ZZ.es
                })))
              } catch (nZ) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", nZ)
              }
              break
            }
            case "generate":
              ! function(fZ, QZ, aZ, sZ, pZ) {
                var rZ;
                if (null !== qZ || !NZ) return void ZZ.postMessage({
                  type: "result",
                  ticket: fZ,
                  status: tQ,
                  workerUs: 0,
                  bytes: pZ,
                  len: 0,
                  trap: null !== (rZ = qZ) && void 0 !== rZ ? rZ : zZ(new Error("no encoder"))
                }, [pZ]);
                uZ = !1;
                const IZ = GZ();
                let oZ = !1;
                if (KZ && CZ) {
                  vZ.fill(0);
                  const ZZ = KZ;
                  oZ = void 0 !== (0, qQ.cb)(CZ, (() => ZZ.getChunk(gZ()(vZ, [yZ, yZ, yZ]), QZ, aZ, sZ)))
                }
                const JZ = (cZ = IZ, bZ = GZ(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (bZ - cZ)))));
                var cZ, bZ;
                let AZ = null;
                if (null === qZ && oZ && uZ) try {
                  AZ = function(ZZ, fZ) {
                    const QZ = ZZ.xK(),
                      aZ = iQ + QZ,
                      sZ = fZ.byteLength >= aZ ? fZ : new ArrayBuffer(aZ),
                      GZ = yQ().buffer,
                      pZ = new Uint8Array(sZ, 0, aZ);
                    return pZ.set(new Uint8Array(GZ, ZZ.lK(), iQ)), pZ.set(new Uint8Array(GZ, ZZ.wK(), QZ), iQ), {
                      bytes: sZ,
                      len: aZ
                    }
                  }(NZ, pZ)
                } catch (nZ) {
                  zZ(nZ)
                }
                null !== qZ ? (NZ = null, ZZ.postMessage({
                  type: "result",
                  ticket: fZ,
                  status: tQ,
                  workerUs: JZ,
                  bytes: pZ,
                  len: 0,
                  trap: qZ
                }, [pZ])) : null === AZ ? ZZ.postMessage({
                  type: "result",
                  ticket: fZ,
                  status: EQ,
                  workerUs: JZ,
                  bytes: pZ,
                  len: 0
                }, [pZ]) : AZ.bytes === pZ ? ZZ.postMessage({
                  type: "result",
                  ticket: fZ,
                  status: dQ,
                  workerUs: JZ,
                  bytes: pZ,
                  len: AZ.len
                }, [pZ]) : ZZ.postMessage({
                  type: "result",
                  ticket: fZ,
                  status: dQ,
                  workerUs: JZ,
                  bytes: AZ.bytes,
                  len: AZ.len,
                  spare: pZ
                }, [AZ.bytes, pZ]), null === qZ && hZ.afterJob()
              }(IZ.ticket, IZ.x, IZ.y, IZ.z, IZ.bytes)
          }
        }
      }(globalThis, {
        terrains: XQ,
        loadTables: () => ZZ,
        now: () => performance.now()
      })
  }
})();