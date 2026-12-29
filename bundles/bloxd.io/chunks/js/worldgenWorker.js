/*! For license information please see vzkonn.worldgenWorker.abc1c2d3.chunk.js.LICENSE.txt */
(() => {
  var hh = {
      66815: (hh, bh, Bh) => {
        Bh.d(bh, {
          d: () => vb
        });
        var xh = Bh(66926),
          Vh = Bh(66848),
          kh = Bh(66972);

        function Oh(hh) {
          let bh = 2166136261;
          for (let Bh = 0; Bh < hh.length; Bh++) bh = Math.imul(bh ^ hh.charCodeAt(Bh), 16777619);
          return bh
        }

        function vh(hh, bh, Bh) {
          let xh = Math.imul(hh, 668265261) ^ Math.imul(bh, 374761393) ^ Bh;
          return xh = Math.imul(xh ^ xh >>> 15, 2246822507), xh = Math.imul(xh ^ xh >>> 13, 3266489909), xh ^= xh >>> 16, (xh >>> 0) / 4294967296
        }

        function Zh(hh, bh, Bh, xh) {
          return vh(hh, Bh, xh ^ Math.imul(bh, 1540483477))
        }
        const Rh = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const nh = .3,
          oh = 528734635,
          Wh = {
            dustFlats: .75,
            scorchedMesa: nh,
            shatteredHighlands: nh,
            ruinFields: nh,
            saltFlats: nh,
            survivorGrove: 0
          };

        function Th(hh, bh, Bh) {
          return vh(hh, bh, Bh ^ oh)
        }

        function Hh(hh, bh, Bh, xh) {
          return 36 * (1 === xh ? hh : bh) + 2 + Math.floor(32 * vh(hh, bh, Bh ^ oh ^ xh))
        }
        var th = Bh(66824);
        const fh = 160,
          Xh = 10,
          Kh = 3 * (Math.ceil(50 / 6) + 1) + 2 + Xh,
          mh = .9238795325112867,
          wh = .7071067811865476,
          lh = .3826834323650898,
          Ch = [
            [1, 0],
            [mh, lh],
            [wh, wh],
            [lh, mh]
          ].flatMap((hh => {
            let [bh, Bh] = hh;
            return [
              [bh, Bh],
              [-Bh, bh],
              [-bh, -Bh],
              [Bh, -bh]
            ]
          }));

        function ih(hh, bh, Bh) {
          let {
            salt: xh,
            globalHeight: Vh
          } = hh;
          const kh = 625341585 ^ xh,
            Oh = fh - 2 * Kh,
            Zh = bh * fh + Kh + Math.floor(vh(bh, Bh, 1 ^ kh) * Oh),
            Rh = Bh * fh + Kh + Math.floor(vh(bh, Bh, 2 ^ kh) * Oh),
            nh = Math.round(-8 + Vh.getOctaves(Zh, Rh)),
            oh = -46 + Math.floor(7 * vh(bh, Bh, 3 ^ kh)),
            Wh = nh - oh;
          if (Wh < 20 || Wh > 50) return null;
          const Th = Math.ceil(Wh / 6);
          return {
            x: Zh,
            z: Rh,
            topY: nh,
            floorY: oh,
            turns: Th,
            pitch: Wh / Th,
            radius: 3 * (Th + 1) + 2
          }
        }

        function Yh(hh, bh, Bh, xh) {
          const Vh = ih(hh, bh, Bh);
          if (!Vh || "saltFlats" !== xh(Vh.x, Vh.z)) return null;
          const kh = Vh.radius + Xh + 2;
          for (const [Oh, vh] of Ch)
            for (const hh of [kh, kh / 2])
              if ("saltFlats" !== xh(Math.round(Vh.x + Oh * hh), Math.round(Vh.z + vh * hh))) return null;
          return Vh
        }

        function Qh(hh, bh, Bh, xh) {
          const Vh = bh - hh.x,
            kh = Bh - hh.z,
            Oh = Math.sqrt(Vh * Vh + kh * kh);
          if (Oh >= hh.radius + Xh) return null;
          if (Oh >= hh.radius) {
            const bh = Oh - hh.radius,
              Bh = Math.floor(bh),
              Vh = Math.min(Math.max(xh, hh.topY - Bh), hh.topY + Bh);
            return Vh + Math.round((xh - Vh) * bh / Xh)
          }
          const vh = function(hh, bh) {
              const Bh = Math.abs(hh),
                xh = Math.abs(bh);
              if (0 === Bh && 0 === xh) return 0;
              const Vh = Math.min(Bh, xh) / Math.max(Bh, xh);
              let kh = Vh * (Math.PI / 4 + .273 * (1 - Vh)) / (2 * Math.PI);
              return xh > Bh && (kh = .25 - kh), hh < 0 && (kh = .5 - kh), bh < 0 ? 1 - kh : kh
            }(Vh, kh),
            Zh = (hh.radius - Oh) / 3 - vh,
            Rh = Math.floor(Zh);
          if (Rh < 0) return hh.topY;
          if (Rh >= hh.turns) return hh.floorY;
          const nh = 3 * (Zh - Rh) >= 2 ? 1 : 0;
          return Math.round(hh.topY - hh.pitch * (Rh + vh)) + nh
        }

        function Lh(hh, bh, Bh) {
          const xh = hh.radius + Xh,
            Vh = bh - hh.x,
            kh = Bh - hh.z;
          return Vh * Vh + kh * kh < xh * xh
        }
        const ph = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          dh = ["Chalk", "Sand", "Clay"],
          Ih = -40,
          Jh = -20,
          Sh = .05;
        class ah {
          constructor(hh, bh, Bh, xh) {
            this.source = hh, this.fine = Bh, this.lookAt = xh, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
            const Vh = hh => bh[hh].id;
            this.upperBandIds = dh.map(Vh), this.bandIds = ph.map(Vh), this.copperId = Vh("Copper Ore"), this.clayId = Vh("Clay"), this.gravelId = Vh("Gravel")
          }
          carveGround(hh, bh, Bh) {
            const xh = this.cellHole(hh, bh);
            return xh ? Qh(xh, hh, bh, Bh) : null
          }
          taking(hh, bh) {
            const Bh = this.cellHole(hh, bh);
            return Bh && Lh(Bh, hh, bh) ? Bh : null
          }
          clearsPrefab(hh, bh, Bh, xh, Vh) {
            const kh = Bh + Kh;
            for (let Oh = Math.floor((hh - kh) / fh); Oh <= Math.floor((hh + kh) / fh); Oh++)
              for (let vh = Math.floor((bh - kh) / fh); vh <= Math.floor((bh + kh) / fh); vh++) {
                const kh = this.holeIn(Oh, vh);
                if (kh && Vh >= kh.floorY - th.g && xh <= kh.topY + Xh) {
                  const xh = kh.radius + Xh + Bh;
                  if ((kh.x - hh) ** 2 + (kh.z - bh) ** 2 < xh * xh) return !1
                }
              }
            return !0
          }
          wallBlock(hh, bh, Bh, xh) {
            const Vh = this.taking(hh, Bh);
            if (!Vh || xh >= Vh.topY) return 0;
            if (bh === xh && bh <= Vh.floorY) return this.fine(hh, Bh) > .2 ? this.clayId : this.gravelId;
            if (bh >= Ih && bh <= Jh && Zh(hh, bh, Bh, 1779033703 ^ this.source.salt) < Sh) return this.copperId;
            const kh = Math.floor((-10 - bh - Math.round(this.fine(hh, Bh))) / 3);
            return kh < 0 ? this.upperBandIds[-kh % this.upperBandIds.length] : this.bandIds[Math.min(kh, this.bandIds.length - 1)]
          }
          cellHole(hh, bh) {
            return this.holeIn(Math.floor(hh / fh), Math.floor(bh / fh))
          }
          holeIn(hh, bh) {
            if (hh === this.lastCellX && bh === this.lastCellZ) return this.lastHole;
            const Bh = 65536 * hh + bh;
            let xh = this.cells.get(Bh);
            return void 0 === xh && (this.cells.size >= 4096 && this.cells.clear(), xh = Yh(this.source, hh, bh, this.lookAt), this.cells.set(Bh, xh)), this.lastCellX = hh, this.lastCellZ = bh, this.lastHole = xh, xh
          }
        }
        var Nh = Bh(66909),
          gh = Bh(66826);
        const Fh = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class sh {
          constructor(hh, bh, Bh, xh, Vh, kh) {
            this.KW = bh, this.chances = Vh, this.mound = kh, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Bh.salt ^ Oh(xh), this.sinkholes = Bh.sinkholes;
            const vh = bh => hh[bh].id;
            this.ids = {
              deadBush: vh("Dead Bush"),
              rock1: vh("Andesite"),
              rock2: vh("Stone"),
              rock3: vh("Messy Stone"),
              rubble1: vh("Mossy Messy Stone"),
              rubble2: vh("Cracked Stone Bricks"),
              rubble3: vh("Messy Stone"),
              dryCactus: vh("Dry Fat Cactus"),
              bone: vh("Bone Block"),
              grass: vh("Grass"),
              tallGrass: vh("Tall Grass"),
              tallGrassTop: vh("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(hh, bh, Bh, xh, Vh, kh, Oh) {
            const Zh = this.mound(xh, kh);
            if (Zh) {
              const vh = Oh + 1 - Vh;
              for (let Vh = 0; Vh < Zh.height && vh + Vh < this.KW; Vh++) vh + Vh >= 0 && hh.set(xh - bh, vh + Vh, kh - Bh, Zh.block);
              return
            }
            const Rh = vh(xh, kh, this.salt);
            let nh = 0;
            for (const Wh of gh.b) {
              var oh;
              if (nh += null !== (oh = this.chances[Wh]) && void 0 !== oh ? oh : 0, Rh < nh) return void(Fh.has(Wh) && this.sinkholes.taking(xh, kh) || this.place(hh, xh - bh, Oh + 1 - Vh, kh - Bh, Wh, vh(xh, kh, 1540483477 ^ this.salt)))
            }
          }
          place(hh, bh, Bh, xh, Vh, kh) {
            const Oh = (Vh, kh) => {
                Bh + Vh >= 0 && Bh + Vh < this.KW && hh.set(bh, Bh + Vh, xh, kh)
              },
              vh = this.ids;
            if ("rock" === Vh) {
              const hh = kh < .5 ? vh.rock1 : kh < .8 ? vh.rock2 : vh.rock3;
              Oh(0, hh), kh < .3 && Oh(1, hh)
            } else "rubble" === Vh ? Oh(0, kh < .55 ? vh.rubble1 : kh < .75 ? vh.rubble2 : vh.rubble3) : "dryCactus" === Vh ? (Oh(0, vh.dryCactus), kh < .5 && Oh(1, vh.dryCactus)) : "tallGrass" === Vh ? (Oh(0, vh.tallGrass), Oh(1, vh.tallGrassTop)) : Oh(0, vh[Vh])
          }
        }
        class qh extends Nh.d {
          constructor(hh, bh, Bh, xh, Vh, kh) {
            super(hh, bh, Bh, xh, Vh, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = kh, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0, this.floraSalt = 0;
            const Oh = {};
            for (const vh of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) Oh[vh] = bh[vh].id;
            this.ids = Oh, this.lowsoilBlockType = Oh.Dirt
          }
          init() {
            super.init();
            const hh = new sh(this.blockMetadata, this.KW, this.noise, this.seed, this.floraChances, ((hh, bh) => this.mound(hh, bh)));
            this.floraGenerator = hh, this.floraSalt = hh.salt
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
          getHeightmapVal(hh, bh) {
            const Bh = this.getGroundHeight(hh, bh);
            return this.canyonStrength > 0 ? Bh - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(hh, bh) : Bh
          }
          carveGround(hh, bh, Bh) {
            return this.noise.sinkholes.carveGround(hh, bh, Bh)
          }
          allowsPrefab(hh, bh, Bh, xh, Vh) {
            return this.noise.sinkholes.clearsPrefab(hh, bh, Bh, xh, Vh)
          }
          getTopsoilBlock(hh, bh, Bh) {
            const xh = this.noise.sinkholes.wallBlock(hh, bh, Bh, bh);
            return xh || (this.outcropDistance(hh, Bh) <= 2 ? function(hh, bh, Bh, xh) {
              return Zh(hh, bh, Bh, xh ^ oh) < .85
            }(hh, bh, Bh, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(hh, bh, Bh))
          }
          soilTop(hh, bh, Bh) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(hh, bh, Bh, xh) {
            const Vh = this.noise.sinkholes.wallBlock(hh, bh, Bh, xh);
            return Vh || (bh >= xh - 2 && this.outcropDistance(hh, Bh) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(hh, bh, Bh, xh))
          }
          soilBelow(hh, bh, Bh, xh) {
            return this.copperSeam(hh, bh, Bh) || this.lowsoilBlockType
          }
          outcropDistance(hh, bh) {
            const Bh = function(hh, bh, Bh, xh) {
              const Vh = Math.floor(hh / 36),
                kh = Math.floor(bh / 36);
              return Th(Vh, kh, Bh) >= xh ? 1 / 0 : Math.abs(hh - Hh(Vh, kh, Bh, 1)) + Math.abs(bh - Hh(Vh, kh, Bh, 2))
            }(hh, bh, this.noise.salt, this.outcropChance);
            return Bh <= 2 && this.noise.sinkholes.taking(hh, bh) ? 1 / 0 : Bh
          }
          mound(hh, bh) {
            const Bh = function(hh, bh, Bh, xh) {
              return 0 === xh || 1 === xh && vh(hh, bh, Bh ^ oh ^ 3) < .5 ? 2 - xh : 0
            }(hh, bh, this.noise.salt, this.outcropDistance(hh, bh));
            return Bh > 0 ? {
              block: this.ids["Copper Ore"],
              height: Bh
            } : null
          }
          copperSeam(hh, bh, Bh) {
            return function(hh, bh, Bh, xh, Vh) {
              const kh = 1013904242 ^ xh;
              if ((7 & bh) !== (7 & kh) || Zh(hh >> 3, bh, Bh >> 3, kh) >= .5) return !1;
              const Oh = Vh(hh, Bh);
              return Oh > .05 && Oh < .95 && Zh(hh, bh, Bh, kh) < .75
            }(hh, bh, Bh, this.noise.salt, ((hh, bh) => this.noise.canyonDepth(hh, bh))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(hh, bh, Bh) {
            const xh = this.noise.patch(hh + 900, Bh);
            return xh > .45 ? this.ids.Sand : xh < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }
        var zh = Bh(66953);

        function ch(hh) {
          return hh < 0 ? 0 : hh > 1 ? 1 : hh
        }
        class Dh {
          constructor(hh, bh, Bh) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = function(hh) {
              return Oh(`${hh}Wasteland`)
            }(hh);
            const xh = (0, zh.f)(hh);
            this.sinkholes = new ah({
              salt: this.salt,
              globalHeight: xh
            }, bh, ((hh, bh) => this.fine(hh, bh)), ((hh, bh) => {
              return xh = Bh(hh, bh), Object.hasOwn(Rh, xh.key) ? xh.key : null;
              var xh
            })), this.canyon = new Vh.l([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${hh}WastelandCanyon`), this.canyonWarp = new Vh.l([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${hh}WastelandCanyonWarp`), this.canyonMask = new Vh.l([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${hh}WastelandCanyonMask`), this.patchNoise = new Vh.l([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${hh}WastelandPatch`), this.fineNoise = new Vh.l([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${hh}WastelandFine`), this.shared = {
              salt: this.salt,
              globalHeight: xh,
              canyon: this.canyon,
              canyonWarp: this.canyonWarp,
              canyonMask: this.canyonMask,
              patch: this.patchNoise,
              fine: this.fineNoise
            }
          }
          canyonDepth(hh, bh) {
            if (hh === this.canyonAtX && bh === this.canyonAtZ) return this.canyonAt;
            let Bh = 0;
            const xh = ch(2.5 * (this.canyonMask.getOctaves(hh, bh) + .15));
            if (xh > 0) {
              const Vh = Math.abs(this.canyon.getOctaves(hh + this.canyonWarp.getOctaves(hh, bh), bh + this.canyonWarp.getOctaves(hh + 311, bh - 173))),
                kh = .09 * xh;
              if (Vh < kh) {
                const hh = ch((kh - Vh) / (.45 * kh));
                Bh = hh * hh * (3 - 2 * hh)
              }
            }
            return this.canyonAtX = hh, this.canyonAtZ = bh, this.canyonAt = Bh, Bh
          }
          patch(hh, bh) {
            return this.patchNoise.getOctaves(hh, bh)
          }
          fine(hh, bh) {
            return this.fineNoise.getOctaves(hh, bh)
          }
        }
        var jh = Bh(4618),
          eh = Bh(419),
          Gh = Bh(66939),
          yh = Bh(66935);
        const Ph = "oldWorks";

        function rh(hh) {
          return Uint8Array.from(atob(hh), (hh => hh.charCodeAt(0)))
        }
        let Uh = null;

        function Ah() {
          return Uh ??= function() {
            const hh = new Gh.c;
            return hh.set(0, 0, 0, rh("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")), hh.set(0, 1, 0, rh("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new yh.d(Ph, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, hh)
          }(), Uh
        }
        const Mh = 3,
          Eh = 6,
          uh = {
            name: Ph,
            get schematic() {
              return Ah()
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
              qualityDistribution: new jh.i([{
                value: eh.i.UNCOMMON,
                weight: 1
              }, {
                value: eh.i.RARE,
                weight: 2
              }, {
                value: eh.i.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new jh.i([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function hb(hh, bh, Bh) {
          return (0, Nh.$)(hh, [{
            prefab: uh,
            frequency: Bh
          }, ...Nh.c.map((hh => ({
            prefab: hh,
            frequency: bh
          })))])
        }
        class bb extends qh {
          constructor(hh, bh, Bh, kh, Oh, vh) {
            super(hh, bh, Bh, `${kh}DustFlats`, Oh, vh, hb(xh.h.MEDIUM, 1.25, Mh)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = Wh.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Vh.l([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${kh}DustFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(hh, bh) {
            return -2 + this.height.getOctaves(hh, bh)
          }
          soilTop(hh, bh, Bh) {
            const xh = this.noise.patch(hh, Bh);
            if (xh > .45) return this.ids.Gravel;
            if (xh < -.55) return this.ids.Sand;
            const Vh = this.noise.fine(hh, Bh);
            return Vh > .3 ? this.ids["Messy Dirt"] : Vh < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class Bb extends qh {
          constructor(hh, bh, Bh, xh, kh, Oh) {
            super(hh, bh, Bh, `${xh}ScorchedMesa`, kh, Oh), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = Wh.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new Vh.l([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${xh}ScorchedMesaHeight`);
            const vh = this.ids;
            this.bandPalette = [vh["Orange Baked Clay"], vh["Baked Clay"], vh["Orange Baked Clay"], vh["Brown Baked Clay"], vh["Red Baked Clay"], vh["Orange Baked Clay"], vh["Yellow Baked Clay"], vh["Baked Clay"], vh["Light Gray Baked Clay"], vh["Red Baked Clay"], vh["White Baked Clay"], vh["Brown Baked Clay"]]
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(hh, bh) {
            const Bh = this.height.getOctaves(hh, bh) + 8;
            if (Bh <= 6) return .6 * Bh;
            const xh = (Bh - 6) / 9,
              Vh = Math.floor(xh);
            return 3.6 + 9 * (Vh + ch((xh - Vh - .7) / .3)) * 1.5
          }
          soilTop(hh, bh, Bh) {
            return bh >= 12 ? this.ids["Red Sand"] : this.noise.fine(hh, Bh) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(hh, bh, Bh, xh) {
            return bh >= xh - 1 ? this.ids["Red Sand"] : this.getStrataBlock(hh, bh, Bh, xh) || this.lowsoilBlockType
          }
          getStrataBlock(hh, bh, Bh, xh) {
            if (bh < -8) return 0;
            const Vh = this.noise.patch(.25 * hh, .25 * Bh),
              kh = Math.floor((bh + 4 * Vh) / 3);
            return function(hh, bh, Bh, xh, Vh, kh, Oh) {
              const Rh = 1541459225 ^ xh;
              return Vh > .15 && bh >= Oh - 16 && vh(kh, 1, Rh) < .25 && Zh(hh, bh, Bh, Rh) < .06
            }(hh, bh, Bh, this.noise.salt, Vh, kh, xh) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(vh(kh, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(hh, bh, Bh) {
            return this.ids["Red Sand"]
          }
        }
        class xb extends qh {
          constructor(hh, bh, Bh, xh, kh, Oh) {
            super(hh, bh, Bh, `${xh}ShatteredHighlands`, kh, Oh), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = Wh.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new Vh.l([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${xh}HighlandsRidge1`), this.ridge2 = new Vh.l([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${xh}HighlandsRidge2`), this.bumps = new Vh.l([{
              amplitude: 6,
              frequency: .02
            }], `${xh}HighlandsBumps`)
          }
          heightNoises() {
            return [this.ridge1, this.ridge2, this.bumps]
          }
          getGroundHeight(hh, bh) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(hh, bh)) - Math.abs(this.ridge2.getOctaves(hh, bh))) - 25 + this.bumps.getOctaves(hh, bh)
          }
          soilTop(hh, bh, Bh) {
            const xh = this.noise.fine(hh, Bh);
            return bh > 58 ? xh > .35 ? this.ids.Gravel : xh < -.4 ? this.ids.Andesite : this.ids.Stone : bh > 36 ? xh > .25 ? this.ids.Gravel : xh < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : xh > .3 ? this.ids["Messy Dirt"] : xh < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(hh, bh, Bh, xh) {
            const Vh = this.peakSeam(hh, bh, Bh);
            return 0 !== Vh ? Vh : bh > 50 ? this.ids.Stone : bh > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(hh, bh, Bh, xh) {
            return this.peakSeam(hh, bh, Bh)
          }
          peakSeam(hh, bh, Bh) {
            const xh = function(hh, bh, Bh, xh) {
              if (bh <= 40 || bh % 3 !== 0) return null;
              const Vh = 2600822924 ^ xh,
                kh = vh(bh, 0, Vh),
                Oh = kh < .4 ? "Coal Ore" : kh < .7 ? "Iron Ore" : null;
              return null === Oh || Zh(hh >> 2, bh, Bh >> 2, Vh) >= .25 ? null : Zh(hh, bh, Bh, Vh) < .65 ? Oh : null
            }(hh, bh, Bh, this.noise.salt);
            return xh ? this.ids[xh] : 0
          }
        }
        class Vb extends qh {
          constructor(hh, bh, Bh, kh, Oh, vh) {
            super(hh, bh, Bh, `${kh}RuinFields`, Oh, vh, hb(xh.h.HIGH, 2.25, Eh)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = Wh.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new Vh.l([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${kh}RuinFieldsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(hh, bh) {
            return -3 + this.height.getOctaves(hh, bh)
          }
          soilTop(hh, bh, Bh) {
            const xh = vh(hh, Bh, 461845907 ^ this.noise.salt);
            return xh < .05 ? this.ids["Mossy Messy Stone"] : xh < .08 ? this.ids["Messy Stone"] : xh < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(hh, Bh) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class kb extends qh {
          constructor(hh, bh, Bh, xh, kh, Oh) {
            super(hh, bh, Bh, `${xh}SaltFlats`, kh, Oh), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = Wh.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new Vh.l([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${xh}SaltFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(hh, bh) {
            return -8 + this.height.getOctaves(hh, bh)
          }
          soilTop(hh, bh, Bh) {
            const xh = this.noise.patch(hh, Bh);
            return xh > .5 ? this.ids.Sand : xh < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(hh, bh, Bh, xh) {
            return bh >= xh - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(hh, bh, Bh, xh) {
            return this.noise.sinkholes.wallBlock(hh, bh, Bh, xh)
          }
        }
        class Ob extends qh {
          constructor(hh, bh, Bh, xh, kh, Oh) {
            super(hh, bh, Bh, `${xh}SurvivorGrove`, kh, Oh), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = Wh.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new Vh.l([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${xh}SurvivorGroveHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(hh, bh) {
            return -3 + this.height.getOctaves(hh, bh)
          }
          soilTop(hh, bh, Bh) {
            return this.noise.fine(hh, Bh) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(hh, bh, Bh) {
            return this.ids.Dirt
          }
        }
        const vb = {
          buildBiomes: function(hh) {
            let {
              KW: bh,
              blockMetadata: Bh,
              worldGenerator: xh,
              seed: Vh,
              biomeOpts: Oh,
              biomeAt: vh
            } = hh;
            const Zh = [bh, Bh, xh, Vh, Oh, new Dh(Vh, Bh, vh)],
              nh = {
                dustFlats: new bb(...Zh),
                scorchedMesa: new Bb(...Zh),
                shatteredHighlands: new xb(...Zh),
                ruinFields: new Vb(...Zh),
                saltFlats: new kb(...Zh),
                survivorGrove: new Ob(...Zh)
              },
              oh = (0, kh.j)(Bh);
            return Object.keys(Rh).map((hh => ({
              biome: nh[hh],
              frequency: Rh[hh],
              altBiome: null,
              ...oh
            })))
          }
        }
      },
      384: (hh, bh, Bh) => {
        Bh.d(bh, {
          b: () => xh
        });
        class xh {
          constructor(hh, bh) {
            this.keyToValueTable = hh, this.valueToKeyTable = void 0;
            const Bh = {};
            for (const xh in this.keyToValueTable) {
              const hh = this.keyToValueTable[xh];
              if (void 0 !== Bh[hh]) throw new Error(`Duplicate value found in bi-directional table: ${String(hh)}`);
              Bh[hh] = "string" === bh ? xh : Number(xh)
            }
            this.valueToKeyTable = Bh
          }
          get(hh) {
            return this.keyToValueTable[hh]
          }
          entries() {
            return Object.keys(this.keyToValueTable).map((hh => {
              const bh = this.keyToValueTable[hh];
              return [this.valueToKeyTable[bh], bh]
            }))
          }
          reverseGet(hh) {
            return this.valueToKeyTable[hh]
          }
        }
      },
      66935: (hh, bh, Bh) => {
        Bh.d(bh, {
          d: () => Vh
        });
        var xh = Bh(66939);
        class Vh {
          constructor(hh, bh, Bh, Vh) {
            let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new xh.c,
              Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              vh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Zh = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = hh, this.startOffset = bh, this.dimensions = Bh, this.rleChunkStorage = Vh, this.blockData = kh, this.pasteOffset = Oh, this.lobbyCode = vh, this.disjoint = Zh
          }
          getRLEChunk(hh, bh, Bh) {
            return this.rleChunkStorage.get(hh, bh, Bh)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const hh = [0, 0, 0];
            for (const {
                x: bh,
                y: Bh,
                z: xh
              }
              of this.rleChunkStorage) hh[0] = bh, hh[1] = Bh, hh[2] = xh, yield hh
          }
        }
      },
      66939: (hh, bh, Bh) => {
        Bh.d(bh, {
          c: () => xh
        });
        class xh {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(hh, bh, Bh, xh) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const Vh = 1023 & hh | (1023 & bh) << 10 | (1023 & Bh) << 20;
            let kh = xh;
            if (Zh(hh) && Zh(bh) && Zh(Bh) || (kh = new Rh(hh, bh, Bh, xh), this.hasBoxes = !0), Math.abs(hh) < 512 && Math.abs(bh) < 512 && Math.abs(Bh) < 512) {
              const hh = this.unbox(this.zeroStorage.get(Vh));
              return this.zeroStorage.has(Vh) || this.itemCount++, this.zeroStorage.set(Vh, kh), hh
            }
            const Oh = hh >> 10 & 1023 | (bh >> 10 & 1023) << 10 | (Bh >> 10 & 1023) << 20;
            let vh = this.storage.get(Oh);
            vh || (vh = new Map, this.storage.set(Oh, vh));
            const nh = this.unbox(vh.get(Vh));
            return vh.has(Vh) || this.itemCount++, vh.set(Vh, kh), nh
          }
          get(hh, bh, Bh) {
            var xh;
            const Vh = 1023 & hh | (1023 & bh) << 10 | (1023 & Bh) << 20;
            if (Math.abs(hh) < 512 && Math.abs(bh) < 512 && Math.abs(Bh) < 512) return this.unbox(this.zeroStorage.get(Vh));
            const kh = hh >> 10 & 1023 | (bh >> 10 & 1023) << 10 | (Bh >> 10 & 1023) << 20;
            return this.unbox(null === (xh = this.storage.get(kh)) || void 0 === xh ? void 0 : xh.get(Vh))
          }
          remove(hh, bh, Bh) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const xh = 1023 & hh | (1023 & bh) << 10 | (1023 & Bh) << 20;
            if (Math.abs(hh) < 512 && Math.abs(bh) < 512 && Math.abs(Bh) < 512) return void(this.zeroStorage.delete(xh) && this.itemCount--);
            const Vh = hh >> 10 & 1023 | (bh >> 10 & 1023) << 10 | (Bh >> 10 & 1023) << 20,
              kh = this.storage.get(Vh);
            kh && kh.delete(xh) && this.itemCount--
          }
          removeBy(hh) {
            for (const {
                x: bh,
                y: Bh,
                z: xh,
                val: Vh
              }
              of this.iterate(!0)) {
              hh(bh, Bh, xh, Vh) && this.remove(bh, Bh, xh)
            }
          }
          unbox(hh) {
            return this.hasBoxes && oh(hh) ? hh.val : hh
          }* iterate(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Th;
            const Bh = this.mutationCount;
            for (const xh of bh(this.zeroStorage)) {
              if (!this.zeroStorage.has(xh)) continue;
              const bh = this.zeroStorage.get(xh);
              if (this.hasBoxes && oh(bh) ? yield {
                  x: bh.x,
                  y: bh.y,
                  z: bh.z,
                  val: bh.val
                } : yield {
                  x: Vh(xh),
                  y: kh(xh),
                  z: Oh(xh),
                  val: bh
                }, !hh && Bh !== this.mutationCount) throw new Hh
            }
            for (const xh of bh(this.storage)) {
              const Vh = this.storage.get(xh);
              if (Vh)
                for (const kh of bh(Vh)) {
                  if (!Vh.has(kh)) continue;
                  const bh = Vh.get(kh);
                  if (this.hasBoxes && oh(bh) ? yield {
                      x: bh.x,
                      y: bh.y,
                      z: bh.z,
                      val: bh.val
                    } : yield {
                      x: vh(xh, kh, 0),
                      y: vh(xh, kh, 10),
                      z: vh(xh, kh, 20),
                      val: bh
                    }, !hh && Bh !== this.mutationCount) throw new Hh
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, Wh)
          }
          forEachUnordered(hh) {
            this.zeroStorage.forEach(((bh, Bh) => {
              this.hasBoxes && oh(bh) ? hh(bh.x, bh.y, bh.z, bh.val) : hh(Vh(Bh), kh(Bh), Oh(Bh), bh)
            })), this.storage.forEach(((bh, Bh) => {
              bh.forEach(((bh, xh) => {
                this.hasBoxes && oh(bh) ? hh(bh.x, bh.y, bh.z, bh.val) : hh(vh(Bh, xh, 0), vh(Bh, xh, 10), vh(Bh, xh, 20), bh)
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
            let hh = 0;
            for (const bh of this.storage.values()) hh += bh.size;
            return hh += this.zeroStorage.size, hh
          }
        }

        function Vh(hh) {
          return hh << 22 >> 22
        }

        function kh(hh) {
          return hh << 12 >> 22
        }

        function Oh(hh) {
          return hh << 2 >> 22
        }

        function vh(hh, bh, Bh) {
          return ((hh >> Bh & 1023) << 10 | bh >> Bh & 1023) << 12 >> 12
        }

        function Zh(hh) {
          return hh << 12 >> 12 === hh && (0 !== hh || 1 / hh > 0)
        }
        class Rh {
          constructor(hh, bh, Bh, xh) {
            this.x = hh, this.y = bh, this.z = Bh, this.val = xh, nh.add(this)
          }
        }
        const nh = new WeakSet;

        function oh(hh) {
          return "object" === typeof hh && null !== hh && nh.has(hh)
        }

        function Wh(hh) {
          return hh.keys()
        }

        function Th(hh) {
          return Array.from(hh.keys()).sort(((hh, bh) => hh - bh))
        }
        class Hh extends Error {
          constructor() {
            super(`${xh.name} has been mutated during iteration`)
          }
        }
      },
      66907: (hh, bh, Bh) => {
        Bh.d(bh, {
          b: () => xh,
          f: () => Oh
        });
        class xh {
          constructor(hh, bh, Bh) {
            var xh;
            this.name = hh, this.max = bh, this.mD = Bh, this.head = new vh(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const Vh = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), Bh);
            null === (xh = Vh.unref) || void 0 === xh || xh.call(Vh)
          }
          setMax(hh) {
            for (this.max = hh; this.size > hh;) this.drop(this.head.prev)
          }
          partition() {
            return new Vh(this)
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
          recordLookup(hh) {
            if (void 0 !== hh) return this.hits++, hh.epoch = this.epoch, this.head.next !== hh && (Zh(hh), this.linkFirst(hh)), hh.value;
            this.misses++
          }
          add(hh) {
            this.dropIdleEntriesIfDue(Date.now()), hh.epoch = this.epoch, this.linkFirst(hh), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(hh, bh) {
            Zh(hh), this.size--, this.add(bh)
          }
          dropIdleEntriesIfDue(hh) {
            hh - this.epochStartMs >= this.mD && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = hh)
          }
          dropEntriesIdleSince(hh) {
            for (; this.size > 0 && this.head.prev.epoch < hh;) this.drop(this.head.prev)
          }
          drop(hh) {
            Zh(hh), hh.entries.delete(hh.key), this.size--
          }
          linkFirst(hh) {
            const bh = this.head.next;
            hh.prev = this.head, hh.next = bh, bh.prev = hh, this.head.next = hh
          }
        }
        class Vh {
          constructor(hh) {
            this.partitioner = hh, this.entries = new Map
          }
          get(hh, bh) {
            return this.partitioner.recordLookup(this.entries.get(Oh(hh, bh)))
          }
          set(hh, bh, Bh) {
            const xh = Oh(hh, bh),
              Vh = new vh(xh, Bh, this.entries),
              kh = this.entries.get(xh);
            this.entries.set(xh, Vh), void 0 === kh ? this.partitioner.add(Vh) : this.partitioner.replace(kh, Vh)
          }
        }
        const kh = 2 ** 25;

        function Oh(hh, bh) {
          return hh > -kh && hh < kh && bh > -kh && bh < kh ? hh * (2 * kh) + bh : `${hh}|${bh}`
        }
        class vh {
          constructor(hh, bh, Bh) {
            this.key = hh, this.value = bh, this.entries = Bh, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function Zh(hh) {
          hh.prev.next = hh.next, hh.next.prev = hh.prev
        }
      },
      66946: (hh, bh, Bh) => {
        function xh(hh) {
          const bh = atob(hh),
            Bh = new Uint8Array(bh.length);
          for (let xh = 0; xh < bh.length; xh++) Bh[xh] = bh.charCodeAt(xh);
          return Bh
        }
        Bh.d(bh, {
          c: () => xh
        })
      },
      66909: (hh, bh, Bh) => {
        Bh.d(bh, {
          b: () => Dh,
          c: () => Qh,
          d: () => dh,
          e: () => yh,
          g: () => Ph,
          i: () => Eh,
          j: () => Ih,
          l: () => qh,
          n: () => Mh,
          p: () => Ah,
          r: () => jh,
          t: () => Jh,
          w: () => Fh,
          y: () => Sh,
          z: () => ch,
          A: () => eh,
          C: () => Nh,
          E: () => zh,
          H: () => ah,
          J: () => rh,
          N: () => Uh,
          R: () => Gh,
          V: () => sh,
          Y: () => gh,
          $: () => ph
        });
        var xh = Bh(66848),
          Vh = Bh(419),
          kh = Bh(66918),
          Oh = Bh(66926),
          vh = Bh(66935),
          Zh = Bh(66939),
          Rh = Bh(66946);

        function nh(hh, bh, Bh) {
          const xh = new Zh.c;
          for (const kh of Bh) {
            const hh = xh.get(kh.chunkX, kh.chunkY, kh.chunkZ);
            if (!(0, Vh.K)(hh)) throw new Error(`Duplicate chunk at ${kh.chunkX}, ${kh.chunkY}, ${kh.chunkZ}`);
            xh.set(kh.chunkX, kh.chunkY, kh.chunkZ, kh.rle)
          }
          return new vh.d(hh, {
            x: 0,
            y: 0,
            z: 0
          }, bh, xh)
        }
        const oh = {
          treeJungleLarge1: nh("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          treeJungleLarge2: nh("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          treeMapleLarge1: nh("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          treeMapleLarge2: nh("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHjDwUAAdIBAeMPCwAB0gEBAATSAQEAAQkHAALSAQEAAdIBAQAB0gEB4w8JAALSAQIAAtIBAwAC0gEDAALSAQIABdIBCQAB0gEIAALSAQQAAtIBAwAB0gELAAHSAQIAAQkEAAHSAQEAAdIBAwAC0gECAATSAQwAAtIBAgAB0gEBAALSAQUAAdIBEAAE0gEBAALSARoACdIBFQAD0gEDAAPSARgAAtIBAQAE0gEaAATSARwAA9IBAgAB0gEdAAHSAQHjDwHSAR4AAdIBnwMAAQkdAALSAQEAAdIBHQAB0gEBAAHSAQIAAQk7AAIJBgAB0gEVAAMJBgABCQIAAdIBAQAB0gEQAAHSAQEAAdIBAQkB0gELAALSAQEAAdIBCQAB4w8BAALSAQHjDwsAAdIBAgAB0gEOAAHjDwHSAQgAAtIBBAAB0gEBAALSAQ4AAdIBBQAB0gEFAAHSAQEAAdIBAQAC0gEBAAHSAQwAAgkEAAHSAQkAAtIBCwAB0gEBAALSAR0AAdIBAQAB0gEBAALSAQIAAdIBGwAB0gEaAAPSAQLjDwEAAdIBAQAB0gEXAAPSAQEABNIBGQAF0gECAAHSARgAAtIBHwAB0gEDAAHSAR8AAdIBIAABCb8CAAEJHQADCR0AAQkCAAEJHAAB0gECAAIJGwAB0gEgAAEJCAAB0gEWAAEJBwAC0gETAAEJCAAB0gEBCQYAAtIBCQAB4w8B0gECAAEJBwAB0gEEAAHSAQEAAeMPAdIBAeMPCwAC0gECAAHSAQcAAtIBAgAD0gECAAHSAQsAAtIBAQAB0gEGAAHSAQEAAtIBAgAC0gEBAALSAQkAAdIBAQAB0gEDAAIJDQAB0gEQAAEJAgAB0gEBAAHSARcAAdIBBQAB0gEBAAHSARcAA9IBAwAC0gEWAAXSAQMAAtIBFgAB0gEBAAHSAQQAAdIBGQAB0gEBAALSAQEAAtIBGQAG0gEaAAHSAQEAAeMPAdIBHQAC0gFCAAMJHQADCR4AAQkfAAEJHwABCR8AAQkfAAEJHwABCR8AAgkdAAMJHQADCR0AAwkeAAIJHgACCR4AAgkeAAEJBwAB0gEXAAEJBAAB0gEBAALSARwABdIBDQAC0gEDCQUAAdIBBAAC0gEEAAHSAQoAA9IBAQkB0gEEAALSAQMAAtIBBAAD0gEKAALSAQEAAdIBAwACCQQAAtIBAQAB0gECAALSAQoAAdIBAQAB0gEBAAHSARAAAdIBFAAC0gEeAALSAQMAAdIBEgAB0gEDAAHSAQQAAtIBAQAB0gETAAPSAQcAAdIBFgAB0gECAALSAR4AAeMPA9IBGwAF0gEcAAPSAR0AAdIBQgACCR4AAgkeAAIJHgACCR4AAgkeAAIJHgACCR4AAgkeAAIJHgACCR4AAQkfAAEJHwABCR8AAgkeAAMJHQABCQUAAdIBGQABCQQAAdIBAQAC0gEXAAEJBAAC0gEBAAHSAQ8AAdIBBwACCQUAAtIBDgAD0gEBCQEAAdIBAgADCQHSAQQAAdIBDwAB0gEBAALSAQEAAdIBAgACCQHSARYAA9IBAQAB0gEbAAHSAQsABNIBHQAC0gETAAHSAQoAAdIBFAAB0gEEAAHSAR0AAeMPA9IBAQAB0gECAAHSARUAAdIBAQAE0gEaAAHSAQIAA9IBHQAB4w9iAAIJHgABCR8AAQmeAQABCR8AAQlZAALSAR8AAdIBHgAD0gEdAALSAQYAAQkjAALSAR4AAtIBHwAC0gEOAAPSAQ4AAdIBDwAC0gEB4w8DAAEJCAAC0gEPAAHjDwEAAdIBAwABCQMAAQkEAAHSAQ8AAdIBAQAC0gEFAAEJAQAB0gEBAAHSARQAAdIBCAAD0gECAAHSARMAAdIBBwAD0gEBAALSARIAAdIBBQAC0gECAAPSARYAAdIBAgAB0gEBAAHSAQEAAtIBAQAB0gEUAATSAQIAA9IBAQAB0gEVAATSAQIAA9IBFgAB0gEB4w8C0gEfAAHSAeACAAEJHgABCTkAAdIBAgAB0gEcAALSAQIAAdIBHAAE0gEdAALSASUAAQkEAAHSAUAAAtIBDwAB0gEBAAHSAQkAAdIBAgAB0gEQAAHSAQEAAdIBGwAB0gEB4w8B0gECAAIJBAABCRUABNIBBAABCQEAA9IBFQAC0gEFAAXSARUAAdIBBQAC0gEBAAHSAQEAA9IBEQAB0gEEAAHSAQIAA9IBAgAC0gEQAAPSAQMAAdIBAQAD0gECAAPSARIAAdIBAQAD0gEBAAHSAQIAAdIBAQAB0gEXAALSAQEAAtIBAQAB0gEYAAHSAQEAAdIBAwAB4w/8AgABCRwAAgkCAAEJFwAB0gEgAALSAQEAAdIBGwAC0gEgAAHSAQEAAdIBHAAC0gEBAAHSAR0AA9IBBAACCSIAAQkCAAHjDxwAAdIBAQAC0gERAAHSAQoAAdIBAQAB4w8B0gENAAHSAQMAAdIBDAAB0gEPAAPSAQEAAQkEAAHSAQEAAQkUAAHSAQMJBAACCQEAAdIBFQAB0gEBCQUAAQkBAAHSAQHjDwQAAdIBEAAB0gECAALSAQIAAdIBAQAE0gECAAHSAQ0AA9IBAQAD0gEBAAHSAQEAAtIBAQAC0gEB4w8BAAHSAQHjDwHSAQwAAdIBAQAB0gEBAAPSAQEAAdIBAQAG0gEBAAHSAREAAtIBAQAB0gEFAALSAQMAAdIBFQAC0gEFAALSAR8AAdIBmwMAAgkWAAHSAQEAAgkFAAHSAQEAAdIBEwAD0gEGAAHSAQEAAdIBFgAC0gECAAHSAQIAAdIBFwAD0gECAAHSARwABNIBHQAD0gEEAAEJBAAB0gEZAAEJAQAECRYAA9IBBgAB0gEBAAHSARAAAdIBAQkDAAHSAQUAAdIBAQAB0gEBAALSAQ8AAdIBAQAB4w8MAAHjDwHSAREAAQkFAAHSAQEJIAAB0gESAAHSAQIAAQkB0gEEAAEJAgAE0gEPAAHSAQEABNIBAQAB0gECAALSAQEAAtIBAQAB0gECAAHSAQwABdIBAeMPA9IBAeMPAtIBAQAC0gECAALSAQ4AAdIBAQAD0gECAAHSAQIAAeMPAtIBAeMPAgAB0gESAALSAQMAAeMPAwAB0gEBAAHSAQEAAdIBGQAB0gG3AwAD0gEIAAHSARMAAdIBAgAB0gEFAAHSAQIJFQAD0gEEAATSARUABNIBAwAB4w8C0gEWAAHSAQEAA9IBAwAB0gEaAALSAUEAAdIBAgkCAAEJAwAB0gEVAAIJCAAB0gEBAAHSARAAAdIBAQkBAAHSAQcAA9IBEwAB0gEGAAHSAQMAAdIBAeMPAQAB0gELAAPSAQMAAQkFAALSAQQAAdIBDwAB0gEBAAHSAQEAAQkIAAHjDw8AAdIBAgAC0gEBCQLSAQIAAtIBAQAB4w8CAAPSAQ8ABtIBAwAD0gECAAPSAQ4AAdIBAQAD0gEB4w8B0gEDAAPSAQIAAtIBAQAB0gENAAPSAQMAAdIBAQAC0gEBAALSAQEABdIBDgAB0gEEAAHSAQgAAdIBHAAB0gEBAAHSAbwDAAHSAQMAAdIBEwAE0gEDAAHjDwHSAQEJAtIBEwAB0gEDAAHSAQQAA9IBFgAB0gEBAAHSAQUAA9IBFQAB4w8BAAHSAQHjDwHSAQEAAdIBAQAB0gEB4w8YAALSAUMAAQkCAAEJBAAB0gESAAMJAgABCQUAAdIBAQAB0gEPAAHSAQIAAdIBAQkJAAPSAQ0AAeMPAQAF0gEGAALSAQIAAtIBDQAC0gEBAALSAQEAAeMPBAAD0gEDAAHSAQ8AAdIBAQkB0gECAAEJBAAC0gEB4w8BAAHSAQ8AAtIBAQAC0gECAAHSAQQAA9IBAQAB0gEOAALSAQHjDwLSAQEAA9IBAQAE0gEBAAPSAQEAAdIBDAAK0gEBAALSAQEAAdIBEgAF0gEGAALSAQEAAdIBAQAC0gEPAAHSAQEAAdIBBwAB0gEBAAXSARsAAdIBtwMAAdIBBgAB0gECAAHSARQAAdIBBgAC0gEB4w8B0gEVAAHSAQHjDwEAAeMPAdIBAwAE0gEWAAHSAQIAAdIBAgAC0gEXAAPSAQMAAtIBGgAB0gEoAAHSARoAAQkEAAHSAQEAAdIBEgABCQUAAQkDAAEJA9IBEQAC0gEBAAHSAQYABdIBAQAB0gENAAHSAQEABdIBBQAD0gECAAHSAQwAAdIBBAAB0gECAAHSAQQAAdIBAgAB0gECAAHSAQ0AAdIBBQABCQUAAdIBAQAB0gEPAALSAQHjDwHSAQIABNIBAQAC0gEBAAHSAQEAAdIBDwAG0gEBAALSAQMABNIBAQAC0gEOAAHSAQEAAdIBAwAC0gEEAAHSAQIAA9IBDwAC0gEBAAHjDwHSAQUAAdIBAQAB0gEBAALSARMAAtIBBwAB4w8B0gHeAwAC0gEfAALSARgAAdIBAgAB4w8CAAHSARYAAdIBAQAB0gEB4w8CAAPSAQEAAdIBFgAC0gEEAAHSAUMAAtIBHwAB0gEZAAEJAgAF0gESAALSAQgAA9IBAQAB0gERAALSAQkAAtIBEwAB0gELAAHjDw8AAtIBBAAB0gEHAAHSAREAAdIBAQAB0gEKAAHSAQIAAdIBDgAD0gEBAAHSAQIAAtIBAgAB0gEDAAHSARAACNIBBwAB0gEVAAHSAQEAAtIBBQAB0gEBAAHSAR0AAdIB4AMAAdIBHAAD0gE9AAPSARgAAtIBBAAB0gFhAAHSARsAAQkCAAXSARMAAdIBBwAB0gEBAAHjDwEAAdIBEwAB0gEBAAHSAQcABNIBEwAB0gEB4w8B0gEIAAHSARQAAtIBGwAB0gEBAALSARoAAtIBBAAB0gEHAAHSARAAAdIBAQAB0gEDAAHSAQHjDwLSAQUAAdIBEAAB0gEBAAHSAQMAA9IBwwQAAdIBIAAB0gGAAQAC0gEbAAEJAgAB0gEB4w8B0gEYAAIJAwAB4w8BAALSARMAAdIBAgAC0gEGAAHSARMAAtIBAQAC0gEbAALSAQEAAeMPAdIBHAAB0gECAAHSARkAAdIBBQAB0gECAAHSARUAA9IBAgAB0gEBAAHSARgAAdIBAQAB0gHrBQAB0gEeAALSARgAAQkbAAHSAQEAAtIBAQAB0gEcAAHSAQEAAtIBAQAB0gEYAAPSAQEAAdIBHQAB0gECAAHjDwHSARwAAdIBAgAB0gEBAAHSAR0AAdIBHwAB0gGdBgABCRwAAdIBAQABCQHSAQHjDwEAAdIBGQAC0gEBAAPSARoAAtIBAgAC0gEaAAHjDwEAAdIBAwAB0gEbAALSAQEAAdIBHwAC0gEcAAHSAZsGAALSAR4AAdIBAQAB0gEBCQEAAtIBGwAB0gECAAHSAQEAAtIBGAAC0gECAAPSARoABNIBAQAC0gEYAAXSAR0AAdIBAQAB0gEBAAHSARwAAtIBmwYAAdIBHQAE0gEBCQHjDxoABtIBHQAB0gEEAAHSARkABNIBAQAB0gEBAAHSARgAAdIBAeMPAgAC0gEdAAPSAR4AAtIB/AUAAdIBHgAD0gEbAAHSAQEAAtIBAQAB0gEaAAHSAQEAAdIBAQAC0gEBAAHSARoAAeMPAQAB0gECAALSARkAAdIBAQAB0gEiAALSAR0AAtIB7gEA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          treePalmLarge1: nh("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: nh("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: nh("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: nh("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: nh("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("1AQAAv8MHwAB/wz3AQAC/wwdAAH/DALgDAMAAf8MGQAB/wwCAAH/DAIAAf8MHwAB/wwfAAH/DOMDAAH/DB8AAf8MHwAB/wweAAL/DB4AAeAMAf8MHAAD/wwB3QwcAAH/DALdDHYAAf8MHwAB/wwfAAH/DB8AAuAMHwAB4AweAAH/DAHgDAkAAf8MFQAB/wwJAAL/DBoAAf8MAwAB/wz6AwAB/wwfAAH/DB8AAv8MAQAB4AwCAAH/DBkAAv8MA+AMGwAC/wwBAAHgDAH/DBwABf8MHQAB/wwB4AwXAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHgAC/wwFAAH/DBgAAv8MBQAB/wwXAALgDAYAAf8MAgAB4AwB/wwTAAH/DAEAAf8MBQAB/wwBAAH/DAHgDBoAAf8MAeAMAf8MAQAB/wwBAAH/DJsEAAH/DAMAAf8MGgAB4AwB/wwB4AwC/wwBAAHgDBoAA+AMAf8MAeAMAd0MGQAB4AwB/wwB4AwC/wwB3QwaAAHgDAT/DBwAA/8MAd0MHAAD/ww/AAH/DB8AAf8MHwAB/wwfAAH/DBYAAf8MCAAB/wwWAAHgDAMAAf8MBAAB/wwB4AwUAAPgDAH/DAEAAf8MBAAD/wwUAAHdDAH/DAIAAf8MAQAB4AwDAAH/DP8CAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwdAALgDAH/DBoAAf8MAQAE4AwBAAHgDBkAAv8MAuAMAf8MAQAB/wwZAAH/DAEAAv8MAeAMGwAB4AwCAAL/DBsAAf8MAQAD/wwbAAP/DKABAAHgDAUAAf8MEAAB/wwHAAH/DAHgDAUAAf8MEAAC4AwIAAH/DAQAAf8MEAAB/wwB3QwB/wwCAALgDAcAAeAMAf8MtwMAAf8MHwAB/wwfAAH/DB8AAf8MAgAB4AwcAAHgDAEAAeAMAgAB4AwbAAPgDAEAAf8MAgAC/wwWAAPgDAP/DAIAAd0MFAAB/wwBAAH/DALgDAL/DBkAAeAMAgAB4AwB/wwB4AwB/wwaAAH/DAEAAeAMAf8MAQAB/wwZAAT/DCAAAf8MJAAB/wwUAAH/DAoAAf8MFAAB/wwKAAH/DBQAAf8MBAAB/wwBAAHgDAMAAf8MEwAC/wwEAAH/DAIAAeAMAgAB/wwUAAHgDAQAAf8MBQAB/wwB4AwB/wwRAALgDAIAAeAMAQAB/wwDAAH/DAEAA+AMAf8M/gIAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DBoAAv8MAwAC/wwWAAPgDAL/DAIAA/8MFQAE4AwB/wwEAAL/DBEAAf8MAeAMAf8MBOAMAv8MFwAB/wwBAAHgDAX/DBgABv8MAQAC/wwYAAP/DAEAAeAMAf8MHQAB/wwB4AwB/wwdAAHgDCMAAf8MHwAB/wweAAHgDAH/DB8AAuAMHwAB/wwBAALgDAH/DBIAAeAMAgAB4AwEAAH/DAXgDAH/DP4DAAH/DB8AAeAMAf8MHQAD/wwWAAHgDAYAAf8MAeAMAd0MEwAB/wwE4AwGAAHdDAwAAf8MBwAE4AwUAAH/DAcAA+AMAQAB/wwTAAH/DAYAAf8MAeAMAwAB/wwTAAH/DAgAAv8MEgAC4AwBAAH/DAgAAv8MAeAMFAAC4AwGAAL/DBIAAf8MAQAC/wwB3QwC/wwPAAH/DA8AAf8MDwAB/wwOAAH/DAsAAuAMAwAB/wwXAAH/DAUAAf8MAQAB/wwXAAH/DAIAA/8MA+AMFAAB4AwD/wwCAAP/DATgDP4DAAH/DAHgDAH/DB0AA+AMHQAB/wwB4AwB/wwcAAH/DAHgDAP/DBUAAeAMBQAC/wwBAAH/DAHdDAQAAf8MDAAB/wwD4AwGAAH/DAgAAf8MCwAB/wwD4AwB/wwBAAHgDA0AAf8MDAAB/wwB4AwBAAH/DAHgDA4AAf8MAgAC4AwIAAHgDAEAAf8MDwAB/wwG4AwIAAL/DA8AAf8MAd0MAf8MAQAE4AwGAAH/DAHgDBIAAf8MAQAC/wwB4AwB/wwB4AwB/wwEAAH/DBMAAeAMAv8MAeAMAgAB/wwB3QwB/wwbAAH/DALgDAEAAv8MCAAB/wwB4AwVAAH/DAkAAf8MAuAMEwAB/wwJAAT/DBIAAf8MAQAC4AwD/wwDAAT/DL8CAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DAEAAeAMHQAE4AwB/wwcAAPgDAH/DBsAAf8MAuAMAv8MGwAC4AwB/wwB4AwB/wwSAAHgDAgAAf8MAQAB/wwEAAH/DA4AA+AMCAAB/wwFAAH/DAsAAf8MAgAB/wwB4AwPAAH/DAIAA+AMBQAD/wwB4AwB/wwCAAH/DAgAAf8MBAAB/wwBAAfgDAIAB/8MBwAB/wwHAAL/DAfgDAH/DAYAAeAMEAAB/wwBAAHdDAHgDAH/DALgDAEAAf8MBQAC/wwRAAH/DAEAAd0MAv8MAgAB/wwFAAH/DBUAAf8MAd0MA/8MDAAC4AwdAAHgDAP/DBoAB/8MEgAC4AwBAAP/DAIABv8MogMAAf8MHwAB/wwfAAH/DB4AAeAMAf8MHAAC4AwBAAH/DBsABOAMAf8MBgAB/wwUAAPgDAH/DAcAAf8MEwAC/wwB4AwBAAL/DAYAAf8MCwAB4AwKAAHgDALdDAYAAf8MBwAB/wwCAAPgDAcAA/8MBwAB4AwB/wwFAAH/DAEAAf8MAQAC/wwC4AwHAAH/DAgAA/8MBQAF/wwBAAH/DAHgDAcAAf8MAQAB/wwFAAH/DATgDAL/DALgDAX/DAHgDAEAAf8MBgAB/wwIAAH/DAEAAeAMAQAB/wwF4AwD/wwBAAL/DAEAAf8MDgAB4AwBAAP/DAEAAf8MAuAMAgAB4AwBAAHgDAL/DAgAAf8MAeAMBwAB/wwBAALgDAL/DAHgDAP/DAQAAf8MFQAC/wwC3QwB4AwB/wwJAAPgDB0AAuAMA/8MEwAB4AwIAAX/DAkAAf8MBwAD4AwEAAj/DP0DAAH/DAIAAv8MBAAB/wwWAAH/DAIAAf8MAeAMBAAB/wwWAAH/DAEAAuAMAf8MBAAB/wwKAAH/DAsAAf8MA+AMAf8MBAAB4AwKAAH/DAsAAf8MAuAMA/8MAgAB/wwB4AwFAAH/DAQAAf8MCwAB/wwC4AwB/wwB3QwDAAH/DAEAAf8MBAAB/wwEAAH/DAMAAuAMCAAD/wwEAAH/DAUAAf8MBAAD/wwBAAPgDAQAAf8MAQAD/wwEAALgDAEAAeAMAf8MAgAB/wwCAAX/DAEAA+AMBQAB/wwB4AwBAAH/DAQAAd0MBP8MAeAMAv8MAQAB4AwF/wwBAALgDAH/DAUAAeAMAQAB/wwGAAHdDAH/DAEAAf8MAgAB/wwD4AwE/wwB4AwJAAL/DAHgDAcAAeAMAf8MAQAB4AwB/wwBAALgDAEAAv8MAQAB/wwLAAH/DAsAAuAMAf8MAeAMAf8MAeAMAwAC/wwDAALgDBAABP8MCQAE4AwUAAHgDAcAA+AMA/8MEwAC4AwFAAf/DBEABOAMAwAI/wyhAwAB/wwfAAH/DB8AAf8MHwAB/wwfAAL/DBgAAf8MBQAB4AwZAAH/DAIAAuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD4AwB3QwB4AwB3QwIAAH/DBAABOAMAQAB3QwJAAL/DAoAA/8MAeAMAQAB/wwC4AwB3QwCAAP/DAMAAeAMAgAB/wyLBAAB/wwWAAH/DAgAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAEAAeAMAv8MBAAB/wwWAAH/DAHgDAH/DAEAAv8MAwAB/wwMAAHgDAH/DAkAAf8MAuAMAf8MAeAMAv8MAQAB/wwMAALgDAL/DAIAAf8MBQAB/wwB4AwB/wwBAAHgDAP/DAIAA+AMBAAB4AwBAALgDAH/DAMAA+AMBQAB4AwDAAH/DAEAAf8MAQAK4AwB/wwDAAH/DAEAAeAMAQAB/wwKAAH/DAIAAf8MCOAMAgAG/wwCAAH/DAoAAf8MAQAC/wwCAAbgDAMABf8MBQAB/wwHAAH/DAYABOAMAwAF/wwFAAH/DAoAAf8MAgAE4AwB3QwDAAX/DAEAAf8MAwAB/wwJAAH/DAHgDAIAA+AMAd0MBQAD/wwBAAHgDAQAAf8MBwAE4AwBAAPgDAHdDAQAAeAMAf8MBAAB4AwB/wwDAAH/DAUAAeAMA/8MAuAMAQAB/wwBAAH/DAQAAf8MBOAMAf8MAQAB4AwB/wyFBAAB/wwfAAH/DB8AAf8MAgAB/wwQAAH/DAIAAf8MAgAB/wwFAAH/DAIAAf8MEAAB/wwCAAH/DAIAAf8MAwAB4AwBAAH/DAIAAf8MAwAB/wwMAAH/DAIAAf8MAgAB/wwDAAH/DAQAAf8MAwAB/wwMAAH/DAIAAf8MAgAB/wwCAAL/DAQAAeAMAwAB/wwMAAH/DAIAAf8MAgAB/wwCAAL/DAHgDAQAAf8MAgAB/wwBAAHgDAQAA+AMBgAB/wwCAAH/DAMAAf8MCAAB/wwD4AwCAATgDAIAAf8MAwAB4AwBAALgDAwAAf8MAQAB4AwBAAbgDAQAA/8MAeAMAf8MAeAMDAAB/wwFAAPgDAQABf8MDgAB4AwFAATgDAMABf8MDQAB/wwCAALgDAIABeAMAgAH/wwNAAPgDAIAAuAMAt0MA+AMAQAD/wwBAALgDAwAAf8MA+AMAf8MAQAB3QwEAAPgDAEAAf8MAQAB/wwC4AwHAAPgDAP/DALgDAP/DAUAA+AMAQAF/wxxAAPgDB0AA+AMHQAD4AyPAwAB/wwfAAH/DB8AAf8MHwAC/wwfAAH/DA4ABOAMDAAD/wwNAATgDAcAAv8MDgAB4AwDAAXgDAcAAf8MAeAMEgAE4AwEAAP/DBUABuAMAQAF/wwQAALgDAIABeAMAgAG/wwPAAPgDAEAAd0MBeAMAQAF/wwC4AwGAAH/DAcAAuAMBQAE4AwBAAP/DAPgDAYAAf8MBwAB4AwHAAPgDAEAAeAMA/8MAuAMBgAB/wwCAAH/DAHgDAH/DAEAAeAMA/8MBQAC/wwB4AwBAAP/DAHgDAL/DFEABeAMGgAG4AwaAAbgDBoABeAMGwAE4AwcAAPgDPYCAAH/DB8AAf8MHwAB/wwKAAPgDBIAA/8MBwAE4AwSAAP/DAYABuAMBgAC/wwJAAT/DAUABeAMBwAB/wwB4AwKAAP/DAUABuAMBgAB/wwJAAH/DAEAA/8MA+AMAQAI4AwBAAP/DAsAAf8MBAAN4AwD/wwLAAH/DAMAAf8MA+AMAf8MAt0MAeAMAd0MAuAMAQAB/wwBAAP/DALgDAH/DAgAAv8MBAAB4AwB/wwGAALgDAT/DATgDAgAAf8MAwAB4AwBAAP/DAUAA90MAf8MAeAMAv8MAuAMAf8MCgAB4AwCAAX/DAcAAv8MAgAC/wwB4AwUAAPgDBsABeAMGgAG4AwZAAfgDBkAB+AMGAAH4AwZAAbgDBoABeAMHAAD4AygAQAD4AwcAATgDBwABOAMNQAB/wwfAAH/DB8AAf8MHwAB/wwJAAHgDBIABP8MCAAD4AwQAAHgDAX/DAYABeAMEAAF/wwGAAXgDBAABv8MBQAE4AwHAAH/DAoABf8MBQAE4AwIAAH/DAkABf8MAeAMAQAK4AwQAAP/DAfgDAHdDAIABOAMDAAB/wwCAAL/DAIAAeAMAQAC4AwB3QwEAAHdDAbgDAEAAf8MBwAB/wwC4AwBAAH/DAQAAd0MBwAB3QwBAAH/DATgDAoAAeAMAf8MAQAB/wwBAAP/DAoAAf8MAuAMAv8MCAAB/wwB4AwB/wwBAAHgDAT/DAoABP8MAeAMEwAF4AwaAAbgDBkAB+AMGAAI4AwYAAfgDBgAB+AMGQAG4AwaAAXgDBwAA+AMgAEABOAMGwAF4AwaAAbgDA0AAf8MDAAF4AwOAAH/DAwABOAMDwAB/wwfAAH/DB4AA/8MAeAMHQAB/wwCAAH/DAwABOAMDAAB/wwCAALgDAP/DAgABOAMDwAB4AwF/wwGAAXgDAcAAf8MCAAF/wwHAAPgDAHdDAcAAf8MCAAG/wwGAAPgDAgAAf8MBQAB/wwCAAf/DAQAA+AMAd0MCAAB/wwFAAH/DAIAB/8MAwAD4AwKAAH/DAUAAf8MAgAB/wwBAAX/DAEAAuAMAd0MAeAMBAAE4AwDAAH/DAUAAf8MAuAMAv8MAeAMAQAC/wwB4AwCAAHdDAcABOAMAgAB/wwFAAH/DALgDAH/DAHgDAEAAf8MAQAC/wwLAATgDAEAAf8MBgAB3QwC/wwFAAP/DAoAAeAMAQAD/wwIAAL/DAHdDAIABP8MCAAB/wwBAAL/DBYABeAMGwAF4AwaAAbgDBkAB+AMGAAH4AwYAAfgDBkABuAMGgAG4AwbAAXgDBwABOAMHQAE4AweAATgDBsABeAMGgAG4AwKAAH/DA4ABuAMCwAB/wwNAAbgDAwAAf8MDgAE4AwNAAH/DA4AA+AMDgAB/wwfAAL/DAEAAf8MDgAD4AwLAAH/DATgDAH/DAUAAf8MBgAE4AwKAAL/DAHgDAL/DAHgDAT/DAEAAf8MBQAG4AwLAAHdDAHgDAj/DAYABOAMDwAH/wwGAAPgDAHdDBAAB/8MBgAC4AwRAAj/DAMAAeAMEwAB/wwB4AwH/wwCAAPgDA8AAf8MBAAH/wwCAAHdDAHgDBAAAf8MAeAMAQAB/wwBAAH/DAEABf8MCgAC4AwIAAL/DAHgDAEABP8MAQAB4AwNAAL/DAoAAeAMAd0MAwAC/wwMAAT/DA8ABP8MCAAC/wwYAAbgDBoABuAMGgAF4AwbAATgDBwAA+AMGgAE4AwcAAXgDBsABeAMGwAG4AwaAAfgDBoABuAMGwAG4AwbAAbgDBoABeAMGQAG4AwZAAbgDBEAAf8MCAAF4AwSAAH/DAgABOAMEwAB/wwJAAPgDAEAAeAMDQAB4AwCAAL/DAwAA+AMCwAB4AwC/wwC4AwB/wwLAAXgDAoAAd0MA/8MAuAMAv8MCQAF4AwMAAHdDAHgDAL/DAEAA/8MCAAE4AwOAAHdDAHgDAEAA/8MCQAC4AwFAAH/DAsAB/8MDQAB/wwLAALgDAb/DAIAAuAMCAAB/wwKAAHgDAj/DAEABOAMAwAB/wwDAAH/DAoAAf8MAQAB4AwBAAX/DAEAAd0MAuAMAf8MAwAB/wwDAAL/DAcAAf8MAQAB/wwBAAHgDAEABP8MAwAB3QwB/wwIAAH/DAHgDAgAAf8MAgAG/wwLAAH/DAEAAf8MDAAB/wwCAAHdDAL/DAwAAf8MHgAB/wwYAAfgDBoABeAMGwAE4AxZAAPgDBwABeAMGwAF4AwbAAbgDBoAB+AMGgAH4AwaAAbgDBwABOAMHAAE4AwaAAXgDBkABOAMHAAF4AwQAAH/DAQAAf8MBQAF4AwQAAH/DAQAAf8MBgAF4AwPAAH/DAQAAf8MBgAG4AwOAAH/DAEAAf8MAgAB/wwIAAXgDA0AAf8MBAAB/wwDAAH/DAUAA+AMBwAB/wwJAAHgDAL/DAMAAf8MBQAD4AwHAAH/DAgAAv8MAQAB4AwDAAH/DA8AAf8MCQAB/wwD4AwD/wwPAAH/DAkAAf8MAQAB4AwF/wwCAAPgDAgAAv8MCAAB/wwBAAH/DAHgDAX/DAIAAuAMAf8MAgAB/wwGAAH/DAkAAeAMAf8MAeAMBf8MAQAB4AwB/wwB4AwB/wwCAAL/DAMABP8MCAAH/wwCAAL/DAHgDAP/DAEAAf8MDwAB/wwBAAHdDAMAAf8MAgAB3QwE/wwJAAH/DBIAAv8MAd0MKQAB/wwVAAfgDBkABuAMGwAD4Ax5AAPgDB0ABOAMHAAF4AwbAAbgDBoABuAMGwAF4AwdAAPgDB8AAeAMOgAD4AwcAATgDBwABeAMGwAG4AwbAAbgDBAAAf8MCgAF4AwPAAH/DA0AA+AMEQAC/wwfAAL/DB4AAuAMAQAC/wwJAAH/DBAAAeAMAQAF/wwDAAPgDAEAAeAMAQAB/wwGAAH/DAgAAv8MAuAMA/8MAgAB/wwD4AwBAAHgDAP/DAUAAf8MCAAB/wwBAAH/DAHgDAP/DAIAA/8MAeAMBP8MAQAC/wwCAAL/DAkAAf8MAeAMAQAC/wwDAAHdDAH/DAHgDAEAAv8MAQAC/wwBAALgDAEAAf8MCwAB3QwB/wwGAAH/DAHdDAH/DAHdDAEAAv8MBgAB/wxUAAfgDBoABeAM2AEAA+AMHQAD4AwdAAXgDB0AA+AMHwAB4Ax6AAPgDB0ABOAMHAAF4AwWAAH/DAQABeAMFgAB/wwGAAPgDBEAAeAMAQAB/wwCAAH/DBoAAeAMAQAE/wwPAAH/DAoAAeAMAQAB/wwCAAH/DAQAAf8MCgAB/wwKAAHgDAEABf8MAwAB/wwEAAHgDAUAAf8MCwAE/wwFAAH/DAEABeAMAQAB/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          treeSpectralLarge2: nh("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }])
        };

        function Wh(hh, bh, Bh) {
          const xh = new Zh.c;
          for (const kh of Bh) {
            const hh = xh.get(kh.chunkX, kh.chunkY, kh.chunkZ);
            if (!(0, Vh.K)(hh)) throw new Error(`Duplicate chunk at ${kh.chunkX}, ${kh.chunkY}, ${kh.chunkZ}`);
            xh.set(kh.chunkX, kh.chunkY, kh.chunkZ, kh.rle)
          }
          return new vh.d(hh, {
            x: 0,
            y: 0,
            z: 0
          }, bh, xh)
        }
        const Th = {
          rockJungleLarge1: Wh("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          rockJungleLarge2: Wh("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          rockJungleLarge3: Wh("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("iwkAAWcdAAVnAgABZxMAAWcDAAtnEQAFZwEAA2cBAAVnEgADZwcAA2f5BQAIAhgAAaMPAQIBow8DAgKjDxgAAQ4Bow8BAAOjDxoAAQ4EAAEOGQABZwEOAWcDAAEOGAAFZwEAAWcBDgFnAQABZwMAAWcOAAFnAgAPZwwABWcBAANnAQAFZwEAA2cNAAVnAQAIZxMAA2cDAANn2AUADRwCAhEABwIFHAICAaMPEQANAgGjDxIAB6MPBQIBow8TAAEOBAABZwEABaMPFAABDgIABWcCAAFnBAABZw8AAWcBDgFnAQAPZwwABWcBAANnAQAKZwwABWcBAAhnAgADZw4AA2cCAAVnHAADZ7cFABAcAgIOAAcCCBwCAgGjDw4ACAIGHAICAaMPDwAHow8CAgMcAwIBow8BDhEAAZYBAQABZwIAAaMPBgIBow8BAAEOEwAEZwGjDwMCAqMPAQABZwEOAWcPAAFnAwADZwEAA6MPB2cMAAVnAgABZwEOAWcBAANnAQAFZwwABWcBAAVnBQADZw4AA2cCAAVnHAADZ7YFAAYcAQILHAECDQAHAgscAQINAAYCAQYBAgkcAQIBow8NAAajDwF+AQIIHAICFQABow8BAgYcAgIBow8WAAMCARwEAgGjDwFnDgABZwMAAWcDAAGjDwYCAaMPBGcMAAVnAwABZwKjDwECA6MPBWcNAANnAgAFZwGjDwGWAQMAA2cTAAVnHAADZ7UFAAUcAwIMHAECCwAIAgscAQIBow8LAAUCAwYKHAICDAAFow8DfgECCRwBAgGjDw4AA5YBAwABAgkcAaMPFQABow8HHAICAgABZwkAAWcDAAFnBgABAgUcAwIDZwkABWcEAAFnAQAHAgKjDwJnCwADZwUAAmcBow8FAgGjDwEAAZYBFgACZwWjDx8AAZYBAQABZwMAAWcbAAVnHAADZxIAAWcDAAFnGwAFZxwAA2eWBAADHAUCDBwBAgsACAILHAECAaMPCwADAgUGCxwBAgwAA6MPBX4KHAECAaMPFAAKHAECAWcDAAFnEAAJHAECAaMPBWcIAAFnBwABAggcAQICAANnBwAFZwUAAgIFHAICAaMPDAAFZwUACQIOAANnBgACow8FAgKjDxkABaMPAwABZxkAAZYBAwAFZxsABWcTAAFnCAADZxIABWcbAAVnHAADZ/YDAAMcBQIMHAECCwAIAgwcAaMPCwADAgUGCxwBAgwAA6MPBX4LHAECDAABDgcACxwBow8BAAFnCgABDgcAChwBAgVnBwABZwEOAWcGAAocAQIFZwYABWcFAAkcAQIBow8BAANnBwAFZwUAAQIHHAICAQ4MAANnBgAJAgGjDwEOFQABow8HAgGjDwFnAQ4BZxQAAQ4How8FZxMAAQ4GAAGWAQVnEgABZwEOAWcHAANnEgAFZxsABWccAANnAgABZwMAAWcbAAVnHAADZ7ADAAECAhwFAgwcAgIKAAgCDBwCow8KAAGjDwICBgYLHAEAAQ4LAAKjDwZ+ChwBAgEAAQ4TAAocAQIBZwEOAWcRAAscAaMPBGcIAAFnBwAKHAECBWcGAAVnBQAKHAECAQADZwcABWcFAAECCBwBAgGjDwwAA2cGAAICBRwDAhYAAaMPCAIBow8BZxUAAZYBAaMPBQICow8EZxUABaMPAQAFZxMAAWcIAANnEgAFZxsABWccAANnBAABZx0ABWcbAAVnHAADZ5ADAAECAhwFAgwcAgIKAAgCDBwBAgGjDwoAAaMPAgIHBgocAaMPDAACow8HfgocDgABlgEHAAkcAQIBAAFnCAABZwMAAWcGAAocAQIEZwYABWcFAAscAaMPBGcGAAVnBQAKHAECAQADZwgAA2cGAAocAQIVAAECBxwCAgGjDxUAAgIFHAMCAgABZxMAAaMPBwICow8DZxQAAaMPBQIBow8BAANnEgABZwMABaMPFwAFZwMAAQ4YAANnBAABDh4AAWcBDgFnHAAFZxsABWccAANnkAMAAQIBHAYCDRwBAgoACAINHAGjDwoAAaMPAQIIBgocAQILAAGWAQGjDwh+A7oNASgGHAECDAABlgEIAAO6DQEoBhwBow8CAAFnCAABZwkAChwEZwYABWcHAAkcAQIDZwcABWcFAAocAgILAANnBgAKHAECAaMPFAAJHAECAaMPFQABAgccAgIWAAQCARwEAgGjDxYAAaMPBwIBow8YAAOjDwECA6MPGQABlgECAAGjDx8AAZYBIQABZx0ABWcbAAVnHAADZ5ADAAECARwGAg4cCgAIAg4cCgABow8BAggGCxwBAgoAAQ4Bow8IfgO6DQEoBhwCAgoAAQ4GAAF+AgADug0BKAYcAQIBow8JAAFnAQ4BZwUAAX4CAAO6DQccAaMPCQAFZwQAAX4CAAocCgAFZwQAAX4LHAECCwADZwUAAn4JHAICFAAJHAICAaMPFAABAgccAgIBow8BlgEUAAMCAxwDAgGjDxYAAaMPBwIBow8YAAKjDwMCAqMPGwADow8+AAFnAwABZxsABWccAANnsAMAAQIBHAYCDhwKAAgCDhwKAAGjDwECCAYMHAsAAaMPCH4Dug0BKAccAQIRAAF+AgADug0BKAccAQIKAAFnBgABfgIAA7oNBxwBAgGjDwgABWcEAAF+AgAKHAECAZYBCAAFZwQAAX4LHAECAaMPCgADZwUAAn4JHAICFAAJHAICAaMPAwABZxAAAQIHHAICAaMPBWcQAAICBRwCAgGjDwIAA2cRAAGjDwcCAaMPFwABlgEBow8FAgGjDxoABaMPGwABlgECAAGWAZIEAAECAhwFAg4cCgAIAg4cCgABow8CAgcGDBwLAAKjDwd+A7oNASgIHBEAAX4CAAO6DQEoBxwBAggAAWcDAAFnBAABfgIAA7oNBxwCAggABWcEAAF+AgAJHAICAaMPCQADZwUAAX4KHAICAaMPEgACfgkcAQIBow8UAAgcAgIBow8CAAFnEgABAgccAgIBAAVnEAADAgMcAgICow8BAAVnEAABow8HAgQAA2cSAAKjDwMCAqMPGwADow8eAAGWAZMEAAECAhwFAg4cCgAIAg4cCgABow8CAgcGDBwLAAKjDwd+A7oNASgIHAgAAWcDAAFnBwADug0BKAccAQIIAAVnBwAJHAMCCQADZwYAChwDAgGjDxIAChwBAgKjDwEOEgAKHAGjDwIAAQ4SAAgcAgICAAFnAQ4BZxEAAQIHHAICAQAFZxAABAIBHAMCAqMPAQAFZxAAAaMPBwIEAANnEgADow8BAgOjDxYAAWcDAAFnAQABow8ZAAVnHAADZ/YDAAECAxwEAg4cCgABow8HAg4cCgABlgEDAgYGDBwLAAOjDwZ+CxwBAgoAAWcJAAocAgIIAAVnBgAJHAMCAaMPCAAFZwUAChwCAgGjDwGWAQkAA2cGAAocAqMPFAAJHAECFgABAgccAgIDAAFnEgACAgUcAgIBow8BAAVnEAABow8HAgGjDwIABWcQAAGWAQGjDwUCAaMPBAADZxMABaMPGQABZwUAAWcDAAFnEwAFZwMABWcTAAVnBAADZxUAA2fWAwACAgIcBAIOHAoAAaMPBwIOHAoAAQ4Bow8CAgUGDBwBAgoAAQ4BAAKjDwV+CxwCAgkAAWcBDgFnAQABlgEFAAocAgIBow8IAAVnBQAKHAICAaMPCQAFZwUAChwBAgGjDwsAA2cGAAkcAQIBow8VAAkcAQIBlgEVAAICBRwCAgGjDwEAAWcDAAFnEAAJAgIABWcQAAKjDwUCAqMPAwADZxEAAQ4BAAWjDxkAAQ4eAAFnAQ4BZwYAAWcVAAVnAwAFZxMABWcDAAVnFAADZwUAA2fQAwADHAMCDhwMAAYCDRwBAgwAAwIDBgwcAgIMAAOjDwN+DBwBAgGjDwoAAWcHAAscAQIBow8BlgEIAAVnBQAKHAICCgAFZwMAAWcBAAocAQIBow8LAAhnAQAJHAECAaMPEAADZwIAAQIIHAECFgAJAgGjDxYAAaMPCAIYAAijDxwAAZYBAgABDh8AAQ4XAAFnBgABZwEOAWcUAAVnAwAFZxMABWcDAAVnFAADZwUAA2fQAwABAhIcAQIMAAGjDwQCDRwCAg0ABQIMHAECAaMPDQAEow8BAgscAQIBow8JAAFnAwABZwIAAZYBAQABow8KHAICCgAFZwUAChwBAgGjDwsAA2cCAAFnAwAJHAECAaMPAgABZwwABWcBAAICBxwBAgRnDAAFZwEACQIBow8DZw4ABGcBAAKjDwcCFQAEZwejDxYAA2cBAAGWAVoAAWcDAAFnBQABZxUABWcDAAVnFAADZwQABWccAANn0QMAAQIQHAICDQABow8CAgwcAwIBow8NAAGWAQMCCxwCAgGjDwGWAQ4AAqMPAgIJHAECAqMPEAABDgEAAaMPAgIIHAECEgABDgIAAaMPAQIIHAGjDxEAAWcBDgFnAgABow8BAgYcAQICAAFnDgAFZwIACAIFZwwABWcCAAGjDwYCAaMPBWcNAANnAgABZwEABqMPAWcBAANnEQAFZwEABWcVAAVnAgADZxcAA2dEAAFnAwABZxsABWccAANn8gMAAQIPHAECDwABow8BAgwcAgIBow8QAAICChwDAhEAAaMPAgIJHAECAqMPEQABlgEBow8CAgccAQIBow8BAAEOEwABow8EAgQcAQICAAEOEAABZwMAAaMPBwIBow8BAAFnAQ4BZw0ABWcBAAEOA6MPBAIBAAVnDAAFZwEAAQ4DAASjDwEABWcNAANnAQABZwEOAWcEAAFnAwADZxEABWcBAAVnFQAFZwEABWcWAANnAwADZ/UEAAICCxwCAhEAAaMPAgIJHAICAaMPEgABow8CAgccAgIBow8UAAGjDwMCBBwCAgGjDwGWARQAAWcBow8HAgGjDxYAAmcCow8EAgGjDxIAAWcDAAFnAQADZwSjDwQAAWcOAAVnBAABlgECAAEOAgAFZw0AA2cIAAEOAgAFZxIAAWcEAAFnAQ4BZwIAA2cRAAVnAQAFZxUABWcBAAVnFgADZwMAA2f3BAACAgccAgIVAAGjDwICBRwCAgGjDxYAAaMPBwIBow8YAAGjDwUCAaMPGQABZwWjDxgABWcCAAGWARgABWcFAAFnAwABZxIAA2cGAAVnHAADZxEAAWcDAAFnAwABZxcABWcBAAVnFgADZwIABWccAANn+QQABwIZAAKjDwMCAqMPGQABDgEAA6MPGwABDgIAAZYBGwABZwEOAWccAAVnGwAFZxwAA2dBAAFnAwABZxsABWccAANnmQYAAWcdAAVnGwAFZxwAA2ecBwABZwMAAWcbAAVnHAADZ7IuAA==")
          }]),
          rockJungleLarge4: Wh("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          rockJungleLarge5: Wh("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          rockJungleLarge6: Wh("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          rockSnowLarge1: Wh("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          rockSnowLarge2: Wh("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          rockSnowLarge3: Wh("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }])
        };

        function Hh(hh, bh, Bh) {
          const xh = new Zh.c;
          for (const kh of Bh) {
            const hh = xh.get(kh.chunkX, kh.chunkY, kh.chunkZ);
            if (!(0, Vh.K)(hh)) throw new Error(`Duplicate chunk at ${kh.chunkX}, ${kh.chunkY}, ${kh.chunkZ}`);
            xh.set(kh.chunkX, kh.chunkY, kh.chunkZ, kh.rle)
          }
          return new vh.d(hh, {
            x: 0,
            y: 0,
            z: 0
          }, bh, xh)
        }
        const th = {
          ruinSnowLarge1: Hh("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          ruinSnowLarge2: Hh("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          ruinSnowMedium1: Hh("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          ruinSnowMedium2: Hh("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          ruinSnowSmall1: Hh("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: Hh("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: Hh("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: Hh("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: Hh("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          ruinStoneLarge2: Hh("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          ruinStoneLarge3: Hh("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Rh.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Rh.c)("gIACAA==")
          }]),
          ruinStoneMedium1: Hh("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: Hh("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          ruinStoneMedium11: Hh("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: Hh("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          ruinStoneMedium3: Hh("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("JwABZPsHAALeAQMAAmQNAALeAQEAAmQHAAHeAQcAAd4BCwAB3gELAAHeAQcAAd4BHwABZB8AAWQfAAFktwYAAS4BAgMAAgIBAAECBwACAgIAAwIJAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEHAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEBZAUAAd0BAYgBAd4BAgABgQEB3gECZAGIAQcAAYgBAwABiAEB3gEBAAFkAYgBBgAB3QEBgQEDAAGBAQHeAQEAAWQBiAEB2wEGAAGIAQMAAYEBAd4BAQABZAGBAQYAAd0BAYEBAwABgQECAAFkAYEBBwABgQEDAAGHAQMAAYEBBgAB3QEBhgEBhwEBAAGHAQGGAQGBAQEAAYEBAYYBAYEBBQABgQEBhgEBgQEBAAGBAQGGAQGHAQEAAYEBAYYBBgAB3QECgQEDhwECgQECZAKBAQMABoEBA4cBAoEBDwABZJgGAAECAQABAgEAAQIBAAECBwABAgEAAgIBAAECAgABAggACbMHBgABHQmzBwgAAbMHAQADswcBZAOzBwUAA7MHAQADswcBZAGzBwkAAbMHAQABIgEcAbMHAQAEIgMAARwBswcBHAEiAQABswcBHAGzBwEAASIHAAHdAQEAASIBAAEiAhwBAAQiAgAEHAEiAQACHAEiAQABIgcAAd0BAYEBAiICHAIiARwBBAEiBgADIgMcAiIBgQEGAAHdAQGBAQUAAWQRAAGBAakGAAICAQABAgIAAgIGAAMCAQACAgEAAgIHAAEcCLMHAR0FAAmzBwEcCQAIswcEAAmzBwsAAbMHAxwBswcCHAGzBwEiAwAEHAEdAhwCswcLAAGzBwMcAbMHARwDIgMABBwBswcDHAGzBwgAAd0BAQABIgEEAhwCBAEiAhwBIgMAAxwCBAIcASIBHAEiBwAB3QEBgQEBAAHRDBMAAdEMAQABgQGqBgAFAggAAQIDAAUCBwACswcBzwEHswcGAAmzBwgAAbMHAQADswcBZAEcAbMHBwACswcB3AEFswcJAAIiAxwBZAGzBwIcBQABIgEcAbMHAQADHAIiCQACIgMcAQABHAIiBQADHAEAAxwCIggAAYEBASIBHAEiAQQDHAEEAyICAAIcAQQBIgIcAQQCHAEiAYEBBwABgQEXAAGBAacGAAICAQACAgEAAQIJAAECAQAGAggAAYgBASIBZAEiAYgBAbMHARwBswcBiAEBZAYAAYgBAR0BHAGzBwGIAQOzBwGIAQcAAYgBASIBAAEcAYgBAdwBAQABZAGIAQcAAYgBAdwBAQAB3AEBiAEDswcBhwEHAAGIAQEiAhwBgQEB3AECAAGIAQcAAYEBAgAB3AEBiAEBHAIiAYcBBwABgQEBIgIcAYEBAwABgQEHAAGBAQMAAYEBARwCIgGHAQHbAQYAAYYBARwBIgEAAYYBAYEBAQABhwEBhgEBgQEFAAGBAQGGAQGBAQEAAYEBAYYBAiIBBAGGAQcAAYEBAwACgQEDhwECgQEDAAeBAQMAAYEBqAYAAQIBAAECEAAEAgkAAR0BAAEdAwACZAsABbMHCAABHAEAAbMHEQABHQKzBwHcAQgAAbMHAhwRAAEdARwBswcB3AEIAAMcEQADIgHcARsAAYEBASIBBAEiAYEBGwABgQEDAAGBAbwGAAQCGwABHAOzBwEcHQABswcB3AEJAAMcEgABswcB3AEKAAIiEgABswcB2wEdAAEcAQQBHBwAAYEBAgABZAGBAaoGAAECEAADAgoAASIBswcBHRAABbMHCAADswcRAAOzBwkAARwBswcBHBEAAxwdAAMcHAABgQEBHAEEARwBgQEbAAGBAQJkAQABgQEbAALeAR4AAt4BHgAC3gHLBQAEAg8ABQIHAAGIAQOzBwGIAQ4AAWQBiAEDswcBHQcAAYgBASIBswcBHAGHAQ8AAYgBA7MHAYgBBwABgQEBIgEcAQABhwEPAAGBAQMcAYEBBwABgQEDAAGHAQ8AAYEBAxwBhwEbAAGGAQMcAYYBGwABiAEDHAGHARsAAYgBARwBZAEcAYcBGwABiAEBHAEAASIBgQEbAAGBAQEiAQABIgGBARsAAYEBAwABgQEbAAGBAQMAAYEBGwABgQEDAAGHARsAAocBAgABhwEcAAKHAQEAAYEBqAQAAQIBAAECEQACAgoAArMHAR0PAAFkBLMHAR0IAAEiAbMHAR0PAAJkA7MHHQABswcCHB0AAxwcAAGBAQMcAYcBGwABgQEDHAGHARsAAd0BASICHAFkGwAB3QEBHAFkARwdAAEiAQABIhwAAYEBAwABgQFfAAGHAR8AAYcBuwQAAgIBAAECCgABswcBHQ4AAWQBAAEcA7MHARwJAAIcEQABZAEdHgABZAEdHwABswceAAMcHAABhwEDHAGBAQFkGgAB3QEDHAFkHAADIgFkGwABgQEBIgFkASIBgQEbAAGBAQNkAYEBHwAB3gGIBQABAgEAAQIQAAQCCQABswcBHQGzBxAABbMHHAABswcBAAEdHQABHQEAAbMHHQABswcBAAEcHAABhwEDHAGBARsAAYcBAxwBgQEcAAIcASIdAAIiARwdAAMiAWQbAAGBAQEAAc8BAWQBgQEBZB4AAWQB2wGaBQABLwICAQABAggAAhwRAAGIAQGzBwEcAbMHAYgBGwABiAECAAHdAQGIARsAAYEBAgAB3QEBiAEbAAGBAQIAAd0BAYEBAdwBGgACgQEBAAGBAQGGAQHcARoAAocBAoEBAYgBAdwBGgABhwECAAHcAQGIAQHcARoAAYgBAgAB3AEBgQEB3AEaAAGBAQEAAYEBAQABgQEB3AEaAAGIAQOBAQGIAQHcARoAAYEBAwABgQEB2wEaAAGBAQMAAYEBGwAChwEBAAKBARsAAYEBAocBAoEB/gQAAdwBHwAB3AEfAALcAR4AAtwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAaSFAQA=")
          }]),
          ruinStoneMedium4: Hh("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("NQABZAsAAd4BHwAB3gEfAAHeAQMAAWQbAAHeAQIAAWQcAAHeAQIAAWQcAAHeAZ8GAAECAQACAgEvAwADAgEAAwIBAAICDQAB3QEBiAEBswcBHAGzBwGIAQMAAYgBAbMHARwBswcBiAEBswcBHAGzBwGIAQEdARwBHQGIAQFkCQAB3QEBiAEDAAGBAQMAAYEBAwABiAEDAAGBAQMAAYgBCgAB3QEBgQEDAAGBAQMAAYEBAwABiAEDAAGIAQMAAYEBCgAB3QEBgQEDAAGBAQMAAYEBAwABgQEDAAGBAQMAAYEBCgAB3QEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBCgAB3QEVgQEKAAHdAQFkAgABZJ4GAAICBQACAgMABAIOAASzBwFkAwAB3QEJswcBHQKzBwFkCgAB3AEBHQEAAbMHAWQDAAHdAQEcAQACswcBHQEAArMHAR0BAAEdAWQKAAHdAQHcAQGzBwEAAR0B2wEDAAHdAQEdAQADswcBAAEcArMHAQABswcLAAHdAQEAARwBAAEdAbMHARwBAAEiArMHAQABHAGzBwEcAQACswcBHAEAAbMHCwAB3QEBgQEHHAEEARwBIgEcBCIBBAIcASIBgQEKAAHdAQGBAQJkEQABgQEKAAHdAQFknwYAAgIBAAECBQADAgEABAIBAAECDQABHAOzBwFkAwAB3QEBzgEKswcBHA0AArMHAdsBAwAB3QEBAASzBwEdA7MHAR0BZA4AAR0BswcB2wEDAAHdAQGzBwEdCLMHAWQOAAOzBwEcAQABIguzBw4AARwCBAEcAQQBIgIcAgQCHAIiAgQBHAEEASIMAAGBAQHPAQIAAdEMDwABgQELAAJkoAYAAgIFAAECAQABAgIABQIBAAECCwAEswcB2wEDAAFkDLMHDAABswcBAAEdAdsBAwABZAGzBwEAA7MHAQABHQSzBwFkDAABHAEAAbMHAdsBAwAB3QEBswcBAAEcArMHAQABHASzBw0AAbMHAQABHAGzBwEcAQABIgGzBwEcAQABIgGzBwEiAQAEswcBIgwAAYEBAyIBBAIcASIDHAQiARwBIgEEAhwBgQELAAGBAQFkEgABgQGrBgABAgcAAgIBAAcCAQACAgsAAYgBAbMHARwBswcBiAEDAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEDswcBiAELAAGIAQMAAYgBAwABgQECAAHcAQGIAQHcAQIAAYgBA7MHAYcBCwABgQEDAAGBAQMAAYEBAwABgQEB3AECAAGIAQOzBwGHAQsAAYEBAwABgQEDAAGIAQMAAYEBAwABgQEDswcBgQELAAGGAQGBAQEAAYcBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBASIBHAEiAYYBCwABgQEBhwEBgQEEhwEIgQEChwEDAAGBAbsGAAECAQACAhwABbMHFwAB3AEEAAOzBxgAAdwBBAADswccAAHdAQKzBwEiHAABhwEDIgGBARsAAYcBAwABgQG8BgABAgEAAgIbAAEcA7MHARwcAAHcAQGzBwHbAR0AAdwBAbMHHgAB3AEBswceAAEiAQQBHBwAAYcBAwABgQG7BgAFAhsABbMHAdsBGwADswcB2wEcAAOzBwHbARwAARwBswcBHRwAAYEBARwBIgEcAYcBGwABhwEDAAGBAbsGAAMCHQABhwEDswcBiAEB2wEaAAGHAQOzBwGIAQHbARoAAYcBA7MHAYcBGwABiAEDswcBhwEbAAGGAQIcAQQBhgEbAAGBAQMAAYEBuwYAAgIeAAWzBxwAArMHAR0dAAEcArMHHQABHAGzBwEcHAABgQEDHAGBARsAAYEBAwABgQG8BgABAgEAAgIbAAEcA7MHARwdAAGzBx8AAbMHHwABswceAAEiAhwcAAGBAQMAAYEBuwYAAQIDAAECGAABZAIABLMHAR0bAAFkA7MHHAAB3gECswcBIhwAAd4BA7MHHAABgQECHAEiAYEBGwABgQEDAAGBAbsGAAICAQABAhkAA2QBiAEDswcBiAEZAAJkAYgBA7MHAYEBGgAB3QEBgQEDswcBgQEaAAHdAQGBAQOzBwGBARsAAYYBAwQBhgEbAAGBAQMAAYEBGwABgQEfAAGBAR8AAYcBHwABhwEfAAGHAZcFAAQCAQABAgEABAIBAAECEwABIgGzBwIcCLMHAR0WAAMcBbMHAR0YAAEiARwBIgEcBLMHGgAB3QEBHASzBxwAAhwBBAEcAYEBHwABgQF7AAGHAR8AAYcBlwUAAQIBAAQCAQABAgIAAwITAAEiArMHARwIswcBHBUAAhwHswcZAAEiAhwEswcbAAEiARwDswcBIhwAAxwBIh4AAdEMAQABgQGbAQABhwGZBQABAgEAAQICAAECAQAEAhQAAhwBAAmzBxUAARwBAAEcBbMHAWQBswcYAAEiAbMHARwCswcBIgEAAbMHGgABIgKzBwEcAQABIhwAAxwBIgGBAR8AAYEBewABgQEfAAGBAaAFAAECAgABLhsAAYgBAbMHAWQBswcBiAEbAAGIAQFkAQABZAGIARsAAYcBAWQCAAGIARsAAYcBAWQCAAGBARsAAYEBAYcBAQABgQEBhgEbAAGBAQKHAQFkAYEBGwABgQEDAAFkGwABgQEfAAGBAR8AAYEBHwABgQG/BQABZAIAAmR9AAFkHwABZN8GAAFkzGcA")
          }]),
          ruinStoneMedium5: Hh("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          ruinStoneMedium6: Hh("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          ruinStoneMedium7: Hh("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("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")
          }]),
          ruinStoneMedium8: Hh("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: Hh("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: Hh("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: Hh("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: Hh("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: Hh("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: Hh("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: Hh("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Rh.c)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var fh = Bh(4618);

        function Xh(hh, bh, Bh) {
          const xh = new Zh.c;
          for (const kh of Bh) {
            const hh = xh.get(kh.chunkX, kh.chunkY, kh.chunkZ);
            if (!(0, Vh.K)(hh)) throw new Error(`Duplicate chunk at ${kh.chunkX}, ${kh.chunkY}, ${kh.chunkZ}`);
            xh.set(kh.chunkX, kh.chunkY, kh.chunkZ, kh.rle)
          }
          return new vh.d(hh, {
            x: 0,
            y: 0,
            z: 0
          }, bh, xh)
        }
        const Kh = {
            dungeonDraugrLarge1: Xh("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Rh.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Rh.c)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: Xh("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Rh.c)("JAATHAoACxwDHQscBgALHAMdBBwGHQMcBQADHQLCAgIdCQABHQPCAgMdAgACHQUABh0CwgIBHQMAAh0BAAMdAcICAgABHQHCAgMAAR0FAAIdAgADHQLCAgcdAQADHQIAAcICAR0CAAEdBQABHQQABx0BwgICHQMACR0FAAEdAgAYHQ0ACR0FAAMdzAUAERwMABccBwAbHAUAGxwFAAEdAR8DfwEfBX8BHwN/AR8FfwEfA38BHwEdBgABgQEDfwGBAQV/AYEBA38BgQEFfwGBAQN/AYEBAR0GAAGBAQN/AYEBBH8BvQcBgQEDfwGBAQV/AYEBA38BgQEBHQUAAR0BHwN/AR8DfwK9BwEfA38BHwV/AR8CfwG9BwEfBgABHQYfAhwIHwEcCB/pBQAVHAkAGRwGABscBQAbHAYAGX8BwgIGABl/AR0GABh/Ab0HBgABHRd/Ar0HBgABHQEfAhwBAAEfARwCAAIcAR8DHAEfARwEAAEfAhwBAAEfBgABHeEFABccCAAZHAYAGxwFAAEdGhwGABl/AR0GABl/AR0FAAEdGX8GAAEdGH8BvQcGAAEdAR8CHAEAAR8EAAEcAR8CHAEAAR8DAAIcAR8BHAIAAR8BHQUAAR3hBQAXHAcAGxwFABscBQABHRocBQABHRl/AR0FAAEdGX8BHQUAAR0ZfwEdBQABHRl/BgABHQEfARwCAAEfBQABHwMAAR8CAAMcAR8DAAEfAR0FAAEdAwAEHQUAAh0EAAQdAwABHQkABR0EAALCAgEdAgAFHQ0AAh0BAAEdAsICBB0BAAEdAcICBh0NAAIdAwACwgICHQMAAsICAh0CAAEdDQABHQMAAh0CAAEdAQAEHQMAAh3KBAAZHAYABRwBgQECiAEEgQEDHAGBAQOIAQOBAQUcBQAFHAGBAQGIAQWBAQMcAoEBAYgBBIEBBRwFAAEdBBwFgQECiAEDHAeBAQUcBQABHQEfF38BHwEdBQABHQGBARd/AYEBAR0GAAGBARd/AYEBAR0FAAEdAR8XfwEfAR0FAAEdCB8BHAIfAhwFHwEcBh8BHQUAAR0DAAEdAR8FfwEfA38BHwV/AR8BHQMAAR0JAAEdAYEBBX8BgQEDfwGBAQV/AYEBAR0NAAEdAYEBBX8BgQEDfwGBAQR/Ab0HAYEBAR0OAAEfBX8BHwN/AR8DfwK9BwEfAR0NAAEdAx8CHAcfARwEH8sEABkcBgAFHAGBAQJ/Ac0BAn8BgQEDHAGBAQV/AYEBBRwFAAUcAYEBBX8BgQEDHAGBAQV/AYgBBRwFAAEdBBwBgQEFfwGIAQMcAYEBBX8BiAEFHAUAAR0ZfwHCAgYAGX8BwgIGABl/AR0FAAEdDH8BvBMMfwEdBQABHQEfAwABHwd/AcgTB38BHwEAAhwBHwEdBQABHQMAAcICEX8BwgIDAAEdCQABHRF/AcICDQABHRF/DwAPfwK9Bw8AAR8DHAIAAR8CAAEcAR8BHAIAAhwBH8sEABkcBgAFHAGBAQV/AYEBAxwBgQEFfwGBAQUcBQAFHAGBAQV/AYEBAxwBiAEFfwGBAQUcBQABHQQcAYgBD38BiAEFHAUAAcICGX8HABl/AcICBQABHRl/AR0FAAEdGX8BHQUAAR0CHAIAAR8PfwEfAgABHAEfAR0FAAEdAwABwgIRfwHCAgMAAR0JAAHCAhF/AR0NAAEdEX8BHQ0AAR0Rfw8AAxwDAAEfAwABHwEcAwABHAEfywQAGRwGAAUcAYEBBX8BgQEDHAGBAQV/AYEBBRwFAAUcAYEBD38BgQEFHAUAAR0EHAGIAQ9/AYEBBRwFAAHCAhl/BgABHRl/AR0FAAEdGX8BHQUAAR0ZfwEdBQABHQMcAQABHw9/ARwCAAEcAR8BHQUAAR0EABF/BAABHQkAAcICEX8BHQ0AAR0RfwEdDQABHRF/DwACHAQAAR8DAAEcBAACHAEdygQAGRwGAAUcAYEBD38BgQEFHAUABRwBgQEPfwGBAQUcBQAFHAGBAQ9/AYEBBRwFAAEdGX8GAAEdGX8GAAEdGX8BHQYAGX8BHQUAAR0BHwIcAQABHA9/ARwDAAEcAR0KABF/DwARfw4AAR0RfwEdDQABHRF/AR0NAAEdAR8BHAQAAR8CAAIcBQABHwEdygQAGRwGAAUcAYEBD38BgQEFHAUABRwBgQEPfwGBAQUcBQAFHAGBAQ9/AYEBBRwFAAEdGX8GAAEdGX8HABl/AR0GABl/AcICBQABHQEfARwCAAEfD38BHwEcAgABHwEdCgARfw8AEX8OAAEdEX8BHQ0AAcICEX8BHQ0AAR0BHwIcAwABHwEAAhwBHwIcAwABH8sEABkcBgAFHASBAQl/BIEBBRwFAAUcAoEBAYgBC38CiAEBgQEEHAEdBQAFHAKBAQ1/AoEBBRwGAAEfF38BHwYAAR0BgQEXfwGBAQYAAR0BgQEXfwGBAQEdBgABHxd/AR8BHQUAAR0FHw9/BR8BHQUAAR0EAAEfD38BHw4AAR0BgQEPfwGBAQ4AAR0BgQEPfwGBAQEdDgABHw9/AR8BHQ0AAR0IHwEcCB/LBAALHAMfCxwGAAkcCX8JHAUACBwLfwccAR0FAAccDX8GHAEdBgAZfwcAGX8BHQUAAcICGX8BwgIFAAHCAhl/AcICBQABHQEfARwCAAEfD38BHwEcAgABHwEdBQABHQMAAR0Rfw4AAR0Rfw8AEX8BHQ4AEX8BHQ0AAR0BHwIcAwABHwIAARwBHwEcBAABHwEdygQACxwDHwscBgAJHAR/AdEMBH8JHAUACBwLfwccAR0FAAccDX8GHAEdBgAZfwYAAR0ZfwEdBQABHRl/AR0FAAHCAgV/AbsTDX8BvRMFfwEdBQABHQEfAwABHwHHEw1/AckTARwDAAEfAR0FAAEdBAARfwEdDQABwgIRfwHCAg0AAcICEX8BwgINAAEdEX8OAAEdAR8BHAQAAR8DAAEfBQABH8sEAAscAx8LHAYACRwJfwkcBQAIHAt/BxwBHQUABxwNfwccBgAZfwYAAR0ZfwYAAR0ZfwEdBQABHRl/AR0FAAEdAR8CAAEcAR8PfwEfAgABHAEfAR0KABF/AR0OABF/AR0NAAEdEX8OAAEdEX8OAAEdAR8EAAEcAR8BHAIAAR8FAAEfAR3KBAAZHAYABRwEgQEJfwSBAQUcBQAFHAOBAQt/A4EBBRwFAAUcAogBDX8CgQEFHAYAAR8XfwEfBwABgQEXfwGBAQEdBQABHQGBARd/AYEBAR0FAAEdAR8XfwEfBgABHQUfD38FHwEdCgABHw9/AR8EAAEdCgABgQEPfwGBAQEdDQABHQGBAQ9/AYEBAR0NAAEdAR8PfwEfDwADHwIcBx8CHAMfAR3KBAAZHAYABRwBgQEPfwGBAQUcBQAFHAGBAQ9/AYgBBRwFAAUcAYgBD38BiAEFHAYAGX8BHQYAGX8BHQUAAR0BvQcYfwYAAR0BvQcYfwYAAR0BHAMAAR8PfwEfAQACHAEfAR0KABF/BAABHQoAEX8OAAEdEX8BwgINAAEdEX8BwgIOAAEfAwACHAEfAwABHwUAAR8BHcoEABkcBgAFHAGIAQ9/AYEBBRwFAAUcAYEBD38BgQEFHAUABRwBgQEPfwGIAQUcBgAZfwEdBgAZfwEdBQABHRl/AR0FAAEdAb0HGH8GAAEdARwDAAEcD38BHwEAAhwBHwEdCgARfwQAAR0KABF/DgABwgIRfwEdDQABHRF/AcICDQABHQEfARwDAAIcAwABHwUAARwBHcoEABkcBgAFHAGIAQV/AYEBAxwBgQEFfwGBAQUcBQAFHAGIAQ9/AYEBBRwFAAUcAYEBD38BgQEEHAEdBgAZfwHCAgUAAR0ZfwEdBQABHRl/AR0FAAEdGX8BHQUAAR0BHwMAARwPfwEcAgABHAEfAR0FAAEdBAARfwQAAR0JAAEdEX8BHQ0AAcICEX8BHQ4AEX8BHQ0AAR0CHAQAARwDAAEfBAACHMsEABkcBgAFHAGBAQV/AYEBAxwBgQEFfwGBAQUcBQAFHAGIAQV/AYEBAxwBiAEFfwGBAQUcBQAFHAGBAQ9/AYEBBBwBHQYAGX8BwgIFAAHCAhl/BgABHRl/AR0FAAEdGX8BHQUAAR0BHwEcAgABHw9/AR8DAAEfAR0FAAEdAwABHRF/AR0DAAEdCQABHRF/AR0NAAEdEX8BHQ4AEH8BvQcBHQ4AAxwDAAEfAwABHAMAAhwBH8sEABkcBgAFHAGBAQV/AYEBAxwBgQECfwHPAQJ/AYEBBRwFAAUcAYEBBX8BgQEDHAGBAQV/AYEBBRwFAAUcAYEBBX8BgQEDHAGBAQV/AYEBBBwBHQUAAR0ZfwEdBQABwgIZfwYAAR0ZfwYAAR0MfwG+Ewx/AR0FAAEdAR8CHAEAAR8HfwHKEwd/AR8BHAIAAR8BHQUAAR0DAAEdEX8BwgIDAAEdCQABHRF/AR0OABB/Ab0HAR0OAAK9Bw5/Ab0HDwABHwMcAgABHwIAARwBHwEABBwBH8sEABkcBgAFHAOBAQKIAQKBAQMcB4EBBRwFAAUcB4EBAxwDgQECiAECgQEFHAUABRwFgQECiAEDHAKBAQKIAQOBAQQcAR0FAAEdAR8XfwEfAR0FAAEdAYEBF38BgQEBHQUAAR0BgQEXfwGBAQYAAR0BHxd/AR8BHQUAAR0GHwIcBR8BHAIfAhwHHwEdBQABHQMAAR0BHwV/AR8DfwEfBX8BHwEdAwABHQkAAR0BgQEFfwGBAQN/AYEBBX8BgQEBHQ0AAR0BgQEBvQcEfwGBAQN/AYEBBX8BgQEBHQ0AAR0BHwK9BwN/AR8DfwEfBX8BHw8ADh8BHAIfAR3LBAAXHAcAGxwFABscBQAaHAEdBQABwgIZfwEdBQABHRl/AR0FAAEdGX8BwgIGABl/AR0FAAEdAR8BHAIAAR8FAAEfAwABHwEcBAABHwIcAQABHwEdBQABHQMAAh0CwgIEAAIdBQAEHQMAAR0JAAMdAsICAgACHQHCAgQABR0NAAgdAQABwgIDHQLCAgEdAQACHQ0AAR0CAAQdAwAEHQMAAh0NAAIdAwAEHQEAAR0CAAIdAwABHcsEABccCAAZHAYAGxwFABocAR0FAAHCAhl/BgABwgIZfwcAGX8BwgIGABl/AcICBQABHQEfAhwBAAEfAhwDAAEfAgABHAEfAxwCAAEfARwCAAEfAR0fAAEdyAUAFRwJABkcBgAbHAUAGxwFAAEdGX8GAAHCAhl/BwAZfwcAGX8BwgIGAAEfAxwBHwMcAgABHwMcAR8EHAEAAR8DAAEfAR3qBQARHAsAGBwHABscBQAbHAUAAR0BHwN/AR8FfwEfA38BHwV/AR8DfwEfAR0FAAEdAYEBA38BgQEFfwGBAQN/AYEBBX8BgQEDfwGBAQYAAR0BgQEDfwGBAQV/AYEBA38BgQEEfwG9BwGBAQN/AYEBBwABHwN/AR8FfwEfA38BHwN/Ar0HAR8DfwEfAR0GAAsfARwNHwEdiQYAExwKAAocAx0MHAYAAxwGHQMcAx0MHAUAAh0CAAMdAsICAh0JAAMdAsICAh0FAAEdAwABwgIBHQIABB0BAAIdAwAGHQHCAgIdBQABHQIAAR0BwgICAAMdAQABHQHCAgQdAsICBB0CAAIdBQAGHQHCAgIdAwACwgIIHQQAAR0FABgdAgABHQoABR0CAAgdzC0A")
            }]),
            dungeonDraugrSmall1: Xh("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Rh.c)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: Xh("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Rh.c)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Rh.c)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Rh.c)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Rh.c)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          mh = {
            treeMapleLarge1: {
              schematic: oh.treeMapleLarge1,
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
              schematic: oh.treeMapleLarge2,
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
              schematic: oh.treeSpectralLarge1,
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
              schematic: oh.treeSpectralLarge2,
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
              schematic: oh.treePineLarge1,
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
              schematic: oh.treePineLarge2,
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
              schematic: oh.treeJungleLarge1,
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
              schematic: oh.treeJungleLarge2,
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
              schematic: oh.treePalmLarge1,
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
              schematic: oh.treePalmLarge2,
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
              schematic: Th.rockSnowLarge1,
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
              schematic: Th.rockSnowLarge2,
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
              schematic: Th.rockSnowLarge3,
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
              schematic: Th.rockJungleLarge1,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: Th.rockJungleLarge2,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: Th.rockJungleLarge3,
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
              schematic: Th.rockJungleLarge4,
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
              schematic: Th.rockJungleLarge5,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: Th.rockJungleLarge6,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: th.ruinSnowSmall1,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new fh.i([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: th.ruinSnowSmall2,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new fh.i([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: th.ruinSnowSmall3,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new fh.i([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: th.ruinSnowSmall4,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new fh.i([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: th.ruinSnowMedium1,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new fh.i([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: th.ruinSnowMedium2,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new fh.i([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: th.ruinSnowLarge1,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new fh.i([{
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: th.ruinSnowLarge2,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new fh.i([{
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: th.ruinStoneSmall1,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: th.ruinStoneSmall2,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: th.ruinStoneSmall3,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new fh.i([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: th.ruinStoneSmall4,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: th.ruinStoneSmall5,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: th.ruinStoneSmall6,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: th.ruinStoneMedium1,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: th.ruinStoneMedium2,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new fh.i([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: th.ruinStoneMedium3,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new fh.i([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: th.ruinStoneMedium4,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: th.ruinStoneMedium5,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: th.ruinStoneMedium6,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new fh.i([{
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new fh.i([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: th.ruinStoneMedium7,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new fh.i([{
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: th.ruinStoneMedium8,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new fh.i([{
                  value: Vh.i.RARE,
                  weight: 1
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new fh.i([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: th.ruinStoneMedium9,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: th.ruinStoneMedium10,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new fh.i([{
                  value: Vh.i.RARE,
                  weight: 1
                }, {
                  value: Vh.i.EPIC,
                  weight: 2
                }, {
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: th.ruinStoneMedium11,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new fh.i([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: th.ruinStoneLarge1,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new fh.i([{
                  value: Vh.i.RARE,
                  weight: 1
                }, {
                  value: Vh.i.EPIC,
                  weight: 2
                }, {
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new fh.i([{
                  value: Vh.i.RARE,
                  weight: 1
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new fh.i([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: th.ruinStoneLarge2,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new fh.i([{
                  value: Vh.i.EPIC,
                  weight: 1
                }, {
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new fh.i([{
                  value: Vh.i.RARE,
                  weight: 1
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new fh.i([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: th.ruinStoneLarge3,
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
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new fh.i([{
                  value: Vh.i.EPIC,
                  weight: 1
                }, {
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new fh.i([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: Kh.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                fb: -15,
                tb: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new fh.i([{
                  value: Vh.i.COMMON,
                  weight: 1
                }, {
                  value: Vh.i.UNCOMMON,
                  weight: 2
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new fh.i([{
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
              schematic: Kh.dungeonDraugrMedium1,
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
                fb: -40,
                tb: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new fh.i([{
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
              schematic: Kh.dungeonDraugrLarge1,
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
                fb: -60,
                tb: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new fh.i([{
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }, {
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new fh.i([{
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }, {
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 2
                }, {
                  value: Vh.i.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new fh.i([{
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
                mobTypeDistribution: new fh.i([{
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
              schematic: Kh.dungeonMagmaLarge1,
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
                fb: -70,
                tb: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new fh.i([{
                  value: Vh.i.UNCOMMON,
                  weight: 1
                }, {
                  value: Vh.i.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new fh.i([{
                  value: Vh.i.EPIC,
                  weight: 2
                }, {
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new fh.i([{
                  value: Vh.i.EPIC,
                  weight: 2
                }, {
                  value: Vh.i.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new fh.i([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new fh.i([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new fh.i([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new fh.i([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          wh = [{
            ob: "ruinStoneSmall1",
            frequency: .15
          }, {
            ob: "ruinStoneSmall2",
            frequency: .15
          }, {
            ob: "ruinStoneSmall3",
            frequency: .15
          }, {
            ob: "ruinStoneSmall4",
            frequency: .15
          }, {
            ob: "ruinStoneMedium1",
            frequency: .15
          }, {
            ob: "ruinStoneSmall5",
            frequency: .15
          }, {
            ob: "ruinStoneSmall6",
            frequency: .15
          }, {
            ob: "ruinStoneMedium2",
            frequency: .15
          }, {
            ob: "ruinStoneMedium3",
            frequency: .15
          }, {
            ob: "ruinStoneMedium4",
            frequency: .15
          }, {
            ob: "ruinStoneMedium5",
            frequency: .15
          }, {
            ob: "ruinStoneMedium6",
            frequency: .15
          }, {
            ob: "ruinStoneMedium7",
            frequency: .15
          }, {
            ob: "ruinStoneMedium8",
            frequency: .15
          }, {
            ob: "ruinStoneMedium9",
            frequency: .15
          }, {
            ob: "ruinStoneMedium10",
            frequency: .15
          }, {
            ob: "ruinStoneMedium11",
            frequency: .15
          }, {
            ob: "ruinStoneLarge1",
            frequency: .15
          }, {
            ob: "ruinStoneLarge2",
            frequency: .15
          }, {
            ob: "ruinStoneLarge3",
            frequency: .15
          }],
          lh = [{
            ob: "treeMapleLarge1",
            frequency: 1
          }, {
            ob: "treeMapleLarge2",
            frequency: 1.5
          }],
          Ch = {
            ruins: [{
              ob: "ruinStoneSmall1",
              frequency: .3
            }, {
              ob: "ruinStoneSmall2",
              frequency: .3
            }, {
              ob: "ruinStoneSmall3",
              frequency: .3
            }, {
              ob: "ruinStoneSmall4",
              frequency: .3
            }, {
              ob: "ruinStoneMedium1",
              frequency: .3
            }, {
              ob: "ruinStoneSmall5",
              frequency: .3
            }, {
              ob: "ruinStoneSmall6",
              frequency: .3
            }, {
              ob: "ruinStoneMedium2",
              frequency: .3
            }, {
              ob: "ruinStoneMedium3",
              frequency: .3
            }, {
              ob: "ruinStoneMedium4",
              frequency: .3
            }, {
              ob: "ruinStoneMedium5",
              frequency: .3
            }, {
              ob: "ruinStoneMedium6",
              frequency: .3
            }, {
              ob: "ruinStoneMedium7",
              frequency: .3
            }, {
              ob: "ruinStoneMedium8",
              frequency: .3
            }, {
              ob: "ruinStoneMedium9",
              frequency: .3
            }, {
              ob: "ruinStoneMedium10",
              frequency: .3
            }, {
              ob: "ruinStoneMedium11",
              frequency: .3
            }, {
              ob: "ruinStoneLarge1",
              frequency: .3
            }, {
              ob: "ruinStoneLarge2",
              frequency: .3
            }, {
              ob: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              ob: "treeMapleLarge1",
              frequency: 2
            }, {
              ob: "treeMapleLarge2",
              frequency: 3
            }]
          },
          ih = {
            ruins: Ch.ruins,
            trees: [{
              ob: "treePineLarge1",
              frequency: 5
            }, {
              ob: "treePineLarge2",
              frequency: 5
            }]
          },
          Yh = [{
            ob: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            ob: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            ob: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            ob: "dungeonMagmaLarge1",
            frequency: 25
          }],
          Qh = wh.map((hh => {
            let {
              ob: bh
            } = hh;
            return bh
          }));

        function Lh(hh) {
          for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
          return ph(hh, Bh.flat().map((hh => {
            let {
              ob: bh,
              frequency: Bh
            } = hh;
            return {
              prefab: bh,
              frequency: Bh
            }
          })))
        }

        function ph(hh, bh) {
          let Bh = 0;
          for (const xh of bh) Bh += xh.frequency;
          if (Bh > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${Bh}`);
          return {
            density: hh,
            frequencyParams: {
              noPrefabFrequency: 100 - Bh,
              prefabFrequencies: bh
            }
          }
        }
        class dh {
          constructor(hh, bh, Bh, xh, Vh) {
            let {
              oreGenerator: kh
            } = Vh, vh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.KW = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.KW = hh, this.blockMetadata = bh, this.seed = xh, this.topsoilBlockType = bh["Grass Block"].id, this.lowsoilBlockType = bh.Dirt.id, this.topwaterBlockType = bh.Water.id, this.worldGenerator = Bh, this.oreGenerator = kh;
            const Zh = Math.ceil(Bh.prefabSize / 2),
              Rh = {
                [Oh.i.SURFACE]: vh,
                [Oh.i.UNDERGROUND]: Lh(Oh.h.MEDIUM, Yh)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(Oh.i).filter((hh => Number.isInteger(hh))).map((hh => Number(hh))).map((hh => {
              const bh = Rh[hh];
              if (!bh || 0 === bh.frequencyParams.prefabFrequencies.length) return [hh, null];
              const {
                density: xh,
                frequencyParams: Vh
              } = bh;
              return [hh, {
                density: xh,
                distribution: new fh.i([...Vh.noPrefabFrequency > 0 ? [{
                  weight: Vh.noPrefabFrequency,
                  value: null
                }] : [], ...Vh.prefabFrequencies.map((hh => {
                  let {
                    prefab: bh,
                    frequency: xh
                  } = hh;
                  const Vh = "string" === typeof bh ? {
                      ...mh[bh],
                      name: bh
                    } : bh,
                    kh = Vh.name;
                  if ("string" !== typeof bh && Object.hasOwn(mh, kh)) throw new Error(`Prefab definition "${kh}" has a built-in prefab's name`);
                  const Oh = Math.floor(Math.sqrt(Vh.clearingRadiusSquared));
                  if (Oh > Zh) throw new Error(`Prefab ${kh} has clearing radius ${Oh} which is greater than the world generator's prefab radius ${Zh}`);
                  if (Vh.groundingRadius > Bh.maxPrefabGroundingRadius) throw new Error(`Prefab ${kh} has grounding radius ${Vh.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${Bh.maxPrefabGroundingRadius}`);
                  if ("centre" !== Vh.groundingPoints && 0 === Vh.groundingPoints.length) throw new Error(`Prefab ${kh} has no grounding points`);
                  const vh = Vh.schematic.dimensions;
                  if (vh.x > Bh.prefabSize || vh.y > Bh.prefabSize || vh.z > Bh.prefabSize) throw new Error(`Prefab ${kh} has dimensions ${JSON.stringify(vh)} which are too large for the world generator's prefab size of ${Bh.prefabSize}`);
                  return {
                    weight: xh,
                    value: {
                      ...Vh,
                      dimensionX: vh.x,
                      dimensionY: vh.y,
                      dimensionZ: vh.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new kh.b(this.blockMetadata, this.KW, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: Vh.w.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: Vh.w.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: Vh.w.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: Vh.w.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: Vh.w.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: Vh.w.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: Vh.w.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: Vh.w.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: Vh.w.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: Vh.w.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: Vh.w.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: Vh.w.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: Vh.w.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: Vh.w.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: Vh.w.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: hh
              }
              of this.treeChances) this.totalTreeChance += hh
          }
          xzId(hh, bh) {
            return `${hh}|${bh}`
          }
          getHeightmapVal(hh, bh) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(hh, bh)
          }
          carveGround(hh, bh, Bh) {
            return null
          }
          getTopsoilBlock(hh, bh, Bh) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(hh, bh, Bh, xh) {
            return this.lowsoilBlockType
          }
          getStrataBlock(hh, bh, Bh, xh) {
            return 0
          }
          wastelandTables() {
            return null
          }
          getDryBedBlock(hh, bh, Bh) {
            return this.getTopsoilBlock(hh, bh, Bh)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(hh, bh) {
            const Bh = this.prefabDataPerType[hh];
            return null !== Bh && Bh.density === bh
          }
          canPlaceSurfacePrefab(hh, bh) {
            return !0
          }
          allowsPrefab(hh, bh, Bh, xh, Vh) {
            return !0
          }
          getRandomPrefab(hh, bh, Bh) {
            const xh = this.prefabDataPerType[bh];
            return null === xh || xh.density !== Bh ? null : xh.distribution.sample(hh)
          }
        }
        class Ih extends dh {
          constructor(hh, bh, Bh, Vh, kh) {
            super(hh, bh, Bh, `${Vh}Desert`, kh, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = bh.Sand.id, this.lowsoilBlockType = bh.Sand.id, this._heightmapSimplex = new xh.l([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Vh}DesertBiomeHeightMap`)
          }
        }
        class Jh extends Ih {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class Sh extends Ih {
          constructor(hh, bh, Bh, kh, vh) {
            super(hh, bh, Bh, kh, vh, Lh(Oh.h.VERY_HIGH, [{
              ob: "treePalmLarge1",
              frequency: 45
            }, {
              ob: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(Vh.e.OASIS), this._heightmapSimplex = new xh.l([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${kh}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(hh, bh) {
            return !(this.worldGenerator.getDistToLakeEdge(hh, bh, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class ah extends Ih {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, Bh, `${xh}RedDesert`, Vh), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = bh["Red Sand"].id, this.lowsoilBlockType = bh["Red Sand"].id
          }
        }
        class Nh extends dh {
          constructor(hh, bh, Bh, kh, vh) {
            super(hh, bh, Bh, `${kh}Plains`, vh, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Lh(Oh.h.MEDIUM, wh, lh)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(Vh.e.PLAINS), this.topsoilBlockType = bh["Grass Block"].id, this.lowsoilBlockType = bh.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new xh.l([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${kh}PlainsBiomeHeightMap`)
          }
        }
        class gh extends Nh {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class Fh extends Nh {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, Bh, xh, Vh, Lh(Oh.h.MEDIUM, [{
              ob: "treeMapleLarge1",
              frequency: 6
            }, {
              ob: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class sh extends Nh {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, Bh, xh, Vh, Lh(Oh.h.MEDIUM, lh)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = bh.Snow.id, this.topwaterBlockType = bh.Ice.id
          }
        }
        class qh extends dh {
          constructor(hh, bh, Bh, Vh, kh) {
            super(hh, bh, Bh, `${Vh}Forest`, kh, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Lh(Oh.h.MEDIUM, Ch.ruins, Ch.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = bh["Grass Block"].id, this.lowsoilBlockType = bh.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new xh.l([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Vh}ForestBiomeHeightMap`)
          }
        }
        class zh extends qh {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class ch extends qh {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class Dh extends qh {
          constructor(hh, bh, Bh, xh, kh) {
            super(hh, bh, Bh, xh, kh, Lh(Oh.h.MEDIUM, Ch.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(Vh.e.AUTUMN)
          }
        }
        class jh extends qh {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, Bh, xh, Vh, Lh(Oh.h.HIGH, [{
              ob: "treeJungleLarge1",
              frequency: 20
            }, {
              ob: "treeJungleLarge2",
              frequency: 20
            }, {
              ob: "rockJungleLarge1",
              frequency: 8
            }, {
              ob: "rockJungleLarge2",
              frequency: 8
            }, {
              ob: "rockJungleLarge3",
              frequency: 8
            }, {
              ob: "rockJungleLarge4",
              frequency: 8
            }, {
              ob: "rockJungleLarge5",
              frequency: 8
            }, {
              ob: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = bh["Jungle Grass Block"].id
          }
        }
        class eh extends qh {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, Bh, xh, Vh, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Lh(Oh.h.MEDIUM, ih.ruins, ih.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = bh["Pine Grass Block"].id
          }
        }
        class Gh extends eh {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, Bh, xh, Vh), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = bh.Snow.id, this.topwaterBlockType = bh.Ice.id
          }
        }
        class yh extends qh {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, Bh, `${xh}Blue`, Vh), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class Ph extends qh {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, Bh, xh, Vh, Lh(Oh.h.MEDIUM, Ch.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class rh extends dh {
          constructor(hh, bh, Bh, Vh, kh) {
            super(hh, bh, Bh, `${Vh}RollingHills`, kh), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = bh["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new xh.l([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${Vh}RollingHillsBiomeHeightMap`)
          }
        }
        class Uh extends dh {
          constructor(hh, bh, Bh, Vh, kh) {
            super(hh, bh, Bh, `${Vh}SnowyMountains`, kh), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new xh.l([{
              amplitude: 80,
              frequency: .005
            }], `${Vh}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new xh.l([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${Vh}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new xh.l([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${Vh}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, xh.G)(this.ridgedNoiseOctave1) + (0, xh.G)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(hh, bh) {
            const Bh = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(hh, bh)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(hh, bh));
            return this.offsettedHeight + Bh + this.nonRidgedNoise.getOctaves(hh, bh)
          }
          getTopsoilBlock(hh, bh, Bh) {
            return bh > 80 ? this.blockMetadata.Snow.id : bh > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(hh, bh, Bh, xh) {
            return bh > 85 && bh >= xh - 2 ? this.blockMetadata.Snow.id : bh > 57 ? this.blockMetadata.Stone.id : bh > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class Ah extends Nh {
          constructor(hh, bh, Bh, Vh, kh) {
            super(hh, bh, Bh, Vh, kh, Lh(Oh.h.HIGH, [{
              ob: "treeSpectralLarge1",
              frequency: 4
            }, {
              ob: "treeSpectralLarge2",
              frequency: 4
            }, {
              ob: "rockSnowLarge1",
              frequency: 18
            }, {
              ob: "rockSnowLarge2",
              frequency: 18
            }, {
              ob: "rockSnowLarge3",
              frequency: 18
            }, {
              ob: "ruinSnowSmall1",
              frequency: 4
            }, {
              ob: "ruinSnowSmall2",
              frequency: 4
            }, {
              ob: "ruinSnowSmall3",
              frequency: 4
            }, {
              ob: "ruinSnowSmall4",
              frequency: 4
            }, {
              ob: "ruinSnowMedium1",
              frequency: 4
            }, {
              ob: "ruinSnowMedium2",
              frequency: 4
            }, {
              ob: "ruinSnowLarge1",
              frequency: 3
            }, {
              ob: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = bh["Packed Snow"].id, this.lowsoilBlockType = bh.Snow.id, this.topwaterBlockType = bh.Ice.id, this._heightmapSimplex = new xh.l([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Vh}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class Mh extends qh {
          constructor(hh, bh, Bh, Vh, kh) {
            super(hh, bh, Bh, Vh, kh, Lh(Oh.h.HIGH, [{
              ob: "treeSpectralLarge1",
              frequency: 8
            }, {
              ob: "treeSpectralLarge2",
              frequency: 8
            }, {
              ob: "rockSnowLarge1",
              frequency: 4
            }, {
              ob: "rockSnowLarge2",
              frequency: 4
            }, {
              ob: "rockSnowLarge3",
              frequency: 4
            }, {
              ob: "ruinSnowSmall1",
              frequency: 6
            }, {
              ob: "ruinSnowSmall2",
              frequency: 6
            }, {
              ob: "ruinSnowSmall3",
              frequency: 6
            }, {
              ob: "ruinSnowSmall4",
              frequency: 6
            }, {
              ob: "ruinSnowMedium1",
              frequency: 4
            }, {
              ob: "ruinSnowMedium2",
              frequency: 4
            }, {
              ob: "ruinSnowLarge1",
              frequency: 3
            }, {
              ob: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = bh["Packed Snow"].id, this.lowsoilBlockType = bh.Snow.id, this.topwaterBlockType = bh.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new xh.l([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Vh}FrozenBadlandsForestHeightMap`)
          }
        }
        class Eh extends dh {
          constructor(hh, bh, Bh, kh, Oh, vh) {
            super(hh, bh, Bh, `${kh}Custom_${vh.zb}_${vh.cb}`, Oh), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, Vh.E)(vh.zb, bh), this.lowsoilBlockType = (0, Vh.E)(vh.cb, bh), this._heightmapSimplex = new xh.l([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${kh}CustomBiomeHeightMap`)
          }
        }
      },
      66972: (hh, bh, Bh) => {
        Bh.d(bh, {
          c: () => nh,
          e: () => th,
          g: () => Hh,
          j: () => Wh
        });
        var xh = Bh(66909),
          Vh = Bh(66926),
          kh = Bh(66848),
          Oh = Bh(419),
          vh = Bh(66839),
          Zh = Bh(4618),
          Rh = Bh(66907);
        class nh {
          constructor(hh, bh, Bh, Vh, Oh, Zh) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.sb = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.KW = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = Bh, this.blockMetadata = Oh, this.KW = Vh, this.biomePointGen = new vh.d("biome", 150, !1, !0, Bh, 3, Vh), this.biomeOffsetSimplex = new kh.l([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${Bh}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, kh.G)(this.biomeOffsetSimplex)), this.baseBiome = new xh.d(Vh, Oh, hh, Bh, {
              oreGenerator: bh
            }), this.baseBiome.init(), this.sb = Zh, this.anyStrata = Zh.some((hh => {
              let {
                biome: bh
              } = hh;
              return bh.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.sb.length);
            for (let xh = 0; xh < this.sb.length; xh++) {
              const hh = this.sb[xh],
                {
                  biome: bh,
                  frequency: Bh,
                  altBiome: Vh
                } = hh;
              if (this.biomeFrequencies[xh] = Bh, null !== Vh) {
                if (Vh.init(), Vh.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${xh}`);
                let hh = !1;
                for (let bh = 0; bh < this.sb.length; bh++)
                  if (this.sb[bh].biome === Vh) {
                    hh = !0;
                    break
                  } if (!hh) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${xh}`)
              } else if (bh.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${xh}`);
              this.biomesTotalFrequency += Bh, bh.init()
            }
          }
          generate(hh, bh) {
            const [Bh, xh] = this.getBiomeOffsets(hh, bh), Vh = this.biomePointGen.getKClosestPointsWithWeights(hh + Bh, bh + xh, 60), kh = [];
            for (let Oh = 0; Oh < Vh.length; Oh++) {
              const hh = Vh[Oh],
                {
                  biome: bh,
                  biomeId: Bh
                } = this.getBiomeForBiomePoint(hh.pt),
                xh = {
                  weight: hh.weight,
                  biome: bh,
                  biomeId: Bh,
                  biomeModifiers: null
                };
              0 === Oh && (xh.biomeModifiers = this.getBiomeModifiersForBiomePoint(hh.pt)), kh.push(xh)
            }
            return kh
          }
          getBiome(hh, bh) {
            const [Bh, xh] = this.getBiomeOffsets(hh, bh), Vh = this.biomePointGen.getClosestPoint(hh + Bh, bh + xh);
            return this.getBiomeForBiomePoint(Vh)
          }
          regionMayHaveScatteredLakes(hh, bh) {
            const Bh = this.biomePointGen.gridSize;
            if (hh >= this.lastScatteredLakeCellX * Bh + this.biomeOffsetBound && hh < (this.lastScatteredLakeCellX + 1) * Bh - this.biomeOffsetBound && bh >= this.lastScatteredLakeCellZ * Bh + this.biomeOffsetBound && bh < (this.lastScatteredLakeCellZ + 1) * Bh - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [xh, Vh] = this.getBiomeOffsets(hh, bh), kh = hh + xh, Oh = bh + Vh, vh = this.biomePointGen.getCellCoordFromGlobalCoord(kh, Oh), Zh = vh[0], Rh = vh[1];
            if (Zh === this.lastScatteredLakeCellX && Rh === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let nh = !1;
            for (const oh of this.biomePointGen.getPointsAroundPoint(kh, Oh))
              if (this.getBiomeForBiomePoint(oh).biome.hasScatteredLakes) {
                nh = !0;
                break
              } return this.lastScatteredLakeCellX = Zh, this.lastScatteredLakeCellZ = Rh, this.lastScatteredLakeCellResult = nh, nh
          }
          regionMayHaveVeryHighSurfacePrefabs(hh, bh, Bh, xh) {
            const kh = this.biomePointGen.gridSize,
              Oh = Math.floor((hh - this.biomeOffsetBound) / kh),
              vh = Math.floor((bh - this.biomeOffsetBound) / kh),
              Zh = Math.floor((Bh + this.biomeOffsetBound) / kh),
              Rh = Math.floor((xh + this.biomeOffsetBound) / kh);
            for (let nh = Oh; nh <= Zh; nh++)
              for (let hh = vh; hh <= Rh; hh++) {
                const bh = this.biomePointGen.getPointsAroundPoint(nh * kh, hh * kh);
                let Bh = this.veryHighSurfacePrefabCells.get(bh);
                if (void 0 === Bh) {
                  Bh = !1;
                  for (const hh of bh)
                    if (this.getBiomeForBiomePoint(hh).biome.hasPrefabs(Vh.i.SURFACE, Vh.h.VERY_HIGH)) {
                      Bh = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(bh, Bh)
                }
                if (Bh) return !0
              }
            return !1
          }
          getBiomeOffsets(hh, bh) {
            if (hh === this.lastBiomeOffsetAtX && bh === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const Bh = Math.floor(this.biomeOffsetSimplex.getOctaves(hh, bh)),
              xh = Math.floor(this.biomeOffsetSimplex.getOctaves(hh + 500, bh + 860));
            return this.lastBiomeOffsetAtX = hh, this.lastBiomeOffsetAtZ = bh, this.lastBiomeOffsets[0] = Bh, this.lastBiomeOffsets[1] = xh, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(hh) {
            if (this.mostRecentlyAccessedBiome && hh[0] === this.mostRecentlyAccessedPtForBiome[0] && hh[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const bh = (0, Rh.f)(hh[0], hh[1]);
            let Bh = this.biomesByPoint.get(bh);
            return void 0 === Bh && (Bh = this.pickBiomeForBiomePoint(hh), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(bh, Bh)), this.mostRecentlyAccessedBiome = Bh, this.mostRecentlyAccessedPtForBiome[0] = hh[0], this.mostRecentlyAccessedPtForBiome[1] = hh[1], Bh
          }
          pickBiomeForBiomePoint(hh) {
            const bh = Math.max(Math.abs(hh[0]), Math.abs(hh[1])),
              Bh = new Zh.l(`${hh[0]}|${hh[1]}|${this.seed}`);
            let xh = Th(this.biomeFrequencies, this.biomesTotalFrequency, Bh),
              Vh = this.sb[xh].biome;
            if (bh < Vh.minDistanceFromOrigin) {
              Vh = this.sb[xh].altBiome;
              for (let hh = 0; hh < this.sb.length; hh++)
                if (this.sb[hh].biome === Vh) {
                  xh = hh;
                  break
                }
            }
            return {
              biome: Vh,
              biomeId: xh
            }
          }
          getBiomeModifiersForBiomePoint(hh) {
            if (this.mostRecentlyAccessedModifier && hh[0] === this.mostRecentlyAccessedModifierPt[0] && hh[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: bh
            } = this.getBiomeForBiomePoint(hh), {
              Db: Bh,
              stoneFrequencies: xh,
              stonesTotalFrequency: Vh
            } = this.sb[bh], kh = {
              stoneTypeId: Bh[Th(xh, Vh, new Zh.l(`${hh[0]}|${hh[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = kh, this.mostRecentlyAccessedModifierPt[0] = hh[0], this.mostRecentlyAccessedModifierPt[1] = hh[1], kh
          }
          getBiomeInfoForChunkFill(hh, bh, Bh) {
            const xh = {
              biomeIds: new kh.h(this.KW, [hh, bh]),
              stoneTypeIds: new kh.h(this.KW, [hh, bh])
            };
            for (let Vh = hh; Vh < hh + this.KW; Vh++)
              for (let hh = bh; hh < bh + this.KW; hh++) xh.biomeIds.set(Vh, hh, Bh.biomeId(Vh, hh)), xh.stoneTypeIds.set(Vh, hh, Bh.stoneTypeId(Vh, hh));
            return xh
          }
          getBiomeFromId(hh) {
            return this.sb[hh].biome
          }
        }

        function oh(hh) {
          let bh = 0;
          const Bh = [];
          for (const xh of hh) bh += xh.frequency, Bh.push(xh.frequency);
          return {
            Db: hh,
            stoneFrequencies: Bh,
            stonesTotalFrequency: bh
          }
        }

        function Wh(hh) {
          return oh(function(hh) {
            return [{
              stoneId: hh.Stone.id,
              frequency: 100
            }, {
              stoneId: hh.Andesite.id,
              frequency: 4
            }, {
              stoneId: hh.Diorite.id,
              frequency: 2
            }, {
              stoneId: hh.Granite.id,
              frequency: 1
            }]
          }(hh))
        }

        function Th(hh, bh, Bh) {
          const xh = Bh.next() * bh;
          let Vh = 0,
            kh = 0;
          for (; Vh <= xh;) Vh += hh[kh], kh++;
          return kh - 1
        }

        function Hh(hh) {
          let {
            KW: bh,
            blockMetadata: Bh,
            worldGenerator: Vh,
            seed: kh,
            biomeOpts: Oh
          } = hh;
          const vh = new xh.j(bh, Bh, Vh, kh, Oh),
            Zh = new xh.t(bh, Bh, Vh, kh, Oh),
            Rh = new xh.y(bh, Bh, Vh, kh, Oh),
            nh = new xh.H(bh, Bh, Vh, kh, Oh),
            oh = new xh.C(bh, Bh, Vh, kh, Oh),
            Th = new xh.l(bh, Bh, Vh, kh, Oh),
            Hh = new xh.E(bh, Bh, Vh, kh, Oh),
            th = new xh.z(bh, Bh, Vh, kh, Oh),
            fh = new xh.A(bh, Bh, Vh, kh, Oh),
            Xh = new xh.R(bh, Bh, Vh, kh, Oh),
            Kh = new xh.r(bh, Bh, Vh, kh, Oh),
            mh = new xh.b(bh, Bh, Vh, kh, Oh),
            wh = new xh.J(bh, Bh, Vh, kh, Oh),
            lh = new xh.N(bh, Bh, Vh, kh, Oh),
            Ch = new xh.e(bh, Bh, Vh, kh, Oh),
            ih = new xh.g(bh, Bh, Vh, kh, Oh),
            Yh = new xh.V(bh, Bh, Vh, kh, Oh),
            Qh = new xh.Y(bh, Bh, Vh, kh, Oh),
            Lh = new xh.w(bh, Bh, Vh, kh, Oh),
            ph = new xh.p(bh, Bh, Vh, kh, Oh),
            dh = new xh.n(bh, Bh, Vh, kh, Oh),
            Ih = Wh(Bh);
          return [{
            biome: Kh,
            frequency: 2,
            altBiome: Th
          }, {
            biome: vh,
            frequency: 23,
            altBiome: null
          }, {
            biome: Rh,
            frequency: 8,
            altBiome: null
          }, {
            biome: ph,
            frequency: 2,
            altBiome: oh
          }, {
            biome: Zh,
            frequency: 1,
            altBiome: null
          }, {
            biome: nh,
            frequency: 4,
            altBiome: null
          }, {
            biome: Kh,
            frequency: 6,
            altBiome: Th
          }, {
            biome: oh,
            frequency: 62,
            altBiome: null
          }, {
            biome: ph,
            frequency: 2,
            altBiome: oh
          }, {
            biome: Lh,
            frequency: 4,
            altBiome: null
          }, {
            biome: Qh,
            frequency: 2,
            altBiome: null
          }, {
            biome: Yh,
            frequency: 4,
            altBiome: null
          }, {
            biome: Th,
            frequency: 16,
            altBiome: null
          }, {
            biome: ih,
            frequency: 4,
            altBiome: null
          }, {
            biome: th,
            frequency: 6,
            altBiome: null
          }, {
            biome: mh,
            frequency: 6,
            altBiome: null
          }, {
            biome: Hh,
            frequency: 24,
            altBiome: null
          }, {
            biome: dh,
            frequency: 2,
            altBiome: Th
          }, {
            biome: ih,
            frequency: 2,
            altBiome: null
          }, {
            biome: Kh,
            frequency: 4,
            altBiome: Th
          }, {
            biome: fh,
            frequency: 12,
            altBiome: Th
          }, {
            biome: dh,
            frequency: 2,
            altBiome: Th
          }, {
            biome: Xh,
            frequency: 2,
            altBiome: Th
          }, {
            biome: wh,
            frequency: 32,
            altBiome: null
          }, {
            biome: lh,
            frequency: 16,
            altBiome: null
          }, {
            biome: Ch,
            frequency: 4,
            altBiome: null
          }].map((hh => ({
            ...hh,
            ...Ih
          })))
        }

        function th(hh, bh) {
          let {
            KW: Bh,
            blockMetadata: Vh,
            worldGenerator: kh,
            seed: vh,
            biomeOpts: Zh
          } = bh;
          if (0 === hh.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return hh.map((hh => {
            const bh = new xh.i(Bh, Vh, kh, vh, Zh, hh),
              Rh = hh.Db.map((hh => ({
                stoneId: (0, Oh.E)(hh.blockName, Vh),
                frequency: hh.frequency
              })));
            return {
              biome: bh,
              frequency: hh.frequency,
              altBiome: null,
              ...oh(Rh)
            }
          }))
        }
      },
      66959: (hh, bh, Bh) => {
        Bh.d(bh, {
          e: () => Xh
        });
        var xh = Bh(66926),
          Vh = Bh(66848),
          kh = Bh(2185),
          Oh = Bh.n(kh),
          vh = Bh(419),
          Zh = Bh(66803),
          Rh = Bh.n(Zh),
          nh = Bh(43702),
          oh = Bh(66935),
          Wh = Bh(66939),
          Th = Bh(66946);

        function Hh(hh, bh, Bh) {
          const xh = new Wh.c;
          for (const Vh of Bh) {
            const hh = xh.get(Vh.chunkX, Vh.chunkY, Vh.chunkZ);
            if (!(0, vh.K)(hh)) throw new Error(`Duplicate chunk at ${Vh.chunkX}, ${Vh.chunkY}, ${Vh.chunkZ}`);
            xh.set(Vh.chunkX, Vh.chunkY, Vh.chunkZ, Vh.rle)
          }
          return new oh.d(hh, {
            x: 0,
            y: 0,
            z: 0
          }, bh, xh)
        }
        const th = {
            platformStone: Hh("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Th.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Th.c)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Th.c)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Th.c)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: Hh("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Th.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Th.c)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Th.c)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Th.c)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          fh = [];
        class Xh {
          constructor(hh, bh) {
            this.KW = bh, this.chunkToFixedPointPrefabs = void 0;
            const Bh = {},
              xh = bh + mh;
            for (const {
                ob: Vh,
                x: kh,
                y: Oh,
                z: vh
              }
              of hh) {
              const hh = th[Vh];
              if (void 0 === hh) throw new Error(`Fixed-point prefab "${Vh}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: Zh
              } = hh, Rh = Zh.x, nh = Zh.y, oh = Zh.z, Wh = kh - (Rh >> 1), Th = vh - (oh >> 1), Hh = Wh + Rh - 1, fh = Th + oh - 1, Xh = {
                schematic: hh,
                bottomLeftX: Wh,
                bottomLeftZ: Th,
                floorY: Oh,
                ceilingY: Oh + nh - 1,
                topRightX: Hh,
                topRightZ: fh
              }, Kh = Wh - xh, mh = Hh + xh, wh = Th - xh, lh = fh + xh, Ch = Math.floor(Kh / bh) * bh, ih = Math.floor(wh / bh) * bh;
              for (let xh = Ch; xh <= mh; xh += bh)
                for (let hh = ih; hh <= lh; hh += bh) {
                  const bh = this.getKeyForChunk(xh, hh);
                  Bh[bh] ??= [], Bh[bh].push(Xh)
                }
            }
            this.chunkToFixedPointPrefabs = Bh
          }
          fixedPointPrefabsForChunk(hh, bh) {
            var Bh;
            return null !== (Bh = this.chunkToFixedPointPrefabs[this.getKeyForChunk(hh, bh)]) && void 0 !== Bh ? Bh : fh
          }
          getFixedPointPrefabInfoForChunk(hh, bh) {
            const Bh = this.getKeyForChunk(hh, bh),
              kh = this.chunkToFixedPointPrefabs[Bh];
            if (void 0 === kh) return {
              fixedPointPrefabsForChunk: fh,
              nearestFixedPrefabInfoForChunk: null
            };
            const Oh = new Kh(kh);
            return {
              fixedPointPrefabsForChunk: kh,
              nearestFixedPrefabInfoForChunk: Vh.t.create(this.KW, [hh, bh], xh.f.NumFields, Oh)
            }
          }
          static smoothHeightmapForFixedPointPrefab(hh, bh, Bh, Vh) {
            if (null === Vh) return null;
            const kh = Vh.getOrGenerate(hh, bh, xh.f.DistanceToNearestFixedPrefab);
            if (kh > mh) return null;
            let Oh = kh / mh;
            Oh *= Oh;
            const vh = Vh.getOrGenerate(hh, bh, xh.f.HeightOfNearestFixedPrefab);
            return Math.floor(Bh * Oh + (1 - Oh) * vh)
          }
          static isNearFixedPointPrefab(hh, bh, Bh) {
            if (null === Bh) return !1;
            return Bh.getOrGenerate(hh, bh, xh.f.DistanceToNearestFixedPrefab) <= mh
          }
          static isWithinFixedPointPrefab(hh, bh, Bh) {
            if (null === Bh) return !1;
            return 0 === Bh.getOrGenerate(hh, bh, xh.f.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(hh, bh, Bh, xh, Vh) {
            const {
              bottomLeftX: kh,
              bottomLeftZ: Oh,
              floorY: vh,
              ceilingY: Zh,
              topRightX: Rh,
              topRightZ: nh
            } = xh;
            if (hh < kh || Rh < hh || bh < vh || Zh < bh || Bh < Oh || nh < Bh) return 0;
            const oh = hh - kh,
              Wh = bh - vh,
              Th = Bh - Oh;
            return Vh.get(oh, Wh, Th)
          }
          getKeyForChunk(hh, bh) {
            return `${hh}|${bh}`
          }
          static getDecodedPrefabSchematic(hh) {
            const bh = hh.name,
              Bh = Xh.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(bh);
            if (!(0, vh.K)(Bh)) return Bh;
            const {
              dimensions: xh
            } = hh, Vh = Rh()(new Uint16Array(xh.x * xh.y * xh.z), [xh.x, xh.y, xh.z]);
            for (let kh = 0; kh < xh.x; kh += vh.z)
              for (let bh = 0; bh < xh.y; bh += vh.z)
                for (let Bh = 0; Bh < xh.z; Bh += vh.z) {
                  const Oh = Rh()(new Uint16Array(vh.z * vh.z * vh.z), [vh.z, vh.z, vh.z]),
                    Zh = hh.getRLEChunk((0, vh.R)(kh), (0, vh.R)(bh), (0, vh.R)(Bh));
                  nh.decode(Zh, Oh.data);
                  const oh = Math.min(vh.z, xh.x - kh),
                    Wh = Math.min(vh.z, xh.y - bh),
                    Th = Math.min(vh.z, xh.z - Bh);
                  for (let hh = 0; hh < oh; hh++)
                    for (let xh = 0; xh < Wh; xh++)
                      for (let vh = 0; vh < Th; vh++) {
                        const Zh = Oh.get(hh, xh, vh),
                          Rh = kh + hh,
                          nh = bh + xh,
                          oh = Bh + vh;
                        Vh.set(Rh, nh, oh, Zh)
                      }
                }
            return Xh.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(bh, Vh), Vh
          }
        }
        Xh.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(Oh())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class Kh {
          constructor(hh) {
            this.fixedPointPrefabsForChunk = hh
          }
          generateAndSet(hh, bh, Bh) {
            let Vh = mh + 1,
              kh = 0;
            for (const xh of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: Bh,
                bottomLeftZ: Oh,
                topRightX: vh,
                topRightZ: Zh
              } = xh, Rh = Math.max(Bh - hh, 0, hh - vh) + Math.max(Oh - bh, 0, bh - Zh);
              Rh < Vh && (Vh = Rh, kh = xh.floorY)
            }
            Bh.set(hh, bh, xh.f.DistanceToNearestFixedPrefab, Vh), Bh.set(hh, bh, xh.f.HeightOfNearestFixedPrefab, kh)
          }
        }
        const mh = 12
      },
      66918: (hh, bh, Bh) => {
        Bh.d(bh, {
          b: () => Oh
        });
        var xh = Bh(66848),
          Vh = Bh(66839),
          kh = Bh(4618);
        class Oh {
          constructor(hh, bh, Bh, xh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th) {
            let {
              cactusChance: fh,
              maxCactusHeight: Xh
            } = Hh;
            this.columnRandom = new kh.l(""), this.flowerPatchRandom = new kh.l(""), this.cactusRandom = new kh.l(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.KW = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = hh, this.seed = Bh, this.grassChance = xh, this.tallGrassChance = Oh, this.cornChance = vh, this.spectralGrassChance = Zh, this.pineGrassChance = Rh, this.pineFernChance = nh, this.jungleTallGrassChance = oh, this.catnipChance = Wh, this.autumnFernChance = Th, this.cactusChance = fh, this.maxCactusHeight = Xh, this.KW = bh, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: th.dandelionChance,
              insidePatchSpawnChance: th.defaultFlowerInsidePatchSpawnChance,
              patchRadius: th.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: th.poppyChance,
              insidePatchSpawnChance: th.defaultFlowerInsidePatchSpawnChance,
              patchRadius: th.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: th.forgetMeNotChance,
              insidePatchSpawnChance: th.defaultFlowerInsidePatchSpawnChance,
              patchRadius: th.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: th.redTulipChance,
              insidePatchSpawnChance: th.defaultFlowerInsidePatchSpawnChance,
              patchRadius: th.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: th.pinkTulipChance,
              insidePatchSpawnChance: th.defaultFlowerInsidePatchSpawnChance,
              patchRadius: th.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: th.whiteTulipChance,
              insidePatchSpawnChance: th.defaultFlowerInsidePatchSpawnChance,
              patchRadius: th.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: th.orangeTulipChance,
              insidePatchSpawnChance: th.defaultFlowerInsidePatchSpawnChance,
              patchRadius: th.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: th.daisyChance,
              insidePatchSpawnChance: th.defaultFlowerInsidePatchSpawnChance,
              patchRadius: th.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: th.alliumChance,
              insidePatchSpawnChance: th.defaultFlowerInsidePatchSpawnChance,
              patchRadius: th.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: th.shadowRoseChance,
              insidePatchSpawnChance: th.defaultFlowerInsidePatchSpawnChance,
              patchRadius: th.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: th.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: th.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: th.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: th.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: th.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: th.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: th.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: th.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: th.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: th.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: th.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: th.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: th.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: th.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: th.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: th.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: Vh
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, Vh);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: Vh
              }
              of this.flowerInfos) this.totalFlowerPatchChance += Vh;
            this.doFlowerGen = null !== th.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new Vh.d("flwrPtch", th.flowerPatchDistApart, !1, !0, Bh, 4, bh)), this.grassId = hh.Grass.id, this.tallGrassId = hh["Tall Grass"].id, this.tallGrassTopId = hh["Tall Grass|Top"].id, this.cornSeedsId = hh["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = hh["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = hh["Spectral Grass"].id, this.pineGrassId = hh["Pine Grass"].id, this.pineFernId = hh["Pine Fern"].id, this.jungleTallGrassId = hh["Jungle Tall Grass"].id, this.jungleTallGrassTopId = hh["Jungle Tall Grass|Top"].id, this.catnipId = hh.Catnip.id, this.autumnFernId = hh["Autumn Fern"].id, this.cactusId = hh.Cactus.id, this.fatCactusId = hh["Fat Cactus"].id
          }
          addBiomeFloraToColumn(hh, bh, Bh, Vh, kh, Oh, vh) {
            if (vh + 3 >= kh && vh + 1 < kh + this.KW) {
              const Zh = this.columnRandom;
              Zh.reseed(`${Vh}${Oh}${this.seed}flora`);
              const Rh = Zh.next();
              if (Rh < this.grassChance) {
                const xh = vh + 1 - kh;
                0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.grassId)
              } else {
                if (Rh < this.grassChance + this.tallGrassChance) {
                  {
                    const xh = vh + 1 - kh;
                    0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.tallGrassId)
                  } {
                    const xh = vh + 2 - kh;
                    0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.tallGrassTopId)
                  }
                  return
                }
                if (Rh < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const xh = vh + 1 - kh;
                    0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.cornSeedsId)
                  } {
                    const xh = vh + 2 - kh;
                    0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.cornPlantId)
                  } {
                    const xh = vh + 3 - kh;
                    0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.cornPlantId)
                  }
                  return
                }
                if (Rh < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const xh = vh + 1 - kh;
                  0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.spectralGrassId)
                } else if (Rh < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const xh = vh + 1 - kh;
                  0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.pineGrassId)
                } else if (Rh < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const xh = vh + 1 - kh;
                  0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.pineFernId)
                } else {
                  if (Rh < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const xh = vh + 1 - kh;
                      0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.jungleTallGrassId)
                    } {
                      const xh = vh + 2 - kh;
                      0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (Rh < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const xh = vh + 1 - kh;
                    0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.catnipId)
                  } else if (Rh < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const xh = vh + 1 - kh;
                    0 <= xh && xh < this.KW && hh.set(Vh - bh, xh, Oh - Bh, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && vh + 1 >= kh) {
                const Rh = this.flowerPatchPointGen.getClosestPoint(Vh, Oh),
                  nh = (0, xh.I)(Rh, Vh, Oh);
                if (nh < this.maxPatchRadius) {
                  const xh = this.flowerPatchRandom;
                  xh.reseed(`${Rh[0]}${Rh[1]}${this.seed}flowerpatch`);
                  const oh = Math.floor(xh.next() * this.totalFlowerPatchChance);
                  let Wh = 0,
                    Th = 0;
                  for (; Wh <= oh;) Wh += this.flowerInfos[Th].patchChance, Th++;
                  const Hh = this.flowerInfos[Th - 1];
                  if (nh < Hh.patchRadius && Zh.next() < Hh.insidePatchSpawnChance) {
                    const xh = Hh.flower;
                    hh.set(Vh - bh, vh + 1 - kh, Oh - Bh, this.blockMetadata[xh].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const xh = this.cactusRandom;
              xh.reseed(`${Vh}${Oh}${this.seed}cactus`);
              const Zh = xh.next();
              if (Zh < this.cactusChance) {
                const Rh = Math.floor(xh.next() * (this.maxCactusHeight - 1)) + 1,
                  nh = Math.min(vh + Rh + 1, kh + this.KW),
                  oh = Zh < this.cactusChance * (2 / 3);
                for (let xh = Math.max(vh + 1, kh); xh < nh; xh++) hh.set(Vh - bh, xh - kh, Oh - Bh, oh ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66953: (hh, bh, Bh) => {
        Bh.d(bh, {
          c: () => nh,
          e: () => Rh,
          f: () => Zh
        });
        var xh = Bh(66848),
          Vh = Bh(66926),
          kh = Bh(66824),
          Oh = Bh(66959),
          vh = Bh(66966);

        function Zh(hh) {
          return new xh.l([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${hh}GlobalHeightmapOffset`)
        }
        class Rh {
          constructor(hh) {
            this.globalHeightmap = hh
          }
          getNoWaterHeightmapVal(hh, bh, Bh) {
            const xh = hh,
              Vh = bh;
            let kh = 0;
            for (const {
                biome: vh,
                weight: Zh
              }
              of Bh) kh += vh.getHeightmapVal(xh, Vh) * Zh;
            const Oh = this.globalHeightmap.getOctaves(xh, Vh);
            return Math.floor(kh) + Math.floor(Oh)
          }
        }
        class nh {
          constructor(hh, bh, Bh, xh, Vh, kh) {
            this.closestBiomesForChunk = hh, this.nearestFixedPrefabInfoForChunk = bh, this.noWaterHeightmapGenerator = Bh, this.heightmapPerturb = xh, this.waterBodyGenerator = Vh, this.caveFree = kh
          }
          generateAndSet(hh, bh, Bh) {
            const xh = this.closestBiomesForChunk.getOrGenerate(hh, bh),
              Vh = Math.floor(this.heightmapPerturb.getOctaves(hh, bh)),
              Oh = Math.floor(this.heightmapPerturb.getOctaves(hh + 200, bh + 778)),
              vh = this.waterBodyGenerator.columnMayHaveScatteredLakes(xh, hh, bh),
              Zh = this.getWithWaterHeightmapVal(hh + Vh, bh + Oh, xh, vh);
            let {
              groundHeight: Rh,
              waterHeight: nh,
              cavesAllowedBelowY: oh,
              isLake: Wh
            } = Zh;
            const Th = xh[0].biome.carveGround(hh, bh, Rh);
            null !== Th && (Rh = Th, nh = kh.u, oh = Th - kh.g, Wh = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(hh, bh, Vh, Oh, Bh, Rh, nh, oh, Wh)
          }
          getWithWaterHeightmapVal(hh, bh, Bh, xh) {
            const Vh = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(hh, bh, Bh),
              {
                distFromWater: Oh,
                waterRadius: vh,
                waterHeight: Zh,
                waterbedHeight: Rh,
                isLake: nh,
                needOutsideWaterDist: oh
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(hh, bh, xh);
            let Wh = 0,
              Th = kh.u,
              Hh = kh.m,
              th = 0;
            const fh = vh + oh;
            if (Oh <= fh) {
              const hh = vh + 4,
                bh = Zh + 2;
              if (Oh <= vh) {
                let hh = Oh / vh;
                nh ? (hh *= hh * hh, Wh = Math.floor(Rh + (Zh - Rh) * hh - 2)) : (hh *= hh, Wh = Math.floor(Rh + (Zh - Rh) * hh)), Th = Zh, th = nh ? 1 : 0;
                const bh = Bh[0].biome.waterKept;
                bh < 1 && (Th = Rh + Math.floor((Zh - Rh) * bh), Wh >= Th && (Th = kh.u, th = kh.k))
              } else if (Oh <= hh) {
                const Bh = (Oh - vh) / (hh - vh);
                Wh = Zh + Math.ceil((bh - Zh) * Bh)
              } else {
                const Bh = (Oh - hh) / (fh - hh);
                Wh = bh + Math.ceil((Vh - bh) * Bh)
              }
              Hh = Wh - kh.g
            } else Wh = Vh;
            return {
              groundHeight: Wh,
              waterHeight: Th,
              cavesAllowedBelowY: Hh,
              isLake: th
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(hh, bh, Bh, xh, vh, Zh, Rh, nh, oh) {
            const Wh = Oh.e.smoothHeightmapForFixedPointPrefab(Math.round(hh + Bh / 4), Math.round(bh + xh / 4), Zh, this.nearestFixedPrefabInfoForChunk);
            null !== Wh && Rh > (Zh = Wh) && (Rh = kh.u, oh = 0), vh.set(hh, bh, Vh.d.GroundHeight, Zh), vh.set(hh, bh, Vh.d.WaterHeight, Rh), vh.set(hh, bh, Vh.d.CavesAllowedBelowY, nh), vh.set(hh, bh, Vh.d.IsLake, oh), this.shouldCurtailCave(hh, bh, null !== Wh) && vh.set(hh, bh, Vh.d.CavesAllowedBelowY, Zh - kh.g)
          }
          shouldCurtailCave(hh, bh, Bh) {
            return Bh || (0, vh.f)(this.caveFree, hh, bh)
          }
        }
      },
      66839: (hh, bh, Bh) => {
        Bh.d(bh, {
          d: () => nh
        });
        var xh = Bh(66848),
          Vh = Bh(66860),
          kh = Bh.n(Vh),
          Oh = Bh(4618),
          vh = Bh(66907),
          Zh = Bh(66857);
        const Rh = new vh.b("point cells", 500, 6e4);
        class nh {
          constructor(hh, bh, Bh, xh, Vh, kh, Oh) {
            let vh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              nh = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              oh = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = hh, this.seed = Vh, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = Rh.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, Zh.$)(), console.assert(Number.isInteger(bh)), this.minDist = bh, this.variableDensitySettings = vh, this.customCellGap = oh, this.useJitteredGrid = nh, this.gridSize = Math.floor(Math.sqrt(kh * Math.pow(bh, 2))), nh) {
              const hh = this.gridSize % bh;
              0 !== hh && (this.gridSize += bh - hh)
            } else {
              const hh = this.gridSize % Oh;
              0 !== hh && (this.gridSize += Oh - hh)
            }
            this.useIsPoint = Bh, this.useKthClosestPoint = xh
          }
          assertReachableFromChunkCentre(hh, bh) {
            const Bh = hh / 2 + bh - 1;
            if (this.gridSize < Bh) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${Bh} (chunkSize=${hh}, halfBox=${bh}). Points near chunk edges would be missed.`)
          }
          isPoint(hh, bh) {
            const Bh = this.getCellCoordFromGlobalCoord(hh, bh),
              {
                pointsSet: xh
              } = this.getCell(Bh[0], Bh[1]);
            return !!xh.has((0, vh.f)(hh, bh))
          }
          getClosestPoint(hh, bh) {
            const Bh = this.getCellCoordFromGlobalCoord(hh, bh),
              Vh = this.getCell(Bh[0], Bh[1]),
              kh = this._getPointsSurroundingCell(Bh, Vh);
            let Oh = [0, 0],
              vh = 1e4;
            for (const Zh of kh) {
              const Bh = (0, xh.M)(Zh, hh, bh);
              Bh < vh && (Oh = Zh, vh = Bh)
            }
            return Oh
          }
          getKClosestPointsWithWeights(hh, bh, Bh) {
            const xh = this.getCellCoordFromGlobalCoord(hh, bh),
              Vh = this.getCell(xh[0], xh[1]);
            return this._getPointsSurroundingCell(xh, Vh), this._getClosestPointsForGeneratedCell(Vh, hh, bh, Bh)
          }
          getPointsAroundPoint(hh, bh) {
            const Bh = this.getCellCoordFromGlobalCoord(hh, bh),
              xh = this.getCell(Bh[0], Bh[1]);
            return this._getPointsSurroundingCell(Bh, xh)
          }
          _getPointsSurroundingCell(hh, bh) {
            if (!bh.surroundingPoints) {
              const kh = [...bh.points];
              for (let bh = hh[0] - 1; bh <= hh[0] + 1; bh++)
                for (let Oh = hh[1] - 1; Oh <= hh[1] + 1; Oh++) xh = bh, Vh = Oh, ((Bh = hh)[0] !== xh || Bh[1] !== Vh) && kh.push(...this.getCell(bh, Oh).points);
              bh.surroundingPoints = kh
            }
            var Bh, xh, Vh;
            return bh.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(hh, bh, Bh, Vh) {
            let kh = [0, 0],
              Oh = 1e5;
            for (const Rh of hh.surroundingPoints) {
              const hh = (0, xh.M)(Rh, bh, Bh);
              hh < Oh && (kh = Rh, Oh = hh)
            }
            const vh = [{
              pt: kh,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let Zh = Vh;
            for (let Rh = 0; Rh < hh.surroundingPoints.length; Rh++) {
              const nh = hh.surroundingPoints[Rh];
              if (nh[0] === kh[0] && nh[1] === kh[1]) continue;
              const oh = (0, xh.M)(nh, bh, Bh) - Oh;
              oh < Vh && (vh.push({
                pt: nh,
                distDiffFromFirstPt: oh,
                weight: 0
              }), Zh += Vh - oh)
            }
            for (const xh of vh) xh.weight = (Vh - xh.distDiffFromFirstPt) / Zh;
            return vh
          }
          getCellCoordFromGlobalCoord(hh, bh) {
            return this._tempCellCoord[0] = Math.floor(hh / this.gridSize), this._tempCellCoord[1] = Math.floor(bh / this.gridSize), this._tempCellCoord
          }
          getCell(hh, bh) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === hh && this.mostRecentlyAccessedCell.coord[1] === bh) return this.mostRecentlyAccessedCell;
            const Bh = this.cachedCells.get(hh, bh);
            if (Bh) return this.mostRecentlyAccessedCell = Bh, Bh;
            const {
              points: xh,
              pointsSet: Vh
            } = this.generateRandomPointsForCell(hh, bh), kh = {
              coord: [hh, bh],
              points: xh,
              pointsSet: Vh,
              surroundingPoints: null
            };
            return this.cachedCells.set(hh, bh, kh), this.mostRecentlyAccessedCell = kh, kh
          }
          generateRandomPointsForCell(hh, bh) {
            const Bh = hh * this.gridSize,
              xh = bh * this.gridSize;
            let Vh;
            const Zh = this.useJitteredGrid ? null : this.poissonCell(hh, bh, Bh, xh),
              Rh = null === Zh ? null : this.backendPoints(Zh, Bh, xh);
            if (null !== Rh) {
              Vh = [];
              for (let hh = 0; hh + 1 < Rh.length; hh += 2) Vh.push([Rh[hh], Rh[hh + 1]])
            } else if (null !== Zh) {
              const hh = new Oh.l(Zh.seed),
                bh = () => hh.next();
              let vh;
              const {
                shapeSize: Rh,
                variable: nh
              } = Zh;
              vh = null === nh ? new(kh())({
                shape: [Rh, Rh],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, bh) : new(kh())({
                shape: [Rh, Rh],
                minDistance: nh.min,
                maxDistance: nh.max,
                tries: 10,
                distanceFunction: hh => nh.cv(hh[0], hh[1])
              }, bh);
              Vh = vh.fill().map((hh => [Math.floor(Bh + hh[0]), Math.floor(xh + hh[1])]))
            } else {
              const kh = new Oh.l(`${hh}${bh}${this.seed}jitter`);
              Vh = [];
              const vh = Bh + this.gridSize,
                Zh = xh + this.gridSize;
              for (let hh = Bh; hh < vh; hh += this.minDist)
                for (let bh = xh; bh < Zh; bh += this.minDist) {
                  const Bh = hh + Math.floor(kh.next() * this.minDist),
                    xh = bh + Math.floor(kh.next() * this.minDist);
                  Vh.push([Bh, xh])
                }
            }
            let nh;
            if (this.useIsPoint) {
              nh = new Set;
              for (const hh of Vh) nh.add((0, vh.f)(hh[0], hh[1]))
            }
            return {
              pointsSet: nh,
              points: this.useKthClosestPoint ? Vh : null
            }
          }
          poissonCell(hh, bh, Bh, xh) {
            const Vh = `${hh}${bh}${this.seed}pts`,
              kh = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: Vh,
              shapeSize: kh,
              variable: null
            };
            const {
              func: Oh,
              min: vh,
              max: Zh
            } = this.variableDensitySettings, Rh = Zh - vh;
            return {
              seed: Vh,
              shapeSize: kh,
              variable: {
                min: vh,
                max: Zh,
                cv: (hh, bh) => (Oh([hh + Bh, bh + xh]) - vh) / Rh
              }
            }
          }
          backendPoints(hh, bh, Bh) {
            let {
              seed: xh,
              shapeSize: Vh,
              variable: kh
            } = hh;
            const Oh = this.backend;
            return null === Oh ? null : null === kh ? Oh.poissonCell(xh, bh, Bh, Vh, this.minDist) : Oh.poissonCellVariable(xh, bh, Bh, Vh, kh.min, kh.max, kh.cv)
          }
        }
      },
      66975: (hh, bh, Bh) => {
        Bh.r(bh), Bh.d(bh, {
          WorldGenerator: () => Lx
        });
        var xh = Bh(66848),
          Vh = Bh(66839),
          kh = Bh(66926),
          Oh = Bh(66824),
          vh = Bh(43702),
          Zh = Bh(419),
          Rh = Bh(4618);
        class nh {
          constructor(hh, bh, Bh, xh) {
            this.KW = hh, this.pointsGenerator = bh, this.seed = xh, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * Bh / this.KW) + 1
          }
          getChunkCoordFromGlobalCoord(hh, bh) {
            return this.tempChunkCoord[0] = Math.floor(hh / this.KW), this.tempChunkCoord[1] = Math.floor(bh / this.KW), this.tempChunkCoord
          }
          getSurroundingFeatures(hh, bh) {
            const Bh = this.getChunkCoordFromGlobalCoord(hh, bh),
              xh = [];
            for (let Vh = Bh[0] - this.chunkSearchRadius; Vh <= Bh[0] + this.chunkSearchRadius; Vh++)
              for (let hh = Bh[1] - this.chunkSearchRadius; hh <= Bh[1] + this.chunkSearchRadius; hh++) this.pointsGenerator.isPoint(Vh, hh) && xh.push(this.getRandomPointInChunk(Vh, hh));
            return xh
          }
          getRandomPointInChunk(hh, bh) {
            const Bh = hh * this.KW,
              xh = bh * this.KW,
              Vh = new Rh.l(`${hh}|${bh}|${this.seed}`);
            return [Bh + Math.floor(Vh.next() * this.KW), xh + Math.floor(Vh.next() * this.KW)]
          }
        }
        var oh = Bh(66907),
          Wh = Bh(66857);
        class Th {
          constructor(hh, bh, Bh, xh) {
            this.numCaveTypes = hh, this.caveTypeToBlockIds = bh, this.caveTypePrioritization = Bh, this.KW = xh
          }
        }
        class Hh extends Th {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, Bh, xh), this.data = Vh
          }
          getOrGenerate(hh, bh, Bh, xh) {
            return this.data.getOrGenerate(hh, bh, Bh, xh)
          }
          viewJustInnerChunk() {
            return new th(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.KW, this.data.viewJustInnerChunk())
          }
        }
        class th extends Th {
          constructor(hh, bh, Bh, xh, Vh) {
            super(hh, bh, Bh, xh), this.data = Vh
          }
          getOrGenerate(hh, bh, Bh, xh) {
            return this.data.get(hh, bh, Bh, xh)
          }
          int16DataAt(hh, bh) {
            var Bh, xh, Vh;
            return null !== (Bh = null === (xh = (Vh = this.data).int16DataAt) || void 0 === xh ? void 0 : xh.call(Vh, hh, bh)) && void 0 !== Bh ? Bh : null
          }
        }

        function fh(hh) {
          const bh = hh.high - hh.low;
          return {
            low: hh.low,
            high: hh.high,
            midpoint: (hh.low + hh.high) / 2,
            width: bh,
            halfWidth: bh / 2
          }
        }
        const Xh = new Float64Array(2 * Zh.z * Zh.z);
        class Kh {
          constructor(hh, bh, Bh, xh) {
            this.KW = bh, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new ih(hh, bh, Bh, xh), this.native = bh === Zh.z && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, Wh.S)(hh) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(hh, bh, Bh, xh) {
            for (let Vh = 0; Vh < xh.numCaveTypes; Vh++) {
              const Oh = xh.getOrGenerate(hh, Bh, Vh, kh.b.FloorY),
                vh = xh.getOrGenerate(hh, Bh, Vh, kh.b.CeilingY);
              if (Oh <= bh && bh <= vh) return !0
            }
            return !1
          }
          static addCavesToChunk(hh, bh, Bh, xh, Vh, vh) {
            const Zh = new Rh.l(`caveBlocks${bh}|${Bh}|${xh}`);
            for (let Rh = bh; Rh < bh + vh.KW; Rh++)
              for (let nh = xh; nh < xh + vh.KW; nh++) {
                const oh = Vh.get(Rh, nh, kh.d.GroundHeight);
                for (const Vh of vh.caveTypePrioritization) {
                  const Wh = vh.getOrGenerate(Rh, nh, Vh, kh.b.FloorY);
                  if (Wh === Oh.q) continue;
                  const Th = vh.getOrGenerate(Rh, nh, Vh, kh.b.CeilingY),
                    Hh = Math.min(Th + 1, Bh + vh.KW, oh + 1),
                    th = vh.caveTypeToBlockIds[Vh];
                  for (let Vh = Math.max(Wh, Bh); Vh < Hh; Vh++) {
                    const kh = "number" === typeof th ? th : th.sample(Zh);
                    hh.set(Rh - bh, Vh - Bh, nh - xh, kh)
                  }
                }
              }
          }
          getCaveHeightmapVals(hh, bh, Bh) {
            const Vh = null === this.native ? null : Kh.nativeChunk(this.native, hh, bh, Bh);
            if (null !== Vh) return this.getCaveHeightmapValsFromInner(hh, bh, Bh, Vh);
            const Oh = new wh(this.caveMetadataForChunkCache, Bh, this.KW),
              {
                numCaveTypes: vh,
                caveTypeToBlockId: Zh,
                caveTypePrioritization: Rh
              } = this.caveMetadataForChunkCache,
              nh = xh.d.create(this.KW, [hh, bh], vh, kh.b.NumFields, Oh);
            return new Hh(vh, Zh, Rh, this.KW, nh)
          }
          getCaveHeightmapValsFromInner(hh, bh, Bh, Vh) {
            const Oh = new wh(this.caveMetadataForChunkCache, Bh, this.KW),
              {
                numCaveTypes: vh,
                caveTypeToBlockId: Zh,
                caveTypePrioritization: Rh
              } = this.caveMetadataForChunkCache,
              nh = null === this.native ? Oh : new mh(this.native, Bh, Oh),
              oh = xh.d.fromInner(Vh, this.KW, [hh, bh], vh, kh.b.NumFields, nh);
            return new Hh(vh, Zh, Rh, this.KW, oh)
          }
          static nativeChunk(hh, bh, Bh, xh) {
            const Vh = Xh,
              Oh = Zh.z * Zh.z;
            let vh = 0;
            for (let Rh = bh; Rh < bh + Zh.z; Rh++)
              for (let hh = Bh; hh < Bh + Zh.z; hh++) Vh[vh] = xh.getOrGenerate(Rh, hh, kh.d.GroundHeight), Vh[Oh + vh] = xh.getOrGenerate(Rh, hh, kh.d.CavesAllowedBelowY), vh++;
            return hh.chunk(bh, Bh, Vh)
          }
        }
        class mh {
          constructor(hh, bh, Bh) {
            this.native = hh, this.heightmapVals = bh, this.js = Bh
          }
          generateAndSet(hh, bh, Bh) {
            const xh = this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight),
              Vh = this.heightmapVals.getOrGenerate(hh, bh, kh.d.CavesAllowedBelowY),
              Oh = this.native.column(hh, bh, xh, Vh);
            if (null !== Oh)
              for (let vh = 0; vh < 16; vh++) Bh.set(hh, bh, vh, kh.b.FloorY, Oh[2 * vh]), Bh.set(hh, bh, vh, kh.b.CeilingY, Oh[2 * vh + 1]);
            else this.js.generateAndSet(hh, bh, Bh)
          }
        }
        class wh {
          constructor(hh, bh, Bh) {
            if (this.caveMetadataForChunkCache = hh, this.heightmapVals = bh, this.caveGeneratorsPerChunk = [], Bh !== Zh.z) throw new Error(`Cave generation is not supported for chunk sizes other than ${Zh.z}`)
          }
          generateAndSet(hh, bh, Bh) {
            const xh = (0, Zh.R)(hh),
              Vh = (0, Zh.R)(bh);
            this.getOrCreateCaveGeneratorForChunk(xh, Vh).generateAndSet(hh, bh, Bh)
          }
          getOrCreateCaveGeneratorForChunk(hh, bh) {
            return void 0 === this.caveGeneratorsPerChunk[hh] && (this.caveGeneratorsPerChunk[hh] = []), void 0 === this.caveGeneratorsPerChunk[hh][bh] && (this.caveGeneratorsPerChunk[hh][bh] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(hh, bh, this.heightmapVals)), this.caveGeneratorsPerChunk[hh][bh]
          }
        }
        class lh {
          constructor(hh, bh, Bh, xh, Vh, kh) {
            this.heightmapVals = hh, this.spaghettiCaveMetadataForChunk = bh, this.pitCaveMetadataForChunk = Bh, this.ravineCaveMetadataForChunk = xh, this.sphereCaveMetadataForChunk = Vh, this.numCaveTypes = kh
          }
          generateAndSet(hh, bh, Bh) {
            this.setDefaultCaves(hh, bh, Bh), this.generateAndSetSpaghettiCaves(hh, bh, Bh), this.generateAndSetPitCaves(hh, bh, Bh), this.generateAndSetRavineCaves(hh, bh, Bh), this.generateAndSetSphereCaves(hh, bh, Bh), this.removeCavesNearWater(hh, bh, Bh)
          }
          setDefaultCaves(hh, bh, Bh) {
            for (let xh = 0; xh < this.numCaveTypes; xh++) Bh.set(hh, bh, xh, kh.b.FloorY, Oh.q), Bh.set(hh, bh, xh, kh.b.CeilingY, Oh.q)
          }
          generateAndSetSpaghettiCaves(hh, bh, Bh) {
            for (const xh of this.spaghettiCaveMetadataForChunk) {
              const Vh = xh.caveEdgeNoiseGenerator.getOctaves(hh, bh);
              if (Vh >= lh.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const vh = xh.caveHeightNoiseGenerator.getOctaves(hh, bh);
              if (vh === Oh.c) continue;
              if (!(xh.caveHeightThreshold.low < vh && vh < xh.caveHeightThreshold.high)) continue;
              let Zh;
              {
                let hh = 1 - Math.abs(vh - xh.caveHeightThreshold.midpoint) / xh.caveHeightThreshold.halfWidth;
                hh = Math.min(xh.caveHeightPercentageUpperBound, hh), Zh = xh.caveHeightMax * hh
              }
              Vh > 0 && (Zh *= (lh.SPAGHETTI_CAVE_EDGE_CUTOFF - Vh) / lh.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const Rh = xh.caveXZPerturbNoiseGenerator.getOctaves(hh, bh),
                nh = xh.caveXZPerturbNoiseGenerator.getOctaves(hh + 980, bh - 370),
                oh = xh.caveYPerturbNoiseGenerator.getOctaves(hh + Rh, bh + nh),
                Wh = Math.floor(xh.caveCentreY + oh - Zh);
              let Th = Math.floor(xh.caveCentreY + oh + Zh);
              Th + 1 === this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight) && Th++, Bh.set(hh, bh, xh.caveType, kh.b.FloorY, Wh), Bh.set(hh, bh, xh.caveType, kh.b.CeilingY, Th)
            }
          }
          generateAndSetPitCaves(hh, bh, Bh) {
            for (const xh of this.pitCaveMetadataForChunk) {
              const Vh = xh.pitMinX,
                Oh = xh.pitMaxX,
                vh = xh.pitMinZ,
                Zh = xh.pitMaxZ;
              if (hh < xh.reachMinX || hh > xh.reachMaxX || bh < xh.reachMinZ || bh > xh.reachMaxZ) continue;
              const Rh = hh + xh.pitXZPerturbNoiseGenerator.getOctaves(hh, bh),
                nh = bh + xh.pitXZPerturbNoiseGenerator.getOctaves(hh + 430, bh - 330);
              if (Rh < Vh || Rh > Oh || nh < vh || nh > Zh) continue;
              const oh = null === xh.pitHeightPerturbNoiseGenerator,
                Wh = xh.pitFloorYPerturbNoiseGenerator.getOctaves(hh, bh),
                Th = oh ? 0 : xh.pitHeightPerturbNoiseGenerator.getOctaves(hh, bh);
              let Hh = xh.pitFloorY + Wh,
                th = xh.pitFloorY + xh.pitHeight + Th;
              const fh = 4,
                Xh = Math.min(Rh - Vh, Oh - Rh),
                Kh = Math.min(nh - vh, Zh - nh),
                mh = Math.min(Xh, Kh);
              if (mh < fh) {
                const Bh = 1 - mh / fh;
                Hh += (5 + xh.pitMidpointYPerturbNoiseGenerator.getOctaves(hh, bh)) * Bh, oh || (th -= (th - Hh) * Bh)
              }
              Hh = Math.floor(Hh), th = Math.floor(th), (oh || th + 1 === this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight)) && th++;
              let wh = xh.caveType;
              null !== xh.wallType && (Xh <= .9 || Kh <= .9) ? wh = xh.wallType : xh.pitCeilingThickness > 0 && (th -= xh.pitCeilingThickness, Bh.set(hh, bh, xh.ceilingType, kh.b.FloorY, th), Bh.set(hh, bh, xh.ceilingType, kh.b.CeilingY, th + xh.pitCeilingThickness)), Bh.set(hh, bh, wh, kh.b.FloorY, Hh), Bh.set(hh, bh, wh, kh.b.CeilingY, th)
            }
          }
          generateAndSetRavineCaves(hh, bh, Bh) {
            for (const Vh of this.ravineCaveMetadataForChunk) {
              const Oh = Vh.ravineCentre,
                vh = Vh.ravineWidth,
                Zh = Vh.ravineLength,
                Rh = hh - Oh[0],
                nh = bh - Oh[1];
              if (Rh * Rh + nh * nh > Vh.reachDistanceSquared) continue;
              if (Math.abs(Rh * Vh.axisNormalX + nh * Vh.axisNormalZ) > Vh.reachFromAxis) continue;
              const oh = hh + Vh.ravineXZPerturbNoiseGenerator.getOctaves(hh, bh),
                Wh = bh + Vh.ravineXZPerturbNoiseGenerator.getOctaves(hh + 430, bh - 330),
                Th = (0, xh.M)(Oh, oh, Wh);
              if (Th > Zh) continue;
              const Hh = [oh, Wh],
                th = Oh,
                fh = [Oh[0] + Vh.ravineDirection[0], Oh[1] + Vh.ravineDirection[1]],
                Xh = (0, xh.A)(Hh, th, fh),
                Kh = vh * (1 - Th / Zh);
              if (Xh > Kh) continue;
              const mh = Vh.ravineYPerturbNoiseGenerator.getOctaves(hh, bh);
              let wh = Vh.ravineFloorY + mh,
                lh = Vh.ravineFloorY + Vh.ravineHeight + mh;
              const Ch = 3,
                ih = Kh - Xh;
              if (ih < Ch) {
                const hh = 1 - ih / Ch;
                wh += Vh.ravineHeight * hh
              }
              wh = Math.floor(wh), lh = Math.floor(lh), lh + 1 === this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight) && lh++, Bh.set(hh, bh, Vh.caveType, kh.b.FloorY, wh), Bh.set(hh, bh, Vh.caveType, kh.b.CeilingY, lh)
            }
          }
          generateAndSetSphereCaves(hh, bh, Bh) {
            for (const xh of this.sphereCaveMetadataForChunk) {
              const Vh = hh - xh.sphereCentreX,
                Oh = bh - xh.sphereCentreZ;
              if (Vh * Vh + Oh * Oh > xh.reachDistanceSquared) continue;
              const vh = hh + xh.sphereXZPerturbNoiseGenerator.getOctaves(hh, bh),
                Zh = bh + xh.sphereXZPerturbNoiseGenerator.getOctaves(hh + 430, bh - 330),
                Rh = xh.sphereCentreX - vh,
                nh = xh.sphereCentreZ - Zh,
                oh = Rh * Rh + nh * nh;
              if (oh > xh.sphereRadiusSquared) continue;
              const Wh = Math.sqrt(xh.sphereRadiusSquared - oh),
                Th = Math.floor(xh.sphereCentreY - Wh);
              let Hh = Math.floor(xh.sphereCentreY + Wh);
              Hh + 1 === this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight) && Hh++, Bh.set(hh, bh, xh.caveType, kh.b.FloorY, Th), Bh.set(hh, bh, xh.caveType, kh.b.CeilingY, Hh)
            }
          }
          removeCavesNearWater(hh, bh, Bh) {
            const xh = this.heightmapVals.getOrGenerate(hh, bh, kh.d.CavesAllowedBelowY);
            if (xh !== Oh.m)
              for (let Vh = 0; Vh < this.numCaveTypes; Vh++) {
                if (Bh.get(hh, bh, Vh, kh.b.CeilingY) <= xh) continue;
                Bh.get(hh, bh, Vh, kh.b.FloorY) <= xh ? Bh.set(hh, bh, Vh, kh.b.CeilingY, xh) : (Bh.set(hh, bh, Vh, kh.b.FloorY, Oh.q), Bh.set(hh, bh, Vh, kh.b.CeilingY, Oh.q))
              }
          }
        }
        lh.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const Ch = new oh.b("cave chunk metadata", 100, 6e4);
        class ih {
          constructor(hh, bh, Bh, kh) {
            this.seed = hh, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = Ch.partition();
            let Oh = 0;
            const vh = [],
              oh = [];
            {
              const {
                spaghettiCaveMetadata: bh,
                nextCaveType: Bh
              } = function(hh, bh) {
                const Bh = {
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
                  Vh = [...[{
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
                  }].map((hh => ({
                    ...Bh,
                    ...hh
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
                  kh = [];
                for (let Oh = 0; Oh < Vh.length; Oh++) {
                  const Bh = Vh[Oh];
                  let vh = 0;
                  for (const hh of Bh.caveYPerturbNoiseParams) vh += hh.amplitude;
                  for (let Vh = 0; Vh < Bh.count; Vh++) kh.push({
                    caveType: bh++,
                    caveEdgeNoiseGenerator: new xh.l(Bh.caveEdgeNoiseParams, `${hh}CaveCutoff${Oh}${Vh}`),
                    caveHeightNoiseGenerator: new xh.n(Bh.caveHeightNoiseParams, Bh.caveHeightNoiseThresholdParams, `${hh}Cave${Oh}${Vh}`),
                    caveHeightThreshold: fh(Bh.caveHeightNoiseThresholdParams),
                    caveHeightMax: Bh.caveHeightMax,
                    caveHeightPercentageUpperBound: Bh.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new xh.l(Bh.caveXZPerturbNoiseParams, `${hh}CaveHeightPerturb${Oh}${Vh}`),
                    caveYPerturbNoiseGenerator: new xh.l(Bh.caveYPerturbNoiseParams, `${hh}CaveHeightNoise${Oh}${Vh}`),
                    caveCentreY: Bh.caveCentreYMin + vh
                  })
                }
                return {
                  spaghettiCaveMetadata: kh,
                  nextCaveType: bh
                }
              }(hh, Oh);
              this.spaghettiCaveMetadata = bh, Oh = Bh
            } {
              const {
                pitCaveMetadata: Wh,
                nextCaveType: Th
              } = function(hh, bh, Bh, kh, Oh, vh, oh) {
                const Wh = [{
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
                    fillBlockId: (0, Zh.E)(kh, Bh),
                    wallBlockIds: new Rh.i([{
                      value: Bh.Stone.id,
                      weight: 3
                    }, {
                      value: Bh["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: Bh.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  Th = [];
                for (const Zh of Wh) {
                  let Bh = 0;
                  for (const hh of Zh.pitXZPerturbNoiseParams) Bh += hh.amplitude;
                  for (let kh = 0; kh < Zh.count; kh++) {
                    const kh = Th.length,
                      Wh = new xh.l(Zh.pitXZPerturbNoiseParams, `${hh}DistPitPerturb${kh}`),
                      Hh = `${hh}PitGen${kh}`,
                      th = new Vh.d("cavePit", Zh.numChunksBetweenPits, !0, !1, Hh, 100, bh),
                      fh = new nh(bh, th, Zh.pitMaxWidth + 2 * Bh, Hh);
                    console.assert(fh.chunkSearchRadius <= Zh.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${fh.chunkSearchRadius} ${Zh.numChunksBetweenPits/2}`);
                    const Xh = new Rh.m(Zh.pitMinWidth, Zh.pitMaxWidth),
                      Kh = new Rh.m(Zh.pitMinFloorY, Zh.pitMaxFloorY),
                      mh = new Rh.m(Zh.pitMinHeight, Zh.pitMaxHeight),
                      wh = new xh.l(Zh.pitFloorYPerturbNoiseParams, `${hh}yPitPerturb${kh}`);
                    let lh = null;
                    null !== Zh.pitHeightPerturbNoiseParams && (lh = new xh.l(Zh.pitHeightPerturbNoiseParams, `${hh}heightPitPerturb${kh}`));
                    const Ch = new xh.l(Zh.pitMidpointNoiseParams, `${hh}edgesPitPerturb${kh}`),
                      ih = Oh++;
                    vh[ih] = Zh.fillBlockId;
                    let Yh = null;
                    null !== Zh.wallBlockIds && (Yh = Oh++, vh[Yh] = Zh.wallBlockIds);
                    let Qh = null,
                      Lh = null;
                    null !== Zh.ceilingParams && (Qh = Oh++, Lh = new Rh.m(Zh.ceilingParams.minThickness, Zh.ceilingParams.maxThickness), vh[Qh] = Zh.ceilingParams.blockIds), void 0 !== Zh.priority && (oh[ih] = Zh.priority, null !== Yh && (oh[Yh] = Zh.priority), null !== Qh && (oh[Qh] = Zh.priority)), Th.push({
                      caveType: ih,
                      wallType: Yh,
                      ceilingType: Qh,
                      pitCeilingThicknessDistribution: Lh,
                      pitPointGenerator: fh,
                      pitXZPerturbNoiseGenerator: Wh,
                      pitWidthDistribution: Xh,
                      pitLengthDistribution: Xh,
                      pitFloorYDistribution: Kh,
                      pitHeightDistribution: mh,
                      pitFloorYPerturbNoiseGenerator: wh,
                      pitHeightPerturbNoiseGenerator: lh,
                      pitMidpointYPerturbNoiseGenerator: Ch
                    })
                  }
                }
                return {
                  pitCaveMetadata: Th,
                  nextCaveType: Oh
                }
              }(hh, bh, Bh, kh, Oh, vh, oh);
              this.pitCaveMetadata = Wh, Oh = Th
            } {
              const {
                ravineCaveMetadata: Bh,
                nextCaveType: kh
              } = function(hh, bh, Bh) {
                const kh = {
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
                  Oh = [];
                for (let vh = 0; vh < kh.count; vh++) {
                  const Zh = kh,
                    oh = new xh.l(Zh.ravineXZPerturbNoiseParams, `${hh}DistRavPerturb${vh}`);
                  let Wh = 0;
                  for (const hh of Zh.ravineXZPerturbNoiseParams) Wh += hh.amplitude;
                  const Th = new xh.l(Zh.ravineYPerturbNoiseParams, `${hh}yRavinePerturb${vh}`),
                    Hh = `${hh}RavineGen${vh}`,
                    th = new Vh.d("caveRav", Zh.numChunksBetweenRavines, !0, !1, Hh, 100, bh),
                    fh = new nh(bh, th, Math.max(Zh.ravineMaxLength, Zh.ravineMaxWidth) + 2 * Wh, Hh);
                  console.assert(fh.chunkSearchRadius <= Zh.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${fh.chunkSearchRadius} ${Zh.numChunksBetweenRavines/2}`);
                  const Xh = new Rh.m(Zh.ravineMinWidth, Zh.ravineMaxWidth),
                    Kh = new Rh.m(Zh.ravineMinLength, Zh.ravineMaxLength),
                    mh = new Rh.m(Zh.ravineMinFloorY, Zh.ravineMaxFloorY, !0),
                    wh = new Rh.m(Zh.ravineMinHeight, Zh.ravineMaxHeight),
                    lh = new Rh.o(-1, 1);
                  Oh.push({
                    caveType: Bh++,
                    ravinePointGenerator: fh,
                    ravineXZPerturbNoiseGenerator: oh,
                    ravineYPerturbNoiseGenerator: Th,
                    ravineWidthDistribution: Xh,
                    ravineLengthDistribution: Kh,
                    ravineFloorYDistribution: mh,
                    ravineHeightDistribution: wh,
                    ravineXZDirectionDistribution: lh
                  })
                }
                return {
                  ravineCaveMetadata: Oh,
                  nextCaveType: Bh
                }
              }(hh, bh, Oh);
              this.ravineCaveMetadata = Bh, Oh = kh
            } {
              const {
                sphereCaveMetadata: Bh,
                nextCaveType: kh
              } = function(hh, bh, Bh) {
                const kh = {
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
                  Oh = [];
                for (let vh = 0; vh < kh.count; vh++) {
                  const Zh = kh,
                    oh = new xh.l(Zh.sphereXZPerturbNoiseParams, `${hh}DistSpherePerturb${vh}`);
                  let Wh = 0;
                  for (const hh of Zh.sphereXZPerturbNoiseParams) Wh += hh.amplitude;
                  const Th = `${hh}SphereGen${vh}`,
                    Hh = new Vh.d("caveSph", Zh.numChunksBetweenSpheres, !0, !1, Th, 100, bh),
                    th = new nh(bh, Hh, 2 * (Zh.sphereMaxRadius + Wh), Th);
                  console.assert(th.chunkSearchRadius <= Zh.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${th.chunkSearchRadius} ${Zh.numChunksBetweenSpheres/2}`);
                  const fh = new Rh.m(Zh.sphereMinRadius, Zh.sphereMaxRadius, !0),
                    Xh = new Rh.m(Zh.sphereMinCentreY, Zh.sphereMaxCentreY);
                  Oh.push({
                    caveType: Bh,
                    spherePointGenerator: th,
                    sphereXZPerturbNoiseGenerator: oh,
                    sphereRadiusDistribution: fh,
                    sphereCentreYDistribution: Xh
                  })
                }
                return {
                  sphereCaveMetadata: Oh,
                  nextCaveType: Bh
                }
              }(hh, bh, Oh);
              this.sphereCaveMetadata = Bh, Oh = kh
            }
            this.numCaveTypes = Oh;
            for (let xh = 0; xh < this.numCaveTypes; xh++) void 0 === vh[xh] && (vh[xh] = 0), void 0 === oh[xh] && (oh[xh] = 0);
            this.caveTypeToBlockId = vh, this.caveTypePrioritization = oh.map(((hh, bh) => ({
              caveType: bh,
              priority: hh
            }))).sort(((hh, bh) => hh.priority - bh.priority)).map((hh => {
              let {
                caveType: bh
              } = hh;
              return bh
            }))
          }
          getOrCreateCaveGeneratorForChunk(hh, bh, Bh) {
            const xh = this.getOrBuildCaveMetadataForChunk(hh, bh);
            return new lh(Bh, xh.spaghettiCaveMetadataForChunk, xh.pitCaveMetadataForChunk, xh.ravineCaveMetadataForChunk, xh.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(hh, bh) {
            const Bh = this.perChunkCache.get(hh, bh);
            if (!(0, Zh.K)(Bh)) return Bh;
            const xh = [(0, Zh.y)(hh), (0, Zh.y)(bh)],
              Vh = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(xh),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(xh),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(xh)
              };
            return this.perChunkCache.set(hh, bh, Vh), Vh
          }
          buildPitCaveMetadataForChunk(hh) {
            const bh = [];
            for (let Vh = 0; Vh < this.pitCaveMetadata.length; Vh++) {
              const kh = this.pitCaveMetadata[Vh],
                Oh = kh.pitPointGenerator.getSurroundingFeatures(hh[0], hh[1]);
              for (const hh of Oh) {
                var Bh, xh;
                const Oh = hh[0],
                  vh = hh[1],
                  Zh = new Rh.l(`pit${Oh}|${vh}|${Vh}${this.seed}`),
                  nh = kh.pitWidthDistribution.sample(Zh) >> 1,
                  oh = kh.pitLengthDistribution.sample(Zh) >> 1,
                  Wh = Oh - nh,
                  Th = Oh + nh,
                  Hh = vh - oh,
                  th = vh + oh,
                  fh = kh.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  Xh = kh.pitFloorYDistribution.sample(Zh),
                  Kh = kh.pitHeightDistribution.sample(Zh),
                  mh = null !== (Bh = null === (xh = kh.pitCeilingThicknessDistribution) || void 0 === xh ? void 0 : xh.sample(Zh)) && void 0 !== Bh ? Bh : 0;
                bh.push({
                  caveType: kh.caveType,
                  wallType: kh.wallType,
                  ceilingType: kh.ceilingType,
                  pitCeilingThickness: mh,
                  pitMinX: Wh,
                  pitMaxX: Th,
                  pitMinZ: Hh,
                  pitMaxZ: th,
                  reachMinX: Wh - fh,
                  reachMaxX: Th + fh,
                  reachMinZ: Hh - fh,
                  reachMaxZ: th + fh,
                  pitFloorY: Xh,
                  pitHeight: Kh,
                  pitXZPerturbNoiseGenerator: kh.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: kh.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: kh.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: kh.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return bh
          }
          buildRavineCaveMetadataForChunk(hh) {
            const bh = [];
            for (let Bh = 0; Bh < this.ravineCaveMetadata.length; Bh++) {
              const Vh = this.ravineCaveMetadata[Bh],
                kh = Vh.ravinePointGenerator.getSurroundingFeatures(hh[0], hh[1]);
              for (const hh of kh) {
                const kh = hh[0],
                  Oh = hh[1],
                  vh = new Rh.l(`rav${kh}|${Oh}|${Bh}${this.seed}`),
                  Zh = Vh.ravineWidthDistribution.sample(vh),
                  nh = Vh.ravineLengthDistribution.sample(vh),
                  oh = Vh.ravineFloorYDistribution.sample(vh),
                  Wh = Vh.ravineHeightDistribution.sample(vh),
                  Th = [Vh.ravineXZDirectionDistribution.sample(vh), Vh.ravineXZDirectionDistribution.sample(vh)];
                (0, xh.J)(Th);
                const Hh = Math.SQRT2 * Vh.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  th = nh + Hh,
                  fh = Math.hypot(Th[0], Th[1]);
                bh.push({
                  caveType: Vh.caveType,
                  ravineCentre: hh,
                  ravineWidth: Zh,
                  ravineLength: nh,
                  ravineFloorY: oh,
                  ravineHeight: Wh,
                  ravineDirection: Th,
                  reachDistanceSquared: th * th,
                  axisNormalX: -Th[1] / fh,
                  axisNormalZ: Th[0] / fh,
                  reachFromAxis: Math.max(Zh, 0) + Hh,
                  ravineXZPerturbNoiseGenerator: Vh.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: Vh.ravineYPerturbNoiseGenerator
                })
              }
            }
            return bh
          }
          buildSphereCaveMetadataForChunk(hh) {
            const bh = [];
            for (let Bh = 0; Bh < this.sphereCaveMetadata.length; Bh++) {
              const xh = this.sphereCaveMetadata[Bh],
                Vh = xh.spherePointGenerator.getSurroundingFeatures(hh[0], hh[1]);
              for (const hh of Vh) {
                const Vh = hh[0],
                  kh = hh[1],
                  Oh = new Rh.l(`sph${Vh}|${kh}|${Bh}${this.seed}`),
                  vh = xh.sphereRadiusDistribution.sample(Oh),
                  Zh = vh * vh,
                  nh = xh.sphereCentreYDistribution.sample(Oh),
                  oh = vh + Math.SQRT2 * xh.sphereXZPerturbNoiseGenerator.maxMagnitude();
                bh.push({
                  caveType: xh.caveType,
                  sphereRadiusSquared: Zh,
                  sphereCentreX: Vh,
                  sphereCentreY: nh,
                  sphereCentreZ: kh,
                  reachDistanceSquared: oh * oh,
                  sphereXZPerturbNoiseGenerator: xh.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return bh
          }
        }
        var Yh = Bh(384),
          Qh = Bh(66939);
        class Lh {
          constructor(hh) {
            this.itemMetadata = hh
          }
          getPossibleEnchantmentsForItem(hh) {
            var bh, Bh;
            if (!Object.hasOwn(this.itemMetadata, hh)) return [];
            const xh = this.itemMetadata[hh].name;
            return null !== (bh = null !== (Bh = ph[xh]) && void 0 !== Bh ? Bh : ph[xh.slice(xh.lastIndexOf(" ") + 1)]) && void 0 !== bh ? bh : []
          }
          chooseRandomEnchantmentAttributes(hh, bh, Bh, xh) {
            const Vh = [...Bh],
              kh = {
                enchantments: {},
                enchantmentTier: bh,
                id: xh
              },
              Oh = dh[bh];
            for (let Zh = 0; Zh < Oh; Zh++) {
              var vh;
              if (0 === Vh.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: bh
              } = kh, Bh = Vh[Math.floor(hh.next() * Vh.length)];
              bh[Bh] = (null !== (vh = bh[Bh]) && void 0 !== vh ? vh : 0) + 1, bh[Bh] >= Ih && Vh.splice(Vh.indexOf(Bh), 1)
            }
            return kh
          }
        }
        const ph = {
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
          dh = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          Ih = 3;
        const Jh = [0, 90, 180, 270],
          Sh = /^(meta\|rot\d)\|([lrud]+)$/,
          ah = "nesw",
          Nh = /^meta\|([nesw]*)\|?(Stacked)?$/,
          gh = ["nx", "px", "ny", "py", "nz", "pz"],
          Fh = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          sh = /^meta\|conn\|([a-z_]+)$/;

        function qh(hh, bh, Bh) {
          const xh = new Set(hh.split("_").map((hh => {
            const [xh, Vh, kh] = Fh[gh.indexOf(hh)];
            let [Oh, vh] = [xh, kh];
            Bh && ([Oh, vh] = [vh, Oh]);
            for (let Bh = 0; Bh < bh; Bh++)[Oh, vh] = [-vh, Oh];
            return Fh.findIndex((hh => hh[0] === Oh && hh[1] === Vh && hh[2] === vh))
          })));
          return gh.filter(((hh, bh) => xh.has(bh))).join("_")
        }
        const zh = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          ch = /(?:^| )Glass Pane$/,
          Dh = /^Patterned .+ Glass Pane$/,
          jh = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          eh = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          Gh = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function yh(hh) {
          const bh = hh.split("_").filter((hh => !hh.endsWith("y")));
          return 2 !== bh.length ? void 0 : bh[0][0] === bh[1][0] ? "z" : "x"
        }
        const Ph = function(hh) {
          const bh = new WeakMap;
          return (Bh, xh) => {
            let Vh = bh.get(Bh);
            return void 0 === Vh && (Vh = hh(Bh, xh), bh.set(Bh, Vh)), Vh
          }
        }((hh => new rh(hh)));
        class rh {
          constructor(hh) {
            this.blockMetadata = hh, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const bh = new Set(Object.keys(hh).map((bh => hh[bh].id)));
            bh.add(0), this.maxBlockId = Math.max(...bh)
          }
          static
          for (hh) {
            return Ph(hh)
          }
          getBlockIdMapping(hh, bh) {
            const Bh = this.getBlockIdMappingKey(hh, bh);
            let xh = this.blockIdMappings.get(Bh);
            return void 0 === xh && Jh.includes(hh) && (xh = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, hh, bh), this.blockIdMappings.set(Bh, xh)), xh
          }
          turnBlockId(hh, bh, Bh) {
            return this.mapBlockId(this.blockMetadata[hh], bh, this.getRotationMapping(bh, Bh), Bh)
          }
          getBlockIdMappingKey(hh, bh) {
            return `r${hh}|m${Number(bh)}`
          }
          createBlockIdMapping(hh, bh, Bh, xh) {
            const Vh = new Uint16Array(bh + 1),
              kh = this.getRotationMapping(Bh, xh);
            for (const Oh in hh) {
              const bh = hh[Oh];
              Vh[bh.id] = this.mapBlockId(bh, Bh, kh, xh)
            }
            return Vh
          }
          getRotationMapping(hh, bh) {
            const Bh = Math.round(hh / 90),
              xh = new Uint8Array(4);
            for (let Vh = 0; Vh < 4; Vh++) xh[Vh] = (4 + Vh - Bh) % 4;
            if (bh) {
              let hh = xh[0];
              xh[0] = xh[1], xh[1] = hh, hh = xh[2], xh[2] = xh[3], xh[3] = hh
            }
            return xh
          }
          mapBlockId(hh, bh, Bh, xh) {
            var Vh, kh, Oh, vh;
            const {
              blockMetadata: Zh
            } = this, Rh = Math.round(bh / 90), {
              id: nh,
              meta: oh
            } = hh, {
              rot: Wh,
              rootName: Th,
              metaStr: Hh
            } = oh;
            let th;
            const [, fh, Xh] = null !== (Vh = Nh.exec(Hh)) && void 0 !== Vh ? Vh : [], Kh = !0 === (null === (kh = Zh[Th]) || void 0 === kh ? void 0 : kh.connectedTexture) ? null === (Oh = sh.exec(Hh)) || void 0 === Oh ? void 0 : Oh[1] : void 0, mh = !0 === (null === (vh = Zh[Th]) || void 0 === vh ? void 0 : vh.connectedTexture) ? zh.exec(Hh) : null;
            if (null !== mh) {
              var wh, lh, Ch;
              const [, hh, Vh] = mh, kh = `${Th}|${hh}`, Oh = Zh[Th], vh = null !== (wh = Zh[kh]) && void 0 !== wh ? wh : Oh.rootMetaDesc === kh ? Oh : void 0, oh = void 0 === vh ? void 0 : Zh[this.mapBlockId(vh, bh, Bh, xh)], Wh = null === oh || void 0 === oh ? void 0 : oh.name;
              th = null !== (lh = null === (Ch = Zh[`${void 0===Wh||Wh.includes("|meta|")?Wh:`${Wh}|meta|rot1`}|conn|${qh(Vh,Rh,xh)}`]) || void 0 === Ch ? void 0 : Ch.id) && void 0 !== lh ? lh : nh
            } else if (ch.test(Th)) {
              var ih, Yh;
              th = null !== (ih = null === (Yh = Zh[function(hh, bh, Bh, xh) {
                var Vh, kh;
                const Oh = hh => (Number(xh) + Bh) % 2 === 0 ? hh : "x" === hh ? "z" : "x",
                  [, vh, Zh] = null !== (Vh = eh.exec(bh)) && void 0 !== Vh ? Vh : [];
                if (void 0 !== vh) {
                  const bh = qh(vh, Bh, xh),
                    Vh = null !== Zh && void 0 !== Zh ? Zh : yh(vh),
                    kh = Vh && Oh(Vh);
                  return `${hh}|meta|arms|${bh}${kh===yh(bh)?"":`|${kh}`}`
                }
                const [, Rh = "z", nh] = null !== (kh = jh.exec(bh)) && void 0 !== kh ? kh : [], oh = Oh(Rh);
                if (Dh.test(hh)) return "z" === oh ? hh : `${hh}|meta|x`;
                const Wh = null !== nh && void 0 !== nh ? nh : Gh[Rh],
                  Th = "none" === Wh ? "" : qh(Wh, Bh, xh);
                return "z" === oh && Th === Gh.z ? hh : `${hh}|meta|${oh}|${""===Th?"none":Th}`
              }(Th, Hh, Rh, xh)]) || void 0 === Yh ? void 0 : Yh.id) && void 0 !== ih ? ih : nh
            } else if (void 0 !== Kh) {
              var Qh, Lh;
              th = null !== (Qh = null === (Lh = Zh[`${Th}|meta|conn|${qh(Kh,Rh,xh)}`]) || void 0 === Lh ? void 0 : Lh.id) && void 0 !== Qh ? Qh : nh
            } else if (void 0 !== fh) {
              var ph, dh;
              th = null !== (ph = null === (dh = Zh[`${Th}|meta|${[ah.split("").filter(((hh,bh)=>fh.split("").some((hh=>{const Bh=ah.indexOf(hh);return((xh?3-Bh:Bh)+Rh)%4===bh})))).join(""),Xh].filter(Boolean).join("|")}`]) || void 0 === dh ? void 0 : dh.id) && void 0 !== ph ? ph : nh
            } else if (null === Wh) th = nh;
            else {
              var Ih, Jh, gh;
              const hh = Bh[Wh - 1] + 1;
              let bh = Hh.replace(`rot${Wh}`, `rot${hh}`);
              xh && oh.stairsCorner && (bh = bh.replace(/(Left|Right)$/, (hh => "Left" === hh ? "Right" : "Left"))), xh && "Chest" === Th && (bh = bh.replace(/\|(left|right)$/, ((hh, bh) => "left" === bh ? "|right" : "|left"))), xh && "door" === (null === (Ih = Zh[Th]) || void 0 === Ih ? void 0 : Ih.model) && (bh = bh.endsWith("|right") ? bh.slice(0, -6) : `${bh}|right`);
              const Vh = Sh.exec(bh);
              if (xh && null !== Vh) {
                const hh = "lrud".split("").filter((hh => Vh[2].includes("l" === hh ? "r" : "r" === hh ? "l" : hh)));
                bh = `${Vh[1]}|${hh.join("")}`
              }
              const kh = `${Th}|${bh}`;
              if (th = null !== (Jh = null === (gh = Zh[kh]) || void 0 === gh ? void 0 : gh.id) && void 0 !== Jh ? Jh : null, null === th) {
                const hh = Zh[Th];
                th = hh.rootMetaDesc === kh ? hh.id : nh
              }
            }
            return th
          }
        }
        var Uh = Bh(66803),
          Ah = Bh.n(Uh);
        let Mh = (hh, bh, Bh) => {
            let xh = (2 << Math.log(hh.length - 1) / Math.LN2) - 1,
              Vh = -~(1.6 * xh * bh / hh.length);
            return function() {
              let kh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bh,
                Oh = "";
              for (;;) {
                let bh = Bh(Vh),
                  vh = 0 | Vh;
                for (; vh--;)
                  if (Oh += hh[bh[vh] & xh] || "", Oh.length === kh) return Oh
              }
            }
          },
          Eh = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var uh = Bh(66959),
          hb = Bh(66830),
          bb = Bh(66972);
        const Bb = [0, -1, 0],
          xb = [0, 1, 0],
          Vb = [-1, 0, 0],
          kb = [1, 0, 0],
          Ob = [0, 0, -1],
          vb = [0, 0, 1];

        function Zb(hh, bh) {
          const {
            pb: Bh,
            Nb: xh,
            shallowClusterY: Vh,
            deepClusterY: kh
          } = hh;
          if (void 0 === xh || void 0 === Vh || void 0 === kh) return Bh;
          return Bh + (xh - Bh) * Math.max(0, Math.min(1, (Vh - bh) / (Vh - kh)))
        }

        function Rb(hh, bh, Bh) {
          const xh = [];
          return Bh.Yb && xh.push({
            offset: Bb,
            iZ: hh[bh].id
          }), Bh.Qb && xh.push({
            offset: Vb,
            iZ: hh[`${bh}|meta|rot2|side`].id
          }, {
            offset: kb,
            iZ: hh[`${bh}|meta|rot4|side`].id
          }, {
            offset: Ob,
            iZ: hh[`${bh}|meta|rot1|side`].id
          }, {
            offset: vb,
            iZ: hh[`${bh}|meta|rot3|side`].id
          }), Bh.Lb && xh.push({
            offset: xb,
            iZ: hh[`${bh}|meta|rot1|top`].id
          }), xh
        }

        function nb(hh, bh) {
          return null === bh ? function(hh) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: Rb(hh, "Crystal", {
                Yb: !0,
                Qb: !0,
                Lb: !0
              }),
              clusterBoxSize: 4,
              Ib: .8,
              Jb: 0,
              pb: .12,
              Nb: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: Rb(hh, "Glowing Mushroom", {
                Yb: !0,
                Qb: !0,
                Lb: !1
              }),
              clusterBoxSize: 4,
              Ib: .7,
              Jb: 2,
              pb: .58
            }]
          }(hh) : bh.map((bh => function(hh, bh) {
            const Bh = bh.Sb;
            return {
              seedPrefix: bh.blockName,
              anchorOptions: Rb(hh, bh.blockName, {
                Yb: bh.Yb,
                Qb: bh.Qb,
                Lb: bh.Lb
              }),
              clusterBoxSize: 4,
              Ib: bh.Ib,
              Jb: bh.Jb,
              pb: bh.pb,
              Nb: null === Bh || void 0 === Bh ? void 0 : Bh.Nb,
              shallowClusterY: null === Bh || void 0 === Bh ? void 0 : Bh.gb,
              deepClusterY: null === Bh || void 0 === Bh ? void 0 : Bh.Fb
            }
          }(hh, bh)))
        }

        function ob(hh, bh, Bh, xh, Vh) {
          for (let vh = 0; vh < Bh.numCaveTypes; vh++) {
            if (xh && 0 !== Bh.caveTypeToBlockIds[vh]) continue;
            const Zh = Bh.getOrGenerate(hh, bh, vh, kh.b.FloorY);
            if (Zh === Oh.q) continue;
            Tb(Vh, Zh, Bh.getOrGenerate(hh, bh, vh, kh.b.CeilingY))
          }
        }

        function Wb(hh, bh, Bh, xh) {
          const Vh = [];
          return ob(hh, bh, Bh, xh, Vh), Vh
        }

        function Tb(hh, bh, Bh) {
          let xh = 0;
          for (; xh < hh.length;) {
            const Vh = hh[xh];
            if (bh > Vh.ceilingY) break;
            Bh < Vh.floorY ? xh++ : (bh = Math.min(Vh.floorY, bh), Bh = Math.max(Vh.ceilingY, Bh), hh.splice(xh, 1))
          }
          hh.splice(xh, 0, {
            floorY: bh,
            ceilingY: Bh
          })
        }
        class Hb {
          constructor(hh) {
            this.caveHeightmapVals = hh
          }
          generate(hh, bh) {
            return Wb(hh, bh, this.caveHeightmapVals, !1)
          }
        }
        class tb {
          constructor(hh, bh, Bh, xh) {
            this.caveHeightmapVals = hh, this.heightmapVals = bh, this.surfaceMargin = Bh, this.minCaveHeight = xh
          }
          generate(hh, bh) {
            const Bh = Wb(hh, bh, this.caveHeightmapVals, !0);
            if (0 === Bh.length) return Bh;
            const xh = this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: Vh
              } = this,
              Oh = [];
            for (const kh of Bh) {
              const hh = Math.min(kh.ceilingY, xh);
              hh - kh.floorY + 1 < Vh || Oh.push(hh === kh.ceilingY ? kh : {
                floorY: kh.floorY,
                ceilingY: hh
              })
            }
            return Oh
          }
        }
        class fb {
          constructor(hh, bh, Bh, Vh) {
            this.heightmapVals = hh, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new xh.q(new Hb(bh)), this.decoratableCavesCache = new xh.q(new tb(bh, hh, Bh, Vh))
          }
          getAllCaves(hh, bh) {
            return this.allCavesCache.getOrGenerate(hh, bh)
          }
          getGroundHeight(hh, bh) {
            return this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight)
          }
          getDecoratableCaves(hh, bh) {
            return this.decoratableCavesCache.getOrGenerate(hh, bh)
          }
        }

        function Xb(hh, bh, Bh, xh) {
          if (bh > xh.getGroundHeight(hh, Bh)) return !1;
          const Vh = xh.getAllCaves(hh, Bh);
          for (const kh of Vh)
            if (bh >= kh.floorY && bh <= kh.ceilingY) return !1;
          return !0
        }

        function Kb(hh, bh, Bh, xh, Vh, kh) {
          let Oh = null;
          const vh = [];
          for (const Zh of xh) {
            Xb(hh + Zh.offset[0], bh + Zh.offset[1], Bh + Zh.offset[2], kh) && (Zh.offset === Bb ? Oh = Zh : vh.push(Zh))
          }
          return null !== Oh ? Oh : 0 === vh.length ? null : vh[Math.floor(Vh * vh.length)]
        }
        class mb {
          constructor(hh, bh, Bh) {
            let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.KW = bh, this.seed = Bh, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const kh = nb(hh, xh);
            let Oh = 0,
              vh = 0;
            for (const Vh of kh) {
              var Zh;
              if (!Number.isInteger(Vh.clusterBoxSize) || Vh.clusterBoxSize < 2 || Vh.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Vh.seedPrefix}" has invalid clusterBoxSize (${Vh.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const hh = Vh.clusterBoxSize >> 1;
              hh > Oh && (Oh = hh), vh += Math.max(Vh.pb, null !== (Zh = Vh.Nb) && void 0 !== Zh ? Zh : Vh.pb)
            }
            if (vh > 1) throw new Error(`Cave decoration cluster chances sum to ${vh} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new Vh.d("caveDeco", 10, !1, !0, Bh, 4, bh, null, !0), this.pointsGen.assertReachableFromChunkCentre(bh, Oh), this.configs = kh, this.maxHalfBox = Oh
          }
          getDecorationsForChunkColumn(hh, bh, Bh, xh) {
            const Vh = [],
              kh = this.KW,
              Oh = hh + kh,
              vh = bh + kh,
              Zh = new fb(Bh, xh, 4, 3),
              Rh = hh + (kh >> 1),
              nh = bh + (kh >> 1),
              oh = this.pointsGen.getPointsAroundPoint(Rh, nh),
              Wh = this.maxHalfBox;
            for (const Th of oh) {
              const Bh = Th[0],
                xh = Th[1];
              Bh + Wh <= hh || Bh - Wh >= Oh || xh + Wh <= bh || xh - Wh >= vh || this.collectClusterPlacements(Bh, xh, hh, Oh, bh, vh, Zh, Vh)
            }
            return Vh
          }
          static addCaveDecorationsToChunk(hh, bh, Bh, xh, Vh, kh) {
            const Oh = Bh + Vh;
            for (const vh of kh) vh.y >= Bh && vh.y < Oh && hh.set(vh.x - bh, vh.y - Bh, vh.z - xh, vh.iZ)
          }
          collectClusterPlacements(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
            const Zh = Oh.getDecoratableCaves(hh, bh);
            if (0 === Zh.length) return;
            const nh = new Rh.l(`${this.seed}|${hh}|${bh}|cluster`),
              oh = nh.next(),
              Wh = nh.next(),
              Th = nh.next(),
              Hh = Zh[Math.floor(oh * Zh.length)],
              th = Hh.floorY + Math.floor(Wh * (Hh.ceilingY - Hh.floorY + 1));
            let fh = 0,
              Xh = null;
            for (const Rh of this.configs)
              if (fh += Zb(Rh, th), Th < fh) {
                Xh = Rh;
                break
              } if (null === Xh) return;
            const Kh = [];
            if (this.scatterClusterCells(hh, th, bh, Xh, Oh, nh, Kh), !(Kh.length < Xh.Jb))
              for (const Rh of Kh) Rh.x >= Bh && Rh.x < xh && Rh.z >= Vh && Rh.z < kh && vh.push(Rh)
          }
          scatterClusterCells(hh, bh, Bh, xh, Vh, kh, Oh) {
            const {
              clusterBoxSize: vh,
              Ib: Zh,
              anchorOptions: Rh
            } = xh, nh = vh >> 1, oh = hh - nh, Wh = bh - nh, Th = Bh - nh;
            for (let Hh = 0; Hh < nh; Hh++)
              for (let hh = 0; hh < nh; hh++)
                for (let bh = 0; bh < nh; bh++) {
                  const Bh = kh.next(),
                    xh = kh.next(),
                    vh = kh.next();
                  if (Bh >= Zh) continue;
                  const nh = Math.floor(8 * xh),
                    th = oh + 2 * Hh + (1 & nh),
                    fh = Wh + 2 * hh + (nh >> 1 & 1),
                    Xh = Th + 2 * bh + (nh >> 2 & 1);
                  if (!wb(th, fh, Xh, Vh)) continue;
                  const Kh = Kb(th, fh, Xh, Rh, vh, Vh);
                  null !== Kh && Oh.push({
                    x: th,
                    y: fh,
                    z: Xh,
                    iZ: Kh.iZ
                  })
                }
          }
        }

        function wb(hh, bh, Bh, xh) {
          const Vh = xh.getDecoratableCaves(hh, Bh);
          for (const kh of Vh)
            if (bh >= kh.floorY && bh <= kh.ceilingY) return !0;
          return !1
        }
        var lb = Bh(66918),
          Cb = Bh(66826);
        const ib = [{
          blockName: "Moonstone Ore",
          radius: 2,
          yb: 40,
          tb: -85,
          fb: -85,
          Pb: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          yb: 13,
          tb: -100,
          fb: -85,
          Pb: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          yb: 10,
          tb: -100,
          fb: -75,
          Pb: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          yb: 5,
          tb: -80,
          fb: 15,
          Pb: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          yb: 4,
          tb: -60,
          fb: 40,
          Pb: .5
        }];
        class Yb {
          constructor(hh, bh, Bh, xh) {
            this.seed = bh, this.KW = Bh, this.eb = void 0, this.eb = xh.map((xh => {
              const kh = new Vh.d("ore", xh.yb, !1, !0, `${bh}${xh.blockName}`, 20, Bh, null, !0);
              return kh.assertReachableFromChunkCentre(Bh, xh.radius), {
                iZ: (0, Zh.E)(xh.blockName, hh),
                radius: xh.radius,
                yb: xh.yb,
                tb: xh.tb,
                fb: xh.fb,
                Pb: xh.Pb,
                pointGenerator: kh
              }
            }))
          }
          getOreBlocksForChunk(hh, bh) {
            const Bh = [],
              Vh = new Rh.l(`${hh}${bh}${this.seed}oreExists`);
            for (const kh of this.eb) {
              const Oh = kh.pointGenerator.getPointsAroundPoint(hh + this.KW / 2, bh + this.KW / 2),
                vh = hh + this.KW + kh.radius,
                Zh = hh - kh.radius - 1,
                nh = bh + this.KW + kh.radius,
                oh = bh - kh.radius - 1;
              for (const Wh of Oh) {
                if (Wh[0] >= vh || Wh[0] <= Zh || Wh[1] >= nh || Wh[1] <= oh) continue;
                const Oh = new Rh.l(`${Wh[0]}${Wh[1]}${this.seed}ore`),
                  Th = Math.floor(Oh.next() * (kh.fb + 1 - kh.tb)) + kh.tb,
                  Hh = Math.max(hh, Wh[0] - kh.radius),
                  th = Math.min(hh + this.KW - 1, Wh[0] + kh.radius),
                  fh = Math.max(bh, Wh[1] - kh.radius),
                  Xh = Math.min(bh + this.KW - 1, Wh[1] + kh.radius);
                for (let hh = Hh; hh <= th; hh++)
                  for (let bh = fh; bh <= Xh; bh++) {
                    (0, xh.I)(Wh, hh, bh) > kh.radius || (Vh.next() >= kh.Pb || Bh.push(hh, Th, bh, kh.iZ))
                  }
              }
            }
            return new Int32Array(Bh)
          }
          addOresToChunk(hh, bh, Bh, xh, Vh, Oh, vh) {
            const Zh = Bh + this.KW,
              Rh = vh.length;
            for (let nh = 0; nh < Rh; nh += 4) {
              const Rh = vh[nh + 1];
              if (Rh < Bh || Rh >= Zh) continue;
              const oh = vh[nh],
                Wh = vh[nh + 2];
              if (Rh < Oh.get(oh, Wh, kh.d.GroundHeight) - Vh) {
                const Vh = vh[nh + 3];
                hh.set(oh - bh, Rh - Bh, Wh - xh, Vh)
              }
            }
          }
        }
        class Qb {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(hh, bh, Bh, xh) {
            return this.blocks.push(hh, this.startY + bh, Bh, xh), xh
          }
        }
        class Lb {
          constructor(hh, bh, Bh, xh) {
            this.KW = hh, this.biomeSelector = bh, this.seed = Bh, this.random = new Rh.l(""), this.lilyPadId = void 0, this.lilyPadId = xh["Lily Pad"].id
          }
          getInfoForChunkColumn(hh, bh, Bh, xh, Vh, vh) {
            const Zh = [],
              Rh = [],
              nh = [],
              oh = new Qb;
            let Wh = 1 / 0,
              Th = -1 / 0,
              Hh = !1;
            for (let th = hh; th < hh + this.KW; th++)
              for (let fh = bh; fh < bh + this.KW; fh++) {
                const Xh = this.biomeSelector.getBiomeFromId(Vh.biomeIds.get(th, fh)),
                  mh = Bh.getOrGenerate(th, fh, kh.d.GroundHeight),
                  wh = Bh.getOrGenerate(th, fh, kh.d.WaterHeight);
                Wh = Math.min(Wh, mh), Th = Math.max(Th, mh);
                const lh = th - hh,
                  Ch = fh - bh;
                if (wh !== Oh.u) {
                  Hh = !0, mh < wh && Zh.push(lh, Ch, mh + 1, wh, Xh.topwaterBlockType), Xh.hasScatteredLakes && 1 === Bh.getOrGenerate(th, fh, kh.d.IsLake) && (this.random.reseed(`${th}|${fh}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(th, fh, Bh) && nh.push(lh, wh + 1, Ch, this.lilyPadId));
                  continue
                }
                let ih = Xh.floraGenerator;
                if (Xh.hasScatteredLakes && this.isBesideLake(th, fh, Bh) && (this.random.reseed(`${th}|${fh}|${this.seed}oasisShore`), this.random.next() < .85 && (Rh.push(lh, mh, Ch), ih = this.biomeSelector.baseBiome.floraGenerator)), !Kh.isInCave(th, mh, fh, xh) && !uh.e.isWithinFixedPointPrefab(th, fh, vh))
                  for (let Bh = mh + 1; Bh <= mh + Xh.maxFloraHeight; Bh += this.KW) oh.startY = Bh, ih.addBiomeFloraToColumn(oh, hh, bh, th, Bh, fh, mh)
              }
            return {
              minTerrainHeight: Wh,
              maxTerrainHeight: Th,
              hasWater: Hh,
              water: new Int32Array(Zh),
              banks: new Int32Array(Rh),
              flora: new Int32Array(oh.blocks),
              lilyPads: new Int32Array(nh)
            }
          }
          static hasFloraAt(hh, bh, Bh, xh) {
            let {
              flora: Vh
            } = hh;
            for (let kh = 0; kh < Vh.length; kh += 4)
              if (Vh[kh] === bh && Vh[kh + 2] === Bh && xh.has(Vh[kh + 3])) return !0;
            return !1
          }
          isInsideWater(hh, bh, Bh) {
            return Bh.getOrGenerate(hh + 1, bh, kh.d.WaterHeight) !== Oh.u && Bh.getOrGenerate(hh - 1, bh, kh.d.WaterHeight) !== Oh.u && Bh.getOrGenerate(hh, bh + 1, kh.d.WaterHeight) !== Oh.u && Bh.getOrGenerate(hh, bh - 1, kh.d.WaterHeight) !== Oh.u
          }
          isBesideLake(hh, bh, Bh) {
            return this.isLakeWater(hh + 1, bh, Bh) || this.isLakeWater(hh - 1, bh, Bh) || this.isLakeWater(hh, bh + 1, Bh) || this.isLakeWater(hh, bh - 1, Bh)
          }
          isLakeWater(hh, bh, Bh) {
            return Bh.getOrGenerate(hh, bh, kh.d.WaterHeight) !== Oh.u && 1 === Bh.getOrGenerate(hh, bh, kh.d.IsLake)
          }
        }
        const pb = 32,
          db = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function Ib(hh) {
          return 65535 & hh
        }

        function Jb(hh, bh, Bh) {
          return "object" === typeof hh && null !== hh && hh.constructor === bh && Bh.every((Bh => hh[Bh] === bh.prototype[Bh]))
        }

        function Sb(hh) {
          return 0 | hh
        }

        function ab(hh) {
          const bh = [];
          for (const Bh of hh) {
            const hh = (0, hb.e)(Bh);
            if (null === hh) return null;
            bh.push(hh)
          }
          return bh
        }

        function Nb(hh) {
          if (!Jb(hh, Vh.d, db)) return null;
          const bh = hh,
            Bh = (0, hb.e)(bh.gridSize),
            xh = (0, hb.e)(bh.minDist);
          return bh.useJitteredGrid && bh.useKthClosestPoint && "string" === typeof bh.seed && null !== Bh && null !== xh ? {
            seed: bh.seed,
            gridSize: Bh,
            minDistance: xh
          } : null
        }

        function gb(hh) {
          const bh = [];
          for (const oh of hh.anchorOptions) {
            const hh = ab([oh.offset[0], oh.offset[1], oh.offset[2], oh.iZ]);
            if (null === hh) return null;
            const [Bh, xh, Vh, kh] = hh;
            bh.push({
              offset: [Bh, xh, Vh],
              iZ: kh,
              below: oh.offset === Bb
            })
          }
          const Bh = ab([hh.clusterBoxSize, hh.Ib, hh.Jb, hh.pb]);
          if (null === Bh) return null;
          const [xh, Vh, kh, Oh] = Bh, {
            Nb: vh,
            shallowClusterY: Zh,
            deepClusterY: Rh
          } = hh;
          let nh = null;
          if (void 0 !== vh && void 0 !== Zh && void 0 !== Rh) {
            const hh = ab([vh, Zh, Rh]);
            if (null === hh) return null;
            nh = [hh[0], hh[1], hh[2]]
          }
          return {
            anchors: bh,
            clusterBoxSize: xh,
            Ib: Vh,
            Jb: kh,
            pb: Oh,
            ramp: nh
          }
        }

        function Fb(hh) {
          if (!Jb(hh, lb.b, ["addBiomeFloraToColumn"])) return null;
          const bh = hh,
            Bh = ab([bh.grassChance, bh.tallGrassChance, bh.cornChance, bh.spectralGrassChance, bh.pineGrassChance, bh.pineFernChance, bh.jungleTallGrassChance, bh.catnipChance, bh.autumnFernChance]),
            xh = ab([bh.cactusChance, bh.maxCactusHeight]),
            kh = function(hh) {
              const bh = (0, hb.e)(hh.totalFlowerPatchChance);
              if (null === bh) return;
              if (!hh.doFlowerGen || !(bh > 0)) return null;
              const Bh = hh.flowerPatchPointGen,
                xh = Jb(Bh, Vh.d, db) ? (0, hb.m)(Bh) : null,
                kh = (0, hb.e)(hh.maxPatchRadius);
              if (null === xh || null === kh || !Array.isArray(hh.flowerInfos)) return;
              const Oh = [];
              for (const Vh of hh.flowerInfos) {
                var vh, Zh;
                const bh = ab([null === Vh || void 0 === Vh ? void 0 : Vh.patchChance, null === Vh || void 0 === Vh ? void 0 : Vh.insidePatchSpawnChance, null === Vh || void 0 === Vh ? void 0 : Vh.patchRadius]),
                  Bh = (0, hb.e)(null === (vh = hh.blockMetadata) || void 0 === vh || null === (Zh = vh[null === Vh || void 0 === Vh ? void 0 : Vh.flower]) || void 0 === Zh ? void 0 : Zh.id);
                if (null === bh || null === Bh) return;
                const [xh, kh, Rh] = bh;
                Oh.push({
                  patchChance: xh,
                  insidePatchSpawnChance: kh,
                  patchRadius: Rh,
                  iZ: Sb(Bh)
                })
              }
              return {
                points: xh,
                flowers: Oh,
                maxPatchRadius: kh,
                totalPatchChance: bh
              }
            }(bh);
          if (bh.KW !== pb || "string" !== typeof bh.seed || null === Bh || null === xh || void 0 === kh) return null;
          const Oh = [bh.grassId, bh.tallGrassId, bh.tallGrassTopId, bh.cornSeedsId, bh.cornPlantId, bh.spectralGrassId, bh.pineGrassId, bh.pineFernId, bh.jungleTallGrassId, bh.jungleTallGrassTopId, bh.catnipId, bh.autumnFernId, bh.cactusId, bh.fatCactusId].map(Sb);
          return {
            seed: bh.seed,
            chances: Bh,
            ids: Oh,
            cactusChance: xh[0],
            maxCactusHeight: xh[1],
            flowers: kh
          }
        }

        function sb(hh) {
          const {
            biomeSelector: bh,
            surfaceGenerator: Bh,
            caveDecorationGenerator: xh,
            chunkFiller: Vh
          } = hh, kh = Vh.oreGenerator;
          if (hh.KW !== pb || !Jb(bh, bb.c, ["getBiomeFromId"]) || !Jb(Bh, Lb, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || Bh.KW !== pb || Bh.biomeSelector !== bh || "string" !== typeof Bh.seed || kh.seed !== Bh.seed || xh.seed !== Bh.seed) return null;
          const Oh = function(hh) {
              if (!Jb(hh, Yb, ["getOreBlocksForChunk"]) || hh.KW !== pb) return null;
              const bh = [];
              for (const Bh of hh.eb) {
                const hh = Nb(Bh.pointGenerator),
                  xh = ab([Bh.radius, Bh.tb, Bh.fb, Bh.Pb]);
                if (null === hh || null === xh) return null;
                const [Vh, kh, Oh, vh] = xh;
                bh.push({
                  iZ: Sb(Bh.iZ),
                  radius: Vh,
                  tb: kh,
                  fb: Oh,
                  Pb: vh,
                  points: hh
                })
              }
              return bh
            }(kh),
            vh = function(hh, bh) {
              if (!Jb(hh, mb, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || hh.KW !== pb) return null;
              const Bh = Nb(hh.pointsGen),
                xh = (0, hb.e)(hh.maxHalfBox),
                {
                  numCaveTypes: Vh,
                  caveTypeToBlockId: kh
                } = bh.caveMetadataForChunkCache;
              if (null === Bh || null === xh || 16 !== Vh) return null;
              const Oh = [];
              for (const Zh of hh.configs) {
                const hh = gb(Zh);
                if (null === hh) return null;
                Oh.push(hh)
              }
              const vh = [];
              for (let Zh = 0; Zh < 16; Zh++) vh.push(0 === kh[Zh]);
              return {
                points: Bh,
                configs: Oh,
                maxHalfBox: xh,
                air: vh
              }
            }(xh, hh.caveGenerator);
          if (null === Oh || null === vh) return null;
          const Zh = [],
            Rh = [],
            nh = hh => {
              let bh = Zh.indexOf(hh);
              if (-1 === bh) {
                const Bh = Fb(hh);
                if (null === Bh) return -1;
                bh = Zh.length, Zh.push(hh), Rh.push(Bh)
              }
              return bh
            },
            oh = nh(bh.baseBiome.floraGenerator);
          if (-1 === oh) return null;
          const Wh = [];
          for (const {
              biome: Th
            }
            of bh.sb) {
            const hh = Th.wastelandTables(),
              bh = null === hh ? nh(Th.floraGenerator) : (0, Cb.i)(hh),
              Bh = (0, hb.e)(Th.maxFloraHeight);
            if (Th.oreGenerator !== kh || -1 === bh || null === bh || null === Bh) return null;
            Wh.push({
              topwaterBlock: Sb(Th.topwaterBlockType),
              hasScatteredLakes: Boolean(Th.hasScatteredLakes),
              maxFloraHeight: Bh,
              flora: bh
            })
          }
          return {
            seed: Bh.seed,
            eb: Oh,
            Cb: vh,
            floras: Rh,
            sb: Wh,
            baseFlora: oh,
            lilyPadId: Sb(Bh.lilyPadId)
          }
        }
        var qb = Bh(66909);
        let zb = null;
        class cb {
          constructor(hh, bh, Bh, kh, Oh, vh, Zh, Rh) {
            this.biomeSelector = hh, this.noWaterHeightmapGenerator = bh, this.hydrology = Bh, this.lakeRadiusNoiseModifier = kh, this.seed = Oh, this.needOutsideWaterDist = Zh, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, zb || (zb = new oh.b("scattered lakes", Rh ? 4e3 : 500, 6e4)), this.lakes = zb.partition(), this.pointGenerator = new Vh.d("oasisLake", this.distApart, !1, !0, `${Oh}oasisLake`, 6, vh), this.lakeRadiusNoiseAmplitude = (0, xh.G)(kh)
          }
          getWaterGenInfo(hh, bh, Bh) {
            const Vh = this.maxRadius + Bh,
              kh = Vh * Vh;
            let Oh, vh = null,
              Zh = 0,
              Rh = 0,
              nh = 1e4;
            for (const oh of this.pointGenerator.getPointsAroundPoint(hh, bh)) {
              if ((0, xh.P)(oh, hh, bh) > kh) continue;
              const Bh = this.getLakeAtOrigin(oh);
              if (null === Bh) continue;
              void 0 === Oh && (Oh = this.lakeRadiusNoiseModifier.getOctaves(hh, bh) + this.lakeRadiusNoiseAmplitude);
              const Vh = (0, xh.M)(Bh.origin, hh, bh),
                Wh = Oh * (Bh.radius / this.maxRadius),
                Th = Bh.radius - Wh,
                Hh = Vh - Th;
              Hh >= nh || (nh = Hh, vh = Bh, Zh = Vh, Rh = Th)
            }
            return null === vh ? null : {
              distFromWater: Zh,
              waterRadius: Rh,
              waterHeight: vh.waterHeight,
              waterbedHeight: vh.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(hh) {
            const bh = this.lakes.get(hh[0], hh[1]);
            if (!(0, Zh.K)(bh)) return bh.lake;
            const Bh = this.buildLake(hh);
            return this.lakes.set(hh[0], hh[1], {
              lake: Bh
            }), Bh
          }
          buildLake(hh) {
            const bh = this.biomeSelector.generate(hh[0], hh[1]);
            if (!bh[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: Bh,
              maxRadius: xh,
              minGapFromHydrologyWater: Vh
            } = this, kh = new Rh.l(`${hh[0]}|${hh[1]}${this.seed}oasisLake`), Oh = this.hydrology.getHydrologyWaterGenInfo(hh[0], hh[1]), vh = Math.floor(Oh.distFromWater - Oh.waterRadius - Vh);
            if (vh < Bh) return null;
            const Zh = Math.min(Bh + Math.floor(kh.next() * (xh - Bh + 1)), vh),
              nh = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(hh[0], hh[1], bh) - 7);
            return {
              origin: [hh[0], hh[1]],
              radius: Zh,
              waterHeight: nh,
              bedHeight: Math.floor(nh - (4 + .35 * Zh))
            }
          }
        }
        class Db {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let jb = null;
        class eb {
          constructor(hh, bh, Bh, Vh, kh, Oh, vh, Zh) {
            this.biomeSelector = hh, this.noWaterHeightmapGenerator = bh, this.needOutsideWaterBodyDist = Oh, this.Kb = Zh, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, jb || (jb = new oh.b("water cells", vh ? 800 : 60, 6e4)), this.waterBodyInfos = jb.partition();
            const Rh = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + Oh + kh;
            this.cellCenterMaxOffset = this.gridSize / 2 - Rh, this.seed = Bh, this.lakeRadiusNoiseModifier = new xh.l([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${Bh}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, xh.G)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new cb(hh, bh, this, this.lakeRadiusNoiseModifier, Bh, Vh, Oh, vh)
          }
          getInfoNeededForWaterGen(hh, bh) {
            let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.Kb) return yb(this.needOutsideWaterBodyDist);
            const xh = this.getHydrologyWaterGenInfo(hh, bh);
            if (!Bh) return xh;
            const Vh = this.scatteredLakes.getWaterGenInfo(hh, bh, this.needOutsideWaterBodyDist);
            return null === Vh || Gb(xh) <= Gb(Vh) ? xh : Vh
          }
          columnMayHaveScatteredLakes(hh, bh, Bh) {
            for (const {
                biome: xh
              }
              of hh)
              if (xh.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(bh, Bh)
          }
          getDistToScatteredLakeEdge(hh, bh, Bh) {
            const xh = this.scatteredLakes.getWaterGenInfo(hh, bh, Bh);
            return null === xh ? 1e4 : Gb(xh)
          }
          getHydrologyWaterGenInfo(hh, bh) {
            const Bh = [hh, bh],
              Vh = this.getWaterInfo(hh, bh, !0);
            let kh = 1e4,
              Oh = 0,
              vh = 0,
              Zh = 0,
              Rh = 0,
              nh = 0,
              oh = 0;
            if (Vh.downhill) {
              const {
                cv: hh,
                fracAlong: bh,
                lineSegmentLength: Wh
              } = (0, xh.C)(Bh, Vh.origin, Vh.downhill.origin);
              Oh = Math.floor(hh);
              let Th = Vh.incomingFlux;
              if (Th += bh * Vh.selfFlux, Zh = Math.min(1, Th / this.maxRiverSettings.atFlux), vh = Math.max(1, Math.ceil(Zh * this.maxRiverSettings.width)), kh = Oh - vh / 2, nh = Vh.originNoWaterHeight + -3, Vh.downhill.lakeInfo.hasLake) {
                oh = Vh.downhill.lakeInfo.lakeWaterHeight;
                const hh = Wh - Vh.downhill.lakeInfo.lakeRadius,
                  Bh = Wh * bh;
                Rh = Math.min(1, Bh / hh)
              } else oh = Vh.downhill.originNoWaterHeight + -3, Rh = bh
            }
            for (const Wh of Vh.uphills) {
              const {
                cv: hh,
                fracAlong: bh,
                lineSegmentLength: Th
              } = (0, xh.C)(Bh, Wh.origin, Vh.origin), Hh = Math.floor(hh);
              let th = Wh.incomingFlux;
              th += bh * Wh.selfFlux;
              const fh = Math.min(1, th / this.maxRiverSettings.atFlux),
                Xh = Math.max(1, Math.ceil(fh * this.maxRiverSettings.width)),
                Kh = Hh - Xh / 2;
              if (Kh < kh)
                if (kh = Kh, Oh = Hh, Zh = fh, vh = Xh, nh = Wh.originNoWaterHeight + -3, Vh.lakeInfo.hasLake) {
                  oh = Vh.lakeInfo.lakeWaterHeight;
                  const hh = Th - Vh.lakeInfo.lakeRadius,
                    Bh = Th * bh;
                  Rh = Math.min(1, Bh / hh)
                } else oh = Vh.originNoWaterHeight + -3, Rh = bh
            }
            if (1e4 !== kh) {
              let Bh = 1e4,
                Wh = 0;
              if (Vh.lakeInfo.hasLake) {
                const kh = Vh.lakeInfo;
                let Oh = this.lakeRadiusNoiseModifier.getOctaves(hh, bh);
                Oh += this.lakeRadiusNoiseAmplitude;
                Oh *= kh.lakeRadius / this.lakeSettings.maxRadius, Wh = kh.lakeRadius - Oh, Bh = (0, xh.M)(Vh.origin, hh, bh) - Wh
              }
              const Th = Math.floor(oh + (nh - oh) * (1 - Rh)),
                Hh = Th - (Math.ceil(10 * Zh) + 2);
              if (kh < Bh) {
                return {
                  distFromWater: Oh,
                  waterRadius: (vh + this.widthOffset) / 2,
                  waterHeight: Th,
                  waterbedHeight: Hh,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const Bh = (0, xh.M)(Vh.origin, hh, bh),
                  kh = Vh.lakeInfo;
                return {
                  distFromWater: Bh,
                  waterRadius: Wh,
                  waterHeight: kh.lakeWaterHeight,
                  waterbedHeight: kh.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return yb(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(hh, bh, Bh) {
            const xh = Math.floor(hh / this.gridSize),
              Vh = Math.floor(bh / this.gridSize),
              kh = this.getCellInfo(xh, Vh);
            if (kh.uphills || this.fillInUphillInfo(xh, Vh, kh), kh.downhill || kh.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(kh), kh.lakeInfo.lakeCreationHasBeenAttempted = !0), Bh && kh.downhill) {
              const hh = this.getWaterInfo(kh.downhill.origin[0], kh.downhill.origin[1], !1);
              kh.downhill.lakeInfo = hh.lakeInfo
            }
            return kh
          }
          getCellInfo(hh, bh) {
            if (hh === this.lastReadInfo.cellX && bh === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const Bh = this.waterBodyInfos.get(hh, bh);
            if (!(0, Zh.K)(Bh)) return this.lastReadInfo.cellX = hh, this.lastReadInfo.cellZ = bh, this.lastReadInfo.info = Bh, Bh;
            const xh = this.getCellOrigin(hh, bh),
              Vh = this.biomeSelector.generate(xh[0], xh[1]),
              kh = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(xh[0], xh[1], Vh),
              Oh = {
                origin: xh,
                originNoWaterHeight: kh,
                downhill: this.getDownhillFromCell(hh, bh, kh),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(xh[0], xh[1]),
                lakeInfo: new Db
              };
            return this.lastReadInfo.cellX = hh, this.lastReadInfo.cellZ = bh, this.lastReadInfo.info = Oh, this.waterBodyInfos.set(hh, bh, Oh), Oh
          }
          fillInUphillInfo(hh, bh, Bh) {
            const xh = this.getUphillsFromCell(hh, bh);
            let Vh = 0;
            for (const {
                incomingFlux: kh,
                selfFlux: Oh
              }
              of xh) Vh += kh + Oh;
            Bh.uphills = xh, Bh.incomingFlux = Vh
          }
          getUphillsFromCell(hh, bh) {
            const Bh = [];
            for (let kh = -1; kh <= 1; kh++)
              for (let Oh = -1; Oh <= 1; Oh++) {
                var xh, Vh;
                const vh = hh + kh,
                  Zh = bh + Oh,
                  Rh = Math.abs(kh) + Math.abs(Oh);
                if (2 === Rh || 0 === Rh) continue;
                const nh = this.getCellInfo(vh, Zh);
                (null === (xh = nh.downhill) || void 0 === xh ? void 0 : xh.cell[0]) === hh && (null === (Vh = nh.downhill) || void 0 === Vh ? void 0 : Vh.cell[1]) === bh && (nh.uphills || this.fillInUphillInfo(vh, Zh, nh), Bh.push({
                  incomingFlux: nh.incomingFlux,
                  selfFlux: nh.selfFlux,
                  origin: nh.origin,
                  originNoWaterHeight: nh.originNoWaterHeight
                }))
              }
            return Bh
          }
          getDownhillFromCell(hh, bh, Bh) {
            const xh = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new Db
            };
            let Vh = -1;
            for (let kh = -1; kh <= 1; kh++)
              for (let Oh = -1; Oh <= 1; Oh++) {
                const vh = hh + kh,
                  Zh = bh + Oh,
                  Rh = Math.abs(kh) + Math.abs(Oh);
                if (2 === Rh || 0 === Rh) continue;
                const nh = this.getCellOrigin(vh, Zh),
                  oh = this.biomeSelector.generate(nh[0], nh[1]),
                  Wh = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(nh[0], nh[1], oh),
                  Th = Bh - Wh;
                Th > 0 && Th > Vh && (Vh = Th, xh.cell[0] = vh, xh.cell[1] = Zh, xh.origin = nh, xh.originNoWaterHeight = Wh)
              }
            return -1 !== Vh ? xh : null
          }
          getCellOrigin(hh, bh) {
            const Bh = hh * this.gridSize + this.gridSize / 2,
              xh = bh * this.gridSize + this.gridSize / 2,
              Vh = new Rh.l(`${hh}${bh}${this.seed}riverCell`);
            return [Bh + Math.floor(Vh.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), xh + Math.floor(Vh.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(hh) {
            const bh = hh.lakeInfo,
              Bh = hh.incomingFlux + hh.selfFlux;
            if (Bh < this.lakeSettings.noLakeFluxCutoff) return;
            bh.hasLake = !0;
            const xh = Bh / this.lakeSettings.maxRadiusAtFlux,
              Vh = this.lakeSettings.minRadius + Math.ceil(xh * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            bh.lakeRadius = Vh, bh.lakeWaterHeight = Math.floor(hh.originNoWaterHeight - 7);
            const kh = 4 + .35 * Vh;
            bh.lakeBedHeight = Math.floor(bh.lakeWaterHeight - kh)
          }
          getRainfall(hh, bh) {
            return 100
          }
        }

        function Gb(hh) {
          let {
            distFromWater: bh,
            waterRadius: Bh
          } = hh;
          return bh - Bh
        }

        function yb(hh) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: hh
          }
        }
        const Pb = [0, 90, 180, 270];

        function rb(hh) {
          var bh;
          return null === hh ? null : null !== (bh = (0, hb.e)(hh)) && void 0 !== bh ? bh : void 0
        }

        function Ub(hh) {
          if (!Jb(hh, Rh.i, ["sample"])) return null;
          const bh = hh.distribution;
          if (!Array.isArray(bh) || 0 === bh.length) return null;
          const Bh = [],
            xh = [];
          for (const Vh of bh) {
            const hh = (0, hb.e)(Vh.cumulativeProbability);
            if (null === hh) return null;
            Bh.push(hh), xh.push(Vh.value)
          }
          return {
            spec: {
              cumulative: Bh
            },
            values: xh
          }
        }

        function Ab(hh, bh) {
          if (!Array.isArray(hh)) return null;
          const Bh = [];
          for (const xh of hh) {
            const hh = (0, hb.e)(xh.localX),
              Vh = (0, hb.e)(xh.localY),
              kh = (0, hb.e)(xh.localZ),
              Oh = Ub(xh[bh]);
            if (null === hh || null === Vh || null === kh || null === Oh) return null;
            Bh.push({
              local: [hh, Vh, kh],
              cv: Oh.spec
            })
          }
          return Bh
        }

        function Mb(hh, bh) {
          if (null === hh) return null;
          if ("object" !== typeof hh || void 0 === hh) return;
          const {
            density: Bh,
            distribution: xh
          } = hh, Vh = (0, hb.e)(Bh), kh = Ub(xh);
          if (null === Vh || null === kh) return;
          const Oh = [];
          for (const vh of kh.values) {
            const hh = null === vh ? -1 : bh(vh);
            if (-2 === hh) return;
            Oh.push(hh)
          }
          return {
            density: Vh,
            cv: kh.spec,
            prefabs: Oh
          }
        }

        function Eb(hh) {
          var bh, Bh, xh;
          const {
            biomeSelector: Oh,
            treeGenerator: vh,
            prefabGenerator: Rh
          } = hh, nh = Rh, oh = vh;
          if (32 !== hh.KW || 32 !== nh.KW || !Jb(hh, Lx, ["getDistToLakeEdge"]) || !Jb(hh.waterBodyGenerator, eb, ["getDistToScatteredLakeEdge"]) || !Jb(Rh, aB, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !Jb(Oh, bb.c, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof nh.seed) return null;
          const Th = nh.seed,
            Hh = (0, hb.e)(nh.prefabRadius),
            th = Ub(kB),
            fh = Ub(OB);
          if (null === Hh || null === th || null === fh || !th.values.every((hh => Pb.includes(hh))) || !fh.values.every((hh => "boolean" === typeof hh))) return null;
          const Xh = [],
            Kh = nh.prefabCentrePointGeneratorPerDensityPerType;
          for (const Vh in Kh) {
            const hh = Kh[Vh];
            for (const bh in hh) {
              const Bh = hh[bh];
              if (null === Bh) continue;
              const xh = Nb(Bh);
              if (null === xh) return null;
              Xh.push({
                prefabType: Number(Vh),
                density: Number(bh),
                points: xh
              })
            }
          }
          const mh = [],
            wh = [],
            lh = hh => {
              let bh = mh.indexOf(hh);
              if (-1 === bh) {
                const Bh = "object" === typeof hh && null !== hh ? function(hh) {
                  const bh = [(0, hb.e)(hh.dimensionX), (0, hb.e)(hh.dimensionY), (0, hb.e)(hh.dimensionZ)],
                    Bh = (0, hb.e)(hh.groundingRadius),
                    xh = (0, hb.e)(hh.yOffset),
                    Vh = (0, hb.e)(hh.clearingRadiusSquared);
                  if (bh.includes(null) || null === Bh || null === xh || null === Vh) return null;
                  const kh = "centre" === hh.groundingPoints,
                    Oh = [];
                  if (!kh) {
                    if (!Array.isArray(hh.groundingPoints)) return null;
                    for (const bh of hh.groundingPoints) {
                      const hh = (0, hb.e)(bh.localX),
                        Bh = (0, hb.e)(bh.localZ);
                      if (null === hh || null === Bh) return null;
                      Oh.push([hh, Bh])
                    }
                  }
                  const vh = hh.undergroundYInterval;
                  let Zh = null;
                  if (null !== vh) {
                    if ("object" !== typeof vh || void 0 === vh) return null;
                    const {
                      tb: hh,
                      fb: bh
                    } = vh, Bh = (0, hb.e)(hh), xh = (0, hb.e)(bh);
                    if (null === Bh || null === xh) return null;
                    Zh = [Bh, xh]
                  }
                  const Rh = Ab(hh.chestLocations, "qualityDistribution"),
                    nh = Ab(hh.spawnerBlockLocations, "mobTypeDistribution");
                  return null === Rh || null === nh ? null : {
                    dims: bh,
                    centreGrounding: kh,
                    groundingPoints: Oh,
                    groundingRadius: Bh,
                    underground: Zh,
                    yOffset: xh,
                    transformations: Boolean(hh.transformationsEnabled),
                    clearingRadiusSq: Vh,
                    chests: Rh,
                    spawners: nh
                  }
                }(hh) : null;
                if (null === Bh) return -2;
                bh = mh.length, mh.push(hh), wh.push(Bh)
              }
              return bh
            };
          let Ch = !0;
          const ih = Jb(vh, GB, ["getTreesForChunk", "getRandTreeInfo"]) && oh.seed === Th ? function(hh) {
              const bh = hh.variableDensitySettings;
              if (!Jb(hh, Vh.d, [...db, "isPoint", "poissonCell", "backendPoints"]) || hh.useJitteredGrid || !hh.useIsPoint || null === bh || "string" !== typeof hh.seed) return null;
              const Bh = (0, hb.e)(hh.gridSize),
                xh = (0, hb.e)(hh.minDist),
                kh = (0, hb.e)(hh.gridSize - (hh.customCellGap || hh.minDist)),
                Oh = (0, hb.e)(bh.min),
                vh = (0, hb.e)(bh.max);
              return null === Bh || null === xh || null === kh || null === Oh || null === vh ? null : {
                cells: {
                  seed: hh.seed,
                  gridSize: Bh,
                  minDistance: xh,
                  shapeSize: kh
                },
                min: Oh,
                max: vh
              }
            }(oh.treePointGen) : null,
            Yh = (0, hb.e)(oh.maxTreeRadius);
          null !== ih && null !== Yh || (Ch = !1);
          const Qh = null !== (bh = null === ih || void 0 === ih ? void 0 : ih.max) && void 0 !== bh ? bh : 0,
            Lh = function(hh) {
              const bh = (0, hb.e)(hh.minTreeHeight),
                Bh = (0, hb.e)(hh.maxTreeHeight);
              if (null === bh || null === Bh || "object" !== typeof hh.treeInfos || null === hh.treeInfos) return null;
              const xh = {};
              for (const Vh of Object.keys(hh.treeInfos)) {
                const kh = hh.treeInfos[Vh],
                  Oh = Number(Vh);
                if (void 0 === kh || !Number.isInteger(Oh) || Oh < 0 || Oh > 255) return null;
                const vh = void 0 === kh.minHeight || null === kh.minHeight ? bh : (0, hb.e)(kh.minHeight),
                  Zh = void 0 === kh.maxHeight || null === kh.maxHeight ? Bh : (0, hb.e)(kh.maxHeight),
                  Rh = (0, hb.e)(kh.vineProbability);
                if (null === vh || null === Zh || null === Rh) return null;
                xh[Oh] = {
                  minHeight: vh,
                  maxHeight: Zh,
                  vineProbability: Rh
                }
              }
              return xh
            }(oh);
          null === Lh && (Ch = !1);
          const ph = [];
          for (const {
              biome: Vh
            }
            of Oh.sb) {
            const bh = (0, Cb.d)(Vh);
            if (Vh.getRandomPrefab !== qb.d.prototype.getRandomPrefab || Vh.hasPrefabs !== qb.d.prototype.hasPrefabs || !bh && Vh.allowsPrefab !== qb.d.prototype.allowsPrefab) return null;
            let Bh = null;
            if (Vh.canPlaceSurfacePrefab !== qb.d.prototype.canPlaceSurfacePrefab) {
              const bh = Vh;
              if (Bh = (0, hb.e)(bh.maxPrefabDistFromLakeEdge), !(Vh instanceof qb.y) || Vh.canPlaceSurfacePrefab !== qb.y.prototype.canPlaceSurfacePrefab || bh.worldGenerator !== hh || null === Bh) return null
            }
            const xh = Vh.prefabDataPerType,
              Oh = Mb(xh[kh.i.SURFACE], lh),
              vh = Mb(xh[kh.i.UNDERGROUND], lh),
              Zh = rb(Vh.maxSurfacePrefabRelief);
            if (void 0 === Oh || void 0 === vh || void 0 === Zh) return null;
            const Rh = rb(Vh.treeMinDist),
              nh = [];
            let oh = 0;
            if (void 0 !== Rh && Vh.getTotalTreeChance === qb.d.prototype.getTotalTreeChance && Array.isArray(Vh.treeChances)) {
              const hh = (0, hb.e)(Vh.getTotalTreeChance());
              oh = null !== hh && void 0 !== hh ? hh : 0;
              for (const bh of Vh.treeChances) {
                const hh = (0, hb.e)(bh.treeType),
                  Bh = (0, hb.e)(bh.chance);
                if (null === hh || null === Bh || null !== Lh && void 0 === Lh[hh]) {
                  Ch = !1;
                  break
                }
                nh.push([hh, Bh])
              }
              null === Rh || null !== hh && Number.isFinite(hh) && hh > 0 || (Ch = !1)
            } else Ch = !1;
            ph.push({
              tables: [Oh, vh],
              lakeEdgeMax: Bh,
              maxRelief: Zh,
              clearsSinkholes: bh,
              treeMinDist: null !== Rh && void 0 !== Rh ? Rh : null,
              densityDist: (null !== Rh && void 0 !== Rh ? Rh : 0) || Qh,
              treeChances: nh,
              totalTreeChance: oh
            })
          }
          const dh = {
              seed: Th,
              prefabRadius: Hh,
              hN: Xh,
              rotation: th.spec,
              mirror: fh.spec,
              rotationValues: th.values,
              mirrorValues: fh.values,
              prefabs: wh,
              sb: ph,
              treePoints: null !== (Bh = null === ih || void 0 === ih ? void 0 : ih.cells) && void 0 !== Bh ? Bh : {
                seed: Th,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (xh = null === ih || void 0 === ih ? void 0 : ih.min) && void 0 !== xh ? xh : 0,
              treeMax: Qh,
              maxTreeRadius: null !== Yh && void 0 !== Yh ? Yh : 0,
              treeInfos: ub(Lh),
              fallenLogType: Zh.w.FallenLog
            },
            Ih = {
              prefabs: mh,
              rotationValues: th.values,
              mirrorValues: fh.values
            };
          return !ph.some((hh => {
            let {
              treeMinDist: bh
            } = hh;
            return null !== bh
          })) || null === ih || ih.max > ih.min || (Ch = !1), {
            spec: dh,
            live: Ih,
            stages: Wh.K | (Ch ? Wh.M : 0)
          }
        }

        function ub(hh) {
          const bh = [];
          if (null === hh) return bh;
          const Bh = Math.max(-1, ...Object.keys(hh).map(Number));
          for (let Vh = 0; Vh <= Bh; Vh++) {
            var xh;
            bh.push(null !== (xh = hh[Vh]) && void 0 !== xh ? xh : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return bh
        }

        function hB(hh) {
          return JSON.stringify(hh).slice(1, -1)
        }

        function bB(hh) {
          if (!Jb(hh, Rh.m, ["sample"])) return null;
          const bh = hh.uniformRealDistribution;
          if (!Jb(bh, Rh.o, ["sample"])) return null;
          const {
            multiplier: Bh,
            offset: xh
          } = bh, Vh = (0, hb.e)(Bh), kh = (0, hb.e)(xh);
          return null !== Vh && null !== kh && Number.isFinite(Vh) && Number.isFinite(kh) ? {
            multiplier: Vh,
            offset: kh
          } : null
        }

        function BB(hh, bh) {
          if ("object" !== typeof hh || null === hh) return null;
          const {
            name: Bh,
            amountDistribution: xh,
            attributesDistribution: Vh
          } = hh;
          if ("string" !== typeof Bh) return null;
          const kh = null === xh ? null : bB(xh);
          if (null !== xh && null === kh) return null;
          let Oh = null;
          if (null !== Vh) {
            if (!Jb(Vh, oB, ["sample"])) return null;
            const hh = Vh.mobType;
            if ("string" !== typeof hh) return null;
            Oh = hB(hh)
          }
          const vh = bh.getPossibleEnchantmentsForItem(Bh);
          return Array.isArray(vh) && new Set(vh).size === vh.length && vh.every((hh => "string" === typeof hh && ! function(hh) {
            return /^(0|[1-9][0-9]*)$/.test(hh) && Number(hh) < 2 ** 32 - 1
          }(hh))) ? {
            name: hB(Bh),
            amount: kh,
            mob: Oh,
            perks: vh.map(hB)
          } : null
        }

        function xB(hh, bh) {
          if (!Jb(hh, WB, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: Bh,
            shouldEnchantDistribution: xh,
            enchantmentTier: Vh
          } = hh;
          if (!Array.isArray(Bh) || !Jb(xh, Rh.e, ["sample"]) || "string" !== typeof Vh) return null;
          const kh = (0, hb.e)(xh.probability),
            Oh = Object.hasOwn(dh, Vh) ? (0, hb.e)(dh[Vh]) : null;
          if (null === kh || null === Oh) return null;
          const vh = [];
          for (const Zh of Bh) {
            const hh = bB(Zh.numItemsDistribution),
              Bh = Ub(Zh.itemDistribution);
            if (null === hh || null === Bh) return null;
            const xh = [];
            for (const Vh of Bh.values) {
              const hh = BB(Vh, bh);
              if (null === hh) return null;
              xh.push(hh)
            }
            vh.push({
              numItems: hh,
              cv: Bh.spec,
              items: xh
            })
          }
          return {
            categories: vh,
            enchantProbability: kh,
            tier: hB(Vh),
            enchantments: Oh
          }
        }

        function VB() {
          const hh = RB();
          if (void 0 === hh || !Jb(hh, Lh, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== Ih || ! function() {
              let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Mh;
              const bh = [],
                Bh = Uint8Array.from({
                  length: 34
                }, ((hh, bh) => 7 * bh + 3)),
                xh = hh(Eh, 21, (hh => (bh.push(hh), Bh.slice(0, hh))))();
              let Vh = "";
              for (let kh = 33; kh >= 13; kh--) Vh += Eh[63 & Bh[kh]];
              return 1 === bh.length && 34 === bh[0] && xh === Vh
            }()) return null;
          const bh = [];
          for (const xh of [Zh.i.COMMON, Zh.i.UNCOMMON, Zh.i.RARE, Zh.i.EPIC, Zh.i.LEGENDARY]) {
            if (xh !== bh.length) return null;
            const Bh = xB(IB[xh], hh);
            if (null === Bh) return null;
            bh.push(Bh)
          }
          const Bh = Ub(nB);
          return null !== Bh && Bh.values.every((hh => "string" === typeof hh)) ? {
            slots: Zh.m,
            qualities: bh,
            adjectives: Bh.spec,
            adjectiveNames: Bh.values.map(hB),
            alphabet: Eh
          } : null
        }
        const kB = new Rh.i([{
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
          OB = new Rh.i([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let vB, ZB = function(hh) {
          return hh[hh.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", hh
        }({});

        function RB() {
          return vB
        }
        const nB = new Rh.i(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((hh => ({
          value: hh,
          weight: 1
        }))));
        class oB {
          constructor(hh) {
            this.mobType = hh
          }
          sample(hh) {
            const bh = `${nB.sample(hh)} ${this.mobType}`;
            return {
              customDisplayName: bh,
              customAttributes: {
                mobSettings: {
                  name: bh
                }
              }
            }
          }
        }
        class WB {
          constructor(hh) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const bh = [];
            for (const xh of hh.itemCategories) {
              const hh = new Rh.m(xh.minItems, xh.maxItems + 1),
                Vh = [];
              for (const bh of xh.items) {
                var Bh;
                const hh = bh.amount ? new Rh.m(bh.amount.min, bh.amount.max + 1) : null,
                  xh = null !== (Bh = bh.itemAttributesDistribution) && void 0 !== Bh ? Bh : null;
                Vh.push({
                  weight: bh.frequency,
                  value: {
                    name: bh.name,
                    amountDistribution: hh,
                    attributesDistribution: xh
                  }
                })
              }
              const kh = new Rh.i(Vh);
              bh.push({
                numItemsDistribution: hh,
                itemDistribution: kh
              })
            }
            this.itemCategoryDistributions = bh, this.shouldEnchantDistribution = new Rh.e(hh.enchantmentProbability), this.enchantmentTier = hh.enchantmentTier
          }
          sample(hh, bh) {
            const Bh = Array(Zh.m).fill(null);
            let xh = 0;
            for (const Zh of this.itemCategoryDistributions) {
              const Rh = Zh.numItemsDistribution.sample(hh);
              for (let Wh = 0; Wh < Rh; Wh++, xh++) {
                var Vh, kh, Oh, vh, nh, oh;
                const Rh = Zh.itemDistribution.sample(hh),
                  Wh = Rh.name,
                  Th = null !== (Vh = null === (kh = Rh.amountDistribution) || void 0 === kh ? void 0 : kh.sample(hh)) && void 0 !== Vh ? Vh : null,
                  Hh = null !== (Oh = null === (vh = Rh.attributesDistribution) || void 0 === vh ? void 0 : vh.sample(hh)) && void 0 !== Oh ? Oh : {},
                  th = null !== (nh = this.getEnchantmentAttributesForItem(hh, bh, Wh)) && void 0 !== nh ? nh : {};
                Bh[xh] = {
                  name: Wh,
                  amount: Th,
                  attributes: {
                    ...Hh,
                    customAttributes: {
                      ...null !== (oh = Hh.customAttributes) && void 0 !== oh ? oh : {},
                      ...th
                    }
                  }
                }
              }
            }
            return (0, Rh.p)(Bh, hh), Bh
          }
          getEnchantmentAttributesForItem(hh, bh, Bh) {
            if (!this.shouldEnchantDistribution.sample(hh)) return null;
            const xh = vB.getPossibleEnchantmentsForItem(Bh);
            return 0 === xh.length ? null : vB.chooseRandomEnchantmentAttributes(hh, this.enchantmentTier, xh, bh())
          }
        }

        function TB(hh, bh) {
          let Bh = 0;
          for (const kh of hh) Bh += kh.frequency;
          const xh = bh / Bh,
            Vh = [];
          for (const kh of hh) Vh.push({
            ...kh,
            frequency: kh.frequency * xh
          });
          return Vh
        }
        var HB = function(hh) {
          return hh.WOOD = "Wood", hh.STONE = "Stone", hh.IRON = "Iron", hh.GOLD = "Gold", hh.DIAMOND = "Diamond", hh
        }(HB || {});
        const tB = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          fB = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          XB = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          KB = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          mB = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function wB(hh) {
          return TB([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], hh)
        }

        function lB(hh) {
          return TB([...TB([{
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
          }], 4), ...TB([{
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
          }], 2), ...TB([{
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
          }], 1), ...TB([{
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
          }], 2)], hh)
        }

        function CB(hh) {
          const bh = {
              min: 2,
              max: 4
            },
            Bh = [{
              name: "Carrot",
              frequency: 1,
              amount: bh
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: bh
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: bh
            }];
          return TB([...TB([{
            name: "Apple",
            frequency: 1,
            amount: bh
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: bh
          }, {
            name: "Cherry",
            frequency: 1,
            amount: bh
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
            amount: bh
          }, {
            name: "Plum",
            frequency: 1,
            amount: bh
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: bh
          }], 2), ...TB(Bh, 1)], hh)
        }

        function iB(hh) {
          return TB([{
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
          }], hh)
        }

        function YB(hh) {
          const bh = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            Bh = [];
          for (const kh of bh) {
            const hh = [];
            for (const bh of kh) hh.push({
              name: bh,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            Bh.push(...TB(hh, 1))
          }
          const xh = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            Vh = [];
          for (const kh of xh) Vh.push({
            name: kh,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...TB(Bh, .999 * hh), ...TB(Vh, .001 * hh)]
        }

        function QB(hh, bh) {
          return TB([{
            name: `${hh} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${hh} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${hh} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${hh} Hoe`,
            frequency: .2,
            amount: null
          }], bh)
        }

        function LB(hh, bh) {
          if (bh < 0 || bh > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${bh}`);
          const Bh = [{
              name: "Arrow",
              frequency: 1 - bh,
              amount: {
                min: 15,
                max: 25
              }
            }],
            xh = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            Vh = [];
          for (const kh of xh) Vh.push({
            name: kh,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return Bh.push(...TB(Vh, bh)), TB(Bh, hh)
        }

        function pB(hh, bh) {
          return TB([{
            name: `${hh} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${hh} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${hh} Crossbow`,
            frequency: .15,
            amount: null
          }, ...LB(1, {
            [HB.WOOD]: .05,
            [HB.STONE]: .1,
            [HB.IRON]: .3,
            [HB.GOLD]: .5,
            [HB.DIAMOND]: .7
          } [hh])], bh)
        }

        function dB(hh, bh) {
          if (hh === HB.STONE) throw new Error(`${hh} armour is not supported`);
          const Bh = [{
              name: `${hh} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${hh} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${hh} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${hh} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${hh} Boots`,
              frequency: 1,
              amount: null
            }],
            xh = [...pB(hh, 1), ...TB(Bh, 1.5)];
          return TB(xh, bh)
        }
        const IB = {
          [Zh.i.COMMON]: new WB({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: wB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: lB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: CB(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: iB(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...QB(HB.WOOD, 1), ...QB(HB.STONE, 1), ...dB(HB.WOOD, 1), ...pB(HB.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [tB]
            }]
          }),
          [Zh.i.UNCOMMON]: new WB({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: wB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: lB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: CB(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...iB(2), ...YB(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...QB(HB.STONE, 1), ...QB(HB.IRON, 1), ...pB(HB.STONE, 1), ...dB(HB.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [tB, fB]
            }]
          }),
          [Zh.i.RARE]: new WB({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: wB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: lB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: CB(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...YB(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...QB(HB.IRON, 1), ...QB(HB.GOLD, 1), ...dB(HB.IRON, 1), ...dB(HB.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [tB, fB, XB, mB]
            }]
          }),
          [Zh.i.EPIC]: new WB({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: wB(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: lB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: CB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...YB(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...QB(HB.GOLD, 1), ...QB(HB.DIAMOND, 1), ...dB(HB.GOLD, 1), ...dB(HB.DIAMOND, 1), ...TB([{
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
              items: [XB, KB, mB]
            }]
          }),
          [Zh.i.LEGENDARY]: new WB({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: wB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...YB(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...QB(HB.DIAMOND, 1), ...dB(HB.DIAMOND, 2), ...TB([{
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
              items: [XB, KB, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, mB]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (JB = 1, TB([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new oB("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new oB("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new oB("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new oB("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new oB("Spirit Gorilla")
              }], JB))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(hh) {
                return TB([{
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
                }], hh)
              }(1)
            }]
          })
        };
        var JB;
        class SB {
          constructor(hh, bh, Bh, xh, Vh, kh, Oh) {
            this.lootChestBlockId = hh, this.seed = bh, this.x = Bh, this.y = xh, this.z = Vh, this.chestQuality = kh, this.nativeLoot = Oh, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = IB[kh]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var hh, bh;
            return {
              data: {
                persisted: {
                  chestStr: null !== (hh = null === (bh = this.nativeLoot) || void 0 === bh ? void 0 : bh.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== hh ? hh : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const hh = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              bh = new Rh.l(`${hh}|lootChestIds`),
              Bh = Mh(Eh, 21, (hh => Uint8Array.from({
                length: hh
              }, (() => Math.floor(256 * bh.next()))))),
              xh = this.lootChestInventoryDistribution.sample(new Rh.l(`${hh}|lootChest`), Bh);
            return (0, Zh.A)(xh)
          }
        }
        class aB {
          constructor(hh) {
            this.seed = void 0, this.KW = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: bh,
              KW: Bh,
              blockMetadata: xh,
              itemMetadata: Oh,
              prefabSize: vh,
              typeSettings: Zh
            } = hh;
            aB.BLOCK_ID_MAPPINGS || (aB.BLOCK_ID_MAPPINGS = new rh(xh)), vB || (vB = new Lh(Oh)), this.seed = bh, this.KW = Bh, this.nativeLoot = Wh.A ? (0, Wh.T)((() => function(hh) {
              const bh = VB();
              return null === bh ? null : {
                seed: hh,
                ...bh
              }
            }(bh))) : null, this.invisibleSolidBlockId = xh["Invisible Solid"].id, this.emptySpawnerBlockId = xh["Empty Spawner Block"].id, this.chestToLootChestBlockId = new Yh.b({
              [xh.Chest.id]: xh["Loot Chest"].id,
              [xh["Chest|meta|rot2"].id]: xh["Loot Chest|meta|rot2"].id,
              [xh["Chest|meta|rot3"].id]: xh["Loot Chest|meta|rot3"].id,
              [xh["Chest|meta|rot4"].id]: xh["Loot Chest|meta|rot4"].id
            }, "number");
            const Rh = {};
            for (const Vh of kh.m) Rh[Vh] = xh[`${Vh} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = Rh, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[aB.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(vh / 2);
            const nh = {};
            for (const kh in Zh) {
              const hh = Number(kh);
              nh[hh] = {};
              const {
                densitySettings: xh
              } = Zh[hh];
              for (const kh in xh) {
                const Oh = Number(kh),
                  vh = xh[Oh];
                let Zh = null;
                if (null !== vh) {
                  const xh = Math.ceil(400 / vh.minDistanceBetweenPrefabs);
                  Zh = new Vh.d(`prefab|${hh}|${Oh}`, vh.minDistanceBetweenPrefabs, !1, !0, bh, xh, Bh, null, !0)
                }
                nh[hh][Oh] = Zh
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = nh
          }
          static isWithinPrefabClearing(hh, bh, Bh) {
            for (const xh of Bh) {
              if ((hh - xh.centreX) ** 2 + (bh - xh.centreZ) ** 2 < xh.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(hh, bh) {
            return new Rh.l(`${hh}|${bh}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(hh, bh, Bh, xh, Vh) {
            const kh = [];
            for (const Oh in this.prefabCentrePointGeneratorPerDensityPerType) {
              const vh = Number(Oh),
                Zh = this.prefabCentrePointGeneratorPerDensityPerType[vh];
              for (const Oh in Zh) {
                const Rh = Number(Oh),
                  nh = Zh[Rh];
                if (null === nh) continue;
                const oh = nh.gridSize;
                for (let Oh = Math.floor(hh / oh); Oh <= Math.floor((Bh - 1) / oh); Oh++)
                  for (let Zh = Math.floor(bh / oh); Zh <= Math.floor((xh - 1) / oh); Zh++)
                    for (const [oh, Wh] of nh.getCell(Oh, Zh).points) {
                      if (oh < hh || oh >= Bh || Wh < bh || Wh >= xh) continue;
                      const Oh = Vh.generate(oh, Wh)[0].biome.getRandomPrefab(this.prefabRandomAt(oh, Wh), vh, Rh);
                      null !== Oh && Oh.chestLocations.length > 0 && kh.push({
                        x: oh,
                        z: Wh,
                        prefab: Oh
                      })
                    }
              }
            }
            return kh
          }
          getPrefabsForChunk(hh, bh, Bh, xh, Vh, Oh, vh) {
            const Zh = [],
              Rh = this.KW >> 1,
              nh = hh - this.prefabRadius,
              oh = hh + this.KW + this.prefabRadius,
              Wh = bh - this.prefabRadius,
              Th = bh + this.KW + this.prefabRadius;
            for (const Hh in this.prefabCentrePointGeneratorPerDensityPerType) {
              const th = Number(Hh),
                fh = this.prefabCentrePointGeneratorPerDensityPerType[th];
              for (const Hh in fh) {
                const Xh = Number(Hh),
                  Kh = fh[Xh];
                if (null === Kh) continue;
                if (th === kh.i.SURFACE && Xh === kh.h.VERY_HIGH && !vh.regionMayHaveVeryHighSurfacePrefabs(nh, Wh, oh, Th)) continue;
                const mh = Kh.getPointsAroundPoint(hh + Rh, bh + Rh);
                for (const hh of mh) {
                  const bh = hh[0],
                    vh = hh[1];
                  if (bh < nh || bh >= oh || vh < Wh || vh >= Th) continue;
                  const Rh = xh.biome(bh, vh),
                    Hh = this.prefabRandomAt(bh, vh),
                    fh = Rh.getRandomPrefab(Hh, th, Xh);
                  if (null === fh) continue;
                  if (th === kh.i.SURFACE && !Rh.canPlaceSurfacePrefab(bh, vh)) continue;
                  const Kh = fh.transformationsEnabled ? kB.sample(Hh) : 0,
                    mh = !!fh.transformationsEnabled && OB.sample(Hh),
                    wh = FB(fh, bh, vh, Kh, mh),
                    {
                      anchorY: lh,
                      isOnSolidGround: Ch
                    } = this.getPrefabGroundingInfo(wh, Hh, Bh, Vh, Oh);
                  if (!Ch) continue;
                  if (th === kh.i.SURFACE && null !== Rh.maxSurfacePrefabRelief) {
                    const hh = wh.shouldSwapXZ ? fh.dimensionZ : fh.dimensionX,
                      xh = wh.shouldSwapXZ ? fh.dimensionX : fh.dimensionZ;
                    if (aB.footprintRelief(bh, vh, hh, xh, Bh) > Rh.maxSurfacePrefabRelief) continue
                  }
                  const ih = Math.ceil(Math.sqrt(fh.dimensionX * fh.dimensionX + fh.dimensionZ * fh.dimensionZ) / 2);
                  if (!Rh.allowsPrefab(bh, vh, ih, lh, lh + fh.dimensionY - 1)) continue;
                  const Yh = [];
                  for (const hh of fh.chestLocations) Yh.push(hh.qualityDistribution.sample(Hh));
                  const Qh = [];
                  for (const hh of fh.spawnerBlockLocations) Qh.push(hh.mobTypeDistribution.sample(Hh));
                  Zh.push(this.prefabAtPoint(wh, Kh, mh, lh, Yh, Qh))
                }
              }
            }
            return Zh
          }
          prefabAtPoint(hh, bh, Bh, xh, Vh, kh) {
            const Oh = hh.prefab,
              vh = new Qh.c;
            for (let nh = 0; nh < Oh.chestLocations.length; nh++) {
              const bh = Oh.chestLocations[nh],
                Bh = qB(hh, bh.localX, bh.localZ),
                kh = zB(hh, bh.localX, bh.localZ),
                Zh = xh + bh.localY;
              vh.set(Bh, Zh, kh, Vh[nh])
            }
            const Zh = new Qh.c;
            for (let nh = 0; nh < Oh.spawnerBlockLocations.length; nh++) {
              const bh = Oh.spawnerBlockLocations[nh],
                Bh = qB(hh, bh.localX, bh.localZ),
                Vh = zB(hh, bh.localX, bh.localZ),
                vh = xh + bh.localY,
                Rh = this.mobTypeToSpawnerBlockId[kh[nh]];
              Zh.set(Bh, vh, Vh, Rh)
            }
            let Rh = null;
            return (0 !== bh || Bh) && (Rh = aB.BLOCK_ID_MAPPINGS.getBlockIdMapping(bh, Bh)), {
              ...hh,
              anchorY: xh,
              chestLocationToQuality: vh,
              spawnerBlockLocationToBlockId: Zh,
              blockIdMapping: Rh,
              worldBox: sB(hh, xh)
            }
          }
          static footprintRelief(hh, bh, Bh, xh, Vh) {
            let Oh = 1 / 0,
              vh = -1 / 0;
            const Zh = Bh >> 1,
              Rh = xh >> 1;
            for (let nh = -Zh; nh <= Zh; nh += Math.max(1, Zh))
              for (let Bh = -Rh; Bh <= Rh; Bh += Math.max(1, Rh)) {
                const xh = Vh.getOrGenerate(hh + nh, bh + Bh, kh.d.GroundHeight);
                Oh = Math.min(Oh, xh), vh = Math.max(vh, xh)
              }
            return vh - Oh
          }
          getPrefabGroundingInfo(hh, bh, Bh, xh, Vh) {
            const kh = hh.prefab,
              Oh = hh.centreX,
              vh = hh.centreZ,
              Zh = [];
            if ("centre" === kh.groundingPoints) Zh.push([Oh, vh]);
            else
              for (const oh of kh.groundingPoints) {
                const bh = qB(hh, oh.localX, oh.localZ),
                  Bh = zB(hh, oh.localX, oh.localZ);
                Zh.push([bh, Bh])
              }
            let Rh;
            const nh = kh.undergroundYInterval;
            if (null !== nh) {
              const {
                tb: hh,
                fb: Bh
              } = nh;
              Rh = this.getCaveGroundingInfoFromGroundingPoints(Zh, kh.groundingRadius, bh, hh, Bh, xh)
            } else Rh = this.getSurfaceGroundingInfoFromGroundingPoints(Zh, kh.groundingRadius, Bh, xh, Vh);
            return Rh.anchorY += kh.yOffset, Rh
          }
          getSurfaceGroundingInfoFromGroundingPoints(hh, bh, Bh, xh, Vh) {
            let vh = 1e4;
            for (const Zh of hh) {
              const hh = Zh[0],
                Rh = Zh[1];
              for (let Zh = hh - bh; Zh < hh + bh; Zh++)
                for (let hh = Rh - bh; hh < Rh + bh; hh++) {
                  if (Bh.getOrGenerate(Zh, hh, kh.d.WaterHeight) !== Oh.u) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const bh = Bh.getOrGenerate(Zh, hh, kh.d.GroundHeight);
                  if (Kh.isInCave(Zh, bh, hh, xh)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (uh.e.isNearFixedPointPrefab(Zh, hh, Vh)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  vh = Math.min(vh, bh)
                }
            }
            return {
              anchorY: vh,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(hh, bh, Bh, xh, Vh, kh) {
            const Oh = [];
            for (const Zh of hh) {
              const hh = Zh[0],
                Bh = Zh[1];
              for (let xh = hh - bh; xh < hh + bh; xh++)
                for (let hh = Bh - bh; hh < Bh + bh; hh++) ob(xh, hh, kh, !1, Oh)
            }

            function vh(hh, bh) {
              return Math.floor(Bh.next() * (bh - hh + 1)) + hh
            }
            if (0 === Oh.length) return {
              anchorY: vh(xh, Vh),
              isOnSolidGround: !0
            };
            if (function(hh, bh, Bh) {
                for (let xh = 0; xh < hh.length; xh++) {
                  const Vh = hh[xh];
                  (Vh.floorY < bh || Vh.floorY > Bh) && (hh.splice(xh, 1), xh--)
                }
              }(Oh, xh, Vh), 0 === Oh.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: Oh[vh(0, Oh.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          specialBlockIds() {
            return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
          }
          isLootChest(hh) {
            return void 0 !== this.chestToLootChestBlockId.reverseGet(hh)
          }
          lootChestData(hh, bh, Bh, xh) {
            return new SB(0, this.seed, hh, bh, Bh, xh, this.nativeLoot).generate()
          }
          getBlockFromPrefabAtPoint(hh, bh, Bh, xh, Vh, kh) {
            var Oh, vh;
            let Zh = this.getPrefabBlock(hh, bh, Bh, xh, Vh);
            if (0 === Zh) return Zh;
            var Rh;
            if (Zh === this.emptySpawnerBlockId && (Zh = null !== (Rh = xh.spawnerBlockLocationToBlockId.get(hh, bh, Bh)) && void 0 !== Rh ? Rh : this.defaultSpawnerBlockId), Zh < 0) return Zh;
            if (Zh = null !== (Oh = null === (vh = xh.blockIdMapping) || void 0 === vh ? void 0 : vh[Zh]) && void 0 !== Oh ? Oh : Zh, this.isLootChest(Zh)) {
              var nh;
              const Vh = null !== (nh = xh.chestLocationToQuality.get(hh, bh, Bh)) && void 0 !== nh ? nh : aB.DEFAULT_CHEST_QUALITY,
                Oh = new SB(Zh, this.seed, hh, bh, Bh, Vh, this.nativeLoot);
              kh.set(hh, bh, Bh, Oh)
            }
            return Zh
          }
          getPrefabBlock(hh, bh, Bh, xh, Vh) {
            const kh = xh.prefab,
              Oh = bh - xh.anchorY;
            if (Oh < 0 || Oh >= kh.dimensionY) return 0;
            const vh = function(hh, bh, Bh) {
                if (hh.shouldSwapXZ) return gB(hh, Bh);
                return NB(hh, bh)
              }(xh, hh, Bh),
              Zh = function(hh, bh, Bh) {
                if (hh.shouldSwapXZ) return NB(hh, bh);
                return gB(hh, Bh)
              }(xh, hh, Bh);
            return vh < 0 || vh >= kh.dimensionX || Zh < 0 || Zh >= kh.dimensionZ ? 0 : Vh.get(vh, Oh, Zh)
          }
          getDecodedPrefabSchematic(hh) {
            const bh = aB.DECODED_PREFAB_SCHEMATIC_CACHE.get(hh.schematic);
            if (void 0 !== bh) return bh;
            const {
              dimensionX: Bh,
              dimensionY: xh,
              dimensionZ: Vh
            } = hh, kh = Ah()(new Int32Array(Bh * xh * Vh), [Bh, xh, Vh]), Oh = new Qh.c;
            for (const vh of hh.chestLocations) Oh.set(vh.localX, vh.localY, vh.localZ, !0);
            const Rh = new Qh.c;
            for (const vh of hh.spawnerBlockLocations) Rh.set(vh.localX, vh.localY, vh.localZ, !0);
            for (let nh = 0; nh < Bh; nh += Zh.z)
              for (let bh = 0; bh < xh; bh += Zh.z)
                for (let oh = 0; oh < Vh; oh += Zh.z) {
                  const Wh = Ah()(new Uint16Array(Zh.z * Zh.z * Zh.z), [Zh.z, Zh.z, Zh.z]),
                    Th = hh.schematic.getRLEChunk((0, Zh.R)(nh), (0, Zh.R)(bh), (0, Zh.R)(oh));
                  vh.decode(Th, Wh.data);
                  const Hh = Math.min(Zh.z, Bh - nh),
                    th = Math.min(Zh.z, xh - bh),
                    fh = Math.min(Zh.z, Vh - oh);
                  for (let Bh = 0; Bh < Hh; Bh++)
                    for (let xh = 0; xh < th; xh++)
                      for (let Vh = 0; Vh < fh; Vh++) {
                        let vh = Wh.get(Bh, xh, Vh);
                        const Zh = nh + Bh,
                          Th = bh + xh,
                          Hh = oh + Vh;
                        if (this.invisibleSolidBlockId === vh) vh = ZB.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === vh) Rh.get(Zh, Th, Hh) || console.error(`Empty spawner block found in prefab ${hh.schematic.name} at (${Zh}, ${Th}, ${Hh}) with no mob type specified. Defaulting to "${aB.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const bh = this.chestToLootChestBlockId.get(vh);
                          void 0 !== bh && (Oh.get(Zh, Th, Hh) || console.error(`Chest found in prefab ${hh.schematic.name} at (${Zh}, ${Th}, ${Hh}) with no quality specified. Defaulting to "${aB.DEFAULT_CHEST_QUALITY}" quality.`), vh = bh)
                        }
                        kh.set(Zh, Th, Hh, vh)
                      }
                }
            return aB.DECODED_PREFAB_SCHEMATIC_CACHE.set(hh.schematic, kh), kh
          }
        }

        function NB(hh, bh) {
          let Bh = bh - hh.anchorX;
          return null !== hh.xRotationOffset && (Bh = hh.xRotationOffset - Bh), Bh
        }

        function gB(hh, bh) {
          let Bh = bh - hh.anchorZ;
          return null !== hh.zRotationOffset && (Bh = hh.zRotationOffset - Bh), Bh
        }

        function FB(hh, bh, Bh, xh, Vh) {
          let kh = null,
            Oh = null,
            vh = Vh;
          switch (xh) {
            case 0:
              break;
            case 90:
              kh = hh.dimensionX - 1, vh = !vh;
              break;
            case 180:
              kh = hh.dimensionX - 1, Oh = hh.dimensionZ - 1;
              break;
            case 270:
              Oh = hh.dimensionZ - 1, vh = !vh;
              break;
            default:
              console.error(`Invalid prefab rotation: ${xh}`)
          }
          return {
            centreX: bh,
            centreZ: Bh,
            anchorX: bh - (hh.dimensionX >> 1),
            anchorZ: Bh - (hh.dimensionZ >> 1),
            prefab: hh,
            xRotationOffset: kh,
            zRotationOffset: Oh,
            shouldSwapXZ: vh
          }
        }

        function sB(hh, bh) {
          const {
            prefab: Bh
          } = hh, xh = Bh.dimensionX - 1, Vh = Bh.dimensionZ - 1, kh = qB(hh, 0, 0), Oh = qB(hh, xh, Vh), vh = zB(hh, 0, 0), Zh = zB(hh, xh, Vh);
          return {
            minX: Math.min(kh, Oh),
            maxX: Math.max(kh, Oh),
            tb: bh,
            fb: bh + Bh.dimensionY - 1,
            minZ: Math.min(vh, Zh),
            maxZ: Math.max(vh, Zh)
          }
        }

        function qB(hh, bh, Bh) {
          return function(hh, bh) {
            null !== hh.xRotationOffset && (bh = hh.xRotationOffset - bh);
            return bh + hh.anchorX
          }(hh, hh.shouldSwapXZ ? Bh : bh)
        }

        function zB(hh, bh, Bh) {
          return function(hh, bh) {
            null !== hh.zRotationOffset && (bh = hh.zRotationOffset - bh);
            return bh + hh.anchorZ
          }(hh, hh.shouldSwapXZ ? bh : Bh)
        }
        aB.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, aB.BLOCK_ID_MAPPINGS = void 0, aB.DEFAULT_MOB_TYPE = "Draugr Zombie", aB.DEFAULT_CHEST_QUALITY = Zh.i.COMMON;
        var cB = function(hh) {
            return hh[hh.STANDARD = 0] = "STANDARD", hh[hh.FRILLED = 1] = "FRILLED", hh[hh.TALL = 2] = "TALL", hh[hh.FLAT = 3] = "FLAT", hh[hh.DROOPY = 4] = "DROOPY", hh
          }(cB || {}),
          DB = function(hh) {
            return hh[hh.TOP = 0] = "TOP", hh[hh.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", hh[hh.MIDDLE = 2] = "MIDDLE", hh[hh.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", hh[hh.BOTTOM = 4] = "BOTTOM", hh
          }(DB || {}),
          jB = function(hh) {
            return hh[hh.CIRCLE = 0] = "CIRCLE", hh[hh.DIAMOND = 1] = "DIAMOND", hh
          }(jB || {}),
          eB = function(hh) {
            return hh[hh.ALWAYS = 0] = "ALWAYS", hh[hh.SOMETIMES = 1] = "SOMETIMES", hh[hh.NEVER = 2] = "NEVER", hh
          }(eB || {});
        class GB {
          static initCanopyGenerationSchemaByShape(hh, bh, Bh, xh) {
            return this.initCanopyGenerationSchemaByFunction(Bh, ((Bh, Vh) => {
              const kh = xh === jB.CIRCLE ? Math.sqrt(Bh * Bh + Vh * Vh) : Math.max(Math.abs(Bh - Vh), Math.abs(Bh + Vh));
              return kh < hh ? eB.ALWAYS : kh < bh ? eB.SOMETIMES : eB.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(hh, bh) {
            const Bh = new xh.h(2 * hh + 1, [-hh, -hh]);
            for (let xh = -hh; xh <= hh; xh++)
              for (let Vh = -hh; Vh <= hh; Vh++) {
                const hh = bh(xh, Vh);
                Bh.set(xh, Vh, hh)
              }
            return Bh
          }
          constructor(hh, bh, Bh, xh, kh) {
            this.KW = Bh, this.seed = xh, this.blockMetadata = kh, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const Oh = 1 / 30;
            if (this.treeInfos = {
                [Zh.w.Maple]: {
                  trunkBlockId: kh["Maple Log"].id,
                  trunkBaseId: kh["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: kh["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kh["Fruity Maple Leaves"].id,
                  canopyType: cB.STANDARD,
                  vineProbability: Oh
                },
                [Zh.w.Pine]: {
                  trunkBlockId: kh["Pine Log"].id,
                  trunkBaseId: kh["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: kh["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kh["Pine Cone Leaves"].id,
                  canopyType: cB.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [Zh.w.Plum]: {
                  trunkBlockId: kh["Plum Log"].id,
                  trunkBaseId: kh["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: kh["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kh["Fruity Plum Leaves"].id,
                  canopyType: cB.STANDARD,
                  vineProbability: Oh
                },
                [Zh.w.Cedar]: {
                  trunkBlockId: kh["Cedar Log"].id,
                  trunkBaseId: kh["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: kh["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: cB.STANDARD,
                  vineProbability: Oh
                },
                [Zh.w.Aspen]: {
                  trunkBlockId: kh["Aspen Log"].id,
                  trunkBaseId: kh["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: kh["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: cB.FRILLED,
                  vineProbability: Oh,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Zh.w.Jungle]: {
                  trunkBlockId: kh["Jungle Log"].id,
                  trunkBaseId: kh["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: kh["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: cB.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [Zh.w.Palm]: {
                  trunkBlockId: kh["Palm Log"].id,
                  trunkBaseId: kh["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: kh["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kh["Fruity Palm Leaves"].id,
                  canopyType: cB.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Zh.w.AutumnMaple]: {
                  trunkBlockId: kh["Maple Log"].id,
                  trunkBaseId: kh["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: kh["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: cB.STANDARD,
                  vineProbability: Oh
                },
                [Zh.w.Pear]: {
                  trunkBlockId: kh["Pear Log"].id,
                  trunkBaseId: kh["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: kh["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kh["Fruity Pear Leaves"].id,
                  canopyType: cB.TALL,
                  vineProbability: Oh,
                  minHeight: 3,
                  maxHeight: 5
                },
                [Zh.w.Cherry]: {
                  trunkBlockId: kh["Cherry Log"].id,
                  trunkBaseId: kh["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: kh["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kh["Fruity Cherry Leaves"].id,
                  canopyType: cB.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Zh.w.Spectral]: {
                  trunkBlockId: kh["Spectral Log"].id,
                  trunkBaseId: kh["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: kh["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: cB.STANDARD,
                  vineProbability: 0
                },
                [Zh.w.Mango]: {
                  trunkBlockId: kh["Mango Log"].id,
                  trunkBaseId: kh["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: kh["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: kh["Fruity Mango Leaves"].id,
                  canopyType: cB.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [Zh.w.AutumnAspen]: {
                  trunkBlockId: kh["Aspen Log"].id,
                  trunkBaseId: kh["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: kh["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: cB.FRILLED,
                  vineProbability: Oh,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Zh.w.Dead]: {
                  trunkBlockId: kh["Barkless Maple Log"].id,
                  trunkBaseId: kh["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: cB.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [Zh.w.FallenLog]: {
                  trunkBlockId: kh["Barkless Maple Log"].id,
                  trunkBaseId: kh["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: cB.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((hh => kh[hh].id)), this.maxTreeRadius = hh.maxTreeRadius, this.KW <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.KW <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [cB.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [DB.TOP]: GB.initCanopyGenerationSchemaByShape(.2, 1.1, 2, jB.CIRCLE),
                  [DB.UPPER_MIDDLE]: null,
                  [DB.MIDDLE]: GB.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, jB.CIRCLE),
                  [DB.LOWER_MIDDLE]: null,
                  [DB.BOTTOM]: GB.initCanopyGenerationSchemaByShape(2.8, 3, 2, jB.CIRCLE)
                }
              },
              [cB.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [DB.TOP]: GB.initCanopyGenerationSchemaByShape(.1, .1, 2, jB.CIRCLE),
                  [DB.UPPER_MIDDLE]: GB.initCanopyGenerationSchemaByShape(2, 2, 2, jB.DIAMOND),
                  [DB.MIDDLE]: null,
                  [DB.LOWER_MIDDLE]: GB.initCanopyGenerationSchemaByShape(3, 3, 2, jB.DIAMOND),
                  [DB.BOTTOM]: GB.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, jB.CIRCLE)
                }
              },
              [cB.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [DB.TOP]: GB.initCanopyGenerationSchemaByShape(.8, 2, 2, jB.DIAMOND),
                  [DB.UPPER_MIDDLE]: GB.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, jB.CIRCLE),
                  [DB.MIDDLE]: null,
                  [DB.LOWER_MIDDLE]: GB.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, jB.CIRCLE),
                  [DB.BOTTOM]: GB.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, jB.CIRCLE)
                }
              },
              [cB.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [DB.TOP]: GB.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, jB.CIRCLE),
                  [DB.UPPER_MIDDLE]: GB.initCanopyGenerationSchemaByFunction(3, ((hh, bh) => {
                    if (Math.sqrt(hh * hh + bh * bh) > 3.2) return eB.NEVER;
                    const Bh = Math.abs(hh),
                      xh = Math.abs(bh);
                    return 1 === Bh && 3 === xh || 3 === Bh && 1 === xh ? eB.SOMETIMES : eB.ALWAYS
                  })),
                  [DB.MIDDLE]: null,
                  [DB.LOWER_MIDDLE]: null,
                  [DB.BOTTOM]: null
                }
              },
              [cB.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [DB.TOP]: GB.initCanopyGenerationSchemaByShape(2, 2, 2, jB.CIRCLE),
                  [DB.UPPER_MIDDLE]: GB.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, jB.CIRCLE),
                  [DB.MIDDLE]: null,
                  [DB.LOWER_MIDDLE]: GB.initCanopyGenerationSchemaByFunction(2, ((hh, bh) => 2 === Math.abs(hh) && 2 === Math.abs(bh) ? eB.SOMETIMES : eB.ALWAYS)),
                  [DB.BOTTOM]: GB.initCanopyGenerationSchemaByFunction(2, ((hh, bh) => {
                    const Bh = Math.abs(hh),
                      xh = Math.abs(bh);
                    return 2 === Bh && 2 === xh || 0 === Bh && 1 === xh || 1 === Bh && 0 === xh ? eB.ALWAYS : eB.NEVER
                  }))
                }
              }
            };
            for (const Vh in this.canopyInfos) {
              const hh = this.canopyInfos[Vh];
              if (hh.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${hh.radius} for canopy type "${Vh}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let vh = 1e5,
              Rh = 0;
            for (const Vh of hh.biomeSelector.sb) Vh.biome.treeMinDist && (vh = Math.min(vh, Vh.biome.treeMinDist), Rh = Math.max(Rh, Vh.biome.treeMinDist));
            this.treePointGen = new Vh.d("tree", 6, !0, !1, xh, 300, Bh, {
              func: hh => bh.getBiome(hh[0], hh[1]).biome.treeMinDist || Rh,
              min: vh,
              max: Rh
            }, !1, 2)
          }
          getTreesForChunk(hh, bh, Bh, xh, Vh, vh, nh) {
            const oh = [];
            for (let Wh = hh - this.maxTreeRadius; Wh < hh + this.KW + this.maxTreeRadius; Wh++)
              for (let hh = bh - this.maxTreeRadius; hh < bh + this.KW + this.maxTreeRadius; hh++) {
                if (!this.treePointGen.isPoint(Wh, hh)) continue;
                const bh = xh.biome(Wh, hh);
                if (null !== bh.treeMinDist) {
                  if (bh.getTotalTreeChance() <= 0 && console.error("Biome", bh, "has 0 total tree chance"), Bh.getOrGenerate(Wh, hh, kh.d.WaterHeight) !== Oh.u) continue;
                  const xh = Bh.getOrGenerate(Wh, hh, kh.d.GroundHeight);
                  if (Kh.isInCave(Wh, xh, hh, Vh)) continue;
                  if (aB.isWithinPrefabClearing(Wh, hh, vh)) continue;
                  if (uh.e.isNearFixedPointPrefab(Wh, hh, nh)) continue;
                  const Th = new Rh.l(`${Wh}${hh}${this.seed}treeHeight`),
                    Hh = GB.getTreeTypeFromBiome(bh, Th);
                  let {
                    height: th,
                    vineDir: fh
                  } = this.getRandTreeInfo(Th, Hh);
                  if (Hh === Zh.w.FallenLog) {
                    fh = Th.next() < .5 ? 0 : 1;
                    for (let bh = -1; bh < th - 1; bh++) {
                      if (Bh.getOrGenerate(0 === fh ? Wh + bh : Wh, 0 === fh ? hh : hh + bh, kh.d.GroundHeight) !== xh) {
                        th = 1;
                        break
                      }
                    }
                  }
                  oh.push({
                    treeX: Wh,
                    treeZ: hh,
                    trunkBase: xh + 1,
                    height: th,
                    vineDir: fh,
                    treeType: Hh
                  })
                }
              }
            return oh
          }
          getRandTreeInfo(hh, bh) {
            var Bh, xh;
            const Vh = this.treeInfos[bh],
              kh = null !== (Bh = Vh.minHeight) && void 0 !== Bh ? Bh : this.minTreeHeight,
              Oh = null !== (xh = Vh.maxHeight) && void 0 !== xh ? xh : this.maxTreeHeight;
            return {
              height: Math.floor(hh.next() * (Oh - kh)) + kh,
              vineDir: hh.next() < Vh.vineProbability ? Math.floor(4 * hh.next()) : -1
            }
          }
          static getTreeTypeFromBiome(hh, bh) {
            const Bh = Math.floor(bh.next() * hh.getTotalTreeChance());
            let xh = 0,
              Vh = 0;
            for (; xh <= Bh;) xh += hh.treeChances[Vh].chance, Vh++;
            return hh.treeChances[Vh - 1].treeType
          }
          addTreesToChunk(hh, bh, Bh, xh, Vh) {
            for (const kh of Vh) {
              const Vh = new Rh.l(`${kh.treeX}|${kh.treeZ}|${kh.trunkBase}|tree`);
              if (kh.treeType === Zh.w.Dead || kh.treeType === Zh.w.FallenLog) {
                this.addDeadTreeToChunk(hh, bh, Bh, xh, kh, Vh);
                continue
              }
              const Oh = this.addTreeCanopyToChunk(hh, bh, Bh, xh, kh, Vh);
              this.addTreeTrunkToChunk(hh, bh, Bh, xh, kh, Oh)
            }
          }
          addDeadTreeToChunk(hh, bh, Bh, xh, Vh, kh) {
            const Oh = this.deadWoodIds[Math.floor(kh.next() * this.deadWoodIds.length)],
              {
                treeX: vh,
                treeZ: Rh,
                trunkBase: nh,
                height: oh
              } = Vh,
              Wh = (Vh, kh, vh) => {
                Vh >= bh && Vh < bh + this.KW && kh >= Bh && kh < Bh + this.KW && vh >= xh && vh < xh + this.KW && hh.set(Vh - bh, kh - Bh, vh - xh, Oh)
              };
            if (Vh.treeType === Zh.w.FallenLog) {
              if (oh <= 1) return void Wh(vh, nh, Rh);
              for (let hh = -1; hh < oh - 1; hh++) Wh(0 === Vh.vineDir ? vh + hh : vh, nh, 0 === Vh.vineDir ? Rh : Rh + hh);
              return
            }
            for (let Zh = nh; Zh < nh + oh; Zh++) Wh(vh, Zh, Rh);
            const Th = oh <= 3 ? 1 : 1 + Math.floor(3 * kh.next()),
              Hh = nh + (oh >> 1);
            for (let Zh = 0; Zh < Th; Zh++) {
              const hh = Hh + Math.floor(kh.next() * (nh + oh - Hh)),
                bh = Math.floor(4 * kh.next()),
                Bh = 0 === bh ? 1 : 1 === bh ? -1 : 0,
                xh = 2 === bh ? 1 : 3 === bh ? -1 : 0;
              Wh(vh + Bh, hh, Rh + xh), kh.next() < .5 && Wh(vh + 2 * Bh, hh + (kh.next() < .6 ? 1 : 0), Rh + 2 * xh)
            }
            kh.next() < .35 && Wh(vh, nh + oh, Rh)
          }
          addTreeCanopyToChunk(hh, bh, Bh, xh, Vh, kh) {
            const Oh = Vh.treeX,
              vh = Vh.treeZ,
              Zh = Vh.trunkBase,
              Rh = Zh + Vh.height - 1,
              nh = this.treeInfos[Vh.treeType],
              oh = this.canopyInfos[nh.canopyType],
              Wh = Zh + Vh.height + oh.canopyBottomOffset,
              Th = Zh + Vh.height + oh.canopyTopOffset,
              Hh = Math.max(Wh, Bh),
              th = Math.min(Th, Bh + this.KW - 1);
            if (th < Hh) return Wh;
            const fh = Math.max(Oh - oh.radius, bh),
              Xh = Math.min(Oh + oh.radius, bh + this.KW - 1);
            if (fh > Xh) return Wh;
            const Kh = Math.max(vh - oh.radius, xh),
              mh = Math.min(vh + oh.radius, xh + this.KW - 1);
            if (Kh > mh) return Wh;
            const wh = nh.canopyLeavesId,
              lh = nh.canopyLeavesWithDropId;
            return nh.canopyType === cB.FRILLED ? this.addFrilledCanopyToChunk(hh, bh, Bh, xh, Oh, vh, fh, Xh, Kh, mh, Rh, wh, lh, Hh, th, Th, oh.canopyLevelToGenerationSchema, kh) : nh.canopyType === cB.TALL || nh.canopyType === cB.DROOPY ? this.addTallOrDroopyCanopyToChunk(hh, bh, Bh, xh, Oh, vh, fh, Xh, Kh, mh, Rh, wh, lh, Hh, th, Th, oh.canopyLevelToGenerationSchema, kh) : nh.canopyType === cB.FLAT ? this.addFlatCanopyToChunk(hh, bh, Bh, xh, Oh, vh, fh, Xh, Kh, mh, Rh, wh, lh, Hh, th, Th, oh.canopyLevelToGenerationSchema, kh) : this.addStandardCanopyToChunk(hh, bh, Bh, xh, Oh, vh, fh, Xh, Kh, mh, Rh, wh, lh, Hh, th, Th, oh.canopyLevelToGenerationSchema, kh), Wh
          }
          addStandardCanopyToChunk(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh) {
            for (let Kh = Oh; Kh <= vh; Kh++) {
              const Oh = Kh - Vh;
              for (let Vh = Th; Vh <= Hh; Vh++) {
                let vh;
                vh = Vh === th ? DB.TOP : Vh === th - 1 ? DB.MIDDLE : DB.BOTTOM;
                const Th = fh[vh];
                for (let Hh = Zh; Hh <= Rh; Hh++) {
                  const vh = Hh - kh;
                  this.applyCanopyGenerationSchema(hh, bh, Bh, xh, Kh, Vh, Hh, nh, oh, Wh, Oh, vh, Th, Xh)
                }
              }
            }
          }
          addFrilledCanopyToChunk(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh) {
            const Kh = Xh.next() < .7;
            for (let mh = Oh; mh <= vh; mh++) {
              const Oh = mh - Vh;
              for (let Vh = Th; Vh <= Hh; Vh++) {
                const vh = th - Vh;
                let Th;
                if (0 === vh) Th = DB.TOP;
                else if (2 === vh) {
                  if (!Kh) continue;
                  Th = DB.LOWER_MIDDLE
                } else Th = 4 === vh ? DB.BOTTOM : DB.UPPER_MIDDLE;
                const Hh = fh[Th];
                for (let th = Zh; th <= Rh; th++) {
                  const vh = th - kh;
                  this.applyCanopyGenerationSchema(hh, bh, Bh, xh, mh, Vh, th, nh, oh, Wh, Oh, vh, Hh, Xh)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh) {
            for (let Kh = Oh; Kh <= vh; Kh++) {
              const Oh = Kh - Vh;
              for (let Vh = Th; Vh <= Hh; Vh++) {
                let vh;
                vh = Vh === th ? DB.TOP : Vh === th - 1 ? DB.UPPER_MIDDLE : Vh === th - 2 ? DB.LOWER_MIDDLE : DB.BOTTOM;
                const Th = fh[vh];
                for (let Hh = Zh; Hh <= Rh; Hh++) {
                  const vh = Hh - kh;
                  this.applyCanopyGenerationSchema(hh, bh, Bh, xh, Kh, Vh, Hh, nh, oh, Wh, Oh, vh, Th, Xh)
                }
              }
            }
          }
          addFlatCanopyToChunk(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh) {
            for (let Kh = Oh; Kh <= vh; Kh++) {
              const Oh = Kh - Vh;
              for (let Vh = Th; Vh <= Hh; Vh++) {
                let vh;
                Vh === th ? vh = DB.TOP : Vh === th - 1 && (vh = DB.UPPER_MIDDLE);
                const Th = fh[vh];
                for (let Hh = Zh; Hh <= Rh; Hh++) {
                  const vh = Hh - kh;
                  this.applyCanopyGenerationSchema(hh, bh, Bh, xh, Kh, Vh, Hh, nh, oh, Wh, Oh, vh, Th, Xh)
                }
              }
            }
          }
          applyCanopyGenerationSchema(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th) {
            if (kh <= vh && 0 === nh && 0 === oh) return;
            let Hh;
            const th = Wh.get(nh, oh);
            if (th === eB.ALWAYS) Hh = Zh;
            else {
              if (th === eB.NEVER) return;
              if (th !== eB.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${th}`);
              if (!(Th.next() < .8)) return;
              Hh = Zh
            }
            null !== Rh && Th.next() < 1 / 15 && (Hh = Rh), hh.set(Vh - bh, kh - Bh, Oh - xh, Hh)
          }
          addTreeTrunkToChunk(hh, bh, Bh, xh, Vh, kh) {
            const Oh = bh + this.KW,
              vh = Bh + this.KW,
              Zh = xh + this.KW,
              Rh = Vh.treeX,
              nh = Vh.trunkBase,
              oh = Vh.treeZ,
              Wh = this.treeInfos[Vh.treeType],
              Th = bh <= Rh && Rh < Oh && xh <= oh && oh < Zh,
              Hh = Bh <= nh && nh < vh,
              th = Math.max(nh + 1, Bh),
              fh = Math.min(nh + Vh.height, vh) - 1;
            if (kh = Math.min(kh, vh), Th) {
              Hh && hh.set(Rh - bh, nh - Bh, oh - xh, Wh.trunkBaseId);
              for (let Vh = th; Vh <= fh; Vh++) hh.set(Rh - bh, Vh - Bh, oh - xh, Wh.trunkBlockId)
            }
            const Xh = Vh.vineDir;
            if (-1 === Xh) return;
            let Kh, mh = 0,
              wh = 0;
            0 === Xh ? (mh = -1, Kh = this.blockMetadata["Vines|meta|rot4"].id) : 1 === Xh ? (wh = 1, Kh = this.blockMetadata.Vines.id) : 2 === Xh ? (mh = 1, Kh = this.blockMetadata["Vines|meta|rot2"].id) : 3 === Xh && (wh = -1, Kh = this.blockMetadata["Vines|meta|rot3"].id);
            const lh = Rh + mh,
              Ch = oh + wh;
            if (!(lh < bh || lh >= Oh || Ch < xh || Ch >= Zh)) {
              Hh && hh.set(lh - bh, nh - Bh, Ch - xh, Kh);
              for (let Vh = th; Vh < kh; Vh++) hh.set(lh - bh, Vh - Bh, Ch - xh, Kh)
            }
          }
          getAllBlocksForTree(hh) {
            const bh = this.KW >> 1,
              Bh = hh.treeX - bh,
              xh = hh.trunkBase,
              Vh = hh.treeZ - bh,
              kh = [],
              Oh = new yB(kh, Bh, xh, Vh);
            return this.addTreesToChunk(Oh, Bh, xh, Vh, [hh]), kh
          }
        }
        class yB {
          constructor(hh, bh, Bh, xh) {
            this.treeBlocks = hh, this.startX = bh, this.startY = Bh, this.startZ = xh
          }
          set(hh, bh, Bh, xh) {
            this.treeBlocks.push({
              x: hh + this.startX,
              y: bh + this.startY,
              z: Bh + this.startZ,
              id: xh
            })
          }
        }
        class PB {
          constructor(hh, bh, Bh, xh, kh, Oh, vh, Zh) {
            this.prefabGenerator = xh, this.seed = void 0, this.KW = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = vh, this.KW = hh, this.biomeSelector = bh, this.treeGenerator = Bh, this.blockMetadata = kh, this.oreGenerator = Oh, this.bedrockId = kh.Bedrock.id, this.stillWaterId = kh.Water.id, this.spanWaterId = Zh ? kh["River Water"].id : this.stillWaterId, this.sandId = kh.Sand.id, this.clayId = kh.Clay.id, this.chalkId = kh.Chalk.id, this.grassBlockId = kh["Grass Block"].id, this.dirtId = kh.Dirt.id, this.riverbedFeatureGenerator = new Vh.d("clay", 50, !1, !0, vh, 4, hh, null, !0)
          }
          fillChunk(hh, bh, Bh, xh, Vh) {
            var kh, vh;
            if (Bh + this.KW <= Oh.w.bedrockLevel) return {
              specialBlocks: []
            };
            const Zh = null !== (kh = null === (vh = this.nativeFill) || void 0 === vh ? void 0 : vh.fill(hh, bh, Bh, xh, Vh)) && void 0 !== kh ? kh : "none";
            if ("object" === typeof Zh) return {
              specialBlocks: Zh
            };
            "none" === Zh && this.fillBaseJs(hh, bh, Bh, xh, Vh);
            const Rh = new Qh.c;
            this.fillPrefabsJs(hh, bh, Bh, xh, Vh.chunkPrefabs, Rh), this.fillOverlaysJs(hh, bh, Bh, xh, Vh), this.fillFixedPointPrefabsJs(hh, bh, Bh, xh, Vh.fixedPointPrefabsForChunk);
            const nh = [];
            for (const Oh of Rh) {
              const Vh = Oh.val;
              if (hh.get(Oh.x - bh, Oh.y - Bh, Oh.z - xh) !== Vh.getBlockId()) continue;
              const kh = Vh.generate(),
                vh = [Oh.x, Oh.y, Oh.z];
              nh.push({
                pos: vh,
                ...kh
              })
            }
            return {
              specialBlocks: nh
            }
          }
          fillBaseJs(hh, bh, Bh, xh, Vh) {
            const {
              heightmapVals: vh,
              caveHeightmapVals: Zh,
              chunkOres: Rh,
              biomeInfos: nh,
              caveDecorations: oh,
              surface: Wh
            } = Vh, Th = Wh.minTerrainHeight, Hh = Wh.maxTerrainHeight;
            if (Hh >= Bh && Th < Bh + this.KW)
              for (let fh = bh; fh < bh + this.KW; fh++)
                for (let Vh = xh; Vh < xh + this.KW; Vh++) {
                  const Zh = nh.biomeIds.get(fh, Vh),
                    Rh = this.biomeSelector.getBiomeFromId(Zh),
                    oh = vh.get(fh, Vh, kh.d.GroundHeight);
                  if (oh >= Bh && oh < Bh + this.KW) {
                    const Zh = vh.get(fh, Vh, kh.d.IsLake) === Oh.k ? Rh.getDryBedBlock(fh, oh, Vh) : Rh.getTopsoilBlock(fh, oh, Vh);
                    hh.set(fh - bh, oh - Bh, Vh - xh, Zh)
                  }
                }
            if (Hh + 1 >= Bh && Th - 4 < Bh + this.KW)
              for (let Oh = bh; Oh < bh + this.KW; Oh++)
                for (let Vh = xh; Vh < xh + this.KW; Vh++) {
                  const Zh = nh.biomeIds.get(Oh, Vh),
                    Rh = this.biomeSelector.getBiomeFromId(Zh),
                    oh = vh.get(Oh, Vh, kh.d.GroundHeight),
                    Wh = Math.min(oh, Bh + this.KW);
                  for (let kh = Math.max(oh - 4, Bh); kh < Wh; kh++) hh.set(Oh - bh, kh - Bh, Vh - xh, Rh.getLowsoilBlockType(Oh, kh, Vh, oh))
                }
            const th = Wh.banks;
            for (let kh = 0; kh < th.length; kh += 3) {
              const bh = th[kh],
                xh = th[kh + 1] - Bh,
                Vh = th[kh + 2];
              for (let Bh = Math.max(xh - 4, 0); Bh < Math.min(xh, this.KW); Bh++) hh.set(bh, Bh, Vh, this.dirtId);
              xh >= 0 && xh < this.KW && hh.set(bh, xh, Vh, this.grassBlockId)
            }
            if (Hh - 4 >= Bh) {
              const Vh = this.biomeSelector.anyStrata;
              for (let Oh = bh; Oh < bh + this.KW; Oh++)
                for (let Zh = xh; Zh < xh + this.KW; Zh++) {
                  const Rh = nh.stoneTypeIds.get(Oh, Zh),
                    oh = vh.get(Oh, Zh, kh.d.GroundHeight),
                    Wh = Math.min(oh - 4, Bh + this.KW),
                    Th = Vh ? this.biomeSelector.getBiomeFromId(nh.biomeIds.get(Oh, Zh)) : null,
                    Hh = null !== Th && Th.strataDepth > 0 ? oh - 4 - Th.strataDepth : Wh;
                  for (let Vh = Bh; Vh < Wh; Vh++) {
                    const kh = Vh >= Hh ? Th.getStrataBlock(Oh, Vh, Zh, oh) : 0;
                    hh.set(Oh - bh, Vh - Bh, Zh - xh, 0 !== kh ? kh : Rh)
                  }
                }
            }
            if (Hh - 4 >= Bh && this.oreGenerator.addOresToChunk(hh, bh, Bh, xh, 4, vh, Rh), Hh >= Bh && (Kh.addCavesToChunk(hh, bh, Bh, xh, vh, Zh), mb.addCaveDecorationsToChunk(hh, bh, Bh, xh, this.KW, oh)), Oh.w.bedrockLevel >= Bh && Oh.w.bedrockLevel < Bh + this.KW)
              for (let kh = bh; kh < bh + this.KW; kh++)
                for (let Vh = xh; Vh < xh + this.KW; Vh++) hh.set(kh - bh, Oh.w.bedrockLevel - Bh, Vh - xh, this.bedrockId);
            this.addSurfaceBlocks(hh, Bh, Wh.flora)
          }
          fillPrefabsJs(hh, bh, Bh, xh, Vh, kh) {
            for (const Oh of Vh) {
              const Vh = Oh.worldBox,
                vh = Math.min(bh + this.KW - 1, Vh.maxX),
                Zh = Math.min(Bh + this.KW - 1, Vh.fb),
                Rh = Math.min(xh + this.KW - 1, Vh.maxZ),
                nh = this.prefabGenerator.getDecodedPrefabSchematic(Oh.prefab);
              for (let oh = Math.max(bh, Vh.minX); oh <= vh; oh++)
                for (let vh = Math.max(Bh, Vh.tb); vh <= Zh; vh++)
                  for (let Zh = Math.max(xh, Vh.minZ); Zh <= Rh; Zh++) {
                    const Vh = this.prefabGenerator.getBlockFromPrefabAtPoint(oh, vh, Zh, Oh, nh, kh);
                    0 !== Vh && hh.set(oh - bh, vh - Bh, Zh - xh, Vh === ZB.GUARANTEED_AIR ? 0 : Vh)
                  }
            }
          }
          fillOverlaysJs(hh, bh, Bh, Vh, vh) {
            const {
              heightmapVals: Zh,
              treesForChunk: nh,
              biomeInfos: oh,
              surface: Wh
            } = vh, Th = Wh.minTerrainHeight, Hh = Wh.maxTerrainHeight, th = Wh.hasWater;
            Hh + this.treeGenerator.maxTreeHeight >= Bh && this.treeGenerator.addTreesToChunk(hh, bh, Bh, Vh, nh);
            const fh = Wh.water;
            for (let xh = 0; xh < fh.length; xh += 5) {
              const bh = fh[xh],
                Vh = fh[xh + 1],
                kh = fh[xh + 2] - Bh,
                Oh = fh[xh + 3] - Bh;
              for (let Bh = Math.max(kh, 0); Bh < Math.min(Oh, this.KW); Bh++) hh.set(bh, Bh, Vh, this.spanWaterId);
              if (Oh >= 0 && Oh < this.KW) {
                const Bh = fh[xh + 4];
                hh.set(bh, Oh, Vh, Bh === this.stillWaterId ? this.spanWaterId : Bh)
              }
            }
            let Xh, Kh, mh;
            if (this.addSurfaceBlocks(hh, Bh, Wh.lilyPads), th && Hh >= Bh && Th < Bh + this.KW)
              for (let wh = bh; wh < bh + this.KW; wh++)
                for (let vh = Vh; vh < Vh + this.KW; vh++) {
                  const nh = Zh.get(wh, vh, kh.d.WaterHeight),
                    Wh = Zh.get(wh, vh, kh.d.GroundHeight);
                  if (nh !== Oh.u && Wh >= Bh && Wh < Bh + this.KW)
                    if (nh === Wh) hh.set(wh - bh, Wh - Bh, vh - Vh, this.sandId);
                    else {
                      const kh = this.riverbedFeatureGenerator.getClosestPoint(wh, vh);
                      if ((0, xh.P)(kh, wh, vh) < 100) Xh === kh[0] && Kh === kh[1] || (Xh = kh[0], Kh = kh[1], mh = new Rh.l(`${this.seed}${Xh}${Kh}`).next() < .3 ? this.chalkId : this.clayId), hh.set(wh - bh, Wh - Bh, vh - Vh, mh), Wh - 1 >= Bh && hh.set(wh - bh, Wh - 1 - Bh, vh - Vh, mh), Wh - 2 >= Bh && hh.set(wh - bh, Wh - 2 - Bh, vh - Vh, mh);
                      else {
                        const xh = oh.biomeIds.get(wh, vh),
                          kh = this.biomeSelector.getBiomeFromId(xh);
                        hh.set(wh - bh, Wh - Bh, vh - Vh, kh.getLowsoilBlockType(wh, Wh, vh, Wh))
                      }
                    }
                }
          }
          fillFixedPointPrefabsJs(hh, bh, Bh, xh, Vh) {
            for (const kh of Vh) {
              const Vh = uh.e.getDecodedPrefabSchematic(kh.schematic);
              for (let Oh = bh; Oh < bh + this.KW; Oh++)
                for (let vh = Bh; vh < Bh + this.KW; vh++)
                  for (let Zh = xh; Zh < xh + this.KW; Zh++) {
                    const Rh = uh.e.getBlockFromFixedPointPrefab(Oh, vh, Zh, kh, Vh);
                    0 !== Rh && hh.set(Oh - bh, vh - Bh, Zh - xh, Rh)
                  }
            }
          }
          addSurfaceBlocks(hh, bh, Bh) {
            for (let xh = 0; xh < Bh.length; xh += 4) {
              const Vh = Bh[xh + 1] - bh;
              Vh >= 0 && Vh < this.KW && hh.set(Bh[xh], Vh, Bh[xh + 2], Bh[xh + 3])
            }
          }
        }
        var rB = Bh(66953);
        class UB {
          constructor(hh) {
            this.closest = hh
          }
          biome(hh, bh) {
            return this.closest.getOrGenerate(hh, bh)[0].biome
          }
          biomeId(hh, bh) {
            return this.closest.getOrGenerate(hh, bh)[0].biomeId
          }
          stoneTypeId(hh, bh) {
            return this.closest.getOrGenerate(hh, bh)[0].biomeModifiers.stoneTypeId
          }
        }
        class AB {
          constructor(hh, bh, Bh, xh, Vh) {
            this.native = hh, this.chunkX = bh, this.chunkZ = Bh, this.fixed = xh, this.caveFree = Vh, this.columns = []
          }
          get(hh, bh) {
            const Bh = this.columns[hh] ??= [];
            let xh = Bh[bh];
            if (void 0 === xh) {
              const Vh = this.native.column(this.chunkX, this.chunkZ, hh, bh, this.fixed, this.caveFree);
              xh = null === Vh ? null : Float64Array.from(Vh), Bh[bh] = xh
            }
            return xh
          }
        }
        const MB = kh.d.NumFields,
          EB = kh.d.NumFields + 1;
        class uB {
          constructor(hh, bh) {
            this.outer = hh, this.makeJs = bh, this.js = null
          }
          generateAndSet(hh, bh, Bh) {
            const xh = this.outer.get(hh, bh);
            if (null === xh) return this.js ??= this.makeJs(), void this.js.generateAndSet(hh, bh, Bh);
            Bh.set(hh, bh, kh.d.GroundHeight, xh[kh.d.GroundHeight]), Bh.set(hh, bh, kh.d.WaterHeight, xh[kh.d.WaterHeight]), Bh.set(hh, bh, kh.d.CavesAllowedBelowY, xh[kh.d.CavesAllowedBelowY]), Bh.set(hh, bh, kh.d.IsLake, xh[kh.d.IsLake])
          }
        }
        class hx {
          constructor(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
            this.biomeSelector = hh, this.chunkX = bh, this.chunkZ = Bh, this.KW = xh, this.biomeIds = Vh, this.stoneIds = kh, this.outer = Oh, this.js = vh
          }
          inner(hh, bh) {
            return hh >= this.chunkX && hh < this.chunkX + this.KW && bh >= this.chunkZ && bh < this.chunkZ + this.KW
          }
          biome(hh, bh) {
            if (this.inner(hh, bh)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(hh, bh));
            const Bh = this.outer.get(hh, bh);
            return null === Bh ? this.js.getOrGenerate(hh, bh)[0].biome : this.biomeSelector.getBiomeFromId(Bh[MB])
          }
          biomeId(hh, bh) {
            if (this.inner(hh, bh)) return this.biomeIds.get(hh, bh);
            const Bh = this.outer.get(hh, bh);
            return null === Bh ? this.js.getOrGenerate(hh, bh)[0].biomeId : Bh[MB]
          }
          stoneTypeId(hh, bh) {
            if (this.inner(hh, bh)) return this.stoneIds.get(hh, bh);
            const Bh = this.outer.get(hh, bh);
            return null === Bh ? this.js.getOrGenerate(hh, bh)[0].biomeModifiers.stoneTypeId : Bh[EB]
          }
        }
        class bx {
          constructor(hh, bh) {
            this.native = hh, this.parts = bh
          }
          make(hh, bh) {
            const {
              parts: Bh
            } = this, Vh = Bh.fixedPointPrefabTracker.fixedPointPrefabsForChunk(hh, bh);
            if (Vh.length > Wh.v) return null;
            const Oh = Bh.caveFreeCentre(hh, bh),
              vh = this.native.chunk(hh, bh, Vh, Oh);
            if (null === vh) return null;
            const Zh = vh.heightmap.slice(),
              Rh = new xh.h(Bh.KW, [hh, bh], vh.biomeIds.slice()),
              nh = new xh.h(Bh.KW, [hh, bh], vh.stoneIds.slice()),
              oh = null === vh.mb ? null : vh.mb.slice(),
              Th = (this.native.hasSurface ? Wh.H : 0) | (null === this.native.placement ? 0 : Wh.D & this.native.placement.stages),
              Hh = null !== oh && 0 !== Th ? this.native.surface(hh, bh, Th) : null,
              {
                nearestFixedPrefabInfoForChunk: th,
                fixedPointPrefabsForChunk: fh
              } = Bh.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(hh, bh),
              Xh = new AB(this.native, hh, bh, Vh, Oh),
              Kh = new xh.q(Bh.biomeSelector),
              mh = new uB(Xh, (() => Bh.heightmapGenerator(Kh, th, Oh))),
              wh = xh.t.fromInner(Zh, Bh.KW, [hh, bh], kh.d.NumFields, mh),
              lh = null === oh ? Bh.caveGenerator.getCaveHeightmapVals(hh, bh, wh) : Bh.caveGenerator.getCaveHeightmapValsFromInner(hh, bh, wh, oh);
            return {
              mainBiomes: new hx(Bh.biomeSelector, hh, bh, Bh.KW, Rh, nh, Xh, Kh),
              nearestFixedPrefabInfoForChunk: th,
              fixedPointPrefabsForChunk: fh,
              heightmapVals: wh,
              caveHeightmapVals: lh,
              biomeInfos: () => ({
                biomeIds: Rh,
                stoneTypeIds: nh
              }),
              native: Hh
            }
          }
        }

        function Bx(hh) {
          for (const bh in hh)
            if (null === (0, hb.e)(hh[bh])) return null;
          return hh
        }

        function xx(hh, bh) {
          if (null === bh && hh.carveGround !== qb.d.prototype.carveGround) return null;
          let Bh = null;
          if (null !== bh) {
            const xh = (0, Cb.g)(hh, bh);
            Bh = null === xh ? null : {
              kind: "wasteland",
              tables: xh
            }
          } else if (hh.getHeightmapVal === qb.d.prototype.getHeightmapVal) {
            const bh = (0, hb.i)(hh._heightmapSimplex);
            Bh = null === bh ? null : {
              kind: "octaves",
              octaves: bh
            }
          } else if (hh instanceof qb.N && hh.getHeightmapVal === qb.N.prototype.getHeightmapVal) {
            const bh = (0, hb.e)(hh.ridgedNoiseAmplitude),
              xh = (0, hb.i)(hh.ridgedNoiseOctave1),
              Vh = (0, hb.i)(hh.ridgedNoiseOctave2),
              kh = (0, hb.i)(hh.nonRidgedNoise);
            null !== bh && null !== xh && null !== Vh && null !== kh && (Bh = {
              kind: "snowyMountains",
              ridgedAmplitude: bh,
              ridged1: xh,
              ridged2: Vh,
              nonRidged: kh
            })
          }
          const xh = (0, hb.e)(hh.offsettedHeight),
            Vh = (0, hb.e)(hh.minDistanceFromOrigin),
            kh = (0, hb.e)(hh.waterKept);
          return null === Bh || null === xh || null === Vh || null === kh ? null : {
            height: Bh,
            offsettedHeight: xh,
            hasScatteredLakes: Boolean(hh.hasScatteredLakes),
            minDistanceFromOrigin: Vh,
            waterKept: kh
          }
        }

        function Vx(hh) {
          const {
            biomeSelector: bh,
            noWaterHeightmapGenerator: Bh,
            waterBodyGenerator: xh
          } = hh;
          if (32 !== hh.KW || bh.constructor !== bb.c || 32 !== bh.KW || Bh.getNoWaterHeightmapVal !== rB.e.prototype.getNoWaterHeightmapVal || "string" !== typeof bh.seed) return null;
          const Vh = [],
            kh = [],
            Oh = [];
          let vh = null;
          const Zh = bh.sb;
          for (let Kh = 0; Kh < Zh.length; Kh++) {
            const {
              biome: hh,
              altBiome: Bh,
              Db: xh,
              stoneFrequencies: Rh
            } = Zh[Kh];
            let nh = Vh.indexOf(hh);
            if (-1 === nh) {
              const bh = hh.wastelandTables(),
                Bh = xx(hh, bh);
              if (null === Bh) return null;
              if (null !== bh) {
                if (null !== vh && vh !== bh.shared) return null;
                vh = bh.shared
              }
              nh = Vh.length, Vh.push(hh), kh.push(Bh)
            }
            let oh = -1;
            if (null !== Bh && (oh = Zh.findIndex((hh => hh.biome === Bh)), -1 === oh)) return null;
            const Wh = (0, hb.e)(bh.biomeFrequencies[Kh]),
              Th = (0, hb.e)(Zh[Kh].stonesTotalFrequency),
              Hh = xh.map((hh => {
                let {
                  stoneId: bh
                } = hh;
                return (0, hb.e)(bh)
              })),
              th = Rh.map(hb.e);
            if (null === Wh || null === Th || Hh.length !== th.length || [...Hh, ...th].some((hh => null === hh))) return null;
            Oh.push({
              biome: nh,
              frequency: Wh,
              altEntry: oh,
              stoneIds: Hh,
              stoneFrequencies: th,
              stonesTotalFrequency: Th
            })
          }
          const Rh = null === vh ? null : (0, Cb.k)(vh, bh.blockMetadata),
            nh = (0, hb.m)(bh.biomePointGen),
            oh = (0, hb.i)(bh.biomeOffsetSimplex),
            Wh = (0, hb.i)(Bh.globalHeightmap),
            Th = (0, hb.i)(hh.heightmapPerturb),
            Hh = function(hh) {
              const bh = (0, hb.i)(hh.lakeRadiusNoiseModifier),
                Bh = Bx({
                  gridSize: hh.gridSize,
                  cellCenterMaxOffset: hh.cellCenterMaxOffset,
                  riverMaxWidth: hh.maxRiverSettings.width,
                  riverMaxWidthAtFlux: hh.maxRiverSettings.atFlux,
                  lakeMinRadius: hh.lakeSettings.minRadius,
                  lakeMaxRadius: hh.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: hh.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: hh.lakeSettings.noLakeFluxCutoff,
                  widthOffset: hh.widthOffset,
                  needOutsideWaterDist: hh.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: hh.lakeRadiusNoiseAmplitude
                });
              if (hh.constructor !== eb || null === bh || "string" !== typeof hh.seed || null === Bh) return null;
              const {
                lakeRadiusNoiseAmplitude: xh,
                ...Vh
              } = Bh;
              return {
                seed: hh.seed,
                ...Vh,
                lakeRadiusNoise: bh,
                lakeRadiusNoiseAmplitude: xh
              }
            }(xh),
            th = function(hh) {
              const bh = (0, hb.m)(hh.pointGenerator),
                Bh = (0, hb.i)(hh.lakeRadiusNoiseModifier),
                xh = Bx({
                  minRadius: hh.minRadius,
                  maxRadius: hh.maxRadius,
                  minGapFromHydrologyWater: hh.minGapFromHydrologyWater,
                  needOutsideWaterDist: hh.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: hh.lakeRadiusNoiseAmplitude
                });
              if (hh.constructor !== cb || null === bh || null === Bh || "string" !== typeof hh.seed || null === xh) return null;
              const {
                lakeRadiusNoiseAmplitude: Vh,
                ...kh
              } = xh;
              return {
                seed: hh.seed,
                points: bh,
                ...kh,
                lakeRadiusNoise: Bh,
                lakeRadiusNoiseAmplitude: Vh
              }
            }(xh.scatteredLakes),
            fh = (0, hb.e)(bh.biomesTotalFrequency),
            Xh = (0, hb.e)(bh.biomeOffsetBound);
          return null === nh || null === oh || null === Wh || null === Th || null === Hh || null === th || null === fh || null === Xh || null !== vh && null === Rh ? null : {
            seed: bh.seed,
            sb: kh,
            entries: Oh,
            biomesTotalFrequency: fh,
            biomePoints: nh,
            biomeOffset: oh,
            biomeOffsetBound: Xh,
            globalOffset: Wh,
            perturb: Th,
            Kb: Boolean(xh.Kb),
            water: Hh,
            scatteredLakes: th,
            wasteland: Rh
          }
        }
        const kx = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
          Ox = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];

        function vx(hh) {
          const {
            seed: bh,
            spanWaterId: Bh,
            stillWaterId: xh,
            sandId: Vh,
            clayId: kh,
            chalkId: Oh
          } = hh, vh = function(hh) {
            const bh = hh;
            if (!Jb(hh, GB, Ox) || bh.KW !== pb || !Array.isArray(bh.deadWoodIds)) return null;
            const Bh = [];
            for (let Oh = 0; Oh < 5; Oh++) {
              const hh = bh.canopyInfos[Oh];
              if (void 0 === hh) return null;
              const {
                canopyBottomOffset: Vh,
                canopyTopOffset: kh,
                radius: vh,
                canopyLevelToGenerationSchema: Zh
              } = hh;
              if (![vh, Vh, kh].every(Number.isInteger)) return null;
              const Rh = [];
              for (let bh = 0; bh < 5; bh++) {
                var xh;
                const hh = null !== (xh = Zh[bh]) && void 0 !== xh ? xh : null,
                  Bh = [];
                if (null !== hh)
                  for (let bh = -vh; bh <= vh; bh++)
                    for (let xh = -vh; xh <= vh; xh++) Bh.push(hh.get(bh, xh));
                Rh.push(null === hh ? null : Bh)
              }
              Bh.push({
                bottomOffset: Vh,
                topOffset: kh,
                radius: vh,
                levels: Rh
              })
            }
            const Vh = [];
            for (const Oh of Object.keys(bh.treeInfos)) {
              const {
                trunkBlockId: hh,
                trunkBaseId: xh,
                canopyLeavesId: kh,
                canopyLeavesWithDropId: vh,
                canopyType: Zh
              } = bh.treeInfos[Oh], Rh = Number(Oh);
              if (!Number.isInteger(Rh) || Rh < 0 || Rh > 255 || !Bh[Zh] || void 0 === vh) return null;
              for (; Vh.length <= Rh;) Vh.push(null);
              Vh[Rh] = {
                trunk: Ib(hh),
                trunkBase: Ib(xh),
                leaves: Ib(kh),
                leavesWithDrop: null === vh ? null : Ib(vh),
                canopy: Zh
              }
            }
            const kh = [];
            for (const Oh of kx) {
              const hh = bh.blockMetadata[Oh];
              if (void 0 === hh || null === hh) return null;
              kh.push(Ib(hh.id))
            }
            return {
              maxHeight: hh.maxTreeHeight,
              types: Vh,
              canopies: Bh,
              dead: Zh.w.Dead,
              fallenLog: Zh.w.FallenLog,
              deadWoods: bh.deadWoodIds.map(Ib),
              vines: kh
            }
          }(hh.treeGenerator), Rh = Nb(hh.riverbedFeatureGenerator);
          return null !== vh && null !== Rh && Jb(hh, PB, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && Jb(hh.prefabGenerator, aB, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof bh && (0 | xh) === xh ? {
            trees: vh,
            seed: bh,
            riverbed: Rh,
            spanWater: Ib(Bh),
            stillWater: xh,
            sand: Ib(Vh),
            clay: Ib(kh),
            chalk: Ib(Oh)
          } : null
        }
        const Zx = new WeakMap;

        function Rx(hh, bh, Bh) {
          let xh = Zx.get(hh);
          void 0 === xh && (xh = new WeakMap, Zx.set(hh, xh));
          let Vh = xh.get(Bh);
          return void 0 === Vh && (Vh = new Wh.c(hh, (() => {
            const hh = function(hh) {
                const {
                  dimensions: bh
                } = hh, Bh = [], xh = [];
                let Vh = 0;
                for (let Oh = 0; Oh < bh.x; Oh += Zh.z)
                  for (let kh = 0; kh < bh.y; kh += Zh.z)
                    for (let vh = 0; vh < bh.z; vh += Zh.z) {
                      const bh = hh.getRLEChunk((0, Zh.R)(Oh), (0, Zh.R)(kh), (0, Zh.R)(vh));
                      if (!(bh instanceof Uint8Array)) return null;
                      Bh.push(bh), Vh += bh.length, xh.push(Vh)
                    }
                const kh = new Uint8Array(Vh);
                return Bh.forEach(((hh, bh) => {
                  kh.set(hh, xh[bh] - hh.length)
                })), {
                  bytes: kh,
                  ends: Uint32Array.from(xh)
                }
              }(Bh),
              {
                x: xh,
                y: Vh,
                z: kh
              } = Bh.dimensions;
            return null === hh ? -1 : bh.addSchematic(xh, Vh, kh, hh.bytes, hh.ends)
          })), xh.set(Bh, Vh)), Vh.idNow()
        }
        const nx = new Uint16Array(0),
          ox = "fixed",
          Wx = new WeakMap;

        function Tx(hh, bh) {
          let Bh = Wx.get(hh);
          void 0 === Bh && (Bh = new Map, Wx.set(hh, Bh));
          const xh = bh.join();
          let Vh = Bh.get(xh);
          return void 0 === Vh && (Vh = new WeakMap, Bh.set(xh, Vh)), Vh
        }
        class Hx {
          constructor(hh, bh, Bh) {
            var xh;
            this.methods = bh, this.prefabGenerator = Bh, this.shared = null, this.backend = void 0, this.backend = null !== (xh = hh.prefabOwner) && void 0 !== xh ? xh : hh
          }
          lookIndex(hh, bh) {
            if (null === this.shared) {
              const hh = Uint16Array.from(this.prefabGenerator.specialBlockIds());
              this.shared = {
                special: hh,
                looks: Tx(this.backend, hh)
              }
            }
            const {
              shared: Bh
            } = this;
            let xh = Bh.looks.get(hh);
            void 0 === xh && (xh = new Map, Bh.looks.set(hh, xh));
            let Vh = xh.get(bh);
            if (void 0 === Vh) {
              const {
                backend: kh,
                methods: Oh
              } = this, vh = bh === ox ? nx : Bh.special, Zh = bh === ox || null === bh ? nx : bh;
              Vh = new Wh.c(kh, (() => {
                const bh = Rx(kh, Oh, hh);
                return -1 === bh ? -1 : Oh.addLook(bh, vh, Zh)
              })), xh.set(bh, Vh)
            }
            return Vh.idNow()
          }
          columnValues(hh, bh, Bh, xh) {
            const Vh = [],
              kh = (Bh, xh, Vh, kh) => Bh < hh + pb && xh >= hh && Vh < bh + pb && kh >= bh;
            for (const vh of Bh) {
              const {
                prefab: hh,
                worldBox: bh,
                blockIdMapping: Bh,
                chestLocationToQuality: xh,
                spawnerBlockLocationToBlockId: Oh
              } = vh;
              if (!kh(bh.minX, bh.maxX, bh.minZ, bh.maxZ)) continue;
              const {
                x: Zh,
                y: Rh,
                z: nh
              } = hh.schematic.dimensions, oh = this.lookIndex(hh.schematic, Bh);
              if (-1 === oh || Zh !== hh.dimensionX || Rh !== hh.dimensionY || nh !== hh.dimensionZ) return null;
              const Wh = (vh.shouldSwapXZ ? 1 : 0) | (null === vh.xRotationOffset ? 0 : 2) | (null === vh.zRotationOffset ? 0 : 4);
              Vh.push(oh, bh.minX, bh.tb, bh.minZ, Wh, xh.getNumItems(), Oh.getNumItems()), xh.forEachUnordered(((hh, bh, Bh, xh) => {
                Vh.push(hh, bh, Bh, xh)
              }));
              let Th = !1;
              if (Oh.forEachUnordered(((hh, bh, xh, kh) => {
                  var Oh;
                  const vh = null !== (Oh = null === Bh || void 0 === Bh ? void 0 : Bh[kh]) && void 0 !== Oh ? Oh : kh;
                  Th ||= this.prefabGenerator.isLootChest(vh), Vh.push(hh, bh, xh, vh)
                })), Th) return null
            }
            for (const {
                schematic: vh,
                bottomLeftX: Zh,
                bottomLeftZ: Rh,
                floorY: nh,
                topRightX: oh,
                topRightZ: Wh
              }
              of xh) {
              if (!kh(Zh, oh, Rh, Wh)) continue;
              const hh = this.lookIndex(vh, ox);
              if (-1 === hh) return null;
              Vh.push(hh, Zh, nh, Rh, 8, 0, 0)
            }
            const Oh = Int32Array.from(Vh);
            return Oh.every(((hh, bh) => hh === Vh[bh])) ? Oh : null
          }
        }
        const tx = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function fx(hh) {
          if (!(hh instanceof qb.d)) return null;
          if ((0, Cb.d)(hh)) return {
            wasteland: !0
          };
          const bh = qb.d.prototype;
          if (tx.every((Bh => hh[Bh] === bh[Bh]))) return {
            snowy: !1,
            topsoil: Ib(hh.topsoilBlockType),
            lowsoil: Ib(hh.lowsoilBlockType)
          };
          const Bh = qb.N.prototype;
          if (hh.getTopsoilBlock !== Bh.getTopsoilBlock || hh.getLowsoilBlockType !== Bh.getLowsoilBlockType || hh.getDryBedBlock !== bh.getDryBedBlock || hh.getStrataBlock !== bh.getStrataBlock) return null;
          const xh = [];
          for (const nh of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var Vh;
            const bh = null === (Vh = hh.blockMetadata) || void 0 === Vh ? void 0 : Vh[nh];
            if (void 0 === bh || null === bh) return null;
            xh.push(Ib(bh.id))
          }
          const [kh, Oh, vh, Zh, Rh] = xh;
          return {
            snowy: !0,
            snow: kh,
            stone: Oh,
            grass: vh,
            rockyDirt: Zh,
            dirt: Rh
          }
        }

        function Xx(hh, bh, Bh) {
          return (0 | hh) === hh && (0 | bh) === bh && (0 | Bh) === Bh
        }
        class Kx {
          constructor(hh, bh, Bh, xh, Vh) {
            this.methods = bh, this.tables = Bh, this.prefabGenerator = xh, this.caveFreeCentre = Vh, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === Bh.spec.overlays ? null : new Hx(hh, bh, xh), this.isWasteland = Bh.spec.sb.some((hh => "wasteland" in hh)), this.registration = new Wh.c(hh, (() => bh.addFill(Bh.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          get isWhole() {
            return null !== this.prefabs
          }
          prefabValues(hh, bh, Bh, xh) {
            var Vh, kh;
            return null !== (Vh = null === (kh = this.prefabs) || void 0 === kh ? void 0 : kh.columnValues(hh, bh, Bh, xh)) && void 0 !== Vh ? Vh : null
          }
          out() {
            return this.methods.fillOut()
          }
          fill(hh, bh, Bh, xh, Vh) {
            var kh;
            const Oh = hh.data;
            if (this.isWasteland || !(Oh instanceof Uint16Array) || 32768 !== Oh.length || 0 !== hh.offset || 1024 !== hh.stride[0] || 32 !== hh.stride[1] || 1 !== hh.stride[2] || !Xx(bh, Bh, xh)) return "none";
            const {
              methods: vh
            } = this, Zh = this.registration.idNow(), Rh = this.caveFreeCentre(bh, xh);
            let nh = vh.fillChunk(Zh, bh, Bh, xh, Rh);
            if (nh === Wh.t) {
              const hh = this.prefabValues(bh, xh, Vh.chunkPrefabs, Vh.fixedPointPrefabsForChunk),
                kh = function(hh, bh, Bh, xh, Vh) {
                  var kh, Oh;
                  const {
                    heightmapVals: vh,
                    biomeInfos: Zh,
                    caveHeightmapVals: Rh,
                    chunkOres: nh,
                    caveDecorations: oh,
                    surface: Wh,
                    treesForChunk: Th
                  } = xh;
                  if (16 !== Rh.numCaveTypes || Rh.KW !== pb || Rh.caveTypeToBlockIds !== hh.caveTypeToBlockIds || Rh.caveTypePrioritization !== hh.caveTypePrioritization || !(nh instanceof Int32Array) || !(Wh.banks instanceof Int32Array) || !(Wh.flora instanceof Int32Array) || !(Wh.water instanceof Int32Array) || !(Wh.lilyPads instanceof Int32Array)) return null;
                  const Hh = null !== (kh = null === (Oh = vh.int16DataAt) || void 0 === Oh ? void 0 : Oh.call(vh, bh, Bh)) && void 0 !== kh ? kh : null,
                    th = Zh.biomeIds.int16DataAt(bh, Bh),
                    fh = Zh.stoneTypeIds.int16DataAt(bh, Bh),
                    Xh = Rh.int16DataAt(bh, Bh);
                  if (null === Hh || null === th || null === fh || null === Xh) return null;
                  const Kh = new Float64Array(4 * oh.length);
                  oh.forEach(((hh, bh) => {
                    Kh[4 * bh] = hh.x, Kh[4 * bh + 1] = hh.y, Kh[4 * bh + 2] = hh.z, Kh[4 * bh + 3] = hh.iZ
                  }));
                  const mh = null === Vh ? [] : Th,
                    wh = new Int32Array(6 * mh.length);
                  let lh = 0;
                  for (const {
                      treeX: Ch,
                      treeZ: ih,
                      trunkBase: Yh,
                      height: Qh,
                      vineDir: Lh,
                      treeType: ph
                    }
                    of mh)
                    for (const hh of [Ch, ih, Yh, Qh, Lh, ph])
                      if (wh[lh] = hh, wh[lh++] !== hh) return null;
                  return {
                    heightmap: Hh,
                    biomeIds: th,
                    stoneIds: fh,
                    mb: Xh,
                    eb: nh,
                    Cb: Kh,
                    banks: Wh.banks,
                    flora: Wh.flora,
                    trees: wh,
                    water: Wh.water,
                    lilyPads: Wh.lilyPads,
                    hasWater: Wh.hasWater,
                    prefabs: Vh,
                    minTerrainHeight: Wh.minTerrainHeight,
                    maxTerrainHeight: Wh.maxTerrainHeight
                  }
                }(this.tables, bh, xh, Vh, hh);
              if (null === kh || !vh.fillColumn(Zh, bh, xh, Rh, kh)) return "none";
              nh = vh.fillChunk(Zh, bh, Bh, xh, Rh)
            }
            if (nh === Wh.g) return [];
            const oh = nh === Wh.k ? "base" : null !== (kh = this.specialBlocksOf(nh)) && void 0 !== kh ? kh : "none";
            return "none" !== oh && Oh.set(vh.fillOut()), oh
          }
          specialBlocksOf(hh) {
            return hh === Wh.g ? [] : (hh & Wh.j) === Wh.p ? this.lootChests(hh >> Wh.l) : null
          }
          lootChests(hh) {
            if (0 === hh) return [];
            const bh = this.methods.fillChests(hh).slice();
            return Array.from({
              length: hh
            }, ((hh, Bh) => {
              const [xh, Vh, kh, Oh] = bh.subarray(4 * Bh);
              return {
                pos: [xh, Vh, kh],
                ...this.prefabGenerator.lootChestData(xh, Vh, kh, Oh)
              }
            }))
          }
        }

        function mx(hh, bh, Bh) {
          const xh = [];
          let Vh = 0;
          for (; Vh < hh.length;) {
            if (Vh + lx > hh.length) return null;
            const kh = bh.prefabs[hh[Vh]],
              Oh = hh[Vh + 6],
              vh = hh[Vh + 7],
              Zh = Vh + lx + Oh + vh;
            if (void 0 === kh || Oh !== kh.chestLocations.length || vh !== kh.spawnerBlockLocations.length || Zh > hh.length) return null;
            const Rh = kh.transformationsEnabled ? bh.rotationValues[hh[Vh + 3]] : 0,
              nh = !!kh.transformationsEnabled && bh.mirrorValues[hh[Vh + 4]];
            if (void 0 === Rh || void 0 === nh) return null;
            const oh = [];
            for (let bh = 0; bh < Oh; bh++) {
              const Bh = wx(kh.chestLocations[bh].qualityDistribution, hh[Vh + lx + bh]);
              if (void 0 === Bh) return null;
              oh.push(Bh)
            }
            const Wh = [];
            for (let bh = 0; bh < vh; bh++) {
              const Bh = wx(kh.spawnerBlockLocations[bh].mobTypeDistribution, hh[Vh + lx + Oh + bh]);
              if (void 0 === Bh) return null;
              Wh.push(Bh)
            }
            const Th = FB(kh, hh[Vh + 1], hh[Vh + 2], Rh, nh);
            xh.push(Bh.prefabAtPoint(Th, Rh, nh, hh[Vh + 5], oh, Wh)), Vh = Zh
          }
          return xh
        }

        function wx(hh, bh) {
          var Bh;
          return null === (Bh = hh.distribution[bh]) || void 0 === Bh ? void 0 : Bh.value
        }
        const lx = 8,
          Cx = 6;
        class ix {
          constructor(hh, bh, Bh, xh, Vh, kh) {
            this.methods = hh, this.terrain = bh, this.fill = Bh, this.parts = xh, this.live = Vh, this.prefabGenerator = kh
          }
          make(hh, bh, Bh) {
            if (!Xx(hh, bh, Bh)) return null;
            const {
              methods: xh,
              parts: Vh
            } = this, kh = Vh.fixedPointPrefabTracker.fixedPointPrefabsForChunk(hh, Bh);
            if (kh.length > Wh.v) return null;
            const Oh = this.fill.idNow();
            let vh = xh.makeChunk(this.terrain.idNow(), Oh, hh, bh, Bh, kh, Vh.caveFreeCentre(hh, Bh));
            if (vh === Wh.f) {
              const Vh = mx(xh.chunkPrefabs(), this.live, this.prefabGenerator),
                Zh = null === Vh ? null : this.fill.prefabValues(hh, Bh, Vh, kh);
              if (null === Zh) return null;
              vh = xh.finishChunk(Oh, hh, bh, Bh, Zh)
            }
            const Zh = this.fill.specialBlocksOf(vh);
            return null === Zh ? null : {
              blocks: this.fill.out(),
              specialBlocks: Zh
            }
          }
        }
        var Yx = Bh(66966);
        let Qx = null;
        class Lx {
          constructor(hh, bh, Bh, Vh, Oh, vh, Zh, Rh, nh, Th, Hh) {
            var th, fh, Xh, mh, wh, lh, Ch, ih, Yh;
            if (this.KW = hh, this.hashChunkContents = nh, this.ub = Hh, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, this.nativeChunks = void 0, this.cactusIds = void 0, !Qx) {
              const hh = Oh ? 1750 : 125;
              Qx = new oh.b("chunk columns", hh, 4e4)
            }
            this.chunkColumnInfos = Qx.partition(), this.cactusIds = new Set([bh.Cactus.id, bh["Fat Cactus"].id]), this.caveGenerator = new Kh(Vh, hh, bh, null !== (th = null === Zh || void 0 === Zh ? void 0 : Zh.mb.lb) && void 0 !== th ? th : "Lava");
            const Qh = new Yb(bh, Vh, hh, null !== (fh = null === Zh || void 0 === Zh ? void 0 : Zh.eb) && void 0 !== fh ? fh : [...ib, ...null !== (Xh = null === Rh || void 0 === Rh ? void 0 : Rh.Eb) && void 0 !== Xh ? Xh : []]),
              Lh = {
                KW: hh,
                blockMetadata: bh,
                worldGenerator: this,
                seed: Vh,
                biomeOpts: {
                  oreGenerator: Qh
                }
              },
              ph = null !== (mh = null === Zh || void 0 === Zh ? void 0 : Zh.sb) && void 0 !== mh ? mh : null,
              dh = null !== (wh = null === Rh || void 0 === Rh ? void 0 : Rh.buildBiomes) && void 0 !== wh ? wh : null,
              Ih = null !== ph ? (0, bb.e)(ph, Lh) : null !== dh ? this.buildTerrainBiomes(dh, Lh) : (0, bb.g)(Lh);
            this.biomeSelector = new bb.c(this, Qh, Vh, hh, bh, Ih), this.treeGenerator = new GB(this, this.biomeSelector, hh, Vh, bh), this.fixedPointPrefabTracker = new uh.e(vh, hh), this.prefabGenerator = new aB({
              seed: Vh,
              KW: hh,
              blockMetadata: bh,
              itemMetadata: Bh,
              typeSettings: {
                [kh.i.SURFACE]: {
                  densitySettings: {
                    [kh.h.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [kh.h.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [kh.h.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [kh.i.UNDERGROUND]: {
                  densitySettings: {
                    [kh.h.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [kh.h.HIGH]: null,
                    [kh.h.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new rB.e((0, rB.f)(Vh)), this.heightmapPerturb = new xh.l([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${Vh}HeightmapPerturb`);
            let Jh = 0;
            for (const {
                amplitude: xh
              }
              of this.heightmapPerturb.customOctaves) Jh += xh;
            this.waterBodyGenerator = new eb(this.biomeSelector, this.noWaterHeightmapGenerator, Vh, hh, Jh, this.needOutsideWaterDist, Oh, null === (lh = null === Zh || void 0 === Zh ? void 0 : Zh.Kb) || void 0 === lh || lh), this.caveDecorationGenerator = new mb(bh, hh, Vh, null !== (Ch = null === Zh || void 0 === Zh ? void 0 : Zh.mb.Cb) && void 0 !== Ch ? Ch : null), this.surfaceGenerator = new Lb(hh, this.biomeSelector, Vh, bh), this.chunkFiller = new PB(hh, this.biomeSelector, this.treeGenerator, this.prefabGenerator, bh, Qh, Vh, Th), this.terrainParts = {
              KW: hh,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (hh, bh) => this.getClosestBiomesForChunk(hh, bh),
              heightmapGenerator: (hh, bh, Bh) => new rB.c(hh, bh, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, Bh),
              caveFreeCentre: (bh, Bh) => (0, Yx.c)(bh, Bh, hh, this.ub)
            };
            const Sh = (0, Wh.Y)((() => Vx(this)), this.caveGenerator.nativeCaves, (() => sb(this)), (() => Eb(this)));
            this.nativeColumnTerrain = null === Sh ? null : new bx(Sh, this.terrainParts), this.nativePlacementLive = null !== (ih = null === Sh || void 0 === Sh || null === (Yh = Sh.placement) || void 0 === Yh ? void 0 : Yh.live) && void 0 !== ih ? ih : null, this.chunkFiller.nativeFill = function(hh, bh, Bh) {
              const xh = (0, Wh.$)(),
                Vh = null === xh || void 0 === xh ? void 0 : xh.fill;
              if (!Wh.w || void 0 === Vh) return null;
              const kh = hh();
              return null === kh ? null : new Kx(xh, Vh, kh, bh, Bh)
            }((() => function(hh) {
              const {
                biomeSelector: bh,
                chunkFiller: Bh,
                caveGenerator: xh
              } = hh;
              if (hh.KW !== pb || !Jb(Bh, PB, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || Bh.KW !== pb || Bh.biomeSelector !== bh || !Jb(bh, bb.c, ["getBiomeFromId"]) || !Jb(Bh.oreGenerator, Yb, ["addOresToChunk"]) || Bh.oreGenerator.KW !== pb) return null;
              const Vh = [];
              for (const Th of bh.sb) {
                const hh = fx(null === Th || void 0 === Th ? void 0 : Th.biome);
                if (null === hh) return null;
                if (Th.biome.strataDepth > 0 && !("wasteland" in hh)) return null;
                Vh.push(hh)
              }
              const {
                numCaveTypes: kh,
                caveTypeToBlockId: Oh,
                caveTypePrioritization: vh
              } = xh.caveMetadataForChunkCache;
              if (16 !== kh || !Array.isArray(Oh) || !Array.isArray(vh)) return null;
              const Zh = [];
              for (const Th of vh) {
                if (!Number.isInteger(Th) || Th < 0 || Th >= 16) return null;
                Zh.push(Th)
              }
              const Rh = [];
              for (let Th = 0; Th < 16; Th++) {
                const hh = Oh[Th];
                if ("number" === typeof hh) Rh.push({
                  block: Ib(hh)
                });
                else if (Zh.includes(Th)) {
                  const bh = Ub(hh);
                  if (null === bh) return null;
                  Rh.push({
                    cv: bh.spec,
                    values: bh.values.map(Ib)
                  })
                } else Rh.push({
                  block: 0
                })
              }
              const {
                bedrockId: nh,
                dirtId: oh,
                grassBlockId: Wh
              } = Bh;
              return {
                spec: {
                  sb: Vh,
                  mb: Rh,
                  priority: Zh,
                  bedrock: Ib(nh),
                  dirt: Ib(oh),
                  grass: Ib(Wh),
                  overlays: vx(Bh)
                },
                caveTypeToBlockIds: Oh,
                caveTypePrioritization: vh
              }
            }(this)), this.prefabGenerator, this.terrainParts.caveFreeCentre), this.nativeChunks = function(hh, bh, Bh, xh) {
              var Vh, kh;
              const Oh = null === (Vh = (0, Wh.$)()) || void 0 === Vh ? void 0 : Vh.chunk,
                vh = null !== (kh = null === hh || void 0 === hh ? void 0 : hh.placement) && void 0 !== kh ? kh : null;
              return void 0 !== Oh && null !== hh && hh.hasSurface && null !== vh && (vh.stages & Wh.D) === Wh.D && null !== bh && bh.isWhole ? new ix(Oh, hh, bh, Bh, vh.live, xh) : null
            }(Sh, this.chunkFiller.nativeFill, this.terrainParts, this.prefabGenerator)
          }
          setCaveFreeStarts(hh) {
            this.ub = hh, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Qx.partition()
          }
          getChunk(hh, bh, Bh, xh) {
            try {
              var Vh;
              const {
                blocks: kh,
                specialBlocks: Oh
              } = null !== (Vh = this.nativeChunk(bh, Bh, xh)) && void 0 !== Vh ? Vh : {
                blocks: hh.data,
                ...this.getChunkInternal(hh, bh, Bh, xh)
              };
              return {
                hash: this.hashChunkContents(kh, JSON.stringify(Oh)),
                specialBlocks: Oh
              }
            } catch (kh) {
              return console.log(kh.stack), void console.error(kh.stack)
            }
          }
          getDistToLakeEdge(hh, bh, Bh) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(hh, bh, Bh)
          }
          getOresForChunkColumn(hh, bh) {
            const Bh = this.KW,
              xh = Math.floor(hh / Bh) * Bh,
              Vh = Math.floor(bh / Bh) * Bh,
              kh = Math.floor(Bh / 2);
            return this.getClosestBiomesForChunk(xh, Vh).getOrGenerate(xh + kh, Vh + kh)[0].biome.oreGenerator.getOreBlocksForChunk(xh, Vh)
          }
          getGroundColumn(hh, bh) {
            const Bh = Math.floor(hh / this.KW) * this.KW,
              xh = Math.floor(bh / this.KW) * this.KW,
              {
                heightmapVals: Vh,
                caveHeightmapVals: Oh,
                treesForChunk: vh,
                chunkPrefabs: Zh,
                surface: Rh
              } = this.getInfoForChunkColumn(Bh, xh),
              nh = Vh.get(hh, bh, kh.d.GroundHeight);
            return {
              Xb: nh,
              hasWater: Vh.get(hh, bh, kh.d.WaterHeight) > nh,
              hasCaveOpening: Kh.isInCave(hh, nh, bh, Oh),
              isOccupied: vh.some((Bh => {
                let {
                  treeX: xh,
                  treeZ: Vh
                } = Bh;
                return xh === hh && Vh === bh
              })) || Zh.some((Bh => {
                let {
                  worldBox: xh
                } = Bh;
                return xh.minX <= hh && hh <= xh.maxX && xh.minZ <= bh && bh <= xh.maxZ && xh.fb > nh
              })) || Lb.hasFloraAt(Rh, hh - Bh, bh - xh, this.cactusIds)
            }
          }
          buildTerrainBiomes(hh, bh) {
            const Bh = hh({
              ...bh,
              biomeAt: (hh, bh) => this.biomeSelector.getBiome(hh, bh).biome
            });
            if (0 === Bh.length) throw new Error("A world-gen terrain must build at least one biome");
            const xh = new Map;
            for (const {
                biome: kh
              }
              of Bh) {
              var Vh;
              if ((null !== (Vh = xh.get(kh.key)) && void 0 !== Vh ? Vh : kh) !== kh) throw new Error(`A world-gen terrain built two biomes keyed "${kh.key}"`);
              xh.set(kh.key, kh)
            }
            return [...Bh]
          }
          getPrefabLootChests(hh, bh, Bh, xh, Vh) {
            const kh = new Map;
            for (const Zh of this.prefabGenerator.getLootPrefabCentres(hh, bh, Bh, xh, this.biomeSelector)) {
              var Oh;
              if (void 0 !== Vh && Zh.prefab.name !== Vh) continue;
              const hh = `${Math.floor(Zh.x/this.KW)}|${Math.floor(Zh.z/this.KW)}`,
                bh = null !== (Oh = kh.get(hh)) && void 0 !== Oh ? Oh : [];
              bh.push(Zh), kh.set(hh, bh)
            }
            const vh = [];
            for (const Zh of kh.values()) {
              const hh = Math.floor(Zh[0].x / this.KW) * this.KW,
                bh = Math.floor(Zh[0].z / this.KW) * this.KW,
                {
                  mainBiomes: Bh,
                  nearestFixedPrefabInfoForChunk: xh,
                  heightmapVals: Vh,
                  caveHeightmapVals: kh
                } = this.getColumnTerrain(hh, bh),
                Oh = this.prefabGenerator.getPrefabsForChunk(hh, bh, Vh, Bh, kh, xh, this.biomeSelector);
              for (const Rh of Oh) {
                if (!Zh.some((hh => hh.x === Rh.centreX && hh.z === Rh.centreZ && hh.prefab === Rh.prefab))) continue;
                const hh = null !== Rh.prefab.undergroundYInterval;
                for (const {
                    x: bh,
                    y: Bh,
                    z: xh
                  }
                  of Rh.chestLocationToQuality.entries()) vh.push({
                  x: bh,
                  y: Bh,
                  z: xh,
                  underground: hh,
                  ob: Rh.prefab.name
                })
              }
            }
            return vh
          }
          nativeChunk(hh, bh, Bh) {
            return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(hh, Bh) ? null : this.nativeChunks.make(hh, bh, Bh)
          }
          getChunkInternal(hh, bh, Bh, xh) {
            return this.chunkFiller.fillChunk(hh, bh, Bh, xh, this.getInfoForChunkColumn(bh, xh))
          }
          getInfoForChunkColumn(hh, bh) {
            var Bh, xh, Vh;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === hh && this.mostRecentlyAccessedChunkColumnPos[1] === bh) return this.mostRecentlyAccessedChunkColumn;
            const kh = this.chunkColumnInfos.get(hh, bh);
            if (kh) return this.mostRecentlyAccessedChunkColumnPos[0] = hh, this.mostRecentlyAccessedChunkColumnPos[1] = bh, this.mostRecentlyAccessedChunkColumn = kh, kh;
            const Oh = this.getColumnTerrain(hh, bh),
              {
                mainBiomes: vh,
                nearestFixedPrefabInfoForChunk: Zh,
                fixedPointPrefabsForChunk: Rh,
                heightmapVals: nh,
                caveHeightmapVals: oh,
                native: Wh
              } = Oh,
              Th = null !== Wh && void 0 !== Wh && Wh.prefabs && null !== this.nativePlacementLive ? mx(Wh.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              Hh = null !== Th && void 0 !== Th ? Th : this.prefabGenerator.getPrefabsForChunk(hh, bh, nh, vh, oh, Zh, this.biomeSelector),
              th = null !== Wh && void 0 !== Wh && Wh.trees ? function(hh) {
                const bh = [];
                for (let Bh = 0; Bh + Cx <= hh.length; Bh += Cx) bh.push({
                  treeX: hh[Bh],
                  treeZ: hh[Bh + 1],
                  trunkBase: hh[Bh + 2],
                  height: hh[Bh + 3],
                  vineDir: hh[Bh + 4],
                  treeType: hh[Bh + 5]
                });
                return bh
              }(Wh.trees) : this.treeGenerator.getTreesForChunk(hh, bh, nh, vh, oh, Hh, Zh);
            let fh = null !== (Bh = null === Wh || void 0 === Wh ? void 0 : Wh.eb) && void 0 !== Bh ? Bh : null;
            if (null === fh) {
              fh = vh.biome(hh + Math.floor(this.KW / 2), bh + Math.floor(this.KW / 2)).oreGenerator.getOreBlocksForChunk(hh, bh)
            }
            const Xh = null !== (xh = null === Wh || void 0 === Wh ? void 0 : Wh.Cb) && void 0 !== xh ? xh : this.caveDecorationGenerator.getDecorationsForChunkColumn(hh, bh, nh, oh),
              Kh = Oh.biomeInfos(),
              mh = null !== (Vh = null === Wh || void 0 === Wh ? void 0 : Wh.surface) && void 0 !== Vh ? Vh : this.surfaceGenerator.getInfoForChunkColumn(hh, bh, nh, oh, Kh, Zh),
              wh = {
                biomeInfos: Kh,
                heightmapVals: nh.viewJustInnerChunk(),
                caveHeightmapVals: oh.viewJustInnerChunk(),
                treesForChunk: th,
                chunkPrefabs: Hh,
                chunkOres: fh,
                fixedPointPrefabsForChunk: Rh,
                caveDecorations: Xh,
                surface: mh
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = hh, this.mostRecentlyAccessedChunkColumnPos[1] = bh, this.mostRecentlyAccessedChunkColumn = wh, this.chunkColumnInfos.set(hh, bh, wh), wh
          }
          getColumnTerrain(hh, bh) {
            var Bh, Vh;
            return null !== (Bh = null === (Vh = this.nativeColumnTerrain) || void 0 === Vh ? void 0 : Vh.make(hh, bh)) && void 0 !== Bh ? Bh : function(hh, bh, Bh) {
              const Vh = hh.closestBiomesForChunk(bh, Bh),
                {
                  nearestFixedPrefabInfoForChunk: Oh,
                  fixedPointPrefabsForChunk: vh
                } = hh.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(bh, Bh),
                Zh = hh.heightmapGenerator(Vh, Oh, hh.caveFreeCentre(bh, Bh)),
                Rh = xh.t.create(hh.KW, [bh, Bh], kh.d.NumFields, Zh),
                nh = hh.caveGenerator.getCaveHeightmapVals(bh, Bh, Rh),
                oh = new UB(Vh);
              return {
                mainBiomes: oh,
                nearestFixedPrefabInfoForChunk: Oh,
                fixedPointPrefabsForChunk: vh,
                heightmapVals: Rh,
                caveHeightmapVals: nh,
                biomeInfos: () => hh.biomeSelector.getBiomeInfoForChunkFill(bh, Bh, oh),
                native: null
              }
            }(this.terrainParts, hh, bh)
          }
          getClosestBiomesForChunk(hh, bh) {
            return xh.w.create(this.KW, [hh, bh], this.biomeSelector)
          }
        }
      },
      66966: (hh, bh, Bh) => {
        Bh.d(bh, {
          c: () => Oh,
          f: () => vh
        });
        const xh = 50,
          Vh = {
            x: 0,
            z: 0
          };

        function kh(hh) {
          return 1e3 * Math.round((hh - 300) / 1e3) + 300
        }

        function Oh(hh, bh, Bh, xh) {
          const Oh = hh + Bh / 2,
            vh = bh + Bh / 2,
            Zh = Math.max(Math.abs(Oh), Math.abs(vh));
          if (null === xh) {
            if (Zh < 5e3) return Vh;
            const hh = kh(Oh),
              bh = kh(vh);
            return Math.max(Math.abs(hh), Math.abs(bh)) > 1e4 ? {
              x: hh,
              z: bh
            } : null
          }
          let Rh = Vh,
            nh = Zh;
          for (const Vh of xh) {
            const hh = Math.max(Math.abs(Vh.x - Oh), Math.abs(Vh.z - vh));
            hh < nh && (Rh = Vh, nh = hh)
          }
          return Rh
        }

        function vh(hh, bh, Bh) {
          return null !== hh && Math.abs(bh - hh.x) < xh && Math.abs(Bh - hh.z) < xh
        }
      },
      66830: (hh, bh, Bh) => {
        Bh.d(bh, {
          e: () => kh,
          i: () => Oh,
          m: () => vh
        });
        var xh = Bh(66839),
          Vh = Bh(66848);

        function kh(hh) {
          return "number" === typeof hh ? hh : null
        }

        function Oh(hh) {
          if (!(hh instanceof Vh.l) || hh.getOctaves !== Vh.l.prototype.getOctaves) return null;
          const bh = [],
            Bh = [],
            xh = [],
            Oh = hh.customOctaves;
          for (let Vh = 0; Vh < Oh.length; Vh++) {
            const vh = kh(Oh[Vh].amplitude),
              Zh = kh(Oh[Vh].frequency);
            if (null === vh || null === Zh) return null;
            bh.push(`${hh.seed}${Vh}`), Bh.push(vh), xh.push(Zh)
          }
          return {
            seeds: bh,
            amplitudes: Bh,
            frequencies: xh
          }
        }

        function vh(hh) {
          if (hh.constructor !== xh.d || hh.useJitteredGrid || null !== hh.variableDensitySettings || !hh.useKthClosestPoint || "string" !== typeof hh.seed) return null;
          const bh = kh(hh.gridSize - (hh.customCellGap || hh.minDist)),
            Bh = kh(hh.gridSize),
            Vh = kh(hh.minDist);
          return null === bh || null === Bh || null === Vh ? null : {
            seed: hh.seed,
            gridSize: Bh,
            minDistance: Vh,
            shapeSize: bh
          }
        }
      },
      66826: (hh, bh, Bh) => {
        Bh.d(bh, {
          b: () => Oh,
          d: () => Rh,
          g: () => oh,
          i: () => Wh,
          k: () => Th
        });
        var xh = Bh(66830);
        const Vh = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
          kh = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore", "Dead Bush", "Dry Fat Cactus", "Bone Block", "Grass", "Tall Grass", "Tall Grass|Top"],
          Oh = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
          vh = 65535;

        function Zh(hh) {
          return Number.isInteger(hh) && hh >= 0 && hh <= vh
        }

        function Rh(hh) {
          return null !== hh.wastelandTables()
        }

        function nh(hh) {
          const bh = [];
          for (const Bh of hh) {
            const hh = (0, xh.i)(Bh);
            if (null === hh) return null;
            bh.push(hh)
          }
          return bh
        }

        function oh(hh, bh) {
          const Bh = Vh.indexOf(bh.look),
            kh = nh(bh.heights),
            {
              lowsoilBlockType: Oh,
              strataDepth: vh
            } = hh,
            Rh = (0, xh.e)(bh.canyonCut),
            oh = (0, xh.e)(bh.outcropChance);
          return -1 !== Bh && null !== kh && null !== Rh && null !== oh && Zh(Oh) && Zh(vh) ? {
            look: Bh,
            heights: kh,
            canyonCut: Rh,
            outcropChance: oh,
            lowsoil: Oh,
            strataDepth: vh
          } : null
        }

        function Wh(hh) {
          let {
            floraSalt: bh,
            floraChances: Bh,
            outcropChance: Vh
          } = hh;
          const kh = Oh.map((hh => {
            var bh;
            return null !== (bh = Bh[hh]) && void 0 !== bh ? bh : 0
          }));
          return [bh, Vh, ...kh].map(xh.e).includes(null) ? null : {
            salt: 0 | bh,
            chances: kh,
            outcropChance: Vh
          }
        }

        function Th(hh, bh) {
          const Bh = nh([hh.globalHeight, hh.canyon, hh.canyonWarp, hh.canyonMask, hh.patch, hh.fine]),
            Vh = kh.map((hh => {
              var Bh;
              return null === (Bh = bh[hh]) || void 0 === Bh ? void 0 : Bh.id
            }));
          if (null === (0, xh.e)(hh.salt) || null === Bh || !Vh.every(Zh)) return null;
          const [Oh, vh, Rh, oh, Wh, Th] = Bh;
          return {
            salt: 0 | hh.salt,
            globalHeight: Oh,
            canyon: vh,
            canyonWarp: Rh,
            canyonMask: oh,
            patch: Wh,
            fine: Th,
            blocks: Vh
          }
        }
      },
      66857: (hh, bh, Bh) => {
        Bh.d(bh, {
          $: () => Ch,
          A: () => oh,
          D: () => nh,
          H: () => vh,
          K: () => Zh,
          M: () => Rh,
          O: () => kh,
          P: () => Vh,
          R: () => Oh,
          S: () => ph,
          T: () => Sh,
          X: () => Qh,
          Y: () => Ih,
          c: () => ih,
          cb: () => lh,
          f: () => Xh,
          g: () => th,
          j: () => mh,
          k: () => fh,
          l: () => Kh,
          p: () => Th,
          t: () => Hh,
          v: () => xh,
          w: () => Wh
        });
        const xh = 16,
          Vh = 1,
          kh = 2,
          Oh = 4,
          vh = Vh | kh | Oh,
          Zh = 8,
          Rh = 16,
          nh = Zh | Rh,
          oh = !0,
          Wh = !0,
          Th = 1,
          Hh = 2,
          th = 4,
          fh = 5,
          Xh = 6,
          Kh = 8,
          mh = (1 << Kh) - 1;
        let wh = null;

        function lh(hh, bh) {
          const Bh = wh;
          wh = hh;
          try {
            return bh()
          } finally {
            wh = Bh
          }
        }

        function Ch() {
          return wh
        }
        class ih {
          constructor(hh, bh) {
            this.backend = hh, this.add = bh, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation.value && this.register(), this.id
          }
          register() {
            const hh = this.backend.generation.value;
            this.id = this.add(), this.generation = hh
          }
        }
        class Yh {
          constructor(hh, bh, Bh, xh, Vh) {
            this.backend = hh, this.registration = void 0, this.registration = new ih(hh, (() => void 0 === Vh ? hh.addOctaves(bh, Bh, xh) : hh.addThreshold(bh, Bh, xh, Vh.remaining, Vh.low, Vh.high)))
          }
          getOctaves(hh, bh) {
            return this.backend.octaves(this.registration.idNow(), hh, bh)
          }
        }

        function Qh(hh, bh, Bh) {
          const xh = wh;
          if (null === xh) return null;
          const Vh = bh.map(((bh, Bh) => `${hh}${Bh}`)),
            kh = bh.map((hh => {
              let {
                amplitude: bh
              } = hh;
              return bh
            })),
            Oh = bh.map((hh => {
              let {
                frequency: bh
              } = hh;
              return bh
            }));
          return new Yh(xh, Vh, kh, Oh, Bh)
        }
        class Lh {
          constructor(hh, bh) {
            this.backend = hh, this.registration = void 0, this.registration = new ih(hh, (() => hh.addCaves(bh)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(hh, bh, Bh) {
            return this.backend.cavesChunk(this.registration.idNow(), hh, bh, Bh)
          }
          column(hh, bh, Bh, xh) {
            return this.backend.cavesColumn(this.registration.idNow(), hh, bh, Bh, xh)
          }
        }

        function ph(hh) {
          return null === wh ? null : new Lh(wh, hh)
        }
        class dh {
          constructor(hh, bh, Bh, xh, Vh) {
            this.backend = hh, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== xh, this.placement = Vh, this.registration = new ih(hh, (() => hh.addTerrain(bh, null === Bh ? null : Bh.idNow(), xh, null === Vh ? null : Vh.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(hh, bh, Bh, xh) {
            return this.backend.terrainChunk(this.registration.idNow(), hh, bh, Bh, xh)
          }
          column(hh, bh, Bh, xh, Vh, kh) {
            return this.backend.terrainColumn(this.registration.idNow(), hh, bh, Bh, xh, Vh, kh)
          }
          surface(hh, bh, Bh) {
            return this.backend.terrainSurface(this.registration.idNow(), hh, bh, Bh)
          }
        }

        function Ih(hh, bh, Bh, xh) {
          const Vh = wh;
          if (null === Vh) return null;
          const kh = hh();
          return null === kh ? null : new dh(Vh, kh, bh, null === bh ? null : Bh(), null === bh ? null : xh())
        }
        class Jh {
          constructor(hh, bh) {
            this.backend = hh, this.registration = void 0, this.registration = new ih(hh, (() => hh.addLoot(bh)))
          }
          chest(hh, bh, Bh, xh) {
            return this.backend.lootChest(this.registration.idNow(), hh, bh, Bh, xh)
          }
        }

        function Sh(hh) {
          const bh = wh;
          if (null === bh) return null;
          const Bh = hh();
          return null === Bh ? null : new Jh(bh, Bh)
        }
      },
      66848: (hh, bh, Bh) => {
        Bh.d(bh, {
          d: () => Dh,
          h: () => Lh,
          l: () => Yh,
          n: () => Qh,
          q: () => Sh,
          t: () => sh,
          w: () => Jh,
          A: () => lh,
          C: () => wh,
          G: () => ih,
          I: () => fh,
          J: () => Ch,
          M: () => mh,
          P: () => Kh
        });
        var xh = Bh(66803),
          Vh = Bh.n(xh);
        const kh = .5 * (Math.sqrt(3) - 1),
          Oh = (3 - Math.sqrt(3)) / 6,
          vh = 1 / 3,
          Zh = 1 / 6,
          Rh = (Math.sqrt(5) - 1) / 4,
          nh = (5 - Math.sqrt(5)) / 20,
          oh = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          Wh = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const Th = class {
          constructor() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const bh = "function" == typeof hh ? hh : function(hh) {
              let bh = 0,
                Bh = 0,
                xh = 0,
                Vh = 1;
              const kh = function() {
                let hh = 4022871197;
                return function(bh) {
                  bh = bh.toString();
                  for (let Bh = 0; Bh < bh.length; Bh++) {
                    hh += bh.charCodeAt(Bh);
                    let xh = .02519603282416938 * hh;
                    hh = xh >>> 0, xh -= hh, xh *= hh, hh = xh >>> 0, xh -= hh, hh += 4294967296 * xh
                  }
                  return 2.3283064365386963e-10 * (hh >>> 0)
                }
              }();
              bh = kh(" "), Bh = kh(" "), xh = kh(" "), bh -= kh(hh), bh < 0 && (bh += 1);
              Bh -= kh(hh), Bh < 0 && (Bh += 1);
              xh -= kh(hh), xh < 0 && (xh += 1);
              return function() {
                const hh = 2091639 * bh + 2.3283064365386963e-10 * Vh;
                return bh = Bh, Bh = xh, xh = hh - (Vh = 0 | hh)
              }
            }(hh);
            this.p = function(hh) {
              const bh = new Uint8Array(256);
              for (let Bh = 0; Bh < 256; Bh++) bh[Bh] = Bh;
              for (let Bh = 0; Bh < 255; Bh++) {
                const xh = Bh + ~~(hh() * (256 - Bh)),
                  Vh = bh[Bh];
                bh[Bh] = bh[xh], bh[xh] = Vh
              }
              return bh
            }(bh), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let Bh = 0; Bh < 512; Bh++) this.perm[Bh] = this.p[255 & Bh], this.permMod12[Bh] = this.perm[Bh] % 12
          }
          noise2D(hh, bh) {
            const Bh = this.permMod12,
              xh = this.perm;
            let Vh = 0,
              vh = 0,
              Zh = 0;
            const Rh = (hh + bh) * kh,
              nh = Math.floor(hh + Rh),
              Wh = Math.floor(bh + Rh),
              Th = (nh + Wh) * Oh,
              Hh = hh - (nh - Th),
              th = bh - (Wh - Th);
            let fh, Xh;
            Hh > th ? (fh = 1, Xh = 0) : (fh = 0, Xh = 1);
            const Kh = Hh - fh + Oh,
              mh = th - Xh + Oh,
              wh = Hh - 1 + 2 * Oh,
              lh = th - 1 + 2 * Oh,
              Ch = 255 & nh,
              ih = 255 & Wh;
            let Yh = .5 - Hh * Hh - th * th;
            if (Yh >= 0) {
              const hh = 3 * Bh[Ch + xh[ih]];
              Yh *= Yh, Vh = Yh * Yh * (oh[hh] * Hh + oh[hh + 1] * th)
            }
            let Qh = .5 - Kh * Kh - mh * mh;
            if (Qh >= 0) {
              const hh = 3 * Bh[Ch + fh + xh[ih + Xh]];
              Qh *= Qh, vh = Qh * Qh * (oh[hh] * Kh + oh[hh + 1] * mh)
            }
            let Lh = .5 - wh * wh - lh * lh;
            if (Lh >= 0) {
              const hh = 3 * Bh[Ch + 1 + xh[ih + 1]];
              Lh *= Lh, Zh = Lh * Lh * (oh[hh] * wh + oh[hh + 1] * lh)
            }
            return 70 * (Vh + vh + Zh)
          }
          noise3D(hh, bh, Bh) {
            const xh = this.permMod12,
              Vh = this.perm;
            let kh, Oh, Rh, nh;
            const Wh = (hh + bh + Bh) * vh,
              Th = Math.floor(hh + Wh),
              Hh = Math.floor(bh + Wh),
              th = Math.floor(Bh + Wh),
              fh = (Th + Hh + th) * Zh,
              Xh = hh - (Th - fh),
              Kh = bh - (Hh - fh),
              mh = Bh - (th - fh);
            let wh, lh, Ch, ih, Yh, Qh;
            Xh >= Kh ? Kh >= mh ? (wh = 1, lh = 0, Ch = 0, ih = 1, Yh = 1, Qh = 0) : Xh >= mh ? (wh = 1, lh = 0, Ch = 0, ih = 1, Yh = 0, Qh = 1) : (wh = 0, lh = 0, Ch = 1, ih = 1, Yh = 0, Qh = 1) : Kh < mh ? (wh = 0, lh = 0, Ch = 1, ih = 0, Yh = 1, Qh = 1) : Xh < mh ? (wh = 0, lh = 1, Ch = 0, ih = 0, Yh = 1, Qh = 1) : (wh = 0, lh = 1, Ch = 0, ih = 1, Yh = 1, Qh = 0);
            const Lh = Xh - wh + Zh,
              ph = Kh - lh + Zh,
              dh = mh - Ch + Zh,
              Ih = Xh - ih + 2 * Zh,
              Jh = Kh - Yh + 2 * Zh,
              Sh = mh - Qh + 2 * Zh,
              ah = Xh - 1 + .5,
              Nh = Kh - 1 + .5,
              gh = mh - 1 + .5,
              Fh = 255 & Th,
              sh = 255 & Hh,
              qh = 255 & th;
            let zh = .6 - Xh * Xh - Kh * Kh - mh * mh;
            if (zh < 0) kh = 0;
            else {
              const hh = 3 * xh[Fh + Vh[sh + Vh[qh]]];
              zh *= zh, kh = zh * zh * (oh[hh] * Xh + oh[hh + 1] * Kh + oh[hh + 2] * mh)
            }
            let ch = .6 - Lh * Lh - ph * ph - dh * dh;
            if (ch < 0) Oh = 0;
            else {
              const hh = 3 * xh[Fh + wh + Vh[sh + lh + Vh[qh + Ch]]];
              ch *= ch, Oh = ch * ch * (oh[hh] * Lh + oh[hh + 1] * ph + oh[hh + 2] * dh)
            }
            let Dh = .6 - Ih * Ih - Jh * Jh - Sh * Sh;
            if (Dh < 0) Rh = 0;
            else {
              const hh = 3 * xh[Fh + ih + Vh[sh + Yh + Vh[qh + Qh]]];
              Dh *= Dh, Rh = Dh * Dh * (oh[hh] * Ih + oh[hh + 1] * Jh + oh[hh + 2] * Sh)
            }
            let jh = .6 - ah * ah - Nh * Nh - gh * gh;
            if (jh < 0) nh = 0;
            else {
              const hh = 3 * xh[Fh + 1 + Vh[sh + 1 + Vh[qh + 1]]];
              jh *= jh, nh = jh * jh * (oh[hh] * ah + oh[hh + 1] * Nh + oh[hh + 2] * gh)
            }
            return 32 * (kh + Oh + Rh + nh)
          }
          noise4D(hh, bh, Bh, xh) {
            const Vh = this.perm;
            let kh, Oh, vh, Zh, oh;
            const Th = (hh + bh + Bh + xh) * Rh,
              Hh = Math.floor(hh + Th),
              th = Math.floor(bh + Th),
              fh = Math.floor(Bh + Th),
              Xh = Math.floor(xh + Th),
              Kh = (Hh + th + fh + Xh) * nh,
              mh = hh - (Hh - Kh),
              wh = bh - (th - Kh),
              lh = Bh - (fh - Kh),
              Ch = xh - (Xh - Kh);
            let ih = 0,
              Yh = 0,
              Qh = 0,
              Lh = 0;
            mh > wh ? ih++ : Yh++, mh > lh ? ih++ : Qh++, mh > Ch ? ih++ : Lh++, wh > lh ? Yh++ : Qh++, wh > Ch ? Yh++ : Lh++, lh > Ch ? Qh++ : Lh++;
            const ph = ih >= 3 ? 1 : 0,
              dh = Yh >= 3 ? 1 : 0,
              Ih = Qh >= 3 ? 1 : 0,
              Jh = Lh >= 3 ? 1 : 0,
              Sh = ih >= 2 ? 1 : 0,
              ah = Yh >= 2 ? 1 : 0,
              Nh = Qh >= 2 ? 1 : 0,
              gh = Lh >= 2 ? 1 : 0,
              Fh = ih >= 1 ? 1 : 0,
              sh = Yh >= 1 ? 1 : 0,
              qh = Qh >= 1 ? 1 : 0,
              zh = Lh >= 1 ? 1 : 0,
              ch = mh - ph + nh,
              Dh = wh - dh + nh,
              jh = lh - Ih + nh,
              eh = Ch - Jh + nh,
              Gh = mh - Sh + 2 * nh,
              yh = wh - ah + 2 * nh,
              Ph = lh - Nh + 2 * nh,
              rh = Ch - gh + 2 * nh,
              Uh = mh - Fh + 3 * nh,
              Ah = wh - sh + 3 * nh,
              Mh = lh - qh + 3 * nh,
              Eh = Ch - zh + 3 * nh,
              uh = mh - 1 + 4 * nh,
              hb = wh - 1 + 4 * nh,
              bb = lh - 1 + 4 * nh,
              Bb = Ch - 1 + 4 * nh,
              xb = 255 & Hh,
              Vb = 255 & th,
              kb = 255 & fh,
              Ob = 255 & Xh;
            let vb = .6 - mh * mh - wh * wh - lh * lh - Ch * Ch;
            if (vb < 0) kh = 0;
            else {
              const hh = Vh[xb + Vh[Vb + Vh[kb + Vh[Ob]]]] % 32 * 4;
              vb *= vb, kh = vb * vb * (Wh[hh] * mh + Wh[hh + 1] * wh + Wh[hh + 2] * lh + Wh[hh + 3] * Ch)
            }
            let Zb = .6 - ch * ch - Dh * Dh - jh * jh - eh * eh;
            if (Zb < 0) Oh = 0;
            else {
              const hh = Vh[xb + ph + Vh[Vb + dh + Vh[kb + Ih + Vh[Ob + Jh]]]] % 32 * 4;
              Zb *= Zb, Oh = Zb * Zb * (Wh[hh] * ch + Wh[hh + 1] * Dh + Wh[hh + 2] * jh + Wh[hh + 3] * eh)
            }
            let Rb = .6 - Gh * Gh - yh * yh - Ph * Ph - rh * rh;
            if (Rb < 0) vh = 0;
            else {
              const hh = Vh[xb + Sh + Vh[Vb + ah + Vh[kb + Nh + Vh[Ob + gh]]]] % 32 * 4;
              Rb *= Rb, vh = Rb * Rb * (Wh[hh] * Gh + Wh[hh + 1] * yh + Wh[hh + 2] * Ph + Wh[hh + 3] * rh)
            }
            let nb = .6 - Uh * Uh - Ah * Ah - Mh * Mh - Eh * Eh;
            if (nb < 0) Zh = 0;
            else {
              const hh = Vh[xb + Fh + Vh[Vb + sh + Vh[kb + qh + Vh[Ob + zh]]]] % 32 * 4;
              nb *= nb, Zh = nb * nb * (Wh[hh] * Uh + Wh[hh + 1] * Ah + Wh[hh + 2] * Mh + Wh[hh + 3] * Eh)
            }
            let ob = .6 - uh * uh - hb * hb - bb * bb - Bb * Bb;
            if (ob < 0) oh = 0;
            else {
              const hh = Vh[xb + 1 + Vh[Vb + 1 + Vh[kb + 1 + Vh[Ob + 1]]]] % 32 * 4;
              ob *= ob, oh = ob * ob * (Wh[hh] * uh + Wh[hh + 1] * hb + Wh[hh + 2] * bb + Wh[hh + 3] * Bb)
            }
            return 27 * (kh + Oh + vh + Zh + oh)
          }
        };
        var Hh = Bh(66824),
          th = Bh(66857);

        function fh(hh, bh, Bh) {
          return Math.abs(hh[0] - bh) + Math.abs(hh[1] - Bh)
        }

        function Xh(hh, bh) {
          const Bh = hh[0] - bh[0],
            xh = hh[1] - bh[1];
          return Bh * Bh + xh * xh
        }

        function Kh(hh, bh, Bh) {
          const xh = hh[0] - bh,
            Vh = hh[1] - Bh;
          return xh * xh + Vh * Vh
        }

        function mh(hh, bh, Bh) {
          const xh = hh[0] - bh,
            Vh = hh[1] - Bh;
          return Math.sqrt(xh * xh + Vh * Vh)
        }

        function wh(hh, bh, Bh) {
          const xh = Xh(bh, Bh),
            Vh = ((hh[0] - bh[0]) * (Bh[0] - bh[0]) + (hh[1] - bh[1]) * (Bh[1] - bh[1])) / xh;
          let kh, Oh, vh;
          return Vh < 0 ? (kh = bh[0], Oh = bh[1], vh = 0) : Vh > 1 ? (kh = Bh[0], Oh = Bh[1], vh = 1) : (kh = bh[0] + Vh * (Bh[0] - bh[0]), Oh = bh[1] + Vh * (Bh[1] - bh[1]), vh = Vh), {
            cv: mh(hh, kh, Oh),
            fracAlong: vh,
            lineSegmentLength: Math.sqrt(xh)
          }
        }

        function lh(hh, bh, Bh) {
          const xh = Xh(bh, Bh),
            Vh = ((hh[0] - bh[0]) * (Bh[0] - bh[0]) + (hh[1] - bh[1]) * (Bh[1] - bh[1])) / xh;
          return mh(hh, bh[0] + Vh * (Bh[0] - bh[0]), bh[1] + Vh * (Bh[1] - bh[1]))
        }

        function Ch(hh) {
          if (Math.abs(hh[0]) < 1e-4) hh[0] = 0, hh[1] = 1;
          else {
            const bh = Math.sqrt(hh[0] * hh[0] + hh[1] * hh[1]);
            hh[0] = hh[0] / bh, hh[1] = hh[1] / bh
          }
        }

        function ih(hh) {
          let bh = 0;
          for (const {
              amplitude: Bh
            }
            of hh.customOctaves) bh += Bh;
          return bh
        }
        class Yh {
          constructor(hh, bh) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== bh, "Seed must be defined"), this.customOctaves = hh, this.seed = bh, this.native = (0, th.X)(bh, hh), null === this.native)
              for (let Bh = 0; Bh < hh.length; Bh++) this._simplexes.push(new Th(`${bh}${Bh}`))
          }
          maxMagnitude() {
            let hh = 1;
            for (const {
                amplitude: bh
              }
              of this.customOctaves) hh += Math.abs(bh);
            return hh
          }
          getOctaves(hh, bh) {
            if (null !== this.native) return this.native.getOctaves(hh, bh);
            let Bh = 0;
            for (let xh = 0; xh < this.customOctaves.length; xh++) {
              const {
                amplitude: Vh,
                frequency: kh
              } = this.customOctaves[xh];
              Bh += this._simplexes[xh].noise2D(hh * kh, bh * kh) * Vh
            }
            return Bh
          }
        }
        class Qh {
          constructor(hh, bh, Bh) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Bh, "Seed must be defined"), this.customOctaves = hh, this.threshold = bh, this.remainingAmplitudes = new Array(hh.length);
            let xh = 0;
            for (let Vh = this.remainingAmplitudes.length - 1; Vh >= 0; Vh--) xh += this.customOctaves[Vh].amplitude, this.remainingAmplitudes[Vh] = xh;
            if (this.native = (0, th.X)(Bh, hh, {
                remaining: this.remainingAmplitudes,
                low: bh.low,
                high: bh.high
              }), null === this.native)
              for (let Vh = 0; Vh < hh.length; Vh++) this._simplexes.push(new Th(`${Bh}${Vh}`))
          }
          getOctaves(hh, bh) {
            if (null !== this.native) return this.native.getOctaves(hh, bh);
            let Bh = 0;
            for (let xh = 0; xh < this.customOctaves.length; xh++) {
              if (Bh - this.remainingAmplitudes[xh] > this.threshold.high || Bh + this.remainingAmplitudes[xh] < this.threshold.low) return Hh.c;
              const {
                amplitude: Vh,
                frequency: kh
              } = this.customOctaves[xh];
              Bh += this._simplexes[xh].noise2D(hh * kh, bh * kh) * Vh
            }
            return Bh
          }
        }
        class Lh {
          constructor(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(hh * hh);
            this.chunkBottomLeft = bh, this.array = void 0, this.array = Vh()(Bh, [hh, hh])
          }
          set(hh, bh, Bh) {
            this.array.set(hh - this.chunkBottomLeft[0], bh - this.chunkBottomLeft[1], Bh)
          }
          get(hh, bh) {
            return this.array.get(hh - this.chunkBottomLeft[0], bh - this.chunkBottomLeft[1])
          }
          int16DataAt(hh, bh) {
            return this.chunkBottomLeft[0] === hh && this.chunkBottomLeft[1] === bh ? this.array.data : null
          }
        }
        class ph {
          constructor(hh, bh, Bh, xh) {
            let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(hh * hh * Bh * xh);
            if (this.chunkBottomLeft = bh, this.chunkTopRight = void 0, this.array = void 0, kh.length !== hh * hh * Bh * xh) throw new Error(`Int16FourDArray data holds ${kh.length} values, not ${hh*hh*Bh*xh}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + hh - 1, this.chunkBottomLeft[1] + hh - 1], this.array = Vh()(kh, [hh, hh, Bh, xh])
          }
          isInBounds(hh, bh) {
            return hh >= this.chunkBottomLeft[0] && hh <= this.chunkTopRight[0] && bh >= this.chunkBottomLeft[1] && bh <= this.chunkTopRight[1]
          }
          set(hh, bh, Bh, xh, Vh) {
            this.array.set(hh - this.chunkBottomLeft[0], bh - this.chunkBottomLeft[1], Bh, xh, Vh)
          }
          get(hh, bh, Bh, xh) {
            return this.array.get(hh - this.chunkBottomLeft[0], bh - this.chunkBottomLeft[1], Bh, xh)
          }
          int16DataAt(hh, bh) {
            return this.chunkBottomLeft[0] === hh && this.chunkBottomLeft[1] === bh ? this.array.data : null
          }
          fill(hh) {
            for (let bh = 0; bh < this.array.shape[0]; bh++)
              for (let Bh = 0; Bh < this.array.shape[1]; Bh++)
                for (let xh = 0; xh < this.array.shape[2]; xh++)
                  for (let Vh = 0; Vh < this.array.shape[3]; Vh++) this.array.set(bh, Bh, xh, Vh, hh)
          }
        }
        class dh {
          constructor(hh, bh, Bh) {
            let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(hh * hh * Bh);
            this.chunkBottomLeft = bh, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + hh - 1, this.chunkBottomLeft[1] + hh - 1], this.array = Vh()(xh, [hh, hh, Bh])
          }
          isInBounds(hh, bh) {
            return hh >= this.chunkBottomLeft[0] && hh <= this.chunkTopRight[0] && bh >= this.chunkBottomLeft[1] && bh <= this.chunkTopRight[1]
          }
          set(hh, bh, Bh, xh) {
            this.array.set(hh - this.chunkBottomLeft[0], bh - this.chunkBottomLeft[1], Bh, xh)
          }
          get(hh, bh, Bh) {
            return this.array.get(hh - this.chunkBottomLeft[0], bh - this.chunkBottomLeft[1], Bh)
          }
          int16DataAt(hh, bh) {
            return this.chunkBottomLeft[0] === hh && this.chunkBottomLeft[1] === bh ? this.array.data : null
          }
        }
        class Ih {
          constructor(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = bh, this.needOutsideChunkDist = Bh, this.chunkTopRight = void 0, this.array = void 0;
            const xh = hh + 2 * Bh,
              kh = new Array(xh * xh);
            this.chunkTopRight = [this.chunkBottomLeft[0] + hh - 1, this.chunkBottomLeft[1] + hh - 1], this.array = Vh()(kh, [xh, xh])
          }
          isInBounds(hh, bh) {
            return hh >= this.chunkBottomLeft[0] && hh <= this.chunkTopRight[0] && bh >= this.chunkBottomLeft[1] && bh <= this.chunkTopRight[1]
          }
          set(hh, bh, Bh) {
            this.array.set(hh - this.chunkBottomLeft[0] + this.needOutsideChunkDist, bh - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Bh)
          }
          get(hh, bh) {
            return this.array.get(hh - this.chunkBottomLeft[0] + this.needOutsideChunkDist, bh - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class Jh {
          constructor(hh, bh) {
            this.innerContiguousArray = hh, this.generator = bh, this.outerSparseArray = []
          }
          static create(hh, bh, Bh) {
            const xh = new Ih(hh, bh);
            for (let Vh = bh[0]; Vh < bh[0] + hh; Vh++)
              for (let kh = bh[1]; kh < bh[1] + hh; kh++) {
                const hh = Bh.generate(Vh, kh);
                xh.set(Vh, kh, hh)
              }
            return new Jh(xh, Bh)
          }
          getOrGenerate(hh, bh) {
            var Bh;
            if (this.innerContiguousArray.isInBounds(hh, bh)) return this.innerContiguousArray.get(hh, bh);
            let xh = null === (Bh = this.outerSparseArray[hh]) || void 0 === Bh ? void 0 : Bh[bh];
            return void 0 !== xh || (xh = this.generator.generate(hh, bh), this.outerSparseArray[hh] || (this.outerSparseArray[hh] = []), this.outerSparseArray[hh][bh] = xh), xh
          }
        }
        class Sh {
          constructor(hh) {
            this.generator = hh, this.cache = new Map
          }
          getOrGenerate(hh, bh) {
            let Bh = this.cache.get(hh);
            if (void 0 !== Bh) {
              const hh = Bh.get(bh);
              if (void 0 !== hh) return hh
            } else Bh = new Map, this.cache.set(hh, Bh);
            const xh = this.generator.generate(hh, bh);
            return Bh.set(bh, xh), xh
          }
        }
        class ah {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(hh, bh) {
            if (hh !== this.lastX || bh !== this.lastZ) {
              var Bh;
              const xh = null === (Bh = this.columns[hh]) || void 0 === Bh ? void 0 : Bh[bh];
              if (void 0 === xh) return;
              this.keep(hh, bh, xh)
            }
            return this.lastColumn
          }
          getOrCreate(hh, bh) {
            return hh === this.lastX && bh === this.lastZ || this.keep(hh, bh, (this.columns[hh] ??= [])[bh] ??= []), this.lastColumn
          }
          keep(hh, bh, Bh) {
            this.lastX = hh, this.lastZ = bh, this.lastColumn = Bh
          }
        }
        class Nh {
          constructor() {
            this.columns = new ah
          }
          get(hh, bh, Bh) {
            var xh;
            return null === (xh = this.columns.get(hh, bh)) || void 0 === xh ? void 0 : xh[Bh]
          }
          set(hh, bh, Bh, xh) {
            this.columns.getOrCreate(hh, bh)[Bh] = xh
          }
        }
        class gh {
          constructor(hh, bh) {
            this.outerSparseArray = hh, this.innerContiguousArray = bh
          }
          get(hh, bh, Bh) {
            if (this.innerContiguousArray.isInBounds(hh, bh)) return this.innerContiguousArray.get(hh, bh, Bh);
            const xh = this.outerSparseArray.get(hh, bh, Bh);
            if (void 0 === xh) throw new Error(`Number not found for x=${hh}, z=${bh}, thirdIndex=${Bh}`);
            return xh
          }
          int16DataAt(hh, bh) {
            return this.innerContiguousArray.int16DataAt(hh, bh)
          }
        }
        const Fh = new class {
          get(hh, bh, Bh) {}
        };
        class sh {
          constructor(hh, bh) {
            this.innerContiguousArray = hh, this.generator = bh, this.outerSparseArray = new Nh
          }
          static create(hh, bh, Bh, xh) {
            const Vh = new dh(hh, bh, Bh);
            for (let kh = bh[0]; kh < bh[0] + hh; kh++)
              for (let Bh = bh[1]; Bh < bh[1] + hh; Bh++) xh.generateAndSet(kh, Bh, Vh);
            return new sh(Vh, xh)
          }
          static fromInner(hh, bh, Bh, xh, Vh) {
            return new sh(new dh(bh, Bh, xh, hh), Vh)
          }
          getOrGenerate(hh, bh, Bh) {
            if (this.innerContiguousArray.isInBounds(hh, bh)) return this.innerContiguousArray.get(hh, bh, Bh);
            {
              const xh = this.outerSparseArray.get(hh, bh, Bh);
              if (void 0 !== xh) return xh
            }
            return this.generator.generateAndSet(hh, bh, this.outerSparseArray), this.outerSparseArray.get(hh, bh, Bh)
          }
          viewJustInnerChunk() {
            return new gh(Fh, this.innerContiguousArray)
          }
        }
        class qh {
          constructor() {
            this.columns = new ah
          }
          get(hh, bh, Bh, xh) {
            var Vh, kh;
            return null === (Vh = this.columns.get(hh, bh)) || void 0 === Vh || null === (kh = Vh[Bh]) || void 0 === kh ? void 0 : kh[xh]
          }
          set(hh, bh, Bh, xh, Vh) {
            const kh = this.columns.getOrCreate(hh, bh);
            kh[Bh] || (kh[Bh] = []), kh[Bh][xh] = Vh
          }
        }
        class zh {
          constructor(hh, bh) {
            this.outerSparseArray = hh, this.innerContiguousArray = bh
          }
          get(hh, bh, Bh, xh) {
            if (this.innerContiguousArray.isInBounds(hh, bh)) return this.innerContiguousArray.get(hh, bh, Bh, xh);
            const Vh = this.outerSparseArray.get(hh, bh, Bh, xh);
            if (void 0 === Vh) throw new Error(`Number not found for x=${hh}, z=${bh}, thirdIndex=${Bh}, fourthIndex=${xh}`);
            return Vh
          }
          int16DataAt(hh, bh) {
            return this.innerContiguousArray.int16DataAt(hh, bh)
          }
        }
        const ch = new class {
          get(hh, bh, Bh, xh) {}
        };
        class Dh {
          constructor(hh, bh) {
            this.innerContiguousArray = hh, this.generator = bh, this.outerSparseArray = new qh
          }
          static create(hh, bh, Bh, xh, Vh) {
            const kh = new ph(hh, bh, Bh, xh);
            for (let Oh = bh[0]; Oh < bh[0] + hh; Oh++)
              for (let Bh = bh[1]; Bh < bh[1] + hh; Bh++) Vh.generateAndSet(Oh, Bh, kh);
            return new Dh(kh, Vh)
          }
          static fromInner(hh, bh, Bh, xh, Vh, kh) {
            const Oh = new ph(bh, Bh, xh, Vh, hh);
            return new Dh(Oh, kh)
          }
          getOrGenerate(hh, bh, Bh, xh) {
            if (this.innerContiguousArray.isInBounds(hh, bh)) return this.innerContiguousArray.get(hh, bh, Bh, xh);
            {
              const Vh = this.outerSparseArray.get(hh, bh, Bh, xh);
              if (void 0 !== Vh) return Vh
            }
            return this.generator.generateAndSet(hh, bh, this.outerSparseArray), this.outerSparseArray.get(hh, bh, Bh, xh)
          }
          viewJustInnerChunk() {
            return new zh(ch, this.innerContiguousArray)
          }
        }
      },
      66824: (hh, bh, Bh) => {
        Bh.d(bh, {
          c: () => Zh,
          g: () => Oh,
          k: () => Rh,
          m: () => kh,
          q: () => vh,
          u: () => Vh,
          w: () => xh
        });
        const xh = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          Vh = -1e4,
          kh = 1e4,
          Oh = 15,
          vh = -1e4,
          Zh = -1e4,
          Rh = 2
      },
      66926: (hh, bh, Bh) => {
        Bh.d(bh, {
          b: () => Vh,
          d: () => xh,
          f: () => Zh,
          h: () => vh,
          i: () => Oh,
          m: () => kh
        });
        let xh = function(hh) {
            return hh[hh.GroundHeight = 0] = "GroundHeight", hh[hh.WaterHeight = 1] = "WaterHeight", hh[hh.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", hh[hh.IsLake = 3] = "IsLake", hh[hh.NumFields = 4] = "NumFields", hh
          }({}),
          Vh = function(hh) {
            return hh[hh.FloorY = 0] = "FloorY", hh[hh.CeilingY = 1] = "CeilingY", hh[hh.NumFields = 2] = "NumFields", hh
          }({});
        const kh = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let Oh = function(hh) {
            return hh[hh.SURFACE = 0] = "SURFACE", hh[hh.UNDERGROUND = 1] = "UNDERGROUND", hh
          }({}),
          vh = function(hh) {
            return hh[hh.HIGH = 0] = "HIGH", hh[hh.MEDIUM = 1] = "MEDIUM", hh[hh.VERY_HIGH = 2] = "VERY_HIGH", hh
          }({}),
          Zh = function(hh) {
            return hh[hh.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", hh[hh.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", hh[hh.NumFields = 2] = "NumFields", hh
          }({})
      },
      4618: (hh, bh, Bh) => {
        Bh.d(bh, {
          e: () => Zh,
          i: () => kh,
          l: () => xh,
          m: () => vh,
          o: () => Oh,
          p: () => Vh
        });
        class xh {
          constructor(hh) {
            this.a = void 0, this.reseed(hh)
          }
          reseed(hh) {
            let bh = 2166136261;
            for (let Bh = 0; Bh < hh.length; Bh++) bh = Math.imul(bh ^ hh.charCodeAt(Bh), 16777619);
            this.a = bh
          }
          next() {
            let hh = this.a += 1831565813;
            return hh = Math.imul(hh ^ hh >>> 15, 1 | hh), hh ^= hh + Math.imul(hh ^ hh >>> 7, 61 | hh), ((hh ^ hh >>> 14) >>> 0) / 4294967296
          }
        }

        function Vh(hh, bh) {
          for (let Bh = 0; Bh < hh.length; Bh++) {
            const xh = Bh + Math.floor(bh.next() * (hh.length - Bh));
            [hh[Bh], hh[xh]] = [hh[xh], hh[Bh]]
          }
          return hh
        }
        class kh {
          constructor(hh) {
            if (this.distribution = void 0, hh.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(hh)}`);
            const bh = new Set;
            let Bh = 0;
            for (const Vh of hh) {
              const xh = Vh.value;
              if (bh.has(xh)) throw new Error(`Values must be unique: ${JSON.stringify(hh)}`);
              bh.add(xh);
              const kh = Vh.weight;
              if (kh <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(hh)}`);
              Bh += kh
            }
            let xh = 0;
            this.distribution = hh.map((hh => {
              let {
                weight: bh,
                value: Vh
              } = hh;
              return xh += bh / Bh, {
                cumulativeProbability: xh,
                value: Vh
              }
            }))
          }
          sample(hh) {
            const bh = hh.next();
            for (const Bh of this.distribution)
              if (bh < Bh.cumulativeProbability) return Bh.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class Oh {
          constructor(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, hh > bh) throw new Error(`Min must be less than or equal to Max, but Min=${hh} and Max=${bh}`);
            Bh ? (this.multiplier = hh - bh, this.offset = bh) : (this.multiplier = bh - hh, this.offset = hh)
          }
          sample(hh) {
            return hh.next() * this.multiplier + this.offset
          }
        }
        class vh {
          constructor(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new Oh(hh, bh, Bh), !Number.isInteger(hh) || !Number.isInteger(bh)) throw new Error(`Min and Max must be integers, but Min=${hh} and Max=${bh}`)
          }
          sample(hh) {
            const bh = this.uniformRealDistribution.sample(hh);
            return Math.floor(bh)
          }
        }
        class Zh {
          constructor(hh) {
            this.probability = hh
          }
          sample(hh) {
            return hh.next() < this.probability
          }
        }
      },
      419: (hh, bh, Bh) => {
        Bh.d(bh, {
          A: () => Hh,
          E: () => th,
          G: () => Zh,
          K: () => Rh,
          R: () => Wh,
          e: () => vh,
          i: () => Oh,
          m: () => Vh,
          w: () => kh,
          y: () => Th,
          z: () => nh
        });
        var xh = Bh(423);
        const Vh = 36;
        let kh = function(hh) {
            return hh[hh.Maple = 0] = "Maple", hh[hh.Pine = 1] = "Pine", hh[hh.Plum = 2] = "Plum", hh[hh.Cedar = 4] = "Cedar", hh[hh.Aspen = 5] = "Aspen", hh[hh.Jungle = 6] = "Jungle", hh[hh.Palm = 7] = "Palm", hh[hh.AutumnMaple = 8] = "AutumnMaple", hh[hh.Pear = 9] = "Pear", hh[hh.Cherry = 10] = "Cherry", hh[hh.Spectral = 11] = "Spectral", hh[hh.Mango = 12] = "Mango", hh[hh.AutumnAspen = 13] = "AutumnAspen", hh[hh.Dead = 14] = "Dead", hh[hh.FallenLog = 15] = "FallenLog", hh
          }({}),
          Oh = function(hh) {
            return hh[hh.COMMON = 0] = "COMMON", hh[hh.UNCOMMON = 1] = "UNCOMMON", hh[hh.RARE = 2] = "RARE", hh[hh.EPIC = 3] = "EPIC", hh[hh.LEGENDARY = 4] = "LEGENDARY", hh
          }({}),
          vh = function(hh) {
            return hh[hh.PLAINS = 0] = "PLAINS", hh[hh.AUTUMN = 1] = "AUTUMN", hh[hh.OASIS = 2] = "OASIS", hh
          }({});

        function Zh(hh) {
          return Boolean(hh.treeMinDist && hh.treeMinDist <= 10 && !hh.spectralTreeChance && !hh.pineTreeChance && !hh.jungleTreeChance && !hh.autumnMapleTreeChance)
        }

        function Rh(hh) {
          return void 0 === hh || null === hh
        }
        const nh = 32,
          oh = 0 | Math.log2(nh);

        function Wh(hh) {
          return hh >> oh
        }

        function Th(hh) {
          return hh << oh
        }

        function Hh(hh) {
          return JSON.stringify(hh)
        }
        Hh(new Array(Vh).fill(null));
        xh.c, Number(atob("NQ==")), Number(atob("MTM="));

        function th(hh, bh) {
          if ("Air" === hh) return 0;
          const Bh = bh[hh];
          return null === Bh || void 0 === Bh ? void 0 : Bh.id
        }
      },
      423: (hh, bh, Bh) => {
        Bh.d(bh, {
          c: () => xh
        });
        const xh = 899
      },
      2185: hh => {
        const bh = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          Bh = () => bh.now(),
          xh = hh => hh === 1 / 0 || (hh => hh && hh === Math.floor(hh) && hh > 0 && isFinite(hh))(hh);
        class Vh {
          constructor() {
            let {
              max: hh = 1 / 0,
              ttl: bh,
              updateAgeOnGet: Bh = !1,
              checkAgeOnGet: Vh = !1,
              noUpdateTTL: kh = !1,
              dispose: Oh,
              noDisposeOnSet: vh = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== bh && !xh(bh)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!xh(hh)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = bh, this.max = hh, this.updateAgeOnGet = !!Bh, this.checkAgeOnGet = !!Vh, this.noUpdateTTL = !!kh, this.noDisposeOnSet = !!vh, void 0 !== Oh) {
              if ("function" !== typeof Oh) throw new TypeError("dispose must be function if set");
              this.dispose = Oh
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(hh, bh) {
            if (this.timerExpiration < hh) return;
            this.timer && clearTimeout(this.timer);
            const xh = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const hh in this.expirations) {
                this.setTimer(hh, Math.max(0, hh - Bh()));
                break
              }
            }), bh);
            xh.unref && xh.unref(), this.timerExpiration = hh, this.timer = xh
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const hh = this.dispose !== Vh.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [bh, Bh] of hh) this.dispose(Bh, bh, "delete")
          }
          setTTL(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const xh = this.expirationMap.get(hh);
            if (void 0 !== xh) {
              const bh = this.expirations[xh];
              !bh || bh.length <= 1 ? delete this.expirations[xh] : this.expirations[xh] = bh.filter((bh => bh !== hh))
            }
            if (bh !== 1 / 0) {
              const xh = Math.floor(Bh() + bh);
              this.expirationMap.set(hh, xh), this.expirations[xh] || (this.expirations[xh] = [], this.setTimer(xh, bh)), this.expirations[xh].push(hh)
            } else this.expirationMap.set(hh, 1 / 0)
          }
          set(hh, bh) {
            let {
              ttl: Bh = this.ttl,
              noUpdateTTL: Vh = this.noUpdateTTL,
              noDisposeOnSet: kh = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!xh(Bh)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(hh)) {
              Vh || this.setTTL(hh, Bh);
              const xh = this.data.get(hh);
              xh !== bh && (this.data.set(hh, bh), kh || this.dispose(xh, hh, "set"))
            } else this.setTTL(hh, Bh), this.data.set(hh, bh);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(hh) {
            return this.data.has(hh)
          }
          getRemainingTTL(hh) {
            const bh = this.expirationMap.get(hh);
            return bh === 1 / 0 ? bh : void 0 !== bh ? Math.max(0, Math.ceil(bh - Bh())) : 0
          }
          get(hh) {
            let {
              updateAgeOnGet: bh = this.updateAgeOnGet,
              ttl: Bh = this.ttl,
              checkAgeOnGet: xh = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Vh = this.data.get(hh);
            if (!xh || 0 !== this.getRemainingTTL(hh)) return bh && this.setTTL(hh, Bh), Vh;
            this.delete(hh)
          }
          dispose(hh, bh) {}
          delete(hh) {
            const bh = this.expirationMap.get(hh);
            if (void 0 !== bh) {
              const Bh = this.data.get(hh);
              this.data.delete(hh), this.expirationMap.delete(hh);
              const xh = this.expirations[bh];
              return xh && (xh.length <= 1 ? delete this.expirations[bh] : this.expirations[bh] = xh.filter((bh => bh !== hh))), this.dispose(Bh, hh, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const hh in this.expirations) {
              const bh = this.expirations[hh];
              if (!(this.size - bh.length >= this.max)) {
                const hh = this.size - this.max,
                  Bh = [];
                for (const xh of bh.splice(0, hh)) Bh.push([xh, this.data.get(xh)]), this.data.delete(xh), this.expirationMap.delete(xh);
                for (const [bh, xh] of Bh) this.dispose(xh, bh, "evict");
                return
              } {
                delete this.expirations[hh];
                const Bh = [];
                for (const hh of bh) Bh.push([hh, this.data.get(hh)]), this.data.delete(hh), this.expirationMap.delete(hh);
                for (const [hh, bh] of Bh) this.dispose(bh, hh, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const hh = Math.ceil(Bh());
            for (const bh in this.expirations) {
              if ("Infinity" === bh || bh > hh) return;
              const Bh = [...this.expirations[bh] || []],
                xh = [];
              delete this.expirations[bh];
              for (const hh of Bh) xh.push([hh, this.data.get(hh)]), this.data.delete(hh), this.expirationMap.delete(hh);
              for (const [hh, bh] of xh) this.dispose(bh, hh, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const hh in this.expirations)
              for (const bh of this.expirations[hh]) yield [bh, this.data.get(bh)]
          }* keys() {
            for (const hh in this.expirations)
              for (const bh of this.expirations[hh]) yield bh
          }* values() {
            for (const hh in this.expirations)
              for (const bh of this.expirations[hh]) yield this.data.get(bh)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        hh.exports = Vh
      },
      66807: hh => {
        hh.exports = function(hh) {
          for (var bh = new Array(hh), Bh = 0; Bh < hh; ++Bh) bh[Bh] = Bh;
          return bh
        }
      },
      66813: hh => {
        function bh(hh) {
          return !!hh.constructor && "function" === typeof hh.constructor.isBuffer && hh.constructor.isBuffer(hh)
        }
        hh.exports = function(hh) {
          return null != hh && (bh(hh) || function(hh) {
            return "function" === typeof hh.readFloatLE && "function" === typeof hh.slice && bh(hh.slice(0, 0))
          }(hh) || !!hh._isBuffer)
        }
      },
      66896: hh => {
        hh.exports = function(hh, bh) {
          bh = bh || 2;
          for (var Bh = 2 * (hh = hh || 1) + 1, xh = Math.pow(Bh, bh) - 1, Vh = new Array(xh), kh = 0; kh < xh; kh++)
            for (var Oh = Vh[kh] = new Array(bh), vh = kh < xh / 2 ? kh : kh + 1, Zh = 1; Zh <= bh; Zh++) {
              var Rh = vh % Math.pow(Bh, Zh);
              Oh[Zh - 1] = Rh / Math.pow(Bh, Zh - 1) - hh, vh -= Rh
            }
          return Vh
        }
      },
      66803: (hh, bh, Bh) => {
        var xh = Bh(66807),
          Vh = Bh(66813),
          kh = "undefined" !== typeof Float64Array;

        function Oh(hh, bh) {
          return hh[0] - bh[0]
        }

        function vh() {
          var hh, bh = this.stride,
            Bh = new Array(bh.length);
          for (hh = 0; hh < Bh.length; ++hh) Bh[hh] = [Math.abs(bh[hh]), hh];
          Bh.sort(Oh);
          var xh = new Array(Bh.length);
          for (hh = 0; hh < xh.length; ++hh) xh[hh] = Bh[hh][1];
          return xh
        }

        function Zh(hh, bh) {
          var Bh = ["View", bh, "d", hh].join("");
          bh < 0 && (Bh = "View_Nil" + hh);
          var Vh = "generic" === hh;
          if (-1 === bh) {
            var kh = "function " + Bh + "(a){this.data=a;};var proto=" + Bh + ".prototype;proto.dtype='" + hh + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + Bh + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + Bh + "(a){return new " + Bh + "(a);}";
            return new Function(kh)()
          }
          if (0 === bh) {
            kh = "function " + Bh + "(a,d) {this.data = a;this.offset = d};var proto=" + Bh + ".prototype;proto.dtype='" + hh + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + Bh + "_copy() {return new " + Bh + "(this.data,this.offset)};proto.pick=function " + Bh + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + Bh + "_get(){return " + (Vh ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + Bh + "_set(v){return " + (Vh ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + Bh + "(a,b,c,d){return new " + Bh + "(a,d)}";
            return new Function("TrivialArray", kh)(Rh[hh][0])
          }
          kh = ["'use strict'"];
          var Oh = xh(bh),
            Zh = Oh.map((function(hh) {
              return "i" + hh
            })),
            nh = "this.offset+" + Oh.map((function(hh) {
              return "this.stride[" + hh + "]*i" + hh
            })).join("+"),
            oh = Oh.map((function(hh) {
              return "b" + hh
            })).join(","),
            Wh = Oh.map((function(hh) {
              return "c" + hh
            })).join(",");
          kh.push("function " + Bh + "(a," + oh + "," + Wh + ",d){this.data=a", "this.shape=[" + oh + "]", "this.stride=[" + Wh + "]", "this.offset=d|0}", "var proto=" + Bh + ".prototype", "proto.dtype='" + hh + "'", "proto.dimension=" + bh), kh.push("Object.defineProperty(proto,'size',{get:function " + Bh + "_size(){return " + Oh.map((function(hh) {
            return "this.shape[" + hh + "]"
          })).join("*"), "}})"), 1 === bh ? kh.push("proto.order=[0]") : (kh.push("Object.defineProperty(proto,'order',{get:"), bh < 4 ? (kh.push("function " + Bh + "_order(){"), 2 === bh ? kh.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === bh && kh.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : kh.push("ORDER})")), kh.push("proto.set=function " + Bh + "_set(" + Zh.join(",") + ",v){"), Vh ? kh.push("return this.data.set(" + nh + ",v)}") : kh.push("return this.data[" + nh + "]=v}"), kh.push("proto.get=function " + Bh + "_get(" + Zh.join(",") + "){"), Vh ? kh.push("return this.data.get(" + nh + ")}") : kh.push("return this.data[" + nh + "]}"), kh.push("proto.index=function " + Bh + "_index(", Zh.join(), "){return " + nh + "}"), kh.push("proto.hi=function " + Bh + "_hi(" + Zh.join(",") + "){return new " + Bh + "(this.data," + Oh.map((function(hh) {
            return ["(typeof i", hh, "!=='number'||i", hh, "<0)?this.shape[", hh, "]:i", hh, "|0"].join("")
          })).join(",") + "," + Oh.map((function(hh) {
            return "this.stride[" + hh + "]"
          })).join(",") + ",this.offset)}");
          var Th = Oh.map((function(hh) {
              return "a" + hh + "=this.shape[" + hh + "]"
            })),
            Hh = Oh.map((function(hh) {
              return "c" + hh + "=this.stride[" + hh + "]"
            }));
          kh.push("proto.lo=function " + Bh + "_lo(" + Zh.join(",") + "){var b=this.offset,d=0," + Th.join(",") + "," + Hh.join(","));
          for (var th = 0; th < bh; ++th) kh.push("if(typeof i" + th + "==='number'&&i" + th + ">=0){d=i" + th + "|0;b+=c" + th + "*d;a" + th + "-=d}");
          kh.push("return new " + Bh + "(this.data," + Oh.map((function(hh) {
            return "a" + hh
          })).join(",") + "," + Oh.map((function(hh) {
            return "c" + hh
          })).join(",") + ",b)}"), kh.push("proto.step=function " + Bh + "_step(" + Zh.join(",") + "){var " + Oh.map((function(hh) {
            return "a" + hh + "=this.shape[" + hh + "]"
          })).join(",") + "," + Oh.map((function(hh) {
            return "b" + hh + "=this.stride[" + hh + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (th = 0; th < bh; ++th) kh.push("if(typeof i" + th + "==='number'){d=i" + th + "|0;if(d<0){c+=b" + th + "*(a" + th + "-1);a" + th + "=ceil(-a" + th + "/d)}else{a" + th + "=ceil(a" + th + "/d)}b" + th + "*=d}");
          kh.push("return new " + Bh + "(this.data," + Oh.map((function(hh) {
            return "a" + hh
          })).join(",") + "," + Oh.map((function(hh) {
            return "b" + hh
          })).join(",") + ",c)}");
          var fh = new Array(bh),
            Xh = new Array(bh);
          for (th = 0; th < bh; ++th) fh[th] = "a[i" + th + "]", Xh[th] = "b[i" + th + "]";
          kh.push("proto.transpose=function " + Bh + "_transpose(" + Zh + "){" + Zh.map((function(hh, bh) {
            return hh + "=(" + hh + "===undefined?" + bh + ":" + hh + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + Bh + "(this.data," + fh.join(",") + "," + Xh.join(",") + ",this.offset)}"), kh.push("proto.pick=function " + Bh + "_pick(" + Zh + "){var a=[],b=[],c=this.offset");
          for (th = 0; th < bh; ++th) kh.push("if(typeof i" + th + "==='number'&&i" + th + ">=0){c=(c+this.stride[" + th + "]*i" + th + ")|0}else{a.push(this.shape[" + th + "]);b.push(this.stride[" + th + "])}");
          return kh.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), kh.push("return function construct_" + Bh + "(data,shape,stride,offset){return new " + Bh + "(data," + Oh.map((function(hh) {
            return "shape[" + hh + "]"
          })).join(",") + "," + Oh.map((function(hh) {
            return "stride[" + hh + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", kh.join("\n"))(Rh[hh], vh)
        }
        var Rh = {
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
        hh.exports = function(hh, bh, Bh, xh) {
          if (void 0 === hh) return (0, Rh.array[0])([]);
          "number" === typeof hh && (hh = [hh]), void 0 === bh && (bh = [hh.length]);
          var Oh = bh.length;
          if (void 0 === Bh) {
            Bh = new Array(Oh);
            for (var vh = Oh - 1, nh = 1; vh >= 0; --vh) Bh[vh] = nh, nh *= bh[vh]
          }
          if (void 0 === xh) {
            xh = 0;
            for (vh = 0; vh < Oh; ++vh) Bh[vh] < 0 && (xh -= (bh[vh] - 1) * Bh[vh])
          }
          for (var oh = function(hh) {
              if (Vh(hh)) return "buffer";
              if (kh) switch (Object.prototype.toString.call(hh)) {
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
              return Array.isArray(hh) ? "array" : "generic"
            }(hh), Wh = Rh[oh]; Wh.length <= Oh + 1;) Wh.push(Zh(oh, Wh.length - 1));
          return (0, Wh[Oh + 1])(hh, bh, Bh, xh)
        }
      },
      66868: (hh, bh, Bh) => {
        var xh = Bh(66876).integer,
          Vh = Bh(66885),
          kh = Bh(66892);

        function Oh(hh, bh) {
          for (var Bh = 0, xh = 0; xh < hh.length; xh++) Bh += Math.pow(hh[xh] - bh[xh], 2);
          return Bh
        }

        function vh(hh, bh) {
          if ("function" === typeof hh.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = hh.shape, this.minDistance = hh.minDistance, this.maxDistance = hh.maxDistance || 2 * hh.minDistance, this.maxTries = Math.ceil(Math.max(1, hh.tries || 30)), this.rng = bh || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = kh(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var Bh = 0; Bh < this.dimension; Bh++) this.gridShape.push(Math.ceil(this.shape[Bh] / this.cellSize));
          this.grid = xh(this.gridShape)
        }
        vh.prototype.shape = null, vh.prototype.dimension = null, vh.prototype.minDistance = null, vh.prototype.maxDistance = null, vh.prototype.minDistancePlusEpsilon = null, vh.prototype.squaredMinDistance = null, vh.prototype.deltaDistance = null, vh.prototype.cellSize = null, vh.prototype.maxTries = null, vh.prototype.rng = null, vh.prototype.neighbourhood = null, vh.prototype.currentPoint = null, vh.prototype.processList = null, vh.prototype.samplePoints = null, vh.prototype.gridShape = null, vh.prototype.grid = null, vh.prototype.addRandomPoint = function() {
          for (var hh = new Array(this.dimension), bh = 0; bh < this.dimension; bh++) hh[bh] = this.rng() * this.shape[bh];
          return this.directAddPoint(hh)
        }, vh.prototype.addPoint = function(hh) {
          var bh, Bh = !0;
          if (hh.length === this.dimension)
            for (bh = 0; bh < this.dimension && Bh; bh++) Bh = hh[bh] >= 0 && hh[bh] <= this.shape[bh];
          else Bh = !1;
          return Bh ? this.directAddPoint(hh) : null
        }, vh.prototype.directAddPoint = function(hh) {
          var bh, Bh = 0,
            xh = this.grid.stride;
          for (this.processList.push(hh), this.samplePoints.push(hh), bh = 0; bh < this.dimension; bh++) Bh += (hh[bh] / this.cellSize | 0) * xh[bh];
          return this.grid.data[Bh] = this.samplePoints.length, hh
        }, vh.prototype.inNeighbourhood = function(hh) {
          var bh, Bh, xh, Vh, kh = this.dimension,
            vh = this.grid.stride;
          for (bh = 0; bh < this.neighbourhood.length; bh++) {
            for (Bh = 0, xh = 0; xh < kh; xh++) {
              if ((Vh = (hh[xh] / this.cellSize | 0) + this.neighbourhood[bh][xh]) < 0 || Vh >= this.gridShape[xh]) {
                Bh = -1;
                break
              }
              Bh += Vh * vh[xh]
            }
            if (-1 !== Bh && 0 !== this.grid.data[Bh] && Oh(hh, this.samplePoints[this.grid.data[Bh] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, vh.prototype.next = function() {
          for (var hh, bh, Bh, xh, kh, Oh, vh; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), xh = this.currentPoint, hh = 0; hh < this.maxTries; hh++) {
              for (Oh = !0, Bh = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (bh = this.rng() * Math.PI * 2, kh = [Math.cos(bh), Math.sin(bh)]) : kh = Vh(this.dimension, this.rng), vh = 0; Oh && vh < this.dimension; vh++) kh[vh] = xh[vh] + kh[vh] * Bh, Oh = kh[vh] >= 0 && kh[vh] < this.shape[vh];
              if (Oh && !this.inNeighbourhood(kh)) return this.directAddPoint(kh)
            }
            hh === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, vh.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, vh.prototype.getAllPoints = function() {
          return this.samplePoints
        }, vh.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, vh.prototype.reset = function() {
          var hh = this.grid.data,
            bh = 0;
          for (bh = 0; bh < hh.length; bh++) hh[bh] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, hh.exports = vh
      },
      66898: (hh, bh, Bh) => {
        var xh = Bh(66876).array,
          Vh = Bh(66885),
          kh = Bh(66892);

        function Oh(hh, bh) {
          for (var Bh = 0, xh = 0; xh < hh.length; xh++) Bh += Math.pow(hh[xh] - bh[xh], 2);
          return Math.sqrt(Bh)
        }

        function vh(hh, bh) {
          if ("function" !== typeof hh.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = hh.shape, this.minDistance = hh.minDistance, this.maxDistance = hh.maxDistance || 2 * hh.minDistance, this.maxTries = Math.ceil(Math.max(1, hh.tries || 30)), this.distanceFunction = hh.distanceFunction, this.bias = Math.max(0, Math.min(1, hh.bias || 0)), this.rng = bh || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = kh(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var Bh = 0; Bh < this.dimension; Bh++) this.gridShape.push(Math.ceil(this.shape[Bh] / this.cellSize));
          this.grid = xh(this.gridShape)
        }
        vh.prototype.shape = null, vh.prototype.dimension = null, vh.prototype.minDistance = null, vh.prototype.maxDistance = null, vh.prototype.minDistancePlusEpsilon = null, vh.prototype.deltaDistance = null, vh.prototype.cellSize = null, vh.prototype.maxTries = null, vh.prototype.distanceFunction = null, vh.prototype.bias = null, vh.prototype.rng = null, vh.prototype.neighbourhood = null, vh.prototype.currentPoint = null, vh.prototype.currentDistance = null, vh.prototype.processList = null, vh.prototype.samplePoints = null, vh.prototype.sampleDistance = null, vh.prototype.gridShape = null, vh.prototype.grid = null, vh.prototype.addRandomPoint = function() {
          for (var hh = new Array(this.dimension), bh = 0; bh < this.dimension; bh++) hh[bh] = this.rng() * this.shape[bh];
          return this.directAddPoint(hh)
        }, vh.prototype.addPoint = function(hh) {
          var bh, Bh = !0;
          if (hh.length === this.dimension)
            for (bh = 0; bh < this.dimension && Bh; bh++) Bh = hh[bh] >= 0 && hh[bh] <= this.shape[bh];
          else Bh = !1;
          return Bh ? this.directAddPoint(hh) : null
        }, vh.prototype.directAddPoint = function(hh) {
          var bh, Bh = 0,
            xh = this.grid.stride,
            Vh = this.samplePoints.length;
          for (this.processList.push(Vh), this.samplePoints.push(hh), this.sampleDistance.push(this.distanceFunction(hh)), bh = 0; bh < this.dimension; bh++) Bh += (hh[bh] / this.cellSize | 0) * xh[bh];
          return this.grid.data[Bh].push(Vh), hh
        }, vh.prototype.inNeighbourhood = function(hh) {
          var bh, Bh, xh, Vh, kh, vh, Zh = this.dimension,
            Rh = this.grid.stride,
            nh = this.distanceFunction(hh);
          for (bh = 0; bh < this.neighbourhood.length; bh++) {
            for (Bh = 0, xh = 0; xh < Zh; xh++) {
              if ((Vh = (hh[xh] / this.cellSize | 0) + this.neighbourhood[bh][xh]) < 0 || Vh >= this.gridShape[xh]) {
                Bh = -1;
                break
              }
              Bh += Vh * Rh[xh]
            }
            if (-1 !== Bh && this.grid.data[Bh].length > 0)
              for (var oh = 0; oh < this.grid.data[Bh].length; oh++) {
                kh = this.samplePoints[this.grid.data[Bh][oh]], vh = this.sampleDistance[this.grid.data[Bh][oh]];
                var Wh = Math.min(vh, nh),
                  Th = Wh + (Math.max(vh, nh) - Wh) * this.bias;
                if (Oh(hh, kh) < this.minDistance + this.deltaDistance * Th) return !0
              }
          }
          return !1
        }, vh.prototype.next = function() {
          for (var hh, bh, Bh, xh, kh, Oh, vh, Zh; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var Rh = this.processList.shift();
              this.currentPoint = this.samplePoints[Rh], this.currentDistance = this.sampleDistance[Rh]
            }
            for (xh = this.currentPoint, kh = this.currentDistance, hh = 0; hh < this.maxTries; hh++) {
              for (vh = !0, Bh = this.minDistancePlusEpsilon + this.deltaDistance * (kh + (1 - kh) * this.bias), 2 === this.dimension ? (bh = this.rng() * Math.PI * 2, Oh = [Math.cos(bh), Math.sin(bh)]) : Oh = Vh(this.dimension, this.rng), Zh = 0; vh && Zh < this.dimension; Zh++) Oh[Zh] = xh[Zh] + Oh[Zh] * Bh, vh = Oh[Zh] >= 0 && Oh[Zh] < this.shape[Zh];
              if (vh && !this.inNeighbourhood(Oh)) return this.directAddPoint(Oh)
            }
            hh === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, vh.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, vh.prototype.getAllPoints = function() {
          return this.samplePoints
        }, vh.prototype.getAllPointsWithDistance = function() {
          var hh, bh = new Array(this.samplePoints.length),
            Bh = 0,
            xh = 0;
          for (Bh = 0; Bh < this.samplePoints.length; Bh++) {
            for (hh = new Array(this.dimension + 1), xh = 0; xh < this.dimension; xh++) hh[xh] = this.samplePoints[Bh][xh];
            hh[this.dimension] = this.sampleDistance[Bh], bh[Bh] = hh
          }
          return bh
        }, vh.prototype.reset = function() {
          var hh = this.grid.data,
            bh = 0;
          for (bh = 0; bh < hh.length; bh++) hh[bh] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, hh.exports = vh
      },
      66892: (hh, bh, Bh) => {
        var xh = Bh(66896);
        var Vh = {};
        hh.exports = function(hh) {
          return Vh[hh] || (Vh[hh] = function(hh) {
            var bh, Bh = xh(2, hh),
              Vh = [];
            for (Bh = Bh.filter((function(bh) {
                for (var Bh = 0, xh = 0; xh < hh; xh++) Bh += Math.pow(Math.max(0, Math.abs(bh[xh]) - 1), 2);
                return Bh < hh
              })), bh = 0; bh < hh; bh++) Vh.push(0);
            return Bh.push(Vh), Bh.sort((function(bh, Bh) {
              var xh, Vh = 0,
                kh = 0;
              for (xh = 0; xh < hh; xh++) Vh += Math.pow(bh[xh], 2), kh += Math.pow(Bh[xh], 2);
              return Vh < kh ? -1 : Vh > kh ? 1 : 0
            })), Bh
          }(hh)), Vh[hh]
        }
      },
      66860: (hh, bh, Bh) => {
        var xh = Bh(66868),
          Vh = Bh(66898);

        function kh(hh, bh) {
          this.shape = hh.shape, "function" === typeof hh.distanceFunction ? this.implementation = new Vh(hh, bh) : this.implementation = new xh(hh, bh)
        }
        kh.prototype.implementation = null, kh.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, kh.prototype.addPoint = function(hh) {
          return this.implementation.addPoint(hh)
        }, kh.prototype.next = function() {
          return this.implementation.next()
        }, kh.prototype.fill = function() {
          return this.implementation.fill()
        }, kh.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, kh.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, kh.prototype.reset = function() {
          this.implementation.reset()
        }, hh.exports = kh
      },
      66885: hh => {
        hh.exports = function(hh, bh) {
          var Bh, xh, Vh, kh, Oh, vh = new Array(hh),
            Zh = Math.floor(hh / 2) << 1,
            Rh = 0;
          for (Oh = 0; Oh < Zh; Oh += 2) Bh = -2 * Math.log(bh()), xh = Math.sqrt(Bh), Vh = 2 * Math.PI * bh(), Rh += Bh, vh[Oh] = xh * Math.cos(Vh), vh[Oh + 1] = xh * Math.sin(Vh);
          if (hh % 2) {
            var nh = Math.sqrt(-2 * Math.log(bh())) * Math.cos(2 * Math.PI * bh());
            vh[hh - 1] = nh, Rh += Math.pow(nh, 2)
          }
          for (kh = 1 / Math.sqrt(Rh), Oh = 0; Oh < hh; ++Oh) vh[Oh] *= kh;
          return vh
        }
      },
      66876: hh => {
        hh.exports = {
          integer: function(hh) {
            var bh, Bh = hh.length,
              xh = 1,
              Vh = new Array(Bh);
            for (bh = Bh; bh > 0; bh--) Vh[bh - 1] = xh, xh *= hh[bh - 1];
            return {
              stride: Vh,
              data: new Uint32Array(xh)
            }
          },
          array: function(hh) {
            var bh, Bh, xh = hh.length,
              Vh = 1,
              kh = new Array(xh),
              Oh = [];
            for (bh = xh; bh > 0; bh--) kh[bh - 1] = Vh, Vh *= hh[bh - 1];
            for (Bh = 0; Bh < Vh; Bh++) Oh.push([]);
            return {
              stride: kh,
              data: Oh
            }
          }
        }
      },
      43702: (hh, bh, Bh) => {
        var xh = Bh(43708);

        function Vh(hh) {
          for (var bh, Bh, Vh = 0, kh = hh.length, Oh = 0; Oh < hh.length;) {
            for (bh = hh[Oh], Bh = 0; Oh < kh && hh[Oh] === bh;) ++Oh, ++Bh;
            Vh += xh.log2(Bh) / 7 | 0, Vh += xh.log2(bh >>> 0) / 7 | 0, Vh += 2
          }
          return Vh
        }
        bh.size = Vh, bh.encode = function(hh, bh) {
          bh || (bh = new Uint8Array(Vh(hh)));
          for (var Bh, xh, kh = 0, Oh = bh.length, vh = 0; vh < hh.length;) {
            for (Bh = hh[vh], xh = 0; vh < hh.length && hh[vh] === Bh;) ++vh, ++xh;
            for (; kh < Oh && xh >= 128;) bh[kh++] = 128 + (127 & xh), xh >>>= 7;
            if (kh >= Oh) throw new Error("RLE buffer overflow");
            for (bh[kh++] = xh, Bh >>>= 0; kh < Oh && Bh >= 128;) bh[kh++] = 128 + (127 & Bh), Bh >>>= 7;
            if (kh >= Oh) throw new Error("RLE buffer overflow");
            bh[kh++] = Bh
          }
          return bh
        }, bh.decode = function(hh, bh) {
          for (var Bh, xh, Vh, kh, Oh = bh.length, vh = hh.length, Zh = 0, Rh = 0; Rh < vh;) {
            for (Bh = 0, xh = 0; Rh < vh && hh[Rh] >= 128;) Bh += (127 & hh[Rh++]) << xh, xh += 7;
            if (Bh += hh[Rh++] << xh, Rh >= vh) throw new Error("RLE buffer underrun");
            if (Zh + Bh > Oh) throw new Error("Chunk buffer overflow");
            for (Vh = 0, xh = 0; Rh < vh && hh[Rh] >= 128;) Vh += (127 & hh[Rh++]) << xh, xh += 7;
            if (Rh >= vh) throw new Error("RLE buffer underrun");
            for (Vh += hh[Rh++] << xh, kh = 0; kh < Bh; ++kh) bh[Zh++] = Vh
          }
          return bh
        }
      },
      43708: (hh, bh) => {
        function Bh(hh) {
          var bh = 32;
          return (hh &= -hh) && bh--, 65535 & hh && (bh -= 16), 16711935 & hh && (bh -= 8), 252645135 & hh && (bh -= 4), 858993459 & hh && (bh -= 2), 1431655765 & hh && (bh -= 1), bh
        }
        bh.INT_BITS = 32, bh.INT_MAX = 2147483647, bh.INT_MIN = -1 << 31, bh.sign = function(hh) {
          return (hh > 0) - (hh < 0)
        }, bh.abs = function(hh) {
          var bh = hh >> 31;
          return (hh ^ bh) - bh
        }, bh.min = function(hh, bh) {
          return bh ^ (hh ^ bh) & -(hh < bh)
        }, bh.max = function(hh, bh) {
          return hh ^ (hh ^ bh) & -(hh < bh)
        }, bh.isPow2 = function(hh) {
          return !(hh & hh - 1) && !!hh
        }, bh.log2 = function(hh) {
          var bh, Bh;
          return bh = (hh > 65535) << 4, bh |= Bh = ((hh >>>= bh) > 255) << 3, bh |= Bh = ((hh >>>= Bh) > 15) << 2, (bh |= Bh = ((hh >>>= Bh) > 3) << 1) | (hh >>>= Bh) >> 1
        }, bh.log10 = function(hh) {
          return hh >= 1e9 ? 9 : hh >= 1e8 ? 8 : hh >= 1e7 ? 7 : hh >= 1e6 ? 6 : hh >= 1e5 ? 5 : hh >= 1e4 ? 4 : hh >= 1e3 ? 3 : hh >= 100 ? 2 : hh >= 10 ? 1 : 0
        }, bh.popCount = function(hh) {
          return 16843009 * ((hh = (858993459 & (hh -= hh >>> 1 & 1431655765)) + (hh >>> 2 & 858993459)) + (hh >>> 4) & 252645135) >>> 24
        }, bh.countTrailingZeros = Bh, bh.nextPow2 = function(hh) {
          return hh += 0 === hh, --hh, hh |= hh >>> 1, hh |= hh >>> 2, hh |= hh >>> 4, hh |= hh >>> 8, (hh |= hh >>> 16) + 1
        }, bh.prevPow2 = function(hh) {
          return hh |= hh >>> 1, hh |= hh >>> 2, hh |= hh >>> 4, hh |= hh >>> 8, (hh |= hh >>> 16) - (hh >>> 1)
        }, bh.parity = function(hh) {
          return hh ^= hh >>> 16, hh ^= hh >>> 8, hh ^= hh >>> 4, 27030 >>> (hh &= 15) & 1
        };
        var xh = new Array(256);
        ! function(hh) {
          for (var bh = 0; bh < 256; ++bh) {
            var Bh = bh,
              xh = bh,
              Vh = 7;
            for (Bh >>>= 1; Bh; Bh >>>= 1) xh <<= 1, xh |= 1 & Bh, --Vh;
            hh[bh] = xh << Vh & 255
          }
        }(xh), bh.reverse = function(hh) {
          return xh[255 & hh] << 24 | xh[hh >>> 8 & 255] << 16 | xh[hh >>> 16 & 255] << 8 | xh[hh >>> 24 & 255]
        }, bh.interleave2 = function(hh, bh) {
          return (hh = 1431655765 & ((hh = 858993459 & ((hh = 252645135 & ((hh = 16711935 & ((hh &= 65535) | hh << 8)) | hh << 4)) | hh << 2)) | hh << 1)) | (bh = 1431655765 & ((bh = 858993459 & ((bh = 252645135 & ((bh = 16711935 & ((bh &= 65535) | bh << 8)) | bh << 4)) | bh << 2)) | bh << 1)) << 1
        }, bh.deinterleave2 = function(hh, bh) {
          return (hh = 65535 & ((hh = 16711935 & ((hh = 252645135 & ((hh = 858993459 & ((hh = hh >>> bh & 1431655765) | hh >>> 1)) | hh >>> 2)) | hh >>> 4)) | hh >>> 16)) << 16 >> 16
        }, bh.interleave3 = function(hh, bh, Bh) {
          return hh = 1227133513 & ((hh = 3272356035 & ((hh = 251719695 & ((hh = 4278190335 & ((hh &= 1023) | hh << 16)) | hh << 8)) | hh << 4)) | hh << 2), (hh |= (bh = 1227133513 & ((bh = 3272356035 & ((bh = 251719695 & ((bh = 4278190335 & ((bh &= 1023) | bh << 16)) | bh << 8)) | bh << 4)) | bh << 2)) << 1) | (Bh = 1227133513 & ((Bh = 3272356035 & ((Bh = 251719695 & ((Bh = 4278190335 & ((Bh &= 1023) | Bh << 16)) | Bh << 8)) | Bh << 4)) | Bh << 2)) << 2
        }, bh.deinterleave3 = function(hh, bh) {
          return (hh = 1023 & ((hh = 4278190335 & ((hh = 251719695 & ((hh = 3272356035 & ((hh = hh >>> bh & 1227133513) | hh >>> 2)) | hh >>> 4)) | hh >>> 8)) | hh >>> 16)) << 22 >> 22
        }, bh.nextCombination = function(hh) {
          var bh = hh | hh - 1;
          return bh + 1 | (~bh & -~bh) - 1 >>> Bh(hh) + 1
        }
      },
      729: hh => {
        function bh(hh) {
          var bh = new Error("Cannot find module '" + hh + "'");
          throw bh.code = "MODULE_NOT_FOUND", bh
        }
        bh.keys = () => [], bh.resolve = bh, bh.id = 729, hh.exports = bh
      }
    },
    bh = {};

  function Bh(xh) {
    var Vh = bh[xh];
    if (void 0 !== Vh) return Vh.exports;
    var kh = bh[xh] = {
      exports: {}
    };
    return hh[xh](kh, kh.exports, Bh), kh.exports
  }
  Bh.m = hh, Bh.n = hh => {
    var bh = hh && hh.__esModule ? () => hh.default : () => hh;
    return Bh.d(bh, {
      a: bh
    }), bh
  }, Bh.d = (hh, bh) => {
    for (var xh in bh) Bh.o(bh, xh) && !Bh.o(hh, xh) && Object.defineProperty(hh, xh, {
      enumerable: !0,
      get: bh[xh]
    })
  }, Bh.f = {}, Bh.e = hh => Promise.all(Object.keys(Bh.f).reduce(((bh, xh) => (Bh.f[xh](hh, bh), bh)), [])), Bh.u = hh => "static/js/vzkonn." + (97 === hh ? "worldgenTables" : hh) + "." + {
    97: "4507afbc",
    101: "c3da3d7a",
    102: "e3702dc2",
    103: "2740f996",
    104: "fbff2b9c",
    105: "15eaffaa"
  } [hh] + ".chunk.js", Bh.miniCssF = hh => {}, Bh.o = (hh, bh) => Object.prototype.hasOwnProperty.call(hh, bh), Bh.r = hh => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(hh, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(hh, "__esModule", {
      value: !0
    })
  }, Bh.j = 98, Bh.p = "/", (() => {
    var hh = Bh.u,
      bh = Bh.e,
      xh = {},
      Vh = {};
    Bh.u = function(bh) {
      return hh(bh) + (xh.hasOwnProperty(bh) ? "?" + xh[bh] : "")
    }, Bh.e = function(kh) {
      return bh(kh).catch((function(bh) {
        var Oh = Vh.hasOwnProperty(kh) ? Vh[kh] : 4;
        if (Oh < 1) {
          var vh = hh(kh);
          if (bh.message = "Loading chunk " + kh + " failed after 4 retries.\n(" + vh + ")", bh.request = vh, xh[kh] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete Vh[kh]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === bh.code) {
            var Zh = Bh.miniCssF(kh);
            bh.message = bh.message.replace("Loading chunk", "Loading CSS chunk").replace(vh, Zh), bh.request = Zh, "function" === typeof reportError ? reportError(bh) : console.error(bh);
            var Rh = [];
            return Bh.f.j(kh, Rh), Promise.all(Rh)
          }
          throw bh
        }
        return new Promise((function(hh) {
          var bh = 4 - Oh + 1;
          setTimeout((function() {
            var bh = "cache-bust=" + Date.now();
            xh[kh] = bh, Vh[kh] = Oh - 1, hh(Bh.e(kh))
          }), function(hh) {
            return 500 * Math.pow(2, hh)
          }(bh))
        }))
      }))
    }
  })(), (() => {
    var hh = {
        98: 0
      },
      bh = bh => {
        var xh, Vh, kh = bh.ids,
          Oh = bh.modules,
          vh = bh.runtime,
          Zh = 0;
        for (xh in Oh) Bh.o(Oh, xh) && (Bh.m[xh] = Oh[xh]);
        for (vh && vh(Bh); Zh < kh.length; Zh++) Vh = kh[Zh], Bh.o(hh, Vh) && hh[Vh] && hh[Vh][0](), hh[kh[Zh]] = 0
      };
    Bh.f.j = (xh, Vh) => {
      var kh = Bh.o(hh, xh) ? hh[xh] : void 0;
      if (0 !== kh)
        if (kh) Vh.push(kh[1]);
        else {
          var Oh = import("../../" + Bh.u(xh)).then(bh, (bh => {
            throw 0 !== hh[xh] && (hh[xh] = void 0), bh
          }));
          Oh = Promise.race([Oh, new Promise((bh => kh = hh[xh] = [bh]))]);
          Vh.push(kh[1] = Oh)
        }
    }
  })();
  var xh = {};

  function Vh(hh, bh, Bh) {
    bh in hh || Object.defineProperty(hh, bh, {
      value: Bh,
      writable: !0,
      configurable: !0
    })
  }

  function kh(hh) {
    const bh = Math.trunc(hh) || 0,
      Bh = bh < 0 ? this.length + bh : bh;
    return Bh < 0 || Bh >= this.length ? void 0 : this[Bh]
  }

  function Oh(hh, bh) {
    for (let Bh = this.length - 1; Bh >= 0; Bh--)
      if (hh.call(bh, this[Bh], Bh, this)) return Bh;
    return -1
  }

  function vh(hh, bh) {
    const Bh = Oh.call(this, hh, bh);
    return -1 === Bh ? void 0 : this[Bh]
  }
  Bh.r(xh), Bh.d(xh, {
    EW: () => Wh,
    uW: () => Th,
    hT: () => Ab,
    th: () => Hh,
    default: () => Ub,
    initSync: () => rb,
    MB: () => th,
    bT: () => fh,
    xT: () => Xh,
    VT: () => Kh,
    kT: () => mh,
    OT: () => wh,
    vT: () => lh,
    ZT: () => Ch,
    RT: () => ih,
    nT: () => Yh,
    oT: () => Qh,
    WT: () => Lh,
    tT: () => ph,
    fT: () => dh,
    XT: () => Ih,
    KT: () => Jh,
    mT: () => Sh,
    wT: () => ah,
    lT: () => Nh,
    CT: () => gh,
    iT: () => Fh,
    QT: () => sh,
    pT: () => qh,
    dT: () => zh,
    JT: () => ch,
    aT: () => Dh,
    NT: () => jh,
    gT: () => eh,
    FT: () => Gh,
    sT: () => yh,
    qT: () => Ph,
    zT: () => rh,
    cT: () => Uh,
    DT: () => Ah,
    jT: () => Mh,
    eT: () => Eh,
    yT: () => uh,
    rT: () => hb,
    UT: () => bb,
    uT: () => Bb,
    hH: () => xb,
    bH: () => Vb,
    xH: () => kb,
    VH: () => Ob,
    kH: () => vb,
    OH: () => Zb,
    vH: () => Rb,
    ZH: () => nb,
    RH: () => ob,
    nH: () => Wb
  }), Vh(Object, "hasOwn", ((hh, bh) => Object.prototype.hasOwnProperty.call(hh, bh)));
  const Zh = Object.getPrototypeOf(Uint8Array.prototype);
  for (const Ax of [Array.prototype, Zh]) Vh(Ax, "at", kh), Vh(Ax, "findLast", vh), Vh(Ax, "findLastIndex", Oh);
  Vh(String.prototype, "at", kh), Vh(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var Rh = Bh(66803),
    nh = Bh.n(Rh);

  function oh(hh, bh, Bh) {
    const xh = function(hh) {
      return hh instanceof WebAssembly.RuntimeError ? /unreachable/i.test(hh.message) ? "unreachable" : /out of bounds/i.test(hh.message) ? "out_of_bounds" : "runtime_error" : (hh instanceof RangeError || hh instanceof Error && "InternalError" === hh.name) && /call stack|recursion/i.test(hh.message) ? "stack_overflow" : "js_error"
    }(hh);
    if ("unreachable" !== xh) return {
      kind: xh,
      panic: null,
      refusedBytes: 0
    };
    const Vh = bh(),
      kh = Bh();
    return {
      kind: xh,
      panic: kh > 0 ? null : Vh,
      refusedBytes: kh
    }
  }
  class Wh {
    __destroy_into_raw() {
      this.__wbg_generation !== Hb && fb("EW");
      const hh = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Xb.unregister(this), hh
    }
    free() {
      if (this.__wbg_generation !== Hb) return void(this.__wbg_ptr = 0);
      const hh = this.__destroy_into_raw();
      Gb.wlMA(hh, 0)
    }
    encode(hh) {
      this.__wbg_generation !== Hb && fb("EW");
      const bh = gb(hh, Gb.ugqI, Gb.j0YP),
        Bh = yb;
      Gb.BoGZ(this.__wbg_ptr, bh, Bh)
    }
    tH(hh) {
      this.__wbg_generation !== Hb && fb("EW");
      const bh = gb(hh, Gb.ugqI, Gb.j0YP),
        Bh = yb;
      Gb.fLOR(this.__wbg_ptr, bh, Bh)
    }
    fH() {
      this.__wbg_generation !== Hb && fb("EW");
      return Gb.W1Ot(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const hh = Gb.f6TD();
      return this.__wbg_ptr = hh, this.__wbg_generation = Hb, Xb.register(this, this.__wbg_ptr, this), this
    }
    XH() {
      this.__wbg_generation !== Hb && fb("EW");
      return Gb.AMPt(this.__wbg_ptr) >>> 0
    }
    mH() {
      this.__wbg_generation !== Hb && fb("EW");
      return Gb.vK4D(this.__wbg_ptr) >>> 0
    }
    HH() {
      this.__wbg_generation !== Hb && fb("EW");
      return Gb.g0vf(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (Wh.prototype[Symbol.dispose] = Wh.prototype.free);
  class Th {
    __destroy_into_raw() {
      this.__wbg_generation !== Hb && fb("uW");
      const hh = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Kb.unregister(this), hh
    }
    free() {
      if (this.__wbg_generation !== Hb) return void(this.__wbg_ptr = 0);
      const hh = this.__destroy_into_raw();
      Gb.DLwn(hh, 0)
    }
    init(hh) {
      this.__wbg_generation !== Hb && fb("uW");
      return Gb.U7yL(this.__wbg_ptr, hh) >>> 0
    }
    wH(hh) {
      this.__wbg_generation !== Hb && fb("uW");
      return Gb.TVim(this.__wbg_ptr, hh) >>> 0
    }
    constructor(hh) {
      const bh = Gb.Bo28(void 0 === (Bh = hh) || null === Bh ? Number.MAX_SAFE_INTEGER : hh >>> 0);
      var Bh;
      return this.__wbg_ptr = bh, this.__wbg_generation = Hb, Kb.register(this, this.__wbg_ptr, this), this
    }
    lH() {
      this.__wbg_generation !== Hb && fb("uW");
      return Gb.oI22(this.__wbg_ptr) >>> 0
    }
    iH() {
      this.__wbg_generation !== Hb && fb("uW");
      return Gb.docD(this.__wbg_ptr) >>> 0
    }
    run(hh) {
      this.__wbg_generation !== Hb && fb("uW");
      return Gb.mskr(this.__wbg_ptr, hh) >>> 0
    }
  }

  function Hh(hh, bh) {
    const Bh = gb(hh, Gb.ugqI, Gb.j0YP),
      xh = yb,
      Vh = Gb.cIX9(Bh, xh, bh);
    if (Vh[1]) throw sb(Vh[0])
  }

  function th() {
    Gb.KDRb()
  }

  function fh() {
    return Gb.wkgk() >>> 0
  }

  function Xh(hh) {
    return 0 !== Gb.SwZZ(hh)
  }

  function Kh(hh) {
    return 0 !== Gb.tL7U(hh)
  }

  function mh(hh) {
    Gb.bZrX(hh)
  }

  function wh() {
    return Gb.UcVJ() >>> 0
  }

  function lh() {
    return Gb.vl4I() >>> 0
  }

  function Ch() {
    return 0 !== Gb.xsbn()
  }

  function ih() {
    return Gb.Q8sg() >>> 0
  }

  function Yh() {
    let hh, bh;
    try {
      const Bh = Gb.rzt0();
      return hh = Bh[0], bh = Bh[1], ib(Bh[0], Bh[1])
    } finally {
      Gb.yNDZ(hh, bh, 1)
    }
  }

  function Qh(hh) {
    Gb.gN4M(mb(hh))
  }

  function Lh(hh) {
    const bh = Sb(hh, Gb.ugqI),
      Bh = yb;
    return Gb.r62p(bh, Bh) >>> 0
  }

  function ph(hh, bh, Bh) {
    return Gb.Eiuw(hh, bh, Bh) >>> 0
  }

  function dh() {
    return Gb.OwzP() >>> 0
  }

  function Ih(hh, bh, Bh, xh, Vh) {
    return Gb.g04b(hh, bh, Bh, xh, Vh) >>> 0
  }

  function Jh() {
    return Gb.Vsgd() >>> 0
  }

  function Sh() {
    return Gb.R86i() >>> 0
  }

  function ah(hh, bh, Bh, xh, Vh) {
    const kh = ab(Vh, Gb.ugqI),
      Oh = yb;
    return Gb.oGgB(hh, bh, Bh, xh, kh, Oh) >>> 0
  }

  function Nh(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
    return Gb.rnDM(hh, bh, Bh, xh, Vh, kh, Oh, vh) >>> 0
  }

  function gh() {
    return Gb.imJL() >>> 0
  }

  function Fh() {
    return Gb.be8k() >>> 0
  }

  function sh(hh, bh) {
    const Bh = Nb(hh, Gb.ugqI),
      xh = yb,
      Vh = Sb(bh, Gb.ugqI),
      kh = yb;
    return Gb.KcYJ(Bh, xh, Vh, kh) >>> 0
  }

  function qh() {
    return Gb.RH2k() >>> 0
  }

  function zh(hh, bh, Bh, xh, Vh, kh) {
    return Gb.uXMU(hh, bh, Bh, xh, Vh, kh) >>> 0
  }

  function ch(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh, Kh, mh, wh) {
    const lh = Sb(xh, Gb.ugqI),
      Ch = yb,
      ih = Sb(Vh, Gb.ugqI),
      Yh = yb,
      Qh = Sb(kh, Gb.ugqI),
      Lh = yb,
      ph = Sb(Oh, Gb.ugqI),
      dh = yb,
      Ih = ab(vh, Gb.ugqI),
      Jh = yb,
      Sh = Nb(Zh, Gb.ugqI),
      ah = yb,
      Nh = ab(Rh, Gb.ugqI),
      gh = yb,
      Fh = ab(nh, Gb.ugqI),
      sh = yb,
      qh = ab(oh, Gb.ugqI),
      zh = yb,
      ch = ab(Wh, Gb.ugqI),
      Dh = yb,
      jh = ab(Th, Gb.ugqI),
      eh = yb,
      Gh = ab(th, Gb.ugqI),
      yh = yb;
    return Gb.yUTx(hh, bh, Bh, lh, Ch, ih, Yh, Qh, Lh, ph, dh, Ih, Jh, Sh, ah, Nh, gh, Fh, sh, qh, zh, ch, Dh, jh, eh, Hh, Gh, yh, fh, Xh, Kh, mh, wh) >>> 0
  }

  function Dh(hh, bh, Bh) {
    const xh = Sb(bh, Gb.ugqI),
      Vh = yb,
      kh = Sb(Bh, Gb.ugqI),
      Oh = yb;
    return Gb.PB1q(hh, xh, Vh, kh, Oh)
  }

  function jh() {
    return Gb.eFNp() >>> 0
  }

  function eh(hh, bh, Bh, xh, Vh) {
    const kh = function(hh, bh) {
        const Bh = bh(1 * hh.length, 1) >>> 0;
        return pb().set(hh, Bh / 1), yb = hh.length, Bh
      }(xh, Gb.ugqI),
      Oh = yb,
      vh = ab(Vh, Gb.ugqI),
      Zh = yb;
    return Gb.z6YP(hh, bh, Bh, kh, Oh, vh, Zh)
  }

  function Gh(hh, bh, Bh, xh, Vh) {
    const kh = ab(hh, Gb.ugqI),
      Oh = yb,
      vh = ab(bh, Gb.ugqI),
      Zh = yb,
      Rh = ab(Bh, Gb.ugqI),
      nh = yb,
      oh = ab(xh, Gb.ugqI),
      Wh = yb,
      Th = ab(Vh, Gb.ugqI),
      Hh = yb;
    Gb.w0gG(kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh)
  }

  function yh(hh, bh, Bh, xh) {
    Gb.Evbr(hh, bh, Bh, xh)
  }

  function Ph(hh, bh) {
    const Bh = Nb(hh, Gb.ugqI),
      xh = yb,
      Vh = Sb(bh, Gb.ugqI),
      kh = yb;
    return Gb.bHji(Bh, xh, Vh, kh) >>> 0
  }

  function rh(hh, bh, Bh, xh, Vh) {
    return Gb.qLaA(hh, bh, Bh, xh, Vh) >>> 0
  }

  function Uh() {
    return Gb.wfsf() >>> 0
  }

  function Ah(hh, bh, Bh, xh) {
    const Vh = Sb(hh, Gb.ugqI),
      kh = yb,
      Oh = ab(bh, Gb.ugqI),
      vh = yb,
      Zh = Nb(Bh, Gb.ugqI),
      Rh = yb,
      nh = Nb(xh, Gb.ugqI),
      oh = yb;
    return Gb.kIca(Vh, kh, Oh, vh, Zh, Rh, nh, oh) >>> 0
  }

  function Mh(hh, bh, Bh, xh, Vh, kh, Oh) {
    const vh = Sb(hh, Gb.ugqI),
      Zh = yb,
      Rh = ab(bh, Gb.ugqI),
      nh = yb,
      oh = Nb(Bh, Gb.ugqI),
      Wh = yb,
      Th = Nb(xh, Gb.ugqI),
      Hh = yb,
      th = Nb(Vh, Gb.ugqI),
      fh = yb;
    return Gb.JcYw(vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, kh, Oh) >>> 0
  }

  function Eh(hh, bh, Bh) {
    return Gb.dmPR(hh, bh, Bh)
  }

  function uh() {
    Gb.MBOB()
  }

  function hb(hh, bh, Bh, xh, Vh) {
    const kh = Sb(hh, Gb.ugqI),
      Oh = yb,
      vh = Gb.wDW1(kh, Oh, bh, Bh, xh, Vh);
    let Zh;
    return 0 !== vh[0] && (Zh = wb(vh[0], vh[1]).slice(), Gb.yNDZ(vh[0], 8 * vh[1], 8)), Zh
  }

  function bb(hh, bh, Bh, xh, Vh, kh, Oh) {
    try {
      const vh = Sb(hh, Gb.ugqI),
        Zh = yb,
        Rh = Gb.FGxJ(vh, Zh, bh, Bh, xh, Vh, kh, function(hh) {
          if (1 == Fb) throw new Error("out of js stack");
          return Ib[--Fb] = hh, Fb
        }(Oh));
      let nh;
      return 0 !== Rh[0] && (nh = wb(Rh[0], Rh[1]).slice(), Gb.yNDZ(Rh[0], 8 * Rh[1], 8)), nh
    } finally {
      Ib[Fb++] = void 0
    }
  }

  function Bb(hh, bh, Bh, xh, Vh, kh, Oh) {
    const vh = Nb(hh, Gb.ugqI),
      Zh = yb,
      Rh = Sb(bh, Gb.ugqI),
      nh = yb,
      oh = Nb(xh, Gb.ugqI),
      Wh = yb,
      Th = Sb(Vh, Gb.ugqI),
      Hh = yb,
      th = Nb(kh, Gb.ugqI),
      fh = yb,
      Xh = Sb(Oh, Gb.ugqI),
      Kh = yb;
    return Gb.mkug(vh, Zh, Rh, nh, Bh, oh, Wh, Th, Hh, th, fh, Xh, Kh) >>> 0
  }

  function xb() {
    return Gb.WXHQ() >>> 0
  }

  function Vb() {
    return Gb.BIUD() >>> 0
  }

  function kb(hh, bh, Bh, xh, Vh, kh) {
    return Gb.w1z5(hh, bh, Bh, xh, Vh, kh) >>> 0
  }

  function Ob(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
    return Gb.rAWA(hh, bh, Bh, xh, Vh, kh, Oh, vh) >>> 0
  }

  function vb() {
    return Gb.YlfX() >>> 0
  }

  function Zb() {
    return Gb.BLFe() >>> 0
  }

  function Rb() {
    return Gb.YMbL() >>> 0
  }

  function nb() {
    return Gb.eY7Z() >>> 0
  }

  function ob(hh, bh, Bh, xh) {
    return Gb.FvBZ(hh, bh, Bh, xh) >>> 0
  }

  function Wb() {
    return Gb.nZht() >>> 0
  }

  function Tb() {
    return {
      __proto__: null,
      g7G6: {
        __proto__: null,
        gSFR: function(hh, bh) {
          return mb(Error(ib(hh, bh)))
        },
        DKN5: function(hh, bh) {
          throw new Error(ib(hh, bh))
        },
        a50M: function(hh, bh, Bh, xh) {
          return db(hh).call(db(bh), Bh, xh)
        },
        lPbp: function(hh) {
          db(hh).call()
        },
        TtKu: function(hh, bh) {
          console.error(ib(hh, bh))
        },
        vYzE: function(hh) {
          sb(hh)
        }
      }
    }
  }
  Symbol.dispose && (Th.prototype[Symbol.dispose] = Th.prototype.free);
  let Hb = 0;

  function tb(hh) {
    if ("undefined" === typeof FinalizationRegistry) return {
      register: () => {},
      unregister: () => {}
    };
    const bh = Hb;
    return new FinalizationRegistry((Bh => {
      bh === Hb && void 0 !== Gb && hh(Bh)
    }))
  }

  function fb(hh) {
    throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${hh} was used after its instance was recycled (__wbg_reset)`)
  }
  let Xb = tb((hh => Gb.wlMA(hh, 1))),
    Kb = tb((hh => Gb.DLwn(hh, 1)));

  function mb(hh) {
    Jb === Ib.length && Ib.push(Ib.length + 1);
    const bh = Jb;
    return Jb = Ib[bh], Ib[bh] = hh, bh
  }

  function wb(hh, bh) {
    return hh >>>= 0, Cb().subarray(hh / 8, hh / 8 + bh)
  }
  let lb = null;

  function Cb() {
    return null !== lb && 0 !== lb.byteLength || (lb = new Float64Array(Gb.memory.buffer)), lb
  }

  function ib(hh, bh) {
    return function(hh, bh) {
      cb += bh, cb >= zb && (qb = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), qb.decode(), cb = bh);
      return qb.decode(pb().subarray(hh, hh + bh))
    }(hh >>> 0, bh)
  }
  let Yb = null;
  let Qb = null;
  let Lb = null;

  function pb() {
    return null !== Lb && 0 !== Lb.byteLength || (Lb = new Uint8Array(Gb.memory.buffer)), Lb
  }

  function db(hh) {
    return Ib[hh]
  }
  let Ib = new Array(1024).fill(void 0);
  Ib.push(void 0, null, !0, !1);
  let Jb = Ib.length;

  function Sb(hh, bh) {
    const Bh = bh(2 * hh.length, 2) >>> 0;
    return (null !== Yb && 0 !== Yb.byteLength || (Yb = new Uint16Array(Gb.memory.buffer)), Yb).set(hh, Bh / 2), yb = hh.length, Bh
  }

  function ab(hh, bh) {
    const Bh = bh(4 * hh.length, 4) >>> 0;
    return (null !== Qb && 0 !== Qb.byteLength || (Qb = new Uint32Array(Gb.memory.buffer)), Qb).set(hh, Bh / 4), yb = hh.length, Bh
  }

  function Nb(hh, bh) {
    const Bh = bh(8 * hh.length, 8) >>> 0;
    return Cb().set(hh, Bh / 8), yb = hh.length, Bh
  }

  function gb(hh, bh, Bh) {
    if (void 0 === Bh) {
      const Bh = Db.encode(hh),
        xh = bh(Bh.length, 1) >>> 0;
      return pb().subarray(xh, xh + Bh.length).set(Bh), yb = Bh.length, xh
    }
    let xh = hh.length,
      Vh = bh(xh, 1) >>> 0;
    const kh = pb();
    let Oh = 0;
    for (; Oh < xh; Oh++) {
      const bh = hh.charCodeAt(Oh);
      if (bh > 127) break;
      kh[Vh + Oh] = bh
    }
    if (Oh !== xh) {
      0 !== Oh && (hh = hh.slice(Oh)), Vh = Bh(Vh, xh, xh = Oh + 3 * hh.length, 1) >>> 0;
      const bh = pb().subarray(Vh + Oh, Vh + xh);
      Oh += Db.encodeInto(hh, bh).written, Vh = Bh(Vh, xh, Oh, 1) >>> 0
    }
    return yb = Oh, Vh
  }
  let Fb = 1024;

  function sb(hh) {
    const bh = db(hh);
    return function(hh) {
      hh < 1028 || (Ib[hh] = Jb, Jb = hh)
    }(hh), bh
  }
  let qb = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  qb.decode();
  const zb = 2146435072;
  let cb = 0;
  const Db = new TextEncoder;
  "encodeInto" in Db || (Db.encodeInto = function(hh, bh) {
    const Bh = Db.encode(hh);
    return bh.set(Bh), {
      read: hh.length,
      written: Bh.length
    }
  });
  let jb, eb, Gb, yb = 0;

  function Pb(hh, bh) {
    return eb = hh, Gb = hh.exports, jb = bh, lb = null, Yb = null, Qb = null, Lb = null, Gb.dScf(), Gb
  }

  function rb(hh) {
    if (void 0 !== Gb) return Gb;
    void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
      module: hh
    } = hh) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const bh = Tb();
    hh instanceof WebAssembly.Module || (hh = new WebAssembly.Module(hh));
    return Pb(new WebAssembly.Instance(hh, bh), hh)
  }
  async function Ub(hh) {
    if (void 0 !== Gb) return Gb;
    void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
      module_or_path: hh
    } = hh) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const bh = Tb();
    ("string" === typeof hh || "function" === typeof Request && hh instanceof Request || "function" === typeof URL && hh instanceof URL) && (hh = fetch(hh));
    const {
      instance: Bh,
      module: xh
    } = await async function(hh, bh) {
      if ("function" === typeof Response && hh instanceof Response) {
        if (!hh.ok) throw new Error(`failed to fetch Wasm: ${hh.status} ${hh.statusText} fetching '${hh.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(hh, bh)
        } catch (Bh) {
          if (! function(hh) {
              switch (hh) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(hh.type) || "application/wasm" === hh.headers.get("Content-Type")) throw Bh;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Bh)
        }
        const xh = await hh.arrayBuffer();
        return await WebAssembly.instantiate(xh, bh)
      } {
        const Bh = await WebAssembly.instantiate(hh, bh);
        return Bh instanceof WebAssembly.Instance ? {
          instance: Bh,
          module: hh
        } : Bh
      }
    }(await hh, bh);
    return Pb(Bh, xh)
  }

  function Ab() {
    Gb = void 0, eb = void 0, lb = null, Yb = null, Qb = null, Lb = null, Ib = new Array(1024).fill(void 0), Ib.push(void 0, null, !0, !1), Jb = Ib.length, Hb++, Xb = tb((hh => Gb.wlMA(hh, 1))), Kb = tb((hh => Gb.DLwn(hh, 1)))
  }
  class Mb extends Error {
    retryable;
    constructor(hh, bh, Bh) {
      super(hh, Bh), this.retryable = bh
    }
  }
  class Eb extends Mb {
    linkAlive;
    constructor(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(hh, bh), this.linkAlive = Bh
    }
  }
  class ub extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((hh, bh) => bh.toString(16).padStart(2, "0"))), new Set;
  let hB = "unloaded",
    bB = null,
    BB = null,
    xB = !1,
    VB = null,
    kB = null;
  const OB = new Set;
  new Set;
  let vB = null,
    ZB = null,
    RB = null,
    nB = !1,
    oB = 0;

  function WB() {
    return "ready" === hB
  }

  function TB() {
    return hB
  }

  function HB() {
    return null === bB ? "not failed" : `${bB}: ${(hh=BB)instanceof Error?`${hh.name}: ${hh.message}`:String(hh)}`;
    var hh
  }

  function tB() {
    if (!WB()) throw new Error(`Bloxd wasm is not ready (${TB()}): check isBloxdWasmReady() first`);
    return vB
  }

  function fB() {
    return RB
  }

  function XB() {
    if (!kB || 0 === oB) return 0;
    const hh = new Uint32Array(kB.buffer, oB, 1),
      bh = hh[0] ?? 0;
    return hh[0] = 0, bh
  }

  function KB() {
    if (!kB) throw new Error("Bloxd wasm has not been instantiated");
    return kB
  }

  function mB(hh, bh) {
    let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (wB()) {
      let Vh;
      try {
        Vh = hh()
      } catch (xh) {
        return CB(xh, function(hh) {
          return hh instanceof ub ? "integrity" : hh instanceof Eb ? "timeout" : hh instanceof Mb ? "fetch" : "compile"
        }(xh)), !1
      }
      try {
        lB(Bh, bh, Vh, bh.initSync({
          module: Vh
        }))
      } catch (xh) {
        CB(xh, "instantiate")
      }
    }
    return WB()
  }

  function wB() {
    return "unloaded" === hB && (hB = "loading", !0)
  }

  function lB(hh, bh, Bh, xh) {
    ZB = hh, vB = bh, VB = Bh, kB = xh.memory;
    const {
      RT: Vh
    } = bh;
    oB = "function" === typeof Vh ? Vh() : 0, hB = "ready",
      function() {
        if (nB) return;
        nB = !0;
        const hh = console.error;
        console.error = function() {
          for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
          const [Vh] = Bh;
          "string" === typeof Vh && Vh.startsWith("panicked at") && (RB = Vh, XB()), hh.apply(console, Bh)
        }
      }()
  }

  function CB(hh, bh) {
    hB = "failed", bB = bh, BB = hh, xB = !1, console.error(`Bloxd wasm failed (${bh}):`, hh);
    const Bh = [...OB];
    OB.clear();
    for (const xh of Bh) iB(xh)
  }

  function iB(hh) {
    try {
      hh()
    } catch (bh) {
      console.error("A Bloxd wasm failure listener threw:", bh)
    }
  }

  function YB() {
    return function(hh, bh) {
      if (!WB()) throw new Error(`Bloxd wasm is not ready (${TB()}): check isBloxdWasmReady() first`);
      if (vB !== hh) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${bh}`)
    }(xh, "the workers' module's exports"), xh
  }
  const QB = ["none", "idle", "now"];

  function LB() {
    const hh = () => tB();
    return {
      memoryBytes: () => KB().buffer.byteLength,
      reserveUpFront: bh => hh().VT(bh),
      reserveAhead: bh => hh().xT(bh),
      setCeiling: bh => {
        hh().kT(bh)
      },
      lowWater: () => QB[hh().bT()] ?? "none",
      stats: () => function(hh) {
        const bh = new Uint32Array(KB().buffer, hh, 17),
          Bh = hh => bh[hh] ?? 0,
          xh = hh => ({
            upFront: Bh(hh),
            ahead: Bh(hh + 1),
            onDemandInFrame: Bh(hh + 2),
            onDemand: Bh(hh + 3)
          });
        return {
          memoryBytes: Bh(0),
          initialBytes: Bh(1),
          liveBytes: Bh(2),
          peakLiveBytes: Bh(3),
          headroomBytes: Bh(4),
          unusedBytes: Bh(5),
          ceilingBytes: Bh(6),
          reservesRefused: Bh(7),
          grows: xh(8),
          grownBytes: xh(12),
          allocationsRefused: Bh(16)
        }
      }(hh().OT()),
      takeBallast: () => hh().vT(),
      takePressure: () => hh().ZT()
    }
  }

  function pB(hh, bh, Bh) {
    return new hh(KB().buffer, bh, Bh)
  }
  class dB {
    type;
    ptr;
    length;
    currentView;
    constructor(hh, bh, Bh) {
      this.type = hh, this.ptr = bh, this.length = Bh, this.currentView = pB(hh, bh, Bh)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = pB(this.type, this.ptr, this.length)), this.currentView
    }
  }
  var IB = Bh(66857),
    JB = Bh(419);
  const SB = {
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
    aB = new Set(["plains", "meadowPlains", "snowyPlains", "tallGrassPlains", "desert", "manyCactusDesert", "oasis", "redDesert"]);
  var NB = function(hh) {
    return hh[hh.Other = 0] = "Other", hh[hh.Forest = 1] = "Forest", hh[hh.Open = 2] = "Open", hh
  }(NB || {});

  function gB(hh) {
    return (0, JB.G)(hh) ? NB.Forest : aB.has(hh.key) ? NB.Open : NB.Other
  }
  const FB = Math.ceil((SB.searchRadius + SB.surroundingsRadius) / SB.sampleStep),
    sB = 2 * FB + 1;

  function qB(hh) {
    const bh = Math.floor(hh / SB.sampleStep),
      Bh = [];
    for (let xh = -bh; xh <= bh; xh++)
      for (let Vh = -bh; Vh <= bh; Vh++) {
        const bh = Math.hypot(xh, Vh) * SB.sampleStep;
        bh <= hh && Bh.push({
          i: xh,
          k: Vh,
          cv: bh
        })
      }
    return Bh.sort(((hh, bh) => hh.cv - bh.cv))
  }

  function zB(hh) {
    return Int32Array.from(hh, (hh => {
      let {
        i: bh,
        k: Bh
      } = hh;
      return bh * sB + Bh
    }))
  }
  let cB = null;

  function DB() {
    return cB ??= function() {
      const hh = qB(SB.maxForestDist);
      return {
        search: qB(SB.searchRadius),
        surroundings: zB(qB(SB.surroundingsRadius)),
        build: zB(qB(SB.buildRadius)),
        nearForest: zB(hh),
        firstFarEnough: hh.findIndex((hh => {
          let {
            cv: bh
          } = hh;
          return bh >= SB.minForestDist
        }))
      }
    }(), cB
  }
  class jB {
    constructor(hh, bh, Bh) {
      this.biomeAt = hh, this.pointX = bh, this.pointZ = Bh, this.lands = new Uint8Array(sB * sB).fill(255), this.offsets = DB()
    }
    isOpenBesideForest(hh, bh) {
      const Bh = eB(hh, bh);
      if (this.landAt(Bh) !== NB.Open) return !1;
      const {
        nearForest: xh,
        firstFarEnough: Vh
      } = this.offsets;
      for (let kh = 0; kh < xh.length; kh++)
        if (this.landAt(Bh + xh[kh]) === NB.Forest) return kh >= Vh;
      return !1
    }* hasEnoughOfBothSteps(hh, bh) {
      const Bh = eB(hh, bh),
        {
          surroundings: xh
        } = this.offsets;
      let Vh = 0,
        kh = 0;
      for (let Oh = 0; Oh < xh.length; Oh++) {
        Oh % 64 === 0 && (yield);
        const hh = this.landAt(Bh + xh[Oh]);
        hh === NB.Forest ? Vh++ : hh === NB.Open && kh++
      }
      return Vh / xh.length >= SB.minForestShare && kh / xh.length >= SB.minOpenShare
    }* hasRoomToBuildSteps(hh, bh, Bh) {
      const xh = eB(hh, bh),
        {
          build: Vh
        } = this.offsets;
      let kh = 0;
      for (let Oh = 0; Oh < Vh.length; Oh++) this.landAt(xh + Vh[Oh]) === NB.Open && (yield, Bh(this.worldX(xh + Vh[Oh]), this.worldZ(xh + Vh[Oh])) && kh++);
      return kh / Vh.length >= SB.minBuildShare
    }
    landAt(hh) {
      return 255 === this.lands[hh] && (this.lands[hh] = gB(this.biomeAt(this.worldX(hh), this.worldZ(hh)))), this.lands[hh]
    }
    worldX(hh) {
      return this.pointX + (Math.floor(hh / sB) - FB) * SB.sampleStep
    }
    worldZ(hh) {
      return this.pointZ + (hh % sB - FB) * SB.sampleStep
    }
  }

  function eB(hh, bh) {
    return (hh + FB) * sB + bh + FB
  }

  function* GB(hh, bh, Bh) {
    if (!(yield* function*(hh, bh, Bh) {
        const xh = SB.searchRadius + SB.surroundingsRadius;
        let Vh = !1,
          kh = !1;
        for (let Oh = -xh; Oh <= xh; Oh += 30) {
          yield;
          for (let vh = -xh; vh <= xh; vh += 30) {
            const xh = gB(hh(bh + Oh, Bh + vh));
            if (Vh ||= xh === NB.Forest, kh ||= xh === NB.Open, Vh && kh) return !0
          }
        }
        return !1
      }(hh, bh, Bh))) return null;
    const xh = new jB(hh, bh, Bh);
    return yield* function*(hh, bh) {
      const {
        sampleStep: Bh,
        groundCheckSpacing: xh,
        maxGroundChecks: Vh
      } = SB, {
        search: kh
      } = DB(), Oh = [];
      for (let vh = 0; vh < kh.length; vh++) {
        vh % 8 === 0 && (yield);
        const Zh = kh[vh];
        if (hh.isOpenBesideForest(Zh.i, Zh.k) && (yield* hh.hasEnoughOfBothSteps(Zh.i, Zh.k)) && !Oh.some((hh => {
            let {
              i: bh,
              k: Vh
            } = hh;
            return Math.hypot(Zh.i - bh, Zh.k - Vh) * Bh < xh
          }))) {
          if (yield* bh(Zh.i, Zh.k)) return [hh.pointX + Zh.i * Bh, hh.pointZ + Zh.k * Bh];
          if (Oh.push(Zh), Oh.length >= Vh) return null
        }
      }
      return null
    }(xh, ((hh, bh) => xh.hasRoomToBuildSteps(hh, bh, (() => !0))))
  }
  var yB = function(hh) {
    return hh[hh.Water = 1] = "Water", hh[hh.CaveOpening = 2] = "CaveOpening", hh[hh.Occupied = 4] = "Occupied", hh
  }(yB || {});
  class PB {
    constructor(hh, bh, xh, Vh, kh, Oh, vh, Zh, Rh) {
      var nh, oh, Wh;
      let Th = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        bB: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        bB: Hh
      } = Th, th = null !== (nh = null === vh || void 0 === vh ? void 0 : vh.ub) && void 0 !== nh ? nh : null, {
        WorldGenerator: fh
      } = Bh(66975), Xh = function(hh, bh, Bh) {
        if (null === hh) return null;
        for (const vh of hh.Eb) uB(vh, Bh);
        const xh = hh.terrain;
        if (null === xh) return {
          Eb: hh.Eb,
          buildBiomes: null
        };
        const Vh = Object.hasOwn(bh, xh.name) ? bh[xh.name] : void 0;
        if (void 0 === Vh) {
          const hh = Object.keys(bh);
          throw new Error(`Custom world-gen terrain "${xh.name}" is not in this generator's catalogue (${hh.length>0?hh.join(", "):"empty"})`)
        }
        const kh = Vh(),
          Oh = function(hh, bh) {
            if (!bh.parseOptions) {
              if (null !== hh.Mb) throw new Error(`Custom world-gen terrain "${hh.name}" takes no options`);
              return null
            }
            let Bh = null;
            if (null !== hh.Mb) try {
              Bh = JSON.parse(hh.Mb)
            } catch (xh) {
              throw new Error(`Custom world-gen terrain "${hh.name}" has invalid optionsJson: ${String(xh)}`, {
                cause: xh
              })
            }
            return bh.parseOptions(Bh)
          }(xh, kh);
        return {
          Eb: hh.Eb,
          buildBiomes: hh => kh.buildBiomes(hh, Oh)
        }
      }(null !== (oh = null === vh || void 0 === vh ? void 0 : vh.rb) && void 0 !== oh ? oh : null, Zh, bh);
      this.defaultGenerator = new fh(hh, bh, xh, Vh, kh, Oh, null, Xh, Rh, Hh, th);
      const Kh = null !== (Wh = null === vh || void 0 === vh ? void 0 : vh.layers) && void 0 !== Wh ? Wh : [];
      ! function(hh, bh) {
        for (const xh of hh) rB(xh, bh);
        const Bh = [...hh].sort(((hh, bh) => hh.tb - bh.tb));
        for (let xh = 1; xh < Bh.length; xh++)
          if (Bh[xh].tb < Bh[xh - 1].fb) throw new Error(`Custom world-gen layers overlap: [${Bh[xh-1].tb}, ${Bh[xh-1].fb}) and [${Bh[xh].tb}, ${Bh[xh].fb})`)
      }(Kh, bh), this.layerEntries = Kh.map((Bh => ({
        layer: Bh,
        generator: new fh(hh, bh, xh, Vh, kh, Oh, Bh, null, Rh, Hh, th)
      })))
    }
    getChunk(hh, bh, Bh, xh) {
      for (const {
          layer: Vh,
          generator: kh
        }
        of this.layerEntries)
        if (Bh >= Vh.tb && Bh < Vh.fb) return kh.getChunk(hh, bh, Bh - Vh.Xb, xh);
      return this.defaultGenerator.getChunk(hh, bh, Bh, xh)
    }
    setCaveFreeStarts(hh) {
      this.defaultGenerator.setCaveFreeStarts(hh);
      for (const {
          generator: bh
        }
        of this.layerEntries) bh.setCaveFreeStarts(hh)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(hh, bh, Bh, xh, Vh) {
      return this.defaultGenerator.getPrefabLootChests(hh, bh, Bh, xh, Vh)
    }
    getGroundColumn(hh, bh) {
      return this.defaultGenerator.getGroundColumn(hh, bh)
    }
    getGroundColumns(hh, bh) {
      return function(hh) {
        const bh = new Int16Array(JB.z * JB.z * 2);
        let Bh = 0;
        for (let xh = 0; xh < JB.z; xh++)
          for (let Vh = 0; Vh < JB.z; Vh++) {
            const {
              Xb: kh,
              hasWater: Oh,
              hasCaveOpening: vh,
              isOccupied: Zh
            } = hh(xh, Vh);
            bh[Bh++] = kh, bh[Bh++] = (Oh ? yB.Water : 0) | (vh ? yB.CaveOpening : 0) | (Zh ? yB.Occupied : 0)
          }
        return bh
      }(((Bh, xh) => this.getGroundColumn(hh + Bh, bh + xh)))
    }
    getBiomeForestEdge(hh, bh) {
      const Bh = GB(((hh, bh) => this.getBiomeSelector().getBiome(hh, bh).biome), hh, bh);
      for (;;) {
        const hh = Bh.next();
        if (!0 === hh.done) return hh.value
      }
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(hh, bh) {
      return this.defaultGenerator.getOresForChunkColumn(hh, bh)
    }
  }

  function rB(hh, bh) {
    if (hh.tb >= hh.fb) throw new Error(`Custom world-gen layer has minY (${hh.tb}) >= maxY (${hh.fb})`);
    if (hh.tb % JB.z !== 0 || hh.fb % JB.z !== 0 || hh.Xb % JB.z !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${JB.z}); got minY=${hh.tb}, maxY=${hh.fb}, groundY=${hh.Xb}`);
    if (function(hh, bh) {
        if (void 0 === (0, JB.E)(hh.lb, bh)) throw new Error(`Custom world-gen caves lavaPitBlock "${hh.lb}" not found in blockMetadata`);
        if (hh.Cb)
          for (const Bh of hh.Cb) UB(Bh, bh)
      }(hh.mb, bh), 0 === hh.sb.length) throw new Error("Custom world-gen layer must have at least one biome");
    let Bh = 0;
    for (const xh of hh.sb) EB(xh, bh), Bh += xh.frequency;
    if (Bh <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const xh of hh.eb) uB(xh, bh)
  }

  function UB(hh, bh) {
    const {
      blockName: Bh,
      Yb: xh,
      Qb: Vh,
      Lb: kh
    } = hh;
    if (void 0 === (0, JB.E)(Bh, bh)) throw new Error(`Custom world-gen cave decoration blockName "${Bh}" not found in blockMetadata`);
    if (!xh && !Vh && !kh) throw new Error(`Custom world-gen cave decoration "${Bh}" must allow at least one of floor/walls/ceiling anchoring`);
    if (Vh)
      for (const Oh of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) AB(Bh, Oh, bh);
    if (kh && AB(Bh, "meta|rot1|top", bh), MB(hh.pb, Bh, "pb"), MB(hh.Ib, Bh, "Ib"), !Number.isInteger(hh.Jb) || hh.Jb < 0) throw new Error(`Custom world-gen cave decoration "${Bh}" minPlacements must be a non-negative integer, got ${hh.Jb}`);
    if (!(0, JB.K)(hh.Sb) && (MB(hh.Sb.Nb, Bh, "depthRamp.deepClusterChance"), hh.Sb.gb <= hh.Sb.Fb)) throw new Error(`Custom world-gen cave decoration "${Bh}" deepY must be strictly smaller than shallowY, but ${hh.Sb.gb} <= ${hh.Sb.Fb} `)
  }

  function AB(hh, bh, Bh) {
    const xh = `${hh}|${bh}`;
    if (void 0 === (0, JB.E)(xh, Bh)) throw new Error(`Custom world-gen cave decoration "${hh}" is missing directional variant "${xh}" required for wall/ceiling anchoring`)
  }

  function MB(hh, bh, Bh) {
    if (hh < 0 || hh > 1) throw new Error(`Custom world-gen cave decoration "${bh}" ${Bh} must be in [0, 1], got ${hh}`)
  }

  function EB(hh, bh) {
    if (hh.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${hh.frequency}`);
    if (void 0 === (0, JB.E)(hh.zb, bh)) throw new Error(`Custom world-gen biome topsoilBlock "${hh.zb}" not found in blockMetadata`);
    if (void 0 === (0, JB.E)(hh.cb, bh)) throw new Error(`Custom world-gen biome lowsoilBlock "${hh.cb}" not found in blockMetadata`);
    if (0 === hh.Db.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const Bh of hh.Db) {
      if (Bh.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Bh.frequency}`);
      if (void 0 === (0, JB.E)(Bh.blockName, bh)) throw new Error(`Custom world-gen biome stoneType blockName "${Bh.blockName}" not found in blockMetadata`)
    }
  }

  function uB(hh, bh) {
    if (void 0 === (0, JB.E)(hh.blockName, bh)) throw new Error(`Custom world-gen ore blockName "${hh.blockName}" not found in blockMetadata`);
    if (hh.radius < 0) throw new Error(`Custom world-gen ore "${hh.blockName}" radius must be >= 0, got ${hh.radius}`);
    if (hh.yb <= 0) throw new Error(`Custom world-gen ore "${hh.blockName}" minDistBetweenDeposits must be > 0, got ${hh.yb}`);
    if (hh.tb > hh.fb) throw new Error(`Custom world-gen ore "${hh.blockName}" minY (${hh.tb}) must be <= maxY (${hh.fb})`);
    if (hh.Pb < 0 || hh.Pb > 1) throw new Error(`Custom world-gen ore "${hh.blockName}" spawnChance must be in [0, 1], got ${hh.Pb}`)
  }
  class hx {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
      for (const xh of bh) this.numbers.push(xh)
    }
    bool(hh) {
      this.numbers.push(hh ? 1 : 0)
    }
    opt(hh) {
      this.bool(null !== hh), null !== hh && this.f(hh)
    }
    str(hh) {
      this.numbers.push(hh.length);
      for (let bh = 0; bh < hh.length; bh++) this.units.push(hh.charCodeAt(bh))
    }
    octaves(hh) {
      this.numbers.push(hh.seeds.length), hh.seeds.forEach(((bh, Bh) => {
        this.str(bh), this.f(hh.amplitudes[Bh], hh.frequencies[Bh])
      }))
    }
    points(hh) {
      this.str(hh.seed), this.f(hh.gridSize, hh.minDistance, hh.shapeSize)
    }
    jitter(hh) {
      this.str(hh.seed), this.f(hh.gridSize, hh.minDistance)
    }
    cv(hh) {
      this.f(hh.cumulative.length, ...hh.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }
  const bx = new Int32Array(0);

  function Bx(hh, bh) {
    const Bh = new Error(bh);
    throw hh(Bh), Bh
  }

  function xx(hh) {
    return bh => {
      try {
        return bh()
      } catch (Bh) {
        throw hh(Bh), Bh
      }
    }
  }

  function Vx(hh, bh, Bh) {
    let {
      wasmView: xh,
      WasmBufferView: Vh
    } = bh;
    const kh = hh.dT;
    let Oh = null;
    const vh = hh => Bx(Bh, `world-gen fill has no fill ${hh}`),
      Zh = xx(Bh);
    return {
      addFill: bh => {
        const [Bh, xh] = function(hh) {
          const bh = new hx;
          bh.f(hh.sb.length);
          for (const Bh of hh.sb) "wasteland" in Bh ? bh.f(2) : "snow" in Bh ? bh.f(1, Bh.snow, Bh.stone, Bh.grass, Bh.rockyDirt, Bh.dirt) : bh.f(0, Bh.topsoil, Bh.lowsoil);
          bh.f(hh.mb.length);
          for (const Bh of hh.mb) "cv" in Bh ? (bh.bool(!0), bh.cv(Bh.cv), bh.f(...Bh.values)) : (bh.bool(!1), bh.f(Bh.block));
          return bh.f(hh.priority.length, ...hh.priority), bh.f(hh.bedrock, hh.dirt, hh.grass), bh.bool(null !== hh.overlays), null !== hh.overlays && function(hh, bh) {
            const {
              trees: Bh
            } = bh;
            hh.f(Bh.maxHeight, Bh.types.length);
            for (const xh of Bh.types) hh.bool(null !== xh), null !== xh && (hh.f(xh.trunk, xh.trunkBase, xh.leaves), hh.bool(null !== xh.leavesWithDrop), null !== xh.leavesWithDrop && hh.f(xh.leavesWithDrop), hh.f(xh.canopy));
            for (const {
                bottomOffset: xh,
                topOffset: Vh,
                radius: kh,
                levels: Oh
              }
              of Bh.canopies) {
              hh.f(xh, Vh, kh);
              for (const bh of Oh) hh.bool(null !== bh), null !== bh && hh.f(bh.length, ...bh)
            }
            hh.f(Bh.dead, Bh.fallenLog, Bh.deadWoods.length, ...Bh.deadWoods, ...Bh.vines), hh.str(bh.seed), hh.jitter(bh.riverbed), hh.f(bh.spanWater, bh.stillWater, bh.sand, bh.clay, bh.chalk)
          }(bh, hh.overlays), bh.encoded()
        }(bh);
        return Zh((() => hh.QT(Bh, xh)))
      },
      addSchematic: (bh, Bh, xh, Vh, kh) => Zh((() => hh.gT(bh, Bh, xh, Vh, kh))),
      addLook: (bh, Bh, xh) => Zh((() => hh.aT(bh, Bh, xh))),
      fillColumn: (bh, Bh, xh, Vh, kh) => {
        const Oh = Zh((() => {
          var Oh, vh, Zh;
          return hh.JT(bh, Bh, xh, kh.heightmap, kh.biomeIds, kh.stoneIds, kh.mb, kh.eb, kh.Cb, kh.banks, kh.flora, kh.trees, kh.water, kh.lilyPads, kh.hasWater, null !== (Oh = kh.prefabs) && void 0 !== Oh ? Oh : bx, null !== kh.prefabs, kh.minTerrainHeight, kh.maxTerrainHeight, null !== (vh = null === Vh || void 0 === Vh ? void 0 : Vh.x) && void 0 !== vh ? vh : NaN, null !== (Zh = null === Vh || void 0 === Vh ? void 0 : Vh.z) && void 0 !== Zh ? Zh : NaN)
        }));
        return 3 === Oh && vh(bh), Oh === IB.p
      },
      fillChunk: (hh, bh, xh, Vh, Oh) => {
        let Zh;
        try {
          var Rh, nh;
          Zh = kh(hh, bh, xh, Vh, null !== (Rh = null === Oh || void 0 === Oh ? void 0 : Oh.x) && void 0 !== Rh ? Rh : NaN, null !== (nh = null === Oh || void 0 === Oh ? void 0 : Oh.z) && void 0 !== nh ? nh : NaN)
        } catch (oh) {
          throw Bh(oh), oh
        }
        return 3 === Zh ? vh(hh) : Zh
      },
      fillOut: () => Zh((() => (Oh ??= new Vh(Uint16Array, hh.NT(), 32768), Oh.view()))),
      fillChests: bh => Zh((() => xh(Int32Array, hh.pT(), 4 * bh)))
    }
  }

  function kx(hh, bh, Bh, xh) {
    let {
      wasmView: Vh
    } = bh;
    const kh = xx(Bh),
      Oh = (hh, bh) => 3 === hh ? Bx(Bh, `world-gen has no ${bh}`) : hh;
    return {
      makeChunk: (bh, Bh, Vh, vh, Zh, Rh, nh) => {
        const oh = kh((() => {
          var kh, Oh;
          return 0 !== Rh.length && xh(Rh), hh.lT(bh, Bh, Vh, vh, Zh, Rh.length, null !== (kh = null === nh || void 0 === nh ? void 0 : nh.x) && void 0 !== kh ? kh : NaN, null !== (Oh = null === nh || void 0 === nh ? void 0 : nh.z) && void 0 !== Oh ? Oh : NaN)
        }));
        return Oh(oh, `terrain ${bh} or fill ${Bh}`)
      },
      chunkPrefabs: () => kh((() => Vh(Float64Array, hh.iT(), hh.CT()).slice())),
      finishChunk: (bh, Bh, xh, Vh, vh) => {
        const Zh = kh((() => hh.wT(bh, Bh, xh, Vh, vh)));
        return Oh(Zh, `fill ${bh}`)
      }
    }
  }

  function Ox(hh, bh) {
    hh.f(bh.multiplier, bh.offset)
  }

  function vx(hh) {
    const bh = new hx;
    return bh.str(hh.seed),
      function(hh, bh) {
        hh.f(bh.slots, bh.qualities.length);
        for (const Bh of bh.qualities) {
          hh.f(Bh.categories.length);
          for (const bh of Bh.categories) {
            Ox(hh, bh.numItems), hh.cv(bh.cv), hh.f(bh.items.length);
            for (const Bh of bh.items) {
              hh.str(Bh.name), hh.bool(null !== Bh.amount), null !== Bh.amount && Ox(hh, Bh.amount), hh.bool(null !== Bh.mob), null !== Bh.mob && hh.str(Bh.mob), hh.f(Bh.perks.length);
              for (const bh of Bh.perks) hh.str(bh)
            }
          }
          hh.f(Bh.enchantProbability), hh.str(Bh.tier), hh.f(Bh.enchantments)
        }
        hh.cv(bh.adjectives), hh.f(bh.adjectiveNames.length);
        for (const Bh of bh.adjectiveNames) hh.str(Bh);
        hh.str(bh.alphabet)
      }(bh, hh), bh.encoded()
  }
  const Zx = new Float64Array(0),
    Rx = new Uint16Array(0);
  const nx = new WeakMap;

  function ox(hh, bh, Bh) {
    var xh;
    const {
      wasmView: Vh,
      WasmBufferView: kh
    } = bh, Oh = hh.eT, vh = hh.XT;
    let Zh = null;
    const Rh = () => (Zh ??= {
        heights: new kh(Float64Array, hh.mT(), 2048),
        chunk: new kh(Int16Array, hh.fT(), 32768),
        column: new kh(Float64Array, hh.KT(), 32)
      }, Zh),
      nh = (hh, bh) => 1 === hh || 0 !== hh && Bx(Bh, `world-gen caves has no generator ${bh}`);
    let oh = null;
    const Wh = () => (oh ??= {
        fixed: new kh(Float64Array, hh.OH(), 5 * IB.v),
        heightmap: new kh(Int16Array, hh.vH(), 4096),
        biomeIds: new kh(Int16Array, hh.hH(), 1024),
        stoneIds: new kh(Int16Array, hh.ZH(), 1024),
        mb: new kh(Int16Array, hh.bH(), 32768),
        column: new kh(Float64Array, hh.kH(), 6)
      }, oh),
      Th = (hh, bh) => {
        if (0 === bh.length) return;
        const Bh = hh.fixed.view();
        bh.forEach(((hh, bh) => {
          const xh = 5 * bh;
          Bh[xh] = hh.bottomLeftX, Bh[xh + 1] = hh.bottomLeftZ, Bh[xh + 2] = hh.topRightX, Bh[xh + 3] = hh.topRightZ, Bh[xh + 4] = hh.floorY
        }))
      },
      Hh = hh => Bx(Bh, `world-gen terrain has no generator ${hh}`),
      th = (hh, bh) => 1 === hh || 3 === hh || 0 === hh ? hh : Hh(bh),
      fh = hh.VH,
      Xh = hh.RH;
    let Kh = null,
      mh = null;
    const wh = new TextDecoder,
      lh = xx(Bh),
      Ch = hh.yT,
      ih = null !== (xh = nx.get(Ch)) && void 0 !== xh ? xh : {
        value: 0
      };
    return nx.set(Ch, ih), {
      fill: Vx(hh, bh, Bh),
      chunk: kx(hh, bh, Bh, (hh => {
        Th(Wh(), hh)
      })),
      generation: ih,
      reset: () => {
        ih.value++, lh((() => {
          Ch()
        }))
      },
      addOctaves: (bh, Bh, xh) => {
        const [Vh, kh] = Tx(bh);
        return lh((() => hh.DT(Vh, kh, Float64Array.from(Bh), Float64Array.from(xh))))
      },
      addThreshold: (bh, Bh, xh, Vh, kh, Oh) => {
        const [vh, Zh] = Tx(bh);
        return lh((() => hh.jT(vh, Zh, Float64Array.from(Bh), Float64Array.from(xh), Float64Array.from(Vh), kh, Oh)))
      },
      octaves: (hh, bh, xh) => {
        let Vh;
        try {
          Vh = Oh(hh, bh, xh)
        } catch (kh) {
          throw Bh(kh), kh
        }
        return Vh !== Vh && bh - bh === 0 && xh - xh === 0 ? Bx(Bh, `world-gen noise has no octaves ${hh}`) : Vh
      },
      poissonCell: (bh, Bh, xh, Vh, kh) => {
        var Oh;
        const vh = Wx(bh);
        return null !== (Oh = lh((() => hh.rT(vh, Bh, xh, Vh, kh)))) && void 0 !== Oh ? Oh : null
      },
      poissonCellVariable: (bh, Bh, xh, Vh, kh, Oh, vh) => {
        const Zh = Wx(bh),
          Rh = {
            threw: !1,
            error: void 0
          },
          nh = (hh, bh) => {
            try {
              return vh(hh, bh)
            } catch (Bh) {
              return Rh.threw = !0, Rh.error = Bh, NaN
            }
          },
          oh = lh((() => hh.UT(Zh, Bh, xh, Vh, kh, Oh, nh)));
        if (Rh.threw) throw Rh.error;
        return null !== oh && void 0 !== oh ? oh : null
      },
      addCaves: bh => {
        const Bh = Wx(bh);
        return lh((() => hh.WT(Bh)))
      },
      cavesChunk: (bh, Bh, xh, Vh) => {
        const kh = lh((() => (Rh().heights.view().set(Vh), hh.tT(bh, Bh, xh))));
        return nh(kh, bh) ? Rh().chunk.view().slice() : null
      },
      cavesColumn: (hh, bh, xh, Vh, kh) => {
        let Oh, Zh;
        try {
          Zh = Rh().column, Oh = vh(hh, bh, xh, Vh, kh)
        } catch (oh) {
          throw Bh(oh), oh
        }
        return nh(Oh, hh) ? Zh.view() : null
      },
      addTerrain: (bh, Bh, xh, Vh) => {
        const [kh, Oh] = function(hh) {
          const bh = new hx;
          bh.str(hh.seed), bh.f(hh.sb.length);
          for (const kh of hh.sb) {
            const {
              height: hh
            } = kh;
            if ("octaves" === hh.kind) bh.f(0), bh.octaves(hh.octaves);
            else if ("wasteland" === hh.kind) {
              const {
                tables: Bh
              } = hh;
              bh.f(2, Bh.look, Bh.heights.length);
              for (const hh of Bh.heights) bh.octaves(hh);
              bh.f(Bh.canyonCut, Bh.outcropChance, Bh.lowsoil, Bh.strataDepth)
            } else bh.f(1, hh.ridgedAmplitude), bh.octaves(hh.ridged1), bh.octaves(hh.ridged2), bh.octaves(hh.nonRidged);
            bh.f(kh.offsettedHeight), bh.bool(kh.hasScatteredLakes), bh.f(kh.minDistanceFromOrigin, kh.waterKept)
          }
          bh.f(hh.entries.length);
          for (const kh of hh.entries) bh.f(kh.biome, kh.frequency, kh.altEntry, kh.stoneIds.length, ...kh.stoneIds, ...kh.stoneFrequencies, kh.stonesTotalFrequency);
          bh.f(hh.biomesTotalFrequency), bh.points(hh.biomePoints), bh.octaves(hh.biomeOffset), bh.f(hh.biomeOffsetBound), bh.octaves(hh.globalOffset), bh.octaves(hh.perturb), bh.bool(hh.Kb);
          const {
            water: Bh
          } = hh;
          bh.str(Bh.seed), bh.f(Bh.gridSize, Bh.cellCenterMaxOffset, Bh.riverMaxWidth, Bh.riverMaxWidthAtFlux, Bh.lakeMinRadius, Bh.lakeMaxRadius, Bh.lakeMaxRadiusAtFlux, Bh.noLakeFluxCutoff, Bh.widthOffset, Bh.needOutsideWaterDist), bh.octaves(Bh.lakeRadiusNoise), bh.f(Bh.lakeRadiusNoiseAmplitude);
          const xh = hh.scatteredLakes;
          bh.str(xh.seed), bh.points(xh.points), bh.f(xh.minRadius, xh.maxRadius, xh.minGapFromHydrologyWater, xh.needOutsideWaterDist), bh.octaves(xh.lakeRadiusNoise), bh.f(xh.lakeRadiusNoiseAmplitude);
          const {
            wasteland: Vh
          } = hh;
          if (bh.bool(null !== Vh), null !== Vh) {
            bh.f(Vh.salt);
            for (const hh of [Vh.globalHeight, Vh.canyon, Vh.canyonWarp, Vh.canyonMask, Vh.patch, Vh.fine]) bh.octaves(hh);
            bh.f(...Vh.blocks)
          }
          return bh.encoded()
        }(bh), [vh, Zh] = null === xh ? [Zx, Rx] : function(hh) {
          const bh = new hx;
          bh.str(hh.seed), bh.f(hh.eb.length);
          for (const xh of hh.eb) bh.f(xh.iZ, xh.radius, xh.tb, xh.fb, xh.Pb), bh.jitter(xh.points);
          const {
            Cb: Bh
          } = hh;
          bh.jitter(Bh.points), bh.f(Bh.configs.length);
          for (const xh of Bh.configs) {
            bh.f(xh.anchors.length);
            for (const hh of xh.anchors) bh.f(...hh.offset, hh.iZ), bh.bool(hh.below);
            bh.f(xh.clusterBoxSize, xh.Ib, xh.Jb, xh.pb), bh.bool(null !== xh.ramp), null !== xh.ramp && bh.f(...xh.ramp)
          }
          bh.f(Bh.maxHalfBox, Bh.air.length);
          for (const xh of Bh.air) bh.bool(xh);
          bh.f(hh.floras.length);
          for (const xh of hh.floras) {
            bh.str(xh.seed), bh.f(...xh.chances, ...xh.ids, xh.cactusChance, xh.maxCactusHeight);
            const {
              flowers: hh
            } = xh;
            if (bh.bool(null !== hh), null !== hh) {
              bh.points(hh.points), bh.f(hh.flowers.length);
              for (const Bh of hh.flowers) bh.f(Bh.patchChance, Bh.insidePatchSpawnChance, Bh.patchRadius, Bh.iZ);
              bh.f(hh.maxPatchRadius, hh.totalPatchChance)
            }
          }
          bh.f(hh.sb.length);
          for (const xh of hh.sb) {
            bh.f(xh.topwaterBlock), bh.bool(xh.hasScatteredLakes), bh.f(xh.maxFloraHeight);
            const {
              flora: hh
            } = xh;
            bh.bool("number" !== typeof hh), "number" === typeof hh ? bh.f(hh) : bh.f(hh.salt, ...hh.chances, hh.outcropChance)
          }
          return bh.f(hh.baseFlora, hh.lilyPadId), bh.encoded()
        }(xh), [Rh, nh] = null === Vh ? [Zx, Rx] : function(hh) {
          const bh = new hx;
          bh.str(hh.seed), bh.f(hh.prefabRadius, hh.hN.length);
          for (const Bh of hh.hN) bh.f(Bh.prefabType, Bh.density), bh.jitter(Bh.points);
          bh.cv(hh.rotation), bh.cv(hh.mirror), bh.f(hh.rotationValues.length, ...hh.rotationValues), bh.f(hh.mirrorValues.length);
          for (const Bh of hh.mirrorValues) bh.bool(Bh);
          bh.f(hh.prefabs.length);
          for (const Bh of hh.prefabs) {
            bh.f(...Bh.dims), bh.bool(Bh.centreGrounding), bh.f(Bh.groundingPoints.length);
            for (const hh of Bh.groundingPoints) bh.f(...hh);
            bh.f(Bh.groundingRadius), bh.bool(null !== Bh.underground), null !== Bh.underground && bh.f(...Bh.underground), bh.f(Bh.yOffset), bh.bool(Bh.transformations), bh.f(Bh.clearingRadiusSq);
            for (const hh of [Bh.chests, Bh.spawners]) {
              bh.f(hh.length);
              for (const Bh of hh) bh.f(...Bh.local), bh.cv(Bh.cv)
            }
          }
          bh.f(hh.sb.length);
          for (const Bh of hh.sb) {
            for (const hh of Bh.tables) bh.bool(null !== hh), null !== hh && (bh.f(hh.density), bh.cv(hh.cv), bh.f(hh.prefabs.length, ...hh.prefabs));
            bh.opt(Bh.lakeEdgeMax), bh.opt(Bh.maxRelief), bh.bool(Bh.clearsSinkholes), bh.opt(Bh.treeMinDist), bh.f(Bh.densityDist, Bh.treeChances.length);
            for (const hh of Bh.treeChances) bh.f(...hh);
            bh.f(Bh.totalTreeChance)
          }
          bh.points(hh.treePoints), bh.f(hh.treeMin, hh.treeMax, hh.maxTreeRadius, hh.treeInfos.length);
          for (const Bh of hh.treeInfos) bh.f(Bh.minHeight, Bh.maxHeight, Bh.vineProbability);
          return bh.f(hh.fallenLogType), bh.encoded()
        }(Vh);
        return lh((() => hh.uT(kh, Oh, null !== Bh && void 0 !== Bh ? Bh : 4294967295, vh, Zh, Rh, nh)))
      },
      terrainChunk: (bh, Bh, xh, Vh, kh) => {
        const Oh = lh(Wh),
          vh = lh((() => {
            var vh, Zh;
            return Th(Oh, Vh), hh.xH(bh, Bh, xh, Vh.length, null !== (vh = null === kh || void 0 === kh ? void 0 : kh.x) && void 0 !== vh ? vh : NaN, null !== (Zh = null === kh || void 0 === kh ? void 0 : kh.z) && void 0 !== Zh ? Zh : NaN)
          }));
        return 0 === th(vh, bh) ? null : {
          heightmap: Oh.heightmap.view(),
          biomeIds: Oh.biomeIds.view(),
          stoneIds: Oh.stoneIds.view(),
          mb: 1 === vh ? Oh.mb.view() : null
        }
      },
      terrainColumn: (hh, bh, xh, Vh, kh, Oh, vh) => {
        let Zh, Rh;
        try {
          var nh, oh;
          const Bh = Wh();
          Rh = Bh.column, Th(Bh, Oh), Zh = fh(hh, bh, xh, Vh, kh, Oh.length, null !== (nh = null === vh || void 0 === vh ? void 0 : vh.x) && void 0 !== nh ? nh : NaN, null !== (oh = null === vh || void 0 === vh ? void 0 : vh.z) && void 0 !== oh ? oh : NaN)
        } catch (Hh) {
          throw Bh(Hh), Hh
        }
        return 1 === th(Zh, hh) ? Rh.view() : null
      },
      terrainSurface: (bh, Bh, xh, Oh) => 1 !== ((hh, bh) => 1 === hh || 0 === hh ? hh : Hh(bh))(lh((() => Xh(bh, Bh, xh, Oh))), bh) ? null : lh((() => (Kh ??= new kh(Float64Array, hh.nH(), 15), function(hh, bh, Bh) {
        const [xh, Vh, kh, Oh, vh, Zh, Rh, nh] = bh, oh = bh[8], Wh = bh[9], Th = 1 === bh[10], Hh = hh(Int32Array, xh, kh + Oh + vh + Zh + Rh);
        let th = 0;
        const fh = hh => {
            const bh = Hh.slice(th, th + hh);
            return th += hh, bh
          },
          Xh = fh(kh),
          Kh = fh(Oh),
          mh = fh(vh),
          wh = fh(Zh),
          lh = fh(Rh);
        let Ch = null;
        if (Bh & IB.O) {
          const bh = hh(Float64Array, Vh, nh);
          Ch = [];
          for (let hh = 0; hh + 3 < bh.length; hh += 4) Ch.push({
            x: bh[hh],
            y: bh[hh + 1],
            z: bh[hh + 2],
            iZ: bh[hh + 3]
          })
        }
        const [ih, Yh, Qh, Lh] = bh.subarray(11, 15), ph = 0 === Lh ? null : hh(Float64Array, ih, Yh + Qh);
        return {
          eb: Bh & IB.P ? Xh : null,
          Cb: Ch,
          surface: Bh & IB.R ? {
            minTerrainHeight: oh,
            maxTerrainHeight: Wh,
            hasWater: Th,
            water: Kh,
            banks: mh,
            flora: wh,
            lilyPads: lh
          } : null,
          prefabs: null !== ph && Lh & IB.K ? ph.slice(0, Yh) : null,
          trees: null !== ph && Lh & IB.M ? ph.slice(Yh, Yh + Qh) : null
        }
      }(Vh, Kh.view(), Oh)))),
      addLoot: bh => {
        const [Bh, xh] = vx(bh);
        return lh((() => hh.qT(Bh, xh)))
      },
      lootChest: (bh, xh, Oh, vh, Zh) => {
        let Rh, nh = null;
        try {
          if (Rh = hh.zT(bh, xh, Oh, vh, Zh), 1 === Rh) {
            mh ??= new kh(Float64Array, hh.cT(), 2);
            const [bh, Bh] = mh.view();
            nh = wh.decode(Vh(Uint8Array, bh, Bh))
          }
        } catch (oh) {
          throw Bh(oh), oh
        }
        return 1 === Rh || 0 === Rh ? nh : Bx(Bh, `world-gen loot has no generator ${bh}`)
      }
    }
  }

  function Wx(hh) {
    const bh = new Uint16Array(hh.length);
    return Hx(hh, bh, 0), bh
  }

  function Tx(hh) {
    let bh = 0;
    for (const kh of hh) bh += kh.length;
    const Bh = new Uint16Array(bh),
      xh = new Uint32Array(hh.length);
    let Vh = 0;
    return hh.forEach(((hh, bh) => {
      Vh = Hx(hh, Bh, Vh), xh[bh] = hh.length
    })), [Bh, xh]
  }

  function Hx(hh, bh, Bh) {
    for (let xh = 0; xh < hh.length; xh++) bh[Bh + xh] = hh.charCodeAt(xh);
    return Bh + hh.length
  }
  const tx = "buildAFactory2/wasteland",
    fx = {
      blockName: "Uranium Ore",
      radius: 2,
      yb: 10,
      tb: -98,
      fb: -78,
      Pb: .4
    },
    Xx = [{
      blockName: "Copper Ore",
      radius: 2,
      yb: 6,
      tb: -40,
      fb: 20,
      Pb: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      yb: 10,
      tb: -75,
      fb: -55,
      Pb: .4
    }],
    Kx = {
      name: tx,
      Mb: null
    };
  const mx = {
    [tx]: () => Bh(66815).d
  };
  Math.round(29.999999999999996);
  const wx = 0,
    lx = 1,
    Cx = 2,
    ix = 32;
  const Yx = "1336701983750492191";

  function Qx() {
    {
      if ("undefined" === typeof window) return !1;
      const hh = window.location.hostname;
      return hh.includes("preprod") || hh.includes(Yx)
    }
  }
  const Lx = [8, 11, 15, 16, 17, 18, 19],
    px = [];
  for (let Ax = 0; Ax <= 30; Ax++) Lx.includes(Ax) || px.push(10 * Ax);
  const dx = px;
  dx.filter((hh => 0 !== hh));
  const Ix = function(hh) {
      if (void 0 === hh || "" === hh) return 0;
      const bh = Number(hh);
      if (!dx.includes(bh)) throw new Error(`Invalid port offset "${hh}". Must be one of: ${dx.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return bh
    }("0"),
    Jx = 4500;

  function Sx(hh, bh) {
    const Bh = {};
    for (const xh of Object.keys(hh)) Bh[xh] = hh[xh] + bh;
    return Bh
  }
  const ax = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    Nx = {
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
    gx = {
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
  ! function(hh) {
    const bh = Qx() ? ax : Nx;
    Sx(bh, hh), Sx(gx, hh)
  }(Ix);
  const Fx = {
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
  !0 === Fx.offlineMode && (console.log("Booting in offline mode..."), !1 === Fx.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), Fx.useLocalDatabase = !0, !0 === Fx.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), Fx.greenlightChecksEnabled = !1, Fx.useBillingSandbox = !0);
  const sx = 10,
    qx = 3,
    zx = (Fx.greenlightChecksEnabled, Fx.greenlightChecksEnabled, {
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
  const cx = new Set;
  for (const Ax in zx) {
    const hh = zx[Ax].code;
    if (cx.has(hh)) throw new Error(`Duplicate leave code: ${hh}`);
    cx.add(hh)
  }! function() {
    const hh = jx(sx + 1, qx + 1);
    let bh = hh;
    for (; Dx(bh) < hh;) bh++
  }();

  function Dx(hh) {
    return hh - Math.floor(hh / 6)
  }

  function jx(hh, bh) {
    const Bh = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && bh >= 2 && hh >= 2.5,
      xh = Math.max(hh, bh);
    let Vh = 0;
    for (let kh = -xh; kh <= xh; kh++)
      for (let Oh = -xh; Oh <= xh; Oh++)
        for (let vh = -xh; vh <= xh; vh++) ex(hh, bh, kh, Bh && 1 === Math.abs(Oh) ? 0 : Oh, vh) && Vh++;
    return Vh
  }

  function ex(hh, bh, Bh, xh, Vh) {
    const kh = Bh * Bh + Vh * Vh;
    return hh === bh ? kh + xh * xh <= hh * hh : hh > bh ? Math.abs(xh) <= bh && kh + xh * xh <= hh * hh : kh <= hh * hh && kh + xh * xh <= bh * bh
  }
  const Gx = 65536;
  ! function(hh) {
    const bh = 6815744 + (Bh = hh, Math.floor(33554432 * Bh / 6144)) + 135680 * hh;
    var Bh;
    Math.ceil((85983232 + bh) / Gx)
  }(6144);
  const yx = 67108864;
  const Px = "the block and item tables did not load";

  function rx(hh) {
    return function(hh) {
      return mB((() => hh), xh)
    }(hh)
  }
  const Ux = globalThis.WorkerGlobalScope;
  if (void 0 !== Ux && globalThis instanceof Ux) {
    const hh = Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(97)]).then((() => Bh(68774))).then((hh => {
      let {
        worldGenMetadata: bh
      } = hh;
      return bh
    }));
    hh.catch((() => {})),
      function(hh, bh) {
        let {
          initWasm: Bh = rx,
          terrains: xh,
          loadTables: Vh,
          now: kh,
          loadNoise: Oh = YB
        } = bh, vh = 0, Zh = null, Rh = null, Wh = null, Th = null, Hh = new Uint16Array(0), th = !1, fh = null;
        const Xh = hh => (fh ??= function(hh) {
            return {
              ...oh(hh, fB, XB),
              memoryBytes: KB().buffer.byteLength
            }
          }(hh), fh),
          Kh = function(hh, bh, Bh) {
            let xh = 0,
              Vh = -1,
              kh = !1;
            const Oh = () => {
              if (kh) return;
              let Oh;
              xh = 0;
              try {
                Oh = hh.stats()
              } catch (vh) {
                return kh = !0, void Bh(vh)
              }
              Vh = Oh.memoryBytes, bh(Oh)
            };
            return {
              now: Oh,
              afterJob: () => {
                xh++, (xh >= 64 || hh.memoryBytes() !== Vh) && Oh()
              }
            }
          }(LB(), (bh => {
            hh.postMessage({
              type: "memory",
              stats: bh
            })
          }), (bh => {
            Rh = null, hh.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(bh)})`,
              trap: Xh(bh)
            })
          })),
          mh = (hh, bh) => {
            if (!Rh) throw new Error("no encoder");
            try {
              var Bh, xh;
              if (hh !== Hh && hh === (null === (Bh = Wh) || void 0 === Bh || null === (xh = Bh.fill) || void 0 === xh ? void 0 : xh.fillOut())) Rh.tH(bh);
              else {
                const Bh = Rh.HH();
                new Uint16Array(KB().buffer, Bh, hh.length).set(hh), Rh.encode(bh)
              }
              const Vh = function(hh) {
                return String.fromCharCode(...new Uint8Array(KB().buffer, hh.fH(), 32))
              }(Rh);
              return th = !0, Vh
            } catch (Vh) {
              throw Xh(Vh), Vh
            }
          };
        hh.onmessage = bh => {
          let {
            data: oh
          } = bh;
          switch (oh.type) {
            case "start":
              vh = oh.KW, Hh = new Uint16Array(vh * vh * vh),
                function(bh) {
                  if (32 === vh)
                    if (Bh(bh)) {
                      try {
                        LB().setCeiling(yx)
                      } catch (xh) {
                        return void hh.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(xh)})`
                        })
                      }
                      try {
                        Wh = ox(Oh(), {
                          wasmView: pB,
                          WasmBufferView: dB
                        }, Xh)
                      } catch (xh) {
                        return void hh.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(xh)})`
                        })
                      }
                      try {
                        Rh = new(YB().EW)
                      } catch (xh) {
                        return void hh.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(xh)})`
                        })
                      }
                      Vh().then((bh => {
                        Zh = bh, hh.postMessage({
                          type: "started"
                        }), Kh.now()
                      }), (bh => {
                        hh.postMessage({
                          type: "lost",
                          reason: `${Px} (${String(bh)})`
                        })
                      }))
                    } else hh.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${HB()})`
                    });
                  else hh.postMessage({
                    type: "lost",
                    reason: `chunk size ${vh} is not the encoder's 32`
                  })
                }(oh.module);
              break;
            case "seed": {
              const {
                settings: hh
              } = oh;
              if (Th = null, null === hh) break;
              if (null === Zh || null === Wh) throw new Error("a map's seed before the worker started");
              try {
                Wh.reset();
                const bh = Zh;
                Th = (0, IB.cb)(Wh, (() => new PB(vh, bh.blockMetadata, bh.itemMetadata, hh.Rb, !1, hh.nb, hh.Wb, xh, mh, {
                  bB: hh.bB
                })))
              } catch (wh) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", wh)
              }
              break
            }
            case "generate":
              ! function(bh, Bh, xh, Vh, Oh) {
                var Zh;
                if (null !== fh || !Rh) return void hh.postMessage({
                  type: "result",
                  ticket: bh,
                  status: Cx,
                  workerUs: 0,
                  bytes: Oh,
                  len: 0,
                  trap: null !== (Zh = fh) && void 0 !== Zh ? Zh : Xh(new Error("no encoder"))
                }, [Oh]);
                th = !1;
                const oh = kh();
                let mh = !1;
                if (Th && Wh) {
                  Hh.fill(0);
                  const hh = Th;
                  mh = void 0 !== (0, IB.cb)(Wh, (() => hh.getChunk(nh()(Hh, [vh, vh, vh]), Bh, xh, Vh)))
                }
                const lh = (Ch = oh, ih = kh(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (ih - Ch)))));
                var Ch, ih;
                let Yh = null;
                if (null === fh && mh && th) try {
                  Yh = function(hh, bh) {
                    const Bh = hh.XH(),
                      xh = ix + Bh,
                      Vh = bh.byteLength >= xh ? bh : new ArrayBuffer(xh),
                      kh = KB().buffer,
                      Oh = new Uint8Array(Vh, 0, xh);
                    return Oh.set(new Uint8Array(kh, hh.fH(), ix)), Oh.set(new Uint8Array(kh, hh.mH(), Bh), ix), {
                      bytes: Vh,
                      len: xh
                    }
                  }(Rh, Oh)
                } catch (wh) {
                  Xh(wh)
                }
                null !== fh ? (Rh = null, hh.postMessage({
                  type: "result",
                  ticket: bh,
                  status: Cx,
                  workerUs: lh,
                  bytes: Oh,
                  len: 0,
                  trap: fh
                }, [Oh])) : null === Yh ? hh.postMessage({
                  type: "result",
                  ticket: bh,
                  status: lx,
                  workerUs: lh,
                  bytes: Oh,
                  len: 0
                }, [Oh]) : Yh.bytes === Oh ? hh.postMessage({
                  type: "result",
                  ticket: bh,
                  status: wx,
                  workerUs: lh,
                  bytes: Oh,
                  len: Yh.len
                }, [Oh]) : hh.postMessage({
                  type: "result",
                  ticket: bh,
                  status: wx,
                  workerUs: lh,
                  bytes: Yh.bytes,
                  len: Yh.len,
                  spare: Oh
                }, [Yh.bytes, Oh]), null === fh && Kh.afterJob()
              }(oh.ticket, oh.x, oh.y, oh.z, oh.bytes)
          }
        }
      }(globalThis, {
        terrains: mx,
        loadTables: () => hh,
        now: () => performance.now()
      })
  }
})();