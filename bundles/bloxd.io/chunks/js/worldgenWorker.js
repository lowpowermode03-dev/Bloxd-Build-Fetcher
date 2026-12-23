/*! For license information please see teh2lt.worldgenWorker.788007d2.chunk.js.LICENSE.txt */
(() => {
  var VV = {
      66016: (VV, GV, FV) => {
        FV.d(GV, {
          b: () => dG
        });
        var kV = FV(66043),
          iV = FV(66028),
          lV = FV(66136);

        function fV(VV) {
          let GV = 2166136261;
          for (let FV = 0; FV < VV.length; FV++) GV = Math.imul(GV ^ VV.charCodeAt(FV), 16777619);
          return GV
        }

        function KV(VV) {
          return fV(`${VV}Wasteland`)
        }

        function yV(VV, GV, FV) {
          let kV = Math.imul(VV, 668265261) ^ Math.imul(GV, 374761393) ^ FV;
          return kV = Math.imul(kV ^ kV >>> 15, 2246822507), kV = Math.imul(kV ^ kV >>> 13, 3266489909), kV ^= kV >>> 16, (kV >>> 0) / 4294967296
        }

        function IV(VV, GV, FV, kV) {
          return yV(VV, FV, kV ^ Math.imul(GV, 1540483477))
        }
        const dV = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const XV = .3,
          MV = 528734635,
          LV = {
            dustFlats: .75,
            scorchedMesa: XV,
            shatteredHighlands: XV,
            ruinFields: XV,
            saltFlats: XV,
            survivorGrove: 0
          };

        function jV(VV, GV, FV) {
          return yV(VV, GV, FV ^ MV)
        }

        function RV(VV, GV, FV, kV) {
          return 36 * (1 === kV ? VV : GV) + 2 + Math.floor(32 * yV(VV, GV, FV ^ MV ^ kV))
        }
        var eV = FV(66021),
          gV = FV(66031);
        const YV = 160,
          wV = 10,
          oV = 3 * (Math.ceil(50 / 6) + 1) + 2 + wV,
          OV = .9238795325112867,
          tV = .7071067811865476,
          qV = .3826834323650898,
          AV = [
            [1, 0],
            [OV, qV],
            [tV, tV],
            [qV, OV]
          ].flatMap((VV => {
            let [GV, FV] = VV;
            return [
              [GV, FV],
              [-FV, GV],
              [-GV, -FV],
              [FV, -GV]
            ]
          }));
        let TV = null,
          cV = null,
          pV = 0;

        function aV(VV, GV, FV) {
          ! function(VV) {
            VV !== TV && (TV = VV, cV = (0, eV.m)(VV), pV = KV(VV))
          }(VV);
          const kV = 625341585 ^ pV,
            iV = YV - 2 * oV,
            lV = GV * YV + oV + Math.floor(yV(GV, FV, 1 ^ kV) * iV),
            fV = FV * YV + oV + Math.floor(yV(GV, FV, 2 ^ kV) * iV),
            IV = Math.round(-8 + cV.getOctaves(lV, fV)),
            dV = -46 + Math.floor(7 * yV(GV, FV, 3 ^ kV)),
            XV = IV - dV;
          if (XV < 20 || XV > 50) return null;
          const MV = Math.ceil(XV / 6);
          return {
            x: lV,
            z: fV,
            topY: IV,
            floorY: dV,
            turns: MV,
            pitch: XV / MV,
            radius: 3 * (MV + 1) + 2
          }
        }

        function BV(VV, GV, FV, kV) {
          const iV = aV(VV, GV, FV);
          if (!iV || "saltFlats" !== kV(iV.x, iV.z)) return null;
          const lV = iV.radius + wV + 2;
          for (const [fV, KV] of AV)
            for (const VV of [lV, lV / 2])
              if ("saltFlats" !== kV(Math.round(iV.x + fV * VV), Math.round(iV.z + KV * VV))) return null;
          return iV
        }

        function mV(VV, GV, FV, kV) {
          const iV = GV - VV.x,
            lV = FV - VV.z,
            fV = Math.sqrt(iV * iV + lV * lV);
          if (fV >= VV.radius + wV) return null;
          if (fV >= VV.radius) {
            const GV = fV - VV.radius,
              FV = Math.floor(GV),
              iV = Math.min(Math.max(kV, VV.topY - FV), VV.topY + FV);
            return iV + Math.round((kV - iV) * GV / wV)
          }
          const KV = function(VV, GV) {
              const FV = Math.abs(VV),
                kV = Math.abs(GV);
              if (0 === FV && 0 === kV) return 0;
              const iV = Math.min(FV, kV) / Math.max(FV, kV);
              let lV = iV * (Math.PI / 4 + .273 * (1 - iV)) / (2 * Math.PI);
              return kV > FV && (lV = .25 - lV), VV < 0 && (lV = .5 - lV), GV < 0 ? 1 - lV : lV
            }(iV, lV),
            yV = (VV.radius - fV) / 3 - KV,
            IV = Math.floor(yV);
          if (IV < 0) return VV.topY;
          if (IV >= VV.turns) return VV.floorY;
          const dV = 3 * (yV - IV) >= 2 ? 1 : 0;
          return Math.round(VV.topY - VV.pitch * (IV + KV)) + dV
        }

        function DV(VV, GV, FV) {
          const kV = VV.radius + wV,
            iV = GV - VV.x,
            lV = FV - VV.z;
          return iV * iV + lV * lV < kV * kV
        }
        const CV = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          UV = ["Chalk", "Sand", "Clay"],
          JV = -40,
          EV = -20,
          uV = .05;
        class rV {
          constructor(VV, GV, FV, kV) {
            this.seed = VV, this.fine = FV, this.lookAt = kV, this.salt = void 0, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0, this.salt = KV(VV);
            const iV = VV => GV[VV].id;
            this.upperBandIds = UV.map(iV), this.bandIds = CV.map(iV), this.copperId = iV("Copper Ore"), this.clayId = iV("Clay"), this.gravelId = iV("Gravel")
          }
          carveGround(VV, GV, FV) {
            const kV = this.cellHole(VV, GV);
            return kV ? mV(kV, VV, GV, FV) : null
          }
          taking(VV, GV) {
            const FV = this.cellHole(VV, GV);
            return FV && DV(FV, VV, GV) ? FV : null
          }
          clearsPrefab(VV, GV, FV, kV, iV) {
            const lV = FV + oV;
            for (let fV = Math.floor((VV - lV) / YV); fV <= Math.floor((VV + lV) / YV); fV++)
              for (let KV = Math.floor((GV - lV) / YV); KV <= Math.floor((GV + lV) / YV); KV++) {
                const lV = this.holeIn(fV, KV);
                if (lV && iV >= lV.floorY - gV.d && kV <= lV.topY + wV) {
                  const kV = lV.radius + wV + FV;
                  if ((lV.x - VV) ** 2 + (lV.z - GV) ** 2 < kV * kV) return !1
                }
              }
            return !0
          }
          wallBlock(VV, GV, FV, kV) {
            const iV = this.taking(VV, FV);
            if (!iV || kV >= iV.topY) return 0;
            if (GV === kV && GV <= iV.floorY) return this.fine(VV, FV) > .2 ? this.clayId : this.gravelId;
            if (GV >= JV && GV <= EV && IV(VV, GV, FV, 1779033703 ^ this.salt) < uV) return this.copperId;
            const lV = Math.floor((-10 - GV - Math.round(this.fine(VV, FV))) / 3);
            return lV < 0 ? this.upperBandIds[-lV % this.upperBandIds.length] : this.bandIds[Math.min(lV, this.bandIds.length - 1)]
          }
          cellHole(VV, GV) {
            return this.holeIn(Math.floor(VV / YV), Math.floor(GV / YV))
          }
          holeIn(VV, GV) {
            if (VV === this.lastCellX && GV === this.lastCellZ) return this.lastHole;
            const FV = 65536 * VV + GV;
            let kV = this.cells.get(FV);
            return void 0 === kV && (this.cells.size >= 4096 && this.cells.clear(), kV = BV(this.seed, VV, GV, this.lookAt), this.cells.set(FV, kV)), this.lastCellX = VV, this.lastCellZ = GV, this.lastHole = kV, kV
          }
        }
        var ZV = FV(66073);
        const WV = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class vV {
          constructor(VV, GV, FV, kV, iV, lV) {
            this.UX = GV, this.chances = iV, this.mound = lV, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = FV.salt ^ fV(kV), this.sinkholes = FV.sinkholes;
            const KV = GV => VV[GV].id;
            this.ids = {
              deadBush: KV("Dead Bush"),
              rock1: KV("Andesite"),
              rock2: KV("Stone"),
              rock3: KV("Messy Stone"),
              rubble1: KV("Mossy Messy Stone"),
              rubble2: KV("Cracked Stone Bricks"),
              rubble3: KV("Messy Stone"),
              dryCactus: KV("Dry Fat Cactus"),
              bone: KV("Bone Block"),
              grass: KV("Grass"),
              tallGrass: KV("Tall Grass"),
              tallGrassTop: KV("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(VV, GV, FV, kV, iV, lV, fV) {
            const KV = this.mound(kV, lV);
            if (KV) {
              const yV = fV + 1 - iV;
              for (let iV = 0; iV < KV.height && yV + iV < this.UX; iV++) yV + iV >= 0 && VV.set(kV - GV, yV + iV, lV - FV, KV.block);
              return
            }
            const IV = yV(kV, lV, this.salt);
            let dV = 0;
            for (const MV of this.order) {
              var XV;
              if (dV += null !== (XV = this.chances[MV]) && void 0 !== XV ? XV : 0, IV < dV) return void(WV.has(MV) && this.sinkholes.taking(kV, lV) || this.place(VV, kV - GV, fV + 1 - iV, lV - FV, MV, yV(kV, lV, 1540483477 ^ this.salt)))
            }
          }
          place(VV, GV, FV, kV, iV, lV) {
            const fV = (iV, lV) => {
                FV + iV >= 0 && FV + iV < this.UX && VV.set(GV, FV + iV, kV, lV)
              },
              KV = this.ids;
            if ("rock" === iV) {
              const VV = lV < .5 ? KV.rock1 : lV < .8 ? KV.rock2 : KV.rock3;
              fV(0, VV), lV < .3 && fV(1, VV)
            } else "rubble" === iV ? fV(0, lV < .55 ? KV.rubble1 : lV < .75 ? KV.rubble2 : KV.rubble3) : "dryCactus" === iV ? (fV(0, KV.dryCactus), lV < .5 && fV(1, KV.dryCactus)) : "tallGrass" === iV ? (fV(0, KV.tallGrass), fV(1, KV.tallGrassTop)) : fV(0, KV[iV])
          }
        }
        class SV extends ZV.j {
          constructor(VV, GV, FV, kV, iV, lV) {
            super(VV, GV, FV, kV, iV, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = lV, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0;
            const fV = {};
            for (const KV of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) fV[KV] = GV[KV].id;
            this.ids = fV, this.lowsoilBlockType = fV.Dirt
          }
          init() {
            super.init(), this.floraGenerator = new vV(this.blockMetadata, this.UX, this.noise, this.seed, this.floraChances, ((VV, GV) => this.mound(VV, GV)))
          }
          getHeightmapVal(VV, GV) {
            const FV = this.getGroundHeight(VV, GV);
            return this.canyonStrength > 0 ? FV - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(VV, GV) : FV
          }
          carveGround(VV, GV, FV) {
            return this.noise.sinkholes.carveGround(VV, GV, FV)
          }
          allowsPrefab(VV, GV, FV, kV, iV) {
            return this.noise.sinkholes.clearsPrefab(VV, GV, FV, kV, iV)
          }
          getTopsoilBlock(VV, GV, FV) {
            const kV = this.noise.sinkholes.wallBlock(VV, GV, FV, GV);
            return kV || (this.outcropDistance(VV, FV) <= 2 ? function(VV, GV, FV, kV) {
              return IV(VV, GV, FV, kV ^ MV) < .85
            }(VV, GV, FV, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(VV, GV, FV))
          }
          soilTop(VV, GV, FV) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(VV, GV, FV, kV) {
            const iV = this.noise.sinkholes.wallBlock(VV, GV, FV, kV);
            return iV || (GV >= kV - 2 && this.outcropDistance(VV, FV) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(VV, GV, FV, kV))
          }
          soilBelow(VV, GV, FV, kV) {
            return this.copperSeam(VV, GV, FV) || this.lowsoilBlockType
          }
          outcropDistance(VV, GV) {
            const FV = function(VV, GV, FV, kV) {
              const iV = Math.floor(VV / 36),
                lV = Math.floor(GV / 36);
              return jV(iV, lV, FV) >= kV ? 1 / 0 : Math.abs(VV - RV(iV, lV, FV, 1)) + Math.abs(GV - RV(iV, lV, FV, 2))
            }(VV, GV, this.noise.salt, this.outcropChance);
            return FV <= 2 && this.noise.sinkholes.taking(VV, GV) ? 1 / 0 : FV
          }
          mound(VV, GV) {
            const FV = function(VV, GV, FV, kV) {
              return 0 === kV || 1 === kV && yV(VV, GV, FV ^ MV ^ 3) < .5 ? 2 - kV : 0
            }(VV, GV, this.noise.salt, this.outcropDistance(VV, GV));
            return FV > 0 ? {
              block: this.ids["Copper Ore"],
              height: FV
            } : null
          }
          copperSeam(VV, GV, FV) {
            return function(VV, GV, FV, kV, iV) {
              const lV = 1013904242 ^ kV;
              if ((7 & GV) !== (7 & lV) || IV(VV >> 3, GV, FV >> 3, lV) >= .5) return !1;
              const fV = iV(VV, FV);
              return fV > .05 && fV < .95 && IV(VV, GV, FV, lV) < .75
            }(VV, GV, FV, this.noise.salt, ((VV, GV) => this.noise.canyonDepth(VV, GV))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(VV, GV, FV) {
            const kV = this.noise.patch(VV + 900, FV);
            return kV > .45 ? this.ids.Sand : kV < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }

        function PV(VV) {
          return VV < 0 ? 0 : VV > 1 ? 1 : VV
        }
        class HV {
          constructor(VV, GV, FV) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = KV(VV), this.sinkholes = new rV(VV, GV, ((VV, GV) => this.fine(VV, GV)), ((VV, GV) => {
              return kV = FV(VV, GV), Object.hasOwn(dV, kV.key) ? kV.key : null;
              var kV
            })), this.canyon = new iV.j([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${VV}WastelandCanyon`), this.canyonWarp = new iV.j([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${VV}WastelandCanyonWarp`), this.canyonMask = new iV.j([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${VV}WastelandCanyonMask`), this.patchNoise = new iV.j([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${VV}WastelandPatch`), this.fineNoise = new iV.j([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${VV}WastelandFine`)
          }
          canyonDepth(VV, GV) {
            if (VV === this.canyonAtX && GV === this.canyonAtZ) return this.canyonAt;
            let FV = 0;
            const kV = PV(2.5 * (this.canyonMask.getOctaves(VV, GV) + .15));
            if (kV > 0) {
              const iV = Math.abs(this.canyon.getOctaves(VV + this.canyonWarp.getOctaves(VV, GV), GV + this.canyonWarp.getOctaves(VV + 311, GV - 173))),
                lV = .09 * kV;
              if (iV < lV) {
                const VV = PV((lV - iV) / (.45 * lV));
                FV = VV * VV * (3 - 2 * VV)
              }
            }
            return this.canyonAtX = VV, this.canyonAtZ = GV, this.canyonAt = FV, FV
          }
          patch(VV, GV) {
            return this.patchNoise.getOctaves(VV, GV)
          }
          fine(VV, GV) {
            return this.fineNoise.getOctaves(VV, GV)
          }
        }
        var nV = FV(3986),
          xV = FV(472),
          sV = FV(66062),
          NV = FV(66053);
        const zV = "oldWorks";

        function bV(VV) {
          return Uint8Array.from(atob(VV), (VV => VV.charCodeAt(0)))
        }
        let hV = null;

        function QV() {
          return hV ??= function() {
            const VV = new sV.b;
            return VV.set(0, 0, 0, bV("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")), VV.set(0, 1, 0, bV("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new NV.b(zV, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, VV)
          }(), hV
        }
        const VG = 3,
          GG = 6,
          FG = {
            name: zV,
            get schematic() {
              return QV()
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
              qualityDistribution: new nV.g([{
                value: xV.c.UNCOMMON,
                weight: 1
              }, {
                value: xV.c.RARE,
                weight: 2
              }, {
                value: xV.c.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new nV.g([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function kG(VV, GV, FV) {
          return (0, ZV.gb)(VV, [{
            prefab: FG,
            frequency: FV
          }, ...ZV.f.map((VV => ({
            prefab: VV,
            frequency: GV
          })))])
        }
        class iG extends SV {
          constructor(VV, GV, FV, lV, fV, KV) {
            super(VV, GV, FV, `${lV}DustFlats`, fV, KV, kG(kV.j.MEDIUM, 1.25, VG)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = LV.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new iV.j([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${lV}DustFlatsHeight`)
          }
          getGroundHeight(VV, GV) {
            return -2 + this.height.getOctaves(VV, GV)
          }
          soilTop(VV, GV, FV) {
            const kV = this.noise.patch(VV, FV);
            if (kV > .45) return this.ids.Gravel;
            if (kV < -.55) return this.ids.Sand;
            const iV = this.noise.fine(VV, FV);
            return iV > .3 ? this.ids["Messy Dirt"] : iV < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class lG extends SV {
          constructor(VV, GV, FV, kV, lV, fV) {
            super(VV, GV, FV, `${kV}ScorchedMesa`, lV, fV), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = LV.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new iV.j([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${kV}ScorchedMesaHeight`);
            const KV = this.ids;
            this.bandPalette = [KV["Orange Baked Clay"], KV["Baked Clay"], KV["Orange Baked Clay"], KV["Brown Baked Clay"], KV["Red Baked Clay"], KV["Orange Baked Clay"], KV["Yellow Baked Clay"], KV["Baked Clay"], KV["Light Gray Baked Clay"], KV["Red Baked Clay"], KV["White Baked Clay"], KV["Brown Baked Clay"]]
          }
          getGroundHeight(VV, GV) {
            const FV = this.height.getOctaves(VV, GV) + 8;
            if (FV <= 6) return .6 * FV;
            const kV = (FV - 6) / 9,
              iV = Math.floor(kV);
            return 3.6 + 9 * (iV + PV((kV - iV - .7) / .3)) * 1.5
          }
          soilTop(VV, GV, FV) {
            return GV >= 12 ? this.ids["Red Sand"] : this.noise.fine(VV, FV) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(VV, GV, FV, kV) {
            return GV >= kV - 1 ? this.ids["Red Sand"] : this.getStrataBlock(VV, GV, FV, kV) || this.lowsoilBlockType
          }
          getStrataBlock(VV, GV, FV, kV) {
            if (GV < -8) return 0;
            const iV = this.noise.patch(.25 * VV, .25 * FV),
              lV = Math.floor((GV + 4 * iV) / 3);
            return function(VV, GV, FV, kV, iV, lV, fV) {
              const KV = 1541459225 ^ kV;
              return iV > .15 && GV >= fV - 16 && yV(lV, 1, KV) < .25 && IV(VV, GV, FV, KV) < .06
            }(VV, GV, FV, this.noise.salt, iV, lV, kV) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(yV(lV, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(VV, GV, FV) {
            return this.ids["Red Sand"]
          }
        }
        class fG extends SV {
          constructor(VV, GV, FV, kV, lV, fV) {
            super(VV, GV, FV, `${kV}ShatteredHighlands`, lV, fV), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = LV.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new iV.j([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${kV}HighlandsRidge1`), this.ridge2 = new iV.j([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${kV}HighlandsRidge2`), this.bumps = new iV.j([{
              amplitude: 6,
              frequency: .02
            }], `${kV}HighlandsBumps`)
          }
          getGroundHeight(VV, GV) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(VV, GV)) - Math.abs(this.ridge2.getOctaves(VV, GV))) - 25 + this.bumps.getOctaves(VV, GV)
          }
          soilTop(VV, GV, FV) {
            const kV = this.noise.fine(VV, FV);
            return GV > 58 ? kV > .35 ? this.ids.Gravel : kV < -.4 ? this.ids.Andesite : this.ids.Stone : GV > 36 ? kV > .25 ? this.ids.Gravel : kV < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : kV > .3 ? this.ids["Messy Dirt"] : kV < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(VV, GV, FV, kV) {
            const iV = this.peakSeam(VV, GV, FV);
            return 0 !== iV ? iV : GV > 50 ? this.ids.Stone : GV > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(VV, GV, FV, kV) {
            return this.peakSeam(VV, GV, FV)
          }
          peakSeam(VV, GV, FV) {
            const kV = function(VV, GV, FV, kV) {
              if (GV <= 40 || GV % 3 !== 0) return null;
              const iV = 2600822924 ^ kV,
                lV = yV(GV, 0, iV),
                fV = lV < .4 ? "Coal Ore" : lV < .7 ? "Iron Ore" : null;
              return null === fV || IV(VV >> 2, GV, FV >> 2, iV) >= .25 ? null : IV(VV, GV, FV, iV) < .65 ? fV : null
            }(VV, GV, FV, this.noise.salt);
            return kV ? this.ids[kV] : 0
          }
        }
        class KG extends SV {
          constructor(VV, GV, FV, lV, fV, KV) {
            super(VV, GV, FV, `${lV}RuinFields`, fV, KV, kG(kV.j.HIGH, 2.25, GG)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = LV.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new iV.j([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${lV}RuinFieldsHeight`)
          }
          getGroundHeight(VV, GV) {
            return -3 + this.height.getOctaves(VV, GV)
          }
          soilTop(VV, GV, FV) {
            const kV = yV(VV, FV, 461845907 ^ this.noise.salt);
            return kV < .05 ? this.ids["Mossy Messy Stone"] : kV < .08 ? this.ids["Messy Stone"] : kV < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(VV, FV) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class yG extends SV {
          constructor(VV, GV, FV, kV, lV, fV) {
            super(VV, GV, FV, `${kV}SaltFlats`, lV, fV), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = LV.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new iV.j([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${kV}SaltFlatsHeight`)
          }
          getGroundHeight(VV, GV) {
            return -8 + this.height.getOctaves(VV, GV)
          }
          soilTop(VV, GV, FV) {
            const kV = this.noise.patch(VV, FV);
            return kV > .5 ? this.ids.Sand : kV < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(VV, GV, FV, kV) {
            return GV >= kV - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(VV, GV, FV, kV) {
            return this.noise.sinkholes.wallBlock(VV, GV, FV, kV)
          }
        }
        class IG extends SV {
          constructor(VV, GV, FV, kV, lV, fV) {
            super(VV, GV, FV, `${kV}SurvivorGrove`, lV, fV), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = LV.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new iV.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${kV}SurvivorGroveHeight`)
          }
          getGroundHeight(VV, GV) {
            return -3 + this.height.getOctaves(VV, GV)
          }
          soilTop(VV, GV, FV) {
            return this.noise.fine(VV, FV) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(VV, GV, FV) {
            return this.ids.Dirt
          }
        }
        const dG = {
          buildBiomes: function(VV) {
            let {
              UX: GV,
              blockMetadata: FV,
              worldGenerator: kV,
              seed: iV,
              biomeOpts: fV,
              biomeAt: KV
            } = VV;
            const yV = [GV, FV, kV, iV, fV, new HV(iV, FV, KV)],
              IV = {
                dustFlats: new iG(...yV),
                scorchedMesa: new lG(...yV),
                shatteredHighlands: new fG(...yV),
                ruinFields: new KG(...yV),
                saltFlats: new yG(...yV),
                survivorGrove: new IG(...yV)
              },
              XV = (0, lV.l)(FV);
            return Object.keys(dV).map((VV => ({
              biome: IV[VV],
              frequency: dV[VV],
              altBiome: null,
              ...XV
            })))
          }
        }
      },
      439: (VV, GV, FV) => {
        FV.d(GV, {
          b: () => kV
        });
        class kV {
          constructor(VV, GV) {
            this.keyToValueTable = VV, this.valueToKeyTable = void 0;
            const FV = {};
            for (const kV in this.keyToValueTable) {
              const VV = this.keyToValueTable[kV];
              if (void 0 !== FV[VV]) throw new Error(`Duplicate value found in bi-directional table: ${String(VV)}`);
              FV[VV] = "string" === GV ? kV : Number(kV)
            }
            this.valueToKeyTable = FV
          }
          get(VV) {
            return this.keyToValueTable[VV]
          }
          reverseGet(VV) {
            return this.valueToKeyTable[VV]
          }
        }
      },
      66053: (VV, GV, FV) => {
        FV.d(GV, {
          b: () => iV
        });
        var kV = FV(66062);
        class iV {
          constructor(VV, GV, FV, iV) {
            let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new kV.b,
              fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              KV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              yV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = VV, this.startOffset = GV, this.dimensions = FV, this.rleChunkStorage = iV, this.blockData = lV, this.pasteOffset = fV, this.lobbyCode = KV, this.disjoint = yV
          }
          getRLEChunk(VV, GV, FV) {
            return this.rleChunkStorage.get(VV, GV, FV)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const VV = [0, 0, 0];
            for (const {
                x: GV,
                y: FV,
                z: kV
              }
              of this.rleChunkStorage) VV[0] = GV, VV[1] = FV, VV[2] = kV, yield VV
          }
        }
      },
      66062: (VV, GV, FV) => {
        FV.d(GV, {
          b: () => kV
        });
        class kV {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(VV, GV, FV, kV) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const iV = 1023 & VV | (1023 & GV) << 10 | (1023 & FV) << 20;
            let lV = kV;
            if (yV(VV) && yV(GV) && yV(FV) || (lV = new IV(VV, GV, FV, kV), this.hasBoxes = !0), Math.abs(VV) < 512 && Math.abs(GV) < 512 && Math.abs(FV) < 512) {
              const VV = this.unbox(this.zeroStorage.get(iV));
              return this.zeroStorage.has(iV) || this.itemCount++, this.zeroStorage.set(iV, lV), VV
            }
            const fV = VV >> 10 & 1023 | (GV >> 10 & 1023) << 10 | (FV >> 10 & 1023) << 20;
            let KV = this.storage.get(fV);
            KV || (KV = new Map, this.storage.set(fV, KV));
            const dV = this.unbox(KV.get(iV));
            return KV.has(iV) || this.itemCount++, KV.set(iV, lV), dV
          }
          get(VV, GV, FV) {
            var kV;
            const iV = 1023 & VV | (1023 & GV) << 10 | (1023 & FV) << 20;
            if (Math.abs(VV) < 512 && Math.abs(GV) < 512 && Math.abs(FV) < 512) return this.unbox(this.zeroStorage.get(iV));
            const lV = VV >> 10 & 1023 | (GV >> 10 & 1023) << 10 | (FV >> 10 & 1023) << 20;
            return this.unbox(null === (kV = this.storage.get(lV)) || void 0 === kV ? void 0 : kV.get(iV))
          }
          remove(VV, GV, FV) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const kV = 1023 & VV | (1023 & GV) << 10 | (1023 & FV) << 20;
            if (Math.abs(VV) < 512 && Math.abs(GV) < 512 && Math.abs(FV) < 512) return void(this.zeroStorage.delete(kV) && this.itemCount--);
            const iV = VV >> 10 & 1023 | (GV >> 10 & 1023) << 10 | (FV >> 10 & 1023) << 20,
              lV = this.storage.get(iV);
            lV && lV.delete(kV) && this.itemCount--
          }
          removeBy(VV) {
            for (const {
                x: GV,
                y: FV,
                z: kV,
                val: iV
              }
              of this.iterate(!0)) {
              VV(GV, FV, kV, iV) && this.remove(GV, FV, kV)
            }
          }
          unbox(VV) {
            return this.hasBoxes && XV(VV) ? VV.val : VV
          }* iterate(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LV;
            const FV = this.mutationCount;
            for (const kV of GV(this.zeroStorage)) {
              if (!this.zeroStorage.has(kV)) continue;
              const GV = this.zeroStorage.get(kV);
              if (this.hasBoxes && XV(GV) ? yield {
                  x: GV.x,
                  y: GV.y,
                  z: GV.z,
                  val: GV.val
                } : yield {
                  x: iV(kV),
                  y: lV(kV),
                  z: fV(kV),
                  val: GV
                }, !VV && FV !== this.mutationCount) throw new jV
            }
            for (const kV of GV(this.storage)) {
              const iV = this.storage.get(kV);
              if (iV)
                for (const lV of GV(iV)) {
                  if (!iV.has(lV)) continue;
                  const GV = iV.get(lV);
                  if (this.hasBoxes && XV(GV) ? yield {
                      x: GV.x,
                      y: GV.y,
                      z: GV.z,
                      val: GV.val
                    } : yield {
                      x: KV(kV, lV, 0),
                      y: KV(kV, lV, 10),
                      z: KV(kV, lV, 20),
                      val: GV
                    }, !VV && FV !== this.mutationCount) throw new jV
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, MV)
          }
          forEachUnordered(VV) {
            this.zeroStorage.forEach(((GV, FV) => {
              this.hasBoxes && XV(GV) ? VV(GV.x, GV.y, GV.z, GV.val) : VV(iV(FV), lV(FV), fV(FV), GV)
            })), this.storage.forEach(((GV, FV) => {
              GV.forEach(((GV, kV) => {
                this.hasBoxes && XV(GV) ? VV(GV.x, GV.y, GV.z, GV.val) : VV(KV(FV, kV, 0), KV(FV, kV, 10), KV(FV, kV, 20), GV)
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
            let VV = 0;
            for (const GV of this.storage.values()) VV += GV.size;
            return VV += this.zeroStorage.size, VV
          }
        }

        function iV(VV) {
          return VV << 22 >> 22
        }

        function lV(VV) {
          return VV << 12 >> 22
        }

        function fV(VV) {
          return VV << 2 >> 22
        }

        function KV(VV, GV, FV) {
          return ((VV >> FV & 1023) << 10 | GV >> FV & 1023) << 12 >> 12
        }

        function yV(VV) {
          return VV << 12 >> 12 === VV && (0 !== VV || 1 / VV > 0)
        }
        class IV {
          constructor(VV, GV, FV, kV) {
            this.x = VV, this.y = GV, this.z = FV, this.val = kV, dV.add(this)
          }
        }
        const dV = new WeakSet;

        function XV(VV) {
          return "object" === typeof VV && null !== VV && dV.has(VV)
        }

        function MV(VV) {
          return Array.from(VV.keys())
        }

        function LV(VV) {
          return Array.from(VV.keys()).sort(((VV, GV) => VV - GV))
        }
        class jV extends Error {
          constructor() {
            super(`${kV.name} has been mutated during iteration`)
          }
        }
      },
      66132: (VV, GV, FV) => {
        FV.d(GV, {
          d: () => kV,
          e: () => fV
        });
        class kV {
          constructor(VV, GV, FV) {
            var kV;
            this.name = VV, this.max = GV, this.kE = FV, this.head = new KV(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const iV = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), FV);
            null === (kV = iV.unref) || void 0 === kV || kV.call(iV)
          }
          setMax(VV) {
            for (this.max = VV; this.size > VV;) this.drop(this.head.prev)
          }
          partition() {
            return new iV(this)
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
          recordLookup(VV) {
            if (void 0 !== VV) return this.hits++, VV.epoch = this.epoch, this.head.next !== VV && (yV(VV), this.linkFirst(VV)), VV.value;
            this.misses++
          }
          add(VV) {
            this.dropIdleEntriesIfDue(Date.now()), VV.epoch = this.epoch, this.linkFirst(VV), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(VV, GV) {
            yV(VV), this.size--, this.add(GV)
          }
          dropIdleEntriesIfDue(VV) {
            VV - this.epochStartMs >= this.kE && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = VV)
          }
          dropEntriesIdleSince(VV) {
            for (; this.size > 0 && this.head.prev.epoch < VV;) this.drop(this.head.prev)
          }
          drop(VV) {
            yV(VV), VV.entries.delete(VV.key), this.size--
          }
          linkFirst(VV) {
            const GV = this.head.next;
            VV.prev = this.head, VV.next = GV, GV.prev = VV, this.head.next = VV
          }
        }
        class iV {
          constructor(VV) {
            this.partitioner = VV, this.entries = new Map
          }
          get(VV, GV) {
            return this.partitioner.recordLookup(this.entries.get(fV(VV, GV)))
          }
          set(VV, GV, FV) {
            const kV = fV(VV, GV),
              iV = new KV(kV, FV, this.entries),
              lV = this.entries.get(kV);
            this.entries.set(kV, iV), void 0 === lV ? this.partitioner.add(iV) : this.partitioner.replace(lV, iV)
          }
        }
        const lV = 2 ** 25;

        function fV(VV, GV) {
          return VV > -lV && VV < lV && GV > -lV && GV < lV ? VV * (2 * lV) + GV : `${VV}|${GV}`
        }
        class KV {
          constructor(VV, GV, FV) {
            this.key = VV, this.value = GV, this.entries = FV, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function yV(VV) {
          VV.prev.next = VV.next, VV.next.prev = VV.prev
        }
      },
      66069: (VV, GV, FV) => {
        function kV(VV) {
          const GV = atob(VV),
            FV = new Uint8Array(GV.length);
          for (let kV = 0; kV < GV.length; kV++) FV[kV] = GV.charCodeAt(kV);
          return FV
        }
        FV.d(GV, {
          c: () => kV
        })
      },
      66073: (VV, GV, FV) => {
        FV.d(GV, {
          d: () => vV,
          f: () => TV,
          j: () => aV,
          n: () => nV,
          q: () => xV,
          u: () => hV,
          x: () => BV,
          B: () => rV,
          E: () => bV,
          I: () => zV,
          K: () => SV,
          L: () => mV,
          M: () => EV,
          P: () => DV,
          R: () => WV,
          S: () => PV,
          T: () => UV,
          U: () => ZV,
          W: () => CV,
          _: () => sV,
          ab: () => NV,
          bb: () => HV,
          cb: () => uV,
          db: () => JV,
          gb: () => pV
        });
        var kV = FV(66028),
          iV = FV(472),
          lV = FV(66082),
          fV = FV(66043),
          KV = FV(66053),
          yV = FV(66062),
          IV = FV(66069);

        function dV(VV, GV, FV) {
          const kV = new yV.b;
          for (const lV of FV) {
            const VV = kV.get(lV.chunkX, lV.chunkY, lV.chunkZ);
            if (!(0, iV.E)(VV)) throw new Error(`Duplicate chunk at ${lV.chunkX}, ${lV.chunkY}, ${lV.chunkZ}`);
            kV.set(lV.chunkX, lV.chunkY, lV.chunkZ, lV.rle)
          }
          return new KV.b(VV, {
            x: 0,
            y: 0,
            z: 0
          }, GV, kV)
        }
        const XV = {
          treeJungleLarge1: dV("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHgDx8AAeAPHwAB4A8EAAHgDxoAAeAPBAAB4A8aAAHgDwQAAeAPGQAB0wEB4A8G0wEYAAnTARgACNMBGAAI0wE6AAEOARilAgAB4A8fAAHgDx8AAeAPHwAB4A8YAAjTARcACtMBFgAC0wEBDgfTARcAA9MBBAAB0wHVAgAD0wEBAAXTARYACtMBFgAK0wEXAAnTATIAAQ4BGAcAAQ4FAAEOHAAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPGwAB4A8DAAHgDxsAAeAPAwAB4A8bAAHgDwMAAeAPGwAB4A8D0wEB4A8BAALTARcABdMBAeAPAQAC0wEXAALTAQEOAtMBAeAPBNMBFwAD0wEBAAHgDwIAA9MBGgAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHQAD0wEZAALTAQEABtMBEwAH0wEBDgXTARMADdMBFAAL0wEzAAIOBgABDgQAAg4SAAEOCwABGBQAARjlAgAD0wEDAAHTARcABdMBAgAD0wEWAAPTAQEOAdMBAQAB0wEBDgPTARYAA9MBBQAC0wGRAgAD0wEbAATTAQUABdMBEwACDgHTAQQAB9MBEgAI0wEBDgbTAREAD9MBEQAG0wEBAAXTAToAAQ4EAAEOHwABDhUAARgBDsIBAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8BAAPTAQMAAdMBEwAB4A8DAALTAQEOA9MBAQAE0wERAAHgDwQAAdMBBA4BAAXTARAAAeAPBgAC0wEFAALTARAAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAALTAR0AAg4B0wEFAAbTAREAAdMBAg4C0wECAAnTAREACNMBAQ4G0wERAA/TAREABtMBBAAD0wE4AAMOOgACDgYAAQ4BGNsCAAfTARcAAtMBBA4F0wEYAALTAQIOBdMBFwAD0wEEAALTAa8CAAMOAtMBAwAB0wEDAALTAREAAdMBAg4D0wEBAAPTAQEOBdMBEAAQ0wERAA/TAREABdMBBgAD0wE2AAMOHAACDgEAAQ4cAAEOBQABGAEOgQIAAeAPHwAB4A8fAAHgDxwAA9MBAeAPAdMBGAAB0wEDDgbTARgACdMBGAAC0wEFAAHTAZcCAAEOGAAC0wECDgMAAg4UAAfTAQEAAdMBAQAB0wEBDgEABdMBDgAH0wEBAArTAQ4AEtMBDgAI0wEFAAPTATYABA4bAAEOAQADDhsAAQ4BAAEOARgBAAIO3wIABdMBGAADDgfTARgACdMBGAAC0wEEAALTAZYCAAIOGAAD0wEBDgMAAtMBFAAH0wEDAALTAQEAAtMBAQ4C0wEOAAfTAQEAAdMBAQAJ0wENAAnTAQIAB9MBDwAH0wEGAALTATAAARgEAAYOAQABDhgABQ4cAAUOgwEAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8DAAHgDxsAAeAPAwAB4A8YAAHTAQEAAtMBAwAB4A8VAAEOAgAE0wEDAAHgDxUAAw4F0wECAAHgDxgAAw4F0wEYAATTAQIAAtMBjwIAAg4DAAEOAQABDhgAAQ4C0wECDgUAAQ4B0wETAAbTAQMAAtMBAQAB0wEBAAEOA9MBDAAJ0wECAATTAQEABNMBDAAJ0wEEAAfTAQ8ABdMBBwAD0wEwAAEOAgAIDhkABg4BGBoABA4cAAMOHQACDgEYHQACDgEYHQAB4A8CDh0AAeAPAQABDh0AAeAPAQABDh0AAeAPHwAB4A8fAAHgDxgAAtMBAgAB0wECAAHgDxkAAdMBAgAB0wECAAHgDwEAAQ4EAALTARcAAeAPAQACDgIABtMBFAAB4A8GAAIOBNMBEwAB4A8GAAXTARQAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8cAAMOAeAPAQACDhgAA9MBAQ4B4A8GAAEOAtMBEQAD0wEBDgHTAQHgDwYABtMBDQAD0wEBDgLTAQHgDwUAB9MBDwAF0wEGAAbTARAABNMBCAAD0wEvAAEYAQ4BAAgOGQAGDhsAAQ4CAAEOHAADDh0AAw4dAAMOHQABGAIOHQADDh0AAw4dAAMOHQADDhkAAdMBAwADDhUABtMBAgADDhUAA9MBAQAB0wEEAAIOFgAC0wEGAAIOBAAC0wEBAAPTARQAAg4FAATTARUAAQ4GAATTARUAAQ4fAAEOHgACDh4AAg4eAAMOHQADDh0AAw4dAAMOHAAFDh0AAg4YAAHTAQIOCAAE0wEBAALTAQ4AAdMBAg4KAAXTAQ8AAQ4B0wEMAAPTAR4AAtMBLwABGAEOAQAFDgUAAQ4VAAQOHAAEDh0AARgCDh0AARgCDh0AAw4dAAMOHQADDhgAAeAPBAACDgEYGAAB4A8EAAIOARgYAAHgDwQAAw4YAAHgDwHTAQMAAw4VAAfTAQQOFAAI0wEBAAMOFQAF0wEDAAIOBwAD0wEUAAIOBwAD0wEUAAIOBwAE0wETAAIOHgACDh4AAg4eAAIOHgACDh4AAg4eAAIOHgACDh4ABQ4ZAAPTAQIOGAAF0wEJAAHTAQEAAtMBDgAE0wELAAPTAQ8AAtMBDQAC0wEeAALTATAAAQ4BAAIOAwACDgEAAQ4BGBYAAg4hAAIOPAABDlgAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8D0wECAAEOGAAG0wEEDhUAA9MBAQAD0wECAAIOFQAH0wECAAIOCAAB0wEBAAHTARMAAg4IAAPTARMAAg4BAAHgDwYAA9MBEwACDgEAAeAPHAACDgEAAeAPHAACDgEAAeAPHQABDgEAAeAPHQABDgEAAeAPGAAB4A8EAAEOAQAB4A8YAAHgDwQAAQ4BAAHgDxgAAeAPBAABDgEAAeAPGAAB4A8DAAYOFgAB4A8DAAHTAQQAAdMBFgAF0wEFAAHTAQMAA9MBDgAE0wEBAALTAQUAAdMBAgAD0wEOAATTAQEOA9MBCAAC0wETAALTAQkAAtMBLwACDgEAAg4FAAEOGQABDiIAAg4aAAEOHwACDrgBAALTAQEAAdMBGwAF0wECAAEOGAAF0wEDDhUABdMBAw4B0wEZAAfTAS0AAdMBHgAC0wGVAgACDgIAAg4eAALTARQABtMBAgAB0wEBAALTAQMAA9MBDgAJ0wECAAfTAQ0ACdMBBAAB0wECDgPTARAAAtMBAQAD0wEHAAPTAS4AAQ5IAAIOGAACDvgBAALTAQEAAtMBGQAE0wEBAALTAQMOFQAE0wECAAPTARcAA9MBAwAD0wHjAgABDgEAAQ4CAAIOFQAD0wECDgEAAQ4BAAHTARUABtMBAgAG0wEBAAPTAQ0AC9MBAw4F0wEMAA/TAQIOA9MBDQAJ0wEFAAXTAS4AAQ4JAAEYAQ4eAAEOFwABDhwAAeAPAwABDhsAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHQAB0wEBAAHgDwLTARkAA9MBAQAB4A8B0wEDDhYABNMBAQAB4A8D0wEXAAPTAQIAAeAPAtMBHQAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDwUAAdMBAgABDgMAAQ4SAAHgDwIAA9MBAQ4CAAIOA9MBAQ4RAAfTAQIAAtMBAQ4G0wENAAzTAQIOBtMBDAAU0wENAAvTAQMABdMBLQABGAsAARgBDjUAAQ6/AQAB4A8fAAHgDx8AAeAPGgAH0wEXAAXTAQQOFgAF0wECDgLTARcAAdMBBQAD0wHmAgAC0wEXAATTAQIABdMBAQ4RAAXTAQEOBdMBAQ4G0wENAAzTAQIOBtMBDAAU0wEOABLTAVAAAQ4fAAEYhwEAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8SAAjTAQUAAeAPEQAH0wEBDgHTAQUAAeAPEAAE0wEFDgYAAeAPEAAB0wEFAALTAQcAAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8eAALTARcAC9MBFAAQ0wEOAAzTAQIOBdMBDgAS0wEQABDTATAAAQ6ZAgAB4A8fAAHgDx8AAeAPB9MBGAAB4A8I0wEXAALTAQEOA9MBAQ4C0wEXAAHTAQQABNMBQwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8fAAHgDx8AAeAPHwAB4A8aAArTAQEOFAAP0wERAArTAQEOBNMBEQAP0wERAA/TATAAAg7cAQAB4A8fAAHgDwQAAeAPGgAB4A8EAAHgDxoAAeAPBAAB4A8YAAjTARgACNMBFwAH0wEBDgHTARcACdMBnwMAC9MBFAAN0wESAAvTAQEOAtMBEgAB0wECAAHTAQEACNMBMQABGAEOvwIAAtMBGgAI0wEYAAjTARgABtMBAQ4B0wEYAAjTAaADAAnTARcACdMBFwAK0wEWAAHTAQEACNMB8wIAAtMBHgAC0wEaAAfTARkAB9MBGgAF0wHCAwAF0wEbAAXTARwAA9MBrRgA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }]),
          treeJungleLarge2: dV("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }]),
          treeMapleLarge1: dV("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("7wMAAdIBGAAB0gEBAAHSAQQAAtIBFQAB0gECAAHSAQMAAdIBAQAB0gEBAAHSARoAAdIBuwYAAdIBHgAC0gEdAAHSAQEAAtIBHQAC0gEFAAHSAQEAAtIBGwAB0gEBAATSARQAAdIBHgAB0gECAAHSAQIAAeMPAwAC0gEVAAHSAQYAAtIBHAAB0gEBAAHSAQIAAdIB1wUAAtIBGwAC0gEhAALSAR0AAtIBBAAC0gEB4w8EAAHSAQ8ABdIBAwAB0gEBAALSARUAAeMPAtIBAeMPAtIBAgAB4w8E0gEBAAHSAREABNIBAQAB4w8BAAHSAQEAAdIBAQAB0gECAAHSARAAAdIBAwAC0gEDAAXSARQAAdIBAgAB0gEDAAHSAQEAAtIBGgAB0gEBAAHjDyEAAdIBtwUAAtIBGwAB0gEBAAHSAQEAAdIBBAAB0gEYAATSAQIAAdIBAgAB0gECAALSARAAAtIBAgAC0gEBAAHSAQQAAdIBAQAC0gENAAHSAQEAA9IBAQAC0gEDAALSAQEABdIBDwAB0gEBAALSAQEAAdIBBAAB4w8C0gECAALSAQEAAdIBDwAC0gEDAALSAQEABNIBAQAB0gEBAAHSAQ0AAdIBAQAD0gEBAAHSAQEABdIBAeMPAdIBAQAB0gESAAHjDwPSAQQABNIBAgAB0gEVAAHSAQIAAtIBAgAC0gEZAALSAQEAAdIBHQAB0gH6BAAB0gEcAAPSAR4AAtIBAwAC0gEYAAHSAQEAAdIBAwAB0gEBAATSAQIAAeMPAQAB0gENAAHSAQIAA9IBAQAC0gECAAHjDwHSAQHjDwMAAdIBDQAB0gEBAAnSAQIAAdIBAQAB0gEBAAPSAQwABNIBAgAB0gEBAALSAQIAA9IBAQAB0gEDAAHSAQwAAdIBAgAC0gEGAAHSAQQAAdIBAgAB0gENAAHSAQEAAdIBBgAC0gEB4w8B0gEBAALSAQIAAdIBDgAC0gEBAAHSAQIAAdIBAQAC0gEBAATSAQEAAdIBFAAB0gECAAHSAQMAAdIBAQAC0gEUAAHSAQQAAdIBAQAB0gEaAAHSAQEAAeMPlwUAAdIBAwAB0gEeAALSAQEAAtIBAgAC0gEWAATSAQEAA9IBBgAB0gEOAAHSAQIABtIBAeMPAdIBAQAB0gEDAALSAQ0AA9IBAwAC0gEBCQHSAQIJAdIBAQAB0gEBAAHSAQIAAdIBDAAE0gEDAAXSAQIAAdIBEQAC0gECAAHSAQcAAtIBAQAB0gEBAALSARAAAtIBAwAB0gEIAALSAQ8AAeMPAtIBCAAB0gEBAAPSAREAAtIBBwAD0gECAAHSAQEAAdIBEgAE0gEFAAHSAQEAAdIBFwAB0gECAALSAQEAAdIBlAUAAtIBHgAB0gEBAAHSAQQAAtIBGAAB0gEBAAHSAQIABNIBEgAD0gECAALSAQIAAdIBAQAB0gEC4w8C0gEQAAHSAQEAA9IBAgAB0gEBAAIJAQAC0gERAATSAQHjDwHSAQEAAtIBAwAB0gEEAALSARMAAtIBBQAB0gEBAAHSAQEABNIBDQAC0gECAAHSAQEAAdIBAgAB0gEGAALSARAAAdIBAgAB4w8IAALSAQHjDwHSARUAAtIBAgAD0gEBAAHSAQEAAdIBAQAB0gEWAAHSAQEABNIBFQAB0gEBAALSAQMAAdIBAwAB0gEUAAHSAQMAAdIBAQAB0gEBAAHjDwEAAdIBGgAB0gHaBAAB0gEFAAHSASMAA9IBDwAB0gEJAAHSAQIAAtIBAQAB0gEOAAHSAQ0AAdIBAQAB0gEBAAHSAQsAAdIBAgAB4w8B0gEEAAHSAQEJAgAB0gECAALSARAAAdIBBAAB0gEFAATSAQEAAdIBAeMPDgAB0gEJAAHSAQEAAeMPBdIBDwAB0gEBAAHSAQYAAtIBBAAC0gEPAAPSAQEAAdIBAeMPAtIBAwAB0gEBAAXSARMAAeMPAgAC0gECAAHSARQAA9IBAwAB0gEEAAPSAQEAAeMPAdIBEAAB0gECAAjSAQIAAdIBEgAD0gEBAAHSAQEAAtIBAQAB0gEZAAHSAQQAAdIBGwAB0gEBAALSAbYEAAPSASgAAdIBAQAC0gERAAHSAQIAAdIBAgACCQEAAdIBAQAC0gECAAHSARYAAgkCAAPSAQHjDwLSAQ4AAdIBAwAB0gEHAAHSAQIAAdIBAgAB0gEMAAHSAQEAAdIBAwAB0gEFAALSAQEAAQkBAATSAQwAAdIBAQAB0gECAALSAQYAAdIBAQABCQTSARAAAdIBBAAB0gEBAAHSAQEAAdIBAeMPAdIBAeMPAdIBEwAB0gEEAAEJCNIBEgAB0gEBAALSAQIAAtIBAQAE0gETAALSAQIAAtIBAQAB0gEEAALSARMAAdIBAQAG0gEXAATSAQIAAdIBGQAD0gEDAAHSAR0AAdIBAgAB0gG2BAAB0gEBAAHSARsAAdIBAQAB0gEBAAHjDwHSAQIAAQkDAAHSARcAAdIBBQAB0gEEAAHjDwLSARIAAdIBCAAB0gECAAHSAQHjDw8AAdIBBQAB0gEGAAHjDwHSAQEAAdIBEwAB4w8EAAHSAQEAAgkD0gEBAAHSARAAAdIBAQAB0gEBAAHSAQIAAeMPAwAC0gEBAALSAQ8AAtIBBAABCQMAAdIBAeMPA9IBEAAB0gECAAHSAQMAAgkEAATSAQ8AAeMPBdIBAgAB0gEBAAHSAQMAA9IBEQAB0gEFAAHSAQIAAdIBAgAC0gERAAHSAQEAAtIBAQAB0gEEAAHSARUABdIBAgAB0gEBAAHSARcAAdIBAQAC0gEGAAHSARcAAtIB4QEAAQmeAgABCRkAAdIBAQAB0gEDAAEJGAAC0gEBCQHSAQQAAdIBAgkWAATSAQMAAdIBFwAB0gECAAHSAQkAAdIBAQAB0gEXAAHSAQUABNIBEgAB0gEIAAEJBNIBEwAE0gEEAAPSAQEAAeMPAdIBEwAB0gEBAAHSAQYAAdIBAQAD0gEQAAHSAQHjDwHSAQIAAQkB0gEB4w8GAAPSAQ8AAtIBAQAB0gEGAAHjDwMAAtIBDgAD0gECAALSAQUAAdIBAQAD0gERAAHSAQEAAdIBBQAB0gEDAAHSARIAAdIBAQAC4w8BAAHSAQQAAdIBFwAB0gEFAAHSAR0AAdIBAQAB0gECAAHSARcAAdIB4QEAAgkeAAIJHgACCR4AAgkeAAIJHgACCR4AAgkeAAIJHgACCR4AAgkbAAIJAQACCRcAAeMPAQAB0gECCQIAAwkXAALSAQEAAdIBAgADCQUAAdIBEgAB0gEDAAHSAQEAAwkZAAHSAQIAAdIBAQkBAAIJBAAC0gEWAAEJAgABCQQAAdIBEQAB0gEDAAHSAQEAAQkBAAHSAQQABdIBDwAB0gECAAHSAQEAAQkBAAHSARkAAtIBAeMPAQABCQQAAdIBGQAB0gEBCQQAAdIBAQAB0gEBAAHSARMAAtIBAQABCQEAAdIBAwAB0gECAAHSAREAAeMPAtIBAQAB0gEBCQIAAdIBFwAB0gEBAAHSAQcAAdIBFwAB0gEEAALSARkAAdIBAwAC0gEBAAHSARsAAtIB3AEABAkcAAQJHQACCR4AAgkeAAIJHgACCR4AAgkdAAMJHQAECRwABAkWAAPSAQMAAwkYAALSAQQAAgkFAAHSAREAA9IBAeMPAwACCR4AAdIBAQkGAAHSARUAAdIBAgABCQHSAQUAAtIBEgAB0gEBAAHSAQIAAQkB0gEEAAHjDxUAAdIBAQAC0gEBCQcAAtIBFAAC0gEDAAHSAQMAAdIBAQAC0gEQAAHSAQEAAtIBBwAB0gEBAALSAREAAtIBBwAF0gEUAALSAQMAAdIBAQAD0gEUAAPSAQHjDwMAAdIBBAAB0gEUAALSAQEAAeMPAQAC0gEBAAHSAQEAAdIBFQAC0gEBAALSAQEAAdIBAQAB0gEZAAHSAQIAAtIB/AEAAQmeAgABCQMAAQkVAAHSAQUAAQkDAAMJFAAC0gEJAAEJA9IBEQAB0gEDAAHSAQcAAdIBAQAB0gE1AAHSAR4AAdIBAQAB4w8BAAHSAQcAAdIBFAAB0gECAAEJAdIBGQAC0gEDAAEJAdIBAQAB0gECAAHSARQAAdIBBAABCQUAAdIBGgAC0gECAAPSARwAAdIBAeMPAtIBFQAB0gEEAAXSARYAAdIBAQAB0gECAAXSARYAAdIBBQAC0gEgAAHSAbkEAAEJHgACCQQAAdIBAQkB0gEYAAHjDwHSAQYAAdIBEgAB0gEBAAHSAQEAAdIBCAAB0gETAALSAQEAAtIBHAAC0gEDAAHSARkAAdIBBgAB0gEXAAHSAQIAAtIBBQAB0gEaAAHjDwIJBAAC0gEVAAHSAQIAAdIBAQkDAAHjDwHSARkAAdIBAwAD0gEVAALSAQEAAdIBAeMPAQAC4w8C0gEYAALSAQIAAdIBAgAB0gEaAAHSAQEAAdIBAeMPIAAB0gHbBAAB0gEBAAPSAQEJAtIBEwAC0gEBAAEJBAAB0gEBAATSARIAAdIBAgABCQcAAdIBEwAB0gECAAHSAQEJHgAB0gEBCRsAA9IBAQAB0gEDAAHSARgAAdIBAeMPAQAB0gEBAAHSAQEAAdIBAQAB0gEBAAHSARQAA9IBCQAB0gEUAAPSAQMAAdIBAQAC0gEbAAHSAQIAAtIBGgAB0gECAAHSARsAAeMPAQAB0gECAALSARsABdIB2AQAAdIBHQAC0gEFAALSAQEAAtIBFAAC0gECAAHSAQIAAdIBAgAB0gEB4w8B0gESAAPSAQEAAdIBAQAD0gECAALSAREABNIBAQkB0gEDAAHSARkAAdIBAQAC0gEaAAHSAQEAAdIBAQAB4w8BAAHjDxwAAtIBAQAB0gEB4w8BAALSARUAAtIBAQAB0gEB4w8EAALSARkAAtIBAQAD0gEBAAHSARgAAtIBAQAB0gEBAAPSARcAAdIBAgAB0gEBAAHSAQEAAdIBHQAB0gEBAAHSATwAAdIBuwQAAdIBAwAB0gEfAAHSAQMAAtIBFAAD0gEEAAXSARIAAdIBAQAF0gEZAAHSAQIABdIBAQAB0gEXAAHSAQHjDwPSARwAAtIBAQAD0gEB4w8B0gEBAAHSARcABNIBBAAC0gEVAALSAQEAAdIBAwAB0gEBAALSARYAA9IBBAAB4w8YAALSAQEAAtIBAQAD0gEBAAHSARYAAdIBAQAB0gEBAAHSASAAAdIBHAAB4w8BAALSAdoEAAHSAR8AAdIBHQAD0gEDAAHSAQHjDwLSARUAAdIBAQAB0gEGAAHSARUAAdIBAwAC0gEDAAHSARcABNIBAQAC0gEDAAHSARQAA9IBAgAB0gECAAHSAQEAA9IBFAAD0gEB4w8C0gEBAAHSAQEAAtIBAQAB0gESAAHSAQQAAdIBAQAB0gEhAAHSAQEAAdIBFwAC0gEBAAHSAQQAAdIBAQAB0gEYAAHSAQIAAdIBAQAB0gEB4w8ZAAHSAQIAAeMP/AQAAdIBHAAC0gECAAHSAQLjDxoAAeMPAdIBAQAE0gEfAAHSARcAAdIBAQAB0gEBAAHSARkAAdIBAeMPBNIBBAAC0gEVAALSAQEAAtIBAQAB0gEBAALSAQEAAeMPAdIBEwAF0gEBAAHSAQIAAeMPAdIBAgAB0gEUAALSAQQAAdIBAQAD0gEVAAHSAQUAAdIBAwAB0gEfAAHjDxcAAdIBAQAB0gEB4w8CAAHSAR4AAdIB+QQAAdIBHgAC0gEBAALSARoAAdIBAQAB0gEBAAHSARwAAeMPAQAB0gEBAAHSARkAAtIBAQAC0gECAAHSARkAAdIBAQAB0gEBAAHSAQYAAdIBEgAG0gEBAAHSAQEAAdIBAQAB0gEBAAHSARMAAtIBAQAB0gEDAALSARcAAdIBBgAB4w8CAALSARoAAdIBAwAC0gEBAAHSARsAAeMPAdIBGgAB0gEEAAHSAbcFAAPSASAAAdIBGgAD0gEBAAHSAQHjDwIAAdIBGAAB0gEBAAHjDwHSAQMAAdIBFgAB0gEEAAPSARgAAtIBAQAB4w8B0gEBAAPSAQIAAtIBFQAC0gEDAALSAQEAAdIBFgAB0gEGAAPSAQEAAtIBFQAB0gGeBgAC0gEdAALSAQIAAdIBAgAB4w8bAAHSAR0AAdIBAeMPAwAC0gEBAAHSARcAAdIBAgAD0gECAALSARkAAdIBAwAB4w8ZAAHSAQYAAdIB2QYAAtIBAQAB0gEdAAHSASAAAdIBHQAB4w8B0gEdAALSAdZDAA==")
          }]),
          treeMapleLarge2: dV("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }]),
          treePalmLarge1: dV("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: dV("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: dV("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: dV("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: dV("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }]),
          treeSpectralLarge2: dV("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }])
        };

        function MV(VV, GV, FV) {
          const kV = new yV.b;
          for (const lV of FV) {
            const VV = kV.get(lV.chunkX, lV.chunkY, lV.chunkZ);
            if (!(0, iV.E)(VV)) throw new Error(`Duplicate chunk at ${lV.chunkX}, ${lV.chunkY}, ${lV.chunkZ}`);
            kV.set(lV.chunkX, lV.chunkY, lV.chunkZ, lV.rle)
          }
          return new KV.b(VV, {
            x: 0,
            y: 0,
            z: 0
          }, GV, kV)
        }
        const LV = {
          rockJungleLarge1: MV("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          rockJungleLarge2: MV("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("zwEAAWcDAAFnGwAFZxwAA2f3BQABow8HAgGjDxgAB6MPdAABZwMAAWcbAAVnBgABZxUAA2cFAAVnFwABZwMABWcXAAhnGQADZ7kFAAGjDwMCBhwCAgGjDxQAAaMPCQIBow8WAAKjDwYCAaMPGQAGow8aAAGWAQEAAZYBAgABDhYAAWcIAAEOFAAFZwUAAWcBDgFnEwAFZwQABWcTAANnAwABZwEABWcXAAhnGAAFZxwAA2eXBQABow8CAgscAgIBow8QAAGjDwMCCBwCAgGjDxIAAaMPBAIEHAMCAaMPEwABDgKjDwgCAaMPFAABDgIAAqMPBAICow8BlgETAAFnAQ4BZwMABKMPFQAFZwIAAQ4DAAFnFAAFZwIAAQ4BAAZnAwABZw4AA2cCAAFnAQ4LZxIACGcCAANnEwAFZxwAA2eWBQABow8BAg4cAwIOAAGjDwICCxwCAgKjDw8AAwIKHAECAaMPEQACow8DAgYcAgIBow8NAAFnAwABZwIAAaMPCgIOAAVnAQABZwEAAqMPBgICow8PAAhnAQADow8BZwKjDwEAAWcSAAVnBAAFZwIAAWcQAANnAwABZwIAA2cBAAVnEgAFZwQABWcSAAVnBQADZxQAA2eVBQACAhEcAgIMAAICEBwBAgGjDwwAAaMPAQIOHAICAaMPDgABow8DAgkcBAINAAFnAgAEAgccAwICow8LAAVnA6MPAWcIAgKjDwEAAQ4LAAlnBwIBow8DAAEODAADZwEAA2cBAAejDwMAAWcBDgFnEwABZwMAAWcEAAVnEgAFZwQABWcMAAFnAwABZwIAA2cGAANnDQAFZxwAA2cGAAFnAwABZxsABWccAANnsQQAAgISHAECAaMPCgABow8BAhEcAgILAAEOAaMPAQIPHAICAaMPCwABDgEAAgINHAICAaMPCwABZwEOAWcBow8CAgscAgIBow8LAAVnAaMPAwIHHAMCAaMPDAAFZwEAAaMPCwIBow8OAANnAwACow8HAgKjDwIAAWcUAAejDwIABWcbAAVnDgABZw0AA2cNAAVnGwAFZwcAAWcUAANnBgAFZxsABWccAANnkAQAAgIUHAECCgACAhIcAQIBow8KAAGjDwECERwCAgwAAaMPAQIPHAICAaMPCwABZwEAAQINHAMCAaMPCgAFZwMCCRwDAgGjDwsABWcEAgccAgICow8NAANnAQADow8JAgGjDwFnAQABZwEAAWcBAAFnDAABDgIAAaMPBwIBow8BAAdnDAABDgMAB6MPAwAFZwwAAWcBDgFnCAABDhMABWcHAAEOEwAFZwYAAWcBDgFnEwADZwYABWcbAAVnHAADZ5AEAAECFRwBAgGjDwgAAaMPAQITHAICCgACAhIcAQIBow8KAAGjDwICDxwCAgGjDwkAAWcCAAGjDwFnDhwDAgoABWcCAgocAwICow8LAANnAQADAgkcAgIBow8RAAKjDwoCAqMPAwABZxAAAaMPCQIDAAVnDwAJow8DAAVnDAABZwQAApYBCQADZwsABWcIAAFnAwABZw4ABWcHAAZnDwADZwYAB2cZAAVnHAADZ48EAAGjDwECFRwCAggAAaMPAQIUHAECAaMPCQABAhMcAQIBow8KAAGjDwECEBwDAgwAAgIPHAICAaMPDAABow8CAgwcAgICow8BDggAAWcDAAFnAaMPAgIKHAMCAgABDggABWcBAAGjDwwCAqMPAQABZwEOAWcIAANnAwABow8KAgGjDwIABWcOAAqjDwMABWcKAAFnAwABZwQAAWcIAANnCwAFZwQAAWcFAAFnEQADZwUAAmcCAAVnGAAIZxkABmesBAACAhYcAQIHAAGjDwECDRwB+gkBvQcGHAECAaMPCAABow8BAgYcASgBLQQcAr0HBRwCAgoAAgIGHAEoBBwCvQcEHAICAaMPCgABow8BAhAcAgIBow8MAAGjDwECDhwCAgGjDwsAAWcCAAICDBwCAgGjDwoABWcBow8OAgGjDwIAAWcIAAVnAQABow8MAgGjDwEABWcHAANnAwAMow8BDgEABWcNAAGWAQQAAe0DAcMNAgABZwHTDQEAAQ4CAANnFAAB0w0DAAHTDQFnAQ4BZxcAAWcB0w0DAAHDDQRnFgABZwHDDQHTDQEAAtMNBGcWAAHtAwXTDQNnGAABZwIAAWcB7QOPBAABAhccAQIHAAGjDwECCBwCvQcDHAH6CQG9BwYcAQIBow8IAAICBxwCvQcCHAHUCwK9BwUcAgIJAAGjDwECDBwCvQcEHAICAaMPCQABDgGjDwECERwBAgGjDwoAAQ4BAAICDxwBAgGjDwoAAWcBDgFnAaMPAgINHAICCgAFZwGjDw8CAWcDAAFnBgAFZwEAAaMPDQIBow8FZwcAA2cCAAGWAQijDwECBKMPAgADZxQAAWcfAAHgDwUAAWcZAAHgDwQABGcXAAHTDQMAAdMNBGcXAAHTDQMAAdMNA2cYAAFnA9MNAWcB7QMbAALtA/EDAAECFxwBAgcAAaMPAQIIHAO9BwIcAvoJBhwBAgGjDwgAAQIHHAHMAQO9BwHUCwHgDwK9BwYcAQIJAAGjDwECCRwBvQcBHAHgDwK9BwUcAQIBow8KAAICChwB4A8GHAICCwABow8CAgkcAeAPBRwCAgGjDwoAAWcBAAGjDwICCBwB4A8EHAICAaMPCQAFZwGjDwkCAeAPBQIBow8KAAVnAQABow8IAgHgDwQCAaMPDAADZwMAB6MPAQIB4A8BAgOjDw8AAWcDAAFnAQABlgEBAAGWAQMAAeAPEwAFZwcAAeAPBQABZw4AA2cGAAHgDwEAAeAPAgAEZxcAAeAPAQAB4A8CAANnGAAB0w0BAAHgDwEAAdMNGwABZwPTDR0AAWcC7QPwAwABAhccAQIHAAGjDwECCBwEvQcD+gkGHAECAaMPCAABAggcB70HBhwBAgkAAaMPAQIJHAW9BwUcAQIBow8GAAFnAwABZwECERwCAgcABWcCAg8cAgIBow8IAANnAQABZwICDRwCAgFnAwABZwUABWcBow8PAgGjDwVnBgADZwIAAaMPDQIBow8CAANnDQAIow8BAgSjDxEAAWcHAAFnAwABZxEABWcFAAHgDxUABWcFAAHgDxYAA2cGAAHTDQMAAcMNGwABww0DAAHTDRwAA9MNAe0DHgABZ/ADAAECFxwBAgcAAaMPAQIKHAK9BwP6CQYcAQIBow8IAAECChwFvQcGHAECCQABow8BAgkcBb0HBRwBAgGjDwgAAWcBAAICERwCAgcABWcCAg8cAgIBow8HAAVnAaMPAgINHAICAaMPAQABZwcAA2cCAAGjDw8CAaMPBWcKAAEOAaMPDQIBow8BAAVnCgABDgEADaMPAwADZwoAAWcBDgFnAZYBBAABZwHDDQMAAdMNEQAFZwUAAdMNAgAB4A8B0w0BZwMAAWcMAAVnAQABZwMAAdMNAgAB4A8B0w0FZw0ABmcDAAHDDQHTDQHgDwLTDQEAA2cQAANnBAAF0w0bAAFnAe0DAQABZwHtA48EAAECFxwBAgcAAaMPAQIVHAECAaMPBwABDgICExwCAggAAQ4Bow8BAgkcAS0JHAECAaMPBwABZwEOAWcBow8BAhEcAQIBow8BDgYABWcCAg8cAgIBAAEOBgAFZwGjDwICDRwCAgGjDwFnAQ4BZwYAA2cCAAGjDw8CAaMPBWcLAAGjDw0CAaMPAQAFZwwADaMPAwADZwsAAWcHAAHtAwIAAe0DAZYBEQAFZwUAAWcGAAFnDgAFZwcAAe0DAgAFZw0ABmcFAALtAwEABWcOAAVnAwABZwIAAu0DAQADZxAAA2eYBAABAhYcAgIHAAGjDwECFRwBAgGjDwgAAgITHAECAaMPCQABow8CAhEcAgIJAAFnAQABow8BAhEcAQIBow8HAAVnAaMPAQIPHAECAaMPCAAFZwEAAgINHAICAgABZwcAA2cCAAGjDw8CAaMPBWcLAAGjDw0CAaMPAQAFZwwADaMPAQ4CAANnCQABZwMAAWcDAAGWAQgAAQ4OAAVnCwABZwEOAWcOAANnAQ4BZwkABWcOAAVnCAAFZw4ABWcJAANnEAADZ5gEAAICFRwCAgcAAaMPAQIUHAICCQABow8BAhMcAQIBow8KAAICERwBAgGjDwcAAWcDAAFnAgIPHAICCAAFZwGjDwICDRwCAgGjDwkAA2cCAAFnAgILHAICAaMPAWcDAAFnBgAFZwGjDw0CAaMPAQAFZwcAA2cCAAGjDwsCAaMPAwADZw4AC6MPGgABlgEDAAGWASIAAWcSAAFnBgABZwMABWcOAAVnBAAJZw4ABWcFAANnAQADZxAAA2eYBAABow8BAhUcAQIJAAICExwBAgGjDwkAAaMPAgIRHAICCwABow8CAg8cAgIBow8MAAGjDwECDxwBAgGjDw4AAaMPAgILHAICAaMPDQABZwIAAwIJHAMCDAAFZwKjDwsCAqMPDAAFZwIAAaMPCQIBow8PAANnBAAJow9AAAFnAwABZw4AAWcDAAFnBgABZwEABWcOAAVnBAAIZxAAA2cFAAVnHAADZ5AEAAECFBwCAgkAAaMPAgIRHAICCwACAhEcAQIBow8LAAKjDwECDxwBAgGjDwwAAQ4BAAECDhwCAg0AAQ4BAAGjDwMCCRwBAgFnAQIBow8BAAFnCgABZwEOAWcBAAQCBxwCAgVnCQAFZwOjDwkCAqMPA2cKAAVnAQABZwEAAaMPBwIBow8QAAZnAgAHow8TAANnCQABDh8AAQ4eAAFnAQ4BZxwABWcbAAVnHAADZ5AEAAGjDwECEhwCAgsAAgIRHAECAaMPCwABow8BAhAcAQIBow8NAAGjDwECDhwCAg8AAgIMHAICAaMPDwABow8EAgccAwIBow8BZw0AAWcCAAGjDwwCBWcJAAVnAQADow8HAgKjDwVnCQAFZwQAB6MPAwADZwsABmcBAAFnAwABZxUABWcBAAVnFgADZwMAA2cjAAFnHQAFZxsABWccAANnkQQAAgIQHAMCCwACow8PHAICAaMPDgAPHAECAaMPDwACAgscAgIBow8BDg8AAwIJHAMCAQABDg4AAWcCow8BAgFnCQICow8BZwEOAWcKAAFnAgAFZwgCAaMPAQAFZwkAB2cGow8BZwKjDwEABmcKAANnAQ4BZwcABWcBAANnDAAFZwMAAWcDAANnEQAFZwEABWcWAANnAgAFZxwAA2cBAAFnAwABZxsABWccAANnsgQAAaMPAQINHAICAaMPAQIOAAECDBwCAgGjDxAAAaMPAQILHAECAaMPEgADAgccAgIBow8TAAGjDwsCFAACZwGjDwICAWcEAgKjDwMAAWcOAAhnBKMPAwAFZwwAB2cBDgQAAWcCAAVnDQADZwMAAQ4CAAVnAQADZwwABWcCAAFnAQ4BZwEABWcQAAVnAQAFZwEAA2cSAANnAgAFZxwAA2f4BAABow8CAgocAgIBow8RAAMCCBwCAgGjDxIAAqMPBAIDHAMCAaMPEwABDgEAAaMPCAIBow8UAAEOAgADow8CAgFnAqMPAQABZxIAAWcBDgFnAQABZwIAAqMPBmcDAAFnDAAIZwMAA2cBAAVnDAAIZwMAAWcBDgFnAgADZwwAAWcBAAZnAwAFZxAABWcDAAFnAgAFZxEAA2cCAAVnAQADZxcABWccAANn+gQAAaMPBAIEHAICAaMPFQABow8IAgGjDxcAA6MPBAIBow8YAAEOAgAEow8ZAAEOBgABZxUAAWcBAAFnAQ4BZwMABWcRAAhnAgAFZxEACGcDAANnEwAGZwMABWcWAAFnAwAGZxYABWcBAANnGAADZ50FAAGjDwYCGgAGow8fAAEOHwABDh4AAWcBDgFnEgABZwMAAmcEAAVnEQAIZwIABWcSAAdnAgAFZxUAA2cDAAVnHAADZ94GAAFnFgABZwMAAWcCAAVnFAAFZwIABWcVAANnBAADZ5wHAAFnAwABZxsABWccAANnrSYA")
          }]),
          rockJungleLarge3: MV("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          rockJungleLarge4: MV("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          rockJungleLarge5: MV("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }]),
          rockJungleLarge6: MV("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          rockSnowLarge1: MV("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("BgAB3QwBHQHVDAUcAR0YAAIdBBwBHQHdDBgAAt0MBBwBHRsAAxwBHQHdDBsABB0cAAHVDAIdAd0MHAAD3Qy4BgAB3QwCHQkcAd0MBgAC3QwMAAHdDAEdCRwWAAHdDAHVDAccAR0XAAIdBhwB1QwXAAHdDAHVDAUcAdUMAd0MGAAB3QwEHAIdGgABHQIcAh0B3QwaAAHVDAIcAR0B3QwbAAHdDAIcAd0MHQACHB4AAhweAAIdHgACHR4AAt0M1wQAAd0MAh0LHAHdDAMAAdUMAxwBHQoAAh0LHAQAAd0MAxwB3QwKAALdDAscBQADHA0AChwBHQUAAxwNAAEdCRwBHQUAAR0BHAEdDQABHQkcAd0MBQADHQ0AAd0MCRwGAAHdDAEdAd0MDgAIHAHVDAcAAd0MDwAHHAEdAdUMFwAHHAHVDAHdDBcAAR0GHAHdDBgAAh0FHBkAAd0MAR0B1QwEHBoAAd0MAh0CHAEdGwAB3QwBHQIcAR0cAAHdDAIdAd0MHQACHR4AAt0M1QMAAd0MDxwB3QwCAAUcBN0MBQABHQ4cAwAFHAkAAR0OHAMABRwJAAHdDA0cAdUMAwAFHAoAAdUMDBwBHQMAAR0DHAEdCgABHQwcAd0MAwABHQMcAR0KAAHdDAHVDAscBAAB3QwDHAHdDAsAAR0LHAUAAxwMAAHdDAscBQADHA0ACxwFAAMcDQAB1QwJHAEdBQABHQEcAR0NAAEdCBwB1QwBHQUAAR0BHAEdDQAB3QwB1QwHHAEdAd0MBQAB3QwBHQHdDA4AAh0GHAHdDAcAAR0PAAHdDAHVDAIdBBwIAAHdDBAAAd0MAR0B1QwEHBoAAt0MAR0CHAEdHAABHQEcAdUMAR0cAAHdDAIdAd0MHQAB1QwB3QweAAHdDPUCABEcAQAB3QwFHAHdDAUcAgAB1QwQHAIABRwBAAUcAgABHQ8cAR0CAAUcAQABHQMcAR0CAAHdDA8cAR0CAAUcAQAB1QwDHAEdAwAPHAHdDAIABRwBAAHdDAMcAd0MAwAPHAMAAdUMAxwBHQIAAxwEAA8cAwABHQMcAR0CAAIcAR0EAAEdDhwDAAHdDAMcAd0MAgAD1QwEAAEdDhwEAAMcAwABHQHVDAHdDAQAAd0MDRwBHQQAAxwDAALdDAYADRwBHQQAAxwLAA0cAd0MBAADHAsAAR0LHAEdBQABHQEcAR0LAAHVDAscAR0FAAEdARwBHQsAAd0MCxwB3QwFAAHdDAHVDAHdDAwAAx0IHAcAAR0NAAQdAdUMBRwB1QwHAAHdDA0AA90MAh0FHAEdGAAC3QwFHAHdDBoAAR0EHBsAAR0EHBsAAd0MAR0DHBwAAdUMAR0CHBwAAd0MAdUMAh0dAAHdDAHVDAEdHgAC3QzSAQABHREcAR0BAAscAQAB3QwRHAHdDAEACxwCABEcAgAFHAEdBRwCABEcAgAFHAEdBRwCABEcAgAFHAHdDAUcAgABHRAcAgABHQMcAR0BAAUcAgABHQ8cAR0CAAEdAxwBHQEABRwCAAHdDA8cAdUMAgAB3QwDHAHdDAEABRwDAA8cAd0MAwADHAIABRwDAA8cBAADHAIABRwDAA8cBAABHQEcAdUMAgAFHAMAAR0OHAQAAR0BHAEdAgABHQQcAwAB1QwNHAEdBAAB3QwBHQHdDAIAAR0EHAMAAd0MDRwBHQUAAR0DAAHdDAQcBAANHAHdDAUAAd0MBAAEHAQAAR0MHAsAAxwBHQQAAR0LHAHVDAsAAR0BHAIdBAAB3QwLHAEdCwABHQEcAR0B3QwFAAscAd0MCwAB3QwBHQHdDAYAAR0KHA0AAR0HAAMdCBwNAAHdDAcAAd0MAh0IHBYAAt0MAh0GHBgAAh0GHBgAAt0MAR0FHBoAAR0B1QwEHBoAAd0MAR0B1QwDHBsAAd0MAR0DHBwAAd0MAR0BHAEdHQAB1QwBHAEdHQAB3QwB1QwB3QweAAEdEgATHAEAAR0DHAEdBhwBAAEdERwBHQEAAd0MAxwBHQYcAQABHREcAR0CAAMcAd0MBhwBAAHdDBEcAd0MAgADHAEABhwCABEcAwADHAEABhwCABEcAwABHQEcAdUMAQAGHAIAERwDAAEdARwB1QwBAAYcAgARHAMAAd0MAdUMAd0MAQABHQUcAgAB1QwPHAEdBAABHQIAAR0FHAIAAdUMDxwBHQQAAd0MAgAB3QwFHAIAAd0MDxwB3QwIAAUcAwAPHAkABRwDAA8cCQAFHAMAAR0NHAEdCQABHQQcAwABHQ0cAR0JAAEdBBwDAAHdDA0cAd0MCQAB3QwEHAQADRwLAAQcBAANHAsAAxwBHQQAAR0MHAsAARwCHQHVDAQAAR0MHAsAAx0B3QwEAAHdDAwcCwABHQLdDAYADBwLAAHdDAgAAR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }]),
          rockSnowLarge2: MV("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQAAxwOAAH6CQEdAd0MBQABHQIcBAABHQEcAdUMDwABHQYAAd0MAhwEAAMdDwAB3QwHAAIcBAAB3QwBHQHdDBcAAhwFAAHdDBgAAhweAAIcHgACHB4AAR0BHB4AAR0BHB4AAd0MAR0fAAEdHwAB+gmzAgAB3QwFHAHdDAEABxwBAAUcAfoJAQAB1QwEHAHdDAIcAdUMAQAFHAIABxwBAAEdAxwBHQIAAh0DHAEAAR0C1QwBAAUcAgAHHAEAAR0DHAEdAgAB3QwB1QwCHAEdAQAB1QwBHQHdDAEABRwCAAEdBRwBHQEAAd0MAxwB+gkDAAHdDAIcAR0BAALdDAIABRwCAAEdBRwBHQIAAxwFAAIdAd0MBQAFHAIAAd0MBRwB3QwCAAHVDAEcAR0FAAEdAdUMBgAB1QwDHAEdAwAFHAMAAx0FAALdDAYAAR0DHAEdAwAFHAMAAd0MAdUMAd0MDQAB+gkDHAHdDAMABRwEAAHdDA8AAxwEAAUcFAADHAQABRwUAAMcBAAFHBQAAxwEAAHVDAMcAR0UAAEdARwBHQQAAR0DHAEdFAABHQEcAR0EAAHdDAMcAd0MFAAB3QwBHAHdDAUAAxwWAAEcBgADHBYAAdUMBgADHBYAAR0GAAMcFgAB3QwGAAEdAhwdAAIdARwdAAHdDAHVDAEcHgAB3QwBHB8AAR0fAAEdHwAB3QzUAQAFHAIABxwDAAHdDAH6CQIAAd0MCRwBAAUcAgAHHAgAAh0GHAHVDAEABRwCAAccCAACHQYcAdUMAQAFHAIABxwIAALdDAYcAd0MAQABHQMcAR0CAAccCgAGHAIAAR0DHAEdAgAHHAoAAR0BHAEdAhwB1QwCAAHdDAMcAd0MAgAHHAoAAdUMAx0BHAEdAwADHAMABxwKAAHdDAEdAd0MAR0B1QwB3QwDAAMcAwAHHAsAAd0MAQAB3QwBHQQAAxwDAAEdBRwB1QwOAAHdDAQAAxwDAAEdBRwBHRMAAxwDAAHdDAUcAd0MEwADHAQABRwUAAMcBAAFHBQAAR0BHAEdBAAFHBQAAR0BHAEdBAAFHBQAAd0MAR0B3QwEAAUcFQABHQUAAdUMBBwVAAHdDAUAAR0EHBUAAd4MBQAB3QwEHBUAAd4MBgAEHBUAAd4MBgADHAEdHAADHAEdHAABHQEcAdUMAd0MHAABHQEcAR0dAAHdDAHVDAHdDB4AAd0MtgEAAxwDAAccAd0MBwAJHAIAAxwDAAccCAABHQccAR0CAAMcAwAHHAgAAdUMBxwBHQIAAxwDAAccCAAB3QwHHAHdDAIAAR0BHAEdAwAHHAkABhwBHQMAAR0BHAEdAwAHHAkABhwBHQMAAd0MAR0B3QwDAAccCQAFHAEdAd0MBAABHQQABxwJAAHVDAMcAtUMBQAB3QwEAAccCQAB1QwDHAEdAd0MCgAHHAkAAd0MAxwB3QwLAAEdBRwB1QwKAAMcDAABHQUcAR0KAAEdARwBHQwAAd0MBRwB3QwKAAEdAtUMDQAFHAsAAd0MAR0B3QwNAAUcDAAB3QwOAAUcGwAFHBsABRwbAAEdBBwbAAHVDAQcGwAB+gkDHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQAB3QwBHAEdHgABHQHVDB4AAR0B3QweAAH6CXwABxwBAAHdDAYACBwB3QwIAAccCAAHHAEdCQAHHAgABxwBHQkABxwIAAccAd0MCQAHHAgABxwKAAccCAAB1QwFHAEdCgAHHAgAAdUMBRwBHQoABxwIAAHdDAUcAd0MCgAHHAkABRwLAAEdBRwBHQkABRwLAAEdBRwB1QwJAAUcCwAB3QwFHAHdDAkAAR0DHAEdDAAFHAoAAR0DHAHVDAwABRwKAAHdDAMcAd0MDAAFHAsAAxwNAAUcCwAB1QwCHA0ABRwLAAEdAdUMAR0NAAEdBBwLAAHdDAIdDQABHQMcAR0MAALdDA0AAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQEcAdUMHQAB3QwBHQHdDB4AAR0fAAHdDJkBAAH6CQMABhwB1QwCHAQAAd0MBxwB3QwJAAccAR0BHAEdBQAHHAoABxwB3QwCHQUABxwKAAEdBRwBHQEAAR0B3QwFAAccCgAB1QwFHAEdAQAB3QwGAAccCgAB3QwFHAHdDAgABxwLAAUcCQABHQUcAR0LAAUcCQABHQUcAR0LAAUcCQAB3QwFHAHdDAsABRwKAAUcDAAFHAoABRwMAAUcCgAFHAwAAR0DHAHVDAoAAR0DHAHVDAwAAR0DHAEdCgABHQMcAR0MAAHdDAMcAd0MCgAB3QwDHAHdDA0AAxwMAAMcDgADHAwAAR0CHA4AAR0CHAwAAdUMAhwOAAMdDAAB3QwCHA4AAd0MAtUMDQACHA8AAt0MDQABHQEcHgACHR4AAd0MAR0fAAHdDI0CAAscAR0CAAccCwAFHAEdBRwBHQIABxwLAAUcAR0FHAHdDAIABxwLAAEdAxwBHQHdDAUcAwAHHAsAAR0DHAEdAQAFHAMABxwLAAHdDAMcAd0MAQABHQMcAR0DAAEdBRwBHQwAAxwCAAHVDAMcAR0DAAEdBRwBHQwAAxwCAAHdDAMcAd0MAwAB3QwFHAHdDAwAAxwDAAEdARwBHQUABRwNAAHVDAEcAR0DAAMdBQAFHA0AAR0B1QwBHQMAAd0MAR0B3QwFAAUcDQAB3QwBHQHdDAQAAd0MBgABHQQcDgAB3QwMAAEdBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwBHRwAAR0CHAEdHAAB3QwCHAHdDB0AAhweAAIcHgABHQEcHgAB1QwBHB4AAd0MAR0eAAHeDAEdHgAB3gwB+gkeAAHeDKsBAAH6CQIAAd0MDBwBAAccAfoJCwAMHAEAAdUMBRwBHQwAAR0BHAIdBxwBHQEAAR0FHAEdDAABHQEcAh0HHAEdAQAB3QwFHAHdDAwAAd0MAR0C3QwHHAHdDAIABRwOAAHVDAIABxwDAAUcDgAB3QwCAAccAwAFHBEABxwDAAEdBBwRAAccAwABHQQcEQABHQUcAdUMAwAB3QwEHBEAAR0FHAEdBAAEHBEAAd0MBRwB3QwEAAQcEgAFHAUABBwSAAUcBQABHQMcEgAEHAEdBQABHQMcEgAEHAEdBQAB3QwBHQEcAR0SAAQcAd0MBgAB1QwBHAHVDBIAARwB1QwBHAEdBwAB3QwBHAHdDBIAARwBHQHVDAEdCAABHBMAARwB+gkBHQHdDAgAAR0TAAEdAQAB3QwJAAEdEwABHQsAAd0MEwAB+gm6AgABHQscAdUMAQAFHAIAARwKAAEdCxwB1QwBAAHVDAMcAR0CAAEcCgAB3QwBHQocAd0MAQABHQMcAR0CAAEcCwACHQkcAgAB3QwDHAHdDAIAAR0LAAHdDAEdCRwDAAMcAwABHQwAAd0MCRwDAAHVDAEcAdUMAwAB3QwNAAkcAwACHQHVDBEACRwDAAHdDAEdAd0MEQAJHAQAAd0MEgAB1QwHHAEdFwABHQccAdUMFwAB3QwHHAHdDBgABxwZAAccGQAHHBkABxwZAAYcAR0ZAAYcAR0ZAAYcAd0MGQABHQUcGgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }]),
          rockSnowLarge3: MV("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }])
        };

        function jV(VV, GV, FV) {
          const kV = new yV.b;
          for (const lV of FV) {
            const VV = kV.get(lV.chunkX, lV.chunkY, lV.chunkZ);
            if (!(0, iV.E)(VV)) throw new Error(`Duplicate chunk at ${lV.chunkX}, ${lV.chunkY}, ${lV.chunkZ}`);
            kV.set(lV.chunkX, lV.chunkY, lV.chunkZ, lV.rle)
          }
          return new KV.b(VV, {
            x: 0,
            y: 0,
            z: 0
          }, GV, kV)
        }
        const RV = {
          ruinSnowLarge1: jV("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }]),
          ruinSnowLarge2: jV("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }]),
          ruinSnowMedium1: jV("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("AQAB3QwGHQHdDAEdAdUMAx0B3QwBAAXdDAMdBd0MBQAB3QwEHQHdDAEAAd0MAtUMAR0B3QwHAAHdDAEdAd0MCwAB3QwBHQHVDAH6CQMAAR0B+gkB3QwJAAHdDA0AAfoJAd0MBAAB+gmWBwAB3QwBHQHVDAEdBRwBHQHVDAQdAdUMBB0FHAHdDAH6CQHdDAUAAh0C1QwFHQHVDAMdA9UMCB0IAAHVDAEdAdUMAh0B1QwKHQPdDAHVDAIdAdUMAR0IAAEdAdUMAR0B1QwHHQLdDAL6CQHdDAMABN0MAfoJCAAL3QwB3wwXAAHQBQEAAd8MAdAFAgAB0AXUBgAB3QwBHRkcAt0MBAAB+gkB1QwCHQQcAR0IHAMdBBwB1QwBHQcABR0B1QwJHQLVDAIdAtUMBB0HAAHdDAEdAdUMAR0B1QwGHQHVDAQdA90MAR0C1QwBHQLdDAcAAd8MAt0MAYwFAt0MAYwFAt0MAYwFA90MAdUMBt0MAdUMAt0MCgAB3wwBzwUBjAUBzQUBzwUBjAUBzQUBzwUBjAUBzQUBAAHdDAEdAt0MAwAB3QwB1QwNAAHVBQQAAdMFAQAB0QUDAAEaAd0MBQABGhgAARoGAAEaFwABHQEaBgABGgEdFgAHHQLVDAEdGgAD3QwBAAHdDKkFAAEdAdUMGRwB1QwB3QwDAAHdDAIdDxwBHQccAR0B3QwFAAQdAdUMAh0B1QwEHQPVDAQdAdUMAx0B1QwBHQHVDAYAAt0MAdUMBx0B1QwDHQHVDAIdAtUMAR0B1QwEHQHdDAgAAt0MAc0BAt0MAYwFAt0MAYwFAt0MAx0B1QwGHQLdDAoAAc8FAYwFAc0FAc8FAYwFAc0FAc8FAYwFAc0FAd8MARwBHQHVDAYdARwMAAHVBQQAAdMFAQAB0QUCAAEaARwF/QcCHAEaFgABGggcARoWAAEaCBwBGhYAAh0CHAEdAxwB1QwBHRYAAR0I4AwBHRcAAd0MkAUAAh0ZHAEdAd0MAwAB3QwBHQHVDA8cAR0HHAIdBAAB3wwB1QwHHQHVDAgdAdUMBR0C1QwBHQH6CQUAAt0MAh0B1QwHHQLVDAMdAtUMAx0C1QwBHQHdDAcAAd8MC90MAh0B1QwIHQHdDAsAAc4FAgABzgUCAAHOBQoAAf4HAdcDAR0fAAEcHwABHBkAAdUMBAABHRYAARwBHQIAAR0CAAEdARwXAAIdAgABHQIAAtUMAR0WAAEdCOAMAdUMFwAC3QzvBAACHRkcAdUMAd0MAwAB+gkBHRkcAR0FAAIdAdUMAR0B1QwIHQL6CQIdAdUMBR0B1QwCHQHdDAUABh0B1QwBHQHVDAQdAgABHQHVDAUdAdUMAx0GAA3dDAWUCATQBQEAAR0C3QwHAAHfDAoAAd8MCQAB/QcBHQHdDA4AAf8HDwAB/gcB3QweAAEcHgABHBYAAeAMAR0CAAEdAgABHQEcGAABHAIAAdUMAgAB1QwBHBcAAtUMAgABHQIAAx0WAAHVDAjgDAEdFwAD3QwCAAHdDAEAAd0MyQQAAdUMAR0ZHAEdAd0MAwAB+gkBHRkcAR0FAAcdAdUMAR0B1QwDHQL6CQMdAdUMBx0B3QwFAAHdDAHVDAQdAdUMAh0B1QwDHQIAAh0B1QwEHQHWAwEdAdUMAR0GAAHfDAzdDASUCAHPBQEDAS8BzgEBAwHNBQEdAd0MAfoJCgAB3wwCAAEjAQAB3wwIAATRBQEAAR0B3QwNAAH+BwHRDAH8Bw4AAf4HHgAB3gwBHB4AARwWAAHgDAgAARwXAAEcAgAB1QwCAAIdAdUMFwABHAIAAR0CAAMdFgABHQHVDAEcAh0CHAMdFgABHQjgDAHVDBUAAR0B1QwBHQEABB0BAAMdFAAB1QwDAAEdAgAB1QwDAAHVDIcEAAIdGRwBHQHdDAMAAfoJAR0ZHAEdBQACHQHVDAcdAdUMAR0B1QwC+gkDHQHVDAEdAdUMAR0B1QwDHQH6CQUAAt0MCx0CAAsdCAAL3QwFlAgEzgUBAAEdAt0MDgAB3wwNAAH/BwEdDwAB/QcPAAH+Bx8AARweAAEcFgAB4AwB1QwCAAEdAgABHQEcGAABHAIAAR0CAAHVDAEcFwABHQHVDAIAAR0CAAMdFgABHQjgDAEdGAAB3QwBAAPdDAEAAd0MyQQAAh0ZHAEdAd0MAwAB3QwCHQ8cAR0HHAIdBQAEHQHVDAMdAdUMBh0B1QwEHQHVDAQdAdUMAfoJBQAC3QwB1QwHHQHVDAEdAdUMAR0B1QwKHQHdDAYAAd8MAQAL3QwJHQHVDAEdAd0MCQAB3wwBAAHQBQIAAdAFAgAB0AUKAAH+BwHXAwEdHwABHB8AARwWAAEdAgABHQQAAdUMFgABHAEdAgABHQIAAR0BHBcAAh0CAAHVDAIAAx0WAAEdCOAMAR0YAAHdDAUAAd0M6QQAAh0ZHAEdAd0MAwAB3QwC1QwPHAHVDAccAR0B1QwFAAYdAtUMDh0B1QwDHQHdDAUAAfoJAd0MAR0B1QwCHQHVDAEdAtUMAR0B1QwIHQPVDAIdAd0MCAAC3QwBjAUC3QwBjAUC3QwBjAUC3QwBHQHVDAIdAdUMBR0C3QwKAAHPBQGMBQHNBQHPBQGMBQHNBQHPBQGMBQHNBQHfDAEcAx0C1QwCHQHVDAEaAd0MDQAB0wUBAAHRBQEAAdUFAwABGgEcBf8HAhwBGgHdDBUAARoIHAEaFgABGggcARoWAAIdAdUMAR0B1QwDHAHVDAEdFgABHQjgDAEdFwAB3QwDAAHdDAEAAd0MigUAAd0MAdUMGRwBHQHdDAQAAd0MAh0EHAHVDAEdCBwB1QwBHQQcBB0GAAUdAdUMBB0C1QwBHQHVDAsdAd0MBgAC3QwPHQHdDAMdAdUMAt0MAfoJCQAB3QwBjAUC3QwBjAUC3QwBjAUD3QwBHQbdDAEdAt0MCwABzwUBjAUBzQUBzwUBjAUBzQUBzwUBjAUBzQUBAAHdDAEdAwAD3QwBHQLdDA0AAdMFAQAB0QUBAAHVBQQAARoGAAEaGAABGgYAARoXAAEdARoGAAEaAdUMFgADHQHVDAEdAdUMBB0cAAPdDKoFAAIdDxwBHQccAR0B1QwB3QwEAAHdDAEdAdUMAh0B1QwDHQgcBB0B1QwCHQHVDAEdAd0MBQAB3wwB3QwEHQHVDAodAd0MAR0B1QwBHQHVDAMdAd0MCAAB+gkCHQLVDAEdAtUMBx0BAAbdDAH6CQoADt0MEwABzgUCAAHOBQHfDAEAAc4FAQAB3wzUBgACHQHVDAMdAdUMEh0C3QwFAALdDAIdB90MAR0B3QwCHQHVDAEdAd0MAdUMAR0B+gkE3QwJAALdDAcAAd0MAQAB3QwCHQHdDAEAAt0MGgAB3QwB+gmOnwEA")
          }]),
          ruinSnowMedium2: jV("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }]),
          ruinSnowSmall1: jV("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: jV("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: jV("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: jV("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: jV("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }]),
          ruinStoneLarge2: jV("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }]),
          ruinStoneLarge3: jV("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, IV.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, IV.c)("gIACAA==")
          }]),
          ruinStoneMedium1: jV("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: jV("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          ruinStoneMedium11: jV("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: jV("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          ruinStoneMedium3: jV("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          ruinStoneMedium4: jV("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          ruinStoneMedium5: jV("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          ruinStoneMedium6: jV("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          ruinStoneMedium7: jV("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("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")
          }]),
          ruinStoneMedium8: jV("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: jV("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: jV("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: jV("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: jV("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: jV("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: jV("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: jV("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, IV.c)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var eV = FV(3986);

        function gV(VV, GV, FV) {
          const kV = new yV.b;
          for (const lV of FV) {
            const VV = kV.get(lV.chunkX, lV.chunkY, lV.chunkZ);
            if (!(0, iV.E)(VV)) throw new Error(`Duplicate chunk at ${lV.chunkX}, ${lV.chunkY}, ${lV.chunkZ}`);
            kV.set(lV.chunkX, lV.chunkY, lV.chunkZ, lV.rle)
          }
          return new KV.b(VV, {
            x: 0,
            y: 0,
            z: 0
          }, GV, kV)
        }
        const YV = {
            dungeonDraugrLarge1: gV("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, IV.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, IV.c)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: gV("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, IV.c)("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")
            }]),
            dungeonDraugrSmall1: gV("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, IV.c)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: gV("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, IV.c)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, IV.c)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, IV.c)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, IV.c)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          wV = {
            treeMapleLarge1: {
              schematic: XV.treeMapleLarge1,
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
              schematic: XV.treeMapleLarge2,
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
              schematic: XV.treeSpectralLarge1,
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
              schematic: XV.treeSpectralLarge2,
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
              schematic: XV.treePineLarge1,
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
              schematic: XV.treePineLarge2,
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
              schematic: XV.treeJungleLarge1,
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
              schematic: XV.treeJungleLarge2,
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
              schematic: XV.treePalmLarge1,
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
              schematic: XV.treePalmLarge2,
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
              schematic: LV.rockSnowLarge1,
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
              schematic: LV.rockSnowLarge2,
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
              schematic: LV.rockSnowLarge3,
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
              schematic: LV.rockJungleLarge1,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: LV.rockJungleLarge2,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: LV.rockJungleLarge3,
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
              schematic: LV.rockJungleLarge4,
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
              schematic: LV.rockJungleLarge5,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: LV.rockJungleLarge6,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: RV.ruinSnowSmall1,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new eV.g([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: RV.ruinSnowSmall2,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new eV.g([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: RV.ruinSnowSmall3,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new eV.g([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: RV.ruinSnowSmall4,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new eV.g([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: RV.ruinSnowMedium1,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new eV.g([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: RV.ruinSnowMedium2,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new eV.g([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: RV.ruinSnowLarge1,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new eV.g([{
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: RV.ruinSnowLarge2,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new eV.g([{
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: RV.ruinStoneSmall1,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: RV.ruinStoneSmall2,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: RV.ruinStoneSmall3,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new eV.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: RV.ruinStoneSmall4,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: RV.ruinStoneSmall5,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: RV.ruinStoneSmall6,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: RV.ruinStoneMedium1,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: RV.ruinStoneMedium2,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new eV.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: RV.ruinStoneMedium3,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new eV.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: RV.ruinStoneMedium4,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: RV.ruinStoneMedium5,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: RV.ruinStoneMedium6,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new eV.g([{
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new eV.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: RV.ruinStoneMedium7,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new eV.g([{
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: RV.ruinStoneMedium8,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new eV.g([{
                  value: iV.c.RARE,
                  weight: 1
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new eV.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: RV.ruinStoneMedium9,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: RV.ruinStoneMedium10,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new eV.g([{
                  value: iV.c.RARE,
                  weight: 1
                }, {
                  value: iV.c.EPIC,
                  weight: 2
                }, {
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: RV.ruinStoneMedium11,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new eV.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: RV.ruinStoneLarge1,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new eV.g([{
                  value: iV.c.RARE,
                  weight: 1
                }, {
                  value: iV.c.EPIC,
                  weight: 2
                }, {
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new eV.g([{
                  value: iV.c.RARE,
                  weight: 1
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new eV.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: RV.ruinStoneLarge2,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new eV.g([{
                  value: iV.c.EPIC,
                  weight: 1
                }, {
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new eV.g([{
                  value: iV.c.RARE,
                  weight: 1
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new eV.g([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: RV.ruinStoneLarge3,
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
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new eV.g([{
                  value: iV.c.EPIC,
                  weight: 1
                }, {
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new eV.g([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: YV.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                CF: -15,
                DF: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new eV.g([{
                  value: iV.c.COMMON,
                  weight: 1
                }, {
                  value: iV.c.UNCOMMON,
                  weight: 2
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new eV.g([{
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
              schematic: YV.dungeonDraugrMedium1,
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
                CF: -40,
                DF: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new eV.g([{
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
              schematic: YV.dungeonDraugrLarge1,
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
                CF: -60,
                DF: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new eV.g([{
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }, {
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new eV.g([{
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }, {
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 2
                }, {
                  value: iV.c.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new eV.g([{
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
                mobTypeDistribution: new eV.g([{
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
              schematic: YV.dungeonMagmaLarge1,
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
                CF: -70,
                DF: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new eV.g([{
                  value: iV.c.UNCOMMON,
                  weight: 1
                }, {
                  value: iV.c.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new eV.g([{
                  value: iV.c.EPIC,
                  weight: 2
                }, {
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new eV.g([{
                  value: iV.c.EPIC,
                  weight: 2
                }, {
                  value: iV.c.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new eV.g([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new eV.g([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new eV.g([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new eV.g([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          oV = [{
            pF: "ruinStoneSmall1",
            frequency: .15
          }, {
            pF: "ruinStoneSmall2",
            frequency: .15
          }, {
            pF: "ruinStoneSmall3",
            frequency: .15
          }, {
            pF: "ruinStoneSmall4",
            frequency: .15
          }, {
            pF: "ruinStoneMedium1",
            frequency: .15
          }, {
            pF: "ruinStoneSmall5",
            frequency: .15
          }, {
            pF: "ruinStoneSmall6",
            frequency: .15
          }, {
            pF: "ruinStoneMedium2",
            frequency: .15
          }, {
            pF: "ruinStoneMedium3",
            frequency: .15
          }, {
            pF: "ruinStoneMedium4",
            frequency: .15
          }, {
            pF: "ruinStoneMedium5",
            frequency: .15
          }, {
            pF: "ruinStoneMedium6",
            frequency: .15
          }, {
            pF: "ruinStoneMedium7",
            frequency: .15
          }, {
            pF: "ruinStoneMedium8",
            frequency: .15
          }, {
            pF: "ruinStoneMedium9",
            frequency: .15
          }, {
            pF: "ruinStoneMedium10",
            frequency: .15
          }, {
            pF: "ruinStoneMedium11",
            frequency: .15
          }, {
            pF: "ruinStoneLarge1",
            frequency: .15
          }, {
            pF: "ruinStoneLarge2",
            frequency: .15
          }, {
            pF: "ruinStoneLarge3",
            frequency: .15
          }],
          OV = [{
            pF: "treeMapleLarge1",
            frequency: 1
          }, {
            pF: "treeMapleLarge2",
            frequency: 1.5
          }],
          tV = {
            ruins: [{
              pF: "ruinStoneSmall1",
              frequency: .3
            }, {
              pF: "ruinStoneSmall2",
              frequency: .3
            }, {
              pF: "ruinStoneSmall3",
              frequency: .3
            }, {
              pF: "ruinStoneSmall4",
              frequency: .3
            }, {
              pF: "ruinStoneMedium1",
              frequency: .3
            }, {
              pF: "ruinStoneSmall5",
              frequency: .3
            }, {
              pF: "ruinStoneSmall6",
              frequency: .3
            }, {
              pF: "ruinStoneMedium2",
              frequency: .3
            }, {
              pF: "ruinStoneMedium3",
              frequency: .3
            }, {
              pF: "ruinStoneMedium4",
              frequency: .3
            }, {
              pF: "ruinStoneMedium5",
              frequency: .3
            }, {
              pF: "ruinStoneMedium6",
              frequency: .3
            }, {
              pF: "ruinStoneMedium7",
              frequency: .3
            }, {
              pF: "ruinStoneMedium8",
              frequency: .3
            }, {
              pF: "ruinStoneMedium9",
              frequency: .3
            }, {
              pF: "ruinStoneMedium10",
              frequency: .3
            }, {
              pF: "ruinStoneMedium11",
              frequency: .3
            }, {
              pF: "ruinStoneLarge1",
              frequency: .3
            }, {
              pF: "ruinStoneLarge2",
              frequency: .3
            }, {
              pF: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              pF: "treeMapleLarge1",
              frequency: 2
            }, {
              pF: "treeMapleLarge2",
              frequency: 3
            }]
          },
          qV = {
            ruins: tV.ruins,
            trees: [{
              pF: "treePineLarge1",
              frequency: 5
            }, {
              pF: "treePineLarge2",
              frequency: 5
            }]
          },
          AV = [{
            pF: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            pF: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            pF: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            pF: "dungeonMagmaLarge1",
            frequency: 25
          }],
          TV = oV.map((VV => {
            let {
              pF: GV
            } = VV;
            return GV
          }));

        function cV(VV) {
          for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
          return pV(VV, FV.flat().map((VV => {
            let {
              pF: GV,
              frequency: FV
            } = VV;
            return {
              prefab: GV,
              frequency: FV
            }
          })))
        }

        function pV(VV, GV) {
          let FV = 0;
          for (const kV of GV) FV += kV.frequency;
          if (FV > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${FV}`);
          return {
            density: VV,
            frequencyParams: {
              noPrefabFrequency: 100 - FV,
              prefabFrequencies: GV
            }
          }
        }
        class aV {
          constructor(VV, GV, FV, kV, iV) {
            let {
              oreGenerator: lV
            } = iV, KV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.UX = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.UX = VV, this.blockMetadata = GV, this.seed = kV, this.topsoilBlockType = GV["Grass Block"].id, this.lowsoilBlockType = GV.Dirt.id, this.topwaterBlockType = GV.Water.id, this.worldGenerator = FV, this.oreGenerator = lV;
            const yV = Math.ceil(FV.prefabSize / 2),
              IV = {
                [fV.m.SURFACE]: KV,
                [fV.m.UNDERGROUND]: cV(fV.j.MEDIUM, AV)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(fV.m).filter((VV => Number.isInteger(VV))).map((VV => Number(VV))).map((VV => {
              const GV = IV[VV];
              if (!GV || 0 === GV.frequencyParams.prefabFrequencies.length) return [VV, null];
              const {
                density: kV,
                frequencyParams: iV
              } = GV;
              return [VV, {
                density: kV,
                distribution: new eV.g([...iV.noPrefabFrequency > 0 ? [{
                  weight: iV.noPrefabFrequency,
                  value: null
                }] : [], ...iV.prefabFrequencies.map((VV => {
                  let {
                    prefab: GV,
                    frequency: kV
                  } = VV;
                  const iV = "string" === typeof GV ? {
                      ...wV[GV],
                      name: GV
                    } : GV,
                    lV = iV.name;
                  if ("string" !== typeof GV && Object.hasOwn(wV, lV)) throw new Error(`Prefab definition "${lV}" has a built-in prefab's name`);
                  const fV = Math.floor(Math.sqrt(iV.clearingRadiusSquared));
                  if (fV > yV) throw new Error(`Prefab ${lV} has clearing radius ${fV} which is greater than the world generator's prefab radius ${yV}`);
                  if (iV.groundingRadius > FV.maxPrefabGroundingRadius) throw new Error(`Prefab ${lV} has grounding radius ${iV.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${FV.maxPrefabGroundingRadius}`);
                  if ("centre" !== iV.groundingPoints && 0 === iV.groundingPoints.length) throw new Error(`Prefab ${lV} has no grounding points`);
                  const KV = iV.schematic.dimensions;
                  if (KV.x > FV.prefabSize || KV.y > FV.prefabSize || KV.z > FV.prefabSize) throw new Error(`Prefab ${lV} has dimensions ${JSON.stringify(KV)} which are too large for the world generator's prefab size of ${FV.prefabSize}`);
                  return {
                    weight: kV,
                    value: {
                      ...iV,
                      dimensionX: KV.x,
                      dimensionY: KV.y,
                      dimensionZ: KV.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new lV.d(this.blockMetadata, this.UX, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: iV.o.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: iV.o.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: iV.o.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: iV.o.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: iV.o.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: iV.o.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: iV.o.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: iV.o.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: iV.o.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: iV.o.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: iV.o.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: iV.o.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: iV.o.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: iV.o.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: iV.o.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: VV
              }
              of this.treeChances) this.totalTreeChance += VV
          }
          xzId(VV, GV) {
            return `${VV}|${GV}`
          }
          getHeightmapVal(VV, GV) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(VV, GV)
          }
          carveGround(VV, GV, FV) {
            return null
          }
          getTopsoilBlock(VV, GV, FV) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(VV, GV, FV, kV) {
            return this.lowsoilBlockType
          }
          getStrataBlock(VV, GV, FV, kV) {
            return 0
          }
          getDryBedBlock(VV, GV, FV) {
            return this.getTopsoilBlock(VV, GV, FV)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(VV, GV) {
            const FV = this.prefabDataPerType[VV];
            return null !== FV && FV.density === GV
          }
          canPlaceSurfacePrefab(VV, GV) {
            return !0
          }
          allowsPrefab(VV, GV, FV, kV, iV) {
            return !0
          }
          getRandomPrefab(VV, GV, FV) {
            const kV = this.prefabDataPerType[GV];
            return null === kV || kV.density !== FV ? null : kV.distribution.sample(VV)
          }
        }
        class BV extends aV {
          constructor(VV, GV, FV, iV, lV) {
            super(VV, GV, FV, `${iV}Desert`, lV, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = GV.Sand.id, this.lowsoilBlockType = GV.Sand.id, this._heightmapSimplex = new kV.j([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${iV}DesertBiomeHeightMap`)
          }
        }
        class mV extends BV {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class DV extends BV {
          constructor(VV, GV, FV, lV, KV) {
            super(VV, GV, FV, lV, KV, cV(fV.j.VERY_HIGH, [{
              pF: "treePalmLarge1",
              frequency: 45
            }, {
              pF: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(iV.b.OASIS), this._heightmapSimplex = new kV.j([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${lV}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(VV, GV) {
            return !(this.worldGenerator.getDistToLakeEdge(VV, GV, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class CV extends BV {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, FV, `${kV}RedDesert`, iV), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = GV["Red Sand"].id, this.lowsoilBlockType = GV["Red Sand"].id
          }
        }
        class UV extends aV {
          constructor(VV, GV, FV, lV, KV) {
            super(VV, GV, FV, `${lV}Plains`, KV, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : cV(fV.j.MEDIUM, oV, OV)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(iV.b.PLAINS), this.topsoilBlockType = GV["Grass Block"].id, this.lowsoilBlockType = GV.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new kV.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${lV}PlainsBiomeHeightMap`)
          }
        }
        class JV extends UV {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class EV extends UV {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, FV, kV, iV, cV(fV.j.MEDIUM, [{
              pF: "treeMapleLarge1",
              frequency: 6
            }, {
              pF: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class uV extends UV {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, FV, kV, iV, cV(fV.j.MEDIUM, OV)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = GV.Snow.id, this.topwaterBlockType = GV.Ice.id
          }
        }
        class rV extends aV {
          constructor(VV, GV, FV, iV, lV) {
            super(VV, GV, FV, `${iV}Forest`, lV, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : cV(fV.j.MEDIUM, tV.ruins, tV.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = GV["Grass Block"].id, this.lowsoilBlockType = GV.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new kV.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${iV}ForestBiomeHeightMap`)
          }
        }
        class ZV extends rV {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class WV extends rV {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class vV extends rV {
          constructor(VV, GV, FV, kV, lV) {
            super(VV, GV, FV, kV, lV, cV(fV.j.MEDIUM, tV.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(iV.b.AUTUMN)
          }
        }
        class SV extends rV {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, FV, kV, iV, cV(fV.j.HIGH, [{
              pF: "treeJungleLarge1",
              frequency: 20
            }, {
              pF: "treeJungleLarge2",
              frequency: 20
            }, {
              pF: "rockJungleLarge1",
              frequency: 8
            }, {
              pF: "rockJungleLarge2",
              frequency: 8
            }, {
              pF: "rockJungleLarge3",
              frequency: 8
            }, {
              pF: "rockJungleLarge4",
              frequency: 8
            }, {
              pF: "rockJungleLarge5",
              frequency: 8
            }, {
              pF: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = GV["Jungle Grass Block"].id
          }
        }
        class PV extends rV {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, FV, kV, iV, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : cV(fV.j.MEDIUM, qV.ruins, qV.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = GV["Pine Grass Block"].id
          }
        }
        class HV extends PV {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, FV, kV, iV), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = GV.Snow.id, this.topwaterBlockType = GV.Ice.id
          }
        }
        class nV extends rV {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, FV, `${kV}Blue`, iV), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class xV extends rV {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, FV, kV, iV, cV(fV.j.MEDIUM, tV.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class sV extends aV {
          constructor(VV, GV, FV, iV, lV) {
            super(VV, GV, FV, `${iV}RollingHills`, lV), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = GV["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new kV.j([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${iV}RollingHillsBiomeHeightMap`)
          }
        }
        class NV extends aV {
          constructor(VV, GV, FV, iV, lV) {
            super(VV, GV, FV, `${iV}SnowyMountains`, lV), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new kV.j([{
              amplitude: 80,
              frequency: .005
            }], `${iV}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new kV.j([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${iV}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new kV.j([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${iV}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, kV.u)(this.ridgedNoiseOctave1) + (0, kV.u)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(VV, GV) {
            const FV = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(VV, GV)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(VV, GV));
            return this.offsettedHeight + FV + this.nonRidgedNoise.getOctaves(VV, GV)
          }
          getTopsoilBlock(VV, GV, FV) {
            return GV > 80 ? this.blockMetadata.Snow.id : GV > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(VV, GV, FV, kV) {
            return GV > 85 && GV >= kV - 2 ? this.blockMetadata.Snow.id : GV > 57 ? this.blockMetadata.Stone.id : GV > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class zV extends UV {
          constructor(VV, GV, FV, iV, lV) {
            super(VV, GV, FV, iV, lV, cV(fV.j.HIGH, [{
              pF: "treeSpectralLarge1",
              frequency: 4
            }, {
              pF: "treeSpectralLarge2",
              frequency: 4
            }, {
              pF: "rockSnowLarge1",
              frequency: 18
            }, {
              pF: "rockSnowLarge2",
              frequency: 18
            }, {
              pF: "rockSnowLarge3",
              frequency: 18
            }, {
              pF: "ruinSnowSmall1",
              frequency: 4
            }, {
              pF: "ruinSnowSmall2",
              frequency: 4
            }, {
              pF: "ruinSnowSmall3",
              frequency: 4
            }, {
              pF: "ruinSnowSmall4",
              frequency: 4
            }, {
              pF: "ruinSnowMedium1",
              frequency: 4
            }, {
              pF: "ruinSnowMedium2",
              frequency: 4
            }, {
              pF: "ruinSnowLarge1",
              frequency: 3
            }, {
              pF: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = GV["Packed Snow"].id, this.lowsoilBlockType = GV.Snow.id, this.topwaterBlockType = GV.Ice.id, this._heightmapSimplex = new kV.j([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${iV}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class bV extends rV {
          constructor(VV, GV, FV, iV, lV) {
            super(VV, GV, FV, iV, lV, cV(fV.j.HIGH, [{
              pF: "treeSpectralLarge1",
              frequency: 8
            }, {
              pF: "treeSpectralLarge2",
              frequency: 8
            }, {
              pF: "rockSnowLarge1",
              frequency: 4
            }, {
              pF: "rockSnowLarge2",
              frequency: 4
            }, {
              pF: "rockSnowLarge3",
              frequency: 4
            }, {
              pF: "ruinSnowSmall1",
              frequency: 6
            }, {
              pF: "ruinSnowSmall2",
              frequency: 6
            }, {
              pF: "ruinSnowSmall3",
              frequency: 6
            }, {
              pF: "ruinSnowSmall4",
              frequency: 6
            }, {
              pF: "ruinSnowMedium1",
              frequency: 4
            }, {
              pF: "ruinSnowMedium2",
              frequency: 4
            }, {
              pF: "ruinSnowLarge1",
              frequency: 3
            }, {
              pF: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = GV["Packed Snow"].id, this.lowsoilBlockType = GV.Snow.id, this.topwaterBlockType = GV.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new kV.j([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${iV}FrozenBadlandsForestHeightMap`)
          }
        }
        class hV extends aV {
          constructor(VV, GV, FV, lV, fV, KV) {
            super(VV, GV, FV, `${lV}Custom_${KV.Gk}_${KV.Fk}`, fV), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, iV.B)(KV.Gk, GV), this.lowsoilBlockType = (0, iV.B)(KV.Fk, GV), this._heightmapSimplex = new kV.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${lV}CustomBiomeHeightMap`)
          }
        }
      },
      66136: (VV, GV, FV) => {
        FV.d(GV, {
          d: () => dV,
          g: () => RV,
          i: () => jV,
          l: () => MV
        });
        var kV = FV(66073),
          iV = FV(66043),
          lV = FV(66028),
          fV = FV(472),
          KV = FV(66086),
          yV = FV(3986),
          IV = FV(66132);
        class dV {
          constructor(VV, GV, FV, iV, fV, yV) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.QF = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.UX = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = FV, this.blockMetadata = fV, this.UX = iV, this.biomePointGen = new KV.c("biome", 150, !1, !0, FV, 3, iV), this.biomeOffsetSimplex = new lV.j([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${FV}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, lV.u)(this.biomeOffsetSimplex)), this.baseBiome = new kV.j(iV, fV, VV, FV, {
              oreGenerator: GV
            }), this.baseBiome.init(), this.QF = yV, this.anyStrata = yV.some((VV => {
              let {
                biome: GV
              } = VV;
              return GV.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.QF.length);
            for (let kV = 0; kV < this.QF.length; kV++) {
              const VV = this.QF[kV],
                {
                  biome: GV,
                  frequency: FV,
                  altBiome: iV
                } = VV;
              if (this.biomeFrequencies[kV] = FV, null !== iV) {
                if (iV.init(), iV.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${kV}`);
                let VV = !1;
                for (let GV = 0; GV < this.QF.length; GV++)
                  if (this.QF[GV].biome === iV) {
                    VV = !0;
                    break
                  } if (!VV) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${kV}`)
              } else if (GV.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${kV}`);
              this.biomesTotalFrequency += FV, GV.init()
            }
          }
          generate(VV, GV) {
            const [FV, kV] = this.getBiomeOffsets(VV, GV), iV = this.biomePointGen.getKClosestPointsWithWeights(VV + FV, GV + kV, 60), lV = [];
            for (let fV = 0; fV < iV.length; fV++) {
              const VV = iV[fV],
                {
                  biome: GV,
                  biomeId: FV
                } = this.getBiomeForBiomePoint(VV.pt),
                kV = {
                  weight: VV.weight,
                  biome: GV,
                  biomeId: FV,
                  biomeModifiers: null
                };
              0 === fV && (kV.biomeModifiers = this.getBiomeModifiersForBiomePoint(VV.pt)), lV.push(kV)
            }
            return lV
          }
          getBiome(VV, GV) {
            const [FV, kV] = this.getBiomeOffsets(VV, GV), iV = this.biomePointGen.getClosestPoint(VV + FV, GV + kV);
            return this.getBiomeForBiomePoint(iV)
          }
          regionMayHaveScatteredLakes(VV, GV) {
            const FV = this.biomePointGen.gridSize;
            if (VV >= this.lastScatteredLakeCellX * FV + this.biomeOffsetBound && VV < (this.lastScatteredLakeCellX + 1) * FV - this.biomeOffsetBound && GV >= this.lastScatteredLakeCellZ * FV + this.biomeOffsetBound && GV < (this.lastScatteredLakeCellZ + 1) * FV - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [kV, iV] = this.getBiomeOffsets(VV, GV), lV = VV + kV, fV = GV + iV, KV = this.biomePointGen.getCellCoordFromGlobalCoord(lV, fV), yV = KV[0], IV = KV[1];
            if (yV === this.lastScatteredLakeCellX && IV === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let dV = !1;
            for (const XV of this.biomePointGen.getPointsAroundPoint(lV, fV))
              if (this.getBiomeForBiomePoint(XV).biome.hasScatteredLakes) {
                dV = !0;
                break
              } return this.lastScatteredLakeCellX = yV, this.lastScatteredLakeCellZ = IV, this.lastScatteredLakeCellResult = dV, dV
          }
          regionMayHaveVeryHighSurfacePrefabs(VV, GV, FV, kV) {
            const lV = this.biomePointGen.gridSize,
              fV = Math.floor((VV - this.biomeOffsetBound) / lV),
              KV = Math.floor((GV - this.biomeOffsetBound) / lV),
              yV = Math.floor((FV + this.biomeOffsetBound) / lV),
              IV = Math.floor((kV + this.biomeOffsetBound) / lV);
            for (let dV = fV; dV <= yV; dV++)
              for (let VV = KV; VV <= IV; VV++) {
                const GV = this.biomePointGen.getPointsAroundPoint(dV * lV, VV * lV);
                let FV = this.veryHighSurfacePrefabCells.get(GV);
                if (void 0 === FV) {
                  FV = !1;
                  for (const VV of GV)
                    if (this.getBiomeForBiomePoint(VV).biome.hasPrefabs(iV.m.SURFACE, iV.j.VERY_HIGH)) {
                      FV = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(GV, FV)
                }
                if (FV) return !0
              }
            return !1
          }
          getBiomeOffsets(VV, GV) {
            if (VV === this.lastBiomeOffsetAtX && GV === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const FV = Math.floor(this.biomeOffsetSimplex.getOctaves(VV, GV)),
              kV = Math.floor(this.biomeOffsetSimplex.getOctaves(VV + 500, GV + 860));
            return this.lastBiomeOffsetAtX = VV, this.lastBiomeOffsetAtZ = GV, this.lastBiomeOffsets[0] = FV, this.lastBiomeOffsets[1] = kV, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(VV) {
            if (this.mostRecentlyAccessedBiome && VV[0] === this.mostRecentlyAccessedPtForBiome[0] && VV[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const GV = (0, IV.e)(VV[0], VV[1]);
            let FV = this.biomesByPoint.get(GV);
            return void 0 === FV && (FV = this.pickBiomeForBiomePoint(VV), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(GV, FV)), this.mostRecentlyAccessedBiome = FV, this.mostRecentlyAccessedPtForBiome[0] = VV[0], this.mostRecentlyAccessedPtForBiome[1] = VV[1], FV
          }
          pickBiomeForBiomePoint(VV) {
            const GV = Math.max(Math.abs(VV[0]), Math.abs(VV[1])),
              FV = new yV.j(`${VV[0]}|${VV[1]}|${this.seed}`);
            let kV = LV(this.biomeFrequencies, this.biomesTotalFrequency, FV),
              iV = this.QF[kV].biome;
            if (GV < iV.minDistanceFromOrigin) {
              iV = this.QF[kV].altBiome;
              for (let VV = 0; VV < this.QF.length; VV++)
                if (this.QF[VV].biome === iV) {
                  kV = VV;
                  break
                }
            }
            return {
              biome: iV,
              biomeId: kV
            }
          }
          getBiomeModifiersForBiomePoint(VV) {
            if (this.mostRecentlyAccessedModifier && VV[0] === this.mostRecentlyAccessedModifierPt[0] && VV[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: GV
            } = this.getBiomeForBiomePoint(VV), {
              kk: FV,
              stoneFrequencies: kV,
              stonesTotalFrequency: iV
            } = this.QF[GV], lV = {
              stoneTypeId: FV[LV(kV, iV, new yV.j(`${VV[0]}|${VV[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = lV, this.mostRecentlyAccessedModifierPt[0] = VV[0], this.mostRecentlyAccessedModifierPt[1] = VV[1], lV
          }
          getBiomeInfoForChunkFill(VV, GV, FV) {
            const kV = {
              biomeIds: new lV.f(this.UX, [VV, GV]),
              stoneTypeIds: new lV.f(this.UX, [VV, GV])
            };
            for (let iV = VV; iV < VV + this.UX; iV++)
              for (let VV = GV; VV < GV + this.UX; VV++) kV.biomeIds.set(iV, VV, FV.biomeId(iV, VV)), kV.stoneTypeIds.set(iV, VV, FV.stoneTypeId(iV, VV));
            return kV
          }
          getBiomeFromId(VV) {
            return this.QF[VV].biome
          }
        }

        function XV(VV) {
          let GV = 0;
          const FV = [];
          for (const kV of VV) GV += kV.frequency, FV.push(kV.frequency);
          return {
            kk: VV,
            stoneFrequencies: FV,
            stonesTotalFrequency: GV
          }
        }

        function MV(VV) {
          return XV(function(VV) {
            return [{
              stoneId: VV.Stone.id,
              frequency: 100
            }, {
              stoneId: VV.Andesite.id,
              frequency: 4
            }, {
              stoneId: VV.Diorite.id,
              frequency: 2
            }, {
              stoneId: VV.Granite.id,
              frequency: 1
            }]
          }(VV))
        }

        function LV(VV, GV, FV) {
          const kV = FV.next() * GV;
          let iV = 0,
            lV = 0;
          for (; iV <= kV;) iV += VV[lV], lV++;
          return lV - 1
        }

        function jV(VV) {
          let {
            UX: GV,
            blockMetadata: FV,
            worldGenerator: iV,
            seed: lV,
            biomeOpts: fV
          } = VV;
          const KV = new kV.x(GV, FV, iV, lV, fV),
            yV = new kV.L(GV, FV, iV, lV, fV),
            IV = new kV.P(GV, FV, iV, lV, fV),
            dV = new kV.W(GV, FV, iV, lV, fV),
            XV = new kV.T(GV, FV, iV, lV, fV),
            LV = new kV.B(GV, FV, iV, lV, fV),
            jV = new kV.U(GV, FV, iV, lV, fV),
            RV = new kV.R(GV, FV, iV, lV, fV),
            eV = new kV.S(GV, FV, iV, lV, fV),
            gV = new kV.bb(GV, FV, iV, lV, fV),
            YV = new kV.K(GV, FV, iV, lV, fV),
            wV = new kV.d(GV, FV, iV, lV, fV),
            oV = new kV._(GV, FV, iV, lV, fV),
            OV = new kV.ab(GV, FV, iV, lV, fV),
            tV = new kV.n(GV, FV, iV, lV, fV),
            qV = new kV.q(GV, FV, iV, lV, fV),
            AV = new kV.cb(GV, FV, iV, lV, fV),
            TV = new kV.db(GV, FV, iV, lV, fV),
            cV = new kV.M(GV, FV, iV, lV, fV),
            pV = new kV.I(GV, FV, iV, lV, fV),
            aV = new kV.E(GV, FV, iV, lV, fV),
            BV = MV(FV);
          return [{
            biome: YV,
            frequency: 2,
            altBiome: LV
          }, {
            biome: KV,
            frequency: 23,
            altBiome: null
          }, {
            biome: IV,
            frequency: 8,
            altBiome: null
          }, {
            biome: pV,
            frequency: 2,
            altBiome: XV
          }, {
            biome: yV,
            frequency: 1,
            altBiome: null
          }, {
            biome: dV,
            frequency: 4,
            altBiome: null
          }, {
            biome: YV,
            frequency: 6,
            altBiome: LV
          }, {
            biome: XV,
            frequency: 62,
            altBiome: null
          }, {
            biome: pV,
            frequency: 2,
            altBiome: XV
          }, {
            biome: cV,
            frequency: 4,
            altBiome: null
          }, {
            biome: TV,
            frequency: 2,
            altBiome: null
          }, {
            biome: AV,
            frequency: 4,
            altBiome: null
          }, {
            biome: LV,
            frequency: 16,
            altBiome: null
          }, {
            biome: qV,
            frequency: 4,
            altBiome: null
          }, {
            biome: RV,
            frequency: 6,
            altBiome: null
          }, {
            biome: wV,
            frequency: 6,
            altBiome: null
          }, {
            biome: jV,
            frequency: 24,
            altBiome: null
          }, {
            biome: aV,
            frequency: 2,
            altBiome: LV
          }, {
            biome: qV,
            frequency: 2,
            altBiome: null
          }, {
            biome: YV,
            frequency: 4,
            altBiome: LV
          }, {
            biome: eV,
            frequency: 12,
            altBiome: LV
          }, {
            biome: aV,
            frequency: 2,
            altBiome: LV
          }, {
            biome: gV,
            frequency: 2,
            altBiome: LV
          }, {
            biome: oV,
            frequency: 32,
            altBiome: null
          }, {
            biome: OV,
            frequency: 16,
            altBiome: null
          }, {
            biome: tV,
            frequency: 4,
            altBiome: null
          }].map((VV => ({
            ...VV,
            ...BV
          })))
        }

        function RV(VV, GV) {
          let {
            UX: FV,
            blockMetadata: iV,
            worldGenerator: lV,
            seed: KV,
            biomeOpts: yV
          } = GV;
          if (0 === VV.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return VV.map((VV => {
            const GV = new kV.u(FV, iV, lV, KV, yV, VV),
              IV = VV.kk.map((VV => ({
                stoneId: (0, fV.B)(VV.blockName, iV),
                frequency: VV.frequency
              })));
            return {
              biome: GV,
              frequency: VV.frequency,
              altBiome: null,
              ...XV(IV)
            }
          }))
        }
      },
      66045: (VV, GV, FV) => {
        FV.d(GV, {
          b: () => gV
        });
        var kV = FV(66043),
          iV = FV(66028),
          lV = FV(2269),
          fV = FV.n(lV),
          KV = FV(472),
          yV = FV(65999),
          IV = FV.n(yV),
          dV = FV(43267),
          XV = FV(66053),
          MV = FV(66062),
          LV = FV(66069);

        function jV(VV, GV, FV) {
          const kV = new MV.b;
          for (const iV of FV) {
            const VV = kV.get(iV.chunkX, iV.chunkY, iV.chunkZ);
            if (!(0, KV.E)(VV)) throw new Error(`Duplicate chunk at ${iV.chunkX}, ${iV.chunkY}, ${iV.chunkZ}`);
            kV.set(iV.chunkX, iV.chunkY, iV.chunkZ, iV.rle)
          }
          return new XV.b(VV, {
            x: 0,
            y: 0,
            z: 0
          }, GV, kV)
        }
        const RV = {
            platformStone: jV("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, LV.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, LV.c)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, LV.c)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, LV.c)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: jV("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, LV.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, LV.c)("IATgBwAJAgkECAIPBAkACAQEAAGeAQYAAZYBugcADAIEBA0CAwQIAgQEBAANBAMAAxwBHQGIAQOBARsAAYgBA4EBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAHgICBAgCFgQCAAMcBYEBDQABlgEKAAMcBYEBGwABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcCwACEwcAAhMHAAMcDAACEwUAAhMIAAMcDQACEwMAAhMJAAMcDgACEwEAAhMKAAMcDwADEwsAAxwQAAETDAADHBwAAR8DHAEfGwABgQEBHAGBAQEcAYEBGAAEgQEBHAGBAQEcAYEBGAACHAGBAQQcAYEBGAADgQEBHASBARgABBwBgQEbAASBAQGIAZsCAB4CAgQIAgsECR0CBAIAAxwFgQEDAAEzAUABMwFAATMBQAEzAUABGQMdARkDHQEZBAADHAWBAQMAATMBQAEzAUABMwFAATMBQAEZAx0BGQMdARkHAAEfA4EBAR8DAAEzAUABMwFAATMBQAEzAUABGQMdARkDHQEZCAADHAQAATMBQAEzAUABMwFAATMBQAEZAx0BGQMdARkIAAMcBAABMwFAATMBQAEzAUABMwFACRMIAAMcDAABGQMPARkDDwEZCAADHAwAARkBDwFqAQ8BGQEPAWoBDwEZCAADHAwAARkDDwEZAw8BGQgAAxwLAAETARkHEwEZARMHAAMcDAABEwMPARkDDwETCAADHA0AARMCDwEZAg8BEwkAAxwOAAETAQ8BGQEPARMKAAMcDwABEwEZARMLAAMcEAABEwwAAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCAB4CAgQIAgQEBwIBHQcPAR0CBAIAAxwEgQEBiAEDAAETAqwQBAABrBABHQesEAEdBAADHAWBAQQAAawQBgABHQGsEAEAAqwQAQACrBABHQcAAR8DgQEBHwsAAR0HAAEdCAADHAwAAR0HAAEdCAADHAQAATMBQAEzAUABMwFAATMBQAETBw8BEwgAAxwMAAEPBwABDwgAAhwBHQwAAQ8HAAEPCAACHA0AAQ8HAAEPCAACHAEdCwACEwcAAhMHAAMcDAABEwcPARMIAAMcDQABEwUAARMJAAMcDgABEwMAARMKAAMcDwABEwEAARMLAAMcEAABEwwAAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAfAgEECAIEBAcCAR0HDwEdAwQBAAMcAYgBAoEBAYgBAR0DAAETBwAB/gMDAASsEAEdBwAEgQEBiAELAAGGBAUAAqwQAR0HAAUfCwABEwcAAR0XAAEdBwABHQ8AATMBQAEzAUABMwFAATMBQAETBw8BExcAAQ8HAAEPFwABagcAAWoXAAEPBwABDxYAAhMHAAITFgABEwcPARMYAAETBQABExoAARMDAAETHAABEwEAARMeAAETKwAFHxsAAYEBAQABgQEBAAGBARgABIEBAQABgQEBAAGBARoAAYEBBAABiAEYAAEdAYgBAYEBAQACgQEBiAEBHRwAAYEBGwAFgQGbAgAfAgEEAwIBHwgEBwIBHQcPAR0DBAwAARMHAAEdBQACrBABHRcAAR0FAAKsEAEdFwABHQcAAR0XAAEdBwABHQ8AATMBQAEzAUABMwFAATMBQAETBw8BExcAAQ8HAAEPFwABDwcAAQ8XAAEPBwABDxYAAhMHAAITFgABEwcPARMYAAETBQABExoAARMDAAETHAABEwEAARMeAAETiAQAHwIBBAMCAR8GBAECCAQBHQcPAR0DBAwAARkHEwEZAgACrBACAAGsEAEZDwABGQcAARkHAAEZDwABGQcAARkHAAEZDwABGQcAARkHAAEZDwABMwFAATMBQAEzAUABMwFAARMHDwETFwABGQcAARkXAAEZBwABGRcAARkHAAEZFgACEwcAAhMWAAETBw8BExgAARMFAAETGgABEwMAARMcAAETAQABEx4AAROIBAAfAgEEAwIBHQYECQIBHQcPAR0DBAgAAZYBCwABHQUAAqwQAR0XAAEdBwABHRcAAR0HAAEdDwABvBAB9BIBvBAB9BIBvBAB9BIBvBAB9BIBHQcAAR0PAAHIEAGAEwHIEAGAEwHIEAGAEwHIEAGAEwETBw8BExcAAQ8HAAEPFwABDwcAAQ8XAAEPBwABDxYAAhMHAAITFgABEwcPARMYAAETBQABExoAARMDAAETHAABEwEAARMeAAETiAQAHwIBBAQCBQQKAgEdBw8BHQMECQABlgEKAAH+AwUAAqwQAR0BlgEWAAGGBAYAAawQAR0XAAETBwABHRcAAR0HAAEdFwABEwcPARMXAAEPBwABDxcAAWoHAAFqFwABDwcAAQ8WAAITBwACExYAARMHDwETGAABEwUAARMaAAETAwABExwAARMBAAETHgABE4gEAB8CAQQTAgEdBw8BHQMEFAABHQYAAawQAR0XAAEdBgABrBABHRcAAR0HAAEdFwABHQcAAR0XAAETBw8BExcAAQ8HAAEPFwABDwcAAQ8XAAEPBwABDxYAAhMHAAITFgABEwcPARMYAAETBQABExoAARMDAAETHAABEwEAARMeAAETiAQAHwIBBBMCCR0DBBQAARkDHQEZAR0B/AMBHQEZAQACrBAUAAEZAx0BGQEdAYQEAR0BGRcAARkDHQEZAR0BEwEdARkXAAEZAx0BGQMdARkXAAkTFwABGQMPARkDDwEZFwABGQEPAWoBDwEZAQ8BagEPARkXAAEZAw8BGQMPARkWAAETARkHEwEZARMWAAETAw8BGQMPARMYAAETAg8BGQIPARMaAAETAQ8BGQEPARMcAAETARkBEx4AAROIBAAfAgEEAwIBHQcEDAIBBAMCBAQYAAETAgABrBABQQEAAqwQGwABrBABQQEAAawQHQABQRoAAY0TBAABQRoAAZkTBUF2AAITBwACExYAAhMFAAITGAACEwMAAhMaAAITAQACExwAAxMeAAETiAQAHwIBBAMCAR8IBAsCAQQDAgQEGAABEwIAAawQATMBAAKsEBwAATMBAAGsEB0AATMaAAG9EAQAATMaAAHJEAUzpAYAHwIBBAMCAR0MBAcCAQQDAgQEGAABEwMAAUEfAAFBHwABQRoAAY0TBAABQRoAAZkTBUGkBgAfAgEEAwIBHw0EBgIBBAMCBAQYAAETAwABMwEAAqwQHAABMwEAAqwQHAABMwEAAqwQFwABvRAEAAEzGgAByRAFM6QGAB8CAQQDAgEfDQQGAgEEAwIEBBgAARMDAAFBAQACrBAcAAFBAQACrBAcAAFBAQACrBAXAAGNEwQAAUEaAAGZEwVBpAYAHwIBBAMCAR8NBAYCAQQDAgQEGAABEwMAATMBAAKsEBwAATMBAAKsEBwAATMaAAG9EAQAATMaAAHJEAUzpAYAHwIBBAMCAR8NBAYCAQQDAgQEBgABlgERAAETAgABrBABQQEAAqwQGwABrBABQQEAAqwQHAABQRoAAY0TBAABQRoAAZkTBUGkBgAfAgEEAwIBHw4EBQIIBAwAAZkBAwABmQEHAAEZAxMBMxsAARkDAAEzGwABGQMAATMaAAG9EAEZAwABMxoAAckQBTOkBgAfAgEEAwIBHw8EBQIHBA8AAZkBsQcAHwIBBAMCAR8PBAMCCQTBBwAfAgEEAwIBHw8EAgIKBA8AAZYBsQcAHwIBBAMCAR8PBAICBAQFAgEEDQABlgEMAAGIAQSBARsAAR0BiAECgQEBiAEbAAUfmwMABR8bAAEdAYgBA4EBGwABiAEDgQEBiAEbAASBAQEdGwADgQEBiAEBHcICAB8CAQQDAgQfDAQCAgQEBQIBBBoABYEBAZYBGgABiAEEgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAcICAB8CAQQGAgEfDAQCAgQEBQIBBBoABYEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAFgQEcAAEcAYEBARwcAAWBAcICAB8CAQQGAgEfDAQCAgQEBQIBBBoABYEBGwAEgQEBiAEbAAEfA4EBAR8cAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAWBARsAAYgBBIEBGwABHQGIAQOBAYICAB8CAQQGAgsfAR0DAgEdAR8BHQEfBQIBBAEAAhwCHRUAAYgBA4EBAYgBGwAEgQEBHRsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAYICAB8CAQQeAgEEAQADHAEdFQAEHAEdAgABHAIdFwADHPwDAASBAQGIARsABYEBGwAFgQEcAAEcAYEBARwcAAWBAYICAB8CAQQeAgEEAQAEHBUAAR0DHAEdAgABHAIdFwADHPwDAASBAQEdHAABHAGBAQEcHAAFgQEcAAEcAYEBARwcAAWBAYICAB8CAQQeAgEEAQAEHBUAAR0EHAIAAhwBHRcAAR0CHPwDAASBAQGIARwAARwBgQEBHBwAAYgBBIEBHAABHAGBAQEcHAAFgQGCAgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, LV.c)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, LV.c)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          eV = [];
        class gV {
          constructor(VV, GV) {
            this.UX = GV, this.chunkToFixedPointPrefabs = void 0;
            const FV = {},
              kV = GV + wV;
            for (const {
                pF: iV,
                x: lV,
                y: fV,
                z: KV
              }
              of VV) {
              const VV = RV[iV];
              if (void 0 === VV) throw new Error(`Fixed-point prefab "${iV}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: yV
              } = VV, IV = yV.x, dV = yV.y, XV = yV.z, MV = lV - (IV >> 1), LV = KV - (XV >> 1), jV = MV + IV - 1, eV = LV + XV - 1, gV = {
                schematic: VV,
                bottomLeftX: MV,
                bottomLeftZ: LV,
                floorY: fV,
                ceilingY: fV + dV - 1,
                topRightX: jV,
                topRightZ: eV
              }, YV = MV - kV, wV = jV + kV, oV = LV - kV, OV = eV + kV, tV = Math.floor(YV / GV) * GV, qV = Math.floor(oV / GV) * GV;
              for (let kV = tV; kV <= wV; kV += GV)
                for (let VV = qV; VV <= OV; VV += GV) {
                  const GV = this.getKeyForChunk(kV, VV);
                  FV[GV] ??= [], FV[GV].push(gV)
                }
            }
            this.chunkToFixedPointPrefabs = FV
          }
          fixedPointPrefabsForChunk(VV, GV) {
            var FV;
            return null !== (FV = this.chunkToFixedPointPrefabs[this.getKeyForChunk(VV, GV)]) && void 0 !== FV ? FV : eV
          }
          getFixedPointPrefabInfoForChunk(VV, GV) {
            const FV = this.getKeyForChunk(VV, GV),
              lV = this.chunkToFixedPointPrefabs[FV];
            if (void 0 === lV) return {
              decodedFixedPointPrefabsForChunk: [],
              nearestFixedPrefabInfoForChunk: null
            };
            const fV = [];
            for (const kV of lV) {
              const {
                schematic: VV,
                bottomLeftX: GV,
                bottomLeftZ: FV,
                floorY: iV,
                ceilingY: lV,
                topRightX: KV,
                topRightZ: yV
              } = kV, IV = this.getDecodedPrefabSchematic(VV);
              fV.push({
                decodedPrefabSchematic: IV,
                bottomLeftX: GV,
                bottomLeftZ: FV,
                floorY: iV,
                ceilingY: lV,
                topRightX: KV,
                topRightZ: yV
              })
            }
            const KV = new YV(lV);
            return {
              decodedFixedPointPrefabsForChunk: fV,
              nearestFixedPrefabInfoForChunk: iV.o.create(this.UX, [VV, GV], kV.i.NumFields, KV)
            }
          }
          static smoothHeightmapForFixedPointPrefab(VV, GV, FV, iV) {
            if (null === iV) return null;
            const lV = iV.getOrGenerate(VV, GV, kV.i.DistanceToNearestFixedPrefab);
            if (lV > wV) return null;
            let fV = lV / wV;
            fV *= fV;
            const KV = iV.getOrGenerate(VV, GV, kV.i.HeightOfNearestFixedPrefab);
            return Math.floor(FV * fV + (1 - fV) * KV)
          }
          static isNearFixedPointPrefab(VV, GV, FV) {
            if (null === FV) return !1;
            return FV.getOrGenerate(VV, GV, kV.i.DistanceToNearestFixedPrefab) <= wV
          }
          static isWithinFixedPointPrefab(VV, GV, FV) {
            if (null === FV) return !1;
            return 0 === FV.getOrGenerate(VV, GV, kV.i.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(VV, GV, FV, kV) {
            const {
              bottomLeftX: iV,
              bottomLeftZ: lV,
              floorY: fV,
              ceilingY: KV,
              topRightX: yV,
              topRightZ: IV
            } = kV;
            if (VV < iV || yV < VV || GV < fV || KV < GV || FV < lV || IV < FV) return 0;
            const dV = VV - iV,
              XV = GV - fV,
              MV = FV - lV;
            return kV.decodedPrefabSchematic.get(dV, XV, MV)
          }
          getKeyForChunk(VV, GV) {
            return `${VV}|${GV}`
          }
          getDecodedPrefabSchematic(VV) {
            const GV = VV.name,
              FV = gV.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(GV);
            if (!(0, KV.E)(FV)) return FV;
            const {
              dimensions: kV
            } = VV, iV = IV()(new Uint16Array(kV.x * kV.y * kV.z), [kV.x, kV.y, kV.z]);
            for (let lV = 0; lV < kV.x; lV += KV.t)
              for (let GV = 0; GV < kV.y; GV += KV.t)
                for (let FV = 0; FV < kV.z; FV += KV.t) {
                  const fV = IV()(new Uint16Array(KV.t * KV.t * KV.t), [KV.t, KV.t, KV.t]),
                    yV = VV.getRLEChunk((0, KV.N)(lV), (0, KV.N)(GV), (0, KV.N)(FV));
                  dV.decode(yV, fV.data);
                  const XV = Math.min(KV.t, kV.x - lV),
                    MV = Math.min(KV.t, kV.y - GV),
                    LV = Math.min(KV.t, kV.z - FV);
                  for (let VV = 0; VV < XV; VV++)
                    for (let kV = 0; kV < MV; kV++)
                      for (let KV = 0; KV < LV; KV++) {
                        const yV = fV.get(VV, kV, KV),
                          IV = lV + VV,
                          dV = GV + kV,
                          XV = FV + KV;
                        iV.set(IV, dV, XV, yV)
                      }
                }
            return gV.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(GV, iV), iV
          }
        }
        gV.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(fV())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class YV {
          constructor(VV) {
            this.fixedPointPrefabsForChunk = VV
          }
          generateAndSet(VV, GV, FV) {
            let iV = wV + 1,
              lV = 0;
            for (const kV of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: FV,
                bottomLeftZ: fV,
                topRightX: KV,
                topRightZ: yV
              } = kV, IV = Math.max(FV - VV, 0, VV - KV) + Math.max(fV - GV, 0, GV - yV);
              IV < iV && (iV = IV, lV = kV.floorY)
            }
            FV.set(VV, GV, kV.i.DistanceToNearestFixedPrefab, iV), FV.set(VV, GV, kV.i.HeightOfNearestFixedPrefab, lV)
          }
        }
        const wV = 12
      },
      66082: (VV, GV, FV) => {
        FV.d(GV, {
          d: () => fV
        });
        var kV = FV(66028),
          iV = FV(66086),
          lV = FV(3986);
        class fV {
          constructor(VV, GV, FV, kV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV) {
            let {
              cactusChance: eV,
              maxCactusHeight: gV
            } = jV;
            this.columnRandom = new lV.j(""), this.flowerPatchRandom = new lV.j(""), this.cactusRandom = new lV.j(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.UX = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = VV, this.seed = FV, this.grassChance = kV, this.tallGrassChance = fV, this.cornChance = KV, this.spectralGrassChance = yV, this.pineGrassChance = IV, this.pineFernChance = dV, this.jungleTallGrassChance = XV, this.catnipChance = MV, this.autumnFernChance = LV, this.cactusChance = eV, this.maxCactusHeight = gV, this.UX = GV, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: RV.dandelionChance,
              insidePatchSpawnChance: RV.defaultFlowerInsidePatchSpawnChance,
              patchRadius: RV.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: RV.poppyChance,
              insidePatchSpawnChance: RV.defaultFlowerInsidePatchSpawnChance,
              patchRadius: RV.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: RV.forgetMeNotChance,
              insidePatchSpawnChance: RV.defaultFlowerInsidePatchSpawnChance,
              patchRadius: RV.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: RV.redTulipChance,
              insidePatchSpawnChance: RV.defaultFlowerInsidePatchSpawnChance,
              patchRadius: RV.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: RV.pinkTulipChance,
              insidePatchSpawnChance: RV.defaultFlowerInsidePatchSpawnChance,
              patchRadius: RV.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: RV.whiteTulipChance,
              insidePatchSpawnChance: RV.defaultFlowerInsidePatchSpawnChance,
              patchRadius: RV.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: RV.orangeTulipChance,
              insidePatchSpawnChance: RV.defaultFlowerInsidePatchSpawnChance,
              patchRadius: RV.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: RV.daisyChance,
              insidePatchSpawnChance: RV.defaultFlowerInsidePatchSpawnChance,
              patchRadius: RV.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: RV.alliumChance,
              insidePatchSpawnChance: RV.defaultFlowerInsidePatchSpawnChance,
              patchRadius: RV.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: RV.shadowRoseChance,
              insidePatchSpawnChance: RV.defaultFlowerInsidePatchSpawnChance,
              patchRadius: RV.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: RV.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: RV.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: RV.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: RV.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: RV.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: RV.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: RV.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: RV.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: RV.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: RV.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: RV.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: RV.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: RV.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: RV.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: RV.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: RV.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: iV
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, iV);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: iV
              }
              of this.flowerInfos) this.totalFlowerPatchChance += iV;
            this.doFlowerGen = null !== RV.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new iV.c("flwrPtch", RV.flowerPatchDistApart, !1, !0, FV, 4, GV)), this.grassId = VV.Grass.id, this.tallGrassId = VV["Tall Grass"].id, this.tallGrassTopId = VV["Tall Grass|Top"].id, this.cornSeedsId = VV["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = VV["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = VV["Spectral Grass"].id, this.pineGrassId = VV["Pine Grass"].id, this.pineFernId = VV["Pine Fern"].id, this.jungleTallGrassId = VV["Jungle Tall Grass"].id, this.jungleTallGrassTopId = VV["Jungle Tall Grass|Top"].id, this.catnipId = VV.Catnip.id, this.autumnFernId = VV["Autumn Fern"].id, this.cactusId = VV.Cactus.id, this.fatCactusId = VV["Fat Cactus"].id
          }
          addBiomeFloraToColumn(VV, GV, FV, iV, lV, fV, KV) {
            if (KV + 3 >= lV && KV + 1 < lV + this.UX) {
              const yV = this.columnRandom;
              yV.reseed(`${iV}${fV}${this.seed}flora`);
              const IV = yV.next();
              if (IV < this.grassChance) {
                const kV = KV + 1 - lV;
                0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.grassId)
              } else {
                if (IV < this.grassChance + this.tallGrassChance) {
                  {
                    const kV = KV + 1 - lV;
                    0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.tallGrassId)
                  } {
                    const kV = KV + 2 - lV;
                    0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.tallGrassTopId)
                  }
                  return
                }
                if (IV < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const kV = KV + 1 - lV;
                    0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.cornSeedsId)
                  } {
                    const kV = KV + 2 - lV;
                    0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.cornPlantId)
                  } {
                    const kV = KV + 3 - lV;
                    0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.cornPlantId)
                  }
                  return
                }
                if (IV < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const kV = KV + 1 - lV;
                  0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.spectralGrassId)
                } else if (IV < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const kV = KV + 1 - lV;
                  0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.pineGrassId)
                } else if (IV < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const kV = KV + 1 - lV;
                  0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.pineFernId)
                } else {
                  if (IV < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const kV = KV + 1 - lV;
                      0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.jungleTallGrassId)
                    } {
                      const kV = KV + 2 - lV;
                      0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (IV < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const kV = KV + 1 - lV;
                    0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.catnipId)
                  } else if (IV < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const kV = KV + 1 - lV;
                    0 <= kV && kV < this.UX && VV.set(iV - GV, kV, fV - FV, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && KV + 1 >= lV) {
                const IV = this.flowerPatchPointGen.getClosestPoint(iV, fV),
                  dV = (0, kV.v)(IV, iV, fV);
                if (dV < this.maxPatchRadius) {
                  const kV = this.flowerPatchRandom;
                  kV.reseed(`${IV[0]}${IV[1]}${this.seed}flowerpatch`);
                  const XV = Math.floor(kV.next() * this.totalFlowerPatchChance);
                  let MV = 0,
                    LV = 0;
                  for (; MV <= XV;) MV += this.flowerInfos[LV].patchChance, LV++;
                  const jV = this.flowerInfos[LV - 1];
                  if (dV < jV.patchRadius && yV.next() < jV.insidePatchSpawnChance) {
                    const kV = jV.flower;
                    VV.set(iV - GV, KV + 1 - lV, fV - FV, this.blockMetadata[kV].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const kV = this.cactusRandom;
              kV.reseed(`${iV}${fV}${this.seed}cactus`);
              const yV = kV.next();
              if (yV < this.cactusChance) {
                const IV = Math.floor(kV.next() * (this.maxCactusHeight - 1)) + 1,
                  dV = Math.min(KV + IV + 1, lV + this.UX),
                  XV = yV < this.cactusChance * (2 / 3);
                for (let kV = Math.max(KV + 1, lV); kV < dV; kV++) VV.set(iV - GV, kV - lV, fV - FV, XV ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66021: (VV, GV, FV) => {
        FV.d(GV, {
          e: () => IV,
          i: () => yV,
          m: () => KV
        });
        var kV = FV(66028),
          iV = FV(66043),
          lV = FV(66031),
          fV = FV(66045);

        function KV(VV) {
          return new kV.j([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${VV}GlobalHeightmapOffset`)
        }
        class yV {
          constructor(VV) {
            this.globalHeightmap = VV
          }
          getNoWaterHeightmapVal(VV, GV, FV) {
            const kV = VV,
              iV = GV;
            let lV = 0;
            for (const {
                biome: KV,
                weight: yV
              }
              of FV) lV += KV.getHeightmapVal(kV, iV) * yV;
            const fV = this.globalHeightmap.getOctaves(kV, iV);
            return Math.floor(lV) + Math.floor(fV)
          }
        }
        class IV {
          constructor(VV, GV, FV, kV, iV) {
            this.closestBiomesForChunk = VV, this.nearestFixedPrefabInfoForChunk = GV, this.noWaterHeightmapGenerator = FV, this.heightmapPerturb = kV, this.waterBodyGenerator = iV
          }
          generateAndSet(VV, GV, FV) {
            const kV = this.closestBiomesForChunk.getOrGenerate(VV, GV),
              iV = Math.floor(this.heightmapPerturb.getOctaves(VV, GV)),
              fV = Math.floor(this.heightmapPerturb.getOctaves(VV + 200, GV + 778)),
              KV = this.waterBodyGenerator.columnMayHaveScatteredLakes(kV, VV, GV),
              yV = this.getWithWaterHeightmapVal(VV + iV, GV + fV, kV, KV);
            let {
              groundHeight: IV,
              waterHeight: dV,
              cavesAllowedBelowY: XV,
              isLake: MV
            } = yV;
            const LV = kV[0].biome.carveGround(VV, GV, IV);
            null !== LV && (IV = LV, dV = lV.n, XV = LV - lV.d, MV = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(VV, GV, iV, fV, FV, IV, dV, XV, MV)
          }
          getWithWaterHeightmapVal(VV, GV, FV, kV) {
            const iV = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(VV, GV, FV),
              {
                distFromWater: fV,
                waterRadius: KV,
                waterHeight: yV,
                waterbedHeight: IV,
                isLake: dV,
                needOutsideWaterDist: XV
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(VV, GV, kV);
            let MV = 0,
              LV = lV.n,
              jV = lV.i,
              RV = 0;
            const eV = KV + XV;
            if (fV <= eV) {
              const VV = KV + 4,
                GV = yV + 2;
              if (fV <= KV) {
                let VV = fV / KV;
                dV ? (VV *= VV * VV, MV = Math.floor(IV + (yV - IV) * VV - 2)) : (VV *= VV, MV = Math.floor(IV + (yV - IV) * VV)), LV = yV, RV = dV ? 1 : 0;
                const GV = FV[0].biome.waterKept;
                GV < 1 && (LV = IV + Math.floor((yV - IV) * GV), MV >= LV && (LV = lV.n, RV = lV.g))
              } else if (fV <= VV) {
                const FV = (fV - KV) / (VV - KV);
                MV = yV + Math.ceil((GV - yV) * FV)
              } else {
                const FV = (fV - VV) / (eV - VV);
                MV = GV + Math.ceil((iV - GV) * FV)
              }
              jV = MV - lV.d
            } else MV = iV;
            return {
              groundHeight: MV,
              waterHeight: LV,
              cavesAllowedBelowY: jV,
              isLake: RV
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(VV, GV, FV, kV, KV, yV, IV, dV, XV) {
            const MV = fV.b.smoothHeightmapForFixedPointPrefab(Math.round(VV + FV / 4), Math.round(GV + kV / 4), yV, this.nearestFixedPrefabInfoForChunk);
            null !== MV && IV > (yV = MV) && (IV = lV.n, XV = 0), KV.set(VV, GV, iV.g.GroundHeight, yV), KV.set(VV, GV, iV.g.WaterHeight, IV), KV.set(VV, GV, iV.g.CavesAllowedBelowY, dV), KV.set(VV, GV, iV.g.IsLake, XV), this.shouldCurtailCave(VV, GV, null !== MV) && KV.set(VV, GV, iV.g.CavesAllowedBelowY, yV - lV.d)
          }
          shouldCurtailCave(VV, GV, FV) {
            if (FV) return !0;
            const kV = Math.max(Math.abs(VV), Math.abs(GV));
            if (kV < 50) return !0;
            const iV = Math.min(Math.abs((VV - 300) % 1e3), 1e3 - Math.abs((VV - 300) % 1e3)),
              lV = Math.min(Math.abs((GV - 300) % 1e3), 1e3 - Math.abs((GV - 300) % 1e3));
            return kV > 1e4 && Math.max(iV, lV) < 50
          }
        }
      },
      66086: (VV, GV, FV) => {
        FV.d(GV, {
          c: () => dV
        });
        var kV = FV(66028),
          iV = FV(66095),
          lV = FV.n(iV),
          fV = FV(3986),
          KV = FV(66132),
          yV = FV(66040);
        const IV = new KV.d("point cells", 500, 6e4);
        class dV {
          constructor(VV, GV, FV, kV, iV, lV, fV) {
            let KV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              dV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              XV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = VV, this.seed = iV, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = IV.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, yV.fb)(), console.assert(Number.isInteger(GV)), this.minDist = GV, this.variableDensitySettings = KV, this.customCellGap = XV, this.useJitteredGrid = dV, this.gridSize = Math.floor(Math.sqrt(lV * Math.pow(GV, 2))), dV) {
              const VV = this.gridSize % GV;
              0 !== VV && (this.gridSize += GV - VV)
            } else {
              const VV = this.gridSize % fV;
              0 !== VV && (this.gridSize += fV - VV)
            }
            this.useIsPoint = FV, this.useKthClosestPoint = kV
          }
          assertReachableFromChunkCentre(VV, GV) {
            const FV = VV / 2 + GV - 1;
            if (this.gridSize < FV) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${FV} (chunkSize=${VV}, halfBox=${GV}). Points near chunk edges would be missed.`)
          }
          isPoint(VV, GV) {
            const FV = this.getCellCoordFromGlobalCoord(VV, GV),
              {
                pointsSet: kV
              } = this.getCell(FV[0], FV[1]);
            return !!kV.has((0, KV.e)(VV, GV))
          }
          getClosestPoint(VV, GV) {
            const FV = this.getCellCoordFromGlobalCoord(VV, GV),
              iV = this.getCell(FV[0], FV[1]),
              lV = this._getPointsSurroundingCell(FV, iV);
            let fV = [0, 0],
              KV = 1e4;
            for (const yV of lV) {
              const FV = (0, kV.A)(yV, VV, GV);
              FV < KV && (fV = yV, KV = FV)
            }
            return fV
          }
          getKClosestPointsWithWeights(VV, GV, FV) {
            const kV = this.getCellCoordFromGlobalCoord(VV, GV),
              iV = this.getCell(kV[0], kV[1]);
            return this._getPointsSurroundingCell(kV, iV), this._getClosestPointsForGeneratedCell(iV, VV, GV, FV)
          }
          getPointsAroundPoint(VV, GV) {
            const FV = this.getCellCoordFromGlobalCoord(VV, GV),
              kV = this.getCell(FV[0], FV[1]);
            return this._getPointsSurroundingCell(FV, kV)
          }
          _getPointsSurroundingCell(VV, GV) {
            if (!GV.surroundingPoints) {
              const lV = [...GV.points];
              for (let GV = VV[0] - 1; GV <= VV[0] + 1; GV++)
                for (let fV = VV[1] - 1; fV <= VV[1] + 1; fV++) kV = GV, iV = fV, ((FV = VV)[0] !== kV || FV[1] !== iV) && lV.push(...this.getCell(GV, fV).points);
              GV.surroundingPoints = lV
            }
            var FV, kV, iV;
            return GV.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(VV, GV, FV, iV) {
            let lV = [0, 0],
              fV = 1e5;
            for (const IV of VV.surroundingPoints) {
              const VV = (0, kV.A)(IV, GV, FV);
              VV < fV && (lV = IV, fV = VV)
            }
            const KV = [{
              pt: lV,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let yV = iV;
            for (let IV = 0; IV < VV.surroundingPoints.length; IV++) {
              const dV = VV.surroundingPoints[IV];
              if (dV[0] === lV[0] && dV[1] === lV[1]) continue;
              const XV = (0, kV.A)(dV, GV, FV) - fV;
              XV < iV && (KV.push({
                pt: dV,
                distDiffFromFirstPt: XV,
                weight: 0
              }), yV += iV - XV)
            }
            for (const kV of KV) kV.weight = (iV - kV.distDiffFromFirstPt) / yV;
            return KV
          }
          getCellCoordFromGlobalCoord(VV, GV) {
            return this._tempCellCoord[0] = Math.floor(VV / this.gridSize), this._tempCellCoord[1] = Math.floor(GV / this.gridSize), this._tempCellCoord
          }
          getCell(VV, GV) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === VV && this.mostRecentlyAccessedCell.coord[1] === GV) return this.mostRecentlyAccessedCell;
            const FV = this.cachedCells.get(VV, GV);
            if (FV) return this.mostRecentlyAccessedCell = FV, FV;
            const {
              points: kV,
              pointsSet: iV
            } = this.generateRandomPointsForCell(VV, GV), lV = {
              coord: [VV, GV],
              points: kV,
              pointsSet: iV,
              surroundingPoints: null
            };
            return this.cachedCells.set(VV, GV, lV), this.mostRecentlyAccessedCell = lV, lV
          }
          generateRandomPointsForCell(VV, GV) {
            const FV = VV * this.gridSize,
              kV = GV * this.gridSize;
            let iV;
            const yV = this.useJitteredGrid ? null : this.poissonCell(VV, GV, FV, kV),
              IV = null === yV ? null : this.backendPoints(yV, FV, kV);
            if (null !== IV) {
              iV = [];
              for (let VV = 0; VV + 1 < IV.length; VV += 2) iV.push([IV[VV], IV[VV + 1]])
            } else if (null !== yV) {
              const VV = new fV.j(yV.seed),
                GV = () => VV.next();
              let KV;
              const {
                shapeSize: IV,
                variable: dV
              } = yV;
              KV = null === dV ? new(lV())({
                shape: [IV, IV],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, GV) : new(lV())({
                shape: [IV, IV],
                minDistance: dV.min,
                maxDistance: dV.max,
                tries: 10,
                distanceFunction: VV => dV.By(VV[0], VV[1])
              }, GV);
              iV = KV.fill().map((VV => [Math.floor(FV + VV[0]), Math.floor(kV + VV[1])]))
            } else {
              const lV = new fV.j(`${VV}${GV}${this.seed}jitter`);
              iV = [];
              const KV = FV + this.gridSize,
                yV = kV + this.gridSize;
              for (let VV = FV; VV < KV; VV += this.minDist)
                for (let GV = kV; GV < yV; GV += this.minDist) {
                  const FV = VV + Math.floor(lV.next() * this.minDist),
                    kV = GV + Math.floor(lV.next() * this.minDist);
                  iV.push([FV, kV])
                }
            }
            let dV;
            if (this.useIsPoint) {
              dV = new Set;
              for (const VV of iV) dV.add((0, KV.e)(VV[0], VV[1]))
            }
            return {
              pointsSet: dV,
              points: this.useKthClosestPoint ? iV : null
            }
          }
          poissonCell(VV, GV, FV, kV) {
            const iV = `${VV}${GV}${this.seed}pts`,
              lV = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: iV,
              shapeSize: lV,
              variable: null
            };
            const {
              func: fV,
              min: KV,
              max: yV
            } = this.variableDensitySettings, IV = yV - KV;
            return {
              seed: iV,
              shapeSize: lV,
              variable: {
                min: KV,
                max: yV,
                By: (VV, GV) => (fV([VV + FV, GV + kV]) - KV) / IV
              }
            }
          }
          backendPoints(VV, GV, FV) {
            let {
              seed: kV,
              shapeSize: iV,
              variable: lV
            } = VV;
            const fV = this.backend;
            return null === fV ? null : null === lV ? fV.poissonCell(kV, GV, FV, iV, this.minDist) : fV.poissonCellVariable(kV, GV, FV, iV, lV.min, lV.max, lV.By)
          }
        }
      },
      66142: (VV, GV, FV) => {
        FV.r(GV), FV.d(GV, {
          WorldGenerator: () => Mk
        });
        var kV = FV(66028),
          iV = FV(66086),
          lV = FV(66043),
          fV = FV(66031),
          KV = FV(43267),
          yV = FV(472),
          IV = FV(3986);
        class dV {
          constructor(VV, GV, FV, kV) {
            this.UX = VV, this.pointsGenerator = GV, this.seed = kV, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * FV / this.UX) + 1
          }
          getChunkCoordFromGlobalCoord(VV, GV) {
            return this.tempChunkCoord[0] = Math.floor(VV / this.UX), this.tempChunkCoord[1] = Math.floor(GV / this.UX), this.tempChunkCoord
          }
          getSurroundingFeatures(VV, GV) {
            const FV = this.getChunkCoordFromGlobalCoord(VV, GV),
              kV = [];
            for (let iV = FV[0] - this.chunkSearchRadius; iV <= FV[0] + this.chunkSearchRadius; iV++)
              for (let VV = FV[1] - this.chunkSearchRadius; VV <= FV[1] + this.chunkSearchRadius; VV++) this.pointsGenerator.isPoint(iV, VV) && kV.push(this.getRandomPointInChunk(iV, VV));
            return kV
          }
          getRandomPointInChunk(VV, GV) {
            const FV = VV * this.UX,
              kV = GV * this.UX,
              iV = new IV.j(`${VV}|${GV}|${this.seed}`);
            return [FV + Math.floor(iV.next() * this.UX), kV + Math.floor(iV.next() * this.UX)]
          }
        }
        var XV = FV(66132),
          MV = FV(66040);
        class LV {
          constructor(VV, GV, FV, kV) {
            this.numCaveTypes = VV, this.caveTypeToBlockIds = GV, this.caveTypePrioritization = FV, this.UX = kV
          }
        }
        class jV extends LV {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, FV, kV), this.data = iV
          }
          getOrGenerate(VV, GV, FV, kV) {
            return this.data.getOrGenerate(VV, GV, FV, kV)
          }
          viewJustInnerChunk() {
            return new RV(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.UX, this.data.viewJustInnerChunk())
          }
        }
        class RV extends LV {
          constructor(VV, GV, FV, kV, iV) {
            super(VV, GV, FV, kV), this.data = iV
          }
          getOrGenerate(VV, GV, FV, kV) {
            return this.data.get(VV, GV, FV, kV)
          }
          int16DataAt(VV, GV) {
            var FV, kV, iV;
            return null !== (FV = null === (kV = (iV = this.data).int16DataAt) || void 0 === kV ? void 0 : kV.call(iV, VV, GV)) && void 0 !== FV ? FV : null
          }
        }

        function eV(VV) {
          const GV = VV.high - VV.low;
          return {
            low: VV.low,
            high: VV.high,
            midpoint: (VV.low + VV.high) / 2,
            width: GV,
            halfWidth: GV / 2
          }
        }
        const gV = new Float64Array(2 * yV.t * yV.t);
        class YV {
          constructor(VV, GV, FV, kV) {
            this.UX = GV, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new qV(VV, GV, FV, kV), this.native = GV === yV.t && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, MV.V)(VV) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(VV, GV, FV, kV) {
            for (let iV = 0; iV < kV.numCaveTypes; iV++) {
              const fV = kV.getOrGenerate(VV, FV, iV, lV.c.FloorY),
                KV = kV.getOrGenerate(VV, FV, iV, lV.c.CeilingY);
              if (fV <= GV && GV <= KV) return !0
            }
            return !1
          }
          static addCavesToChunk(VV, GV, FV, kV, iV, KV) {
            const yV = new IV.j(`caveBlocks${GV}|${FV}|${kV}`);
            for (let IV = GV; IV < GV + KV.UX; IV++)
              for (let dV = kV; dV < kV + KV.UX; dV++) {
                const XV = iV.get(IV, dV, lV.g.GroundHeight);
                for (const iV of KV.caveTypePrioritization) {
                  const MV = KV.getOrGenerate(IV, dV, iV, lV.c.FloorY);
                  if (MV === fV.l) continue;
                  const LV = KV.getOrGenerate(IV, dV, iV, lV.c.CeilingY),
                    jV = Math.min(LV + 1, FV + KV.UX, XV + 1),
                    RV = KV.caveTypeToBlockIds[iV];
                  for (let iV = Math.max(MV, FV); iV < jV; iV++) {
                    const lV = "number" === typeof RV ? RV : RV.sample(yV);
                    VV.set(IV - GV, iV - FV, dV - kV, lV)
                  }
                }
              }
          }
          getCaveHeightmapVals(VV, GV, FV) {
            const iV = null === this.native ? null : YV.nativeChunk(this.native, VV, GV, FV);
            if (null !== iV) return this.getCaveHeightmapValsFromInner(VV, GV, FV, iV);
            const fV = new oV(this.caveMetadataForChunkCache, FV, this.UX),
              {
                numCaveTypes: KV,
                caveTypeToBlockId: yV,
                caveTypePrioritization: IV
              } = this.caveMetadataForChunkCache,
              dV = kV.d.create(this.UX, [VV, GV], KV, lV.c.NumFields, fV);
            return new jV(KV, yV, IV, this.UX, dV)
          }
          getCaveHeightmapValsFromInner(VV, GV, FV, iV) {
            const fV = new oV(this.caveMetadataForChunkCache, FV, this.UX),
              {
                numCaveTypes: KV,
                caveTypeToBlockId: yV,
                caveTypePrioritization: IV
              } = this.caveMetadataForChunkCache,
              dV = null === this.native ? fV : new wV(this.native, FV, fV),
              XV = kV.d.fromInner(iV, this.UX, [VV, GV], KV, lV.c.NumFields, dV);
            return new jV(KV, yV, IV, this.UX, XV)
          }
          static nativeChunk(VV, GV, FV, kV) {
            const iV = gV,
              fV = yV.t * yV.t;
            let KV = 0;
            for (let IV = GV; IV < GV + yV.t; IV++)
              for (let VV = FV; VV < FV + yV.t; VV++) iV[KV] = kV.getOrGenerate(IV, VV, lV.g.GroundHeight), iV[fV + KV] = kV.getOrGenerate(IV, VV, lV.g.CavesAllowedBelowY), KV++;
            return VV.chunk(GV, FV, iV)
          }
        }
        class wV {
          constructor(VV, GV, FV) {
            this.native = VV, this.heightmapVals = GV, this.js = FV
          }
          generateAndSet(VV, GV, FV) {
            const kV = this.heightmapVals.getOrGenerate(VV, GV, lV.g.GroundHeight),
              iV = this.heightmapVals.getOrGenerate(VV, GV, lV.g.CavesAllowedBelowY),
              fV = this.native.column(VV, GV, kV, iV);
            if (null !== fV)
              for (let KV = 0; KV < 16; KV++) FV.set(VV, GV, KV, lV.c.FloorY, fV[2 * KV]), FV.set(VV, GV, KV, lV.c.CeilingY, fV[2 * KV + 1]);
            else this.js.generateAndSet(VV, GV, FV)
          }
        }
        class oV {
          constructor(VV, GV, FV) {
            if (this.caveMetadataForChunkCache = VV, this.heightmapVals = GV, this.caveGeneratorsPerChunk = [], FV !== yV.t) throw new Error(`Cave generation is not supported for chunk sizes other than ${yV.t}`)
          }
          generateAndSet(VV, GV, FV) {
            const kV = (0, yV.N)(VV),
              iV = (0, yV.N)(GV);
            this.getOrCreateCaveGeneratorForChunk(kV, iV).generateAndSet(VV, GV, FV)
          }
          getOrCreateCaveGeneratorForChunk(VV, GV) {
            return void 0 === this.caveGeneratorsPerChunk[VV] && (this.caveGeneratorsPerChunk[VV] = []), void 0 === this.caveGeneratorsPerChunk[VV][GV] && (this.caveGeneratorsPerChunk[VV][GV] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(VV, GV, this.heightmapVals)), this.caveGeneratorsPerChunk[VV][GV]
          }
        }
        class OV {
          constructor(VV, GV, FV, kV, iV, lV) {
            this.heightmapVals = VV, this.spaghettiCaveMetadataForChunk = GV, this.pitCaveMetadataForChunk = FV, this.ravineCaveMetadataForChunk = kV, this.sphereCaveMetadataForChunk = iV, this.numCaveTypes = lV
          }
          generateAndSet(VV, GV, FV) {
            this.setDefaultCaves(VV, GV, FV), this.generateAndSetSpaghettiCaves(VV, GV, FV), this.generateAndSetPitCaves(VV, GV, FV), this.generateAndSetRavineCaves(VV, GV, FV), this.generateAndSetSphereCaves(VV, GV, FV), this.removeCavesNearWater(VV, GV, FV)
          }
          setDefaultCaves(VV, GV, FV) {
            for (let kV = 0; kV < this.numCaveTypes; kV++) FV.set(VV, GV, kV, lV.c.FloorY, fV.l), FV.set(VV, GV, kV, lV.c.CeilingY, fV.l)
          }
          generateAndSetSpaghettiCaves(VV, GV, FV) {
            for (const kV of this.spaghettiCaveMetadataForChunk) {
              const iV = kV.caveEdgeNoiseGenerator.getOctaves(VV, GV);
              if (iV >= OV.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const KV = kV.caveHeightNoiseGenerator.getOctaves(VV, GV);
              if (KV === fV.b) continue;
              if (!(kV.caveHeightThreshold.low < KV && KV < kV.caveHeightThreshold.high)) continue;
              let yV;
              {
                let VV = 1 - Math.abs(KV - kV.caveHeightThreshold.midpoint) / kV.caveHeightThreshold.halfWidth;
                VV = Math.min(kV.caveHeightPercentageUpperBound, VV), yV = kV.caveHeightMax * VV
              }
              iV > 0 && (yV *= (OV.SPAGHETTI_CAVE_EDGE_CUTOFF - iV) / OV.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const IV = kV.caveXZPerturbNoiseGenerator.getOctaves(VV, GV),
                dV = kV.caveXZPerturbNoiseGenerator.getOctaves(VV + 980, GV - 370),
                XV = kV.caveYPerturbNoiseGenerator.getOctaves(VV + IV, GV + dV),
                MV = Math.floor(kV.caveCentreY + XV - yV);
              let LV = Math.floor(kV.caveCentreY + XV + yV);
              LV + 1 === this.heightmapVals.getOrGenerate(VV, GV, lV.g.GroundHeight) && LV++, FV.set(VV, GV, kV.caveType, lV.c.FloorY, MV), FV.set(VV, GV, kV.caveType, lV.c.CeilingY, LV)
            }
          }
          generateAndSetPitCaves(VV, GV, FV) {
            for (const kV of this.pitCaveMetadataForChunk) {
              const iV = kV.pitMinX,
                fV = kV.pitMaxX,
                KV = kV.pitMinZ,
                yV = kV.pitMaxZ;
              if (VV < kV.reachMinX || VV > kV.reachMaxX || GV < kV.reachMinZ || GV > kV.reachMaxZ) continue;
              const IV = VV + kV.pitXZPerturbNoiseGenerator.getOctaves(VV, GV),
                dV = GV + kV.pitXZPerturbNoiseGenerator.getOctaves(VV + 430, GV - 330);
              if (IV < iV || IV > fV || dV < KV || dV > yV) continue;
              const XV = null === kV.pitHeightPerturbNoiseGenerator,
                MV = kV.pitFloorYPerturbNoiseGenerator.getOctaves(VV, GV),
                LV = XV ? 0 : kV.pitHeightPerturbNoiseGenerator.getOctaves(VV, GV);
              let jV = kV.pitFloorY + MV,
                RV = kV.pitFloorY + kV.pitHeight + LV;
              const eV = 4,
                gV = Math.min(IV - iV, fV - IV),
                YV = Math.min(dV - KV, yV - dV),
                wV = Math.min(gV, YV);
              if (wV < eV) {
                const FV = 1 - wV / eV;
                jV += (5 + kV.pitMidpointYPerturbNoiseGenerator.getOctaves(VV, GV)) * FV, XV || (RV -= (RV - jV) * FV)
              }
              jV = Math.floor(jV), RV = Math.floor(RV), (XV || RV + 1 === this.heightmapVals.getOrGenerate(VV, GV, lV.g.GroundHeight)) && RV++;
              let oV = kV.caveType;
              null !== kV.wallType && (gV <= .9 || YV <= .9) ? oV = kV.wallType : kV.pitCeilingThickness > 0 && (RV -= kV.pitCeilingThickness, FV.set(VV, GV, kV.ceilingType, lV.c.FloorY, RV), FV.set(VV, GV, kV.ceilingType, lV.c.CeilingY, RV + kV.pitCeilingThickness)), FV.set(VV, GV, oV, lV.c.FloorY, jV), FV.set(VV, GV, oV, lV.c.CeilingY, RV)
            }
          }
          generateAndSetRavineCaves(VV, GV, FV) {
            for (const iV of this.ravineCaveMetadataForChunk) {
              const fV = iV.ravineCentre,
                KV = iV.ravineWidth,
                yV = iV.ravineLength,
                IV = VV - fV[0],
                dV = GV - fV[1];
              if (IV * IV + dV * dV > iV.reachDistanceSquared) continue;
              if (Math.abs(IV * iV.axisNormalX + dV * iV.axisNormalZ) > iV.reachFromAxis) continue;
              const XV = VV + iV.ravineXZPerturbNoiseGenerator.getOctaves(VV, GV),
                MV = GV + iV.ravineXZPerturbNoiseGenerator.getOctaves(VV + 430, GV - 330),
                LV = (0, kV.A)(fV, XV, MV);
              if (LV > yV) continue;
              const jV = [XV, MV],
                RV = fV,
                eV = [fV[0] + iV.ravineDirection[0], fV[1] + iV.ravineDirection[1]],
                gV = (0, kV.r)(jV, RV, eV),
                YV = KV * (1 - LV / yV);
              if (gV > YV) continue;
              const wV = iV.ravineYPerturbNoiseGenerator.getOctaves(VV, GV);
              let oV = iV.ravineFloorY + wV,
                OV = iV.ravineFloorY + iV.ravineHeight + wV;
              const tV = 3,
                qV = YV - gV;
              if (qV < tV) {
                const VV = 1 - qV / tV;
                oV += iV.ravineHeight * VV
              }
              oV = Math.floor(oV), OV = Math.floor(OV), OV + 1 === this.heightmapVals.getOrGenerate(VV, GV, lV.g.GroundHeight) && OV++, FV.set(VV, GV, iV.caveType, lV.c.FloorY, oV), FV.set(VV, GV, iV.caveType, lV.c.CeilingY, OV)
            }
          }
          generateAndSetSphereCaves(VV, GV, FV) {
            for (const kV of this.sphereCaveMetadataForChunk) {
              const iV = VV - kV.sphereCentreX,
                fV = GV - kV.sphereCentreZ;
              if (iV * iV + fV * fV > kV.reachDistanceSquared) continue;
              const KV = VV + kV.sphereXZPerturbNoiseGenerator.getOctaves(VV, GV),
                yV = GV + kV.sphereXZPerturbNoiseGenerator.getOctaves(VV + 430, GV - 330),
                IV = kV.sphereCentreX - KV,
                dV = kV.sphereCentreZ - yV,
                XV = IV * IV + dV * dV;
              if (XV > kV.sphereRadiusSquared) continue;
              const MV = Math.sqrt(kV.sphereRadiusSquared - XV),
                LV = Math.floor(kV.sphereCentreY - MV);
              let jV = Math.floor(kV.sphereCentreY + MV);
              jV + 1 === this.heightmapVals.getOrGenerate(VV, GV, lV.g.GroundHeight) && jV++, FV.set(VV, GV, kV.caveType, lV.c.FloorY, LV), FV.set(VV, GV, kV.caveType, lV.c.CeilingY, jV)
            }
          }
          removeCavesNearWater(VV, GV, FV) {
            const kV = this.heightmapVals.getOrGenerate(VV, GV, lV.g.CavesAllowedBelowY);
            if (kV !== fV.i)
              for (let iV = 0; iV < this.numCaveTypes; iV++) {
                if (FV.get(VV, GV, iV, lV.c.CeilingY) <= kV) continue;
                FV.get(VV, GV, iV, lV.c.FloorY) <= kV ? FV.set(VV, GV, iV, lV.c.CeilingY, kV) : (FV.set(VV, GV, iV, lV.c.FloorY, fV.l), FV.set(VV, GV, iV, lV.c.CeilingY, fV.l))
              }
          }
        }
        OV.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const tV = new XV.d("cave chunk metadata", 100, 6e4);
        class qV {
          constructor(VV, GV, FV, lV) {
            this.seed = VV, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = tV.partition();
            let fV = 0;
            const KV = [],
              XV = [];
            {
              const {
                spaghettiCaveMetadata: GV,
                nextCaveType: FV
              } = function(VV, GV) {
                const FV = {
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
                  iV = [...[{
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
                  }].map((VV => ({
                    ...FV,
                    ...VV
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
                  lV = [];
                for (let fV = 0; fV < iV.length; fV++) {
                  const FV = iV[fV];
                  let KV = 0;
                  for (const VV of FV.caveYPerturbNoiseParams) KV += VV.amplitude;
                  for (let iV = 0; iV < FV.count; iV++) lV.push({
                    caveType: GV++,
                    caveEdgeNoiseGenerator: new kV.j(FV.caveEdgeNoiseParams, `${VV}CaveCutoff${fV}${iV}`),
                    caveHeightNoiseGenerator: new kV.m(FV.caveHeightNoiseParams, FV.caveHeightNoiseThresholdParams, `${VV}Cave${fV}${iV}`),
                    caveHeightThreshold: eV(FV.caveHeightNoiseThresholdParams),
                    caveHeightMax: FV.caveHeightMax,
                    caveHeightPercentageUpperBound: FV.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new kV.j(FV.caveXZPerturbNoiseParams, `${VV}CaveHeightPerturb${fV}${iV}`),
                    caveYPerturbNoiseGenerator: new kV.j(FV.caveYPerturbNoiseParams, `${VV}CaveHeightNoise${fV}${iV}`),
                    caveCentreY: FV.caveCentreYMin + KV
                  })
                }
                return {
                  spaghettiCaveMetadata: lV,
                  nextCaveType: GV
                }
              }(VV, fV);
              this.spaghettiCaveMetadata = GV, fV = FV
            } {
              const {
                pitCaveMetadata: MV,
                nextCaveType: LV
              } = function(VV, GV, FV, lV, fV, KV, XV) {
                const MV = [{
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
                    fillBlockId: (0, yV.B)(lV, FV),
                    wallBlockIds: new IV.g([{
                      value: FV.Stone.id,
                      weight: 3
                    }, {
                      value: FV["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: FV.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  LV = [];
                for (const yV of MV) {
                  let FV = 0;
                  for (const VV of yV.pitXZPerturbNoiseParams) FV += VV.amplitude;
                  for (let lV = 0; lV < yV.count; lV++) {
                    const lV = LV.length,
                      MV = new kV.j(yV.pitXZPerturbNoiseParams, `${VV}DistPitPerturb${lV}`),
                      jV = `${VV}PitGen${lV}`,
                      RV = new iV.c("cavePit", yV.numChunksBetweenPits, !0, !1, jV, 100, GV),
                      eV = new dV(GV, RV, yV.pitMaxWidth + 2 * FV, jV);
                    console.assert(eV.chunkSearchRadius <= yV.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${eV.chunkSearchRadius} ${yV.numChunksBetweenPits/2}`);
                    const gV = new IV.k(yV.pitMinWidth, yV.pitMaxWidth),
                      YV = new IV.k(yV.pitMinFloorY, yV.pitMaxFloorY),
                      wV = new IV.k(yV.pitMinHeight, yV.pitMaxHeight),
                      oV = new kV.j(yV.pitFloorYPerturbNoiseParams, `${VV}yPitPerturb${lV}`);
                    let OV = null;
                    null !== yV.pitHeightPerturbNoiseParams && (OV = new kV.j(yV.pitHeightPerturbNoiseParams, `${VV}heightPitPerturb${lV}`));
                    const tV = new kV.j(yV.pitMidpointNoiseParams, `${VV}edgesPitPerturb${lV}`),
                      qV = fV++;
                    KV[qV] = yV.fillBlockId;
                    let AV = null;
                    null !== yV.wallBlockIds && (AV = fV++, KV[AV] = yV.wallBlockIds);
                    let TV = null,
                      cV = null;
                    null !== yV.ceilingParams && (TV = fV++, cV = new IV.k(yV.ceilingParams.minThickness, yV.ceilingParams.maxThickness), KV[TV] = yV.ceilingParams.blockIds), void 0 !== yV.priority && (XV[qV] = yV.priority, null !== AV && (XV[AV] = yV.priority), null !== TV && (XV[TV] = yV.priority)), LV.push({
                      caveType: qV,
                      wallType: AV,
                      ceilingType: TV,
                      pitCeilingThicknessDistribution: cV,
                      pitPointGenerator: eV,
                      pitXZPerturbNoiseGenerator: MV,
                      pitWidthDistribution: gV,
                      pitLengthDistribution: gV,
                      pitFloorYDistribution: YV,
                      pitHeightDistribution: wV,
                      pitFloorYPerturbNoiseGenerator: oV,
                      pitHeightPerturbNoiseGenerator: OV,
                      pitMidpointYPerturbNoiseGenerator: tV
                    })
                  }
                }
                return {
                  pitCaveMetadata: LV,
                  nextCaveType: fV
                }
              }(VV, GV, FV, lV, fV, KV, XV);
              this.pitCaveMetadata = MV, fV = LV
            } {
              const {
                ravineCaveMetadata: FV,
                nextCaveType: lV
              } = function(VV, GV, FV) {
                const lV = {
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
                  fV = [];
                for (let KV = 0; KV < lV.count; KV++) {
                  const yV = lV,
                    XV = new kV.j(yV.ravineXZPerturbNoiseParams, `${VV}DistRavPerturb${KV}`);
                  let MV = 0;
                  for (const VV of yV.ravineXZPerturbNoiseParams) MV += VV.amplitude;
                  const LV = new kV.j(yV.ravineYPerturbNoiseParams, `${VV}yRavinePerturb${KV}`),
                    jV = `${VV}RavineGen${KV}`,
                    RV = new iV.c("caveRav", yV.numChunksBetweenRavines, !0, !1, jV, 100, GV),
                    eV = new dV(GV, RV, Math.max(yV.ravineMaxLength, yV.ravineMaxWidth) + 2 * MV, jV);
                  console.assert(eV.chunkSearchRadius <= yV.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${eV.chunkSearchRadius} ${yV.numChunksBetweenRavines/2}`);
                  const gV = new IV.k(yV.ravineMinWidth, yV.ravineMaxWidth),
                    YV = new IV.k(yV.ravineMinLength, yV.ravineMaxLength),
                    wV = new IV.k(yV.ravineMinFloorY, yV.ravineMaxFloorY, !0),
                    oV = new IV.k(yV.ravineMinHeight, yV.ravineMaxHeight),
                    OV = new IV.m(-1, 1);
                  fV.push({
                    caveType: FV++,
                    ravinePointGenerator: eV,
                    ravineXZPerturbNoiseGenerator: XV,
                    ravineYPerturbNoiseGenerator: LV,
                    ravineWidthDistribution: gV,
                    ravineLengthDistribution: YV,
                    ravineFloorYDistribution: wV,
                    ravineHeightDistribution: oV,
                    ravineXZDirectionDistribution: OV
                  })
                }
                return {
                  ravineCaveMetadata: fV,
                  nextCaveType: FV
                }
              }(VV, GV, fV);
              this.ravineCaveMetadata = FV, fV = lV
            } {
              const {
                sphereCaveMetadata: FV,
                nextCaveType: lV
              } = function(VV, GV, FV) {
                const lV = {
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
                  fV = [];
                for (let KV = 0; KV < lV.count; KV++) {
                  const yV = lV,
                    XV = new kV.j(yV.sphereXZPerturbNoiseParams, `${VV}DistSpherePerturb${KV}`);
                  let MV = 0;
                  for (const VV of yV.sphereXZPerturbNoiseParams) MV += VV.amplitude;
                  const LV = `${VV}SphereGen${KV}`,
                    jV = new iV.c("caveSph", yV.numChunksBetweenSpheres, !0, !1, LV, 100, GV),
                    RV = new dV(GV, jV, 2 * (yV.sphereMaxRadius + MV), LV);
                  console.assert(RV.chunkSearchRadius <= yV.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${RV.chunkSearchRadius} ${yV.numChunksBetweenSpheres/2}`);
                  const eV = new IV.k(yV.sphereMinRadius, yV.sphereMaxRadius, !0),
                    gV = new IV.k(yV.sphereMinCentreY, yV.sphereMaxCentreY);
                  fV.push({
                    caveType: FV,
                    spherePointGenerator: RV,
                    sphereXZPerturbNoiseGenerator: XV,
                    sphereRadiusDistribution: eV,
                    sphereCentreYDistribution: gV
                  })
                }
                return {
                  sphereCaveMetadata: fV,
                  nextCaveType: FV
                }
              }(VV, GV, fV);
              this.sphereCaveMetadata = FV, fV = lV
            }
            this.numCaveTypes = fV;
            for (let kV = 0; kV < this.numCaveTypes; kV++) void 0 === KV[kV] && (KV[kV] = 0), void 0 === XV[kV] && (XV[kV] = 0);
            this.caveTypeToBlockId = KV, this.caveTypePrioritization = XV.map(((VV, GV) => ({
              caveType: GV,
              priority: VV
            }))).sort(((VV, GV) => VV.priority - GV.priority)).map((VV => {
              let {
                caveType: GV
              } = VV;
              return GV
            }))
          }
          getOrCreateCaveGeneratorForChunk(VV, GV, FV) {
            const kV = this.getOrBuildCaveMetadataForChunk(VV, GV);
            return new OV(FV, kV.spaghettiCaveMetadataForChunk, kV.pitCaveMetadataForChunk, kV.ravineCaveMetadataForChunk, kV.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(VV, GV) {
            const FV = this.perChunkCache.get(VV, GV);
            if (!(0, yV.E)(FV)) return FV;
            const kV = [(0, yV.r)(VV), (0, yV.r)(GV)],
              iV = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(kV),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(kV),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(kV)
              };
            return this.perChunkCache.set(VV, GV, iV), iV
          }
          buildPitCaveMetadataForChunk(VV) {
            const GV = [];
            for (let iV = 0; iV < this.pitCaveMetadata.length; iV++) {
              const lV = this.pitCaveMetadata[iV],
                fV = lV.pitPointGenerator.getSurroundingFeatures(VV[0], VV[1]);
              for (const VV of fV) {
                var FV, kV;
                const fV = VV[0],
                  KV = VV[1],
                  yV = new IV.j(`pit${fV}|${KV}|${iV}${this.seed}`),
                  dV = lV.pitWidthDistribution.sample(yV) >> 1,
                  XV = lV.pitLengthDistribution.sample(yV) >> 1,
                  MV = fV - dV,
                  LV = fV + dV,
                  jV = KV - XV,
                  RV = KV + XV,
                  eV = lV.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  gV = lV.pitFloorYDistribution.sample(yV),
                  YV = lV.pitHeightDistribution.sample(yV),
                  wV = null !== (FV = null === (kV = lV.pitCeilingThicknessDistribution) || void 0 === kV ? void 0 : kV.sample(yV)) && void 0 !== FV ? FV : 0;
                GV.push({
                  caveType: lV.caveType,
                  wallType: lV.wallType,
                  ceilingType: lV.ceilingType,
                  pitCeilingThickness: wV,
                  pitMinX: MV,
                  pitMaxX: LV,
                  pitMinZ: jV,
                  pitMaxZ: RV,
                  reachMinX: MV - eV,
                  reachMaxX: LV + eV,
                  reachMinZ: jV - eV,
                  reachMaxZ: RV + eV,
                  pitFloorY: gV,
                  pitHeight: YV,
                  pitXZPerturbNoiseGenerator: lV.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: lV.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: lV.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: lV.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return GV
          }
          buildRavineCaveMetadataForChunk(VV) {
            const GV = [];
            for (let FV = 0; FV < this.ravineCaveMetadata.length; FV++) {
              const iV = this.ravineCaveMetadata[FV],
                lV = iV.ravinePointGenerator.getSurroundingFeatures(VV[0], VV[1]);
              for (const VV of lV) {
                const lV = VV[0],
                  fV = VV[1],
                  KV = new IV.j(`rav${lV}|${fV}|${FV}${this.seed}`),
                  yV = iV.ravineWidthDistribution.sample(KV),
                  dV = iV.ravineLengthDistribution.sample(KV),
                  XV = iV.ravineFloorYDistribution.sample(KV),
                  MV = iV.ravineHeightDistribution.sample(KV),
                  LV = [iV.ravineXZDirectionDistribution.sample(KV), iV.ravineXZDirectionDistribution.sample(KV)];
                (0, kV.z)(LV);
                const jV = Math.SQRT2 * iV.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  RV = dV + jV,
                  eV = Math.hypot(LV[0], LV[1]);
                GV.push({
                  caveType: iV.caveType,
                  ravineCentre: VV,
                  ravineWidth: yV,
                  ravineLength: dV,
                  ravineFloorY: XV,
                  ravineHeight: MV,
                  ravineDirection: LV,
                  reachDistanceSquared: RV * RV,
                  axisNormalX: -LV[1] / eV,
                  axisNormalZ: LV[0] / eV,
                  reachFromAxis: Math.max(yV, 0) + jV,
                  ravineXZPerturbNoiseGenerator: iV.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: iV.ravineYPerturbNoiseGenerator
                })
              }
            }
            return GV
          }
          buildSphereCaveMetadataForChunk(VV) {
            const GV = [];
            for (let FV = 0; FV < this.sphereCaveMetadata.length; FV++) {
              const kV = this.sphereCaveMetadata[FV],
                iV = kV.spherePointGenerator.getSurroundingFeatures(VV[0], VV[1]);
              for (const VV of iV) {
                const iV = VV[0],
                  lV = VV[1],
                  fV = new IV.j(`sph${iV}|${lV}|${FV}${this.seed}`),
                  KV = kV.sphereRadiusDistribution.sample(fV),
                  yV = KV * KV,
                  dV = kV.sphereCentreYDistribution.sample(fV),
                  XV = KV + Math.SQRT2 * kV.sphereXZPerturbNoiseGenerator.maxMagnitude();
                GV.push({
                  caveType: kV.caveType,
                  sphereRadiusSquared: yV,
                  sphereCentreX: iV,
                  sphereCentreY: dV,
                  sphereCentreZ: lV,
                  reachDistanceSquared: XV * XV,
                  sphereXZPerturbNoiseGenerator: kV.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return GV
          }
        }
        var AV = FV(439),
          TV = FV(66062);
        class cV {
          constructor(VV) {
            this.suffixMapping = void 0, this.suffixMapping = Object.fromEntries(Object.entries(VV).map((VV => {
              let [GV, FV] = VV;
              const kV = FV.name;
              return void 0 !== pV[kV] ? [GV, kV] : [GV, kV.split(" ").at(-1)]
            })))
          }
          getPossibleEnchantmentsForItem(VV) {
            var GV;
            return null !== (GV = pV[this.suffixMapping[VV]]) && void 0 !== GV ? GV : []
          }
          chooseRandomEnchantmentAttributes(VV, GV, FV, kV) {
            const iV = [...FV],
              lV = {
                enchantments: {},
                enchantmentTier: GV,
                id: kV
              },
              fV = aV[GV];
            for (let yV = 0; yV < fV; yV++) {
              var KV;
              if (0 === iV.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: GV
              } = lV, FV = iV[Math.floor(VV.next() * iV.length)];
              GV[FV] = (null !== (KV = GV[FV]) && void 0 !== KV ? KV : 0) + 1, GV[FV] >= BV && iV.splice(iV.indexOf(FV), 1)
            }
            return lV
          }
        }
        const pV = {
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
          aV = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          BV = 3;
        const mV = [0, 90, 180, 270],
          DV = /^(meta\|rot\d)\|([lrud]+)$/,
          CV = "nesw",
          UV = /^meta\|([nesw]*)\|?(Stacked)?$/,
          JV = ["nx", "px", "ny", "py", "nz", "pz"],
          EV = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          uV = /^meta\|conn\|([a-z_]+)$/;

        function rV(VV, GV, FV) {
          const kV = new Set(VV.split("_").map((VV => {
            const [kV, iV, lV] = EV[JV.indexOf(VV)];
            let [fV, KV] = [kV, lV];
            FV && ([fV, KV] = [KV, fV]);
            for (let FV = 0; FV < GV; FV++)[fV, KV] = [-KV, fV];
            return EV.findIndex((VV => VV[0] === fV && VV[1] === iV && VV[2] === KV))
          })));
          return JV.filter(((VV, GV) => kV.has(GV))).join("_")
        }
        const ZV = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          WV = /(?:^| )Glass Pane$/,
          vV = /^Patterned .+ Glass Pane$/,
          SV = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          PV = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          HV = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function nV(VV) {
          const GV = VV.split("_").filter((VV => !VV.endsWith("y")));
          return 2 !== GV.length ? void 0 : GV[0][0] === GV[1][0] ? "z" : "x"
        }
        const xV = function(VV) {
          const GV = new WeakMap;
          return (FV, kV) => {
            let iV = GV.get(FV);
            return void 0 === iV && (iV = VV(FV, kV), GV.set(FV, iV)), iV
          }
        }((VV => new sV(VV)));
        class sV {
          constructor(VV) {
            this.blockMetadata = VV, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const GV = new Set(Object.keys(VV).map((GV => VV[GV].id)));
            GV.add(0), this.maxBlockId = Math.max(...GV)
          }
          static
          for (VV) {
            return xV(VV)
          }
          getBlockIdMapping(VV, GV) {
            const FV = this.getBlockIdMappingKey(VV, GV);
            let kV = this.blockIdMappings.get(FV);
            return void 0 === kV && mV.includes(VV) && (kV = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, VV, GV), this.blockIdMappings.set(FV, kV)), kV
          }
          turnBlockId(VV, GV, FV) {
            return this.mapBlockId(this.blockMetadata[VV], GV, this.getRotationMapping(GV, FV), FV)
          }
          getBlockIdMappingKey(VV, GV) {
            return `r${VV}|m${Number(GV)}`
          }
          createBlockIdMapping(VV, GV, FV, kV) {
            const iV = new Uint16Array(GV + 1),
              lV = this.getRotationMapping(FV, kV);
            for (const fV in VV) {
              const GV = VV[fV];
              iV[GV.id] = this.mapBlockId(GV, FV, lV, kV)
            }
            return iV
          }
          getRotationMapping(VV, GV) {
            const FV = Math.round(VV / 90),
              kV = new Uint8Array(4);
            for (let iV = 0; iV < 4; iV++) kV[iV] = (4 + iV - FV) % 4;
            if (GV) {
              let VV = kV[0];
              kV[0] = kV[1], kV[1] = VV, VV = kV[2], kV[2] = kV[3], kV[3] = VV
            }
            return kV
          }
          mapBlockId(VV, GV, FV, kV) {
            var iV, lV, fV, KV;
            const {
              blockMetadata: yV
            } = this, IV = Math.round(GV / 90), {
              id: dV,
              meta: XV
            } = VV, {
              rot: MV,
              rootName: LV,
              metaStr: jV
            } = XV;
            let RV;
            const [, eV, gV] = null !== (iV = UV.exec(jV)) && void 0 !== iV ? iV : [], YV = !0 === (null === (lV = yV[LV]) || void 0 === lV ? void 0 : lV.connectedTexture) ? null === (fV = uV.exec(jV)) || void 0 === fV ? void 0 : fV[1] : void 0, wV = !0 === (null === (KV = yV[LV]) || void 0 === KV ? void 0 : KV.connectedTexture) ? ZV.exec(jV) : null;
            if (null !== wV) {
              var oV, OV, tV;
              const [, VV, iV] = wV, lV = `${LV}|${VV}`, fV = yV[LV], KV = null !== (oV = yV[lV]) && void 0 !== oV ? oV : fV.rootMetaDesc === lV ? fV : void 0, XV = void 0 === KV ? void 0 : yV[this.mapBlockId(KV, GV, FV, kV)], MV = null === XV || void 0 === XV ? void 0 : XV.name;
              RV = null !== (OV = null === (tV = yV[`${void 0===MV||MV.includes("|meta|")?MV:`${MV}|meta|rot1`}|conn|${rV(iV,IV,kV)}`]) || void 0 === tV ? void 0 : tV.id) && void 0 !== OV ? OV : dV
            } else if (WV.test(LV)) {
              var qV, AV;
              RV = null !== (qV = null === (AV = yV[function(VV, GV, FV, kV) {
                var iV, lV;
                const fV = VV => (Number(kV) + FV) % 2 === 0 ? VV : "x" === VV ? "z" : "x",
                  [, KV, yV] = null !== (iV = PV.exec(GV)) && void 0 !== iV ? iV : [];
                if (void 0 !== KV) {
                  const GV = rV(KV, FV, kV),
                    iV = null !== yV && void 0 !== yV ? yV : nV(KV),
                    lV = iV && fV(iV);
                  return `${VV}|meta|arms|${GV}${lV===nV(GV)?"":`|${lV}`}`
                }
                const [, IV = "z", dV] = null !== (lV = SV.exec(GV)) && void 0 !== lV ? lV : [], XV = fV(IV);
                if (vV.test(VV)) return "z" === XV ? VV : `${VV}|meta|x`;
                const MV = null !== dV && void 0 !== dV ? dV : HV[IV],
                  LV = "none" === MV ? "" : rV(MV, FV, kV);
                return "z" === XV && LV === HV.z ? VV : `${VV}|meta|${XV}|${""===LV?"none":LV}`
              }(LV, jV, IV, kV)]) || void 0 === AV ? void 0 : AV.id) && void 0 !== qV ? qV : dV
            } else if (void 0 !== YV) {
              var TV, cV;
              RV = null !== (TV = null === (cV = yV[`${LV}|meta|conn|${rV(YV,IV,kV)}`]) || void 0 === cV ? void 0 : cV.id) && void 0 !== TV ? TV : dV
            } else if (void 0 !== eV) {
              var pV, aV;
              RV = null !== (pV = null === (aV = yV[`${LV}|meta|${[CV.split("").filter(((VV,GV)=>eV.split("").some((VV=>{const FV=CV.indexOf(VV);return((kV?3-FV:FV)+IV)%4===GV})))).join(""),gV].filter(Boolean).join("|")}`]) || void 0 === aV ? void 0 : aV.id) && void 0 !== pV ? pV : dV
            } else if (null === MV) RV = dV;
            else {
              var BV, mV, JV;
              const VV = FV[MV - 1] + 1;
              let GV = jV.replace(`rot${MV}`, `rot${VV}`);
              kV && XV.stairsCorner && (GV = GV.replace(/(Left|Right)$/, (VV => "Left" === VV ? "Right" : "Left"))), kV && "Chest" === LV && (GV = GV.replace(/\|(left|right)$/, ((VV, GV) => "left" === GV ? "|right" : "|left"))), kV && "door" === (null === (BV = yV[LV]) || void 0 === BV ? void 0 : BV.model) && (GV = GV.endsWith("|right") ? GV.slice(0, -6) : `${GV}|right`);
              const iV = DV.exec(GV);
              if (kV && null !== iV) {
                const VV = "lrud".split("").filter((VV => iV[2].includes("l" === VV ? "r" : "r" === VV ? "l" : VV)));
                GV = `${iV[1]}|${VV.join("")}`
              }
              const lV = `${LV}|${GV}`;
              if (RV = null !== (mV = null === (JV = yV[lV]) || void 0 === JV ? void 0 : JV.id) && void 0 !== mV ? mV : null, null === RV) {
                const VV = yV[LV];
                RV = VV.rootMetaDesc === lV ? VV.id : dV
              }
            }
            return RV
          }
        }
        var NV = FV(65999),
          zV = FV.n(NV);
        let bV = (VV, GV, FV) => {
            let kV = (2 << Math.log(VV.length - 1) / Math.LN2) - 1,
              iV = -~(1.6 * kV * GV / VV.length);
            return function() {
              let lV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GV,
                fV = "";
              for (;;) {
                let GV = FV(iV),
                  KV = 0 | iV;
                for (; KV--;)
                  if (fV += VV[GV[KV] & kV] || "", fV.length === lV) return fV
              }
            }
          },
          hV = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var QV = FV(66045),
          VG = FV(66073),
          GG = FV(66136),
          FG = FV(66021);
        let kG = null;
        class iG {
          constructor(VV, GV, FV, lV, fV, KV, yV, IV) {
            this.biomeSelector = VV, this.noWaterHeightmapGenerator = GV, this.hydrology = FV, this.lakeRadiusNoiseModifier = lV, this.seed = fV, this.needOutsideWaterDist = yV, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, kG || (kG = new XV.d("scattered lakes", IV ? 4e3 : 500, 6e4)), this.lakes = kG.partition(), this.pointGenerator = new iV.c("oasisLake", this.distApart, !1, !0, `${fV}oasisLake`, 6, KV), this.lakeRadiusNoiseAmplitude = (0, kV.u)(lV)
          }
          getWaterGenInfo(VV, GV, FV) {
            const iV = this.maxRadius + FV,
              lV = iV * iV;
            let fV, KV = null,
              yV = 0,
              IV = 0,
              dV = 1e4;
            for (const XV of this.pointGenerator.getPointsAroundPoint(VV, GV)) {
              if ((0, kV.C)(XV, VV, GV) > lV) continue;
              const FV = this.getLakeAtOrigin(XV);
              if (null === FV) continue;
              void 0 === fV && (fV = this.lakeRadiusNoiseModifier.getOctaves(VV, GV) + this.lakeRadiusNoiseAmplitude);
              const iV = (0, kV.A)(FV.origin, VV, GV),
                MV = fV * (FV.radius / this.maxRadius),
                LV = FV.radius - MV,
                jV = iV - LV;
              jV >= dV || (dV = jV, KV = FV, yV = iV, IV = LV)
            }
            return null === KV ? null : {
              distFromWater: yV,
              waterRadius: IV,
              waterHeight: KV.waterHeight,
              waterbedHeight: KV.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(VV) {
            const GV = this.lakes.get(VV[0], VV[1]);
            if (!(0, yV.E)(GV)) return GV.lake;
            const FV = this.buildLake(VV);
            return this.lakes.set(VV[0], VV[1], {
              lake: FV
            }), FV
          }
          buildLake(VV) {
            const GV = this.biomeSelector.generate(VV[0], VV[1]);
            if (!GV[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: FV,
              maxRadius: kV,
              minGapFromHydrologyWater: iV
            } = this, lV = new IV.j(`${VV[0]}|${VV[1]}${this.seed}oasisLake`), fV = this.hydrology.getHydrologyWaterGenInfo(VV[0], VV[1]), KV = Math.floor(fV.distFromWater - fV.waterRadius - iV);
            if (KV < FV) return null;
            const yV = Math.min(FV + Math.floor(lV.next() * (kV - FV + 1)), KV),
              dV = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(VV[0], VV[1], GV) - 7);
            return {
              origin: [VV[0], VV[1]],
              radius: yV,
              waterHeight: dV,
              bedHeight: Math.floor(dV - (4 + .35 * yV))
            }
          }
        }
        class lG {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let fG = null;
        class KG {
          constructor(VV, GV, FV, iV, lV, fV, KV, yV) {
            this.biomeSelector = VV, this.noWaterHeightmapGenerator = GV, this.needOutsideWaterBodyDist = fV, this.JF = yV, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, fG || (fG = new XV.d("water cells", KV ? 800 : 60, 6e4)), this.waterBodyInfos = fG.partition();
            const IV = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + fV + lV;
            this.cellCenterMaxOffset = this.gridSize / 2 - IV, this.seed = FV, this.lakeRadiusNoiseModifier = new kV.j([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${FV}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, kV.u)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new iG(VV, GV, this, this.lakeRadiusNoiseModifier, FV, iV, fV, KV)
          }
          getInfoNeededForWaterGen(VV, GV) {
            let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.JF) return IG(this.needOutsideWaterBodyDist);
            const kV = this.getHydrologyWaterGenInfo(VV, GV);
            if (!FV) return kV;
            const iV = this.scatteredLakes.getWaterGenInfo(VV, GV, this.needOutsideWaterBodyDist);
            return null === iV || yG(kV) <= yG(iV) ? kV : iV
          }
          columnMayHaveScatteredLakes(VV, GV, FV) {
            for (const {
                biome: kV
              }
              of VV)
              if (kV.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(GV, FV)
          }
          getDistToScatteredLakeEdge(VV, GV, FV) {
            const kV = this.scatteredLakes.getWaterGenInfo(VV, GV, FV);
            return null === kV ? 1e4 : yG(kV)
          }
          getHydrologyWaterGenInfo(VV, GV) {
            const FV = [VV, GV],
              iV = this.getWaterInfo(VV, GV, !0);
            let lV = 1e4,
              fV = 0,
              KV = 0,
              yV = 0,
              IV = 0,
              dV = 0,
              XV = 0;
            if (iV.downhill) {
              const {
                By: VV,
                fracAlong: GV,
                lineSegmentLength: MV
              } = (0, kV.s)(FV, iV.origin, iV.downhill.origin);
              fV = Math.floor(VV);
              let LV = iV.incomingFlux;
              if (LV += GV * iV.selfFlux, yV = Math.min(1, LV / this.maxRiverSettings.atFlux), KV = Math.max(1, Math.ceil(yV * this.maxRiverSettings.width)), lV = fV - KV / 2, dV = iV.originNoWaterHeight + -3, iV.downhill.lakeInfo.hasLake) {
                XV = iV.downhill.lakeInfo.lakeWaterHeight;
                const VV = MV - iV.downhill.lakeInfo.lakeRadius,
                  FV = MV * GV;
                IV = Math.min(1, FV / VV)
              } else XV = iV.downhill.originNoWaterHeight + -3, IV = GV
            }
            for (const MV of iV.uphills) {
              const {
                By: VV,
                fracAlong: GV,
                lineSegmentLength: LV
              } = (0, kV.s)(FV, MV.origin, iV.origin), jV = Math.floor(VV);
              let RV = MV.incomingFlux;
              RV += GV * MV.selfFlux;
              const eV = Math.min(1, RV / this.maxRiverSettings.atFlux),
                gV = Math.max(1, Math.ceil(eV * this.maxRiverSettings.width)),
                YV = jV - gV / 2;
              if (YV < lV)
                if (lV = YV, fV = jV, yV = eV, KV = gV, dV = MV.originNoWaterHeight + -3, iV.lakeInfo.hasLake) {
                  XV = iV.lakeInfo.lakeWaterHeight;
                  const VV = LV - iV.lakeInfo.lakeRadius,
                    FV = LV * GV;
                  IV = Math.min(1, FV / VV)
                } else XV = iV.originNoWaterHeight + -3, IV = GV
            }
            if (1e4 !== lV) {
              let FV = 1e4,
                MV = 0;
              if (iV.lakeInfo.hasLake) {
                const lV = iV.lakeInfo;
                let fV = this.lakeRadiusNoiseModifier.getOctaves(VV, GV);
                fV += this.lakeRadiusNoiseAmplitude;
                fV *= lV.lakeRadius / this.lakeSettings.maxRadius, MV = lV.lakeRadius - fV, FV = (0, kV.A)(iV.origin, VV, GV) - MV
              }
              const LV = Math.floor(XV + (dV - XV) * (1 - IV)),
                jV = LV - (Math.ceil(10 * yV) + 2);
              if (lV < FV) {
                return {
                  distFromWater: fV,
                  waterRadius: (KV + this.widthOffset) / 2,
                  waterHeight: LV,
                  waterbedHeight: jV,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const FV = (0, kV.A)(iV.origin, VV, GV),
                  lV = iV.lakeInfo;
                return {
                  distFromWater: FV,
                  waterRadius: MV,
                  waterHeight: lV.lakeWaterHeight,
                  waterbedHeight: lV.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return IG(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(VV, GV, FV) {
            const kV = Math.floor(VV / this.gridSize),
              iV = Math.floor(GV / this.gridSize),
              lV = this.getCellInfo(kV, iV);
            if (lV.uphills || this.fillInUphillInfo(kV, iV, lV), lV.downhill || lV.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(lV), lV.lakeInfo.lakeCreationHasBeenAttempted = !0), FV && lV.downhill) {
              const VV = this.getWaterInfo(lV.downhill.origin[0], lV.downhill.origin[1], !1);
              lV.downhill.lakeInfo = VV.lakeInfo
            }
            return lV
          }
          getCellInfo(VV, GV) {
            if (VV === this.lastReadInfo.cellX && GV === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const FV = this.waterBodyInfos.get(VV, GV);
            if (!(0, yV.E)(FV)) return this.lastReadInfo.cellX = VV, this.lastReadInfo.cellZ = GV, this.lastReadInfo.info = FV, FV;
            const kV = this.getCellOrigin(VV, GV),
              iV = this.biomeSelector.generate(kV[0], kV[1]),
              lV = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(kV[0], kV[1], iV),
              fV = {
                origin: kV,
                originNoWaterHeight: lV,
                downhill: this.getDownhillFromCell(VV, GV, lV),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(kV[0], kV[1]),
                lakeInfo: new lG
              };
            return this.lastReadInfo.cellX = VV, this.lastReadInfo.cellZ = GV, this.lastReadInfo.info = fV, this.waterBodyInfos.set(VV, GV, fV), fV
          }
          fillInUphillInfo(VV, GV, FV) {
            const kV = this.getUphillsFromCell(VV, GV);
            let iV = 0;
            for (const {
                incomingFlux: lV,
                selfFlux: fV
              }
              of kV) iV += lV + fV;
            FV.uphills = kV, FV.incomingFlux = iV
          }
          getUphillsFromCell(VV, GV) {
            const FV = [];
            for (let lV = -1; lV <= 1; lV++)
              for (let fV = -1; fV <= 1; fV++) {
                var kV, iV;
                const KV = VV + lV,
                  yV = GV + fV,
                  IV = Math.abs(lV) + Math.abs(fV);
                if (2 === IV || 0 === IV) continue;
                const dV = this.getCellInfo(KV, yV);
                (null === (kV = dV.downhill) || void 0 === kV ? void 0 : kV.cell[0]) === VV && (null === (iV = dV.downhill) || void 0 === iV ? void 0 : iV.cell[1]) === GV && (dV.uphills || this.fillInUphillInfo(KV, yV, dV), FV.push({
                  incomingFlux: dV.incomingFlux,
                  selfFlux: dV.selfFlux,
                  origin: dV.origin,
                  originNoWaterHeight: dV.originNoWaterHeight
                }))
              }
            return FV
          }
          getDownhillFromCell(VV, GV, FV) {
            const kV = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new lG
            };
            let iV = -1;
            for (let lV = -1; lV <= 1; lV++)
              for (let fV = -1; fV <= 1; fV++) {
                const KV = VV + lV,
                  yV = GV + fV,
                  IV = Math.abs(lV) + Math.abs(fV);
                if (2 === IV || 0 === IV) continue;
                const dV = this.getCellOrigin(KV, yV),
                  XV = this.biomeSelector.generate(dV[0], dV[1]),
                  MV = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(dV[0], dV[1], XV),
                  LV = FV - MV;
                LV > 0 && LV > iV && (iV = LV, kV.cell[0] = KV, kV.cell[1] = yV, kV.origin = dV, kV.originNoWaterHeight = MV)
              }
            return -1 !== iV ? kV : null
          }
          getCellOrigin(VV, GV) {
            const FV = VV * this.gridSize + this.gridSize / 2,
              kV = GV * this.gridSize + this.gridSize / 2,
              iV = new IV.j(`${VV}${GV}${this.seed}riverCell`);
            return [FV + Math.floor(iV.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), kV + Math.floor(iV.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(VV) {
            const GV = VV.lakeInfo,
              FV = VV.incomingFlux + VV.selfFlux;
            if (FV < this.lakeSettings.noLakeFluxCutoff) return;
            GV.hasLake = !0;
            const kV = FV / this.lakeSettings.maxRadiusAtFlux,
              iV = this.lakeSettings.minRadius + Math.ceil(kV * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            GV.lakeRadius = iV, GV.lakeWaterHeight = Math.floor(VV.originNoWaterHeight - 7);
            const lV = 4 + .35 * iV;
            GV.lakeBedHeight = Math.floor(GV.lakeWaterHeight - lV)
          }
          getRainfall(VV, GV) {
            return 100
          }
        }

        function yG(VV) {
          let {
            distFromWater: GV,
            waterRadius: FV
          } = VV;
          return GV - FV
        }

        function IG(VV) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: VV
          }
        }

        function dG(VV) {
          return "number" === typeof VV ? VV : null
        }

        function XG(VV) {
          for (const GV in VV)
            if (null === dG(VV[GV])) return null;
          return VV
        }

        function MG(VV) {
          if (!(VV instanceof kV.j) || VV.getOctaves !== kV.j.prototype.getOctaves) return null;
          const GV = [],
            FV = [],
            iV = [],
            lV = VV.customOctaves;
          for (let kV = 0; kV < lV.length; kV++) {
            const fV = dG(lV[kV].amplitude),
              KV = dG(lV[kV].frequency);
            if (null === fV || null === KV) return null;
            GV.push(`${VV.seed}${kV}`), FV.push(fV), iV.push(KV)
          }
          return {
            seeds: GV,
            amplitudes: FV,
            frequencies: iV
          }
        }

        function LG(VV) {
          if (VV.constructor !== iV.c || VV.useJitteredGrid || null !== VV.variableDensitySettings || !VV.useKthClosestPoint || "string" !== typeof VV.seed) return null;
          const GV = dG(VV.gridSize - (VV.customCellGap || VV.minDist)),
            FV = dG(VV.gridSize),
            kV = dG(VV.minDist);
          return null === GV || null === FV || null === kV ? null : {
            seed: VV.seed,
            gridSize: FV,
            minDistance: kV,
            shapeSize: GV
          }
        }

        function jG(VV) {
          if (VV.carveGround !== VG.j.prototype.carveGround) return null;
          let GV = null;
          if (VV.getHeightmapVal === VG.j.prototype.getHeightmapVal) {
            const FV = MG(VV._heightmapSimplex);
            GV = null === FV ? null : {
              kind: "octaves",
              octaves: FV
            }
          } else if (VV instanceof VG.ab && VV.getHeightmapVal === VG.ab.prototype.getHeightmapVal) {
            const FV = dG(VV.ridgedNoiseAmplitude),
              kV = MG(VV.ridgedNoiseOctave1),
              iV = MG(VV.ridgedNoiseOctave2),
              lV = MG(VV.nonRidgedNoise);
            null !== FV && null !== kV && null !== iV && null !== lV && (GV = {
              kind: "snowyMountains",
              ridgedAmplitude: FV,
              ridged1: kV,
              ridged2: iV,
              nonRidged: lV
            })
          }
          const FV = dG(VV.offsettedHeight),
            kV = dG(VV.minDistanceFromOrigin),
            iV = dG(VV.waterKept);
          return null === GV || null === FV || null === kV || null === iV ? null : {
            height: GV,
            offsettedHeight: FV,
            hasScatteredLakes: Boolean(VV.hasScatteredLakes),
            minDistanceFromOrigin: kV,
            waterKept: iV
          }
        }

        function RG(VV) {
          const {
            biomeSelector: GV,
            noWaterHeightmapGenerator: FV,
            waterBodyGenerator: kV
          } = VV;
          if (32 !== VV.UX || GV.constructor !== GG.d || 32 !== GV.UX || FV.getNoWaterHeightmapVal !== FG.i.prototype.getNoWaterHeightmapVal || "string" !== typeof GV.seed) return null;
          const iV = [],
            lV = [],
            fV = [],
            KV = GV.QF;
          for (let eV = 0; eV < KV.length; eV++) {
            const {
              biome: VV,
              altBiome: FV,
              kk: kV,
              stoneFrequencies: yV
            } = KV[eV];
            let IV = iV.indexOf(VV);
            if (-1 === IV) {
              const GV = jG(VV);
              if (null === GV) return null;
              IV = iV.length, iV.push(VV), lV.push(GV)
            }
            let dV = -1;
            if (null !== FV && (dV = KV.findIndex((VV => VV.biome === FV)), -1 === dV)) return null;
            const XV = dG(GV.biomeFrequencies[eV]),
              MV = dG(KV[eV].stonesTotalFrequency),
              LV = kV.map((VV => {
                let {
                  stoneId: GV
                } = VV;
                return dG(GV)
              })),
              jV = yV.map(dG);
            if (null === XV || null === MV || LV.length !== jV.length || [...LV, ...jV].some((VV => null === VV))) return null;
            fV.push({
              biome: IV,
              frequency: XV,
              altEntry: dV,
              stoneIds: LV,
              stoneFrequencies: jV,
              stonesTotalFrequency: MV
            })
          }
          const yV = LG(GV.biomePointGen),
            IV = MG(GV.biomeOffsetSimplex),
            dV = MG(FV.globalHeightmap),
            XV = MG(VV.heightmapPerturb),
            MV = function(VV) {
              const GV = MG(VV.lakeRadiusNoiseModifier),
                FV = XG({
                  gridSize: VV.gridSize,
                  cellCenterMaxOffset: VV.cellCenterMaxOffset,
                  riverMaxWidth: VV.maxRiverSettings.width,
                  riverMaxWidthAtFlux: VV.maxRiverSettings.atFlux,
                  lakeMinRadius: VV.lakeSettings.minRadius,
                  lakeMaxRadius: VV.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: VV.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: VV.lakeSettings.noLakeFluxCutoff,
                  widthOffset: VV.widthOffset,
                  needOutsideWaterDist: VV.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: VV.lakeRadiusNoiseAmplitude
                });
              if (VV.constructor !== KG || null === GV || "string" !== typeof VV.seed || null === FV) return null;
              const {
                lakeRadiusNoiseAmplitude: kV,
                ...iV
              } = FV;
              return {
                seed: VV.seed,
                ...iV,
                lakeRadiusNoise: GV,
                lakeRadiusNoiseAmplitude: kV
              }
            }(kV),
            LV = function(VV) {
              const GV = LG(VV.pointGenerator),
                FV = MG(VV.lakeRadiusNoiseModifier),
                kV = XG({
                  minRadius: VV.minRadius,
                  maxRadius: VV.maxRadius,
                  minGapFromHydrologyWater: VV.minGapFromHydrologyWater,
                  needOutsideWaterDist: VV.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: VV.lakeRadiusNoiseAmplitude
                });
              if (VV.constructor !== iG || null === GV || null === FV || "string" !== typeof VV.seed || null === kV) return null;
              const {
                lakeRadiusNoiseAmplitude: iV,
                ...lV
              } = kV;
              return {
                seed: VV.seed,
                points: GV,
                ...lV,
                lakeRadiusNoise: FV,
                lakeRadiusNoiseAmplitude: iV
              }
            }(kV.scatteredLakes),
            jV = dG(GV.biomesTotalFrequency),
            RV = dG(GV.biomeOffsetBound);
          return null === yV || null === IV || null === dV || null === XV || null === MV || null === LV || null === jV || null === RV ? null : {
            seed: GV.seed,
            QF: lV,
            entries: fV,
            biomesTotalFrequency: jV,
            biomePoints: yV,
            biomeOffset: IV,
            biomeOffsetBound: RV,
            globalOffset: dV,
            perturb: XV,
            JF: Boolean(kV.JF),
            water: MV,
            scatteredLakes: LV
          }
        }
        const eG = [0, -1, 0],
          gG = [0, 1, 0],
          YG = [-1, 0, 0],
          wG = [1, 0, 0],
          oG = [0, 0, -1],
          OG = [0, 0, 1];

        function tG(VV, GV) {
          const {
            HF: FV,
            zF: kV,
            shallowClusterY: iV,
            deepClusterY: lV
          } = VV;
          if (void 0 === kV || void 0 === iV || void 0 === lV) return FV;
          return FV + (kV - FV) * Math.max(0, Math.min(1, (iV - GV) / (iV - lV)))
        }

        function qG(VV, GV, FV) {
          const kV = [];
          return FV.vF && kV.push({
            offset: eG,
            Af: VV[GV].id
          }), FV.SF && kV.push({
            offset: YG,
            Af: VV[`${GV}|meta|rot2|side`].id
          }, {
            offset: wG,
            Af: VV[`${GV}|meta|rot4|side`].id
          }, {
            offset: oG,
            Af: VV[`${GV}|meta|rot1|side`].id
          }, {
            offset: OG,
            Af: VV[`${GV}|meta|rot3|side`].id
          }), FV.PF && kV.push({
            offset: gG,
            Af: VV[`${GV}|meta|rot1|top`].id
          }), kV
        }

        function AG(VV, GV) {
          return null === GV ? function(VV) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: qG(VV, "Crystal", {
                vF: !0,
                SF: !0,
                PF: !0
              }),
              clusterBoxSize: 4,
              nF: .8,
              xF: 0,
              HF: .12,
              zF: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: qG(VV, "Glowing Mushroom", {
                vF: !0,
                SF: !0,
                PF: !1
              }),
              clusterBoxSize: 4,
              nF: .7,
              xF: 2,
              HF: .58
            }]
          }(VV) : GV.map((GV => function(VV, GV) {
            const FV = GV.sF;
            return {
              seedPrefix: GV.blockName,
              anchorOptions: qG(VV, GV.blockName, {
                vF: GV.vF,
                SF: GV.SF,
                PF: GV.PF
              }),
              clusterBoxSize: 4,
              nF: GV.nF,
              xF: GV.xF,
              HF: GV.HF,
              zF: null === FV || void 0 === FV ? void 0 : FV.zF,
              shallowClusterY: null === FV || void 0 === FV ? void 0 : FV.bF,
              deepClusterY: null === FV || void 0 === FV ? void 0 : FV.hF
            }
          }(VV, GV)))
        }

        function TG(VV, GV, FV, kV, iV) {
          for (let KV = 0; KV < FV.numCaveTypes; KV++) {
            if (kV && 0 !== FV.caveTypeToBlockIds[KV]) continue;
            const yV = FV.getOrGenerate(VV, GV, KV, lV.c.FloorY);
            if (yV === fV.l) continue;
            pG(iV, yV, FV.getOrGenerate(VV, GV, KV, lV.c.CeilingY))
          }
        }

        function cG(VV, GV, FV, kV) {
          const iV = [];
          return TG(VV, GV, FV, kV, iV), iV
        }

        function pG(VV, GV, FV) {
          let kV = 0;
          for (; kV < VV.length;) {
            const iV = VV[kV];
            if (GV > iV.ceilingY) break;
            FV < iV.floorY ? kV++ : (GV = Math.min(iV.floorY, GV), FV = Math.max(iV.ceilingY, FV), VV.splice(kV, 1))
          }
          VV.splice(kV, 0, {
            floorY: GV,
            ceilingY: FV
          })
        }
        class aG {
          constructor(VV) {
            this.caveHeightmapVals = VV
          }
          generate(VV, GV) {
            return cG(VV, GV, this.caveHeightmapVals, !1)
          }
        }
        class BG {
          constructor(VV, GV, FV, kV) {
            this.caveHeightmapVals = VV, this.heightmapVals = GV, this.surfaceMargin = FV, this.minCaveHeight = kV
          }
          generate(VV, GV) {
            const FV = cG(VV, GV, this.caveHeightmapVals, !0);
            if (0 === FV.length) return FV;
            const kV = this.heightmapVals.getOrGenerate(VV, GV, lV.g.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: iV
              } = this,
              fV = [];
            for (const lV of FV) {
              const VV = Math.min(lV.ceilingY, kV);
              VV - lV.floorY + 1 < iV || fV.push(VV === lV.ceilingY ? lV : {
                floorY: lV.floorY,
                ceilingY: VV
              })
            }
            return fV
          }
        }
        class mG {
          constructor(VV, GV, FV, iV) {
            this.heightmapVals = VV, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new kV.n(new aG(GV)), this.decoratableCavesCache = new kV.n(new BG(GV, VV, FV, iV))
          }
          getAllCaves(VV, GV) {
            return this.allCavesCache.getOrGenerate(VV, GV)
          }
          getGroundHeight(VV, GV) {
            return this.heightmapVals.getOrGenerate(VV, GV, lV.g.GroundHeight)
          }
          getDecoratableCaves(VV, GV) {
            return this.decoratableCavesCache.getOrGenerate(VV, GV)
          }
        }

        function DG(VV, GV, FV, kV) {
          if (GV > kV.getGroundHeight(VV, FV)) return !1;
          const iV = kV.getAllCaves(VV, FV);
          for (const lV of iV)
            if (GV >= lV.floorY && GV <= lV.ceilingY) return !1;
          return !0
        }

        function CG(VV, GV, FV, kV, iV, lV) {
          let fV = null;
          const KV = [];
          for (const yV of kV) {
            DG(VV + yV.offset[0], GV + yV.offset[1], FV + yV.offset[2], lV) && (yV.offset === eG ? fV = yV : KV.push(yV))
          }
          return null !== fV ? fV : 0 === KV.length ? null : KV[Math.floor(iV * KV.length)]
        }
        class UG {
          constructor(VV, GV, FV) {
            let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.UX = GV, this.seed = FV, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const lV = AG(VV, kV);
            let fV = 0,
              KV = 0;
            for (const iV of lV) {
              var yV;
              if (!Number.isInteger(iV.clusterBoxSize) || iV.clusterBoxSize < 2 || iV.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${iV.seedPrefix}" has invalid clusterBoxSize (${iV.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const VV = iV.clusterBoxSize >> 1;
              VV > fV && (fV = VV), KV += Math.max(iV.HF, null !== (yV = iV.zF) && void 0 !== yV ? yV : iV.HF)
            }
            if (KV > 1) throw new Error(`Cave decoration cluster chances sum to ${KV} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new iV.c("caveDeco", 10, !1, !0, FV, 4, GV, null, !0), this.pointsGen.assertReachableFromChunkCentre(GV, fV), this.configs = lV, this.maxHalfBox = fV
          }
          getDecorationsForChunkColumn(VV, GV, FV, kV) {
            const iV = [],
              lV = this.UX,
              fV = VV + lV,
              KV = GV + lV,
              yV = new mG(FV, kV, 4, 3),
              IV = VV + (lV >> 1),
              dV = GV + (lV >> 1),
              XV = this.pointsGen.getPointsAroundPoint(IV, dV),
              MV = this.maxHalfBox;
            for (const LV of XV) {
              const FV = LV[0],
                kV = LV[1];
              FV + MV <= VV || FV - MV >= fV || kV + MV <= GV || kV - MV >= KV || this.collectClusterPlacements(FV, kV, VV, fV, GV, KV, yV, iV)
            }
            return iV
          }
          static addCaveDecorationsToChunk(VV, GV, FV, kV, iV, lV) {
            const fV = FV + iV;
            for (const KV of lV) KV.y >= FV && KV.y < fV && VV.set(KV.x - GV, KV.y - FV, KV.z - kV, KV.Af)
          }
          collectClusterPlacements(VV, GV, FV, kV, iV, lV, fV, KV) {
            const yV = fV.getDecoratableCaves(VV, GV);
            if (0 === yV.length) return;
            const dV = new IV.j(`${this.seed}|${VV}|${GV}|cluster`),
              XV = dV.next(),
              MV = dV.next(),
              LV = dV.next(),
              jV = yV[Math.floor(XV * yV.length)],
              RV = jV.floorY + Math.floor(MV * (jV.ceilingY - jV.floorY + 1));
            let eV = 0,
              gV = null;
            for (const IV of this.configs)
              if (eV += tG(IV, RV), LV < eV) {
                gV = IV;
                break
              } if (null === gV) return;
            const YV = [];
            if (this.scatterClusterCells(VV, RV, GV, gV, fV, dV, YV), !(YV.length < gV.xF))
              for (const IV of YV) IV.x >= FV && IV.x < kV && IV.z >= iV && IV.z < lV && KV.push(IV)
          }
          scatterClusterCells(VV, GV, FV, kV, iV, lV, fV) {
            const {
              clusterBoxSize: KV,
              nF: yV,
              anchorOptions: IV
            } = kV, dV = KV >> 1, XV = VV - dV, MV = GV - dV, LV = FV - dV;
            for (let jV = 0; jV < dV; jV++)
              for (let VV = 0; VV < dV; VV++)
                for (let GV = 0; GV < dV; GV++) {
                  const FV = lV.next(),
                    kV = lV.next(),
                    KV = lV.next();
                  if (FV >= yV) continue;
                  const dV = Math.floor(8 * kV),
                    RV = XV + 2 * jV + (1 & dV),
                    eV = MV + 2 * VV + (dV >> 1 & 1),
                    gV = LV + 2 * GV + (dV >> 2 & 1);
                  if (!JG(RV, eV, gV, iV)) continue;
                  const YV = CG(RV, eV, gV, IV, KV, iV);
                  null !== YV && fV.push({
                    x: RV,
                    y: eV,
                    z: gV,
                    Af: YV.Af
                  })
                }
          }
        }

        function JG(VV, GV, FV, kV) {
          const iV = kV.getDecoratableCaves(VV, FV);
          for (const lV of iV)
            if (GV >= lV.floorY && GV <= lV.ceilingY) return !0;
          return !1
        }
        var EG = FV(66082);
        const uG = [{
          blockName: "Moonstone Ore",
          radius: 2,
          Kk: 40,
          DF: -85,
          CF: -85,
          yk: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          Kk: 13,
          DF: -100,
          CF: -85,
          yk: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          Kk: 10,
          DF: -100,
          CF: -75,
          yk: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          Kk: 5,
          DF: -80,
          CF: 15,
          yk: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          Kk: 4,
          DF: -60,
          CF: 40,
          yk: .5
        }];
        class rG {
          constructor(VV, GV, FV, kV) {
            this.seed = GV, this.UX = FV, this.lk = void 0, this.lk = kV.map((kV => {
              const lV = new iV.c("ore", kV.Kk, !1, !0, `${GV}${kV.blockName}`, 20, FV, null, !0);
              return lV.assertReachableFromChunkCentre(FV, kV.radius), {
                Af: (0, yV.B)(kV.blockName, VV),
                radius: kV.radius,
                Kk: kV.Kk,
                DF: kV.DF,
                CF: kV.CF,
                yk: kV.yk,
                pointGenerator: lV
              }
            }))
          }
          getOreBlocksForChunk(VV, GV) {
            const FV = [],
              iV = new IV.j(`${VV}${GV}${this.seed}oreExists`);
            for (const lV of this.lk) {
              const fV = lV.pointGenerator.getPointsAroundPoint(VV + this.UX / 2, GV + this.UX / 2),
                KV = VV + this.UX + lV.radius,
                yV = VV - lV.radius - 1,
                dV = GV + this.UX + lV.radius,
                XV = GV - lV.radius - 1;
              for (const MV of fV) {
                if (MV[0] >= KV || MV[0] <= yV || MV[1] >= dV || MV[1] <= XV) continue;
                const fV = new IV.j(`${MV[0]}${MV[1]}${this.seed}ore`),
                  LV = Math.floor(fV.next() * (lV.CF + 1 - lV.DF)) + lV.DF,
                  jV = Math.max(VV, MV[0] - lV.radius),
                  RV = Math.min(VV + this.UX - 1, MV[0] + lV.radius),
                  eV = Math.max(GV, MV[1] - lV.radius),
                  gV = Math.min(GV + this.UX - 1, MV[1] + lV.radius);
                for (let VV = jV; VV <= RV; VV++)
                  for (let GV = eV; GV <= gV; GV++) {
                    (0, kV.v)(MV, VV, GV) > lV.radius || (iV.next() >= lV.yk || FV.push(VV, LV, GV, lV.Af))
                  }
              }
            }
            return new Int32Array(FV)
          }
          addOresToChunk(VV, GV, FV, kV, iV, fV, KV) {
            const yV = FV + this.UX,
              IV = KV.length;
            for (let dV = 0; dV < IV; dV += 4) {
              const IV = KV[dV + 1];
              if (IV < FV || IV >= yV) continue;
              const XV = KV[dV],
                MV = KV[dV + 2];
              if (IV < fV.get(XV, MV, lV.g.GroundHeight) - iV) {
                const iV = KV[dV + 3];
                VV.set(XV - GV, IV - FV, MV - kV, iV)
              }
            }
          }
        }
        class ZG {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(VV, GV, FV, kV) {
            return this.blocks.push(VV, this.startY + GV, FV, kV), kV
          }
        }
        class WG {
          constructor(VV, GV, FV, kV) {
            this.UX = VV, this.biomeSelector = GV, this.seed = FV, this.random = new IV.j(""), this.lilyPadId = void 0, this.lilyPadId = kV["Lily Pad"].id
          }
          getInfoForChunkColumn(VV, GV, FV, kV, iV, KV) {
            const yV = [],
              IV = [],
              dV = [],
              XV = new ZG;
            let MV = 1 / 0,
              LV = -1 / 0,
              jV = !1;
            for (let RV = VV; RV < VV + this.UX; RV++)
              for (let eV = GV; eV < GV + this.UX; eV++) {
                const gV = this.biomeSelector.getBiomeFromId(iV.biomeIds.get(RV, eV)),
                  wV = FV.getOrGenerate(RV, eV, lV.g.GroundHeight),
                  oV = FV.getOrGenerate(RV, eV, lV.g.WaterHeight);
                MV = Math.min(MV, wV), LV = Math.max(LV, wV);
                const OV = RV - VV,
                  tV = eV - GV;
                if (oV !== fV.n) {
                  jV = !0, wV < oV && yV.push(OV, tV, wV + 1, oV, gV.topwaterBlockType), gV.hasScatteredLakes && 1 === FV.getOrGenerate(RV, eV, lV.g.IsLake) && (this.random.reseed(`${RV}|${eV}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(RV, eV, FV) && dV.push(OV, oV + 1, tV, this.lilyPadId));
                  continue
                }
                let qV = gV.floraGenerator;
                if (gV.hasScatteredLakes && this.isBesideLake(RV, eV, FV) && (this.random.reseed(`${RV}|${eV}|${this.seed}oasisShore`), this.random.next() < .85 && (IV.push(OV, wV, tV), qV = this.biomeSelector.baseBiome.floraGenerator)), !YV.isInCave(RV, wV, eV, kV) && !QV.b.isWithinFixedPointPrefab(RV, eV, KV))
                  for (let FV = wV + 1; FV <= wV + gV.maxFloraHeight; FV += this.UX) XV.startY = FV, qV.addBiomeFloraToColumn(XV, VV, GV, RV, FV, eV, wV)
              }
            return {
              minTerrainHeight: MV,
              maxTerrainHeight: LV,
              hasWater: jV,
              water: new Int32Array(yV),
              banks: new Int32Array(IV),
              flora: new Int32Array(XV.blocks),
              lilyPads: new Int32Array(dV)
            }
          }
          isInsideWater(VV, GV, FV) {
            return FV.getOrGenerate(VV + 1, GV, lV.g.WaterHeight) !== fV.n && FV.getOrGenerate(VV - 1, GV, lV.g.WaterHeight) !== fV.n && FV.getOrGenerate(VV, GV + 1, lV.g.WaterHeight) !== fV.n && FV.getOrGenerate(VV, GV - 1, lV.g.WaterHeight) !== fV.n
          }
          isBesideLake(VV, GV, FV) {
            return this.isLakeWater(VV + 1, GV, FV) || this.isLakeWater(VV - 1, GV, FV) || this.isLakeWater(VV, GV + 1, FV) || this.isLakeWater(VV, GV - 1, FV)
          }
          isLakeWater(VV, GV, FV) {
            return FV.getOrGenerate(VV, GV, lV.g.WaterHeight) !== fV.n && 1 === FV.getOrGenerate(VV, GV, lV.g.IsLake)
          }
        }
        const vG = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function SG(VV, GV, FV) {
          return "object" === typeof VV && null !== VV && VV.constructor === GV && FV.every((FV => VV[FV] === GV.prototype[FV]))
        }

        function PG(VV) {
          return 0 | VV
        }

        function HG(VV) {
          const GV = [];
          for (const FV of VV) {
            const VV = dG(FV);
            if (null === VV) return null;
            GV.push(VV)
          }
          return GV
        }

        function nG(VV) {
          if (!SG(VV, iV.c, vG)) return null;
          const GV = VV,
            FV = dG(GV.gridSize),
            kV = dG(GV.minDist);
          return GV.useJitteredGrid && GV.useKthClosestPoint && "string" === typeof GV.seed && null !== FV && null !== kV ? {
            seed: GV.seed,
            gridSize: FV,
            minDistance: kV
          } : null
        }

        function xG(VV) {
          const GV = [];
          for (const XV of VV.anchorOptions) {
            const VV = HG([XV.offset[0], XV.offset[1], XV.offset[2], XV.Af]);
            if (null === VV) return null;
            const [FV, kV, iV, lV] = VV;
            GV.push({
              offset: [FV, kV, iV],
              Af: lV,
              below: XV.offset === eG
            })
          }
          const FV = HG([VV.clusterBoxSize, VV.nF, VV.xF, VV.HF]);
          if (null === FV) return null;
          const [kV, iV, lV, fV] = FV, {
            zF: KV,
            shallowClusterY: yV,
            deepClusterY: IV
          } = VV;
          let dV = null;
          if (void 0 !== KV && void 0 !== yV && void 0 !== IV) {
            const VV = HG([KV, yV, IV]);
            if (null === VV) return null;
            dV = [VV[0], VV[1], VV[2]]
          }
          return {
            anchors: GV,
            clusterBoxSize: kV,
            nF: iV,
            xF: lV,
            HF: fV,
            ramp: dV
          }
        }

        function sG(VV) {
          if (!SG(VV, EG.d, ["addBiomeFloraToColumn"])) return null;
          const GV = VV,
            FV = HG([GV.grassChance, GV.tallGrassChance, GV.cornChance, GV.spectralGrassChance, GV.pineGrassChance, GV.pineFernChance, GV.jungleTallGrassChance, GV.catnipChance, GV.autumnFernChance]),
            kV = HG([GV.cactusChance, GV.maxCactusHeight]),
            lV = function(VV) {
              const GV = dG(VV.totalFlowerPatchChance);
              if (null === GV) return;
              if (!VV.doFlowerGen || !(GV > 0)) return null;
              const FV = VV.flowerPatchPointGen,
                kV = SG(FV, iV.c, vG) ? LG(FV) : null,
                lV = dG(VV.maxPatchRadius);
              if (null === kV || null === lV || !Array.isArray(VV.flowerInfos)) return;
              const fV = [];
              for (const iV of VV.flowerInfos) {
                var KV, yV;
                const GV = HG([null === iV || void 0 === iV ? void 0 : iV.patchChance, null === iV || void 0 === iV ? void 0 : iV.insidePatchSpawnChance, null === iV || void 0 === iV ? void 0 : iV.patchRadius]),
                  FV = dG(null === (KV = VV.blockMetadata) || void 0 === KV || null === (yV = KV[null === iV || void 0 === iV ? void 0 : iV.flower]) || void 0 === yV ? void 0 : yV.id);
                if (null === GV || null === FV) return;
                const [kV, lV, IV] = GV;
                fV.push({
                  patchChance: kV,
                  insidePatchSpawnChance: lV,
                  patchRadius: IV,
                  Af: PG(FV)
                })
              }
              return {
                points: kV,
                flowers: fV,
                maxPatchRadius: lV,
                totalPatchChance: GV
              }
            }(GV);
          if (32 !== GV.UX || "string" !== typeof GV.seed || null === FV || null === kV || void 0 === lV) return null;
          const fV = [GV.grassId, GV.tallGrassId, GV.tallGrassTopId, GV.cornSeedsId, GV.cornPlantId, GV.spectralGrassId, GV.pineGrassId, GV.pineFernId, GV.jungleTallGrassId, GV.jungleTallGrassTopId, GV.catnipId, GV.autumnFernId, GV.cactusId, GV.fatCactusId].map(PG);
          return {
            seed: GV.seed,
            chances: FV,
            ids: fV,
            cactusChance: kV[0],
            maxCactusHeight: kV[1],
            flowers: lV
          }
        }

        function NG(VV) {
          const {
            biomeSelector: GV,
            surfaceGenerator: FV,
            caveDecorationGenerator: kV,
            chunkFiller: iV
          } = VV, lV = iV.oreGenerator;
          if (32 !== VV.UX || !SG(GV, GG.d, ["getBiomeFromId"]) || !SG(FV, WG, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || 32 !== FV.UX || FV.biomeSelector !== GV || "string" !== typeof FV.seed || lV.seed !== FV.seed || kV.seed !== FV.seed) return null;
          const fV = function(VV) {
              if (!SG(VV, rG, ["getOreBlocksForChunk"]) || 32 !== VV.UX) return null;
              const GV = [];
              for (const FV of VV.lk) {
                const VV = nG(FV.pointGenerator),
                  kV = HG([FV.radius, FV.DF, FV.CF, FV.yk]);
                if (null === VV || null === kV) return null;
                const [iV, lV, fV, KV] = kV;
                GV.push({
                  Af: PG(FV.Af),
                  radius: iV,
                  DF: lV,
                  CF: fV,
                  yk: KV,
                  points: VV
                })
              }
              return GV
            }(lV),
            KV = function(VV, GV) {
              if (!SG(VV, UG, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || 32 !== VV.UX) return null;
              const FV = nG(VV.pointsGen),
                kV = dG(VV.maxHalfBox),
                {
                  numCaveTypes: iV,
                  caveTypeToBlockId: lV
                } = GV.caveMetadataForChunkCache;
              if (null === FV || null === kV || 16 !== iV) return null;
              const fV = [];
              for (const yV of VV.configs) {
                const VV = xG(yV);
                if (null === VV) return null;
                fV.push(VV)
              }
              const KV = [];
              for (let yV = 0; yV < 16; yV++) KV.push(0 === lV[yV]);
              return {
                points: FV,
                configs: fV,
                maxHalfBox: kV,
                air: KV
              }
            }(kV, VV.caveGenerator);
          if (null === fV || null === KV) return null;
          const yV = [],
            IV = [],
            dV = VV => {
              let GV = yV.indexOf(VV);
              if (-1 === GV) {
                const FV = sG(VV);
                if (null === FV) return -1;
                GV = yV.length, yV.push(VV), IV.push(FV)
              }
              return GV
            },
            XV = [];
          for (const {
              biome: LV
            }
            of GV.QF) {
            const VV = dV(LV.floraGenerator),
              GV = dG(LV.maxFloraHeight);
            if (LV.oreGenerator !== lV || -1 === VV || null === GV) return null;
            XV.push({
              topwaterBlock: PG(LV.topwaterBlockType),
              hasScatteredLakes: Boolean(LV.hasScatteredLakes),
              maxFloraHeight: GV,
              flora: VV
            })
          }
          const MV = dV(GV.baseBiome.floraGenerator);
          return -1 === MV ? null : {
            seed: FV.seed,
            lk: fV,
            ZF: KV,
            floras: IV,
            QF: XV,
            baseFlora: MV,
            lilyPadId: PG(FV.lilyPadId)
          }
        }
        const zG = [0, 90, 180, 270];

        function bG(VV) {
          var GV;
          return null === VV ? null : null !== (GV = dG(VV)) && void 0 !== GV ? GV : void 0
        }

        function hG(VV) {
          if (!SG(VV, IV.g, ["sample"])) return null;
          const GV = VV.distribution;
          if (!Array.isArray(GV) || 0 === GV.length) return null;
          const FV = [],
            kV = [];
          for (const iV of GV) {
            const VV = dG(iV.cumulativeProbability);
            if (null === VV) return null;
            FV.push(VV), kV.push(iV.value)
          }
          return {
            spec: {
              cumulative: FV
            },
            values: kV
          }
        }

        function QG(VV, GV) {
          if (!Array.isArray(VV)) return null;
          const FV = [];
          for (const kV of VV) {
            const VV = dG(kV.localX),
              iV = dG(kV.localY),
              lV = dG(kV.localZ),
              fV = hG(kV[GV]);
            if (null === VV || null === iV || null === lV || null === fV) return null;
            FV.push({
              local: [VV, iV, lV],
              By: fV.spec
            })
          }
          return FV
        }

        function VF(VV, GV) {
          if (null === VV) return null;
          if ("object" !== typeof VV || void 0 === VV) return;
          const {
            density: FV,
            distribution: kV
          } = VV, iV = dG(FV), lV = hG(kV);
          if (null === iV || null === lV) return;
          const fV = [];
          for (const KV of lV.values) {
            const VV = null === KV ? -1 : GV(KV);
            if (-2 === VV) return;
            fV.push(VV)
          }
          return {
            density: iV,
            By: lV.spec,
            prefabs: fV
          }
        }

        function GF(VV) {
          var GV, FV, kV;
          const {
            biomeSelector: fV,
            treeGenerator: KV,
            prefabGenerator: IV
          } = VV, dV = IV, XV = KV;
          if (32 !== VV.UX || 32 !== dV.UX || !SG(VV, Mk, ["getDistToLakeEdge"]) || !SG(VV.waterBodyGenerator, KG, ["getDistToScatteredLakeEdge"]) || !SG(IV, EF, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !SG(fV, GG.d, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof dV.seed) return null;
          const LV = dV.seed,
            jV = dG(dV.prefabRadius),
            RV = hG(yF),
            eV = hG(IF);
          if (null === jV || null === RV || null === eV || !RV.values.every((VV => zG.includes(VV))) || !eV.values.every((VV => "boolean" === typeof VV))) return null;
          const gV = [],
            YV = dV.prefabCentrePointGeneratorPerDensityPerType;
          for (const iV in YV) {
            const VV = YV[iV];
            for (const GV in VV) {
              const FV = VV[GV];
              if (null === FV) continue;
              const kV = nG(FV);
              if (null === kV) return null;
              gV.push({
                prefabType: Number(iV),
                density: Number(GV),
                points: kV
              })
            }
          }
          const wV = [],
            oV = [],
            OV = VV => {
              let GV = wV.indexOf(VV);
              if (-1 === GV) {
                const FV = "object" === typeof VV && null !== VV ? function(VV) {
                  const GV = [dG(VV.dimensionX), dG(VV.dimensionY), dG(VV.dimensionZ)],
                    FV = dG(VV.groundingRadius),
                    kV = dG(VV.yOffset),
                    iV = dG(VV.clearingRadiusSquared);
                  if (GV.includes(null) || null === FV || null === kV || null === iV) return null;
                  const lV = "centre" === VV.groundingPoints,
                    fV = [];
                  if (!lV) {
                    if (!Array.isArray(VV.groundingPoints)) return null;
                    for (const GV of VV.groundingPoints) {
                      const VV = dG(GV.localX),
                        FV = dG(GV.localZ);
                      if (null === VV || null === FV) return null;
                      fV.push([VV, FV])
                    }
                  }
                  const KV = VV.undergroundYInterval;
                  let yV = null;
                  if (null !== KV) {
                    if ("object" !== typeof KV || void 0 === KV) return null;
                    const {
                      DF: VV,
                      CF: GV
                    } = KV, FV = dG(VV), kV = dG(GV);
                    if (null === FV || null === kV) return null;
                    yV = [FV, kV]
                  }
                  const IV = QG(VV.chestLocations, "qualityDistribution"),
                    dV = QG(VV.spawnerBlockLocations, "mobTypeDistribution");
                  return null === IV || null === dV ? null : {
                    dims: GV,
                    centreGrounding: lV,
                    groundingPoints: fV,
                    groundingRadius: FV,
                    underground: yV,
                    yOffset: kV,
                    transformations: Boolean(VV.transformationsEnabled),
                    clearingRadiusSq: iV,
                    chests: IV,
                    spawners: dV
                  }
                }(VV) : null;
                if (null === FV) return -2;
                GV = wV.length, wV.push(VV), oV.push(FV)
              }
              return GV
            };
          let tV = !0;
          const qV = SG(KV, sF, ["getTreesForChunk", "getRandTreeInfo"]) && XV.seed === LV ? function(VV) {
              const GV = VV.variableDensitySettings;
              if (!SG(VV, iV.c, [...vG, "isPoint", "poissonCell", "backendPoints"]) || VV.useJitteredGrid || !VV.useIsPoint || null === GV || "string" !== typeof VV.seed) return null;
              const FV = dG(VV.gridSize),
                kV = dG(VV.minDist),
                lV = dG(VV.gridSize - (VV.customCellGap || VV.minDist)),
                fV = dG(GV.min),
                KV = dG(GV.max);
              return null === FV || null === kV || null === lV || null === fV || null === KV ? null : {
                cells: {
                  seed: VV.seed,
                  gridSize: FV,
                  minDistance: kV,
                  shapeSize: lV
                },
                min: fV,
                max: KV
              }
            }(XV.treePointGen) : null,
            AV = dG(XV.maxTreeRadius);
          null !== qV && null !== AV && qV.max > qV.min || (tV = !1);
          const TV = null !== (GV = null === qV || void 0 === qV ? void 0 : qV.max) && void 0 !== GV ? GV : 0,
            cV = function(VV) {
              const GV = dG(VV.minTreeHeight),
                FV = dG(VV.maxTreeHeight);
              if (null === GV || null === FV || "object" !== typeof VV.treeInfos || null === VV.treeInfos) return null;
              const kV = {};
              for (const iV of Object.keys(VV.treeInfos)) {
                const lV = VV.treeInfos[iV],
                  fV = Number(iV);
                if (void 0 === lV || !Number.isInteger(fV) || fV < 0 || fV > 255) return null;
                const KV = void 0 === lV.minHeight || null === lV.minHeight ? GV : dG(lV.minHeight),
                  yV = void 0 === lV.maxHeight || null === lV.maxHeight ? FV : dG(lV.maxHeight),
                  IV = dG(lV.vineProbability);
                if (null === KV || null === yV || null === IV) return null;
                kV[fV] = {
                  minHeight: KV,
                  maxHeight: yV,
                  vineProbability: IV
                }
              }
              return kV
            }(XV);
          null === cV && (tV = !1);
          const pV = [];
          for (const {
              biome: iV
            }
            of fV.QF) {
            if (iV.getRandomPrefab !== VG.j.prototype.getRandomPrefab || iV.hasPrefabs !== VG.j.prototype.hasPrefabs || iV.allowsPrefab !== VG.j.prototype.allowsPrefab) return null;
            let GV = null;
            if (iV.canPlaceSurfacePrefab !== VG.j.prototype.canPlaceSurfacePrefab) {
              const FV = iV;
              if (GV = dG(FV.maxPrefabDistFromLakeEdge), !(iV instanceof VG.P) || iV.canPlaceSurfacePrefab !== VG.P.prototype.canPlaceSurfacePrefab || FV.worldGenerator !== VV || null === GV) return null
            }
            const FV = iV.prefabDataPerType,
              kV = VF(FV[lV.m.SURFACE], OV),
              fV = VF(FV[lV.m.UNDERGROUND], OV),
              KV = bG(iV.maxSurfacePrefabRelief);
            if (void 0 === kV || void 0 === fV || void 0 === KV) return null;
            const yV = bG(iV.treeMinDist),
              IV = [];
            let dV = 0;
            if (void 0 !== yV && iV.getTotalTreeChance === VG.j.prototype.getTotalTreeChance && Array.isArray(iV.treeChances)) {
              const VV = dG(iV.getTotalTreeChance());
              dV = null !== VV && void 0 !== VV ? VV : 0;
              for (const GV of iV.treeChances) {
                const VV = dG(GV.treeType),
                  FV = dG(GV.chance);
                if (null === VV || null === FV || null !== cV && void 0 === cV[VV]) {
                  tV = !1;
                  break
                }
                IV.push([VV, FV])
              }
              null === yV || null !== VV && Number.isFinite(VV) && VV > 0 || (tV = !1)
            } else tV = !1;
            pV.push({
              tables: [kV, fV],
              lakeEdgeMax: GV,
              maxRelief: KV,
              treeMinDist: null !== yV && void 0 !== yV ? yV : null,
              densityDist: (null !== yV && void 0 !== yV ? yV : 0) || TV,
              treeChances: IV,
              totalTreeChance: dV
            })
          }
          return {
            spec: {
              seed: LV,
              prefabRadius: jV,
              uC: gV,
              rotation: RV.spec,
              mirror: eV.spec,
              rotationValues: RV.values,
              mirrorValues: eV.values,
              prefabs: oV,
              QF: pV,
              treePoints: null !== (FV = null === qV || void 0 === qV ? void 0 : qV.cells) && void 0 !== FV ? FV : {
                seed: LV,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (kV = null === qV || void 0 === qV ? void 0 : qV.min) && void 0 !== kV ? kV : 0,
              treeMax: TV,
              maxTreeRadius: null !== AV && void 0 !== AV ? AV : 0,
              treeInfos: FF(cV),
              fallenLogType: yV.o.FallenLog
            },
            live: {
              prefabs: wV,
              rotationValues: RV.values,
              mirrorValues: eV.values
            },
            stages: MV.J | (tV ? MV.N : 0)
          }
        }

        function FF(VV) {
          const GV = [];
          if (null === VV) return GV;
          const FV = Math.max(-1, ...Object.keys(VV).map(Number));
          for (let iV = 0; iV <= FV; iV++) {
            var kV;
            GV.push(null !== (kV = VV[iV]) && void 0 !== kV ? kV : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return GV
        }

        function kF(VV) {
          return JSON.stringify(VV).slice(1, -1)
        }

        function iF(VV) {
          if (!SG(VV, IV.k, ["sample"])) return null;
          const GV = VV.uniformRealDistribution;
          if (!SG(GV, IV.m, ["sample"])) return null;
          const {
            multiplier: FV,
            offset: kV
          } = GV, iV = dG(FV), lV = dG(kV);
          return null !== iV && null !== lV && Number.isFinite(iV) && Number.isFinite(lV) ? {
            multiplier: iV,
            offset: lV
          } : null
        }

        function lF(VV, GV) {
          if ("object" !== typeof VV || null === VV) return null;
          const {
            name: FV,
            amountDistribution: kV,
            attributesDistribution: iV
          } = VV;
          if ("string" !== typeof FV) return null;
          const lV = null === kV ? null : iF(kV);
          if (null !== kV && null === lV) return null;
          let fV = null;
          if (null !== iV) {
            if (!SG(iV, jF, ["sample"])) return null;
            const VV = iV.mobType;
            if ("string" !== typeof VV) return null;
            fV = kF(VV)
          }
          const KV = GV.getPossibleEnchantmentsForItem(FV);
          return Array.isArray(KV) && new Set(KV).size === KV.length && KV.every((VV => "string" === typeof VV && ! function(VV) {
            return /^(0|[1-9][0-9]*)$/.test(VV) && Number(VV) < 2 ** 32 - 1
          }(VV))) ? {
            name: kF(FV),
            amount: lV,
            mob: fV,
            perks: KV.map(kF)
          } : null
        }

        function fF(VV, GV) {
          if (!SG(VV, RF, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: FV,
            shouldEnchantDistribution: kV,
            enchantmentTier: iV
          } = VV;
          if (!Array.isArray(FV) || !SG(kV, IV.d, ["sample"]) || "string" !== typeof iV) return null;
          const lV = dG(kV.probability),
            fV = Object.hasOwn(aV, iV) ? dG(aV[iV]) : null;
          if (null === lV || null === fV) return null;
          const KV = [];
          for (const yV of FV) {
            const VV = iF(yV.numItemsDistribution),
              FV = hG(yV.itemDistribution);
            if (null === VV || null === FV) return null;
            const kV = [];
            for (const iV of FV.values) {
              const VV = lF(iV, GV);
              if (null === VV) return null;
              kV.push(VV)
            }
            KV.push({
              numItems: VV,
              By: FV.spec,
              items: kV
            })
          }
          return {
            categories: KV,
            enchantProbability: lV,
            tier: kF(iV),
            enchantments: fV
          }
        }

        function KF() {
          const VV = MF();
          if (void 0 === VV || !SG(VV, cV, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== BV || ! function() {
              let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bV;
              const GV = [],
                FV = Uint8Array.from({
                  length: 34
                }, ((VV, GV) => 7 * GV + 3)),
                kV = VV(hV, 21, (VV => (GV.push(VV), FV.slice(0, VV))))();
              let iV = "";
              for (let lV = 33; lV >= 13; lV--) iV += hV[63 & FV[lV]];
              return 1 === GV.length && 34 === GV[0] && kV === iV
            }()) return null;
          const GV = [];
          for (const kV of [yV.c.COMMON, yV.c.UNCOMMON, yV.c.RARE, yV.c.EPIC, yV.c.LEGENDARY]) {
            if (kV !== GV.length) return null;
            const FV = fF(CF[kV], VV);
            if (null === FV) return null;
            GV.push(FV)
          }
          const FV = hG(LF);
          return null !== FV && FV.values.every((VV => "string" === typeof VV)) ? {
            slots: yV.f,
            qualities: GV,
            adjectives: FV.spec,
            adjectiveNames: FV.values.map(kF),
            alphabet: hV
          } : null
        }
        const yF = new IV.g([{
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
          IF = new IV.g([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let dF, XF = function(VV) {
          return VV[VV.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", VV
        }({});

        function MF() {
          return dF
        }
        const LF = new IV.g(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((VV => ({
          value: VV,
          weight: 1
        }))));
        class jF {
          constructor(VV) {
            this.mobType = VV
          }
          sample(VV) {
            const GV = `${LF.sample(VV)} ${this.mobType}`;
            return {
              customDisplayName: GV,
              customAttributes: {
                mobSettings: {
                  name: GV
                }
              }
            }
          }
        }
        class RF {
          constructor(VV) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const GV = [];
            for (const kV of VV.itemCategories) {
              const VV = new IV.k(kV.minItems, kV.maxItems + 1),
                iV = [];
              for (const GV of kV.items) {
                var FV;
                const VV = GV.amount ? new IV.k(GV.amount.min, GV.amount.max + 1) : null,
                  kV = null !== (FV = GV.itemAttributesDistribution) && void 0 !== FV ? FV : null;
                iV.push({
                  weight: GV.frequency,
                  value: {
                    name: GV.name,
                    amountDistribution: VV,
                    attributesDistribution: kV
                  }
                })
              }
              const lV = new IV.g(iV);
              GV.push({
                numItemsDistribution: VV,
                itemDistribution: lV
              })
            }
            this.itemCategoryDistributions = GV, this.shouldEnchantDistribution = new IV.d(VV.enchantmentProbability), this.enchantmentTier = VV.enchantmentTier
          }
          sample(VV, GV) {
            const FV = Array(yV.f).fill(null);
            let kV = 0;
            for (const yV of this.itemCategoryDistributions) {
              const IV = yV.numItemsDistribution.sample(VV);
              for (let MV = 0; MV < IV; MV++, kV++) {
                var iV, lV, fV, KV, dV, XV;
                const IV = yV.itemDistribution.sample(VV),
                  MV = IV.name,
                  LV = null !== (iV = null === (lV = IV.amountDistribution) || void 0 === lV ? void 0 : lV.sample(VV)) && void 0 !== iV ? iV : null,
                  jV = null !== (fV = null === (KV = IV.attributesDistribution) || void 0 === KV ? void 0 : KV.sample(VV)) && void 0 !== fV ? fV : {},
                  RV = null !== (dV = this.getEnchantmentAttributesForItem(VV, GV, MV)) && void 0 !== dV ? dV : {};
                FV[kV] = {
                  name: MV,
                  amount: LV,
                  attributes: {
                    ...jV,
                    customAttributes: {
                      ...null !== (XV = jV.customAttributes) && void 0 !== XV ? XV : {},
                      ...RV
                    }
                  }
                }
              }
            }
            return (0, IV.q)(FV, VV), FV
          }
          getEnchantmentAttributesForItem(VV, GV, FV) {
            if (!this.shouldEnchantDistribution.sample(VV)) return null;
            const kV = dF.getPossibleEnchantmentsForItem(FV);
            return 0 === kV.length ? null : dF.chooseRandomEnchantmentAttributes(VV, this.enchantmentTier, kV, GV())
          }
        }

        function eF(VV, GV) {
          let FV = 0;
          for (const lV of VV) FV += lV.frequency;
          const kV = GV / FV,
            iV = [];
          for (const lV of VV) iV.push({
            ...lV,
            frequency: lV.frequency * kV
          });
          return iV
        }
        var gF = function(VV) {
          return VV.WOOD = "Wood", VV.STONE = "Stone", VV.IRON = "Iron", VV.GOLD = "Gold", VV.DIAMOND = "Diamond", VV
        }(gF || {});
        const YF = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          wF = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          oF = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          OF = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          tF = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function qF(VV) {
          return eF([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], VV)
        }

        function AF(VV) {
          return eF([...eF([{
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
          }], 4), ...eF([{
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
          }], 2), ...eF([{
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
          }], 1), ...eF([{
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
          }], 2)], VV)
        }

        function TF(VV) {
          const GV = {
              min: 2,
              max: 4
            },
            FV = [{
              name: "Carrot",
              frequency: 1,
              amount: GV
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: GV
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: GV
            }];
          return eF([...eF([{
            name: "Apple",
            frequency: 1,
            amount: GV
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: GV
          }, {
            name: "Cherry",
            frequency: 1,
            amount: GV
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
            amount: GV
          }, {
            name: "Plum",
            frequency: 1,
            amount: GV
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: GV
          }], 2), ...eF(FV, 1)], VV)
        }

        function cF(VV) {
          return eF([{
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
          }], VV)
        }

        function pF(VV) {
          const GV = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            FV = [];
          for (const lV of GV) {
            const VV = [];
            for (const GV of lV) VV.push({
              name: GV,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            FV.push(...eF(VV, 1))
          }
          const kV = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            iV = [];
          for (const lV of kV) iV.push({
            name: lV,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...eF(FV, .999 * VV), ...eF(iV, .001 * VV)]
        }

        function aF(VV, GV) {
          return eF([{
            name: `${VV} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${VV} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${VV} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${VV} Hoe`,
            frequency: .2,
            amount: null
          }], GV)
        }

        function BF(VV, GV) {
          if (GV < 0 || GV > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${GV}`);
          const FV = [{
              name: "Arrow",
              frequency: 1 - GV,
              amount: {
                min: 15,
                max: 25
              }
            }],
            kV = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            iV = [];
          for (const lV of kV) iV.push({
            name: lV,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return FV.push(...eF(iV, GV)), eF(FV, VV)
        }

        function mF(VV, GV) {
          return eF([{
            name: `${VV} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${VV} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${VV} Crossbow`,
            frequency: .15,
            amount: null
          }, ...BF(1, {
            [gF.WOOD]: .05,
            [gF.STONE]: .1,
            [gF.IRON]: .3,
            [gF.GOLD]: .5,
            [gF.DIAMOND]: .7
          } [VV])], GV)
        }

        function DF(VV, GV) {
          if (VV === gF.STONE) throw new Error(`${VV} armour is not supported`);
          const FV = [{
              name: `${VV} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${VV} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${VV} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${VV} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${VV} Boots`,
              frequency: 1,
              amount: null
            }],
            kV = [...mF(VV, 1), ...eF(FV, 1.5)];
          return eF(kV, GV)
        }
        const CF = {
          [yV.c.COMMON]: new RF({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: qF(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: AF(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: TF(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: cF(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...aF(gF.WOOD, 1), ...aF(gF.STONE, 1), ...DF(gF.WOOD, 1), ...mF(gF.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [YF]
            }]
          }),
          [yV.c.UNCOMMON]: new RF({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: qF(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: AF(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: TF(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...cF(2), ...pF(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...aF(gF.STONE, 1), ...aF(gF.IRON, 1), ...mF(gF.STONE, 1), ...DF(gF.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [YF, wF]
            }]
          }),
          [yV.c.RARE]: new RF({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: qF(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: AF(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: TF(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...pF(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...aF(gF.IRON, 1), ...aF(gF.GOLD, 1), ...DF(gF.IRON, 1), ...DF(gF.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [YF, wF, oF, tF]
            }]
          }),
          [yV.c.EPIC]: new RF({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: qF(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: AF(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: TF(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...pF(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...aF(gF.GOLD, 1), ...aF(gF.DIAMOND, 1), ...DF(gF.GOLD, 1), ...DF(gF.DIAMOND, 1), ...eF([{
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
              items: [oF, OF, tF]
            }]
          }),
          [yV.c.LEGENDARY]: new RF({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: qF(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...pF(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...aF(gF.DIAMOND, 1), ...DF(gF.DIAMOND, 2), ...eF([{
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
              items: [oF, OF, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, tF]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (UF = 1, eF([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new jF("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new jF("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new jF("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new jF("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new jF("Spirit Gorilla")
              }], UF))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(VV) {
                return eF([{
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
                }], VV)
              }(1)
            }]
          })
        };
        var UF;
        class JF {
          constructor(VV, GV, FV, kV, iV, lV, fV) {
            this.lootChestBlockId = VV, this.seed = GV, this.x = FV, this.y = kV, this.z = iV, this.chestQuality = lV, this.nativeLoot = fV, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = CF[lV]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var VV, GV;
            return {
              data: {
                persisted: {
                  chestStr: null !== (VV = null === (GV = this.nativeLoot) || void 0 === GV ? void 0 : GV.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== VV ? VV : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const VV = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              GV = new IV.j(`${VV}|lootChestIds`),
              FV = bV(hV, 21, (VV => Uint8Array.from({
                length: VV
              }, (() => Math.floor(256 * GV.next()))))),
              kV = this.lootChestInventoryDistribution.sample(new IV.j(`${VV}|lootChest`), FV);
            return (0, yV.x)(kV)
          }
        }
        class EF {
          constructor(VV) {
            this.seed = void 0, this.UX = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: GV,
              UX: FV,
              blockMetadata: kV,
              itemMetadata: fV,
              prefabSize: KV,
              typeSettings: yV
            } = VV;
            EF.BLOCK_ID_MAPPINGS || (EF.BLOCK_ID_MAPPINGS = new sV(kV)), dF || (dF = new cV(fV)), this.seed = GV, this.UX = FV, this.nativeLoot = MV.x ? (0, MV.Z)((() => function(VV) {
              const GV = KF();
              return null === GV ? null : {
                seed: VV,
                ...GV
              }
            }(GV))) : null, this.invisibleSolidBlockId = kV["Invisible Solid"].id, this.emptySpawnerBlockId = kV["Empty Spawner Block"].id, this.chestToLootChestBlockId = new AV.b({
              [kV.Chest.id]: kV["Loot Chest"].id,
              [kV["Chest|meta|rot2"].id]: kV["Loot Chest|meta|rot2"].id,
              [kV["Chest|meta|rot3"].id]: kV["Loot Chest|meta|rot3"].id,
              [kV["Chest|meta|rot4"].id]: kV["Loot Chest|meta|rot4"].id
            }, "number");
            const IV = {};
            for (const iV of lV.q) IV[iV] = kV[`${iV} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = IV, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[EF.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(KV / 2);
            const dV = {};
            for (const lV in yV) {
              const VV = Number(lV);
              dV[VV] = {};
              const {
                densitySettings: kV
              } = yV[VV];
              for (const lV in kV) {
                const fV = Number(lV),
                  KV = kV[fV];
                let yV = null;
                if (null !== KV) {
                  const kV = Math.ceil(400 / KV.minDistanceBetweenPrefabs);
                  yV = new iV.c(`prefab|${VV}|${fV}`, KV.minDistanceBetweenPrefabs, !1, !0, GV, kV, FV, null, !0)
                }
                dV[VV][fV] = yV
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = dV
          }
          static isWithinPrefabClearing(VV, GV, FV) {
            for (const kV of FV) {
              if ((VV - kV.centreX) ** 2 + (GV - kV.centreZ) ** 2 < kV.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(VV, GV) {
            return new IV.j(`${VV}|${GV}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(VV, GV, FV, kV, iV) {
            const lV = [];
            for (const fV in this.prefabCentrePointGeneratorPerDensityPerType) {
              const KV = Number(fV),
                yV = this.prefabCentrePointGeneratorPerDensityPerType[KV];
              for (const fV in yV) {
                const IV = Number(fV),
                  dV = yV[IV];
                if (null === dV) continue;
                const XV = dV.gridSize;
                for (let fV = Math.floor(VV / XV); fV <= Math.floor((FV - 1) / XV); fV++)
                  for (let yV = Math.floor(GV / XV); yV <= Math.floor((kV - 1) / XV); yV++)
                    for (const [XV, MV] of dV.getCell(fV, yV).points) {
                      if (XV < VV || XV >= FV || MV < GV || MV >= kV) continue;
                      const fV = iV.generate(XV, MV)[0].biome.getRandomPrefab(this.prefabRandomAt(XV, MV), KV, IV);
                      null !== fV && fV.chestLocations.length > 0 && lV.push({
                        x: XV,
                        z: MV,
                        prefab: fV
                      })
                    }
              }
            }
            return lV
          }
          getPrefabsForChunk(VV, GV, FV, kV, iV, fV, KV) {
            const yV = [],
              IV = this.UX >> 1,
              dV = VV - this.prefabRadius,
              XV = VV + this.UX + this.prefabRadius,
              MV = GV - this.prefabRadius,
              LV = GV + this.UX + this.prefabRadius;
            for (const jV in this.prefabCentrePointGeneratorPerDensityPerType) {
              const RV = Number(jV),
                eV = this.prefabCentrePointGeneratorPerDensityPerType[RV];
              for (const jV in eV) {
                const gV = Number(jV),
                  YV = eV[gV];
                if (null === YV) continue;
                if (RV === lV.m.SURFACE && gV === lV.j.VERY_HIGH && !KV.regionMayHaveVeryHighSurfacePrefabs(dV, MV, XV, LV)) continue;
                const wV = YV.getPointsAroundPoint(VV + IV, GV + IV);
                for (const VV of wV) {
                  const GV = VV[0],
                    KV = VV[1];
                  if (GV < dV || GV >= XV || KV < MV || KV >= LV) continue;
                  const IV = kV.biome(GV, KV),
                    jV = this.prefabRandomAt(GV, KV),
                    eV = IV.getRandomPrefab(jV, RV, gV);
                  if (null === eV) continue;
                  if (RV === lV.m.SURFACE && !IV.canPlaceSurfacePrefab(GV, KV)) continue;
                  const YV = eV.transformationsEnabled ? yF.sample(jV) : 0,
                    wV = !!eV.transformationsEnabled && IF.sample(jV),
                    oV = ZF(eV, GV, KV, YV, wV),
                    {
                      anchorY: OV,
                      isOnSolidGround: tV
                    } = this.getPrefabGroundingInfo(oV, jV, FV, iV, fV);
                  if (!tV) continue;
                  if (RV === lV.m.SURFACE && null !== IV.maxSurfacePrefabRelief) {
                    const VV = oV.shouldSwapXZ ? eV.dimensionZ : eV.dimensionX,
                      kV = oV.shouldSwapXZ ? eV.dimensionX : eV.dimensionZ;
                    if (EF.footprintRelief(GV, KV, VV, kV, FV) > IV.maxSurfacePrefabRelief) continue
                  }
                  const qV = Math.ceil(Math.sqrt(eV.dimensionX * eV.dimensionX + eV.dimensionZ * eV.dimensionZ) / 2);
                  if (!IV.allowsPrefab(GV, KV, qV, OV, OV + eV.dimensionY - 1)) continue;
                  const AV = [];
                  for (const VV of eV.chestLocations) AV.push(VV.qualityDistribution.sample(jV));
                  const TV = [];
                  for (const VV of eV.spawnerBlockLocations) TV.push(VV.mobTypeDistribution.sample(jV));
                  yV.push(this.prefabAtPoint(oV, YV, wV, OV, AV, TV))
                }
              }
            }
            return yV
          }
          prefabAtPoint(VV, GV, FV, kV, iV, lV) {
            const fV = VV.prefab,
              KV = new TV.b;
            for (let dV = 0; dV < fV.chestLocations.length; dV++) {
              const GV = fV.chestLocations[dV],
                FV = vF(VV, GV.localX, GV.localZ),
                lV = SF(VV, GV.localX, GV.localZ),
                yV = kV + GV.localY;
              KV.set(FV, yV, lV, iV[dV])
            }
            const yV = new TV.b;
            for (let dV = 0; dV < fV.spawnerBlockLocations.length; dV++) {
              const GV = fV.spawnerBlockLocations[dV],
                FV = vF(VV, GV.localX, GV.localZ),
                iV = SF(VV, GV.localX, GV.localZ),
                KV = kV + GV.localY,
                IV = this.mobTypeToSpawnerBlockId[lV[dV]];
              yV.set(FV, KV, iV, IV)
            }
            let IV = null;
            return (0 !== GV || FV) && (IV = EF.BLOCK_ID_MAPPINGS.getBlockIdMapping(GV, FV)), {
              ...VV,
              anchorY: kV,
              chestLocationToQuality: KV,
              spawnerBlockLocationToBlockId: yV,
              blockIdMapping: IV,
              decodedPrefabSchematic: this.getDecodedPrefabSchematic(fV),
              worldBox: WF(VV, kV)
            }
          }
          static footprintRelief(VV, GV, FV, kV, iV) {
            let fV = 1 / 0,
              KV = -1 / 0;
            const yV = FV >> 1,
              IV = kV >> 1;
            for (let dV = -yV; dV <= yV; dV += Math.max(1, yV))
              for (let FV = -IV; FV <= IV; FV += Math.max(1, IV)) {
                const kV = iV.getOrGenerate(VV + dV, GV + FV, lV.g.GroundHeight);
                fV = Math.min(fV, kV), KV = Math.max(KV, kV)
              }
            return KV - fV
          }
          getPrefabGroundingInfo(VV, GV, FV, kV, iV) {
            const lV = VV.prefab,
              fV = VV.centreX,
              KV = VV.centreZ,
              yV = [];
            if ("centre" === lV.groundingPoints) yV.push([fV, KV]);
            else
              for (const XV of lV.groundingPoints) {
                const GV = vF(VV, XV.localX, XV.localZ),
                  FV = SF(VV, XV.localX, XV.localZ);
                yV.push([GV, FV])
              }
            let IV;
            const dV = lV.undergroundYInterval;
            if (null !== dV) {
              const {
                DF: VV,
                CF: FV
              } = dV;
              IV = this.getCaveGroundingInfoFromGroundingPoints(yV, lV.groundingRadius, GV, VV, FV, kV)
            } else IV = this.getSurfaceGroundingInfoFromGroundingPoints(yV, lV.groundingRadius, FV, kV, iV);
            return IV.anchorY += lV.yOffset, IV
          }
          getSurfaceGroundingInfoFromGroundingPoints(VV, GV, FV, kV, iV) {
            let KV = 1e4;
            for (const yV of VV) {
              const VV = yV[0],
                IV = yV[1];
              for (let yV = VV - GV; yV < VV + GV; yV++)
                for (let VV = IV - GV; VV < IV + GV; VV++) {
                  if (FV.getOrGenerate(yV, VV, lV.g.WaterHeight) !== fV.n) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const GV = FV.getOrGenerate(yV, VV, lV.g.GroundHeight);
                  if (YV.isInCave(yV, GV, VV, kV)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (QV.b.isNearFixedPointPrefab(yV, VV, iV)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  KV = Math.min(KV, GV)
                }
            }
            return {
              anchorY: KV,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(VV, GV, FV, kV, iV, lV) {
            const fV = [];
            for (const yV of VV) {
              const VV = yV[0],
                FV = yV[1];
              for (let kV = VV - GV; kV < VV + GV; kV++)
                for (let VV = FV - GV; VV < FV + GV; VV++) TG(kV, VV, lV, !1, fV)
            }

            function KV(VV, GV) {
              return Math.floor(FV.next() * (GV - VV + 1)) + VV
            }
            if (0 === fV.length) return {
              anchorY: KV(kV, iV),
              isOnSolidGround: !0
            };
            if (function(VV, GV, FV) {
                for (let kV = 0; kV < VV.length; kV++) {
                  const iV = VV[kV];
                  (iV.floorY < GV || iV.floorY > FV) && (VV.splice(kV, 1), kV--)
                }
              }(fV, kV, iV), 0 === fV.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: fV[KV(0, fV.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          getBlockFromPrefabAtPoint(VV, GV, FV, kV, iV) {
            var lV, fV;
            let KV = this.getPrefabBlock(VV, GV, FV, kV);
            if (0 === KV) return KV;
            var yV;
            if (KV === this.emptySpawnerBlockId && (KV = null !== (yV = kV.spawnerBlockLocationToBlockId.get(VV, GV, FV)) && void 0 !== yV ? yV : this.defaultSpawnerBlockId), KV < 0) return KV;
            if (KV = null !== (lV = null === (fV = kV.blockIdMapping) || void 0 === fV ? void 0 : fV[KV]) && void 0 !== lV ? lV : KV, void 0 !== this.chestToLootChestBlockId.reverseGet(KV)) {
              var IV;
              const lV = null !== (IV = kV.chestLocationToQuality.get(VV, GV, FV)) && void 0 !== IV ? IV : EF.DEFAULT_CHEST_QUALITY,
                fV = new JF(KV, this.seed, VV, GV, FV, lV, this.nativeLoot);
              iV.set(VV, GV, FV, fV)
            }
            return KV
          }
          getPrefabBlock(VV, GV, FV, kV) {
            const iV = kV.prefab,
              lV = GV - kV.anchorY;
            if (lV < 0 || lV >= iV.dimensionY) return 0;
            const fV = function(VV, GV, FV) {
                if (VV.shouldSwapXZ) return rF(VV, FV);
                return uF(VV, GV)
              }(kV, VV, FV),
              KV = function(VV, GV, FV) {
                if (VV.shouldSwapXZ) return uF(VV, GV);
                return rF(VV, FV)
              }(kV, VV, FV);
            return fV < 0 || fV >= iV.dimensionX || KV < 0 || KV >= iV.dimensionZ ? 0 : kV.decodedPrefabSchematic.get(fV, lV, KV)
          }
          getDecodedPrefabSchematic(VV) {
            const GV = EF.DECODED_PREFAB_SCHEMATIC_CACHE.get(VV.schematic);
            if (void 0 !== GV) return GV;
            const {
              dimensionX: FV,
              dimensionY: kV,
              dimensionZ: iV
            } = VV, lV = zV()(new Int32Array(FV * kV * iV), [FV, kV, iV]), fV = new TV.b;
            for (const KV of VV.chestLocations) fV.set(KV.localX, KV.localY, KV.localZ, !0);
            const IV = new TV.b;
            for (const KV of VV.spawnerBlockLocations) IV.set(KV.localX, KV.localY, KV.localZ, !0);
            for (let dV = 0; dV < FV; dV += yV.t)
              for (let GV = 0; GV < kV; GV += yV.t)
                for (let XV = 0; XV < iV; XV += yV.t) {
                  const MV = zV()(new Uint16Array(yV.t * yV.t * yV.t), [yV.t, yV.t, yV.t]),
                    LV = VV.schematic.getRLEChunk((0, yV.N)(dV), (0, yV.N)(GV), (0, yV.N)(XV));
                  KV.decode(LV, MV.data);
                  const jV = Math.min(yV.t, FV - dV),
                    RV = Math.min(yV.t, kV - GV),
                    eV = Math.min(yV.t, iV - XV);
                  for (let FV = 0; FV < jV; FV++)
                    for (let kV = 0; kV < RV; kV++)
                      for (let iV = 0; iV < eV; iV++) {
                        let KV = MV.get(FV, kV, iV);
                        const yV = dV + FV,
                          LV = GV + kV,
                          jV = XV + iV;
                        if (this.invisibleSolidBlockId === KV) KV = XF.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === KV) IV.get(yV, LV, jV) || console.error(`Empty spawner block found in prefab ${VV.schematic.name} at (${yV}, ${LV}, ${jV}) with no mob type specified. Defaulting to "${EF.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const GV = this.chestToLootChestBlockId.get(KV);
                          void 0 !== GV && (fV.get(yV, LV, jV) || console.error(`Chest found in prefab ${VV.schematic.name} at (${yV}, ${LV}, ${jV}) with no quality specified. Defaulting to "${EF.DEFAULT_CHEST_QUALITY}" quality.`), KV = GV)
                        }
                        lV.set(yV, LV, jV, KV)
                      }
                }
            return EF.DECODED_PREFAB_SCHEMATIC_CACHE.set(VV.schematic, lV), lV
          }
        }

        function uF(VV, GV) {
          let FV = GV - VV.anchorX;
          return null !== VV.xRotationOffset && (FV = VV.xRotationOffset - FV), FV
        }

        function rF(VV, GV) {
          let FV = GV - VV.anchorZ;
          return null !== VV.zRotationOffset && (FV = VV.zRotationOffset - FV), FV
        }

        function ZF(VV, GV, FV, kV, iV) {
          let lV = null,
            fV = null,
            KV = iV;
          switch (kV) {
            case 0:
              break;
            case 90:
              lV = VV.dimensionX - 1, KV = !KV;
              break;
            case 180:
              lV = VV.dimensionX - 1, fV = VV.dimensionZ - 1;
              break;
            case 270:
              fV = VV.dimensionZ - 1, KV = !KV;
              break;
            default:
              console.error(`Invalid prefab rotation: ${kV}`)
          }
          return {
            centreX: GV,
            centreZ: FV,
            anchorX: GV - (VV.dimensionX >> 1),
            anchorZ: FV - (VV.dimensionZ >> 1),
            prefab: VV,
            xRotationOffset: lV,
            zRotationOffset: fV,
            shouldSwapXZ: KV
          }
        }

        function WF(VV, GV) {
          const {
            prefab: FV
          } = VV, kV = FV.dimensionX - 1, iV = FV.dimensionZ - 1, lV = vF(VV, 0, 0), fV = vF(VV, kV, iV), KV = SF(VV, 0, 0), yV = SF(VV, kV, iV);
          return {
            minX: Math.min(lV, fV),
            maxX: Math.max(lV, fV),
            DF: GV,
            CF: GV + FV.dimensionY - 1,
            minZ: Math.min(KV, yV),
            maxZ: Math.max(KV, yV)
          }
        }

        function vF(VV, GV, FV) {
          return function(VV, GV) {
            null !== VV.xRotationOffset && (GV = VV.xRotationOffset - GV);
            return GV + VV.anchorX
          }(VV, VV.shouldSwapXZ ? FV : GV)
        }

        function SF(VV, GV, FV) {
          return function(VV, GV) {
            null !== VV.zRotationOffset && (GV = VV.zRotationOffset - GV);
            return GV + VV.anchorZ
          }(VV, VV.shouldSwapXZ ? GV : FV)
        }
        EF.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, EF.BLOCK_ID_MAPPINGS = void 0, EF.DEFAULT_MOB_TYPE = "Draugr Zombie", EF.DEFAULT_CHEST_QUALITY = yV.c.COMMON;
        var PF = function(VV) {
            return VV[VV.STANDARD = 0] = "STANDARD", VV[VV.FRILLED = 1] = "FRILLED", VV[VV.TALL = 2] = "TALL", VV[VV.FLAT = 3] = "FLAT", VV[VV.DROOPY = 4] = "DROOPY", VV
          }(PF || {}),
          HF = function(VV) {
            return VV[VV.TOP = 0] = "TOP", VV[VV.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", VV[VV.MIDDLE = 2] = "MIDDLE", VV[VV.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", VV[VV.BOTTOM = 4] = "BOTTOM", VV
          }(HF || {}),
          nF = function(VV) {
            return VV[VV.CIRCLE = 0] = "CIRCLE", VV[VV.DIAMOND = 1] = "DIAMOND", VV
          }(nF || {}),
          xF = function(VV) {
            return VV[VV.ALWAYS = 0] = "ALWAYS", VV[VV.SOMETIMES = 1] = "SOMETIMES", VV[VV.NEVER = 2] = "NEVER", VV
          }(xF || {});
        class sF {
          static initCanopyGenerationSchemaByShape(VV, GV, FV, kV) {
            return this.initCanopyGenerationSchemaByFunction(FV, ((FV, iV) => {
              const lV = kV === nF.CIRCLE ? Math.sqrt(FV * FV + iV * iV) : Math.max(Math.abs(FV - iV), Math.abs(FV + iV));
              return lV < VV ? xF.ALWAYS : lV < GV ? xF.SOMETIMES : xF.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(VV, GV) {
            const FV = new kV.f(2 * VV + 1, [-VV, -VV]);
            for (let kV = -VV; kV <= VV; kV++)
              for (let iV = -VV; iV <= VV; iV++) {
                const VV = GV(kV, iV);
                FV.set(kV, iV, VV)
              }
            return FV
          }
          constructor(VV, GV, FV, kV, lV) {
            this.UX = FV, this.seed = kV, this.blockMetadata = lV, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const fV = 1 / 30;
            if (this.treeInfos = {
                [yV.o.Maple]: {
                  trunkBlockId: lV["Maple Log"].id,
                  trunkBaseId: lV["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: lV["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: lV["Fruity Maple Leaves"].id,
                  canopyType: PF.STANDARD,
                  vineProbability: fV
                },
                [yV.o.Pine]: {
                  trunkBlockId: lV["Pine Log"].id,
                  trunkBaseId: lV["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: lV["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: lV["Pine Cone Leaves"].id,
                  canopyType: PF.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [yV.o.Plum]: {
                  trunkBlockId: lV["Plum Log"].id,
                  trunkBaseId: lV["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: lV["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: lV["Fruity Plum Leaves"].id,
                  canopyType: PF.STANDARD,
                  vineProbability: fV
                },
                [yV.o.Cedar]: {
                  trunkBlockId: lV["Cedar Log"].id,
                  trunkBaseId: lV["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: lV["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: PF.STANDARD,
                  vineProbability: fV
                },
                [yV.o.Aspen]: {
                  trunkBlockId: lV["Aspen Log"].id,
                  trunkBaseId: lV["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: lV["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: PF.FRILLED,
                  vineProbability: fV,
                  minHeight: 5,
                  maxHeight: 6
                },
                [yV.o.Jungle]: {
                  trunkBlockId: lV["Jungle Log"].id,
                  trunkBaseId: lV["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: lV["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: PF.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [yV.o.Palm]: {
                  trunkBlockId: lV["Palm Log"].id,
                  trunkBaseId: lV["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: lV["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: lV["Fruity Palm Leaves"].id,
                  canopyType: PF.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [yV.o.AutumnMaple]: {
                  trunkBlockId: lV["Maple Log"].id,
                  trunkBaseId: lV["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: lV["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: PF.STANDARD,
                  vineProbability: fV
                },
                [yV.o.Pear]: {
                  trunkBlockId: lV["Pear Log"].id,
                  trunkBaseId: lV["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: lV["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: lV["Fruity Pear Leaves"].id,
                  canopyType: PF.TALL,
                  vineProbability: fV,
                  minHeight: 3,
                  maxHeight: 5
                },
                [yV.o.Cherry]: {
                  trunkBlockId: lV["Cherry Log"].id,
                  trunkBaseId: lV["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: lV["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: lV["Fruity Cherry Leaves"].id,
                  canopyType: PF.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [yV.o.Spectral]: {
                  trunkBlockId: lV["Spectral Log"].id,
                  trunkBaseId: lV["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: lV["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: PF.STANDARD,
                  vineProbability: 0
                },
                [yV.o.Mango]: {
                  trunkBlockId: lV["Mango Log"].id,
                  trunkBaseId: lV["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: lV["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: lV["Fruity Mango Leaves"].id,
                  canopyType: PF.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [yV.o.AutumnAspen]: {
                  trunkBlockId: lV["Aspen Log"].id,
                  trunkBaseId: lV["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: lV["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: PF.FRILLED,
                  vineProbability: fV,
                  minHeight: 5,
                  maxHeight: 6
                },
                [yV.o.Dead]: {
                  trunkBlockId: lV["Barkless Maple Log"].id,
                  trunkBaseId: lV["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: PF.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [yV.o.FallenLog]: {
                  trunkBlockId: lV["Barkless Maple Log"].id,
                  trunkBaseId: lV["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: PF.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((VV => lV[VV].id)), this.maxTreeRadius = VV.maxTreeRadius, this.UX <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.UX <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [PF.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [HF.TOP]: sF.initCanopyGenerationSchemaByShape(.2, 1.1, 2, nF.CIRCLE),
                  [HF.UPPER_MIDDLE]: null,
                  [HF.MIDDLE]: sF.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, nF.CIRCLE),
                  [HF.LOWER_MIDDLE]: null,
                  [HF.BOTTOM]: sF.initCanopyGenerationSchemaByShape(2.8, 3, 2, nF.CIRCLE)
                }
              },
              [PF.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [HF.TOP]: sF.initCanopyGenerationSchemaByShape(.1, .1, 2, nF.CIRCLE),
                  [HF.UPPER_MIDDLE]: sF.initCanopyGenerationSchemaByShape(2, 2, 2, nF.DIAMOND),
                  [HF.MIDDLE]: null,
                  [HF.LOWER_MIDDLE]: sF.initCanopyGenerationSchemaByShape(3, 3, 2, nF.DIAMOND),
                  [HF.BOTTOM]: sF.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, nF.CIRCLE)
                }
              },
              [PF.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [HF.TOP]: sF.initCanopyGenerationSchemaByShape(.8, 2, 2, nF.DIAMOND),
                  [HF.UPPER_MIDDLE]: sF.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, nF.CIRCLE),
                  [HF.MIDDLE]: null,
                  [HF.LOWER_MIDDLE]: sF.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, nF.CIRCLE),
                  [HF.BOTTOM]: sF.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, nF.CIRCLE)
                }
              },
              [PF.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [HF.TOP]: sF.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, nF.CIRCLE),
                  [HF.UPPER_MIDDLE]: sF.initCanopyGenerationSchemaByFunction(3, ((VV, GV) => {
                    if (Math.sqrt(VV * VV + GV * GV) > 3.2) return xF.NEVER;
                    const FV = Math.abs(VV),
                      kV = Math.abs(GV);
                    return 1 === FV && 3 === kV || 3 === FV && 1 === kV ? xF.SOMETIMES : xF.ALWAYS
                  })),
                  [HF.MIDDLE]: null,
                  [HF.LOWER_MIDDLE]: null,
                  [HF.BOTTOM]: null
                }
              },
              [PF.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [HF.TOP]: sF.initCanopyGenerationSchemaByShape(2, 2, 2, nF.CIRCLE),
                  [HF.UPPER_MIDDLE]: sF.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, nF.CIRCLE),
                  [HF.MIDDLE]: null,
                  [HF.LOWER_MIDDLE]: sF.initCanopyGenerationSchemaByFunction(2, ((VV, GV) => 2 === Math.abs(VV) && 2 === Math.abs(GV) ? xF.SOMETIMES : xF.ALWAYS)),
                  [HF.BOTTOM]: sF.initCanopyGenerationSchemaByFunction(2, ((VV, GV) => {
                    const FV = Math.abs(VV),
                      kV = Math.abs(GV);
                    return 2 === FV && 2 === kV || 0 === FV && 1 === kV || 1 === FV && 0 === kV ? xF.ALWAYS : xF.NEVER
                  }))
                }
              }
            };
            for (const iV in this.canopyInfos) {
              const VV = this.canopyInfos[iV];
              if (VV.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${VV.radius} for canopy type "${iV}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let KV = 1e5,
              IV = 0;
            for (const iV of VV.biomeSelector.QF) iV.biome.treeMinDist && (KV = Math.min(KV, iV.biome.treeMinDist), IV = Math.max(IV, iV.biome.treeMinDist));
            this.treePointGen = new iV.c("tree", 6, !0, !1, kV, 300, FV, {
              func: VV => GV.getBiome(VV[0], VV[1]).biome.treeMinDist || IV,
              min: KV,
              max: IV
            }, !1, 2)
          }
          getTreesForChunk(VV, GV, FV, kV, iV, KV, dV) {
            const XV = [];
            for (let MV = VV - this.maxTreeRadius; MV < VV + this.UX + this.maxTreeRadius; MV++)
              for (let VV = GV - this.maxTreeRadius; VV < GV + this.UX + this.maxTreeRadius; VV++) {
                if (!this.treePointGen.isPoint(MV, VV)) continue;
                const GV = kV.biome(MV, VV);
                if (null !== GV.treeMinDist) {
                  if (GV.getTotalTreeChance() <= 0 && console.error("Biome", GV, "has 0 total tree chance"), FV.getOrGenerate(MV, VV, lV.g.WaterHeight) !== fV.n) continue;
                  const kV = FV.getOrGenerate(MV, VV, lV.g.GroundHeight);
                  if (YV.isInCave(MV, kV, VV, iV)) continue;
                  if (EF.isWithinPrefabClearing(MV, VV, KV)) continue;
                  if (QV.b.isNearFixedPointPrefab(MV, VV, dV)) continue;
                  const LV = new IV.j(`${MV}${VV}${this.seed}treeHeight`),
                    jV = sF.getTreeTypeFromBiome(GV, LV);
                  let {
                    height: RV,
                    vineDir: eV
                  } = this.getRandTreeInfo(LV, jV);
                  if (jV === yV.o.FallenLog) {
                    eV = LV.next() < .5 ? 0 : 1;
                    for (let GV = -1; GV < RV - 1; GV++) {
                      if (FV.getOrGenerate(0 === eV ? MV + GV : MV, 0 === eV ? VV : VV + GV, lV.g.GroundHeight) !== kV) {
                        RV = 1;
                        break
                      }
                    }
                  }
                  XV.push({
                    treeX: MV,
                    treeZ: VV,
                    trunkBase: kV + 1,
                    height: RV,
                    vineDir: eV,
                    treeType: jV
                  })
                }
              }
            return XV
          }
          getRandTreeInfo(VV, GV) {
            var FV, kV;
            const iV = this.treeInfos[GV],
              lV = null !== (FV = iV.minHeight) && void 0 !== FV ? FV : this.minTreeHeight,
              fV = null !== (kV = iV.maxHeight) && void 0 !== kV ? kV : this.maxTreeHeight;
            return {
              height: Math.floor(VV.next() * (fV - lV)) + lV,
              vineDir: VV.next() < iV.vineProbability ? Math.floor(4 * VV.next()) : -1
            }
          }
          static getTreeTypeFromBiome(VV, GV) {
            const FV = Math.floor(GV.next() * VV.getTotalTreeChance());
            let kV = 0,
              iV = 0;
            for (; kV <= FV;) kV += VV.treeChances[iV].chance, iV++;
            return VV.treeChances[iV - 1].treeType
          }
          addTreesToChunk(VV, GV, FV, kV, iV) {
            for (const lV of iV) {
              const iV = new IV.j(`${lV.treeX}|${lV.treeZ}|${lV.trunkBase}|tree`);
              if (lV.treeType === yV.o.Dead || lV.treeType === yV.o.FallenLog) {
                this.addDeadTreeToChunk(VV, GV, FV, kV, lV, iV);
                continue
              }
              const fV = this.addTreeCanopyToChunk(VV, GV, FV, kV, lV, iV);
              this.addTreeTrunkToChunk(VV, GV, FV, kV, lV, fV)
            }
          }
          addDeadTreeToChunk(VV, GV, FV, kV, iV, lV) {
            const fV = this.deadWoodIds[Math.floor(lV.next() * this.deadWoodIds.length)],
              {
                treeX: KV,
                treeZ: IV,
                trunkBase: dV,
                height: XV
              } = iV,
              MV = (iV, lV, KV) => {
                iV >= GV && iV < GV + this.UX && lV >= FV && lV < FV + this.UX && KV >= kV && KV < kV + this.UX && VV.set(iV - GV, lV - FV, KV - kV, fV)
              };
            if (iV.treeType === yV.o.FallenLog) {
              if (XV <= 1) return void MV(KV, dV, IV);
              for (let VV = -1; VV < XV - 1; VV++) MV(0 === iV.vineDir ? KV + VV : KV, dV, 0 === iV.vineDir ? IV : IV + VV);
              return
            }
            for (let yV = dV; yV < dV + XV; yV++) MV(KV, yV, IV);
            const LV = XV <= 3 ? 1 : 1 + Math.floor(3 * lV.next()),
              jV = dV + (XV >> 1);
            for (let yV = 0; yV < LV; yV++) {
              const VV = jV + Math.floor(lV.next() * (dV + XV - jV)),
                GV = Math.floor(4 * lV.next()),
                FV = 0 === GV ? 1 : 1 === GV ? -1 : 0,
                kV = 2 === GV ? 1 : 3 === GV ? -1 : 0;
              MV(KV + FV, VV, IV + kV), lV.next() < .5 && MV(KV + 2 * FV, VV + (lV.next() < .6 ? 1 : 0), IV + 2 * kV)
            }
            lV.next() < .35 && MV(KV, dV + XV, IV)
          }
          addTreeCanopyToChunk(VV, GV, FV, kV, iV, lV) {
            const fV = iV.treeX,
              KV = iV.treeZ,
              yV = iV.trunkBase,
              IV = yV + iV.height - 1,
              dV = this.treeInfos[iV.treeType],
              XV = this.canopyInfos[dV.canopyType],
              MV = yV + iV.height + XV.canopyBottomOffset,
              LV = yV + iV.height + XV.canopyTopOffset,
              jV = Math.max(MV, FV),
              RV = Math.min(LV, FV + this.UX - 1);
            if (RV < jV) return MV;
            const eV = Math.max(fV - XV.radius, GV),
              gV = Math.min(fV + XV.radius, GV + this.UX - 1);
            if (eV > gV) return MV;
            const YV = Math.max(KV - XV.radius, kV),
              wV = Math.min(KV + XV.radius, kV + this.UX - 1);
            if (YV > wV) return MV;
            const oV = dV.canopyLeavesId,
              OV = dV.canopyLeavesWithDropId;
            return dV.canopyType === PF.FRILLED ? this.addFrilledCanopyToChunk(VV, GV, FV, kV, fV, KV, eV, gV, YV, wV, IV, oV, OV, jV, RV, LV, XV.canopyLevelToGenerationSchema, lV) : dV.canopyType === PF.TALL || dV.canopyType === PF.DROOPY ? this.addTallOrDroopyCanopyToChunk(VV, GV, FV, kV, fV, KV, eV, gV, YV, wV, IV, oV, OV, jV, RV, LV, XV.canopyLevelToGenerationSchema, lV) : dV.canopyType === PF.FLAT ? this.addFlatCanopyToChunk(VV, GV, FV, kV, fV, KV, eV, gV, YV, wV, IV, oV, OV, jV, RV, LV, XV.canopyLevelToGenerationSchema, lV) : this.addStandardCanopyToChunk(VV, GV, FV, kV, fV, KV, eV, gV, YV, wV, IV, oV, OV, jV, RV, LV, XV.canopyLevelToGenerationSchema, lV), MV
          }
          addStandardCanopyToChunk(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV) {
            for (let YV = fV; YV <= KV; YV++) {
              const fV = YV - iV;
              for (let iV = LV; iV <= jV; iV++) {
                let KV;
                KV = iV === RV ? HF.TOP : iV === RV - 1 ? HF.MIDDLE : HF.BOTTOM;
                const LV = eV[KV];
                for (let jV = yV; jV <= IV; jV++) {
                  const KV = jV - lV;
                  this.applyCanopyGenerationSchema(VV, GV, FV, kV, YV, iV, jV, dV, XV, MV, fV, KV, LV, gV)
                }
              }
            }
          }
          addFrilledCanopyToChunk(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV) {
            const YV = gV.next() < .7;
            for (let wV = fV; wV <= KV; wV++) {
              const fV = wV - iV;
              for (let iV = LV; iV <= jV; iV++) {
                const KV = RV - iV;
                let LV;
                if (0 === KV) LV = HF.TOP;
                else if (2 === KV) {
                  if (!YV) continue;
                  LV = HF.LOWER_MIDDLE
                } else LV = 4 === KV ? HF.BOTTOM : HF.UPPER_MIDDLE;
                const jV = eV[LV];
                for (let RV = yV; RV <= IV; RV++) {
                  const KV = RV - lV;
                  this.applyCanopyGenerationSchema(VV, GV, FV, kV, wV, iV, RV, dV, XV, MV, fV, KV, jV, gV)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV) {
            for (let YV = fV; YV <= KV; YV++) {
              const fV = YV - iV;
              for (let iV = LV; iV <= jV; iV++) {
                let KV;
                KV = iV === RV ? HF.TOP : iV === RV - 1 ? HF.UPPER_MIDDLE : iV === RV - 2 ? HF.LOWER_MIDDLE : HF.BOTTOM;
                const LV = eV[KV];
                for (let jV = yV; jV <= IV; jV++) {
                  const KV = jV - lV;
                  this.applyCanopyGenerationSchema(VV, GV, FV, kV, YV, iV, jV, dV, XV, MV, fV, KV, LV, gV)
                }
              }
            }
          }
          addFlatCanopyToChunk(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV) {
            for (let YV = fV; YV <= KV; YV++) {
              const fV = YV - iV;
              for (let iV = LV; iV <= jV; iV++) {
                let KV;
                iV === RV ? KV = HF.TOP : iV === RV - 1 && (KV = HF.UPPER_MIDDLE);
                const LV = eV[KV];
                for (let jV = yV; jV <= IV; jV++) {
                  const KV = jV - lV;
                  this.applyCanopyGenerationSchema(VV, GV, FV, kV, YV, iV, jV, dV, XV, MV, fV, KV, LV, gV)
                }
              }
            }
          }
          applyCanopyGenerationSchema(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV, LV) {
            if (lV <= KV && 0 === dV && 0 === XV) return;
            let jV;
            const RV = MV.get(dV, XV);
            if (RV === xF.ALWAYS) jV = yV;
            else {
              if (RV === xF.NEVER) return;
              if (RV !== xF.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${RV}`);
              if (!(LV.next() < .8)) return;
              jV = yV
            }
            null !== IV && LV.next() < 1 / 15 && (jV = IV), VV.set(iV - GV, lV - FV, fV - kV, jV)
          }
          addTreeTrunkToChunk(VV, GV, FV, kV, iV, lV) {
            const fV = GV + this.UX,
              KV = FV + this.UX,
              yV = kV + this.UX,
              IV = iV.treeX,
              dV = iV.trunkBase,
              XV = iV.treeZ,
              MV = this.treeInfos[iV.treeType],
              LV = GV <= IV && IV < fV && kV <= XV && XV < yV,
              jV = FV <= dV && dV < KV,
              RV = Math.max(dV + 1, FV),
              eV = Math.min(dV + iV.height, KV) - 1;
            if (lV = Math.min(lV, KV), LV) {
              jV && VV.set(IV - GV, dV - FV, XV - kV, MV.trunkBaseId);
              for (let iV = RV; iV <= eV; iV++) VV.set(IV - GV, iV - FV, XV - kV, MV.trunkBlockId)
            }
            const gV = iV.vineDir;
            if (-1 === gV) return;
            let YV, wV = 0,
              oV = 0;
            0 === gV ? (wV = -1, YV = this.blockMetadata["Vines|meta|rot4"].id) : 1 === gV ? (oV = 1, YV = this.blockMetadata.Vines.id) : 2 === gV ? (wV = 1, YV = this.blockMetadata["Vines|meta|rot2"].id) : 3 === gV && (oV = -1, YV = this.blockMetadata["Vines|meta|rot3"].id);
            const OV = IV + wV,
              tV = XV + oV;
            if (!(OV < GV || OV >= fV || tV < kV || tV >= yV)) {
              jV && VV.set(OV - GV, dV - FV, tV - kV, YV);
              for (let iV = RV; iV < lV; iV++) VV.set(OV - GV, iV - FV, tV - kV, YV)
            }
          }
          getAllBlocksForTree(VV) {
            const GV = this.UX >> 1,
              FV = VV.treeX - GV,
              kV = VV.trunkBase,
              iV = VV.treeZ - GV,
              lV = [],
              fV = new NF(lV, FV, kV, iV);
            return this.addTreesToChunk(fV, FV, kV, iV, [VV]), lV
          }
        }
        class NF {
          constructor(VV, GV, FV, kV) {
            this.treeBlocks = VV, this.startX = GV, this.startY = FV, this.startZ = kV
          }
          set(VV, GV, FV, kV) {
            this.treeBlocks.push({
              x: VV + this.startX,
              y: GV + this.startY,
              z: FV + this.startZ,
              id: kV
            })
          }
        }
        class zF {
          constructor(VV, GV, FV, kV, lV, fV, KV, yV) {
            this.prefabGenerator = kV, this.seed = void 0, this.UX = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = KV, this.UX = VV, this.biomeSelector = GV, this.treeGenerator = FV, this.blockMetadata = lV, this.oreGenerator = fV, this.bedrockId = lV.Bedrock.id, this.stillWaterId = lV.Water.id, this.spanWaterId = yV ? lV["River Water"].id : this.stillWaterId, this.sandId = lV.Sand.id, this.clayId = lV.Clay.id, this.chalkId = lV.Chalk.id, this.grassBlockId = lV["Grass Block"].id, this.dirtId = lV.Dirt.id, this.riverbedFeatureGenerator = new iV.c("clay", 50, !1, !0, KV, 4, VV, null, !0)
          }
          fillChunk(VV, GV, FV, iV, KV, yV, dV, XV, MV, LV, jV, RV, eV) {
            if (FV + this.UX <= fV.p.bedrockLevel) return {
              specialBlocks: []
            };
            const gV = new TV.b,
              YV = eV.minTerrainHeight,
              wV = eV.maxTerrainHeight,
              oV = eV.hasWater,
              OV = this.nativeFill;
            null !== OV && OV.base(VV, GV, FV, iV, KV, LV, XV, MV, RV, eV) || this.fillBaseJs(VV, GV, FV, iV, KV, XV, MV, LV, RV, eV);
            for (const kV of dV) {
              const lV = kV.worldBox,
                fV = Math.min(GV + this.UX - 1, lV.maxX),
                KV = Math.min(FV + this.UX - 1, lV.CF),
                yV = Math.min(iV + this.UX - 1, lV.maxZ);
              for (let IV = Math.max(GV, lV.minX); IV <= fV; IV++)
                for (let fV = Math.max(FV, lV.DF); fV <= KV; fV++)
                  for (let KV = Math.max(iV, lV.minZ); KV <= yV; KV++) {
                    const lV = this.prefabGenerator.getBlockFromPrefabAtPoint(IV, fV, KV, kV, gV);
                    0 !== lV && VV.set(IV - GV, fV - FV, KV - iV, lV === XF.GUARANTEED_AIR ? 0 : lV)
                  }
            }
            wV + this.treeGenerator.maxTreeHeight >= FV && this.treeGenerator.addTreesToChunk(VV, GV, FV, iV, yV);
            const tV = eV.water;
            for (let kV = 0; kV < tV.length; kV += 5) {
              const GV = tV[kV],
                iV = tV[kV + 1],
                lV = tV[kV + 2] - FV,
                fV = tV[kV + 3] - FV;
              for (let FV = Math.max(lV, 0); FV < Math.min(fV, this.UX); FV++) VV.set(GV, FV, iV, this.spanWaterId);
              if (fV >= 0 && fV < this.UX) {
                const FV = tV[kV + 4];
                VV.set(GV, fV, iV, FV === this.stillWaterId ? this.spanWaterId : FV)
              }
            }
            let qV, AV, cV;
            if (this.addSurfaceBlocks(VV, FV, eV.lilyPads), oV && wV >= FV && YV < FV + this.UX)
              for (let TV = GV; TV < GV + this.UX; TV++)
                for (let yV = iV; yV < iV + this.UX; yV++) {
                  const dV = KV.get(TV, yV, lV.g.WaterHeight),
                    XV = KV.get(TV, yV, lV.g.GroundHeight);
                  if (dV !== fV.n && XV >= FV && XV < FV + this.UX)
                    if (dV === XV) VV.set(TV - GV, XV - FV, yV - iV, this.sandId);
                    else {
                      const lV = this.riverbedFeatureGenerator.getClosestPoint(TV, yV);
                      if ((0, kV.C)(lV, TV, yV) < 100) qV === lV[0] && AV === lV[1] || (qV = lV[0], AV = lV[1], cV = new IV.j(`${this.seed}${qV}${AV}`).next() < .3 ? this.chalkId : this.clayId), VV.set(TV - GV, XV - FV, yV - iV, cV), XV - 1 >= FV && VV.set(TV - GV, XV - 1 - FV, yV - iV, cV), XV - 2 >= FV && VV.set(TV - GV, XV - 2 - FV, yV - iV, cV);
                      else {
                        const kV = LV.biomeIds.get(TV, yV),
                          lV = this.biomeSelector.getBiomeFromId(kV);
                        VV.set(TV - GV, XV - FV, yV - iV, lV.getLowsoilBlockType(TV, XV, yV, XV))
                      }
                    }
                }
            for (const kV of jV)
              for (let lV = GV; lV < GV + this.UX; lV++)
                for (let fV = FV; fV < FV + this.UX; fV++)
                  for (let KV = iV; KV < iV + this.UX; KV++) {
                    const yV = QV.b.getBlockFromFixedPointPrefab(lV, fV, KV, kV);
                    0 !== yV && VV.set(lV - GV, fV - FV, KV - iV, yV)
                  }
            const pV = [];
            for (const kV of gV) {
              const lV = kV.val;
              if (VV.get(kV.x - GV, kV.y - FV, kV.z - iV) !== lV.getBlockId()) continue;
              const fV = lV.generate(),
                KV = [kV.x, kV.y, kV.z];
              pV.push({
                pos: KV,
                ...fV
              })
            }
            return {
              specialBlocks: pV
            }
          }
          fillBaseJs(VV, GV, FV, kV, iV, KV, yV, IV, dV, XV) {
            const MV = XV.minTerrainHeight,
              LV = XV.maxTerrainHeight;
            if (LV >= FV && MV < FV + this.UX)
              for (let RV = GV; RV < GV + this.UX; RV++)
                for (let KV = kV; KV < kV + this.UX; KV++) {
                  const yV = IV.biomeIds.get(RV, KV),
                    dV = this.biomeSelector.getBiomeFromId(yV),
                    XV = iV.get(RV, KV, lV.g.GroundHeight);
                  if (XV >= FV && XV < FV + this.UX) {
                    const yV = iV.get(RV, KV, lV.g.IsLake) === fV.g ? dV.getDryBedBlock(RV, XV, KV) : dV.getTopsoilBlock(RV, XV, KV);
                    VV.set(RV - GV, XV - FV, KV - kV, yV)
                  }
                }
            if (LV + 1 >= FV && MV - 4 < FV + this.UX)
              for (let fV = GV; fV < GV + this.UX; fV++)
                for (let KV = kV; KV < kV + this.UX; KV++) {
                  const yV = IV.biomeIds.get(fV, KV),
                    dV = this.biomeSelector.getBiomeFromId(yV),
                    XV = iV.get(fV, KV, lV.g.GroundHeight),
                    MV = Math.min(XV, FV + this.UX);
                  for (let iV = Math.max(XV - 4, FV); iV < MV; iV++) VV.set(fV - GV, iV - FV, KV - kV, dV.getLowsoilBlockType(fV, iV, KV, XV))
                }
            const jV = XV.banks;
            for (let lV = 0; lV < jV.length; lV += 3) {
              const GV = jV[lV],
                kV = jV[lV + 1] - FV,
                iV = jV[lV + 2];
              for (let FV = Math.max(kV - 4, 0); FV < Math.min(kV, this.UX); FV++) VV.set(GV, FV, iV, this.dirtId);
              kV >= 0 && kV < this.UX && VV.set(GV, kV, iV, this.grassBlockId)
            }
            if (LV - 4 >= FV) {
              const fV = this.biomeSelector.anyStrata;
              for (let KV = GV; KV < GV + this.UX; KV++)
                for (let yV = kV; yV < kV + this.UX; yV++) {
                  const dV = IV.stoneTypeIds.get(KV, yV),
                    XV = iV.get(KV, yV, lV.g.GroundHeight),
                    MV = Math.min(XV - 4, FV + this.UX),
                    LV = fV ? this.biomeSelector.getBiomeFromId(IV.biomeIds.get(KV, yV)) : null,
                    jV = null !== LV && LV.strataDepth > 0 ? XV - 4 - LV.strataDepth : MV;
                  for (let iV = FV; iV < MV; iV++) {
                    const lV = iV >= jV ? LV.getStrataBlock(KV, iV, yV, XV) : 0;
                    VV.set(KV - GV, iV - FV, yV - kV, 0 !== lV ? lV : dV)
                  }
                }
            }
            if (LV - 4 >= FV && this.oreGenerator.addOresToChunk(VV, GV, FV, kV, 4, iV, yV), LV >= FV && (YV.addCavesToChunk(VV, GV, FV, kV, iV, KV), UG.addCaveDecorationsToChunk(VV, GV, FV, kV, this.UX, dV)), fV.p.bedrockLevel >= FV && fV.p.bedrockLevel < FV + this.UX)
              for (let lV = GV; lV < GV + this.UX; lV++)
                for (let iV = kV; iV < kV + this.UX; iV++) VV.set(lV - GV, fV.p.bedrockLevel - FV, iV - kV, this.bedrockId);
            this.addSurfaceBlocks(VV, FV, XV.flora)
          }
          addSurfaceBlocks(VV, GV, FV) {
            for (let kV = 0; kV < FV.length; kV += 4) {
              const iV = FV[kV + 1] - GV;
              iV >= 0 && iV < this.UX && VV.set(FV[kV], iV, FV[kV + 2], FV[kV + 3])
            }
          }
        }
        class bF {
          constructor(VV) {
            this.closest = VV
          }
          biome(VV, GV) {
            return this.closest.getOrGenerate(VV, GV)[0].biome
          }
          biomeId(VV, GV) {
            return this.closest.getOrGenerate(VV, GV)[0].biomeId
          }
          stoneTypeId(VV, GV) {
            return this.closest.getOrGenerate(VV, GV)[0].biomeModifiers.stoneTypeId
          }
        }
        class hF {
          constructor(VV, GV, FV, kV) {
            this.native = VV, this.chunkX = GV, this.chunkZ = FV, this.fixed = kV, this.columns = []
          }
          get(VV, GV) {
            const FV = this.columns[VV] ??= [];
            let kV = FV[GV];
            if (void 0 === kV) {
              const iV = this.native.column(this.chunkX, this.chunkZ, VV, GV, this.fixed);
              kV = null === iV ? null : Float64Array.from(iV), FV[GV] = kV
            }
            return kV
          }
        }
        const QF = lV.g.NumFields,
          Vk = lV.g.NumFields + 1;
        class Gk {
          constructor(VV, GV) {
            this.outer = VV, this.makeJs = GV, this.js = null
          }
          generateAndSet(VV, GV, FV) {
            const kV = this.outer.get(VV, GV);
            if (null === kV) return this.js ??= this.makeJs(), void this.js.generateAndSet(VV, GV, FV);
            FV.set(VV, GV, lV.g.GroundHeight, kV[lV.g.GroundHeight]), FV.set(VV, GV, lV.g.WaterHeight, kV[lV.g.WaterHeight]), FV.set(VV, GV, lV.g.CavesAllowedBelowY, kV[lV.g.CavesAllowedBelowY]), FV.set(VV, GV, lV.g.IsLake, kV[lV.g.IsLake])
          }
        }
        class Fk {
          constructor(VV, GV, FV, kV, iV, lV, fV, KV) {
            this.biomeSelector = VV, this.chunkX = GV, this.chunkZ = FV, this.UX = kV, this.biomeIds = iV, this.stoneIds = lV, this.outer = fV, this.js = KV
          }
          inner(VV, GV) {
            return VV >= this.chunkX && VV < this.chunkX + this.UX && GV >= this.chunkZ && GV < this.chunkZ + this.UX
          }
          biome(VV, GV) {
            if (this.inner(VV, GV)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(VV, GV));
            const FV = this.outer.get(VV, GV);
            return null === FV ? this.js.getOrGenerate(VV, GV)[0].biome : this.biomeSelector.getBiomeFromId(FV[QF])
          }
          biomeId(VV, GV) {
            if (this.inner(VV, GV)) return this.biomeIds.get(VV, GV);
            const FV = this.outer.get(VV, GV);
            return null === FV ? this.js.getOrGenerate(VV, GV)[0].biomeId : FV[QF]
          }
          stoneTypeId(VV, GV) {
            if (this.inner(VV, GV)) return this.stoneIds.get(VV, GV);
            const FV = this.outer.get(VV, GV);
            return null === FV ? this.js.getOrGenerate(VV, GV)[0].biomeModifiers.stoneTypeId : FV[Vk]
          }
        }
        class kk {
          constructor(VV, GV) {
            this.native = VV, this.parts = GV
          }
          make(VV, GV) {
            const {
              parts: FV
            } = this, iV = FV.fixedPointPrefabTracker.fixedPointPrefabsForChunk(VV, GV);
            if (iV.length > MV.q) return null;
            const fV = this.native.chunk(VV, GV, iV);
            if (null === fV) return null;
            const KV = fV.heightmap.slice(),
              yV = new kV.f(FV.UX, [VV, GV], fV.biomeIds.slice()),
              IV = new kV.f(FV.UX, [VV, GV], fV.stoneIds.slice()),
              dV = null === fV.EF ? null : fV.EF.slice(),
              XV = (this.native.hasSurface ? MV.F : 0) | (null === this.native.placement ? 0 : MV.B & this.native.placement.stages),
              LV = null !== dV && 0 !== XV ? this.native.surface(VV, GV, XV) : null,
              {
                nearestFixedPrefabInfoForChunk: jV,
                decodedFixedPointPrefabsForChunk: RV
              } = FV.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(VV, GV),
              eV = new hF(this.native, VV, GV, iV),
              gV = new kV.n(FV.biomeSelector),
              YV = new Gk(eV, (() => FV.heightmapGenerator(gV, jV))),
              wV = kV.o.fromInner(KV, FV.UX, [VV, GV], lV.g.NumFields, YV),
              oV = null === dV ? FV.caveGenerator.getCaveHeightmapVals(VV, GV, wV) : FV.caveGenerator.getCaveHeightmapValsFromInner(VV, GV, wV, dV);
            return {
              mainBiomes: new Fk(FV.biomeSelector, VV, GV, FV.UX, yV, IV, eV, gV),
              nearestFixedPrefabInfoForChunk: jV,
              decodedFixedPointPrefabsForChunk: RV,
              heightmapVals: wV,
              caveHeightmapVals: oV,
              biomeInfos: () => ({
                biomeIds: yV,
                stoneTypeIds: IV
              }),
              native: LV
            }
          }
        }
        const ik = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function lk(VV) {
          return 65535 & VV
        }

        function fk(VV) {
          if (!(VV instanceof VG.j)) return null;
          const GV = VG.j.prototype;
          if (ik.every((FV => VV[FV] === GV[FV]))) return {
            snowy: !1,
            topsoil: lk(VV.topsoilBlockType),
            lowsoil: lk(VV.lowsoilBlockType)
          };
          const FV = VG.ab.prototype;
          if (VV.getTopsoilBlock !== FV.getTopsoilBlock || VV.getLowsoilBlockType !== FV.getLowsoilBlockType || VV.getDryBedBlock !== GV.getDryBedBlock || VV.getStrataBlock !== GV.getStrataBlock) return null;
          const kV = [];
          for (const dV of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var iV;
            const GV = null === (iV = VV.blockMetadata) || void 0 === iV ? void 0 : iV[dV];
            if (void 0 === GV || null === GV) return null;
            kV.push(lk(GV.id))
          }
          const [lV, fV, KV, yV, IV] = kV;
          return {
            snowy: !0,
            snow: lV,
            stone: fV,
            grass: KV,
            rockyDirt: yV,
            dirt: IV
          }
        }
        class Kk {
          constructor(VV, GV) {
            this.backend = VV, this.tables = GV, this.registration = void 0, this.registration = new MV.d(VV, (() => VV.addFill(GV.spec)))
          }
          base(VV, GV, FV, kV, iV, lV, KV, yV, IV, dV) {
            const XV = VV.data;
            if (!(XV instanceof Uint16Array) || 32768 !== XV.length || 0 !== VV.offset || 1024 !== VV.stride[0] || 32 !== VV.stride[1] || 1 !== VV.stride[2] || (0 | GV) !== GV || (0 | FV) !== FV || (0 | kV) !== kV) return !1;
            if (function(VV, GV) {
                return VV > GV.maxTerrainHeight + 1 && !(fV.p.bedrockLevel >= VV && fV.p.bedrockLevel < VV + 32)
              }(FV, dV)) return !1;
            const LV = this.backend,
              jV = this.registration.idNow();
            let RV = LV.fillBase(jV, GV, FV, kV);
            if (RV === MV.j) {
              const VV = function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
                var IV, dV;
                if (16 !== lV.numCaveTypes || 32 !== lV.UX || lV.caveTypeToBlockIds !== VV.caveTypeToBlockIds || lV.caveTypePrioritization !== VV.caveTypePrioritization || !(fV instanceof Int32Array) || !(yV.banks instanceof Int32Array) || !(yV.flora instanceof Int32Array)) return null;
                const XV = null !== (IV = null === (dV = kV.int16DataAt) || void 0 === dV ? void 0 : dV.call(kV, GV, FV)) && void 0 !== IV ? IV : null,
                  MV = iV.biomeIds.int16DataAt(GV, FV),
                  LV = iV.stoneTypeIds.int16DataAt(GV, FV),
                  jV = lV.int16DataAt(GV, FV);
                if (null === XV || null === MV || null === LV || null === jV) return null;
                const RV = new Float64Array(4 * KV.length);
                return KV.forEach(((VV, GV) => {
                  RV[4 * GV] = VV.x, RV[4 * GV + 1] = VV.y, RV[4 * GV + 2] = VV.z, RV[4 * GV + 3] = VV.Af
                })), {
                  heightmap: XV,
                  biomeIds: MV,
                  stoneIds: LV,
                  EF: jV,
                  lk: fV,
                  ZF: RV,
                  banks: yV.banks,
                  flora: yV.flora,
                  minTerrainHeight: yV.minTerrainHeight,
                  maxTerrainHeight: yV.maxTerrainHeight
                }
              }(this.tables, GV, kV, iV, lV, KV, yV, IV, dV);
              if (null === VV || !LV.fillColumn(jV, GV, kV, VV)) return !1;
              RV = LV.fillBase(jV, GV, FV, kV)
            }
            return RV === MV.h && (XV.set(LV.fillOut()), !0)
          }
        }

        function yk(VV, GV) {
          var FV;
          return null === (FV = VV.distribution[GV]) || void 0 === FV ? void 0 : FV.value
        }
        const Ik = 8,
          dk = 6;
        let Xk = null;
        class Mk {
          constructor(VV, GV, FV, iV, fV, KV, yV, IV, dV, LV) {
            var jV, RV, eV, gV, wV, oV, OV, tV, qV;
            if (this.UX = VV, this.hashChunkContents = dV, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, !Xk) {
              const VV = fV ? 1750 : 125;
              Xk = new XV.d("chunk columns", VV, 4e4)
            }
            this.chunkColumnInfos = Xk.partition(), this.caveGenerator = new YV(iV, VV, GV, null !== (jV = null === yV || void 0 === yV ? void 0 : yV.EF.rF) && void 0 !== jV ? jV : "Lava");
            const AV = new rG(GV, iV, VV, null !== (RV = null === yV || void 0 === yV ? void 0 : yV.lk) && void 0 !== RV ? RV : [...uG, ...null !== (eV = null === IV || void 0 === IV ? void 0 : IV.Lk) && void 0 !== eV ? eV : []]),
              TV = {
                UX: VV,
                blockMetadata: GV,
                worldGenerator: this,
                seed: iV,
                biomeOpts: {
                  oreGenerator: AV
                }
              },
              cV = null !== (gV = null === yV || void 0 === yV ? void 0 : yV.QF) && void 0 !== gV ? gV : null,
              pV = null !== (wV = null === IV || void 0 === IV ? void 0 : IV.buildBiomes) && void 0 !== wV ? wV : null,
              aV = null !== cV ? (0, GG.g)(cV, TV) : null !== pV ? this.buildTerrainBiomes(pV, TV) : (0, GG.i)(TV);
            this.biomeSelector = new GG.d(this, AV, iV, VV, GV, aV), this.treeGenerator = new sF(this, this.biomeSelector, VV, iV, GV), this.fixedPointPrefabTracker = new QV.b(KV, VV), this.prefabGenerator = new EF({
              seed: iV,
              UX: VV,
              blockMetadata: GV,
              itemMetadata: FV,
              typeSettings: {
                [lV.m.SURFACE]: {
                  densitySettings: {
                    [lV.j.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [lV.j.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [lV.j.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [lV.m.UNDERGROUND]: {
                  densitySettings: {
                    [lV.j.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [lV.j.HIGH]: null,
                    [lV.j.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new FG.i((0, FG.m)(iV)), this.heightmapPerturb = new kV.j([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${iV}HeightmapPerturb`);
            let BV = 0;
            for (const {
                amplitude: kV
              }
              of this.heightmapPerturb.customOctaves) BV += kV;
            this.waterBodyGenerator = new KG(this.biomeSelector, this.noWaterHeightmapGenerator, iV, VV, BV, this.needOutsideWaterDist, fV, null === (oV = null === yV || void 0 === yV ? void 0 : yV.JF) || void 0 === oV || oV), this.caveDecorationGenerator = new UG(GV, VV, iV, null !== (OV = null === yV || void 0 === yV ? void 0 : yV.EF.ZF) && void 0 !== OV ? OV : null), this.surfaceGenerator = new WG(VV, this.biomeSelector, iV, GV), this.chunkFiller = new zF(VV, this.biomeSelector, this.treeGenerator, this.prefabGenerator, GV, AV, iV, LV), this.terrainParts = {
              UX: VV,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (VV, GV) => this.getClosestBiomesForChunk(VV, GV),
              heightmapGenerator: (VV, GV) => new FG.e(VV, GV, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
            };
            const mV = (0, MV.eb)((() => RG(this)), this.caveGenerator.nativeCaves, (() => NG(this)), (() => GF(this)));
            this.nativeColumnTerrain = null === mV ? null : new kk(mV, this.terrainParts), this.nativePlacementLive = null !== (tV = null === mV || void 0 === mV || null === (qV = mV.placement) || void 0 === qV ? void 0 : qV.live) && void 0 !== tV ? tV : null, this.chunkFiller.nativeFill = function(VV) {
              const GV = (0, MV.fb)();
              if (!MV.u || null === GV || ! function(VV) {
                  return void 0 !== VV.addFill && void 0 !== VV.fillColumn && void 0 !== VV.fillBase && void 0 !== VV.fillOut
                }(GV)) return null;
              const FV = VV();
              return null === FV ? null : new Kk(GV, FV)
            }((() => function(VV) {
              const {
                biomeSelector: GV,
                chunkFiller: FV,
                caveGenerator: kV
              } = VV;
              if (32 !== VV.UX || !SG(FV, zF, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || 32 !== FV.UX || FV.biomeSelector !== GV || !SG(GV, GG.d, ["getBiomeFromId"]) || GV.anyStrata || !SG(FV.oreGenerator, rG, ["addOresToChunk"]) || 32 !== FV.oreGenerator.UX) return null;
              const iV = [];
              for (const LV of GV.QF) {
                const VV = fk(null === LV || void 0 === LV ? void 0 : LV.biome);
                if (null === VV) return null;
                iV.push(VV)
              }
              const {
                numCaveTypes: lV,
                caveTypeToBlockId: fV,
                caveTypePrioritization: KV
              } = kV.caveMetadataForChunkCache;
              if (16 !== lV || !Array.isArray(fV) || !Array.isArray(KV)) return null;
              const yV = [];
              for (const LV of KV) {
                if (!Number.isInteger(LV) || LV < 0 || LV >= 16) return null;
                yV.push(LV)
              }
              const IV = [];
              for (let LV = 0; LV < 16; LV++) {
                const VV = fV[LV];
                if ("number" === typeof VV) IV.push({
                  block: lk(VV)
                });
                else if (yV.includes(LV)) {
                  const GV = hG(VV);
                  if (null === GV) return null;
                  IV.push({
                    By: GV.spec,
                    values: GV.values.map(lk)
                  })
                } else IV.push({
                  block: 0
                })
              }
              const {
                bedrockId: dV,
                dirtId: XV,
                grassBlockId: MV
              } = FV;
              return {
                spec: {
                  QF: iV,
                  EF: IV,
                  priority: yV,
                  bedrock: lk(dV),
                  dirt: lk(XV),
                  grass: lk(MV)
                },
                caveTypeToBlockIds: fV,
                caveTypePrioritization: KV
              }
            }(this)))
          }
          getChunk(VV, GV, FV, kV) {
            try {
              const {
                specialBlocks: iV
              } = this.getChunkInternal(VV, GV, FV, kV);
              return {
                hash: this.hashChunkContents(VV.data, JSON.stringify(iV)),
                specialBlocks: iV
              }
            } catch (iV) {
              return console.log(iV.stack), void console.error(iV.stack)
            }
          }
          getDistToLakeEdge(VV, GV, FV) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(VV, GV, FV)
          }
          getOresForChunkColumn(VV, GV) {
            const FV = this.UX,
              kV = Math.floor(VV / FV) * FV,
              iV = Math.floor(GV / FV) * FV,
              lV = Math.floor(FV / 2);
            return this.getClosestBiomesForChunk(kV, iV).getOrGenerate(kV + lV, iV + lV)[0].biome.oreGenerator.getOreBlocksForChunk(kV, iV)
          }
          buildTerrainBiomes(VV, GV) {
            const FV = VV({
              ...GV,
              biomeAt: (VV, GV) => this.biomeSelector.getBiome(VV, GV).biome
            });
            if (0 === FV.length) throw new Error("A world-gen terrain must build at least one biome");
            const kV = new Map;
            for (const {
                biome: lV
              }
              of FV) {
              var iV;
              if ((null !== (iV = kV.get(lV.key)) && void 0 !== iV ? iV : lV) !== lV) throw new Error(`A world-gen terrain built two biomes keyed "${lV.key}"`);
              kV.set(lV.key, lV)
            }
            return [...FV]
          }
          getPrefabLootChests(VV, GV, FV, kV, iV) {
            const lV = new Map;
            for (const yV of this.prefabGenerator.getLootPrefabCentres(VV, GV, FV, kV, this.biomeSelector)) {
              var fV;
              if (void 0 !== iV && yV.prefab.name !== iV) continue;
              const VV = `${Math.floor(yV.x/this.UX)}|${Math.floor(yV.z/this.UX)}`,
                GV = null !== (fV = lV.get(VV)) && void 0 !== fV ? fV : [];
              GV.push(yV), lV.set(VV, GV)
            }
            const KV = [];
            for (const yV of lV.values()) {
              const VV = Math.floor(yV[0].x / this.UX) * this.UX,
                GV = Math.floor(yV[0].z / this.UX) * this.UX,
                {
                  mainBiomes: FV,
                  nearestFixedPrefabInfoForChunk: kV,
                  heightmapVals: iV,
                  caveHeightmapVals: lV
                } = this.getColumnTerrain(VV, GV),
                fV = this.prefabGenerator.getPrefabsForChunk(VV, GV, iV, FV, lV, kV, this.biomeSelector);
              for (const IV of fV) {
                if (!yV.some((VV => VV.x === IV.centreX && VV.z === IV.centreZ && VV.prefab === IV.prefab))) continue;
                const VV = null !== IV.prefab.undergroundYInterval;
                for (const {
                    x: GV,
                    y: FV,
                    z: kV
                  }
                  of IV.chestLocationToQuality.entries()) KV.push({
                  x: GV,
                  y: FV,
                  z: kV,
                  underground: VV,
                  pF: IV.prefab.name
                })
              }
            }
            return KV
          }
          getChunkInternal(VV, GV, FV, kV) {
            const {
              biomeInfos: iV,
              heightmapVals: lV,
              caveHeightmapVals: fV,
              treesForChunk: KV,
              chunkPrefabs: yV,
              chunkOres: IV,
              decodedFixedPointPrefabsForChunk: dV,
              caveDecorations: XV,
              surface: MV
            } = this.getInfoForChunkColumn(GV, kV);
            return this.chunkFiller.fillChunk(VV, GV, FV, kV, lV, KV, yV, fV, IV, iV, dV, XV, MV)
          }
          getInfoForChunkColumn(VV, GV) {
            var FV, kV, iV;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === VV && this.mostRecentlyAccessedChunkColumnPos[1] === GV) return this.mostRecentlyAccessedChunkColumn;
            const lV = this.chunkColumnInfos.get(VV, GV);
            if (lV) return this.mostRecentlyAccessedChunkColumnPos[0] = VV, this.mostRecentlyAccessedChunkColumnPos[1] = GV, this.mostRecentlyAccessedChunkColumn = lV, lV;
            const fV = this.getColumnTerrain(VV, GV),
              {
                mainBiomes: KV,
                nearestFixedPrefabInfoForChunk: yV,
                decodedFixedPointPrefabsForChunk: IV,
                heightmapVals: dV,
                caveHeightmapVals: XV,
                native: MV
              } = fV,
              LV = null !== MV && void 0 !== MV && MV.prefabs && null !== this.nativePlacementLive ? function(VV, GV, FV) {
                const kV = [];
                let iV = 0;
                for (; iV < VV.length;) {
                  if (iV + Ik > VV.length) return null;
                  const lV = GV.prefabs[VV[iV]],
                    fV = VV[iV + 6],
                    KV = VV[iV + 7],
                    yV = iV + Ik + fV + KV;
                  if (void 0 === lV || fV !== lV.chestLocations.length || KV !== lV.spawnerBlockLocations.length || yV > VV.length) return null;
                  const IV = lV.transformationsEnabled ? GV.rotationValues[VV[iV + 3]] : 0,
                    dV = !!lV.transformationsEnabled && GV.mirrorValues[VV[iV + 4]];
                  if (void 0 === IV || void 0 === dV) return null;
                  const XV = [];
                  for (let GV = 0; GV < fV; GV++) {
                    const FV = yk(lV.chestLocations[GV].qualityDistribution, VV[iV + Ik + GV]);
                    if (void 0 === FV) return null;
                    XV.push(FV)
                  }
                  const MV = [];
                  for (let GV = 0; GV < KV; GV++) {
                    const FV = yk(lV.spawnerBlockLocations[GV].mobTypeDistribution, VV[iV + Ik + fV + GV]);
                    if (void 0 === FV) return null;
                    MV.push(FV)
                  }
                  const LV = ZF(lV, VV[iV + 1], VV[iV + 2], IV, dV);
                  kV.push(FV.prefabAtPoint(LV, IV, dV, VV[iV + 5], XV, MV)), iV = yV
                }
                return kV
              }(MV.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              jV = null !== LV && void 0 !== LV ? LV : this.prefabGenerator.getPrefabsForChunk(VV, GV, dV, KV, XV, yV, this.biomeSelector),
              RV = null !== MV && void 0 !== MV && MV.trees ? function(VV) {
                const GV = [];
                for (let FV = 0; FV + dk <= VV.length; FV += dk) GV.push({
                  treeX: VV[FV],
                  treeZ: VV[FV + 1],
                  trunkBase: VV[FV + 2],
                  height: VV[FV + 3],
                  vineDir: VV[FV + 4],
                  treeType: VV[FV + 5]
                });
                return GV
              }(MV.trees) : this.treeGenerator.getTreesForChunk(VV, GV, dV, KV, XV, jV, yV);
            let eV = null !== (FV = null === MV || void 0 === MV ? void 0 : MV.lk) && void 0 !== FV ? FV : null;
            if (null === eV) {
              eV = KV.biome(VV + Math.floor(this.UX / 2), GV + Math.floor(this.UX / 2)).oreGenerator.getOreBlocksForChunk(VV, GV)
            }
            const gV = null !== (kV = null === MV || void 0 === MV ? void 0 : MV.ZF) && void 0 !== kV ? kV : this.caveDecorationGenerator.getDecorationsForChunkColumn(VV, GV, dV, XV),
              YV = fV.biomeInfos(),
              wV = null !== (iV = null === MV || void 0 === MV ? void 0 : MV.surface) && void 0 !== iV ? iV : this.surfaceGenerator.getInfoForChunkColumn(VV, GV, dV, XV, YV, yV),
              oV = {
                biomeInfos: YV,
                heightmapVals: dV.viewJustInnerChunk(),
                caveHeightmapVals: XV.viewJustInnerChunk(),
                treesForChunk: RV,
                chunkPrefabs: jV,
                chunkOres: eV,
                decodedFixedPointPrefabsForChunk: IV,
                caveDecorations: gV,
                surface: wV
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = VV, this.mostRecentlyAccessedChunkColumnPos[1] = GV, this.mostRecentlyAccessedChunkColumn = oV, this.chunkColumnInfos.set(VV, GV, oV), oV
          }
          getColumnTerrain(VV, GV) {
            var FV, iV;
            return null !== (FV = null === (iV = this.nativeColumnTerrain) || void 0 === iV ? void 0 : iV.make(VV, GV)) && void 0 !== FV ? FV : function(VV, GV, FV) {
              const iV = VV.closestBiomesForChunk(GV, FV),
                {
                  nearestFixedPrefabInfoForChunk: fV,
                  decodedFixedPointPrefabsForChunk: KV
                } = VV.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(GV, FV),
                yV = VV.heightmapGenerator(iV, fV),
                IV = kV.o.create(VV.UX, [GV, FV], lV.g.NumFields, yV),
                dV = VV.caveGenerator.getCaveHeightmapVals(GV, FV, IV),
                XV = new bF(iV);
              return {
                mainBiomes: XV,
                nearestFixedPrefabInfoForChunk: fV,
                decodedFixedPointPrefabsForChunk: KV,
                heightmapVals: IV,
                caveHeightmapVals: dV,
                biomeInfos: () => VV.biomeSelector.getBiomeInfoForChunkFill(GV, FV, XV),
                native: null
              }
            }(this.terrainParts, VV, GV)
          }
          getClosestBiomesForChunk(VV, GV) {
            return kV.q.create(this.UX, [VV, GV], this.biomeSelector)
          }
        }
      },
      66040: (VV, GV, FV) => {
        FV.d(GV, {
          B: () => dV,
          F: () => KV,
          J: () => yV,
          N: () => IV,
          P: () => lV,
          R: () => iV,
          S: () => fV,
          V: () => qV,
          Z: () => pV,
          ab: () => OV,
          d: () => wV,
          eb: () => TV,
          fb: () => YV,
          gb: () => gV,
          h: () => jV,
          j: () => RV,
          n: () => LV,
          q: () => kV,
          u: () => MV,
          x: () => XV
        });
        const kV = 16,
          iV = 1,
          lV = 2,
          fV = 4,
          KV = iV | lV | fV,
          yV = 8,
          IV = 16,
          dV = yV,
          XV = !0,
          MV = !0,
          LV = 0,
          jV = 1,
          RV = 2;
        let eV = null;

        function gV(VV, GV) {
          const FV = eV;
          eV = VV;
          try {
            return GV()
          } finally {
            eV = FV
          }
        }

        function YV() {
          return eV
        }
        class wV {
          constructor(VV, GV) {
            this.backend = VV, this.add = GV, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation && this.register(), this.id
          }
          register() {
            const VV = this.backend.generation;
            this.id = this.add(), this.generation = VV
          }
        }
        class oV {
          constructor(VV, GV, FV, kV, iV) {
            this.backend = VV, this.registration = void 0, this.registration = new wV(VV, (() => void 0 === iV ? VV.addOctaves(GV, FV, kV) : VV.addThreshold(GV, FV, kV, iV.remaining, iV.low, iV.high)))
          }
          getOctaves(VV, GV) {
            return this.backend.octaves(this.registration.idNow(), VV, GV)
          }
        }

        function OV(VV, GV, FV) {
          const kV = eV;
          if (null === kV) return null;
          const iV = GV.map(((GV, FV) => `${VV}${FV}`)),
            lV = GV.map((VV => {
              let {
                amplitude: GV
              } = VV;
              return GV
            })),
            fV = GV.map((VV => {
              let {
                frequency: GV
              } = VV;
              return GV
            }));
          return new oV(kV, iV, lV, fV, FV)
        }
        class tV {
          constructor(VV, GV) {
            this.backend = VV, this.registration = void 0, this.registration = new wV(VV, (() => VV.addCaves(GV)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(VV, GV, FV) {
            return this.backend.cavesChunk(this.registration.idNow(), VV, GV, FV)
          }
          column(VV, GV, FV, kV) {
            return this.backend.cavesColumn(this.registration.idNow(), VV, GV, FV, kV)
          }
        }

        function qV(VV) {
          return null === eV ? null : new tV(eV, VV)
        }
        class AV {
          constructor(VV, GV, FV, kV, iV) {
            this.backend = VV, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== kV, this.placement = iV, this.registration = new wV(VV, (() => VV.addTerrain(GV, null === FV ? null : FV.idNow(), kV, null === iV ? null : iV.spec)))
          }
          chunk(VV, GV, FV) {
            return this.backend.terrainChunk(this.registration.idNow(), VV, GV, FV)
          }
          column(VV, GV, FV, kV, iV) {
            return this.backend.terrainColumn(this.registration.idNow(), VV, GV, FV, kV, iV)
          }
          surface(VV, GV, FV) {
            return this.backend.terrainSurface(this.registration.idNow(), VV, GV, FV)
          }
        }

        function TV(VV, GV, FV, kV) {
          const iV = eV;
          if (null === iV) return null;
          const lV = VV();
          return null === lV ? null : new AV(iV, lV, GV, null === GV ? null : FV(), null === GV ? null : kV())
        }
        class cV {
          constructor(VV, GV) {
            this.backend = VV, this.registration = void 0, this.registration = new wV(VV, (() => VV.addLoot(GV)))
          }
          chest(VV, GV, FV, kV) {
            return this.backend.lootChest(this.registration.idNow(), VV, GV, FV, kV)
          }
        }

        function pV(VV) {
          const GV = eV;
          if (null === GV) return null;
          const FV = VV();
          return null === FV ? null : new cV(GV, FV)
        }
      },
      66028: (VV, GV, FV) => {
        FV.d(GV, {
          d: () => vV,
          f: () => cV,
          j: () => AV,
          m: () => TV,
          n: () => DV,
          o: () => uV,
          q: () => mV,
          r: () => OV,
          s: () => oV,
          u: () => qV,
          v: () => eV,
          z: () => tV,
          A: () => wV,
          C: () => YV
        });
        var kV = FV(65999),
          iV = FV.n(kV);
        const lV = .5 * (Math.sqrt(3) - 1),
          fV = (3 - Math.sqrt(3)) / 6,
          KV = 1 / 3,
          yV = 1 / 6,
          IV = (Math.sqrt(5) - 1) / 4,
          dV = (5 - Math.sqrt(5)) / 20,
          XV = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          MV = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const LV = class {
          constructor() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const GV = "function" == typeof VV ? VV : function(VV) {
              let GV = 0,
                FV = 0,
                kV = 0,
                iV = 1;
              const lV = function() {
                let VV = 4022871197;
                return function(GV) {
                  GV = GV.toString();
                  for (let FV = 0; FV < GV.length; FV++) {
                    VV += GV.charCodeAt(FV);
                    let kV = .02519603282416938 * VV;
                    VV = kV >>> 0, kV -= VV, kV *= VV, VV = kV >>> 0, kV -= VV, VV += 4294967296 * kV
                  }
                  return 2.3283064365386963e-10 * (VV >>> 0)
                }
              }();
              GV = lV(" "), FV = lV(" "), kV = lV(" "), GV -= lV(VV), GV < 0 && (GV += 1);
              FV -= lV(VV), FV < 0 && (FV += 1);
              kV -= lV(VV), kV < 0 && (kV += 1);
              return function() {
                const VV = 2091639 * GV + 2.3283064365386963e-10 * iV;
                return GV = FV, FV = kV, kV = VV - (iV = 0 | VV)
              }
            }(VV);
            this.p = function(VV) {
              const GV = new Uint8Array(256);
              for (let FV = 0; FV < 256; FV++) GV[FV] = FV;
              for (let FV = 0; FV < 255; FV++) {
                const kV = FV + ~~(VV() * (256 - FV)),
                  iV = GV[FV];
                GV[FV] = GV[kV], GV[kV] = iV
              }
              return GV
            }(GV), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let FV = 0; FV < 512; FV++) this.perm[FV] = this.p[255 & FV], this.permMod12[FV] = this.perm[FV] % 12
          }
          noise2D(VV, GV) {
            const FV = this.permMod12,
              kV = this.perm;
            let iV = 0,
              KV = 0,
              yV = 0;
            const IV = (VV + GV) * lV,
              dV = Math.floor(VV + IV),
              MV = Math.floor(GV + IV),
              LV = (dV + MV) * fV,
              jV = VV - (dV - LV),
              RV = GV - (MV - LV);
            let eV, gV;
            jV > RV ? (eV = 1, gV = 0) : (eV = 0, gV = 1);
            const YV = jV - eV + fV,
              wV = RV - gV + fV,
              oV = jV - 1 + 2 * fV,
              OV = RV - 1 + 2 * fV,
              tV = 255 & dV,
              qV = 255 & MV;
            let AV = .5 - jV * jV - RV * RV;
            if (AV >= 0) {
              const VV = 3 * FV[tV + kV[qV]];
              AV *= AV, iV = AV * AV * (XV[VV] * jV + XV[VV + 1] * RV)
            }
            let TV = .5 - YV * YV - wV * wV;
            if (TV >= 0) {
              const VV = 3 * FV[tV + eV + kV[qV + gV]];
              TV *= TV, KV = TV * TV * (XV[VV] * YV + XV[VV + 1] * wV)
            }
            let cV = .5 - oV * oV - OV * OV;
            if (cV >= 0) {
              const VV = 3 * FV[tV + 1 + kV[qV + 1]];
              cV *= cV, yV = cV * cV * (XV[VV] * oV + XV[VV + 1] * OV)
            }
            return 70 * (iV + KV + yV)
          }
          noise3D(VV, GV, FV) {
            const kV = this.permMod12,
              iV = this.perm;
            let lV, fV, IV, dV;
            const MV = (VV + GV + FV) * KV,
              LV = Math.floor(VV + MV),
              jV = Math.floor(GV + MV),
              RV = Math.floor(FV + MV),
              eV = (LV + jV + RV) * yV,
              gV = VV - (LV - eV),
              YV = GV - (jV - eV),
              wV = FV - (RV - eV);
            let oV, OV, tV, qV, AV, TV;
            gV >= YV ? YV >= wV ? (oV = 1, OV = 0, tV = 0, qV = 1, AV = 1, TV = 0) : gV >= wV ? (oV = 1, OV = 0, tV = 0, qV = 1, AV = 0, TV = 1) : (oV = 0, OV = 0, tV = 1, qV = 1, AV = 0, TV = 1) : YV < wV ? (oV = 0, OV = 0, tV = 1, qV = 0, AV = 1, TV = 1) : gV < wV ? (oV = 0, OV = 1, tV = 0, qV = 0, AV = 1, TV = 1) : (oV = 0, OV = 1, tV = 0, qV = 1, AV = 1, TV = 0);
            const cV = gV - oV + yV,
              pV = YV - OV + yV,
              aV = wV - tV + yV,
              BV = gV - qV + 2 * yV,
              mV = YV - AV + 2 * yV,
              DV = wV - TV + 2 * yV,
              CV = gV - 1 + .5,
              UV = YV - 1 + .5,
              JV = wV - 1 + .5,
              EV = 255 & LV,
              uV = 255 & jV,
              rV = 255 & RV;
            let ZV = .6 - gV * gV - YV * YV - wV * wV;
            if (ZV < 0) lV = 0;
            else {
              const VV = 3 * kV[EV + iV[uV + iV[rV]]];
              ZV *= ZV, lV = ZV * ZV * (XV[VV] * gV + XV[VV + 1] * YV + XV[VV + 2] * wV)
            }
            let WV = .6 - cV * cV - pV * pV - aV * aV;
            if (WV < 0) fV = 0;
            else {
              const VV = 3 * kV[EV + oV + iV[uV + OV + iV[rV + tV]]];
              WV *= WV, fV = WV * WV * (XV[VV] * cV + XV[VV + 1] * pV + XV[VV + 2] * aV)
            }
            let vV = .6 - BV * BV - mV * mV - DV * DV;
            if (vV < 0) IV = 0;
            else {
              const VV = 3 * kV[EV + qV + iV[uV + AV + iV[rV + TV]]];
              vV *= vV, IV = vV * vV * (XV[VV] * BV + XV[VV + 1] * mV + XV[VV + 2] * DV)
            }
            let SV = .6 - CV * CV - UV * UV - JV * JV;
            if (SV < 0) dV = 0;
            else {
              const VV = 3 * kV[EV + 1 + iV[uV + 1 + iV[rV + 1]]];
              SV *= SV, dV = SV * SV * (XV[VV] * CV + XV[VV + 1] * UV + XV[VV + 2] * JV)
            }
            return 32 * (lV + fV + IV + dV)
          }
          noise4D(VV, GV, FV, kV) {
            const iV = this.perm;
            let lV, fV, KV, yV, XV;
            const LV = (VV + GV + FV + kV) * IV,
              jV = Math.floor(VV + LV),
              RV = Math.floor(GV + LV),
              eV = Math.floor(FV + LV),
              gV = Math.floor(kV + LV),
              YV = (jV + RV + eV + gV) * dV,
              wV = VV - (jV - YV),
              oV = GV - (RV - YV),
              OV = FV - (eV - YV),
              tV = kV - (gV - YV);
            let qV = 0,
              AV = 0,
              TV = 0,
              cV = 0;
            wV > oV ? qV++ : AV++, wV > OV ? qV++ : TV++, wV > tV ? qV++ : cV++, oV > OV ? AV++ : TV++, oV > tV ? AV++ : cV++, OV > tV ? TV++ : cV++;
            const pV = qV >= 3 ? 1 : 0,
              aV = AV >= 3 ? 1 : 0,
              BV = TV >= 3 ? 1 : 0,
              mV = cV >= 3 ? 1 : 0,
              DV = qV >= 2 ? 1 : 0,
              CV = AV >= 2 ? 1 : 0,
              UV = TV >= 2 ? 1 : 0,
              JV = cV >= 2 ? 1 : 0,
              EV = qV >= 1 ? 1 : 0,
              uV = AV >= 1 ? 1 : 0,
              rV = TV >= 1 ? 1 : 0,
              ZV = cV >= 1 ? 1 : 0,
              WV = wV - pV + dV,
              vV = oV - aV + dV,
              SV = OV - BV + dV,
              PV = tV - mV + dV,
              HV = wV - DV + 2 * dV,
              nV = oV - CV + 2 * dV,
              xV = OV - UV + 2 * dV,
              sV = tV - JV + 2 * dV,
              NV = wV - EV + 3 * dV,
              zV = oV - uV + 3 * dV,
              bV = OV - rV + 3 * dV,
              hV = tV - ZV + 3 * dV,
              QV = wV - 1 + 4 * dV,
              VG = oV - 1 + 4 * dV,
              GG = OV - 1 + 4 * dV,
              FG = tV - 1 + 4 * dV,
              kG = 255 & jV,
              iG = 255 & RV,
              lG = 255 & eV,
              fG = 255 & gV;
            let KG = .6 - wV * wV - oV * oV - OV * OV - tV * tV;
            if (KG < 0) lV = 0;
            else {
              const VV = iV[kG + iV[iG + iV[lG + iV[fG]]]] % 32 * 4;
              KG *= KG, lV = KG * KG * (MV[VV] * wV + MV[VV + 1] * oV + MV[VV + 2] * OV + MV[VV + 3] * tV)
            }
            let yG = .6 - WV * WV - vV * vV - SV * SV - PV * PV;
            if (yG < 0) fV = 0;
            else {
              const VV = iV[kG + pV + iV[iG + aV + iV[lG + BV + iV[fG + mV]]]] % 32 * 4;
              yG *= yG, fV = yG * yG * (MV[VV] * WV + MV[VV + 1] * vV + MV[VV + 2] * SV + MV[VV + 3] * PV)
            }
            let IG = .6 - HV * HV - nV * nV - xV * xV - sV * sV;
            if (IG < 0) KV = 0;
            else {
              const VV = iV[kG + DV + iV[iG + CV + iV[lG + UV + iV[fG + JV]]]] % 32 * 4;
              IG *= IG, KV = IG * IG * (MV[VV] * HV + MV[VV + 1] * nV + MV[VV + 2] * xV + MV[VV + 3] * sV)
            }
            let dG = .6 - NV * NV - zV * zV - bV * bV - hV * hV;
            if (dG < 0) yV = 0;
            else {
              const VV = iV[kG + EV + iV[iG + uV + iV[lG + rV + iV[fG + ZV]]]] % 32 * 4;
              dG *= dG, yV = dG * dG * (MV[VV] * NV + MV[VV + 1] * zV + MV[VV + 2] * bV + MV[VV + 3] * hV)
            }
            let XG = .6 - QV * QV - VG * VG - GG * GG - FG * FG;
            if (XG < 0) XV = 0;
            else {
              const VV = iV[kG + 1 + iV[iG + 1 + iV[lG + 1 + iV[fG + 1]]]] % 32 * 4;
              XG *= XG, XV = XG * XG * (MV[VV] * QV + MV[VV + 1] * VG + MV[VV + 2] * GG + MV[VV + 3] * FG)
            }
            return 27 * (lV + fV + KV + yV + XV)
          }
        };
        var jV = FV(66031),
          RV = FV(66040);

        function eV(VV, GV, FV) {
          return Math.abs(VV[0] - GV) + Math.abs(VV[1] - FV)
        }

        function gV(VV, GV) {
          const FV = VV[0] - GV[0],
            kV = VV[1] - GV[1];
          return FV * FV + kV * kV
        }

        function YV(VV, GV, FV) {
          const kV = VV[0] - GV,
            iV = VV[1] - FV;
          return kV * kV + iV * iV
        }

        function wV(VV, GV, FV) {
          const kV = VV[0] - GV,
            iV = VV[1] - FV;
          return Math.sqrt(kV * kV + iV * iV)
        }

        function oV(VV, GV, FV) {
          const kV = gV(GV, FV),
            iV = ((VV[0] - GV[0]) * (FV[0] - GV[0]) + (VV[1] - GV[1]) * (FV[1] - GV[1])) / kV;
          let lV, fV, KV;
          return iV < 0 ? (lV = GV[0], fV = GV[1], KV = 0) : iV > 1 ? (lV = FV[0], fV = FV[1], KV = 1) : (lV = GV[0] + iV * (FV[0] - GV[0]), fV = GV[1] + iV * (FV[1] - GV[1]), KV = iV), {
            By: wV(VV, lV, fV),
            fracAlong: KV,
            lineSegmentLength: Math.sqrt(kV)
          }
        }

        function OV(VV, GV, FV) {
          const kV = gV(GV, FV),
            iV = ((VV[0] - GV[0]) * (FV[0] - GV[0]) + (VV[1] - GV[1]) * (FV[1] - GV[1])) / kV;
          return wV(VV, GV[0] + iV * (FV[0] - GV[0]), GV[1] + iV * (FV[1] - GV[1]))
        }

        function tV(VV) {
          if (Math.abs(VV[0]) < 1e-4) VV[0] = 0, VV[1] = 1;
          else {
            const GV = Math.sqrt(VV[0] * VV[0] + VV[1] * VV[1]);
            VV[0] = VV[0] / GV, VV[1] = VV[1] / GV
          }
        }

        function qV(VV) {
          let GV = 0;
          for (const {
              amplitude: FV
            }
            of VV.customOctaves) GV += FV;
          return GV
        }
        class AV {
          constructor(VV, GV) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== GV, "Seed must be defined"), this.customOctaves = VV, this.seed = GV, this.native = (0, RV.ab)(GV, VV), null === this.native)
              for (let FV = 0; FV < VV.length; FV++) this._simplexes.push(new LV(`${GV}${FV}`))
          }
          maxMagnitude() {
            let VV = 1;
            for (const {
                amplitude: GV
              }
              of this.customOctaves) VV += Math.abs(GV);
            return VV
          }
          getOctaves(VV, GV) {
            if (null !== this.native) return this.native.getOctaves(VV, GV);
            let FV = 0;
            for (let kV = 0; kV < this.customOctaves.length; kV++) {
              const {
                amplitude: iV,
                frequency: lV
              } = this.customOctaves[kV];
              FV += this._simplexes[kV].noise2D(VV * lV, GV * lV) * iV
            }
            return FV
          }
        }
        class TV {
          constructor(VV, GV, FV) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== FV, "Seed must be defined"), this.customOctaves = VV, this.threshold = GV, this.remainingAmplitudes = new Array(VV.length);
            let kV = 0;
            for (let iV = this.remainingAmplitudes.length - 1; iV >= 0; iV--) kV += this.customOctaves[iV].amplitude, this.remainingAmplitudes[iV] = kV;
            if (this.native = (0, RV.ab)(FV, VV, {
                remaining: this.remainingAmplitudes,
                low: GV.low,
                high: GV.high
              }), null === this.native)
              for (let iV = 0; iV < VV.length; iV++) this._simplexes.push(new LV(`${FV}${iV}`))
          }
          getOctaves(VV, GV) {
            if (null !== this.native) return this.native.getOctaves(VV, GV);
            let FV = 0;
            for (let kV = 0; kV < this.customOctaves.length; kV++) {
              if (FV - this.remainingAmplitudes[kV] > this.threshold.high || FV + this.remainingAmplitudes[kV] < this.threshold.low) return jV.b;
              const {
                amplitude: iV,
                frequency: lV
              } = this.customOctaves[kV];
              FV += this._simplexes[kV].noise2D(VV * lV, GV * lV) * iV
            }
            return FV
          }
        }
        class cV {
          constructor(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(VV * VV);
            this.chunkBottomLeft = GV, this.array = void 0, this.array = iV()(FV, [VV, VV])
          }
          set(VV, GV, FV) {
            this.array.set(VV - this.chunkBottomLeft[0], GV - this.chunkBottomLeft[1], FV)
          }
          get(VV, GV) {
            return this.array.get(VV - this.chunkBottomLeft[0], GV - this.chunkBottomLeft[1])
          }
          int16DataAt(VV, GV) {
            return this.chunkBottomLeft[0] === VV && this.chunkBottomLeft[1] === GV ? this.array.data : null
          }
        }
        class pV {
          constructor(VV, GV, FV, kV) {
            let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(VV * VV * FV * kV);
            if (this.chunkBottomLeft = GV, this.chunkTopRight = void 0, this.array = void 0, lV.length !== VV * VV * FV * kV) throw new Error(`Int16FourDArray data holds ${lV.length} values, not ${VV*VV*FV*kV}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + VV - 1, this.chunkBottomLeft[1] + VV - 1], this.array = iV()(lV, [VV, VV, FV, kV])
          }
          isInBounds(VV, GV) {
            return VV >= this.chunkBottomLeft[0] && VV <= this.chunkTopRight[0] && GV >= this.chunkBottomLeft[1] && GV <= this.chunkTopRight[1]
          }
          set(VV, GV, FV, kV, iV) {
            this.array.set(VV - this.chunkBottomLeft[0], GV - this.chunkBottomLeft[1], FV, kV, iV)
          }
          get(VV, GV, FV, kV) {
            return this.array.get(VV - this.chunkBottomLeft[0], GV - this.chunkBottomLeft[1], FV, kV)
          }
          int16DataAt(VV, GV) {
            return this.chunkBottomLeft[0] === VV && this.chunkBottomLeft[1] === GV ? this.array.data : null
          }
          fill(VV) {
            for (let GV = 0; GV < this.array.shape[0]; GV++)
              for (let FV = 0; FV < this.array.shape[1]; FV++)
                for (let kV = 0; kV < this.array.shape[2]; kV++)
                  for (let iV = 0; iV < this.array.shape[3]; iV++) this.array.set(GV, FV, kV, iV, VV)
          }
        }
        class aV {
          constructor(VV, GV, FV) {
            let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(VV * VV * FV);
            this.chunkBottomLeft = GV, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + VV - 1, this.chunkBottomLeft[1] + VV - 1], this.array = iV()(kV, [VV, VV, FV])
          }
          isInBounds(VV, GV) {
            return VV >= this.chunkBottomLeft[0] && VV <= this.chunkTopRight[0] && GV >= this.chunkBottomLeft[1] && GV <= this.chunkTopRight[1]
          }
          set(VV, GV, FV, kV) {
            this.array.set(VV - this.chunkBottomLeft[0], GV - this.chunkBottomLeft[1], FV, kV)
          }
          get(VV, GV, FV) {
            return this.array.get(VV - this.chunkBottomLeft[0], GV - this.chunkBottomLeft[1], FV)
          }
          int16DataAt(VV, GV) {
            return this.chunkBottomLeft[0] === VV && this.chunkBottomLeft[1] === GV ? this.array.data : null
          }
        }
        class BV {
          constructor(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = GV, this.needOutsideChunkDist = FV, this.chunkTopRight = void 0, this.array = void 0;
            const kV = VV + 2 * FV,
              lV = new Array(kV * kV);
            this.chunkTopRight = [this.chunkBottomLeft[0] + VV - 1, this.chunkBottomLeft[1] + VV - 1], this.array = iV()(lV, [kV, kV])
          }
          isInBounds(VV, GV) {
            return VV >= this.chunkBottomLeft[0] && VV <= this.chunkTopRight[0] && GV >= this.chunkBottomLeft[1] && GV <= this.chunkTopRight[1]
          }
          set(VV, GV, FV) {
            this.array.set(VV - this.chunkBottomLeft[0] + this.needOutsideChunkDist, GV - this.chunkBottomLeft[1] + this.needOutsideChunkDist, FV)
          }
          get(VV, GV) {
            return this.array.get(VV - this.chunkBottomLeft[0] + this.needOutsideChunkDist, GV - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class mV {
          constructor(VV, GV) {
            this.innerContiguousArray = VV, this.generator = GV, this.outerSparseArray = []
          }
          static create(VV, GV, FV) {
            const kV = new BV(VV, GV);
            for (let iV = GV[0]; iV < GV[0] + VV; iV++)
              for (let lV = GV[1]; lV < GV[1] + VV; lV++) {
                const VV = FV.generate(iV, lV);
                kV.set(iV, lV, VV)
              }
            return new mV(kV, FV)
          }
          getOrGenerate(VV, GV) {
            var FV;
            if (this.innerContiguousArray.isInBounds(VV, GV)) return this.innerContiguousArray.get(VV, GV);
            let kV = null === (FV = this.outerSparseArray[VV]) || void 0 === FV ? void 0 : FV[GV];
            return void 0 !== kV || (kV = this.generator.generate(VV, GV), this.outerSparseArray[VV] || (this.outerSparseArray[VV] = []), this.outerSparseArray[VV][GV] = kV), kV
          }
        }
        class DV {
          constructor(VV) {
            this.generator = VV, this.cache = new Map
          }
          getOrGenerate(VV, GV) {
            let FV = this.cache.get(VV);
            if (void 0 !== FV) {
              const VV = FV.get(GV);
              if (void 0 !== VV) return VV
            } else FV = new Map, this.cache.set(VV, FV);
            const kV = this.generator.generate(VV, GV);
            return FV.set(GV, kV), kV
          }
        }
        class CV {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(VV, GV) {
            if (VV !== this.lastX || GV !== this.lastZ) {
              var FV;
              const kV = null === (FV = this.columns[VV]) || void 0 === FV ? void 0 : FV[GV];
              if (void 0 === kV) return;
              this.keep(VV, GV, kV)
            }
            return this.lastColumn
          }
          getOrCreate(VV, GV) {
            return VV === this.lastX && GV === this.lastZ || this.keep(VV, GV, (this.columns[VV] ??= [])[GV] ??= []), this.lastColumn
          }
          keep(VV, GV, FV) {
            this.lastX = VV, this.lastZ = GV, this.lastColumn = FV
          }
        }
        class UV {
          constructor() {
            this.columns = new CV
          }
          get(VV, GV, FV) {
            var kV;
            return null === (kV = this.columns.get(VV, GV)) || void 0 === kV ? void 0 : kV[FV]
          }
          set(VV, GV, FV, kV) {
            this.columns.getOrCreate(VV, GV)[FV] = kV
          }
        }
        class JV {
          constructor(VV, GV) {
            this.outerSparseArray = VV, this.innerContiguousArray = GV
          }
          get(VV, GV, FV) {
            if (this.innerContiguousArray.isInBounds(VV, GV)) return this.innerContiguousArray.get(VV, GV, FV);
            const kV = this.outerSparseArray.get(VV, GV, FV);
            if (void 0 === kV) throw new Error(`Number not found for x=${VV}, z=${GV}, thirdIndex=${FV}`);
            return kV
          }
          int16DataAt(VV, GV) {
            return this.innerContiguousArray.int16DataAt(VV, GV)
          }
        }
        const EV = new class {
          get(VV, GV, FV) {}
        };
        class uV {
          constructor(VV, GV) {
            this.innerContiguousArray = VV, this.generator = GV, this.outerSparseArray = new UV
          }
          static create(VV, GV, FV, kV) {
            const iV = new aV(VV, GV, FV);
            for (let lV = GV[0]; lV < GV[0] + VV; lV++)
              for (let FV = GV[1]; FV < GV[1] + VV; FV++) kV.generateAndSet(lV, FV, iV);
            return new uV(iV, kV)
          }
          static fromInner(VV, GV, FV, kV, iV) {
            return new uV(new aV(GV, FV, kV, VV), iV)
          }
          getOrGenerate(VV, GV, FV) {
            if (this.innerContiguousArray.isInBounds(VV, GV)) return this.innerContiguousArray.get(VV, GV, FV);
            {
              const kV = this.outerSparseArray.get(VV, GV, FV);
              if (void 0 !== kV) return kV
            }
            return this.generator.generateAndSet(VV, GV, this.outerSparseArray), this.outerSparseArray.get(VV, GV, FV)
          }
          viewJustInnerChunk() {
            return new JV(EV, this.innerContiguousArray)
          }
        }
        class rV {
          constructor() {
            this.columns = new CV
          }
          get(VV, GV, FV, kV) {
            var iV, lV;
            return null === (iV = this.columns.get(VV, GV)) || void 0 === iV || null === (lV = iV[FV]) || void 0 === lV ? void 0 : lV[kV]
          }
          set(VV, GV, FV, kV, iV) {
            const lV = this.columns.getOrCreate(VV, GV);
            lV[FV] || (lV[FV] = []), lV[FV][kV] = iV
          }
        }
        class ZV {
          constructor(VV, GV) {
            this.outerSparseArray = VV, this.innerContiguousArray = GV
          }
          get(VV, GV, FV, kV) {
            if (this.innerContiguousArray.isInBounds(VV, GV)) return this.innerContiguousArray.get(VV, GV, FV, kV);
            const iV = this.outerSparseArray.get(VV, GV, FV, kV);
            if (void 0 === iV) throw new Error(`Number not found for x=${VV}, z=${GV}, thirdIndex=${FV}, fourthIndex=${kV}`);
            return iV
          }
          int16DataAt(VV, GV) {
            return this.innerContiguousArray.int16DataAt(VV, GV)
          }
        }
        const WV = new class {
          get(VV, GV, FV, kV) {}
        };
        class vV {
          constructor(VV, GV) {
            this.innerContiguousArray = VV, this.generator = GV, this.outerSparseArray = new rV
          }
          static create(VV, GV, FV, kV, iV) {
            const lV = new pV(VV, GV, FV, kV);
            for (let fV = GV[0]; fV < GV[0] + VV; fV++)
              for (let FV = GV[1]; FV < GV[1] + VV; FV++) iV.generateAndSet(fV, FV, lV);
            return new vV(lV, iV)
          }
          static fromInner(VV, GV, FV, kV, iV, lV) {
            const fV = new pV(GV, FV, kV, iV, VV);
            return new vV(fV, lV)
          }
          getOrGenerate(VV, GV, FV, kV) {
            if (this.innerContiguousArray.isInBounds(VV, GV)) return this.innerContiguousArray.get(VV, GV, FV, kV);
            {
              const iV = this.outerSparseArray.get(VV, GV, FV, kV);
              if (void 0 !== iV) return iV
            }
            return this.generator.generateAndSet(VV, GV, this.outerSparseArray), this.outerSparseArray.get(VV, GV, FV, kV)
          }
          viewJustInnerChunk() {
            return new ZV(WV, this.innerContiguousArray)
          }
        }
      },
      66031: (VV, GV, FV) => {
        FV.d(GV, {
          b: () => yV,
          d: () => fV,
          g: () => IV,
          i: () => lV,
          l: () => KV,
          n: () => iV,
          p: () => kV
        });
        const kV = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          iV = -1e4,
          lV = 1e4,
          fV = 15,
          KV = -1e4,
          yV = -1e4,
          IV = 2
      },
      66043: (VV, GV, FV) => {
        FV.d(GV, {
          c: () => iV,
          g: () => kV,
          i: () => yV,
          j: () => KV,
          m: () => fV,
          q: () => lV
        });
        let kV = function(VV) {
            return VV[VV.GroundHeight = 0] = "GroundHeight", VV[VV.WaterHeight = 1] = "WaterHeight", VV[VV.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", VV[VV.IsLake = 3] = "IsLake", VV[VV.NumFields = 4] = "NumFields", VV
          }({}),
          iV = function(VV) {
            return VV[VV.FloorY = 0] = "FloorY", VV[VV.CeilingY = 1] = "CeilingY", VV[VV.NumFields = 2] = "NumFields", VV
          }({});
        const lV = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let fV = function(VV) {
            return VV[VV.SURFACE = 0] = "SURFACE", VV[VV.UNDERGROUND = 1] = "UNDERGROUND", VV
          }({}),
          KV = function(VV) {
            return VV[VV.HIGH = 0] = "HIGH", VV[VV.MEDIUM = 1] = "MEDIUM", VV[VV.VERY_HIGH = 2] = "VERY_HIGH", VV
          }({}),
          yV = function(VV) {
            return VV[VV.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", VV[VV.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", VV[VV.NumFields = 2] = "NumFields", VV
          }({})
      },
      3986: (VV, GV, FV) => {
        FV.d(GV, {
          d: () => yV,
          g: () => lV,
          j: () => kV,
          k: () => KV,
          m: () => fV,
          q: () => iV
        });
        class kV {
          constructor(VV) {
            this.a = void 0, this.reseed(VV)
          }
          reseed(VV) {
            let GV = 2166136261;
            for (let FV = 0; FV < VV.length; FV++) GV = Math.imul(GV ^ VV.charCodeAt(FV), 16777619);
            this.a = GV
          }
          next() {
            let VV = this.a += 1831565813;
            return VV = Math.imul(VV ^ VV >>> 15, 1 | VV), VV ^= VV + Math.imul(VV ^ VV >>> 7, 61 | VV), ((VV ^ VV >>> 14) >>> 0) / 4294967296
          }
        }

        function iV(VV, GV) {
          for (let FV = 0; FV < VV.length; FV++) {
            const kV = FV + Math.floor(GV.next() * (VV.length - FV));
            [VV[FV], VV[kV]] = [VV[kV], VV[FV]]
          }
          return VV
        }
        class lV {
          constructor(VV) {
            if (this.distribution = void 0, VV.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(VV)}`);
            const GV = new Set;
            let FV = 0;
            for (const iV of VV) {
              const kV = iV.value;
              if (GV.has(kV)) throw new Error(`Values must be unique: ${JSON.stringify(VV)}`);
              GV.add(kV);
              const lV = iV.weight;
              if (lV <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(VV)}`);
              FV += lV
            }
            let kV = 0;
            this.distribution = VV.map((VV => {
              let {
                weight: GV,
                value: iV
              } = VV;
              return kV += GV / FV, {
                cumulativeProbability: kV,
                value: iV
              }
            }))
          }
          sample(VV) {
            const GV = VV.next();
            for (const FV of this.distribution)
              if (GV < FV.cumulativeProbability) return FV.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class fV {
          constructor(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, VV > GV) throw new Error(`Min must be less than or equal to Max, but Min=${VV} and Max=${GV}`);
            FV ? (this.multiplier = VV - GV, this.offset = GV) : (this.multiplier = GV - VV, this.offset = VV)
          }
          sample(VV) {
            return VV.next() * this.multiplier + this.offset
          }
        }
        class KV {
          constructor(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new fV(VV, GV, FV), !Number.isInteger(VV) || !Number.isInteger(GV)) throw new Error(`Min and Max must be integers, but Min=${VV} and Max=${GV}`)
          }
          sample(VV) {
            const GV = this.uniformRealDistribution.sample(VV);
            return Math.floor(GV)
          }
        }
        class yV {
          constructor(VV) {
            this.probability = VV
          }
          sample(VV) {
            return VV.next() < this.probability
          }
        }
      },
      472: (VV, GV, FV) => {
        FV.d(GV, {
          B: () => jV,
          E: () => yV,
          N: () => XV,
          b: () => KV,
          c: () => fV,
          f: () => iV,
          o: () => lV,
          r: () => MV,
          t: () => IV,
          x: () => LV
        });
        var kV = FV(479);
        const iV = 36;
        let lV = function(VV) {
            return VV[VV.Maple = 0] = "Maple", VV[VV.Pine = 1] = "Pine", VV[VV.Plum = 2] = "Plum", VV[VV.Cedar = 4] = "Cedar", VV[VV.Aspen = 5] = "Aspen", VV[VV.Jungle = 6] = "Jungle", VV[VV.Palm = 7] = "Palm", VV[VV.AutumnMaple = 8] = "AutumnMaple", VV[VV.Pear = 9] = "Pear", VV[VV.Cherry = 10] = "Cherry", VV[VV.Spectral = 11] = "Spectral", VV[VV.Mango = 12] = "Mango", VV[VV.AutumnAspen = 13] = "AutumnAspen", VV[VV.Dead = 14] = "Dead", VV[VV.FallenLog = 15] = "FallenLog", VV
          }({}),
          fV = function(VV) {
            return VV[VV.COMMON = 0] = "COMMON", VV[VV.UNCOMMON = 1] = "UNCOMMON", VV[VV.RARE = 2] = "RARE", VV[VV.EPIC = 3] = "EPIC", VV[VV.LEGENDARY = 4] = "LEGENDARY", VV
          }({}),
          KV = function(VV) {
            return VV[VV.PLAINS = 0] = "PLAINS", VV[VV.AUTUMN = 1] = "AUTUMN", VV[VV.OASIS = 2] = "OASIS", VV
          }({});

        function yV(VV) {
          return void 0 === VV || null === VV
        }
        const IV = 32,
          dV = 0 | Math.log2(IV);

        function XV(VV) {
          return VV >> dV
        }

        function MV(VV) {
          return VV << dV
        }

        function LV(VV) {
          return JSON.stringify(VV)
        }
        LV(new Array(iV).fill(null));
        kV.e, Number(atob("NQ==")), Number(atob("MTM="));

        function jV(VV, GV) {
          if ("Air" === VV) return 0;
          const FV = GV[VV];
          return null === FV || void 0 === FV ? void 0 : FV.id
        }
      },
      479: (VV, GV, FV) => {
        FV.d(GV, {
          e: () => kV
        });
        const kV = 896
      },
      2269: VV => {
        const GV = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          FV = () => GV.now(),
          kV = VV => VV === 1 / 0 || (VV => VV && VV === Math.floor(VV) && VV > 0 && isFinite(VV))(VV);
        class iV {
          constructor() {
            let {
              max: VV = 1 / 0,
              ttl: GV,
              updateAgeOnGet: FV = !1,
              checkAgeOnGet: iV = !1,
              noUpdateTTL: lV = !1,
              dispose: fV,
              noDisposeOnSet: KV = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== GV && !kV(GV)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!kV(VV)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = GV, this.max = VV, this.updateAgeOnGet = !!FV, this.checkAgeOnGet = !!iV, this.noUpdateTTL = !!lV, this.noDisposeOnSet = !!KV, void 0 !== fV) {
              if ("function" !== typeof fV) throw new TypeError("dispose must be function if set");
              this.dispose = fV
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(VV, GV) {
            if (this.timerExpiration < VV) return;
            this.timer && clearTimeout(this.timer);
            const kV = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const VV in this.expirations) {
                this.setTimer(VV, Math.max(0, VV - FV()));
                break
              }
            }), GV);
            kV.unref && kV.unref(), this.timerExpiration = VV, this.timer = kV
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const VV = this.dispose !== iV.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [GV, FV] of VV) this.dispose(FV, GV, "delete")
          }
          setTTL(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const kV = this.expirationMap.get(VV);
            if (void 0 !== kV) {
              const GV = this.expirations[kV];
              !GV || GV.length <= 1 ? delete this.expirations[kV] : this.expirations[kV] = GV.filter((GV => GV !== VV))
            }
            if (GV !== 1 / 0) {
              const kV = Math.floor(FV() + GV);
              this.expirationMap.set(VV, kV), this.expirations[kV] || (this.expirations[kV] = [], this.setTimer(kV, GV)), this.expirations[kV].push(VV)
            } else this.expirationMap.set(VV, 1 / 0)
          }
          set(VV, GV) {
            let {
              ttl: FV = this.ttl,
              noUpdateTTL: iV = this.noUpdateTTL,
              noDisposeOnSet: lV = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!kV(FV)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(VV)) {
              iV || this.setTTL(VV, FV);
              const kV = this.data.get(VV);
              kV !== GV && (this.data.set(VV, GV), lV || this.dispose(kV, VV, "set"))
            } else this.setTTL(VV, FV), this.data.set(VV, GV);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(VV) {
            return this.data.has(VV)
          }
          getRemainingTTL(VV) {
            const GV = this.expirationMap.get(VV);
            return GV === 1 / 0 ? GV : void 0 !== GV ? Math.max(0, Math.ceil(GV - FV())) : 0
          }
          get(VV) {
            let {
              updateAgeOnGet: GV = this.updateAgeOnGet,
              ttl: FV = this.ttl,
              checkAgeOnGet: kV = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const iV = this.data.get(VV);
            if (!kV || 0 !== this.getRemainingTTL(VV)) return GV && this.setTTL(VV, FV), iV;
            this.delete(VV)
          }
          dispose(VV, GV) {}
          delete(VV) {
            const GV = this.expirationMap.get(VV);
            if (void 0 !== GV) {
              const FV = this.data.get(VV);
              this.data.delete(VV), this.expirationMap.delete(VV);
              const kV = this.expirations[GV];
              return kV && (kV.length <= 1 ? delete this.expirations[GV] : this.expirations[GV] = kV.filter((GV => GV !== VV))), this.dispose(FV, VV, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const VV in this.expirations) {
              const GV = this.expirations[VV];
              if (!(this.size - GV.length >= this.max)) {
                const VV = this.size - this.max,
                  FV = [];
                for (const kV of GV.splice(0, VV)) FV.push([kV, this.data.get(kV)]), this.data.delete(kV), this.expirationMap.delete(kV);
                for (const [GV, kV] of FV) this.dispose(kV, GV, "evict");
                return
              } {
                delete this.expirations[VV];
                const FV = [];
                for (const VV of GV) FV.push([VV, this.data.get(VV)]), this.data.delete(VV), this.expirationMap.delete(VV);
                for (const [VV, GV] of FV) this.dispose(GV, VV, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const VV = Math.ceil(FV());
            for (const GV in this.expirations) {
              if ("Infinity" === GV || GV > VV) return;
              const FV = [...this.expirations[GV] || []],
                kV = [];
              delete this.expirations[GV];
              for (const VV of FV) kV.push([VV, this.data.get(VV)]), this.data.delete(VV), this.expirationMap.delete(VV);
              for (const [VV, GV] of kV) this.dispose(GV, VV, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const VV in this.expirations)
              for (const GV of this.expirations[VV]) yield [GV, this.data.get(GV)]
          }* keys() {
            for (const VV in this.expirations)
              for (const GV of this.expirations[VV]) yield GV
          }* values() {
            for (const VV in this.expirations)
              for (const GV of this.expirations[VV]) yield this.data.get(GV)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        VV.exports = iV
      },
      66004: VV => {
        VV.exports = function(VV) {
          for (var GV = new Array(VV), FV = 0; FV < VV; ++FV) GV[FV] = FV;
          return GV
        }
      },
      66012: VV => {
        function GV(VV) {
          return !!VV.constructor && "function" === typeof VV.constructor.isBuffer && VV.constructor.isBuffer(VV)
        }
        VV.exports = function(VV) {
          return null != VV && (GV(VV) || function(VV) {
            return "function" === typeof VV.readFloatLE && "function" === typeof VV.slice && GV(VV.slice(0, 0))
          }(VV) || !!VV._isBuffer)
        }
      },
      66117: VV => {
        VV.exports = function(VV, GV) {
          GV = GV || 2;
          for (var FV = 2 * (VV = VV || 1) + 1, kV = Math.pow(FV, GV) - 1, iV = new Array(kV), lV = 0; lV < kV; lV++)
            for (var fV = iV[lV] = new Array(GV), KV = lV < kV / 2 ? lV : lV + 1, yV = 1; yV <= GV; yV++) {
              var IV = KV % Math.pow(FV, yV);
              fV[yV - 1] = IV / Math.pow(FV, yV - 1) - VV, KV -= IV
            }
          return iV
        }
      },
      65999: (VV, GV, FV) => {
        var kV = FV(66004),
          iV = FV(66012),
          lV = "undefined" !== typeof Float64Array;

        function fV(VV, GV) {
          return VV[0] - GV[0]
        }

        function KV() {
          var VV, GV = this.stride,
            FV = new Array(GV.length);
          for (VV = 0; VV < FV.length; ++VV) FV[VV] = [Math.abs(GV[VV]), VV];
          FV.sort(fV);
          var kV = new Array(FV.length);
          for (VV = 0; VV < kV.length; ++VV) kV[VV] = FV[VV][1];
          return kV
        }

        function yV(VV, GV) {
          var FV = ["View", GV, "d", VV].join("");
          GV < 0 && (FV = "View_Nil" + VV);
          var iV = "generic" === VV;
          if (-1 === GV) {
            var lV = "function " + FV + "(a){this.data=a;};var proto=" + FV + ".prototype;proto.dtype='" + VV + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + FV + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + FV + "(a){return new " + FV + "(a);}";
            return new Function(lV)()
          }
          if (0 === GV) {
            lV = "function " + FV + "(a,d) {this.data = a;this.offset = d};var proto=" + FV + ".prototype;proto.dtype='" + VV + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + FV + "_copy() {return new " + FV + "(this.data,this.offset)};proto.pick=function " + FV + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + FV + "_get(){return " + (iV ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + FV + "_set(v){return " + (iV ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + FV + "(a,b,c,d){return new " + FV + "(a,d)}";
            return new Function("TrivialArray", lV)(IV[VV][0])
          }
          lV = ["'use strict'"];
          var fV = kV(GV),
            yV = fV.map((function(VV) {
              return "i" + VV
            })),
            dV = "this.offset+" + fV.map((function(VV) {
              return "this.stride[" + VV + "]*i" + VV
            })).join("+"),
            XV = fV.map((function(VV) {
              return "b" + VV
            })).join(","),
            MV = fV.map((function(VV) {
              return "c" + VV
            })).join(",");
          lV.push("function " + FV + "(a," + XV + "," + MV + ",d){this.data=a", "this.shape=[" + XV + "]", "this.stride=[" + MV + "]", "this.offset=d|0}", "var proto=" + FV + ".prototype", "proto.dtype='" + VV + "'", "proto.dimension=" + GV), lV.push("Object.defineProperty(proto,'size',{get:function " + FV + "_size(){return " + fV.map((function(VV) {
            return "this.shape[" + VV + "]"
          })).join("*"), "}})"), 1 === GV ? lV.push("proto.order=[0]") : (lV.push("Object.defineProperty(proto,'order',{get:"), GV < 4 ? (lV.push("function " + FV + "_order(){"), 2 === GV ? lV.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === GV && lV.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : lV.push("ORDER})")), lV.push("proto.set=function " + FV + "_set(" + yV.join(",") + ",v){"), iV ? lV.push("return this.data.set(" + dV + ",v)}") : lV.push("return this.data[" + dV + "]=v}"), lV.push("proto.get=function " + FV + "_get(" + yV.join(",") + "){"), iV ? lV.push("return this.data.get(" + dV + ")}") : lV.push("return this.data[" + dV + "]}"), lV.push("proto.index=function " + FV + "_index(", yV.join(), "){return " + dV + "}"), lV.push("proto.hi=function " + FV + "_hi(" + yV.join(",") + "){return new " + FV + "(this.data," + fV.map((function(VV) {
            return ["(typeof i", VV, "!=='number'||i", VV, "<0)?this.shape[", VV, "]:i", VV, "|0"].join("")
          })).join(",") + "," + fV.map((function(VV) {
            return "this.stride[" + VV + "]"
          })).join(",") + ",this.offset)}");
          var LV = fV.map((function(VV) {
              return "a" + VV + "=this.shape[" + VV + "]"
            })),
            jV = fV.map((function(VV) {
              return "c" + VV + "=this.stride[" + VV + "]"
            }));
          lV.push("proto.lo=function " + FV + "_lo(" + yV.join(",") + "){var b=this.offset,d=0," + LV.join(",") + "," + jV.join(","));
          for (var RV = 0; RV < GV; ++RV) lV.push("if(typeof i" + RV + "==='number'&&i" + RV + ">=0){d=i" + RV + "|0;b+=c" + RV + "*d;a" + RV + "-=d}");
          lV.push("return new " + FV + "(this.data," + fV.map((function(VV) {
            return "a" + VV
          })).join(",") + "," + fV.map((function(VV) {
            return "c" + VV
          })).join(",") + ",b)}"), lV.push("proto.step=function " + FV + "_step(" + yV.join(",") + "){var " + fV.map((function(VV) {
            return "a" + VV + "=this.shape[" + VV + "]"
          })).join(",") + "," + fV.map((function(VV) {
            return "b" + VV + "=this.stride[" + VV + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (RV = 0; RV < GV; ++RV) lV.push("if(typeof i" + RV + "==='number'){d=i" + RV + "|0;if(d<0){c+=b" + RV + "*(a" + RV + "-1);a" + RV + "=ceil(-a" + RV + "/d)}else{a" + RV + "=ceil(a" + RV + "/d)}b" + RV + "*=d}");
          lV.push("return new " + FV + "(this.data," + fV.map((function(VV) {
            return "a" + VV
          })).join(",") + "," + fV.map((function(VV) {
            return "b" + VV
          })).join(",") + ",c)}");
          var eV = new Array(GV),
            gV = new Array(GV);
          for (RV = 0; RV < GV; ++RV) eV[RV] = "a[i" + RV + "]", gV[RV] = "b[i" + RV + "]";
          lV.push("proto.transpose=function " + FV + "_transpose(" + yV + "){" + yV.map((function(VV, GV) {
            return VV + "=(" + VV + "===undefined?" + GV + ":" + VV + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + FV + "(this.data," + eV.join(",") + "," + gV.join(",") + ",this.offset)}"), lV.push("proto.pick=function " + FV + "_pick(" + yV + "){var a=[],b=[],c=this.offset");
          for (RV = 0; RV < GV; ++RV) lV.push("if(typeof i" + RV + "==='number'&&i" + RV + ">=0){c=(c+this.stride[" + RV + "]*i" + RV + ")|0}else{a.push(this.shape[" + RV + "]);b.push(this.stride[" + RV + "])}");
          return lV.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), lV.push("return function construct_" + FV + "(data,shape,stride,offset){return new " + FV + "(data," + fV.map((function(VV) {
            return "shape[" + VV + "]"
          })).join(",") + "," + fV.map((function(VV) {
            return "stride[" + VV + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", lV.join("\n"))(IV[VV], KV)
        }
        var IV = {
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
        VV.exports = function(VV, GV, FV, kV) {
          if (void 0 === VV) return (0, IV.array[0])([]);
          "number" === typeof VV && (VV = [VV]), void 0 === GV && (GV = [VV.length]);
          var fV = GV.length;
          if (void 0 === FV) {
            FV = new Array(fV);
            for (var KV = fV - 1, dV = 1; KV >= 0; --KV) FV[KV] = dV, dV *= GV[KV]
          }
          if (void 0 === kV) {
            kV = 0;
            for (KV = 0; KV < fV; ++KV) FV[KV] < 0 && (kV -= (GV[KV] - 1) * FV[KV])
          }
          for (var XV = function(VV) {
              if (iV(VV)) return "buffer";
              if (lV) switch (Object.prototype.toString.call(VV)) {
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
              return Array.isArray(VV) ? "array" : "generic"
            }(VV), MV = IV[XV]; MV.length <= fV + 1;) MV.push(yV(XV, MV.length - 1));
          return (0, MV[fV + 1])(VV, GV, FV, kV)
        }
      },
      66097: (VV, GV, FV) => {
        var kV = FV(66099).integer,
          iV = FV(66105),
          lV = FV(66109);

        function fV(VV, GV) {
          for (var FV = 0, kV = 0; kV < VV.length; kV++) FV += Math.pow(VV[kV] - GV[kV], 2);
          return FV
        }

        function KV(VV, GV) {
          if ("function" === typeof VV.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = VV.shape, this.minDistance = VV.minDistance, this.maxDistance = VV.maxDistance || 2 * VV.minDistance, this.maxTries = Math.ceil(Math.max(1, VV.tries || 30)), this.rng = GV || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = lV(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var FV = 0; FV < this.dimension; FV++) this.gridShape.push(Math.ceil(this.shape[FV] / this.cellSize));
          this.grid = kV(this.gridShape)
        }
        KV.prototype.shape = null, KV.prototype.dimension = null, KV.prototype.minDistance = null, KV.prototype.maxDistance = null, KV.prototype.minDistancePlusEpsilon = null, KV.prototype.squaredMinDistance = null, KV.prototype.deltaDistance = null, KV.prototype.cellSize = null, KV.prototype.maxTries = null, KV.prototype.rng = null, KV.prototype.neighbourhood = null, KV.prototype.currentPoint = null, KV.prototype.processList = null, KV.prototype.samplePoints = null, KV.prototype.gridShape = null, KV.prototype.grid = null, KV.prototype.addRandomPoint = function() {
          for (var VV = new Array(this.dimension), GV = 0; GV < this.dimension; GV++) VV[GV] = this.rng() * this.shape[GV];
          return this.directAddPoint(VV)
        }, KV.prototype.addPoint = function(VV) {
          var GV, FV = !0;
          if (VV.length === this.dimension)
            for (GV = 0; GV < this.dimension && FV; GV++) FV = VV[GV] >= 0 && VV[GV] <= this.shape[GV];
          else FV = !1;
          return FV ? this.directAddPoint(VV) : null
        }, KV.prototype.directAddPoint = function(VV) {
          var GV, FV = 0,
            kV = this.grid.stride;
          for (this.processList.push(VV), this.samplePoints.push(VV), GV = 0; GV < this.dimension; GV++) FV += (VV[GV] / this.cellSize | 0) * kV[GV];
          return this.grid.data[FV] = this.samplePoints.length, VV
        }, KV.prototype.inNeighbourhood = function(VV) {
          var GV, FV, kV, iV, lV = this.dimension,
            KV = this.grid.stride;
          for (GV = 0; GV < this.neighbourhood.length; GV++) {
            for (FV = 0, kV = 0; kV < lV; kV++) {
              if ((iV = (VV[kV] / this.cellSize | 0) + this.neighbourhood[GV][kV]) < 0 || iV >= this.gridShape[kV]) {
                FV = -1;
                break
              }
              FV += iV * KV[kV]
            }
            if (-1 !== FV && 0 !== this.grid.data[FV] && fV(VV, this.samplePoints[this.grid.data[FV] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, KV.prototype.next = function() {
          for (var VV, GV, FV, kV, lV, fV, KV; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), kV = this.currentPoint, VV = 0; VV < this.maxTries; VV++) {
              for (fV = !0, FV = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (GV = this.rng() * Math.PI * 2, lV = [Math.cos(GV), Math.sin(GV)]) : lV = iV(this.dimension, this.rng), KV = 0; fV && KV < this.dimension; KV++) lV[KV] = kV[KV] + lV[KV] * FV, fV = lV[KV] >= 0 && lV[KV] < this.shape[KV];
              if (fV && !this.inNeighbourhood(lV)) return this.directAddPoint(lV)
            }
            VV === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, KV.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, KV.prototype.getAllPoints = function() {
          return this.samplePoints
        }, KV.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, KV.prototype.reset = function() {
          var VV = this.grid.data,
            GV = 0;
          for (GV = 0; GV < VV.length; GV++) VV[GV] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, VV.exports = KV
      },
      66126: (VV, GV, FV) => {
        var kV = FV(66099).array,
          iV = FV(66105),
          lV = FV(66109);

        function fV(VV, GV) {
          for (var FV = 0, kV = 0; kV < VV.length; kV++) FV += Math.pow(VV[kV] - GV[kV], 2);
          return Math.sqrt(FV)
        }

        function KV(VV, GV) {
          if ("function" !== typeof VV.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = VV.shape, this.minDistance = VV.minDistance, this.maxDistance = VV.maxDistance || 2 * VV.minDistance, this.maxTries = Math.ceil(Math.max(1, VV.tries || 30)), this.distanceFunction = VV.distanceFunction, this.bias = Math.max(0, Math.min(1, VV.bias || 0)), this.rng = GV || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = lV(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var FV = 0; FV < this.dimension; FV++) this.gridShape.push(Math.ceil(this.shape[FV] / this.cellSize));
          this.grid = kV(this.gridShape)
        }
        KV.prototype.shape = null, KV.prototype.dimension = null, KV.prototype.minDistance = null, KV.prototype.maxDistance = null, KV.prototype.minDistancePlusEpsilon = null, KV.prototype.deltaDistance = null, KV.prototype.cellSize = null, KV.prototype.maxTries = null, KV.prototype.distanceFunction = null, KV.prototype.bias = null, KV.prototype.rng = null, KV.prototype.neighbourhood = null, KV.prototype.currentPoint = null, KV.prototype.currentDistance = null, KV.prototype.processList = null, KV.prototype.samplePoints = null, KV.prototype.sampleDistance = null, KV.prototype.gridShape = null, KV.prototype.grid = null, KV.prototype.addRandomPoint = function() {
          for (var VV = new Array(this.dimension), GV = 0; GV < this.dimension; GV++) VV[GV] = this.rng() * this.shape[GV];
          return this.directAddPoint(VV)
        }, KV.prototype.addPoint = function(VV) {
          var GV, FV = !0;
          if (VV.length === this.dimension)
            for (GV = 0; GV < this.dimension && FV; GV++) FV = VV[GV] >= 0 && VV[GV] <= this.shape[GV];
          else FV = !1;
          return FV ? this.directAddPoint(VV) : null
        }, KV.prototype.directAddPoint = function(VV) {
          var GV, FV = 0,
            kV = this.grid.stride,
            iV = this.samplePoints.length;
          for (this.processList.push(iV), this.samplePoints.push(VV), this.sampleDistance.push(this.distanceFunction(VV)), GV = 0; GV < this.dimension; GV++) FV += (VV[GV] / this.cellSize | 0) * kV[GV];
          return this.grid.data[FV].push(iV), VV
        }, KV.prototype.inNeighbourhood = function(VV) {
          var GV, FV, kV, iV, lV, KV, yV = this.dimension,
            IV = this.grid.stride,
            dV = this.distanceFunction(VV);
          for (GV = 0; GV < this.neighbourhood.length; GV++) {
            for (FV = 0, kV = 0; kV < yV; kV++) {
              if ((iV = (VV[kV] / this.cellSize | 0) + this.neighbourhood[GV][kV]) < 0 || iV >= this.gridShape[kV]) {
                FV = -1;
                break
              }
              FV += iV * IV[kV]
            }
            if (-1 !== FV && this.grid.data[FV].length > 0)
              for (var XV = 0; XV < this.grid.data[FV].length; XV++) {
                lV = this.samplePoints[this.grid.data[FV][XV]], KV = this.sampleDistance[this.grid.data[FV][XV]];
                var MV = Math.min(KV, dV),
                  LV = MV + (Math.max(KV, dV) - MV) * this.bias;
                if (fV(VV, lV) < this.minDistance + this.deltaDistance * LV) return !0
              }
          }
          return !1
        }, KV.prototype.next = function() {
          for (var VV, GV, FV, kV, lV, fV, KV, yV; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var IV = this.processList.shift();
              this.currentPoint = this.samplePoints[IV], this.currentDistance = this.sampleDistance[IV]
            }
            for (kV = this.currentPoint, lV = this.currentDistance, VV = 0; VV < this.maxTries; VV++) {
              for (KV = !0, FV = this.minDistancePlusEpsilon + this.deltaDistance * (lV + (1 - lV) * this.bias), 2 === this.dimension ? (GV = this.rng() * Math.PI * 2, fV = [Math.cos(GV), Math.sin(GV)]) : fV = iV(this.dimension, this.rng), yV = 0; KV && yV < this.dimension; yV++) fV[yV] = kV[yV] + fV[yV] * FV, KV = fV[yV] >= 0 && fV[yV] < this.shape[yV];
              if (KV && !this.inNeighbourhood(fV)) return this.directAddPoint(fV)
            }
            VV === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, KV.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, KV.prototype.getAllPoints = function() {
          return this.samplePoints
        }, KV.prototype.getAllPointsWithDistance = function() {
          var VV, GV = new Array(this.samplePoints.length),
            FV = 0,
            kV = 0;
          for (FV = 0; FV < this.samplePoints.length; FV++) {
            for (VV = new Array(this.dimension + 1), kV = 0; kV < this.dimension; kV++) VV[kV] = this.samplePoints[FV][kV];
            VV[this.dimension] = this.sampleDistance[FV], GV[FV] = VV
          }
          return GV
        }, KV.prototype.reset = function() {
          var VV = this.grid.data,
            GV = 0;
          for (GV = 0; GV < VV.length; GV++) VV[GV] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, VV.exports = KV
      },
      66109: (VV, GV, FV) => {
        var kV = FV(66117);
        var iV = {};
        VV.exports = function(VV) {
          return iV[VV] || (iV[VV] = function(VV) {
            var GV, FV = kV(2, VV),
              iV = [];
            for (FV = FV.filter((function(GV) {
                for (var FV = 0, kV = 0; kV < VV; kV++) FV += Math.pow(Math.max(0, Math.abs(GV[kV]) - 1), 2);
                return FV < VV
              })), GV = 0; GV < VV; GV++) iV.push(0);
            return FV.push(iV), FV.sort((function(GV, FV) {
              var kV, iV = 0,
                lV = 0;
              for (kV = 0; kV < VV; kV++) iV += Math.pow(GV[kV], 2), lV += Math.pow(FV[kV], 2);
              return iV < lV ? -1 : iV > lV ? 1 : 0
            })), FV
          }(VV)), iV[VV]
        }
      },
      66095: (VV, GV, FV) => {
        var kV = FV(66097),
          iV = FV(66126);

        function lV(VV, GV) {
          this.shape = VV.shape, "function" === typeof VV.distanceFunction ? this.implementation = new iV(VV, GV) : this.implementation = new kV(VV, GV)
        }
        lV.prototype.implementation = null, lV.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, lV.prototype.addPoint = function(VV) {
          return this.implementation.addPoint(VV)
        }, lV.prototype.next = function() {
          return this.implementation.next()
        }, lV.prototype.fill = function() {
          return this.implementation.fill()
        }, lV.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, lV.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, lV.prototype.reset = function() {
          this.implementation.reset()
        }, VV.exports = lV
      },
      66105: VV => {
        VV.exports = function(VV, GV) {
          var FV, kV, iV, lV, fV, KV = new Array(VV),
            yV = Math.floor(VV / 2) << 1,
            IV = 0;
          for (fV = 0; fV < yV; fV += 2) FV = -2 * Math.log(GV()), kV = Math.sqrt(FV), iV = 2 * Math.PI * GV(), IV += FV, KV[fV] = kV * Math.cos(iV), KV[fV + 1] = kV * Math.sin(iV);
          if (VV % 2) {
            var dV = Math.sqrt(-2 * Math.log(GV())) * Math.cos(2 * Math.PI * GV());
            KV[VV - 1] = dV, IV += Math.pow(dV, 2)
          }
          for (lV = 1 / Math.sqrt(IV), fV = 0; fV < VV; ++fV) KV[fV] *= lV;
          return KV
        }
      },
      66099: VV => {
        VV.exports = {
          integer: function(VV) {
            var GV, FV = VV.length,
              kV = 1,
              iV = new Array(FV);
            for (GV = FV; GV > 0; GV--) iV[GV - 1] = kV, kV *= VV[GV - 1];
            return {
              stride: iV,
              data: new Uint32Array(kV)
            }
          },
          array: function(VV) {
            var GV, FV, kV = VV.length,
              iV = 1,
              lV = new Array(kV),
              fV = [];
            for (GV = kV; GV > 0; GV--) lV[GV - 1] = iV, iV *= VV[GV - 1];
            for (FV = 0; FV < iV; FV++) fV.push([]);
            return {
              stride: lV,
              data: fV
            }
          }
        }
      },
      43267: (VV, GV, FV) => {
        var kV = FV(43276);

        function iV(VV) {
          for (var GV, FV, iV = 0, lV = VV.length, fV = 0; fV < VV.length;) {
            for (GV = VV[fV], FV = 0; fV < lV && VV[fV] === GV;) ++fV, ++FV;
            iV += kV.log2(FV) / 7 | 0, iV += kV.log2(GV >>> 0) / 7 | 0, iV += 2
          }
          return iV
        }
        GV.size = iV, GV.encode = function(VV, GV) {
          GV || (GV = new Uint8Array(iV(VV)));
          for (var FV, kV, lV = 0, fV = GV.length, KV = 0; KV < VV.length;) {
            for (FV = VV[KV], kV = 0; KV < VV.length && VV[KV] === FV;) ++KV, ++kV;
            for (; lV < fV && kV >= 128;) GV[lV++] = 128 + (127 & kV), kV >>>= 7;
            if (lV >= fV) throw new Error("RLE buffer overflow");
            for (GV[lV++] = kV, FV >>>= 0; lV < fV && FV >= 128;) GV[lV++] = 128 + (127 & FV), FV >>>= 7;
            if (lV >= fV) throw new Error("RLE buffer overflow");
            GV[lV++] = FV
          }
          return GV
        }, GV.decode = function(VV, GV) {
          for (var FV, kV, iV, lV, fV = GV.length, KV = VV.length, yV = 0, IV = 0; IV < KV;) {
            for (FV = 0, kV = 0; IV < KV && VV[IV] >= 128;) FV += (127 & VV[IV++]) << kV, kV += 7;
            if (FV += VV[IV++] << kV, IV >= KV) throw new Error("RLE buffer underrun");
            if (yV + FV > fV) throw new Error("Chunk buffer overflow");
            for (iV = 0, kV = 0; IV < KV && VV[IV] >= 128;) iV += (127 & VV[IV++]) << kV, kV += 7;
            if (IV >= KV) throw new Error("RLE buffer underrun");
            for (iV += VV[IV++] << kV, lV = 0; lV < FV; ++lV) GV[yV++] = iV
          }
          return GV
        }
      },
      43276: (VV, GV) => {
        function FV(VV) {
          var GV = 32;
          return (VV &= -VV) && GV--, 65535 & VV && (GV -= 16), 16711935 & VV && (GV -= 8), 252645135 & VV && (GV -= 4), 858993459 & VV && (GV -= 2), 1431655765 & VV && (GV -= 1), GV
        }
        GV.INT_BITS = 32, GV.INT_MAX = 2147483647, GV.INT_MIN = -1 << 31, GV.sign = function(VV) {
          return (VV > 0) - (VV < 0)
        }, GV.abs = function(VV) {
          var GV = VV >> 31;
          return (VV ^ GV) - GV
        }, GV.min = function(VV, GV) {
          return GV ^ (VV ^ GV) & -(VV < GV)
        }, GV.max = function(VV, GV) {
          return VV ^ (VV ^ GV) & -(VV < GV)
        }, GV.isPow2 = function(VV) {
          return !(VV & VV - 1) && !!VV
        }, GV.log2 = function(VV) {
          var GV, FV;
          return GV = (VV > 65535) << 4, GV |= FV = ((VV >>>= GV) > 255) << 3, GV |= FV = ((VV >>>= FV) > 15) << 2, (GV |= FV = ((VV >>>= FV) > 3) << 1) | (VV >>>= FV) >> 1
        }, GV.log10 = function(VV) {
          return VV >= 1e9 ? 9 : VV >= 1e8 ? 8 : VV >= 1e7 ? 7 : VV >= 1e6 ? 6 : VV >= 1e5 ? 5 : VV >= 1e4 ? 4 : VV >= 1e3 ? 3 : VV >= 100 ? 2 : VV >= 10 ? 1 : 0
        }, GV.popCount = function(VV) {
          return 16843009 * ((VV = (858993459 & (VV -= VV >>> 1 & 1431655765)) + (VV >>> 2 & 858993459)) + (VV >>> 4) & 252645135) >>> 24
        }, GV.countTrailingZeros = FV, GV.nextPow2 = function(VV) {
          return VV += 0 === VV, --VV, VV |= VV >>> 1, VV |= VV >>> 2, VV |= VV >>> 4, VV |= VV >>> 8, (VV |= VV >>> 16) + 1
        }, GV.prevPow2 = function(VV) {
          return VV |= VV >>> 1, VV |= VV >>> 2, VV |= VV >>> 4, VV |= VV >>> 8, (VV |= VV >>> 16) - (VV >>> 1)
        }, GV.parity = function(VV) {
          return VV ^= VV >>> 16, VV ^= VV >>> 8, VV ^= VV >>> 4, 27030 >>> (VV &= 15) & 1
        };
        var kV = new Array(256);
        ! function(VV) {
          for (var GV = 0; GV < 256; ++GV) {
            var FV = GV,
              kV = GV,
              iV = 7;
            for (FV >>>= 1; FV; FV >>>= 1) kV <<= 1, kV |= 1 & FV, --iV;
            VV[GV] = kV << iV & 255
          }
        }(kV), GV.reverse = function(VV) {
          return kV[255 & VV] << 24 | kV[VV >>> 8 & 255] << 16 | kV[VV >>> 16 & 255] << 8 | kV[VV >>> 24 & 255]
        }, GV.interleave2 = function(VV, GV) {
          return (VV = 1431655765 & ((VV = 858993459 & ((VV = 252645135 & ((VV = 16711935 & ((VV &= 65535) | VV << 8)) | VV << 4)) | VV << 2)) | VV << 1)) | (GV = 1431655765 & ((GV = 858993459 & ((GV = 252645135 & ((GV = 16711935 & ((GV &= 65535) | GV << 8)) | GV << 4)) | GV << 2)) | GV << 1)) << 1
        }, GV.deinterleave2 = function(VV, GV) {
          return (VV = 65535 & ((VV = 16711935 & ((VV = 252645135 & ((VV = 858993459 & ((VV = VV >>> GV & 1431655765) | VV >>> 1)) | VV >>> 2)) | VV >>> 4)) | VV >>> 16)) << 16 >> 16
        }, GV.interleave3 = function(VV, GV, FV) {
          return VV = 1227133513 & ((VV = 3272356035 & ((VV = 251719695 & ((VV = 4278190335 & ((VV &= 1023) | VV << 16)) | VV << 8)) | VV << 4)) | VV << 2), (VV |= (GV = 1227133513 & ((GV = 3272356035 & ((GV = 251719695 & ((GV = 4278190335 & ((GV &= 1023) | GV << 16)) | GV << 8)) | GV << 4)) | GV << 2)) << 1) | (FV = 1227133513 & ((FV = 3272356035 & ((FV = 251719695 & ((FV = 4278190335 & ((FV &= 1023) | FV << 16)) | FV << 8)) | FV << 4)) | FV << 2)) << 2
        }, GV.deinterleave3 = function(VV, GV) {
          return (VV = 1023 & ((VV = 4278190335 & ((VV = 251719695 & ((VV = 3272356035 & ((VV = VV >>> GV & 1227133513) | VV >>> 2)) | VV >>> 4)) | VV >>> 8)) | VV >>> 16)) << 22 >> 22
        }, GV.nextCombination = function(VV) {
          var GV = VV | VV - 1;
          return GV + 1 | (~GV & -~GV) - 1 >>> FV(VV) + 1
        }
      },
      779: VV => {
        function GV(VV) {
          var GV = new Error("Cannot find module '" + VV + "'");
          throw GV.code = "MODULE_NOT_FOUND", GV
        }
        GV.keys = () => [], GV.resolve = GV, GV.id = 779, VV.exports = GV
      }
    },
    GV = {};

  function FV(kV) {
    var iV = GV[kV];
    if (void 0 !== iV) return iV.exports;
    var lV = GV[kV] = {
      exports: {}
    };
    return VV[kV](lV, lV.exports, FV), lV.exports
  }
  FV.m = VV, FV.n = VV => {
    var GV = VV && VV.__esModule ? () => VV.default : () => VV;
    return FV.d(GV, {
      a: GV
    }), GV
  }, FV.d = (VV, GV) => {
    for (var kV in GV) FV.o(GV, kV) && !FV.o(VV, kV) && Object.defineProperty(VV, kV, {
      enumerable: !0,
      get: GV[kV]
    })
  }, FV.f = {}, FV.e = VV => Promise.all(Object.keys(FV.f).reduce(((GV, kV) => (FV.f[kV](VV, GV), GV)), [])), FV.u = VV => "static/js/teh2lt." + (95 === VV ? "worldgenTables" : VV) + "." + {
    95: "c39173ad",
    99: "44ab9337",
    100: "79469e3d",
    101: "d8ecba86",
    102: "c15c69e9",
    103: "d12a5c72"
  } [VV] + ".chunk.js", FV.miniCssF = VV => {}, FV.o = (VV, GV) => Object.prototype.hasOwnProperty.call(VV, GV), FV.r = VV => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(VV, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(VV, "__esModule", {
      value: !0
    })
  }, FV.j = 96, FV.p = "/", (() => {
    var VV = FV.u,
      GV = FV.e,
      kV = {},
      iV = {};
    FV.u = function(GV) {
      return VV(GV) + (kV.hasOwnProperty(GV) ? "?" + kV[GV] : "")
    }, FV.e = function(lV) {
      return GV(lV).catch((function(GV) {
        var fV = iV.hasOwnProperty(lV) ? iV[lV] : 4;
        if (fV < 1) {
          var KV = VV(lV);
          if (GV.message = "Loading chunk " + lV + " failed after 4 retries.\n(" + KV + ")", GV.request = KV, kV[lV] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete iV[lV]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === GV.code) {
            var yV = FV.miniCssF(lV);
            GV.message = GV.message.replace("Loading chunk", "Loading CSS chunk").replace(KV, yV), GV.request = yV, "function" === typeof reportError ? reportError(GV) : console.error(GV);
            var IV = [];
            return FV.f.j(lV, IV), Promise.all(IV)
          }
          throw GV
        }
        return new Promise((function(VV) {
          var GV = 4 - fV + 1;
          setTimeout((function() {
            var GV = "cache-bust=" + Date.now();
            kV[lV] = GV, iV[lV] = fV - 1, VV(FV.e(lV))
          }), function(VV) {
            return 500 * Math.pow(2, VV)
          }(GV))
        }))
      }))
    }
  })(), (() => {
    var VV = {
        96: 0
      },
      GV = GV => {
        var kV, iV, lV = GV.ids,
          fV = GV.modules,
          KV = GV.runtime,
          yV = 0;
        for (kV in fV) FV.o(fV, kV) && (FV.m[kV] = fV[kV]);
        for (KV && KV(FV); yV < lV.length; yV++) iV = lV[yV], FV.o(VV, iV) && VV[iV] && VV[iV][0](), VV[lV[yV]] = 0
      };
    FV.f.j = (kV, iV) => {
      var lV = FV.o(VV, kV) ? VV[kV] : void 0;
      if (0 !== lV)
        if (lV) iV.push(lV[1]);
        else {
          var fV = import("../../" + FV.u(kV)).then(GV, (GV => {
            throw 0 !== VV[kV] && (VV[kV] = void 0), GV
          }));
          fV = Promise.race([fV, new Promise((GV => lV = VV[kV] = [GV]))]);
          iV.push(lV[1] = fV)
        }
    }
  })();
  var kV = {};

  function iV(VV, GV, FV) {
    GV in VV || Object.defineProperty(VV, GV, {
      value: FV,
      writable: !0,
      configurable: !0
    })
  }

  function lV(VV) {
    const GV = Math.trunc(VV) || 0,
      FV = GV < 0 ? this.length + GV : GV;
    return FV < 0 || FV >= this.length ? void 0 : this[FV]
  }

  function fV(VV, GV) {
    for (let FV = this.length - 1; FV >= 0; FV--)
      if (VV.call(GV, this[FV], FV, this)) return FV;
    return -1
  }

  function KV(VV, GV) {
    const FV = fV.call(this, VV, GV);
    return -1 === FV ? void 0 : this[FV]
  }
  FV.r(kV), FV.d(kV, {
    cM: () => MV,
    pM: () => LV,
    BG: () => jV,
    default: () => EG,
    initSync: () => JG,
    EG: () => RV,
    aM: () => eV,
    mM: () => gV,
    EM: () => YV,
    uM: () => wV,
    rM: () => oV,
    WM: () => OV,
    vM: () => tV,
    nM: () => qV,
    xM: () => AV,
    sM: () => TV,
    NM: () => cV,
    zM: () => pV,
    bM: () => aV,
    hM: () => BV,
    QM: () => mV,
    VL: () => DV,
    FL: () => CV,
    kL: () => UV,
    iL: () => JV,
    lL: () => EV,
    fL: () => uV,
    KL: () => rV,
    yL: () => ZV,
    dL: () => WV,
    XL: () => vV,
    LL: () => SV,
    jL: () => PV,
    RL: () => HV,
    eL: () => nV,
    gL: () => xV,
    YL: () => sV,
    wL: () => NV,
    oL: () => zV,
    OL: () => bV,
    tL: () => hV,
    qL: () => QV,
    cL: () => VG,
    pL: () => GG,
    aL: () => FG,
    mL: () => kG
  }), iV(Object, "hasOwn", ((VV, GV) => Object.prototype.hasOwnProperty.call(VV, GV)));
  const yV = Object.getPrototypeOf(Uint8Array.prototype);
  for (const Yk of [Array.prototype, yV]) iV(Yk, "at", lV), iV(Yk, "findLast", KV), iV(Yk, "findLastIndex", fV);
  iV(String.prototype, "at", lV), iV(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var IV = FV(65999),
    dV = FV.n(IV);

  function XV(VV, GV, FV) {
    const kV = function(VV) {
      return VV instanceof WebAssembly.RuntimeError ? /unreachable/i.test(VV.message) ? "unreachable" : /out of bounds/i.test(VV.message) ? "out_of_bounds" : "runtime_error" : (VV instanceof RangeError || VV instanceof Error && "InternalError" === VV.name) && /call stack|recursion/i.test(VV.message) ? "stack_overflow" : "js_error"
    }(VV);
    if ("unreachable" !== kV) return {
      kind: kV,
      panic: null,
      refusedBytes: 0
    };
    const iV = GV(),
      lV = FV();
    return {
      kind: kV,
      panic: lV > 0 ? null : iV,
      refusedBytes: lV
    }
  }
  class MV {
    __destroy_into_raw() {
      const VV = this.__wbg_ptr;
      return this.__wbg_ptr = 0, lG.unregister(this), VV
    }
    free() {
      const VV = this.__destroy_into_raw();
      DG.NQSB(VV, 0)
    }
    encode(VV) {
      const GV = tG(VV, DG.qBSg, DG.FwFW),
        FV = CG;
      DG.oJcZ(this.__wbg_ptr, GV, FV)
    }
    uL() {
      return DG.MXTZ(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const VV = DG.x1Dk();
      return this.__wbg_ptr = VV, lG.register(this, this.__wbg_ptr, this), this
    }
    rL() {
      return DG.ysMt(this.__wbg_ptr) >>> 0
    }
    ZL() {
      return DG.F2Wq(this.__wbg_ptr) >>> 0
    }
    EL() {
      return DG.hXec(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (MV.prototype[Symbol.dispose] = MV.prototype.free);
  class LV {
    __destroy_into_raw() {
      const VV = this.__wbg_ptr;
      return this.__wbg_ptr = 0, fG.unregister(this), VV
    }
    free() {
      const VV = this.__destroy_into_raw();
      DG.gk2t(VV, 0)
    }
    init(VV) {
      return DG.aRM7(this.__wbg_ptr, VV) >>> 0
    }
    vL(VV) {
      return DG.Tp7L(this.__wbg_ptr, VV) >>> 0
    }
    constructor(VV) {
      const GV = DG.wwJV(void 0 === (FV = VV) || null === FV ? Number.MAX_SAFE_INTEGER : VV >>> 0);
      var FV;
      return this.__wbg_ptr = GV, fG.register(this, this.__wbg_ptr, this), this
    }
    HL() {
      return DG.Bnf3(this.__wbg_ptr) >>> 0
    }
    nL() {
      return DG.b4DJ(this.__wbg_ptr) >>> 0
    }
    run(VV) {
      return DG.zv5M(this.__wbg_ptr, VV) >>> 0
    }
  }

  function jV(VV, GV) {
    const FV = tG(VV, DG.qBSg, DG.FwFW),
      kV = CG,
      iV = DG.Q3DN(FV, kV, GV);
    if (iV[1]) throw AG(iV[0])
  }

  function RV() {
    DG.F57q()
  }

  function eV() {
    return DG.yjwH() >>> 0
  }

  function gV(VV) {
    return 0 !== DG.X6dL(VV)
  }

  function YV(VV) {
    return 0 !== DG.RrsC(VV)
  }

  function wV(VV) {
    DG.OfX1(VV)
  }

  function oV() {
    return DG.mRDs() >>> 0
  }

  function OV() {
    return DG.NTRQ() >>> 0
  }

  function tV() {
    return 0 !== DG.qoW1()
  }

  function qV() {
    return DG.g7mH() >>> 0
  }

  function AV() {
    let VV, GV;
    try {
      const FV = DG.Rz8Y();
      return VV = FV[0], GV = FV[1], XG(FV[0], FV[1])
    } finally {
      DG.y38L(VV, GV, 1)
    }
  }

  function TV(VV) {
    DG.UsTN(KG(VV))
  }

  function cV(VV) {
    const GV = wG(VV, DG.qBSg),
      FV = CG;
    return DG.XPJA(GV, FV) >>> 0
  }

  function pV(VV, GV, FV) {
    return DG.fK9e(VV, GV, FV) >>> 0
  }

  function aV() {
    return DG.pjtB() >>> 0
  }

  function BV(VV, GV, FV, kV, iV) {
    return DG.aWSR(VV, GV, FV, kV, iV) >>> 0
  }

  function mV() {
    return DG.ALSZ() >>> 0
  }

  function DV() {
    return DG.d9Q7() >>> 0
  }

  function CV(VV) {
    const GV = OG(VV, DG.qBSg),
      FV = CG;
    return DG.i8Mr(GV, FV) >>> 0
  }

  function UV(VV, GV, FV, kV) {
    return DG.zcEm(VV, GV, FV, kV) >>> 0
  }

  function JV(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV) {
    const LV = wG(kV, DG.qBSg),
      jV = CG,
      RV = wG(iV, DG.qBSg),
      eV = CG,
      gV = wG(lV, DG.qBSg),
      YV = CG,
      wV = wG(fV, DG.qBSg),
      oV = CG,
      OV = oG(KV, DG.qBSg),
      tV = CG,
      qV = OG(yV, DG.qBSg),
      AV = CG,
      TV = oG(IV, DG.qBSg),
      cV = CG,
      pV = oG(dV, DG.qBSg),
      aV = CG;
    return DG.Z09k(VV, GV, FV, LV, jV, RV, eV, gV, YV, wV, oV, OV, tV, qV, AV, TV, cV, pV, aV, XV, MV) >>> 0
  }

  function EV() {
    return DG.MMLb() >>> 0
  }

  function uV(VV, GV) {
    const FV = OG(VV, DG.qBSg),
      kV = CG,
      iV = wG(GV, DG.qBSg),
      lV = CG;
    return DG.imAE(FV, kV, iV, lV) >>> 0
  }

  function rV(VV, GV, FV, kV, iV) {
    return DG.uKwE(VV, GV, FV, kV, iV) >>> 0
  }

  function ZV() {
    return DG.DrUR() >>> 0
  }

  function WV(VV, GV, FV, kV) {
    const iV = wG(VV, DG.qBSg),
      lV = CG,
      fV = oG(GV, DG.qBSg),
      KV = CG,
      yV = OG(FV, DG.qBSg),
      IV = CG,
      dV = OG(kV, DG.qBSg),
      XV = CG;
    return DG.p3HU(iV, lV, fV, KV, yV, IV, dV, XV) >>> 0
  }

  function vV(VV, GV, FV, kV, iV, lV, fV) {
    const KV = wG(VV, DG.qBSg),
      yV = CG,
      IV = oG(GV, DG.qBSg),
      dV = CG,
      XV = OG(FV, DG.qBSg),
      MV = CG,
      LV = OG(kV, DG.qBSg),
      jV = CG,
      RV = OG(iV, DG.qBSg),
      eV = CG;
    return DG.jVua(KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, lV, fV) >>> 0
  }

  function SV(VV, GV, FV) {
    return DG.PYVu(VV, GV, FV)
  }

  function PV() {
    DG.wAAO()
  }

  function HV(VV, GV, FV, kV, iV) {
    const lV = wG(VV, DG.qBSg),
      fV = CG,
      KV = DG.IC3P(lV, fV, GV, FV, kV, iV);
    let yV;
    return 0 !== KV[0] && (yV = yG(KV[0], KV[1]).slice(), DG.y38L(KV[0], 8 * KV[1], 8)), yV
  }

  function nV(VV, GV, FV, kV, iV, lV, fV) {
    try {
      const KV = wG(VV, DG.qBSg),
        yV = CG,
        IV = DG.p7m9(KV, yV, GV, FV, kV, iV, lV, function(VV) {
          if (1 == qG) throw new Error("out of js stack");
          return gG[--qG] = VV, qG
        }(fV));
      let dV;
      return 0 !== IV[0] && (dV = yG(IV[0], IV[1]).slice(), DG.y38L(IV[0], 8 * IV[1], 8)), dV
    } finally {
      gG[qG++] = void 0
    }
  }

  function xV(VV, GV, FV, kV, iV, lV, fV) {
    const KV = OG(VV, DG.qBSg),
      yV = CG,
      IV = wG(GV, DG.qBSg),
      dV = CG,
      XV = OG(kV, DG.qBSg),
      MV = CG,
      LV = wG(iV, DG.qBSg),
      jV = CG,
      RV = OG(lV, DG.qBSg),
      eV = CG,
      gV = wG(fV, DG.qBSg),
      YV = CG;
    return DG.dnbk(KV, yV, IV, dV, FV, XV, MV, LV, jV, RV, eV, gV, YV) >>> 0
  }

  function sV() {
    return DG.mEBz() >>> 0
  }

  function NV() {
    return DG.TEOb() >>> 0
  }

  function zV(VV, GV, FV, kV) {
    return DG.qW1v(VV, GV, FV, kV) >>> 0
  }

  function bV(VV, GV, FV, kV, iV, lV) {
    return DG.uQqq(VV, GV, FV, kV, iV, lV) >>> 0
  }

  function hV() {
    return DG.bthL() >>> 0
  }

  function QV() {
    return DG.zLH2() >>> 0
  }

  function VG() {
    return DG.MSIm() >>> 0
  }

  function GG() {
    return DG.wXft() >>> 0
  }

  function FG(VV, GV, FV, kV) {
    return DG.Jta6(VV, GV, FV, kV) >>> 0
  }

  function kG() {
    return DG.AFln() >>> 0
  }

  function iG() {
    return {
      __proto__: null,
      DXKI: {
        __proto__: null,
        wXEi: function(VV, GV) {
          return KG(Error(XG(VV, GV)))
        },
        n8lj: function(VV, GV) {
          throw new Error(XG(VV, GV))
        },
        h6gI: function(VV, GV, FV, kV) {
          return eG(VV).call(eG(GV), FV, kV)
        },
        Bdmn: function(VV) {
          eG(VV).call()
        },
        Y3nZ: function(VV, GV) {
          console.error(XG(VV, GV))
        },
        Lih8: function(VV) {
          AG(VV)
        }
      }
    }
  }
  Symbol.dispose && (LV.prototype[Symbol.dispose] = LV.prototype.free);
  const lG = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((VV => DG.NQSB(VV, 1))),
    fG = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((VV => DG.gk2t(VV, 1)));

  function KG(VV) {
    YG === gG.length && gG.push(gG.length + 1);
    const GV = YG;
    return YG = gG[GV], gG[GV] = VV, GV
  }

  function yG(VV, GV) {
    return VV >>>= 0, dG().subarray(VV / 8, VV / 8 + GV)
  }
  let IG = null;

  function dG() {
    return null !== IG && 0 !== IG.byteLength || (IG = new Float64Array(DG.memory.buffer)), IG
  }

  function XG(VV, GV) {
    return function(VV, GV) {
      pG += GV, pG >= cG && (TG = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), TG.decode(), pG = GV);
      return TG.decode(RG().subarray(VV, VV + GV))
    }(VV >>> 0, GV)
  }
  let MG = null;
  let LG = null;
  let jG = null;

  function RG() {
    return null !== jG && 0 !== jG.byteLength || (jG = new Uint8Array(DG.memory.buffer)), jG
  }

  function eG(VV) {
    return gG[VV]
  }
  let gG = new Array(1024).fill(void 0);
  gG.push(void 0, null, !0, !1);
  let YG = gG.length;

  function wG(VV, GV) {
    const FV = GV(2 * VV.length, 2) >>> 0;
    return (null !== MG && 0 !== MG.byteLength || (MG = new Uint16Array(DG.memory.buffer)), MG).set(VV, FV / 2), CG = VV.length, FV
  }

  function oG(VV, GV) {
    const FV = GV(4 * VV.length, 4) >>> 0;
    return (null !== LG && 0 !== LG.byteLength || (LG = new Uint32Array(DG.memory.buffer)), LG).set(VV, FV / 4), CG = VV.length, FV
  }

  function OG(VV, GV) {
    const FV = GV(8 * VV.length, 8) >>> 0;
    return dG().set(VV, FV / 8), CG = VV.length, FV
  }

  function tG(VV, GV, FV) {
    if (void 0 === FV) {
      const FV = aG.encode(VV),
        kV = GV(FV.length, 1) >>> 0;
      return RG().subarray(kV, kV + FV.length).set(FV), CG = FV.length, kV
    }
    let kV = VV.length,
      iV = GV(kV, 1) >>> 0;
    const lV = RG();
    let fV = 0;
    for (; fV < kV; fV++) {
      const GV = VV.charCodeAt(fV);
      if (GV > 127) break;
      lV[iV + fV] = GV
    }
    if (fV !== kV) {
      0 !== fV && (VV = VV.slice(fV)), iV = FV(iV, kV, kV = fV + 3 * VV.length, 1) >>> 0;
      const GV = RG().subarray(iV + fV, iV + kV);
      fV += aG.encodeInto(VV, GV).written, iV = FV(iV, kV, fV, 1) >>> 0
    }
    return CG = fV, iV
  }
  let qG = 1024;

  function AG(VV) {
    const GV = eG(VV);
    return function(VV) {
      VV < 1028 || (gG[VV] = YG, YG = VV)
    }(VV), GV
  }
  let TG = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  TG.decode();
  const cG = 2146435072;
  let pG = 0;
  const aG = new TextEncoder;
  "encodeInto" in aG || (aG.encodeInto = function(VV, GV) {
    const FV = aG.encode(VV);
    return GV.set(FV), {
      read: VV.length,
      written: FV.length
    }
  });
  let BG, mG, DG, CG = 0;

  function UG(VV, GV) {
    return mG = VV, DG = VV.exports, BG = GV, IG = null, MG = null, LG = null, jG = null, DG.Hlzr(), DG
  }

  function JG(VV) {
    if (void 0 !== DG) return DG;
    void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
      module: VV
    } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const GV = iG();
    VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
    return UG(new WebAssembly.Instance(VV, GV), VV)
  }
  async function EG(VV) {
    if (void 0 !== DG) return DG;
    void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
      module_or_path: VV
    } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const GV = iG();
    ("string" === typeof VV || "function" === typeof Request && VV instanceof Request || "function" === typeof URL && VV instanceof URL) && (VV = fetch(VV));
    const {
      instance: FV,
      module: kV
    } = await async function(VV, GV) {
      if ("function" === typeof Response && VV instanceof Response) {
        if (!VV.ok) throw new Error(`failed to fetch Wasm: ${VV.status} ${VV.statusText} fetching '${VV.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(VV, GV)
        } catch (FV) {
          if (! function(VV) {
              switch (VV) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(VV.type) || "application/wasm" === VV.headers.get("Content-Type")) throw FV;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", FV)
        }
        const kV = await VV.arrayBuffer();
        return await WebAssembly.instantiate(kV, GV)
      } {
        const FV = await WebAssembly.instantiate(VV, GV);
        return FV instanceof WebAssembly.Instance ? {
          instance: FV,
          module: VV
        } : FV
      }
    }(await VV, GV);
    return UG(FV, kV)
  }
  class uG extends Error {
    retryable;
    constructor(VV, GV, FV) {
      super(VV, FV), this.retryable = GV
    }
  }
  class rG extends uG {
    linkAlive;
    constructor(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(VV, GV), this.linkAlive = FV
    }
  }
  class ZG extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((VV, GV) => GV.toString(16).padStart(2, "0"))), new Set;
  let WG = "unloaded",
    vG = null,
    SG = null,
    PG = !1,
    HG = null,
    nG = null;
  const xG = new Set;
  new Set;
  let sG = null,
    NG = null,
    zG = null,
    bG = !1,
    hG = 0;

  function QG() {
    return "ready" === WG
  }

  function VF() {
    return WG
  }

  function GF() {
    return null === vG ? "not failed" : `${vG}: ${(VV=SG)instanceof Error?`${VV.name}: ${VV.message}`:String(VV)}`;
    var VV
  }

  function FF() {
    if (!QG()) throw new Error(`Bloxd wasm is not ready (${VF()}): check isBloxdWasmReady() first`);
    return sG
  }

  function kF() {
    return zG
  }

  function iF() {
    if (!nG || 0 === hG) return 0;
    const VV = new Uint32Array(nG.buffer, hG, 1),
      GV = VV[0] ?? 0;
    return VV[0] = 0, GV
  }

  function lF() {
    if (!nG) throw new Error("Bloxd wasm has not been instantiated");
    return nG
  }

  function fF(VV, GV) {
    let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (KF()) {
      let iV;
      try {
        iV = VV()
      } catch (kV) {
        return IF(kV, function(VV) {
          return VV instanceof ZG ? "integrity" : VV instanceof rG ? "timeout" : VV instanceof uG ? "fetch" : "compile"
        }(kV)), !1
      }
      try {
        yF(FV, GV, iV, GV.initSync({
          module: iV
        }))
      } catch (kV) {
        IF(kV, "instantiate")
      }
    }
    return QG()
  }

  function KF() {
    return "unloaded" === WG && (WG = "loading", !0)
  }

  function yF(VV, GV, FV, kV) {
    NG = VV, sG = GV, HG = FV, nG = kV.memory;
    const {
      nM: iV
    } = GV;
    hG = "function" === typeof iV ? iV() : 0, WG = "ready",
      function() {
        if (bG) return;
        bG = !0;
        const VV = console.error;
        console.error = function() {
          for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
          const [iV] = FV;
          "string" === typeof iV && iV.startsWith("panicked at") && (zG = iV, iF()), VV.apply(console, FV)
        }
      }()
  }

  function IF(VV, GV) {
    WG = "failed", vG = GV, SG = VV, PG = !1, console.error(`Bloxd wasm failed (${GV}):`, VV);
    const FV = [...xG];
    xG.clear();
    for (const kV of FV) dF(kV)
  }

  function dF(VV) {
    try {
      VV()
    } catch (GV) {
      console.error("A Bloxd wasm failure listener threw:", GV)
    }
  }

  function XF() {
    return function(VV, GV) {
      if (!QG()) throw new Error(`Bloxd wasm is not ready (${VF()}): check isBloxdWasmReady() first`);
      if (sG !== VV) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${GV}`)
    }(kV, "the wasm client's workers' exports"), kV
  }
  const MF = ["none", "idle", "now"];

  function LF() {
    const VV = () => FF();
    return {
      memoryBytes: () => lF().buffer.byteLength,
      reserveUpFront: GV => VV().EM(GV),
      reserveAhead: GV => VV().mM(GV),
      setCeiling: GV => {
        VV().uM(GV)
      },
      lowWater: () => MF[VV().aM()] ?? "none",
      stats: () => function(VV) {
        const GV = new Uint32Array(lF().buffer, VV, 17),
          FV = VV => GV[VV] ?? 0,
          kV = VV => ({
            upFront: FV(VV),
            ahead: FV(VV + 1),
            onDemandInFrame: FV(VV + 2),
            onDemand: FV(VV + 3)
          });
        return {
          memoryBytes: FV(0),
          initialBytes: FV(1),
          liveBytes: FV(2),
          peakLiveBytes: FV(3),
          headroomBytes: FV(4),
          unusedBytes: FV(5),
          ceilingBytes: FV(6),
          reservesRefused: FV(7),
          grows: kV(8),
          grownBytes: kV(12),
          allocationsRefused: FV(16)
        }
      }(VV().rM()),
      takeBallast: () => VV().WM(),
      takePressure: () => VV().vM()
    }
  }
  var jF = FV(66040),
    RF = FV(472);
  class eF {
    constructor(VV, GV, kV, iV, lV, fV, KV, yV, IV) {
      var dV, XV;
      let MV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        jk: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        jk: LV
      } = MV, {
        WorldGenerator: jV
      } = FV(66142), RV = function(VV, GV, FV) {
        if (null === VV) return null;
        for (const KV of VV.Lk) tF(KV, FV);
        const kV = VV.terrain;
        if (null === kV) return {
          Lk: VV.Lk,
          buildBiomes: null
        };
        const iV = Object.hasOwn(GV, kV.name) ? GV[kV.name] : void 0;
        if (void 0 === iV) {
          const VV = Object.keys(GV);
          throw new Error(`Custom world-gen terrain "${kV.name}" is not in this generator's catalogue (${VV.length>0?VV.join(", "):"empty"})`)
        }
        const lV = iV(),
          fV = function(VV, GV) {
            if (!GV.parseOptions) {
              if (null !== VV.Mk) throw new Error(`Custom world-gen terrain "${VV.name}" takes no options`);
              return null
            }
            let FV = null;
            if (null !== VV.Mk) try {
              FV = JSON.parse(VV.Mk)
            } catch (kV) {
              throw new Error(`Custom world-gen terrain "${VV.name}" has invalid optionsJson: ${String(kV)}`, {
                cause: kV
              })
            }
            return GV.parseOptions(FV)
          }(kV, lV);
        return {
          Lk: VV.Lk,
          buildBiomes: VV => lV.buildBiomes(VV, fV)
        }
      }(null !== (dV = null === KV || void 0 === KV ? void 0 : KV.Ik) && void 0 !== dV ? dV : null, yV, GV);
      this.defaultGenerator = new jV(VV, GV, kV, iV, lV, fV, null, RV, IV, LV);
      const eV = null !== (XV = null === KV || void 0 === KV ? void 0 : KV.layers) && void 0 !== XV ? XV : [];
      ! function(VV, GV) {
        for (const kV of VV) gF(kV, GV);
        const FV = [...VV].sort(((VV, GV) => VV.DF - GV.DF));
        for (let kV = 1; kV < FV.length; kV++)
          if (FV[kV].DF < FV[kV - 1].CF) throw new Error(`Custom world-gen layers overlap: [${FV[kV-1].DF}, ${FV[kV-1].CF}) and [${FV[kV].DF}, ${FV[kV].CF})`)
      }(eV, GV), this.layerEntries = eV.map((FV => ({
        layer: FV,
        generator: new jV(VV, GV, kV, iV, lV, fV, FV, null, IV, LV)
      })))
    }
    getChunk(VV, GV, FV, kV) {
      for (const {
          layer: iV,
          generator: lV
        }
        of this.layerEntries)
        if (FV >= iV.DF && FV < iV.CF) return lV.getChunk(VV, GV, FV - iV.UF, kV);
      return this.defaultGenerator.getChunk(VV, GV, FV, kV)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(VV, GV, FV, kV, iV) {
      return this.defaultGenerator.getPrefabLootChests(VV, GV, FV, kV, iV)
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(VV, GV) {
      return this.defaultGenerator.getOresForChunkColumn(VV, GV)
    }
  }

  function gF(VV, GV) {
    if (VV.DF >= VV.CF) throw new Error(`Custom world-gen layer has minY (${VV.DF}) >= maxY (${VV.CF})`);
    if (VV.DF % RF.t !== 0 || VV.CF % RF.t !== 0 || VV.UF % RF.t !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${RF.t}); got minY=${VV.DF}, maxY=${VV.CF}, groundY=${VV.UF}`);
    if (function(VV, GV) {
        if (void 0 === (0, RF.B)(VV.rF, GV)) throw new Error(`Custom world-gen caves lavaPitBlock "${VV.rF}" not found in blockMetadata`);
        if (VV.ZF)
          for (const FV of VV.ZF) YF(FV, GV)
      }(VV.EF, GV), 0 === VV.QF.length) throw new Error("Custom world-gen layer must have at least one biome");
    let FV = 0;
    for (const kV of VV.QF) OF(kV, GV), FV += kV.frequency;
    if (FV <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const kV of VV.lk) tF(kV, GV)
  }

  function YF(VV, GV) {
    const {
      blockName: FV,
      vF: kV,
      SF: iV,
      PF: lV
    } = VV;
    if (void 0 === (0, RF.B)(FV, GV)) throw new Error(`Custom world-gen cave decoration blockName "${FV}" not found in blockMetadata`);
    if (!kV && !iV && !lV) throw new Error(`Custom world-gen cave decoration "${FV}" must allow at least one of floor/walls/ceiling anchoring`);
    if (iV)
      for (const fV of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) wF(FV, fV, GV);
    if (lV && wF(FV, "meta|rot1|top", GV), oF(VV.HF, FV, "HF"), oF(VV.nF, FV, "nF"), !Number.isInteger(VV.xF) || VV.xF < 0) throw new Error(`Custom world-gen cave decoration "${FV}" minPlacements must be a non-negative integer, got ${VV.xF}`);
    if (!(0, RF.E)(VV.sF) && (oF(VV.sF.zF, FV, "depthRamp.deepClusterChance"), VV.sF.bF <= VV.sF.hF)) throw new Error(`Custom world-gen cave decoration "${FV}" deepY must be strictly smaller than shallowY, but ${VV.sF.bF} <= ${VV.sF.hF} `)
  }

  function wF(VV, GV, FV) {
    const kV = `${VV}|${GV}`;
    if (void 0 === (0, RF.B)(kV, FV)) throw new Error(`Custom world-gen cave decoration "${VV}" is missing directional variant "${kV}" required for wall/ceiling anchoring`)
  }

  function oF(VV, GV, FV) {
    if (VV < 0 || VV > 1) throw new Error(`Custom world-gen cave decoration "${GV}" ${FV} must be in [0, 1], got ${VV}`)
  }

  function OF(VV, GV) {
    if (VV.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${VV.frequency}`);
    if (void 0 === (0, RF.B)(VV.Gk, GV)) throw new Error(`Custom world-gen biome topsoilBlock "${VV.Gk}" not found in blockMetadata`);
    if (void 0 === (0, RF.B)(VV.Fk, GV)) throw new Error(`Custom world-gen biome lowsoilBlock "${VV.Fk}" not found in blockMetadata`);
    if (0 === VV.kk.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const FV of VV.kk) {
      if (FV.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${FV.frequency}`);
      if (void 0 === (0, RF.B)(FV.blockName, GV)) throw new Error(`Custom world-gen biome stoneType blockName "${FV.blockName}" not found in blockMetadata`)
    }
  }

  function tF(VV, GV) {
    if (void 0 === (0, RF.B)(VV.blockName, GV)) throw new Error(`Custom world-gen ore blockName "${VV.blockName}" not found in blockMetadata`);
    if (VV.radius < 0) throw new Error(`Custom world-gen ore "${VV.blockName}" radius must be >= 0, got ${VV.radius}`);
    if (VV.Kk <= 0) throw new Error(`Custom world-gen ore "${VV.blockName}" minDistBetweenDeposits must be > 0, got ${VV.Kk}`);
    if (VV.DF > VV.CF) throw new Error(`Custom world-gen ore "${VV.blockName}" minY (${VV.DF}) must be <= maxY (${VV.CF})`);
    if (VV.yk < 0 || VV.yk > 1) throw new Error(`Custom world-gen ore "${VV.blockName}" spawnChance must be in [0, 1], got ${VV.yk}`)
  }
  const qF = "buildAFactory2/wasteland",
    AF = {
      blockName: "Uranium Ore",
      radius: 2,
      Kk: 10,
      DF: -98,
      CF: -78,
      yk: .4
    },
    TF = [{
      blockName: "Copper Ore",
      radius: 2,
      Kk: 6,
      DF: -40,
      CF: 20,
      yk: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      Kk: 10,
      DF: -75,
      CF: -55,
      yk: .4
    }],
    cF = {
      name: qF,
      Mk: null
    };
  const pF = {
    [qF]: () => FV(66016).b
  };
  Math.round(29.999999999999996);
  const aF = 0,
    BF = 1,
    mF = 2,
    DF = 32;
  const CF = "1336701983750492191";

  function UF() {
    {
      if ("undefined" === typeof window) return !1;
      const VV = window.location.hostname;
      return VV.includes("preprod") || VV.includes(CF)
    }
  }
  const JF = [8, 11, 15, 16, 17, 18, 19],
    EF = [];
  for (let Yk = 0; Yk <= 30; Yk++) JF.includes(Yk) || EF.push(10 * Yk);
  const uF = EF;
  uF.filter((VV => 0 !== VV));
  const rF = function(VV) {
      if (void 0 === VV || "" === VV) return 0;
      const GV = Number(VV);
      if (!uF.includes(GV)) throw new Error(`Invalid port offset "${VV}". Must be one of: ${uF.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return GV
    }("0"),
    ZF = 4500;

  function WF(VV, GV) {
    const FV = {};
    for (const kV of Object.keys(VV)) FV[kV] = VV[kV] + GV;
    return FV
  }
  const vF = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    SF = {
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
    PF = {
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
  ! function(VV) {
    const GV = UF() ? vF : SF;
    WF(GV, VV), WF(PF, VV)
  }(rF);
  const HF = {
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
  !0 === HF.offlineMode && (console.log("Booting in offline mode..."), !1 === HF.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), HF.useLocalDatabase = !0, !0 === HF.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), HF.greenlightChecksEnabled = !1, HF.useBillingSandbox = !0);
  const nF = 10,
    xF = 3,
    sF = (HF.greenlightChecksEnabled, HF.greenlightChecksEnabled, {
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
  const NF = new Set;
  for (const Yk in sF) {
    const VV = sF[Yk].code;
    if (NF.has(VV)) throw new Error(`Duplicate leave code: ${VV}`);
    NF.add(VV)
  }! function() {
    const VV = bF(nF + 1, xF + 1);
    let GV = VV;
    for (; zF(GV) < VV;) GV++
  }();

  function zF(VV) {
    return VV - Math.floor(VV / 6)
  }

  function bF(VV, GV) {
    const FV = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && GV >= 2 && VV >= 2.5,
      kV = Math.max(VV, GV);
    let iV = 0;
    for (let lV = -kV; lV <= kV; lV++)
      for (let fV = -kV; fV <= kV; fV++)
        for (let KV = -kV; KV <= kV; KV++) hF(VV, GV, lV, FV && 1 === Math.abs(fV) ? 0 : fV, KV) && iV++;
    return iV
  }

  function hF(VV, GV, FV, kV, iV) {
    const lV = FV * FV + iV * iV;
    return VV === GV ? lV + kV * kV <= VV * VV : VV > GV ? Math.abs(kV) <= GV && lV + kV * kV <= VV * VV : lV <= VV * VV && lV + kV * kV <= GV * GV
  }
  const QF = 65536;
  ! function(VV) {
    const GV = 6815744 + (FV = VV, Math.floor(33554432 * FV / 6144)) + 135680 * VV;
    var FV;
    Math.ceil((85983232 + GV) / QF)
  }(6144);
  const Vk = 67108864;
  const Gk = "the block and item tables did not load";

  function Fk(VV, GV, FV) {
    return new VV(lF().buffer, GV, FV)
  }
  class kk {
    type;
    ptr;
    length;
    currentView;
    constructor(VV, GV, FV) {
      this.type = VV, this.ptr = GV, this.length = FV, this.currentView = Fk(VV, GV, FV)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = Fk(this.type, this.ptr, this.length)), this.currentView
    }
  }
  class ik {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
      for (const kV of GV) this.numbers.push(kV)
    }
    bool(VV) {
      this.numbers.push(VV ? 1 : 0)
    }
    str(VV) {
      this.numbers.push(VV.length);
      for (let GV = 0; GV < VV.length; GV++) this.units.push(VV.charCodeAt(GV))
    }
    octaves(VV) {
      this.numbers.push(VV.seeds.length), VV.seeds.forEach(((GV, FV) => {
        this.str(GV), this.f(VV.amplitudes[FV], VV.frequencies[FV])
      }))
    }
    points(VV) {
      this.str(VV.seed), this.f(VV.gridSize, VV.minDistance, VV.shapeSize)
    }
    jitter(VV) {
      this.str(VV.seed), this.f(VV.gridSize, VV.minDistance)
    }
    By(VV) {
      this.f(VV.cumulative.length, ...VV.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }

  function lk(VV, GV) {
    const FV = new Error(GV);
    throw VV(FV), FV
  }

  function fk(VV, GV) {
    const FV = VV.kL;
    let kV = null;
    const iV = VV => lk(GV, `world-gen fill has no fill ${VV}`),
      lV = VV => {
        try {
          return VV()
        } catch (FV) {
          throw GV(FV), FV
        }
      };
    return {
      addFill: GV => {
        const FV = function(VV) {
          const GV = new ik;
          GV.f(VV.QF.length);
          for (const FV of VV.QF) "snow" in FV ? (GV.bool(!0), GV.f(FV.snow, FV.stone, FV.grass, FV.rockyDirt, FV.dirt)) : (GV.bool(!1), GV.f(FV.topsoil, FV.lowsoil));
          GV.f(VV.EF.length);
          for (const FV of VV.EF) "By" in FV ? (GV.bool(!0), GV.By(FV.By), GV.f(...FV.values)) : (GV.bool(!1), GV.f(FV.block));
          return GV.f(VV.priority.length, ...VV.priority), GV.f(VV.bedrock, VV.dirt, VV.grass), GV.encoded()[0]
        }(GV);
        return lV((() => VV.FL(FV)))
      },
      fillColumn: (GV, FV, kV, fV) => {
        const KV = lV((() => VV.iL(GV, FV, kV, fV.heightmap, fV.biomeIds, fV.stoneIds, fV.EF, fV.lk, fV.ZF, fV.banks, fV.flora, fV.minTerrainHeight, fV.maxTerrainHeight)));
        return 3 === KV && iV(GV), KV === jF.h
      },
      fillBase: (VV, kV, lV, fV) => {
        let KV;
        try {
          KV = FV(VV, kV, lV, fV)
        } catch (yV) {
          throw GV(yV), yV
        }
        return KV === jF.h || KV === jF.j || KV === jF.n ? KV : iV(VV)
      },
      fillOut: () => lV((() => (kV ??= new kk(Uint16Array, VV.lL(), 32768), kV.view())))
    }
  }

  function Kk(VV, GV) {
    VV.f(GV.multiplier, GV.offset)
  }

  function yk(VV) {
    const GV = new ik;
    return GV.str(VV.seed),
      function(VV, GV) {
        VV.f(GV.slots, GV.qualities.length);
        for (const FV of GV.qualities) {
          VV.f(FV.categories.length);
          for (const GV of FV.categories) {
            Kk(VV, GV.numItems), VV.By(GV.By), VV.f(GV.items.length);
            for (const FV of GV.items) {
              VV.str(FV.name), VV.bool(null !== FV.amount), null !== FV.amount && Kk(VV, FV.amount), VV.bool(null !== FV.mob), null !== FV.mob && VV.str(FV.mob), VV.f(FV.perks.length);
              for (const GV of FV.perks) VV.str(GV)
            }
          }
          VV.f(FV.enchantProbability), VV.str(FV.tier), VV.f(FV.enchantments)
        }
        VV.By(GV.adjectives), VV.f(GV.adjectiveNames.length);
        for (const FV of GV.adjectiveNames) VV.str(FV);
        VV.str(GV.alphabet)
      }(GV, VV), GV.encoded()
  }
  const Ik = new Float64Array(0),
    dk = new Uint16Array(0);
  const Xk = new WeakMap;

  function Mk(VV, GV) {
    var FV;
    const kV = VV.LL,
      iV = VV.hM;
    let lV = null;
    const fV = () => (lV ??= {
        heights: new kk(Float64Array, VV.VL(), 2048),
        chunk: new kk(Int16Array, VV.bM(), 32768),
        column: new kk(Float64Array, VV.QM(), 32)
      }, lV),
      KV = (VV, FV) => 1 === VV || 0 !== VV && lk(GV, `world-gen caves has no generator ${FV}`);
    let yV = null;
    const IV = () => (yV ??= {
        fixed: new kk(Float64Array, VV.qL(), 5 * jF.q),
        heightmap: new kk(Int16Array, VV.cL(), 4096),
        biomeIds: new kk(Int16Array, VV.YL(), 1024),
        stoneIds: new kk(Int16Array, VV.pL(), 1024),
        EF: new kk(Int16Array, VV.wL(), 32768),
        column: new kk(Float64Array, VV.tL(), 6)
      }, yV),
      dV = (VV, GV) => {
        if (0 === GV.length) return;
        const FV = VV.fixed.view();
        GV.forEach(((VV, GV) => {
          const kV = 5 * GV;
          FV[kV] = VV.bottomLeftX, FV[kV + 1] = VV.bottomLeftZ, FV[kV + 2] = VV.topRightX, FV[kV + 3] = VV.topRightZ, FV[kV + 4] = VV.floorY
        }))
      },
      XV = VV => lk(GV, `world-gen terrain has no generator ${VV}`),
      MV = (VV, GV) => 1 === VV || 3 === VV || 0 === VV ? VV : XV(GV),
      LV = VV.OL,
      jV = VV.aL;
    let RV = null,
      eV = null;
    const gV = new TextDecoder,
      YV = VV => {
        try {
          return VV()
        } catch (FV) {
          throw GV(FV), FV
        }
      },
      wV = VV.jL,
      oV = null !== (FV = Xk.get(wV)) && void 0 !== FV ? FV : {
        value: 0
      };
    return Xk.set(wV, oV), {
      ...fk(VV, GV),
      get generation() {
        return oV.value
      },
      reset: () => {
        oV.value++, YV((() => {
          wV()
        }))
      },
      addOctaves: (GV, FV, kV) => {
        const [iV, lV] = jk(GV);
        return YV((() => VV.dL(iV, lV, Float64Array.from(FV), Float64Array.from(kV))))
      },
      addThreshold: (GV, FV, kV, iV, lV, fV) => {
        const [KV, yV] = jk(GV);
        return YV((() => VV.XL(KV, yV, Float64Array.from(FV), Float64Array.from(kV), Float64Array.from(iV), lV, fV)))
      },
      octaves: (VV, FV, iV) => {
        let lV;
        try {
          lV = kV(VV, FV, iV)
        } catch (fV) {
          throw GV(fV), fV
        }
        return lV !== lV && FV - FV === 0 && iV - iV === 0 ? lk(GV, `world-gen noise has no octaves ${VV}`) : lV
      },
      poissonCell: (GV, FV, kV, iV, lV) => {
        var fV;
        const KV = Lk(GV);
        return null !== (fV = YV((() => VV.RL(KV, FV, kV, iV, lV)))) && void 0 !== fV ? fV : null
      },
      poissonCellVariable: (GV, FV, kV, iV, lV, fV, KV) => {
        const yV = Lk(GV),
          IV = {
            threw: !1,
            error: void 0
          },
          dV = (VV, GV) => {
            try {
              return KV(VV, GV)
            } catch (FV) {
              return IV.threw = !0, IV.error = FV, NaN
            }
          },
          XV = YV((() => VV.eL(yV, FV, kV, iV, lV, fV, dV)));
        if (IV.threw) throw IV.error;
        return null !== XV && void 0 !== XV ? XV : null
      },
      addCaves: GV => {
        const FV = Lk(GV);
        return YV((() => VV.NM(FV)))
      },
      cavesChunk: (GV, FV, kV, iV) => {
        const lV = YV((() => (fV().heights.view().set(iV), VV.zM(GV, FV, kV))));
        return KV(lV, GV) ? fV().chunk.view().slice() : null
      },
      cavesColumn: (VV, FV, kV, lV, yV) => {
        let IV, dV;
        try {
          dV = fV().column, IV = iV(VV, FV, kV, lV, yV)
        } catch (XV) {
          throw GV(XV), XV
        }
        return KV(IV, VV) ? dV.view() : null
      },
      addTerrain: (GV, FV, kV, iV) => {
        const [lV, fV] = function(VV) {
          const GV = new ik;
          GV.str(VV.seed), GV.f(VV.QF.length);
          for (const iV of VV.QF) {
            const {
              height: VV
            } = iV;
            "octaves" === VV.kind ? (GV.f(0), GV.octaves(VV.octaves)) : (GV.f(1, VV.ridgedAmplitude), GV.octaves(VV.ridged1), GV.octaves(VV.ridged2), GV.octaves(VV.nonRidged)), GV.f(iV.offsettedHeight), GV.bool(iV.hasScatteredLakes), GV.f(iV.minDistanceFromOrigin, iV.waterKept)
          }
          GV.f(VV.entries.length);
          for (const iV of VV.entries) GV.f(iV.biome, iV.frequency, iV.altEntry, iV.stoneIds.length, ...iV.stoneIds, ...iV.stoneFrequencies, iV.stonesTotalFrequency);
          GV.f(VV.biomesTotalFrequency), GV.points(VV.biomePoints), GV.octaves(VV.biomeOffset), GV.f(VV.biomeOffsetBound), GV.octaves(VV.globalOffset), GV.octaves(VV.perturb), GV.bool(VV.JF);
          const {
            water: FV
          } = VV;
          GV.str(FV.seed), GV.f(FV.gridSize, FV.cellCenterMaxOffset, FV.riverMaxWidth, FV.riverMaxWidthAtFlux, FV.lakeMinRadius, FV.lakeMaxRadius, FV.lakeMaxRadiusAtFlux, FV.noLakeFluxCutoff, FV.widthOffset, FV.needOutsideWaterDist), GV.octaves(FV.lakeRadiusNoise), GV.f(FV.lakeRadiusNoiseAmplitude);
          const kV = VV.scatteredLakes;
          return GV.str(kV.seed), GV.points(kV.points), GV.f(kV.minRadius, kV.maxRadius, kV.minGapFromHydrologyWater, kV.needOutsideWaterDist), GV.octaves(kV.lakeRadiusNoise), GV.f(kV.lakeRadiusNoiseAmplitude), GV.encoded()
        }(GV), [KV, yV] = null === kV ? [Ik, dk] : function(VV) {
          const GV = new ik;
          GV.str(VV.seed), GV.f(VV.lk.length);
          for (const kV of VV.lk) GV.f(kV.Af, kV.radius, kV.DF, kV.CF, kV.yk), GV.jitter(kV.points);
          const {
            ZF: FV
          } = VV;
          GV.jitter(FV.points), GV.f(FV.configs.length);
          for (const kV of FV.configs) {
            GV.f(kV.anchors.length);
            for (const VV of kV.anchors) GV.f(...VV.offset, VV.Af), GV.bool(VV.below);
            GV.f(kV.clusterBoxSize, kV.nF, kV.xF, kV.HF), GV.bool(null !== kV.ramp), null !== kV.ramp && GV.f(...kV.ramp)
          }
          GV.f(FV.maxHalfBox, FV.air.length);
          for (const kV of FV.air) GV.bool(kV);
          GV.f(VV.floras.length);
          for (const kV of VV.floras) {
            GV.str(kV.seed), GV.f(...kV.chances, ...kV.ids, kV.cactusChance, kV.maxCactusHeight);
            const {
              flowers: VV
            } = kV;
            if (GV.bool(null !== VV), null !== VV) {
              GV.points(VV.points), GV.f(VV.flowers.length);
              for (const FV of VV.flowers) GV.f(FV.patchChance, FV.insidePatchSpawnChance, FV.patchRadius, FV.Af);
              GV.f(VV.maxPatchRadius, VV.totalPatchChance)
            }
          }
          GV.f(VV.QF.length);
          for (const kV of VV.QF) GV.f(kV.topwaterBlock), GV.bool(kV.hasScatteredLakes), GV.f(kV.maxFloraHeight, kV.flora);
          return GV.f(VV.baseFlora, VV.lilyPadId), GV.encoded()
        }(kV), [IV, dV] = null === iV ? [Ik, dk] : function(VV) {
          const GV = new ik;
          GV.str(VV.seed), GV.f(VV.prefabRadius, VV.uC.length);
          for (const FV of VV.uC) GV.f(FV.prefabType, FV.density), GV.jitter(FV.points);
          GV.By(VV.rotation), GV.By(VV.mirror), GV.f(VV.rotationValues.length, ...VV.rotationValues), GV.f(VV.mirrorValues.length);
          for (const FV of VV.mirrorValues) GV.bool(FV);
          GV.f(VV.prefabs.length);
          for (const FV of VV.prefabs) {
            GV.f(...FV.dims), GV.bool(FV.centreGrounding), GV.f(FV.groundingPoints.length);
            for (const VV of FV.groundingPoints) GV.f(...VV);
            GV.f(FV.groundingRadius), GV.bool(null !== FV.underground), null !== FV.underground && GV.f(...FV.underground), GV.f(FV.yOffset), GV.bool(FV.transformations), GV.f(FV.clearingRadiusSq);
            for (const VV of [FV.chests, FV.spawners]) {
              GV.f(VV.length);
              for (const FV of VV) GV.f(...FV.local), GV.By(FV.By)
            }
          }
          GV.f(VV.QF.length);
          for (const FV of VV.QF) {
            for (const VV of FV.tables) GV.bool(null !== VV), null !== VV && (GV.f(VV.density), GV.By(VV.By), GV.f(VV.prefabs.length, ...VV.prefabs));
            for (const VV of [FV.lakeEdgeMax, FV.maxRelief, FV.treeMinDist]) GV.bool(null !== VV), null !== VV && GV.f(VV);
            GV.f(FV.densityDist, FV.treeChances.length);
            for (const VV of FV.treeChances) GV.f(...VV);
            GV.f(FV.totalTreeChance)
          }
          GV.points(VV.treePoints), GV.f(VV.treeMin, VV.treeMax, VV.maxTreeRadius, VV.treeInfos.length);
          for (const FV of VV.treeInfos) GV.f(FV.minHeight, FV.maxHeight, FV.vineProbability);
          return GV.f(VV.fallenLogType), GV.encoded()
        }(iV);
        return YV((() => VV.gL(lV, fV, null !== FV && void 0 !== FV ? FV : 4294967295, KV, yV, IV, dV)))
      },
      terrainChunk: (GV, FV, kV, iV) => {
        const lV = YV(IV),
          fV = YV((() => (dV(lV, iV), VV.oL(GV, FV, kV, iV.length))));
        return 0 === MV(fV, GV) ? null : {
          heightmap: lV.heightmap.view(),
          biomeIds: lV.biomeIds.view(),
          stoneIds: lV.stoneIds.view(),
          EF: 1 === fV ? lV.EF.view() : null
        }
      },
      terrainColumn: (VV, FV, kV, iV, lV, fV) => {
        let KV, yV;
        try {
          const GV = IV();
          yV = GV.column, dV(GV, fV), KV = LV(VV, FV, kV, iV, lV, fV.length)
        } catch (XV) {
          throw GV(XV), XV
        }
        return 1 === MV(KV, VV) ? yV.view() : null
      },
      terrainSurface: (GV, FV, kV, iV) => 1 !== ((VV, GV) => 1 === VV || 0 === VV ? VV : XV(GV))(YV((() => jV(GV, FV, kV, iV))), GV) ? null : YV((() => (RV ??= new kk(Float64Array, VV.mL(), 15), function(VV, GV) {
        const [FV, kV, iV, lV, fV, KV, yV, IV] = VV, dV = VV[8], XV = VV[9], MV = 1 === VV[10], LV = Fk(Int32Array, FV, iV + lV + fV + KV + yV);
        let jV = 0;
        const RV = VV => {
            const GV = LV.slice(jV, jV + VV);
            return jV += VV, GV
          },
          eV = RV(iV),
          gV = RV(lV),
          YV = RV(fV),
          wV = RV(KV),
          oV = RV(yV);
        let OV = null;
        if (GV & jF.P) {
          const VV = Fk(Float64Array, kV, IV);
          OV = [];
          for (let GV = 0; GV + 3 < VV.length; GV += 4) OV.push({
            x: VV[GV],
            y: VV[GV + 1],
            z: VV[GV + 2],
            Af: VV[GV + 3]
          })
        }
        const [tV, qV, AV, TV] = VV.subarray(11, 15), cV = 0 === TV ? null : Fk(Float64Array, tV, qV + AV);
        return {
          lk: GV & jF.R ? eV : null,
          ZF: OV,
          surface: GV & jF.S ? {
            minTerrainHeight: dV,
            maxTerrainHeight: XV,
            hasWater: MV,
            water: gV,
            banks: YV,
            flora: wV,
            lilyPads: oV
          } : null,
          prefabs: null !== cV && TV & jF.J ? cV.slice(0, qV) : null,
          trees: null !== cV && TV & jF.N ? cV.slice(qV, qV + AV) : null
        }
      }(RV.view(), iV)))),
      addLoot: GV => {
        const [FV, kV] = yk(GV);
        return YV((() => VV.fL(FV, kV)))
      },
      lootChest: (FV, kV, iV, lV, fV) => {
        let KV, yV = null;
        try {
          if (KV = VV.KL(FV, kV, iV, lV, fV), 1 === KV) {
            eV ??= new kk(Float64Array, VV.yL(), 2);
            const [GV, FV] = eV.view();
            yV = gV.decode(Fk(Uint8Array, GV, FV))
          }
        } catch (IV) {
          throw GV(IV), IV
        }
        return 1 === KV || 0 === KV ? yV : lk(GV, `world-gen loot has no generator ${FV}`)
      }
    }
  }

  function Lk(VV) {
    const GV = new Uint16Array(VV.length);
    return Rk(VV, GV, 0), GV
  }

  function jk(VV) {
    let GV = 0;
    for (const lV of VV) GV += lV.length;
    const FV = new Uint16Array(GV),
      kV = new Uint32Array(VV.length);
    let iV = 0;
    return VV.forEach(((VV, GV) => {
      iV = Rk(VV, FV, iV), kV[GV] = VV.length
    })), [FV, kV]
  }

  function Rk(VV, GV, FV) {
    for (let kV = 0; kV < VV.length; kV++) GV[FV + kV] = VV.charCodeAt(kV);
    return FV + VV.length
  }

  function ek(VV) {
    return function(VV) {
      return fF((() => VV), kV)
    }(VV)
  }
  const gk = globalThis.WorkerGlobalScope;
  if (void 0 !== gk && globalThis instanceof gk) {
    const VV = Promise.all([FV.e(100), FV.e(102), FV.e(101), FV.e(103), FV.e(99), FV.e(95)]).then((() => FV(67933))).then((VV => {
      let {
        worldGenMetadata: GV
      } = VV;
      return GV
    }));
    VV.catch((() => {})),
      function(VV, GV) {
        let {
          initWasm: FV = ek,
          terrains: kV,
          loadTables: iV,
          now: lV,
          loadNoise: fV = XF
        } = GV, KV = 0, yV = null, IV = null, MV = null, LV = null, jV = new Uint16Array(0), RV = !1, eV = null;
        const gV = VV => (eV ??= function(VV) {
            return {
              ...XV(VV, kF, iF),
              memoryBytes: lF().buffer.byteLength
            }
          }(VV), eV),
          YV = function(VV, GV, FV) {
            let kV = 0,
              iV = -1,
              lV = !1;
            const fV = () => {
              if (lV) return;
              let fV;
              kV = 0;
              try {
                fV = VV.stats()
              } catch (KV) {
                return lV = !0, void FV(KV)
              }
              iV = fV.memoryBytes, GV(fV)
            };
            return {
              now: fV,
              afterJob: () => {
                kV++, (kV >= 64 || VV.memoryBytes() !== iV) && fV()
              }
            }
          }(LF(), (GV => {
            VV.postMessage({
              type: "memory",
              stats: GV
            })
          }), (GV => {
            IV = null, VV.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(GV)})`,
              trap: gV(GV)
            })
          })),
          wV = (VV, GV) => {
            if (!IV) throw new Error("no encoder");
            try {
              const FV = IV.EL();
              new Uint16Array(lF().buffer, FV, VV.length).set(VV), IV.encode(GV);
              const kV = function(VV) {
                return String.fromCharCode(...new Uint8Array(lF().buffer, VV.uL(), 32))
              }(IV);
              return RV = !0, kV
            } catch (FV) {
              throw gV(FV), FV
            }
          };
        VV.onmessage = GV => {
          let {
            data: XV
          } = GV;
          switch (XV.type) {
            case "start":
              KV = XV.UX, jV = new Uint16Array(KV * KV * KV),
                function(GV) {
                  if (32 === KV)
                    if (FV(GV)) {
                      try {
                        LF().setCeiling(Vk)
                      } catch (kV) {
                        return void VV.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(kV)})`
                        })
                      }
                      try {
                        MV = Mk(fV(), gV)
                      } catch (kV) {
                        return void VV.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(kV)})`
                        })
                      }
                      try {
                        IV = new(XF().cM)
                      } catch (kV) {
                        return void VV.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(kV)})`
                        })
                      }
                      iV().then((GV => {
                        yV = GV, VV.postMessage({
                          type: "started"
                        }), YV.now()
                      }), (GV => {
                        VV.postMessage({
                          type: "lost",
                          reason: `${Gk} (${String(GV)})`
                        })
                      }))
                    } else VV.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${GF()})`
                    });
                  else VV.postMessage({
                    type: "lost",
                    reason: `chunk size ${KV} is not the encoder's 32`
                  })
                }(XV.module);
              break;
            case "seed": {
              const {
                settings: VV
              } = XV;
              if (LV = null, null === VV) break;
              if (null === yV || null === MV) throw new Error("a map's seed before the worker started");
              try {
                MV.reset();
                const GV = yV;
                LV = (0, jF.gb)(MV, (() => new eF(KV, GV.blockMetadata, GV.itemMetadata, VV.TF, !1, VV.cF, VV.aF, kV, wV, {
                  jk: VV.jk
                })))
              } catch (oV) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", oV)
              }
              break
            }
            case "generate":
              ! function(GV, FV, kV, iV, fV) {
                var yV;
                if (null !== eV || !IV) return void VV.postMessage({
                  type: "result",
                  ticket: GV,
                  status: mF,
                  workerUs: 0,
                  bytes: fV,
                  len: 0,
                  trap: null !== (yV = eV) && void 0 !== yV ? yV : gV(new Error("no encoder"))
                }, [fV]);
                RV = !1;
                const XV = lV();
                let wV = !1;
                if (LV && MV) {
                  jV.fill(0);
                  const VV = LV;
                  wV = void 0 !== (0, jF.gb)(MV, (() => VV.getChunk(dV()(jV, [KV, KV, KV]), FV, kV, iV)))
                }
                const OV = (tV = XV, qV = lV(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (qV - tV)))));
                var tV, qV;
                let AV = null;
                if (null === eV && wV && RV) try {
                  AV = function(VV, GV) {
                    const FV = VV.rL(),
                      kV = DF + FV,
                      iV = GV.byteLength >= kV ? GV : new ArrayBuffer(kV),
                      lV = lF().buffer,
                      fV = new Uint8Array(iV, 0, kV);
                    return fV.set(new Uint8Array(lV, VV.uL(), DF)), fV.set(new Uint8Array(lV, VV.ZL(), FV), DF), {
                      bytes: iV,
                      len: kV
                    }
                  }(IV, fV)
                } catch (oV) {
                  gV(oV)
                }
                null !== eV ? (IV = null, VV.postMessage({
                  type: "result",
                  ticket: GV,
                  status: mF,
                  workerUs: OV,
                  bytes: fV,
                  len: 0,
                  trap: eV
                }, [fV])) : null === AV ? VV.postMessage({
                  type: "result",
                  ticket: GV,
                  status: BF,
                  workerUs: OV,
                  bytes: fV,
                  len: 0
                }, [fV]) : AV.bytes === fV ? VV.postMessage({
                  type: "result",
                  ticket: GV,
                  status: aF,
                  workerUs: OV,
                  bytes: fV,
                  len: AV.len
                }, [fV]) : VV.postMessage({
                  type: "result",
                  ticket: GV,
                  status: aF,
                  workerUs: OV,
                  bytes: AV.bytes,
                  len: AV.len,
                  spare: fV
                }, [AV.bytes, fV]), null === eV && YV.afterJob()
              }(XV.ticket, XV.x, XV.y, XV.z, XV.bytes)
          }
        }
      }(globalThis, {
        terrains: pF,
        loadTables: () => VV,
        now: () => performance.now()
      })
  }
})();