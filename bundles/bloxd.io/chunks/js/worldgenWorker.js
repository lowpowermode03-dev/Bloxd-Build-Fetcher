/*! For license information please see 72s1ex.worldgenWorker.53212124.chunk.js.LICENSE.txt */
(() => {
  var II = {
      66209: (II, LI, eI) => {
        eI.d(LI, {
          c: () => uL
        });
        var AI = eI(66240),
          XI = eI(66221),
          aI = eI(66334);

        function KI(II) {
          let LI = 2166136261;
          for (let eI = 0; eI < II.length; eI++) LI = Math.imul(LI ^ II.charCodeAt(eI), 16777619);
          return LI
        }

        function SI(II) {
          return KI(`${II}Wasteland`)
        }

        function fI(II, LI, eI) {
          let AI = Math.imul(II, 668265261) ^ Math.imul(LI, 374761393) ^ eI;
          return AI = Math.imul(AI ^ AI >>> 15, 2246822507), AI = Math.imul(AI ^ AI >>> 13, 3266489909), AI ^= AI >>> 16, (AI >>> 0) / 4294967296
        }

        function GI(II, LI, eI, AI) {
          return fI(II, eI, AI ^ Math.imul(LI, 1540483477))
        }
        const uI = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const yI = .3,
          TI = 528734635,
          HI = {
            dustFlats: .75,
            scorchedMesa: yI,
            shatteredHighlands: yI,
            ruinFields: yI,
            saltFlats: yI,
            survivorGrove: 0
          };

        function vI(II, LI, eI) {
          return fI(II, LI, eI ^ TI)
        }

        function cI(II, LI, eI, AI) {
          return 36 * (1 === AI ? II : LI) + 2 + Math.floor(32 * fI(II, LI, eI ^ TI ^ AI))
        }
        var JI = eI(66213),
          BI = eI(66225);
        const hI = 160,
          pI = 10,
          zI = 3 * (Math.ceil(50 / 6) + 1) + 2 + pI,
          dI = .9238795325112867,
          CI = .7071067811865476,
          wI = .3826834323650898,
          mI = [
            [1, 0],
            [dI, wI],
            [CI, CI],
            [wI, dI]
          ].flatMap((II => {
            let [LI, eI] = II;
            return [
              [LI, eI],
              [-eI, LI],
              [-LI, -eI],
              [eI, -LI]
            ]
          }));
        let UI = null,
          sI = null,
          WI = 0;

        function FI(II, LI, eI) {
          ! function(II) {
            II !== UI && (UI = II, sI = (0, JI.i)(II), WI = SI(II))
          }(II);
          const AI = 625341585 ^ WI,
            XI = hI - 2 * zI,
            aI = LI * hI + zI + Math.floor(fI(LI, eI, 1 ^ AI) * XI),
            KI = eI * hI + zI + Math.floor(fI(LI, eI, 2 ^ AI) * XI),
            GI = Math.round(-8 + sI.getOctaves(aI, KI)),
            uI = -46 + Math.floor(7 * fI(LI, eI, 3 ^ AI)),
            yI = GI - uI;
          if (yI < 20 || yI > 50) return null;
          const TI = Math.ceil(yI / 6);
          return {
            x: aI,
            z: KI,
            topY: GI,
            floorY: uI,
            turns: TI,
            pitch: yI / TI,
            radius: 3 * (TI + 1) + 2
          }
        }

        function lI(II, LI, eI, AI) {
          const XI = FI(II, LI, eI);
          if (!XI || "saltFlats" !== AI(XI.x, XI.z)) return null;
          const aI = XI.radius + pI + 2;
          for (const [KI, SI] of mI)
            for (const II of [aI, aI / 2])
              if ("saltFlats" !== AI(Math.round(XI.x + KI * II), Math.round(XI.z + SI * II))) return null;
          return XI
        }

        function nI(II, LI, eI, AI) {
          const XI = LI - II.x,
            aI = eI - II.z,
            KI = Math.sqrt(XI * XI + aI * aI);
          if (KI >= II.radius + pI) return null;
          if (KI >= II.radius) {
            const LI = KI - II.radius,
              eI = Math.floor(LI),
              XI = Math.min(Math.max(AI, II.topY - eI), II.topY + eI);
            return XI + Math.round((AI - XI) * LI / pI)
          }
          const SI = function(II, LI) {
              const eI = Math.abs(II),
                AI = Math.abs(LI);
              if (0 === eI && 0 === AI) return 0;
              const XI = Math.min(eI, AI) / Math.max(eI, AI);
              let aI = XI * (Math.PI / 4 + .273 * (1 - XI)) / (2 * Math.PI);
              return AI > eI && (aI = .25 - aI), II < 0 && (aI = .5 - aI), LI < 0 ? 1 - aI : aI
            }(XI, aI),
            fI = (II.radius - KI) / 3 - SI,
            GI = Math.floor(fI);
          if (GI < 0) return II.topY;
          if (GI >= II.turns) return II.floorY;
          const uI = 3 * (fI - GI) >= 2 ? 1 : 0;
          return Math.round(II.topY - II.pitch * (GI + SI)) + uI
        }

        function DI(II, LI, eI) {
          const AI = II.radius + pI,
            XI = LI - II.x,
            aI = eI - II.z;
          return XI * XI + aI * aI < AI * AI
        }
        const OI = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          MI = ["Chalk", "Sand", "Clay"],
          NI = -40,
          ZI = -20,
          jI = .05;
        class QI {
          constructor(II, LI, eI, AI) {
            this.seed = II, this.fine = eI, this.lookAt = AI, this.salt = void 0, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0, this.salt = SI(II);
            const XI = II => LI[II].id;
            this.upperBandIds = MI.map(XI), this.bandIds = OI.map(XI), this.copperId = XI("Copper Ore"), this.clayId = XI("Clay"), this.gravelId = XI("Gravel")
          }
          carveGround(II, LI, eI) {
            const AI = this.cellHole(II, LI);
            return AI ? nI(AI, II, LI, eI) : null
          }
          taking(II, LI) {
            const eI = this.cellHole(II, LI);
            return eI && DI(eI, II, LI) ? eI : null
          }
          clearsPrefab(II, LI, eI, AI, XI) {
            const aI = eI + zI;
            for (let KI = Math.floor((II - aI) / hI); KI <= Math.floor((II + aI) / hI); KI++)
              for (let SI = Math.floor((LI - aI) / hI); SI <= Math.floor((LI + aI) / hI); SI++) {
                const aI = this.holeIn(KI, SI);
                if (aI && XI >= aI.floorY - BI.f && AI <= aI.topY + pI) {
                  const AI = aI.radius + pI + eI;
                  if ((aI.x - II) ** 2 + (aI.z - LI) ** 2 < AI * AI) return !1
                }
              }
            return !0
          }
          wallBlock(II, LI, eI, AI) {
            const XI = this.taking(II, eI);
            if (!XI || AI >= XI.topY) return 0;
            if (LI === AI && LI <= XI.floorY) return this.fine(II, eI) > .2 ? this.clayId : this.gravelId;
            if (LI >= NI && LI <= ZI && GI(II, LI, eI, 1779033703 ^ this.salt) < jI) return this.copperId;
            const aI = Math.floor((-10 - LI - Math.round(this.fine(II, eI))) / 3);
            return aI < 0 ? this.upperBandIds[-aI % this.upperBandIds.length] : this.bandIds[Math.min(aI, this.bandIds.length - 1)]
          }
          cellHole(II, LI) {
            return this.holeIn(Math.floor(II / hI), Math.floor(LI / hI))
          }
          holeIn(II, LI) {
            if (II === this.lastCellX && LI === this.lastCellZ) return this.lastHole;
            const eI = 65536 * II + LI;
            let AI = this.cells.get(eI);
            return void 0 === AI && (this.cells.size >= 4096 && this.cells.clear(), AI = lI(this.seed, II, LI, this.lookAt), this.cells.set(eI, AI)), this.lastCellX = II, this.lastCellZ = LI, this.lastHole = AI, AI
          }
        }
        var iI = eI(66270);
        const VI = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class EI {
          constructor(II, LI, eI, AI, XI, aI) {
            this.jy = LI, this.chances = XI, this.mound = aI, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = eI.salt ^ KI(AI), this.sinkholes = eI.sinkholes;
            const SI = LI => II[LI].id;
            this.ids = {
              deadBush: SI("Dead Bush"),
              rock1: SI("Andesite"),
              rock2: SI("Stone"),
              rock3: SI("Messy Stone"),
              rubble1: SI("Mossy Messy Stone"),
              rubble2: SI("Cracked Stone Bricks"),
              rubble3: SI("Messy Stone"),
              dryCactus: SI("Dry Fat Cactus"),
              bone: SI("Bone Block"),
              grass: SI("Grass"),
              tallGrass: SI("Tall Grass"),
              tallGrassTop: SI("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(II, LI, eI, AI, XI, aI, KI) {
            const SI = this.mound(AI, aI);
            if (SI) {
              const fI = KI + 1 - XI;
              for (let XI = 0; XI < SI.height && fI + XI < this.jy; XI++) fI + XI >= 0 && II.set(AI - LI, fI + XI, aI - eI, SI.block);
              return
            }
            const GI = fI(AI, aI, this.salt);
            let uI = 0;
            for (const TI of this.order) {
              var yI;
              if (uI += null !== (yI = this.chances[TI]) && void 0 !== yI ? yI : 0, GI < uI) return void(VI.has(TI) && this.sinkholes.taking(AI, aI) || this.place(II, AI - LI, KI + 1 - XI, aI - eI, TI, fI(AI, aI, 1540483477 ^ this.salt)))
            }
          }
          place(II, LI, eI, AI, XI, aI) {
            const KI = (XI, aI) => {
                eI + XI >= 0 && eI + XI < this.jy && II.set(LI, eI + XI, AI, aI)
              },
              SI = this.ids;
            if ("rock" === XI) {
              const II = aI < .5 ? SI.rock1 : aI < .8 ? SI.rock2 : SI.rock3;
              KI(0, II), aI < .3 && KI(1, II)
            } else "rubble" === XI ? KI(0, aI < .55 ? SI.rubble1 : aI < .75 ? SI.rubble2 : SI.rubble3) : "dryCactus" === XI ? (KI(0, SI.dryCactus), aI < .5 && KI(1, SI.dryCactus)) : "tallGrass" === XI ? (KI(0, SI.tallGrass), KI(1, SI.tallGrassTop)) : KI(0, SI[XI])
          }
        }
        class xI extends iI.k {
          constructor(II, LI, eI, AI, XI, aI) {
            super(II, LI, eI, AI, XI, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = aI, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0;
            const KI = {};
            for (const SI of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) KI[SI] = LI[SI].id;
            this.ids = KI, this.lowsoilBlockType = KI.Dirt
          }
          init() {
            super.init(), this.floraGenerator = new EI(this.blockMetadata, this.jy, this.noise, this.seed, this.floraChances, ((II, LI) => this.mound(II, LI)))
          }
          getHeightmapVal(II, LI) {
            const eI = this.getGroundHeight(II, LI);
            return this.canyonStrength > 0 ? eI - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(II, LI) : eI
          }
          carveGround(II, LI, eI) {
            return this.noise.sinkholes.carveGround(II, LI, eI)
          }
          allowsPrefab(II, LI, eI, AI, XI) {
            return this.noise.sinkholes.clearsPrefab(II, LI, eI, AI, XI)
          }
          getTopsoilBlock(II, LI, eI) {
            const AI = this.noise.sinkholes.wallBlock(II, LI, eI, LI);
            return AI || (this.outcropDistance(II, eI) <= 2 ? function(II, LI, eI, AI) {
              return GI(II, LI, eI, AI ^ TI) < .85
            }(II, LI, eI, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(II, LI, eI))
          }
          soilTop(II, LI, eI) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(II, LI, eI, AI) {
            const XI = this.noise.sinkholes.wallBlock(II, LI, eI, AI);
            return XI || (LI >= AI - 2 && this.outcropDistance(II, eI) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(II, LI, eI, AI))
          }
          soilBelow(II, LI, eI, AI) {
            return this.copperSeam(II, LI, eI) || this.lowsoilBlockType
          }
          outcropDistance(II, LI) {
            const eI = function(II, LI, eI, AI) {
              const XI = Math.floor(II / 36),
                aI = Math.floor(LI / 36);
              return vI(XI, aI, eI) >= AI ? 1 / 0 : Math.abs(II - cI(XI, aI, eI, 1)) + Math.abs(LI - cI(XI, aI, eI, 2))
            }(II, LI, this.noise.salt, this.outcropChance);
            return eI <= 2 && this.noise.sinkholes.taking(II, LI) ? 1 / 0 : eI
          }
          mound(II, LI) {
            const eI = function(II, LI, eI, AI) {
              return 0 === AI || 1 === AI && fI(II, LI, eI ^ TI ^ 3) < .5 ? 2 - AI : 0
            }(II, LI, this.noise.salt, this.outcropDistance(II, LI));
            return eI > 0 ? {
              block: this.ids["Copper Ore"],
              height: eI
            } : null
          }
          copperSeam(II, LI, eI) {
            return function(II, LI, eI, AI, XI) {
              const aI = 1013904242 ^ AI;
              if ((7 & LI) !== (7 & aI) || GI(II >> 3, LI, eI >> 3, aI) >= .5) return !1;
              const KI = XI(II, eI);
              return KI > .05 && KI < .95 && GI(II, LI, eI, aI) < .75
            }(II, LI, eI, this.noise.salt, ((II, LI) => this.noise.canyonDepth(II, LI))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(II, LI, eI) {
            const AI = this.noise.patch(II + 900, eI);
            return AI > .45 ? this.ids.Sand : AI < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }

        function YI(II) {
          return II < 0 ? 0 : II > 1 ? 1 : II
        }
        class rI {
          constructor(II, LI, eI) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = SI(II), this.sinkholes = new QI(II, LI, ((II, LI) => this.fine(II, LI)), ((II, LI) => {
              return AI = eI(II, LI), Object.hasOwn(uI, AI.key) ? AI.key : null;
              var AI
            })), this.canyon = new XI.g([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${II}WastelandCanyon`), this.canyonWarp = new XI.g([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${II}WastelandCanyonWarp`), this.canyonMask = new XI.g([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${II}WastelandCanyonMask`), this.patchNoise = new XI.g([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${II}WastelandPatch`), this.fineNoise = new XI.g([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${II}WastelandFine`)
          }
          canyonDepth(II, LI) {
            if (II === this.canyonAtX && LI === this.canyonAtZ) return this.canyonAt;
            let eI = 0;
            const AI = YI(2.5 * (this.canyonMask.getOctaves(II, LI) + .15));
            if (AI > 0) {
              const XI = Math.abs(this.canyon.getOctaves(II + this.canyonWarp.getOctaves(II, LI), LI + this.canyonWarp.getOctaves(II + 311, LI - 173))),
                aI = .09 * AI;
              if (XI < aI) {
                const II = YI((aI - XI) / (.45 * aI));
                eI = II * II * (3 - 2 * II)
              }
            }
            return this.canyonAtX = II, this.canyonAtZ = LI, this.canyonAt = eI, eI
          }
          patch(II, LI) {
            return this.patchNoise.getOctaves(II, LI)
          }
          fine(II, LI) {
            return this.fineNoise.getOctaves(II, LI)
          }
        }
        var RI = eI(3844),
          qI = eI(725),
          tI = eI(66259),
          gI = eI(66252);
        const PI = "oldWorks";

        function bI(II) {
          return Uint8Array.from(atob(II), (II => II.charCodeAt(0)))
        }
        let kI = null;

        function oI() {
          return kI ??= function() {
            const II = new tI.c;
            return II.set(0, 0, 0, bI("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")), II.set(0, 1, 0, bI("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new gI.c(PI, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, II)
          }(), kI
        }
        const IL = 3,
          LL = 6,
          eL = {
            name: PI,
            get schematic() {
              return oI()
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
              qualityDistribution: new RI.f([{
                value: qI.g.UNCOMMON,
                weight: 1
              }, {
                value: qI.g.RARE,
                weight: 2
              }, {
                value: qI.g.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new RI.f([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function AL(II, LI, eI) {
          return (0, iI.ib)(II, [{
            prefab: eL,
            frequency: eI
          }, ...iI.g.map((II => ({
            prefab: II,
            frequency: LI
          })))])
        }
        class XL extends xI {
          constructor(II, LI, eI, aI, KI, SI) {
            super(II, LI, eI, `${aI}DustFlats`, KI, SI, AL(AI.l.MEDIUM, 1.25, IL)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = HI.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new XI.g([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${aI}DustFlatsHeight`)
          }
          getGroundHeight(II, LI) {
            return -2 + this.height.getOctaves(II, LI)
          }
          soilTop(II, LI, eI) {
            const AI = this.noise.patch(II, eI);
            if (AI > .45) return this.ids.Gravel;
            if (AI < -.55) return this.ids.Sand;
            const XI = this.noise.fine(II, eI);
            return XI > .3 ? this.ids["Messy Dirt"] : XI < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class aL extends xI {
          constructor(II, LI, eI, AI, aI, KI) {
            super(II, LI, eI, `${AI}ScorchedMesa`, aI, KI), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = HI.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new XI.g([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${AI}ScorchedMesaHeight`);
            const SI = this.ids;
            this.bandPalette = [SI["Orange Baked Clay"], SI["Baked Clay"], SI["Orange Baked Clay"], SI["Brown Baked Clay"], SI["Red Baked Clay"], SI["Orange Baked Clay"], SI["Yellow Baked Clay"], SI["Baked Clay"], SI["Light Gray Baked Clay"], SI["Red Baked Clay"], SI["White Baked Clay"], SI["Brown Baked Clay"]]
          }
          getGroundHeight(II, LI) {
            const eI = this.height.getOctaves(II, LI) + 8;
            if (eI <= 6) return .6 * eI;
            const AI = (eI - 6) / 9,
              XI = Math.floor(AI);
            return 3.6 + 9 * (XI + YI((AI - XI - .7) / .3)) * 1.5
          }
          soilTop(II, LI, eI) {
            return LI >= 12 ? this.ids["Red Sand"] : this.noise.fine(II, eI) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(II, LI, eI, AI) {
            return LI >= AI - 1 ? this.ids["Red Sand"] : this.getStrataBlock(II, LI, eI, AI) || this.lowsoilBlockType
          }
          getStrataBlock(II, LI, eI, AI) {
            if (LI < -8) return 0;
            const XI = this.noise.patch(.25 * II, .25 * eI),
              aI = Math.floor((LI + 4 * XI) / 3);
            return function(II, LI, eI, AI, XI, aI, KI) {
              const SI = 1541459225 ^ AI;
              return XI > .15 && LI >= KI - 16 && fI(aI, 1, SI) < .25 && GI(II, LI, eI, SI) < .06
            }(II, LI, eI, this.noise.salt, XI, aI, AI) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(fI(aI, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(II, LI, eI) {
            return this.ids["Red Sand"]
          }
        }
        class KL extends xI {
          constructor(II, LI, eI, AI, aI, KI) {
            super(II, LI, eI, `${AI}ShatteredHighlands`, aI, KI), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = HI.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new XI.g([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${AI}HighlandsRidge1`), this.ridge2 = new XI.g([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${AI}HighlandsRidge2`), this.bumps = new XI.g([{
              amplitude: 6,
              frequency: .02
            }], `${AI}HighlandsBumps`)
          }
          getGroundHeight(II, LI) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(II, LI)) - Math.abs(this.ridge2.getOctaves(II, LI))) - 25 + this.bumps.getOctaves(II, LI)
          }
          soilTop(II, LI, eI) {
            const AI = this.noise.fine(II, eI);
            return LI > 58 ? AI > .35 ? this.ids.Gravel : AI < -.4 ? this.ids.Andesite : this.ids.Stone : LI > 36 ? AI > .25 ? this.ids.Gravel : AI < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : AI > .3 ? this.ids["Messy Dirt"] : AI < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(II, LI, eI, AI) {
            const XI = this.peakSeam(II, LI, eI);
            return 0 !== XI ? XI : LI > 50 ? this.ids.Stone : LI > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(II, LI, eI, AI) {
            return this.peakSeam(II, LI, eI)
          }
          peakSeam(II, LI, eI) {
            const AI = function(II, LI, eI, AI) {
              if (LI <= 40 || LI % 3 !== 0) return null;
              const XI = 2600822924 ^ AI,
                aI = fI(LI, 0, XI),
                KI = aI < .4 ? "Coal Ore" : aI < .7 ? "Iron Ore" : null;
              return null === KI || GI(II >> 2, LI, eI >> 2, XI) >= .25 ? null : GI(II, LI, eI, XI) < .65 ? KI : null
            }(II, LI, eI, this.noise.salt);
            return AI ? this.ids[AI] : 0
          }
        }
        class SL extends xI {
          constructor(II, LI, eI, aI, KI, SI) {
            super(II, LI, eI, `${aI}RuinFields`, KI, SI, AL(AI.l.HIGH, 2.25, LL)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = HI.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new XI.g([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${aI}RuinFieldsHeight`)
          }
          getGroundHeight(II, LI) {
            return -3 + this.height.getOctaves(II, LI)
          }
          soilTop(II, LI, eI) {
            const AI = fI(II, eI, 461845907 ^ this.noise.salt);
            return AI < .05 ? this.ids["Mossy Messy Stone"] : AI < .08 ? this.ids["Messy Stone"] : AI < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(II, eI) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class fL extends xI {
          constructor(II, LI, eI, AI, aI, KI) {
            super(II, LI, eI, `${AI}SaltFlats`, aI, KI), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = HI.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new XI.g([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${AI}SaltFlatsHeight`)
          }
          getGroundHeight(II, LI) {
            return -8 + this.height.getOctaves(II, LI)
          }
          soilTop(II, LI, eI) {
            const AI = this.noise.patch(II, eI);
            return AI > .5 ? this.ids.Sand : AI < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(II, LI, eI, AI) {
            return LI >= AI - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(II, LI, eI, AI) {
            return this.noise.sinkholes.wallBlock(II, LI, eI, AI)
          }
        }
        class GL extends xI {
          constructor(II, LI, eI, AI, aI, KI) {
            super(II, LI, eI, `${AI}SurvivorGrove`, aI, KI), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = HI.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new XI.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${AI}SurvivorGroveHeight`)
          }
          getGroundHeight(II, LI) {
            return -3 + this.height.getOctaves(II, LI)
          }
          soilTop(II, LI, eI) {
            return this.noise.fine(II, eI) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(II, LI, eI) {
            return this.ids.Dirt
          }
        }
        const uL = {
          buildBiomes: function(II) {
            let {
              jy: LI,
              blockMetadata: eI,
              worldGenerator: AI,
              seed: XI,
              biomeOpts: KI,
              biomeAt: SI
            } = II;
            const fI = [LI, eI, AI, XI, KI, new rI(XI, eI, SI)],
              GI = {
                dustFlats: new XL(...fI),
                scorchedMesa: new aL(...fI),
                shatteredHighlands: new KL(...fI),
                ruinFields: new SL(...fI),
                saltFlats: new fL(...fI),
                survivorGrove: new GL(...fI)
              },
              yI = (0, aI.m)(eI);
            return Object.keys(uI).map((II => ({
              biome: GI[II],
              frequency: uI[II],
              altBiome: null,
              ...yI
            })))
          }
        }
      },
      695: (II, LI, eI) => {
        eI.d(LI, {
          b: () => AI
        });
        class AI {
          constructor(II, LI) {
            this.keyToValueTable = II, this.valueToKeyTable = void 0;
            const eI = {};
            for (const AI in this.keyToValueTable) {
              const II = this.keyToValueTable[AI];
              if (void 0 !== eI[II]) throw new Error(`Duplicate value found in bi-directional table: ${String(II)}`);
              eI[II] = "string" === LI ? AI : Number(AI)
            }
            this.valueToKeyTable = eI
          }
          get(II) {
            return this.keyToValueTable[II]
          }
          reverseGet(II) {
            return this.valueToKeyTable[II]
          }
        }
      },
      66252: (II, LI, eI) => {
        eI.d(LI, {
          c: () => XI
        });
        var AI = eI(66259);
        class XI {
          constructor(II, LI, eI, XI) {
            let aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new AI.c,
              KI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              SI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              fI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = II, this.startOffset = LI, this.dimensions = eI, this.rleChunkStorage = XI, this.blockData = aI, this.pasteOffset = KI, this.lobbyCode = SI, this.disjoint = fI
          }
          getRLEChunk(II, LI, eI) {
            return this.rleChunkStorage.get(II, LI, eI)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const II = [0, 0, 0];
            for (const {
                x: LI,
                y: eI,
                z: AI
              }
              of this.rleChunkStorage) II[0] = LI, II[1] = eI, II[2] = AI, yield II
          }
        }
      },
      66259: (II, LI, eI) => {
        eI.d(LI, {
          c: () => AI
        });
        class AI {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(II, LI, eI, AI) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const XI = 1023 & II | (1023 & LI) << 10 | (1023 & eI) << 20;
            let aI = AI;
            if (fI(II) && fI(LI) && fI(eI) || (aI = new GI(II, LI, eI, AI), this.hasBoxes = !0), Math.abs(II) < 512 && Math.abs(LI) < 512 && Math.abs(eI) < 512) {
              const II = this.unbox(this.zeroStorage.get(XI));
              return this.zeroStorage.has(XI) || this.itemCount++, this.zeroStorage.set(XI, aI), II
            }
            const KI = II >> 10 & 1023 | (LI >> 10 & 1023) << 10 | (eI >> 10 & 1023) << 20;
            let SI = this.storage.get(KI);
            SI || (SI = new Map, this.storage.set(KI, SI));
            const uI = this.unbox(SI.get(XI));
            return SI.has(XI) || this.itemCount++, SI.set(XI, aI), uI
          }
          get(II, LI, eI) {
            var AI;
            const XI = 1023 & II | (1023 & LI) << 10 | (1023 & eI) << 20;
            if (Math.abs(II) < 512 && Math.abs(LI) < 512 && Math.abs(eI) < 512) return this.unbox(this.zeroStorage.get(XI));
            const aI = II >> 10 & 1023 | (LI >> 10 & 1023) << 10 | (eI >> 10 & 1023) << 20;
            return this.unbox(null === (AI = this.storage.get(aI)) || void 0 === AI ? void 0 : AI.get(XI))
          }
          remove(II, LI, eI) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const AI = 1023 & II | (1023 & LI) << 10 | (1023 & eI) << 20;
            if (Math.abs(II) < 512 && Math.abs(LI) < 512 && Math.abs(eI) < 512) return void(this.zeroStorage.delete(AI) && this.itemCount--);
            const XI = II >> 10 & 1023 | (LI >> 10 & 1023) << 10 | (eI >> 10 & 1023) << 20,
              aI = this.storage.get(XI);
            aI && aI.delete(AI) && this.itemCount--
          }
          removeBy(II) {
            for (const {
                x: LI,
                y: eI,
                z: AI,
                val: XI
              }
              of this.iterate(!0)) {
              II(LI, eI, AI, XI) && this.remove(LI, eI, AI)
            }
          }
          unbox(II) {
            return this.hasBoxes && yI(II) ? II.val : II
          }* iterate(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HI;
            const eI = this.mutationCount;
            for (const AI of LI(this.zeroStorage)) {
              if (!this.zeroStorage.has(AI)) continue;
              const LI = this.zeroStorage.get(AI);
              if (this.hasBoxes && yI(LI) ? yield {
                  x: LI.x,
                  y: LI.y,
                  z: LI.z,
                  val: LI.val
                } : yield {
                  x: XI(AI),
                  y: aI(AI),
                  z: KI(AI),
                  val: LI
                }, !II && eI !== this.mutationCount) throw new vI
            }
            for (const AI of LI(this.storage)) {
              const XI = this.storage.get(AI);
              if (XI)
                for (const aI of LI(XI)) {
                  if (!XI.has(aI)) continue;
                  const LI = XI.get(aI);
                  if (this.hasBoxes && yI(LI) ? yield {
                      x: LI.x,
                      y: LI.y,
                      z: LI.z,
                      val: LI.val
                    } : yield {
                      x: SI(AI, aI, 0),
                      y: SI(AI, aI, 10),
                      z: SI(AI, aI, 20),
                      val: LI
                    }, !II && eI !== this.mutationCount) throw new vI
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, TI)
          }
          forEachUnordered(II) {
            this.zeroStorage.forEach(((LI, eI) => {
              this.hasBoxes && yI(LI) ? II(LI.x, LI.y, LI.z, LI.val) : II(XI(eI), aI(eI), KI(eI), LI)
            })), this.storage.forEach(((LI, eI) => {
              LI.forEach(((LI, AI) => {
                this.hasBoxes && yI(LI) ? II(LI.x, LI.y, LI.z, LI.val) : II(SI(eI, AI, 0), SI(eI, AI, 10), SI(eI, AI, 20), LI)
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
            let II = 0;
            for (const LI of this.storage.values()) II += LI.size;
            return II += this.zeroStorage.size, II
          }
        }

        function XI(II) {
          return II << 22 >> 22
        }

        function aI(II) {
          return II << 12 >> 22
        }

        function KI(II) {
          return II << 2 >> 22
        }

        function SI(II, LI, eI) {
          return ((II >> eI & 1023) << 10 | LI >> eI & 1023) << 12 >> 12
        }

        function fI(II) {
          return II << 12 >> 12 === II && (0 !== II || 1 / II > 0)
        }
        class GI {
          constructor(II, LI, eI, AI) {
            this.x = II, this.y = LI, this.z = eI, this.val = AI, uI.add(this)
          }
        }
        const uI = new WeakSet;

        function yI(II) {
          return "object" === typeof II && null !== II && uI.has(II)
        }

        function TI(II) {
          return Array.from(II.keys())
        }

        function HI(II) {
          return Array.from(II.keys()).sort(((II, LI) => II - LI))
        }
        class vI extends Error {
          constructor() {
            super(`${AI.name} has been mutated during iteration`)
          }
        }
      },
      66326: (II, LI, eI) => {
        eI.d(LI, {
          b: () => AI,
          d: () => KI
        });
        class AI {
          constructor(II, LI, eI) {
            var AI;
            this.name = II, this.max = LI, this.sZ = eI, this.head = new SI(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const XI = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), eI);
            null === (AI = XI.unref) || void 0 === AI || AI.call(XI)
          }
          setMax(II) {
            for (this.max = II; this.size > II;) this.drop(this.head.prev)
          }
          partition() {
            return new XI(this)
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
          recordLookup(II) {
            if (void 0 !== II) return this.hits++, II.epoch = this.epoch, this.head.next !== II && (fI(II), this.linkFirst(II)), II.value;
            this.misses++
          }
          add(II) {
            this.dropIdleEntriesIfDue(Date.now()), II.epoch = this.epoch, this.linkFirst(II), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(II, LI) {
            fI(II), this.size--, this.add(LI)
          }
          dropIdleEntriesIfDue(II) {
            II - this.epochStartMs >= this.sZ && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = II)
          }
          dropEntriesIdleSince(II) {
            for (; this.size > 0 && this.head.prev.epoch < II;) this.drop(this.head.prev)
          }
          drop(II) {
            fI(II), II.entries.delete(II.key), this.size--
          }
          linkFirst(II) {
            const LI = this.head.next;
            II.prev = this.head, II.next = LI, LI.prev = II, this.head.next = II
          }
        }
        class XI {
          constructor(II) {
            this.partitioner = II, this.entries = new Map
          }
          get(II, LI) {
            return this.partitioner.recordLookup(this.entries.get(KI(II, LI)))
          }
          set(II, LI, eI) {
            const AI = KI(II, LI),
              XI = new SI(AI, eI, this.entries),
              aI = this.entries.get(AI);
            this.entries.set(AI, XI), void 0 === aI ? this.partitioner.add(XI) : this.partitioner.replace(aI, XI)
          }
        }
        const aI = 2 ** 25;

        function KI(II, LI) {
          return II > -aI && II < aI && LI > -aI && LI < aI ? II * (2 * aI) + LI : `${II}|${LI}`
        }
        class SI {
          constructor(II, LI, eI) {
            this.key = II, this.value = LI, this.entries = eI, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function fI(II) {
          II.prev.next = II.next, II.next.prev = II.prev
        }
      },
      66262: (II, LI, eI) => {
        function AI(II) {
          const LI = atob(II),
            eI = new Uint8Array(LI.length);
          for (let AI = 0; AI < LI.length; AI++) eI[AI] = LI.charCodeAt(AI);
          return eI
        }
        eI.d(LI, {
          c: () => AI
        })
      },
      66270: (II, LI, eI) => {
        eI.d(LI, {
          c: () => EI,
          g: () => UI,
          k: () => FI,
          l: () => RI,
          o: () => qI,
          p: () => kI,
          q: () => lI,
          s: () => QI,
          v: () => bI,
          y: () => PI,
          z: () => xI,
          D: () => nI,
          F: () => ZI,
          G: () => DI,
          H: () => VI,
          I: () => YI,
          K: () => MI,
          O: () => iI,
          S: () => OI,
          V: () => tI,
          W: () => gI,
          Z: () => rI,
          bb: () => jI,
          eb: () => NI,
          ib: () => WI
        });
        var AI = eI(66221),
          XI = eI(725),
          aI = eI(66278),
          KI = eI(66240),
          SI = eI(66252),
          fI = eI(66259),
          GI = eI(66262);

        function uI(II, LI, eI) {
          const AI = new fI.c;
          for (const aI of eI) {
            const II = AI.get(aI.chunkX, aI.chunkY, aI.chunkZ);
            if (!(0, XI.G)(II)) throw new Error(`Duplicate chunk at ${aI.chunkX}, ${aI.chunkY}, ${aI.chunkZ}`);
            AI.set(aI.chunkX, aI.chunkY, aI.chunkZ, aI.rle)
          }
          return new SI.c(II, {
            x: 0,
            y: 0,
            z: 0
          }, LI, AI)
        }
        const yI = {
          treeJungleLarge1: uI("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }]),
          treeJungleLarge2: uI("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }]),
          treeMapleLarge1: uI("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          treeMapleLarge2: uI("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }]),
          treePalmLarge1: uI("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: uI("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: uI("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: uI("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: uI("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }]),
          treeSpectralLarge2: uI("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }])
        };

        function TI(II, LI, eI) {
          const AI = new fI.c;
          for (const aI of eI) {
            const II = AI.get(aI.chunkX, aI.chunkY, aI.chunkZ);
            if (!(0, XI.G)(II)) throw new Error(`Duplicate chunk at ${aI.chunkX}, ${aI.chunkY}, ${aI.chunkZ}`);
            AI.set(aI.chunkX, aI.chunkY, aI.chunkZ, aI.rle)
          }
          return new SI.c(II, {
            x: 0,
            y: 0,
            z: 0
          }, LI, AI)
        }
        const HI = {
          rockJungleLarge1: TI("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          rockJungleLarge2: TI("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          rockJungleLarge3: TI("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          rockJungleLarge4: TI("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          rockJungleLarge5: TI("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }]),
          rockJungleLarge6: TI("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          rockSnowLarge1: TI("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }]),
          rockSnowLarge2: TI("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gAgAARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAdUMHwABHR8AAd0M3wUAAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAdUMARweAAIdHgAB3QwBHR8AAd0M/gQAAxwB3QwcAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHR4AAh0eAALdDP4EAAMcAd0MHAADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AAR0fAAEdHwAB3QyfBQACHAEdHQACHAEdHQABHAEdAd0MHQABHAHVDB4AAR0B3QweAAHVDB8AAd0Mvx4AAd0M/wcAAd0M/xcAAd0MAfoJA90M+wcABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdAhwdAAMdHQAB3QwCHR4AAt0MnAUABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAHVDBsAAd0MAhwB1QwB3QwcAAIcAR0dAAIcAd0MHQACHB4AAdUMARweAAEdAdUMHgAB3QwB1QwfAAHdDN0CAAYcGgAGHBoABhwaAAYcGgAGHBoABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAHVDAIcHQABHQEcAR0dAAHdDAHVDAEdHgAB1QwB3QweAAHdDJ0BAAYcGgAGHBoABhwaAAYcGgAGHBoABhwaAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MARwBLQEcHQABHAEtARwdAAEcAS0BHB0AAR0CHB0AAh0BHB0AAd0MAR0BHB4AAd0MAR0fAAEdHwAB+gk8AAYcGgAGHBoABhwaAAYcGgAGHBoABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAFHBsABRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAQcHAABHQMcHAABHQMcHAAB3QwDHB0AAxwdAAHVDAEcAR0dAAHVDAEcAR0dAAHdDAEdAd0MHgAB1QwfAAHdDJ0BAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABBwBHRsABBwBHRsABBwB3QwbAAEdAxwcAAHVDAMcHAAB3QwDHB0AAR0BHAEdHQAB1QwBHAEdHQAB+gkBHQHdDB4AAR0fAAHdDL0CAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QQAA90M/gcAAt0M/QcAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0M/QUABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAdUMAxwBHRsAAd0MAxwB3QwcAAIcAdUMHQACHAEdHQABHQEcAd0MHQACHR4AAd0MAR0fAAHdDP0EAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwBHRsAAd0MAhwBHQHdDBwAAhwBHR0AAR0BHAHdDB0AAdUMARweAAHdDAHVDB8AAR0fAAH6Cb0EAAUcGwAFHBsABRwbAAUcGwABHQMcAR0bAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDN0EAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQEcAdUMHQAB3QwBHQHdDB4AAR0fAAH6Cf0FAATdDPwHAAIcAd0MHQABHQHVDB4AAR0B1QweAALdDJ4HAAMcAd0MHAACHAEdHQACHAEdHQACHAHdDB0AAhweAAIdHgACHR4AAt0MngYAAxwB3QwcAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAh0eAAHVDAEdHgAC3Qy+BQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }]),
          rockSnowLarge3: TI("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }])
        };

        function vI(II, LI, eI) {
          const AI = new fI.c;
          for (const aI of eI) {
            const II = AI.get(aI.chunkX, aI.chunkY, aI.chunkZ);
            if (!(0, XI.G)(II)) throw new Error(`Duplicate chunk at ${aI.chunkX}, ${aI.chunkY}, ${aI.chunkZ}`);
            AI.set(aI.chunkX, aI.chunkY, aI.chunkZ, aI.rle)
          }
          return new SI.c(II, {
            x: 0,
            y: 0,
            z: 0
          }, LI, AI)
        }
        const cI = {
          ruinSnowLarge1: vI("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }]),
          ruinSnowLarge2: vI("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }]),
          ruinSnowMedium1: vI("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("AQAB3QwGHQHdDAEdAdUMAx0B3QwBAAXdDAMdBd0MBQAB3QwEHQHdDAEAAd0MAtUMAR0B3QwHAAHdDAEdAd0MCwAB3QwBHQHVDAH6CQMAAR0B+gkB3QwJAAHdDA0AAfoJAd0MBAAB+gmWBwAB3QwBHQHVDAEdBRwBHQHVDAQdAdUMBB0FHAHdDAH6CQHdDAUAAh0C1QwFHQHVDAMdA9UMCB0IAAHVDAEdAdUMAh0B1QwKHQPdDAHVDAIdAdUMAR0IAAEdAdUMAR0B1QwHHQLdDAL6CQHdDAMABN0MAfoJCAAL3QwB3wwXAAHQBQEAAd8MAdAFAgAB0AXUBgAB3QwBHRkcAt0MBAAB+gkB1QwCHQQcAR0IHAMdBBwB1QwBHQcABR0B1QwJHQLVDAIdAtUMBB0HAAHdDAEdAdUMAR0B1QwGHQHVDAQdA90MAR0C1QwBHQLdDAcAAd8MAt0MAYwFAt0MAYwFAt0MAYwFA90MAdUMBt0MAdUMAt0MCgAB3wwBzwUBjAUBzQUBzwUBjAUBzQUBzwUBjAUBzQUBAAHdDAEdAt0MAwAB3QwB1QwNAAHVBQQAAdMFAQAB0QUDAAEaAd0MBQABGhgAARoGAAEaFwABHQEaBgABGgEdFgAHHQLVDAEdGgAD3QwBAAHdDKkFAAEdAdUMGRwB1QwB3QwDAAHdDAIdDxwBHQccAR0B3QwFAAQdAdUMAh0B1QwEHQPVDAQdAdUMAx0B1QwBHQHVDAYAAt0MAdUMBx0B1QwDHQHVDAIdAtUMAR0B1QwEHQHdDAgAAt0MAc0BAt0MAYwFAt0MAYwFAt0MAx0B1QwGHQLdDAoAAc8FAYwFAc0FAc8FAYwFAc0FAc8FAYwFAc0FAd8MARwBHQHVDAYdARwMAAHVBQQAAdMFAQAB0QUCAAEaARwF/QcCHAEaFgABGggcARoWAAEaCBwBGhYAAh0CHAEdAxwB1QwBHRYAAR0I4AwBHRcAAd0MkAUAAh0ZHAEdAd0MAwAB3QwBHQHVDA8cAR0HHAIdBAAB3wwB1QwHHQHVDAgdAdUMBR0C1QwBHQH6CQUAAt0MAh0B1QwHHQLVDAMdAtUMAx0C1QwBHQHdDAcAAd8MC90MAh0B1QwIHQHdDAsAAc4FAgABzgUCAAHOBQoAAf4HAdcDAR0fAAEcHwABHBkAAdUMBAABHRYAARwBHQIAAR0CAAEdARwXAAIdAgABHQIAAtUMAR0WAAEdCOAMAdUMFwAC3QzvBAACHRkcAdUMAd0MAwAB+gkBHRkcAR0FAAIdAdUMAR0B1QwIHQL6CQIdAdUMBR0B1QwCHQHdDAUABh0B1QwBHQHVDAQdAgABHQHVDAUdAdUMAx0GAA3dDAWUCATQBQEAAR0C3QwHAAHfDAoAAd8MCQAB/QcBHQHdDA4AAf8HDwAB/gcB3QweAAEcHgABHBYAAeAMAR0CAAEdAgABHQEcGAABHAIAAdUMAgAB1QwBHBcAAtUMAgABHQIAAx0WAAHVDAjgDAEdFwAD3QwCAAHdDAEAAd0MyQQAAdUMAR0ZHAEdAd0MAwAB+gkBHRkcAR0FAAcdAdUMAR0B1QwDHQL6CQMdAdUMBx0B3QwFAAHdDAHVDAQdAdUMAh0B1QwDHQIAAh0B1QwEHQHWAwEdAdUMAR0GAAHfDAzdDASUCAHPBQEDAS8BzgEBAwHNBQEdAd0MAfoJCgAB3wwCAAEjAQAB3wwIAATRBQEAAR0B3QwNAAH+BwHRDAH8Bw4AAf4HHgAB3gwBHB4AARwWAAHgDAgAARwXAAEcAgAB1QwCAAIdAdUMFwABHAIAAR0CAAMdFgABHQHVDAEcAh0CHAMdFgABHQjgDAHVDBUAAR0B1QwBHQEABB0BAAMdFAAB1QwDAAEdAgAB1QwDAAHVDIcEAAIdGRwBHQHdDAMAAfoJAR0ZHAEdBQACHQHVDAcdAdUMAR0B1QwC+gkDHQHVDAEdAdUMAR0B1QwDHQH6CQUAAt0MCx0CAAsdCAAL3QwFlAgEzgUBAAEdAt0MDgAB3wwNAAH/BwEdDwAB/QcPAAH+Bx8AARweAAEcFgAB4AwB1QwCAAEdAgABHQEcGAABHAIAAR0CAAHVDAEcFwABHQHVDAIAAR0CAAMdFgABHQjgDAEdGAAB3QwBAAPdDAEAAd0MyQQAAh0ZHAEdAd0MAwAB3QwCHQ8cAR0HHAIdBQAEHQHVDAMdAdUMBh0B1QwEHQHVDAQdAdUMAfoJBQAC3QwB1QwHHQHVDAEdAdUMAR0B1QwKHQHdDAYAAd8MAQAL3QwJHQHVDAEdAd0MCQAB3wwBAAHQBQIAAdAFAgAB0AUKAAH+BwHXAwEdHwABHB8AARwWAAEdAgABHQQAAdUMFgABHAEdAgABHQIAAR0BHBcAAh0CAAHVDAIAAx0WAAEdCOAMAR0YAAHdDAUAAd0M6QQAAh0ZHAEdAd0MAwAB3QwC1QwPHAHVDAccAR0B1QwFAAYdAtUMDh0B1QwDHQHdDAUAAfoJAd0MAR0B1QwCHQHVDAEdAtUMAR0B1QwIHQPVDAIdAd0MCAAC3QwBjAUC3QwBjAUC3QwBjAUC3QwBHQHVDAIdAdUMBR0C3QwKAAHPBQGMBQHNBQHPBQGMBQHNBQHPBQGMBQHNBQHfDAEcAx0C1QwCHQHVDAEaAd0MDQAB0wUBAAHRBQEAAdUFAwABGgEcBf8HAhwBGgHdDBUAARoIHAEaFgABGggcARoWAAIdAdUMAR0B1QwDHAHVDAEdFgABHQjgDAEdFwAB3QwDAAHdDAEAAd0MigUAAd0MAdUMGRwBHQHdDAQAAd0MAh0EHAHVDAEdCBwB1QwBHQQcBB0GAAUdAdUMBB0C1QwBHQHVDAsdAd0MBgAC3QwPHQHdDAMdAdUMAt0MAfoJCQAB3QwBjAUC3QwBjAUC3QwBjAUD3QwBHQbdDAEdAt0MCwABzwUBjAUBzQUBzwUBjAUBzQUBzwUBjAUBzQUBAAHdDAEdAwAD3QwBHQLdDA0AAdMFAQAB0QUBAAHVBQQAARoGAAEaGAABGgYAARoXAAEdARoGAAEaAdUMFgADHQHVDAEdAdUMBB0cAAPdDKoFAAIdDxwBHQccAR0B1QwB3QwEAAHdDAEdAdUMAh0B1QwDHQgcBB0B1QwCHQHVDAEdAd0MBQAB3wwB3QwEHQHVDAodAd0MAR0B1QwBHQHVDAMdAd0MCAAB+gkCHQLVDAEdAtUMBx0BAAbdDAH6CQoADt0MEwABzgUCAAHOBQHfDAEAAc4FAQAB3wzUBgACHQHVDAMdAdUMEh0C3QwFAALdDAIdB90MAR0B3QwCHQHVDAEdAd0MAdUMAR0B+gkE3QwJAALdDAcAAd0MAQAB3QwCHQHdDAEAAt0MGgAB3QwB+gmOnwEA")
          }]),
          ruinSnowMedium2: vI("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("CwABHB8AASMfAAEdHwABGh8AARoZAAEaBQABGhkAAYEBBQABgQG8AQABgQEfAAGBAdkEAAHdDAMAARwBIgUcAd0MHAABHQEaAR0eAAEaAYEBGwADgQEBGgGBARoAAdUMAd4MAh0BGgGBARYAAoEBBxoCgQEVAAKBAQHgDAWBAQHgDAKBARYAAoEBAgABgQECAAKBARgAAoEBAQABgQEBAAKBAQHdDBkABYEBHAADgQEeAAGBAR8AAYEB+QQAAd0MAxwDIgUcAd0MFwABHQMAAR0BgQEBGgHVDB0AAYEBARoBHR0AAYEBAhoVAAEaBwABgQECGhUAAxoCgQEBGgKBAQMaFQAEgQEDAASBARYAAeAMA4EBAQADgQEB4AwYAAHgDAWBAQHgDBoAAeAMA4EBAeAMGwAB3QwB4AwBgQEB4AweAAHgDJkFAALdDAEcBSIDHAHdDBYAAh0FAAHVDAEdFwABHQcAAR0XAAH8BwcAAf4HFwABgQEHAAGBARcAARoDgQEBGgOBAQEaFgABgQEJAAGBARYAAeAMBwAB4AwYAAHgDAUAAeAMGgAB4AwDAAHgDBsAAd0MAeAMAQAB4AweAAHgDJkFAALdDAEcBCIEHALdDBQAAd0MAh0FAAEdAdUMFwABHQcAAR0XAAH8BwcAAf4HFwABgQEHAAGBARcAARoDgQEBGgOBAQEaFgABgQEIAAHOAQGBARUAAd0MAeAMBwAB4AwB3QwXAAHgDAUAAeAMGgAB4AwDAAHgDBwAAeAMAQAB4AweAAHgDJkFAALdDAIcASIGHALdDBQAAd0MAR0B1QwFAAIdAd0MFQAB3QwBHQcAAdUMFwAB/AcHAAH+BxcAAYEBBwABgQEXAAEaA4EBARoDgQEBGhYAAYEBCQABgQEVAAHdDAHgDAcAAeAMAd0MFgAB3QwB4AwFAAHgDBoAAeAMAwAB4AwB3QwbAAHgDAEAAeAMHgAB4AwfAAGBAR8AAYEBHwABgQG5BAAB3QwEHAEiAxwBIgIcAt0MEwAB1QwBGgEdBQAB1QwBGgEdAd0MFAABgQEBGgHVDAUAAR0BGgGBARUAAYEBARoBgQEFAAGBAQEaAYEBFQABgQEBGgGBAQUAAYEBARoBgQEUAAGBAQsaAYEBEwAEgQEFAASBARQABIEBAwAEgQEWAASBAQEABIEBGAAHgQEaAAWBARwAA4EBHgABgQEfAAGBAdgEAAHdDAQcASIDHAMiAhwB3QwSAAEdAhoHAAIaAR0TAAEdAhoHAAIaAR0TAAMaBwADGhMAAxoHAAMaEwADGgcAAxoTAAGBAQHgDAEaBwAC4AwBgQEUAAHgDAEaBwAC4AwVAAHdDALgDAUAAuAMGAAC4AwDAALgDBoAAuAMAQAC4AwbAAHdDAPgDB4AAeAM+AQAAt0MAxwBvQcCHAIiARwCIgPdDBIAAh0HAAEdAdUMFQABHQkAAR0VAAH8BwkAAf4HFQABgQEJAAGBARUAARoJAAEaFAABgQEKAAKBARMAAd0MAeAMCQAB4AwWAAHgDAcAAeAMGAAB4AwFAAHgDBoAAeAMAwAB4AwB3QwaAAHdDAHgDAEAAeAMHgAB4Az4BAAC3QwCHAEiARwBAAIcAyIBHAPdDBEAAd0MAh0HAAHVDAEdFQABHQkAAR0VAAH8BwkAAf4HFQABgQEJAAGBARUAARoJAAEaFAABgQEKAAKBARMAAd0MAeAMCQAB4AwVAAHdDAHgDAcAAeAMGAAB4AwFAAHgDBoAAeAMAwAB4AwB3QwbAAHgDAEAAeAMHgAB4AwfAAGBAT8AAYEBlwQAA90MARwDIgIcASIBowEBIgIcAt0MEAAD3QwC1QwHAAEdAdUMAd0MEwAB3QwBHQkAAdUMFQAB/AcJAAH+BxUAAYEBCQABgQETAAGBAQEAARoJAAEaAQABgQERAAKBAQoAA4EBEgABgQEB4AwJAAHgDAGBARQAAYEBAeAMBwAB4AwBgQEWAAGBAQHgDAUAAeAMAYEBGAABgQEB4AwDAAHgDAGBARoAAYEBAeAMAQAB4AwBgQEcAAGBAQHgDAGBAR4AAYEBHwABgQEfAAGBAZcEAAHdDAIcAiIBHAUiBRwB3QwPAAHdDAEdAtUMARoBIwUAASMBGgIdAdUMEQADHQEaAYEBBQABgQEBGgMdEQABGgGBAQEdARoBhgEFAAGGAQEaAR0BgQEBGhEAARoBgQEBHQEaAYUCBQABhwIBGgEdAYEBARoRAAIaAYEBARoBgQEFAAGBAQEaAoEBARoRAAGBAQHgDAGBAQEaAoEBAwACgQEBGgGBAQHgDAGBARIAAeAMAYEBARoDgQEBAAOBAQEaAYEBAeAMAd0MEwAB4AwBGgeBAQEaAeAMFgAB4AwDgQEB3gwDgQEB4AwYAAHgDAWBAQHgDBoAAeAMA4EBAeAMHAAD4AweAAGBAR8AAYEBtwQAAt0MAhwCIgEAASIBHAMiAxwC3QwQAAHdDAIdCQACHQHdDBIAAR0LAAHVDAHdDBIAAfwHCwAB/gcTAAGBAQsAAYEBEwABGgEUCQABFAEaEgACgQEBAAH8BwcAAf4HAQACgQESAAHgDAEUCQABFAHgDAHdDBMAAeAMCQAB4AwWAAHgDAcAAeAMGAAB4AwFAAHgDAHdDBkAAeAMAwAB4AwcAAPgDB4AAYEB2AQAAd0MAxwBIgIcAyIBAAMcAt0MEQACHQkAAh0B3QwSAAEdCwABHRMAAfwHCwAB/gcTAAGBAQsAAYEBEwABGgEUCQABFAEaEgACgQEBzAEB/AcHAAH+BwEAAoEBEgAB4AwBFAkAARQB4AwUAAHgDAkAAeAMFgAB4AwHAAHgDBgAAeAMBQAB4AwB3QwZAAHgDAMAAeAMHAAD4AwB3Qw9AAGBAbgEAAHdDAIcASICHAMiAQACIgIcAt0MEQACHQkAAh0TAAEdBQAB/wcFAAEdEwAB/AcLAAH+BxMAAYEBCwABgQETAAEaARQJAAEUARoSAAKBAQEAAfwHBwAB/gcBAAKBARIAAeAMARQJAAEUAeAMFAAB4AwJAAHgDBYAAeAMBwAB4AwXAAHdDAHgDAUAAeAMAd0MGQAB4AwDAAHgDBwAAeAMAQAB4AweAAGBAdgEAAHdDAEcAyICHAHWAwUiARwB3QwSAAIdBAABIwQAAh0TAAEdBAAB/gcB0QwB/AcEAAEdEwAB/AcLAAH+BxMAAYEBCwABgQETAAEaARQJAAEUARoSAAKBAQEAAfwHBwAB/gcBAAKBARIAAeAMARQJAAEUAeAMFAAB4AwJAAHgDBYAAeAMBwAB4AwXAAHdDAHgDAUAAeAMGgAB4AwDAAHgDBwAAeAMAQAB4AwB3Qw9AAGBAbgEAAHdDAUiAhwCIgEcASICHALdDBEAAh0JAAIdEwAB1QwFAAH9BwUAAR0TAAH8BwsAAf4HEwABgQELAAGBARMAARoBFAkAARQBGhIAAoEBAQAB/AcHAAH+BwEAAoEBEQAB3QwB4AwBFAkAARQB4AwB3QwTAAHgDAkAAeAMFgAB4AwHAAHgDBgAAeAMBQAB4AwaAAHgDAMAAeAMHAAB4AwBAAHgDB4AAYEB2AQAAd0MARwBIgEcASICHAQiAxwC3QwRAAIdCQACHQHdDBIAAR0LAAEdEwAB/AcLAAH+BxMAAYEBCwABgQETAAEaARQJAAEUARoSAAKBAQEAAfwHBwAB/gcBzgECgQERAAHdDAHgDAEUCQABFAHgDAHdDBIAAd0MAeAMCQAB4AwWAAHgDAcAAeAMFwAB3QwB4AwFAAHgDBoAAeAMAwAB4AwcAAPgDD4AAYEBtwQAAt0MAhwBIgIcBCIEHAHdDBEAAd0MAdUMAR0B3QwIAAIdAd0MEgABHQHdDAoAAR0B3QwSAAH8BwsAAf4HEwABgQELAAGBARMAARoBFAkAARQBGhIAAoEBAQAB/AcHAAH+BwEAAoEBEQAB3QwB4AwBFAkAARQB4AwB3QwTAAHgDAkAAeAMFgAB4AwHAAHgDBgAAeAMBQAB4AwB3QwdAAHgDB4AAeAM9gQAAd0MBhwEIgUcAd0MEAABHQHVDAEdARoBIwUAASMBGgMdEQACHQHVDAEaAYEBBQABgQEBGgIdAdUMEQABGgGBAQEdARoBhgEFAAGGAQEaAR0BgQEBGhEAARoBgQEBHQEaAYUCBQABhwIBGgHVDAGBAQEaEQACGgGBAQEaAYEBBQABgQEBGgGBAQIaEQABgQEB4AwBgQEBGgKBAQMAAoEBARoBgQEB4AwBgQESAALgDAEaA4EBAQADgQEBGgGBAQHgDAHdDBIAAd0MAeAMARoHgQEBGgHgDAHdDBUAAeAMAQACgQEB3gwDgQEB4AwaAAOBAQIAAd0MGwABgQGYBQAC3QwDHAEiARwBIgG9BwQcAt0MEwACHQHdDAUAAd0MAh0B3QwUAAHVDALdDAYAAd0MAR0VAAH8BwHdDAgAAf4HFQABgQEJAAGBARMAAYEBAQABGgkAARoBAAGBAREAA4EBCQADgQESAAGBAQHgDAkAAeAMAYEBFAABgQEB4AwHAAHgDAGBAR4AAYEB1AUAAt0MAhwBIgGjAQIiAhwBIgIcAd0MFAACHQHdDAYAAh0VAAHVDAHdDAcAAd0MAdUMFQAB/AcB3QwIAAH+BxUAAYEBCQABgQEVAAEaCQABGhQAAoEBCQACgQETAAHdDAHgDAkAAeAMFgAB4AwHAAHgDAHdDPMFAALdDAMcAiICHAMiARwB3QwUAAIdBwAB1QwBHQHdDBQAAR0B3QwIAAEdFQAB/AcJAAH+BxUAAYEBCQABgQEVAAEaCQABGhQAAoEBCQACgQETAAHdDAHgDAkAAeAMFgAB4AwHAAHgDAHdDPMFAAHdDAMcASIBHAEiAxwBIgMcAd0MEgABHQIaAd0MBgACGgEdEwAB1QwCGgcAAhoBHRMAAxoHAAMaEwADGgcAAxoTAAMaBwADGhMAAYEBAeAMARoHAAEaAeAMAYEBFAAB4AwBGgcAARoB4AwB3QwVAAHgDAcAAeAMHgAB4AzWBQAB3QwBHAUiBRwC3QwTAAEdARoBHQUAAdUMARoBHQHdDBQAAYEBARoBHQUAAR0BGgGBAQHdDBQAAYEBARoBgQEFAAGBAQEaAYEBFQABgQEBGgGBAQUAAYEBARoBgQEUAAGBAQMaBRQDGgGBARMABIEBBQAEgQEUAASBAQMABIEBAd0MFQAEgQEBAASBARgAB4EBGgAFgQEcAAOBAR4AAYEBHwABgQHZBAAC3QwBHAMiARwBAAEiAhwC3QwUAAHdDAIdBQACHQHdDBYAAR0HAAEdAd0MFgAB/AcHAAH+BxcAAYEBBwABgQEXAAEaA4EBARQaAAKBAR4AAd0MAeAMHwAB3QwB4AwFAAHgDBoAAeAMAwAB4AwcAAHgDAEAAeAMHgAB4AwfAAGBAR8AAYEBHwABgQG5BAAC3QwCHAEiAhwBIgEcASIBHALdDBQAAd0MAh0FAAHVDAEdFwABHQcAAdUMFwAB/AcHAAH+BxcAAYEBHwABGgOBAQEUGgACgQEeAAHdDAHgDB8AAd0MAeAMIAAB4AwgAAHgDCAAAeAMmQUAAt0MBBwDIgEcASIB3QwVAAHdDAIdBQABHQHVDBYAAd0MAR0fAAH8Bx8AAYEBHwABGgOBAQEUGgACgQEeAAHdDAHgDCAAAeAMIAAB4AwgAAHgDCAAAeAMmQUAAd0MCBwBIgIcAd0MFAAB1QwBGgGBAQHVDAMAAR0BgQEBGhYAAR0BGgGBAQUAAYEBFwACGgGBAQUAAYEBFwACGgGBAR0AAxoCgQEbAAGBAQHgDAKBARwAAd0MAuAMAoEBHQAB4AwDgQEdAAHgDAGBAR8AAeAMIAAB4AyZBQAC3QwGHAEiAhwC3QwUAAHdDAEdARoBHQMAAR0BGgEdFgAB3QwBgQEBGgUAARoXAAHdDAGBAQEaBYEBARoYAAGBAQEaAdUMAR0B3gwaAAKBAQMaGwACgQEB4AwCgQEbAAHdDAKBAR8AAoEBAQABgQEdAAKBAR8AAYEBIAABgQEfAAGBAfoEAALdDAEcAwAC3QwBHALdDBYAAd0MASMFAAEjAd0MGAABHQUAAR0ZAAEaBQABGhkAARofAAEaHwABgQHCAQABgQEfAAGBAdsEAALdDAQAA90M8wcA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }]),
          ruinSnowSmall1: vI("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: vI("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: vI("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: vI("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: vI("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }]),
          ruinStoneLarge2: vI("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("lwgAAQIBAAQCGgABIwWzBwEjGQABIwGzBwEcAR0CswcBIxkAASMBhwEBswcBhwEBHQEcASMZAAEjAR0BhwEB5AcCHQEjGQABIwGBAQEdAeQHAbMHAYcBASMZAAEjAYEBAbMHAYEBAhwBIxkAASMCgQEBhwEBHAGHAQEjGQABIwKBAQGzBwGHAQEcASMZAAEjA4EBAYcBARwBIxkAASMDgQEChwEBIxkAASMBgQEBiAECgQEBhwEBIxkAASMBiAEBgQEB5AcCgQEBIxkAASMCgQEB5AcBiAEBgQEBIxkAASMFgQEBIxkAASMFgQEBIxkAASMCgQEBiAEBgQEBiAEBIxkAASMCgQEBhwECgQEBIxkAASMBhwECiAECgQEBIxkAASMDgQEBiAEBgQEBIxkAASMBgQEBiAEB5AcBiAEBAAEjGQABIwGBAQGHAQHkBwGIARsAASMBiAEBhwEBiAEcAAEjAYEBAYgBHgABgQEBhwH9AQAEAgEAAQINAAETBQABEwQAAt4BArMHAoEBA7MHCwABZAETBQABEwHeAQIAA94BAbMHBQABswcIAAFkAgABZAETBQABEwHeAQEABN4BAYcBAhgDEgEcDAABZAETAwABEwEAAd4BAQAE3gEBHAUAAYcBBwABZAYAARMBAAETBAAE3gEBhwEFAAEcBwABZAcAARMFAATeAQGHAQUAARwVAATeAQGHAQEAAxIBAAGHARcAAt4BAYcBBQABHBcAAt4BAYcBBQABHBgAAd4BBgABhwEZAAGHAQIYAxIBhwEZAAGHAQUAAYEBGQABhwEFAAGBARkAAYcBBQABgQEZAAGHAQEAARgCEgEAAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGBAQUAAYEBGQABgQECGAMSAYgBGQABgQECAAGIAQIAAYcBGQABgQEFAAGBARkAAYcBBQABiAEZAAGHAQUAAYEBiQIAAwIBAAMCAQACAgEABAICAAYCBgABIwWzBwEjBbMHASMBhwEGswcEgQEBiAEBswcFAAHdAQEjArMHARwBswcBhwEBIwHkBwIAAd4BAeQHASMBHAGHAQGzBwKHAQGzBwGHAQESBAABswcFAAHdAQEjAbMHARwChwEBHAEjAuQHAQAB3gEB5AcBIwOHAQEcAYcBARwBhwEBAAMSAQABswcFAAHdAQEjAQAEhwEBIwGHAQHkBwEAAd4BARwBIwGBAQEcBYcBBAABGAGHAQYAASMCAAGHAQGIAQGBAQEjAoEBAeQHAd4BAYEBASMBAAGBAQOHAQEcAYcBBQABHAYAASMCAAGIAQKBAQEjA4EBAt4BASMBAAGBAQIcA4cBBQABswcGAAojAt4BASMBgQEBHAKBAQOHAQEAAxIBAAGHAQYAAYEBAQABgQEBAAGIAQEAAYEBAQABgQEDAAEjAoEBAQABgQEDhwEFAAGHARIAASMBgQEBAAKBAQOHAQUAAYcBEgABIwSBAQOHAQESBAABhwESAAEjBYEBAQABhwEBAAMSAQABiAESAAEjBYEBAYcBAYEBBAABEgGBARIAASMEgQEDhwEFAAGIARQAAoEBBIcBBQABgQEVAAKBAQKHAQGBAQEAARgCEgEAAYEBFgADIwGBAQUAAYEBFgABgQEBAAGBAQGHAQUAAYEBGQABhwEBEgQAAYgBAVQYAAGBAQEAAhICAAGHAQFUGAABiAEEAAESAYEBAVQYAAGHAQUAAYgBAVQYAAGIAQUAAYEBARMYAAGBAQEAAhICAAGBARkAAYEBAQACgQECAAGBARkAAYgBBQABgQHKAQAFAgEAAQIBAA4CBgABswcBgQEBswcBgQEBswcCgQEFHQGBAQYCAYEBARIBgQEBrAEBgQEBiAEBswcFAAHdAQEcBQIBgQEFAAGBAQYCARwCAAEjAgABswcFAAHdAQGBAQUCARwFAAGzBwYCAYEBAgABIwIAAbMHBQAB3QEDAAMCAYcBBQABHAYCAYEBAgABIwIAAYcBBQAB3QEDAAMCAYEBBQABgQEGAgGBAQIAASMBAAEYAbMHBQAB3QECAAKBAQEcA4EBBAABgQEGAgGBAQIAASMCAAEcBQAB3QEBIwUAASMGgQEGAgGBAQEAARIBIwESAQAB5AcNAAEjAoEBAgABgQEGAgGBAQIAASMCAAHkBw4AASMEgQEGAgGBAQESAQABIwIAAYEBDwABIwOBAQYCAYEBAgABIwIAAR0QAAEjAoEBBRIBAgGBAQEAARIBzQEBGAEAAYEBEQABIwGIAQIAA6AIAoEBAgABIwIAAYEBEgABgQEFAAGHAQGBAQIAASMBAAESAYEBGAABiAEBgQECAAEjAQABvQcBgQEVAAWBAQEAARIBIwESAQAB5AcZAAGBAQIAASMCAAHkBxkAAYEBARgBAAEjAgABgQEBMxgAAYEBAgABswcCAAGBAQEzGAABiAEBAAESASMBEgEAAYEBATMYAAHkBwIAASMCAAGBAQEzGAAB5AcCAAEjAQABEgGBAQEzGAABiAECAAEjAgABhwEBExgAAYEBAQABEgEjARIBAAHkBwHPARgAAYcBAgABIwGBAQEAAeQHGQABiAECAAHRDAIAAYEBGQABgQEFAAGIARkAAYEBjAEAAQIBAAECAQACAgIAAwIBAAECAQACAgIAAgIBAAUCBgACswcLgQEGAgKBAQGIAQKBAQKzBwYAAbMHBQIBgQEFHQGBAQYCAYEBBQABswcFAAHdAQGHAQUCAbMHBQABHAYCARwFAAGHAQUAAd0BAQAFAgGIAQUAAYgBBgIBgQEFAAEcBQAB3QEBAAHbAQQCARwFAAEcBgIBgQEFAAGHAQUAAd0BAQAB2wEBgQEBHAGIAQEcAoEBBAABgQEGAgGBAQQAARIBhwEFAAHdAQEjAdsBBQABHQGBAQMAAYEBBgIBgQEBAAISARgBAAEdBQAB3QEBiAEB2wEGAAEdAYEBAgABgQEGAgGBAQEYBAABgQEPAAEdAYEBAQABgQEGAgGBAQUAAR0QAAEdAoEBBgIBiAEFAAGBAREAAR0BgQEBEgEYARIBGAESAQIBgQEBAAEYARIBGAEAAYEBFwABoAgCgQEFAAGBARcAAc4BAoEBBQABiAEYAAKBAQQAARIBgQEUAAaBAQEAAxIBAAGBARkAAYEBARIEAAGBARkAAYEBBQABgQEZAAGHAQUAAYEBAVQYAAGBAQIAAhIBAAGBAQFUGAABhwEFAAGBAQFUGAABiAEFAAGHAQFUGAABhwEEAAESAYgBARMYAAGBAQEAAxIBAAGHARkAAYcBAYgBAYEBAYgBAgABgQEZAAGBAQUAAYEBGQABgQGsAQAEAgEAAQIDAAECAwACAgEAAQIFAAECAQABAgcAArMHC4EBBgICgQEBiAEDgQEBswcGAAGzBwUCAYEBBR0BgQEGAgGBAQUAAYcBBgABHQUCAYEBAwAB3AEBAAGzBwYCAYEBBQABhwEGAAGBAQUCAYgBAwAB3AEBAAEdBgIBgQEFAAGHAQYAAYEBBQIBiAEDAAHcAQEAAYgBBgIBgQEFAAGHAQcAAoEBAYgBBIEBAgAB3AEBAAGBAQYCAYEBBQABhwEGAAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }]),
          ruinStoneLarge3: vI("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, GI.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, GI.c)("gIACAA==")
          }]),
          ruinStoneMedium1: vI("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: vI("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          ruinStoneMedium11: vI("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: vI("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          ruinStoneMedium3: vI("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          ruinStoneMedium4: vI("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          ruinStoneMedium5: vI("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          ruinStoneMedium6: vI("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          ruinStoneMedium7: vI("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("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")
          }]),
          ruinStoneMedium8: vI("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: vI("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: vI("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: vI("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: vI("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: vI("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: vI("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: vI("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, GI.c)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var JI = eI(3844);

        function BI(II, LI, eI) {
          const AI = new fI.c;
          for (const aI of eI) {
            const II = AI.get(aI.chunkX, aI.chunkY, aI.chunkZ);
            if (!(0, XI.G)(II)) throw new Error(`Duplicate chunk at ${aI.chunkX}, ${aI.chunkY}, ${aI.chunkZ}`);
            AI.set(aI.chunkX, aI.chunkY, aI.chunkZ, aI.rle)
          }
          return new SI.c(II, {
            x: 0,
            y: 0,
            z: 0
          }, LI, AI)
        }
        const hI = {
            dungeonDraugrLarge1: BI("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, GI.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, GI.c)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: BI("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, GI.c)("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")
            }]),
            dungeonDraugrSmall1: BI("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, GI.c)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: BI("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, GI.c)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, GI.c)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, GI.c)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, GI.c)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          pI = {
            treeMapleLarge1: {
              schematic: yI.treeMapleLarge1,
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
              schematic: yI.treeMapleLarge2,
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
              schematic: yI.treeSpectralLarge1,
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
              schematic: yI.treeSpectralLarge2,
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
              schematic: yI.treePineLarge1,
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
              schematic: yI.treePineLarge2,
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
              schematic: yI.treeJungleLarge1,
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
              schematic: yI.treeJungleLarge2,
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
              schematic: yI.treePalmLarge1,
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
              schematic: yI.treePalmLarge2,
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
              schematic: HI.rockSnowLarge1,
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
              schematic: HI.rockSnowLarge2,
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
              schematic: HI.rockSnowLarge3,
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
              schematic: HI.rockJungleLarge1,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: HI.rockJungleLarge2,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: HI.rockJungleLarge3,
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
              schematic: HI.rockJungleLarge4,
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
              schematic: HI.rockJungleLarge5,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: HI.rockJungleLarge6,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: cI.ruinSnowSmall1,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new JI.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: cI.ruinSnowSmall2,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new JI.f([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: cI.ruinSnowSmall3,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new JI.f([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: cI.ruinSnowSmall4,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new JI.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: cI.ruinSnowMedium1,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new JI.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: cI.ruinSnowMedium2,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new JI.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: cI.ruinSnowLarge1,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new JI.f([{
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: cI.ruinSnowLarge2,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new JI.f([{
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: cI.ruinStoneSmall1,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: cI.ruinStoneSmall2,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: cI.ruinStoneSmall3,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new JI.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: cI.ruinStoneSmall4,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: cI.ruinStoneSmall5,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: cI.ruinStoneSmall6,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: cI.ruinStoneMedium1,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: cI.ruinStoneMedium2,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new JI.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: cI.ruinStoneMedium3,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new JI.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: cI.ruinStoneMedium4,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: cI.ruinStoneMedium5,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: cI.ruinStoneMedium6,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new JI.f([{
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new JI.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: cI.ruinStoneMedium7,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new JI.f([{
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: cI.ruinStoneMedium8,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new JI.f([{
                  value: XI.g.RARE,
                  weight: 1
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new JI.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: cI.ruinStoneMedium9,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: cI.ruinStoneMedium10,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new JI.f([{
                  value: XI.g.RARE,
                  weight: 1
                }, {
                  value: XI.g.EPIC,
                  weight: 2
                }, {
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: cI.ruinStoneMedium11,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new JI.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: cI.ruinStoneLarge1,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new JI.f([{
                  value: XI.g.RARE,
                  weight: 1
                }, {
                  value: XI.g.EPIC,
                  weight: 2
                }, {
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new JI.f([{
                  value: XI.g.RARE,
                  weight: 1
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new JI.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: cI.ruinStoneLarge2,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new JI.f([{
                  value: XI.g.EPIC,
                  weight: 1
                }, {
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new JI.f([{
                  value: XI.g.RARE,
                  weight: 1
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new JI.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: cI.ruinStoneLarge3,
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
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new JI.f([{
                  value: XI.g.EPIC,
                  weight: 1
                }, {
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new JI.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: hI.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                Ce: -15,
                de: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new JI.f([{
                  value: XI.g.COMMON,
                  weight: 1
                }, {
                  value: XI.g.UNCOMMON,
                  weight: 2
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new JI.f([{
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
              schematic: hI.dungeonDraugrMedium1,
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
                Ce: -40,
                de: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new JI.f([{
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
              schematic: hI.dungeonDraugrLarge1,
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
                Ce: -60,
                de: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new JI.f([{
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }, {
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new JI.f([{
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }, {
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 2
                }, {
                  value: XI.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new JI.f([{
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
                mobTypeDistribution: new JI.f([{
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
              schematic: hI.dungeonMagmaLarge1,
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
                Ce: -70,
                de: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new JI.f([{
                  value: XI.g.UNCOMMON,
                  weight: 1
                }, {
                  value: XI.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new JI.f([{
                  value: XI.g.EPIC,
                  weight: 2
                }, {
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new JI.f([{
                  value: XI.g.EPIC,
                  weight: 2
                }, {
                  value: XI.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new JI.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new JI.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new JI.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new JI.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          zI = [{
            Be: "ruinStoneSmall1",
            frequency: .15
          }, {
            Be: "ruinStoneSmall2",
            frequency: .15
          }, {
            Be: "ruinStoneSmall3",
            frequency: .15
          }, {
            Be: "ruinStoneSmall4",
            frequency: .15
          }, {
            Be: "ruinStoneMedium1",
            frequency: .15
          }, {
            Be: "ruinStoneSmall5",
            frequency: .15
          }, {
            Be: "ruinStoneSmall6",
            frequency: .15
          }, {
            Be: "ruinStoneMedium2",
            frequency: .15
          }, {
            Be: "ruinStoneMedium3",
            frequency: .15
          }, {
            Be: "ruinStoneMedium4",
            frequency: .15
          }, {
            Be: "ruinStoneMedium5",
            frequency: .15
          }, {
            Be: "ruinStoneMedium6",
            frequency: .15
          }, {
            Be: "ruinStoneMedium7",
            frequency: .15
          }, {
            Be: "ruinStoneMedium8",
            frequency: .15
          }, {
            Be: "ruinStoneMedium9",
            frequency: .15
          }, {
            Be: "ruinStoneMedium10",
            frequency: .15
          }, {
            Be: "ruinStoneMedium11",
            frequency: .15
          }, {
            Be: "ruinStoneLarge1",
            frequency: .15
          }, {
            Be: "ruinStoneLarge2",
            frequency: .15
          }, {
            Be: "ruinStoneLarge3",
            frequency: .15
          }],
          dI = [{
            Be: "treeMapleLarge1",
            frequency: 1
          }, {
            Be: "treeMapleLarge2",
            frequency: 1.5
          }],
          CI = {
            ruins: [{
              Be: "ruinStoneSmall1",
              frequency: .3
            }, {
              Be: "ruinStoneSmall2",
              frequency: .3
            }, {
              Be: "ruinStoneSmall3",
              frequency: .3
            }, {
              Be: "ruinStoneSmall4",
              frequency: .3
            }, {
              Be: "ruinStoneMedium1",
              frequency: .3
            }, {
              Be: "ruinStoneSmall5",
              frequency: .3
            }, {
              Be: "ruinStoneSmall6",
              frequency: .3
            }, {
              Be: "ruinStoneMedium2",
              frequency: .3
            }, {
              Be: "ruinStoneMedium3",
              frequency: .3
            }, {
              Be: "ruinStoneMedium4",
              frequency: .3
            }, {
              Be: "ruinStoneMedium5",
              frequency: .3
            }, {
              Be: "ruinStoneMedium6",
              frequency: .3
            }, {
              Be: "ruinStoneMedium7",
              frequency: .3
            }, {
              Be: "ruinStoneMedium8",
              frequency: .3
            }, {
              Be: "ruinStoneMedium9",
              frequency: .3
            }, {
              Be: "ruinStoneMedium10",
              frequency: .3
            }, {
              Be: "ruinStoneMedium11",
              frequency: .3
            }, {
              Be: "ruinStoneLarge1",
              frequency: .3
            }, {
              Be: "ruinStoneLarge2",
              frequency: .3
            }, {
              Be: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              Be: "treeMapleLarge1",
              frequency: 2
            }, {
              Be: "treeMapleLarge2",
              frequency: 3
            }]
          },
          wI = {
            ruins: CI.ruins,
            trees: [{
              Be: "treePineLarge1",
              frequency: 5
            }, {
              Be: "treePineLarge2",
              frequency: 5
            }]
          },
          mI = [{
            Be: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            Be: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            Be: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            Be: "dungeonMagmaLarge1",
            frequency: 25
          }],
          UI = zI.map((II => {
            let {
              Be: LI
            } = II;
            return LI
          }));

        function sI(II) {
          for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
          return WI(II, eI.flat().map((II => {
            let {
              Be: LI,
              frequency: eI
            } = II;
            return {
              prefab: LI,
              frequency: eI
            }
          })))
        }

        function WI(II, LI) {
          let eI = 0;
          for (const AI of LI) eI += AI.frequency;
          if (eI > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${eI}`);
          return {
            density: II,
            frequencyParams: {
              noPrefabFrequency: 100 - eI,
              prefabFrequencies: LI
            }
          }
        }
        class FI {
          constructor(II, LI, eI, AI, XI) {
            let {
              oreGenerator: aI
            } = XI, SI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.jy = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.jy = II, this.blockMetadata = LI, this.seed = AI, this.topsoilBlockType = LI["Grass Block"].id, this.lowsoilBlockType = LI.Dirt.id, this.topwaterBlockType = LI.Water.id, this.worldGenerator = eI, this.oreGenerator = aI;
            const fI = Math.ceil(eI.prefabSize / 2),
              GI = {
                [KI.o.SURFACE]: SI,
                [KI.o.UNDERGROUND]: sI(KI.l.MEDIUM, mI)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(KI.o).filter((II => Number.isInteger(II))).map((II => Number(II))).map((II => {
              const LI = GI[II];
              if (!LI || 0 === LI.frequencyParams.prefabFrequencies.length) return [II, null];
              const {
                density: AI,
                frequencyParams: XI
              } = LI;
              return [II, {
                density: AI,
                distribution: new JI.f([...XI.noPrefabFrequency > 0 ? [{
                  weight: XI.noPrefabFrequency,
                  value: null
                }] : [], ...XI.prefabFrequencies.map((II => {
                  let {
                    prefab: LI,
                    frequency: AI
                  } = II;
                  const XI = "string" === typeof LI ? {
                      ...pI[LI],
                      name: LI
                    } : LI,
                    aI = XI.name;
                  if ("string" !== typeof LI && Object.hasOwn(pI, aI)) throw new Error(`Prefab definition "${aI}" has a built-in prefab's name`);
                  const KI = Math.floor(Math.sqrt(XI.clearingRadiusSquared));
                  if (KI > fI) throw new Error(`Prefab ${aI} has clearing radius ${KI} which is greater than the world generator's prefab radius ${fI}`);
                  if (XI.groundingRadius > eI.maxPrefabGroundingRadius) throw new Error(`Prefab ${aI} has grounding radius ${XI.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${eI.maxPrefabGroundingRadius}`);
                  if ("centre" !== XI.groundingPoints && 0 === XI.groundingPoints.length) throw new Error(`Prefab ${aI} has no grounding points`);
                  const SI = XI.schematic.dimensions;
                  if (SI.x > eI.prefabSize || SI.y > eI.prefabSize || SI.z > eI.prefabSize) throw new Error(`Prefab ${aI} has dimensions ${JSON.stringify(SI)} which are too large for the world generator's prefab size of ${eI.prefabSize}`);
                  return {
                    weight: AI,
                    value: {
                      ...XI,
                      dimensionX: SI.x,
                      dimensionY: SI.y,
                      dimensionZ: SI.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new aI.e(this.blockMetadata, this.jy, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: XI.r.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: XI.r.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: XI.r.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: XI.r.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: XI.r.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: XI.r.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: XI.r.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: XI.r.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: XI.r.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: XI.r.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: XI.r.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: XI.r.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: XI.r.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: XI.r.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: XI.r.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: II
              }
              of this.treeChances) this.totalTreeChance += II
          }
          xzId(II, LI) {
            return `${II}|${LI}`
          }
          getHeightmapVal(II, LI) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(II, LI)
          }
          carveGround(II, LI, eI) {
            return null
          }
          getTopsoilBlock(II, LI, eI) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(II, LI, eI, AI) {
            return this.lowsoilBlockType
          }
          getStrataBlock(II, LI, eI, AI) {
            return 0
          }
          getDryBedBlock(II, LI, eI) {
            return this.getTopsoilBlock(II, LI, eI)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(II, LI) {
            const eI = this.prefabDataPerType[II];
            return null !== eI && eI.density === LI
          }
          canPlaceSurfacePrefab(II, LI) {
            return !0
          }
          allowsPrefab(II, LI, eI, AI, XI) {
            return !0
          }
          getRandomPrefab(II, LI, eI) {
            const AI = this.prefabDataPerType[LI];
            return null === AI || AI.density !== eI ? null : AI.distribution.sample(II)
          }
        }
        class lI extends FI {
          constructor(II, LI, eI, XI, aI) {
            super(II, LI, eI, `${XI}Desert`, aI, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = LI.Sand.id, this.lowsoilBlockType = LI.Sand.id, this._heightmapSimplex = new AI.g([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${XI}DesertBiomeHeightMap`)
          }
        }
        class nI extends lI {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class DI extends lI {
          constructor(II, LI, eI, aI, SI) {
            super(II, LI, eI, aI, SI, sI(KI.l.VERY_HIGH, [{
              Be: "treePalmLarge1",
              frequency: 45
            }, {
              Be: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(XI.d.OASIS), this._heightmapSimplex = new AI.g([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${aI}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(II, LI) {
            return !(this.worldGenerator.getDistToLakeEdge(II, LI, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class OI extends lI {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, eI, `${AI}RedDesert`, XI), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = LI["Red Sand"].id, this.lowsoilBlockType = LI["Red Sand"].id
          }
        }
        class MI extends FI {
          constructor(II, LI, eI, aI, SI) {
            super(II, LI, eI, `${aI}Plains`, SI, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : sI(KI.l.MEDIUM, zI, dI)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(XI.d.PLAINS), this.topsoilBlockType = LI["Grass Block"].id, this.lowsoilBlockType = LI.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new AI.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${aI}PlainsBiomeHeightMap`)
          }
        }
        class NI extends MI {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class ZI extends MI {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, eI, AI, XI, sI(KI.l.MEDIUM, [{
              Be: "treeMapleLarge1",
              frequency: 6
            }, {
              Be: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class jI extends MI {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, eI, AI, XI, sI(KI.l.MEDIUM, dI)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = LI.Snow.id, this.topwaterBlockType = LI.Ice.id
          }
        }
        class QI extends FI {
          constructor(II, LI, eI, XI, aI) {
            super(II, LI, eI, `${XI}Forest`, aI, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : sI(KI.l.MEDIUM, CI.ruins, CI.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = LI["Grass Block"].id, this.lowsoilBlockType = LI.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new AI.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${XI}ForestBiomeHeightMap`)
          }
        }
        class iI extends QI {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class VI extends QI {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class EI extends QI {
          constructor(II, LI, eI, AI, aI) {
            super(II, LI, eI, AI, aI, sI(KI.l.MEDIUM, CI.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(XI.d.AUTUMN)
          }
        }
        class xI extends QI {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, eI, AI, XI, sI(KI.l.HIGH, [{
              Be: "treeJungleLarge1",
              frequency: 20
            }, {
              Be: "treeJungleLarge2",
              frequency: 20
            }, {
              Be: "rockJungleLarge1",
              frequency: 8
            }, {
              Be: "rockJungleLarge2",
              frequency: 8
            }, {
              Be: "rockJungleLarge3",
              frequency: 8
            }, {
              Be: "rockJungleLarge4",
              frequency: 8
            }, {
              Be: "rockJungleLarge5",
              frequency: 8
            }, {
              Be: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = LI["Jungle Grass Block"].id
          }
        }
        class YI extends QI {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, eI, AI, XI, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : sI(KI.l.MEDIUM, wI.ruins, wI.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = LI["Pine Grass Block"].id
          }
        }
        class rI extends YI {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, eI, AI, XI), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = LI.Snow.id, this.topwaterBlockType = LI.Ice.id
          }
        }
        class RI extends QI {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, eI, `${AI}Blue`, XI), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class qI extends QI {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, eI, AI, XI, sI(KI.l.MEDIUM, CI.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class tI extends FI {
          constructor(II, LI, eI, XI, aI) {
            super(II, LI, eI, `${XI}RollingHills`, aI), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = LI["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new AI.g([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${XI}RollingHillsBiomeHeightMap`)
          }
        }
        class gI extends FI {
          constructor(II, LI, eI, XI, aI) {
            super(II, LI, eI, `${XI}SnowyMountains`, aI), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new AI.g([{
              amplitude: 80,
              frequency: .005
            }], `${XI}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new AI.g([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${XI}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new AI.g([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${XI}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, AI.C)(this.ridgedNoiseOctave1) + (0, AI.C)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(II, LI) {
            const eI = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(II, LI)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(II, LI));
            return this.offsettedHeight + eI + this.nonRidgedNoise.getOctaves(II, LI)
          }
          getTopsoilBlock(II, LI, eI) {
            return LI > 80 ? this.blockMetadata.Snow.id : LI > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(II, LI, eI, AI) {
            return LI > 85 && LI >= AI - 2 ? this.blockMetadata.Snow.id : LI > 57 ? this.blockMetadata.Stone.id : LI > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class PI extends MI {
          constructor(II, LI, eI, XI, aI) {
            super(II, LI, eI, XI, aI, sI(KI.l.HIGH, [{
              Be: "treeSpectralLarge1",
              frequency: 4
            }, {
              Be: "treeSpectralLarge2",
              frequency: 4
            }, {
              Be: "rockSnowLarge1",
              frequency: 18
            }, {
              Be: "rockSnowLarge2",
              frequency: 18
            }, {
              Be: "rockSnowLarge3",
              frequency: 18
            }, {
              Be: "ruinSnowSmall1",
              frequency: 4
            }, {
              Be: "ruinSnowSmall2",
              frequency: 4
            }, {
              Be: "ruinSnowSmall3",
              frequency: 4
            }, {
              Be: "ruinSnowSmall4",
              frequency: 4
            }, {
              Be: "ruinSnowMedium1",
              frequency: 4
            }, {
              Be: "ruinSnowMedium2",
              frequency: 4
            }, {
              Be: "ruinSnowLarge1",
              frequency: 3
            }, {
              Be: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = LI["Packed Snow"].id, this.lowsoilBlockType = LI.Snow.id, this.topwaterBlockType = LI.Ice.id, this._heightmapSimplex = new AI.g([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${XI}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class bI extends QI {
          constructor(II, LI, eI, XI, aI) {
            super(II, LI, eI, XI, aI, sI(KI.l.HIGH, [{
              Be: "treeSpectralLarge1",
              frequency: 8
            }, {
              Be: "treeSpectralLarge2",
              frequency: 8
            }, {
              Be: "rockSnowLarge1",
              frequency: 4
            }, {
              Be: "rockSnowLarge2",
              frequency: 4
            }, {
              Be: "rockSnowLarge3",
              frequency: 4
            }, {
              Be: "ruinSnowSmall1",
              frequency: 6
            }, {
              Be: "ruinSnowSmall2",
              frequency: 6
            }, {
              Be: "ruinSnowSmall3",
              frequency: 6
            }, {
              Be: "ruinSnowSmall4",
              frequency: 6
            }, {
              Be: "ruinSnowMedium1",
              frequency: 4
            }, {
              Be: "ruinSnowMedium2",
              frequency: 4
            }, {
              Be: "ruinSnowLarge1",
              frequency: 3
            }, {
              Be: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = LI["Packed Snow"].id, this.lowsoilBlockType = LI.Snow.id, this.topwaterBlockType = LI.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new AI.g([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${XI}FrozenBadlandsForestHeightMap`)
          }
        }
        class kI extends FI {
          constructor(II, LI, eI, aI, KI, SI) {
            super(II, LI, eI, `${aI}Custom_${SI.Pe}_${SI.ke}`, KI), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, XI.E)(SI.Pe, LI), this.lowsoilBlockType = (0, XI.E)(SI.ke, LI), this._heightmapSimplex = new AI.g([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${aI}CustomBiomeHeightMap`)
          }
        }
      },
      66334: (II, LI, eI) => {
        eI.d(LI, {
          d: () => uI,
          h: () => cI,
          i: () => vI,
          m: () => TI
        });
        var AI = eI(66270),
          XI = eI(66240),
          aI = eI(66221),
          KI = eI(725),
          SI = eI(66283),
          fI = eI(3844),
          GI = eI(66326);
        class uI {
          constructor(II, LI, eI, XI, KI, fI) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.te = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.jy = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = eI, this.blockMetadata = KI, this.jy = XI, this.biomePointGen = new SI.d("biome", 150, !1, !0, eI, 3, XI), this.biomeOffsetSimplex = new aI.g([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${eI}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, aI.C)(this.biomeOffsetSimplex)), this.baseBiome = new AI.k(XI, KI, II, eI, {
              oreGenerator: LI
            }), this.baseBiome.init(), this.te = fI, this.anyStrata = fI.some((II => {
              let {
                biome: LI
              } = II;
              return LI.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.te.length);
            for (let AI = 0; AI < this.te.length; AI++) {
              const II = this.te[AI],
                {
                  biome: LI,
                  frequency: eI,
                  altBiome: XI
                } = II;
              if (this.biomeFrequencies[AI] = eI, null !== XI) {
                if (XI.init(), XI.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${AI}`);
                let II = !1;
                for (let LI = 0; LI < this.te.length; LI++)
                  if (this.te[LI].biome === XI) {
                    II = !0;
                    break
                  } if (!II) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${AI}`)
              } else if (LI.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${AI}`);
              this.biomesTotalFrequency += eI, LI.init()
            }
          }
          generate(II, LI) {
            const [eI, AI] = this.getBiomeOffsets(II, LI), XI = this.biomePointGen.getKClosestPointsWithWeights(II + eI, LI + AI, 60), aI = [];
            for (let KI = 0; KI < XI.length; KI++) {
              const II = XI[KI],
                {
                  biome: LI,
                  biomeId: eI
                } = this.getBiomeForBiomePoint(II.pt),
                AI = {
                  weight: II.weight,
                  biome: LI,
                  biomeId: eI,
                  biomeModifiers: null
                };
              0 === KI && (AI.biomeModifiers = this.getBiomeModifiersForBiomePoint(II.pt)), aI.push(AI)
            }
            return aI
          }
          getBiome(II, LI) {
            const [eI, AI] = this.getBiomeOffsets(II, LI), XI = this.biomePointGen.getClosestPoint(II + eI, LI + AI);
            return this.getBiomeForBiomePoint(XI)
          }
          regionMayHaveScatteredLakes(II, LI) {
            const eI = this.biomePointGen.gridSize;
            if (II >= this.lastScatteredLakeCellX * eI + this.biomeOffsetBound && II < (this.lastScatteredLakeCellX + 1) * eI - this.biomeOffsetBound && LI >= this.lastScatteredLakeCellZ * eI + this.biomeOffsetBound && LI < (this.lastScatteredLakeCellZ + 1) * eI - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [AI, XI] = this.getBiomeOffsets(II, LI), aI = II + AI, KI = LI + XI, SI = this.biomePointGen.getCellCoordFromGlobalCoord(aI, KI), fI = SI[0], GI = SI[1];
            if (fI === this.lastScatteredLakeCellX && GI === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let uI = !1;
            for (const yI of this.biomePointGen.getPointsAroundPoint(aI, KI))
              if (this.getBiomeForBiomePoint(yI).biome.hasScatteredLakes) {
                uI = !0;
                break
              } return this.lastScatteredLakeCellX = fI, this.lastScatteredLakeCellZ = GI, this.lastScatteredLakeCellResult = uI, uI
          }
          regionMayHaveVeryHighSurfacePrefabs(II, LI, eI, AI) {
            const aI = this.biomePointGen.gridSize,
              KI = Math.floor((II - this.biomeOffsetBound) / aI),
              SI = Math.floor((LI - this.biomeOffsetBound) / aI),
              fI = Math.floor((eI + this.biomeOffsetBound) / aI),
              GI = Math.floor((AI + this.biomeOffsetBound) / aI);
            for (let uI = KI; uI <= fI; uI++)
              for (let II = SI; II <= GI; II++) {
                const LI = this.biomePointGen.getPointsAroundPoint(uI * aI, II * aI);
                let eI = this.veryHighSurfacePrefabCells.get(LI);
                if (void 0 === eI) {
                  eI = !1;
                  for (const II of LI)
                    if (this.getBiomeForBiomePoint(II).biome.hasPrefabs(XI.o.SURFACE, XI.l.VERY_HIGH)) {
                      eI = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(LI, eI)
                }
                if (eI) return !0
              }
            return !1
          }
          getBiomeOffsets(II, LI) {
            if (II === this.lastBiomeOffsetAtX && LI === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const eI = Math.floor(this.biomeOffsetSimplex.getOctaves(II, LI)),
              AI = Math.floor(this.biomeOffsetSimplex.getOctaves(II + 500, LI + 860));
            return this.lastBiomeOffsetAtX = II, this.lastBiomeOffsetAtZ = LI, this.lastBiomeOffsets[0] = eI, this.lastBiomeOffsets[1] = AI, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(II) {
            if (this.mostRecentlyAccessedBiome && II[0] === this.mostRecentlyAccessedPtForBiome[0] && II[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const LI = (0, GI.d)(II[0], II[1]);
            let eI = this.biomesByPoint.get(LI);
            return void 0 === eI && (eI = this.pickBiomeForBiomePoint(II), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(LI, eI)), this.mostRecentlyAccessedBiome = eI, this.mostRecentlyAccessedPtForBiome[0] = II[0], this.mostRecentlyAccessedPtForBiome[1] = II[1], eI
          }
          pickBiomeForBiomePoint(II) {
            const LI = Math.max(Math.abs(II[0]), Math.abs(II[1])),
              eI = new fI.g(`${II[0]}|${II[1]}|${this.seed}`);
            let AI = HI(this.biomeFrequencies, this.biomesTotalFrequency, eI),
              XI = this.te[AI].biome;
            if (LI < XI.minDistanceFromOrigin) {
              XI = this.te[AI].altBiome;
              for (let II = 0; II < this.te.length; II++)
                if (this.te[II].biome === XI) {
                  AI = II;
                  break
                }
            }
            return {
              biome: XI,
              biomeId: AI
            }
          }
          getBiomeModifiersForBiomePoint(II) {
            if (this.mostRecentlyAccessedModifier && II[0] === this.mostRecentlyAccessedModifierPt[0] && II[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: LI
            } = this.getBiomeForBiomePoint(II), {
              oe: eI,
              stoneFrequencies: AI,
              stonesTotalFrequency: XI
            } = this.te[LI], aI = {
              stoneTypeId: eI[HI(AI, XI, new fI.g(`${II[0]}|${II[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = aI, this.mostRecentlyAccessedModifierPt[0] = II[0], this.mostRecentlyAccessedModifierPt[1] = II[1], aI
          }
          getBiomeInfoForChunkFill(II, LI, eI) {
            const AI = {
              biomeIds: new aI.d(this.jy, [II, LI]),
              stoneTypeIds: new aI.d(this.jy, [II, LI])
            };
            for (let XI = II; XI < II + this.jy; XI++)
              for (let II = LI; II < LI + this.jy; II++) AI.biomeIds.set(XI, II, eI.biomeId(XI, II)), AI.stoneTypeIds.set(XI, II, eI.stoneTypeId(XI, II));
            return AI
          }
          getBiomeFromId(II) {
            return this.te[II].biome
          }
        }

        function yI(II) {
          let LI = 0;
          const eI = [];
          for (const AI of II) LI += AI.frequency, eI.push(AI.frequency);
          return {
            oe: II,
            stoneFrequencies: eI,
            stonesTotalFrequency: LI
          }
        }

        function TI(II) {
          return yI(function(II) {
            return [{
              stoneId: II.Stone.id,
              frequency: 100
            }, {
              stoneId: II.Andesite.id,
              frequency: 4
            }, {
              stoneId: II.Diorite.id,
              frequency: 2
            }, {
              stoneId: II.Granite.id,
              frequency: 1
            }]
          }(II))
        }

        function HI(II, LI, eI) {
          const AI = eI.next() * LI;
          let XI = 0,
            aI = 0;
          for (; XI <= AI;) XI += II[aI], aI++;
          return aI - 1
        }

        function vI(II) {
          let {
            jy: LI,
            blockMetadata: eI,
            worldGenerator: XI,
            seed: aI,
            biomeOpts: KI
          } = II;
          const SI = new AI.q(LI, eI, XI, aI, KI),
            fI = new AI.D(LI, eI, XI, aI, KI),
            GI = new AI.G(LI, eI, XI, aI, KI),
            uI = new AI.S(LI, eI, XI, aI, KI),
            yI = new AI.K(LI, eI, XI, aI, KI),
            HI = new AI.s(LI, eI, XI, aI, KI),
            vI = new AI.O(LI, eI, XI, aI, KI),
            cI = new AI.H(LI, eI, XI, aI, KI),
            JI = new AI.I(LI, eI, XI, aI, KI),
            BI = new AI.Z(LI, eI, XI, aI, KI),
            hI = new AI.z(LI, eI, XI, aI, KI),
            pI = new AI.c(LI, eI, XI, aI, KI),
            zI = new AI.V(LI, eI, XI, aI, KI),
            dI = new AI.W(LI, eI, XI, aI, KI),
            CI = new AI.l(LI, eI, XI, aI, KI),
            wI = new AI.o(LI, eI, XI, aI, KI),
            mI = new AI.bb(LI, eI, XI, aI, KI),
            UI = new AI.eb(LI, eI, XI, aI, KI),
            sI = new AI.F(LI, eI, XI, aI, KI),
            WI = new AI.y(LI, eI, XI, aI, KI),
            FI = new AI.v(LI, eI, XI, aI, KI),
            lI = TI(eI);
          return [{
            biome: hI,
            frequency: 2,
            altBiome: HI
          }, {
            biome: SI,
            frequency: 23,
            altBiome: null
          }, {
            biome: GI,
            frequency: 8,
            altBiome: null
          }, {
            biome: WI,
            frequency: 2,
            altBiome: yI
          }, {
            biome: fI,
            frequency: 1,
            altBiome: null
          }, {
            biome: uI,
            frequency: 4,
            altBiome: null
          }, {
            biome: hI,
            frequency: 6,
            altBiome: HI
          }, {
            biome: yI,
            frequency: 62,
            altBiome: null
          }, {
            biome: WI,
            frequency: 2,
            altBiome: yI
          }, {
            biome: sI,
            frequency: 4,
            altBiome: null
          }, {
            biome: UI,
            frequency: 2,
            altBiome: null
          }, {
            biome: mI,
            frequency: 4,
            altBiome: null
          }, {
            biome: HI,
            frequency: 16,
            altBiome: null
          }, {
            biome: wI,
            frequency: 4,
            altBiome: null
          }, {
            biome: cI,
            frequency: 6,
            altBiome: null
          }, {
            biome: pI,
            frequency: 6,
            altBiome: null
          }, {
            biome: vI,
            frequency: 24,
            altBiome: null
          }, {
            biome: FI,
            frequency: 2,
            altBiome: HI
          }, {
            biome: wI,
            frequency: 2,
            altBiome: null
          }, {
            biome: hI,
            frequency: 4,
            altBiome: HI
          }, {
            biome: JI,
            frequency: 12,
            altBiome: HI
          }, {
            biome: FI,
            frequency: 2,
            altBiome: HI
          }, {
            biome: BI,
            frequency: 2,
            altBiome: HI
          }, {
            biome: zI,
            frequency: 32,
            altBiome: null
          }, {
            biome: dI,
            frequency: 16,
            altBiome: null
          }, {
            biome: CI,
            frequency: 4,
            altBiome: null
          }].map((II => ({
            ...II,
            ...lI
          })))
        }

        function cI(II, LI) {
          let {
            jy: eI,
            blockMetadata: XI,
            worldGenerator: aI,
            seed: SI,
            biomeOpts: fI
          } = LI;
          if (0 === II.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return II.map((II => {
            const LI = new AI.p(eI, XI, aI, SI, fI, II),
              GI = II.oe.map((II => ({
                stoneId: (0, KI.E)(II.blockName, XI),
                frequency: II.frequency
              })));
            return {
              biome: LI,
              frequency: II.frequency,
              altBiome: null,
              ...yI(GI)
            }
          }))
        }
      },
      66248: (II, LI, eI) => {
        eI.d(LI, {
          c: () => BI
        });
        var AI = eI(66240),
          XI = eI(66221),
          aI = eI(2145),
          KI = eI.n(aI),
          SI = eI(725),
          fI = eI(66200),
          GI = eI.n(fI),
          uI = eI(43240),
          yI = eI(66252),
          TI = eI(66259),
          HI = eI(66262);

        function vI(II, LI, eI) {
          const AI = new TI.c;
          for (const XI of eI) {
            const II = AI.get(XI.chunkX, XI.chunkY, XI.chunkZ);
            if (!(0, SI.G)(II)) throw new Error(`Duplicate chunk at ${XI.chunkX}, ${XI.chunkY}, ${XI.chunkZ}`);
            AI.set(XI.chunkX, XI.chunkY, XI.chunkZ, XI.rle)
          }
          return new yI.c(II, {
            x: 0,
            y: 0,
            z: 0
          }, LI, AI)
        }
        const cI = {
            platformStone: vI("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, HI.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, HI.c)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, HI.c)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, HI.c)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: vI("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, HI.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, HI.c)("IATgBwAJAgkECAIPBAkACAQEAAGeAQYAAZYBugcADAIEBA0CAwQIAgQEBAANBAMAAxwBHQGIAQOBARsAAYgBA4EBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAHgICBAgCFgQCAAMcBYEBDQABlgEKAAMcBYEBGwABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcCwACEwcAAhMHAAMcDAACEwUAAhMIAAMcDQACEwMAAhMJAAMcDgACEwEAAhMKAAMcDwADEwsAAxwQAAETDAADHBwAAR8DHAEfGwABgQEBHAGBAQEcAYEBGAAEgQEBHAGBAQEcAYEBGAACHAGBAQQcAYEBGAADgQEBHASBARgABBwBgQEbAASBAQGIAZsCAB4CAgQIAgsECR0CBAIAAxwFgQEDAAEzAUABMwFAATMBQAEzAUABGQMdARkDHQEZBAADHAWBAQMAATMBQAEzAUABMwFAATMBQAEZAx0BGQMdARkHAAEfA4EBAR8DAAEzAUABMwFAATMBQAEzAUABGQMdARkDHQEZCAADHAQAATMBQAEzAUABMwFAATMBQAEZAx0BGQMdARkIAAMcBAABMwFAATMBQAEzAUABMwFACRMIAAMcDAABGQMPARkDDwEZCAADHAwAARkBDwFqAQ8BGQEPAWoBDwEZCAADHAwAARkDDwEZAw8BGQgAAxwLAAETARkHEwEZARMHAAMcDAABEwMPARkDDwETCAADHA0AARMCDwEZAg8BEwkAAxwOAAETAQ8BGQEPARMKAAMcDwABEwEZARMLAAMcEAABEwwAAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCAB4CAgQIAgQEBwIBHQcPAR0CBAIAAxwEgQEBiAEDAAETAqwQBAABrBABHQesEAEdBAADHAWBAQQAAawQBgABHQGsEAEAAqwQAQACrBABHQcAAR8DgQEBHwsAAR0HAAEdCAADHAwAAR0HAAEdCAADHAQAATMBQAEzAUABMwFAATMBQAETBw8BEwgAAxwMAAEPBwABDwgAAhwBHQwAAQ8HAAEPCAACHA0AAQ8HAAEPCAACHAEdCwACEwcAAhMHAAMcDAABEwcPARMIAAMcDQABEwUAARMJAAMcDgABEwMAARMKAAMcDwABEwEAARMLAAMcEAABEwwAAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAfAgEECAIEBAcCAR0HDwEdAwQBAAMcAYgBAoEBAYgBAR0DAAETBwAB/gMDAASsEAEdBwAEgQEBiAELAAGGBAUAAqwQAR0HAAUfCwABEwcAAR0XAAEdBwABHQ8AATMBQAEzAUABMwFAATMBQAETBw8BExcAAQ8HAAEPFwABagcAAWoXAAEPBwABDxYAAhMHAAITFgABEwcPARMYAAETBQABExoAARMDAAETHAABEwEAARMeAAETKwAFHxsAAYEBAQABgQEBAAGBARgABIEBAQABgQEBAAGBARoAAYEBBAABiAEYAAEdAYgBAYEBAQACgQEBiAEBHRwAAYEBGwAFgQGbAgAfAgEEAwIBHwgEBwIBHQcPAR0DBAwAARMHAAEdBQACrBABHRcAAR0FAAKsEAEdFwABHQcAAR0XAAEdBwABHQ8AATMBQAEzAUABMwFAATMBQAETBw8BExcAAQ8HAAEPFwABDwcAAQ8XAAEPBwABDxYAAhMHAAITFgABEwcPARMYAAETBQABExoAARMDAAETHAABEwEAARMeAAETiAQAHwIBBAMCAR8GBAECCAQBHQcPAR0DBAwAARkHEwEZAgACrBACAAGsEAEZDwABGQcAARkHAAEZDwABGQcAARkHAAEZDwABGQcAARkHAAEZDwABMwFAATMBQAEzAUABMwFAARMHDwETFwABGQcAARkXAAEZBwABGRcAARkHAAEZFgACEwcAAhMWAAETBw8BExgAARMFAAETGgABEwMAARMcAAETAQABEx4AAROIBAAfAgEEAwIBHQYECQIBHQcPAR0DBAgAAZYBCwABHQUAAqwQAR0XAAEdBwABHRcAAR0HAAEdDwABvBAB9BIBvBAB9BIBvBAB9BIBvBAB9BIBHQcAAR0PAAHIEAGAEwHIEAGAEwHIEAGAEwHIEAGAEwETBw8BExcAAQ8HAAEPFwABDwcAAQ8XAAEPBwABDxYAAhMHAAITFgABEwcPARMYAAETBQABExoAARMDAAETHAABEwEAARMeAAETiAQAHwIBBAQCBQQKAgEdBw8BHQMECQABlgEKAAH+AwUAAqwQAR0BlgEWAAGGBAYAAawQAR0XAAETBwABHRcAAR0HAAEdFwABEwcPARMXAAEPBwABDxcAAWoHAAFqFwABDwcAAQ8WAAITBwACExYAARMHDwETGAABEwUAARMaAAETAwABExwAARMBAAETHgABE4gEAB8CAQQTAgEdBw8BHQMEFAABHQYAAawQAR0XAAEdBgABrBABHRcAAR0HAAEdFwABHQcAAR0XAAETBw8BExcAAQ8HAAEPFwABDwcAAQ8XAAEPBwABDxYAAhMHAAITFgABEwcPARMYAAETBQABExoAARMDAAETHAABEwEAARMeAAETiAQAHwIBBBMCCR0DBBQAARkDHQEZAR0B/AMBHQEZAQACrBAUAAEZAx0BGQEdAYQEAR0BGRcAARkDHQEZAR0BEwEdARkXAAEZAx0BGQMdARkXAAkTFwABGQMPARkDDwEZFwABGQEPAWoBDwEZAQ8BagEPARkXAAEZAw8BGQMPARkWAAETARkHEwEZARMWAAETAw8BGQMPARMYAAETAg8BGQIPARMaAAETAQ8BGQEPARMcAAETARkBEx4AAROIBAAfAgEEAwIBHQcEDAIBBAMCBAQYAAETAgABrBABQQEAAqwQGwABrBABQQEAAawQHQABQRoAAY0TBAABQRoAAZkTBUF2AAITBwACExYAAhMFAAITGAACEwMAAhMaAAITAQACExwAAxMeAAETiAQAHwIBBAMCAR8IBAsCAQQDAgQEGAABEwIAAawQATMBAAKsEBwAATMBAAGsEB0AATMaAAG9EAQAATMaAAHJEAUzpAYAHwIBBAMCAR0MBAcCAQQDAgQEGAABEwMAAUEfAAFBHwABQRoAAY0TBAABQRoAAZkTBUGkBgAfAgEEAwIBHw0EBgIBBAMCBAQYAAETAwABMwEAAqwQHAABMwEAAqwQHAABMwEAAqwQFwABvRAEAAEzGgAByRAFM6QGAB8CAQQDAgEfDQQGAgEEAwIEBBgAARMDAAFBAQACrBAcAAFBAQACrBAcAAFBAQACrBAXAAGNEwQAAUEaAAGZEwVBpAYAHwIBBAMCAR8NBAYCAQQDAgQEGAABEwMAATMBAAKsEBwAATMBAAKsEBwAATMaAAG9EAQAATMaAAHJEAUzpAYAHwIBBAMCAR8NBAYCAQQDAgQEBgABlgERAAETAgABrBABQQEAAqwQGwABrBABQQEAAqwQHAABQRoAAY0TBAABQRoAAZkTBUGkBgAfAgEEAwIBHw4EBQIIBAwAAZkBAwABmQEHAAEZAxMBMxsAARkDAAEzGwABGQMAATMaAAG9EAEZAwABMxoAAckQBTOkBgAfAgEEAwIBHw8EBQIHBA8AAZkBsQcAHwIBBAMCAR8PBAMCCQTBBwAfAgEEAwIBHw8EAgIKBA8AAZYBsQcAHwIBBAMCAR8PBAICBAQFAgEEDQABlgEMAAGIAQSBARsAAR0BiAECgQEBiAEbAAUfmwMABR8bAAEdAYgBA4EBGwABiAEDgQEBiAEbAASBAQEdGwADgQEBiAEBHcICAB8CAQQDAgQfDAQCAgQEBQIBBBoABYEBAZYBGgABiAEEgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAcICAB8CAQQGAgEfDAQCAgQEBQIBBBoABYEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAFgQEcAAEcAYEBARwcAAWBAcICAB8CAQQGAgEfDAQCAgQEBQIBBBoABYEBGwAEgQEBiAEbAAEfA4EBAR8cAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAWBARsAAYgBBIEBGwABHQGIAQOBAYICAB8CAQQGAgsfAR0DAgEdAR8BHQEfBQIBBAEAAhwCHRUAAYgBA4EBAYgBGwAEgQEBHRsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAYICAB8CAQQeAgEEAQADHAEdFQAEHAEdAgABHAIdFwADHPwDAASBAQGIARsABYEBGwAFgQEcAAEcAYEBARwcAAWBAYICAB8CAQQeAgEEAQAEHBUAAR0DHAEdAgABHAIdFwADHPwDAASBAQEdHAABHAGBAQEcHAAFgQEcAAEcAYEBARwcAAWBAYICAB8CAQQeAgEEAQAEHBUAAR0EHAIAAhwBHRcAAR0CHPwDAASBAQGIARwAARwBgQEBHBwAAYgBBIEBHAABHAGBAQEcHAAFgQGCAgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, HI.c)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, HI.c)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          JI = [];
        class BI {
          constructor(II, LI) {
            this.jy = LI, this.chunkToFixedPointPrefabs = void 0;
            const eI = {},
              AI = LI + pI;
            for (const {
                Be: XI,
                x: aI,
                y: KI,
                z: SI
              }
              of II) {
              const II = cI[XI];
              if (void 0 === II) throw new Error(`Fixed-point prefab "${XI}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: fI
              } = II, GI = fI.x, uI = fI.y, yI = fI.z, TI = aI - (GI >> 1), HI = SI - (yI >> 1), vI = TI + GI - 1, JI = HI + yI - 1, BI = {
                schematic: II,
                bottomLeftX: TI,
                bottomLeftZ: HI,
                floorY: KI,
                ceilingY: KI + uI - 1,
                topRightX: vI,
                topRightZ: JI
              }, hI = TI - AI, pI = vI + AI, zI = HI - AI, dI = JI + AI, CI = Math.floor(hI / LI) * LI, wI = Math.floor(zI / LI) * LI;
              for (let AI = CI; AI <= pI; AI += LI)
                for (let II = wI; II <= dI; II += LI) {
                  const LI = this.getKeyForChunk(AI, II);
                  eI[LI] ??= [], eI[LI].push(BI)
                }
            }
            this.chunkToFixedPointPrefabs = eI
          }
          fixedPointPrefabsForChunk(II, LI) {
            var eI;
            return null !== (eI = this.chunkToFixedPointPrefabs[this.getKeyForChunk(II, LI)]) && void 0 !== eI ? eI : JI
          }
          getFixedPointPrefabInfoForChunk(II, LI) {
            const eI = this.getKeyForChunk(II, LI),
              aI = this.chunkToFixedPointPrefabs[eI];
            if (void 0 === aI) return {
              decodedFixedPointPrefabsForChunk: [],
              nearestFixedPrefabInfoForChunk: null
            };
            const KI = [];
            for (const AI of aI) {
              const {
                schematic: II,
                bottomLeftX: LI,
                bottomLeftZ: eI,
                floorY: XI,
                ceilingY: aI,
                topRightX: SI,
                topRightZ: fI
              } = AI, GI = this.getDecodedPrefabSchematic(II);
              KI.push({
                decodedPrefabSchematic: GI,
                bottomLeftX: LI,
                bottomLeftZ: eI,
                floorY: XI,
                ceilingY: aI,
                topRightX: SI,
                topRightZ: fI
              })
            }
            const SI = new hI(aI);
            return {
              decodedFixedPointPrefabsForChunk: KI,
              nearestFixedPrefabInfoForChunk: XI.q.create(this.jy, [II, LI], AI.h.NumFields, SI)
            }
          }
          static smoothHeightmapForFixedPointPrefab(II, LI, eI, XI) {
            if (null === XI) return null;
            const aI = XI.getOrGenerate(II, LI, AI.h.DistanceToNearestFixedPrefab);
            if (aI > pI) return null;
            let KI = aI / pI;
            KI *= KI;
            const SI = XI.getOrGenerate(II, LI, AI.h.HeightOfNearestFixedPrefab);
            return Math.floor(eI * KI + (1 - KI) * SI)
          }
          static isNearFixedPointPrefab(II, LI, eI) {
            if (null === eI) return !1;
            return eI.getOrGenerate(II, LI, AI.h.DistanceToNearestFixedPrefab) <= pI
          }
          static isWithinFixedPointPrefab(II, LI, eI) {
            if (null === eI) return !1;
            return 0 === eI.getOrGenerate(II, LI, AI.h.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(II, LI, eI, AI) {
            const {
              bottomLeftX: XI,
              bottomLeftZ: aI,
              floorY: KI,
              ceilingY: SI,
              topRightX: fI,
              topRightZ: GI
            } = AI;
            if (II < XI || fI < II || LI < KI || SI < LI || eI < aI || GI < eI) return 0;
            const uI = II - XI,
              yI = LI - KI,
              TI = eI - aI;
            return AI.decodedPrefabSchematic.get(uI, yI, TI)
          }
          getKeyForChunk(II, LI) {
            return `${II}|${LI}`
          }
          getDecodedPrefabSchematic(II) {
            const LI = II.name,
              eI = BI.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(LI);
            if (!(0, SI.G)(eI)) return eI;
            const {
              dimensions: AI
            } = II, XI = GI()(new Uint16Array(AI.x * AI.y * AI.z), [AI.x, AI.y, AI.z]);
            for (let aI = 0; aI < AI.x; aI += SI.x)
              for (let LI = 0; LI < AI.y; LI += SI.x)
                for (let eI = 0; eI < AI.z; eI += SI.x) {
                  const KI = GI()(new Uint16Array(SI.x * SI.x * SI.x), [SI.x, SI.x, SI.x]),
                    fI = II.getRLEChunk((0, SI.N)(aI), (0, SI.N)(LI), (0, SI.N)(eI));
                  uI.decode(fI, KI.data);
                  const yI = Math.min(SI.x, AI.x - aI),
                    TI = Math.min(SI.x, AI.y - LI),
                    HI = Math.min(SI.x, AI.z - eI);
                  for (let II = 0; II < yI; II++)
                    for (let AI = 0; AI < TI; AI++)
                      for (let SI = 0; SI < HI; SI++) {
                        const fI = KI.get(II, AI, SI),
                          GI = aI + II,
                          uI = LI + AI,
                          yI = eI + SI;
                        XI.set(GI, uI, yI, fI)
                      }
                }
            return BI.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(LI, XI), XI
          }
        }
        BI.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(KI())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class hI {
          constructor(II) {
            this.fixedPointPrefabsForChunk = II
          }
          generateAndSet(II, LI, eI) {
            let XI = pI + 1,
              aI = 0;
            for (const AI of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: eI,
                bottomLeftZ: KI,
                topRightX: SI,
                topRightZ: fI
              } = AI, GI = Math.max(eI - II, 0, II - SI) + Math.max(KI - LI, 0, LI - fI);
              GI < XI && (XI = GI, aI = AI.floorY)
            }
            eI.set(II, LI, AI.h.DistanceToNearestFixedPrefab, XI), eI.set(II, LI, AI.h.HeightOfNearestFixedPrefab, aI)
          }
        }
        const pI = 12
      },
      66278: (II, LI, eI) => {
        eI.d(LI, {
          e: () => KI
        });
        var AI = eI(66221),
          XI = eI(66283),
          aI = eI(3844);
        class KI {
          constructor(II, LI, eI, AI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI) {
            let {
              cactusChance: JI,
              maxCactusHeight: BI
            } = vI;
            this.columnRandom = new aI.g(""), this.flowerPatchRandom = new aI.g(""), this.cactusRandom = new aI.g(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.jy = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = II, this.seed = eI, this.grassChance = AI, this.tallGrassChance = KI, this.cornChance = SI, this.spectralGrassChance = fI, this.pineGrassChance = GI, this.pineFernChance = uI, this.jungleTallGrassChance = yI, this.catnipChance = TI, this.autumnFernChance = HI, this.cactusChance = JI, this.maxCactusHeight = BI, this.jy = LI, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: cI.dandelionChance,
              insidePatchSpawnChance: cI.defaultFlowerInsidePatchSpawnChance,
              patchRadius: cI.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: cI.poppyChance,
              insidePatchSpawnChance: cI.defaultFlowerInsidePatchSpawnChance,
              patchRadius: cI.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: cI.forgetMeNotChance,
              insidePatchSpawnChance: cI.defaultFlowerInsidePatchSpawnChance,
              patchRadius: cI.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: cI.redTulipChance,
              insidePatchSpawnChance: cI.defaultFlowerInsidePatchSpawnChance,
              patchRadius: cI.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: cI.pinkTulipChance,
              insidePatchSpawnChance: cI.defaultFlowerInsidePatchSpawnChance,
              patchRadius: cI.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: cI.whiteTulipChance,
              insidePatchSpawnChance: cI.defaultFlowerInsidePatchSpawnChance,
              patchRadius: cI.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: cI.orangeTulipChance,
              insidePatchSpawnChance: cI.defaultFlowerInsidePatchSpawnChance,
              patchRadius: cI.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: cI.daisyChance,
              insidePatchSpawnChance: cI.defaultFlowerInsidePatchSpawnChance,
              patchRadius: cI.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: cI.alliumChance,
              insidePatchSpawnChance: cI.defaultFlowerInsidePatchSpawnChance,
              patchRadius: cI.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: cI.shadowRoseChance,
              insidePatchSpawnChance: cI.defaultFlowerInsidePatchSpawnChance,
              patchRadius: cI.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: cI.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: cI.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: cI.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: cI.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: cI.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: cI.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: cI.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: cI.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: cI.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: cI.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: cI.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: cI.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: cI.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: cI.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: cI.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: cI.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: XI
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, XI);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: XI
              }
              of this.flowerInfos) this.totalFlowerPatchChance += XI;
            this.doFlowerGen = null !== cI.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new XI.d("flwrPtch", cI.flowerPatchDistApart, !1, !0, eI, 4, LI)), this.grassId = II.Grass.id, this.tallGrassId = II["Tall Grass"].id, this.tallGrassTopId = II["Tall Grass|Top"].id, this.cornSeedsId = II["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = II["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = II["Spectral Grass"].id, this.pineGrassId = II["Pine Grass"].id, this.pineFernId = II["Pine Fern"].id, this.jungleTallGrassId = II["Jungle Tall Grass"].id, this.jungleTallGrassTopId = II["Jungle Tall Grass|Top"].id, this.catnipId = II.Catnip.id, this.autumnFernId = II["Autumn Fern"].id, this.cactusId = II.Cactus.id, this.fatCactusId = II["Fat Cactus"].id
          }
          addBiomeFloraToColumn(II, LI, eI, XI, aI, KI, SI) {
            if (SI + 3 >= aI && SI + 1 < aI + this.jy) {
              const fI = this.columnRandom;
              fI.reseed(`${XI}${KI}${this.seed}flora`);
              const GI = fI.next();
              if (GI < this.grassChance) {
                const AI = SI + 1 - aI;
                0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.grassId)
              } else {
                if (GI < this.grassChance + this.tallGrassChance) {
                  {
                    const AI = SI + 1 - aI;
                    0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.tallGrassId)
                  } {
                    const AI = SI + 2 - aI;
                    0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.tallGrassTopId)
                  }
                  return
                }
                if (GI < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const AI = SI + 1 - aI;
                    0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.cornSeedsId)
                  } {
                    const AI = SI + 2 - aI;
                    0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.cornPlantId)
                  } {
                    const AI = SI + 3 - aI;
                    0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.cornPlantId)
                  }
                  return
                }
                if (GI < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const AI = SI + 1 - aI;
                  0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.spectralGrassId)
                } else if (GI < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const AI = SI + 1 - aI;
                  0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.pineGrassId)
                } else if (GI < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const AI = SI + 1 - aI;
                  0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.pineFernId)
                } else {
                  if (GI < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const AI = SI + 1 - aI;
                      0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.jungleTallGrassId)
                    } {
                      const AI = SI + 2 - aI;
                      0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (GI < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const AI = SI + 1 - aI;
                    0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.catnipId)
                  } else if (GI < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const AI = SI + 1 - aI;
                    0 <= AI && AI < this.jy && II.set(XI - LI, AI, KI - eI, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && SI + 1 >= aI) {
                const GI = this.flowerPatchPointGen.getClosestPoint(XI, KI),
                  uI = (0, AI.E)(GI, XI, KI);
                if (uI < this.maxPatchRadius) {
                  const AI = this.flowerPatchRandom;
                  AI.reseed(`${GI[0]}${GI[1]}${this.seed}flowerpatch`);
                  const yI = Math.floor(AI.next() * this.totalFlowerPatchChance);
                  let TI = 0,
                    HI = 0;
                  for (; TI <= yI;) TI += this.flowerInfos[HI].patchChance, HI++;
                  const vI = this.flowerInfos[HI - 1];
                  if (uI < vI.patchRadius && fI.next() < vI.insidePatchSpawnChance) {
                    const AI = vI.flower;
                    II.set(XI - LI, SI + 1 - aI, KI - eI, this.blockMetadata[AI].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const AI = this.cactusRandom;
              AI.reseed(`${XI}${KI}${this.seed}cactus`);
              const fI = AI.next();
              if (fI < this.cactusChance) {
                const GI = Math.floor(AI.next() * (this.maxCactusHeight - 1)) + 1,
                  uI = Math.min(SI + GI + 1, aI + this.jy),
                  yI = fI < this.cactusChance * (2 / 3);
                for (let AI = Math.max(SI + 1, aI); AI < uI; AI++) II.set(XI - LI, AI - aI, KI - eI, yI ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66213: (II, LI, eI) => {
        eI.d(LI, {
          c: () => GI,
          e: () => fI,
          i: () => SI
        });
        var AI = eI(66221),
          XI = eI(66240),
          aI = eI(66225),
          KI = eI(66248);

        function SI(II) {
          return new AI.g([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${II}GlobalHeightmapOffset`)
        }
        class fI {
          constructor(II) {
            this.globalHeightmap = II
          }
          getNoWaterHeightmapVal(II, LI, eI) {
            const AI = II,
              XI = LI;
            let aI = 0;
            for (const {
                biome: SI,
                weight: fI
              }
              of eI) aI += SI.getHeightmapVal(AI, XI) * fI;
            const KI = this.globalHeightmap.getOctaves(AI, XI);
            return Math.floor(aI) + Math.floor(KI)
          }
        }
        class GI {
          constructor(II, LI, eI, AI, XI) {
            this.closestBiomesForChunk = II, this.nearestFixedPrefabInfoForChunk = LI, this.noWaterHeightmapGenerator = eI, this.heightmapPerturb = AI, this.waterBodyGenerator = XI
          }
          generateAndSet(II, LI, eI) {
            const AI = this.closestBiomesForChunk.getOrGenerate(II, LI),
              XI = Math.floor(this.heightmapPerturb.getOctaves(II, LI)),
              KI = Math.floor(this.heightmapPerturb.getOctaves(II + 200, LI + 778)),
              SI = this.waterBodyGenerator.columnMayHaveScatteredLakes(AI, II, LI),
              fI = this.getWithWaterHeightmapVal(II + XI, LI + KI, AI, SI);
            let {
              groundHeight: GI,
              waterHeight: uI,
              cavesAllowedBelowY: yI,
              isLake: TI
            } = fI;
            const HI = AI[0].biome.carveGround(II, LI, GI);
            null !== HI && (GI = HI, uI = aI.p, yI = HI - aI.f, TI = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(II, LI, XI, KI, eI, GI, uI, yI, TI)
          }
          getWithWaterHeightmapVal(II, LI, eI, AI) {
            const XI = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(II, LI, eI),
              {
                distFromWater: KI,
                waterRadius: SI,
                waterHeight: fI,
                waterbedHeight: GI,
                isLake: uI,
                needOutsideWaterDist: yI
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(II, LI, AI);
            let TI = 0,
              HI = aI.p,
              vI = aI.l,
              cI = 0;
            const JI = SI + yI;
            if (KI <= JI) {
              const II = SI + 4,
                LI = fI + 2;
              if (KI <= SI) {
                let II = KI / SI;
                uI ? (II *= II * II, TI = Math.floor(GI + (fI - GI) * II - 2)) : (II *= II, TI = Math.floor(GI + (fI - GI) * II)), HI = fI, cI = uI ? 1 : 0;
                const LI = eI[0].biome.waterKept;
                LI < 1 && (HI = GI + Math.floor((fI - GI) * LI), TI >= HI && (HI = aI.p, cI = aI.j))
              } else if (KI <= II) {
                const eI = (KI - SI) / (II - SI);
                TI = fI + Math.ceil((LI - fI) * eI)
              } else {
                const eI = (KI - II) / (JI - II);
                TI = LI + Math.ceil((XI - LI) * eI)
              }
              vI = TI - aI.f
            } else TI = XI;
            return {
              groundHeight: TI,
              waterHeight: HI,
              cavesAllowedBelowY: vI,
              isLake: cI
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(II, LI, eI, AI, SI, fI, GI, uI, yI) {
            const TI = KI.c.smoothHeightmapForFixedPointPrefab(Math.round(II + eI / 4), Math.round(LI + AI / 4), fI, this.nearestFixedPrefabInfoForChunk);
            null !== TI && GI > (fI = TI) && (GI = aI.p, yI = 0), SI.set(II, LI, XI.f.GroundHeight, fI), SI.set(II, LI, XI.f.WaterHeight, GI), SI.set(II, LI, XI.f.CavesAllowedBelowY, uI), SI.set(II, LI, XI.f.IsLake, yI), this.shouldCurtailCave(II, LI, null !== TI) && SI.set(II, LI, XI.f.CavesAllowedBelowY, fI - aI.f)
          }
          shouldCurtailCave(II, LI, eI) {
            if (eI) return !0;
            const AI = Math.max(Math.abs(II), Math.abs(LI));
            if (AI < 50) return !0;
            const XI = Math.min(Math.abs((II - 300) % 1e3), 1e3 - Math.abs((II - 300) % 1e3)),
              aI = Math.min(Math.abs((LI - 300) % 1e3), 1e3 - Math.abs((LI - 300) % 1e3));
            return AI > 1e4 && Math.max(XI, aI) < 50
          }
        }
      },
      66283: (II, LI, eI) => {
        eI.d(LI, {
          d: () => uI
        });
        var AI = eI(66221),
          XI = eI(66290),
          aI = eI.n(XI),
          KI = eI(3844),
          SI = eI(66326),
          fI = eI(66234);
        const GI = new SI.b("point cells", 500, 6e4);
        class uI {
          constructor(II, LI, eI, AI, XI, aI, KI) {
            let SI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              uI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              yI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = II, this.seed = XI, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = GI.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, fI.T)(), console.assert(Number.isInteger(LI)), this.minDist = LI, this.variableDensitySettings = SI, this.customCellGap = yI, this.useJitteredGrid = uI, this.gridSize = Math.floor(Math.sqrt(aI * Math.pow(LI, 2))), uI) {
              const II = this.gridSize % LI;
              0 !== II && (this.gridSize += LI - II)
            } else {
              const II = this.gridSize % KI;
              0 !== II && (this.gridSize += KI - II)
            }
            this.useIsPoint = eI, this.useKthClosestPoint = AI
          }
          assertReachableFromChunkCentre(II, LI) {
            const eI = II / 2 + LI - 1;
            if (this.gridSize < eI) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${eI} (chunkSize=${II}, halfBox=${LI}). Points near chunk edges would be missed.`)
          }
          isPoint(II, LI) {
            const eI = this.getCellCoordFromGlobalCoord(II, LI),
              {
                pointsSet: AI
              } = this.getCell(eI[0], eI[1]);
            return !!AI.has((0, SI.d)(II, LI))
          }
          getClosestPoint(II, LI) {
            const eI = this.getCellCoordFromGlobalCoord(II, LI),
              XI = this.getCell(eI[0], eI[1]),
              aI = this._getPointsSurroundingCell(eI, XI);
            let KI = [0, 0],
              SI = 1e4;
            for (const fI of aI) {
              const eI = (0, AI.G)(fI, II, LI);
              eI < SI && (KI = fI, SI = eI)
            }
            return KI
          }
          getKClosestPointsWithWeights(II, LI, eI) {
            const AI = this.getCellCoordFromGlobalCoord(II, LI),
              XI = this.getCell(AI[0], AI[1]);
            return this._getPointsSurroundingCell(AI, XI), this._getClosestPointsForGeneratedCell(XI, II, LI, eI)
          }
          getPointsAroundPoint(II, LI) {
            const eI = this.getCellCoordFromGlobalCoord(II, LI),
              AI = this.getCell(eI[0], eI[1]);
            return this._getPointsSurroundingCell(eI, AI)
          }
          _getPointsSurroundingCell(II, LI) {
            if (!LI.surroundingPoints) {
              const aI = [...LI.points];
              for (let LI = II[0] - 1; LI <= II[0] + 1; LI++)
                for (let KI = II[1] - 1; KI <= II[1] + 1; KI++) AI = LI, XI = KI, ((eI = II)[0] !== AI || eI[1] !== XI) && aI.push(...this.getCell(LI, KI).points);
              LI.surroundingPoints = aI
            }
            var eI, AI, XI;
            return LI.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(II, LI, eI, XI) {
            let aI = [0, 0],
              KI = 1e5;
            for (const GI of II.surroundingPoints) {
              const II = (0, AI.G)(GI, LI, eI);
              II < KI && (aI = GI, KI = II)
            }
            const SI = [{
              pt: aI,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let fI = XI;
            for (let GI = 0; GI < II.surroundingPoints.length; GI++) {
              const uI = II.surroundingPoints[GI];
              if (uI[0] === aI[0] && uI[1] === aI[1]) continue;
              const yI = (0, AI.G)(uI, LI, eI) - KI;
              yI < XI && (SI.push({
                pt: uI,
                distDiffFromFirstPt: yI,
                weight: 0
              }), fI += XI - yI)
            }
            for (const AI of SI) AI.weight = (XI - AI.distDiffFromFirstPt) / fI;
            return SI
          }
          getCellCoordFromGlobalCoord(II, LI) {
            return this._tempCellCoord[0] = Math.floor(II / this.gridSize), this._tempCellCoord[1] = Math.floor(LI / this.gridSize), this._tempCellCoord
          }
          getCell(II, LI) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === II && this.mostRecentlyAccessedCell.coord[1] === LI) return this.mostRecentlyAccessedCell;
            const eI = this.cachedCells.get(II, LI);
            if (eI) return this.mostRecentlyAccessedCell = eI, eI;
            const {
              points: AI,
              pointsSet: XI
            } = this.generateRandomPointsForCell(II, LI), aI = {
              coord: [II, LI],
              points: AI,
              pointsSet: XI,
              surroundingPoints: null
            };
            return this.cachedCells.set(II, LI, aI), this.mostRecentlyAccessedCell = aI, aI
          }
          generateRandomPointsForCell(II, LI) {
            const eI = II * this.gridSize,
              AI = LI * this.gridSize;
            let XI;
            const fI = this.useJitteredGrid ? null : this.poissonCell(II, LI, eI, AI),
              GI = null === fI ? null : this.backendPoints(fI, eI, AI);
            if (null !== GI) {
              XI = [];
              for (let II = 0; II + 1 < GI.length; II += 2) XI.push([GI[II], GI[II + 1]])
            } else if (null !== fI) {
              const II = new KI.g(fI.seed),
                LI = () => II.next();
              let SI;
              const {
                shapeSize: GI,
                variable: uI
              } = fI;
              SI = null === uI ? new(aI())({
                shape: [GI, GI],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, LI) : new(aI())({
                shape: [GI, GI],
                minDistance: uI.min,
                maxDistance: uI.max,
                tries: 10,
                distanceFunction: II => uI.ku(II[0], II[1])
              }, LI);
              XI = SI.fill().map((II => [Math.floor(eI + II[0]), Math.floor(AI + II[1])]))
            } else {
              const aI = new KI.g(`${II}${LI}${this.seed}jitter`);
              XI = [];
              const SI = eI + this.gridSize,
                fI = AI + this.gridSize;
              for (let II = eI; II < SI; II += this.minDist)
                for (let LI = AI; LI < fI; LI += this.minDist) {
                  const eI = II + Math.floor(aI.next() * this.minDist),
                    AI = LI + Math.floor(aI.next() * this.minDist);
                  XI.push([eI, AI])
                }
            }
            let uI;
            if (this.useIsPoint) {
              uI = new Set;
              for (const II of XI) uI.add((0, SI.d)(II[0], II[1]))
            }
            return {
              pointsSet: uI,
              points: this.useKthClosestPoint ? XI : null
            }
          }
          poissonCell(II, LI, eI, AI) {
            const XI = `${II}${LI}${this.seed}pts`,
              aI = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: XI,
              shapeSize: aI,
              variable: null
            };
            const {
              func: KI,
              min: SI,
              max: fI
            } = this.variableDensitySettings, GI = fI - SI;
            return {
              seed: XI,
              shapeSize: aI,
              variable: {
                min: SI,
                max: fI,
                ku: (II, LI) => (KI([II + eI, LI + AI]) - SI) / GI
              }
            }
          }
          backendPoints(II, LI, eI) {
            let {
              seed: AI,
              shapeSize: XI,
              variable: aI
            } = II;
            const KI = this.backend;
            return null === KI ? null : null === aI ? KI.poissonCell(AI, LI, eI, XI, this.minDist) : KI.poissonCellVariable(AI, LI, eI, XI, aI.min, aI.max, aI.ku)
          }
        }
      },
      66336: (II, LI, eI) => {
        eI.r(LI), eI.d(LI, {
          WorldGenerator: () => uA
        });
        var AI = eI(66221),
          XI = eI(66283),
          aI = eI(66240),
          KI = eI(66225),
          SI = eI(43240),
          fI = eI(725),
          GI = eI(3844);
        class uI {
          constructor(II, LI, eI, AI) {
            this.jy = II, this.pointsGenerator = LI, this.seed = AI, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * eI / this.jy) + 1
          }
          getChunkCoordFromGlobalCoord(II, LI) {
            return this.tempChunkCoord[0] = Math.floor(II / this.jy), this.tempChunkCoord[1] = Math.floor(LI / this.jy), this.tempChunkCoord
          }
          getSurroundingFeatures(II, LI) {
            const eI = this.getChunkCoordFromGlobalCoord(II, LI),
              AI = [];
            for (let XI = eI[0] - this.chunkSearchRadius; XI <= eI[0] + this.chunkSearchRadius; XI++)
              for (let II = eI[1] - this.chunkSearchRadius; II <= eI[1] + this.chunkSearchRadius; II++) this.pointsGenerator.isPoint(XI, II) && AI.push(this.getRandomPointInChunk(XI, II));
            return AI
          }
          getRandomPointInChunk(II, LI) {
            const eI = II * this.jy,
              AI = LI * this.jy,
              XI = new GI.g(`${II}|${LI}|${this.seed}`);
            return [eI + Math.floor(XI.next() * this.jy), AI + Math.floor(XI.next() * this.jy)]
          }
        }
        var yI = eI(66326),
          TI = eI(66234);
        class HI {
          constructor(II, LI, eI, AI) {
            this.numCaveTypes = II, this.caveTypeToBlockIds = LI, this.caveTypePrioritization = eI, this.jy = AI
          }
        }
        class vI extends HI {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, eI, AI), this.data = XI
          }
          getOrGenerate(II, LI, eI, AI) {
            return this.data.getOrGenerate(II, LI, eI, AI)
          }
          viewJustInnerChunk() {
            return new cI(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.jy, this.data.viewJustInnerChunk())
          }
        }
        class cI extends HI {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, eI, AI), this.data = XI
          }
          getOrGenerate(II, LI, eI, AI) {
            return this.data.get(II, LI, eI, AI)
          }
          int16DataAt(II, LI) {
            var eI, AI, XI;
            return null !== (eI = null === (AI = (XI = this.data).int16DataAt) || void 0 === AI ? void 0 : AI.call(XI, II, LI)) && void 0 !== eI ? eI : null
          }
        }

        function JI(II) {
          const LI = II.high - II.low;
          return {
            low: II.low,
            high: II.high,
            midpoint: (II.low + II.high) / 2,
            width: LI,
            halfWidth: LI / 2
          }
        }
        const BI = new Float64Array(2 * fI.x * fI.x);
        class hI {
          constructor(II, LI, eI, AI) {
            this.jy = LI, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new wI(II, LI, eI, AI), this.native = LI === fI.x && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, TI.M)(II) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(II, LI, eI, AI) {
            for (let XI = 0; XI < AI.numCaveTypes; XI++) {
              const KI = AI.getOrGenerate(II, eI, XI, aI.b.FloorY),
                SI = AI.getOrGenerate(II, eI, XI, aI.b.CeilingY);
              if (KI <= LI && LI <= SI) return !0
            }
            return !1
          }
          static addCavesToChunk(II, LI, eI, AI, XI, SI) {
            const fI = new GI.g(`caveBlocks${LI}|${eI}|${AI}`);
            for (let GI = LI; GI < LI + SI.jy; GI++)
              for (let uI = AI; uI < AI + SI.jy; uI++) {
                const yI = XI.get(GI, uI, aI.f.GroundHeight);
                for (const XI of SI.caveTypePrioritization) {
                  const TI = SI.getOrGenerate(GI, uI, XI, aI.b.FloorY);
                  if (TI === KI.m) continue;
                  const HI = SI.getOrGenerate(GI, uI, XI, aI.b.CeilingY),
                    vI = Math.min(HI + 1, eI + SI.jy, yI + 1),
                    cI = SI.caveTypeToBlockIds[XI];
                  for (let XI = Math.max(TI, eI); XI < vI; XI++) {
                    const aI = "number" === typeof cI ? cI : cI.sample(fI);
                    II.set(GI - LI, XI - eI, uI - AI, aI)
                  }
                }
              }
          }
          getCaveHeightmapVals(II, LI, eI) {
            const XI = null === this.native ? null : hI.nativeChunk(this.native, II, LI, eI);
            if (null !== XI) return this.getCaveHeightmapValsFromInner(II, LI, eI, XI);
            const KI = new zI(this.caveMetadataForChunkCache, eI, this.jy),
              {
                numCaveTypes: SI,
                caveTypeToBlockId: fI,
                caveTypePrioritization: GI
              } = this.caveMetadataForChunkCache,
              uI = AI.b.create(this.jy, [II, LI], SI, aI.b.NumFields, KI);
            return new vI(SI, fI, GI, this.jy, uI)
          }
          getCaveHeightmapValsFromInner(II, LI, eI, XI) {
            const KI = new zI(this.caveMetadataForChunkCache, eI, this.jy),
              {
                numCaveTypes: SI,
                caveTypeToBlockId: fI,
                caveTypePrioritization: GI
              } = this.caveMetadataForChunkCache,
              uI = null === this.native ? KI : new pI(this.native, eI, KI),
              yI = AI.b.fromInner(XI, this.jy, [II, LI], SI, aI.b.NumFields, uI);
            return new vI(SI, fI, GI, this.jy, yI)
          }
          static nativeChunk(II, LI, eI, AI) {
            const XI = BI,
              KI = fI.x * fI.x;
            let SI = 0;
            for (let GI = LI; GI < LI + fI.x; GI++)
              for (let II = eI; II < eI + fI.x; II++) XI[SI] = AI.getOrGenerate(GI, II, aI.f.GroundHeight), XI[KI + SI] = AI.getOrGenerate(GI, II, aI.f.CavesAllowedBelowY), SI++;
            return II.chunk(LI, eI, XI)
          }
        }
        class pI {
          constructor(II, LI, eI) {
            this.native = II, this.heightmapVals = LI, this.js = eI
          }
          generateAndSet(II, LI, eI) {
            const AI = this.heightmapVals.getOrGenerate(II, LI, aI.f.GroundHeight),
              XI = this.heightmapVals.getOrGenerate(II, LI, aI.f.CavesAllowedBelowY),
              KI = this.native.column(II, LI, AI, XI);
            if (null !== KI)
              for (let SI = 0; SI < 16; SI++) eI.set(II, LI, SI, aI.b.FloorY, KI[2 * SI]), eI.set(II, LI, SI, aI.b.CeilingY, KI[2 * SI + 1]);
            else this.js.generateAndSet(II, LI, eI)
          }
        }
        class zI {
          constructor(II, LI, eI) {
            if (this.caveMetadataForChunkCache = II, this.heightmapVals = LI, this.caveGeneratorsPerChunk = [], eI !== fI.x) throw new Error(`Cave generation is not supported for chunk sizes other than ${fI.x}`)
          }
          generateAndSet(II, LI, eI) {
            const AI = (0, fI.N)(II),
              XI = (0, fI.N)(LI);
            this.getOrCreateCaveGeneratorForChunk(AI, XI).generateAndSet(II, LI, eI)
          }
          getOrCreateCaveGeneratorForChunk(II, LI) {
            return void 0 === this.caveGeneratorsPerChunk[II] && (this.caveGeneratorsPerChunk[II] = []), void 0 === this.caveGeneratorsPerChunk[II][LI] && (this.caveGeneratorsPerChunk[II][LI] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(II, LI, this.heightmapVals)), this.caveGeneratorsPerChunk[II][LI]
          }
        }
        class dI {
          constructor(II, LI, eI, AI, XI, aI) {
            this.heightmapVals = II, this.spaghettiCaveMetadataForChunk = LI, this.pitCaveMetadataForChunk = eI, this.ravineCaveMetadataForChunk = AI, this.sphereCaveMetadataForChunk = XI, this.numCaveTypes = aI
          }
          generateAndSet(II, LI, eI) {
            this.setDefaultCaves(II, LI, eI), this.generateAndSetSpaghettiCaves(II, LI, eI), this.generateAndSetPitCaves(II, LI, eI), this.generateAndSetRavineCaves(II, LI, eI), this.generateAndSetSphereCaves(II, LI, eI), this.removeCavesNearWater(II, LI, eI)
          }
          setDefaultCaves(II, LI, eI) {
            for (let AI = 0; AI < this.numCaveTypes; AI++) eI.set(II, LI, AI, aI.b.FloorY, KI.m), eI.set(II, LI, AI, aI.b.CeilingY, KI.m)
          }
          generateAndSetSpaghettiCaves(II, LI, eI) {
            for (const AI of this.spaghettiCaveMetadataForChunk) {
              const XI = AI.caveEdgeNoiseGenerator.getOctaves(II, LI);
              if (XI >= dI.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const SI = AI.caveHeightNoiseGenerator.getOctaves(II, LI);
              if (SI === KI.b) continue;
              if (!(AI.caveHeightThreshold.low < SI && SI < AI.caveHeightThreshold.high)) continue;
              let fI;
              {
                let II = 1 - Math.abs(SI - AI.caveHeightThreshold.midpoint) / AI.caveHeightThreshold.halfWidth;
                II = Math.min(AI.caveHeightPercentageUpperBound, II), fI = AI.caveHeightMax * II
              }
              XI > 0 && (fI *= (dI.SPAGHETTI_CAVE_EDGE_CUTOFF - XI) / dI.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const GI = AI.caveXZPerturbNoiseGenerator.getOctaves(II, LI),
                uI = AI.caveXZPerturbNoiseGenerator.getOctaves(II + 980, LI - 370),
                yI = AI.caveYPerturbNoiseGenerator.getOctaves(II + GI, LI + uI),
                TI = Math.floor(AI.caveCentreY + yI - fI);
              let HI = Math.floor(AI.caveCentreY + yI + fI);
              HI + 1 === this.heightmapVals.getOrGenerate(II, LI, aI.f.GroundHeight) && HI++, eI.set(II, LI, AI.caveType, aI.b.FloorY, TI), eI.set(II, LI, AI.caveType, aI.b.CeilingY, HI)
            }
          }
          generateAndSetPitCaves(II, LI, eI) {
            for (const AI of this.pitCaveMetadataForChunk) {
              const XI = AI.pitMinX,
                KI = AI.pitMaxX,
                SI = AI.pitMinZ,
                fI = AI.pitMaxZ;
              if (II < AI.reachMinX || II > AI.reachMaxX || LI < AI.reachMinZ || LI > AI.reachMaxZ) continue;
              const GI = II + AI.pitXZPerturbNoiseGenerator.getOctaves(II, LI),
                uI = LI + AI.pitXZPerturbNoiseGenerator.getOctaves(II + 430, LI - 330);
              if (GI < XI || GI > KI || uI < SI || uI > fI) continue;
              const yI = null === AI.pitHeightPerturbNoiseGenerator,
                TI = AI.pitFloorYPerturbNoiseGenerator.getOctaves(II, LI),
                HI = yI ? 0 : AI.pitHeightPerturbNoiseGenerator.getOctaves(II, LI);
              let vI = AI.pitFloorY + TI,
                cI = AI.pitFloorY + AI.pitHeight + HI;
              const JI = 4,
                BI = Math.min(GI - XI, KI - GI),
                hI = Math.min(uI - SI, fI - uI),
                pI = Math.min(BI, hI);
              if (pI < JI) {
                const eI = 1 - pI / JI;
                vI += (5 + AI.pitMidpointYPerturbNoiseGenerator.getOctaves(II, LI)) * eI, yI || (cI -= (cI - vI) * eI)
              }
              vI = Math.floor(vI), cI = Math.floor(cI), (yI || cI + 1 === this.heightmapVals.getOrGenerate(II, LI, aI.f.GroundHeight)) && cI++;
              let zI = AI.caveType;
              null !== AI.wallType && (BI <= .9 || hI <= .9) ? zI = AI.wallType : AI.pitCeilingThickness > 0 && (cI -= AI.pitCeilingThickness, eI.set(II, LI, AI.ceilingType, aI.b.FloorY, cI), eI.set(II, LI, AI.ceilingType, aI.b.CeilingY, cI + AI.pitCeilingThickness)), eI.set(II, LI, zI, aI.b.FloorY, vI), eI.set(II, LI, zI, aI.b.CeilingY, cI)
            }
          }
          generateAndSetRavineCaves(II, LI, eI) {
            for (const XI of this.ravineCaveMetadataForChunk) {
              const KI = XI.ravineCentre,
                SI = XI.ravineWidth,
                fI = XI.ravineLength,
                GI = II - KI[0],
                uI = LI - KI[1];
              if (GI * GI + uI * uI > XI.reachDistanceSquared) continue;
              if (Math.abs(GI * XI.axisNormalX + uI * XI.axisNormalZ) > XI.reachFromAxis) continue;
              const yI = II + XI.ravineXZPerturbNoiseGenerator.getOctaves(II, LI),
                TI = LI + XI.ravineXZPerturbNoiseGenerator.getOctaves(II + 430, LI - 330),
                HI = (0, AI.G)(KI, yI, TI);
              if (HI > fI) continue;
              const vI = [yI, TI],
                cI = KI,
                JI = [KI[0] + XI.ravineDirection[0], KI[1] + XI.ravineDirection[1]],
                BI = (0, AI.w)(vI, cI, JI),
                hI = SI * (1 - HI / fI);
              if (BI > hI) continue;
              const pI = XI.ravineYPerturbNoiseGenerator.getOctaves(II, LI);
              let zI = XI.ravineFloorY + pI,
                dI = XI.ravineFloorY + XI.ravineHeight + pI;
              const CI = 3,
                wI = hI - BI;
              if (wI < CI) {
                const II = 1 - wI / CI;
                zI += XI.ravineHeight * II
              }
              zI = Math.floor(zI), dI = Math.floor(dI), dI + 1 === this.heightmapVals.getOrGenerate(II, LI, aI.f.GroundHeight) && dI++, eI.set(II, LI, XI.caveType, aI.b.FloorY, zI), eI.set(II, LI, XI.caveType, aI.b.CeilingY, dI)
            }
          }
          generateAndSetSphereCaves(II, LI, eI) {
            for (const AI of this.sphereCaveMetadataForChunk) {
              const XI = II - AI.sphereCentreX,
                KI = LI - AI.sphereCentreZ;
              if (XI * XI + KI * KI > AI.reachDistanceSquared) continue;
              const SI = II + AI.sphereXZPerturbNoiseGenerator.getOctaves(II, LI),
                fI = LI + AI.sphereXZPerturbNoiseGenerator.getOctaves(II + 430, LI - 330),
                GI = AI.sphereCentreX - SI,
                uI = AI.sphereCentreZ - fI,
                yI = GI * GI + uI * uI;
              if (yI > AI.sphereRadiusSquared) continue;
              const TI = Math.sqrt(AI.sphereRadiusSquared - yI),
                HI = Math.floor(AI.sphereCentreY - TI);
              let vI = Math.floor(AI.sphereCentreY + TI);
              vI + 1 === this.heightmapVals.getOrGenerate(II, LI, aI.f.GroundHeight) && vI++, eI.set(II, LI, AI.caveType, aI.b.FloorY, HI), eI.set(II, LI, AI.caveType, aI.b.CeilingY, vI)
            }
          }
          removeCavesNearWater(II, LI, eI) {
            const AI = this.heightmapVals.getOrGenerate(II, LI, aI.f.CavesAllowedBelowY);
            if (AI !== KI.l)
              for (let XI = 0; XI < this.numCaveTypes; XI++) {
                if (eI.get(II, LI, XI, aI.b.CeilingY) <= AI) continue;
                eI.get(II, LI, XI, aI.b.FloorY) <= AI ? eI.set(II, LI, XI, aI.b.CeilingY, AI) : (eI.set(II, LI, XI, aI.b.FloorY, KI.m), eI.set(II, LI, XI, aI.b.CeilingY, KI.m))
              }
          }
        }
        dI.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const CI = new yI.b("cave chunk metadata", 100, 6e4);
        class wI {
          constructor(II, LI, eI, aI) {
            this.seed = II, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = CI.partition();
            let KI = 0;
            const SI = [],
              yI = [];
            {
              const {
                spaghettiCaveMetadata: LI,
                nextCaveType: eI
              } = function(II, LI) {
                const eI = {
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
                  XI = [...[{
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
                  }].map((II => ({
                    ...eI,
                    ...II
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
                  aI = [];
                for (let KI = 0; KI < XI.length; KI++) {
                  const eI = XI[KI];
                  let SI = 0;
                  for (const II of eI.caveYPerturbNoiseParams) SI += II.amplitude;
                  for (let XI = 0; XI < eI.count; XI++) aI.push({
                    caveType: LI++,
                    caveEdgeNoiseGenerator: new AI.g(eI.caveEdgeNoiseParams, `${II}CaveCutoff${KI}${XI}`),
                    caveHeightNoiseGenerator: new AI.k(eI.caveHeightNoiseParams, eI.caveHeightNoiseThresholdParams, `${II}Cave${KI}${XI}`),
                    caveHeightThreshold: JI(eI.caveHeightNoiseThresholdParams),
                    caveHeightMax: eI.caveHeightMax,
                    caveHeightPercentageUpperBound: eI.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new AI.g(eI.caveXZPerturbNoiseParams, `${II}CaveHeightPerturb${KI}${XI}`),
                    caveYPerturbNoiseGenerator: new AI.g(eI.caveYPerturbNoiseParams, `${II}CaveHeightNoise${KI}${XI}`),
                    caveCentreY: eI.caveCentreYMin + SI
                  })
                }
                return {
                  spaghettiCaveMetadata: aI,
                  nextCaveType: LI
                }
              }(II, KI);
              this.spaghettiCaveMetadata = LI, KI = eI
            } {
              const {
                pitCaveMetadata: TI,
                nextCaveType: HI
              } = function(II, LI, eI, aI, KI, SI, yI) {
                const TI = [{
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
                    fillBlockId: (0, fI.E)(aI, eI),
                    wallBlockIds: new GI.f([{
                      value: eI.Stone.id,
                      weight: 3
                    }, {
                      value: eI["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: eI.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  HI = [];
                for (const fI of TI) {
                  let eI = 0;
                  for (const II of fI.pitXZPerturbNoiseParams) eI += II.amplitude;
                  for (let aI = 0; aI < fI.count; aI++) {
                    const aI = HI.length,
                      TI = new AI.g(fI.pitXZPerturbNoiseParams, `${II}DistPitPerturb${aI}`),
                      vI = `${II}PitGen${aI}`,
                      cI = new XI.d("cavePit", fI.numChunksBetweenPits, !0, !1, vI, 100, LI),
                      JI = new uI(LI, cI, fI.pitMaxWidth + 2 * eI, vI);
                    console.assert(JI.chunkSearchRadius <= fI.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${JI.chunkSearchRadius} ${fI.numChunksBetweenPits/2}`);
                    const BI = new GI.i(fI.pitMinWidth, fI.pitMaxWidth),
                      hI = new GI.i(fI.pitMinFloorY, fI.pitMaxFloorY),
                      pI = new GI.i(fI.pitMinHeight, fI.pitMaxHeight),
                      zI = new AI.g(fI.pitFloorYPerturbNoiseParams, `${II}yPitPerturb${aI}`);
                    let dI = null;
                    null !== fI.pitHeightPerturbNoiseParams && (dI = new AI.g(fI.pitHeightPerturbNoiseParams, `${II}heightPitPerturb${aI}`));
                    const CI = new AI.g(fI.pitMidpointNoiseParams, `${II}edgesPitPerturb${aI}`),
                      wI = KI++;
                    SI[wI] = fI.fillBlockId;
                    let mI = null;
                    null !== fI.wallBlockIds && (mI = KI++, SI[mI] = fI.wallBlockIds);
                    let UI = null,
                      sI = null;
                    null !== fI.ceilingParams && (UI = KI++, sI = new GI.i(fI.ceilingParams.minThickness, fI.ceilingParams.maxThickness), SI[UI] = fI.ceilingParams.blockIds), void 0 !== fI.priority && (yI[wI] = fI.priority, null !== mI && (yI[mI] = fI.priority), null !== UI && (yI[UI] = fI.priority)), HI.push({
                      caveType: wI,
                      wallType: mI,
                      ceilingType: UI,
                      pitCeilingThicknessDistribution: sI,
                      pitPointGenerator: JI,
                      pitXZPerturbNoiseGenerator: TI,
                      pitWidthDistribution: BI,
                      pitLengthDistribution: BI,
                      pitFloorYDistribution: hI,
                      pitHeightDistribution: pI,
                      pitFloorYPerturbNoiseGenerator: zI,
                      pitHeightPerturbNoiseGenerator: dI,
                      pitMidpointYPerturbNoiseGenerator: CI
                    })
                  }
                }
                return {
                  pitCaveMetadata: HI,
                  nextCaveType: KI
                }
              }(II, LI, eI, aI, KI, SI, yI);
              this.pitCaveMetadata = TI, KI = HI
            } {
              const {
                ravineCaveMetadata: eI,
                nextCaveType: aI
              } = function(II, LI, eI) {
                const aI = {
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
                  KI = [];
                for (let SI = 0; SI < aI.count; SI++) {
                  const fI = aI,
                    yI = new AI.g(fI.ravineXZPerturbNoiseParams, `${II}DistRavPerturb${SI}`);
                  let TI = 0;
                  for (const II of fI.ravineXZPerturbNoiseParams) TI += II.amplitude;
                  const HI = new AI.g(fI.ravineYPerturbNoiseParams, `${II}yRavinePerturb${SI}`),
                    vI = `${II}RavineGen${SI}`,
                    cI = new XI.d("caveRav", fI.numChunksBetweenRavines, !0, !1, vI, 100, LI),
                    JI = new uI(LI, cI, Math.max(fI.ravineMaxLength, fI.ravineMaxWidth) + 2 * TI, vI);
                  console.assert(JI.chunkSearchRadius <= fI.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${JI.chunkSearchRadius} ${fI.numChunksBetweenRavines/2}`);
                  const BI = new GI.i(fI.ravineMinWidth, fI.ravineMaxWidth),
                    hI = new GI.i(fI.ravineMinLength, fI.ravineMaxLength),
                    pI = new GI.i(fI.ravineMinFloorY, fI.ravineMaxFloorY, !0),
                    zI = new GI.i(fI.ravineMinHeight, fI.ravineMaxHeight),
                    dI = new GI.j(-1, 1);
                  KI.push({
                    caveType: eI++,
                    ravinePointGenerator: JI,
                    ravineXZPerturbNoiseGenerator: yI,
                    ravineYPerturbNoiseGenerator: HI,
                    ravineWidthDistribution: BI,
                    ravineLengthDistribution: hI,
                    ravineFloorYDistribution: pI,
                    ravineHeightDistribution: zI,
                    ravineXZDirectionDistribution: dI
                  })
                }
                return {
                  ravineCaveMetadata: KI,
                  nextCaveType: eI
                }
              }(II, LI, KI);
              this.ravineCaveMetadata = eI, KI = aI
            } {
              const {
                sphereCaveMetadata: eI,
                nextCaveType: aI
              } = function(II, LI, eI) {
                const aI = {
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
                  KI = [];
                for (let SI = 0; SI < aI.count; SI++) {
                  const fI = aI,
                    yI = new AI.g(fI.sphereXZPerturbNoiseParams, `${II}DistSpherePerturb${SI}`);
                  let TI = 0;
                  for (const II of fI.sphereXZPerturbNoiseParams) TI += II.amplitude;
                  const HI = `${II}SphereGen${SI}`,
                    vI = new XI.d("caveSph", fI.numChunksBetweenSpheres, !0, !1, HI, 100, LI),
                    cI = new uI(LI, vI, 2 * (fI.sphereMaxRadius + TI), HI);
                  console.assert(cI.chunkSearchRadius <= fI.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${cI.chunkSearchRadius} ${fI.numChunksBetweenSpheres/2}`);
                  const JI = new GI.i(fI.sphereMinRadius, fI.sphereMaxRadius, !0),
                    BI = new GI.i(fI.sphereMinCentreY, fI.sphereMaxCentreY);
                  KI.push({
                    caveType: eI,
                    spherePointGenerator: cI,
                    sphereXZPerturbNoiseGenerator: yI,
                    sphereRadiusDistribution: JI,
                    sphereCentreYDistribution: BI
                  })
                }
                return {
                  sphereCaveMetadata: KI,
                  nextCaveType: eI
                }
              }(II, LI, KI);
              this.sphereCaveMetadata = eI, KI = aI
            }
            this.numCaveTypes = KI;
            for (let AI = 0; AI < this.numCaveTypes; AI++) void 0 === SI[AI] && (SI[AI] = 0), void 0 === yI[AI] && (yI[AI] = 0);
            this.caveTypeToBlockId = SI, this.caveTypePrioritization = yI.map(((II, LI) => ({
              caveType: LI,
              priority: II
            }))).sort(((II, LI) => II.priority - LI.priority)).map((II => {
              let {
                caveType: LI
              } = II;
              return LI
            }))
          }
          getOrCreateCaveGeneratorForChunk(II, LI, eI) {
            const AI = this.getOrBuildCaveMetadataForChunk(II, LI);
            return new dI(eI, AI.spaghettiCaveMetadataForChunk, AI.pitCaveMetadataForChunk, AI.ravineCaveMetadataForChunk, AI.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(II, LI) {
            const eI = this.perChunkCache.get(II, LI);
            if (!(0, fI.G)(eI)) return eI;
            const AI = [(0, fI.v)(II), (0, fI.v)(LI)],
              XI = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(AI),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(AI),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(AI)
              };
            return this.perChunkCache.set(II, LI, XI), XI
          }
          buildPitCaveMetadataForChunk(II) {
            const LI = [];
            for (let XI = 0; XI < this.pitCaveMetadata.length; XI++) {
              const aI = this.pitCaveMetadata[XI],
                KI = aI.pitPointGenerator.getSurroundingFeatures(II[0], II[1]);
              for (const II of KI) {
                var eI, AI;
                const KI = II[0],
                  SI = II[1],
                  fI = new GI.g(`pit${KI}|${SI}|${XI}${this.seed}`),
                  uI = aI.pitWidthDistribution.sample(fI) >> 1,
                  yI = aI.pitLengthDistribution.sample(fI) >> 1,
                  TI = KI - uI,
                  HI = KI + uI,
                  vI = SI - yI,
                  cI = SI + yI,
                  JI = aI.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  BI = aI.pitFloorYDistribution.sample(fI),
                  hI = aI.pitHeightDistribution.sample(fI),
                  pI = null !== (eI = null === (AI = aI.pitCeilingThicknessDistribution) || void 0 === AI ? void 0 : AI.sample(fI)) && void 0 !== eI ? eI : 0;
                LI.push({
                  caveType: aI.caveType,
                  wallType: aI.wallType,
                  ceilingType: aI.ceilingType,
                  pitCeilingThickness: pI,
                  pitMinX: TI,
                  pitMaxX: HI,
                  pitMinZ: vI,
                  pitMaxZ: cI,
                  reachMinX: TI - JI,
                  reachMaxX: HI + JI,
                  reachMinZ: vI - JI,
                  reachMaxZ: cI + JI,
                  pitFloorY: BI,
                  pitHeight: hI,
                  pitXZPerturbNoiseGenerator: aI.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: aI.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: aI.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: aI.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return LI
          }
          buildRavineCaveMetadataForChunk(II) {
            const LI = [];
            for (let eI = 0; eI < this.ravineCaveMetadata.length; eI++) {
              const XI = this.ravineCaveMetadata[eI],
                aI = XI.ravinePointGenerator.getSurroundingFeatures(II[0], II[1]);
              for (const II of aI) {
                const aI = II[0],
                  KI = II[1],
                  SI = new GI.g(`rav${aI}|${KI}|${eI}${this.seed}`),
                  fI = XI.ravineWidthDistribution.sample(SI),
                  uI = XI.ravineLengthDistribution.sample(SI),
                  yI = XI.ravineFloorYDistribution.sample(SI),
                  TI = XI.ravineHeightDistribution.sample(SI),
                  HI = [XI.ravineXZDirectionDistribution.sample(SI), XI.ravineXZDirectionDistribution.sample(SI)];
                (0, AI.F)(HI);
                const vI = Math.SQRT2 * XI.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  cI = uI + vI,
                  JI = Math.hypot(HI[0], HI[1]);
                LI.push({
                  caveType: XI.caveType,
                  ravineCentre: II,
                  ravineWidth: fI,
                  ravineLength: uI,
                  ravineFloorY: yI,
                  ravineHeight: TI,
                  ravineDirection: HI,
                  reachDistanceSquared: cI * cI,
                  axisNormalX: -HI[1] / JI,
                  axisNormalZ: HI[0] / JI,
                  reachFromAxis: Math.max(fI, 0) + vI,
                  ravineXZPerturbNoiseGenerator: XI.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: XI.ravineYPerturbNoiseGenerator
                })
              }
            }
            return LI
          }
          buildSphereCaveMetadataForChunk(II) {
            const LI = [];
            for (let eI = 0; eI < this.sphereCaveMetadata.length; eI++) {
              const AI = this.sphereCaveMetadata[eI],
                XI = AI.spherePointGenerator.getSurroundingFeatures(II[0], II[1]);
              for (const II of XI) {
                const XI = II[0],
                  aI = II[1],
                  KI = new GI.g(`sph${XI}|${aI}|${eI}${this.seed}`),
                  SI = AI.sphereRadiusDistribution.sample(KI),
                  fI = SI * SI,
                  uI = AI.sphereCentreYDistribution.sample(KI),
                  yI = SI + Math.SQRT2 * AI.sphereXZPerturbNoiseGenerator.maxMagnitude();
                LI.push({
                  caveType: AI.caveType,
                  sphereRadiusSquared: fI,
                  sphereCentreX: XI,
                  sphereCentreY: uI,
                  sphereCentreZ: aI,
                  reachDistanceSquared: yI * yI,
                  sphereXZPerturbNoiseGenerator: AI.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return LI
          }
        }
        var mI = eI(695),
          UI = eI(66259);
        class sI {
          constructor(II) {
            this.suffixMapping = void 0, this.suffixMapping = Object.fromEntries(Object.entries(II).map((II => {
              let [LI, eI] = II;
              const AI = eI.name;
              return void 0 !== WI[AI] ? [LI, AI] : [LI, AI.split(" ").at(-1)]
            })))
          }
          getPossibleEnchantmentsForItem(II) {
            var LI;
            return null !== (LI = WI[this.suffixMapping[II]]) && void 0 !== LI ? LI : []
          }
          chooseRandomEnchantmentAttributes(II, LI, eI, AI) {
            const XI = [...eI],
              aI = {
                enchantments: {},
                enchantmentTier: LI,
                id: AI
              },
              KI = FI[LI];
            for (let fI = 0; fI < KI; fI++) {
              var SI;
              if (0 === XI.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: LI
              } = aI, eI = XI[Math.floor(II.next() * XI.length)];
              LI[eI] = (null !== (SI = LI[eI]) && void 0 !== SI ? SI : 0) + 1, LI[eI] >= lI && XI.splice(XI.indexOf(eI), 1)
            }
            return aI
          }
        }
        const WI = {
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
          FI = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          lI = 3;
        const nI = [0, 90, 180, 270],
          DI = /^(meta\|rot\d)\|([lrud]+)$/,
          OI = "nesw",
          MI = /^meta\|([nesw]*)\|?(Stacked)?$/,
          NI = ["nx", "px", "ny", "py", "nz", "pz"],
          ZI = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          jI = /^meta\|conn\|([a-z_]+)$/;

        function QI(II, LI, eI) {
          const AI = new Set(II.split("_").map((II => {
            const [AI, XI, aI] = ZI[NI.indexOf(II)];
            let [KI, SI] = [AI, aI];
            eI && ([KI, SI] = [SI, KI]);
            for (let eI = 0; eI < LI; eI++)[KI, SI] = [-SI, KI];
            return ZI.findIndex((II => II[0] === KI && II[1] === XI && II[2] === SI))
          })));
          return NI.filter(((II, LI) => AI.has(LI))).join("_")
        }
        const iI = /(?:^| )Glass Pane$/,
          VI = /^Patterned .+ Glass Pane$/,
          EI = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          xI = /^meta\|arms\|([a-z_]+)$/,
          YI = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };
        const rI = function(II) {
          const LI = new WeakMap;
          return (eI, AI) => {
            let XI = LI.get(eI);
            return void 0 === XI && (XI = II(eI, AI), LI.set(eI, XI)), XI
          }
        }((II => new RI(II)));
        class RI {
          constructor(II) {
            this.blockMetadata = II, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const LI = new Set(Object.keys(II).map((LI => II[LI].id)));
            LI.add(0), this.maxBlockId = Math.max(...LI)
          }
          static
          for (II) {
            return rI(II)
          }
          getBlockIdMapping(II, LI) {
            const eI = this.getBlockIdMappingKey(II, LI);
            let AI = this.blockIdMappings.get(eI);
            return void 0 === AI && nI.includes(II) && (AI = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, II, LI), this.blockIdMappings.set(eI, AI)), AI
          }
          turnBlockId(II, LI, eI) {
            return this.mapBlockId(this.blockMetadata[II], LI, this.getRotationMapping(LI, eI), eI)
          }
          getBlockIdMappingKey(II, LI) {
            return `r${II}|m${Number(LI)}`
          }
          createBlockIdMapping(II, LI, eI, AI) {
            const XI = new Uint16Array(LI + 1),
              aI = this.getRotationMapping(eI, AI);
            for (const KI in II) {
              const LI = II[KI];
              XI[LI.id] = this.mapBlockId(LI, eI, aI, AI)
            }
            return XI
          }
          getRotationMapping(II, LI) {
            const eI = Math.round(II / 90),
              AI = new Uint8Array(4);
            for (let XI = 0; XI < 4; XI++) AI[XI] = (4 + XI - eI) % 4;
            if (LI) {
              let II = AI[0];
              AI[0] = AI[1], AI[1] = II, II = AI[2], AI[2] = AI[3], AI[3] = II
            }
            return AI
          }
          mapBlockId(II, LI, eI, AI) {
            var XI, aI, KI;
            const {
              blockMetadata: SI
            } = this, fI = Math.round(LI / 90), {
              id: GI,
              meta: uI
            } = II, {
              rot: yI,
              rootName: TI,
              metaStr: HI
            } = uI;
            let vI;
            const [, cI, JI] = null !== (XI = MI.exec(HI)) && void 0 !== XI ? XI : [], BI = !0 === (null === (aI = SI[TI]) || void 0 === aI ? void 0 : aI.connectedTexture) ? null === (KI = jI.exec(HI)) || void 0 === KI ? void 0 : KI[1] : void 0;
            var hI, pI;
            if (iI.test(TI)) vI = null !== (hI = null === (pI = SI[function(II, LI, eI, AI) {
              var XI, aI;
              const KI = null === (XI = xI.exec(LI)) || void 0 === XI ? void 0 : XI[1];
              if (void 0 !== KI) return `${II}|meta|arms|${QI(KI,eI,AI)}`;
              const [, SI = "z", fI] = null !== (aI = EI.exec(LI)) && void 0 !== aI ? aI : [], GI = (Number(AI) + eI) % 2 === 0 ? SI : "x" === SI ? "z" : "x";
              if (VI.test(II)) return "z" === GI ? II : `${II}|meta|x`;
              const uI = null !== fI && void 0 !== fI ? fI : YI[SI],
                yI = "none" === uI ? "" : QI(uI, eI, AI);
              return "z" === GI && yI === YI.z ? II : `${II}|meta|${GI}|${""===yI?"none":yI}`
            }(TI, HI, fI, AI)]) || void 0 === pI ? void 0 : pI.id) && void 0 !== hI ? hI : GI;
            else if (void 0 !== BI) {
              var zI, dI;
              vI = null !== (zI = null === (dI = SI[`${TI}|meta|conn|${QI(BI,fI,AI)}`]) || void 0 === dI ? void 0 : dI.id) && void 0 !== zI ? zI : GI
            } else if (void 0 !== cI) {
              var CI, wI;
              vI = null !== (CI = null === (wI = SI[`${TI}|meta|${[OI.split("").filter(((II,LI)=>cI.split("").some((II=>{const eI=OI.indexOf(II);return((AI?3-eI:eI)+fI)%4===LI})))).join(""),JI].filter(Boolean).join("|")}`]) || void 0 === wI ? void 0 : wI.id) && void 0 !== CI ? CI : GI
            } else if (null === yI) vI = GI;
            else {
              var mI, UI, sI;
              const II = eI[yI - 1] + 1;
              let LI = HI.replace(`rot${yI}`, `rot${II}`);
              AI && uI.stairsCorner && (LI = LI.replace(/(Left|Right)$/, (II => "Left" === II ? "Right" : "Left"))), AI && "Chest" === TI && (LI = LI.replace(/\|(left|right)$/, ((II, LI) => "left" === LI ? "|right" : "|left"))), AI && "door" === (null === (mI = SI[TI]) || void 0 === mI ? void 0 : mI.model) && (LI = LI.endsWith("|right") ? LI.slice(0, -6) : `${LI}|right`);
              const XI = DI.exec(LI);
              if (AI && null !== XI) {
                const II = "lrud".split("").filter((II => XI[2].includes("l" === II ? "r" : "r" === II ? "l" : II)));
                LI = `${XI[1]}|${II.join("")}`
              }
              const aI = `${TI}|${LI}`;
              if (vI = null !== (UI = null === (sI = SI[aI]) || void 0 === sI ? void 0 : sI.id) && void 0 !== UI ? UI : null, null === vI) {
                const II = SI[TI];
                vI = II.rootMetaDesc === aI ? II.id : GI
              }
            }
            return vI
          }
        }
        var qI = eI(66200),
          tI = eI.n(qI);
        let gI = (II, LI, eI) => {
            let AI = (2 << Math.log(II.length - 1) / Math.LN2) - 1,
              XI = -~(1.6 * AI * LI / II.length);
            return function() {
              let aI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LI,
                KI = "";
              for (;;) {
                let LI = eI(XI),
                  SI = 0 | XI;
                for (; SI--;)
                  if (KI += II[LI[SI] & AI] || "", KI.length === aI) return KI
              }
            }
          },
          PI = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var bI = eI(66248),
          kI = eI(66270),
          oI = eI(66334),
          IL = eI(66213);
        let LL = null;
        class eL {
          constructor(II, LI, eI, aI, KI, SI, fI, GI) {
            this.biomeSelector = II, this.noWaterHeightmapGenerator = LI, this.hydrology = eI, this.lakeRadiusNoiseModifier = aI, this.seed = KI, this.needOutsideWaterDist = fI, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, LL || (LL = new yI.b("scattered lakes", GI ? 4e3 : 500, 6e4)), this.lakes = LL.partition(), this.pointGenerator = new XI.d("oasisLake", this.distApart, !1, !0, `${KI}oasisLake`, 6, SI), this.lakeRadiusNoiseAmplitude = (0, AI.C)(aI)
          }
          getWaterGenInfo(II, LI, eI) {
            const XI = this.maxRadius + eI,
              aI = XI * XI;
            let KI, SI = null,
              fI = 0,
              GI = 0,
              uI = 1e4;
            for (const yI of this.pointGenerator.getPointsAroundPoint(II, LI)) {
              if ((0, AI.J)(yI, II, LI) > aI) continue;
              const eI = this.getLakeAtOrigin(yI);
              if (null === eI) continue;
              void 0 === KI && (KI = this.lakeRadiusNoiseModifier.getOctaves(II, LI) + this.lakeRadiusNoiseAmplitude);
              const XI = (0, AI.G)(eI.origin, II, LI),
                TI = KI * (eI.radius / this.maxRadius),
                HI = eI.radius - TI,
                vI = XI - HI;
              vI >= uI || (uI = vI, SI = eI, fI = XI, GI = HI)
            }
            return null === SI ? null : {
              distFromWater: fI,
              waterRadius: GI,
              waterHeight: SI.waterHeight,
              waterbedHeight: SI.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(II) {
            const LI = this.lakes.get(II[0], II[1]);
            if (!(0, fI.G)(LI)) return LI.lake;
            const eI = this.buildLake(II);
            return this.lakes.set(II[0], II[1], {
              lake: eI
            }), eI
          }
          buildLake(II) {
            const LI = this.biomeSelector.generate(II[0], II[1]);
            if (!LI[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: eI,
              maxRadius: AI,
              minGapFromHydrologyWater: XI
            } = this, aI = new GI.g(`${II[0]}|${II[1]}${this.seed}oasisLake`), KI = this.hydrology.getHydrologyWaterGenInfo(II[0], II[1]), SI = Math.floor(KI.distFromWater - KI.waterRadius - XI);
            if (SI < eI) return null;
            const fI = Math.min(eI + Math.floor(aI.next() * (AI - eI + 1)), SI),
              uI = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(II[0], II[1], LI) - 7);
            return {
              origin: [II[0], II[1]],
              radius: fI,
              waterHeight: uI,
              bedHeight: Math.floor(uI - (4 + .35 * fI))
            }
          }
        }
        class AL {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let XL = null;
        class aL {
          constructor(II, LI, eI, XI, aI, KI, SI, fI) {
            this.biomeSelector = II, this.noWaterHeightmapGenerator = LI, this.needOutsideWaterBodyDist = KI, this.se = fI, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, XL || (XL = new yI.b("water cells", SI ? 800 : 60, 6e4)), this.waterBodyInfos = XL.partition();
            const GI = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + KI + aI;
            this.cellCenterMaxOffset = this.gridSize / 2 - GI, this.seed = eI, this.lakeRadiusNoiseModifier = new AI.g([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${eI}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, AI.C)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new eL(II, LI, this, this.lakeRadiusNoiseModifier, eI, XI, KI, SI)
          }
          getInfoNeededForWaterGen(II, LI) {
            let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.se) return SL(this.needOutsideWaterBodyDist);
            const AI = this.getHydrologyWaterGenInfo(II, LI);
            if (!eI) return AI;
            const XI = this.scatteredLakes.getWaterGenInfo(II, LI, this.needOutsideWaterBodyDist);
            return null === XI || KL(AI) <= KL(XI) ? AI : XI
          }
          columnMayHaveScatteredLakes(II, LI, eI) {
            for (const {
                biome: AI
              }
              of II)
              if (AI.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(LI, eI)
          }
          getDistToScatteredLakeEdge(II, LI, eI) {
            const AI = this.scatteredLakes.getWaterGenInfo(II, LI, eI);
            return null === AI ? 1e4 : KL(AI)
          }
          getHydrologyWaterGenInfo(II, LI) {
            const eI = [II, LI],
              XI = this.getWaterInfo(II, LI, !0);
            let aI = 1e4,
              KI = 0,
              SI = 0,
              fI = 0,
              GI = 0,
              uI = 0,
              yI = 0;
            if (XI.downhill) {
              const {
                ku: II,
                fracAlong: LI,
                lineSegmentLength: TI
              } = (0, AI.z)(eI, XI.origin, XI.downhill.origin);
              KI = Math.floor(II);
              let HI = XI.incomingFlux;
              if (HI += LI * XI.selfFlux, fI = Math.min(1, HI / this.maxRiverSettings.atFlux), SI = Math.max(1, Math.ceil(fI * this.maxRiverSettings.width)), aI = KI - SI / 2, uI = XI.originNoWaterHeight + -3, XI.downhill.lakeInfo.hasLake) {
                yI = XI.downhill.lakeInfo.lakeWaterHeight;
                const II = TI - XI.downhill.lakeInfo.lakeRadius,
                  eI = TI * LI;
                GI = Math.min(1, eI / II)
              } else yI = XI.downhill.originNoWaterHeight + -3, GI = LI
            }
            for (const TI of XI.uphills) {
              const {
                ku: II,
                fracAlong: LI,
                lineSegmentLength: HI
              } = (0, AI.z)(eI, TI.origin, XI.origin), vI = Math.floor(II);
              let cI = TI.incomingFlux;
              cI += LI * TI.selfFlux;
              const JI = Math.min(1, cI / this.maxRiverSettings.atFlux),
                BI = Math.max(1, Math.ceil(JI * this.maxRiverSettings.width)),
                hI = vI - BI / 2;
              if (hI < aI)
                if (aI = hI, KI = vI, fI = JI, SI = BI, uI = TI.originNoWaterHeight + -3, XI.lakeInfo.hasLake) {
                  yI = XI.lakeInfo.lakeWaterHeight;
                  const II = HI - XI.lakeInfo.lakeRadius,
                    eI = HI * LI;
                  GI = Math.min(1, eI / II)
                } else yI = XI.originNoWaterHeight + -3, GI = LI
            }
            if (1e4 !== aI) {
              let eI = 1e4,
                TI = 0;
              if (XI.lakeInfo.hasLake) {
                const aI = XI.lakeInfo;
                let KI = this.lakeRadiusNoiseModifier.getOctaves(II, LI);
                KI += this.lakeRadiusNoiseAmplitude;
                KI *= aI.lakeRadius / this.lakeSettings.maxRadius, TI = aI.lakeRadius - KI, eI = (0, AI.G)(XI.origin, II, LI) - TI
              }
              const HI = Math.floor(yI + (uI - yI) * (1 - GI)),
                vI = HI - (Math.ceil(10 * fI) + 2);
              if (aI < eI) {
                return {
                  distFromWater: KI,
                  waterRadius: (SI + this.widthOffset) / 2,
                  waterHeight: HI,
                  waterbedHeight: vI,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const eI = (0, AI.G)(XI.origin, II, LI),
                  aI = XI.lakeInfo;
                return {
                  distFromWater: eI,
                  waterRadius: TI,
                  waterHeight: aI.lakeWaterHeight,
                  waterbedHeight: aI.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return SL(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(II, LI, eI) {
            const AI = Math.floor(II / this.gridSize),
              XI = Math.floor(LI / this.gridSize),
              aI = this.getCellInfo(AI, XI);
            if (aI.uphills || this.fillInUphillInfo(AI, XI, aI), aI.downhill || aI.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(aI), aI.lakeInfo.lakeCreationHasBeenAttempted = !0), eI && aI.downhill) {
              const II = this.getWaterInfo(aI.downhill.origin[0], aI.downhill.origin[1], !1);
              aI.downhill.lakeInfo = II.lakeInfo
            }
            return aI
          }
          getCellInfo(II, LI) {
            if (II === this.lastReadInfo.cellX && LI === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const eI = this.waterBodyInfos.get(II, LI);
            if (!(0, fI.G)(eI)) return this.lastReadInfo.cellX = II, this.lastReadInfo.cellZ = LI, this.lastReadInfo.info = eI, eI;
            const AI = this.getCellOrigin(II, LI),
              XI = this.biomeSelector.generate(AI[0], AI[1]),
              aI = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(AI[0], AI[1], XI),
              KI = {
                origin: AI,
                originNoWaterHeight: aI,
                downhill: this.getDownhillFromCell(II, LI, aI),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(AI[0], AI[1]),
                lakeInfo: new AL
              };
            return this.lastReadInfo.cellX = II, this.lastReadInfo.cellZ = LI, this.lastReadInfo.info = KI, this.waterBodyInfos.set(II, LI, KI), KI
          }
          fillInUphillInfo(II, LI, eI) {
            const AI = this.getUphillsFromCell(II, LI);
            let XI = 0;
            for (const {
                incomingFlux: aI,
                selfFlux: KI
              }
              of AI) XI += aI + KI;
            eI.uphills = AI, eI.incomingFlux = XI
          }
          getUphillsFromCell(II, LI) {
            const eI = [];
            for (let aI = -1; aI <= 1; aI++)
              for (let KI = -1; KI <= 1; KI++) {
                var AI, XI;
                const SI = II + aI,
                  fI = LI + KI,
                  GI = Math.abs(aI) + Math.abs(KI);
                if (2 === GI || 0 === GI) continue;
                const uI = this.getCellInfo(SI, fI);
                (null === (AI = uI.downhill) || void 0 === AI ? void 0 : AI.cell[0]) === II && (null === (XI = uI.downhill) || void 0 === XI ? void 0 : XI.cell[1]) === LI && (uI.uphills || this.fillInUphillInfo(SI, fI, uI), eI.push({
                  incomingFlux: uI.incomingFlux,
                  selfFlux: uI.selfFlux,
                  origin: uI.origin,
                  originNoWaterHeight: uI.originNoWaterHeight
                }))
              }
            return eI
          }
          getDownhillFromCell(II, LI, eI) {
            const AI = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new AL
            };
            let XI = -1;
            for (let aI = -1; aI <= 1; aI++)
              for (let KI = -1; KI <= 1; KI++) {
                const SI = II + aI,
                  fI = LI + KI,
                  GI = Math.abs(aI) + Math.abs(KI);
                if (2 === GI || 0 === GI) continue;
                const uI = this.getCellOrigin(SI, fI),
                  yI = this.biomeSelector.generate(uI[0], uI[1]),
                  TI = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(uI[0], uI[1], yI),
                  HI = eI - TI;
                HI > 0 && HI > XI && (XI = HI, AI.cell[0] = SI, AI.cell[1] = fI, AI.origin = uI, AI.originNoWaterHeight = TI)
              }
            return -1 !== XI ? AI : null
          }
          getCellOrigin(II, LI) {
            const eI = II * this.gridSize + this.gridSize / 2,
              AI = LI * this.gridSize + this.gridSize / 2,
              XI = new GI.g(`${II}${LI}${this.seed}riverCell`);
            return [eI + Math.floor(XI.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), AI + Math.floor(XI.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(II) {
            const LI = II.lakeInfo,
              eI = II.incomingFlux + II.selfFlux;
            if (eI < this.lakeSettings.noLakeFluxCutoff) return;
            LI.hasLake = !0;
            const AI = eI / this.lakeSettings.maxRadiusAtFlux,
              XI = this.lakeSettings.minRadius + Math.ceil(AI * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            LI.lakeRadius = XI, LI.lakeWaterHeight = Math.floor(II.originNoWaterHeight - 7);
            const aI = 4 + .35 * XI;
            LI.lakeBedHeight = Math.floor(LI.lakeWaterHeight - aI)
          }
          getRainfall(II, LI) {
            return 100
          }
        }

        function KL(II) {
          let {
            distFromWater: LI,
            waterRadius: eI
          } = II;
          return LI - eI
        }

        function SL(II) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: II
          }
        }

        function fL(II) {
          return "number" === typeof II ? II : null
        }

        function GL(II) {
          for (const LI in II)
            if (null === fL(II[LI])) return null;
          return II
        }

        function uL(II) {
          if (!(II instanceof AI.g) || II.getOctaves !== AI.g.prototype.getOctaves) return null;
          const LI = [],
            eI = [],
            XI = [],
            aI = II.customOctaves;
          for (let AI = 0; AI < aI.length; AI++) {
            const KI = fL(aI[AI].amplitude),
              SI = fL(aI[AI].frequency);
            if (null === KI || null === SI) return null;
            LI.push(`${II.seed}${AI}`), eI.push(KI), XI.push(SI)
          }
          return {
            seeds: LI,
            amplitudes: eI,
            frequencies: XI
          }
        }

        function yL(II) {
          if (II.constructor !== XI.d || II.useJitteredGrid || null !== II.variableDensitySettings || !II.useKthClosestPoint || "string" !== typeof II.seed) return null;
          const LI = fL(II.gridSize - (II.customCellGap || II.minDist)),
            eI = fL(II.gridSize),
            AI = fL(II.minDist);
          return null === LI || null === eI || null === AI ? null : {
            seed: II.seed,
            gridSize: eI,
            minDistance: AI,
            shapeSize: LI
          }
        }

        function TL(II) {
          if (II.carveGround !== kI.k.prototype.carveGround) return null;
          let LI = null;
          if (II.getHeightmapVal === kI.k.prototype.getHeightmapVal) {
            const eI = uL(II._heightmapSimplex);
            LI = null === eI ? null : {
              kind: "octaves",
              octaves: eI
            }
          } else if (II instanceof kI.W && II.getHeightmapVal === kI.W.prototype.getHeightmapVal) {
            const eI = fL(II.ridgedNoiseAmplitude),
              AI = uL(II.ridgedNoiseOctave1),
              XI = uL(II.ridgedNoiseOctave2),
              aI = uL(II.nonRidgedNoise);
            null !== eI && null !== AI && null !== XI && null !== aI && (LI = {
              kind: "snowyMountains",
              ridgedAmplitude: eI,
              ridged1: AI,
              ridged2: XI,
              nonRidged: aI
            })
          }
          const eI = fL(II.offsettedHeight),
            AI = fL(II.minDistanceFromOrigin),
            XI = fL(II.waterKept);
          return null === LI || null === eI || null === AI || null === XI ? null : {
            height: LI,
            offsettedHeight: eI,
            hasScatteredLakes: Boolean(II.hasScatteredLakes),
            minDistanceFromOrigin: AI,
            waterKept: XI
          }
        }

        function HL(II) {
          const {
            biomeSelector: LI,
            noWaterHeightmapGenerator: eI,
            waterBodyGenerator: AI
          } = II;
          if (32 !== II.jy || LI.constructor !== oI.d || 32 !== LI.jy || eI.getNoWaterHeightmapVal !== IL.e.prototype.getNoWaterHeightmapVal || "string" !== typeof LI.seed) return null;
          const XI = [],
            aI = [],
            KI = [],
            SI = LI.te;
          for (let JI = 0; JI < SI.length; JI++) {
            const {
              biome: II,
              altBiome: eI,
              oe: AI,
              stoneFrequencies: fI
            } = SI[JI];
            let GI = XI.indexOf(II);
            if (-1 === GI) {
              const LI = TL(II);
              if (null === LI) return null;
              GI = XI.length, XI.push(II), aI.push(LI)
            }
            let uI = -1;
            if (null !== eI && (uI = SI.findIndex((II => II.biome === eI)), -1 === uI)) return null;
            const yI = fL(LI.biomeFrequencies[JI]),
              TI = fL(SI[JI].stonesTotalFrequency),
              HI = AI.map((II => {
                let {
                  stoneId: LI
                } = II;
                return fL(LI)
              })),
              vI = fI.map(fL);
            if (null === yI || null === TI || HI.length !== vI.length || [...HI, ...vI].some((II => null === II))) return null;
            KI.push({
              biome: GI,
              frequency: yI,
              altEntry: uI,
              stoneIds: HI,
              stoneFrequencies: vI,
              stonesTotalFrequency: TI
            })
          }
          const fI = yL(LI.biomePointGen),
            GI = uL(LI.biomeOffsetSimplex),
            uI = uL(eI.globalHeightmap),
            yI = uL(II.heightmapPerturb),
            TI = function(II) {
              const LI = uL(II.lakeRadiusNoiseModifier),
                eI = GL({
                  gridSize: II.gridSize,
                  cellCenterMaxOffset: II.cellCenterMaxOffset,
                  riverMaxWidth: II.maxRiverSettings.width,
                  riverMaxWidthAtFlux: II.maxRiverSettings.atFlux,
                  lakeMinRadius: II.lakeSettings.minRadius,
                  lakeMaxRadius: II.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: II.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: II.lakeSettings.noLakeFluxCutoff,
                  widthOffset: II.widthOffset,
                  needOutsideWaterDist: II.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: II.lakeRadiusNoiseAmplitude
                });
              if (II.constructor !== aL || null === LI || "string" !== typeof II.seed || null === eI) return null;
              const {
                lakeRadiusNoiseAmplitude: AI,
                ...XI
              } = eI;
              return {
                seed: II.seed,
                ...XI,
                lakeRadiusNoise: LI,
                lakeRadiusNoiseAmplitude: AI
              }
            }(AI),
            HI = function(II) {
              const LI = yL(II.pointGenerator),
                eI = uL(II.lakeRadiusNoiseModifier),
                AI = GL({
                  minRadius: II.minRadius,
                  maxRadius: II.maxRadius,
                  minGapFromHydrologyWater: II.minGapFromHydrologyWater,
                  needOutsideWaterDist: II.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: II.lakeRadiusNoiseAmplitude
                });
              if (II.constructor !== eL || null === LI || null === eI || "string" !== typeof II.seed || null === AI) return null;
              const {
                lakeRadiusNoiseAmplitude: XI,
                ...aI
              } = AI;
              return {
                seed: II.seed,
                points: LI,
                ...aI,
                lakeRadiusNoise: eI,
                lakeRadiusNoiseAmplitude: XI
              }
            }(AI.scatteredLakes),
            vI = fL(LI.biomesTotalFrequency),
            cI = fL(LI.biomeOffsetBound);
          return null === fI || null === GI || null === uI || null === yI || null === TI || null === HI || null === vI || null === cI ? null : {
            seed: LI.seed,
            te: aI,
            entries: KI,
            biomesTotalFrequency: vI,
            biomePoints: fI,
            biomeOffset: GI,
            biomeOffsetBound: cI,
            globalOffset: uI,
            perturb: yI,
            se: Boolean(AI.se),
            water: TI,
            scatteredLakes: HI
          }
        }
        const vL = [0, -1, 0],
          cL = [0, 1, 0],
          JL = [-1, 0, 0],
          BL = [1, 0, 0],
          hL = [0, 0, -1],
          pL = [0, 0, 1];

        function zL(II, LI) {
          const {
            Qe: eI,
            Ye: AI,
            shallowClusterY: XI,
            deepClusterY: aI
          } = II;
          if (void 0 === AI || void 0 === XI || void 0 === aI) return eI;
          return eI + (AI - eI) * Math.max(0, Math.min(1, (XI - LI) / (XI - aI)))
        }

        function dL(II, LI, eI) {
          const AI = [];
          return eI.Ne && AI.push({
            offset: vL,
            uS: II[LI].id
          }), eI.Ze && AI.push({
            offset: JL,
            uS: II[`${LI}|meta|rot2|side`].id
          }, {
            offset: BL,
            uS: II[`${LI}|meta|rot4|side`].id
          }, {
            offset: hL,
            uS: II[`${LI}|meta|rot1|side`].id
          }, {
            offset: pL,
            uS: II[`${LI}|meta|rot3|side`].id
          }), eI.je && AI.push({
            offset: cL,
            uS: II[`${LI}|meta|rot1|top`].id
          }), AI
        }

        function CL(II, LI) {
          return null === LI ? function(II) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: dL(II, "Crystal", {
                Ne: !0,
                Ze: !0,
                je: !0
              }),
              clusterBoxSize: 4,
              ie: .8,
              Ve: 0,
              Qe: .12,
              Ye: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: dL(II, "Glowing Mushroom", {
                Ne: !0,
                Ze: !0,
                je: !1
              }),
              clusterBoxSize: 4,
              ie: .7,
              Ve: 2,
              Qe: .58
            }]
          }(II) : LI.map((LI => function(II, LI) {
            const eI = LI.Ee;
            return {
              seedPrefix: LI.blockName,
              anchorOptions: dL(II, LI.blockName, {
                Ne: LI.Ne,
                Ze: LI.Ze,
                je: LI.je
              }),
              clusterBoxSize: 4,
              ie: LI.ie,
              Ve: LI.Ve,
              Qe: LI.Qe,
              Ye: null === eI || void 0 === eI ? void 0 : eI.Ye,
              shallowClusterY: null === eI || void 0 === eI ? void 0 : eI.Re,
              deepClusterY: null === eI || void 0 === eI ? void 0 : eI.qe
            }
          }(II, LI)))
        }

        function wL(II, LI, eI, AI, XI) {
          for (let SI = 0; SI < eI.numCaveTypes; SI++) {
            if (AI && 0 !== eI.caveTypeToBlockIds[SI]) continue;
            const fI = eI.getOrGenerate(II, LI, SI, aI.b.FloorY);
            if (fI === KI.m) continue;
            UL(XI, fI, eI.getOrGenerate(II, LI, SI, aI.b.CeilingY))
          }
        }

        function mL(II, LI, eI, AI) {
          const XI = [];
          return wL(II, LI, eI, AI, XI), XI
        }

        function UL(II, LI, eI) {
          let AI = 0;
          for (; AI < II.length;) {
            const XI = II[AI];
            if (LI > XI.ceilingY) break;
            eI < XI.floorY ? AI++ : (LI = Math.min(XI.floorY, LI), eI = Math.max(XI.ceilingY, eI), II.splice(AI, 1))
          }
          II.splice(AI, 0, {
            floorY: LI,
            ceilingY: eI
          })
        }
        class sL {
          constructor(II) {
            this.caveHeightmapVals = II
          }
          generate(II, LI) {
            return mL(II, LI, this.caveHeightmapVals, !1)
          }
        }
        class WL {
          constructor(II, LI, eI, AI) {
            this.caveHeightmapVals = II, this.heightmapVals = LI, this.surfaceMargin = eI, this.minCaveHeight = AI
          }
          generate(II, LI) {
            const eI = mL(II, LI, this.caveHeightmapVals, !0);
            if (0 === eI.length) return eI;
            const AI = this.heightmapVals.getOrGenerate(II, LI, aI.f.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: XI
              } = this,
              KI = [];
            for (const aI of eI) {
              const II = Math.min(aI.ceilingY, AI);
              II - aI.floorY + 1 < XI || KI.push(II === aI.ceilingY ? aI : {
                floorY: aI.floorY,
                ceilingY: II
              })
            }
            return KI
          }
        }
        class FL {
          constructor(II, LI, eI, XI) {
            this.heightmapVals = II, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new AI.n(new sL(LI)), this.decoratableCavesCache = new AI.n(new WL(LI, II, eI, XI))
          }
          getAllCaves(II, LI) {
            return this.allCavesCache.getOrGenerate(II, LI)
          }
          getGroundHeight(II, LI) {
            return this.heightmapVals.getOrGenerate(II, LI, aI.f.GroundHeight)
          }
          getDecoratableCaves(II, LI) {
            return this.decoratableCavesCache.getOrGenerate(II, LI)
          }
        }

        function lL(II, LI, eI, AI) {
          if (LI > AI.getGroundHeight(II, eI)) return !1;
          const XI = AI.getAllCaves(II, eI);
          for (const aI of XI)
            if (LI >= aI.floorY && LI <= aI.ceilingY) return !1;
          return !0
        }

        function nL(II, LI, eI, AI, XI, aI) {
          let KI = null;
          const SI = [];
          for (const fI of AI) {
            lL(II + fI.offset[0], LI + fI.offset[1], eI + fI.offset[2], aI) && (fI.offset === vL ? KI = fI : SI.push(fI))
          }
          return null !== KI ? KI : 0 === SI.length ? null : SI[Math.floor(XI * SI.length)]
        }
        class DL {
          constructor(II, LI, eI) {
            let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.jy = LI, this.seed = eI, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const aI = CL(II, AI);
            let KI = 0,
              SI = 0;
            for (const XI of aI) {
              var fI;
              if (!Number.isInteger(XI.clusterBoxSize) || XI.clusterBoxSize < 2 || XI.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${XI.seedPrefix}" has invalid clusterBoxSize (${XI.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const II = XI.clusterBoxSize >> 1;
              II > KI && (KI = II), SI += Math.max(XI.Qe, null !== (fI = XI.Ye) && void 0 !== fI ? fI : XI.Qe)
            }
            if (SI > 1) throw new Error(`Cave decoration cluster chances sum to ${SI} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new XI.d("caveDeco", 10, !1, !0, eI, 4, LI, null, !0), this.pointsGen.assertReachableFromChunkCentre(LI, KI), this.configs = aI, this.maxHalfBox = KI
          }
          getDecorationsForChunkColumn(II, LI, eI, AI) {
            const XI = [],
              aI = this.jy,
              KI = II + aI,
              SI = LI + aI,
              fI = new FL(eI, AI, 4, 3),
              GI = II + (aI >> 1),
              uI = LI + (aI >> 1),
              yI = this.pointsGen.getPointsAroundPoint(GI, uI),
              TI = this.maxHalfBox;
            for (const HI of yI) {
              const eI = HI[0],
                AI = HI[1];
              eI + TI <= II || eI - TI >= KI || AI + TI <= LI || AI - TI >= SI || this.collectClusterPlacements(eI, AI, II, KI, LI, SI, fI, XI)
            }
            return XI
          }
          static addCaveDecorationsToChunk(II, LI, eI, AI, XI, aI) {
            const KI = eI + XI;
            for (const SI of aI) SI.y >= eI && SI.y < KI && II.set(SI.x - LI, SI.y - eI, SI.z - AI, SI.uS)
          }
          collectClusterPlacements(II, LI, eI, AI, XI, aI, KI, SI) {
            const fI = KI.getDecoratableCaves(II, LI);
            if (0 === fI.length) return;
            const uI = new GI.g(`${this.seed}|${II}|${LI}|cluster`),
              yI = uI.next(),
              TI = uI.next(),
              HI = uI.next(),
              vI = fI[Math.floor(yI * fI.length)],
              cI = vI.floorY + Math.floor(TI * (vI.ceilingY - vI.floorY + 1));
            let JI = 0,
              BI = null;
            for (const GI of this.configs)
              if (JI += zL(GI, cI), HI < JI) {
                BI = GI;
                break
              } if (null === BI) return;
            const hI = [];
            if (this.scatterClusterCells(II, cI, LI, BI, KI, uI, hI), !(hI.length < BI.Ve))
              for (const GI of hI) GI.x >= eI && GI.x < AI && GI.z >= XI && GI.z < aI && SI.push(GI)
          }
          scatterClusterCells(II, LI, eI, AI, XI, aI, KI) {
            const {
              clusterBoxSize: SI,
              ie: fI,
              anchorOptions: GI
            } = AI, uI = SI >> 1, yI = II - uI, TI = LI - uI, HI = eI - uI;
            for (let vI = 0; vI < uI; vI++)
              for (let II = 0; II < uI; II++)
                for (let LI = 0; LI < uI; LI++) {
                  const eI = aI.next(),
                    AI = aI.next(),
                    SI = aI.next();
                  if (eI >= fI) continue;
                  const uI = Math.floor(8 * AI),
                    cI = yI + 2 * vI + (1 & uI),
                    JI = TI + 2 * II + (uI >> 1 & 1),
                    BI = HI + 2 * LI + (uI >> 2 & 1);
                  if (!OL(cI, JI, BI, XI)) continue;
                  const hI = nL(cI, JI, BI, GI, SI, XI);
                  null !== hI && KI.push({
                    x: cI,
                    y: JI,
                    z: BI,
                    uS: hI.uS
                  })
                }
          }
        }

        function OL(II, LI, eI, AI) {
          const XI = AI.getDecoratableCaves(II, eI);
          for (const aI of XI)
            if (LI >= aI.floorY && LI <= aI.ceilingY) return !0;
          return !1
        }
        var ML = eI(66278);
        const NL = [{
          blockName: "Moonstone Ore",
          radius: 2,
          AA: 40,
          de: -85,
          Ce: -85,
          XA: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          AA: 13,
          de: -100,
          Ce: -85,
          XA: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          AA: 10,
          de: -100,
          Ce: -75,
          XA: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          AA: 5,
          de: -80,
          Ce: 15,
          XA: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          AA: 4,
          de: -60,
          Ce: 40,
          XA: .5
        }];
        class ZL {
          constructor(II, LI, eI, AI) {
            this.seed = LI, this.jy = eI, this.LA = void 0, this.LA = AI.map((AI => {
              const aI = new XI.d("ore", AI.AA, !1, !0, `${LI}${AI.blockName}`, 20, eI, null, !0);
              return aI.assertReachableFromChunkCentre(eI, AI.radius), {
                uS: (0, fI.E)(AI.blockName, II),
                radius: AI.radius,
                AA: AI.AA,
                de: AI.de,
                Ce: AI.Ce,
                XA: AI.XA,
                pointGenerator: aI
              }
            }))
          }
          getOreBlocksForChunk(II, LI) {
            const eI = [],
              XI = new GI.g(`${II}${LI}${this.seed}oreExists`);
            for (const aI of this.LA) {
              const KI = aI.pointGenerator.getPointsAroundPoint(II + this.jy / 2, LI + this.jy / 2),
                SI = II + this.jy + aI.radius,
                fI = II - aI.radius - 1,
                uI = LI + this.jy + aI.radius,
                yI = LI - aI.radius - 1;
              for (const TI of KI) {
                if (TI[0] >= SI || TI[0] <= fI || TI[1] >= uI || TI[1] <= yI) continue;
                const KI = new GI.g(`${TI[0]}${TI[1]}${this.seed}ore`),
                  HI = Math.floor(KI.next() * (aI.Ce + 1 - aI.de)) + aI.de,
                  vI = Math.max(II, TI[0] - aI.radius),
                  cI = Math.min(II + this.jy - 1, TI[0] + aI.radius),
                  JI = Math.max(LI, TI[1] - aI.radius),
                  BI = Math.min(LI + this.jy - 1, TI[1] + aI.radius);
                for (let II = vI; II <= cI; II++)
                  for (let LI = JI; LI <= BI; LI++) {
                    (0, AI.E)(TI, II, LI) > aI.radius || (XI.next() >= aI.XA || eI.push(II, HI, LI, aI.uS))
                  }
              }
            }
            return new Int32Array(eI)
          }
          addOresToChunk(II, LI, eI, AI, XI, KI, SI) {
            const fI = eI + this.jy,
              GI = SI.length;
            for (let uI = 0; uI < GI; uI += 4) {
              const GI = SI[uI + 1];
              if (GI < eI || GI >= fI) continue;
              const yI = SI[uI],
                TI = SI[uI + 2];
              if (GI < KI.get(yI, TI, aI.f.GroundHeight) - XI) {
                const XI = SI[uI + 3];
                II.set(yI - LI, GI - eI, TI - AI, XI)
              }
            }
          }
        }
        class jL {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(II, LI, eI, AI) {
            return this.blocks.push(II, this.startY + LI, eI, AI), AI
          }
        }
        class QL {
          constructor(II, LI, eI, AI) {
            this.jy = II, this.biomeSelector = LI, this.seed = eI, this.random = new GI.g(""), this.lilyPadId = void 0, this.lilyPadId = AI["Lily Pad"].id
          }
          getInfoForChunkColumn(II, LI, eI, AI, XI, SI) {
            const fI = [],
              GI = [],
              uI = [],
              yI = new jL;
            let TI = 1 / 0,
              HI = -1 / 0,
              vI = !1;
            for (let cI = II; cI < II + this.jy; cI++)
              for (let JI = LI; JI < LI + this.jy; JI++) {
                const BI = this.biomeSelector.getBiomeFromId(XI.biomeIds.get(cI, JI)),
                  pI = eI.getOrGenerate(cI, JI, aI.f.GroundHeight),
                  zI = eI.getOrGenerate(cI, JI, aI.f.WaterHeight);
                TI = Math.min(TI, pI), HI = Math.max(HI, pI);
                const dI = cI - II,
                  CI = JI - LI;
                if (zI !== KI.p) {
                  vI = !0, pI < zI && fI.push(dI, CI, pI + 1, zI, BI.topwaterBlockType), BI.hasScatteredLakes && 1 === eI.getOrGenerate(cI, JI, aI.f.IsLake) && (this.random.reseed(`${cI}|${JI}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(cI, JI, eI) && uI.push(dI, zI + 1, CI, this.lilyPadId));
                  continue
                }
                let wI = BI.floraGenerator;
                if (BI.hasScatteredLakes && this.isBesideLake(cI, JI, eI) && (this.random.reseed(`${cI}|${JI}|${this.seed}oasisShore`), this.random.next() < .85 && (GI.push(dI, pI, CI), wI = this.biomeSelector.baseBiome.floraGenerator)), !hI.isInCave(cI, pI, JI, AI) && !bI.c.isWithinFixedPointPrefab(cI, JI, SI))
                  for (let eI = pI + 1; eI <= pI + BI.maxFloraHeight; eI += this.jy) yI.startY = eI, wI.addBiomeFloraToColumn(yI, II, LI, cI, eI, JI, pI)
              }
            return {
              minTerrainHeight: TI,
              maxTerrainHeight: HI,
              hasWater: vI,
              water: new Int32Array(fI),
              banks: new Int32Array(GI),
              flora: new Int32Array(yI.blocks),
              lilyPads: new Int32Array(uI)
            }
          }
          isInsideWater(II, LI, eI) {
            return eI.getOrGenerate(II + 1, LI, aI.f.WaterHeight) !== KI.p && eI.getOrGenerate(II - 1, LI, aI.f.WaterHeight) !== KI.p && eI.getOrGenerate(II, LI + 1, aI.f.WaterHeight) !== KI.p && eI.getOrGenerate(II, LI - 1, aI.f.WaterHeight) !== KI.p
          }
          isBesideLake(II, LI, eI) {
            return this.isLakeWater(II + 1, LI, eI) || this.isLakeWater(II - 1, LI, eI) || this.isLakeWater(II, LI + 1, eI) || this.isLakeWater(II, LI - 1, eI)
          }
          isLakeWater(II, LI, eI) {
            return eI.getOrGenerate(II, LI, aI.f.WaterHeight) !== KI.p && 1 === eI.getOrGenerate(II, LI, aI.f.IsLake)
          }
        }
        const iL = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function VL(II, LI, eI) {
          return "object" === typeof II && null !== II && II.constructor === LI && eI.every((eI => II[eI] === LI.prototype[eI]))
        }

        function EL(II) {
          return 0 | II
        }

        function xL(II) {
          const LI = [];
          for (const eI of II) {
            const II = fL(eI);
            if (null === II) return null;
            LI.push(II)
          }
          return LI
        }

        function YL(II) {
          if (!VL(II, XI.d, iL)) return null;
          const LI = II,
            eI = fL(LI.gridSize),
            AI = fL(LI.minDist);
          return LI.useJitteredGrid && LI.useKthClosestPoint && "string" === typeof LI.seed && null !== eI && null !== AI ? {
            seed: LI.seed,
            gridSize: eI,
            minDistance: AI
          } : null
        }

        function rL(II) {
          const LI = [];
          for (const yI of II.anchorOptions) {
            const II = xL([yI.offset[0], yI.offset[1], yI.offset[2], yI.uS]);
            if (null === II) return null;
            const [eI, AI, XI, aI] = II;
            LI.push({
              offset: [eI, AI, XI],
              uS: aI,
              below: yI.offset === vL
            })
          }
          const eI = xL([II.clusterBoxSize, II.ie, II.Ve, II.Qe]);
          if (null === eI) return null;
          const [AI, XI, aI, KI] = eI, {
            Ye: SI,
            shallowClusterY: fI,
            deepClusterY: GI
          } = II;
          let uI = null;
          if (void 0 !== SI && void 0 !== fI && void 0 !== GI) {
            const II = xL([SI, fI, GI]);
            if (null === II) return null;
            uI = [II[0], II[1], II[2]]
          }
          return {
            anchors: LI,
            clusterBoxSize: AI,
            ie: XI,
            Ve: aI,
            Qe: KI,
            ramp: uI
          }
        }

        function RL(II) {
          if (!VL(II, ML.e, ["addBiomeFloraToColumn"])) return null;
          const LI = II,
            eI = xL([LI.grassChance, LI.tallGrassChance, LI.cornChance, LI.spectralGrassChance, LI.pineGrassChance, LI.pineFernChance, LI.jungleTallGrassChance, LI.catnipChance, LI.autumnFernChance]),
            AI = xL([LI.cactusChance, LI.maxCactusHeight]),
            aI = function(II) {
              const LI = fL(II.totalFlowerPatchChance);
              if (null === LI) return;
              if (!II.doFlowerGen || !(LI > 0)) return null;
              const eI = II.flowerPatchPointGen,
                AI = VL(eI, XI.d, iL) ? yL(eI) : null,
                aI = fL(II.maxPatchRadius);
              if (null === AI || null === aI || !Array.isArray(II.flowerInfos)) return;
              const KI = [];
              for (const XI of II.flowerInfos) {
                var SI, fI;
                const LI = xL([null === XI || void 0 === XI ? void 0 : XI.patchChance, null === XI || void 0 === XI ? void 0 : XI.insidePatchSpawnChance, null === XI || void 0 === XI ? void 0 : XI.patchRadius]),
                  eI = fL(null === (SI = II.blockMetadata) || void 0 === SI || null === (fI = SI[null === XI || void 0 === XI ? void 0 : XI.flower]) || void 0 === fI ? void 0 : fI.id);
                if (null === LI || null === eI) return;
                const [AI, aI, GI] = LI;
                KI.push({
                  patchChance: AI,
                  insidePatchSpawnChance: aI,
                  patchRadius: GI,
                  uS: EL(eI)
                })
              }
              return {
                points: AI,
                flowers: KI,
                maxPatchRadius: aI,
                totalPatchChance: LI
              }
            }(LI);
          if (32 !== LI.jy || "string" !== typeof LI.seed || null === eI || null === AI || void 0 === aI) return null;
          const KI = [LI.grassId, LI.tallGrassId, LI.tallGrassTopId, LI.cornSeedsId, LI.cornPlantId, LI.spectralGrassId, LI.pineGrassId, LI.pineFernId, LI.jungleTallGrassId, LI.jungleTallGrassTopId, LI.catnipId, LI.autumnFernId, LI.cactusId, LI.fatCactusId].map(EL);
          return {
            seed: LI.seed,
            chances: eI,
            ids: KI,
            cactusChance: AI[0],
            maxCactusHeight: AI[1],
            flowers: aI
          }
        }

        function qL(II) {
          const {
            biomeSelector: LI,
            surfaceGenerator: eI,
            caveDecorationGenerator: AI,
            chunkFiller: XI
          } = II, aI = XI.oreGenerator;
          if (32 !== II.jy || !VL(LI, oI.d, ["getBiomeFromId"]) || !VL(eI, QL, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || 32 !== eI.jy || eI.biomeSelector !== LI || "string" !== typeof eI.seed || aI.seed !== eI.seed || AI.seed !== eI.seed) return null;
          const KI = function(II) {
              if (!VL(II, ZL, ["getOreBlocksForChunk"]) || 32 !== II.jy) return null;
              const LI = [];
              for (const eI of II.LA) {
                const II = YL(eI.pointGenerator),
                  AI = xL([eI.radius, eI.de, eI.Ce, eI.XA]);
                if (null === II || null === AI) return null;
                const [XI, aI, KI, SI] = AI;
                LI.push({
                  uS: EL(eI.uS),
                  radius: XI,
                  de: aI,
                  Ce: KI,
                  XA: SI,
                  points: II
                })
              }
              return LI
            }(aI),
            SI = function(II, LI) {
              if (!VL(II, DL, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || 32 !== II.jy) return null;
              const eI = YL(II.pointsGen),
                AI = fL(II.maxHalfBox),
                {
                  numCaveTypes: XI,
                  caveTypeToBlockId: aI
                } = LI.caveMetadataForChunkCache;
              if (null === eI || null === AI || 16 !== XI) return null;
              const KI = [];
              for (const fI of II.configs) {
                const II = rL(fI);
                if (null === II) return null;
                KI.push(II)
              }
              const SI = [];
              for (let fI = 0; fI < 16; fI++) SI.push(0 === aI[fI]);
              return {
                points: eI,
                configs: KI,
                maxHalfBox: AI,
                air: SI
              }
            }(AI, II.caveGenerator);
          if (null === KI || null === SI) return null;
          const fI = [],
            GI = [],
            uI = II => {
              let LI = fI.indexOf(II);
              if (-1 === LI) {
                const eI = RL(II);
                if (null === eI) return -1;
                LI = fI.length, fI.push(II), GI.push(eI)
              }
              return LI
            },
            yI = [];
          for (const {
              biome: HI
            }
            of LI.te) {
            const II = uI(HI.floraGenerator),
              LI = fL(HI.maxFloraHeight);
            if (HI.oreGenerator !== aI || -1 === II || null === LI) return null;
            yI.push({
              topwaterBlock: EL(HI.topwaterBlockType),
              hasScatteredLakes: Boolean(HI.hasScatteredLakes),
              maxFloraHeight: LI,
              flora: II
            })
          }
          const TI = uI(LI.baseBiome.floraGenerator);
          return -1 === TI ? null : {
            seed: eI.seed,
            LA: KI,
            Oe: SI,
            floras: GI,
            te: yI,
            baseFlora: TI,
            lilyPadId: EL(eI.lilyPadId)
          }
        }
        const tL = [0, 90, 180, 270];

        function gL(II) {
          var LI;
          return null === II ? null : null !== (LI = fL(II)) && void 0 !== LI ? LI : void 0
        }

        function PL(II) {
          if (!VL(II, GI.f, ["sample"])) return null;
          const LI = II.distribution;
          if (!Array.isArray(LI) || 0 === LI.length) return null;
          const eI = [],
            AI = [];
          for (const XI of LI) {
            const II = fL(XI.cumulativeProbability);
            if (null === II) return null;
            eI.push(II), AI.push(XI.value)
          }
          return {
            spec: {
              cumulative: eI
            },
            values: AI
          }
        }

        function bL(II, LI) {
          if (!Array.isArray(II)) return null;
          const eI = [];
          for (const AI of II) {
            const II = fL(AI.localX),
              XI = fL(AI.localY),
              aI = fL(AI.localZ),
              KI = PL(AI[LI]);
            if (null === II || null === XI || null === aI || null === KI) return null;
            eI.push({
              local: [II, XI, aI],
              ku: KI.spec
            })
          }
          return eI
        }

        function kL(II, LI) {
          if (null === II) return null;
          if ("object" !== typeof II || void 0 === II) return;
          const {
            density: eI,
            distribution: AI
          } = II, XI = fL(eI), aI = PL(AI);
          if (null === XI || null === aI) return;
          const KI = [];
          for (const SI of aI.values) {
            const II = null === SI ? -1 : LI(SI);
            if (-2 === II) return;
            KI.push(II)
          }
          return {
            density: XI,
            ku: aI.spec,
            prefabs: KI
          }
        }

        function oL(II) {
          var LI, eI, AI;
          const {
            biomeSelector: KI,
            treeGenerator: SI,
            prefabGenerator: GI
          } = II, uI = GI, yI = SI;
          if (32 !== II.jy || 32 !== uI.jy || !VL(II, uA, ["getDistToLakeEdge"]) || !VL(II.waterBodyGenerator, aL, ["getDistToScatteredLakeEdge"]) || !VL(GI, Me, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !VL(KI, oI.d, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof uI.seed) return null;
          const HI = uI.seed,
            vI = fL(uI.prefabRadius),
            cI = PL(Ke),
            JI = PL(Se);
          if (null === vI || null === cI || null === JI || !cI.values.every((II => tL.includes(II))) || !JI.values.every((II => "boolean" === typeof II))) return null;
          const BI = [],
            hI = uI.prefabCentrePointGeneratorPerDensityPerType;
          for (const XI in hI) {
            const II = hI[XI];
            for (const LI in II) {
              const eI = II[LI];
              if (null === eI) continue;
              const AI = YL(eI);
              if (null === AI) return null;
              BI.push({
                prefabType: Number(XI),
                density: Number(LI),
                points: AI
              })
            }
          }
          const pI = [],
            zI = [],
            dI = II => {
              let LI = pI.indexOf(II);
              if (-1 === LI) {
                const eI = "object" === typeof II && null !== II ? function(II) {
                  const LI = [fL(II.dimensionX), fL(II.dimensionY), fL(II.dimensionZ)],
                    eI = fL(II.groundingRadius),
                    AI = fL(II.yOffset),
                    XI = fL(II.clearingRadiusSquared);
                  if (LI.includes(null) || null === eI || null === AI || null === XI) return null;
                  const aI = "centre" === II.groundingPoints,
                    KI = [];
                  if (!aI) {
                    if (!Array.isArray(II.groundingPoints)) return null;
                    for (const LI of II.groundingPoints) {
                      const II = fL(LI.localX),
                        eI = fL(LI.localZ);
                      if (null === II || null === eI) return null;
                      KI.push([II, eI])
                    }
                  }
                  const SI = II.undergroundYInterval;
                  let fI = null;
                  if (null !== SI) {
                    if ("object" !== typeof SI || void 0 === SI) return null;
                    const {
                      de: II,
                      Ce: LI
                    } = SI, eI = fL(II), AI = fL(LI);
                    if (null === eI || null === AI) return null;
                    fI = [eI, AI]
                  }
                  const GI = bL(II.chestLocations, "qualityDistribution"),
                    uI = bL(II.spawnerBlockLocations, "mobTypeDistribution");
                  return null === GI || null === uI ? null : {
                    dims: LI,
                    centreGrounding: aI,
                    groundingPoints: KI,
                    groundingRadius: eI,
                    underground: fI,
                    yOffset: AI,
                    transformations: Boolean(II.transformationsEnabled),
                    clearingRadiusSq: XI,
                    chests: GI,
                    spawners: uI
                  }
                }(II) : null;
                if (null === eI) return -2;
                LI = pI.length, pI.push(II), zI.push(eI)
              }
              return LI
            };
          let CI = !0;
          const wI = VL(SI, Re, ["getTreesForChunk", "getRandTreeInfo"]) && yI.seed === HI ? function(II) {
              const LI = II.variableDensitySettings;
              if (!VL(II, XI.d, [...iL, "isPoint", "poissonCell", "backendPoints"]) || II.useJitteredGrid || !II.useIsPoint || null === LI || "string" !== typeof II.seed) return null;
              const eI = fL(II.gridSize),
                AI = fL(II.minDist),
                aI = fL(II.gridSize - (II.customCellGap || II.minDist)),
                KI = fL(LI.min),
                SI = fL(LI.max);
              return null === eI || null === AI || null === aI || null === KI || null === SI ? null : {
                cells: {
                  seed: II.seed,
                  gridSize: eI,
                  minDistance: AI,
                  shapeSize: aI
                },
                min: KI,
                max: SI
              }
            }(yI.treePointGen) : null,
            mI = fL(yI.maxTreeRadius);
          null !== wI && null !== mI && wI.max > wI.min || (CI = !1);
          const UI = null !== (LI = null === wI || void 0 === wI ? void 0 : wI.max) && void 0 !== LI ? LI : 0,
            sI = function(II) {
              const LI = fL(II.minTreeHeight),
                eI = fL(II.maxTreeHeight);
              if (null === LI || null === eI || "object" !== typeof II.treeInfos || null === II.treeInfos) return null;
              const AI = {};
              for (const XI of Object.keys(II.treeInfos)) {
                const aI = II.treeInfos[XI],
                  KI = Number(XI);
                if (void 0 === aI || !Number.isInteger(KI) || KI < 0 || KI > 255) return null;
                const SI = void 0 === aI.minHeight || null === aI.minHeight ? LI : fL(aI.minHeight),
                  fI = void 0 === aI.maxHeight || null === aI.maxHeight ? eI : fL(aI.maxHeight),
                  GI = fL(aI.vineProbability);
                if (null === SI || null === fI || null === GI) return null;
                AI[KI] = {
                  minHeight: SI,
                  maxHeight: fI,
                  vineProbability: GI
                }
              }
              return AI
            }(yI);
          null === sI && (CI = !1);
          const WI = [];
          for (const {
              biome: XI
            }
            of KI.te) {
            if (XI.getRandomPrefab !== kI.k.prototype.getRandomPrefab || XI.hasPrefabs !== kI.k.prototype.hasPrefabs || XI.allowsPrefab !== kI.k.prototype.allowsPrefab) return null;
            let LI = null;
            if (XI.canPlaceSurfacePrefab !== kI.k.prototype.canPlaceSurfacePrefab) {
              const eI = XI;
              if (LI = fL(eI.maxPrefabDistFromLakeEdge), !(XI instanceof kI.G) || XI.canPlaceSurfacePrefab !== kI.G.prototype.canPlaceSurfacePrefab || eI.worldGenerator !== II || null === LI) return null
            }
            const eI = XI.prefabDataPerType,
              AI = kL(eI[aI.o.SURFACE], dI),
              KI = kL(eI[aI.o.UNDERGROUND], dI),
              SI = gL(XI.maxSurfacePrefabRelief);
            if (void 0 === AI || void 0 === KI || void 0 === SI) return null;
            const fI = gL(XI.treeMinDist),
              GI = [];
            let uI = 0;
            if (void 0 !== fI && XI.getTotalTreeChance === kI.k.prototype.getTotalTreeChance && Array.isArray(XI.treeChances)) {
              const II = fL(XI.getTotalTreeChance());
              uI = null !== II && void 0 !== II ? II : 0;
              for (const LI of XI.treeChances) {
                const II = fL(LI.treeType),
                  eI = fL(LI.chance);
                if (null === II || null === eI || null !== sI && void 0 === sI[II]) {
                  CI = !1;
                  break
                }
                GI.push([II, eI])
              }
              null === fI || null !== II && Number.isFinite(II) && II > 0 || (CI = !1)
            } else CI = !1;
            WI.push({
              tables: [AI, KI],
              lakeEdgeMax: LI,
              maxRelief: SI,
              treeMinDist: null !== fI && void 0 !== fI ? fI : null,
              densityDist: (null !== fI && void 0 !== fI ? fI : 0) || UI,
              treeChances: GI,
              totalTreeChance: uI
            })
          }
          return {
            spec: {
              seed: HI,
              prefabRadius: vI,
              eD: BI,
              rotation: cI.spec,
              mirror: JI.spec,
              rotationValues: cI.values,
              mirrorValues: JI.values,
              prefabs: zI,
              te: WI,
              treePoints: null !== (eI = null === wI || void 0 === wI ? void 0 : wI.cells) && void 0 !== eI ? eI : {
                seed: HI,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (AI = null === wI || void 0 === wI ? void 0 : wI.min) && void 0 !== AI ? AI : 0,
              treeMax: UI,
              maxTreeRadius: null !== mI && void 0 !== mI ? mI : 0,
              treeInfos: Ie(sI),
              fallenLogType: fI.r.FallenLog
            },
            live: {
              prefabs: pI,
              rotationValues: cI.values,
              mirrorValues: JI.values
            },
            stages: TI.B | (CI ? TI.D : 0)
          }
        }

        function Ie(II) {
          const LI = [];
          if (null === II) return LI;
          const eI = Math.max(-1, ...Object.keys(II).map(Number));
          for (let XI = 0; XI <= eI; XI++) {
            var AI;
            LI.push(null !== (AI = II[XI]) && void 0 !== AI ? AI : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return LI
        }

        function Le(II) {
          return JSON.stringify(II).slice(1, -1)
        }

        function ee(II) {
          if (!VL(II, GI.i, ["sample"])) return null;
          const LI = II.uniformRealDistribution;
          if (!VL(LI, GI.j, ["sample"])) return null;
          const {
            multiplier: eI,
            offset: AI
          } = LI, XI = fL(eI), aI = fL(AI);
          return null !== XI && null !== aI && Number.isFinite(XI) && Number.isFinite(aI) ? {
            multiplier: XI,
            offset: aI
          } : null
        }

        function Ae(II, LI) {
          if ("object" !== typeof II || null === II) return null;
          const {
            name: eI,
            amountDistribution: AI,
            attributesDistribution: XI
          } = II;
          if ("string" !== typeof eI) return null;
          const aI = null === AI ? null : ee(AI);
          if (null !== AI && null === aI) return null;
          let KI = null;
          if (null !== XI) {
            if (!VL(XI, Te, ["sample"])) return null;
            const II = XI.mobType;
            if ("string" !== typeof II) return null;
            KI = Le(II)
          }
          const SI = LI.getPossibleEnchantmentsForItem(eI);
          return Array.isArray(SI) && new Set(SI).size === SI.length && SI.every((II => "string" === typeof II && ! function(II) {
            return /^(0|[1-9][0-9]*)$/.test(II) && Number(II) < 2 ** 32 - 1
          }(II))) ? {
            name: Le(eI),
            amount: aI,
            mob: KI,
            perks: SI.map(Le)
          } : null
        }

        function Xe(II, LI) {
          if (!VL(II, He, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: eI,
            shouldEnchantDistribution: AI,
            enchantmentTier: XI
          } = II;
          if (!Array.isArray(eI) || !VL(AI, GI.c, ["sample"]) || "string" !== typeof XI) return null;
          const aI = fL(AI.probability),
            KI = Object.hasOwn(FI, XI) ? fL(FI[XI]) : null;
          if (null === aI || null === KI) return null;
          const SI = [];
          for (const fI of eI) {
            const II = ee(fI.numItemsDistribution),
              eI = PL(fI.itemDistribution);
            if (null === II || null === eI) return null;
            const AI = [];
            for (const XI of eI.values) {
              const II = Ae(XI, LI);
              if (null === II) return null;
              AI.push(II)
            }
            SI.push({
              numItems: II,
              ku: eI.spec,
              items: AI
            })
          }
          return {
            categories: SI,
            enchantProbability: aI,
            tier: Le(XI),
            enchantments: KI
          }
        }

        function ae() {
          const II = ue();
          if (void 0 === II || !VL(II, sI, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== lI || ! function() {
              let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gI;
              const LI = [],
                eI = Uint8Array.from({
                  length: 34
                }, ((II, LI) => 7 * LI + 3)),
                AI = II(PI, 21, (II => (LI.push(II), eI.slice(0, II))))();
              let XI = "";
              for (let aI = 33; aI >= 13; aI--) XI += PI[63 & eI[aI]];
              return 1 === LI.length && 34 === LI[0] && AI === XI
            }()) return null;
          const LI = [];
          for (const AI of [fI.g.COMMON, fI.g.UNCOMMON, fI.g.RARE, fI.g.EPIC, fI.g.LEGENDARY]) {
            if (AI !== LI.length) return null;
            const eI = Xe(ne[AI], II);
            if (null === eI) return null;
            LI.push(eI)
          }
          const eI = PL(ye);
          return null !== eI && eI.values.every((II => "string" === typeof II)) ? {
            slots: fI.h,
            qualities: LI,
            adjectives: eI.spec,
            adjectiveNames: eI.values.map(Le),
            alphabet: PI
          } : null
        }
        const Ke = new GI.f([{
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
          Se = new GI.f([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let fe, Ge = function(II) {
          return II[II.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", II
        }({});

        function ue() {
          return fe
        }
        const ye = new GI.f(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((II => ({
          value: II,
          weight: 1
        }))));
        class Te {
          constructor(II) {
            this.mobType = II
          }
          sample(II) {
            const LI = `${ye.sample(II)} ${this.mobType}`;
            return {
              customDisplayName: LI,
              customAttributes: {
                mobSettings: {
                  name: LI
                }
              }
            }
          }
        }
        class He {
          constructor(II) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const LI = [];
            for (const AI of II.itemCategories) {
              const II = new GI.i(AI.minItems, AI.maxItems + 1),
                XI = [];
              for (const LI of AI.items) {
                var eI;
                const II = LI.amount ? new GI.i(LI.amount.min, LI.amount.max + 1) : null,
                  AI = null !== (eI = LI.itemAttributesDistribution) && void 0 !== eI ? eI : null;
                XI.push({
                  weight: LI.frequency,
                  value: {
                    name: LI.name,
                    amountDistribution: II,
                    attributesDistribution: AI
                  }
                })
              }
              const aI = new GI.f(XI);
              LI.push({
                numItemsDistribution: II,
                itemDistribution: aI
              })
            }
            this.itemCategoryDistributions = LI, this.shouldEnchantDistribution = new GI.c(II.enchantmentProbability), this.enchantmentTier = II.enchantmentTier
          }
          sample(II, LI) {
            const eI = Array(fI.h).fill(null);
            let AI = 0;
            for (const fI of this.itemCategoryDistributions) {
              const GI = fI.numItemsDistribution.sample(II);
              for (let TI = 0; TI < GI; TI++, AI++) {
                var XI, aI, KI, SI, uI, yI;
                const GI = fI.itemDistribution.sample(II),
                  TI = GI.name,
                  HI = null !== (XI = null === (aI = GI.amountDistribution) || void 0 === aI ? void 0 : aI.sample(II)) && void 0 !== XI ? XI : null,
                  vI = null !== (KI = null === (SI = GI.attributesDistribution) || void 0 === SI ? void 0 : SI.sample(II)) && void 0 !== KI ? KI : {},
                  cI = null !== (uI = this.getEnchantmentAttributesForItem(II, LI, TI)) && void 0 !== uI ? uI : {};
                eI[AI] = {
                  name: TI,
                  amount: HI,
                  attributes: {
                    ...vI,
                    customAttributes: {
                      ...null !== (yI = vI.customAttributes) && void 0 !== yI ? yI : {},
                      ...cI
                    }
                  }
                }
              }
            }
            return (0, GI.l)(eI, II), eI
          }
          getEnchantmentAttributesForItem(II, LI, eI) {
            if (!this.shouldEnchantDistribution.sample(II)) return null;
            const AI = fe.getPossibleEnchantmentsForItem(eI);
            return 0 === AI.length ? null : fe.chooseRandomEnchantmentAttributes(II, this.enchantmentTier, AI, LI())
          }
        }

        function ve(II, LI) {
          let eI = 0;
          for (const aI of II) eI += aI.frequency;
          const AI = LI / eI,
            XI = [];
          for (const aI of II) XI.push({
            ...aI,
            frequency: aI.frequency * AI
          });
          return XI
        }
        var ce = function(II) {
          return II.WOOD = "Wood", II.STONE = "Stone", II.IRON = "Iron", II.GOLD = "Gold", II.DIAMOND = "Diamond", II
        }(ce || {});
        const Je = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          Be = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          he = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          pe = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          ze = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function de(II) {
          return ve([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], II)
        }

        function Ce(II) {
          return ve([...ve([{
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
          }], 4), ...ve([{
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
          }], 2), ...ve([{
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
          }], 1), ...ve([{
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
          }], 2)], II)
        }

        function we(II) {
          const LI = {
              min: 2,
              max: 4
            },
            eI = [{
              name: "Carrot",
              frequency: 1,
              amount: LI
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: LI
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: LI
            }];
          return ve([...ve([{
            name: "Apple",
            frequency: 1,
            amount: LI
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: LI
          }, {
            name: "Cherry",
            frequency: 1,
            amount: LI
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
            amount: LI
          }, {
            name: "Plum",
            frequency: 1,
            amount: LI
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: LI
          }], 2), ...ve(eI, 1)], II)
        }

        function me(II) {
          return ve([{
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
          }], II)
        }

        function Ue(II) {
          const LI = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            eI = [];
          for (const aI of LI) {
            const II = [];
            for (const LI of aI) II.push({
              name: LI,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            eI.push(...ve(II, 1))
          }
          const AI = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            XI = [];
          for (const aI of AI) XI.push({
            name: aI,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...ve(eI, .999 * II), ...ve(XI, .001 * II)]
        }

        function se(II, LI) {
          return ve([{
            name: `${II} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${II} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${II} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${II} Hoe`,
            frequency: .2,
            amount: null
          }], LI)
        }

        function We(II, LI) {
          if (LI < 0 || LI > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${LI}`);
          const eI = [{
              name: "Arrow",
              frequency: 1 - LI,
              amount: {
                min: 15,
                max: 25
              }
            }],
            AI = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            XI = [];
          for (const aI of AI) XI.push({
            name: aI,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return eI.push(...ve(XI, LI)), ve(eI, II)
        }

        function Fe(II, LI) {
          return ve([{
            name: `${II} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${II} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${II} Crossbow`,
            frequency: .15,
            amount: null
          }, ...We(1, {
            [ce.WOOD]: .05,
            [ce.STONE]: .1,
            [ce.IRON]: .3,
            [ce.GOLD]: .5,
            [ce.DIAMOND]: .7
          } [II])], LI)
        }

        function le(II, LI) {
          if (II === ce.STONE) throw new Error(`${II} armour is not supported`);
          const eI = [{
              name: `${II} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${II} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${II} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${II} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${II} Boots`,
              frequency: 1,
              amount: null
            }],
            AI = [...Fe(II, 1), ...ve(eI, 1.5)];
          return ve(AI, LI)
        }
        const ne = {
          [fI.g.COMMON]: new He({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: de(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ce(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: we(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: me(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...se(ce.WOOD, 1), ...se(ce.STONE, 1), ...le(ce.WOOD, 1), ...Fe(ce.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [Je]
            }]
          }),
          [fI.g.UNCOMMON]: new He({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: de(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ce(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: we(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...me(2), ...Ue(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...se(ce.STONE, 1), ...se(ce.IRON, 1), ...Fe(ce.STONE, 1), ...le(ce.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [Je, Be]
            }]
          }),
          [fI.g.RARE]: new He({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: de(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Ce(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: we(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...Ue(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...se(ce.IRON, 1), ...se(ce.GOLD, 1), ...le(ce.IRON, 1), ...le(ce.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [Je, Be, he, ze]
            }]
          }),
          [fI.g.EPIC]: new He({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: de(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: Ce(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: we(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...Ue(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...se(ce.GOLD, 1), ...se(ce.DIAMOND, 1), ...le(ce.GOLD, 1), ...le(ce.DIAMOND, 1), ...ve([{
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
              items: [he, pe, ze]
            }]
          }),
          [fI.g.LEGENDARY]: new He({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: de(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...Ue(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...se(ce.DIAMOND, 1), ...le(ce.DIAMOND, 2), ...ve([{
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
              items: [he, pe, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, ze]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (De = 1, ve([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Te("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Te("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Te("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Te("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new Te("Spirit Gorilla")
              }], De))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(II) {
                return ve([{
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
                }], II)
              }(1)
            }]
          })
        };
        var De;
        class Oe {
          constructor(II, LI, eI, AI, XI, aI, KI) {
            this.lootChestBlockId = II, this.seed = LI, this.x = eI, this.y = AI, this.z = XI, this.chestQuality = aI, this.nativeLoot = KI, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = ne[aI]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var II, LI;
            return {
              data: {
                persisted: {
                  chestStr: null !== (II = null === (LI = this.nativeLoot) || void 0 === LI ? void 0 : LI.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== II ? II : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const II = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              LI = new GI.g(`${II}|lootChestIds`),
              eI = gI(PI, 21, (II => Uint8Array.from({
                length: II
              }, (() => Math.floor(256 * LI.next()))))),
              AI = this.lootChestInventoryDistribution.sample(new GI.g(`${II}|lootChest`), eI);
            return (0, fI.B)(AI)
          }
        }
        class Me {
          constructor(II) {
            this.seed = void 0, this.jy = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: LI,
              jy: eI,
              blockMetadata: AI,
              itemMetadata: KI,
              prefabSize: SI,
              typeSettings: fI
            } = II;
            Me.BLOCK_ID_MAPPINGS || (Me.BLOCK_ID_MAPPINGS = new RI(AI)), fe || (fe = new sI(KI)), this.seed = LI, this.jy = eI, this.nativeLoot = TI.t ? (0, TI.N)((() => function(II) {
              const LI = ae();
              return null === LI ? null : {
                seed: II,
                ...LI
              }
            }(LI))) : null, this.invisibleSolidBlockId = AI["Invisible Solid"].id, this.emptySpawnerBlockId = AI["Empty Spawner Block"].id, this.chestToLootChestBlockId = new mI.b({
              [AI.Chest.id]: AI["Loot Chest"].id,
              [AI["Chest|meta|rot2"].id]: AI["Loot Chest|meta|rot2"].id,
              [AI["Chest|meta|rot3"].id]: AI["Loot Chest|meta|rot3"].id,
              [AI["Chest|meta|rot4"].id]: AI["Loot Chest|meta|rot4"].id
            }, "number");
            const GI = {};
            for (const XI of aI.r) GI[XI] = AI[`${XI} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = GI, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[Me.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(SI / 2);
            const uI = {};
            for (const aI in fI) {
              const II = Number(aI);
              uI[II] = {};
              const {
                densitySettings: AI
              } = fI[II];
              for (const aI in AI) {
                const KI = Number(aI),
                  SI = AI[KI];
                let fI = null;
                if (null !== SI) {
                  const AI = Math.ceil(400 / SI.minDistanceBetweenPrefabs);
                  fI = new XI.d(`prefab|${II}|${KI}`, SI.minDistanceBetweenPrefabs, !1, !0, LI, AI, eI, null, !0)
                }
                uI[II][KI] = fI
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = uI
          }
          static isWithinPrefabClearing(II, LI, eI) {
            for (const AI of eI) {
              if ((II - AI.centreX) ** 2 + (LI - AI.centreZ) ** 2 < AI.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(II, LI) {
            return new GI.g(`${II}|${LI}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(II, LI, eI, AI, XI) {
            const aI = [];
            for (const KI in this.prefabCentrePointGeneratorPerDensityPerType) {
              const SI = Number(KI),
                fI = this.prefabCentrePointGeneratorPerDensityPerType[SI];
              for (const KI in fI) {
                const GI = Number(KI),
                  uI = fI[GI];
                if (null === uI) continue;
                const yI = uI.gridSize;
                for (let KI = Math.floor(II / yI); KI <= Math.floor((eI - 1) / yI); KI++)
                  for (let fI = Math.floor(LI / yI); fI <= Math.floor((AI - 1) / yI); fI++)
                    for (const [yI, TI] of uI.getCell(KI, fI).points) {
                      if (yI < II || yI >= eI || TI < LI || TI >= AI) continue;
                      const KI = XI.generate(yI, TI)[0].biome.getRandomPrefab(this.prefabRandomAt(yI, TI), SI, GI);
                      null !== KI && KI.chestLocations.length > 0 && aI.push({
                        x: yI,
                        z: TI,
                        prefab: KI
                      })
                    }
              }
            }
            return aI
          }
          getPrefabsForChunk(II, LI, eI, AI, XI, KI, SI) {
            const fI = [],
              GI = this.jy >> 1,
              uI = II - this.prefabRadius,
              yI = II + this.jy + this.prefabRadius,
              TI = LI - this.prefabRadius,
              HI = LI + this.jy + this.prefabRadius;
            for (const vI in this.prefabCentrePointGeneratorPerDensityPerType) {
              const cI = Number(vI),
                JI = this.prefabCentrePointGeneratorPerDensityPerType[cI];
              for (const vI in JI) {
                const BI = Number(vI),
                  hI = JI[BI];
                if (null === hI) continue;
                if (cI === aI.o.SURFACE && BI === aI.l.VERY_HIGH && !SI.regionMayHaveVeryHighSurfacePrefabs(uI, TI, yI, HI)) continue;
                const pI = hI.getPointsAroundPoint(II + GI, LI + GI);
                for (const II of pI) {
                  const LI = II[0],
                    SI = II[1];
                  if (LI < uI || LI >= yI || SI < TI || SI >= HI) continue;
                  const GI = AI.biome(LI, SI),
                    vI = this.prefabRandomAt(LI, SI),
                    JI = GI.getRandomPrefab(vI, cI, BI);
                  if (null === JI) continue;
                  if (cI === aI.o.SURFACE && !GI.canPlaceSurfacePrefab(LI, SI)) continue;
                  const hI = JI.transformationsEnabled ? Ke.sample(vI) : 0,
                    pI = !!JI.transformationsEnabled && Se.sample(vI),
                    zI = je(JI, LI, SI, hI, pI),
                    {
                      anchorY: dI,
                      isOnSolidGround: CI
                    } = this.getPrefabGroundingInfo(zI, vI, eI, XI, KI);
                  if (!CI) continue;
                  if (cI === aI.o.SURFACE && null !== GI.maxSurfacePrefabRelief) {
                    const II = zI.shouldSwapXZ ? JI.dimensionZ : JI.dimensionX,
                      AI = zI.shouldSwapXZ ? JI.dimensionX : JI.dimensionZ;
                    if (Me.footprintRelief(LI, SI, II, AI, eI) > GI.maxSurfacePrefabRelief) continue
                  }
                  const wI = Math.ceil(Math.sqrt(JI.dimensionX * JI.dimensionX + JI.dimensionZ * JI.dimensionZ) / 2);
                  if (!GI.allowsPrefab(LI, SI, wI, dI, dI + JI.dimensionY - 1)) continue;
                  const mI = [];
                  for (const II of JI.chestLocations) mI.push(II.qualityDistribution.sample(vI));
                  const UI = [];
                  for (const II of JI.spawnerBlockLocations) UI.push(II.mobTypeDistribution.sample(vI));
                  fI.push(this.prefabAtPoint(zI, hI, pI, dI, mI, UI))
                }
              }
            }
            return fI
          }
          prefabAtPoint(II, LI, eI, AI, XI, aI) {
            const KI = II.prefab,
              SI = new UI.c;
            for (let uI = 0; uI < KI.chestLocations.length; uI++) {
              const LI = KI.chestLocations[uI],
                eI = ie(II, LI.localX, LI.localZ),
                aI = Ve(II, LI.localX, LI.localZ),
                fI = AI + LI.localY;
              SI.set(eI, fI, aI, XI[uI])
            }
            const fI = new UI.c;
            for (let uI = 0; uI < KI.spawnerBlockLocations.length; uI++) {
              const LI = KI.spawnerBlockLocations[uI],
                eI = ie(II, LI.localX, LI.localZ),
                XI = Ve(II, LI.localX, LI.localZ),
                SI = AI + LI.localY,
                GI = this.mobTypeToSpawnerBlockId[aI[uI]];
              fI.set(eI, SI, XI, GI)
            }
            let GI = null;
            return (0 !== LI || eI) && (GI = Me.BLOCK_ID_MAPPINGS.getBlockIdMapping(LI, eI)), {
              ...II,
              anchorY: AI,
              chestLocationToQuality: SI,
              spawnerBlockLocationToBlockId: fI,
              blockIdMapping: GI,
              decodedPrefabSchematic: this.getDecodedPrefabSchematic(KI),
              worldBox: Qe(II, AI)
            }
          }
          static footprintRelief(II, LI, eI, AI, XI) {
            let KI = 1 / 0,
              SI = -1 / 0;
            const fI = eI >> 1,
              GI = AI >> 1;
            for (let uI = -fI; uI <= fI; uI += Math.max(1, fI))
              for (let eI = -GI; eI <= GI; eI += Math.max(1, GI)) {
                const AI = XI.getOrGenerate(II + uI, LI + eI, aI.f.GroundHeight);
                KI = Math.min(KI, AI), SI = Math.max(SI, AI)
              }
            return SI - KI
          }
          getPrefabGroundingInfo(II, LI, eI, AI, XI) {
            const aI = II.prefab,
              KI = II.centreX,
              SI = II.centreZ,
              fI = [];
            if ("centre" === aI.groundingPoints) fI.push([KI, SI]);
            else
              for (const yI of aI.groundingPoints) {
                const LI = ie(II, yI.localX, yI.localZ),
                  eI = Ve(II, yI.localX, yI.localZ);
                fI.push([LI, eI])
              }
            let GI;
            const uI = aI.undergroundYInterval;
            if (null !== uI) {
              const {
                de: II,
                Ce: eI
              } = uI;
              GI = this.getCaveGroundingInfoFromGroundingPoints(fI, aI.groundingRadius, LI, II, eI, AI)
            } else GI = this.getSurfaceGroundingInfoFromGroundingPoints(fI, aI.groundingRadius, eI, AI, XI);
            return GI.anchorY += aI.yOffset, GI
          }
          getSurfaceGroundingInfoFromGroundingPoints(II, LI, eI, AI, XI) {
            let SI = 1e4;
            for (const fI of II) {
              const II = fI[0],
                GI = fI[1];
              for (let fI = II - LI; fI < II + LI; fI++)
                for (let II = GI - LI; II < GI + LI; II++) {
                  if (eI.getOrGenerate(fI, II, aI.f.WaterHeight) !== KI.p) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const LI = eI.getOrGenerate(fI, II, aI.f.GroundHeight);
                  if (hI.isInCave(fI, LI, II, AI)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (bI.c.isNearFixedPointPrefab(fI, II, XI)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  SI = Math.min(SI, LI)
                }
            }
            return {
              anchorY: SI,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(II, LI, eI, AI, XI, aI) {
            const KI = [];
            for (const fI of II) {
              const II = fI[0],
                eI = fI[1];
              for (let AI = II - LI; AI < II + LI; AI++)
                for (let II = eI - LI; II < eI + LI; II++) wL(AI, II, aI, !1, KI)
            }

            function SI(II, LI) {
              return Math.floor(eI.next() * (LI - II + 1)) + II
            }
            if (0 === KI.length) return {
              anchorY: SI(AI, XI),
              isOnSolidGround: !0
            };
            if (function(II, LI, eI) {
                for (let AI = 0; AI < II.length; AI++) {
                  const XI = II[AI];
                  (XI.floorY < LI || XI.floorY > eI) && (II.splice(AI, 1), AI--)
                }
              }(KI, AI, XI), 0 === KI.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: KI[SI(0, KI.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          getBlockFromPrefabAtPoint(II, LI, eI, AI, XI) {
            var aI, KI;
            let SI = this.getPrefabBlock(II, LI, eI, AI);
            if (0 === SI) return SI;
            var fI;
            if (SI === this.emptySpawnerBlockId && (SI = null !== (fI = AI.spawnerBlockLocationToBlockId.get(II, LI, eI)) && void 0 !== fI ? fI : this.defaultSpawnerBlockId), SI < 0) return SI;
            if (SI = null !== (aI = null === (KI = AI.blockIdMapping) || void 0 === KI ? void 0 : KI[SI]) && void 0 !== aI ? aI : SI, void 0 !== this.chestToLootChestBlockId.reverseGet(SI)) {
              var GI;
              const aI = null !== (GI = AI.chestLocationToQuality.get(II, LI, eI)) && void 0 !== GI ? GI : Me.DEFAULT_CHEST_QUALITY,
                KI = new Oe(SI, this.seed, II, LI, eI, aI, this.nativeLoot);
              XI.set(II, LI, eI, KI)
            }
            return SI
          }
          getPrefabBlock(II, LI, eI, AI) {
            const XI = AI.prefab,
              aI = LI - AI.anchorY;
            if (aI < 0 || aI >= XI.dimensionY) return 0;
            const KI = function(II, LI, eI) {
                if (II.shouldSwapXZ) return Ze(II, eI);
                return Ne(II, LI)
              }(AI, II, eI),
              SI = function(II, LI, eI) {
                if (II.shouldSwapXZ) return Ne(II, LI);
                return Ze(II, eI)
              }(AI, II, eI);
            return KI < 0 || KI >= XI.dimensionX || SI < 0 || SI >= XI.dimensionZ ? 0 : AI.decodedPrefabSchematic.get(KI, aI, SI)
          }
          getDecodedPrefabSchematic(II) {
            const LI = Me.DECODED_PREFAB_SCHEMATIC_CACHE.get(II.schematic);
            if (void 0 !== LI) return LI;
            const {
              dimensionX: eI,
              dimensionY: AI,
              dimensionZ: XI
            } = II, aI = tI()(new Int32Array(eI * AI * XI), [eI, AI, XI]), KI = new UI.c;
            for (const SI of II.chestLocations) KI.set(SI.localX, SI.localY, SI.localZ, !0);
            const GI = new UI.c;
            for (const SI of II.spawnerBlockLocations) GI.set(SI.localX, SI.localY, SI.localZ, !0);
            for (let uI = 0; uI < eI; uI += fI.x)
              for (let LI = 0; LI < AI; LI += fI.x)
                for (let yI = 0; yI < XI; yI += fI.x) {
                  const TI = tI()(new Uint16Array(fI.x * fI.x * fI.x), [fI.x, fI.x, fI.x]),
                    HI = II.schematic.getRLEChunk((0, fI.N)(uI), (0, fI.N)(LI), (0, fI.N)(yI));
                  SI.decode(HI, TI.data);
                  const vI = Math.min(fI.x, eI - uI),
                    cI = Math.min(fI.x, AI - LI),
                    JI = Math.min(fI.x, XI - yI);
                  for (let eI = 0; eI < vI; eI++)
                    for (let AI = 0; AI < cI; AI++)
                      for (let XI = 0; XI < JI; XI++) {
                        let SI = TI.get(eI, AI, XI);
                        const fI = uI + eI,
                          HI = LI + AI,
                          vI = yI + XI;
                        if (this.invisibleSolidBlockId === SI) SI = Ge.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === SI) GI.get(fI, HI, vI) || console.error(`Empty spawner block found in prefab ${II.schematic.name} at (${fI}, ${HI}, ${vI}) with no mob type specified. Defaulting to "${Me.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const LI = this.chestToLootChestBlockId.get(SI);
                          void 0 !== LI && (KI.get(fI, HI, vI) || console.error(`Chest found in prefab ${II.schematic.name} at (${fI}, ${HI}, ${vI}) with no quality specified. Defaulting to "${Me.DEFAULT_CHEST_QUALITY}" quality.`), SI = LI)
                        }
                        aI.set(fI, HI, vI, SI)
                      }
                }
            return Me.DECODED_PREFAB_SCHEMATIC_CACHE.set(II.schematic, aI), aI
          }
        }

        function Ne(II, LI) {
          let eI = LI - II.anchorX;
          return null !== II.xRotationOffset && (eI = II.xRotationOffset - eI), eI
        }

        function Ze(II, LI) {
          let eI = LI - II.anchorZ;
          return null !== II.zRotationOffset && (eI = II.zRotationOffset - eI), eI
        }

        function je(II, LI, eI, AI, XI) {
          let aI = null,
            KI = null,
            SI = XI;
          switch (AI) {
            case 0:
              break;
            case 90:
              aI = II.dimensionX - 1, SI = !SI;
              break;
            case 180:
              aI = II.dimensionX - 1, KI = II.dimensionZ - 1;
              break;
            case 270:
              KI = II.dimensionZ - 1, SI = !SI;
              break;
            default:
              console.error(`Invalid prefab rotation: ${AI}`)
          }
          return {
            centreX: LI,
            centreZ: eI,
            anchorX: LI - (II.dimensionX >> 1),
            anchorZ: eI - (II.dimensionZ >> 1),
            prefab: II,
            xRotationOffset: aI,
            zRotationOffset: KI,
            shouldSwapXZ: SI
          }
        }

        function Qe(II, LI) {
          const {
            prefab: eI
          } = II, AI = eI.dimensionX - 1, XI = eI.dimensionZ - 1, aI = ie(II, 0, 0), KI = ie(II, AI, XI), SI = Ve(II, 0, 0), fI = Ve(II, AI, XI);
          return {
            minX: Math.min(aI, KI),
            maxX: Math.max(aI, KI),
            de: LI,
            Ce: LI + eI.dimensionY - 1,
            minZ: Math.min(SI, fI),
            maxZ: Math.max(SI, fI)
          }
        }

        function ie(II, LI, eI) {
          return function(II, LI) {
            null !== II.xRotationOffset && (LI = II.xRotationOffset - LI);
            return LI + II.anchorX
          }(II, II.shouldSwapXZ ? eI : LI)
        }

        function Ve(II, LI, eI) {
          return function(II, LI) {
            null !== II.zRotationOffset && (LI = II.zRotationOffset - LI);
            return LI + II.anchorZ
          }(II, II.shouldSwapXZ ? LI : eI)
        }
        Me.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, Me.BLOCK_ID_MAPPINGS = void 0, Me.DEFAULT_MOB_TYPE = "Draugr Zombie", Me.DEFAULT_CHEST_QUALITY = fI.g.COMMON;
        var Ee = function(II) {
            return II[II.STANDARD = 0] = "STANDARD", II[II.FRILLED = 1] = "FRILLED", II[II.TALL = 2] = "TALL", II[II.FLAT = 3] = "FLAT", II[II.DROOPY = 4] = "DROOPY", II
          }(Ee || {}),
          xe = function(II) {
            return II[II.TOP = 0] = "TOP", II[II.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", II[II.MIDDLE = 2] = "MIDDLE", II[II.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", II[II.BOTTOM = 4] = "BOTTOM", II
          }(xe || {}),
          Ye = function(II) {
            return II[II.CIRCLE = 0] = "CIRCLE", II[II.DIAMOND = 1] = "DIAMOND", II
          }(Ye || {}),
          re = function(II) {
            return II[II.ALWAYS = 0] = "ALWAYS", II[II.SOMETIMES = 1] = "SOMETIMES", II[II.NEVER = 2] = "NEVER", II
          }(re || {});
        class Re {
          static initCanopyGenerationSchemaByShape(II, LI, eI, AI) {
            return this.initCanopyGenerationSchemaByFunction(eI, ((eI, XI) => {
              const aI = AI === Ye.CIRCLE ? Math.sqrt(eI * eI + XI * XI) : Math.max(Math.abs(eI - XI), Math.abs(eI + XI));
              return aI < II ? re.ALWAYS : aI < LI ? re.SOMETIMES : re.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(II, LI) {
            const eI = new AI.d(2 * II + 1, [-II, -II]);
            for (let AI = -II; AI <= II; AI++)
              for (let XI = -II; XI <= II; XI++) {
                const II = LI(AI, XI);
                eI.set(AI, XI, II)
              }
            return eI
          }
          constructor(II, LI, eI, AI, aI) {
            this.jy = eI, this.seed = AI, this.blockMetadata = aI, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const KI = 1 / 30;
            if (this.treeInfos = {
                [fI.r.Maple]: {
                  trunkBlockId: aI["Maple Log"].id,
                  trunkBaseId: aI["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: aI["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: aI["Fruity Maple Leaves"].id,
                  canopyType: Ee.STANDARD,
                  vineProbability: KI
                },
                [fI.r.Pine]: {
                  trunkBlockId: aI["Pine Log"].id,
                  trunkBaseId: aI["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: aI["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: aI["Pine Cone Leaves"].id,
                  canopyType: Ee.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [fI.r.Plum]: {
                  trunkBlockId: aI["Plum Log"].id,
                  trunkBaseId: aI["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: aI["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: aI["Fruity Plum Leaves"].id,
                  canopyType: Ee.STANDARD,
                  vineProbability: KI
                },
                [fI.r.Cedar]: {
                  trunkBlockId: aI["Cedar Log"].id,
                  trunkBaseId: aI["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: aI["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Ee.STANDARD,
                  vineProbability: KI
                },
                [fI.r.Aspen]: {
                  trunkBlockId: aI["Aspen Log"].id,
                  trunkBaseId: aI["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: aI["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Ee.FRILLED,
                  vineProbability: KI,
                  minHeight: 5,
                  maxHeight: 6
                },
                [fI.r.Jungle]: {
                  trunkBlockId: aI["Jungle Log"].id,
                  trunkBaseId: aI["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: aI["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Ee.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [fI.r.Palm]: {
                  trunkBlockId: aI["Palm Log"].id,
                  trunkBaseId: aI["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: aI["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: aI["Fruity Palm Leaves"].id,
                  canopyType: Ee.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [fI.r.AutumnMaple]: {
                  trunkBlockId: aI["Maple Log"].id,
                  trunkBaseId: aI["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: aI["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Ee.STANDARD,
                  vineProbability: KI
                },
                [fI.r.Pear]: {
                  trunkBlockId: aI["Pear Log"].id,
                  trunkBaseId: aI["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: aI["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: aI["Fruity Pear Leaves"].id,
                  canopyType: Ee.TALL,
                  vineProbability: KI,
                  minHeight: 3,
                  maxHeight: 5
                },
                [fI.r.Cherry]: {
                  trunkBlockId: aI["Cherry Log"].id,
                  trunkBaseId: aI["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: aI["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: aI["Fruity Cherry Leaves"].id,
                  canopyType: Ee.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [fI.r.Spectral]: {
                  trunkBlockId: aI["Spectral Log"].id,
                  trunkBaseId: aI["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: aI["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Ee.STANDARD,
                  vineProbability: 0
                },
                [fI.r.Mango]: {
                  trunkBlockId: aI["Mango Log"].id,
                  trunkBaseId: aI["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: aI["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: aI["Fruity Mango Leaves"].id,
                  canopyType: Ee.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [fI.r.AutumnAspen]: {
                  trunkBlockId: aI["Aspen Log"].id,
                  trunkBaseId: aI["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: aI["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Ee.FRILLED,
                  vineProbability: KI,
                  minHeight: 5,
                  maxHeight: 6
                },
                [fI.r.Dead]: {
                  trunkBlockId: aI["Barkless Maple Log"].id,
                  trunkBaseId: aI["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: Ee.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [fI.r.FallenLog]: {
                  trunkBlockId: aI["Barkless Maple Log"].id,
                  trunkBaseId: aI["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: Ee.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((II => aI[II].id)), this.maxTreeRadius = II.maxTreeRadius, this.jy <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.jy <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [Ee.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [xe.TOP]: Re.initCanopyGenerationSchemaByShape(.2, 1.1, 2, Ye.CIRCLE),
                  [xe.UPPER_MIDDLE]: null,
                  [xe.MIDDLE]: Re.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, Ye.CIRCLE),
                  [xe.LOWER_MIDDLE]: null,
                  [xe.BOTTOM]: Re.initCanopyGenerationSchemaByShape(2.8, 3, 2, Ye.CIRCLE)
                }
              },
              [Ee.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [xe.TOP]: Re.initCanopyGenerationSchemaByShape(.1, .1, 2, Ye.CIRCLE),
                  [xe.UPPER_MIDDLE]: Re.initCanopyGenerationSchemaByShape(2, 2, 2, Ye.DIAMOND),
                  [xe.MIDDLE]: null,
                  [xe.LOWER_MIDDLE]: Re.initCanopyGenerationSchemaByShape(3, 3, 2, Ye.DIAMOND),
                  [xe.BOTTOM]: Re.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, Ye.CIRCLE)
                }
              },
              [Ee.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [xe.TOP]: Re.initCanopyGenerationSchemaByShape(.8, 2, 2, Ye.DIAMOND),
                  [xe.UPPER_MIDDLE]: Re.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, Ye.CIRCLE),
                  [xe.MIDDLE]: null,
                  [xe.LOWER_MIDDLE]: Re.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, Ye.CIRCLE),
                  [xe.BOTTOM]: Re.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, Ye.CIRCLE)
                }
              },
              [Ee.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [xe.TOP]: Re.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, Ye.CIRCLE),
                  [xe.UPPER_MIDDLE]: Re.initCanopyGenerationSchemaByFunction(3, ((II, LI) => {
                    if (Math.sqrt(II * II + LI * LI) > 3.2) return re.NEVER;
                    const eI = Math.abs(II),
                      AI = Math.abs(LI);
                    return 1 === eI && 3 === AI || 3 === eI && 1 === AI ? re.SOMETIMES : re.ALWAYS
                  })),
                  [xe.MIDDLE]: null,
                  [xe.LOWER_MIDDLE]: null,
                  [xe.BOTTOM]: null
                }
              },
              [Ee.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [xe.TOP]: Re.initCanopyGenerationSchemaByShape(2, 2, 2, Ye.CIRCLE),
                  [xe.UPPER_MIDDLE]: Re.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, Ye.CIRCLE),
                  [xe.MIDDLE]: null,
                  [xe.LOWER_MIDDLE]: Re.initCanopyGenerationSchemaByFunction(2, ((II, LI) => 2 === Math.abs(II) && 2 === Math.abs(LI) ? re.SOMETIMES : re.ALWAYS)),
                  [xe.BOTTOM]: Re.initCanopyGenerationSchemaByFunction(2, ((II, LI) => {
                    const eI = Math.abs(II),
                      AI = Math.abs(LI);
                    return 2 === eI && 2 === AI || 0 === eI && 1 === AI || 1 === eI && 0 === AI ? re.ALWAYS : re.NEVER
                  }))
                }
              }
            };
            for (const XI in this.canopyInfos) {
              const II = this.canopyInfos[XI];
              if (II.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${II.radius} for canopy type "${XI}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let SI = 1e5,
              GI = 0;
            for (const XI of II.biomeSelector.te) XI.biome.treeMinDist && (SI = Math.min(SI, XI.biome.treeMinDist), GI = Math.max(GI, XI.biome.treeMinDist));
            this.treePointGen = new XI.d("tree", 6, !0, !1, AI, 300, eI, {
              func: II => LI.getBiome(II[0], II[1]).biome.treeMinDist || GI,
              min: SI,
              max: GI
            }, !1, 2)
          }
          getTreesForChunk(II, LI, eI, AI, XI, SI, uI) {
            const yI = [];
            for (let TI = II - this.maxTreeRadius; TI < II + this.jy + this.maxTreeRadius; TI++)
              for (let II = LI - this.maxTreeRadius; II < LI + this.jy + this.maxTreeRadius; II++) {
                if (!this.treePointGen.isPoint(TI, II)) continue;
                const LI = AI.biome(TI, II);
                if (null !== LI.treeMinDist) {
                  if (LI.getTotalTreeChance() <= 0 && console.error("Biome", LI, "has 0 total tree chance"), eI.getOrGenerate(TI, II, aI.f.WaterHeight) !== KI.p) continue;
                  const AI = eI.getOrGenerate(TI, II, aI.f.GroundHeight);
                  if (hI.isInCave(TI, AI, II, XI)) continue;
                  if (Me.isWithinPrefabClearing(TI, II, SI)) continue;
                  if (bI.c.isNearFixedPointPrefab(TI, II, uI)) continue;
                  const HI = new GI.g(`${TI}${II}${this.seed}treeHeight`),
                    vI = Re.getTreeTypeFromBiome(LI, HI);
                  let {
                    height: cI,
                    vineDir: JI
                  } = this.getRandTreeInfo(HI, vI);
                  if (vI === fI.r.FallenLog) {
                    JI = HI.next() < .5 ? 0 : 1;
                    for (let LI = -1; LI < cI - 1; LI++) {
                      if (eI.getOrGenerate(0 === JI ? TI + LI : TI, 0 === JI ? II : II + LI, aI.f.GroundHeight) !== AI) {
                        cI = 1;
                        break
                      }
                    }
                  }
                  yI.push({
                    treeX: TI,
                    treeZ: II,
                    trunkBase: AI + 1,
                    height: cI,
                    vineDir: JI,
                    treeType: vI
                  })
                }
              }
            return yI
          }
          getRandTreeInfo(II, LI) {
            var eI, AI;
            const XI = this.treeInfos[LI],
              aI = null !== (eI = XI.minHeight) && void 0 !== eI ? eI : this.minTreeHeight,
              KI = null !== (AI = XI.maxHeight) && void 0 !== AI ? AI : this.maxTreeHeight;
            return {
              height: Math.floor(II.next() * (KI - aI)) + aI,
              vineDir: II.next() < XI.vineProbability ? Math.floor(4 * II.next()) : -1
            }
          }
          static getTreeTypeFromBiome(II, LI) {
            const eI = Math.floor(LI.next() * II.getTotalTreeChance());
            let AI = 0,
              XI = 0;
            for (; AI <= eI;) AI += II.treeChances[XI].chance, XI++;
            return II.treeChances[XI - 1].treeType
          }
          addTreesToChunk(II, LI, eI, AI, XI) {
            for (const aI of XI) {
              const XI = new GI.g(`${aI.treeX}|${aI.treeZ}|${aI.trunkBase}|tree`);
              if (aI.treeType === fI.r.Dead || aI.treeType === fI.r.FallenLog) {
                this.addDeadTreeToChunk(II, LI, eI, AI, aI, XI);
                continue
              }
              const KI = this.addTreeCanopyToChunk(II, LI, eI, AI, aI, XI);
              this.addTreeTrunkToChunk(II, LI, eI, AI, aI, KI)
            }
          }
          addDeadTreeToChunk(II, LI, eI, AI, XI, aI) {
            const KI = this.deadWoodIds[Math.floor(aI.next() * this.deadWoodIds.length)],
              {
                treeX: SI,
                treeZ: GI,
                trunkBase: uI,
                height: yI
              } = XI,
              TI = (XI, aI, SI) => {
                XI >= LI && XI < LI + this.jy && aI >= eI && aI < eI + this.jy && SI >= AI && SI < AI + this.jy && II.set(XI - LI, aI - eI, SI - AI, KI)
              };
            if (XI.treeType === fI.r.FallenLog) {
              if (yI <= 1) return void TI(SI, uI, GI);
              for (let II = -1; II < yI - 1; II++) TI(0 === XI.vineDir ? SI + II : SI, uI, 0 === XI.vineDir ? GI : GI + II);
              return
            }
            for (let fI = uI; fI < uI + yI; fI++) TI(SI, fI, GI);
            const HI = yI <= 3 ? 1 : 1 + Math.floor(3 * aI.next()),
              vI = uI + (yI >> 1);
            for (let fI = 0; fI < HI; fI++) {
              const II = vI + Math.floor(aI.next() * (uI + yI - vI)),
                LI = Math.floor(4 * aI.next()),
                eI = 0 === LI ? 1 : 1 === LI ? -1 : 0,
                AI = 2 === LI ? 1 : 3 === LI ? -1 : 0;
              TI(SI + eI, II, GI + AI), aI.next() < .5 && TI(SI + 2 * eI, II + (aI.next() < .6 ? 1 : 0), GI + 2 * AI)
            }
            aI.next() < .35 && TI(SI, uI + yI, GI)
          }
          addTreeCanopyToChunk(II, LI, eI, AI, XI, aI) {
            const KI = XI.treeX,
              SI = XI.treeZ,
              fI = XI.trunkBase,
              GI = fI + XI.height - 1,
              uI = this.treeInfos[XI.treeType],
              yI = this.canopyInfos[uI.canopyType],
              TI = fI + XI.height + yI.canopyBottomOffset,
              HI = fI + XI.height + yI.canopyTopOffset,
              vI = Math.max(TI, eI),
              cI = Math.min(HI, eI + this.jy - 1);
            if (cI < vI) return TI;
            const JI = Math.max(KI - yI.radius, LI),
              BI = Math.min(KI + yI.radius, LI + this.jy - 1);
            if (JI > BI) return TI;
            const hI = Math.max(SI - yI.radius, AI),
              pI = Math.min(SI + yI.radius, AI + this.jy - 1);
            if (hI > pI) return TI;
            const zI = uI.canopyLeavesId,
              dI = uI.canopyLeavesWithDropId;
            return uI.canopyType === Ee.FRILLED ? this.addFrilledCanopyToChunk(II, LI, eI, AI, KI, SI, JI, BI, hI, pI, GI, zI, dI, vI, cI, HI, yI.canopyLevelToGenerationSchema, aI) : uI.canopyType === Ee.TALL || uI.canopyType === Ee.DROOPY ? this.addTallOrDroopyCanopyToChunk(II, LI, eI, AI, KI, SI, JI, BI, hI, pI, GI, zI, dI, vI, cI, HI, yI.canopyLevelToGenerationSchema, aI) : uI.canopyType === Ee.FLAT ? this.addFlatCanopyToChunk(II, LI, eI, AI, KI, SI, JI, BI, hI, pI, GI, zI, dI, vI, cI, HI, yI.canopyLevelToGenerationSchema, aI) : this.addStandardCanopyToChunk(II, LI, eI, AI, KI, SI, JI, BI, hI, pI, GI, zI, dI, vI, cI, HI, yI.canopyLevelToGenerationSchema, aI), TI
          }
          addStandardCanopyToChunk(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI) {
            for (let hI = KI; hI <= SI; hI++) {
              const KI = hI - XI;
              for (let XI = HI; XI <= vI; XI++) {
                let SI;
                SI = XI === cI ? xe.TOP : XI === cI - 1 ? xe.MIDDLE : xe.BOTTOM;
                const HI = JI[SI];
                for (let vI = fI; vI <= GI; vI++) {
                  const SI = vI - aI;
                  this.applyCanopyGenerationSchema(II, LI, eI, AI, hI, XI, vI, uI, yI, TI, KI, SI, HI, BI)
                }
              }
            }
          }
          addFrilledCanopyToChunk(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI) {
            const hI = BI.next() < .7;
            for (let pI = KI; pI <= SI; pI++) {
              const KI = pI - XI;
              for (let XI = HI; XI <= vI; XI++) {
                const SI = cI - XI;
                let HI;
                if (0 === SI) HI = xe.TOP;
                else if (2 === SI) {
                  if (!hI) continue;
                  HI = xe.LOWER_MIDDLE
                } else HI = 4 === SI ? xe.BOTTOM : xe.UPPER_MIDDLE;
                const vI = JI[HI];
                for (let cI = fI; cI <= GI; cI++) {
                  const SI = cI - aI;
                  this.applyCanopyGenerationSchema(II, LI, eI, AI, pI, XI, cI, uI, yI, TI, KI, SI, vI, BI)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI) {
            for (let hI = KI; hI <= SI; hI++) {
              const KI = hI - XI;
              for (let XI = HI; XI <= vI; XI++) {
                let SI;
                SI = XI === cI ? xe.TOP : XI === cI - 1 ? xe.UPPER_MIDDLE : XI === cI - 2 ? xe.LOWER_MIDDLE : xe.BOTTOM;
                const HI = JI[SI];
                for (let vI = fI; vI <= GI; vI++) {
                  const SI = vI - aI;
                  this.applyCanopyGenerationSchema(II, LI, eI, AI, hI, XI, vI, uI, yI, TI, KI, SI, HI, BI)
                }
              }
            }
          }
          addFlatCanopyToChunk(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI) {
            for (let hI = KI; hI <= SI; hI++) {
              const KI = hI - XI;
              for (let XI = HI; XI <= vI; XI++) {
                let SI;
                XI === cI ? SI = xe.TOP : XI === cI - 1 && (SI = xe.UPPER_MIDDLE);
                const HI = JI[SI];
                for (let vI = fI; vI <= GI; vI++) {
                  const SI = vI - aI;
                  this.applyCanopyGenerationSchema(II, LI, eI, AI, hI, XI, vI, uI, yI, TI, KI, SI, HI, BI)
                }
              }
            }
          }
          applyCanopyGenerationSchema(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI, HI) {
            if (aI <= SI && 0 === uI && 0 === yI) return;
            let vI;
            const cI = TI.get(uI, yI);
            if (cI === re.ALWAYS) vI = fI;
            else {
              if (cI === re.NEVER) return;
              if (cI !== re.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${cI}`);
              if (!(HI.next() < .8)) return;
              vI = fI
            }
            null !== GI && HI.next() < 1 / 15 && (vI = GI), II.set(XI - LI, aI - eI, KI - AI, vI)
          }
          addTreeTrunkToChunk(II, LI, eI, AI, XI, aI) {
            const KI = LI + this.jy,
              SI = eI + this.jy,
              fI = AI + this.jy,
              GI = XI.treeX,
              uI = XI.trunkBase,
              yI = XI.treeZ,
              TI = this.treeInfos[XI.treeType],
              HI = LI <= GI && GI < KI && AI <= yI && yI < fI,
              vI = eI <= uI && uI < SI,
              cI = Math.max(uI + 1, eI),
              JI = Math.min(uI + XI.height, SI) - 1;
            if (aI = Math.min(aI, SI), HI) {
              vI && II.set(GI - LI, uI - eI, yI - AI, TI.trunkBaseId);
              for (let XI = cI; XI <= JI; XI++) II.set(GI - LI, XI - eI, yI - AI, TI.trunkBlockId)
            }
            const BI = XI.vineDir;
            if (-1 === BI) return;
            let hI, pI = 0,
              zI = 0;
            0 === BI ? (pI = -1, hI = this.blockMetadata["Vines|meta|rot4"].id) : 1 === BI ? (zI = 1, hI = this.blockMetadata.Vines.id) : 2 === BI ? (pI = 1, hI = this.blockMetadata["Vines|meta|rot2"].id) : 3 === BI && (zI = -1, hI = this.blockMetadata["Vines|meta|rot3"].id);
            const dI = GI + pI,
              CI = yI + zI;
            if (!(dI < LI || dI >= KI || CI < AI || CI >= fI)) {
              vI && II.set(dI - LI, uI - eI, CI - AI, hI);
              for (let XI = cI; XI < aI; XI++) II.set(dI - LI, XI - eI, CI - AI, hI)
            }
          }
          getAllBlocksForTree(II) {
            const LI = this.jy >> 1,
              eI = II.treeX - LI,
              AI = II.trunkBase,
              XI = II.treeZ - LI,
              aI = [],
              KI = new qe(aI, eI, AI, XI);
            return this.addTreesToChunk(KI, eI, AI, XI, [II]), aI
          }
        }
        class qe {
          constructor(II, LI, eI, AI) {
            this.treeBlocks = II, this.startX = LI, this.startY = eI, this.startZ = AI
          }
          set(II, LI, eI, AI) {
            this.treeBlocks.push({
              x: II + this.startX,
              y: LI + this.startY,
              z: eI + this.startZ,
              id: AI
            })
          }
        }
        class te {
          constructor(II, LI, eI, AI, aI, KI, SI, fI) {
            this.prefabGenerator = AI, this.seed = void 0, this.jy = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = SI, this.jy = II, this.biomeSelector = LI, this.treeGenerator = eI, this.blockMetadata = aI, this.oreGenerator = KI, this.bedrockId = aI.Bedrock.id, this.stillWaterId = aI.Water.id, this.spanWaterId = fI ? aI["River Water"].id : this.stillWaterId, this.sandId = aI.Sand.id, this.clayId = aI.Clay.id, this.chalkId = aI.Chalk.id, this.grassBlockId = aI["Grass Block"].id, this.dirtId = aI.Dirt.id, this.riverbedFeatureGenerator = new XI.d("clay", 50, !1, !0, SI, 4, II, null, !0)
          }
          fillChunk(II, LI, eI, XI, SI, fI, uI, yI, TI, HI, vI, cI, JI) {
            if (eI + this.jy <= KI.r.bedrockLevel) return {
              specialBlocks: []
            };
            const BI = new UI.c,
              hI = JI.minTerrainHeight,
              pI = JI.maxTerrainHeight,
              zI = JI.hasWater,
              dI = this.nativeFill;
            null !== dI && dI.base(II, LI, eI, XI, SI, HI, yI, TI, cI, JI) || this.fillBaseJs(II, LI, eI, XI, SI, yI, TI, HI, cI, JI);
            for (const AI of uI) {
              const aI = AI.worldBox,
                KI = Math.min(LI + this.jy - 1, aI.maxX),
                SI = Math.min(eI + this.jy - 1, aI.Ce),
                fI = Math.min(XI + this.jy - 1, aI.maxZ);
              for (let GI = Math.max(LI, aI.minX); GI <= KI; GI++)
                for (let KI = Math.max(eI, aI.de); KI <= SI; KI++)
                  for (let SI = Math.max(XI, aI.minZ); SI <= fI; SI++) {
                    const aI = this.prefabGenerator.getBlockFromPrefabAtPoint(GI, KI, SI, AI, BI);
                    0 !== aI && II.set(GI - LI, KI - eI, SI - XI, aI === Ge.GUARANTEED_AIR ? 0 : aI)
                  }
            }
            pI + this.treeGenerator.maxTreeHeight >= eI && this.treeGenerator.addTreesToChunk(II, LI, eI, XI, fI);
            const CI = JI.water;
            for (let AI = 0; AI < CI.length; AI += 5) {
              const LI = CI[AI],
                XI = CI[AI + 1],
                aI = CI[AI + 2] - eI,
                KI = CI[AI + 3] - eI;
              for (let eI = Math.max(aI, 0); eI < Math.min(KI, this.jy); eI++) II.set(LI, eI, XI, this.spanWaterId);
              if (KI >= 0 && KI < this.jy) {
                const eI = CI[AI + 4];
                II.set(LI, KI, XI, eI === this.stillWaterId ? this.spanWaterId : eI)
              }
            }
            let wI, mI, sI;
            if (this.addSurfaceBlocks(II, eI, JI.lilyPads), zI && pI >= eI && hI < eI + this.jy)
              for (let UI = LI; UI < LI + this.jy; UI++)
                for (let fI = XI; fI < XI + this.jy; fI++) {
                  const uI = SI.get(UI, fI, aI.f.WaterHeight),
                    yI = SI.get(UI, fI, aI.f.GroundHeight);
                  if (uI !== KI.p && yI >= eI && yI < eI + this.jy)
                    if (uI === yI) II.set(UI - LI, yI - eI, fI - XI, this.sandId);
                    else {
                      const aI = this.riverbedFeatureGenerator.getClosestPoint(UI, fI);
                      if ((0, AI.J)(aI, UI, fI) < 100) wI === aI[0] && mI === aI[1] || (wI = aI[0], mI = aI[1], sI = new GI.g(`${this.seed}${wI}${mI}`).next() < .3 ? this.chalkId : this.clayId), II.set(UI - LI, yI - eI, fI - XI, sI), yI - 1 >= eI && II.set(UI - LI, yI - 1 - eI, fI - XI, sI), yI - 2 >= eI && II.set(UI - LI, yI - 2 - eI, fI - XI, sI);
                      else {
                        const AI = HI.biomeIds.get(UI, fI),
                          aI = this.biomeSelector.getBiomeFromId(AI);
                        II.set(UI - LI, yI - eI, fI - XI, aI.getLowsoilBlockType(UI, yI, fI, yI))
                      }
                    }
                }
            for (const AI of vI)
              for (let aI = LI; aI < LI + this.jy; aI++)
                for (let KI = eI; KI < eI + this.jy; KI++)
                  for (let SI = XI; SI < XI + this.jy; SI++) {
                    const fI = bI.c.getBlockFromFixedPointPrefab(aI, KI, SI, AI);
                    0 !== fI && II.set(aI - LI, KI - eI, SI - XI, fI)
                  }
            const WI = [];
            for (const AI of BI) {
              const aI = AI.val;
              if (II.get(AI.x - LI, AI.y - eI, AI.z - XI) !== aI.getBlockId()) continue;
              const KI = aI.generate(),
                SI = [AI.x, AI.y, AI.z];
              WI.push({
                pos: SI,
                ...KI
              })
            }
            return {
              specialBlocks: WI
            }
          }
          fillBaseJs(II, LI, eI, AI, XI, SI, fI, GI, uI, yI) {
            const TI = yI.minTerrainHeight,
              HI = yI.maxTerrainHeight;
            if (HI >= eI && TI < eI + this.jy)
              for (let cI = LI; cI < LI + this.jy; cI++)
                for (let SI = AI; SI < AI + this.jy; SI++) {
                  const fI = GI.biomeIds.get(cI, SI),
                    uI = this.biomeSelector.getBiomeFromId(fI),
                    yI = XI.get(cI, SI, aI.f.GroundHeight);
                  if (yI >= eI && yI < eI + this.jy) {
                    const fI = XI.get(cI, SI, aI.f.IsLake) === KI.j ? uI.getDryBedBlock(cI, yI, SI) : uI.getTopsoilBlock(cI, yI, SI);
                    II.set(cI - LI, yI - eI, SI - AI, fI)
                  }
                }
            if (HI + 1 >= eI && TI - 4 < eI + this.jy)
              for (let KI = LI; KI < LI + this.jy; KI++)
                for (let SI = AI; SI < AI + this.jy; SI++) {
                  const fI = GI.biomeIds.get(KI, SI),
                    uI = this.biomeSelector.getBiomeFromId(fI),
                    yI = XI.get(KI, SI, aI.f.GroundHeight),
                    TI = Math.min(yI, eI + this.jy);
                  for (let XI = Math.max(yI - 4, eI); XI < TI; XI++) II.set(KI - LI, XI - eI, SI - AI, uI.getLowsoilBlockType(KI, XI, SI, yI))
                }
            const vI = yI.banks;
            for (let aI = 0; aI < vI.length; aI += 3) {
              const LI = vI[aI],
                AI = vI[aI + 1] - eI,
                XI = vI[aI + 2];
              for (let eI = Math.max(AI - 4, 0); eI < Math.min(AI, this.jy); eI++) II.set(LI, eI, XI, this.dirtId);
              AI >= 0 && AI < this.jy && II.set(LI, AI, XI, this.grassBlockId)
            }
            if (HI - 4 >= eI) {
              const KI = this.biomeSelector.anyStrata;
              for (let SI = LI; SI < LI + this.jy; SI++)
                for (let fI = AI; fI < AI + this.jy; fI++) {
                  const uI = GI.stoneTypeIds.get(SI, fI),
                    yI = XI.get(SI, fI, aI.f.GroundHeight),
                    TI = Math.min(yI - 4, eI + this.jy),
                    HI = KI ? this.biomeSelector.getBiomeFromId(GI.biomeIds.get(SI, fI)) : null,
                    vI = null !== HI && HI.strataDepth > 0 ? yI - 4 - HI.strataDepth : TI;
                  for (let XI = eI; XI < TI; XI++) {
                    const aI = XI >= vI ? HI.getStrataBlock(SI, XI, fI, yI) : 0;
                    II.set(SI - LI, XI - eI, fI - AI, 0 !== aI ? aI : uI)
                  }
                }
            }
            if (HI - 4 >= eI && this.oreGenerator.addOresToChunk(II, LI, eI, AI, 4, XI, fI), HI >= eI && (hI.addCavesToChunk(II, LI, eI, AI, XI, SI), DL.addCaveDecorationsToChunk(II, LI, eI, AI, this.jy, uI)), KI.r.bedrockLevel >= eI && KI.r.bedrockLevel < eI + this.jy)
              for (let aI = LI; aI < LI + this.jy; aI++)
                for (let XI = AI; XI < AI + this.jy; XI++) II.set(aI - LI, KI.r.bedrockLevel - eI, XI - AI, this.bedrockId);
            this.addSurfaceBlocks(II, eI, yI.flora)
          }
          addSurfaceBlocks(II, LI, eI) {
            for (let AI = 0; AI < eI.length; AI += 4) {
              const XI = eI[AI + 1] - LI;
              XI >= 0 && XI < this.jy && II.set(eI[AI], XI, eI[AI + 2], eI[AI + 3])
            }
          }
        }
        class ge {
          constructor(II) {
            this.closest = II
          }
          biome(II, LI) {
            return this.closest.getOrGenerate(II, LI)[0].biome
          }
          biomeId(II, LI) {
            return this.closest.getOrGenerate(II, LI)[0].biomeId
          }
          stoneTypeId(II, LI) {
            return this.closest.getOrGenerate(II, LI)[0].biomeModifiers.stoneTypeId
          }
        }
        class Pe {
          constructor(II, LI, eI, AI) {
            this.native = II, this.chunkX = LI, this.chunkZ = eI, this.fixed = AI, this.columns = []
          }
          get(II, LI) {
            const eI = this.columns[II] ??= [];
            let AI = eI[LI];
            if (void 0 === AI) {
              const XI = this.native.column(this.chunkX, this.chunkZ, II, LI, this.fixed);
              AI = null === XI ? null : Float64Array.from(XI), eI[LI] = AI
            }
            return AI
          }
        }
        const be = aI.f.NumFields,
          ke = aI.f.NumFields + 1;
        class oe {
          constructor(II, LI) {
            this.outer = II, this.makeJs = LI, this.js = null
          }
          generateAndSet(II, LI, eI) {
            const AI = this.outer.get(II, LI);
            if (null === AI) return this.js ??= this.makeJs(), void this.js.generateAndSet(II, LI, eI);
            eI.set(II, LI, aI.f.GroundHeight, AI[aI.f.GroundHeight]), eI.set(II, LI, aI.f.WaterHeight, AI[aI.f.WaterHeight]), eI.set(II, LI, aI.f.CavesAllowedBelowY, AI[aI.f.CavesAllowedBelowY]), eI.set(II, LI, aI.f.IsLake, AI[aI.f.IsLake])
          }
        }
        class IA {
          constructor(II, LI, eI, AI, XI, aI, KI, SI) {
            this.biomeSelector = II, this.chunkX = LI, this.chunkZ = eI, this.jy = AI, this.biomeIds = XI, this.stoneIds = aI, this.outer = KI, this.js = SI
          }
          inner(II, LI) {
            return II >= this.chunkX && II < this.chunkX + this.jy && LI >= this.chunkZ && LI < this.chunkZ + this.jy
          }
          biome(II, LI) {
            if (this.inner(II, LI)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(II, LI));
            const eI = this.outer.get(II, LI);
            return null === eI ? this.js.getOrGenerate(II, LI)[0].biome : this.biomeSelector.getBiomeFromId(eI[be])
          }
          biomeId(II, LI) {
            if (this.inner(II, LI)) return this.biomeIds.get(II, LI);
            const eI = this.outer.get(II, LI);
            return null === eI ? this.js.getOrGenerate(II, LI)[0].biomeId : eI[be]
          }
          stoneTypeId(II, LI) {
            if (this.inner(II, LI)) return this.stoneIds.get(II, LI);
            const eI = this.outer.get(II, LI);
            return null === eI ? this.js.getOrGenerate(II, LI)[0].biomeModifiers.stoneTypeId : eI[ke]
          }
        }
        class LA {
          constructor(II, LI) {
            this.native = II, this.parts = LI
          }
          make(II, LI) {
            const {
              parts: eI
            } = this, XI = eI.fixedPointPrefabTracker.fixedPointPrefabsForChunk(II, LI);
            if (XI.length > TI.n) return null;
            const KI = this.native.chunk(II, LI, XI);
            if (null === KI) return null;
            const SI = KI.heightmap.slice(),
              fI = new AI.d(eI.jy, [II, LI], KI.biomeIds.slice()),
              GI = new AI.d(eI.jy, [II, LI], KI.stoneIds.slice()),
              uI = null === KI.Fe ? null : KI.Fe.slice(),
              yI = (this.native.hasSurface ? TI.z : 0) | (null === this.native.placement ? 0 : TI.x & this.native.placement.stages),
              HI = null !== uI && 0 !== yI ? this.native.surface(II, LI, yI) : null,
              {
                nearestFixedPrefabInfoForChunk: vI,
                decodedFixedPointPrefabsForChunk: cI
              } = eI.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(II, LI),
              JI = new Pe(this.native, II, LI, XI),
              BI = new AI.n(eI.biomeSelector),
              hI = new oe(JI, (() => eI.heightmapGenerator(BI, vI))),
              pI = AI.q.fromInner(SI, eI.jy, [II, LI], aI.f.NumFields, hI),
              zI = null === uI ? eI.caveGenerator.getCaveHeightmapVals(II, LI, pI) : eI.caveGenerator.getCaveHeightmapValsFromInner(II, LI, pI, uI);
            return {
              mainBiomes: new IA(eI.biomeSelector, II, LI, eI.jy, fI, GI, JI, BI),
              nearestFixedPrefabInfoForChunk: vI,
              decodedFixedPointPrefabsForChunk: cI,
              heightmapVals: pI,
              caveHeightmapVals: zI,
              biomeInfos: () => ({
                biomeIds: fI,
                stoneTypeIds: GI
              }),
              native: HI
            }
          }
        }
        const eA = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function AA(II) {
          return 65535 & II
        }

        function XA(II) {
          if (!(II instanceof kI.k)) return null;
          const LI = kI.k.prototype;
          if (eA.every((eI => II[eI] === LI[eI]))) return {
            snowy: !1,
            topsoil: AA(II.topsoilBlockType),
            lowsoil: AA(II.lowsoilBlockType)
          };
          const eI = kI.W.prototype;
          if (II.getTopsoilBlock !== eI.getTopsoilBlock || II.getLowsoilBlockType !== eI.getLowsoilBlockType || II.getDryBedBlock !== LI.getDryBedBlock || II.getStrataBlock !== LI.getStrataBlock) return null;
          const AI = [];
          for (const uI of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var XI;
            const LI = null === (XI = II.blockMetadata) || void 0 === XI ? void 0 : XI[uI];
            if (void 0 === LI || null === LI) return null;
            AI.push(AA(LI.id))
          }
          const [aI, KI, SI, fI, GI] = AI;
          return {
            snowy: !0,
            snow: aI,
            stone: KI,
            grass: SI,
            rockyDirt: fI,
            dirt: GI
          }
        }
        class aA {
          constructor(II, LI) {
            this.backend = II, this.tables = LI, this.registration = void 0, this.registration = new TI.d(II, (() => II.addFill(LI.spec)))
          }
          base(II, LI, eI, AI, XI, aI, SI, fI, GI, uI) {
            const yI = II.data;
            if (!(yI instanceof Uint16Array) || 32768 !== yI.length || 0 !== II.offset || 1024 !== II.stride[0] || 32 !== II.stride[1] || 1 !== II.stride[2] || (0 | LI) !== LI || (0 | eI) !== eI || (0 | AI) !== AI) return !1;
            if (function(II, LI) {
                return II > LI.maxTerrainHeight + 1 && !(KI.r.bedrockLevel >= II && KI.r.bedrockLevel < II + 32)
              }(eI, uI)) return !1;
            const HI = this.backend,
              vI = this.registration.idNow();
            let cI = HI.fillBase(vI, LI, eI, AI);
            if (cI === TI.l) {
              const II = function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
                var GI, uI;
                if (16 !== aI.numCaveTypes || 32 !== aI.jy || aI.caveTypeToBlockIds !== II.caveTypeToBlockIds || aI.caveTypePrioritization !== II.caveTypePrioritization || !(KI instanceof Int32Array) || !(fI.banks instanceof Int32Array) || !(fI.flora instanceof Int32Array)) return null;
                const yI = null !== (GI = null === (uI = AI.int16DataAt) || void 0 === uI ? void 0 : uI.call(AI, LI, eI)) && void 0 !== GI ? GI : null,
                  TI = XI.biomeIds.int16DataAt(LI, eI),
                  HI = XI.stoneTypeIds.int16DataAt(LI, eI),
                  vI = aI.int16DataAt(LI, eI);
                if (null === yI || null === TI || null === HI || null === vI) return null;
                const cI = new Float64Array(4 * SI.length);
                return SI.forEach(((II, LI) => {
                  cI[4 * LI] = II.x, cI[4 * LI + 1] = II.y, cI[4 * LI + 2] = II.z, cI[4 * LI + 3] = II.uS
                })), {
                  heightmap: yI,
                  biomeIds: TI,
                  stoneIds: HI,
                  Fe: vI,
                  LA: KI,
                  Oe: cI,
                  banks: fI.banks,
                  flora: fI.flora,
                  minTerrainHeight: fI.minTerrainHeight,
                  maxTerrainHeight: fI.maxTerrainHeight
                }
              }(this.tables, LI, AI, XI, aI, SI, fI, GI, uI);
              if (null === II || !HI.fillColumn(vI, LI, AI, II)) return !1;
              cI = HI.fillBase(vI, LI, eI, AI)
            }
            return cI === TI.h && (yI.set(HI.fillOut()), !0)
          }
        }

        function KA(II, LI) {
          var eI;
          return null === (eI = II.distribution[LI]) || void 0 === eI ? void 0 : eI.value
        }
        const SA = 8,
          fA = 6;
        let GA = null;
        class uA {
          constructor(II, LI, eI, XI, KI, SI, fI, GI, uI, HI) {
            var vI, cI, JI, BI, pI, zI, dI, CI, wI;
            if (this.jy = II, this.hashChunkContents = uI, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, !GA) {
              const II = KI ? 1750 : 125;
              GA = new yI.b("chunk columns", II, 4e4)
            }
            this.chunkColumnInfos = GA.partition(), this.caveGenerator = new hI(XI, II, LI, null !== (vI = null === fI || void 0 === fI ? void 0 : fI.Fe.De) && void 0 !== vI ? vI : "Lava");
            const mI = new ZL(LI, XI, II, null !== (cI = null === fI || void 0 === fI ? void 0 : fI.LA) && void 0 !== cI ? cI : [...NL, ...null !== (JI = null === GI || void 0 === GI ? void 0 : GI.uA) && void 0 !== JI ? JI : []]),
              UI = {
                jy: II,
                blockMetadata: LI,
                worldGenerator: this,
                seed: XI,
                biomeOpts: {
                  oreGenerator: mI
                }
              },
              sI = null !== (BI = null === fI || void 0 === fI ? void 0 : fI.te) && void 0 !== BI ? BI : null,
              WI = null !== (pI = null === GI || void 0 === GI ? void 0 : GI.buildBiomes) && void 0 !== pI ? pI : null,
              FI = null !== sI ? (0, oI.h)(sI, UI) : null !== WI ? this.buildTerrainBiomes(WI, UI) : (0, oI.i)(UI);
            this.biomeSelector = new oI.d(this, mI, XI, II, LI, FI), this.treeGenerator = new Re(this, this.biomeSelector, II, XI, LI), this.fixedPointPrefabTracker = new bI.c(SI, II), this.prefabGenerator = new Me({
              seed: XI,
              jy: II,
              blockMetadata: LI,
              itemMetadata: eI,
              typeSettings: {
                [aI.o.SURFACE]: {
                  densitySettings: {
                    [aI.l.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [aI.l.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [aI.l.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [aI.o.UNDERGROUND]: {
                  densitySettings: {
                    [aI.l.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [aI.l.HIGH]: null,
                    [aI.l.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new IL.e((0, IL.i)(XI)), this.heightmapPerturb = new AI.g([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${XI}HeightmapPerturb`);
            let lI = 0;
            for (const {
                amplitude: AI
              }
              of this.heightmapPerturb.customOctaves) lI += AI;
            this.waterBodyGenerator = new aL(this.biomeSelector, this.noWaterHeightmapGenerator, XI, II, lI, this.needOutsideWaterDist, KI, null === (zI = null === fI || void 0 === fI ? void 0 : fI.se) || void 0 === zI || zI), this.caveDecorationGenerator = new DL(LI, II, XI, null !== (dI = null === fI || void 0 === fI ? void 0 : fI.Fe.Oe) && void 0 !== dI ? dI : null), this.surfaceGenerator = new QL(II, this.biomeSelector, XI, LI), this.chunkFiller = new te(II, this.biomeSelector, this.treeGenerator, this.prefabGenerator, LI, mI, XI, HI), this.terrainParts = {
              jy: II,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (II, LI) => this.getClosestBiomesForChunk(II, LI),
              heightmapGenerator: (II, LI) => new IL.c(II, LI, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
            };
            const nI = (0, TI.R)((() => HL(this)), this.caveGenerator.nativeCaves, (() => qL(this)), (() => oL(this)));
            this.nativeColumnTerrain = null === nI ? null : new LA(nI, this.terrainParts), this.nativePlacementLive = null !== (CI = null === nI || void 0 === nI || null === (wI = nI.placement) || void 0 === wI ? void 0 : wI.live) && void 0 !== CI ? CI : null, this.chunkFiller.nativeFill = function(II) {
              const LI = (0, TI.T)();
              if (!TI.q || null === LI || ! function(II) {
                  return void 0 !== II.addFill && void 0 !== II.fillColumn && void 0 !== II.fillBase && void 0 !== II.fillOut
                }(LI)) return null;
              const eI = II();
              return null === eI ? null : new aA(LI, eI)
            }((() => function(II) {
              const {
                biomeSelector: LI,
                chunkFiller: eI,
                caveGenerator: AI
              } = II;
              if (32 !== II.jy || !VL(eI, te, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || 32 !== eI.jy || eI.biomeSelector !== LI || !VL(LI, oI.d, ["getBiomeFromId"]) || LI.anyStrata || !VL(eI.oreGenerator, ZL, ["addOresToChunk"]) || 32 !== eI.oreGenerator.jy) return null;
              const XI = [];
              for (const HI of LI.te) {
                const II = XA(null === HI || void 0 === HI ? void 0 : HI.biome);
                if (null === II) return null;
                XI.push(II)
              }
              const {
                numCaveTypes: aI,
                caveTypeToBlockId: KI,
                caveTypePrioritization: SI
              } = AI.caveMetadataForChunkCache;
              if (16 !== aI || !Array.isArray(KI) || !Array.isArray(SI)) return null;
              const fI = [];
              for (const HI of SI) {
                if (!Number.isInteger(HI) || HI < 0 || HI >= 16) return null;
                fI.push(HI)
              }
              const GI = [];
              for (let HI = 0; HI < 16; HI++) {
                const II = KI[HI];
                if ("number" === typeof II) GI.push({
                  block: AA(II)
                });
                else if (fI.includes(HI)) {
                  const LI = PL(II);
                  if (null === LI) return null;
                  GI.push({
                    ku: LI.spec,
                    values: LI.values.map(AA)
                  })
                } else GI.push({
                  block: 0
                })
              }
              const {
                bedrockId: uI,
                dirtId: yI,
                grassBlockId: TI
              } = eI;
              return {
                spec: {
                  te: XI,
                  Fe: GI,
                  priority: fI,
                  bedrock: AA(uI),
                  dirt: AA(yI),
                  grass: AA(TI)
                },
                caveTypeToBlockIds: KI,
                caveTypePrioritization: SI
              }
            }(this)))
          }
          getChunk(II, LI, eI, AI) {
            try {
              const {
                specialBlocks: XI
              } = this.getChunkInternal(II, LI, eI, AI);
              return {
                hash: this.hashChunkContents(II.data, JSON.stringify(XI)),
                specialBlocks: XI
              }
            } catch (XI) {
              return console.log(XI.stack), void console.error(XI.stack)
            }
          }
          getDistToLakeEdge(II, LI, eI) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(II, LI, eI)
          }
          getOresForChunkColumn(II, LI) {
            const eI = this.jy,
              AI = Math.floor(II / eI) * eI,
              XI = Math.floor(LI / eI) * eI,
              aI = Math.floor(eI / 2);
            return this.getClosestBiomesForChunk(AI, XI).getOrGenerate(AI + aI, XI + aI)[0].biome.oreGenerator.getOreBlocksForChunk(AI, XI)
          }
          buildTerrainBiomes(II, LI) {
            const eI = II({
              ...LI,
              biomeAt: (II, LI) => this.biomeSelector.getBiome(II, LI).biome
            });
            if (0 === eI.length) throw new Error("A world-gen terrain must build at least one biome");
            const AI = new Map;
            for (const {
                biome: aI
              }
              of eI) {
              var XI;
              if ((null !== (XI = AI.get(aI.key)) && void 0 !== XI ? XI : aI) !== aI) throw new Error(`A world-gen terrain built two biomes keyed "${aI.key}"`);
              AI.set(aI.key, aI)
            }
            return [...eI]
          }
          getPrefabLootChests(II, LI, eI, AI, XI) {
            const aI = new Map;
            for (const fI of this.prefabGenerator.getLootPrefabCentres(II, LI, eI, AI, this.biomeSelector)) {
              var KI;
              if (void 0 !== XI && fI.prefab.name !== XI) continue;
              const II = `${Math.floor(fI.x/this.jy)}|${Math.floor(fI.z/this.jy)}`,
                LI = null !== (KI = aI.get(II)) && void 0 !== KI ? KI : [];
              LI.push(fI), aI.set(II, LI)
            }
            const SI = [];
            for (const fI of aI.values()) {
              const II = Math.floor(fI[0].x / this.jy) * this.jy,
                LI = Math.floor(fI[0].z / this.jy) * this.jy,
                {
                  mainBiomes: eI,
                  nearestFixedPrefabInfoForChunk: AI,
                  heightmapVals: XI,
                  caveHeightmapVals: aI
                } = this.getColumnTerrain(II, LI),
                KI = this.prefabGenerator.getPrefabsForChunk(II, LI, XI, eI, aI, AI, this.biomeSelector);
              for (const GI of KI) {
                if (!fI.some((II => II.x === GI.centreX && II.z === GI.centreZ && II.prefab === GI.prefab))) continue;
                const II = null !== GI.prefab.undergroundYInterval;
                for (const {
                    x: LI,
                    y: eI,
                    z: AI
                  }
                  of GI.chestLocationToQuality.entries()) SI.push({
                  x: LI,
                  y: eI,
                  z: AI,
                  underground: II,
                  Be: GI.prefab.name
                })
              }
            }
            return SI
          }
          getChunkInternal(II, LI, eI, AI) {
            const {
              biomeInfos: XI,
              heightmapVals: aI,
              caveHeightmapVals: KI,
              treesForChunk: SI,
              chunkPrefabs: fI,
              chunkOres: GI,
              decodedFixedPointPrefabsForChunk: uI,
              caveDecorations: yI,
              surface: TI
            } = this.getInfoForChunkColumn(LI, AI);
            return this.chunkFiller.fillChunk(II, LI, eI, AI, aI, SI, fI, KI, GI, XI, uI, yI, TI)
          }
          getInfoForChunkColumn(II, LI) {
            var eI, AI, XI;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === II && this.mostRecentlyAccessedChunkColumnPos[1] === LI) return this.mostRecentlyAccessedChunkColumn;
            const aI = this.chunkColumnInfos.get(II, LI);
            if (aI) return this.mostRecentlyAccessedChunkColumnPos[0] = II, this.mostRecentlyAccessedChunkColumnPos[1] = LI, this.mostRecentlyAccessedChunkColumn = aI, aI;
            const KI = this.getColumnTerrain(II, LI),
              {
                mainBiomes: SI,
                nearestFixedPrefabInfoForChunk: fI,
                decodedFixedPointPrefabsForChunk: GI,
                heightmapVals: uI,
                caveHeightmapVals: yI,
                native: TI
              } = KI,
              HI = null !== TI && void 0 !== TI && TI.prefabs && null !== this.nativePlacementLive ? function(II, LI, eI) {
                const AI = [];
                let XI = 0;
                for (; XI < II.length;) {
                  if (XI + SA > II.length) return null;
                  const aI = LI.prefabs[II[XI]],
                    KI = II[XI + 6],
                    SI = II[XI + 7],
                    fI = XI + SA + KI + SI;
                  if (void 0 === aI || KI !== aI.chestLocations.length || SI !== aI.spawnerBlockLocations.length || fI > II.length) return null;
                  const GI = aI.transformationsEnabled ? LI.rotationValues[II[XI + 3]] : 0,
                    uI = !!aI.transformationsEnabled && LI.mirrorValues[II[XI + 4]];
                  if (void 0 === GI || void 0 === uI) return null;
                  const yI = [];
                  for (let LI = 0; LI < KI; LI++) {
                    const eI = KA(aI.chestLocations[LI].qualityDistribution, II[XI + SA + LI]);
                    if (void 0 === eI) return null;
                    yI.push(eI)
                  }
                  const TI = [];
                  for (let LI = 0; LI < SI; LI++) {
                    const eI = KA(aI.spawnerBlockLocations[LI].mobTypeDistribution, II[XI + SA + KI + LI]);
                    if (void 0 === eI) return null;
                    TI.push(eI)
                  }
                  const HI = je(aI, II[XI + 1], II[XI + 2], GI, uI);
                  AI.push(eI.prefabAtPoint(HI, GI, uI, II[XI + 5], yI, TI)), XI = fI
                }
                return AI
              }(TI.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              vI = null !== HI && void 0 !== HI ? HI : this.prefabGenerator.getPrefabsForChunk(II, LI, uI, SI, yI, fI, this.biomeSelector),
              cI = null !== TI && void 0 !== TI && TI.trees ? function(II) {
                const LI = [];
                for (let eI = 0; eI + fA <= II.length; eI += fA) LI.push({
                  treeX: II[eI],
                  treeZ: II[eI + 1],
                  trunkBase: II[eI + 2],
                  height: II[eI + 3],
                  vineDir: II[eI + 4],
                  treeType: II[eI + 5]
                });
                return LI
              }(TI.trees) : this.treeGenerator.getTreesForChunk(II, LI, uI, SI, yI, vI, fI);
            let JI = null !== (eI = null === TI || void 0 === TI ? void 0 : TI.LA) && void 0 !== eI ? eI : null;
            if (null === JI) {
              JI = SI.biome(II + Math.floor(this.jy / 2), LI + Math.floor(this.jy / 2)).oreGenerator.getOreBlocksForChunk(II, LI)
            }
            const BI = null !== (AI = null === TI || void 0 === TI ? void 0 : TI.Oe) && void 0 !== AI ? AI : this.caveDecorationGenerator.getDecorationsForChunkColumn(II, LI, uI, yI),
              hI = KI.biomeInfos(),
              pI = null !== (XI = null === TI || void 0 === TI ? void 0 : TI.surface) && void 0 !== XI ? XI : this.surfaceGenerator.getInfoForChunkColumn(II, LI, uI, yI, hI, fI),
              zI = {
                biomeInfos: hI,
                heightmapVals: uI.viewJustInnerChunk(),
                caveHeightmapVals: yI.viewJustInnerChunk(),
                treesForChunk: cI,
                chunkPrefabs: vI,
                chunkOres: JI,
                decodedFixedPointPrefabsForChunk: GI,
                caveDecorations: BI,
                surface: pI
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = II, this.mostRecentlyAccessedChunkColumnPos[1] = LI, this.mostRecentlyAccessedChunkColumn = zI, this.chunkColumnInfos.set(II, LI, zI), zI
          }
          getColumnTerrain(II, LI) {
            var eI, XI;
            return null !== (eI = null === (XI = this.nativeColumnTerrain) || void 0 === XI ? void 0 : XI.make(II, LI)) && void 0 !== eI ? eI : function(II, LI, eI) {
              const XI = II.closestBiomesForChunk(LI, eI),
                {
                  nearestFixedPrefabInfoForChunk: KI,
                  decodedFixedPointPrefabsForChunk: SI
                } = II.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(LI, eI),
                fI = II.heightmapGenerator(XI, KI),
                GI = AI.q.create(II.jy, [LI, eI], aI.f.NumFields, fI),
                uI = II.caveGenerator.getCaveHeightmapVals(LI, eI, GI),
                yI = new ge(XI);
              return {
                mainBiomes: yI,
                nearestFixedPrefabInfoForChunk: KI,
                decodedFixedPointPrefabsForChunk: SI,
                heightmapVals: GI,
                caveHeightmapVals: uI,
                biomeInfos: () => II.biomeSelector.getBiomeInfoForChunkFill(LI, eI, yI),
                native: null
              }
            }(this.terrainParts, II, LI)
          }
          getClosestBiomesForChunk(II, LI) {
            return AI.t.create(this.jy, [II, LI], this.biomeSelector)
          }
        }
      },
      66234: (II, LI, eI) => {
        eI.d(LI, {
          B: () => fI,
          D: () => GI,
          F: () => aI,
          H: () => XI,
          I: () => KI,
          M: () => wI,
          N: () => WI,
          P: () => dI,
          R: () => UI,
          T: () => hI,
          X: () => BI,
          d: () => pI,
          h: () => vI,
          l: () => cI,
          m: () => HI,
          n: () => AI,
          q: () => TI,
          t: () => yI,
          x: () => uI,
          z: () => SI
        });
        const AI = 16,
          XI = 1,
          aI = 2,
          KI = 4,
          SI = XI | aI | KI,
          fI = 8,
          GI = 16,
          uI = fI,
          yI = !0,
          TI = !0,
          HI = 0,
          vI = 1,
          cI = 2;
        let JI = null;

        function BI(II, LI) {
          const eI = JI;
          JI = II;
          try {
            return LI()
          } finally {
            JI = eI
          }
        }

        function hI() {
          return JI
        }
        class pI {
          constructor(II, LI) {
            this.backend = II, this.add = LI, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation && this.register(), this.id
          }
          register() {
            const II = this.backend.generation;
            this.id = this.add(), this.generation = II
          }
        }
        class zI {
          constructor(II, LI, eI, AI, XI) {
            this.backend = II, this.registration = void 0, this.registration = new pI(II, (() => void 0 === XI ? II.addOctaves(LI, eI, AI) : II.addThreshold(LI, eI, AI, XI.remaining, XI.low, XI.high)))
          }
          getOctaves(II, LI) {
            return this.backend.octaves(this.registration.idNow(), II, LI)
          }
        }

        function dI(II, LI, eI) {
          const AI = JI;
          if (null === AI) return null;
          const XI = LI.map(((LI, eI) => `${II}${eI}`)),
            aI = LI.map((II => {
              let {
                amplitude: LI
              } = II;
              return LI
            })),
            KI = LI.map((II => {
              let {
                frequency: LI
              } = II;
              return LI
            }));
          return new zI(AI, XI, aI, KI, eI)
        }
        class CI {
          constructor(II, LI) {
            this.backend = II, this.registration = void 0, this.registration = new pI(II, (() => II.addCaves(LI)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(II, LI, eI) {
            return this.backend.cavesChunk(this.registration.idNow(), II, LI, eI)
          }
          column(II, LI, eI, AI) {
            return this.backend.cavesColumn(this.registration.idNow(), II, LI, eI, AI)
          }
        }

        function wI(II) {
          return null === JI ? null : new CI(JI, II)
        }
        class mI {
          constructor(II, LI, eI, AI, XI) {
            this.backend = II, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== AI, this.placement = XI, this.registration = new pI(II, (() => II.addTerrain(LI, null === eI ? null : eI.idNow(), AI, null === XI ? null : XI.spec)))
          }
          chunk(II, LI, eI) {
            return this.backend.terrainChunk(this.registration.idNow(), II, LI, eI)
          }
          column(II, LI, eI, AI, XI) {
            return this.backend.terrainColumn(this.registration.idNow(), II, LI, eI, AI, XI)
          }
          surface(II, LI, eI) {
            return this.backend.terrainSurface(this.registration.idNow(), II, LI, eI)
          }
        }

        function UI(II, LI, eI, AI) {
          const XI = JI;
          if (null === XI) return null;
          const aI = II();
          return null === aI ? null : new mI(XI, aI, LI, null === LI ? null : eI(), null === LI ? null : AI())
        }
        class sI {
          constructor(II, LI) {
            this.backend = II, this.registration = void 0, this.registration = new pI(II, (() => II.addLoot(LI)))
          }
          chest(II, LI, eI, AI) {
            return this.backend.lootChest(this.registration.idNow(), II, LI, eI, AI)
          }
        }

        function WI(II) {
          const LI = JI;
          if (null === LI) return null;
          const eI = II();
          return null === eI ? null : new sI(LI, eI)
        }
      },
      66221: (II, LI, eI) => {
        eI.d(LI, {
          b: () => EI,
          d: () => sI,
          g: () => mI,
          k: () => UI,
          n: () => DI,
          q: () => jI,
          t: () => nI,
          w: () => dI,
          z: () => zI,
          C: () => wI,
          E: () => JI,
          F: () => CI,
          G: () => pI,
          J: () => hI
        });
        var AI = eI(66200),
          XI = eI.n(AI);
        const aI = .5 * (Math.sqrt(3) - 1),
          KI = (3 - Math.sqrt(3)) / 6,
          SI = 1 / 3,
          fI = 1 / 6,
          GI = (Math.sqrt(5) - 1) / 4,
          uI = (5 - Math.sqrt(5)) / 20,
          yI = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          TI = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const HI = class {
          constructor() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const LI = "function" == typeof II ? II : function(II) {
              let LI = 0,
                eI = 0,
                AI = 0,
                XI = 1;
              const aI = function() {
                let II = 4022871197;
                return function(LI) {
                  LI = LI.toString();
                  for (let eI = 0; eI < LI.length; eI++) {
                    II += LI.charCodeAt(eI);
                    let AI = .02519603282416938 * II;
                    II = AI >>> 0, AI -= II, AI *= II, II = AI >>> 0, AI -= II, II += 4294967296 * AI
                  }
                  return 2.3283064365386963e-10 * (II >>> 0)
                }
              }();
              LI = aI(" "), eI = aI(" "), AI = aI(" "), LI -= aI(II), LI < 0 && (LI += 1);
              eI -= aI(II), eI < 0 && (eI += 1);
              AI -= aI(II), AI < 0 && (AI += 1);
              return function() {
                const II = 2091639 * LI + 2.3283064365386963e-10 * XI;
                return LI = eI, eI = AI, AI = II - (XI = 0 | II)
              }
            }(II);
            this.p = function(II) {
              const LI = new Uint8Array(256);
              for (let eI = 0; eI < 256; eI++) LI[eI] = eI;
              for (let eI = 0; eI < 255; eI++) {
                const AI = eI + ~~(II() * (256 - eI)),
                  XI = LI[eI];
                LI[eI] = LI[AI], LI[AI] = XI
              }
              return LI
            }(LI), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let eI = 0; eI < 512; eI++) this.perm[eI] = this.p[255 & eI], this.permMod12[eI] = this.perm[eI] % 12
          }
          noise2D(II, LI) {
            const eI = this.permMod12,
              AI = this.perm;
            let XI = 0,
              SI = 0,
              fI = 0;
            const GI = (II + LI) * aI,
              uI = Math.floor(II + GI),
              TI = Math.floor(LI + GI),
              HI = (uI + TI) * KI,
              vI = II - (uI - HI),
              cI = LI - (TI - HI);
            let JI, BI;
            vI > cI ? (JI = 1, BI = 0) : (JI = 0, BI = 1);
            const hI = vI - JI + KI,
              pI = cI - BI + KI,
              zI = vI - 1 + 2 * KI,
              dI = cI - 1 + 2 * KI,
              CI = 255 & uI,
              wI = 255 & TI;
            let mI = .5 - vI * vI - cI * cI;
            if (mI >= 0) {
              const II = 3 * eI[CI + AI[wI]];
              mI *= mI, XI = mI * mI * (yI[II] * vI + yI[II + 1] * cI)
            }
            let UI = .5 - hI * hI - pI * pI;
            if (UI >= 0) {
              const II = 3 * eI[CI + JI + AI[wI + BI]];
              UI *= UI, SI = UI * UI * (yI[II] * hI + yI[II + 1] * pI)
            }
            let sI = .5 - zI * zI - dI * dI;
            if (sI >= 0) {
              const II = 3 * eI[CI + 1 + AI[wI + 1]];
              sI *= sI, fI = sI * sI * (yI[II] * zI + yI[II + 1] * dI)
            }
            return 70 * (XI + SI + fI)
          }
          noise3D(II, LI, eI) {
            const AI = this.permMod12,
              XI = this.perm;
            let aI, KI, GI, uI;
            const TI = (II + LI + eI) * SI,
              HI = Math.floor(II + TI),
              vI = Math.floor(LI + TI),
              cI = Math.floor(eI + TI),
              JI = (HI + vI + cI) * fI,
              BI = II - (HI - JI),
              hI = LI - (vI - JI),
              pI = eI - (cI - JI);
            let zI, dI, CI, wI, mI, UI;
            BI >= hI ? hI >= pI ? (zI = 1, dI = 0, CI = 0, wI = 1, mI = 1, UI = 0) : BI >= pI ? (zI = 1, dI = 0, CI = 0, wI = 1, mI = 0, UI = 1) : (zI = 0, dI = 0, CI = 1, wI = 1, mI = 0, UI = 1) : hI < pI ? (zI = 0, dI = 0, CI = 1, wI = 0, mI = 1, UI = 1) : BI < pI ? (zI = 0, dI = 1, CI = 0, wI = 0, mI = 1, UI = 1) : (zI = 0, dI = 1, CI = 0, wI = 1, mI = 1, UI = 0);
            const sI = BI - zI + fI,
              WI = hI - dI + fI,
              FI = pI - CI + fI,
              lI = BI - wI + 2 * fI,
              nI = hI - mI + 2 * fI,
              DI = pI - UI + 2 * fI,
              OI = BI - 1 + .5,
              MI = hI - 1 + .5,
              NI = pI - 1 + .5,
              ZI = 255 & HI,
              jI = 255 & vI,
              QI = 255 & cI;
            let iI = .6 - BI * BI - hI * hI - pI * pI;
            if (iI < 0) aI = 0;
            else {
              const II = 3 * AI[ZI + XI[jI + XI[QI]]];
              iI *= iI, aI = iI * iI * (yI[II] * BI + yI[II + 1] * hI + yI[II + 2] * pI)
            }
            let VI = .6 - sI * sI - WI * WI - FI * FI;
            if (VI < 0) KI = 0;
            else {
              const II = 3 * AI[ZI + zI + XI[jI + dI + XI[QI + CI]]];
              VI *= VI, KI = VI * VI * (yI[II] * sI + yI[II + 1] * WI + yI[II + 2] * FI)
            }
            let EI = .6 - lI * lI - nI * nI - DI * DI;
            if (EI < 0) GI = 0;
            else {
              const II = 3 * AI[ZI + wI + XI[jI + mI + XI[QI + UI]]];
              EI *= EI, GI = EI * EI * (yI[II] * lI + yI[II + 1] * nI + yI[II + 2] * DI)
            }
            let xI = .6 - OI * OI - MI * MI - NI * NI;
            if (xI < 0) uI = 0;
            else {
              const II = 3 * AI[ZI + 1 + XI[jI + 1 + XI[QI + 1]]];
              xI *= xI, uI = xI * xI * (yI[II] * OI + yI[II + 1] * MI + yI[II + 2] * NI)
            }
            return 32 * (aI + KI + GI + uI)
          }
          noise4D(II, LI, eI, AI) {
            const XI = this.perm;
            let aI, KI, SI, fI, yI;
            const HI = (II + LI + eI + AI) * GI,
              vI = Math.floor(II + HI),
              cI = Math.floor(LI + HI),
              JI = Math.floor(eI + HI),
              BI = Math.floor(AI + HI),
              hI = (vI + cI + JI + BI) * uI,
              pI = II - (vI - hI),
              zI = LI - (cI - hI),
              dI = eI - (JI - hI),
              CI = AI - (BI - hI);
            let wI = 0,
              mI = 0,
              UI = 0,
              sI = 0;
            pI > zI ? wI++ : mI++, pI > dI ? wI++ : UI++, pI > CI ? wI++ : sI++, zI > dI ? mI++ : UI++, zI > CI ? mI++ : sI++, dI > CI ? UI++ : sI++;
            const WI = wI >= 3 ? 1 : 0,
              FI = mI >= 3 ? 1 : 0,
              lI = UI >= 3 ? 1 : 0,
              nI = sI >= 3 ? 1 : 0,
              DI = wI >= 2 ? 1 : 0,
              OI = mI >= 2 ? 1 : 0,
              MI = UI >= 2 ? 1 : 0,
              NI = sI >= 2 ? 1 : 0,
              ZI = wI >= 1 ? 1 : 0,
              jI = mI >= 1 ? 1 : 0,
              QI = UI >= 1 ? 1 : 0,
              iI = sI >= 1 ? 1 : 0,
              VI = pI - WI + uI,
              EI = zI - FI + uI,
              xI = dI - lI + uI,
              YI = CI - nI + uI,
              rI = pI - DI + 2 * uI,
              RI = zI - OI + 2 * uI,
              qI = dI - MI + 2 * uI,
              tI = CI - NI + 2 * uI,
              gI = pI - ZI + 3 * uI,
              PI = zI - jI + 3 * uI,
              bI = dI - QI + 3 * uI,
              kI = CI - iI + 3 * uI,
              oI = pI - 1 + 4 * uI,
              IL = zI - 1 + 4 * uI,
              LL = dI - 1 + 4 * uI,
              eL = CI - 1 + 4 * uI,
              AL = 255 & vI,
              XL = 255 & cI,
              aL = 255 & JI,
              KL = 255 & BI;
            let SL = .6 - pI * pI - zI * zI - dI * dI - CI * CI;
            if (SL < 0) aI = 0;
            else {
              const II = XI[AL + XI[XL + XI[aL + XI[KL]]]] % 32 * 4;
              SL *= SL, aI = SL * SL * (TI[II] * pI + TI[II + 1] * zI + TI[II + 2] * dI + TI[II + 3] * CI)
            }
            let fL = .6 - VI * VI - EI * EI - xI * xI - YI * YI;
            if (fL < 0) KI = 0;
            else {
              const II = XI[AL + WI + XI[XL + FI + XI[aL + lI + XI[KL + nI]]]] % 32 * 4;
              fL *= fL, KI = fL * fL * (TI[II] * VI + TI[II + 1] * EI + TI[II + 2] * xI + TI[II + 3] * YI)
            }
            let GL = .6 - rI * rI - RI * RI - qI * qI - tI * tI;
            if (GL < 0) SI = 0;
            else {
              const II = XI[AL + DI + XI[XL + OI + XI[aL + MI + XI[KL + NI]]]] % 32 * 4;
              GL *= GL, SI = GL * GL * (TI[II] * rI + TI[II + 1] * RI + TI[II + 2] * qI + TI[II + 3] * tI)
            }
            let uL = .6 - gI * gI - PI * PI - bI * bI - kI * kI;
            if (uL < 0) fI = 0;
            else {
              const II = XI[AL + ZI + XI[XL + jI + XI[aL + QI + XI[KL + iI]]]] % 32 * 4;
              uL *= uL, fI = uL * uL * (TI[II] * gI + TI[II + 1] * PI + TI[II + 2] * bI + TI[II + 3] * kI)
            }
            let yL = .6 - oI * oI - IL * IL - LL * LL - eL * eL;
            if (yL < 0) yI = 0;
            else {
              const II = XI[AL + 1 + XI[XL + 1 + XI[aL + 1 + XI[KL + 1]]]] % 32 * 4;
              yL *= yL, yI = yL * yL * (TI[II] * oI + TI[II + 1] * IL + TI[II + 2] * LL + TI[II + 3] * eL)
            }
            return 27 * (aI + KI + SI + fI + yI)
          }
        };
        var vI = eI(66225),
          cI = eI(66234);

        function JI(II, LI, eI) {
          return Math.abs(II[0] - LI) + Math.abs(II[1] - eI)
        }

        function BI(II, LI) {
          const eI = II[0] - LI[0],
            AI = II[1] - LI[1];
          return eI * eI + AI * AI
        }

        function hI(II, LI, eI) {
          const AI = II[0] - LI,
            XI = II[1] - eI;
          return AI * AI + XI * XI
        }

        function pI(II, LI, eI) {
          const AI = II[0] - LI,
            XI = II[1] - eI;
          return Math.sqrt(AI * AI + XI * XI)
        }

        function zI(II, LI, eI) {
          const AI = BI(LI, eI),
            XI = ((II[0] - LI[0]) * (eI[0] - LI[0]) + (II[1] - LI[1]) * (eI[1] - LI[1])) / AI;
          let aI, KI, SI;
          return XI < 0 ? (aI = LI[0], KI = LI[1], SI = 0) : XI > 1 ? (aI = eI[0], KI = eI[1], SI = 1) : (aI = LI[0] + XI * (eI[0] - LI[0]), KI = LI[1] + XI * (eI[1] - LI[1]), SI = XI), {
            ku: pI(II, aI, KI),
            fracAlong: SI,
            lineSegmentLength: Math.sqrt(AI)
          }
        }

        function dI(II, LI, eI) {
          const AI = BI(LI, eI),
            XI = ((II[0] - LI[0]) * (eI[0] - LI[0]) + (II[1] - LI[1]) * (eI[1] - LI[1])) / AI;
          return pI(II, LI[0] + XI * (eI[0] - LI[0]), LI[1] + XI * (eI[1] - LI[1]))
        }

        function CI(II) {
          if (Math.abs(II[0]) < 1e-4) II[0] = 0, II[1] = 1;
          else {
            const LI = Math.sqrt(II[0] * II[0] + II[1] * II[1]);
            II[0] = II[0] / LI, II[1] = II[1] / LI
          }
        }

        function wI(II) {
          let LI = 0;
          for (const {
              amplitude: eI
            }
            of II.customOctaves) LI += eI;
          return LI
        }
        class mI {
          constructor(II, LI) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== LI, "Seed must be defined"), this.customOctaves = II, this.seed = LI, this.native = (0, cI.P)(LI, II), null === this.native)
              for (let eI = 0; eI < II.length; eI++) this._simplexes.push(new HI(`${LI}${eI}`))
          }
          maxMagnitude() {
            let II = 1;
            for (const {
                amplitude: LI
              }
              of this.customOctaves) II += Math.abs(LI);
            return II
          }
          getOctaves(II, LI) {
            if (null !== this.native) return this.native.getOctaves(II, LI);
            let eI = 0;
            for (let AI = 0; AI < this.customOctaves.length; AI++) {
              const {
                amplitude: XI,
                frequency: aI
              } = this.customOctaves[AI];
              eI += this._simplexes[AI].noise2D(II * aI, LI * aI) * XI
            }
            return eI
          }
        }
        class UI {
          constructor(II, LI, eI) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== eI, "Seed must be defined"), this.customOctaves = II, this.threshold = LI, this.remainingAmplitudes = new Array(II.length);
            let AI = 0;
            for (let XI = this.remainingAmplitudes.length - 1; XI >= 0; XI--) AI += this.customOctaves[XI].amplitude, this.remainingAmplitudes[XI] = AI;
            if (this.native = (0, cI.P)(eI, II, {
                remaining: this.remainingAmplitudes,
                low: LI.low,
                high: LI.high
              }), null === this.native)
              for (let XI = 0; XI < II.length; XI++) this._simplexes.push(new HI(`${eI}${XI}`))
          }
          getOctaves(II, LI) {
            if (null !== this.native) return this.native.getOctaves(II, LI);
            let eI = 0;
            for (let AI = 0; AI < this.customOctaves.length; AI++) {
              if (eI - this.remainingAmplitudes[AI] > this.threshold.high || eI + this.remainingAmplitudes[AI] < this.threshold.low) return vI.b;
              const {
                amplitude: XI,
                frequency: aI
              } = this.customOctaves[AI];
              eI += this._simplexes[AI].noise2D(II * aI, LI * aI) * XI
            }
            return eI
          }
        }
        class sI {
          constructor(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(II * II);
            this.chunkBottomLeft = LI, this.array = void 0, this.array = XI()(eI, [II, II])
          }
          set(II, LI, eI) {
            this.array.set(II - this.chunkBottomLeft[0], LI - this.chunkBottomLeft[1], eI)
          }
          get(II, LI) {
            return this.array.get(II - this.chunkBottomLeft[0], LI - this.chunkBottomLeft[1])
          }
          int16DataAt(II, LI) {
            return this.chunkBottomLeft[0] === II && this.chunkBottomLeft[1] === LI ? this.array.data : null
          }
        }
        class WI {
          constructor(II, LI, eI, AI) {
            let aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(II * II * eI * AI);
            if (this.chunkBottomLeft = LI, this.chunkTopRight = void 0, this.array = void 0, aI.length !== II * II * eI * AI) throw new Error(`Int16FourDArray data holds ${aI.length} values, not ${II*II*eI*AI}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + II - 1, this.chunkBottomLeft[1] + II - 1], this.array = XI()(aI, [II, II, eI, AI])
          }
          isInBounds(II, LI) {
            return II >= this.chunkBottomLeft[0] && II <= this.chunkTopRight[0] && LI >= this.chunkBottomLeft[1] && LI <= this.chunkTopRight[1]
          }
          set(II, LI, eI, AI, XI) {
            this.array.set(II - this.chunkBottomLeft[0], LI - this.chunkBottomLeft[1], eI, AI, XI)
          }
          get(II, LI, eI, AI) {
            return this.array.get(II - this.chunkBottomLeft[0], LI - this.chunkBottomLeft[1], eI, AI)
          }
          int16DataAt(II, LI) {
            return this.chunkBottomLeft[0] === II && this.chunkBottomLeft[1] === LI ? this.array.data : null
          }
          fill(II) {
            for (let LI = 0; LI < this.array.shape[0]; LI++)
              for (let eI = 0; eI < this.array.shape[1]; eI++)
                for (let AI = 0; AI < this.array.shape[2]; AI++)
                  for (let XI = 0; XI < this.array.shape[3]; XI++) this.array.set(LI, eI, AI, XI, II)
          }
        }
        class FI {
          constructor(II, LI, eI) {
            let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(II * II * eI);
            this.chunkBottomLeft = LI, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + II - 1, this.chunkBottomLeft[1] + II - 1], this.array = XI()(AI, [II, II, eI])
          }
          isInBounds(II, LI) {
            return II >= this.chunkBottomLeft[0] && II <= this.chunkTopRight[0] && LI >= this.chunkBottomLeft[1] && LI <= this.chunkTopRight[1]
          }
          set(II, LI, eI, AI) {
            this.array.set(II - this.chunkBottomLeft[0], LI - this.chunkBottomLeft[1], eI, AI)
          }
          get(II, LI, eI) {
            return this.array.get(II - this.chunkBottomLeft[0], LI - this.chunkBottomLeft[1], eI)
          }
          int16DataAt(II, LI) {
            return this.chunkBottomLeft[0] === II && this.chunkBottomLeft[1] === LI ? this.array.data : null
          }
        }
        class lI {
          constructor(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = LI, this.needOutsideChunkDist = eI, this.chunkTopRight = void 0, this.array = void 0;
            const AI = II + 2 * eI,
              aI = new Array(AI * AI);
            this.chunkTopRight = [this.chunkBottomLeft[0] + II - 1, this.chunkBottomLeft[1] + II - 1], this.array = XI()(aI, [AI, AI])
          }
          isInBounds(II, LI) {
            return II >= this.chunkBottomLeft[0] && II <= this.chunkTopRight[0] && LI >= this.chunkBottomLeft[1] && LI <= this.chunkTopRight[1]
          }
          set(II, LI, eI) {
            this.array.set(II - this.chunkBottomLeft[0] + this.needOutsideChunkDist, LI - this.chunkBottomLeft[1] + this.needOutsideChunkDist, eI)
          }
          get(II, LI) {
            return this.array.get(II - this.chunkBottomLeft[0] + this.needOutsideChunkDist, LI - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class nI {
          constructor(II, LI) {
            this.innerContiguousArray = II, this.generator = LI, this.outerSparseArray = []
          }
          static create(II, LI, eI) {
            const AI = new lI(II, LI);
            for (let XI = LI[0]; XI < LI[0] + II; XI++)
              for (let aI = LI[1]; aI < LI[1] + II; aI++) {
                const II = eI.generate(XI, aI);
                AI.set(XI, aI, II)
              }
            return new nI(AI, eI)
          }
          getOrGenerate(II, LI) {
            var eI;
            if (this.innerContiguousArray.isInBounds(II, LI)) return this.innerContiguousArray.get(II, LI);
            let AI = null === (eI = this.outerSparseArray[II]) || void 0 === eI ? void 0 : eI[LI];
            return void 0 !== AI || (AI = this.generator.generate(II, LI), this.outerSparseArray[II] || (this.outerSparseArray[II] = []), this.outerSparseArray[II][LI] = AI), AI
          }
        }
        class DI {
          constructor(II) {
            this.generator = II, this.cache = new Map
          }
          getOrGenerate(II, LI) {
            let eI = this.cache.get(II);
            if (void 0 !== eI) {
              const II = eI.get(LI);
              if (void 0 !== II) return II
            } else eI = new Map, this.cache.set(II, eI);
            const AI = this.generator.generate(II, LI);
            return eI.set(LI, AI), AI
          }
        }
        class OI {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(II, LI) {
            if (II !== this.lastX || LI !== this.lastZ) {
              var eI;
              const AI = null === (eI = this.columns[II]) || void 0 === eI ? void 0 : eI[LI];
              if (void 0 === AI) return;
              this.keep(II, LI, AI)
            }
            return this.lastColumn
          }
          getOrCreate(II, LI) {
            return II === this.lastX && LI === this.lastZ || this.keep(II, LI, (this.columns[II] ??= [])[LI] ??= []), this.lastColumn
          }
          keep(II, LI, eI) {
            this.lastX = II, this.lastZ = LI, this.lastColumn = eI
          }
        }
        class MI {
          constructor() {
            this.columns = new OI
          }
          get(II, LI, eI) {
            var AI;
            return null === (AI = this.columns.get(II, LI)) || void 0 === AI ? void 0 : AI[eI]
          }
          set(II, LI, eI, AI) {
            this.columns.getOrCreate(II, LI)[eI] = AI
          }
        }
        class NI {
          constructor(II, LI) {
            this.outerSparseArray = II, this.innerContiguousArray = LI
          }
          get(II, LI, eI) {
            if (this.innerContiguousArray.isInBounds(II, LI)) return this.innerContiguousArray.get(II, LI, eI);
            const AI = this.outerSparseArray.get(II, LI, eI);
            if (void 0 === AI) throw new Error(`Number not found for x=${II}, z=${LI}, thirdIndex=${eI}`);
            return AI
          }
          int16DataAt(II, LI) {
            return this.innerContiguousArray.int16DataAt(II, LI)
          }
        }
        const ZI = new class {
          get(II, LI, eI) {}
        };
        class jI {
          constructor(II, LI) {
            this.innerContiguousArray = II, this.generator = LI, this.outerSparseArray = new MI
          }
          static create(II, LI, eI, AI) {
            const XI = new FI(II, LI, eI);
            for (let aI = LI[0]; aI < LI[0] + II; aI++)
              for (let eI = LI[1]; eI < LI[1] + II; eI++) AI.generateAndSet(aI, eI, XI);
            return new jI(XI, AI)
          }
          static fromInner(II, LI, eI, AI, XI) {
            return new jI(new FI(LI, eI, AI, II), XI)
          }
          getOrGenerate(II, LI, eI) {
            if (this.innerContiguousArray.isInBounds(II, LI)) return this.innerContiguousArray.get(II, LI, eI);
            {
              const AI = this.outerSparseArray.get(II, LI, eI);
              if (void 0 !== AI) return AI
            }
            return this.generator.generateAndSet(II, LI, this.outerSparseArray), this.outerSparseArray.get(II, LI, eI)
          }
          viewJustInnerChunk() {
            return new NI(ZI, this.innerContiguousArray)
          }
        }
        class QI {
          constructor() {
            this.columns = new OI
          }
          get(II, LI, eI, AI) {
            var XI, aI;
            return null === (XI = this.columns.get(II, LI)) || void 0 === XI || null === (aI = XI[eI]) || void 0 === aI ? void 0 : aI[AI]
          }
          set(II, LI, eI, AI, XI) {
            const aI = this.columns.getOrCreate(II, LI);
            aI[eI] || (aI[eI] = []), aI[eI][AI] = XI
          }
        }
        class iI {
          constructor(II, LI) {
            this.outerSparseArray = II, this.innerContiguousArray = LI
          }
          get(II, LI, eI, AI) {
            if (this.innerContiguousArray.isInBounds(II, LI)) return this.innerContiguousArray.get(II, LI, eI, AI);
            const XI = this.outerSparseArray.get(II, LI, eI, AI);
            if (void 0 === XI) throw new Error(`Number not found for x=${II}, z=${LI}, thirdIndex=${eI}, fourthIndex=${AI}`);
            return XI
          }
          int16DataAt(II, LI) {
            return this.innerContiguousArray.int16DataAt(II, LI)
          }
        }
        const VI = new class {
          get(II, LI, eI, AI) {}
        };
        class EI {
          constructor(II, LI) {
            this.innerContiguousArray = II, this.generator = LI, this.outerSparseArray = new QI
          }
          static create(II, LI, eI, AI, XI) {
            const aI = new WI(II, LI, eI, AI);
            for (let KI = LI[0]; KI < LI[0] + II; KI++)
              for (let eI = LI[1]; eI < LI[1] + II; eI++) XI.generateAndSet(KI, eI, aI);
            return new EI(aI, XI)
          }
          static fromInner(II, LI, eI, AI, XI, aI) {
            const KI = new WI(LI, eI, AI, XI, II);
            return new EI(KI, aI)
          }
          getOrGenerate(II, LI, eI, AI) {
            if (this.innerContiguousArray.isInBounds(II, LI)) return this.innerContiguousArray.get(II, LI, eI, AI);
            {
              const XI = this.outerSparseArray.get(II, LI, eI, AI);
              if (void 0 !== XI) return XI
            }
            return this.generator.generateAndSet(II, LI, this.outerSparseArray), this.outerSparseArray.get(II, LI, eI, AI)
          }
          viewJustInnerChunk() {
            return new iI(VI, this.innerContiguousArray)
          }
        }
      },
      66225: (II, LI, eI) => {
        eI.d(LI, {
          b: () => fI,
          f: () => KI,
          j: () => GI,
          l: () => aI,
          m: () => SI,
          p: () => XI,
          r: () => AI
        });
        const AI = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          XI = -1e4,
          aI = 1e4,
          KI = 15,
          SI = -1e4,
          fI = -1e4,
          GI = 2
      },
      66240: (II, LI, eI) => {
        eI.d(LI, {
          b: () => XI,
          f: () => AI,
          h: () => fI,
          l: () => SI,
          o: () => KI,
          r: () => aI
        });
        let AI = function(II) {
            return II[II.GroundHeight = 0] = "GroundHeight", II[II.WaterHeight = 1] = "WaterHeight", II[II.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", II[II.IsLake = 3] = "IsLake", II[II.NumFields = 4] = "NumFields", II
          }({}),
          XI = function(II) {
            return II[II.FloorY = 0] = "FloorY", II[II.CeilingY = 1] = "CeilingY", II[II.NumFields = 2] = "NumFields", II
          }({});
        const aI = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let KI = function(II) {
            return II[II.SURFACE = 0] = "SURFACE", II[II.UNDERGROUND = 1] = "UNDERGROUND", II
          }({}),
          SI = function(II) {
            return II[II.HIGH = 0] = "HIGH", II[II.MEDIUM = 1] = "MEDIUM", II[II.VERY_HIGH = 2] = "VERY_HIGH", II
          }({}),
          fI = function(II) {
            return II[II.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", II[II.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", II[II.NumFields = 2] = "NumFields", II
          }({})
      },
      3844: (II, LI, eI) => {
        eI.d(LI, {
          c: () => fI,
          f: () => aI,
          g: () => AI,
          i: () => SI,
          j: () => KI,
          l: () => XI
        });
        class AI {
          constructor(II) {
            this.a = void 0, this.reseed(II)
          }
          reseed(II) {
            let LI = 2166136261;
            for (let eI = 0; eI < II.length; eI++) LI = Math.imul(LI ^ II.charCodeAt(eI), 16777619);
            this.a = LI
          }
          next() {
            let II = this.a += 1831565813;
            return II = Math.imul(II ^ II >>> 15, 1 | II), II ^= II + Math.imul(II ^ II >>> 7, 61 | II), ((II ^ II >>> 14) >>> 0) / 4294967296
          }
        }

        function XI(II, LI) {
          for (let eI = 0; eI < II.length; eI++) {
            const AI = eI + Math.floor(LI.next() * (II.length - eI));
            [II[eI], II[AI]] = [II[AI], II[eI]]
          }
          return II
        }
        class aI {
          constructor(II) {
            if (this.distribution = void 0, II.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(II)}`);
            const LI = new Set;
            let eI = 0;
            for (const XI of II) {
              const AI = XI.value;
              if (LI.has(AI)) throw new Error(`Values must be unique: ${JSON.stringify(II)}`);
              LI.add(AI);
              const aI = XI.weight;
              if (aI <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(II)}`);
              eI += aI
            }
            let AI = 0;
            this.distribution = II.map((II => {
              let {
                weight: LI,
                value: XI
              } = II;
              return AI += LI / eI, {
                cumulativeProbability: AI,
                value: XI
              }
            }))
          }
          sample(II) {
            const LI = II.next();
            for (const eI of this.distribution)
              if (LI < eI.cumulativeProbability) return eI.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class KI {
          constructor(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, II > LI) throw new Error(`Min must be less than or equal to Max, but Min=${II} and Max=${LI}`);
            eI ? (this.multiplier = II - LI, this.offset = LI) : (this.multiplier = LI - II, this.offset = II)
          }
          sample(II) {
            return II.next() * this.multiplier + this.offset
          }
        }
        class SI {
          constructor(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new KI(II, LI, eI), !Number.isInteger(II) || !Number.isInteger(LI)) throw new Error(`Min and Max must be integers, but Min=${II} and Max=${LI}`)
          }
          sample(II) {
            const LI = this.uniformRealDistribution.sample(II);
            return Math.floor(LI)
          }
        }
        class fI {
          constructor(II) {
            this.probability = II
          }
          sample(II) {
            return II.next() < this.probability
          }
        }
      },
      725: (II, LI, eI) => {
        eI.d(LI, {
          B: () => HI,
          E: () => vI,
          G: () => fI,
          N: () => yI,
          d: () => SI,
          g: () => KI,
          h: () => XI,
          r: () => aI,
          v: () => TI,
          x: () => GI
        });
        var AI = eI(728);
        const XI = 36;
        let aI = function(II) {
            return II[II.Maple = 0] = "Maple", II[II.Pine = 1] = "Pine", II[II.Plum = 2] = "Plum", II[II.Cedar = 4] = "Cedar", II[II.Aspen = 5] = "Aspen", II[II.Jungle = 6] = "Jungle", II[II.Palm = 7] = "Palm", II[II.AutumnMaple = 8] = "AutumnMaple", II[II.Pear = 9] = "Pear", II[II.Cherry = 10] = "Cherry", II[II.Spectral = 11] = "Spectral", II[II.Mango = 12] = "Mango", II[II.AutumnAspen = 13] = "AutumnAspen", II[II.Dead = 14] = "Dead", II[II.FallenLog = 15] = "FallenLog", II
          }({}),
          KI = function(II) {
            return II[II.COMMON = 0] = "COMMON", II[II.UNCOMMON = 1] = "UNCOMMON", II[II.RARE = 2] = "RARE", II[II.EPIC = 3] = "EPIC", II[II.LEGENDARY = 4] = "LEGENDARY", II
          }({}),
          SI = function(II) {
            return II[II.PLAINS = 0] = "PLAINS", II[II.AUTUMN = 1] = "AUTUMN", II[II.OASIS = 2] = "OASIS", II
          }({});

        function fI(II) {
          return void 0 === II || null === II
        }
        const GI = 32,
          uI = 0 | Math.log2(GI);

        function yI(II) {
          return II >> uI
        }

        function TI(II) {
          return II << uI
        }

        function HI(II) {
          return JSON.stringify(II)
        }
        HI(new Array(XI).fill(null));
        AI.b, Number(atob("NQ==")), Number(atob("MTM="));

        function vI(II, LI) {
          if ("Air" === II) return 0;
          const eI = LI[II];
          return null === eI || void 0 === eI ? void 0 : eI.id
        }
      },
      728: (II, LI, eI) => {
        eI.d(LI, {
          b: () => AI
        });
        const AI = 895
      },
      2145: II => {
        const LI = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          eI = () => LI.now(),
          AI = II => II === 1 / 0 || (II => II && II === Math.floor(II) && II > 0 && isFinite(II))(II);
        class XI {
          constructor() {
            let {
              max: II = 1 / 0,
              ttl: LI,
              updateAgeOnGet: eI = !1,
              checkAgeOnGet: XI = !1,
              noUpdateTTL: aI = !1,
              dispose: KI,
              noDisposeOnSet: SI = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== LI && !AI(LI)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!AI(II)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = LI, this.max = II, this.updateAgeOnGet = !!eI, this.checkAgeOnGet = !!XI, this.noUpdateTTL = !!aI, this.noDisposeOnSet = !!SI, void 0 !== KI) {
              if ("function" !== typeof KI) throw new TypeError("dispose must be function if set");
              this.dispose = KI
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(II, LI) {
            if (this.timerExpiration < II) return;
            this.timer && clearTimeout(this.timer);
            const AI = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const II in this.expirations) {
                this.setTimer(II, Math.max(0, II - eI()));
                break
              }
            }), LI);
            AI.unref && AI.unref(), this.timerExpiration = II, this.timer = AI
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const II = this.dispose !== XI.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [LI, eI] of II) this.dispose(eI, LI, "delete")
          }
          setTTL(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const AI = this.expirationMap.get(II);
            if (void 0 !== AI) {
              const LI = this.expirations[AI];
              !LI || LI.length <= 1 ? delete this.expirations[AI] : this.expirations[AI] = LI.filter((LI => LI !== II))
            }
            if (LI !== 1 / 0) {
              const AI = Math.floor(eI() + LI);
              this.expirationMap.set(II, AI), this.expirations[AI] || (this.expirations[AI] = [], this.setTimer(AI, LI)), this.expirations[AI].push(II)
            } else this.expirationMap.set(II, 1 / 0)
          }
          set(II, LI) {
            let {
              ttl: eI = this.ttl,
              noUpdateTTL: XI = this.noUpdateTTL,
              noDisposeOnSet: aI = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!AI(eI)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(II)) {
              XI || this.setTTL(II, eI);
              const AI = this.data.get(II);
              AI !== LI && (this.data.set(II, LI), aI || this.dispose(AI, II, "set"))
            } else this.setTTL(II, eI), this.data.set(II, LI);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(II) {
            return this.data.has(II)
          }
          getRemainingTTL(II) {
            const LI = this.expirationMap.get(II);
            return LI === 1 / 0 ? LI : void 0 !== LI ? Math.max(0, Math.ceil(LI - eI())) : 0
          }
          get(II) {
            let {
              updateAgeOnGet: LI = this.updateAgeOnGet,
              ttl: eI = this.ttl,
              checkAgeOnGet: AI = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const XI = this.data.get(II);
            if (!AI || 0 !== this.getRemainingTTL(II)) return LI && this.setTTL(II, eI), XI;
            this.delete(II)
          }
          dispose(II, LI) {}
          delete(II) {
            const LI = this.expirationMap.get(II);
            if (void 0 !== LI) {
              const eI = this.data.get(II);
              this.data.delete(II), this.expirationMap.delete(II);
              const AI = this.expirations[LI];
              return AI && (AI.length <= 1 ? delete this.expirations[LI] : this.expirations[LI] = AI.filter((LI => LI !== II))), this.dispose(eI, II, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const II in this.expirations) {
              const LI = this.expirations[II];
              if (!(this.size - LI.length >= this.max)) {
                const II = this.size - this.max,
                  eI = [];
                for (const AI of LI.splice(0, II)) eI.push([AI, this.data.get(AI)]), this.data.delete(AI), this.expirationMap.delete(AI);
                for (const [LI, AI] of eI) this.dispose(AI, LI, "evict");
                return
              } {
                delete this.expirations[II];
                const eI = [];
                for (const II of LI) eI.push([II, this.data.get(II)]), this.data.delete(II), this.expirationMap.delete(II);
                for (const [II, LI] of eI) this.dispose(LI, II, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const II = Math.ceil(eI());
            for (const LI in this.expirations) {
              if ("Infinity" === LI || LI > II) return;
              const eI = [...this.expirations[LI] || []],
                AI = [];
              delete this.expirations[LI];
              for (const II of eI) AI.push([II, this.data.get(II)]), this.data.delete(II), this.expirationMap.delete(II);
              for (const [II, LI] of AI) this.dispose(LI, II, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const II in this.expirations)
              for (const LI of this.expirations[II]) yield [LI, this.data.get(LI)]
          }* keys() {
            for (const II in this.expirations)
              for (const LI of this.expirations[II]) yield LI
          }* values() {
            for (const II in this.expirations)
              for (const LI of this.expirations[II]) yield this.data.get(LI)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        II.exports = XI
      },
      66203: II => {
        II.exports = function(II) {
          for (var LI = new Array(II), eI = 0; eI < II; ++eI) LI[eI] = eI;
          return LI
        }
      },
      66207: II => {
        function LI(II) {
          return !!II.constructor && "function" === typeof II.constructor.isBuffer && II.constructor.isBuffer(II)
        }
        II.exports = function(II) {
          return null != II && (LI(II) || function(II) {
            return "function" === typeof II.readFloatLE && "function" === typeof II.slice && LI(II.slice(0, 0))
          }(II) || !!II._isBuffer)
        }
      },
      66318: II => {
        II.exports = function(II, LI) {
          LI = LI || 2;
          for (var eI = 2 * (II = II || 1) + 1, AI = Math.pow(eI, LI) - 1, XI = new Array(AI), aI = 0; aI < AI; aI++)
            for (var KI = XI[aI] = new Array(LI), SI = aI < AI / 2 ? aI : aI + 1, fI = 1; fI <= LI; fI++) {
              var GI = SI % Math.pow(eI, fI);
              KI[fI - 1] = GI / Math.pow(eI, fI - 1) - II, SI -= GI
            }
          return XI
        }
      },
      66200: (II, LI, eI) => {
        var AI = eI(66203),
          XI = eI(66207),
          aI = "undefined" !== typeof Float64Array;

        function KI(II, LI) {
          return II[0] - LI[0]
        }

        function SI() {
          var II, LI = this.stride,
            eI = new Array(LI.length);
          for (II = 0; II < eI.length; ++II) eI[II] = [Math.abs(LI[II]), II];
          eI.sort(KI);
          var AI = new Array(eI.length);
          for (II = 0; II < AI.length; ++II) AI[II] = eI[II][1];
          return AI
        }

        function fI(II, LI) {
          var eI = ["View", LI, "d", II].join("");
          LI < 0 && (eI = "View_Nil" + II);
          var XI = "generic" === II;
          if (-1 === LI) {
            var aI = "function " + eI + "(a){this.data=a;};var proto=" + eI + ".prototype;proto.dtype='" + II + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + eI + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + eI + "(a){return new " + eI + "(a);}";
            return new Function(aI)()
          }
          if (0 === LI) {
            aI = "function " + eI + "(a,d) {this.data = a;this.offset = d};var proto=" + eI + ".prototype;proto.dtype='" + II + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + eI + "_copy() {return new " + eI + "(this.data,this.offset)};proto.pick=function " + eI + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + eI + "_get(){return " + (XI ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + eI + "_set(v){return " + (XI ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + eI + "(a,b,c,d){return new " + eI + "(a,d)}";
            return new Function("TrivialArray", aI)(GI[II][0])
          }
          aI = ["'use strict'"];
          var KI = AI(LI),
            fI = KI.map((function(II) {
              return "i" + II
            })),
            uI = "this.offset+" + KI.map((function(II) {
              return "this.stride[" + II + "]*i" + II
            })).join("+"),
            yI = KI.map((function(II) {
              return "b" + II
            })).join(","),
            TI = KI.map((function(II) {
              return "c" + II
            })).join(",");
          aI.push("function " + eI + "(a," + yI + "," + TI + ",d){this.data=a", "this.shape=[" + yI + "]", "this.stride=[" + TI + "]", "this.offset=d|0}", "var proto=" + eI + ".prototype", "proto.dtype='" + II + "'", "proto.dimension=" + LI), aI.push("Object.defineProperty(proto,'size',{get:function " + eI + "_size(){return " + KI.map((function(II) {
            return "this.shape[" + II + "]"
          })).join("*"), "}})"), 1 === LI ? aI.push("proto.order=[0]") : (aI.push("Object.defineProperty(proto,'order',{get:"), LI < 4 ? (aI.push("function " + eI + "_order(){"), 2 === LI ? aI.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === LI && aI.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : aI.push("ORDER})")), aI.push("proto.set=function " + eI + "_set(" + fI.join(",") + ",v){"), XI ? aI.push("return this.data.set(" + uI + ",v)}") : aI.push("return this.data[" + uI + "]=v}"), aI.push("proto.get=function " + eI + "_get(" + fI.join(",") + "){"), XI ? aI.push("return this.data.get(" + uI + ")}") : aI.push("return this.data[" + uI + "]}"), aI.push("proto.index=function " + eI + "_index(", fI.join(), "){return " + uI + "}"), aI.push("proto.hi=function " + eI + "_hi(" + fI.join(",") + "){return new " + eI + "(this.data," + KI.map((function(II) {
            return ["(typeof i", II, "!=='number'||i", II, "<0)?this.shape[", II, "]:i", II, "|0"].join("")
          })).join(",") + "," + KI.map((function(II) {
            return "this.stride[" + II + "]"
          })).join(",") + ",this.offset)}");
          var HI = KI.map((function(II) {
              return "a" + II + "=this.shape[" + II + "]"
            })),
            vI = KI.map((function(II) {
              return "c" + II + "=this.stride[" + II + "]"
            }));
          aI.push("proto.lo=function " + eI + "_lo(" + fI.join(",") + "){var b=this.offset,d=0," + HI.join(",") + "," + vI.join(","));
          for (var cI = 0; cI < LI; ++cI) aI.push("if(typeof i" + cI + "==='number'&&i" + cI + ">=0){d=i" + cI + "|0;b+=c" + cI + "*d;a" + cI + "-=d}");
          aI.push("return new " + eI + "(this.data," + KI.map((function(II) {
            return "a" + II
          })).join(",") + "," + KI.map((function(II) {
            return "c" + II
          })).join(",") + ",b)}"), aI.push("proto.step=function " + eI + "_step(" + fI.join(",") + "){var " + KI.map((function(II) {
            return "a" + II + "=this.shape[" + II + "]"
          })).join(",") + "," + KI.map((function(II) {
            return "b" + II + "=this.stride[" + II + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (cI = 0; cI < LI; ++cI) aI.push("if(typeof i" + cI + "==='number'){d=i" + cI + "|0;if(d<0){c+=b" + cI + "*(a" + cI + "-1);a" + cI + "=ceil(-a" + cI + "/d)}else{a" + cI + "=ceil(a" + cI + "/d)}b" + cI + "*=d}");
          aI.push("return new " + eI + "(this.data," + KI.map((function(II) {
            return "a" + II
          })).join(",") + "," + KI.map((function(II) {
            return "b" + II
          })).join(",") + ",c)}");
          var JI = new Array(LI),
            BI = new Array(LI);
          for (cI = 0; cI < LI; ++cI) JI[cI] = "a[i" + cI + "]", BI[cI] = "b[i" + cI + "]";
          aI.push("proto.transpose=function " + eI + "_transpose(" + fI + "){" + fI.map((function(II, LI) {
            return II + "=(" + II + "===undefined?" + LI + ":" + II + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + eI + "(this.data," + JI.join(",") + "," + BI.join(",") + ",this.offset)}"), aI.push("proto.pick=function " + eI + "_pick(" + fI + "){var a=[],b=[],c=this.offset");
          for (cI = 0; cI < LI; ++cI) aI.push("if(typeof i" + cI + "==='number'&&i" + cI + ">=0){c=(c+this.stride[" + cI + "]*i" + cI + ")|0}else{a.push(this.shape[" + cI + "]);b.push(this.stride[" + cI + "])}");
          return aI.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), aI.push("return function construct_" + eI + "(data,shape,stride,offset){return new " + eI + "(data," + KI.map((function(II) {
            return "shape[" + II + "]"
          })).join(",") + "," + KI.map((function(II) {
            return "stride[" + II + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", aI.join("\n"))(GI[II], SI)
        }
        var GI = {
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
        II.exports = function(II, LI, eI, AI) {
          if (void 0 === II) return (0, GI.array[0])([]);
          "number" === typeof II && (II = [II]), void 0 === LI && (LI = [II.length]);
          var KI = LI.length;
          if (void 0 === eI) {
            eI = new Array(KI);
            for (var SI = KI - 1, uI = 1; SI >= 0; --SI) eI[SI] = uI, uI *= LI[SI]
          }
          if (void 0 === AI) {
            AI = 0;
            for (SI = 0; SI < KI; ++SI) eI[SI] < 0 && (AI -= (LI[SI] - 1) * eI[SI])
          }
          for (var yI = function(II) {
              if (XI(II)) return "buffer";
              if (aI) switch (Object.prototype.toString.call(II)) {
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
              return Array.isArray(II) ? "array" : "generic"
            }(II), TI = GI[yI]; TI.length <= KI + 1;) TI.push(fI(yI, TI.length - 1));
          return (0, TI[KI + 1])(II, LI, eI, AI)
        }
      },
      66297: (II, LI, eI) => {
        var AI = eI(66299).integer,
          XI = eI(66301),
          aI = eI(66309);

        function KI(II, LI) {
          for (var eI = 0, AI = 0; AI < II.length; AI++) eI += Math.pow(II[AI] - LI[AI], 2);
          return eI
        }

        function SI(II, LI) {
          if ("function" === typeof II.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = II.shape, this.minDistance = II.minDistance, this.maxDistance = II.maxDistance || 2 * II.minDistance, this.maxTries = Math.ceil(Math.max(1, II.tries || 30)), this.rng = LI || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = aI(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var eI = 0; eI < this.dimension; eI++) this.gridShape.push(Math.ceil(this.shape[eI] / this.cellSize));
          this.grid = AI(this.gridShape)
        }
        SI.prototype.shape = null, SI.prototype.dimension = null, SI.prototype.minDistance = null, SI.prototype.maxDistance = null, SI.prototype.minDistancePlusEpsilon = null, SI.prototype.squaredMinDistance = null, SI.prototype.deltaDistance = null, SI.prototype.cellSize = null, SI.prototype.maxTries = null, SI.prototype.rng = null, SI.prototype.neighbourhood = null, SI.prototype.currentPoint = null, SI.prototype.processList = null, SI.prototype.samplePoints = null, SI.prototype.gridShape = null, SI.prototype.grid = null, SI.prototype.addRandomPoint = function() {
          for (var II = new Array(this.dimension), LI = 0; LI < this.dimension; LI++) II[LI] = this.rng() * this.shape[LI];
          return this.directAddPoint(II)
        }, SI.prototype.addPoint = function(II) {
          var LI, eI = !0;
          if (II.length === this.dimension)
            for (LI = 0; LI < this.dimension && eI; LI++) eI = II[LI] >= 0 && II[LI] <= this.shape[LI];
          else eI = !1;
          return eI ? this.directAddPoint(II) : null
        }, SI.prototype.directAddPoint = function(II) {
          var LI, eI = 0,
            AI = this.grid.stride;
          for (this.processList.push(II), this.samplePoints.push(II), LI = 0; LI < this.dimension; LI++) eI += (II[LI] / this.cellSize | 0) * AI[LI];
          return this.grid.data[eI] = this.samplePoints.length, II
        }, SI.prototype.inNeighbourhood = function(II) {
          var LI, eI, AI, XI, aI = this.dimension,
            SI = this.grid.stride;
          for (LI = 0; LI < this.neighbourhood.length; LI++) {
            for (eI = 0, AI = 0; AI < aI; AI++) {
              if ((XI = (II[AI] / this.cellSize | 0) + this.neighbourhood[LI][AI]) < 0 || XI >= this.gridShape[AI]) {
                eI = -1;
                break
              }
              eI += XI * SI[AI]
            }
            if (-1 !== eI && 0 !== this.grid.data[eI] && KI(II, this.samplePoints[this.grid.data[eI] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, SI.prototype.next = function() {
          for (var II, LI, eI, AI, aI, KI, SI; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), AI = this.currentPoint, II = 0; II < this.maxTries; II++) {
              for (KI = !0, eI = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (LI = this.rng() * Math.PI * 2, aI = [Math.cos(LI), Math.sin(LI)]) : aI = XI(this.dimension, this.rng), SI = 0; KI && SI < this.dimension; SI++) aI[SI] = AI[SI] + aI[SI] * eI, KI = aI[SI] >= 0 && aI[SI] < this.shape[SI];
              if (KI && !this.inNeighbourhood(aI)) return this.directAddPoint(aI)
            }
            II === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, SI.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, SI.prototype.getAllPoints = function() {
          return this.samplePoints
        }, SI.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, SI.prototype.reset = function() {
          var II = this.grid.data,
            LI = 0;
          for (LI = 0; LI < II.length; LI++) II[LI] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, II.exports = SI
      },
      66322: (II, LI, eI) => {
        var AI = eI(66299).array,
          XI = eI(66301),
          aI = eI(66309);

        function KI(II, LI) {
          for (var eI = 0, AI = 0; AI < II.length; AI++) eI += Math.pow(II[AI] - LI[AI], 2);
          return Math.sqrt(eI)
        }

        function SI(II, LI) {
          if ("function" !== typeof II.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = II.shape, this.minDistance = II.minDistance, this.maxDistance = II.maxDistance || 2 * II.minDistance, this.maxTries = Math.ceil(Math.max(1, II.tries || 30)), this.distanceFunction = II.distanceFunction, this.bias = Math.max(0, Math.min(1, II.bias || 0)), this.rng = LI || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = aI(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var eI = 0; eI < this.dimension; eI++) this.gridShape.push(Math.ceil(this.shape[eI] / this.cellSize));
          this.grid = AI(this.gridShape)
        }
        SI.prototype.shape = null, SI.prototype.dimension = null, SI.prototype.minDistance = null, SI.prototype.maxDistance = null, SI.prototype.minDistancePlusEpsilon = null, SI.prototype.deltaDistance = null, SI.prototype.cellSize = null, SI.prototype.maxTries = null, SI.prototype.distanceFunction = null, SI.prototype.bias = null, SI.prototype.rng = null, SI.prototype.neighbourhood = null, SI.prototype.currentPoint = null, SI.prototype.currentDistance = null, SI.prototype.processList = null, SI.prototype.samplePoints = null, SI.prototype.sampleDistance = null, SI.prototype.gridShape = null, SI.prototype.grid = null, SI.prototype.addRandomPoint = function() {
          for (var II = new Array(this.dimension), LI = 0; LI < this.dimension; LI++) II[LI] = this.rng() * this.shape[LI];
          return this.directAddPoint(II)
        }, SI.prototype.addPoint = function(II) {
          var LI, eI = !0;
          if (II.length === this.dimension)
            for (LI = 0; LI < this.dimension && eI; LI++) eI = II[LI] >= 0 && II[LI] <= this.shape[LI];
          else eI = !1;
          return eI ? this.directAddPoint(II) : null
        }, SI.prototype.directAddPoint = function(II) {
          var LI, eI = 0,
            AI = this.grid.stride,
            XI = this.samplePoints.length;
          for (this.processList.push(XI), this.samplePoints.push(II), this.sampleDistance.push(this.distanceFunction(II)), LI = 0; LI < this.dimension; LI++) eI += (II[LI] / this.cellSize | 0) * AI[LI];
          return this.grid.data[eI].push(XI), II
        }, SI.prototype.inNeighbourhood = function(II) {
          var LI, eI, AI, XI, aI, SI, fI = this.dimension,
            GI = this.grid.stride,
            uI = this.distanceFunction(II);
          for (LI = 0; LI < this.neighbourhood.length; LI++) {
            for (eI = 0, AI = 0; AI < fI; AI++) {
              if ((XI = (II[AI] / this.cellSize | 0) + this.neighbourhood[LI][AI]) < 0 || XI >= this.gridShape[AI]) {
                eI = -1;
                break
              }
              eI += XI * GI[AI]
            }
            if (-1 !== eI && this.grid.data[eI].length > 0)
              for (var yI = 0; yI < this.grid.data[eI].length; yI++) {
                aI = this.samplePoints[this.grid.data[eI][yI]], SI = this.sampleDistance[this.grid.data[eI][yI]];
                var TI = Math.min(SI, uI),
                  HI = TI + (Math.max(SI, uI) - TI) * this.bias;
                if (KI(II, aI) < this.minDistance + this.deltaDistance * HI) return !0
              }
          }
          return !1
        }, SI.prototype.next = function() {
          for (var II, LI, eI, AI, aI, KI, SI, fI; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var GI = this.processList.shift();
              this.currentPoint = this.samplePoints[GI], this.currentDistance = this.sampleDistance[GI]
            }
            for (AI = this.currentPoint, aI = this.currentDistance, II = 0; II < this.maxTries; II++) {
              for (SI = !0, eI = this.minDistancePlusEpsilon + this.deltaDistance * (aI + (1 - aI) * this.bias), 2 === this.dimension ? (LI = this.rng() * Math.PI * 2, KI = [Math.cos(LI), Math.sin(LI)]) : KI = XI(this.dimension, this.rng), fI = 0; SI && fI < this.dimension; fI++) KI[fI] = AI[fI] + KI[fI] * eI, SI = KI[fI] >= 0 && KI[fI] < this.shape[fI];
              if (SI && !this.inNeighbourhood(KI)) return this.directAddPoint(KI)
            }
            II === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, SI.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, SI.prototype.getAllPoints = function() {
          return this.samplePoints
        }, SI.prototype.getAllPointsWithDistance = function() {
          var II, LI = new Array(this.samplePoints.length),
            eI = 0,
            AI = 0;
          for (eI = 0; eI < this.samplePoints.length; eI++) {
            for (II = new Array(this.dimension + 1), AI = 0; AI < this.dimension; AI++) II[AI] = this.samplePoints[eI][AI];
            II[this.dimension] = this.sampleDistance[eI], LI[eI] = II
          }
          return LI
        }, SI.prototype.reset = function() {
          var II = this.grid.data,
            LI = 0;
          for (LI = 0; LI < II.length; LI++) II[LI] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, II.exports = SI
      },
      66309: (II, LI, eI) => {
        var AI = eI(66318);
        var XI = {};
        II.exports = function(II) {
          return XI[II] || (XI[II] = function(II) {
            var LI, eI = AI(2, II),
              XI = [];
            for (eI = eI.filter((function(LI) {
                for (var eI = 0, AI = 0; AI < II; AI++) eI += Math.pow(Math.max(0, Math.abs(LI[AI]) - 1), 2);
                return eI < II
              })), LI = 0; LI < II; LI++) XI.push(0);
            return eI.push(XI), eI.sort((function(LI, eI) {
              var AI, XI = 0,
                aI = 0;
              for (AI = 0; AI < II; AI++) XI += Math.pow(LI[AI], 2), aI += Math.pow(eI[AI], 2);
              return XI < aI ? -1 : XI > aI ? 1 : 0
            })), eI
          }(II)), XI[II]
        }
      },
      66290: (II, LI, eI) => {
        var AI = eI(66297),
          XI = eI(66322);

        function aI(II, LI) {
          this.shape = II.shape, "function" === typeof II.distanceFunction ? this.implementation = new XI(II, LI) : this.implementation = new AI(II, LI)
        }
        aI.prototype.implementation = null, aI.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, aI.prototype.addPoint = function(II) {
          return this.implementation.addPoint(II)
        }, aI.prototype.next = function() {
          return this.implementation.next()
        }, aI.prototype.fill = function() {
          return this.implementation.fill()
        }, aI.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, aI.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, aI.prototype.reset = function() {
          this.implementation.reset()
        }, II.exports = aI
      },
      66301: II => {
        II.exports = function(II, LI) {
          var eI, AI, XI, aI, KI, SI = new Array(II),
            fI = Math.floor(II / 2) << 1,
            GI = 0;
          for (KI = 0; KI < fI; KI += 2) eI = -2 * Math.log(LI()), AI = Math.sqrt(eI), XI = 2 * Math.PI * LI(), GI += eI, SI[KI] = AI * Math.cos(XI), SI[KI + 1] = AI * Math.sin(XI);
          if (II % 2) {
            var uI = Math.sqrt(-2 * Math.log(LI())) * Math.cos(2 * Math.PI * LI());
            SI[II - 1] = uI, GI += Math.pow(uI, 2)
          }
          for (aI = 1 / Math.sqrt(GI), KI = 0; KI < II; ++KI) SI[KI] *= aI;
          return SI
        }
      },
      66299: II => {
        II.exports = {
          integer: function(II) {
            var LI, eI = II.length,
              AI = 1,
              XI = new Array(eI);
            for (LI = eI; LI > 0; LI--) XI[LI - 1] = AI, AI *= II[LI - 1];
            return {
              stride: XI,
              data: new Uint32Array(AI)
            }
          },
          array: function(II) {
            var LI, eI, AI = II.length,
              XI = 1,
              aI = new Array(AI),
              KI = [];
            for (LI = AI; LI > 0; LI--) aI[LI - 1] = XI, XI *= II[LI - 1];
            for (eI = 0; eI < XI; eI++) KI.push([]);
            return {
              stride: aI,
              data: KI
            }
          }
        }
      },
      43240: (II, LI, eI) => {
        var AI = eI(43248);

        function XI(II) {
          for (var LI, eI, XI = 0, aI = II.length, KI = 0; KI < II.length;) {
            for (LI = II[KI], eI = 0; KI < aI && II[KI] === LI;) ++KI, ++eI;
            XI += AI.log2(eI) / 7 | 0, XI += AI.log2(LI >>> 0) / 7 | 0, XI += 2
          }
          return XI
        }
        LI.size = XI, LI.encode = function(II, LI) {
          LI || (LI = new Uint8Array(XI(II)));
          for (var eI, AI, aI = 0, KI = LI.length, SI = 0; SI < II.length;) {
            for (eI = II[SI], AI = 0; SI < II.length && II[SI] === eI;) ++SI, ++AI;
            for (; aI < KI && AI >= 128;) LI[aI++] = 128 + (127 & AI), AI >>>= 7;
            if (aI >= KI) throw new Error("RLE buffer overflow");
            for (LI[aI++] = AI, eI >>>= 0; aI < KI && eI >= 128;) LI[aI++] = 128 + (127 & eI), eI >>>= 7;
            if (aI >= KI) throw new Error("RLE buffer overflow");
            LI[aI++] = eI
          }
          return LI
        }, LI.decode = function(II, LI) {
          for (var eI, AI, XI, aI, KI = LI.length, SI = II.length, fI = 0, GI = 0; GI < SI;) {
            for (eI = 0, AI = 0; GI < SI && II[GI] >= 128;) eI += (127 & II[GI++]) << AI, AI += 7;
            if (eI += II[GI++] << AI, GI >= SI) throw new Error("RLE buffer underrun");
            if (fI + eI > KI) throw new Error("Chunk buffer overflow");
            for (XI = 0, AI = 0; GI < SI && II[GI] >= 128;) XI += (127 & II[GI++]) << AI, AI += 7;
            if (GI >= SI) throw new Error("RLE buffer underrun");
            for (XI += II[GI++] << AI, aI = 0; aI < eI; ++aI) LI[fI++] = XI
          }
          return LI
        }
      },
      43248: (II, LI) => {
        function eI(II) {
          var LI = 32;
          return (II &= -II) && LI--, 65535 & II && (LI -= 16), 16711935 & II && (LI -= 8), 252645135 & II && (LI -= 4), 858993459 & II && (LI -= 2), 1431655765 & II && (LI -= 1), LI
        }
        LI.INT_BITS = 32, LI.INT_MAX = 2147483647, LI.INT_MIN = -1 << 31, LI.sign = function(II) {
          return (II > 0) - (II < 0)
        }, LI.abs = function(II) {
          var LI = II >> 31;
          return (II ^ LI) - LI
        }, LI.min = function(II, LI) {
          return LI ^ (II ^ LI) & -(II < LI)
        }, LI.max = function(II, LI) {
          return II ^ (II ^ LI) & -(II < LI)
        }, LI.isPow2 = function(II) {
          return !(II & II - 1) && !!II
        }, LI.log2 = function(II) {
          var LI, eI;
          return LI = (II > 65535) << 4, LI |= eI = ((II >>>= LI) > 255) << 3, LI |= eI = ((II >>>= eI) > 15) << 2, (LI |= eI = ((II >>>= eI) > 3) << 1) | (II >>>= eI) >> 1
        }, LI.log10 = function(II) {
          return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
        }, LI.popCount = function(II) {
          return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
        }, LI.countTrailingZeros = eI, LI.nextPow2 = function(II) {
          return II += 0 === II, --II, II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) + 1
        }, LI.prevPow2 = function(II) {
          return II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) - (II >>> 1)
        }, LI.parity = function(II) {
          return II ^= II >>> 16, II ^= II >>> 8, II ^= II >>> 4, 27030 >>> (II &= 15) & 1
        };
        var AI = new Array(256);
        ! function(II) {
          for (var LI = 0; LI < 256; ++LI) {
            var eI = LI,
              AI = LI,
              XI = 7;
            for (eI >>>= 1; eI; eI >>>= 1) AI <<= 1, AI |= 1 & eI, --XI;
            II[LI] = AI << XI & 255
          }
        }(AI), LI.reverse = function(II) {
          return AI[255 & II] << 24 | AI[II >>> 8 & 255] << 16 | AI[II >>> 16 & 255] << 8 | AI[II >>> 24 & 255]
        }, LI.interleave2 = function(II, LI) {
          return (II = 1431655765 & ((II = 858993459 & ((II = 252645135 & ((II = 16711935 & ((II &= 65535) | II << 8)) | II << 4)) | II << 2)) | II << 1)) | (LI = 1431655765 & ((LI = 858993459 & ((LI = 252645135 & ((LI = 16711935 & ((LI &= 65535) | LI << 8)) | LI << 4)) | LI << 2)) | LI << 1)) << 1
        }, LI.deinterleave2 = function(II, LI) {
          return (II = 65535 & ((II = 16711935 & ((II = 252645135 & ((II = 858993459 & ((II = II >>> LI & 1431655765) | II >>> 1)) | II >>> 2)) | II >>> 4)) | II >>> 16)) << 16 >> 16
        }, LI.interleave3 = function(II, LI, eI) {
          return II = 1227133513 & ((II = 3272356035 & ((II = 251719695 & ((II = 4278190335 & ((II &= 1023) | II << 16)) | II << 8)) | II << 4)) | II << 2), (II |= (LI = 1227133513 & ((LI = 3272356035 & ((LI = 251719695 & ((LI = 4278190335 & ((LI &= 1023) | LI << 16)) | LI << 8)) | LI << 4)) | LI << 2)) << 1) | (eI = 1227133513 & ((eI = 3272356035 & ((eI = 251719695 & ((eI = 4278190335 & ((eI &= 1023) | eI << 16)) | eI << 8)) | eI << 4)) | eI << 2)) << 2
        }, LI.deinterleave3 = function(II, LI) {
          return (II = 1023 & ((II = 4278190335 & ((II = 251719695 & ((II = 3272356035 & ((II = II >>> LI & 1227133513) | II >>> 2)) | II >>> 4)) | II >>> 8)) | II >>> 16)) << 22 >> 22
        }, LI.nextCombination = function(II) {
          var LI = II | II - 1;
          return LI + 1 | (~LI & -~LI) - 1 >>> eI(II) + 1
        }
      },
      422: II => {
        function LI(II) {
          var LI = new Error("Cannot find module '" + II + "'");
          throw LI.code = "MODULE_NOT_FOUND", LI
        }
        LI.keys = () => [], LI.resolve = LI, LI.id = 422, II.exports = LI
      }
    },
    LI = {};

  function eI(AI) {
    var XI = LI[AI];
    if (void 0 !== XI) return XI.exports;
    var aI = LI[AI] = {
      exports: {}
    };
    return II[AI](aI, aI.exports, eI), aI.exports
  }
  eI.m = II, eI.n = II => {
    var LI = II && II.__esModule ? () => II.default : () => II;
    return eI.d(LI, {
      a: LI
    }), LI
  }, eI.d = (II, LI) => {
    for (var AI in LI) eI.o(LI, AI) && !eI.o(II, AI) && Object.defineProperty(II, AI, {
      enumerable: !0,
      get: LI[AI]
    })
  }, eI.f = {}, eI.e = II => Promise.all(Object.keys(eI.f).reduce(((LI, AI) => (eI.f[AI](II, LI), LI)), [])), eI.u = II => "static/js/72s1ex." + (95 === II ? "worldgenTables" : II) + "." + {
    95: "e91b9197",
    99: "83cea24f",
    100: "6abc0c5f",
    101: "056f7ecc",
    102: "3042daee",
    103: "603b7403"
  } [II] + ".chunk.js", eI.miniCssF = II => {}, eI.o = (II, LI) => Object.prototype.hasOwnProperty.call(II, LI), eI.r = II => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(II, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(II, "__esModule", {
      value: !0
    })
  }, eI.j = 96, eI.p = "/", (() => {
    var II = eI.u,
      LI = eI.e,
      AI = {},
      XI = {};
    eI.u = function(LI) {
      return II(LI) + (AI.hasOwnProperty(LI) ? "?" + AI[LI] : "")
    }, eI.e = function(aI) {
      return LI(aI).catch((function(LI) {
        var KI = XI.hasOwnProperty(aI) ? XI[aI] : 4;
        if (KI < 1) {
          var SI = II(aI);
          if (LI.message = "Loading chunk " + aI + " failed after 4 retries.\n(" + SI + ")", LI.request = SI, AI[aI] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete XI[aI]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === LI.code) {
            var fI = eI.miniCssF(aI);
            LI.message = LI.message.replace("Loading chunk", "Loading CSS chunk").replace(SI, fI), LI.request = fI, "function" === typeof reportError ? reportError(LI) : console.error(LI);
            var GI = [];
            return eI.f.j(aI, GI), Promise.all(GI)
          }
          throw LI
        }
        return new Promise((function(II) {
          var LI = 4 - KI + 1;
          setTimeout((function() {
            var LI = "cache-bust=" + Date.now();
            AI[aI] = LI, XI[aI] = KI - 1, II(eI.e(aI))
          }), function(II) {
            return 500 * Math.pow(2, II)
          }(LI))
        }))
      }))
    }
  })(), (() => {
    var II = {
        96: 0
      },
      LI = LI => {
        var AI, XI, aI = LI.ids,
          KI = LI.modules,
          SI = LI.runtime,
          fI = 0;
        for (AI in KI) eI.o(KI, AI) && (eI.m[AI] = KI[AI]);
        for (SI && SI(eI); fI < aI.length; fI++) XI = aI[fI], eI.o(II, XI) && II[XI] && II[XI][0](), II[aI[fI]] = 0
      };
    eI.f.j = (AI, XI) => {
      var aI = eI.o(II, AI) ? II[AI] : void 0;
      if (0 !== aI)
        if (aI) XI.push(aI[1]);
        else {
          var KI = import("../../" + eI.u(AI)).then(LI, (LI => {
            throw 0 !== II[AI] && (II[AI] = void 0), LI
          }));
          KI = Promise.race([KI, new Promise((LI => aI = II[AI] = [LI]))]);
          XI.push(aI[1] = KI)
        }
    }
  })();
  var AI = {};

  function XI(II, LI, eI) {
    LI in II || Object.defineProperty(II, LI, {
      value: eI,
      writable: !0,
      configurable: !0
    })
  }

  function aI(II) {
    const LI = Math.trunc(II) || 0,
      eI = LI < 0 ? this.length + LI : LI;
    return eI < 0 || eI >= this.length ? void 0 : this[eI]
  }

  function KI(II, LI) {
    for (let eI = this.length - 1; eI >= 0; eI--)
      if (II.call(LI, this[eI], eI, this)) return eI;
    return -1
  }

  function SI(II, LI) {
    const eI = KI.call(this, II, LI);
    return -1 === eI ? void 0 : this[eI]
  }
  eI.r(AI), eI.d(AI, {
    dT: () => yI,
    CT: () => TI,
    ve: () => HI,
    default: () => NL,
    initSync: () => ML,
    we: () => vI,
    wT: () => cI,
    mT: () => JI,
    UT: () => BI,
    sT: () => hI,
    WT: () => pI,
    FT: () => zI,
    lT: () => dI,
    nT: () => CI,
    DT: () => wI,
    OT: () => mI,
    NT: () => UI,
    ZT: () => sI,
    jT: () => WI,
    QT: () => FI,
    iT: () => lI,
    VT: () => nI,
    xT: () => DI,
    rT: () => OI,
    RT: () => MI,
    qT: () => NI,
    tT: () => ZI,
    gT: () => jI,
    bT: () => QI,
    kT: () => iI,
    oT: () => VI,
    IH: () => EI,
    LH: () => xI,
    eH: () => YI,
    AH: () => rI,
    XH: () => RI,
    aH: () => qI,
    fH: () => tI,
    uH: () => gI,
    yH: () => PI,
    HH: () => bI,
    vH: () => kI,
    cH: () => oI,
    JH: () => IL,
    hH: () => LL,
    pH: () => eL
  }), XI(Object, "hasOwn", ((II, LI) => Object.prototype.hasOwnProperty.call(II, LI)));
  const fI = Object.getPrototypeOf(Uint8Array.prototype);
  for (const vA of [Array.prototype, fI]) XI(vA, "at", aI), XI(vA, "findLast", SI), XI(vA, "findLastIndex", KI);
  XI(String.prototype, "at", aI), XI(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var GI = eI(66200),
    uI = eI.n(GI);
  class yI {
    __destroy_into_raw() {
      const II = this.__wbg_ptr;
      return this.__wbg_ptr = 0, XL.unregister(this), II
    }
    free() {
      const II = this.__destroy_into_raw();
      nL.WKXl(II, 0)
    }
    encode(II) {
      const LI = dL(II, nL.yIvD, nL.bTJe),
        eI = DL;
      nL.fwbR(this.__wbg_ptr, LI, eI)
    }
    UH() {
      return nL.NFoj(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const II = nL.QFyd();
      return this.__wbg_ptr = II, XL.register(this, this.__wbg_ptr, this), this
    }
    sH() {
      return nL.wwo7(this.__wbg_ptr) >>> 0
    }
    WH() {
      return nL.YRKQ(this.__wbg_ptr) >>> 0
    }
    mH() {
      return nL.mQjO(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (yI.prototype[Symbol.dispose] = yI.prototype.free);
  class TI {
    __destroy_into_raw() {
      const II = this.__wbg_ptr;
      return this.__wbg_ptr = 0, aL.unregister(this), II
    }
    free() {
      const II = this.__destroy_into_raw();
      nL.pdTy(II, 0)
    }
    init(II) {
      return nL.kNXu(this.__wbg_ptr, II) >>> 0
    }
    lH(II) {
      return nL.lSIJ(this.__wbg_ptr, II) >>> 0
    }
    constructor(II) {
      const LI = nL.tfbB(void 0 === (eI = II) || null === eI ? Number.MAX_SAFE_INTEGER : II >>> 0);
      var eI;
      return this.__wbg_ptr = LI, aL.register(this, this.__wbg_ptr, this), this
    }
    nH() {
      return nL.c8rZ(this.__wbg_ptr) >>> 0
    }
    DH() {
      return nL.DH2b(this.__wbg_ptr) >>> 0
    }
    run(II) {
      return nL.Efak(this.__wbg_ptr, II) >>> 0
    }
  }

  function HI(II, LI) {
    const eI = dL(II, nL.yIvD, nL.bTJe),
      AI = DL,
      XI = nL.uNao(eI, AI, LI);
    if (XI[1]) throw wL(XI[0])
  }

  function vI() {
    nL.N1g8()
  }

  function cI() {
    return nL.F10y() >>> 0
  }

  function JI(II) {
    return 0 !== nL.Gyl9(II)
  }

  function BI(II) {
    return 0 !== nL.H3xa(II)
  }

  function hI(II) {
    nL.KEvl(II)
  }

  function pI() {
    return nL.Xzzo() >>> 0
  }

  function zI() {
    return nL.z0zh() >>> 0
  }

  function dI() {
    return 0 !== nL.x8M0()
  }

  function CI() {
    return nL.ufix() >>> 0
  }

  function wI() {
    let II, LI;
    try {
      const eI = nL.jY8P();
      return II = eI[0], LI = eI[1], uL(eI[0], eI[1])
    } finally {
      nL.rTgl(II, LI, 1)
    }
  }

  function mI(II) {
    nL.V5Se(KL(II))
  }

  function UI(II) {
    const LI = hL(II, nL.yIvD),
      eI = DL;
    return nL.tMhd(LI, eI) >>> 0
  }

  function sI(II, LI, eI) {
    return nL.tYNU(II, LI, eI) >>> 0
  }

  function WI() {
    return nL.vf1e() >>> 0
  }

  function FI(II, LI, eI, AI, XI) {
    return nL.JcjF(II, LI, eI, AI, XI) >>> 0
  }

  function lI() {
    return nL.VRPo() >>> 0
  }

  function nI() {
    return nL.pSI1() >>> 0
  }

  function DI(II) {
    const LI = zL(II, nL.yIvD),
      eI = DL;
    return nL.CveG(LI, eI) >>> 0
  }

  function OI(II, LI, eI, AI) {
    return nL.wAEf(II, LI, eI, AI) >>> 0
  }

  function MI(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI) {
    const HI = hL(AI, nL.yIvD),
      vI = DL,
      cI = hL(XI, nL.yIvD),
      JI = DL,
      BI = hL(aI, nL.yIvD),
      hI = DL,
      pI = hL(KI, nL.yIvD),
      zI = DL,
      dI = pL(SI, nL.yIvD),
      CI = DL,
      wI = zL(fI, nL.yIvD),
      mI = DL,
      UI = pL(GI, nL.yIvD),
      sI = DL,
      WI = pL(uI, nL.yIvD),
      FI = DL;
    return nL.Xdrj(II, LI, eI, HI, vI, cI, JI, BI, hI, pI, zI, dI, CI, wI, mI, UI, sI, WI, FI, yI, TI) >>> 0
  }

  function NI() {
    return nL.MTZl() >>> 0
  }

  function ZI(II, LI) {
    const eI = zL(II, nL.yIvD),
      AI = DL,
      XI = hL(LI, nL.yIvD),
      aI = DL;
    return nL.OPX1(eI, AI, XI, aI) >>> 0
  }

  function jI(II, LI, eI, AI, XI) {
    return nL.fDRa(II, LI, eI, AI, XI) >>> 0
  }

  function QI() {
    return nL.PUDZ() >>> 0
  }

  function iI(II, LI, eI, AI) {
    const XI = hL(II, nL.yIvD),
      aI = DL,
      KI = pL(LI, nL.yIvD),
      SI = DL,
      fI = zL(eI, nL.yIvD),
      GI = DL,
      uI = zL(AI, nL.yIvD),
      yI = DL;
    return nL.AF5l(XI, aI, KI, SI, fI, GI, uI, yI) >>> 0
  }

  function VI(II, LI, eI, AI, XI, aI, KI) {
    const SI = hL(II, nL.yIvD),
      fI = DL,
      GI = pL(LI, nL.yIvD),
      uI = DL,
      yI = zL(eI, nL.yIvD),
      TI = DL,
      HI = zL(AI, nL.yIvD),
      vI = DL,
      cI = zL(XI, nL.yIvD),
      JI = DL;
    return nL.sJAj(SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, aI, KI) >>> 0
  }

  function EI(II, LI, eI) {
    return nL.JMIs(II, LI, eI)
  }

  function xI() {
    nL.dpoh()
  }

  function YI(II, LI, eI, AI, XI) {
    const aI = hL(II, nL.yIvD),
      KI = DL,
      SI = nL.NxUU(aI, KI, LI, eI, AI, XI);
    let fI;
    return 0 !== SI[0] && (fI = SL(SI[0], SI[1]).slice(), nL.rTgl(SI[0], 8 * SI[1], 8)), fI
  }

  function rI(II, LI, eI, AI, XI, aI, KI) {
    try {
      const SI = hL(II, nL.yIvD),
        fI = DL,
        GI = nL.Puxm(SI, fI, LI, eI, AI, XI, aI, function(II) {
          if (1 == CL) throw new Error("out of js stack");
          return JL[--CL] = II, CL
        }(KI));
      let uI;
      return 0 !== GI[0] && (uI = SL(GI[0], GI[1]).slice(), nL.rTgl(GI[0], 8 * GI[1], 8)), uI
    } finally {
      JL[CL++] = void 0
    }
  }

  function RI(II, LI, eI, AI, XI, aI, KI) {
    const SI = zL(II, nL.yIvD),
      fI = DL,
      GI = hL(LI, nL.yIvD),
      uI = DL,
      yI = zL(AI, nL.yIvD),
      TI = DL,
      HI = hL(XI, nL.yIvD),
      vI = DL,
      cI = zL(aI, nL.yIvD),
      JI = DL,
      BI = hL(KI, nL.yIvD),
      hI = DL;
    return nL.ayUJ(SI, fI, GI, uI, eI, yI, TI, HI, vI, cI, JI, BI, hI) >>> 0
  }

  function qI() {
    return nL.HTR8() >>> 0
  }

  function tI() {
    return nL.fwdD() >>> 0
  }

  function gI(II, LI, eI, AI) {
    return nL.tvBg(II, LI, eI, AI) >>> 0
  }

  function PI(II, LI, eI, AI, XI, aI) {
    return nL.KIwR(II, LI, eI, AI, XI, aI) >>> 0
  }

  function bI() {
    return nL.zIkV() >>> 0
  }

  function kI() {
    return nL.uR0g() >>> 0
  }

  function oI() {
    return nL.oU28() >>> 0
  }

  function IL() {
    return nL.d7Rv() >>> 0
  }

  function LL(II, LI, eI, AI) {
    return nL.Rx5N(II, LI, eI, AI) >>> 0
  }

  function eL() {
    return nL.gjv8() >>> 0
  }

  function AL() {
    return {
      __proto__: null,
      QxGW: {
        __proto__: null,
        KNFP: function(II, LI) {
          return KL(Error(uL(II, LI)))
        },
        ZSkM: function(II, LI) {
          throw new Error(uL(II, LI))
        },
        QTm1: function(II, LI, eI, AI) {
          return cL(II).call(cL(LI), eI, AI)
        },
        K5Hs: function(II) {
          cL(II).call()
        },
        JQAK: function(II, LI) {
          console.error(uL(II, LI))
        },
        OxQn: function(II) {
          wL(II)
        }
      }
    }
  }
  Symbol.dispose && (TI.prototype[Symbol.dispose] = TI.prototype.free);
  const XL = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((II => nL.WKXl(II, 1))),
    aL = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((II => nL.pdTy(II, 1)));

  function KL(II) {
    BL === JL.length && JL.push(JL.length + 1);
    const LI = BL;
    return BL = JL[LI], JL[LI] = II, LI
  }

  function SL(II, LI) {
    return II >>>= 0, GL().subarray(II / 8, II / 8 + LI)
  }
  let fL = null;

  function GL() {
    return null !== fL && 0 !== fL.byteLength || (fL = new Float64Array(nL.memory.buffer)), fL
  }

  function uL(II, LI) {
    return function(II, LI) {
      sL += LI, sL >= UL && (mL = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), mL.decode(), sL = LI);
      return mL.decode(vL().subarray(II, II + LI))
    }(II >>> 0, LI)
  }
  let yL = null;
  let TL = null;
  let HL = null;

  function vL() {
    return null !== HL && 0 !== HL.byteLength || (HL = new Uint8Array(nL.memory.buffer)), HL
  }

  function cL(II) {
    return JL[II]
  }
  let JL = new Array(1024).fill(void 0);
  JL.push(void 0, null, !0, !1);
  let BL = JL.length;

  function hL(II, LI) {
    const eI = LI(2 * II.length, 2) >>> 0;
    return (null !== yL && 0 !== yL.byteLength || (yL = new Uint16Array(nL.memory.buffer)), yL).set(II, eI / 2), DL = II.length, eI
  }

  function pL(II, LI) {
    const eI = LI(4 * II.length, 4) >>> 0;
    return (null !== TL && 0 !== TL.byteLength || (TL = new Uint32Array(nL.memory.buffer)), TL).set(II, eI / 4), DL = II.length, eI
  }

  function zL(II, LI) {
    const eI = LI(8 * II.length, 8) >>> 0;
    return GL().set(II, eI / 8), DL = II.length, eI
  }

  function dL(II, LI, eI) {
    if (void 0 === eI) {
      const eI = WL.encode(II),
        AI = LI(eI.length, 1) >>> 0;
      return vL().subarray(AI, AI + eI.length).set(eI), DL = eI.length, AI
    }
    let AI = II.length,
      XI = LI(AI, 1) >>> 0;
    const aI = vL();
    let KI = 0;
    for (; KI < AI; KI++) {
      const LI = II.charCodeAt(KI);
      if (LI > 127) break;
      aI[XI + KI] = LI
    }
    if (KI !== AI) {
      0 !== KI && (II = II.slice(KI)), XI = eI(XI, AI, AI = KI + 3 * II.length, 1) >>> 0;
      const LI = vL().subarray(XI + KI, XI + AI);
      KI += WL.encodeInto(II, LI).written, XI = eI(XI, AI, KI, 1) >>> 0
    }
    return DL = KI, XI
  }
  let CL = 1024;

  function wL(II) {
    const LI = cL(II);
    return function(II) {
      II < 1028 || (JL[II] = BL, BL = II)
    }(II), LI
  }
  let mL = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  mL.decode();
  const UL = 2146435072;
  let sL = 0;
  const WL = new TextEncoder;
  "encodeInto" in WL || (WL.encodeInto = function(II, LI) {
    const eI = WL.encode(II);
    return LI.set(eI), {
      read: II.length,
      written: eI.length
    }
  });
  let FL, lL, nL, DL = 0;

  function OL(II, LI) {
    return lL = II, nL = II.exports, FL = LI, fL = null, yL = null, TL = null, HL = null, nL.hI5Q(), nL
  }

  function ML(II) {
    if (void 0 !== nL) return nL;
    void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
      module: II
    } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const LI = AL();
    II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
    return OL(new WebAssembly.Instance(II, LI), II)
  }
  async function NL(II) {
    if (void 0 !== nL) return nL;
    void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
      module_or_path: II
    } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const LI = AL();
    ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
    const {
      instance: eI,
      module: AI
    } = await async function(II, LI) {
      if ("function" === typeof Response && II instanceof Response) {
        if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(II, LI)
        } catch (eI) {
          if (! function(II) {
              switch (II) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(II.type) || "application/wasm" === II.headers.get("Content-Type")) throw eI;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", eI)
        }
        const AI = await II.arrayBuffer();
        return await WebAssembly.instantiate(AI, LI)
      } {
        const eI = await WebAssembly.instantiate(II, LI);
        return eI instanceof WebAssembly.Instance ? {
          instance: eI,
          module: II
        } : eI
      }
    }(await II, LI);
    return OL(eI, AI)
  }
  class ZL extends Error {
    retryable;
    constructor(II, LI, eI) {
      super(II, eI), this.retryable = LI
    }
  }
  class jL extends ZL {
    linkAlive;
    constructor(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(II, LI), this.linkAlive = eI
    }
  }
  class QL extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((II, LI) => LI.toString(16).padStart(2, "0"))), new Set;
  let iL = "unloaded",
    VL = null,
    EL = null,
    xL = !1,
    YL = null,
    rL = null;
  const RL = new Set;
  new Set;
  let qL = null,
    tL = null,
    gL = null,
    PL = !1,
    bL = 0;

  function kL() {
    return "ready" === iL
  }

  function oL() {
    return iL
  }

  function Ie() {
    return null === VL ? "not failed" : `${VL}: ${(II=EL)instanceof Error?`${II.name}: ${II.message}`:String(II)}`;
    var II
  }

  function Le() {
    if (!kL()) throw new Error(`Bloxd wasm is not ready (${oL()}): check isBloxdWasmReady() first`);
    return qL
  }

  function ee() {
    if (!rL) throw new Error("Bloxd wasm has not been instantiated");
    return rL
  }

  function Ae(II, LI) {
    let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (Xe()) {
      let XI;
      try {
        XI = II()
      } catch (AI) {
        return Ke(AI, function(II) {
          return II instanceof QL ? "integrity" : II instanceof jL ? "timeout" : II instanceof ZL ? "fetch" : "compile"
        }(AI)), !1
      }
      try {
        ae(eI, LI, XI, LI.initSync({
          module: XI
        }))
      } catch (AI) {
        Ke(AI, "instantiate")
      }
    }
    return kL()
  }

  function Xe() {
    return "unloaded" === iL && (iL = "loading", !0)
  }

  function ae(II, LI, eI, AI) {
    tL = II, qL = LI, YL = eI, rL = AI.memory;
    const {
      nT: XI
    } = LI;
    bL = "function" === typeof XI ? XI() : 0, iL = "ready",
      function() {
        if (PL) return;
        PL = !0;
        const II = console.error;
        console.error = function() {
          for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
          const [XI] = eI;
          "string" === typeof XI && XI.startsWith("panicked at") && (gL = XI, function() {
            if (!rL || 0 === bL) return 0;
            const II = new Uint32Array(rL.buffer, bL, 1),
              LI = II[0] ?? 0;
            II[0] = 0
          }()), II.apply(console, eI)
        }
      }()
  }

  function Ke(II, LI) {
    iL = "failed", VL = LI, EL = II, xL = !1, console.error(`Bloxd wasm failed (${LI}):`, II);
    const eI = [...RL];
    RL.clear();
    for (const AI of eI) Se(AI)
  }

  function Se(II) {
    try {
      II()
    } catch (LI) {
      console.error("A Bloxd wasm failure listener threw:", LI)
    }
  }

  function fe() {
    return function(II, LI) {
      if (!kL()) throw new Error(`Bloxd wasm is not ready (${oL()}): check isBloxdWasmReady() first`);
      if (qL !== II) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${LI}`)
    }(AI, "the wasm client's workers' exports"), AI
  }
  const Ge = ["none", "idle", "now"];

  function ue() {
    const II = () => Le();
    return {
      memoryBytes: () => ee().buffer.byteLength,
      reserveUpFront: LI => II().UT(LI),
      reserveAhead: LI => II().mT(LI),
      setCeiling: LI => {
        II().sT(LI)
      },
      lowWater: () => Ge[II().wT()] ?? "none",
      stats: () => function(II) {
        const LI = new Uint32Array(ee().buffer, II, 17),
          eI = II => LI[II] ?? 0,
          AI = II => ({
            upFront: eI(II),
            ahead: eI(II + 1),
            onDemandInFrame: eI(II + 2),
            onDemand: eI(II + 3)
          });
        return {
          memoryBytes: eI(0),
          initialBytes: eI(1),
          liveBytes: eI(2),
          peakLiveBytes: eI(3),
          headroomBytes: eI(4),
          unusedBytes: eI(5),
          ceilingBytes: eI(6),
          reservesRefused: eI(7),
          grows: AI(8),
          grownBytes: AI(12),
          allocationsRefused: eI(16)
        }
      }(II().WT()),
      takeBallast: () => II().FT(),
      takePressure: () => II().lT()
    }
  }
  var ye = eI(66234),
    Te = eI(725);
  class He {
    constructor(II, LI, AI, XI, aI, KI, SI, fI, GI) {
      var uI, yI;
      let TI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        yA: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        yA: HI
      } = TI, {
        WorldGenerator: vI
      } = eI(66336), cI = function(II, LI, eI) {
        if (null === II) return null;
        for (const SI of II.uA) pe(SI, eI);
        const AI = II.terrain;
        if (null === AI) return {
          uA: II.uA,
          buildBiomes: null
        };
        const XI = Object.hasOwn(LI, AI.name) ? LI[AI.name] : void 0;
        if (void 0 === XI) {
          const II = Object.keys(LI);
          throw new Error(`Custom world-gen terrain "${AI.name}" is not in this generator's catalogue (${II.length>0?II.join(", "):"empty"})`)
        }
        const aI = XI(),
          KI = function(II, LI) {
            if (!LI.parseOptions) {
              if (null !== II.GA) throw new Error(`Custom world-gen terrain "${II.name}" takes no options`);
              return null
            }
            let eI = null;
            if (null !== II.GA) try {
              eI = JSON.parse(II.GA)
            } catch (AI) {
              throw new Error(`Custom world-gen terrain "${II.name}" has invalid optionsJson: ${String(AI)}`, {
                cause: AI
              })
            }
            return LI.parseOptions(eI)
          }(AI, aI);
        return {
          uA: II.uA,
          buildBiomes: II => aI.buildBiomes(II, KI)
        }
      }(null !== (uI = null === SI || void 0 === SI ? void 0 : SI.aA) && void 0 !== uI ? uI : null, fI, LI);
      this.defaultGenerator = new vI(II, LI, AI, XI, aI, KI, null, cI, GI, HI);
      const JI = null !== (yI = null === SI || void 0 === SI ? void 0 : SI.layers) && void 0 !== yI ? yI : [];
      ! function(II, LI) {
        for (const AI of II) ve(AI, LI);
        const eI = [...II].sort(((II, LI) => II.de - LI.de));
        for (let AI = 1; AI < eI.length; AI++)
          if (eI[AI].de < eI[AI - 1].Ce) throw new Error(`Custom world-gen layers overlap: [${eI[AI-1].de}, ${eI[AI-1].Ce}) and [${eI[AI].de}, ${eI[AI].Ce})`)
      }(JI, LI), this.layerEntries = JI.map((eI => ({
        layer: eI,
        generator: new vI(II, LI, AI, XI, aI, KI, eI, null, GI, HI)
      })))
    }
    getChunk(II, LI, eI, AI) {
      for (const {
          layer: XI,
          generator: aI
        }
        of this.layerEntries)
        if (eI >= XI.de && eI < XI.Ce) return aI.getChunk(II, LI, eI - XI.Ue, AI);
      return this.defaultGenerator.getChunk(II, LI, eI, AI)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(II, LI, eI, AI, XI) {
      return this.defaultGenerator.getPrefabLootChests(II, LI, eI, AI, XI)
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(II, LI) {
      return this.defaultGenerator.getOresForChunkColumn(II, LI)
    }
  }

  function ve(II, LI) {
    if (II.de >= II.Ce) throw new Error(`Custom world-gen layer has minY (${II.de}) >= maxY (${II.Ce})`);
    if (II.de % Te.x !== 0 || II.Ce % Te.x !== 0 || II.Ue % Te.x !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${Te.x}); got minY=${II.de}, maxY=${II.Ce}, groundY=${II.Ue}`);
    if (function(II, LI) {
        if (void 0 === (0, Te.E)(II.De, LI)) throw new Error(`Custom world-gen caves lavaPitBlock "${II.De}" not found in blockMetadata`);
        if (II.Oe)
          for (const eI of II.Oe) ce(eI, LI)
      }(II.Fe, LI), 0 === II.te.length) throw new Error("Custom world-gen layer must have at least one biome");
    let eI = 0;
    for (const AI of II.te) he(AI, LI), eI += AI.frequency;
    if (eI <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const AI of II.LA) pe(AI, LI)
  }

  function ce(II, LI) {
    const {
      blockName: eI,
      Ne: AI,
      Ze: XI,
      je: aI
    } = II;
    if (void 0 === (0, Te.E)(eI, LI)) throw new Error(`Custom world-gen cave decoration blockName "${eI}" not found in blockMetadata`);
    if (!AI && !XI && !aI) throw new Error(`Custom world-gen cave decoration "${eI}" must allow at least one of floor/walls/ceiling anchoring`);
    if (XI)
      for (const KI of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) Je(eI, KI, LI);
    if (aI && Je(eI, "meta|rot1|top", LI), Be(II.Qe, eI, "Qe"), Be(II.ie, eI, "ie"), !Number.isInteger(II.Ve) || II.Ve < 0) throw new Error(`Custom world-gen cave decoration "${eI}" minPlacements must be a non-negative integer, got ${II.Ve}`);
    if (!(0, Te.G)(II.Ee) && (Be(II.Ee.Ye, eI, "depthRamp.deepClusterChance"), II.Ee.Re <= II.Ee.qe)) throw new Error(`Custom world-gen cave decoration "${eI}" deepY must be strictly smaller than shallowY, but ${II.Ee.Re} <= ${II.Ee.qe} `)
  }

  function Je(II, LI, eI) {
    const AI = `${II}|${LI}`;
    if (void 0 === (0, Te.E)(AI, eI)) throw new Error(`Custom world-gen cave decoration "${II}" is missing directional variant "${AI}" required for wall/ceiling anchoring`)
  }

  function Be(II, LI, eI) {
    if (II < 0 || II > 1) throw new Error(`Custom world-gen cave decoration "${LI}" ${eI} must be in [0, 1], got ${II}`)
  }

  function he(II, LI) {
    if (II.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${II.frequency}`);
    if (void 0 === (0, Te.E)(II.Pe, LI)) throw new Error(`Custom world-gen biome topsoilBlock "${II.Pe}" not found in blockMetadata`);
    if (void 0 === (0, Te.E)(II.ke, LI)) throw new Error(`Custom world-gen biome lowsoilBlock "${II.ke}" not found in blockMetadata`);
    if (0 === II.oe.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const eI of II.oe) {
      if (eI.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${eI.frequency}`);
      if (void 0 === (0, Te.E)(eI.blockName, LI)) throw new Error(`Custom world-gen biome stoneType blockName "${eI.blockName}" not found in blockMetadata`)
    }
  }

  function pe(II, LI) {
    if (void 0 === (0, Te.E)(II.blockName, LI)) throw new Error(`Custom world-gen ore blockName "${II.blockName}" not found in blockMetadata`);
    if (II.radius < 0) throw new Error(`Custom world-gen ore "${II.blockName}" radius must be >= 0, got ${II.radius}`);
    if (II.AA <= 0) throw new Error(`Custom world-gen ore "${II.blockName}" minDistBetweenDeposits must be > 0, got ${II.AA}`);
    if (II.de > II.Ce) throw new Error(`Custom world-gen ore "${II.blockName}" minY (${II.de}) must be <= maxY (${II.Ce})`);
    if (II.XA < 0 || II.XA > 1) throw new Error(`Custom world-gen ore "${II.blockName}" spawnChance must be in [0, 1], got ${II.XA}`)
  }
  const ze = "buildAFactory2/wasteland",
    de = {
      blockName: "Uranium Ore",
      radius: 2,
      AA: 10,
      de: -98,
      Ce: -78,
      XA: .4
    },
    Ce = [{
      blockName: "Copper Ore",
      radius: 2,
      AA: 6,
      de: -40,
      Ce: 20,
      XA: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      AA: 10,
      de: -75,
      Ce: -55,
      XA: .4
    }],
    we = {
      name: ze,
      GA: null
    };
  const me = {
    [ze]: () => eI(66209).c
  };
  Math.round(29.999999999999996);
  const Ue = 0,
    se = 1,
    We = 2,
    Fe = 32;
  const le = "1336701983750492191";

  function ne() {
    {
      if ("undefined" === typeof window) return !1;
      const II = window.location.hostname;
      return II.includes("preprod") || II.includes(le)
    }
  }
  const De = [8, 11, 15, 16, 17, 18, 19],
    Oe = [];
  for (let vA = 0; vA <= 30; vA++) De.includes(vA) || Oe.push(10 * vA);
  const Me = Oe;
  Me.filter((II => 0 !== II));
  const Ne = function(II) {
      if (void 0 === II || "" === II) return 0;
      const LI = Number(II);
      if (!Me.includes(LI)) throw new Error(`Invalid port offset "${II}". Must be one of: ${Me.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return LI
    }("0"),
    Ze = 4500;

  function je(II, LI) {
    const eI = {};
    for (const AI of Object.keys(II)) eI[AI] = II[AI] + LI;
    return eI
  }
  const Qe = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    ie = {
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
    Ve = {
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
  ! function(II) {
    const LI = ne() ? Qe : ie;
    je(LI, II), je(Ve, II)
  }(Ne);
  const Ee = {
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
  !0 === Ee.offlineMode && (console.log("Booting in offline mode..."), !1 === Ee.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), Ee.useLocalDatabase = !0, !0 === Ee.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), Ee.greenlightChecksEnabled = !1, Ee.useBillingSandbox = !0);
  const xe = 10,
    Ye = 3,
    re = (Ee.greenlightChecksEnabled, Ee.greenlightChecksEnabled, {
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
  const Re = new Set;
  for (const vA in re) {
    const II = re[vA].code;
    if (Re.has(II)) throw new Error(`Duplicate leave code: ${II}`);
    Re.add(II)
  }! function() {
    const II = te(xe + 1, Ye + 1);
    let LI = II;
    for (; qe(LI) < II;) LI++
  }();

  function qe(II) {
    return II - Math.floor(II / 6)
  }

  function te(II, LI) {
    const eI = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && LI >= 2 && II >= 2.5,
      AI = Math.max(II, LI);
    let XI = 0;
    for (let aI = -AI; aI <= AI; aI++)
      for (let KI = -AI; KI <= AI; KI++)
        for (let SI = -AI; SI <= AI; SI++) ge(II, LI, aI, eI && 1 === Math.abs(KI) ? 0 : KI, SI) && XI++;
    return XI
  }

  function ge(II, LI, eI, AI, XI) {
    const aI = eI * eI + XI * XI;
    return II === LI ? aI + AI * AI <= II * II : II > LI ? Math.abs(AI) <= LI && aI + AI * AI <= II * II : aI <= II * II && aI + AI * AI <= LI * LI
  }
  const Pe = 65536;
  ! function(II) {
    const LI = 6815744 + (eI = II, Math.floor(33554432 * eI / 6144)) + 135680 * II;
    var eI;
    Math.ceil((85983232 + LI) / Pe)
  }(6144);
  const be = 67108864;
  const ke = "the block and item tables did not load";

  function oe(II, LI, eI) {
    return new II(ee().buffer, LI, eI)
  }
  class IA {
    type;
    ptr;
    length;
    currentView;
    constructor(II, LI, eI) {
      this.type = II, this.ptr = LI, this.length = eI, this.currentView = oe(II, LI, eI)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = oe(this.type, this.ptr, this.length)), this.currentView
    }
  }
  class LA {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
      for (const AI of LI) this.numbers.push(AI)
    }
    bool(II) {
      this.numbers.push(II ? 1 : 0)
    }
    str(II) {
      this.numbers.push(II.length);
      for (let LI = 0; LI < II.length; LI++) this.units.push(II.charCodeAt(LI))
    }
    octaves(II) {
      this.numbers.push(II.seeds.length), II.seeds.forEach(((LI, eI) => {
        this.str(LI), this.f(II.amplitudes[eI], II.frequencies[eI])
      }))
    }
    points(II) {
      this.str(II.seed), this.f(II.gridSize, II.minDistance, II.shapeSize)
    }
    jitter(II) {
      this.str(II.seed), this.f(II.gridSize, II.minDistance)
    }
    ku(II) {
      this.f(II.cumulative.length, ...II.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }

  function eA(II, LI) {
    const eI = II.rT;
    let AI = null;
    const XI = II => {
        throw LI(), new Error(`world-gen fill has no fill ${II}`)
      },
      aI = II => {
        try {
          return II()
        } catch (eI) {
          throw LI(), eI
        }
      };
    return {
      addFill: LI => {
        const eI = function(II) {
          const LI = new LA;
          LI.f(II.te.length);
          for (const eI of II.te) "snow" in eI ? (LI.bool(!0), LI.f(eI.snow, eI.stone, eI.grass, eI.rockyDirt, eI.dirt)) : (LI.bool(!1), LI.f(eI.topsoil, eI.lowsoil));
          LI.f(II.Fe.length);
          for (const eI of II.Fe) "ku" in eI ? (LI.bool(!0), LI.ku(eI.ku), LI.f(...eI.values)) : (LI.bool(!1), LI.f(eI.block));
          return LI.f(II.priority.length, ...II.priority), LI.f(II.bedrock, II.dirt, II.grass), LI.encoded()[0]
        }(LI);
        return aI((() => II.xT(eI)))
      },
      fillColumn: (LI, eI, AI, KI) => {
        const SI = aI((() => II.RT(LI, eI, AI, KI.heightmap, KI.biomeIds, KI.stoneIds, KI.Fe, KI.LA, KI.Oe, KI.banks, KI.flora, KI.minTerrainHeight, KI.maxTerrainHeight)));
        return 3 === SI && XI(LI), SI === ye.h
      },
      fillBase: (II, AI, aI, KI) => {
        let SI;
        try {
          SI = eI(II, AI, aI, KI)
        } catch (fI) {
          throw LI(), fI
        }
        return SI === ye.h || SI === ye.l || SI === ye.m ? SI : XI(II)
      },
      fillOut: () => aI((() => (AI ??= new IA(Uint16Array, II.qT(), 32768), AI.view())))
    }
  }

  function AA(II, LI) {
    II.f(LI.multiplier, LI.offset)
  }

  function XA(II) {
    const LI = new LA;
    return LI.str(II.seed),
      function(II, LI) {
        II.f(LI.slots, LI.qualities.length);
        for (const eI of LI.qualities) {
          II.f(eI.categories.length);
          for (const LI of eI.categories) {
            AA(II, LI.numItems), II.ku(LI.ku), II.f(LI.items.length);
            for (const eI of LI.items) {
              II.str(eI.name), II.bool(null !== eI.amount), null !== eI.amount && AA(II, eI.amount), II.bool(null !== eI.mob), null !== eI.mob && II.str(eI.mob), II.f(eI.perks.length);
              for (const LI of eI.perks) II.str(LI)
            }
          }
          II.f(eI.enchantProbability), II.str(eI.tier), II.f(eI.enchantments)
        }
        II.ku(LI.adjectives), II.f(LI.adjectiveNames.length);
        for (const eI of LI.adjectiveNames) II.str(eI);
        II.str(LI.alphabet)
      }(LI, II), LI.encoded()
  }
  const aA = new Float64Array(0),
    KA = new Uint16Array(0);
  const SA = new WeakMap;

  function fA(II, LI) {
    var eI;
    const AI = II.IH,
      XI = II.QT;
    let aI = null;
    const KI = () => (aI ??= {
        heights: new IA(Float64Array, II.VT(), 2048),
        chunk: new IA(Int16Array, II.jT(), 32768),
        column: new IA(Float64Array, II.iT(), 32)
      }, aI),
      SI = (II, eI) => {
        if (1 === II) return !0;
        if (0 === II) return !1;
        throw LI(), new Error(`world-gen caves has no generator ${eI}`)
      };
    let fI = null;
    const GI = () => (fI ??= {
        fixed: new IA(Float64Array, II.vH(), 5 * ye.n),
        heightmap: new IA(Int16Array, II.cH(), 4096),
        biomeIds: new IA(Int16Array, II.aH(), 1024),
        stoneIds: new IA(Int16Array, II.JH(), 1024),
        Fe: new IA(Int16Array, II.fH(), 32768),
        column: new IA(Float64Array, II.HH(), 6)
      }, fI),
      uI = (II, LI) => {
        if (0 === LI.length) return;
        const eI = II.fixed.view();
        LI.forEach(((II, LI) => {
          const AI = 5 * LI;
          eI[AI] = II.bottomLeftX, eI[AI + 1] = II.bottomLeftZ, eI[AI + 2] = II.topRightX, eI[AI + 3] = II.topRightZ, eI[AI + 4] = II.floorY
        }))
      },
      yI = II => {
        throw LI(), new Error(`world-gen terrain has no generator ${II}`)
      },
      TI = (II, LI) => 1 === II || 3 === II || 0 === II ? II : yI(LI),
      HI = II.yH,
      vI = II.hH;
    let cI = null,
      JI = null;
    const BI = new TextDecoder,
      hI = II => {
        try {
          return II()
        } catch (eI) {
          throw LI(), eI
        }
      },
      pI = II.LH,
      zI = null !== (eI = SA.get(pI)) && void 0 !== eI ? eI : {
        value: 0
      };
    return SA.set(pI, zI), {
      ...eA(II, LI),
      get generation() {
        return zI.value
      },
      reset: () => {
        zI.value++, hI((() => {
          pI()
        }))
      },
      addOctaves: (LI, eI, AI) => {
        const [XI, aI] = uA(LI);
        return hI((() => II.kT(XI, aI, Float64Array.from(eI), Float64Array.from(AI))))
      },
      addThreshold: (LI, eI, AI, XI, aI, KI) => {
        const [SI, fI] = uA(LI);
        return hI((() => II.oT(SI, fI, Float64Array.from(eI), Float64Array.from(AI), Float64Array.from(XI), aI, KI)))
      },
      octaves: (II, eI, XI) => {
        let aI;
        try {
          aI = AI(II, eI, XI)
        } catch (KI) {
          throw LI(), KI
        }
        if (aI !== aI && eI - eI === 0 && XI - XI === 0) throw LI(), new Error(`world-gen noise has no octaves ${II}`);
        return aI
      },
      poissonCell: (LI, eI, AI, XI, aI) => {
        var KI;
        const SI = GA(LI);
        return null !== (KI = hI((() => II.eH(SI, eI, AI, XI, aI)))) && void 0 !== KI ? KI : null
      },
      poissonCellVariable: (LI, eI, AI, XI, aI, KI, SI) => {
        const fI = GA(LI),
          GI = {
            threw: !1,
            error: void 0
          },
          uI = (II, LI) => {
            try {
              return SI(II, LI)
            } catch (eI) {
              return GI.threw = !0, GI.error = eI, NaN
            }
          },
          yI = hI((() => II.AH(fI, eI, AI, XI, aI, KI, uI)));
        if (GI.threw) throw GI.error;
        return null !== yI && void 0 !== yI ? yI : null
      },
      addCaves: LI => {
        const eI = GA(LI);
        return hI((() => II.NT(eI)))
      },
      cavesChunk: (LI, eI, AI, XI) => {
        const aI = hI((() => (KI().heights.view().set(XI), II.ZT(LI, eI, AI))));
        return SI(aI, LI) ? KI().chunk.view().slice() : null
      },
      cavesColumn: (II, eI, AI, aI, fI) => {
        let GI, uI;
        try {
          uI = KI().column, GI = XI(II, eI, AI, aI, fI)
        } catch (yI) {
          throw LI(), yI
        }
        return SI(GI, II) ? uI.view() : null
      },
      addTerrain: (LI, eI, AI, XI) => {
        const [aI, KI] = function(II) {
          const LI = new LA;
          LI.str(II.seed), LI.f(II.te.length);
          for (const XI of II.te) {
            const {
              height: II
            } = XI;
            "octaves" === II.kind ? (LI.f(0), LI.octaves(II.octaves)) : (LI.f(1, II.ridgedAmplitude), LI.octaves(II.ridged1), LI.octaves(II.ridged2), LI.octaves(II.nonRidged)), LI.f(XI.offsettedHeight), LI.bool(XI.hasScatteredLakes), LI.f(XI.minDistanceFromOrigin, XI.waterKept)
          }
          LI.f(II.entries.length);
          for (const XI of II.entries) LI.f(XI.biome, XI.frequency, XI.altEntry, XI.stoneIds.length, ...XI.stoneIds, ...XI.stoneFrequencies, XI.stonesTotalFrequency);
          LI.f(II.biomesTotalFrequency), LI.points(II.biomePoints), LI.octaves(II.biomeOffset), LI.f(II.biomeOffsetBound), LI.octaves(II.globalOffset), LI.octaves(II.perturb), LI.bool(II.se);
          const {
            water: eI
          } = II;
          LI.str(eI.seed), LI.f(eI.gridSize, eI.cellCenterMaxOffset, eI.riverMaxWidth, eI.riverMaxWidthAtFlux, eI.lakeMinRadius, eI.lakeMaxRadius, eI.lakeMaxRadiusAtFlux, eI.noLakeFluxCutoff, eI.widthOffset, eI.needOutsideWaterDist), LI.octaves(eI.lakeRadiusNoise), LI.f(eI.lakeRadiusNoiseAmplitude);
          const AI = II.scatteredLakes;
          return LI.str(AI.seed), LI.points(AI.points), LI.f(AI.minRadius, AI.maxRadius, AI.minGapFromHydrologyWater, AI.needOutsideWaterDist), LI.octaves(AI.lakeRadiusNoise), LI.f(AI.lakeRadiusNoiseAmplitude), LI.encoded()
        }(LI), [SI, fI] = null === AI ? [aA, KA] : function(II) {
          const LI = new LA;
          LI.str(II.seed), LI.f(II.LA.length);
          for (const AI of II.LA) LI.f(AI.uS, AI.radius, AI.de, AI.Ce, AI.XA), LI.jitter(AI.points);
          const {
            Oe: eI
          } = II;
          LI.jitter(eI.points), LI.f(eI.configs.length);
          for (const AI of eI.configs) {
            LI.f(AI.anchors.length);
            for (const II of AI.anchors) LI.f(...II.offset, II.uS), LI.bool(II.below);
            LI.f(AI.clusterBoxSize, AI.ie, AI.Ve, AI.Qe), LI.bool(null !== AI.ramp), null !== AI.ramp && LI.f(...AI.ramp)
          }
          LI.f(eI.maxHalfBox, eI.air.length);
          for (const AI of eI.air) LI.bool(AI);
          LI.f(II.floras.length);
          for (const AI of II.floras) {
            LI.str(AI.seed), LI.f(...AI.chances, ...AI.ids, AI.cactusChance, AI.maxCactusHeight);
            const {
              flowers: II
            } = AI;
            if (LI.bool(null !== II), null !== II) {
              LI.points(II.points), LI.f(II.flowers.length);
              for (const eI of II.flowers) LI.f(eI.patchChance, eI.insidePatchSpawnChance, eI.patchRadius, eI.uS);
              LI.f(II.maxPatchRadius, II.totalPatchChance)
            }
          }
          LI.f(II.te.length);
          for (const AI of II.te) LI.f(AI.topwaterBlock), LI.bool(AI.hasScatteredLakes), LI.f(AI.maxFloraHeight, AI.flora);
          return LI.f(II.baseFlora, II.lilyPadId), LI.encoded()
        }(AI), [GI, uI] = null === XI ? [aA, KA] : function(II) {
          const LI = new LA;
          LI.str(II.seed), LI.f(II.prefabRadius, II.eD.length);
          for (const eI of II.eD) LI.f(eI.prefabType, eI.density), LI.jitter(eI.points);
          LI.ku(II.rotation), LI.ku(II.mirror), LI.f(II.rotationValues.length, ...II.rotationValues), LI.f(II.mirrorValues.length);
          for (const eI of II.mirrorValues) LI.bool(eI);
          LI.f(II.prefabs.length);
          for (const eI of II.prefabs) {
            LI.f(...eI.dims), LI.bool(eI.centreGrounding), LI.f(eI.groundingPoints.length);
            for (const II of eI.groundingPoints) LI.f(...II);
            LI.f(eI.groundingRadius), LI.bool(null !== eI.underground), null !== eI.underground && LI.f(...eI.underground), LI.f(eI.yOffset), LI.bool(eI.transformations), LI.f(eI.clearingRadiusSq);
            for (const II of [eI.chests, eI.spawners]) {
              LI.f(II.length);
              for (const eI of II) LI.f(...eI.local), LI.ku(eI.ku)
            }
          }
          LI.f(II.te.length);
          for (const eI of II.te) {
            for (const II of eI.tables) LI.bool(null !== II), null !== II && (LI.f(II.density), LI.ku(II.ku), LI.f(II.prefabs.length, ...II.prefabs));
            for (const II of [eI.lakeEdgeMax, eI.maxRelief, eI.treeMinDist]) LI.bool(null !== II), null !== II && LI.f(II);
            LI.f(eI.densityDist, eI.treeChances.length);
            for (const II of eI.treeChances) LI.f(...II);
            LI.f(eI.totalTreeChance)
          }
          LI.points(II.treePoints), LI.f(II.treeMin, II.treeMax, II.maxTreeRadius, II.treeInfos.length);
          for (const eI of II.treeInfos) LI.f(eI.minHeight, eI.maxHeight, eI.vineProbability);
          return LI.f(II.fallenLogType), LI.encoded()
        }(XI);
        return hI((() => II.XH(aI, KI, null !== eI && void 0 !== eI ? eI : 4294967295, SI, fI, GI, uI)))
      },
      terrainChunk: (LI, eI, AI, XI) => {
        const aI = hI(GI),
          KI = hI((() => (uI(aI, XI), II.uH(LI, eI, AI, XI.length))));
        return 0 === TI(KI, LI) ? null : {
          heightmap: aI.heightmap.view(),
          biomeIds: aI.biomeIds.view(),
          stoneIds: aI.stoneIds.view(),
          Fe: 1 === KI ? aI.Fe.view() : null
        }
      },
      terrainColumn: (II, eI, AI, XI, aI, KI) => {
        let SI, fI;
        try {
          const LI = GI();
          fI = LI.column, uI(LI, KI), SI = HI(II, eI, AI, XI, aI, KI.length)
        } catch (yI) {
          throw LI(), yI
        }
        return 1 === TI(SI, II) ? fI.view() : null
      },
      terrainSurface: (LI, eI, AI, XI) => 1 !== ((II, LI) => 1 === II || 0 === II ? II : yI(LI))(hI((() => vI(LI, eI, AI, XI))), LI) ? null : hI((() => (cI ??= new IA(Float64Array, II.pH(), 15), function(II, LI) {
        const [eI, AI, XI, aI, KI, SI, fI, GI] = II, uI = II[8], yI = II[9], TI = 1 === II[10], HI = oe(Int32Array, eI, XI + aI + KI + SI + fI);
        let vI = 0;
        const cI = II => {
            const LI = HI.slice(vI, vI + II);
            return vI += II, LI
          },
          JI = cI(XI),
          BI = cI(aI),
          hI = cI(KI),
          pI = cI(SI),
          zI = cI(fI);
        let dI = null;
        if (LI & ye.F) {
          const II = oe(Float64Array, AI, GI);
          dI = [];
          for (let LI = 0; LI + 3 < II.length; LI += 4) dI.push({
            x: II[LI],
            y: II[LI + 1],
            z: II[LI + 2],
            uS: II[LI + 3]
          })
        }
        const [CI, wI, mI, UI] = II.subarray(11, 15), sI = 0 === UI ? null : oe(Float64Array, CI, wI + mI);
        return {
          LA: LI & ye.H ? JI : null,
          Oe: dI,
          surface: LI & ye.I ? {
            minTerrainHeight: uI,
            maxTerrainHeight: yI,
            hasWater: TI,
            water: BI,
            banks: hI,
            flora: pI,
            lilyPads: zI
          } : null,
          prefabs: null !== sI && UI & ye.B ? sI.slice(0, wI) : null,
          trees: null !== sI && UI & ye.D ? sI.slice(wI, wI + mI) : null
        }
      }(cI.view(), XI)))),
      addLoot: LI => {
        const [eI, AI] = XA(LI);
        return hI((() => II.tT(eI, AI)))
      },
      lootChest: (eI, AI, XI, aI, KI) => {
        let SI, fI = null;
        try {
          if (SI = II.gT(eI, AI, XI, aI, KI), 1 === SI) {
            JI ??= new IA(Float64Array, II.bT(), 2);
            const [LI, eI] = JI.view();
            fI = BI.decode(oe(Uint8Array, LI, eI))
          }
        } catch (GI) {
          throw LI(), GI
        }
        if (1 === SI || 0 === SI) return fI;
        throw LI(), new Error(`world-gen loot has no generator ${eI}`)
      }
    }
  }

  function GA(II) {
    const LI = new Uint16Array(II.length);
    return yA(II, LI, 0), LI
  }

  function uA(II) {
    let LI = 0;
    for (const aI of II) LI += aI.length;
    const eI = new Uint16Array(LI),
      AI = new Uint32Array(II.length);
    let XI = 0;
    return II.forEach(((II, LI) => {
      XI = yA(II, eI, XI), AI[LI] = II.length
    })), [eI, AI]
  }

  function yA(II, LI, eI) {
    for (let AI = 0; AI < II.length; AI++) LI[eI + AI] = II.charCodeAt(AI);
    return eI + II.length
  }

  function TA(II) {
    return function(II) {
      return Ae((() => II), AI)
    }(II)
  }
  const HA = globalThis.WorkerGlobalScope;
  if (void 0 !== HA && globalThis instanceof HA) {
    const II = Promise.all([eI.e(100), eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(95)]).then((() => eI(68115))).then((II => {
      let {
        worldGenMetadata: LI
      } = II;
      return LI
    }));
    II.catch((() => {})),
      function(II, LI) {
        let {
          initWasm: eI = TA,
          terrains: AI,
          loadTables: XI,
          now: aI,
          loadNoise: KI = fe
        } = LI, SI = 0, fI = null, GI = null, yI = null, TI = null, HI = new Uint16Array(0), vI = !1, cI = !1;
        const JI = function(II, LI, eI) {
            let AI = 0,
              XI = -1,
              aI = !1;
            const KI = () => {
              if (aI) return;
              let KI;
              AI = 0;
              try {
                KI = II.stats()
              } catch (SI) {
                return aI = !0, void eI(SI)
              }
              XI = KI.memoryBytes, LI(KI)
            };
            return {
              now: KI,
              afterJob: () => {
                AI++, (AI >= 64 || II.memoryBytes() !== XI) && KI()
              }
            }
          }(ue(), (LI => {
            II.postMessage({
              type: "memory",
              stats: LI
            })
          }), (LI => {
            cI = !0, GI = null, II.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(LI)})`
            })
          })),
          BI = (II, LI) => {
            if (!GI) throw new Error("no encoder");
            try {
              const eI = GI.mH();
              new Uint16Array(ee().buffer, eI, II.length).set(II), GI.encode(LI);
              const AI = function(II) {
                return String.fromCharCode(...new Uint8Array(ee().buffer, II.UH(), 32))
              }(GI);
              return vI = !0, AI
            } catch (eI) {
              throw cI = !0, eI
            }
          };
        II.onmessage = LI => {
          let {
            data: hI
          } = LI;
          switch (hI.type) {
            case "start":
              SI = hI.jy, HI = new Uint16Array(SI * SI * SI),
                function(LI) {
                  if (32 === SI)
                    if (eI(LI)) {
                      try {
                        ue().setCeiling(be)
                      } catch (AI) {
                        return void II.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(AI)})`
                        })
                      }
                      try {
                        yI = fA(KI(), (() => {
                          cI = !0
                        }))
                      } catch (AI) {
                        return void II.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(AI)})`
                        })
                      }
                      try {
                        GI = new(fe().dT)
                      } catch (AI) {
                        return void II.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(AI)})`
                        })
                      }
                      XI().then((LI => {
                        fI = LI, II.postMessage({
                          type: "started"
                        }), JI.now()
                      }), (LI => {
                        II.postMessage({
                          type: "lost",
                          reason: `${ke} (${String(LI)})`
                        })
                      }))
                    } else II.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${Ie()})`
                    });
                  else II.postMessage({
                    type: "lost",
                    reason: `chunk size ${SI} is not the encoder's 32`
                  })
                }(hI.module);
              break;
            case "seed": {
              const {
                settings: II
              } = hI;
              if (TI = null, null === II) break;
              if (null === fI || null === yI) throw new Error("a map's seed before the worker started");
              try {
                yI.reset();
                const LI = fI;
                TI = (0, ye.X)(yI, (() => new He(SI, LI.blockMetadata, LI.itemMetadata, II.ce, !1, II.Je, II.he, AI, BI, {
                  yA: II.yA
                })))
              } catch (pI) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", pI)
              }
              break
            }
            case "generate":
              ! function(LI, eI, AI, XI, KI) {
                if (cI || !GI) return void II.postMessage({
                  type: "result",
                  ticket: LI,
                  status: We,
                  workerUs: 0,
                  bytes: KI,
                  len: 0
                }, [KI]);
                vI = !1;
                const fI = aI();
                let BI = !1;
                if (TI && yI) {
                  HI.fill(0);
                  const II = TI;
                  BI = void 0 !== (0, ye.X)(yI, (() => II.getChunk(uI()(HI, [SI, SI, SI]), eI, AI, XI)))
                }
                const hI = (pI = fI, zI = aI(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (zI - pI)))));
                var pI, zI;
                let dI = null;
                if (!cI && BI && vI) try {
                  dI = function(II, LI) {
                    const eI = II.sH(),
                      AI = Fe + eI,
                      XI = LI.byteLength >= AI ? LI : new ArrayBuffer(AI),
                      aI = ee().buffer,
                      KI = new Uint8Array(XI, 0, AI);
                    return KI.set(new Uint8Array(aI, II.UH(), Fe)), KI.set(new Uint8Array(aI, II.WH(), eI), Fe), {
                      bytes: XI,
                      len: AI
                    }
                  }(GI, KI)
                } catch {
                  cI = !0
                }
                cI ? (GI = null, II.postMessage({
                  type: "result",
                  ticket: LI,
                  status: We,
                  workerUs: hI,
                  bytes: KI,
                  len: 0
                }, [KI])) : null === dI ? II.postMessage({
                  type: "result",
                  ticket: LI,
                  status: se,
                  workerUs: hI,
                  bytes: KI,
                  len: 0
                }, [KI]) : dI.bytes === KI ? II.postMessage({
                  type: "result",
                  ticket: LI,
                  status: Ue,
                  workerUs: hI,
                  bytes: KI,
                  len: dI.len
                }, [KI]) : II.postMessage({
                  type: "result",
                  ticket: LI,
                  status: Ue,
                  workerUs: hI,
                  bytes: dI.bytes,
                  len: dI.len,
                  spare: KI
                }, [dI.bytes, KI]), cI || JI.afterJob()
              }(hI.ticket, hI.x, hI.y, hI.z, hI.bytes)
          }
        }
      }(globalThis, {
        terrains: me,
        loadTables: () => II,
        now: () => performance.now()
      })
  }
})();